// Textos sóbrios no estilo da referência: rótulo de pessoa, cartão de data, CONCEITO, frase com carimbo, contador, título de capítulo e alfinete de mapa.
import React from "react";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { entre, W } from "../roma2d/kit16";

export const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
export const PAPEL = "#efe6d2", TINTA = "#2a2118", VERMELHO = "#9c2a22", DOURADO = "#c9a45a";
const vis = (t: number, em: number, ate: number, e = 0.6) => entre(t, em, em + e) * (1 - entre(t, ate - e, ate));

/** Nome e função de uma pessoa, embaixo à esquerda (ou à direita). */
export const Rotulo: React.FC<{ t: number; em: number; ate: number; nome: string; sub: string; lado?: "esq" | "dir"; y?: number }> = ({ t, em, ate, nome, sub, lado = "esq", y = 110 }) => {
  const k = vis(t, em, ate, 0.7);
  return (
    <div style={{ position: "absolute", [lado === "esq" ? "left" : "right"]: 110, bottom: y, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, fontFamily: SERIF, textAlign: lado === "esq" ? "left" : "right", background: "linear-gradient(90deg, rgba(16,12,8,.55), rgba(16,12,8,.35))", padding: "10px 26px 12px", borderRadius: 6 }}>
      <div style={{ fontWeight: 700, fontSize: 52, color: "#f4ecda", letterSpacing: 2, textShadow: "0 2px 12px rgba(0,0,0,.75)" }}>{nome}</div>
      <div style={{ height: 2, width: 360 * k, background: DOURADO, margin: "6px 0", marginLeft: lado === "dir" ? "auto" : 0 }} />
      <div style={{ fontWeight: 600, fontSize: 25, color: "#e6d2a8", letterSpacing: 4, textShadow: "0 2px 10px rgba(0,0,0,.75)", textTransform: "uppercase" }}>{sub}</div>
    </div>
  );
};

/** Cartão de data e lugar no alto, à direita. */
export const Data: React.FC<{ t: number; em: number; ate: number; linha1: string; linha2?: string; lado?: "esq" | "dir" }> = ({ t, em, ate, linha1, linha2, lado = "dir" }) => {
  const k = vis(t, em, ate);
  return (
    <div style={{ position: "absolute", [lado === "dir" ? "right" : "left"]: 90, top: 80, opacity: k, fontFamily: SERIF, textAlign: lado === "dir" ? "right" : "left", transform: `translateY(${(1 - k) * -10}px)`, background: "rgba(16,12,8,.45)", padding: "8px 22px 10px", borderRadius: 6 }}>
      <div style={{ fontWeight: 700, fontSize: 46, color: "#f4ecda", textShadow: "0 2px 12px rgba(0,0,0,.8)" }}>{linha1}</div>
      {linha2 && <div style={{ fontWeight: 600, fontSize: 26, letterSpacing: 4, color: "#e6d2a8", textShadow: "0 2px 10px rgba(0,0,0,.8)", textTransform: "uppercase" }}>{linha2}</div>}
    </div>
  );
};

/** Cartão CONCEITO (papel, faixa vermelha). */
export const Conceito: React.FC<{ t: number; em: number; ate: number; titulo: string; texto: string; rotulo?: string; lado?: "esq" | "dir"; topo?: number }> = ({ t, em, ate, titulo, texto, rotulo = "CONCEITO", lado = "esq", topo = 100 }) => {
  const k = vis(t, em, ate, 0.7);
  return (
    <div style={{ position: "absolute", [lado === "esq" ? "left" : "right"]: 110, top: topo, width: 620, opacity: k, transform: `translateY(${(1 - k) * -14}px)`, background: PAPEL, borderLeft: `8px solid ${VERMELHO}`, padding: "18px 26px", boxShadow: "0 10px 30px rgba(0,0,0,.4)", fontFamily: SERIF }}>
      <div style={{ fontSize: 19, letterSpacing: 5, color: VERMELHO, fontWeight: 700 }}>▤ {rotulo}</div>
      <div style={{ fontSize: 46, fontWeight: 700, color: TINTA, lineHeight: 1.05, marginTop: 4 }}>{titulo}</div>
      <div style={{ fontSize: 28, fontWeight: 600, color: "#5a4a38", marginTop: 8, lineHeight: 1.2 }}>{texto}</div>
    </div>
  );
};

/** Frase (citação ou afirmação) com carimbo opcional: EM DEBATE, MITO, EXAGERO. */
export const Frase: React.FC<{ t: number; em: number; ate: number; texto: string; fonte?: string; carimbo?: string; centro?: boolean; tam?: number }> = ({ t, em, ate, texto, fonte, carimbo, centro, tam = 60 }) => {
  const k = vis(t, em, ate, 0.7);
  const c = entre(t, em + 1.4, em + 1.7);
  return (
    <div style={{ position: "absolute", left: centro ? 0 : 80, width: centro ? W : undefined, bottom: centro ? undefined : 100, top: centro ? 400 : undefined, textAlign: centro ? "center" : "left", opacity: k, fontFamily: SERIF }}>
      <div style={{ display: "inline-block", background: "rgba(16,12,8,.6)", padding: "16px 30px", borderRadius: 6, maxWidth: 1300 }}>
        <div style={{ fontSize: tam, fontStyle: "italic", fontWeight: 600, color: "#f4ecda", lineHeight: 1.1, textShadow: "0 3px 14px rgba(0,0,0,.7)" }}>{texto}</div>
        {fonte && <div style={{ fontSize: 24, letterSpacing: 4, color: "#e6d2a8", fontWeight: 700, marginTop: 8, textTransform: "uppercase" }}>{fonte}</div>}
        {carimbo && <div style={{ display: "inline-block", marginTop: 14, transform: `rotate(-6deg) scale(${1.6 - 0.6 * c})`, opacity: c, border: `4px solid ${VERMELHO}`, color: VERMELHO, padding: "4px 14px", fontWeight: 700, fontSize: 30, letterSpacing: 4, background: "rgba(239,230,210,.92)" }}>{carimbo}</div>}
      </div>
    </div>
  );
};

/** Número grande que conta até o valor. */
export const Numero: React.FC<{ t: number; em: number; ate: number; valor: number; rotulo: string; prefixo?: string; sufixo?: string; x?: number; y?: number; cor?: string; tam?: number; dur?: number }> = ({ t, em, ate, valor, rotulo, prefixo = "", sufixo = "", x = W / 2, y = 380, cor = "#f4ecda", tam = 150, dur = 1.6 }) => {
  const k = vis(t, em, ate, 0.5);
  const n = Math.round(valor * entre(t, em, em + dur));
  return (
    <div style={{ position: "absolute", left: x - 600, width: 1200, top: y, textAlign: "center", opacity: k, fontFamily: SERIF, transform: `scale(${0.9 + 0.1 * k})` }}>
      <div style={{ display: "inline-block", background: "rgba(16,12,8,.5)", padding: "6px 40px 10px", borderRadius: 8 }}>
      <div style={{ fontSize: tam, fontWeight: 700, color: cor, lineHeight: 1, textShadow: "0 4px 20px rgba(0,0,0,.7)" }}>{prefixo}{n.toLocaleString("pt-BR")}{sufixo}</div>
      <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 6, color: "#e6d2a8", textShadow: "0 2px 10px rgba(0,0,0,.8)", textTransform: "uppercase" }}>{rotulo}</div>
      </div>
    </div>
  );
};

/** Título de capítulo: número pequeno, título grande, filete dourado. */
export const TituloCapitulo: React.FC<{ t: number; numero: string; titulo: string; ate: number }> = ({ t, numero, titulo, ate }) => {
  const k = vis(t, 0.3, ate, 0.9), l = entre(t, 0.6, 1.8);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: 400, textAlign: "center", opacity: k, fontFamily: SERIF }}>
      <div style={{ fontSize: 32, letterSpacing: 14, color: DOURADO, fontWeight: 700 }}>{numero === "EPÍLOGO" ? numero : `CAPÍTULO ${numero}`}</div>
      <div style={{ height: 2, width: 520 * l, background: DOURADO, margin: "14px auto" }} />
      <div style={{ fontSize: 104, fontWeight: 700, color: "#f4ecda", textShadow: "0 4px 24px rgba(0,0,0,.8)", transform: `translateY(${(1 - k) * 16}px)` }}>{titulo}</div>
    </div>
  );
};

/** Alfinete no mapa (dentro do SVG). Recebe a posição projetada e a escala da câmera. */
export const Alfinete: React.FC<{ x: number; y: number; z: number; t: number; em: number; ate?: number; nome: string; sub?: string; lado?: 1 | -1 }> = ({ x, y, z, t, em, ate = 1e9, nome, sub, lado = 1 }) => {
  const k = entre(t, em, em + 0.5) * (1 - entre(t, ate - 0.4, ate));
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${(0.4 + 0.6 * k) / z})`} opacity={k}>
      <circle r={22 + 8 * Math.sin(t * 5)} fill="none" stroke={VERMELHO} strokeWidth="5" />
      <path d="M0 0 C-14 -20 -18 -34 0 -50 C18 -34 14 -20 0 0Z" fill={VERMELHO} transform="translate(0 -6)" />
      <text x={30 * lado} y="-24" textAnchor={lado === 1 ? "start" : "end"} fontFamily={SERIF} fontWeight={700} fontSize="46" fill={TINTA} stroke={PAPEL} strokeWidth="7" paintOrder="stroke">{nome}</text>
      {sub && <text x={30 * lado} y="14" textAnchor={lado === 1 ? "start" : "end"} fontFamily={SERIF} fontWeight={600} fontSize="28" fill="#5a4a38" stroke={PAPEL} strokeWidth="6" paintOrder="stroke">{sub}</text>}
    </g>
  );
};
