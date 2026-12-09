// Kit do projeto de clipes musicais infantis (16:9, 1920x1080, 30 fps).
// Tudo depende do frame. O ritmo vem do BPM da música: "b" = batidas desde o início.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fredoka";
import type { Pose } from "./Crianca";

const { fontFamily } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
export const FONTE_INF = fontFamily;
export const W = 1920, H = 1080;

export type Palavra = { t: string; ini: number; fim: number }; // ms
export type Linha = { ini: number; fim: number; palavras: Palavra[]; secao?: string; n?: number };
export type Secao = { tipo: "intro" | "estrofe" | "refrao" | "ponte" | "final" | "interludio"; nome?: string; de: number; ate: number }; // ms
export type Musica = { titulo: string; bpm: number; inicioMs: number; secoes: Secao[]; letra: Linha[]; audio?: string };

/** ms absolutos a partir do frame local + início da Sequence. */
export const useMs = (deMs = 0) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return deMs + (f / fps) * 1000;
};
export const batidas = (ms: number, m: { bpm: number; inicioMs: number }) => (ms - m.inicioMs) / (60000 / m.bpm);
/** 1 no instante da batida, caindo rápido até a próxima. */
export const pulso = (b: number, k = 5) => Math.exp(-((b % 1) + 1) % 1 * k);

// ---------- Passos de dança (repetem no ritmo) ----------
export type Passo = "aceno" | "pulinho" | "balanco" | "estrela" | "bracosCima" | "tchau" | "palmas" | "giro" | "parado";
const S = Math.sin, P = Math.PI;
export function passo(nome: Passo, b: number, defasagem = 0): Pose {
  const x = b + defasagem;
  const bat = Math.abs(S(P * x)); // 0..1 a cada batida
  const base: Pose = { cabeca: 6 * S(P * x), boca: 0.45 + 0.4 * bat, esmaga: pulso(x) };
  switch (nome) {
    case "aceno":
      return { ...base, bracoE: 122 + 16 * S(2 * P * x), bracoD: 25 + 10 * bat, inclina: 5 * S(P * x) };
    case "pulinho":
      return { ...base, pulo: 55 * bat, bracoE: 55 + 45 * bat, bracoD: 55 + 45 * bat, pernaE: 4 + 8 * bat, pernaD: 4 + 8 * bat, esmaga: 0 };
    case "balanco":
      return { ...base, inclina: 11 * S(P * x / 2), bracoE: 35 + 30 * Math.max(0, S(P * x / 2)), bracoD: 35 + 30 * Math.max(0, -S(P * x / 2)), pernaE: 6 + 6 * Math.max(0, S(P * x / 2)), pernaD: 6 + 6 * Math.max(0, -S(P * x / 2)) };
    case "estrela": {
      const a = (1 - Math.cos(P * x)) / 2; // abre/fecha a cada batida
      return { ...base, bracoE: 25 + 105 * a, bracoD: 25 + 105 * a, pernaE: 3 + 16 * a, pernaD: 3 + 16 * a, pulo: 30 * bat };
    }
    case "bracosCima":
      return { ...base, bracoE: 128 + 10 * S(P * x), bracoD: 128 - 10 * S(P * x), inclina: 7 * S(P * x), pulo: 18 * bat };
    case "tchau":
      return { ...base, bracoE: 122 + 18 * S(3 * P * x), bracoD: 18, boca: 0.8 };
    case "palmas": {
      const a = Math.abs(S(P * x));
      return { ...base, bracoE: 100 - 45 * a, bracoD: 100 - 45 * a, pulo: 10 * a };
    }
    case "giro":
      return { ...base, giro: (x / 4) % 1, bracoE: 95, bracoD: 95, pulo: 12 * bat };
    case "parado":
      return { ...base, bracoE: 15 + 4 * S(P * x / 2), bracoD: 15 + 4 * S(P * x / 2), esmaga: 0, cabeca: 3 * S(P * x / 2) };
  }
}
/** Piscada a cada ~3 s, diferente por personagem. */
export const piscada = (ms: number, semente = 0) => {
  const ciclo = 3100 + semente * 370, t = (ms + semente * 900) % ciclo;
  return t < 140 ? 1 - Math.abs(t - 70) / 70 : 0;
};

// ---------- Fundos ----------
export const Xadrez: React.FC<{ a: string; b: string; ms: number; lado?: number }> = ({ a, b, ms, lado = 150 }) => {
  const d = (ms / 1000) * 40;
  const id = `xz${a.slice(1)}${b.slice(1)}`;
  return (
    <>
      <defs>
        <pattern id={id} width={lado * 2} height={lado * 2} patternUnits="userSpaceOnUse" patternTransform={`rotate(45) translate(${d} ${d})`}>
          <rect width={lado * 2} height={lado * 2} fill={a} />
          <rect width={lado} height={lado} fill={b} />
          <rect x={lado} y={lado} width={lado} height={lado} fill={b} />
        </pattern>
        <radialGradient id={`${id}v`} cx="50%" cy="45%" r="75%">
          <stop offset="55%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.35} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id}v)`} />
    </>
  );
};

export const Raios: React.FC<{ a: string; b: string; ms: number; n?: number; cx?: number; cy?: number }> = ({ a, b, ms, n = 18, cx = W / 2, cy = H * 0.45 }) => {
  const giro = (ms / 1000) * 9;
  const R = 2400;
  const fatias = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * P, a1 = ((i + 0.5) / n) * 2 * P;
    fatias.push(<path key={i} d={`M0 0 L${R * Math.cos(a0)} ${R * S(a0)} L${R * Math.cos(a1)} ${R * S(a1)}Z`} fill={b} />);
  }
  const id = `rp${a.slice(1)}`;
  return (
    <>
      <defs>
        <pattern id={id} width={26} height={26} patternUnits="userSpaceOnUse"><circle cx={13} cy={13} r={4} fill="#fff" opacity={0.13} /></pattern>
        <radialGradient id={`${id}g`} cx="50%" cy="45%" r="60%"><stop offset="0%" stopColor="#fff" stopOpacity={0.35} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={a} />
      <g transform={`translate(${cx} ${cy}) rotate(${giro})`}>{fatias}</g>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id}g)`} />
    </>
  );
};

export const Bolinhas: React.FC<{ a: string; b: string; ms: number }> = ({ a, b, ms }) => {
  const d = (ms / 1000) * 30;
  const id = `bo${a.slice(1)}${b.slice(1)}`;
  return (
    <>
      <defs>
        <pattern id={id} width={120} height={120} patternUnits="userSpaceOnUse" patternTransform={`translate(${d} ${-d * 0.5})`}>
          <rect width={120} height={120} fill={a} />
          <circle cx={30} cy={30} r={22} fill={b} />
          <circle cx={90} cy={90} r={22} fill={b} />
        </pattern>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} />
    </>
  );
};

/** Notas musicais e estrelinhas subindo (determinístico). */
export const Enfeites: React.FC<{ ms: number; cor?: string; qtd?: number }> = ({ ms, cor = "#ffffff", qtd = 10 }) => {
  const t = ms / 1000;
  const itens = [];
  for (let i = 0; i < qtd; i++) {
    const x = ((i * 397) % W) + 40 * S(t * 1.3 + i);
    const vel = 70 + (i % 4) * 25;
    const y = H + 80 - ((t * vel + i * 211) % (H + 200));
    const rot = 15 * S(t * 2 + i);
    const s = 0.7 + (i % 3) * 0.25;
    itens.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={0.85}>
        {i % 2 === 0
          ? <g fill={cor}><ellipse cx={-14} cy={22} rx={16} ry={12} transform="rotate(-20 -14 22)" /><rect x={-2} y={-34} width={7} height={56} /><path d="M5 -34 Q30 -28 28 -6 Q22 -20 5 -20Z" /></g>
          : <path fill={cor} d="M0 -26 L7 -8 L26 -8 L11 4 L17 23 L0 12 L-17 23 L-11 4 L-26 -8 L-7 -8Z" />}
      </g>,
    );
  }
  return <g>{itens}</g>;
};

/** Confete caindo (para o refrão). */
export const Confete: React.FC<{ ms: number; cores?: string[] }> = ({ ms, cores = ["#ffd60a", "#ff006e", "#3a86ff", "#06d6a0", "#ffffff"] }) => {
  const t = ms / 1000;
  return (
    <g>
      {Array.from({ length: 40 }, (_, i) => {
        const x = (i * 151) % W + 30 * S(t * 2 + i);
        const y = ((t * (160 + (i % 5) * 40) + i * 97) % (H + 100)) - 50;
        return <rect key={i} x={x} y={y} width={18} height={10} rx={2} fill={cores[i % cores.length]} transform={`rotate(${(t * 200 + i * 40) % 360} ${x + 9} ${y + 5})`} />;
      })}
    </g>
  );
};

/** Câmera com "pulsinho" de zoom em cada batida. */
export const CameraRitmo: React.FC<{ b: number; z?: number; x?: number; y?: number; forca?: number; children: React.ReactNode }> = ({ b, z = 1, x = 0, y = 0, forca = 0.018, children }) => {
  const zz = z * (1 + forca * pulso(b, 6));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
      <g transform={`translate(${W / 2} ${H / 2}) scale(${zz}) translate(${-W / 2 + x} ${-H / 2 + y})`}>{children}</g>
    </svg>
  );
};

// ---------- Legenda de karaokê ----------
export const Karaoke: React.FC<{ letra: Linha[]; ms: number; cor?: string }> = ({ letra, ms, cor = "#ffd60a" }) => {
  const { fps } = useVideoConfig();
  // a linha atual é a última que já começou (troca junto com a cena), e some 700 ms depois do fim se não vier outra
  let i = -1;
  for (let k = 0; k < letra.length; k++) if (ms >= letra[k].ini - 250) i = k;
  if (i < 0 || ms > letra[i].fim + 700) return null;
  const l = letra[i];
  const entra = spring({ frame: ((ms - (l.ini - 250)) / 1000) * fps, fps, config: { damping: 13, stiffness: 200 } });
  return (
    <div style={{ position: "absolute", left: 60, right: 60, bottom: 46, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 22px", transform: `translateY(${(1 - entra) * 60}px)`, opacity: entra }}>
      {l.palavras.map((p, k) => {
        const cantada = ms >= p.ini;
        const pop = cantada ? spring({ frame: ((ms - p.ini) / 1000) * fps, fps, config: { damping: 9, stiffness: 300 } }) : 0;
        const ativa = cantada && ms < p.fim + 80;
        return (
          <span key={k} style={{
            display: "inline-block", fontFamily: FONTE_INF, fontWeight: 700, fontSize: 82, lineHeight: 1.1,
            color: cantada ? cor : "#ffffff",
            transform: `translateY(${ativa ? -14 * S(P * Math.min(1, pop)) : 0}px) scale(${cantada ? 0.9 + 0.1 * pop + (ativa ? 0.06 : 0) : 0.9})`,
            WebkitTextStroke: "10px #2a1450", paintOrder: "stroke", textShadow: "0 7px 0 rgba(20,8,40,0.55)",
          }}>{p.t.toUpperCase()}</span>
        );
      })}
    </div>
  );
};

/** Título grande com pulo (intro / fim). */
export const Titulo: React.FC<{ texto: string; ms: number; deMs?: number; y?: number; tam?: number; cor?: string }> = ({ texto, ms, deMs = 0, y = 300, tam = 140, cor = "#ffd60a" }) => {
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center" }}>
      {texto.split("").map((c, i) => {
        const s = spring({ frame: ((ms - deMs - i * 45) / 1000) * fps, fps, config: { damping: 8, stiffness: 180 } });
        const bob = 8 * S((ms / 1000) * 4 + i * 0.6);
        return (
          <span key={i} style={{ display: "inline-block", whiteSpace: "pre", fontFamily: FONTE_INF, fontWeight: 700, fontSize: tam, color: i % 2 ? "#ffffff" : cor, WebkitTextStroke: "14px #2a1450", paintOrder: "stroke", textShadow: "0 10px 0 rgba(20,8,40,0.5)", transform: `translateY(${(1 - s) * -300 + bob}px) scale(${interpolate(s, [0, 1], [0.3, 1])})` }}>{c}</span>
        );
      })}
    </div>
  );
};
