// Kit dos Shorts verticais do canal (1080x1920): visor que enquadra cenas 16:9 em pé,
// cabeçalho fixo "ECOS DA HISTÓRIA", textos de tela e o esqueleto do Short (planos + legenda + áudio).
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { entre } from "../roma2d/kit16";
import { LegendaPalavras, FONTE, OURO } from "../curta/kit";
import { Trilha } from "../Sons";
import { SERIF, VERMELHO } from "../titanic/textos";

export { entre, FONTE, OURO, SERIF, VERMELHO };
export const VW = 1080, VH = 1920;
type Cap = { text: string; startMs: number; endMs: number };

/** Tempo da narração: w("frase") = segundo em que a frase começa. */
export function criaTempo(CAP: Cap[]) {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const PAL: { w: string; a: number; b: number }[] = [];
  for (const c of CAP) for (const x of norm(c.text)) PAL.push({ w: x, a: c.startMs / 1000, b: c.endMs / 1000 });
  const busca = (frase: string, apos: number) => {
    const alvo = norm(frase);
    for (let i = 0; i <= PAL.length - alvo.length; i++) {
      if (PAL[i].a < apos) continue;
      if (alvo.every((x, k) => PAL[i + k].w === x)) return i;
    }
    throw new Error(`Frase não encontrada na narração: "${frase}" (depois de ${apos}s)`);
  };
  const w = (frase: string, apos = 0) => PAL[busca(frase, apos)].a;
  const wf = (frase: string, apos = 0) => { const i = busca(frase, apos); return PAL[i + norm(frase).length - 1].b; };
  return { w, wf, FIM: CAP[CAP.length - 1].endMs / 1000 };
}

/** Tempo global (s) dentro de um plano que começa em `de`. */
export const useG = (de: number) => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return de + f / fps; };
export const vis = (g: number, a: number, b: number, e = 0.35) => entre(g, a, a + e) * (1 - entre(g, b - e, b));
export const pisca = (t: number, f = 0) => { const c = (t + f * 1.7) % 4.3; return c < 0.14 ? 1 - Math.abs(c - 0.07) / 0.07 : 0; };
/** Interpola câmera por chaves [t, cx, cy, z]. */
export const cam = (g: number, ch: [number, number, number, number][]) => {
  const ts = ch.map((c) => c[0]);
  const f = (i: number) => (ch.length === 1 ? ch[0][i] : interpolate(g, ts, ch.map((c) => c[i]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => x * x * (3 - 2 * x) }));
  return { cx: f(1), cy: f(2), z: f(3) };
};

/** Enquadra um mundo 16:9 (1920x1080) em pé: z=1 mostra a altura inteira (1080) e 607 de largura. */
export const Visor: React.FC<{ cx: number; cy: number; z?: number; tremor?: number; children: React.ReactNode }> = ({ cx, cy, z = 1, tremor = 0, children }) => {
  const f = useCurrentFrame();
  const vh = 1080 / z, vw = (vh * VW) / VH;
  const tx = tremor ? Math.sin(f * 2.1) * tremor : 0, ty = tremor ? Math.cos(f * 2.7) * tremor : 0;
  return (
    <svg width={VW} height={VH} viewBox={`${cx - vw / 2 + tx} ${cy - vh / 2 + ty} ${vw} ${vh}`} style={{ position: "absolute", left: 0, top: 0 }}>
      {children}
    </svg>
  );
};

/** Nome do canal fixo no topo. */
export const Cabecalho: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 170, background: "linear-gradient(#000c 0%, #0008 60%, #0000 100%)", textAlign: "center", paddingTop: 54 }}>
    <div style={{ display: "inline-flex", alignItems: "center", gap: 22, fontFamily: SERIF, fontWeight: 700, fontSize: 50, letterSpacing: 9, color: "#f4ecda", textShadow: "0 3px 12px #000" }}>
      <span style={{ width: 60, height: 3, background: OURO }} />ECOS DA HISTÓRIA<span style={{ width: 60, height: 3, background: OURO }} />
    </div>
  </div>
);

const usePopIn = (g: number, em: number) => {
  const { fps } = useVideoConfig();
  return g < em ? 0 : spring({ frame: (g - em) * fps, fps, config: { damping: 13, stiffness: 170 } });
};

/** Texto grande que estoura no centro (y = topo do bloco, em px da tela). */
export const Pop: React.FC<{ g: number; em: number; ate: number; texto: string; y?: number; tam?: number; cor?: string; fundo?: string; sub?: string }> = ({ g, em, ate, texto, y = 300, tam = 92, cor = "#fff8ea", fundo, sub }) => {
  const p = usePopIn(g, em), sai = 1 - entre(g, ate - 0.25, ate);
  if (p <= 0 || sai <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: y, textAlign: "center", opacity: sai * Math.min(1, p * 1.5), transform: `scale(${0.7 + 0.3 * p})` }}>
      <span style={{ display: "inline-block", fontFamily: FONTE, fontWeight: 900, fontSize: tam, lineHeight: 1.02, color: cor, background: fundo, padding: fundo ? "10px 26px" : 0, textShadow: "0 6px 0 rgba(0,0,0,.35), 0 0 22px rgba(0,0,0,.6)", WebkitTextStroke: "2px rgba(30,20,12,.5)", paintOrder: "stroke" }}>{texto}</span>
      {sub && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: tam * 0.4, color: OURO, marginTop: 8, textShadow: "0 2px 10px #000" }}>{sub}</div>}
    </div>
  );
};

/** Etiqueta de nome (pessoa ou lugar). */
export const Etiqueta: React.FC<{ g: number; em: number; ate: number; nome: string; sub?: string; y?: number; lado?: "esq" | "dir" }> = ({ g, em, ate, nome, sub, y = 1080, lado = "esq" }) => {
  const k = entre(g, em, em + 0.35) * (1 - entre(g, ate - 0.3, ate));
  if (k <= 0) return null;
  const pos = lado === "esq" ? { left: 60 } : { right: 60 };
  return (
    <div style={{ position: "absolute", top: y, ...pos, opacity: k, transform: `translateX(${(1 - k) * (lado === "esq" ? -40 : 40)}px)`, textAlign: lado === "esq" ? "left" : "right" }}>
      <div style={{ display: "inline-block", background: "rgba(20,14,10,.88)", borderLeft: lado === "esq" ? `8px solid ${OURO}` : undefined, borderRight: lado === "dir" ? `8px solid ${OURO}` : undefined, padding: "14px 26px" }}>
        <div style={{ fontFamily: FONTE, fontWeight: 900, fontSize: 64, color: "#fff8ea", lineHeight: 1 }}>{nome}</div>
        {sub && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: OURO, marginTop: 6 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Data em placa de papel. */
export const DataV: React.FC<{ g: number; em: number; ate: number; l1: string; l2?: string; y?: number }> = ({ g, em, ate, l1, l2, y = 230 }) => {
  const p = usePopIn(g, em), sai = 1 - entre(g, ate - 0.3, ate);
  if (p <= 0 || sai <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 0, right: 0, textAlign: "center", opacity: sai }}>
      <div style={{ display: "inline-block", background: "#efe6d2", padding: "14px 40px", transform: `rotate(-2deg) scale(${0.8 + 0.2 * p})`, boxShadow: "0 10px 30px rgba(0,0,0,.5)" }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 78, color: "#2a2118", lineHeight: 1 }}>{l1}</div>
        {l2 && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 36, color: VERMELHO, letterSpacing: 3, marginTop: 4 }}>{l2}</div>}
      </div>
    </div>
  );
};

/** Número que conta até o valor. */
export const NumeroV: React.FC<{ g: number; em: number; ate: number; valor: number; rotulo: string; prefixo?: string; sufixo?: string; y?: number; cor?: string; contar?: number; tam?: number }> = ({ g, em, ate, valor, rotulo, prefixo = "", sufixo = "", y = 280, cor = OURO, contar = 1.0, tam = 200 }) => {
  const k = entre(g, em, em + 0.3) * (1 - entre(g, ate - 0.3, ate));
  if (k <= 0) return null;
  const v = Math.round(valor * entre(g, em, em + contar));
  return (
    <div style={{ position: "absolute", top: y, left: 0, right: 0, textAlign: "center", opacity: k }}>
      <div style={{ fontFamily: FONTE, fontWeight: 900, fontSize: tam, lineHeight: 0.95, color: cor, textShadow: "0 8px 0 rgba(0,0,0,.35), 0 0 30px rgba(0,0,0,.6)" }}>{prefixo}{v.toLocaleString("pt-BR")}{sufixo}</div>
      <div style={{ fontFamily: FONTE, fontWeight: 800, fontSize: 52, color: "#fff8ea", textShadow: "0 3px 12px #000" }}>{rotulo}</div>
    </div>
  );
};

/** Lista que entra item a item. */
export const ListaV: React.FC<{ g: number; itens: [number, string][]; ate: number; y?: number; tam?: number }> = ({ g, itens, ate, y = 240, tam = 60 }) => {
  const sai = 1 - entre(g, ate - 0.3, ate);
  return (
    <div style={{ position: "absolute", top: y, left: 70, right: 70, opacity: sai }}>
      {itens.map(([em, txt], i) => {
        const k = entre(g, em, em + 0.3);
        return k > 0 ? (
          <div key={i} style={{ opacity: k, transform: `translateX(${(1 - k) * -60}px)`, marginBottom: 14 }}>
            <span style={{ display: "inline-block", fontFamily: FONTE, fontWeight: 900, fontSize: tam, color: "#fff8ea", background: "rgba(20,14,10,.82)", padding: "6px 22px", borderLeft: `8px solid ${OURO}` }}>{txt}</span>
          </div>
        ) : null;
      })}
    </div>
  );
};

/** Carimbo vermelho torto. */
export const CarimboV: React.FC<{ g: number; em: number; ate: number; texto: string; y?: number; rot?: number; tam?: number }> = ({ g, em, ate, texto, y = 600, rot = -8, tam = 96 }) => {
  const k = entre(g, em, em + 0.18), sai = 1 - entre(g, ate - 0.25, ate);
  if (k <= 0 || sai <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 0, right: 0, textAlign: "center", opacity: sai }}>
      <span style={{ display: "inline-block", fontFamily: SERIF, fontWeight: 700, fontSize: tam, color: "#c8282a", border: "9px solid #c8282a", padding: "4px 30px", background: "rgba(245,236,218,.88)", transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * k})`, letterSpacing: 4 }}>{texto}</span>
    </div>
  );
};

/** Citação entre aspas. */
export const Fala: React.FC<{ g: number; em: number; ate: number; texto: string; fonte?: string; y?: number; tam?: number }> = ({ g, em, ate, texto, fonte, y = 260, tam = 76 }) => {
  const k = entre(g, em, em + 0.35) * (1 - entre(g, ate - 0.3, ate));
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 60, right: 60, textAlign: "center", opacity: k }}>
      <div style={{ display: "inline-block", background: "rgba(239,230,210,.95)", padding: "26px 36px", boxShadow: "0 12px 40px rgba(0,0,0,.55)", transform: `translateY(${(1 - k) * 30}px)` }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: tam, color: "#2a2118", lineHeight: 1.1 }}>{texto}</div>
        {fonte && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 32, color: VERMELHO, marginTop: 12, letterSpacing: 2 }}>{fonte}</div>}
      </div>
    </div>
  );
};

/** Clarão de corte. */
export const Clarao: React.FC<{ g: number; em: number; cor?: string }> = ({ g, em, cor = "#fff" }) => {
  const k = g >= em && g < em + 0.35 ? 1 - (g - em) / 0.35 : 0;
  return k > 0 ? <AbsoluteFill style={{ background: cor, opacity: k * 0.85 }} /> : null;
};

const Grao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.45) 100%)" }} />
      <svg width={VW} height={VH} style={{ position: "absolute", opacity: 0.07, mixBlendMode: "overlay" }}>
        <filter id="graoV"><feTurbulence baseFrequency="0.9" numOctaves="2" seed={f % 7} /></filter>
        <rect width={VW} height={VH} filter="url(#graoV)" />
      </svg>
    </AbsoluteFill>
  );
};

export type Plano = { a: string; apos?: number; el: React.FC<{ de: number; dur: number }> };

/** Esqueleto do Short: planos cortados na fala, legenda palavra a palavra, cabeçalho, narração e trilha. */
export const ShortV: React.FC<{ planos: Plano[]; w: (f: string, a?: number) => number; FIM: number; captions: Cap[]; pasta: string; trilha: string; hasAudio: boolean }> = ({ planos, w, FIM, captions, pasta, trilha, hasAudio }) => {
  const { fps } = useVideoConfig();
  const des = planos.map((p, i) => (i === 0 ? 0 : w(p.a, p.apos ?? 0) - 0.12));
  return (
    <AbsoluteFill style={{ background: "#0d0a08" }}>
      {planos.map((p, i) => {
        const de = des[i], ate = des[i + 1] ?? FIM + 1.2;
        const El = p.el;
        return (
          <Sequence key={i} from={Math.round(de * fps)} durationInFrames={Math.max(1, Math.round((ate - de) * fps))} layout="none">
            <AbsoluteFill><El de={de} dur={ate - de} /></AbsoluteFill>
          </Sequence>
        );
      })}
      <Grao />
      <LegendaPalavras captions={captions as never} topo={0.75} />
      <Cabecalho />
      {hasAudio && <Audio src={staticFile(`shorts/${pasta}/narracao.wav`)} />}
      {hasAudio && <Trilha src={`trilhas/${trilha}.wav`} captions={captions} fala={0.08} pausa={0.2} />}
    </AbsoluteFill>
  );
};
