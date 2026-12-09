// Gera uma batida simples (bumbo, palma, chimbal e melodia de sininho) para testar o clipe infantil.
// Uso: node scripts/gerar-batida-teste.mjs [segundos=12] [bpm=120]
import fs from "node:fs";
const seg = Number(process.argv[2] ?? 12), bpm = Number(process.argv[3] ?? 120);
const SR = 44100, N = Math.floor(seg * SR), beat = 60 / bpm;
const out = new Float32Array(N);
let seed = 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const add = (t0, dur, fn) => { const i0 = Math.floor(t0 * SR); for (let i = 0; i < dur * SR && i0 + i < N; i++) out[i0 + i] += fn(i / SR); };
const notas = [523.25, 659.25, 783.99, 659.25, 698.46, 880, 783.99, 659.25]; // dó mi sol mi fá lá sol mi
for (let k = 0; k * beat < seg; k++) {
  const t = k * beat;
  add(t, 0.35, (x) => Math.sin(2 * Math.PI * (55 + 90 * Math.exp(-x * 30)) * x) * Math.exp(-x * 9) * 0.9); // bumbo
  if (k % 2 === 1) add(t, 0.2, (x) => rnd() * Math.exp(-x * 25) * 0.45); // palma
  add(t + beat / 2, 0.05, (x) => rnd() * Math.exp(-x * 90) * 0.18); // chimbal
  const f = notas[k % notas.length];
  add(t, beat * 0.9, (x) => (Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x * 5) * 0.22); // sininho
}
let pico = 0; for (const v of out) pico = Math.max(pico, Math.abs(v));
const buf = Buffer.alloc(44 + N * 2);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 2, 4); buf.write("WAVEfmt ", 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) buf.writeInt16LE(Math.round((out[i] / pico) * 0.85 * 32767), 44 + i * 2);
fs.mkdirSync("public/infantil/teste", { recursive: true });
fs.writeFileSync("public/infantil/teste/batida.wav", buf);
console.log("ok public/infantil/teste/batida.wav", seg, "s", bpm, "bpm");
