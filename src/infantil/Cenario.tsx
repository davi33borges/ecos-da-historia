// Cenários de "lugar" do projeto infantil (céu + colinas, noite, espaço, casa). 1920x1080.
import React from "react";
const W = 1920, H = 1080;

export const Ceu: React.FC<{ cores: string[]; id: string }> = ({ cores, id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{cores.map((c, i) => <stop key={i} offset={`${(i / (cores.length - 1)) * 100}%`} stopColor={c} />)}</linearGradient>
    </defs>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} />
  </>
);

export const Nuvenzinha: React.FC<{ x: number; y: number; s?: number; t: number; vel?: number }> = ({ x, y, s = 1, t, vel = 20 }) => {
  const xx = ((x + t * vel + 300) % (W + 600)) - 300;
  return (
    <g transform={`translate(${xx} ${y}) scale(${s})`} fill="#fff" opacity={0.95}>
      <circle cx={-60} cy={10} r={45} /><circle cx={0} cy={-15} r={60} /><circle cx={65} cy={10} r={45} /><rect x={-105} y={10} width={215} height={45} rx={22} />
    </g>
  );
};

export const Colinas: React.FC<{ cores?: [string, string]; y?: number }> = ({ cores = ["#80ed99", "#57cc99"], y = 760 }) => (
  <>
    <path d={`M-400 ${y} Q300 ${y - 160} 900 ${y - 20} Q1500 ${y - 170} 2320 ${y - 40} L2320 1500 L-400 1500Z`} fill={cores[0]} />
    <path d={`M-400 ${y + 120} Q500 ${y + 20} 1100 ${y + 110} Q1700 ${y + 30} 2320 ${y + 100} L2320 1500 L-400 1500Z`} fill={cores[1]} />
  </>
);

export const Dia: React.FC<{ t: number; tarde?: boolean; chuva?: boolean; colinas?: [string, string] }> = ({ t, tarde, chuva, colinas }) => (
  <>
    <Ceu id={tarde ? "ceuTarde" : chuva ? "ceuChuva" : "ceuDia"} cores={tarde ? ["#ff7b54", "#ffb26b", "#ffd56b"] : chuva ? ["#7d8fa9", "#a9b8cc"] : ["#4cc9f0", "#a2e3f7"]} />
    {!tarde && !chuva && [0, 1, 2].map((i) => <Nuvenzinha key={i} x={i * 700 + 100} y={140 + (i % 2) * 90} s={0.9 + (i % 2) * 0.3} t={t} />)}
    <Colinas cores={colinas ?? (tarde ? ["#f4a261", "#e76f51"] : chuva ? ["#5fae7c", "#4a9468"] : undefined)} />
  </>
);

export const Noite: React.FC<{ t: number; espaco?: boolean }> = ({ t, espaco }) => (
  <>
    <Ceu id={espaco ? "ceuEspaco" : "ceuNoite"} cores={espaco ? ["#10002b", "#240046", "#3c096c"] : ["#1b1f5e", "#3a3f9e", "#5a5fc8"]} />
    {Array.from({ length: 60 }, (_, i) => {
      const x = (i * 263) % W, y = (i * 157) % (espaco ? H : 700);
      const b = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i));
      return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#fff" opacity={b} />;
    })}
    {!espaco && <Colinas cores={["#2d6a4f", "#1b4332"]} />}
  </>
);

export const Casa: React.FC<{ x: number; y: number; s?: number; porta?: number }> = ({ x, y, s = 1, porta = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-380} width={520} height={380} fill="#ffe8d6" />
    <path d="M-310 -370 L0 -600 L310 -370Z" fill="#e63946" />
    <rect x={-200} y={-300} width={110} height={100} fill="#a2d2ff" stroke="#fff" strokeWidth={10} />
    <rect x={-80} y={-230} width={160} height={230} fill="#3a1f12" />
    <g transform={`translate(-80 0) scale(${Math.cos(porta * 1.2)} 1)`}><rect x={0} y={-230} width={160} height={230} fill="#8d5524" /><circle cx={130} cy={-110} r={10} fill="#ffd60a" /></g>
    <rect x={110} y={-300} width={110} height={100} fill="#a2d2ff" stroke="#fff" strokeWidth={10} />
  </g>
);

export const Planeta: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 260, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 6})`}>
    <circle r={r} fill="#3a86ff" />
    <path d={`M${-r * 0.6} ${-r * 0.3} q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0 q${r * 0.1} ${r * 0.3} ${-r * 0.2} ${r * 0.4}z`} fill="#06d6a0" />
    <path d={`M${r * 0.2} ${r * 0.2} q${r * 0.4} ${-r * 0.1} ${r * 0.5} ${r * 0.3} q-${r * 0.2} ${r * 0.3} ${-r * 0.5} ${r * 0.1}z`} fill="#06d6a0" />
    <ellipse rx={r * 1.5} ry={r * 0.25} fill="none" stroke="#ffd60a" strokeWidth={18} opacity={0.8} transform="rotate(-15)" />
  </g>
);

export const Mancha: React.FC<{ x: number; y: number; r: number; cor: string; aparece: number }> = ({ x, y, r, cor, aparece }) => {
  const k = Math.min(1, Math.max(0, aparece));
  const s = k < 0.7 ? (k / 0.7) * 1.15 : 1.15 - (k - 0.7) / 0.3 * 0.15;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 ${-r} C${r * 0.7} ${-r * 1.1} ${r * 1.2} ${-r * 0.4} ${r} 0 C${r * 1.25} ${r * 0.6} ${r * 0.4} ${r * 1.15} 0 ${r} C${-r * 0.6} ${r * 1.2} ${-r * 1.2} ${r * 0.5} ${-r} 0 C${-r * 1.15} ${-r * 0.5} ${-r * 0.6} ${-r * 1.05} 0 ${-r}Z`} fill={cor} />
    </g>
  );
};
