// Gera uma trilha de fundo (pad de acordes + graves + sinos suaves) em loop sem emenda.
// Uso: node scripts/gerar-trilha.mjs <saida.wav> [epico|tenso|reflexivo] [segundos por acorde = 8]
// Tudo sintetizado aqui (sem downloads). Tocar com <Trilha> de src/Sons.tsx, que abaixa sob a voz.
import { writeFile } from "node:fs/promises";

const [SAIDA = "public/trilha.wav", HUMOR = "epico", SEG = "8"] = process.argv.slice(2);
const SR = 32000, PASSO = Number(SEG);
const nota = (n) => 440 * Math.pow(2, (n - 69) / 12); // número MIDI → Hz
// progressões (notas MIDI de cada acorde)
const HUMORES = {
  epico: [[45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [48, 55, 60, 64, 67], [43, 50, 55, 59, 62]],          // Am F C G
  tenso: [[38, 45, 50, 53, 57], [34, 41, 46, 50, 53], [43, 50, 55, 58, 62], [45, 52, 57, 61, 64]],          // Dm Bb Gm A
  reflexivo: [[48, 55, 60, 64, 67], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [43, 50, 55, 59, 62]],      // C Am F G
};
const acordes = HUMORES[HUMOR] ?? HUMORES.epico;
const CICLO = acordes.length * PASSO * 2;          // a progressão toca 2x (variação dos sinos)
const N = Math.round(CICLO * SR);
const L = new Float32Array(N), R = new Float32Array(N);
let semente = 7;
const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);

// envelope de um acorde: entra em 2,5 s, sai em 2,5 s, sobrepondo o próximo (periódico no ciclo)
function env(t, ini) {
  let d = t - ini; if (d < -CICLO / 2) d += CICLO; if (d > CICLO / 2) d -= CICLO;
  const a = 2.5;
  if (d < -a || d > PASSO + a) return 0;
  if (d < a) return 0.5 - 0.5 * Math.cos((Math.PI * (d + a)) / (2 * a));
  if (d > PASSO - a) return 0.5 + 0.5 * Math.cos((Math.PI * (d - (PASSO - a))) / (2 * a));
  return 1;
}
for (let c = 0; c < acordes.length * 2; c++) {
  const ac = acordes[c % acordes.length], ini = c * PASSO;
  for (let i = 0; i < N; i++) {
    const t = i / SR, e = env(t, ini);
    if (e === 0) continue;
    let l = 0, r = 0;
    ac.forEach((m, k) => {
      const f = nota(m + (k === 0 ? 0 : 12));         // pad uma oitava acima, raiz no grave
      const trem = 1 + 0.08 * Math.sin(2 * Math.PI * (0.13 + k * 0.03) * t + k);
      const v = (Math.sin(2 * Math.PI * (f + 0.18) * t) + 0.25 * Math.sin(4 * Math.PI * f * t) + 0.08 * Math.sin(6 * Math.PI * f * t)) * trem;
      const w = (Math.sin(2 * Math.PI * (f - 0.18) * t) + 0.25 * Math.sin(4 * Math.PI * f * t + 1) + 0.08 * Math.sin(6 * Math.PI * f * t + 2)) * trem;
      const peso = k === 0 ? 0.5 : 0.16;
      l += v * peso * (k % 2 ? 0.8 : 1); r += w * peso * (k % 2 ? 1 : 0.8);
    });
    const sub = Math.sin(2 * Math.PI * nota(ac[0] - 12) * t) * 0.35;   // grave longo
    L[i] += (l + sub) * e; R[i] += (r + sub) * e;
  }
  // sinos: 3 notas do acorde, duas oitavas acima, espaçadas e bem suaves
  for (let b = 0; b < 3; b++) {
    const t0 = ini + 1 + b * (PASSO / 3) + rnd() * 0.8, f = nota(ac[1 + Math.floor(rnd() * 4)] + 24);
    const i0 = Math.floor(t0 * SR);
    for (let j = 0; j < SR * 4; j++) {
      const i = (i0 + j) % N, tt = j / SR, dec = Math.exp(-tt * 1.6) * Math.min(1, tt * 200);
      const s = (Math.sin(2 * Math.PI * f * tt) + 0.3 * Math.sin(2 * Math.PI * f * 2.76 * tt)) * dec * 0.12;
      L[i] += s * (b % 2 ? 0.6 : 1); R[i] += s * (b % 2 ? 1 : 0.6);
    }
  }
}
// reverberação simples: 4 ecos com realimentação, aplicados em 2 voltas para o rabo fechar o loop
const ecos = [0.0297, 0.0371, 0.0411, 0.0437].map((s) => Math.round(s * SR * 4));
for (let volta = 0; volta < 2; volta++) {
  for (const d of ecos) {
    for (let i = 0; i < N; i++) {
      const j = (i - d + N) % N;
      L[i] += R[j] * 0.22; R[i] += L[j] * 0.22;
    }
  }
}
// passa-baixa suave (tira o "chiado") e normaliza com pico em -12 dB
let pl = 0, pr = 0, max = 0;
for (let volta = 0; volta < 2; volta++) for (let i = 0; i < N; i++) { pl += (L[i] - pl) * 0.18; pr += (R[i] - pr) * 0.18; if (volta) { L[i] = pl; R[i] = pr; max = Math.max(max, Math.abs(pl), Math.abs(pr)); } }
const ganho = 0.25 / max;
const pcm = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) { pcm.writeInt16LE(Math.round(L[i] * ganho * 32767), i * 4); pcm.writeInt16LE(Math.round(R[i] * ganho * 32767), i * 4 + 2); }
const h = Buffer.alloc(44);
h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8); h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22);
h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
await writeFile(SAIDA, Buffer.concat([h, pcm]));
console.log(`ok: ${SAIDA} (${HUMOR}, loop de ${CICLO} s)`);
