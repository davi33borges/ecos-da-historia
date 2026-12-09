// Transcreve a música no VoiceStudio local (Whisper) para achar o tempo de cada palavra cantada.
// Melhorias para voz cantada: filtro passa-faixa (250–3800 Hz) para destacar a voz, trechos de 30 s
// e a letra esperada como "prompt" (estimativa.json opcional: tempos aproximados de cada [seção] da letra.txt, na ordem).
// Uso: node scripts/transcrever-musica.mjs public/infantil/<slug> [trecho_s=30] [faixas "0-27,77-120"] [filtro|cru] [saida.json]
import fs from "node:fs";
const API = process.env.VOICESTUDIO_URL ?? "http://127.0.0.1:3900";
const dir = process.argv[2];
const PED_ARG = Number(process.argv[3] ?? 30), FILTRO = (process.argv[5] ?? "filtro") === "filtro", SAIDA = process.argv[6] ?? "palavras.json";
const FAIXAS = process.argv[4] ? process.argv[4].split(",").map((f) => f.split("-").map(Number)) : null;
const buf = fs.readFileSync(`${dir}/mono16k.wav`);
let off = 12, sr = 16000, dados;
while (off < buf.length) { const id = buf.toString("ascii", off, off + 4), t = buf.readUInt32LE(off + 4); if (id === "fmt ") sr = buf.readUInt32LE(off + 12); if (id === "data") { dados = buf.subarray(off + 8, off + 8 + t); break; } off += 8 + t + (t % 2); }
const n = dados.length / 2; let x = new Float32Array(n);
for (let i = 0; i < n; i++) x[i] = dados.readInt16LE(i * 2) / 32768;
// biquad (RBJ)
const biquad = (sinal, tipo, f0, q = 0.707) => {
  const w = 2 * Math.PI * f0 / sr, al = Math.sin(w) / (2 * q), c = Math.cos(w);
  let b0, b1, b2; const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
  if (tipo === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; } else { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
  const y = new Float32Array(sinal.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < sinal.length; i++) { const v = (b0 * sinal[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = sinal[i]; y2 = y1; y1 = v; y[i] = v; }
  return y;
};
if (FILTRO) x = biquad(biquad(biquad(biquad(x, "hp", 250), "hp", 250), "lp", 3800), "lp", 3800);
let pico = 0; for (const v of x) pico = Math.max(pico, Math.abs(v));
const pcmTodo = Buffer.alloc(n * 2); for (let i = 0; i < n; i++) pcmTodo.writeInt16LE(Math.round((x[i] / pico) * 0.9 * 32767), i * 2);
const wav = (pcm) => { const h = Buffer.alloc(44); h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(sr, 24); h.writeUInt32LE(sr * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(pcm.length, 40); return Buffer.concat([h, pcm]); };

// letra por seção (na ordem) + estimativa de tempos
const secoes = []; let atual;
for (const l of fs.readFileSync(`${dir}/letra.txt`, "utf8").split(/\r?\n/)) { const m = l.match(/^\[(.+)\]$/); if (m) { atual = { nome: m[1], txt: [] }; secoes.push(atual); } else if (l.trim()) atual.txt.push(l.trim()); }
const est = fs.existsSync(`${dir}/estimativa.json`) ? JSON.parse(fs.readFileSync(`${dir}/estimativa.json`, "utf8")) : null;
const promptPara = (a, b) => {
  if (!est) return secoes.flatMap((s) => s.txt).join(" ").slice(0, 600);
  const txt = secoes.filter((s, i) => est[i] && est[i][0] < b && est[i][1] > a).flatMap((s) => s.txt).join(" ");
  return txt.slice(0, 700);
};

const total = n / sr, PED = PED_ARG, SOBRA = 2;
const palavras = [];
const inicios = []; for (const [fa, fb] of FAIXAS ?? [[0, total]]) for (let i = fa; i < fb; i += PED) inicios.push(i);
for (const ini of inicios) {
  const a = Math.max(0, ini - SOBRA), b = Math.min(total, ini + PED + SOBRA);
  const form = new FormData();
  form.append("file", new Blob([wav(pcmTodo.subarray(Math.floor(a * sr) * 2, Math.floor(b * sr) * 2))], { type: "audio/wav" }), "trecho.wav");
  form.append("model", "whisper-1"); form.append("language", "pt"); form.append("temperature", "0");
  form.append("response_format", "verbose_json"); form.append("timestamp_granularities[]", "word");
  const pr = promptPara(a, b); if (pr) form.append("prompt", pr);
  const r = await fetch(`${API}/v1/audio/transcriptions`, { method: "POST", body: form });
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
  const j = await r.json();
  const ws = j.words ?? (j.segments ?? []).flatMap((s) => s.words ?? []);
  let k = 0;
  for (const w of ws) { const s = a + w.start; if (s < ini || s >= ini + PED) continue; palavras.push({ t: String(w.word ?? w.text).trim(), ini: Math.round(s * 1000), fim: Math.round((a + w.end) * 1000) }); k++; }
  console.log(`${ini}s: ${k} palavras`);
}
fs.writeFileSync(`${dir}/${SAIDA}`, JSON.stringify(palavras));
console.log("total", palavras.length);
