// Junta os blocos de narração (ex.: gerados no Google AI Studio) e cria as legendas.
// Uso:  node scripts/juntar-audios.mjs [pasta]      (padrão: audio-gemini)
// Lê bloco-1.wav, bloco-2.wav... em ordem, junta com uma pausa curta e transcreve
// cada bloco no VoiceStudio (API local) para obter o tempo de cada palavra.
// Saída: public/narracao.wav e public/captions.json (lidos pelo Remotion).

import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { Agent, setGlobalDispatcher } from "undici";

setGlobalDispatcher(new Agent({ headersTimeout: 0, bodyTimeout: 0 }));
const API = process.env.VOICESTUDIO_URL ?? "http://127.0.0.1:3900";
const pasta = process.argv[2] ?? "audio-gemini";
const PAUSA = Number(process.env.PAUSA ?? 0.5); // segundos entre blocos

const arquivos = (await readdir(pasta))
  .filter((n) => /^bloco-\d+\.wav$/i.test(n))
  .sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)));
if (!arquivos.length) throw new Error(`Nenhum bloco-N.wav em ${pasta}`);

function lerWav(buf, nome) {
  let p = 12, fmt, pcm;
  while (p + 8 <= buf.length) {
    const id = buf.toString("ascii", p, p + 4), sz = buf.readUInt32LE(p + 4);
    if (id === "fmt ") fmt = { ch: buf.readUInt16LE(p + 10), sr: buf.readUInt32LE(p + 12), bits: buf.readUInt16LE(p + 22) };
    if (id === "data") { pcm = buf.subarray(p + 8, p + 8 + sz); break; }
    p += 8 + sz + (sz % 2);
  }
  if (!fmt || !pcm) throw new Error(`WAV inválido: ${nome}`);
  if (fmt.bits !== 16) throw new Error(`${nome}: esperado 16 bits, veio ${fmt.bits}`);
  return { ...fmt, pcm };
}

function wav(pcm, sr, ch) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(ch, 22);
  h.writeUInt32LE(sr, 24); h.writeUInt32LE(sr * ch * 2, 28); h.writeUInt16LE(ch * 2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

const blocos = [];
for (const n of arquivos) blocos.push({ nome: n, ...lerWav(await readFile(`${pasta}/${n}`), n) });
const { sr, ch } = blocos[0];
for (const b of blocos) if (b.sr !== sr || b.ch !== ch) throw new Error(`${b.nome} tem formato diferente do bloco 1`);

const bytesPorSeg = sr * ch * 2;
const silencio = Buffer.alloc(Math.round(PAUSA * sr) * ch * 2);
const partes = [];
let inicio = 0;
for (const [i, b] of blocos.entries()) {
  b.inicio = inicio;
  partes.push(b.pcm);
  inicio += b.pcm.length / bytesPorSeg;
  if (i < blocos.length - 1) { partes.push(silencio); inicio += PAUSA; }
}
await mkdir("public", { recursive: true });
await writeFile("public/narracao.wav", wav(Buffer.concat(partes), sr, ch));
console.log(`[1/2] public/narracao.wav: ${blocos.length} blocos, ${Math.floor(inicio / 60)}min ${Math.round(inicio % 60)}s`);

// Blocos longos estouram o tempo limite do VoiceStudio na CPU: corta em pedaços de
// cerca de PEDACO segundos, sempre no trecho mais silencioso perto do ponto de corte.
const PEDACO = Number(process.env.PEDACO ?? 40);
function pedacos(b) {
  const amostra = ch * 2, porSeg = sr * amostra, total = b.pcm.length / porSeg;
  const energia = (t) => { // RMS de uma janela de 50 ms começando em t
    const a = Math.floor(t * sr) * amostra, n = Math.floor(0.05 * sr);
    let s = 0; for (let k = 0; k < n; k++) { const v = b.pcm.readInt16LE(Math.min(a + k * amostra, b.pcm.length - 2)); s += v * v; }
    return s / n;
  };
  const cortes = [0];
  while (total - cortes.at(-1) > PEDACO * 1.4) {
    const alvo = cortes.at(-1) + PEDACO;
    let melhor = alvo, min = Infinity;
    for (let t = alvo - 6; t <= alvo + 6; t += 0.05) { const e = energia(t); if (e < min) { min = e; melhor = t; } }
    cortes.push(melhor);
  }
  cortes.push(total);
  return cortes.slice(0, -1).map((c, k) => ({
    inicio: b.inicio + c,
    pcm: b.pcm.subarray(Math.floor(c * sr) * amostra, Math.floor(cortes[k + 1] * sr) * amostra),
  }));
}

console.log("[2/2] Transcrevendo no VoiceStudio...");
const captions = [];
for (const b of blocos) for (const [k, p] of pedacos(b).entries()) {
  const t0 = Date.now();
  const nome = `${b.nome} parte ${k + 1}`;
  const form = new FormData();
  form.append("file", new Blob([wav(p.pcm, sr, ch)], { type: "audio/wav" }), b.nome);
  form.append("model", "whisper-1");
  form.append("language", "pt");
  form.append("response_format", "verbose_json");
  form.append("timestamp_granularities[]", "word");
  const r = await fetch(`${API}/v1/audio/transcriptions`, { method: "POST", body: form });
  if (!r.ok) throw new Error(`Transcrição falhou em ${nome} (${r.status}): ${await r.text()}`);
  const j = await r.json();
  const ws = j.words ?? (j.segments ?? []).flatMap((s) => s.words ?? []);
  for (const w of ws) {
    const startMs = Math.round((p.inicio + w.start) * 1000), endMs = Math.round((p.inicio + w.end) * 1000);
    captions.push({
      text: (captions.length ? " " : "") + String(w.word ?? w.text).trim(),
      startMs, endMs, timestampMs: Math.round((startMs + endMs) / 2), confidence: w.probability ?? null,
    });
  }
  const amostra = ws.slice(0, 8).map((w) => String(w.word ?? w.text).trim()).join(" ");
  console.log(`      ${nome}: ${ws.length} palavras (${((Date.now() - t0) / 1000).toFixed(0)}s) → "${amostra}…"`);
}
// O Whisper escreve "753 a .C." em dois pedaços: junta em "a.C." / "d.C."
for (let i = captions.length - 2; i >= 0; i--) {
  const a = captions[i], b = captions[i + 1];
  if (/^\s*[ad]$/i.test(a.text) && /^\s*\.C\./.test(b.text)) {
    a.text = a.text + b.text.trim(); a.endMs = b.endMs;
    a.timestampMs = Math.round((a.startMs + a.endMs) / 2);
    captions.splice(i + 1, 1);
  }
}
await writeFile("public/captions.json", JSON.stringify(captions, null, 2));
console.log(`ok: public/captions.json (${captions.length} palavras)`);
