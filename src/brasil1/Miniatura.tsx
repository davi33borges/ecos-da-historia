// Capa da Parte 1 (1920x1080, salva em 1280x720): o museu em chamas ao fundo e Luzia (reconstrução do rosto) à frente.
import { AbsoluteFill } from "remotion";
import { Museu } from "./cenarios";
import { P } from "./base";
import { SERIF, VERMELHO } from "../titanic/textos";


/** Crânio humano de frente, desenhado em cores de osso antigo. Centro em (0,0), ~ 460 de altura. */
const CranioFrente: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id="osso" cx="0.42" cy="0.3" r="0.75"><stop offset="0" stopColor="#f3e6c8" /><stop offset="0.6" stopColor="#d9c49a" /><stop offset="1" stopColor="#9c845c" /></radialGradient>
      <radialGradient id="orbita" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#0a0604" /><stop offset="1" stopColor="#2a1a10" /></radialGradient>
    </defs>
    {/* calota craniana + têmporas + maçãs do rosto */}
    <path d="M0 -250 C130 -250 200 -170 200 -60 C200 0 190 40 172 70 C182 100 176 130 150 140 C140 160 120 172 100 176 L-100 176 C-120 172 -140 160 -150 140 C-176 130 -182 100 -172 70 C-190 40 -200 0 -200 -60 C-200 -170 -130 -250 0 -250Z" fill="url(#osso)" stroke="#6a5436" strokeWidth="5" />
    {/* mandíbula */}
    <path d="M-118 150 C-130 200 -120 250 -80 272 C-40 290 40 290 80 272 C120 250 130 200 118 150 L90 170 C80 220 50 244 0 246 C-50 244 -80 220 -90 170Z" fill="url(#osso)" stroke="#6a5436" strokeWidth="5" />
    {/* maxilar (região dos dentes de cima) */}
    <path d="M-82 120 C-84 160 -70 186 -60 190 L60 190 C70 186 84 160 82 120Z" fill="#e2d0a8" stroke="#6a5436" strokeWidth="4" />
    {/* dentes de cima e de baixo */}
    {[-52, -34, -17, 0, 17, 34, 52].map((dx, i) => <rect key={"s" + i} x={dx - 8} y={176} width={16} height={26} rx={5} fill="#f4ead2" stroke="#6a5436" strokeWidth="3" />)}
    {[-46, -28, -10, 8, 26, 44].map((dx, i) => <rect key={"i" + i} x={dx - 8} y={206} width={16} height={22} rx={5} fill="#ece0c2" stroke="#6a5436" strokeWidth="3" />)}
    {/* sombra das têmporas */}
    <path d="M-196 -40 C-170 -10 -160 40 -172 70 M196 -40 C170 -10 160 40 172 70" stroke="#7a6240" strokeWidth="10" fill="none" opacity="0.45" />
    {/* arcos das sobrancelhas */}
    <path d="M-160 -30 C-120 -70 -40 -66 -12 -30 M160 -30 C120 -70 40 -66 12 -30" stroke="#a88e62" strokeWidth="14" fill="none" strokeLinecap="round" />
    {/* órbitas */}
    <path d="M-150 -14 C-140 -56 -40 -58 -24 -16 C-14 22 -40 64 -88 66 C-136 66 -160 30 -150 -14Z" fill="url(#orbita)" />
    <path d="M150 -14 C140 -56 40 -58 24 -16 C14 22 40 64 88 66 C136 66 160 30 150 -14Z" fill="url(#orbita)" />
    {/* cavidade nasal (coração invertido) */}
    <path d="M0 50 C-14 56 -34 96 -30 118 C-26 132 -10 130 0 120 C10 130 26 132 30 118 C34 96 14 56 0 50Z" fill="#1a100a" />
    <path d="M0 64 L0 122" stroke="#5a4428" strokeWidth="4" />
    {/* maçãs do rosto */}
    <path d="M-170 74 C-140 90 -110 92 -84 84 M170 74 C140 90 110 92 84 84" stroke="#8a7048" strokeWidth="6" fill="none" opacity="0.7" />
    {/* suturas e rachaduras (crânio antigo, recuperado do incêndio) */}
    <path d="M-60 -240 C-50 -200 -70 -170 -54 -130 M40 -244 C30 -210 52 -186 38 -150 C30 -128 46 -110 40 -90" stroke="#6a5436" strokeWidth="4" fill="none" />
    <path d="M120 -170 L150 -120 L136 -96" stroke="#3a2a18" strokeWidth="4" fill="none" />
    {/* fuligem do fogo */}
    <path d="M200 -60 C190 40 172 70 150 140 L120 100 C150 40 160 -20 150 -80Z" fill="#2a1a10" opacity="0.3" />
  </g>
);

export const MiniaturaBR: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform="translate(-260 40) scale(1.15)"><Museu t={6} hora="noite" fogo={1} epoca={2018} /></g>
      <defs>
        <radialGradient id="vminB" cx="0.28" cy="0.55" r="0.95"><stop offset="0.25" stopColor="#000" stopOpacity="0.1" /><stop offset="1" stopColor="#000" stopOpacity="0.9" /></radialGradient>
        <linearGradient id="ladoB" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.5" stopColor="#000" stopOpacity="0.6" /></linearGradient><radialGradient id="brilhoB" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffb860" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb860" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#vminB)" /><rect x="960" width="960" height="1080" fill="url(#ladoB)" />
      <ellipse cx="470" cy="700" rx="360" ry="360" fill="url(#brilhoB)" />
      <defs><filter id="auraL" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="14" floodColor="#ffb050" floodOpacity="0.9" /><feDropShadow dx="0" dy="0" stdDeviation="40" floodColor="#000" floodOpacity="0.7" /></filter><linearGradient id="sombraL" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></linearGradient></defs>
      <g filter="url(#auraL)" transform="translate(470 2900) scale(1.6471) translate(-470 -1880)">
        <P id="luzia" x={470} y={1880} s={3.4} />
        {/* ocre vermelho no rosto (pigmento achado nos sepultamentos de Lagoa Santa) */}
        <path d="M392 420 L424 426 M392 438 L424 444 M516 426 L548 420 M516 444 L548 438" stroke="#b0301e" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
      </g>
      <rect x="0" y="600" width="1920" height="480" fill="url(#sombraL)" />
</svg>
    <div style={{ position: "absolute", right: 70, top: 120, textAlign: "right", fontFamily: SERIF, lineHeight: 0.92 }}>
      <div style={{ display: "inline-block", marginBottom: 26, background: "#f4ecda", color: "#1a1410", fontSize: 46, fontWeight: 700, padding: "6px 22px", letterSpacing: 3 }}>LUZIA · 11 MIL ANOS</div>
      <div style={{ fontSize: 140, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>O BRASIL</div>
      <div style={{ fontSize: 140, fontWeight: 700, color: "#e8c870", textShadow: "0 6px 30px #000" }}>ANTES</div>
      <div style={{ fontSize: 140, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>DE CABRAL</div>
      <div style={{ display: "inline-block", marginTop: 30, background: VERMELHO, color: "#fff", fontSize: 50, fontWeight: 700, padding: "6px 24px", letterSpacing: 4 }}>HISTÓRIA DO BRASIL · PARTE 1</div>
    </div>
  </AbsoluteFill>
);
