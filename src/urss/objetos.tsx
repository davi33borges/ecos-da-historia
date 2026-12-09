// Mais objetos e cenários: fábrica, campo, espaço, hospital, retrato com faixa de luto, maleta nuclear, gráficos.
import React from "react";
import { random } from "remotion";
import { W, H, entre } from "../roma2d/kit16";
import { SERIF, PAPEL, TINTA, VERMELHO, DOURADO } from "../titanic/textos";
import { CeuU, Neve } from "./cenarios";
import { Pessoa1990, type Corpo1990 } from "./Pessoa1990";

const R = (s: string) => random(s);

/** Fábrica com chaminés e fumaça. */
export const Fabrica: React.FC<{ t: number; tom?: "dia" | "cinza" }> = ({ t, tom = "cinza" }) => (
  <g>
    <CeuU id="ceuFab" topo={tom === "dia" ? "#8aa2b8" : "#6a6a70"} base={tom === "dia" ? "#e4dcc8" : "#b8b0a0"} />
    {[300, 520, 1340, 1560].map((x, i) => <g key={i}>
      <rect x={x - 30} y={220 + i * 30} width="60" height="600" fill="#6a5a4e" />
      {Array.from({ length: 7 }, (_, k) => <circle key={k} cx={x + Math.sin(t * 0.8 + k + i) * 20 + k * 14} cy={210 + i * 30 - ((t * 36 + k * 60) % 380)} r={26 + k * 9} fill="#4a4646" opacity={0.55 - k * 0.06} />)}
    </g>)}
    <rect x="-200" y="560" width={W + 400} height="300" fill="#8a7a6a" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-200 + i * 200} 560 L${-100 + i * 200} 480 L${-100 + i * 200} 560Z`} fill="#7a6a5a" />)}
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-160 + i * 120} y="620" width="60" height="80" fill="#e8c870" opacity={0.25 + 0.2 * Math.abs(Math.sin(t + i))} />)}
    <rect x="-300" y="850" width={W + 600} height="400" fill="#4a4440" />
  </g>
);

/** Campo de trigo com horizonte largo. */
export const Campo: React.FC<{ t: number; seco?: boolean }> = ({ t, seco }) => (
  <g>
    <CeuU id="ceuCampo" topo={seco ? "#8a8a88" : "#7aa0c8"} base={seco ? "#d8ccb4" : "#f0e6c8"} />
    <path d="M-200 600 Q600 570 1200 600 T2200 590 L2200 1200 L-200 1200Z" fill={seco ? "#a89a72" : "#d8b45a"} />
    {Array.from({ length: 60 }, (_, i) => { const x = R("cp" + i) * W, y = 620 + R("cq" + i) * 400; return <path key={i} d={`M${x} ${y} q${4 + Math.sin(t * 2 + i) * 6} -30 ${8} -60`} stroke={seco ? "#7a6a4a" : "#b8902a"} strokeWidth="4" fill="none" />; })}
  </g>
);

/** Espaço com a Terra e o Sputnik em órbita. */
export const Espaco: React.FC<{ t: number; sputnik?: number }> = ({ t, sputnik = 1 }) => {
  const a = t * 0.5, sx = 960 + Math.cos(a) * 620, sy = 560 + Math.sin(a) * 200;
  return (
    <g>
      <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#05070e" />
      {Array.from({ length: 140 }, (_, i) => <circle key={i} cx={R("st" + i) * W} cy={R("su" + i) * H} r={R("sr" + i) * 2 + 0.5} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(t * 0.5 + i))} />)}
      <defs><radialGradient id="terra" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#4a8ac8" /><stop offset="1" stopColor="#0e2a4a" /></radialGradient></defs>
      <circle cx="960" cy="1500" r="900" fill="url(#terra)" />
      <circle cx="960" cy="1500" r="910" fill="none" stroke="#8ac0f0" strokeWidth="10" opacity="0.4" />
      <path d="M500 700 Q700 640 900 700 Q1000 760 1100 700 Q1300 650 1450 720" stroke="#5a8a4a" strokeWidth="40" fill="none" opacity="0.6" />
      {sputnik > 0 && <g transform={`translate(${sx} ${sy})`} opacity={sputnik}>
        <circle r="22" fill="#d8d8d0" stroke="#8a8a84" strokeWidth="3" />
        {[[-1, -0.4], [-1, 0.4], [1, -0.3], [1, 0.5]].map(([dx, dy], i) => <path key={i} d={`M${dx * 14} ${dy * 10} L${dx * 110} ${dy * 120}`} stroke="#bcbcb4" strokeWidth="3" />)}
        <circle r={60 + ((t * 40) % 80)} fill="none" stroke="#fff" opacity={0.3 - ((t * 40) % 80) / 300} />
      </g>}
    </g>
  );
};

/** Quarto de hospital com cama. */
export const Hospital: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#c8d0cc" />
    <rect x="1240" y="160" width="400" height="300" fill="#a8b8c4" stroke="#e8ece8" strokeWidth="16" />
    <rect x="-300" y="820" width={W + 600} height="400" fill="#9aa49e" />
    <g transform="translate(380 260)">
      <rect x="0" y="0" width="140" height="190" rx="8" fill="#3a4440" />
      <path d={`M10 100 ${Array.from({ length: 12 }, (_, i) => `L${10 + i * 10} ${100 + (((i + Math.floor(t * 4)) % 6) === 0 ? -50 : 0)}`).join(" ")}`} stroke="#6ae08a" strokeWidth="4" fill="none" />
      <rect x="66" y="190" width="8" height="380" fill="#8a948e" />
    </g>
  </g>
);
export const Cama: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-420" y="-80" width="840" height="80" fill="#f4f4f0" />
    <rect x="-440" y="0" width="880" height="40" fill="#8a948e" />
    <rect x="-440" y="-220" width="30" height="300" fill="#8a948e" />
    <rect x="410" y="-140" width="30" height="220" fill="#8a948e" />
    <path d="M-300 -90 Q0 -150 380 -90 L380 -40 L-300 -40Z" fill="#dfe6ec" />
    <rect x="-400" y="-130" width="140" height="60" rx="20" fill="#fff" />
  </g>
);

/** Retrato emoldurado com faixa preta de luto opcional. */
export const Retrato: React.FC<{ x: number; y: number; s?: number; pessoa: Corpo1990; luto?: number; nome?: string; anos?: string; k?: number }> = ({ x, y, s = 1, pessoa, luto = 0, nome, anos, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.92 + 0.08 * k)})`} opacity={k}>
    <rect x="-180" y="-240" width="360" height="460" fill="#6a4a2a" />
    <rect x="-160" y="-220" width="320" height="420" fill="#d8ccb0" />
    <defs><clipPath id={"ret" + x + y}><rect x="-160" y="-220" width="320" height="420" /></clipPath></defs>
    <g clipPath={`url(#ret${x}${y})`}><Pessoa1990 x={0} y={520} s={1} {...pessoa} /></g>
    {luto > 0 && <path d="M40 -240 L180 -240 L180 -100 L180 -60 Z M70 -240 L180 -240 L180 -130Z" fill="#111" opacity={luto} />}
    {luto > 0 && <path d="M30 -240 L80 -240 L180 -140 L180 -90Z" fill="#111" opacity={luto} />}
    {nome && <g><rect x="-180" y="220" width="360" height={anos ? 96 : 60} fill="#2a2118" /><text y="262" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill="#efe0b0">{nome}</text>{anos && <text y="300" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="26" fill="#d8c8a0">{anos}</text>}</g>}
  </g>
);

/** Maleta nuclear (o "Cheget"). */
export const Maleta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-110" y="-70" width="220" height="150" rx="14" fill="#1e1c1a" />
    <path d="M-40 -70 L-40 -100 L40 -100 L40 -70" stroke="#1e1c1a" strokeWidth="14" fill="none" />
    <rect x="-90" y="-10" width="180" height="6" fill="#3a3632" />
    <circle cx="-70" cy="-40" r="7" fill="#8a8a84" /><circle cx="70" cy="-40" r="7" fill="#8a8a84" />
  </g>
);

/** Gráfico de linha simples em papel (valores 0..1), desenhado até k. */
export const GraficoLinha: React.FC<{ x: number; y: number; larg: number; alt: number; valores: number[]; k: number; cor?: string; rotX?: string[]; titulo?: string; unidade?: string }> = ({ x, y, larg, alt, valores, k, cor = VERMELHO, rotX = [], titulo, unidade }) => {
  const n = valores.length - 1, pts = valores.map((v, i) => [x + (larg * i) / n, y + alt - v * alt]);
  const ate = k * n, i0 = Math.floor(ate), f = ate - i0;
  const vis = pts.slice(0, i0 + 1);
  if (i0 < n) vis.push([pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * f, pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * f]);
  return (
    <g fontFamily={SERIF}>
      <rect x={x - 60} y={y - 90} width={larg + 120} height={alt + 190} fill={PAPEL} />
      {titulo && <text x={x} y={y - 40} fontSize="40" fontWeight={700} fill={TINTA}>{titulo}</text>}
      {[0, 0.5, 1].map((v) => <path key={v} d={`M${x} ${y + alt - v * alt} L${x + larg} ${y + alt - v * alt}`} stroke="#00000020" strokeWidth="2" />)}
      <path d={`M${x} ${y + alt} L${x + larg} ${y + alt}`} stroke={TINTA} strokeWidth="3" />
      {rotX.map((r, i) => <text key={i} x={x + (larg * i) / Math.max(1, rotX.length - 1)} y={y + alt + 44} textAnchor="middle" fontSize="28" fontWeight={600} fill="#5a4a38">{r}</text>)}
      <path d={"M" + vis.map((p) => p.join(" ")).join(" L")} stroke={cor} strokeWidth="8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {vis.length > 0 && <circle cx={vis[vis.length - 1][0]} cy={vis[vis.length - 1][1]} r="12" fill={cor} />}
      {unidade && <text x={x + larg} y={y - 40} textAnchor="end" fontSize="26" fontWeight={600} fill="#5a4a38">{unidade}</text>}
    </g>
  );
};

/** Barra de porcentagem que enche. */
export const Barra: React.FC<{ x: number; y: number; larg: number; valor: number; k: number; rotulo: string; cor?: string }> = ({ x, y, larg, valor, k, rotulo, cor = VERMELHO }) => (
  <g fontFamily={SERIF}>
    <text x={x} y={y - 16} fontSize="36" fontWeight={700} fill="#f4ecda" style={{ textShadow: "0 2px 8px #000" } as any}>{rotulo}</text>
    <rect x={x} y={y} width={larg} height="56" rx="8" fill="#ffffff22" stroke="#f4ecda55" strokeWidth="2" />
    <rect x={x} y={y} width={larg * valor * k} height="56" rx="8" fill={cor} />
    <text x={x + larg * valor * k + 16} y={y + 42} fontSize="40" fontWeight={700} fill="#f4ecda">{Math.round(valor * 100 * k)}%</text>
  </g>
);

/** Fileira de homens idosos de terno (Politburo). */
export const Politburo: React.FC<{ x: number; y: number; n?: number; s?: number; t: number }> = ({ x, y, n = 7, s = 0.7, t }) => (
  <g>
    {Array.from({ length: n }, (_, i) => <Pessoa1990 key={i} x={x + (i - (n - 1) / 2) * 150 * s / 0.7} y={y} s={s} traje="terno" cor={["#2c2e33", "#34363a", "#2a2c30"][i % 3]} cabelo={["#c8c4bc", "#8a8680", "#dedad2", "#5a524a"][i % 4]} penteado={(["penteadoTras", "calvo", "entradas"] as const)[i % 3]} idade={1} oculos={i % 3 === 1 ? "grosso" : undefined} chapeu={i % 4 === 0 ? "coco" : "nenhum"} corChapeu="#2a2a2c" respira={t * 0.3 + i * 0.2} piscar={0} />)}
  </g>
);

/** Caixão sobre carreta de canhão, com flores (funeral na Praça Vermelha). */
export const Caixao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="-150" cy="40" r="50" fill="#2a2a26" stroke="#4a4a44" strokeWidth="8" /><circle cx="150" cy="40" r="50" fill="#2a2a26" stroke="#4a4a44" strokeWidth="8" />
    <rect x="-240" y="-20" width="480" height="40" fill="#3a3a34" />
    <path d="M-220 -20 L-200 -90 L200 -90 L220 -20Z" fill="#8a2a22" />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-180 + i * 28} cy={-96 - (i % 2) * 8} r="12" fill={["#c82a22", "#f0e0e0", "#d84a3a"][i % 3]} />)}
  </g>
);

/** Mausoléu de Lênin (degraus de granito vermelho e preto). */
export const Mausoleu: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-260 + i * 50} y={-80 - i * 60} width={520 - i * 100} height="62" fill={i % 2 ? "#3a1e1a" : "#6a2a22"} />)}
    <text x="0" y="-130" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="40" fill="#e8d8b0">ЛЕНИН</text>
  </g>
);

/** Neve caindo por cima de qualquer cena. */
export { Neve };
