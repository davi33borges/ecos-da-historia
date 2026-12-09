// Objetos dos capítulos 8 e 9: casa de veraneio em Foros, bailarinas do Lago dos Cisnes, estátua de Dzerjinski, telefone, túnel.
import React from "react";
import { random } from "remotion";
import { W, H } from "../roma2d/kit16";
import { SERIF, TINTA } from "../titanic/textos";
import { CeuU } from "./cenarios";

/** Casa de veraneio à beira do mar Negro. */
export const Dacha: React.FC<{ t: number; tarde?: boolean }> = ({ t, tarde = true }) => (
  <g>
    <CeuU id="ceuFor" topo={tarde ? "#e8a070" : "#7aa8d0"} base={tarde ? "#f8dcb0" : "#e8f0f0"} />
    <rect x="-300" y="560" width={W + 600} height="300" fill="#2e6a8a" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-200 + i * 300 + ((t * 30) % 300)} ${600 + (i % 3) * 60} q40 -10 80 0`} stroke="#8ac0d8" strokeWidth="5" fill="none" opacity="0.6" />)}
    <path d="M-300 700 Q400 640 1000 700 T2200 680 L2200 1200 L-300 1200Z" fill="#c8b48a" />
    <g transform="translate(1100 0)">
      <rect x="-320" y="420" width="640" height="300" fill="#f4f0e6" />
      <path d="M-350 430 L0 340 L350 430Z" fill="#b8584a" />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-280 + i * 120} y="470" width="70" height="110" fill="#6a8aa4" />)}
      <rect x="-360" y="600" width="720" height="20" fill="#d8d0c0" />
    </g>
    {[300, 520, 1600].map((x, i) => <g key={i}><rect x={x - 8} y="700" width="16" height="140" fill="#5a4030" /><path d={`M${x} ${320 + i * 30} Q${x - 50} 520 ${x - 34} 720 L${x + 34} 720 Q${x + 50} 520 ${x} ${320 + i * 30}Z`} fill="#2e4a2e" /></g>)}
  </g>
);

/** Bailarinas do Lago dos Cisnes (para dentro da TV). */
export const Bale: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width="960" height="620" fill="#1a2a4a" />
    <ellipse cx="480" cy="560" rx="520" ry="80" fill="#2a3a5a" />
    {Array.from({ length: 5 }, (_, i) => {
      const x = 140 + i * 170, pulo = Math.abs(Math.sin(t * 2.2 + i * 0.6)) * 20;
      return <g key={i} transform={`translate(${x} ${520 - pulo})`}>
        <ellipse cx="0" cy="-90" rx="70" ry="18" fill="#f4f4f8" />
        <path d="M-14 -90 L-18 -170 L18 -170 L14 -90Z" fill="#f4f4f8" />
        <path d="M-6 -90 L-16 0 M6 -90 L14 0" stroke="#f0d8d0" strokeWidth="7" />
        <path d={`M-16 -160 Q-60 ${-200 - 10 * Math.sin(t * 2 + i)} -80 -150 M16 -160 Q60 ${-200 - 10 * Math.sin(t * 2 + i)} 80 -150`} stroke="#f0d8d0" strokeWidth="6" fill="none" />
        <circle cy="-188" r="16" fill="#f0d8c8" /><path d="M-16 -194 Q0 -214 16 -194" fill="#3a2a20" />
      </g>;
    })}
  </g>
);

/** Estátua de Dzerjinski no pedestal; `queda` de 0 a 1 inclina e levanta. */
export const Estatua: React.FC<{ x: number; y: number; queda?: number }> = ({ x, y, queda = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-90" y="-260" width="180" height="260" fill="#6a6a6a" />
    <rect x="-110" y="-280" width="220" height="30" fill="#7a7a7a" />
    <g transform={`translate(0 ${-280 - queda * 260}) rotate(${queda * 14})`}>
      <path d="M-60 0 L-50 -260 Q-50 -300 0 -310 Q50 -300 50 -260 L60 0Z" fill="#3a3c3e" />
      <circle cy="-340" r="38" fill="#3a3c3e" />
      <path d="M0 -380 L0 -900" stroke="#2a2a2a" strokeWidth={queda > 0 ? 6 : 0} />
    </g>
  </g>
);

/** Telefone antigo de disco. */
export const Telefone: React.FC<{ x: number; y: number; s?: number; cor?: string; toca?: number; t?: number }> = ({ x, y, s = 1, cor = "#1e1e20", toca = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${toca * Math.sin(t * 40) * 3})`}>
    <path d="M-140 0 L-110 -120 L110 -120 L140 0Z" fill={cor} />
    <circle cy="-60" r="54" fill="#d8d4c8" /><circle cy="-60" r="18" fill={cor} />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.55 - 2.6) * 36} cy={-60 + Math.sin(i * 0.55 - 2.6) * 36} r="7" fill={cor} />)}
    <path d="M-150 -150 Q-150 -200 -100 -200 L100 -200 Q150 -200 150 -150 L120 -130 L90 -170 L-90 -170 L-120 -130Z" fill={cor} transform={`translate(0 ${-toca * 12})`} />
  </g>
);

/** Túnel urbano à noite. */
export const Tunel: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#0e1018" />
    <path d="M160 900 L160 380 Q960 80 1760 380 L1760 900Z" fill="#2a2a30" />
    <path d="M360 900 L360 460 Q960 220 1560 460 L1560 900Z" fill="#06070a" />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={460 + i * 170} cy={330 + Math.abs(3 - i) * 20} r="10" fill="#f0c870" opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} />)}
    <rect x="-300" y="900" width={W + 600} height="300" fill="#1e1e22" />
  </g>
);
