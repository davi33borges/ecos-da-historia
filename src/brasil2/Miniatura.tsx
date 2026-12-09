// Capa da Parte 2 (1920x1080, salva em 1280x720): Dom Pedro II velho no cais, de madrugada, e Vargas de charuto atrás.
import { AbsoluteFill } from "remotion";
import { CaisNoite } from "./cenarios";
import { P } from "./base";
import { SERIF, VERMELHO } from "../titanic/textos";

export const MiniaturaB2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform="translate(-200 -60) scale(1.15)"><CaisNoite t={4} /></g>
      <defs>
        <radialGradient id="vminB2" cx="0.3" cy="0.55" r="0.95"><stop offset="0.25" stopColor="#000" stopOpacity="0.05" /><stop offset="1" stopColor="#000" stopOpacity="0.85" /></radialGradient>
        <linearGradient id="ladoB2" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.55" stopColor="#000" stopOpacity="0.65" /></linearGradient>
        <radialGradient id="luzB2" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd890" stopOpacity="0.45" /><stop offset="1" stopColor="#ffd890" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#vminB2)" /><rect x="900" width="1020" height="1080" fill="url(#ladoB2)" />
      <ellipse cx="1480" cy="900" rx="320" ry="320" fill="url(#luzB2)" /><P id="vargas30" x={1480} y={1340} s={1.45} charuto virado />
      <ellipse cx="470" cy="520" rx="420" ry="420" fill="url(#luzB2)" />
      <P id="pedro2Velho" x={470} y={1560} s={2.6} cabeca={8} />
    </svg>
    <div style={{ position: "absolute", right: 70, top: 110, textAlign: "right", fontFamily: SERIF, lineHeight: 0.92 }}>
      <div style={{ display: "inline-block", marginBottom: 26, background: "#f4ecda", color: "#1a1410", fontSize: 46, fontWeight: 700, padding: "6px 22px", letterSpacing: 3 }}>EXPULSO DE MADRUGADA</div>
      <div style={{ fontSize: 150, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>DO IMPÉRIO</div>
      <div style={{ fontSize: 150, fontWeight: 700, color: "#e8c870", textShadow: "0 6px 30px #000" }}>A VARGAS</div>
      <div style={{ display: "inline-block", marginTop: 30, background: VERMELHO, color: "#fff", fontSize: 50, fontWeight: 700, padding: "6px 24px", letterSpacing: 4 }}>HISTÓRIA DO BRASIL · PARTE 2</div>
    </div>
  </AbsoluteFill>
);
