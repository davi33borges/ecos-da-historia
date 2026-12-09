// Capa do vídeo do Titanic (1920x1080, salva em 1280x720).
import { AbsoluteFill } from "remotion";
import { Titanic, Iceberg, CeuNoite, MarNoite } from "./kitT";
import { Pessoa1912 } from "./Pessoa1912";
import { ELENCO_TITANIC as E } from "./elenco";
import { SERIF, VERMELHO, DOURADO } from "./textos";

export const MiniaturaTitanic: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <CeuNoite t={3} />
      <MarNoite y={700} t={3} />
      <g transform="rotate(9 1200 700)"><Titanic x={1080} y={712} s={0.75} t={3} luzes={1} noite /></g>
      <Iceberg x={1780} y={702} s={0.85} noite forma={1} />
      <rect x="0" y="700" width="1920" height="380" fill="#0c1622" opacity="0.6" />
      <defs><radialGradient id="vmin" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></radialGradient></defs>
      <rect width="1920" height="1080" fill="url(#vmin)" />
      <g transform="translate(330 1700) scale(2.6)"><Pessoa1912 x={0} y={0} s={1} {...E.smith.visual} olhar={1} /></g>
    </svg>
    <div style={{ position: "absolute", right: 70, top: 60, textAlign: "right", fontFamily: SERIF, lineHeight: 0.95 }}>
      <div style={{ fontSize: 150, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>NÃO FOI SÓ</div>
      <div style={{ fontSize: 150, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>O <span style={{ color: "#e8c870" }}>ICEBERG</span></div>
      <div style={{ display: "inline-block", marginTop: 20, background: VERMELHO, color: "#fff", fontSize: 50, fontWeight: 700, padding: "6px 24px", letterSpacing: 4 }}>TITANIC · 1912</div>
    </div>
  </AbsoluteFill>
);
