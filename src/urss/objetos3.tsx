// Objetos dos capítulos 6 e 7: cerca de arame farpado, guarita com cancela, velas, torre de TV, urna, cupom, disco, salão do congresso.
import React from "react";
import { random } from "remotion";
import { W, H, entre } from "../roma2d/kit16";
import { SERIF, PAPEL, TINTA, VERMELHO } from "../titanic/textos";
import { CeuU } from "./cenarios";

const R = (s: string) => random(s);

/** Cerca de arame farpado com postes; `corte` abre um vão no meio. */
export const Cerca: React.FC<{ t: number; corte?: number }> = ({ t, corte = 0 }) => (
  <g>
    <CeuU id="ceuCerca" topo="#8aa8c4" base="#e8e8d8" />
    <path d="M-200 760 Q600 740 1200 770 T2200 750 L2200 1200 L-200 1200Z" fill="#7a9a5a" />
    {Array.from({ length: 12 }, (_, i) => { const x = -60 + i * 180; return <rect key={i} x={x} y="430" width="16" height="400" fill="#6a5a44" />; })}
    {Array.from({ length: 8 }, (_, r) => {
      const y = 460 + r * 44, gap = corte * 260;
      return <g key={r} stroke="#4a4a48" strokeWidth="3" fill="none">
        <path d={`M-100 ${y} L${960 - gap} ${y + 4}`} /><path d={`M${960 + gap} ${y + 4} L${W + 100} ${y}`} />
        {Array.from({ length: 30 }, (_, k) => { const x = -80 + k * 70; return Math.abs(x - 960) > gap && <path key={k} d={`M${x - 6} ${y - 6} L${x + 6} ${y + 6} M${x + 6} ${y - 6} L${x - 6} ${y + 6}`} />; })}
      </g>;
    })}
  </g>
);

/** Guarita de fronteira com cancela listrada. `abre` de 0 a 1. */
export const Guarita: React.FC<{ x: number; y: number; abre?: number; noite?: boolean }> = ({ x, y, abre = 0, noite = true }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-120" y="-300" width="240" height="300" fill="#c8c4b8" />
    <rect x="-90" y="-260" width="180" height="110" fill={noite ? "#f0d890" : "#8aa0b0"} />
    <rect x="-140" y="-320" width="280" height="30" fill="#8a8680" />
    <rect x="130" y="-120" width="40" height="120" fill="#5a5a56" />
    <g transform={`rotate(${-80 * abre} 150 -110)`}>
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={150 + i * 70} y="-124" width="70" height="28" fill={i % 2 ? "#f4f0e8" : "#c8302a"} />)}
    </g>
  </g>
);

/** Multidão com velas acesas, à noite. */
export const Velas: React.FC<{ t: number; y: number; n?: number; semente?: string }> = ({ t, y, n = 40, semente = "vl" }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = -60 + (i / n) * (W + 120) + R(semente + i) * 40, yy = y + R(semente + "y" + i) * 80, s = 0.8 + R(semente + "s" + i) * 0.4;
      return <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}>
        <path d="M-46 120 Q-50 30 0 26 Q50 30 46 120Z" fill={["#2a2624", "#34302c", "#2a2e34"][i % 3]} />
        <circle r="28" fill={["#2a2018", "#3a2a20", "#4a3a2a"][i % 3]} />
        {i % 2 === 0 && <g transform="translate(34 40)"><rect x="-4" y="-30" width="8" height="30" fill="#f4ecd4" /><ellipse cy={-38 + Math.sin(t * 9 + i) * 2} rx="6" ry="11" fill="#ffc850" /><circle cy="-38" r="30" fill="#ffc850" opacity="0.15" /></g>}
      </g>;
    })}
  </g>
);

/** Torre de TV de Vilnius (haste alta com a cápsula). */
export const TorreTV: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 L-20 -500 L20 -500 L60 0Z" fill="#c8ccd0" />
    <ellipse cx="0" cy="-520" rx="90" ry="34" fill="#a8b0b8" /><rect x="-80" y="-560" width="160" height="40" fill="#b8c0c8" />
    <rect x="-6" y="-900" width="12" height="360" fill="#d0d4d8" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x="-8" y={-880 + i * 60} width="16" height="24" fill={i % 2 ? "#c8302a" : "#f4f4f0"} />)}
  </g>
);

/** Urna de votação com cédula caindo. */
export const Urna: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-180" y="-220" width="360" height="300" fill="#8a6a3a" />
    <rect x="-200" y="-240" width="400" height="30" fill="#6a4a2a" />
    <rect x="-80" y="-236" width="160" height="12" fill="#2a1a10" />
    <rect x="-60" y="-140" width="120" height="80" fill="#c8302a" /><text y="-88" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="40" fill="#f4ecd4">CCCP</text>
    <g transform={`translate(0 ${-460 + 230 * k})`} opacity={k < 1 ? 1 : 0}><rect x="-70" y="-90" width="140" height="100" fill="#f4f0e6" stroke="#8a8070" strokeWidth="3" /><path d="M-40 -50 L-20 -30 L30 -80" stroke={VERMELHO} strokeWidth="8" fill="none" /></g>
  </g>
);

/** Cupom de racionamento. */
export const Cupom: React.FC<{ x: number; y: number; s?: number; rot?: number; item: string; k?: number }> = ({ x, y, s = 1, rot = 0, item, k = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (0.9 + 0.1 * k)})`} opacity={k}>
    <rect x="-150" y="-90" width="300" height="180" fill="#e8dcb4" stroke="#8a7a50" strokeWidth="4" strokeDasharray="10 6" />
    <text y="-40" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="30" fill="#6a2a22">ТАЛОН</text>
    <text y="20" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="46" fill={TINTA}>{item}</text>
    <text y="66" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="24" fill="#5a4a38">1 kg · 1990</text>
  </g>
);

/** Disco de vinil girando. */
export const Disco: React.FC<{ x: number; y: number; r?: number; t: number; rotulo?: string }> = ({ x, y, r = 260, t, rotulo = "My Way" }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 60})`}>
    <circle r={r} fill="#141414" />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} r={r * (0.45 + i * 0.05)} fill="none" stroke="#2a2a2a" strokeWidth="2" />)}
    <circle r={r * 0.34} fill="#c8302a" /><circle r="10" fill="#e8e0d0" />
    <text y={r * 0.12} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={r * 0.12} fill="#f4ecd4">{rotulo}</text>
  </g>
);

/** Salão do congresso: fileiras de delegados vistos de trás e o palco com o Lênin. */
export const Congresso: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#5a2a24" />
    <rect x="460" y="60" width="1000" height="380" fill="#7a3a30" />
    <text x="960" y="200" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="64" fill="#e8c860">XXVIII СЪЕЗД КПСС</text>
    <g transform="translate(960 340)"><circle r="70" fill="#e8c860" /><text y="22" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="60" fill="#7a3a30">☭</text></g>
    <rect x="-300" y="440" width={W + 600} height="80" fill="#3a1a16" />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 16 }, (_, c) => (
      <g key={`${r}${c}`} transform={`translate(${-60 + c * 130 + (r % 2) * 65} ${640 + r * 120}) scale(${0.8 + r * 0.12})`}>
        <path d="M-46 120 Q-50 30 0 26 Q50 30 46 120Z" fill={["#2c2e33", "#34363a", "#2a2c30"][(r + c) % 3]} />
        <circle r="28" fill={["#c8c4bc", "#8a8680", "#5a4a3a", "#3a2a20"][(r * 3 + c) % 4]} />
      </g>
    )))}
  </g>
);
