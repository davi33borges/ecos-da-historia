// Capa da Parte 3 (1920x1080, salva em 1280x720): multidão de amarelo nas Diretas Já, Ulysses erguendo a Constituição e Vargas ao fundo.
import { AbsoluteFill } from "remotion";
import { Anhangabau, Multidao, Livro } from "./cenarios";
import { P } from "./base";
import { SERIF, VERMELHO } from "../titanic/textos";

export const MiniaturaB3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform="translate(-160 -80) scale(1.15)"><Anhangabau t={3} hora="tarde" /><Multidao t={3} y={860} n={70} escala={0.7} cor="#f0c820" semente="minb3" /><Multidao t={3} y={950} n={56} cor="#f0c820" agita={0.6} semente="minb3b" bandeiras={3} /></g>
      <defs>
        <radialGradient id="vminB3" cx="0.3" cy="0.55" r="0.95"><stop offset="0.25" stopColor="#000" stopOpacity="0.05" /><stop offset="1" stopColor="#000" stopOpacity="0.85" /></radialGradient>
        <linearGradient id="ladoB3" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.55" stopColor="#000" stopOpacity="0.7" /></linearGradient>
        <radialGradient id="luzB3" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd890" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd890" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#vminB3)" /><rect x="900" width="1020" height="1080" fill="url(#ladoB3)" />
      <ellipse cx="480" cy="520" rx="430" ry="430" fill="url(#luzB3)" />
      <P id="ulysses" x={480} y={1500} s={2.4} gesto={1} cabeca={-6} />
      <g transform="translate(955 215) rotate(6)"><Livro x={0} y={0} s={0.85} titulo="CONSTITUIÇÃO" sub="1988" /></g>
    </svg>
    <div style={{ position: "absolute", right: 70, top: 110, textAlign: "right", fontFamily: SERIF, lineHeight: 0.92 }}>
      <div style={{ display: "inline-block", marginBottom: 26, background: "#f4ecda", color: "#1a1410", fontSize: 46, fontWeight: 700, padding: "6px 22px", letterSpacing: 3 }}>21 ANOS DE DITADURA</div>
      <div style={{ fontSize: 140, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>DE VARGAS</div>
      <div style={{ fontSize: 140, fontWeight: 700, color: "#f0c820", textShadow: "0 6px 30px #000" }}>A 1988</div>
      <div style={{ display: "inline-block", marginTop: 30, background: VERMELHO, color: "#fff", fontSize: 50, fontWeight: 700, padding: "6px 24px", letterSpacing: 4 }}>HISTÓRIA DO BRASIL · PARTE 3</div>
    </div>
  </AbsoluteFill>
);
