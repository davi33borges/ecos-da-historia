// Kit do vídeo "Dia D" (16:9): reaproveita kit16 + kitSt e acrescenta a Normandia de 1944.
import { random } from "remotion";
import { useT, entre, W, H, FONTE } from "../roma2d/kit16";
import { Soldado } from "../stalingrado/kitSt";

export * from "../stalingrado/kitSt";
export { BustoD, ELENCO_DIAD } from "./elenco";

export const COR = { areia: "#d8c49a", areiaSombra: "#c4ad80", mar: "#4f7e98", marEscuro: "#2e4f66", ceuCinza: "#9aa6ae", concreto: "#a39a88", olivaUS: "#55553a" };

/** Mar com ondas (perfil). `forte` = mar de tempestade. */
export const Mar: React.FC<{ y: number; t: number; cor?: string; forte?: number; espuma?: boolean }> = ({ y, t, cor = COR.mar, forte = 0, espuma = true }) => {
  const amp = 6 + forte * 26, k = 0.008;
  const onda = (base: number, fase: number) => {
    let d = `M-400 ${H + 600} L-400 ${base}`;
    for (let x = -400; x <= W + 400; x += 30) d += ` L${x} ${(base + Math.sin(x * k + fase) * amp + Math.sin(x * k * 2.7 + fase * 1.6) * amp * 0.4).toFixed(1)}`;
    return d + ` L${W + 400} ${H + 600}Z`;
  };
  return (
    <g>
      <path d={onda(y, t * (1.2 + forte))} fill={cor} />
      <path d={onda(y + 40, t * (1.5 + forte) + 2)} fill="#000" opacity="0.08" />
      {espuma && Array.from({ length: 18 }, (_, i) => {
        const x = ((random(`m${i}`) * (W + 400) + t * (40 + forte * 120)) % (W + 400)) - 200;
        return <line key={i} x1={x} y1={y + 26 + (i % 6) * 22} x2={x + 60 + forte * 60} y2={y + 26 + (i % 6) * 22} stroke="#e8f2f6" strokeOpacity={0.35 + forte * 0.3} strokeWidth="4" strokeLinecap="round" />;
      })}
    </g>
  );
};
/** Ouriço tcheco (obstáculo de aço em X). */
export const Ourico: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#3a3632" strokeWidth="12" strokeLinecap="square">
    <line x1="-46" y1="0" x2="40" y2="-80" /><line x1="46" y1="0" x2="-40" y2="-80" /><line x1="0" y1="6" x2="0" y2="-90" stroke="#4a4640" />
  </g>
);
/** "Aspargo de Rommel": estaca fincada, às vezes com mina na ponta. */
export const Aspargo: React.FC<{ x: number; y: number; s?: number; mina?: boolean }> = ({ x, y, s = 1, mina }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`}>
    <rect x="-6" y="-150" width="12" height="150" fill="#5a4630" />
    {mina && <ellipse cx="0" cy="-152" rx="18" ry="10" fill="#3a3a32" />}
  </g>
);
export const Bunker: React.FC<{ x: number; y: number; s?: number; t: number; atira?: boolean }> = ({ x, y, s = 1, t, atira }) => {
  const flash = atira && (t * 3) % 1 < 0.15;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-160 0 L-140 -110 Q0 -150 140 -110 L160 0Z" fill={COR.concreto} />
      <path d="M-160 0 L-140 -110 Q-60 -130 -40 -126 L-60 0Z" fill="#000" opacity="0.08" />
      <rect x="-70" y="-80" width="140" height="30" rx="6" fill="#1d1b18" />
      <rect x="40" y="-70" width="120" height="12" fill="#2e2c28" />
      {flash && <circle cx="170" cy="-64" r="26" fill="#ffd66b" />}
    </g>
  );
};
/** Penhasco (Pointe du Hoc / Omaha), voltado para a direita. */
export const Penhasco: React.FC<{ x: number; base: number; alt: number; larg: number; cor?: string }> = ({ x, base, alt, larg, cor = "#8c8070" }) => (
  <g>
    <path d={`M${x - larg} ${base} L${x - larg} ${base - alt} L${x - 60} ${base - alt - 10} L${x - 20} ${base - alt * 0.7} L${x + 10} ${base - alt * 0.45} L${x - 10} ${base - alt * 0.2} L${x + 30} ${base}Z`} fill={cor} />
    <path d={`M${x - larg} ${base - alt} L${x - 60} ${base - alt - 10} L${x - 60} ${base - alt + 16} L${x - larg} ${base - alt + 24}Z`} fill="#6f8450" />
    <path d={`M${x - 60} ${base - alt - 10} L${x - 20} ${base - alt * 0.7} L${x + 10} ${base - alt * 0.45} L${x - 10} ${base - alt * 0.2} L${x + 30} ${base} L${x - 20} ${base}Z`} fill="#000" opacity="0.12" />
  </g>
);

// ---------------- barcos e navios ----------------
/** Barco de desembarque (Higgins), de perfil para a direita. rampa: 0 fechada .. 1 aberta. */
export const Higgins: React.FC<{ x: number; y: number; s?: number; t: number; rampa?: number; n?: number; tipo?: "americano" | "britanico" }> = ({ x, y, s = 1, t, rampa = 0, n = 6, tipo = "americano" }) => {
  const bal = Math.sin(t * 2.2 + x * 0.01) * 4;
  return (
    <g transform={`translate(${x} ${y + bal}) scale(${s}) rotate(${Math.sin(t * 1.8 + x) * 1.5})`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${-110 + i * 34} -40)`}>
          <circle cx="0" cy="0" r="11" fill="#e0b48c" />
          <path d={tipo === "americano" ? "M-13 -2 Q-10 -22 0 -22 Q12 -22 13 -2Z" : "M-18 -4 Q0 -12 18 -4 Q0 2 -18 -4Z M-8 -6 Q-6 -18 0 -18 Q6 -18 8 -6Z"} fill={COR.olivaUS} />
        </g>
      ))}
      <path d="M-160 -34 L120 -34 L126 30 L-150 30Z" fill="#5d6a72" />
      <path d="M-160 -34 L-140 -34 L-132 30 L-150 30Z" fill="#4a565d" />
      <rect x="-150" y="-50" width="40" height="18" fill="#4a565d" />
      <g transform={`rotate(${rampa * 78} 126 30)`}><path d="M118 -38 L136 -38 L136 30 L118 30Z" fill="#4a565d" /></g>
      <path d={`M-170 30 Q-10 ${44 + bal} 140 30`} stroke="#e8f2f6" strokeWidth="5" fill="none" opacity="0.6" />
    </g>
  );
};
/** Navio de guerra em perfil (contratorpedeiro / encouraçado) que dispara. */
export const Navio: React.FC<{ x: number; y: number; s?: number; t: number; atira?: number; grande?: boolean }> = ({ x, y, s = 1, t, atira = -1, grande }) => {
  const k = atira >= 0 ? (t - atira) % 2.4 : 9;
  const L = grande ? 520 : 380;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 1.3 + x) * 3}) scale(${s})`}>
      <path d={`M${-L / 2} -20 L${L / 2 + 30} -20 L${L / 2} 24 L${-L / 2 + 20} 24Z`} fill="#6a747a" />
      <rect x={-L * 0.18} y="-70" width={L * 0.3} height="50" fill="#7d878d" />
      <rect x={-L * 0.08} y="-110" width={L * 0.1} height="40" fill="#7d878d" />
      <rect x={-L * 0.05} y="-150" width="10" height="44" fill="#4a5258" />
      {[-0.36, 0.3].map((p) => <g key={p}><rect x={L * p - 26} y="-44" width="52" height="24" rx="6" fill="#59636a" /><rect x={L * p + 10} y="-38" width="70" height="8" fill="#4a5258" /></g>)}
      {k < 0.5 && <g><circle cx={L * 0.3 + 90} cy="-34" r={22 + k * 60} fill="#ffd66b" opacity={1 - k * 2} /><circle cx={L * 0.3 + 120} cy="-40" r={30 + k * 120} fill="#8a8480" opacity={0.6 - k} /></g>}
    </g>
  );
};

// ---------------- céu ----------------
/** Avião de transporte C-47 com as faixas pretas e brancas da invasão, olhando para a direita. */
export const C47: React.FC<{ x: number; y: number; s?: number; noite?: boolean }> = ({ x, y, s = 1, noite }) => {
  const t = useT();
  const cor = noite ? "#2b2e2a" : "#55573e";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-150 -6 L-176 -58 L-146 -58 L-118 -10Z" fill={cor} />
      <path d="M-160 -4 Q-60 -30 110 -22 Q150 -14 152 0 Q140 14 110 14 Q-60 20 -160 6Z" fill={cor} />
      {[-104, -92, -80, -68, -56].map((x2, i) => <rect key={x2} x={x2} y="-24" width="12" height="40" fill={i % 2 ? "#111" : "#f2f2ee"} opacity={noite ? 0.5 : 1} />)}
      <ellipse cx="20" cy="6" rx="110" ry="10" fill="#000" opacity="0.25" />
      <circle cx="60" cy="10" r="14" fill={cor} />
      <ellipse cx="78" cy="10" rx="3" ry={24 + Math.sin(t * 40) * 4} fill="#222" opacity="0.4" />
      <path d="M70 -18 Q92 -32 118 -18Z" fill={noite ? "#4a5560" : "#a9c1cf"} />
    </g>
  );
};
/** Paraquedista descendo: começa em `em` (s), cai de y0 a y1 em `dur` s. */
export const Paraquedista: React.FC<{ x: number; y0: number; y1: number; em: number; dur?: number; s?: number; noite?: boolean }> = ({ x, y0, y1, em, dur = 5, s = 1, noite }) => {
  const t = useT();
  const k = (t - em) / dur;
  if (k < 0) return null;
  const abre = Math.min(1, k * 6), kk = Math.min(1, k);
  const balanco = Math.sin(t * 2 + x) * 8;
  const cor = noite ? "#c9c2ae" : "#e9e2cc";
  return (
    <g transform={`translate(${x + balanco + kk * 40} ${y0 + (y1 - y0) * kk}) scale(${s})`} opacity={k > 1.3 ? 0 : 1}>
      <g transform={`scale(${0.2 + 0.8 * abre} ${abre})`}>
        <path d="M-80 -150 Q0 -230 80 -150 Q40 -160 0 -150 Q-40 -160 -80 -150Z" fill={cor} />
        <path d="M-80 -150 L-12 -40 M80 -150 L12 -40 M-40 -158 L-6 -40 M40 -158 L6 -40" stroke="#6a6458" strokeWidth="2.5" />
      </g>
      <g transform={`rotate(${balanco * 0.4})`}>
        <rect x="-12" y="-42" width="24" height="40" rx="6" fill={COR.olivaUS} />
        <circle cx="0" cy="-50" r="11" fill="#e0b48c" />
        <path d="M-12 -52 Q-10 -68 0 -68 Q10 -68 12 -52Z" fill="#4a4a32" />
        <line x1="-6" y1="-2" x2="-10" y2="26" stroke={COR.olivaUS} strokeWidth="9" strokeLinecap="round" />
        <line x1="6" y1="-2" x2="10" y2="26" stroke={COR.olivaUS} strokeWidth="9" strokeLinecap="round" />
      </g>
    </g>
  );
};
/** Planador Horsa (britânico), pousa de `em` a `em + dur` indo de (x0,y0) a (x1,y1). */
export const Planador: React.FC<{ x0: number; y0: number; x1: number; y1: number; em: number; dur?: number; s?: number }> = ({ x0, y0, x1, y1, em, dur = 3, s = 1 }) => {
  const t = useT();
  const k = Math.max(0, Math.min(1, (t - em) / dur));
  const pousou = t > em + dur;
  const tremor = pousou ? 0 : Math.sin(t * 30) * 1.5;
  return (
    <g transform={`translate(${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k + tremor}) scale(${s}) rotate(${pousou ? 0 : 6 * (1 - k)})`}>
      <path d="M-170 -6 L-196 -60 L-166 -60 L-140 -10Z" fill="#3e4434" />
      <path d="M-180 -4 Q-80 -28 120 -20 Q150 -10 150 4 Q120 16 100 14 Q-80 18 -180 6Z" fill="#4a5040" />
      {[-60, -48, -36, -24, -12].map((x2, i) => <rect key={x2} x={x2} y="-22" width="12" height="36" fill={i % 2 ? "#111" : "#f2f2ee"} />)}
      <rect x="-120" y="-30" width="260" height="10" rx="5" fill="#3e4434" />
    </g>
  );
};
/** Rajadas de fogo antiaéreo (flak) e traçantes no céu noturno. */
export const Flak: React.FC<{ t: number; n?: number; semente?: string }> = ({ t, n = 8, semente = "fk" }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const per = 1.6 + random(`${semente}p${i}`) * 1.4, k = ((t + random(`${semente}o${i}`) * per) % per) / per;
      const x = 100 + random(`${semente}x${i}`) * 1720, y = 80 + random(`${semente}y${i}`) * 420;
      return k < 0.35 ? <g key={i}><circle cx={x} cy={y} r={10 + k * 120} fill="#ffcf70" opacity={(0.35 - k) * 2.2} /><circle cx={x} cy={y} r={6 + k * 60} fill="#fff4c0" opacity={(0.35 - k) * 2.5} /></g> : null;
    })}
    {Array.from({ length: 6 }, (_, i) => {
      const k = ((t * 0.9 + i * 0.37) % 1);
      const x0 = 200 + i * 300;
      return <line key={`tr${i}`} x1={x0 + k * 300} y1={H - k * 900} x2={x0 + k * 300 + 18} y2={H - k * 900 - 60} stroke="#ffb347" strokeWidth="4" opacity={1 - k} />;
    })}
  </g>
);
/** Holofote varrendo o céu a partir de (x, y). */
export const Holofote: React.FC<{ x: number; y: number; t: number; fase?: number }> = ({ x, y, t, fase = 0 }) => {
  const a = -90 + Math.sin(t * 0.7 + fase) * 35;
  return <path d={`M${x} ${y} L${x + Math.cos(((a - 4) * Math.PI) / 180) * 1400} ${y + Math.sin(((a - 4) * Math.PI) / 180) * 1400} L${x + Math.cos(((a + 4) * Math.PI) / 180) * 1400} ${y + Math.sin(((a + 4) * Math.PI) / 180) * 1400}Z`} fill="#fff6d0" opacity="0.13" />;
};

// ---------------- a mentira ----------------
/** Tanque de borracha que vai sendo inflado (k 0..1). */
export const TanqueInflavel: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => {
  const sx = 0.3 + 0.7 * k, sy = 0.1 + 0.9 * Math.min(1, k * 1.15);
  const ruga = (1 - k) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`scale(${sx} ${sy}) translate(0 ${ruga})`}>
        <rect x="-160" y="-54" width="320" height="54" rx="27" fill="#3a3c34" />
        <path d="M-150 -54 Q-140 -104 0 -104 Q140 -104 160 -54Z" fill="#5f6650" />
        <path d="M-70 -104 Q-60 -150 10 -152 Q56 -150 66 -104Z" fill="#535a46" />
        <rect x="52" y="-136" width="150" height="14" rx="7" fill="#535a46" />
        {k < 0.95 && [-120, -40, 40, 120].map((rx) => <path key={rx} d={`M${rx - 20} -70 Q${rx} ${-80 + ruga} ${rx + 20} -70`} stroke="#3a3c34" strokeWidth="4" fill="none" />)}
      </g>
      <path d="M170 -10 Q220 -10 240 20" stroke="#222" strokeWidth="6" fill="none" />
      <rect x="230" y="14" width="40" height="50" rx="6" fill="#7a3a2a" />
    </g>
  );
};
export const Balao: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x + Math.sin(t * 0.6 + x) * 10} ${y + Math.sin(t * 0.9 + x) * 6}) scale(${s})`}>
    <line x1="0" y1="20" x2="0" y2="900" stroke="#555" strokeWidth="2" />
    <ellipse cx="0" cy="0" rx="70" ry="30" fill="#b8b6ae" />
    <path d="M-70 0 L-100 -20 L-100 20Z M-60 -20 L-90 -44 L-80 -16Z" fill="#a8a69e" />
  </g>
);

// ---------------- lugares ----------------
/** Igreja de Sainte-Mère-Église com paraquedas preso na torre (opcional). */
export const Igreja: React.FC<{ x: number; base: number; s?: number; preso?: boolean; t: number }> = ({ x, base, s = 1, preso, t }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x="-220" y="-220" width="300" height="220" fill="#b9ad92" />
    <path d="M-236 -220 L-70 -320 L96 -220Z" fill="#6e6658" />
    <rect x="60" y="-460" width="120" height="460" fill="#c4b89c" />
    <path d="M48 -460 L120 -640 L192 -460Z" fill="#6e6658" />
    <path d="M100 -400 L100 -350 Q120 -370 140 -350 L140 -400 Q120 -420 100 -400Z" fill="#2a2622" />
    {[-180, -110, -40].map((wx) => <path key={wx} d={`M${wx} -150 L${wx} -90 L${wx + 36} -90 L${wx + 36} -150 Q${wx + 18} -176 ${wx} -150Z`} fill="#2a2622" />)}
    {preso && (
      <g transform={`rotate(${Math.sin(t * 1.4) * 4} 160 -560)`}>
        <path d="M120 -580 Q200 -660 280 -580 Q240 -600 200 -590 Q160 -600 120 -580Z" fill="#e9e2cc" />
        <path d="M120 -580 L176 -490 M280 -580 L196 -490" stroke="#6a6458" strokeWidth="3" />
        <rect x="174" y="-494" width="24" height="40" rx="6" fill={COR.olivaUS} />
        <circle cx="186" cy="-502" r="11" fill="#e0b48c" />
        <path d="M174 -504 Q176 -520 186 -520 Q196 -520 198 -504Z" fill="#4a4a32" />
        <line x1="180" y1="-454" x2="178" y2="-426" stroke={COR.olivaUS} strokeWidth="9" strokeLinecap="round" />
        <line x1="192" y1="-454" x2="194" y2="-426" stroke={COR.olivaUS} strokeWidth="9" strokeLinecap="round" />
      </g>
    )}
  </g>
);
/** Pegasus Bridge (ponte basculante de ferro sobre o canal de Caen). */
export const Ponte: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-420" y="-20" width="840" height="30" fill="#4a4e50" />
    <path d="M-160 -20 L-120 -150 L120 -150 L160 -20" stroke="#3a3e40" strokeWidth="18" fill="none" />
    {[-90, -30, 30, 90].map((bx) => <line key={bx} x1={bx} y1="-150" x2={bx} y2="-20" stroke="#3a3e40" strokeWidth="10" />)}
    <rect x="140" y="-150" width="120" height="130" fill="#3a3e40" />
    <circle cx="200" cy="-80" r="44" fill="#4a4e50" />
    {[-400, -300, 300, 400].map((px) => <rect key={px} x={px - 14} y="10" width="28" height="140" fill="#5a5e60" />)}
  </g>
);
/** Gaiteiro (Bill Millin) de corpo inteiro, tocando e andando. */
export const Gaiteiro: React.FC<{ x: number; y: number; s?: number; t: number; anda?: boolean }> = ({ x, y, s = 1, t, anda = true }) => {
  const p = anda ? Math.sin(t * 5) : 0;
  return (
    <g transform={`translate(${x} ${y + Math.abs(p) * -3 * s}) scale(${s})`}>
      <line x1="-6" y1="-60" x2={-6 - 14 * p} y2="-4" stroke="#e0b48c" strokeWidth="11" strokeLinecap="round" />
      <line x1="6" y1="-60" x2={6 + 14 * p} y2="-4" stroke="#e0b48c" strokeWidth="11" strokeLinecap="round" />
      <path d="M-22 -96 L22 -96 L28 -56 L-28 -56Z" fill="#7a2a2a" />
      {[-16, -4, 8, 20].map((kx) => <line key={kx} x1={kx} y1="-96" x2={kx + 2} y2="-56" stroke="#1f3a2a" strokeWidth="4" opacity="0.7" />)}
      <path d="M-20 -150 L22 -150 L24 -94 L-22 -94Z" fill="#8a7a52" />
      <circle cx="2" cy="-168" r="16" fill="#e6b58c" />
      <ellipse cx="4" cy="-182" rx="22" ry="8" fill="#3d4436" />
      <ellipse cx="22" cy="-126" rx="26" ry="20" fill="#a3201c" />
      {[0, 1, 2].map((i) => <line key={i} x1={26} y1={-136} x2={10 + i * 12} y2={-200 - i * 10} stroke="#1d1b20" strokeWidth="6" />)}
      <line x1="12" y1="-132" x2="40" y2="-112" stroke="#1d1b20" strokeWidth="6" />
      {[0, 1, 2].map((i) => {
        const k = ((t * 0.8 + i / 3) % 1);
        return <text key={`n${i}`} x={40 + k * 80} y={-200 - k * 90} fontSize="30" fill="#2a1d10" opacity={1 - k} fontFamily={FONTE}>♪</text>;
      })}
    </g>
  );
};
/** Tropas marchando em fila (perfil), andando para a direita no tempo. */
export const Tropa: React.FC<{ x0: number; y: number; n: number; t: number; s?: number; tipo?: "americano" | "britanico" | "alemao"; vel?: number; esp?: number; pose?: "anda" | "corre" | "rende" }> = ({ x0, y, n, t, s = 0.7, tipo = "americano", vel = 60, esp = 80, pose = "anda" }) => (
  <g>{Array.from({ length: n }, (_, i) => <Soldado key={i} x={x0 + i * esp * s + t * vel} y={y + (i % 2) * 10} s={s} t={t} tipo={tipo} pose={pose} fase={i * 0.9} />)}</g>
);

// ---------------- mapas genéricos (Europa, Canal, praias) ----------------
type Proj = (lon: number, lat: number) => [number, number];
/** Cria os componentes de mapa ligados a um contorno (TERRA) e a uma projeção. */
export function criaMapa(TERRA: string, proj: Proj) {
  const pts = (p: [number, number][]) => p.map(([lo, la]) => proj(lo, la).join(" ")).join(" L");
  const parcial = (pontos: [number, number][], progresso: number) => {
    const p = pontos.map(([lo, la]) => proj(lo, la));
    const segs = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
    let resta = segs.reduce((a, b) => a + b, 0) * progresso;
    let d = `M${p[0][0]} ${p[0][1]}`, fim = p[0], ang = 0;
    for (let i = 0; i < segs.length && resta > 0; i++) {
      const k = Math.min(1, resta / segs[i]);
      fim = [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k];
      ang = Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]);
      d += ` L${fim[0]} ${fim[1]}`; resta -= segs[i];
    }
    return { d, fim, ang };
  };
  const Fundo: React.FC<{ terra?: string; mar?: string; children?: React.ReactNode }> = ({ terra = "#d9b98a", mar = "#2f5f7f", children }) => (
    <g>
      <rect x={-3000} y={-3000} width={W + 6000} height={H + 6000} fill={mar} />
      {Array.from({ length: 40 }, (_, i) => <line key={`v${i}`} x1={i * 140 - 2000} y1={-3000} x2={i * 140 - 2000} y2={H + 3000} stroke="#fff" strokeOpacity="0.05" strokeWidth="2" />)}
      {Array.from({ length: 34 }, (_, i) => <line key={`h${i}`} x1={-3000} y1={i * 140 - 2000} x2={W + 3000} y2={i * 140 - 2000} stroke="#fff" strokeOpacity="0.05" strokeWidth="2" />)}
      <path d={TERRA} fill="#000" opacity="0.18" transform="translate(5 7)" />
      <path d={TERRA} fill={terra} />
      <path d={TERRA} fill="none" stroke="#b8945e" strokeWidth="2" />
      {children}
    </g>
  );
  const Seta: React.FC<{ pontos: [number, number][]; progresso: number; cor?: string; larg?: number; tracejada?: boolean }> = ({ pontos, progresso, cor = "#a3201c", larg = 26, tracejada }) => {
    if (progresso <= 0) return null;
    const { d, fim, ang } = parcial(pontos, progresso);
    const c = Math.cos(ang), s = Math.sin(ang), L = larg * 1.6, A = larg * 1.3;
    return (
      <g>
        <path d={d} fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth={larg * 1.3} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${larg * 0.15} ${larg * 0.22})`} strokeDasharray={tracejada ? `${larg} ${larg * 0.8}` : undefined} />
        <path d={d} fill="none" stroke={cor} strokeWidth={larg} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={tracejada ? `${larg} ${larg * 0.8}` : undefined} />
        <path d={`M${fim[0] + c * L} ${fim[1] + s * L} L${fim[0] - s * A} ${fim[1] + c * A} L${fim[0] + s * A} ${fim[1] - c * A}Z`} fill={cor} />
      </g>
    );
  };
  const Area: React.FC<{ pontos: [number, number][]; cor: string; k?: number; op?: number; traco?: number; tracejado?: boolean }> = ({ pontos, cor, k = 1, op = 0.45, traco = 5, tracejado }) => (
    <path d={`M${pts(pontos)}Z`} fill={cor} fillOpacity={op * k} stroke={cor} strokeOpacity={k} strokeWidth={traco} strokeDasharray={tracejado ? `${traco * 2.8} ${traco * 2}` : undefined} strokeLinejoin="round" />
  );
  const Cidade: React.FC<{ lon: number; lat: number; nome: string; em?: number; lado?: 1 | -1; tam?: number; destaque?: boolean; cor?: string }> = ({ lon, lat, nome, em = 0, lado = 1, tam = 30, destaque, cor = "#2a1d10" }) => {
    const t = useT();
    const k = entre(t, em, em + 0.4), e = tam / 30;
    const [x, y] = proj(lon, lat);
    return (
      <g opacity={k}>
        {destaque && <circle cx={x} cy={y} r={(16 + 10 * Math.abs(Math.sin(t * 3))) * e} fill="none" stroke="#a3201c" strokeWidth={4 * e} />}
        <circle cx={x} cy={y} r={9 * k * e} fill={cor} stroke="#fff8ea" strokeWidth={3 * e} />
        <text x={x + 16 * lado * e} y={y + 10 * e} textAnchor={lado === 1 ? "start" : "end"} fontFamily={FONTE} fontWeight={900} fontSize={tam} fill="#2a1d10" stroke="#f3e6c8" strokeWidth={5 * e} paintOrder="stroke">{nome}</text>
      </g>
    );
  };
  /** Ícone (texto/emoji) num ponto do mapa, com pop. */
  const Marca: React.FC<{ lon: number; lat: number; em: number; ate?: number; texto: string; tam?: number }> = ({ lon, lat, em, ate = 1e9, texto, tam = 40 }) => {
    const t = useT();
    const k = entre(t, em, em + 0.3) * (1 - entre(t, ate - 0.3, ate));
    const [x, y] = proj(lon, lat);
    return <text x={x} y={y + tam * 0.35} textAnchor="middle" fontSize={tam * (0.5 + 0.5 * k)} opacity={k} fontFamily={FONTE} fontWeight={900}>{texto}</text>;
  };
  const foco = (lon: number, lat: number, z: number) => { const [px, py] = proj(lon, lat); return { z, x: W / 2 - px, y: H / 2 - py }; };
  const useFoco = (de: [number, number, number], para: [number, number, number], a: number, b: number) => {
    const t = useT();
    const k = entre(t, a, b);
    const f0 = foco(...de), f1 = foco(...para);
    return { z: f0.z + (f1.z - f0.z) * k, x: f0.x + (f1.x - f0.x) * k, y: f0.y + (f1.y - f0.y) * k };
  };
  return { Fundo, Seta, Area, Cidade, Marca, foco, useFoco, proj, pts };
}
