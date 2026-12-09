// Cenários e objetos de "A queda da União Soviética" (planos de perfil, em camadas).
import React from "react";
import { random } from "remotion";
import { W, H, entre } from "../roma2d/kit16";
import { SERIF } from "../titanic/textos";

const R = (s: string) => random(s);

/** Céu em degradê com flocos de neve opcionais. */
export const CeuU: React.FC<{ id: string; topo: string; base: string; neve?: number; t?: number }> = ({ id, topo, base, neve = 0, t = 0 }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={topo} /><stop offset="1" stopColor={base} /></linearGradient></defs>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} />
    {neve > 0 && <Neve n={neve} t={t} />}
  </g>
);

export const Neve: React.FC<{ n: number; t: number; semente?: string }> = ({ n, t, semente = "nv" }) => (
  <g fill="#fff">
    {Array.from({ length: n }, (_, i) => {
      const x0 = R(semente + "x" + i) * (W + 400) - 200, v = 40 + R(semente + "v" + i) * 60, r = 1.5 + R(semente + "r" + i) * 3;
      const y = ((R(semente + "y" + i) * (H + 200) + t * v) % (H + 200)) - 100;
      return <circle key={i} cx={x0 + Math.sin(t * 0.8 + i) * 18} cy={y} r={r} opacity={0.5 + R(semente + "o" + i) * 0.5} />;
    })}
  </g>
);

/** Bandeira tremulando (vermelha soviética ou tricolor russa). */
export const Bandeira: React.FC<{ x: number; y: number; larg?: number; alt?: number; t: number; tipo?: "urss" | "russia"; desce?: number }> = ({ x, y, larg = 150, alt = 96, t, tipo = "urss", desce = 0 }) => {
  const onda = (k: number) => Math.sin(t * 4 - k * 5) * 8 * k;
  const d = (y0: number, y1: number) => `M0 ${y0} Q${larg * 0.35} ${y0 + onda(0.35)} ${larg * 0.7} ${y0 + onda(0.7)} T${larg} ${y0 + onda(1)} L${larg} ${y1 + onda(1)} Q${larg * 0.7} ${y1 + onda(0.7)} ${larg * 0.35} ${y1 + onda(0.35)} T0 ${y1}Z`;
  return (
    <g transform={`translate(${x} ${y + desce})`}>
      {tipo === "urss" ? <>
        <path d={d(0, alt)} fill="#c0281e" />
        <g transform={`translate(${larg * 0.16} ${alt * 0.22 + onda(0.16)}) scale(${alt / 96})`} fill="#f2c94c">
          <path d="M0 -10 L2.4 -3 L9.5 -3 L3.8 1.4 L5.9 8.4 L0 4 L-5.9 8.4 L-3.8 1.4 L-9.5 -3 L-2.4 -3Z" transform="translate(0 -4) scale(0.55)" />
          <path d="M-8 22 Q-2 6 10 6 Q4 10 4 16 Q12 22 16 14 L18 16 Q12 30 -2 24Z" />
          <path d="M-8 6 L14 28 L10 30 L-12 10Z" />
        </g>
      </> : <>
        <path d={d(0, alt / 3)} fill="#f4f4f0" /><path d={d(alt / 3, (alt * 2) / 3)} fill="#2a4aa0" /><path d={d((alt * 2) / 3, alt)} fill="#c42a26" />
      </>}
    </g>
  );
};

/** Kremlin: muralha de ameias, torre Spasskaya com estrela, e a cúpula do Senado com o mastro. */
export const Kremlin: React.FC<{ t: number; noite?: boolean; bandeira?: "urss" | "russia" | "nenhuma"; desce?: number; luz?: number }> = ({ t, noite = true, bandeira = "urss", desce = 0, luz = 1 }) => {
  const muro = noite ? "#5a1e1a" : "#a5483a", sombra = noite ? "#3e1412" : "#7a3428";
  return (
    <g>
      <CeuU id={noite ? "ceuKrN" : "ceuKrD"} topo={noite ? "#0b1020" : "#8aa4bc"} base={noite ? "#2c2a40" : "#e2e2dc"} neve={noite ? 60 : 0} t={t} />
      {noite && Array.from({ length: 50 }, (_, i) => <circle key={"es" + i} cx={R("ke" + i) * W} cy={R("ky" + i) * 500} r={1.3} fill="#fff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 0.7 + i))} />)}
      {/* cúpula do Senado com mastro */}
      <g transform="translate(1230 0)">
        <rect x="-170" y="520" width="340" height="230" fill={noite ? "#c9c2a8" : "#e8dfbf"} />
        <rect x="-60" y="430" width="120" height="100" fill={noite ? "#bdb69c" : "#ddd3b0"} />
        <path d="M-70 432 Q0 330 70 432Z" fill={noite ? "#3f6a52" : "#5a8a6a"} />
        <rect x="-3" y="140" width="6" height="225" fill="#444" />
        {bandeira !== "nenhuma" && <Bandeira x={3} y={150} t={t} tipo={bandeira} desce={desce} />}
        {luz > 0 && <path d="M-200 750 L-20 150 L20 150 L200 750Z" fill="#fff8d0" opacity={0.08 * luz} />}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-150 + i * 40} y="560" width="18" height="34" fill={noite ? "#f0d890" : "#8a8a80"} opacity={noite ? 0.8 : 0.5} />)}
      </g>
      {/* torre Spasskaya */}
      <g transform="translate(560 0)">
        <rect x="-80" y="420" width="160" height="380" fill={muro} />
        <rect x="-62" y="300" width="124" height="130" fill={muro} />
        <circle cx="0" cy="360" r="40" fill="#f0e6c8" stroke="#c9a040" strokeWidth="6" />
        <path d={`M0 360 L0 ${336} M0 360 L${18 * Math.cos(t * 0.1)} ${360 + 18 * Math.sin(t * 0.1)}`} stroke="#2a2118" strokeWidth="4" />
        <rect x="-44" y="210" width="88" height="96" fill={sombra} />
        <path d="M-46 212 L0 60 L46 212Z" fill="#3e5a46" />
        <g transform="translate(0 46)"><path d="M0 -26 L7 -8 L26 -8 L11 3 L16 22 L0 11 L-16 22 L-11 3 L-26 -8 L-7 -8Z" fill="#e0302a" stroke="#f2c94c" strokeWidth="2" /></g>
        <circle cx="0" cy="46" r={40} fill="#ff4030" opacity={noite ? 0.18 : 0} />
      </g>
      {/* muralha com ameias em rabo de andorinha */}
      <rect x="-200" y="700" width={W + 400} height="200" fill={muro} />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${-200 + i * 60} 700 L${-200 + i * 60} 666 L${-188 + i * 60} 680 L${-176 + i * 60} 666 L${-176 + i * 60} 700Z`} fill={muro} />)}
      <rect x="-200" y="890" width={W + 400} height="300" fill={noite ? "#e8e8f0" : "#f2f0ec"} />
      <path d={`M-200 890 L${W + 200} 890`} stroke={noite ? "#b8b8c8" : "#d0ccc4"} strokeWidth="8" />
    </g>
  );
};

/** Televisão de tubo dos anos 1980. O conteúdo vai na tela (960x620 a partir de 0,0). */
export const TV: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; chiado?: number; t: number }> = ({ x, y, s = 1, children, chiado = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-70" y="-60" width="1100" height="760" rx="40" fill="#4a3424" stroke="#2a1c12" strokeWidth="8" />
    <rect x="-70" y="-60" width="1100" height="40" rx="20" fill="#5a4230" />
    <defs><clipPath id={`tela${x}${y}`}><rect width="960" height="620" rx="70" /></clipPath></defs>
    <g clipPath={`url(#tela${x}${y})`}>
      <rect width="960" height="620" fill="#101418" />
      {children}
      {Array.from({ length: 78 }, (_, i) => <rect key={i} y={i * 8} width="960" height="3" fill="#000" opacity="0.18" />)}
      {chiado > 0 && Array.from({ length: 220 }, (_, i) => <rect key={"c" + i} x={R("cx" + i + Math.floor(t * 30)) * 960} y={R("cy" + i + Math.floor(t * 30)) * 620} width="10" height="3" fill="#fff" opacity={chiado} />)}
      <rect width="960" height="620" rx="70" fill="url(#brilhoTV)" />
    </g>
    <defs><radialGradient id="brilhoTV" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#fff" stopOpacity="0.1" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></radialGradient></defs>
    <rect x="980" y="60" width="0" height="0" />
    {[0, 1].map((i) => <circle key={i} cx={1000} cy={140 + i * 110} r="0" />)}
    <rect x="200" y="700" width="560" height="26" fill="#2a1c12" />
  </g>
);

/** Interior: escritório com cortina, estante e bandeira. */
export const Escritorio: React.FC<{ t: number; tom?: string; bandeira?: "urss" | "russia" }> = ({ t, tom = "#3a4a44", bandeira = "urss" }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={tom} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-200 + i * 170} y={-300} width="70" height={H + 600} fill="#000" opacity="0.07" />)}
    <rect x="1320" y="120" width="420" height="620" fill="#4a3624" />
    {Array.from({ length: 4 }, (_, r) => <g key={r}>
      <rect x="1340" y={150 + r * 150} width="380" height="10" fill="#2e2016" />
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={1346 + i * 28} y={70 + r * 150 + 12 + (i % 3) * 6} width="22" height={62 - (i % 3) * 6} fill={["#6a2a22", "#2a3a5a", "#5a5a3a", "#3a2a2a"][(i + r) % 4]} />)}
    </g>)}
    <rect x="300" y="60" width="6" height="560" fill="#8a7a50" />
    <Bandeira x={306} y={80} t={t} larg={190} alt={120} tipo={bandeira} />
    <rect x={-300} y="820" width={W + 600} height="400" fill="#2a2018" />
  </g>
);

/** Mesa de madeira (na frente das pessoas). */
export const Mesa: React.FC<{ x: number; y: number; larg?: number; microfones?: number; papeis?: boolean }> = ({ x, y, larg = 700, microfones = 0, papeis = true }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: microfones }, (_, i) => { const mx = -larg / 2 + 60 + i * ((larg - 120) / Math.max(1, microfones - 1)); return <g key={i}><path d={`M${mx} 0 L${mx + 10} -70`} stroke="#222" strokeWidth="5" /><rect x={mx + 2} y="-96" width="16" height="30" rx="7" fill="#333" /></g>; })}
    <rect x={-larg / 2} y="0" width={larg} height="26" fill="#6a4628" />
    <rect x={-larg / 2} y="26" width={larg} height="260" fill="#4e3220" />
    <rect x={-larg / 2 + 30} y="50" width={larg - 60} height="200" fill="none" stroke="#00000030" strokeWidth="4" />
    {papeis && <rect x={-90} y="-10" width="150" height="14" fill="#f2ecdc" transform="rotate(-2)" />}
  </g>
);

/** Fachada de loja soviética com fila na frente. */
export const Loja: React.FC<{ t: number; vazia?: boolean }> = ({ t, vazia = true }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#9aa0a4" />
    <rect x={-300} y="120" width={W + 600} height="700" fill="#c8bca4" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-100 + i * 380} y="150" width="220" height="140" fill="#7a8a94" stroke="#a89c84" strokeWidth="8" />)}
    <rect x="560" y="360" width="800" height="90" fill="#2a3a5a" />
    <text x="960" y="425" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="64" letterSpacing="10" fill="#f0e6c8">ПРОДУКТЫ</text>
    <rect x="600" y="470" width="720" height="330" fill="#3a4448" />
    {vazia ? Array.from({ length: 3 }, (_, i) => <rect key={i} x="630" y={540 + i * 90} width="660" height="10" fill="#6a6a60" />) : null}
    {vazia && <rect x="900" y="590" width="40" height="40" fill="#c8b48a" />}
    <rect x={-300} y="800" width={W + 600} height="400" fill="#7a7a76" />
    <path d={`M-300 800 L${W + 300} 800`} stroke="#5a5a56" strokeWidth="10" />
    <Neve n={50} t={t} semente="lj" />
  </g>
);

/** Muro de Berlim com torre de vigia. Lado oeste pichado. */
export const Muro: React.FC<{ t: number; noite?: boolean; aberto?: number; pichado?: boolean }> = ({ t, noite = true, aberto = 0, pichado = true }) => (
  <g>
    <CeuU id="ceuMuro" topo={noite ? "#0e1424" : "#9ab0c4"} base={noite ? "#2a3048" : "#dfe4e4"} />
    {noite && Array.from({ length: 60 }, (_, i) => <circle key={i} cx={R("es" + i) * W} cy={R("ey" + i) * 400} r={1.4} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(t + i))} />)}
    <g transform="translate(1580 0)">
      <rect x="-26" y="380" width="52" height="420" fill="#8a8a84" />
      <rect x="-60" y="320" width="120" height="70" fill="#9a9a94" />
      <rect x="-52" y="332" width="104" height="30" fill={noite ? "#e8d890" : "#5a6a74"} />
      {noite && <path d={`M0 350 L${-700 + Math.sin(t * 0.7) * 300} 900 L${-400 + Math.sin(t * 0.7) * 300} 900Z`} fill="#fff8c0" opacity="0.12" />}
    </g>
    {Array.from({ length: 16 }, (_, i) => {
      const x = -100 + i * 130, abre = i >= 6 && i <= 8 ? aberto : 0;
      return (
        <g key={i} transform={`translate(${x} ${abre * 120}) rotate(${abre * (i === 7 ? 8 : i === 6 ? -6 : 5)} ${x + 60} 860)`}>
          <rect x="0" y="560" width="126" height="300" fill={noite ? "#8e8c86" : "#c8c4bc"} />
          <rect x="-4" y="548" width="134" height="26" rx="13" fill={noite ? "#9e9c96" : "#d8d4cc"} />
          {pichado && <text x="63" y={700 + (i % 3) * 40} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={34 + (i % 4) * 6} fill={["#c83a3a", "#3a7ac8", "#e0b030", "#3aa060"][i % 4]} opacity="0.75" transform={`rotate(${(i % 5) - 2} 63 700)`}>{["FREI", "♥", "1989", "BERLIN", "NIE WIEDER", "★"][i % 6]}</text>}
        </g>
      );
    })}
    <rect x={-300} y="850" width={W + 600} height="400" fill={noite ? "#2a2a2c" : "#6a6a66"} />
  </g>
);

/** Usina nuclear com a chaminé listrada. `explosao` de 0 a 1. */
export const Usina: React.FC<{ t: number; explosao?: number; noite?: boolean }> = ({ t, explosao = 0, noite = true }) => {
  const fogo = explosao > 0 ? 0.6 + 0.4 * Math.sin(t * 9) : 0;
  return (
    <g>
      <CeuU id="ceuUsina" topo={noite ? "#0a0e1a" : "#8aa0b0"} base={noite ? "#2a2238" : "#d8dcd4"} />
      <rect x="-200" y="560" width="900" height="300" fill={noite ? "#5a5e62" : "#b8bab4"} />
      <rect x="700" y="420" width="760" height="440" fill={noite ? "#6a6e72" : "#c8c8c0"} />
      <rect x="1460" y="500" width="500" height="360" fill={noite ? "#5e6266" : "#bcbcb4"} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={740 + i * 78} y="480" width="40" height="300" fill="#00000022" />)}
      {/* chaminé listrada vermelha e branca */}
      <g transform="translate(1180 0)">
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-34 + i * 1.2} y={120 + i * 40} width={68 - i * 2.4} height="40" fill={i % 2 ? "#e8e4dc" : "#b8302a"} />)}
        <path d="M-40 120 L40 120 M-60 200 L60 200 M-70 300 L70 300" stroke="#8a8a84" strokeWidth="4" />
      </g>
      {/* telhado do reator 4 */}
      {explosao > 0 && <>
        <circle cx="900" cy="420" r={160 + 60 * explosao} fill="#ff7a2a" opacity={0.35 * fogo} />
        <path d="M760 420 L800 360 L850 400 L900 330 L960 390 L1010 340 L1050 420Z" fill="#ffb040" opacity={fogo} />
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={820 + i * 26 + Math.sin(t * 2 + i) * 20} cy={300 - ((t * 40 + i * 70) % 400)} r={40 + i * 6} fill="#3a3436" opacity={0.5} />)}
      </>}
      <rect x="-300" y="850" width={W + 600} height="400" fill={noite ? "#1e2018" : "#5a6a48"} />
    </g>
  );
};

/** Tanque visto de lado (T-72 estilizado). */
export const Tanque: React.FC<{ x: number; y: number; s?: number; t?: number; cor?: string; canhao?: number; bandeira?: boolean; virado?: boolean }> = ({ x, y, s = 1, t = 0, cor = "#4e5838", canhao = 0, bandeira, virado }) => (
  <g transform={`translate(${x} ${y}) scale(${(virado ? -1 : 1) * s} ${s})`}>
    <ellipse cx="0" cy="6" rx="260" ry="16" fill="#00000030" />
    <rect x="-240" y="-70" width="480" height="70" rx="34" fill="#2a2c24" />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-190 + i * 76} cy="-34" r="28" fill="#3a3c34" stroke="#1a1c16" strokeWidth="5" transform={`rotate(${t * 120} ${-190 + i * 76} -34)`} />)}
    <path d="M-250 -80 L250 -80 L230 -120 L-220 -120Z" fill={cor} />
    <path d="M-120 -120 Q-110 -190 10 -195 Q120 -190 130 -120Z" fill={cor} stroke="#00000030" strokeWidth="3" />
    <g transform={`rotate(${-canhao} 100 -160)`}><rect x="100" y="-170" width="290" height="16" rx="6" fill="#3e4630" /></g>
    <circle cx="-20" cy="-196" r="16" fill="#3e4630" />
    {bandeira && <g><path d="M-60 -196 L-60 -290" stroke="#333" strokeWidth="4" /><path d="M-60 -290 L20 -284 L20 -238 L-60 -244Z" fill="#f4f4f0" /><path d="M-60 -274 L20 -268 L20 -253 L-60 -259Z" fill="#2a4aa0" /><path d="M-60 -259 L20 -253 L20 -238 L-60 -244Z" fill="#c42a26" /></g>}
  </g>
);

/** Prédio branco do parlamento russo (a "Casa Branca" de Moscou). */
export const CasaBranca: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <CeuU id="ceuCB" topo="#7a8ea4" base="#d4d8d4" />
    <rect x="460" y="200" width="1000" height="640" fill="#eeeae2" />
    <rect x="760" y="80" width="400" height="140" fill="#f2eee6" />
    <path d="M820 80 L1100 80 L1080 40 L840 40Z" fill="#d8d4cc" />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 18 }, (_, c) => <rect key={`${r}-${c}`} x={490 + c * 53} y={230 + r * 48} width="34" height="28" fill="#8aa0b4" opacity="0.8" />))}
    <rect x="955" y="0" width="6" height="60" fill="#555" />
    <Bandeira x={961} y={2} t={t} larg={90} alt={56} tipo="russia" />
    <rect x="-300" y="840" width={W + 600} height="400" fill="#6a6a66" />
  </g>
);

/** Floresta de pinheiros com neve e a cabana de caça. */
export const Floresta: React.FC<{ t: number; cabana?: boolean; noite?: boolean }> = ({ t, cabana = true, noite = false }) => (
  <g>
    <CeuU id="ceuFl" topo={noite ? "#141a2a" : "#9aa8b4"} base={noite ? "#3a4050" : "#e4e6e2"} neve={70} t={t} />
    {Array.from({ length: 22 }, (_, i) => { const x = -80 + i * 95 + R("px" + i) * 40, h = 300 + R("ph" + i) * 220; return <g key={i}><path d={`M${x} ${820 - h} L${x - 70} 820 L${x + 70} 820Z`} fill={noite ? "#1e2e26" : "#2e4a3a"} /><path d={`M${x} ${820 - h} L${x - 30} ${820 - h * 0.6} L${x + 30} ${820 - h * 0.6}Z`} fill="#f4f6f4" opacity="0.8" /></g>; })}
    {cabana && <g transform="translate(960 0)">
      <rect x="-300" y="560" width="600" height="280" fill="#6a4a2e" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x="-300" y={570 + i * 40} width="600" height="6" fill="#4a3220" />)}
      <path d="M-340 570 L0 420 L340 570Z" fill="#4a3a32" /><path d="M-340 570 L0 420 L340 570 L320 560 L0 440 L-320 560Z" fill="#f4f6f4" />
      {[-180, 120].map((wx) => <rect key={wx} x={wx} y="620" width="90" height="80" fill={noite ? "#f0c870" : "#c8d4dc"} stroke="#3a2818" strokeWidth="8" />)}
      <rect x="-40" y="660" width="90" height="180" fill="#3a2818" />
      <rect x="200" y="400" width="50" height="120" fill="#5a4a42" />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={225 + Math.sin(t + i) * 14 + i * 8} cy={390 - ((t * 30 + i * 40) % 200)} r={18 + i * 4} fill="#c8ccd0" opacity={0.5 - i * 0.08} />)}
    </g>}
    <rect x="-300" y="820" width={W + 600} height="400" fill="#eef0f2" />
  </g>
);

/** Prédio com sacada e microfones (Bucareste, dezembro de 1989). */
export const Sacada: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <CeuU id="ceuSac" topo="#5a6474" base="#b8bcc0" />
    <rect x="160" y="80" width="1600" height="1000" fill="#d8ccb4" />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}${c}`} x={230 + c * 170} y={140 + r * 150} width="70" height="100" fill="#5a6670" />))}
    <rect x="660" y="600" width="600" height="40" fill="#c4b89e" />
    <rect x="660" y="640" width="600" height="120" fill="#b8ac92" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={680 + i * 48} y="560" width="14" height="80" fill="#a89c82" />)}
  </g>
);

/** Multidão vista de costas (cabeças e ombros), com bandeiras opcionais. */
export const Multidao: React.FC<{ t: number; y: number; n?: number; cor?: string; agita?: number; semente?: string; bandeiras?: number; escala?: number; vermelhas?: boolean }> = ({ t, y, n = 40, cor = "#2e2a28", agita = 0, semente = "mu", bandeiras = 0, escala = 1, vermelhas }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = -60 + (i / n) * (W + 120) + R(semente + i) * 40, yy = y + R(semente + "y" + i) * 70 * escala, s = (0.8 + R(semente + "s" + i) * 0.35) * escala;
      const pulo = agita * Math.max(0, Math.sin(t * 6 + i * 1.3)) * 14;
      const c = ["#2e2a28", "#3a3430", "#4a3e36", "#2a2e34", "#5a4a3e"][i % 5];
      return <g key={i} transform={`translate(${x} ${yy - pulo}) scale(${s})`}>
        <path d="M-46 120 Q-50 30 0 26 Q50 30 46 120Z" fill={cor === "#2e2a28" ? c : cor} />
        <circle cy="0" r="28" fill={["#3a2a20", "#6a5040", "#2a2018", "#8a6a4a", "#5a5a5a"][i % 5]} />
        {i % 7 === 0 && <rect x="-30" y="-30" width="60" height="22" rx="10" fill="#4a4038" />}
        {bandeiras > 0 && i % Math.max(2, Math.round(n / bandeiras)) === 0 && <g><path d={`M30 20 L40 -150`} stroke="#5a4a3a" strokeWidth="5" /><path d={`M40 -150 Q80 ${-160 + Math.sin(t * 5 + i) * 8} 120 -150 L118 -100 Q80 ${-110 + Math.sin(t * 5 + i) * 8} 40 -100Z`} fill={vermelhas ? "#c8302a" : ["#c8302a", "#f0f0f0", "#2a5aa8"][i % 3]} /></g>}
      </g>;
    })}
  </g>
);

/** Montanhas secas (Afeganistão). */
export const Montanhas: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <CeuU id="ceuAf" topo="#7aa0c4" base="#efe0c4" />
    <path d="M-200 700 L200 380 L460 560 L760 300 L1100 600 L1380 340 L1700 560 L2100 420 L2100 1100 L-200 1100Z" fill="#b8946a" />
    <path d="M-200 820 L300 600 L700 760 L1100 620 L1500 780 L2100 640 L2100 1100 L-200 1100Z" fill="#a07a52" />
    <path d="M760 300 L700 360 L740 350 L800 360Z M1380 340 L1330 390 L1400 380Z" fill="#f4f0e8" />
    <rect x="-300" y="880" width={W + 600} height="300" fill="#8a6a46" />
    <path d={`M${-200 + ((t * 30) % 600)} 880 Q${300 + ((t * 30) % 600)} 860 ${700 + ((t * 30) % 600)} 890`} stroke="#c8b08a" strokeWidth="6" fill="none" opacity="0.4" />
  </g>
);

/** Helicóptero (Mi-8 estilizado). */
export const Helicoptero: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-160 0 Q-170 -60 -80 -70 L120 -70 Q170 -60 170 0 Q120 30 -100 30 Q-160 24 -160 0Z" fill="#5a6040" />
    <path d="M150 -30 L380 -50 L390 -30 L160 0Z" fill="#5a6040" />
    <rect x="-120" y="-50" width="60" height="34" rx="8" fill="#9ab0c0" />
    <ellipse cx="0" cy="-90" rx={260 * Math.abs(Math.cos(t * 30))} ry="6" fill="#222" opacity="0.6" />
    <ellipse cx="385" cy="-50" rx="6" ry={50 * Math.abs(Math.cos(t * 40))} fill="#222" opacity="0.6" />
    <path d="M-80 30 L-90 56 M80 30 L90 56" stroke="#333" strokeWidth="6" />
  </g>
);

/** Aviãozinho Cessna de Mathias Rust. */
/** Avião de hélice. O nariz aponta para onde ele voa: dir=1 voa para a direita (x crescendo), dir=-1 para a esquerda. */
export const Aviao: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number; dir?: 1 | -1 }> = ({ x, y, s = 1, rot = 0, t, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${-s * dir} ${s})`}>
    <path d="M-110 0 Q-100 -26 -40 -28 L90 -22 Q120 -12 120 0 Q100 14 -40 14 Q-100 14 -110 0Z" fill="#f2f0ea" />
    <path d="M-30 -28 L40 -28 L40 -40 L-20 -40Z" fill="#f2f0ea" />
    <rect x="-160" y="-44" width="300" height="12" rx="6" fill="#e8e4da" />
    <path d="M90 -22 L130 -60 L140 -60 L120 -8Z" fill="#c8302a" />
    <path d="M-110 -6 L110 -6" stroke="#c8302a" strokeWidth="5" />
    <ellipse cx="-118" cy="0" rx="4" ry={36 * Math.abs(Math.cos(t * 40))} fill="#333" opacity="0.6" />
    <circle cx="-60" cy="18" r="9" fill="#333" /><circle cx="40" cy="18" r="9" fill="#333" />
  </g>
);

/** Catedral de São Basílio (silhueta colorida) para a Praça Vermelha. */
export const SaoBasilio: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const cupula = (cx: number, by: number, r: number, c1: string, c2: string, k: number) => (
    <g key={k}>
      <rect x={cx - r * 0.55} y={by} width={r * 1.1} height={420 - by} fill="#c8a07a" />
      <path d={`M${cx - r} ${by} Q${cx - r * 1.1} ${by - r * 1.2} ${cx} ${by - r * 2} Q${cx + r * 1.1} ${by - r * 1.2} ${cx + r} ${by}Z`} fill={c1} />
      {[-0.5, 0, 0.5].map((o, i) => <path key={i} d={`M${cx + o * r} ${by} Q${cx + o * r * 0.6} ${by - r} ${cx} ${by - r * 2}`} stroke={c2} strokeWidth={r * 0.18} fill="none" />)}
      <path d={`M${cx} ${by - r * 2} L${cx} ${by - r * 2.6}`} stroke="#d9b45a" strokeWidth="5" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-260" y="300" width="520" height="160" fill="#b4523e" />
      {[[-200, 220, 46, "#3a8a5a", "#f0e0a0"], [-100, 170, 52, "#d0a030", "#3a6a9a"], [0, 60, 40, "#c8a050", "#c8a050"], [100, 170, 52, "#3a6aa8", "#f0f0f0"], [200, 220, 46, "#c8302a", "#3a8a5a"]].map(([cx, by, r, a, b], k) => cupula(cx as number, by as number, r as number, a as string, b as string, k))}
      <rect x="-30" y="-20" width="60" height="320" fill="#c89a6a" />
    </g>
  );
};

/** Faixa de papel com escrita digitada (para jornais, documentos). */
export const Documento: React.FC<{ x: number; y: number; larg?: number; alt?: number; titulo: string; linhas?: number; t: number; carimbo?: string; rot?: number }> = ({ x, y, larg = 620, alt = 760, titulo, linhas = 12, t, carimbo, rot = -2 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="8" y="12" width={larg} height={alt} fill="#000" opacity="0.25" />
    <rect width={larg} height={alt} fill="#f2ecdc" />
    <text x={larg / 2} y="80" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="44" fill="#2a2118">{titulo}</text>
    <path d={`M40 110 L${larg - 40} 110`} stroke="#2a2118" strokeWidth="3" />
    {Array.from({ length: linhas }, (_, i) => <rect key={i} x="40" y={150 + i * 46} width={(larg - 80) * Math.min(1, entre(t, i * 0.08, i * 0.08 + 0.3)) * (i % 4 === 3 ? 0.6 : 1)} height="12" fill="#8a7a60" opacity="0.6" />)}
    {carimbo && <g transform={`translate(${larg - 200} ${alt - 140}) rotate(-12)`} opacity={entre(t, 1, 1.3)}><rect x="-20" y="-50" width="300" height="80" fill="none" stroke="#a82a22" strokeWidth="7" /><text x="130" y="8" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="44" fill="#a82a22">{carimbo}</text></g>}
  </g>
);
