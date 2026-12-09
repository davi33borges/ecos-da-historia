// Capa do vídeo da URSS (1920x1080, salva em 1280x720).
import { AbsoluteFill } from "remotion";
import { Kremlin } from "./cenarios";
import { Pessoa1990 } from "./Pessoa1990";
import { ELENCO_URSS as E } from "./elenco";
import { SERIF, VERMELHO } from "../titanic/textos";

export const MiniaturaURSS: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform="translate(960 540) scale(1.5) translate(-1366 -400)"><Kremlin t={2} desce={160} /></g>
      <defs><radialGradient id="vminU" cx="0.6" cy="0.4" r="0.8"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.7" /></radialGradient></defs>
      <rect width="1920" height="1080" fill="url(#vminU)" />
      <g transform="translate(400 1780) scale(2.7)"><Pessoa1990 x={0} y={0} s={1} {...E.gorbachev.visual} cabeca={-5} /></g>
    </svg>
    <div style={{ position: "absolute", right: 70, top: 70, textAlign: "right", fontFamily: SERIF, lineHeight: 0.95 }}>
      <div style={{ fontSize: 160, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>ACABOU</div>
      <div style={{ fontSize: 160, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>SEM <span style={{ color: "#e8c870" }}>GUERRA</span></div>
      <div style={{ display: "inline-block", marginTop: 20, background: VERMELHO, color: "#fff", fontSize: 52, fontWeight: 700, padding: "6px 24px", letterSpacing: 4 }}>URSS · 1991</div>
    </div>
  </AbsoluteFill>
);
