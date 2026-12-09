// Capa do vídeo do Afeganistão (1920x1080, salva em 1280x720).
// Mulher com o rosto inteiro coberto, só os olhos à mostra.
import { AbsoluteFill } from "remotion";
import { EscolaFora } from "./cenarios";
import { SERIF, VERMELHO } from "../titanic/textos";

const PELE = "#c98f68";
/** Olho amendoado com íris, brilho e cílios. `x,y` = centro. */
const Olho: React.FC<{ x: number; y: number; esp?: boolean }> = ({ x, y, esp }) => {
  const s = esp ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} 1)`}>
      <path d="M-58 4 Q-20 -34 34 -22 Q56 -14 62 2 Q22 30 -20 26 Q-46 20 -58 4Z" fill="#a8704e" opacity="0.55" />
      <path d="M-52 4 Q-16 -26 30 -16 Q50 -8 54 4 Q18 22 -18 20 Q-42 16 -52 4Z" fill="#f3ece4" />
      <clipPath id={`olho${s}`}><path d="M-52 4 Q-16 -26 30 -16 Q50 -8 54 4 Q18 22 -18 20 Q-42 16 -52 4Z" /></clipPath>
      <g clipPath={`url(#olho${s})`}>
        <circle cx="0" cy="2" r="21" fill="#4a2c1a" /><circle cx="0" cy="2" r="21" fill="none" stroke="#2a160c" strokeWidth="3" />
        <circle cx="0" cy="2" r="9" fill="#0e0806" />
        <circle cx="-7" cy="-6" r="5" fill="#fff" opacity="0.9" />
        <path d="M-52 4 Q-16 -26 30 -16 Q50 -8 54 4 L54 -30 L-52 -30Z" fill="#00000030" />
      </g>
      <path d="M-56 6 Q-18 -30 32 -19 Q54 -10 60 2" stroke="#1a0e08" strokeWidth="6" fill="none" strokeLinecap="round" />
      {[-40, -26, -12, 2, 16, 30, 44].map((lx, i) => <path key={i} d={`M${lx} ${-22 + Math.abs(lx) * 0.12 + (lx > 30 ? 6 : 0)} q${2 + i * 0.6} -10 ${6 + i} -14`} stroke="#1a0e08" strokeWidth="3" fill="none" strokeLinecap="round" />)}
      <path d="M-48 10 Q-14 26 24 20" stroke="#8a5a3e" strokeWidth="2.5" fill="none" opacity="0.7" />
    </g>
  );
};

/** Busto de mulher coberta (niqab/chadari escuro), só os olhos visíveis. */
const Coberta: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="tecido" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#14141a" /><stop offset="0.45" stopColor="#2c2c36" /><stop offset="1" stopColor="#0c0c10" /></linearGradient>
      <radialGradient id="luzRosto" cx="0.45" cy="0.35" r="0.6"><stop offset="0" stopColor="#3a3a46" /><stop offset="1" stopColor="#16161c" /></radialGradient>
    </defs>
    {/* ombros e manto */}
    <path d="M40 1080 Q60 860 220 800 Q330 760 380 700 L700 700 Q760 760 870 800 Q1020 860 1040 1080Z" fill="url(#tecido)" />
    {[[300, 820, 250, 1080], [420, 760, 400, 1080], [560, 760, 580, 1080], [700, 770, 760, 1080], [840, 830, 900, 1080]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} Q${(a + c) / 2 + 20} ${(b + d) / 2} ${c} ${d}`} stroke="#000" strokeOpacity="0.35" strokeWidth="10" fill="none" />)}
    {/* cabeça coberta */}
    <path d="M540 70 Q330 80 300 330 Q285 520 330 650 Q380 760 540 780 Q700 760 750 650 Q795 520 780 330 Q750 80 540 70Z" fill="url(#luzRosto)" />
    <path d="M330 300 Q360 160 470 110 M760 320 Q740 190 640 120" stroke="#000" strokeOpacity="0.3" strokeWidth="8" fill="none" />
    {/* fenda dos olhos */}
    <path d="M362 352 Q540 318 718 352 L712 452 Q540 430 368 452Z" fill={PELE} />
    <path d="M362 352 Q540 318 718 352 L716 372 Q540 340 364 372Z" fill="#00000040" />
    <path d="M378 362 Q420 340 470 344 M610 344 Q660 340 702 362" stroke="#2a1810" strokeWidth="9" fill="none" strokeLinecap="round" />
    <Olho x={460} y={398} />
    <Olho x={622} y={398} esp />
    <path d="M540 380 Q534 420 540 446" stroke="#a8704e" strokeWidth="4" fill="none" opacity="0.6" />
    {/* bordas do tecido sobre a fenda */}
    <path d="M356 350 Q540 314 724 350" stroke="#20202a" strokeWidth="12" fill="none" />
    <path d="M362 456 Q540 432 718 456" stroke="#20202a" strokeWidth="14" fill="none" />
    {/* véu sobre o nariz e a boca, com pregas */}
    {[[420, 470, 400, 760], [480, 466, 470, 780], [540, 462, 540, 790], [600, 466, 610, 780], [660, 470, 680, 760]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} Q${(a + c) / 2 + (i - 2) * 8} ${(b + d) / 2} ${c} ${d}`} stroke="#000" strokeOpacity="0.28" strokeWidth="7" fill="none" />)}
  </g>
);

export const MiniaturaAfeg: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform="translate(960 540) scale(1.25) translate(-900 -560)"><EscolaFora t={2} fecha={1} hora="tarde" placa="" /></g>
      <defs><radialGradient id="vminA" cx="0.3" cy="0.45" r="0.9"><stop offset="0.3" stopColor="#000" stopOpacity="0.15" /><stop offset="1" stopColor="#000" stopOpacity="0.85" /></radialGradient></defs>
      <rect width="1920" height="1080" fill="url(#vminA)" />
      <g transform="translate(-30 20)"><Coberta /></g>
    </svg>
    <div style={{ position: "absolute", right: 70, top: 110, textAlign: "right", fontFamily: SERIF, lineHeight: 0.92 }}>
      <div style={{ fontSize: 150, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>PROIBIDAS</div>
      <div style={{ fontSize: 150, fontWeight: 700, color: "#f4ecda", textShadow: "0 6px 30px #000" }}>DE <span style={{ color: "#e8c870" }}>ESTUDAR</span></div>
      <div style={{ display: "inline-block", marginTop: 26, background: VERMELHO, color: "#fff", fontSize: 54, fontWeight: 700, padding: "6px 24px", letterSpacing: 4 }}>AFEGANISTÃO · 1919–2026</div>
    </div>
  </AbsoluteFill>
);
