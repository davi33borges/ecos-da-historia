// Peças comuns às cenas do Titanic.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useT, entre, W, H } from "../roma2d/kit16";
import { criaMapa } from "../diad/kitD";
import { TERRA as T_AT, proj as P_AT } from "./mapaAtlantico";
import { TERRA as T_IL, proj as P_IL } from "./mapaIlhas";
import { SERIF, PAPEL, TINTA, VERMELHO, DOURADO } from "./textos";

export type Cena = React.FC<{ de: number; dur: number }>;
/** Tempo global (s) dentro da cena. */
export const useG = (de: number) => useT() + de;
export const pisca = (t: number, f = 0) => { const c = (t + f * 1.7) % 4.3; return c < 0.14 ? 1 - Math.abs(c - 0.07) / 0.07 : 0; };
export const vis = (g: number, a: number, b: number, e = 0.6) => entre(g, a, a + e) * (1 - entre(g, b - e, b));

export const AT = criaMapa(T_AT, P_AT);
export const IL = criaMapa(T_IL, P_IL);
export const LUGAR: Record<string, [number, number]> = {
  belfast: [-5.93, 54.6], southampton: [-1.4, 50.9], cherbourg: [-1.62, 49.65], queenstown: [-8.29, 51.85], wight: [-1.25, 50.72],
  naufragio: [-49.95, 41.73], novaYork: [-74.0, 40.7], carpathia: [-49.2, 41.25], californian: [-50.12, 42.08], halifax: [-63.57, 44.65],
};
export const ROTA: [number, number][] = [[-1.4, 50.9], [-1.0, 50.3], [-1.62, 49.65], [-4.5, 50.2], [-8.29, 51.85], [-12, 51.2], [-25, 47], [-40, 43.2], [-49.95, 41.73]];
export const ROTA_NY: [number, number][] = [[-49.95, 41.73], [-60, 40.6], [-70, 40.4], [-74.0, 40.7]];

/** Fundo de papel envelhecido para cartões e gráficos. */
export const Papel: React.FC<{ escuro?: boolean }> = ({ escuro }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <defs><radialGradient id="vinh" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></radialGradient></defs>
    <rect width={W} height={H} fill={escuro ? "#1a140e" : "#e9dfc6"} />
    <rect width={W} height={H} fill="url(#vinh)" />
  </svg>
);

/** Texto grande que aparece no centro (palavra-chave). */
export const Grande: React.FC<{ g: number; em: number; ate: number; texto: string; sub?: string; y?: number; cor?: string; tam?: number }> = ({ g, em, ate, texto, sub, y = 420, cor = "#f4ecda", tam = 96 }) => {
  const k = vis(g, em, ate, 0.5);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: y, textAlign: "center", opacity: k, fontFamily: SERIF, transform: `scale(${0.94 + 0.06 * k})` }}>
      <div style={{ fontSize: tam, fontWeight: 700, color: cor, textShadow: "0 4px 24px rgba(0,0,0,.8)", lineHeight: 1.05 }}>{texto}</div>
      {sub && <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: 6, color: "#e6d2a8", marginTop: 10, textShadow: "0 2px 10px rgba(0,0,0,.8)", textTransform: "uppercase" }}>{sub}</div>}
    </div>
  );
};

/** Lista que entra item a item, presa às palavras. */
export const ListaG: React.FC<{ g: number; itens: [number, string][]; ate: number; x?: number; y?: number; tam?: number; claro?: boolean }> = ({ g, itens, ate, x = 120, y = 300, tam = 46, claro = true }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: SERIF }}>
    {itens.map(([em, txt], i) => {
      const k = vis(g, em, ate, 0.45);
      return <div key={i} style={{ opacity: k, transform: `translateX(${(1 - k) * -24}px)`, fontSize: tam, fontWeight: 700, color: claro ? "#f4ecda" : TINTA, textShadow: claro ? "0 2px 12px rgba(0,0,0,.8)" : "none", marginBottom: 10 }}><span style={{ color: DOURADO }}>— </span>{txt}</div>;
    })}
  </div>
);

/** Carimbo solto (EM DEBATE, MITO…). */
export const Carimbo: React.FC<{ g: number; em: number; ate: number; texto: string; x: number; y: number; rot?: number; tam?: number }> = ({ g, em, ate, texto, x, y, rot = -8, tam = 54 }) => {
  const c = entre(g, em, em + 0.25), k = 1 - entre(g, ate - 0.4, ate);
  return <div style={{ position: "absolute", left: x, top: y, opacity: c * k, transform: `rotate(${rot}deg) scale(${1.7 - 0.7 * c})`, border: `6px solid ${VERMELHO}`, color: VERMELHO, padding: "6px 22px", fontFamily: SERIF, fontWeight: 700, fontSize: tam, letterSpacing: 6, background: "rgba(239,230,210,.92)" }}>{texto}</div>;
};

export const Escuro: React.FC<{ k: number }> = ({ k }) => (k > 0 ? <AbsoluteFill style={{ background: "#000", opacity: k }} /> : null);
export { SERIF, PAPEL, TINTA, VERMELHO, DOURADO };
