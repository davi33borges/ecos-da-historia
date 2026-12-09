// Gera a narração no VoiceStudio (API local) e as legendas palavra por palavra.
// Uso:  node scripts/narrar.mjs [arquivo-do-roteiro] [voz]
//   ex: node scripts/narrar.mjs roteiro.txt demo0001
// Saída: public/narracao.wav  e  public/captions.json  (lidos pelo Remotion)

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { Agent, setGlobalDispatcher } from "undici";

// Na CPU uma parte pode levar muitos minutos: sem limite de espera.
setGlobalDispatcher(new Agent({ headersTimeout: 0, bodyTimeout: 0 }));

const API = process.env.VOICESTUDIO_URL ?? "http://127.0.0.1:3900";
const roteiroPath = process.argv[2] ?? "roteiro.txt";
const voz = process.argv[3] ?? process.env.VOZ ?? "default";

const texto = (await readFile(roteiroPath, "utf8")).trim();
if (!texto) throw new Error(`Roteiro vazio: ${roteiroPath}`);
await mkdir("public", { recursive: true });

// 1) Texto -> fala. A API aceita até 4096 caracteres por chamada, então o
// roteiro é dividido por parágrafos em partes de até 3500 caracteres.
const LIMITE = Number(process.env.LIMITE ?? 1200);
const partes = [];
for (const par of texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)) {
  const ultima = partes.length - 1;
  if (ultima >= 0 && partes[ultima].length + par.length + 2 <= LIMITE) partes[ultima] += "\n\n" + par;
  else partes.push(par);
}
console.log(`[1/2] Gerando voz "${voz}" (${texto.length} caracteres em ${partes.length} parte(s))... na CPU leva bastante tempo.`);
const t0 = Date.now();
const SR = 24000; // pcm = 24 kHz, 16 bits, mono
const silencio = Buffer.alloc(Math.round(SR * 0.35) * 2); // pausa entre partes
const pcms = [];
const partesPcm = []; // [pcm, inícioEmMs] para transcrever parte por parte
// Cada parte pronta fica guardada em cache/: se algo falhar, rodar de novo continua de onde parou.
await mkdir("cache", { recursive: true });
for (const [i, parte] of partes.entries()) {
  const ti = Date.now();
  const chave = createHash("sha1").update(JSON.stringify([parte, voz, process.env.SEED ?? 42, process.env.VELOCIDADE ?? 1])).digest("hex").slice(0, 12);
  const arq = `cache/parte-${chave}.pcm`;
  if (existsSync(arq)) {
    { const p = await readFile(arq); partesPcm.push([p, pcmsBytes(pcms)]); pcms.push(p); }
    if (i < partes.length - 1) pcms.push(silencio);
    console.log(`      parte ${i + 1}/${partes.length} já pronta (cache)`);
    continue;
  }
  const fala = await fetch(`${API}/v1/audio/speech`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "omnivoice",
      input: parte,
      voice: voz,
      language: "pt",
      response_format: "pcm",
      speed: Number(process.env.VELOCIDADE ?? 1.0),
      seed: Number(process.env.SEED ?? 42), // mesma semente = mesma entonação
    }),
  });
  if (!fala.ok) throw new Error(`TTS falhou na parte ${i + 1} (${fala.status}): ${await fala.text()}`);
  const pcm = Buffer.from(await fala.arrayBuffer());
  await writeFile(arq, pcm);
  partesPcm.push([pcm, pcmsBytes(pcms)]);
  pcms.push(pcm);
  if (i < partes.length - 1) pcms.push(silencio);
  console.log(`      parte ${i + 1}/${partes.length} ok (${((Date.now() - ti) / 1000).toFixed(0)}s)`);
}
const wav = pcmParaWav(Buffer.concat(pcms), SR);
await writeFile("public/narracao.wav", wav);
console.log(`      ok: public/narracao.wav (${(wav.length / SR / 2).toFixed(0)}s de áudio, ${((Date.now() - t0) / 60000).toFixed(1)} min)`);

function pcmsBytes(l) { return l.reduce((n, b) => n + b.length, 0); }

function pcmParaWav(pcm, sr) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sr, 24); h.writeUInt32LE(sr * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

// 2) Fala -> legendas com tempo de cada palavra.
// Transcreve parte por parte (cerca de 1 min cada): o VoiceStudio desiste
// depois de 300 s, e o áudio inteiro na CPU passa disso.
console.log(`[2/2] Transcrevendo ${partesPcm.length} parte(s) para obter o tempo de cada palavra...`);
const palavras = [];
for (const [i, [pcm, inicioBytes]] of partesPcm.entries()) {
  const ti = Date.now();
  const desloc = inicioBytes / 2 / SR; // segundos desde o começo da narração
  const form = new FormData();
  form.append("file", new Blob([pcmParaWav(pcm, SR)], { type: "audio/wav" }), `parte${i + 1}.wav`);
  form.append("model", "whisper-1");
  form.append("language", "pt");
  form.append("response_format", "verbose_json");
  form.append("timestamp_granularities[]", "word");
  const tr = await fetch(`${API}/v1/audio/transcriptions`, { method: "POST", body: form });
  if (!tr.ok) throw new Error(`Transcrição falhou na parte ${i + 1} (${tr.status}): ${await tr.text()}`);
  const json = await tr.json();
  const ws = json.words ?? (json.segments ?? []).flatMap((s) => s.words ?? []);
  for (const w of ws) palavras.push({ ...w, start: w.start + desloc, end: w.end + desloc });
  console.log(`      parte ${i + 1}/${partesPcm.length} ok (${ws.length} palavras, ${((Date.now() - ti) / 1000).toFixed(0)}s)`);
}
if (!palavras.length) throw new Error("A transcrição não trouxe tempos por palavra.");

// Formato Caption do @remotion/captions (espaço antes de cada palavra)
const captions = palavras.map((w, i) => ({
  text: (i === 0 ? "" : " ") + String(w.word ?? w.text).trim(),
  startMs: Math.round(w.start * 1000),
  endMs: Math.round(w.end * 1000),
  timestampMs: Math.round(((w.start + w.end) / 2) * 1000),
  confidence: w.probability ?? null,
}));
await writeFile("public/captions.json", JSON.stringify(captions, null, 2));
console.log(`      ok: public/captions.json (${captions.length} palavras)`);
console.log("Pronto. Rode: npm run dev   (prévia)   ou   npm run render   (MP4)");
