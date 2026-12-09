// Cenários de "Do Império a Vargas" (1822–1945). Tela 1920x1080; o chão fica perto de y=960.
import React from "react";
import { W, H, Chamas, Fumaca } from "../roma2d/kit16";
import { Mar } from "../diad/kitD";
import { Ceu, Nuvens, Palmeira, Arvore, rnd } from "../brasil1/cenarios";
export { Ceu, Nuvens, Palmeira, Arvore, Mata, Oceano, Nau, RioColonial, Lisboa, Museu, Salao, Pergaminho, BandeiraImperio, Forca, Engenho, Canavial, NavioNegreiro, PraiaBahia, Igreja, rnd } from "../brasil1/cenarios";

type Hora = "dia" | "tarde" | "noite" | "cinza" | "aurora";
const OURO = "#d9b45a";

// ───────── bandeiras ─────────
/** Bandeira da República (1889): verde, losango amarelo, globo azul com faixa. */
export const BandeiraRep: React.FC<{ x: number; y: number; larg?: number; t: number; k?: number }> = ({ x, y, larg = 300, t, k = 1 }) => {
  const h = larg * 0.7, o = (i: number) => Math.sin(t * 3 + i) * larg * 0.02;
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      <path d={`M0 ${-h * 1.9} L0 ${h * 0.6}`} stroke="#5a4a3a" strokeWidth={larg * 0.025} />
      <g transform={`translate(0 ${-h * 1.9})`}>
        <path d={`M0 0 Q${larg / 2} ${o(0)} ${larg} ${o(1)} L${larg} ${h + o(1)} Q${larg / 2} ${h + o(0)} 0 ${h}Z`} fill="#1e7a3a" />
        <path d={`M${larg * 0.08} ${h / 2} L${larg / 2} ${h * 0.1 + o(0)} L${larg * 0.92} ${h / 2 + o(1)} L${larg / 2} ${h * 0.9 + o(0)}Z`} fill="#f2c830" />
        <circle cx={larg / 2} cy={h / 2 + o(0)} r={h * 0.25} fill="#1e3a8a" />
        <path d={`M${larg / 2 - h * 0.25} ${h / 2 + o(0) - 4} Q${larg / 2} ${h / 2 - h * 0.1} ${larg / 2 + h * 0.25} ${h / 2 + o(0) + 6}`} stroke="#f4f0e6" strokeWidth={h * 0.05} fill="none" />
      </g>
    </g>
  );
};
/** Bandeira simples de três faixas ou lisa (para Paraguai, Argentina, Uruguai, Inglaterra...). */
export const Flamula: React.FC<{ x: number; y: number; larg?: number; t: number; faixas: string[]; vertical?: boolean; k?: number }> = ({ x, y, larg = 220, t, faixas, vertical, k = 1 }) => {
  const h = larg * 0.62;
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      <path d={`M0 ${-h * 1.8} L0 ${h * 0.5}`} stroke="#5a4a3a" strokeWidth="6" />
      <g transform={`translate(0 ${-h * 1.8}) skewY(${Math.sin(t * 2.5) * 2})`}>
        {faixas.map((c, i) => vertical
          ? <rect key={i} x={(larg / faixas.length) * i} y="0" width={larg / faixas.length + 1} height={h} fill={c} />
          : <rect key={i} x="0" y={(h / faixas.length) * i} width={larg} height={h / faixas.length + 1} fill={c} />)}
      </g>
    </g>
  );
};

// ───────── Rio imperial ─────────
/** Ilha Fiscal: castelinho neogótico verde-claro na baía, iluminado para o baile de 9/11/1889. */
export const IlhaFiscal: React.FC<{ t: number; luzes?: number; fogos?: number; perto?: boolean }> = ({ t, luzes = 1, fogos = 0, perto = false }) => (
  <g>
    <Ceu id="ilf" hora="noite" />
    {fogos > 0 && Array.from({ length: 6 }, (_, i) => {
      const c = ((t * 0.7 + i * 0.37) % 1.6) / 1.6, cx = 300 + rnd(i) * 1300, cy = 140 + rnd(i + 9) * 220, cor = ["#f2d68a", "#e86a4a", "#8ac8f0", "#f0f0f0"][i % 4];
      return <g key={i} opacity={fogos * (1 - c)}>{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${cx} ${cy} l${Math.cos(k / 1.9) * c * 120} ${Math.sin(k / 1.9) * c * 120}`} stroke={cor} strokeWidth="4" strokeLinecap="round" />)}</g>;
    })}
    <path d="M-200 600 Q300 480 700 560 Q1100 520 1500 600 Q1800 560 2120 620 L2120 700 L-200 700Z" fill="#0e1828" />
    <rect x="-200" y="660" width={W + 400} height="600" fill="#0c1a2e" />
    <Mar y={680} t={t} cor="#0c1a2e" espuma={false} />
    <g transform={`translate(960 ${perto ? 900 : 760}) scale(${perto ? 1.8 : 1})`}>
      <ellipse cx="0" cy="10" rx="360" ry="34" fill="#2a2a2a" />
      <rect x="-300" y="-150" width="600" height="160" fill="#9ac0a8" />
      {[-300, 300].map((ax) => <g key={ax}><rect x={ax - 50} y="-210" width="100" height="220" fill="#8ab49a" /><path d={`M${ax - 56} -210 L${ax} -280 L${ax + 56} -210Z`} fill="#4a6a5a" /></g>)}
      <rect x="-70" y="-270" width="140" height="280" fill="#8ab49a" />
      <path d="M-80 -270 L0 -380 L80 -270Z" fill="#4a6a5a" /><path d="M0 -380 L0 -420" stroke="#c8b890" strokeWidth="5" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-280 + i * 42} -40 L${-280 + i * 42} -110 Q${-266 + i * 42} -130 ${-252 + i * 42} -110 L${-252 + i * 42} -40Z`} fill={luzes ? "#ffd88a" : "#2a3a4a"} opacity={luzes ? 0.75 + 0.25 * Math.sin(t * 4 + i) : 1} />)}
      {luzes > 0 && <ellipse cx="0" cy="-100" rx="520" ry="260" fill="#ffd88a" opacity={0.12 * luzes} />}
      {luzes > 0 && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-330 + i * 22.7} cy={-152 + Math.sin(i) * 3} r="4" fill="#fff2c0" opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />)}
    </g>
    {luzes > 0 && Array.from({ length: 20 }, (_, i) => <rect key={i} x={960 - 300 + i * 30} y={perto ? 1000 : 790} width="10" height={30 + rnd(i) * 40} fill="#ffd88a" opacity="0.25" />)}
  </g>
);
/** Salão de baile com lustres e casais dançando (silhuetas). */
export const Baile: React.FC<{ t: number; luz?: number }> = ({ t, luz = 1 }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#3a2a2a" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><path d={`M${80 + i * 340} 140 L${80 + i * 340} 760 Q${180 + i * 340} 700 ${280 + i * 340} 760 L${280 + i * 340} 140 Q${180 + i * 340} 80 ${80 + i * 340} 140Z`} fill="#5a7a8a" opacity="0.7" /><path d={`M${180 + i * 340} 100 L${180 + i * 340} 760`} stroke="#c8a860" strokeWidth="5" /></g>)}
    {[480, 1440].map((lx) => <g key={lx} transform={`translate(${lx} 120)`}><path d="M0 0 L0 60" stroke={OURO} strokeWidth="4" /><ellipse cx="0" cy="90" rx="110" ry="30" fill={OURO} />{Array.from({ length: 9 }, (_, k) => <circle key={k} cx={-96 + k * 24} cy={84} r="7" fill="#fff6d0" opacity={0.7 + 0.3 * Math.sin(t * 6 + k)} />)}<ellipse cx="0" cy="90" rx="320" ry="160" fill="#ffe8a0" opacity={0.1 * luz} /></g>)}
    <rect x="-200" y="820" width={W + 400} height="400" fill="#6a4a30" />
    {Array.from({ length: 10 }, (_, i) => {
      const a = t * 1.6 + i, cx = 120 + i * 190 + Math.sin(a) * 40, cy = 900 + (i % 2) * 40;
      return <g key={i} transform={`translate(${cx} ${cy}) rotate(${Math.sin(a) * 4})`} fill="#1a1414">
        <path d="M-30 0 Q-40 -120 -14 -150 L-2 -150 Q4 -100 0 0Z" fill={["#8a2a3a", "#2a4a6a", "#e8dcc8", "#5a3a5a"][i % 4]} /><path d="M-70 0 Q-60 -80 -10 -120 L-4 -110 Q-26 -60 -30 0Z" fill={["#8a2a3a", "#2a4a6a", "#e8dcc8", "#5a3a5a"][i % 4]} /><circle cx="-12" cy="-166" r="16" fill="#e8c4a0" />
        <rect x="6" y="-150" width="36" height="150" fill="#141418" /><circle cx="24" cy="-172" r="17" fill="#e8c4a0" /><path d="M8 -186 Q24 -198 40 -186" stroke="#2a1e16" strokeWidth="8" fill="none" />
      </g>;
    })}
  </g>
);
/** Fachada do Paço da Cidade (Rio), à noite ou de dia, com soldados na porta opcional. */
export const Paco: React.FC<{ t: number; hora?: Hora; luzes?: number; tropa?: number }> = ({ t, hora = "noite", luzes = 0.3, tropa = 0 }) => (
  <g>
    <Ceu id={"pc" + hora} hora={hora} />
    {hora !== "noite" && <Nuvens t={t} n={3} />}
    <rect x="-200" y="860" width={W + 400} height="400" fill={hora === "noite" ? "#3a3430" : "#b8a888"} />
    <g transform="translate(960 860)">
      <rect x="-760" y="-360" width="1520" height="360" fill={hora === "noite" ? "#a89a84" : "#f2ead8"} />
      <path d="M-780 -360 L780 -360 L760 -390 L-760 -390Z" fill="#8a5a3a" />
      {[0, 1].map((r) => Array.from({ length: 18 }, (_, c) => {
        const acesa = rnd(c * 7 + r) < luzes;
        return <rect key={`${r}-${c}`} x={-720 + c * 82} y={-320 + r * 150} width="42" height="96" rx="3" fill={acesa ? "#f2d68a" : hora === "noite" ? "#1e2430" : "#4a6a7a"} />;
      }))}
      <path d="M-70 0 L-70 -140 Q0 -190 70 -140 L70 0Z" fill="#3a2a1e" />
    </g>
    {tropa > 0 && Array.from({ length: 10 }, (_, i) => (
      <g key={i} opacity={tropa} transform={`translate(${200 + i * 160} 960)`}>
        <rect x="-14" y="-120" width="28" height="80" fill="#1e2438" /><rect x="-12" y="-40" width="10" height="40" fill="#1e2438" /><rect x="2" y="-40" width="10" height="40" fill="#1e2438" />
        <circle cx="0" cy="-134" r="14" fill="#d8a880" /><rect x="-14" y="-156" width="28" height="14" fill="#1e2438" />
        <path d="M18 -130 L22 -200" stroke="#3a2e24" strokeWidth="5" />
      </g>
    ))}
  </g>
);
/** Cais à noite com o vapor pequeno (o Parnaíba) e lampiões. */
export const CaisNoite: React.FC<{ t: number; partida?: number }> = ({ t, partida = 0 }) => (
  <g>
    <Ceu id="cais" hora="noite" />
    <rect x="-200" y="640" width={W + 400} height="600" fill="#0c1a2e" />
    <Mar y={660} t={t} cor="#0c1a2e" espuma={false} />
    <Vapor x={1300 + partida * 700} y={760} s={0.9} t={t} noite />
    <rect x="-200" y="860" width="1100" height="400" fill="#4a4038" />
    <path d="M-200 860 L900 860 L900 880 L-200 880Z" fill="#6a5a4a" />
    {[160, 560].map((lx) => <g key={lx}><rect x={lx - 4} y="640" width="8" height="220" fill="#2a2a2a" /><rect x={lx - 16} y="620" width="32" height="30" fill="#ffd88a" /><circle cx={lx} cy={635} r="120" fill="#ffd88a" opacity="0.1" /></g>)}
  </g>
);
/** Navio a vapor com chaminé e rodas de pá (século 19). Origem na linha d'água. */
export const Vapor: React.FC<{ x: number; y: number; s?: number; t: number; noite?: boolean; virado?: boolean; cor?: string; fumaca?: boolean; bandeira?: string }> = ({ x, y, s = 1, t, noite = false, virado = false, cor = "#2a2a2e", fumaca = true, bandeira }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.4) * 4}) scale(${(virado ? -1 : 1) * s} ${s})`}>
    {fumaca && <Fumaca x={40} y={-260} escala={0.8} semente={"vp" + x} n={6} cor={noite ? "#4a4a50" : "#5a5650"} />}
    <path d="M-300 -60 L320 -60 L270 20 L-260 20Z" fill={cor} />
    <rect x="-200" y="-120" width="360" height="60" fill={noite ? "#5a5048" : "#e8e0cc"} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-186 + i * 44} y="-104" width="20" height="22" fill={noite ? "#ffd88a" : "#3a4a5a"} />)}
    <rect x="20" y="-250" width="44" height="130" fill="#1a1a1a" /><rect x="20" y="-250" width="44" height="18" fill="#a82a22" />
    <path d="M-240 -60 L-240 -300 M180 -60 L180 -280" stroke="#3a2e24" strokeWidth="8" />
    <circle cx="-40" cy="-40" r="56" fill="#4a3a2a" /><circle cx="-40" cy="-40" r="56" fill="none" stroke="#2a1e14" strokeWidth="6" />
    {bandeira && <rect x="-240" y="-300" width="70" height="44" fill={bandeira} />}
  </g>
);

// ───────── campo, café e trem ─────────
/** Morros cobertos de pés de café em fileiras (Vale do Paraíba). */
export const Cafezal: React.FC<{ t: number; hora?: Hora; fazenda?: boolean; frutos?: number }> = ({ t, hora = "dia", fazenda = true, frutos = 1 }) => (
  <g>
    <Ceu id={"cf" + hora} hora={hora} /><Nuvens t={t} n={4} />
    {[0, 1, 2].map((c) => (
      <g key={c}>
        <path d={`M-200 ${560 + c * 120} Q${300 + c * 200} ${380 + c * 110} ${900 + c * 100} ${500 + c * 120} Q${1400 - c * 100} ${400 + c * 120} 2120 ${520 + c * 120} L2120 1200 L-200 1200Z`} fill={["#7a9a5a", "#6a8a4a", "#5a7a3a"][c]} />
        {Array.from({ length: 34 }, (_, i) => {
          const px = -120 + i * 66, py = 600 + c * 140 + Math.sin(i * 0.4 + c) * 30;
          return <g key={i}><ellipse cx={px} cy={py} rx={22 + c * 8} ry={16 + c * 6} fill={["#3a5a2a", "#33522a", "#2a4a24"][c]} />{frutos > 0 && c === 2 && [0, 1, 2].map((f) => <circle key={f} cx={px - 10 + f * 10} cy={py + 4 - f * 3} r="4" fill="#b8302a" opacity={frutos} />)}</g>;
        })}
      </g>
    ))}
    {fazenda && <g transform="translate(1480 520)"><rect x="-200" y="-110" width="400" height="110" fill="#f4ecdc" /><path d="M-220 -110 L0 -180 L220 -110Z" fill="#a8553a" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-180 + i * 54} y="-90" width="24" height="40" fill="#3a5a6a" />)}<rect x="-300" y="0" width="600" height="40" fill="#c8b8a0" /></g>}
  </g>
);
/** Terreiro de café com escravizados (silhuetas de trabalho) e sacas. */
export const Terreiro: React.FC<{ t: number; hora?: Hora }> = ({ t, hora = "tarde" }) => (
  <g>
    <Ceu id={"tr" + hora} hora={hora} />
    <path d="M-200 620 Q600 520 1200 600 Q1600 560 2120 620 L2120 1200 L-200 1200Z" fill="#6a8a4a" />
    <rect x="-200" y="780" width={W + 400} height="500" fill="#b89a7a" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-200 ${800 + i * 36} L2120 ${800 + i * 36}`} stroke="#a88a6a" strokeWidth="2" />)}
    {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rnd(i) * 1900} cy={800 + rnd(i + 4) * 200} r="5" fill="#5a3020" />)}
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${1540 + (i % 4) * 70} ${880 - Math.floor(i / 4) * 50})`}><rect x="-32" y="-48" width="64" height="52" rx="10" fill="#c8b08a" stroke="#8a7a5a" strokeWidth="2" /></g>)}
  </g>
);
/** Locomotiva a vapor com vagões; `k` faz o trem avançar da esquerda para a direita. */
export const Trem: React.FC<{ x: number; y: number; s?: number; t: number; vagoes?: number }> = ({ x, y, s = 1, t, vagoes = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Fumaca x={150} y={-260} escala={1} semente="trem" n={8} cor="#6a6660" />
    <rect x="-40" y="-150" width="260" height="110" rx="10" fill="#1e2a22" /><rect x="-40" y="-220" width="90" height="180" fill="#2a3a2e" />
    <rect x="140" y="-250" width="34" height="100" fill="#1a1a1a" /><path d="M220 -60 L270 -10 L220 -10Z" fill="#8a2a22" />
    {[-10, 70, 150].map((rx, i) => <g key={i} transform={`translate(${rx} -20) rotate(${t * 200})`}><circle r="34" fill="#3a2e24" stroke="#1a1a1a" strokeWidth="6" /><path d="M-30 0 L30 0 M0 -30 L0 30" stroke="#1a1a1a" strokeWidth="4" /></g>)}
    {Array.from({ length: vagoes }, (_, v) => <g key={v} transform={`translate(${-330 - v * 300} 0)`}><rect x="0" y="-170" width="270" height="130" fill={["#7a3a2a", "#4a5a3a", "#6a5a3a"][v % 3]} />{[30, 90, 150, 210].map((wx) => <rect key={wx} x={wx} y="-150" width="34" height="40" fill="#e8dcc0" opacity="0.8" />)}{[50, 220].map((wx) => <circle key={wx} cx={wx} cy="-20" r="26" fill="#2a2a2a" />)}</g>)}
  </g>
);
export const Trilhos: React.FC<{ y: number }> = ({ y }) => (
  <g><rect x="-200" y={y} width={W + 400} height="14" fill="#5a4a3a" />{Array.from({ length: 50 }, (_, i) => <rect key={i} x={-200 + i * 48} y={y - 4} width="20" height="24" fill="#6a4a2a" />)}<rect x="-200" y={y - 6} width={W + 400} height="6" fill="#8a8a8e" /></g>
);

// ───────── guerra ─────────
/** Campo de batalha alagado (Tuiuti): pântano, fumaça de pólvora e linhas de soldados em silhueta. */
export const Pantano: React.FC<{ t: number; fumaca?: number; linhas?: number; hora?: Hora }> = ({ t, fumaca = 1, linhas = 1, hora = "cinza" }) => (
  <g>
    <Ceu id={"pt" + hora} hora={hora} />
    <path d="M-200 600 Q500 560 1000 590 Q1500 560 2120 600 L2120 1200 L-200 1200Z" fill="#5a6a44" />
    {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1900} cy={700 + rnd(i + 3) * 300} rx={120 + rnd(i + 5) * 160} ry={18 + rnd(i) * 14} fill="#7a8a8a" opacity="0.7" />)}
    {Array.from({ length: 70 }, (_, i) => <path key={i} d={`M${rnd(i + 20) * 1950} ${640 + rnd(i + 40) * 440} l${Math.sin(t * 2 + i) * 4} -36`} stroke="#3a4a2a" strokeWidth="3" />)}
    {linhas > 0 && [0, 1].map((l) => Array.from({ length: 26 }, (_, i) => {
      const bx = (l ? 1100 : 60) + i * 30, by = l ? 650 : 740, cor = l ? "#a82a22" : "#2a3a6a";
      return <g key={`${l}-${i}`} opacity={linhas} transform={`translate(${bx + Math.sin(t * 3 + i) * 2} ${by})`}><rect x="-7" y="-46" width="14" height="30" fill={cor} /><rect x="-6" y="-16" width="5" height="16" fill="#e8e0cc" /><rect x="1" y="-16" width="5" height="16" fill="#e8e0cc" /><circle cx="0" cy="-54" r="7" fill="#d8a880" /><path d={`M${l ? -6 : 6} -40 L${l ? -26 : 26} -52`} stroke="#3a2e24" strokeWidth="3" /></g>;
    }))}
    {fumaca > 0 && <g opacity={fumaca}>{[300, 700, 1200, 1600].map((fx, i) => <Fumaca key={fx} x={fx} y={640} escala={1.6} cor="#c8c4bc" semente={"pf" + i} n={8} />)}</g>}
  </g>
);
/** Fortaleza de Humaitá: muralha baixa com canhões sobre a curva do rio Paraguai. */
export const Fortaleza: React.FC<{ t: number; tiros?: number; caiu?: number }> = ({ t, tiros = 0, caiu = 0 }) => (
  <g>
    <Ceu id="hum" hora="cinza" />
    <path d="M-200 520 L2120 520 L2120 640 L-200 640Z" fill="#6a7a4a" />
    <rect x="-200" y="620" width={W + 400} height="600" fill="#6a6a5a" />
    <Mar y={640} t={t} cor="#6a6a5a" espuma={false} />
    <path d="M-200 600 Q600 560 1400 600 L1400 520 L-200 520Z" fill="#7a6a54" />
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${-100 + i * 120} 560)`}><rect x="-40" y="-40" width="80" height="40" fill="#8a7a5a" /><rect x="-6" y="-30" width="60" height="14" rx="6" fill="#2a2a2a" transform={`rotate(${-6 + Math.sin(i) * 4})`} />{tiros > 0 && rnd(i + Math.floor(t * 2)) < tiros * 0.3 && <circle cx="64" cy="-24" r="20" fill="#f2d68a" opacity="0.8" />}</g>)}
    <path d="M500 520 L560 460 L640 520Z" fill="#a8a090" /><path d="M620 520 L620 380 L700 380 L700 520Z" fill="#c8b8a0" />
    {caiu > 0 && <g opacity={caiu}><Fumaca x={300} y={520} escala={2} semente="hf1" n={10} /><Fumaca x={900} y={520} escala={2} semente="hf2" n={10} /></g>}
  </g>
);
/** Acampamento militar com barracas (doenças, fome). */
export const Acampamento: React.FC<{ t: number; hora?: Hora; chuva?: number }> = ({ t, hora = "cinza", chuva = 0 }) => (
  <g>
    <Ceu id={"ac" + hora} hora={hora} />
    <path d="M-200 600 L2120 600 L2120 1200 L-200 1200Z" fill="#6a6a4a" />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 250} ${700 + (i % 2) * 60})`}><path d="M-110 0 L0 -130 L110 0Z" fill={i % 2 ? "#d8ccb0" : "#c8bc9c"} /><path d="M0 -130 L0 0" stroke="#8a7a5a" strokeWidth="3" /><path d="M-20 0 L0 -60 L20 0Z" fill="#3a3028" /></g>)}
    {chuva > 0 && Array.from({ length: 140 }, (_, i) => <path key={i} d={`M${(rnd(i) * 2200 + t * 40) % 2200 - 140} ${((rnd(i + 9) * 1100 + t * 900) % 1100)} l-8 30`} stroke="#c8d0d8" strokeWidth="2" opacity={chuva * 0.6} />)}
  </g>
);
/** Balão de observação cativo (usado por Caxias em 1867). */
export const Balao: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t) * 8}) scale(${s})`}>
    <path d="M0 -300 Q140 -300 140 -160 Q140 -60 30 0 L-30 0 Q-140 -60 -140 -160 Q-140 -300 0 -300Z" fill="#d8c8a0" stroke="#8a7a5a" strokeWidth="4" />
    {[-90, -30, 30, 90].map((mx) => <path key={mx} d={`M${mx} -290 Q${mx * 1.3} -160 ${mx * 0.3} 0`} stroke="#a89a78" strokeWidth="3" fill="none" />)}
    <path d="M-30 0 L-22 60 M30 0 L22 60" stroke="#5a4a3a" strokeWidth="3" /><rect x="-26" y="60" width="52" height="34" fill="#6a4a2a" />
    <path d="M0 94 L0 700" stroke="#5a4a3a" strokeWidth="2" strokeDasharray="8 6" />
  </g>
);
/** Mata fechada do Chaco, escura, com riacho (Cerro Corá). */
export const MataChaco: React.FC<{ t: number; riacho?: boolean; hora?: Hora }> = ({ t, riacho = true, hora = "cinza" }) => (
  <g>
    <Ceu id={"mc" + hora} hora={hora} />
    <rect x="-200" y="600" width={W + 400} height="600" fill="#3a4a2a" />
    {riacho && <path d="M-200 900 Q400 840 900 900 Q1400 960 2120 880 L2120 960 Q1400 1020 900 970 Q400 920 -200 980Z" fill="#5a6a6a" />}
    {Array.from({ length: 22 }, (_, i) => <Arvore key={i} x={-80 + i * 96} y={640 + (i % 3) * 40} s={0.9 + rnd(i) * 0.5} cor={["#24402a", "#2a4a30", "#1e3424"][i % 3]} t={t} />)}
  </g>
);

// ───────── cidades ─────────
/** Rua de cidade brasileira entre 1880 e 1930: sobrados ecléticos, lampiões, bonde opcional. */
export const Rua: React.FC<{ t: number; hora?: Hora; bonde?: number; ano?: 1880 | 1904 | 1930; fogo?: number; cor?: string }> = ({ t, hora = "dia", bonde = 0, ano = 1904, fogo = 0, cor }) => (
  <g>
    <Ceu id={"ru" + hora + ano} hora={hora} />{hora !== "noite" && <Nuvens t={t} n={3} y={100} />}
    {Array.from({ length: 11 }, (_, i) => {
      const x0 = -120 + i * 196, h = 330 + rnd(i + 2) * 160 + (ano === 1930 ? 120 : 0);
      const c = cor ?? ["#f2e6cc", "#e8d0b0", "#d8e0d0", "#f0d8c8"][i % 4];
      return <g key={i}><rect x={x0} y={860 - h} width="190" height={h} fill={c} stroke="#00000020" /><rect x={x0 - 6} y={860 - h} width="202" height="18" fill="#c8b8a0" />
        {Array.from({ length: Math.floor(h / 110) }, (_, r) => [0, 1, 2].map((k) => <rect key={`${r}-${k}`} x={x0 + 20 + k * 56} y={860 - h + 40 + r * 110} width="34" height="64" rx="3" fill={hora === "noite" ? (rnd(i + r * 3 + k) < 0.4 ? "#f2d68a" : "#1e2430") : "#4a6a7a"} />))}</g>;
    })}
    <rect x="-200" y="860" width={W + 400} height="400" fill={ano === 1930 ? "#6a6a6a" : "#9a8a72"} />
    {ano !== 1880 && <g><path d="M-200 940 L2120 940 M-200 960 L2120 960" stroke="#5a5a5a" strokeWidth="4" /></g>}
    {[200, 820, 1440].map((lx) => <g key={lx}><rect x={lx - 4} y="640" width="8" height="220" fill="#2a2a2a" /><rect x={lx - 14} y="620" width="28" height="26" fill={hora === "noite" ? "#ffd88a" : "#c8c0a0"} /></g>)}
    {bonde > 0 && <g transform={`translate(${-500 + ((t * 120) % 3000)} 960)`} opacity={bonde}><rect x="0" y="-170" width="340" height="150" rx="10" fill="#2a5a3a" /><rect x="0" y="-180" width="340" height="16" fill="#1e3a28" />{[20, 90, 160, 230].map((wx) => <rect key={wx} x={wx} y="-150" width="50" height="50" fill="#e8dcc0" />)}<path d="M170 -180 L190 -260" stroke="#2a2a2a" strokeWidth="4" /><circle cx="60" cy="-14" r="20" fill="#2a2a2a" /><circle cx="280" cy="-14" r="20" fill="#2a2a2a" /></g>}
    {fogo > 0 && <g opacity={fogo}><Chamas x={700} y={950} larg={260} alt={200} semente="rf1" /><Fumaca x={700} y={800} escala={1.5} semente="rfm" n={8} /></g>}
  </g>
);
/** Morro com casebres (favela nascente) e cortiço. */
export const Morro: React.FC<{ t: number; hora?: Hora }> = ({ t, hora = "tarde" }) => (
  <g>
    <Ceu id={"mo" + hora} hora={hora} /><Nuvens t={t} n={3} />
    <path d="M-200 900 Q300 300 900 260 Q1500 300 2120 900Z" fill="#6a7a4a" />
    {Array.from({ length: 46 }, (_, i) => {
      const a = rnd(i) , px = 200 + a * 1500, py = 900 - Math.sin(a * Math.PI) * 560 + rnd(i + 3) * 120;
      return <g key={i}><rect x={px} y={py - 40} width="56" height="40" fill={["#c8a888", "#b89a7a", "#d8c0a0"][i % 3]} /><path d={`M${px - 4} ${py - 40} L${px + 28} ${py - 58} L${px + 60} ${py - 40}Z`} fill="#7a5a4a" /><rect x={px + 20} y={py - 26} width="14" height="26" fill="#3a2a1e" /></g>;
    })}
    <rect x="-200" y="880" width={W + 400} height="400" fill="#8a7a62" />
  </g>
);
/** Fábrica de tijolos com chaminés (São Paulo, 1917). */
export const FabricaSP: React.FC<{ t: number; greve?: number }> = ({ t, greve = 0 }) => (
  <g>
    <Ceu id="fsp" hora="cinza" />
    <rect x="200" y="420" width="1500" height="440" fill="#9a4a3a" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${200 + i * 300} 420 L${350 + i * 300} 330 L${500 + i * 300} 420Z`} fill="#7a3a2a" />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={240 + i * 120} y="520" width="60" height="120" fill="#3a4a5a" />)}
    {[420, 1300].map((cx, i) => <g key={cx}><rect x={cx} y="120" width="70" height="320" fill="#7a3a2a" />{greve < 0.5 && <Fumaca x={cx + 35} y={120} escala={1.2} semente={"fs" + i} n={8} cor="#5a5650" />}</g>)}
    <rect x="-200" y="860" width={W + 400} height="400" fill="#7a7068" />
  </g>
);
/** Theatro Municipal de São Paulo (1911): fachada com cúpulas verdes. */
export const Theatro: React.FC<{ t: number; hora?: Hora; dentro?: boolean }> = ({ t, hora = "noite", dentro = false }) => dentro ? (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#4a1a1e" />
    {[0, 1, 2].map((r) => <path key={r} d={`M-200 ${260 + r * 130} Q960 ${120 + r * 130} 2120 ${260 + r * 130}`} stroke={OURO} strokeWidth="10" fill="none" />)}
    <rect x="460" y="420" width="1000" height="420" fill="#1a1414" /><path d="M440 420 L1480 420 L1480 380 L440 380Z" fill={OURO} />
    <path d={`M440 420 Q500 ${640 + Math.sin(t) * 6} 460 840 L440 840Z M1480 420 Q1420 ${640 + Math.sin(t + 1) * 6} 1460 840 L1480 840Z`} fill="#8a1a1a" />
    <ellipse cx="960" cy="640" rx="300" ry="180" fill="#ffe8a0" opacity="0.18" />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-60 + (i % 20) * 104} cy={960 + Math.floor(i / 20) * 60} r="26" fill="#1a1414" />)}
  </g>
) : (
  <g>
    <Ceu id={"tm" + hora} hora={hora} />
    <rect x="-200" y="860" width={W + 400} height="400" fill="#8a8070" />
    <g transform="translate(960 860)">
      <rect x="-560" y="-380" width="1120" height="380" fill="#d8c8a8" />
      {[-460, 460].map((tx) => <g key={tx}><rect x={tx - 90} y="-470" width="180" height="470" fill="#d0c0a0" /><path d={`M${tx - 100} -470 Q${tx} -600 ${tx + 100} -470Z`} fill="#5a8a7a" /></g>)}
      <path d="M-200 -380 Q0 -560 200 -380Z" fill="#5a8a7a" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-330 + i * 86} y="-340" width="26" height="300" fill="#e8dcc0" />)}
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-250 + i * 120} -40 L${-250 + i * 120} -170 Q${-210 + i * 120} -220 ${-170 + i * 120} -170 L${-170 + i * 120} -40Z`} fill={hora === "noite" ? "#f2d68a" : "#3a4a5a"} />)}
    </g>
  </g>
);
/** Praia de Copacabana em 1922: areia, mar, Forte ao fundo. */
export const Copacabana: React.FC<{ t: number; forte?: boolean }> = ({ t, forte = true }) => (
  <g>
    <Ceu id="cop" hora="dia" /><Nuvens t={t} n={4} />
    <path d="M1500 560 Q1600 300 1720 280 Q1840 320 1900 560Z" fill="#4a6a4a" />
    <rect x="-200" y="540" width={W + 400} height="300" fill="#3a8aa8" />
    <Mar y={560} t={t} cor="#3a8aa8" />
    {forte && <g transform="translate(240 600)"><rect x="-160" y="-90" width="320" height="90" fill="#c8c0b0" /><path d="M-180 -90 L180 -90 L160 -120 L-160 -120Z" fill="#a8a090" /><rect x="-30" y="-150" width="60" height="40" fill="#8a8a80" /></g>}
    <path d="M-200 760 Q900 700 2120 760 L2120 1200 L-200 1200Z" fill="#e8d8b0" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${-200 + i * 60} ${740 + Math.sin(t * 2 + i) * 6} q30 -10 60 0`} stroke="#f4f0e6" strokeWidth="3" fill="none" />)}
  </g>
);

// ───────── sertão ─────────
/** Caatinga com mandacarus e serra ao fundo. */
export const Caatinga: React.FC<{ t: number; hora?: Hora; arraial?: number; fogo?: number }> = ({ t, hora = "dia", arraial = 0, fogo = 0 }) => (
  <g>
    <Ceu id={"ca" + hora} hora={hora} />
    <path d="M-200 600 Q400 460 900 540 Q1400 470 2120 580 L2120 700 L-200 700Z" fill="#a8865a" />
    <rect x="-200" y="660" width={W + 400} height="600" fill="#c8a878" />
    {Array.from({ length: 16 }, (_, i) => {
      const cx = rnd(i) * 2000 - 40, cy = 700 + rnd(i + 3) * 360, s = 0.5 + rnd(i + 5) * 0.8;
      return i % 3 ? <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`} stroke="#6a5a4a" strokeWidth="5" fill="none"><path d="M0 0 L0 -80 M0 -50 L-30 -90 M0 -60 L26 -100 M-30 -90 L-44 -110" /></g>
        : <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`} fill="#4a7a4a"><rect x="-12" y="-160" width="24" height="160" rx="12" /><path d="M-12 -80 Q-50 -80 -50 -120 L-50 -140 L-34 -140 L-34 -118 Q-34 -96 -12 -96Z" /><path d="M12 -100 Q46 -100 46 -136 L46 -150 L30 -150 L30 -134 Q30 -116 12 -116Z" /></g>;
    })}
    {arraial > 0 && <path d="M-200 820 Q600 760 1100 820 Q1500 870 2120 800 L2120 860 Q1500 920 1100 870 Q600 820 -200 880Z" fill="#7a9aa8" opacity="0.8" />}
    {arraial > 0 && Array.from({ length: Math.round(120 * arraial) }, (_, i) => {
      const px = 300 + (i % 24) * 56 + (Math.floor(i / 24) % 2) * 28, py = 600 + Math.floor(i / 24) * 34;
      return <g key={i}><rect x={px} y={py} width="44" height="28" fill={fogo > 0 && rnd(i) < fogo ? "#3a2a20" : "#b8865a"} /><path d={`M${px - 4} ${py} L${px + 22} ${py - 14} L${px + 48} ${py}Z`} fill={fogo > 0 && rnd(i) < fogo ? "#2a1e18" : "#8a5a3a"} /></g>;
    })}
    {arraial > 0.5 && <g transform="translate(1040 600)"><rect x="-60" y="-160" width="120" height="160" fill="#e8dcc0" /><path d="M-70 -160 L0 -220 L70 -160Z" fill="#c8b8a0" /><rect x="-20" y="-260" width="40" height="100" fill="#e8dcc0" /><path d="M0 -290 L0 -260 M-12 -278 L12 -278" stroke="#5a4a3a" strokeWidth="5" /></g>}
    {fogo > 0 && <g opacity={fogo}>{[600, 900, 1300].map((fx, i) => <g key={fx}><Chamas x={fx} y={660} larg={220} alt={200} semente={"cn" + i} /><Fumaca x={fx} y={520} escala={1.8} semente={"cnf" + i} n={9} /></g>)}</g>}
  </g>
);

// ───────── mar e século 20 ─────────
/** Encouraçado moderno (Minas Geraes, 1910): casco cinza, torres de canhão, duas chaminés. */
export const Encouracado: React.FC<{ x: number; y: number; s?: number; t: number; canhoes?: number; bandeiraVermelha?: boolean }> = ({ x, y, s = 1, t, canhoes = 0, bandeiraVermelha }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.2) * 3}) scale(${s})`}>
    <path d="M-560 -60 L540 -60 Q600 -60 620 -40 L560 30 L-520 30 L-580 -40Z" fill="#6a6e74" />
    <rect x="-300" y="-150" width="520" height="90" fill="#7a7e84" /><rect x="-120" y="-250" width="160" height="100" fill="#7a7e84" />
    {[-180, 60].map((cx) => <rect key={cx} x={cx} y="-330" width="56" height="180" fill="#4a4e54" />)}
    {[-460, -340, 300, 420].map((tx, i) => <g key={tx}><rect x={tx - 50} y="-110" width="100" height="50" rx="8" fill="#5a5e64" /><rect x={i < 2 ? tx - 170 : tx + 40} y="-96" width="130" height="14" fill="#4a4e54" transform={`rotate(${-canhoes * 12} ${tx} -90)`} /></g>)}
    <path d="M-40 -250 L-40 -440" stroke="#3a3e44" strokeWidth="8" />
    {bandeiraVermelha && <rect x="-40" y="-440" width="90" height="56" fill="#c8302a" />}
  </g>
);
/** Navio de imigrantes atracado em Santos, com passageiros no convés. */
export const NavioImigrantes: React.FC<{ t: number; nome?: string }> = ({ t, nome = "" }) => (
  <g>
    <Ceu id="nim" hora="dia" /><Nuvens t={t} n={4} />
    <rect x="-200" y="640" width={W + 400} height="600" fill="#4a7a98" />
    <Mar y={660} t={t} cor="#4a7a98" />
    <g transform="translate(1000 780)">
      <path d="M-760 -120 L720 -120 L640 60 L-700 60Z" fill="#2a2a30" /><rect x="-560" y="-220" width="1000" height="100" fill="#e8e0cc" />
      {[-200, 100].map((cx) => <g key={cx}><rect x={cx} y="-420" width="80" height="200" fill="#1a1a1a" /><rect x={cx} y="-420" width="80" height="30" fill="#c8a040" /></g>)}
      {Array.from({ length: 34 }, (_, i) => <g key={i} transform={`translate(${-540 + i * 29} -226)`}><rect x="-8" y="-40" width="16" height="40" fill={["#3a3a40", "#6a4a3a", "#8a2a2a", "#2a3a5a"][i % 4]} /><circle cx="0" cy="-48" r="8" fill="#e8c4a0" /></g>)}
      {nome && <text x="-360" y="-30" fontFamily="serif" fontWeight={700} fontSize="44" fill="#e8e0cc">{nome}</text>}
    </g>
    <rect x="-200" y="900" width={W + 400} height="400" fill="#7a6a5a" />
  </g>
);
/** Montanha com neve nos Apeninos (Monte Castello, inverno de 1945). */
export const MonteNeve: React.FC<{ t: number; tiros?: number }> = ({ t, tiros = 0 }) => (
  <g>
    <Ceu id="mcn" hora="cinza" />
    <path d="M-200 700 Q300 420 700 360 Q960 240 1200 340 Q1600 420 2120 620 L2120 1200 L-200 1200Z" fill="#e8ecf0" />
    <path d="M-200 820 Q600 700 1200 760 Q1700 800 2120 760 L2120 1200 L-200 1200Z" fill="#f4f6f8" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} transform={`translate(${rnd(i) * 1900} ${560 + rnd(i + 2) * 380})`} d="M0 0 L-16 0 L0 -50 L16 0Z" fill="#3a4a3a" />)}
    {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={(rnd(i) * 2000 + t * 30) % 2000 - 40} cy={(rnd(i + 3) * 1100 + t * 60) % 1100} r={2 + rnd(i) * 2} fill="#fff" opacity="0.8" />)}
    {tiros > 0 && Array.from({ length: 5 }, (_, i) => <circle key={i} cx={700 + i * 120} cy={380 + rnd(i) * 60} r={18} fill="#f2d68a" opacity={tiros * Math.max(0, Math.sin(t * 5 + i * 2))} />)}
  </g>
);
/** Catedral gótica de Petrópolis com o mausoléu. */
export const Catedral: React.FC<{ t: number; dentro?: boolean; hora?: Hora }> = ({ t, dentro = false, hora = "dia" }) => dentro ? (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#d8d0c0" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${160 + i * 400} 900 L${160 + i * 400} 300 Q${360 + i * 400} 60 ${560 + i * 400} 300 L${560 + i * 400} 900`} stroke="#b8b0a0" strokeWidth="24" fill="none" />)}
    {[560, 1360].map((vx) => <g key={vx}><path d={`M${vx - 70} 620 L${vx - 70} 340 Q${vx} 250 ${vx + 70} 340 L${vx + 70} 620Z`} fill="#6a8ab8" opacity="0.8" /><path d={`M${vx} 260 L${vx} 620 M${vx - 70} 440 L${vx + 70} 440`} stroke="#8a7a5a" strokeWidth="5" /></g>)}
    <rect x="-200" y="900" width={W + 400} height="400" fill="#8a7a6a" />
    <g transform="translate(960 900)"><rect x="-320" y="-120" width="640" height="120" fill="#e8e4dc" stroke="#a8a090" strokeWidth="4" /><rect x="-280" y="-170" width="260" height="50" fill="#f4f0e8" /><rect x="20" y="-170" width="260" height="50" fill="#f4f0e8" /></g>
  </g>
) : (
  <g>
    <Ceu id={"ct" + hora} hora={hora} /><Nuvens t={t} n={4} />
    <path d="M-200 700 Q400 560 900 620 Q1400 560 2120 680 L2120 1200 L-200 1200Z" fill="#4a6a4a" />
    <g transform="translate(960 880)">
      <rect x="-360" y="-380" width="720" height="380" fill="#c8c0b0" />
      <path d="M-380 -380 L0 -520 L380 -380Z" fill="#9a9088" />
      <rect x="-80" y="-760" width="160" height="380" fill="#c8c0b0" /><path d="M-90 -760 L0 -960 L90 -760Z" fill="#8a8078" />
      <circle cx="0" cy="-600" r="44" fill="#6a8ab8" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-320 + i * 120} -60 L${-320 + i * 120} -260 Q${-290 + i * 120} -310 ${-260 + i * 120} -260 L${-260 + i * 120} -60Z`} fill="#6a8ab8" opacity="0.8" />)}
    </g>
    <rect x="-200" y="880" width={W + 400} height="400" fill="#8a8070" />
  </g>
);
/** Pilhas de sacas de café queimando (anos 1930). */
export const CafeQueimando: React.FC<{ t: number; fogo?: number }> = ({ t, fogo = 1 }) => (
  <g>
    <Ceu id="cq" hora="cinza" />
    <rect x="-200" y="820" width={W + 400} height="400" fill="#6a5a4a" />
    {Array.from({ length: 5 }, (_, p) => Array.from({ length: 15 - p * 3 }, (_, i) => <rect key={`${p}-${i}`} x={240 + p * 42 + i * 96} y={760 - p * 60} width="90" height="58" rx="12" fill={["#c8b08a", "#b8a07a"][(i + p) % 2]} stroke="#8a7a5a" strokeWidth="2" />))}
    {fogo > 0 && <g opacity={fogo}>{[400, 800, 1200, 1500].map((fx, i) => <g key={fx}><Chamas x={fx} y={760} larg={260 * fogo} alt={280 * fogo} semente={"cq" + i} /><Fumaca x={fx} y={520} escala={2} semente={"cqf" + i} n={9} /></g>)}</g>}
  </g>
);
/** Siderúrgica (Volta Redonda): altos-fornos e chaminés. */
export const Siderurgica: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Ceu id="sid" hora="tarde" />
    <path d="M-200 700 Q600 600 1200 660 Q1600 620 2120 680 L2120 1200 L-200 1200Z" fill="#5a6a4a" />
    {[300, 700, 1100, 1500].map((fx, i) => <g key={fx}><rect x={fx - 60} y={380 + (i % 2) * 40} width="120" height={480 - (i % 2) * 40} fill="#5a4a44" /><path d={`M${fx - 80} ${380 + (i % 2) * 40} L${fx + 80} ${380 + (i % 2) * 40} L${fx + 50} ${330 + (i % 2) * 40} L${fx - 50} ${330 + (i % 2) * 40}Z`} fill="#4a3a34" /><Fumaca x={fx} y={330} escala={1.2} semente={"sd" + i} n={7} cor="#6a6260" /><rect x={fx - 30} y="760" width="60" height="40" fill="#ff8a30" opacity={0.6 + 0.3 * Math.sin(t * 5 + i)} /></g>)}
    <rect x="-200" y="860" width={W + 400} height="400" fill="#4a4440" />
  </g>
);
/** Fachada de prédio de governo (Câmara, Catete, Congresso) com colunas. */
export const Predio: React.FC<{ t: number; hora?: Hora; nome?: string; fechado?: number; cor?: string }> = ({ t, hora = "dia", nome, fechado = 0, cor = "#ece2cc" }) => (
  <g>
    <Ceu id={"pr" + hora + (nome ?? "").replace(/[^A-Za-z0-9]/g, "")} hora={hora} />{hora !== "noite" && <Nuvens t={t} n={3} />}
    <rect x="-200" y="880" width={W + 400} height="400" fill={hora === "noite" ? "#3a3430" : "#a89a84"} />
    <g transform="translate(960 880)">
      <rect x="-620" y="-420" width="1240" height="420" fill={cor} />
      <path d="M-360 -420 L0 -560 L360 -420Z" fill="#d8ccb0" stroke="#b8ac90" strokeWidth="4" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-330 + i * 88} y="-400" width="40" height="400" fill="#f6f0e2" stroke="#d0c4a8" strokeWidth="2" />)}
      {[-1, 1].map((l) => Array.from({ length: 3 }, (_, i) => <rect key={`${l}${i}`} x={l * 470 - 30 + (i - 1) * 90 * l} y="-320" width="44" height="110" fill={hora === "noite" ? "#f2d68a" : "#4a6a7a"} />))}
      <rect x="-70" y="-170" width="140" height="170" fill="#3a2a1e" />
      {nome && <text x="0" y="-440" textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize="40" fill="#5a4a38" letterSpacing="6">{nome}</text>}
      {fechado > 0 && <g opacity={fechado}><path d="M-80 -150 L80 -20 M80 -150 L-80 -20" stroke="#5a5a5e" strokeWidth="14" /><rect x="-30" y="-110" width="60" height="50" rx="6" fill="#4a4a4e" /><path d="M-18 -110 L-18 -130 Q0 -150 18 -130 L18 -110" stroke="#4a4a4e" strokeWidth="8" fill="none" /></g>}
    </g>
  </g>
);
/** Avenida com obelisco (Avenida Rio Branco, 1930). */
export const Obelisco: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Rua t={t} ano={1930} />
    <g transform="translate(960 960)"><rect x="-90" y="-40" width="180" height="40" fill="#b8b0a0" /><path d="M-40 -40 L-26 -560 L0 -600 L26 -560 L40 -40Z" fill="#c8c0b0" stroke="#a8a090" strokeWidth="3" /></g>
  </g>
);
/** Interior de quarto de hotel (Paris, 1891). */
export const QuartoHotel: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#5a4a40" />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-200 + i * 120} -200 L${-200 + i * 120} 860`} stroke="#4a3a32" strokeWidth="30" opacity="0.5" />)}
    <g transform="translate(1400 300)"><rect x="-130" y="0" width="260" height="380" fill="#3a4a6a" /><path d="M0 0 L0 380 M-130 190 L130 190" stroke="#8a7a5a" strokeWidth="8" /><path d={`M-170 -20 Q-100 ${200 + Math.sin(t) * 4} -150 420 L-130 420 L-130 0Z M170 -20 Q100 ${200 + Math.sin(t) * 4} 150 420 L130 420 L130 0Z`} fill="#7a2a2a" /></g>
    <rect x="-200" y="860" width={W + 400} height="400" fill="#4a3428" />
    <g transform="translate(700 860)"><rect x="-360" y="-160" width="720" height="140" fill="#e8e0d0" /><rect x="-380" y="-300" width="40" height="300" fill="#4a3020" /><rect x="340" y="-220" width="40" height="220" fill="#4a3020" /><ellipse cx="-260" cy="-170" rx="90" ry="30" fill="#f4f0e8" /></g>
  </g>
);
export { Mar, Chamas, Fumaca };
