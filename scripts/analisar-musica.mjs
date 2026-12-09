// Analisa um WAV mono 16 kHz: estima o BPM (autocorrelação do envelope de ataques),
// a fase da 1ª batida e a energia por segundo (para achar trechos instrumentais/quietos).
// Uso: node scripts/analisar-musica.mjs public/infantil/<slug>/mono16k.wav
import fs from "node:fs";
const buf = fs.readFileSync(process.argv[2]);
let off = 12, sr = 16000, dados = null;
while (off < buf.length) {
  const id = buf.toString("ascii", off, off + 4), tam = buf.readUInt32LE(off + 4);
  if (id === "fmt ") sr = buf.readUInt32LE(off + 12);
  if (id === "data") { dados = buf.subarray(off + 8, off + 8 + tam); break; }
  off += 8 + tam + (tam % 2);
}
const n = dados.length / 2, x = new Float32Array(n);
for (let i = 0; i < n; i++) x[i] = dados.readInt16LE(i * 2) / 32768;
const hop = 160, nf = Math.floor(n / hop); // 10 ms
const env = new Float32Array(nf);
for (let f = 0; f < nf; f++) { let s = 0; for (let i = 0; i < hop; i++) s += x[f * hop + i] ** 2; env[f] = Math.log(1e-6 + Math.sqrt(s / hop)); }
const onset = new Float32Array(nf);
for (let f = 1; f < nf; f++) onset[f] = Math.max(0, env[f] - env[f - 1]);
const media = onset.reduce((a, b) => a + b, 0) / nf;
for (let f = 0; f < nf; f++) onset[f] -= media;
let melhor = { bpm: 0, v: -Infinity };
const ac = (lag) => { let s = 0; for (let f = 0; f + lag < nf; f++) s += onset[f] * onset[f + lag]; return s; };
for (let bpm = 80; bpm <= 170; bpm += 0.25) {
  const lag = 6000 / bpm; const l0 = Math.floor(lag), fr = lag - l0;
  const v = (1 - fr) * ac(l0) + fr * ac(l0 + 1) + 0.5 * ac(Math.round(lag * 2));
  if (v > melhor.v) melhor = { bpm, v };
}
const periodo = 6000 / melhor.bpm; // em frames de 10 ms
let fase = { ms: 0, v: -Infinity };
for (let p = 0; p < periodo; p++) {
  let s = 0; for (let k = 0; p + k * periodo < nf; k++) s += onset[Math.round(p + k * periodo)];
  if (s > fase.v) fase = { ms: p * 10, v: s };
}
const porSeg = [];
for (let s = 0; s * 100 < nf; s++) { let e = 0, c = 0; for (let f = s * 100; f < Math.min(nf, s * 100 + 100); f++) { e += Math.exp(env[f]); c++; } porSeg.push(+(e / c).toFixed(3)); }
console.log(JSON.stringify({ bpm: melhor.bpm, inicioMs: fase.ms, duracao: n / sr }));
console.log("energia/s:", porSeg.join(" "));
