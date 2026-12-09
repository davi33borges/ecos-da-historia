// Objetos dos capítulos 3 a 5: pregos, garrafa, ônibus, prédios de Pripyat, tribuna da ONU, caminhão de míssil, jornal, livros.
import React from "react";
import { random } from "remotion";
import { W, H, entre } from "../roma2d/kit16";
import { SERIF, PAPEL, TINTA, VERMELHO } from "../titanic/textos";
import { CeuU } from "./cenarios";

const R = (s: string) => random(s);

export const Prego: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x="-40" y="-8" width="80" height="16" rx="4" fill="#9aa0a4" />
    <path d="M-10 8 L10 8 L6 300 L0 330 L-6 300Z" fill="#b8bec2" stroke="#7a8084" strokeWidth="2" />
  </g>
);

export const Garrafa: React.FC<{ x: number; y: number; s?: number; riscada?: number }> = ({ x, y, s = 1, riscada = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 -260 L16 -260 L16 -190 Q60 -150 60 -100 L60 120 Q60 140 40 140 L-40 140 Q-60 140 -60 120 L-60 -100 Q-60 -150 -16 -190Z" fill="#cfe2e4" opacity="0.85" stroke="#8aa4a8" strokeWidth="4" />
    <rect x="-18" y="-280" width="36" height="26" fill="#c8302a" />
    <rect x="-56" y="-30" width="112" height="90" fill="#f0e6c8" />
    <text y="22" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="30" fill="#c8302a">ВОДКА</text>
    {riscada > 0 && <g stroke="#c8302a" strokeWidth="22" strokeLinecap="round" opacity={riscada}><path d={`M-130 -230 L${-130 + 260 * riscada} ${-230 + 360 * riscada}`} /><path d={`M130 -230 L${130 - 260 * riscada} ${-230 + 360 * riscada}`} /></g>}
  </g>
);

export const Onibus: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-260" y="-200" width="520" height="180" rx="24" fill="#e0b040" />
    <rect x="-260" y="-110" width="520" height="20" fill="#c8302a" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-230 + i * 78} y="-180" width="62" height="56" rx="6" fill="#6a8094" />)}
    {[-170, 170].map((wx) => <circle key={wx} cx={wx} cy="-16" r="34" fill="#222" stroke="#555" strokeWidth="8" transform={`rotate(${t * 300} ${wx} -16)`} />)}
  </g>
);

/** Prédios de apartamentos soviéticos (Pripyat). */
export const Predios: React.FC<{ t: number; vazio?: number }> = ({ t, vazio = 0 }) => (
  <g>
    <CeuU id="ceuPri" topo="#8aa4bc" base="#e8e4d8" />
    {[[-60, 260, 360, 560], [360, 180, 420, 640], [840, 300, 360, 520], [1260, 220, 420, 600], [1720, 320, 320, 500]].map(([x, y, l, a], i) => (
      <g key={i}>
        <rect x={x} y={y} width={l} height={a} fill={["#d8d4c8", "#cfcabc", "#e0dccf"][i % 3]} />
        {Array.from({ length: Math.floor(a / 50) }, (_, r) => Array.from({ length: Math.floor(l / 60) }, (_, c) => <rect key={`${r}${c}`} x={x + 20 + c * 60} y={y + 20 + r * 50} width="34" height="28" fill={R(`j${i}${r}${c}`) < 0.3 * (1 - vazio) ? "#f0d890" : "#7a8a98"} />))}
      </g>
    ))}
    <rect x="-300" y="840" width={W + 600} height="400" fill="#8a8a84" />
  </g>
);

/** Tribuna da ONU (painel de mármore verde e o emblema). */
export const ONU: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#2e4a3e" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-100 + i * 200} -100 Q${i * 200} 400 ${-60 + i * 200} 1200`} stroke="#3e5e50" strokeWidth="20" fill="none" opacity="0.6" />)}
    <rect x="560" y="120" width="800" height="560" fill="#c8a860" />
    <rect x="580" y="140" width="760" height="520" fill="#d8bc78" />
    <g transform="translate(960 400)" fill="none" stroke="#f4ecd4" strokeWidth="6">
      <circle r="150" /><circle r="100" /><circle r="50" /><path d="M-150 0 L150 0 M0 -150 L0 150" />
      <path d="M-200 -40 Q-240 80 -140 170 M200 -40 Q240 80 140 170" strokeWidth="14" />
    </g>
  </g>
);

/** Caminhão com míssil (desfile na Praça Vermelha). */
export const Missil: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-300" y="-110" width="600" height="80" fill="#4e5838" />
    <rect x="200" y="-180" width="110" height="80" rx="10" fill="#4e5838" /><rect x="220" y="-170" width="60" height="40" fill="#8aa0b0" />
    <path d="M-280 -150 L200 -150 L260 -132 L200 -114 L-280 -114Z" fill="#c8c8c0" /><path d="M-280 -150 L-320 -170 L-320 -94 L-280 -114Z" fill="#a8a8a0" />
    <rect x="-80" y="-150" width="20" height="36" fill="#c8302a" />
    {[-230, -120, 0, 120, 240].map((wx) => <circle key={wx} cx={wx} cy="-20" r="32" fill="#222" stroke="#444" strokeWidth="8" transform={`rotate(${t * 200} ${wx} -20)`} />)}
  </g>
);

/** Jornal aberto com manchete. */
export const Jornal: React.FC<{ x: number; y: number; s?: number; nome: string; manchete: string; rot?: number; k?: number }> = ({ x, y, s = 1, nome, manchete, rot = -3, k = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (0.9 + 0.1 * k)})`} opacity={k}>
    <rect x="10" y="14" width="560" height="720" fill="#000" opacity="0.3" />
    <rect width="560" height="720" fill="#ece4d0" />
    <text x="280" y="80" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="64" fill="#8a1a14">{nome}</text>
    <path d="M30 104 L530 104 M30 112 L530 112" stroke={TINTA} strokeWidth="3" />
    <foreignObject x="30" y="130" width="500" height="200"><div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, lineHeight: 1.05, color: TINTA }}>{manchete}</div></foreignObject>
    <rect x="30" y="340" width="230" height="170" fill="#b8b0a0" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i < 7 ? 280 : 30} y={i < 7 ? 340 + i * 26 : 530 + (i - 7) * 26} width={i < 7 ? 250 : 500} height="10" fill="#8a8070" opacity="0.6" />)}
  </g>
);

/** Pilha de livros. */
export const Livros: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-150 + (i % 2) * 14} y={-i * 46 - 46} width="300" height="42" rx="4" fill={["#6a2a22", "#2a3a5a", "#5a5a3a", "#3a2a2a", "#7a5a2a", "#2a4a3a"][i]} opacity={entre(k, i / 6, (i + 1) / 6)} />)}
  </g>
);

/** Sacola de rede (avoska). */
export const Avoska: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#c8a040" strokeWidth="4">
    <path d="M-60 -120 Q-60 -170 0 -170 Q60 -170 60 -120" strokeWidth="8" />
    <path d="M-70 -120 Q-100 40 0 60 Q100 40 70 -120Z" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-70 + i * 28} -120 L${-30 + i * 12} 50`} />)}
    {Array.from({ length: 5 }, (_, i) => <path key={"h" + i} d={`M${-78 + i * 4} ${-90 + i * 30} Q0 ${-70 + i * 30} ${78 - i * 4} ${-90 + i * 30}`} />)}
  </g>
);
