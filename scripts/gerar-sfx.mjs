// Gera efeitos sonoros por síntese (livres de direitos) em public/sons/.
// Uso: node scripts/gerar-sfx.mjs
import { writeFile, mkdir } from "node:fs/promises";

const SR = 44100;
let semente = 12345;
const rand = () => ((semente = (semente * 1103515245 + 12345) >>> 0) / 4294967296) * 2 - 1;

function wav(amostras) {
  // normaliza para pico de -1 dBFS
  let pico = 0;
  for (const v of amostras) pico = Math.max(pico, Math.abs(v));
  const g = pico > 0 ? 0.89 / pico : 1;
  const pcm = Buffer.alloc(amostras.length * 2);
  amostras.forEach((v, i) => pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * g * 32767))), i * 2));
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

// filtro passa-baixa de 1 polo (frequência pode variar a cada amostra)
function passaBaixa() {
  let y = 0;
  return (x, fc) => { const a = 1 - Math.exp((-2 * Math.PI * fc) / SR); y += a * (x - y); return y; };
}
const env = (t, ataque, queda) => (t < ataque ? t / ataque : Math.exp(-(t - ataque) / queda));
const fade = (i, n, ini = 0.02, fim = 0.3) => Math.min(1, i / (ini * SR), (n - i) / (fim * SR));

// Impacto cinematográfico: queda de frequência + sub + ruído grave
function impacto(dur = 4) {
  const n = dur * SR, out = new Float32Array(n), lp = passaBaixa(); let fase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR, f = 38 + 90 * Math.exp(-t * 9);
    fase += (2 * Math.PI * f) / SR;
    const corpo = Math.sin(fase) * env(t, 0.004, 1.1);
    const ruido = lp(rand(), 180 + 1800 * Math.exp(-t * 14)) * env(t, 0.002, 0.35) * 2.5;
    out[i] = (corpo + ruido) * fade(i, n, 0.001, 0.5);
  }
  return out;
}

// Whoosh: ruído com filtro que sobe e desce
function whoosh(dur = 1.2) {
  const n = dur * SR, out = new Float32Array(n), lp = passaBaixa(), lp2 = passaBaixa();
  for (let i = 0; i < n; i++) {
    const p = i / n, forma = Math.sin(Math.PI * p) ** 2;
    const fc = 300 + 3500 * forma;
    const x = lp2(lp(rand(), fc), fc);
    out[i] = x * forma;
  }
  return out;
}

// Vento: ruído grave com rajadas lentas
function vento(dur = 8) {
  const n = dur * SR, out = new Float32Array(n), lp = passaBaixa(), lp2 = passaBaixa();
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const rajada = 0.55 + 0.25 * Math.sin(t * 0.9) + 0.2 * Math.sin(t * 2.3 + 1);
    const x = lp2(lp(rand(), 250 + 500 * rajada), 300 + 600 * rajada);
    out[i] = x * rajada * fade(i, n, 1.2, 2);
  }
  return out;
}

// Fogo: rumor grave + estalos aleatórios
function fogo(dur = 7) {
  const n = dur * SR, out = new Float32Array(n), lp = passaBaixa(), hp = passaBaixa();
  let estalo = 0, ef = 0;
  for (let i = 0; i < n; i++) {
    const base = lp(rand(), 400) * 0.8;
    if (Math.random() < 0.0009) { estalo = 0.6 + Math.random() * 0.8; ef = 0; }
    ef += 1;
    const branco = rand();
    const crack = (branco - hp(branco, 1500)) * estalo * Math.exp(-ef / (SR * 0.006));
    out[i] = (base + crack) * fade(i, n, 0.8, 1.5);
  }
  return out;
}

// Estrondo (vulcão/terremoto): ruído muito grave longo + impacto inicial
function estrondo(dur = 6) {
  const n = dur * SR, out = new Float32Array(n), lp = passaBaixa(), lp2 = passaBaixa();
  const imp = impacto(3);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const tremor = lp2(lp(rand(), 90), 120) * 6 * (0.7 + 0.3 * Math.sin(t * 7));
    out[i] = (tremor * env(t, 0.3, 2.5) + (i < imp.length ? imp[i] * 0.6 : 0)) * fade(i, n, 0.01, 1.5);
  }
  return out;
}

// Tambores de guerra: 3 batidas graves em ritmo de marcha
function tambores(dur = 5) {
  const n = dur * SR, out = new Float32Array(n);
  const batidas = [0, 0.55, 0.9, 1.6, 2.15, 2.5, 3.2, 3.75, 4.1];
  for (const b of batidas) {
    const forte = b % 1.6 === 0 ? 1 : 0.7;
    const lp = passaBaixa(); let fase = 0;
    const ini = Math.floor(b * SR);
    for (let i = ini; i < Math.min(n, ini + SR); i++) {
      const t = (i - ini) / SR, f = 55 + 70 * Math.exp(-t * 25);
      fase += (2 * Math.PI * f) / SR;
      out[i] += forte * (Math.sin(fase) * env(t, 0.002, 0.28) + lp(rand(), 900) * env(t, 0.001, 0.05) * 1.5);
    }
  }
  for (let i = 0; i < n; i++) out[i] *= fade(i, n, 0.001, 0.6);
  return out;
}

// Riser: ruído e tom que sobem até um corte (antes de revelações)
function riser(dur = 3) {
  const n = dur * SR, out = new Float32Array(n), lp = passaBaixa(); let fase = 0;
  for (let i = 0; i < n; i++) {
    const p = i / n, f = 80 + 600 * p * p;
    fase += (2 * Math.PI * f) / SR;
    out[i] = (lp(rand(), 400 + 6000 * p * p) * 1.2 + Math.sin(fase) * 0.3) * p * p * fade(i, n, 0.01, 0.03);
  }
  return out;
}

await mkdir("public/sons", { recursive: true });
const efeitos = { impacto, whoosh, vento, fogo, estrondo, tambores, riser };
for (const [nome, fn] of Object.entries(efeitos)) {
  await writeFile(`public/sons/sfx-${nome}.wav`, wav(fn()));
  console.log(`ok: public/sons/sfx-${nome}.wav`);
}
