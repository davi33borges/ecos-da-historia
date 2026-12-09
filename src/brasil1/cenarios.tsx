// Cenários de "O Brasil antes de Cabral" (1500–1822 e 2018). Tela 1920x1080; o chão fica perto de y=960.
import React from "react";
import { W, H, Chamas, Fumaca } from "../roma2d/kit16";
import { Mar } from "../diad/kitD";

export const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
type Hora = "dia" | "tarde" | "noite" | "cinza" | "aurora";
const CEUS: Record<Hora, [string, string]> = { dia: ["#8cc0de", "#f2e6c8"], tarde: ["#d98a5a", "#f4d6a0"], noite: ["#0c1424", "#2a3450"], cinza: ["#8a8e92", "#c8c2b6"], aurora: ["#5a7aa8", "#f0c89a"] };
export const Ceu: React.FC<{ id: string; hora?: Hora; ate?: number }> = ({ id, hora = "dia", ate = H }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={CEUS[hora][0]} /><stop offset="1" stopColor={CEUS[hora][1]} /></linearGradient></defs>
    <rect x={-400} y={-400} width={W + 800} height={ate + 400} fill={`url(#${id})`} />
    {hora === "noite" && Array.from({ length: 80 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 99) * 560} r={rnd(i + 7) * 2 + 0.6} fill="#fff" opacity={0.3 + rnd(i + 3) * 0.6} />)}
  </g>
);
export const Nuvens: React.FC<{ t: number; n?: number; y?: number; cor?: string }> = ({ t, n = 5, y = 160, cor = "#fffaf0" }) => (
  <g opacity="0.85">{Array.from({ length: n }, (_, i) => {
    const x = ((rnd(i + 50) * (W + 600) + t * (8 + i * 2)) % (W + 600)) - 300, yy = y + rnd(i + 60) * 160, s = 0.6 + rnd(i + 70) * 0.8;
    return <g key={i} transform={`translate(${x} ${yy}) scale(${s})`} fill={cor}><ellipse cx="0" cy="0" rx="110" ry="34" /><ellipse cx="-50" cy="-20" rx="60" ry="40" /><ellipse cx="40" cy="-26" rx="70" ry="48" /></g>;
  })}</g>
);

// ───────── vegetação ─────────
export const Palmeira: React.FC<{ x: number; y: number; s?: number; t?: number; cor?: string }> = ({ x, y, s = 1, t = 0, cor = "#3a6a3a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 Q-14 -160 10 -320" stroke="#7a5a3a" strokeWidth="18" fill="none" strokeLinecap="round" />
    {Array.from({ length: 7 }, (_, i) => {
      const a = -160 + i * 50 + Math.sin(t * 1.5 + i) * 4;
      return <path key={i} transform={`translate(10 -320) rotate(${a})`} d="M0 0 Q70 -30 150 20 Q80 0 0 8Z" fill={i % 2 ? cor : "#2e5a32"} />;
    })}
  </g>
);
export const Arvore: React.FC<{ x: number; y: number; s?: number; cor?: string; t?: number }> = ({ x, y, s = 1, cor = "#3e6a3a", t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 0.8 + x) * 0.8})`}>
    <path d="M-10 0 L-6 -200 L6 -200 L10 0Z" fill="#5a4030" />
    <ellipse cx="0" cy="-250" rx="120" ry="80" fill={cor} /><ellipse cx="-70" cy="-210" rx="70" ry="50" fill={cor} /><ellipse cx="70" cy="-215" rx="80" ry="54" fill={cor} />
    <ellipse cx="-20" cy="-290" rx="70" ry="44" fill="#ffffff" opacity="0.06" />
  </g>
);
/** Mata fechada em três camadas (Mata Atlântica ou Amazônia). */
export const Mata: React.FC<{ t?: number; base?: number; escura?: boolean; densa?: number }> = ({ t = 0, base = 760, escura = false, densa = 1 }) => (
  <g>
    {[0, 1, 2].map((c) => (
      <g key={c}>{Array.from({ length: Math.round((16 + c * 4) * densa) }, (_, i) => (
        <Arvore key={i} x={-100 + i * ((W + 200) / ((16 + c * 4) * densa)) + rnd(i + c * 40) * 60} y={base + c * 70} s={0.7 + c * 0.25 + rnd(i * 3 + c) * 0.25}
          cor={escura ? ["#1e3424", "#24402a", "#2a4a30"][c] : ["#4a7a4a", "#3e6a3e", "#335a34"][c]} t={t} />
      ))}</g>
    ))}
  </g>
);
export const Canavial: React.FC<{ y: number; t: number; n?: number; corte?: number }> = ({ y, t, n = 70, corte = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const x = -60 + (i / n) * (W + 120), h = (180 + rnd(i) * 80) * (i / n < corte ? 0.15 : 1);
    return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.4 + i * 0.4) * 3})`}>
      <path d={`M0 0 L0 ${-h}`} stroke="#8a9a4a" strokeWidth="6" />
      {h > 60 && [0.4, 0.65, 0.9].map((k) => <path key={k} d={`M0 ${-h * k} Q${30 * (k > 0.6 ? 1 : -1)} ${-h * k - 30} ${60 * (k > 0.6 ? 1 : -1)} ${-h * k + 10}`} stroke="#6a8a3a" strokeWidth="5" fill="none" />)}
    </g>;
  })}</g>
);
export const PauBrasil: React.FC<{ x: number; y: number; s?: number; cortada?: number; t?: number }> = ({ x, y, s = 1, cortada = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${cortada * 82} 20 0)`}>
      <path d="M-22 0 Q-30 -200 -10 -380 L10 -380 Q30 -200 22 0Z" fill="#4a3428" />
      <path d="M-6 -80 L6 -80 L6 -40 L-6 -40Z" fill="#b8302a" opacity={cortada > 0 ? 1 : 0} />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-90 + i * 36} cy={-400 - Math.sin(i) * 40} rx="90" ry="54" fill={i % 2 ? "#4a7a3a" : "#3a6a32"} transform={`rotate(${Math.sin(t + i) * 2})`} />)}
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-110 + i * 28} cy={-420 + Math.cos(i * 2) * 50} r="7" fill="#e8c030" />)}
    </g>
  </g>
);

// ───────── mar e navios ─────────
/** Nau portuguesa de 1500: casco de madeira, castelo de proa e popa, velas com a Cruz de Cristo. */
export const Nau: React.FC<{ x: number; y: number; s?: number; t?: number; virado?: boolean; velas?: number; cruz?: boolean; bandeira?: string; noite?: boolean }> = ({ x, y, s = 1, t = 0, virado = false, velas = 1, cruz = true, bandeira = "#f4f0e6", noite = false }) => {
  const bal = Math.sin(t * 1.3 + x * 0.01) * 2.2, sobe = Math.sin(t * 1.1 + x) * 6;
  const vela = (cx: number, top: number, w: number, h: number, k: number) => (
    <g key={cx + "-" + top}>
      <path d={`M${cx - w / 2} ${top} Q${cx} ${top - 10} ${cx + w / 2} ${top} Q${cx + w / 2 + 16 * k} ${top + h / 2} ${cx + w / 2} ${top + h} Q${cx} ${top + h + 14} ${cx - w / 2} ${top + h} Q${cx - w / 2 + 16 * k} ${top + h / 2} ${cx - w / 2} ${top}Z`} fill={noite ? "#9a958a" : "#f2ead6"} stroke="#c8bc9e" strokeWidth="2" />
      {cruz && <path transform={`translate(${cx + 8 * k} ${top + h / 2}) scale(${w / 160})`} d="M-14 -40h28l-6 26 26-6v40l-26-6 6 26h-28l6-26-26 6v-40l26 6z" fill="#b3261e" />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + sobe}) scale(${(virado ? -1 : 1) * s} ${s}) rotate(${bal})`}>
      {/* mastros */}
      {[-90, 20, 120].map((mx, i) => <path key={mx} d={`M${mx} -20 L${mx} ${-330 + i * 40 - (i === 1 ? 60 : 0)}`} stroke="#4a3424" strokeWidth={i === 1 ? 10 : 8} />)}
      <path d="M150 -40 L260 -150" stroke="#4a3424" strokeWidth="6" />
      {velas > 0 && <g opacity={velas}>
        {vela(20, -370, 190, 150, 1)}{vela(20, -210, 170, 110, 1)}
        {vela(-90, -280, 140, 120, 1)}
        <path d="M120 -300 L120 -60 L210 -60Z" fill={noite ? "#9a958a" : "#f2ead6"} stroke="#c8bc9e" strokeWidth="2" />
      </g>}
      <path d="M20 -392 L20 -420 L58 -410 L20 -400" fill={bandeira} />
      {/* casco */}
      <path d="M-220 -70 L-200 -130 L-120 -120 L-110 -60 L120 -60 L140 -110 L230 -96 L200 -20 Q0 40 -190 -10Z" fill="#6a4a30" />
      <path d="M-200 -40 Q0 0 210 -50" stroke="#4a3220" strokeWidth="8" fill="none" />
      <path d="M-196 -100 L-120 -94 M140 -88 L222 -80" stroke="#8a6a46" strokeWidth="6" />
      {[-60, -10, 40, 90].map((px) => <rect key={px} x={px} y="-48" width="14" height="10" fill="#2a1e14" />)}
    </g>
  );
};
/** Navio negreiro em corte lateral: convés e porão com pessoas deitadas. */
export const NavioNegreiro: React.FC<{ t: number; corte?: number; luz?: number }> = ({ t, corte = 1, luz = 0.4 }) => {
  const sobe = Math.sin(t * 1.2) * 8, bal = Math.sin(t * 0.9) * 1.6;
  return (
    <g transform={`translate(960 ${600 + sobe}) rotate(${bal})`}>
      <path d="M-760 -80 L760 -80 L700 160 Q0 240 -700 160Z" fill="#4a3424" />
      <path d="M-740 -80 L740 -80 L740 -60 L-740 -60Z" fill="#6a4a30" />
      {corte > 0 && <g opacity={corte}>
        <path d="M-690 -40 L690 -40 L650 140 Q0 200 -650 140Z" fill="#1a120c" />
        {[0, 1].map((lin) => Array.from({ length: 22 }, (_, i) => {
          const px = -620 + i * 58, py = 10 + lin * 70;
          return <g key={`${lin}-${i}`} transform={`translate(${px} ${py})`}>
            <ellipse cx="0" cy="0" rx="26" ry="11" fill="#5a3a28" opacity={0.6 + 0.4 * luz} />
            <circle cx="-26" cy="-4" r="9" fill="#5a3a28" opacity={0.6 + 0.4 * luz} />
          </g>;
        }))}
        <path d="M-690 40 L690 40" stroke="#3a2a1e" strokeWidth="6" />
        <rect x="-60" y="-40" width="120" height="16" fill={`rgba(240,220,160,${0.15 + 0.3 * luz})`} />
      </g>}
      {[-400, 0, 400].map((mx) => <path key={mx} d={`M${mx} -80 L${mx} -520`} stroke="#3a2a1e" strokeWidth="12" />)}
      {[-400, 0, 400].map((mx) => <path key={"v" + mx} d={`M${mx - 120} -480 Q${mx} -490 ${mx + 120} -480 L${mx + 130} -260 Q${mx} -250 ${mx - 130} -260Z`} fill="#cfc4aa" opacity="0.9" />)}
    </g>
  );
};
export const Oceano: React.FC<{ t: number; y?: number; hora?: Hora; forte?: number; children?: React.ReactNode }> = ({ t, y = 760, hora = "dia", forte = 0, children }) => (
  <g>
    <Ceu id={"oc" + hora} hora={hora} />
    {hora !== "noite" && <Nuvens t={t} />}
    <Mar y={y} t={t} cor={hora === "noite" ? "#14243a" : hora === "tarde" ? "#4a6a80" : "#3f7898"} forte={forte} />
    {children}
  </g>
);

// ───────── terra ─────────
/** Praia do sul da Bahia em 1500, com mata e o Monte Pascoal ao fundo. */
export const PraiaBahia: React.FC<{ t: number; monte?: boolean; hora?: Hora; naus?: number; children?: React.ReactNode }> = ({ t, monte = true, hora = "dia", naus = 0, children }) => (
  <g>
    <Ceu id={"pb" + hora} hora={hora} />
    <Nuvens t={t} n={4} y={120} />
    {monte && <path d="M780 520 Q980 300 1200 520Z" fill="#5a7a5a" />}
    <path d="M-100 560 Q400 470 900 540 Q1400 470 2020 560 L2020 640 L-100 640Z" fill="#4a6a46" />
    <Mar y={600} t={t} cor="#3f8aa0" />
    {Array.from({ length: naus }, (_, i) => <Nau key={i} x={300 + i * 330} y={640} s={0.32 - (i % 2) * 0.04} t={t} />)}
    <path d="M-100 760 Q600 700 1200 740 Q1600 760 2020 720 L2020 1200 L-100 1200Z" fill="#e2cf9e" />
    <path d="M-100 760 Q600 700 1200 740 Q1600 760 2020 720" stroke="#f4f0e2" strokeWidth="8" fill="none" opacity="0.7" />
    <Palmeira x={1700} y={820} s={1.2} t={t} /><Palmeira x={1820} y={800} s={0.9} t={t + 1} /><Palmeira x={120} y={830} s={1.1} t={t + 2} />
    {children}
  </g>
);
/** Aldeia tupi: casas compridas cobertas de palha, paliçada e fogueira. */
export const Aldeia: React.FC<{ t: number; hora?: Hora; fogo?: boolean; vazia?: number }> = ({ t, hora = "dia", fogo = true, vazia = 0 }) => (
  <g>
    <Ceu id={"al" + hora} hora={hora} />
    <Mata t={t} base={620} escura={hora === "noite"} densa={0.8} />
    <rect x="-200" y="700" width={W + 400} height="500" fill={hora === "noite" ? "#3a3024" : "#b8a070"} />
    {[[180, 760, 520], [1150, 740, 560], [700, 690, 420]].map(([cx, by, l], i) => (
      <g key={i} opacity={1 - vazia * 0.5}>
        <path d={`M${cx} ${by} Q${cx} ${by - 190} ${cx + l / 2} ${by - 200} Q${cx + l} ${by - 190} ${cx + l} ${by}Z`} fill={hora === "noite" ? "#5a4a30" : "#c8a868"} />
        {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${cx + (l / 12) * k} ${by} Q${cx + (l / 12) * k + 10} ${by - 120} ${cx + l / 2} ${by - 196}`} stroke="#8a6a3a" strokeWidth="3" fill="none" opacity="0.5" />)}
        <path d={`M${cx + l / 2 - 26} ${by} L${cx + l / 2 - 26} ${by - 70} Q${cx + l / 2} ${by - 90} ${cx + l / 2 + 26} ${by - 70} L${cx + l / 2 + 26} ${by}Z`} fill="#2a1e12" />
      </g>
    ))}
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${-40 + i * 52} 1000 L${-40 + i * 52} ${900 - rnd(i) * 30} L${-30 + i * 52} ${880 - rnd(i) * 30} L${-20 + i * 52} ${900 - rnd(i) * 30} L${-20 + i * 52} 1000Z`} fill="#6a4a2a" opacity={i > 12 && i < 26 ? 0 : 0.9} />)}
    {fogo && <g><Chamas x={960} y={880} larg={90} alt={110} semente="ald" /><Fumaca x={960} y={780} escala={0.6} cor="#8a8070" semente="alf" n={6} /></g>}
  </g>
);
/** Abrigo de pedra da Serra da Capivara, com pinturas rupestres que aparecem (k de 0 a 1). */
export const PedraFurada: React.FC<{ t: number; pinturas?: number; perto?: boolean }> = ({ t, pinturas = 1, perto = false }) => (
  <g>
    <Ceu id="pf" hora="tarde" />
    <path d="M-200 1200 L-200 260 Q200 120 700 200 Q1100 100 1500 220 Q1800 160 2120 260 L2120 1200Z" fill="#c4704a" />
    <path d="M-200 420 Q600 360 2120 430" stroke="#a85a3a" strokeWidth="18" fill="none" opacity="0.6" />
    <path d="M-200 620 Q700 560 2120 640" stroke="#a85a3a" strokeWidth="14" fill="none" opacity="0.5" />
    {!perto && <ellipse cx="1500" cy="330" rx="90" ry="70" fill="#f0c89a" />}
    <path d="M-200 900 Q900 860 2120 900 L2120 1200 L-200 1200Z" fill="#8a6a40" />
    <g opacity={pinturas} stroke="#9a2a1a" fill="#9a2a1a" strokeLinecap="round" transform={perto ? "translate(-200 -60) scale(1.4)" : ""}>
      {/* caçada: veados e caçadores com lança */}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${380 + i * 120} ${560 + i * 10})`}><ellipse rx="34" ry="16" /><path d="M-20 10 L-24 40 M20 10 L24 40 M30 -6 L48 -30 M44 -30 L52 -44 M40 -32 L36 -46" strokeWidth="5" fill="none" /></g>)}
      {[0, 1].map((i) => <g key={i} transform={`translate(${780 + i * 70} ${560})`} strokeWidth="5" fill="none"><circle cy="-50" r="9" fill="#9a2a1a" /><path d="M0 -40 L0 0 L-14 36 M0 0 L14 36 M0 -30 L26 -20 M0 -28 L-24 -40" /><path d="M-30 -60 L40 10" /></g>)}
      {/* dança em roda */}
      {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${1060 + i * 48} ${640 + Math.sin(i) * 8})`} strokeWidth="5" fill="none"><circle cy="-46" r="8" fill="#9a2a1a" /><path d="M0 -38 L0 -6 L-12 24 M0 -6 L12 24 M-22 -30 L22 -30" /></g>)}
      {/* família */}
      <g transform="translate(1500 560)" strokeWidth="5" fill="none"><circle cy="-50" r="10" fill="#9a2a1a" /><path d="M0 -40 L0 0 L-14 36 M0 0 L14 36 M-20 -26 L20 -26" /><circle cx="50" cy="-30" r="7" fill="#9a2a1a" /><path d="M50 -24 L50 0 L42 22 M50 0 L58 22" /></g>
    </g>
  </g>
);
/** Sambaqui: morro de conchas na beira do mar, com corte mostrando camadas. */
export const Sambaqui: React.FC<{ t: number; cresce?: number; corte?: boolean }> = ({ t, cresce = 1, corte = false }) => {
  const h = 60 + 380 * cresce;
  return (
    <g>
      <Ceu id="sb" hora="dia" /><Nuvens t={t} n={3} />
      <Mar y={700} t={t} cor="#3f8aa0" />
      <path d="M-100 820 Q900 760 2020 800 L2020 1200 L-100 1200Z" fill="#d8c494" />
      <path d={`M520 860 Q760 ${860 - h} 960 ${860 - h - 10} Q1160 ${860 - h} 1400 860Z`} fill="#e8dcc4" />
      {Array.from({ length: 70 }, (_, i) => {
        const a = rnd(i) * Math.PI, rr = rnd(i + 7);
        const px = 960 + Math.cos(a) * 420 * rr, py = 860 - Math.sin(a) * h * rr * 0.95;
        return <ellipse key={i} cx={px} cy={py} rx="10" ry="6" fill={["#f4efe2", "#d8ccb4", "#c8b8a0"][i % 3]} transform={`rotate(${rnd(i + 3) * 180} ${px} ${py})`} />;
      })}
      {corte && <g>
        <path d={`M960 ${860 - h - 10} L1400 860 L960 860Z`} fill="#b8a888" />
        {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M960 ${860 - ((k + 1) * (h + 10)) / 9} L${960 + 440 * (1 - (k + 1) / 9)} ${860 - ((k + 1) * (h + 10)) / 9}`} stroke={k % 2 ? "#8a7a5a" : "#3a2a1e"} strokeWidth={k % 3 === 0 ? 6 : 3} />)}
      </g>}
    </g>
  );
};
/** Engenho de açúcar: casa-grande, capela, moenda, fornalha, canavial e senzala. */
export const Engenho: React.FC<{ t: number; hora?: Hora; fornalha?: number; foco?: "tudo" | "moenda" }> = ({ t, hora = "dia", fornalha = 1, foco = "tudo" }) => (
  <g>
    <Ceu id={"en" + hora} hora={hora} />
    {hora !== "noite" && <Nuvens t={t} n={3} />}
    <path d="M-200 600 Q600 520 1300 580 Q1700 540 2120 590 L2120 1200 L-200 1200Z" fill={hora === "noite" ? "#24301e" : "#7a9a4a"} />
    <Canavial y={720} t={t} n={80} />
    {/* casa-grande */}
    <g transform="translate(260 640)">
      <rect x="0" y="-170" width="440" height="170" fill={hora === "noite" ? "#8a8070" : "#f0e8d6"} />
      <path d="M-30 -170 L220 -260 L470 -170Z" fill="#a8553a" />
      <rect x="0" y="-60" width="440" height="60" fill="#00000010" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={30 + i * 70} y="-140" width="34" height="50" fill={hora === "noite" ? "#f2c86a" : "#3a5a7a"} />)}
      <rect x="196" y="-80" width="48" height="80" fill="#5a3a22" />
    </g>
    {/* capela */}
    <g transform="translate(800 640)"><rect x="0" y="-150" width="120" height="150" fill="#f4ece0" /><path d="M-10 -150 L60 -220 L130 -150Z" fill="#a8553a" /><path d="M60 -250 L60 -220 M48 -240 L72 -240" stroke="#5a4030" strokeWidth="6" /><path d="M44 0 L44 -60 Q60 -78 76 -60 L76 0Z" fill="#5a3a22" /></g>
    {/* moenda e fornalha */}
    <g transform="translate(1240 680)">
      <path d="M-40 0 L-40 -160 L340 -160 L340 0Z" fill="#c8b490" /><path d="M-70 -160 L150 -250 L370 -160Z" fill="#8a5a3a" />
      <circle cx="80" cy="-70" r="56" fill="#6a4a30" stroke="#4a3220" strokeWidth="8" />
      <g transform={`rotate(${t * 40} 80 -70)`}>{[0, 60, 120].map((a) => <path key={a} d="M24 -70 L136 -70" stroke="#4a3220" strokeWidth="10" transform={`rotate(${a} 80 -70)`} />)}</g>
      <rect x="220" y="-60" width="90" height="60" fill="#2a1a12" />
      {fornalha > 0 && <g opacity={fornalha}><Chamas x={265} y={0} larg={70} alt={50} semente="forn" /></g>}
      <rect x="300" y="-320" width="40" height="170" fill="#8a7a6a" />
      <Fumaca x={320} y={-330} escala={0.6} cor="#6a645c" semente="eng" n={6} />
    </g>
    {/* senzala */}
    <g transform="translate(-60 900)"><rect x="0" y="-90" width="640" height="90" fill="#a88a64" /><path d="M-20 -90 L660 -90 L640 -130 L0 -130Z" fill="#8a6a44" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={30 + i * 78} y="-60" width="30" height="60" fill="#3a2a1e" />)}</g>
  </g>
);
/** Quilombo dos Palmares: paliçada no alto da serra, casas de palha e roças. */
export const Palmares: React.FC<{ t: number; hora?: Hora; fogo?: number; cerco?: number }> = ({ t, hora = "dia", fogo = 0, cerco = 0 }) => (
  <g>
    <Ceu id={"pa" + hora} hora={hora} />
    <path d="M-200 900 Q300 380 900 300 Q1500 360 2120 820 L2120 1200 L-200 1200Z" fill={hora === "noite" ? "#1e2a1a" : "#4a7a3a"} />
    <path d="M200 700 Q900 520 1700 680" stroke="#3a6a2e" strokeWidth="40" fill="none" opacity="0.5" />
    {Array.from({ length: 9 }, (_, i) => {
      const cx = 560 + i * 90, cy = 420 + Math.abs(i - 4) * 18;
      return <g key={i}><path d={`M${cx - 40} ${cy} L${cx} ${cy - 60} L${cx + 40} ${cy}Z`} fill="#b8984a" /><rect x={cx - 32} y={cy} width="64" height="36" fill="#9a7a4a" /><rect x={cx - 8} y={cy + 10} width="16" height="26" fill="#3a2a1a" /></g>;
    })}
    {Array.from({ length: 34 }, (_, i) => {
      const a = Math.PI + (i / 33) * Math.PI, px = 960 + Math.cos(a) * 520, py = 520 - Math.sin(a) * -80;
      return <path key={i} d={`M${px - 8} ${py} L${px - 8} ${py - 70} L${px} ${py - 86} L${px + 8} ${py - 70} L${px + 8} ${py}Z`} fill="#6a4a2a" />;
    })}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${200 + i * 50} ${760 + (i % 3) * 30} l0 -40`} stroke="#7aa04a" strokeWidth="6" />)}
    {cerco > 0 && Array.from({ length: 24 }, (_, i) => <g key={i} opacity={cerco} transform={`translate(${-40 + i * 84} ${960 + (i % 2) * 30})`}><path d="M-12 0 L-12 -50 L12 -50 L12 0Z" fill="#3a2e24" /><circle cy="-62" r="12" fill="#3a2e24" /><path d="M8 -50 L30 -100" stroke="#2a2018" strokeWidth="4" /></g>)}
    {fogo > 0 && <g opacity={fogo}><Chamas x={760} y={440} larg={260} alt={150} semente="pal1" /><Chamas x={1160} y={450} larg={220} alt={140} semente="pal2" /><Fumaca x={960} y={300} escala={1.3} semente="pal" n={10} /></g>}
  </g>
);
/** Recife holandês: casas de empena escalonada, ponte de madeira e palácio de Nassau. */
export const Recife: React.FC<{ t: number; hora?: Hora; ponte?: number }> = ({ t, hora = "dia", ponte = 1 }) => (
  <g>
    <Ceu id={"re" + hora} hora={hora} /><Nuvens t={t} n={4} />
    <rect x="-200" y="640" width={W + 400} height="600" fill="#3f7a90" />
    <Mar y={700} t={t} cor="#3f7a90" espuma={false} />
    {Array.from({ length: 16 }, (_, i) => {
      const x0 = -40 + i * 126, h = 200 + rnd(i) * 80, c = ["#b8604a", "#d8c8a8", "#8a4a3a", "#e8dcc0", "#a87a5a"][i % 5];
      return <g key={i} transform={`translate(${x0} 640)`}>
        <path d={`M0 0 L0 ${-h} L14 ${-h} L14 ${-h - 16} L30 ${-h - 16} L30 ${-h - 32} L46 ${-h - 32} L46 ${-h - 50} L74 ${-h - 50} L74 ${-h - 32} L90 ${-h - 32} L90 ${-h - 16} L106 ${-h - 16} L106 ${-h} L120 ${-h} L120 0Z`} fill={c} />
        {[0.3, 0.55, 0.8].map((k) => [22, 72].map((jx) => <rect key={k + "-" + jx} x={jx} y={-h * k - 20} width="26" height="34" fill="#3a4a5a" />))}
      </g>;
    })}
    {ponte > 0 && <g opacity={ponte}><path d="M200 760 L1720 760 L1720 780 L200 780Z" fill="#6a4a30" />{Array.from({ length: 16 }, (_, i) => <rect key={i} x={220 + i * 96} y="780" width="14" height="120" fill="#5a3e28" />)}<path d="M200 740 L1720 740" stroke="#5a3e28" strokeWidth="5" /></g>}
    <Nau x={1700} y={860} s={0.4} t={t} cruz={false} bandeira="#e07a20" />
  </g>
);
/** Serra com morros (Guararapes, Minas, a serra do Mar). */
export const Serra: React.FC<{ t: number; hora?: Hora; cor?: string; rio?: boolean; ouro?: number }> = ({ t, hora = "dia", cor = "#5a7a4a", rio = false, ouro = 0 }) => (
  <g>
    <Ceu id={"se" + hora} hora={hora} /><Nuvens t={t} n={4} y={140} />
    {[0, 1, 2].map((k) => <path key={k} d={`M-200 ${720 + k * 80} ` + Array.from({ length: 9 }, (_, i) => `Q${i * 260 + 30} ${520 + k * 90 - rnd(i + k * 9) * 160} ${i * 260 + 130} ${700 + k * 80}`).join(" ") + ` L2200 1200 L-200 1200Z`} fill={[cor, "#4a6a3e", "#3e5a34"][k]} opacity={1 - k * 0.05} />)}
    {rio && <path d="M-100 1080 Q500 900 900 960 Q1300 1020 2020 900 L2020 1000 Q1300 1090 900 1040 Q500 990 -100 1200Z" fill="#5a8aa0" />}
    {rio && ouro > 0 && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={200 + i * 56} cy={980 + Math.sin(i) * 30} r={3 + rnd(i) * 3} fill="#f0c840" opacity={ouro * (0.5 + 0.5 * Math.sin(t * 6 + i))} />)}
  </g>
);
/** Vila Rica: ladeiras, casario branco com janelas coloridas e igreja barroca de duas torres. */
export const VilaRica: React.FC<{ t: number; hora?: Hora; forca?: number }> = ({ t, hora = "dia", forca = 0 }) => (
  <g>
    <Ceu id={"vr" + hora} hora={hora} /><Nuvens t={t} n={3} />
    <path d="M-200 700 Q500 420 1100 520 Q1600 460 2120 600 L2120 1200 L-200 1200Z" fill="#5a7a4a" />
    <Igreja x={1100} y={560} s={1} />
    {Array.from({ length: 22 }, (_, i) => {
      const x0 = -60 + i * 96, y0 = 760 + Math.sin(i * 0.7) * 60 + (i % 2) * 40, h = 110 + rnd(i) * 40;
      const jan = ["#2a5a8a", "#3a7a4a", "#8a3a2a", "#c8a040"][i % 4];
      return <g key={i}><rect x={x0} y={y0 - h} width="100" height={h} fill="#f4efe4" /><path d={`M${x0 - 8} ${y0 - h} L${x0 + 50} ${y0 - h - 34} L${x0 + 108} ${y0 - h}Z`} fill="#a8553a" />
        <rect x={x0 + 14} y={y0 - h + 24} width="22" height="30" fill={jan} /><rect x={x0 + 62} y={y0 - h + 24} width="22" height="30" fill={jan} /><rect x={x0 + 38} y={y0 - 44} width="24" height="44" fill={jan} /></g>;
    })}
    <path d="M-200 960 Q900 900 2120 980 L2120 1200 L-200 1200Z" fill="#8a7a6a" />
    {forca > 0 && <g opacity={forca}><path d="M860 960 L860 700 L1060 700 M1060 700 L1060 760" stroke="#3a2a1e" strokeWidth="16" fill="none" /><path d="M860 760 L920 700" stroke="#3a2a1e" strokeWidth="10" /></g>}
  </g>
);
export const Igreja: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#f6f0e4" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-180" y="-260" width="360" height="260" fill={cor} />
    <path d="M-120 -260 Q0 -380 120 -260Z" fill={cor} stroke="#c8a860" strokeWidth="6" />
    {[-1, 1].map((l) => <g key={l}><rect x={l * 190 - 40} y="-360" width="80" height="360" fill={cor} /><path d={`M${l * 190 - 46} -360 Q${l * 190} -440 ${l * 190 + 46} -360Z`} fill="#c8a860" /><rect x={l * 190 - 16} y="-320" width="32" height="44" fill="#3a2a1e" /></g>)}
    <path d="M0 -380 L0 -420 M-14 -404 L14 -404" stroke="#c8a860" strokeWidth="6" />
    <path d="M-50 0 L-50 -120 Q0 -170 50 -120 L50 0Z" fill="#5a3a22" />
    <circle cx="0" cy="-200" r="30" fill="#c8a860" opacity="0.8" />
    <path d="M-180 -262 L180 -262" stroke="#c8a860" strokeWidth="6" />
  </g>
);
/** Interior de igreja barroca toda dourada. */
export const IgrejaDourada: React.FC<{ t: number; luz?: number }> = ({ t, luz = 1 }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#2a1a10" />
    <path d="M560 1080 L560 300 Q960 60 1360 300 L1360 1080Z" fill="#c89a3a" opacity={0.5 + 0.5 * luz} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${600 + i * 120} 1080 L${600 + i * 120} 360 Q${660 + i * 120} 300 ${720 + i * 120} 360 L${720 + i * 120} 1080`} stroke="#f0c860" strokeWidth="6" fill="none" opacity="0.6" />)}
    <path d="M820 1080 L820 560 Q960 440 1100 560 L1100 1080Z" fill="#6a3a1e" />
    <circle cx="960" cy="420" r={60 + Math.sin(t * 2) * 4} fill="#f6dc8a" opacity="0.8" />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${200 + (i % 10) * 160} ${i < 10 ? 200 : 900} q20 -40 40 0 q20 40 40 0`} stroke="#d8a840" strokeWidth="8" fill="none" opacity="0.7" />)}
    {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={440 + (i % 2) * 940 + (i > 5 ? 60 : 0)} y={420 + Math.floor(i / 2) * 0} width="40" height="660" fill="#d8a840" opacity="0.7" /></g>)}
  </g>
);
/** Rio de Janeiro colonial: baía, Pão de Açúcar, casario e o cais. */
export const RioColonial: React.FC<{ t: number; hora?: Hora; naus?: number; casario?: number }> = ({ t, hora = "dia", naus = 0, casario = 1 }) => (
  <g>
    <Ceu id={"rj" + hora} hora={hora} /><Nuvens t={t} n={4} />
    <path d="M1180 640 Q1200 360 1300 330 Q1400 360 1390 640Z" fill="#4a5a4a" />
    <path d="M1420 640 Q1440 520 1500 510 Q1560 530 1570 640Z" fill="#4a5a4a" />
    <path d="M-200 600 Q200 420 600 500 Q900 400 1100 640Z" fill="#3e5e3e" />
    <path d="M200 480 Q260 380 300 360 Q320 380 330 460Z" fill="#2e4a30" />
    <rect x="-200" y="620" width={W + 400} height="300" fill="#3f7898" />
    <Mar y={640} t={t} cor="#3f7898" espuma={false} />
    {Array.from({ length: naus }, (_, i) => <Nau key={i} x={1300 + i * 220} y={760 + (i % 2) * 30} s={0.3} t={t} cruz={false} />)}
    <g opacity={casario}>{Array.from({ length: 20 }, (_, i) => {
      const x0 = -60 + i * 100, h = 90 + rnd(i + 3) * 70;
      return <g key={i}><rect x={x0} y={900 - h} width="104" height={h} fill={["#f4efe4", "#e8d8b8", "#f0e0c8"][i % 3]} /><path d={`M${x0 - 6} ${900 - h} L${x0 + 52} ${900 - h - 28} L${x0 + 110} ${900 - h}Z`} fill="#a8553a" />
        {[18, 64].map((jx) => <rect key={jx} x={x0 + jx} y={900 - h + 22} width="22" height="30" fill="#2a4a6a" />)}</g>;
    })}</g>
    <path d="M-200 900 L2120 900 L2120 1200 L-200 1200Z" fill="#b8a888" />
  </g>
);
/** Lisboa e o Tejo: casario em encosta, torre de Belém e o cais. */
export const Lisboa: React.FC<{ t: number; hora?: Hora; naus?: number; partida?: number }> = ({ t, hora = "dia", naus = 0, partida = 0 }) => (
  <g>
    <Ceu id={"lx" + hora} hora={hora} /><Nuvens t={t} n={3} />
    <path d="M-200 640 Q400 380 1000 460 Q1500 420 2120 560 L2120 700 L-200 700Z" fill="#8a9a6a" />
    {Array.from({ length: 30 }, (_, i) => {
      const x0 = -60 + i * 70, y0 = 640 - Math.sin((i / 30) * Math.PI) * 150, h = 50 + rnd(i) * 40;
      return <g key={i}><rect x={x0} y={y0 - h} width="66" height={h} fill={["#f4efe4", "#f0d8b8", "#e8e0d0"][i % 3]} /><path d={`M${x0 - 4} ${y0 - h} L${x0 + 33} ${y0 - h - 20} L${x0 + 70} ${y0 - h}Z`} fill="#b8603a" /></g>;
    })}
    <g transform="translate(1600 700)"><rect x="-40" y="-200" width="80" height="200" fill="#e8dcc0" /><rect x="-56" y="-120" width="112" height="120" fill="#e8dcc0" />{[-30, -10, 10, 30].map((mx) => <rect key={mx} x={mx - 6} y="-214" width="12" height="16" fill="#e8dcc0" />)}</g>
    <rect x="-200" y="680" width={W + 400} height="600" fill="#4a7a98" />
    <Mar y={700} t={t} cor="#4a7a98" />
    {Array.from({ length: naus }, (_, i) => <Nau key={i} x={200 + i * 250 + partida * 900} y={820 + (i % 3) * 40} s={0.34 - (i % 3) * 0.03} t={t} />)}
  </g>
);
/** Museu Nacional (Paço de São Cristóvão): palácio neoclássico de três andares, com torreões. */
export const Museu: React.FC<{ t: number; hora?: Hora; fogo?: number; ruina?: number; epoca?: 1810 | 2018; luzes?: number }> = ({ t, hora = "noite", fogo = 0, ruina = 0, epoca = 2018, luzes = 0 }) => {
  const parede = ruina > 0 ? "#6a6058" : epoca === 2018 ? "#e8dcc0" : "#f0e8d6";
  return (
    <g>
      <Ceu id={"mu" + hora + epoca} hora={hora} />
      {hora !== "noite" && <Nuvens t={t} n={3} />}
      <path d="M-200 820 L2120 820 L2120 1200 L-200 1200Z" fill={hora === "noite" ? "#1e2a1e" : "#6a8a4a"} />
      {[[-80, 0.8], [140, 1], [1780, 0.9], [1960, 0.7]].map(([px, s], i) => <Palmeira key={i} x={px} y={860} s={s * 1.1} t={t} cor={hora === "noite" ? "#1e3420" : "#3a6a3a"} />)}
      <g transform="translate(960 820)">
        {/* corpo central e alas */}
        <rect x="-720" y="-330" width="1440" height="330" fill={parede} />
        {[-1, 1].map((l) => <g key={l}><rect x={l * 560 - 110} y="-420" width="220" height="420" fill={parede} /><path d={`M${l * 560 - 120} -420 L${l * 560 + 120} -420 L${l * 560 + 100} -440 L${l * 560 - 100} -440Z`} fill={ruina > 0 ? "#3a3430" : "#c8b890"} /></g>)}
        <rect x="-200" y="-400" width="400" height="400" fill={parede} />
        <path d="M-220 -400 L0 -470 L220 -400Z" fill={ruina > 0 ? "#3a3430" : "#d8c8a0"} opacity={1 - ruina} />
        <path d="M-720 -330 L720 -330" stroke="#c8b890" strokeWidth="10" opacity={1 - ruina * 0.6} />
        {/* três andares de janelas */}
        {[0, 1, 2].map((r) => Array.from({ length: 22 }, (_, c) => {
          const jx = -690 + c * 64, jy = -300 + r * 100;
          const acesa = fogo > 0 ? rnd(c + r * 30) < fogo : rnd(c * 3 + r) < luzes;
          return <rect key={`${r}-${c}`} x={jx} y={jy} width="30" height="58" rx="2" fill={acesa ? (fogo > 0 ? "#ffb040" : "#f2d68a") : ruina > 0 ? "#1a1410" : "#4a5a6a"} />;
        }))}
        {ruina > 0 && Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-720 + i * 103} -330 L${-670 + i * 103} ${-330 - rnd(i) * 40} L${-617 + i * 103} -330Z`} fill="#3a3430" opacity={ruina} />)}
        <rect x="-60" y="-120" width="120" height="120" fill="#3a2a1e" />
        {fogo > 0 && <g opacity={Math.min(1, fogo * 1.6)}>
          {[-560, -300, -60, 200, 460].map((fx, i) => <Chamas key={fx} x={fx} y={-300 + (i % 2) * 40} larg={200 * fogo + 60} alt={260 * fogo + 60} semente={"mu" + i} />)}
          <Fumaca x={-200} y={-420} escala={2 * fogo + 0.4} semente="muf1" n={10} />
          <Fumaca x={300} y={-420} escala={2 * fogo + 0.4} semente="muf2" n={10} />
        </g>}
      </g>
      {fogo > 0 && <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#ff6a20" opacity={0.12 * fogo} />}
    </g>
  );
};
/** Salão de palácio: colunas, cortina vermelha, trono e janelas altas. */
export const Salao: React.FC<{ t: number; trono?: boolean; cor?: string }> = ({ t, trono = true, cor = "#e8dcc0" }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill={cor} />
    <rect x="-200" y="860" width={W + 400} height="400" fill="#8a5a3a" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-200 + i * 200} 860 L${-100 + i * 200} 1200`} stroke="#6a4a2a" strokeWidth="3" />)}
    {[240, 720, 1200, 1680].map((jx) => <g key={jx}><rect x={jx - 70} y="200" width="140" height="440" fill="#c8d8e0" /><path d={`M${jx - 70} 200 Q${jx} 130 ${jx + 70} 200`} fill="#c8d8e0" /><path d={`M${jx} 160 L${jx} 640 M${jx - 70} 400 L${jx + 70} 400`} stroke="#8a7a5a" strokeWidth="6" /></g>)}
    {[480, 960, 1440].map((cx) => <g key={cx}><rect x={cx - 30} y="120" width="60" height="740" fill="#f4ecd8" /><rect x={cx - 44} y="100" width="88" height="30" fill="#d8c8a0" /><rect x={cx - 44} y="840" width="88" height="30" fill="#d8c8a0" /></g>)}
    <path d={`M-200 -100 Q300 ${180 + Math.sin(t) * 6} 700 -100Z M2120 -100 Q1620 ${180 + Math.sin(t + 1) * 6} 1220 -100Z`} fill="#8a1a1a" />
    {trono && <g transform="translate(960 860)"><path d="M-120 0 L-120 -340 Q0 -420 120 -340 L120 0Z" fill="#9a1e1e" stroke="#d9b45a" strokeWidth="10" /><rect x="-150" y="-140" width="300" height="50" fill="#d9b45a" /><path d="M-30 -380 L-34 -420 L-14 -404 L0 -430 L14 -404 L34 -420 L30 -380Z" fill="#d9b45a" /></g>}
  </g>
);
/** Estrada de terra perto do riacho Ipiranga, com colina e capim. */
export const Ipiranga: React.FC<{ t: number; hora?: Hora; quadro?: boolean }> = ({ t, hora = "tarde", quadro = false }) => (
  <g>
    <Ceu id={"ip" + hora + (quadro ? "q" : "")} hora={hora} /><Nuvens t={t} n={4} y={140} />
    <path d="M-200 700 Q600 560 1200 640 Q1600 600 2120 680 L2120 1200 L-200 1200Z" fill={quadro ? "#7a8a4a" : "#9a9a5a"} />
    <path d="M-200 860 Q700 780 2120 820 L2120 1200 L-200 1200Z" fill={quadro ? "#5a6a3a" : "#8a8a4a"} />
    <path d="M300 1200 Q700 900 960 820 Q1200 760 1500 740 L1600 750 Q1240 800 1060 880 Q860 980 700 1200Z" fill="#c8a878" />
    <path d="M-200 980 Q300 940 600 1000 Q800 1040 1000 1200 L-200 1200Z" fill="#5a8aa0" opacity="0.8" />
    {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${rnd(i) * 2000 - 40} ${880 + rnd(i + 5) * 300} l${-6 + Math.sin(t * 2 + i) * 3} -26`} stroke="#6a7a3a" strokeWidth="3" />)}
    <Arvore x={1700} y={760} s={0.9} cor="#4a6a3a" t={t} /><Arvore x={200} y={740} s={0.7} cor="#4a6a3a" t={t} />
  </g>
);
/** Fundo de pergaminho velho (para mapas antigos e documentos). */
export const Pergaminho: React.FC<{ escuro?: boolean }> = ({ escuro }) => (
  <g>
    <defs><radialGradient id="perg" cx="50%" cy="50%" r="70%"><stop offset="0" stopColor={escuro ? "#5a4a34" : "#f0e2c0"} /><stop offset="1" stopColor={escuro ? "#2a2018" : "#c8a870"} /></radialGradient></defs>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="url(#perg)" />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={rnd(i + 1) * W} cy={rnd(i + 20) * H} r={30 + rnd(i + 30) * 90} fill="#8a6a3a" opacity="0.06" />)}
  </g>
);
/** Crânio (Luzia) visto de lado, em tom de osso. `quebrado` mostra o crânio em pedaços. */
export const Cranio: React.FC<{ x: number; y: number; s?: number; quebrado?: number; cinza?: number }> = ({ x, y, s = 1, quebrado = 0, cinza = 0 }) => {
  const c = cinza > 0 ? "#8a8278" : "#e8dcc0", q = quebrado * 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(${-q} ${-q * 0.6}) rotate(${-quebrado * 8})`}><path d="M-120 -10 Q-130 -150 0 -160 Q90 -160 110 -80 L20 -60 L-40 -20Z" fill={c} /></g>
      <g transform={`translate(${q} ${-q * 0.3}) rotate(${quebrado * 6})`}><path d="M110 -80 Q140 -20 120 40 L90 60 L20 -60Z" fill={c} /></g>
      <g transform={`translate(${q * 0.4} ${q}) rotate(${quebrado * 4})`}><path d="M-40 -20 L20 -60 L90 60 Q60 100 20 90 L-20 110 Q-60 100 -80 60 Q-120 40 -120 -10Z" fill={c} /></g>
      <ellipse cx="60" cy="0" rx="26" ry="22" fill="#3a2e24" opacity={1 - quebrado} />
      <path d="M100 40 L110 60 L96 60Z" fill="#3a2e24" opacity={1 - quebrado} />
      <path d="M20 90 L90 70 M30 96 L40 82 M50 92 L58 78 M70 86 L76 74" stroke="#a89a80" strokeWidth="4" opacity={1 - quebrado} />
      <path d="M-120 -10 Q-130 -150 0 -160 Q90 -160 110 -80" stroke="#c8b898" strokeWidth="4" fill="none" opacity="0.5" />
    </g>
  );
};
/** Urna funerária marajoara com desenhos geométricos. */
export const Urna: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.8 + 0.2 * k)})`} opacity={k}>
    <path d="M-110 0 Q-150 -120 -100 -220 Q-70 -270 -80 -300 L80 -300 Q70 -270 100 -220 Q150 -120 110 0Z" fill="#e8d4b0" />
    <path d="M-120 -140 L120 -140 M-110 -80 L110 -80 M-90 -230 L90 -230" stroke="#9a3a22" strokeWidth="8" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-100 + i * 36} -136 l18 -40 l18 40 M${-100 + i * 36} -84 l18 40 l18 -40`} stroke="#3a2a1e" strokeWidth="5" fill="none" />)}
    <g transform="translate(0 -190)"><circle cx="-24" cy="0" r="12" fill="none" stroke="#3a2a1e" strokeWidth="5" /><circle cx="24" cy="0" r="12" fill="none" stroke="#3a2a1e" strokeWidth="5" /><path d="M0 8 L0 30 M-14 36 L14 36" stroke="#9a3a22" strokeWidth="5" /></g>
  </g>
);
/** Bandeira do Império do Brasil (1822): fundo verde, losango amarelo, brasão simplificado. */
export const BandeiraImperio: React.FC<{ x: number; y: number; larg?: number; t: number; k?: number; brasao?: boolean }> = ({ x, y, larg = 600, t, k = 1, brasao = true }) => {
  const alt = larg * 0.7, o = (q: number) => Math.sin(t * 3 - q * 4) * 8 * q;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.9 + 0.1 * k})`} opacity={k}>
      <path d={`M0 ${o(0)} Q${larg / 2} ${o(0.5)} ${larg} ${o(1)} L${larg} ${alt + o(1)} Q${larg / 2} ${alt + o(0.5)} 0 ${alt}Z`} fill="#1e7a3a" />
      <path d={`M${larg * 0.08} ${alt / 2 + o(0.08)} L${larg / 2} ${alt * 0.08 + o(0.5)} L${larg * 0.92} ${alt / 2 + o(0.92)} L${larg / 2} ${alt * 0.92 + o(0.5)}Z`} fill="#f0c430" />
      {brasao && <g transform={`translate(${larg / 2} ${alt / 2 + o(0.5)}) scale(${larg / 600})`}>
        <path d="M-60 -50 L60 -50 L60 20 Q0 80 -60 20Z" fill="#1e7a3a" stroke="#d9b45a" strokeWidth="5" />
        <circle r="26" fill="#2a4a9a" /><path d="M-40 -60 L-44 -90 L-22 -76 L0 -100 L22 -76 L44 -90 L40 -60Z" fill="#d9b45a" />
        <path d="M-90 30 Q-100 -40 -70 -80 M90 30 Q100 -40 70 -80" stroke="#6a4a2a" strokeWidth="8" fill="none" />
      </g>}
    </g>
  );
};
/** Forca de madeira. */
export const Forca: React.FC<{ x: number; y: number; s?: number; corda?: boolean }> = ({ x, y, s = 1, corda = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-160 0 L-160 -460 L120 -460" stroke="#3a2a1e" strokeWidth="22" fill="none" strokeLinecap="square" />
    <path d="M-160 -380 L-80 -460" stroke="#3a2a1e" strokeWidth="14" />
    {corda && <path d="M100 -460 L100 -330 M86 -330 Q100 -300 114 -330" stroke="#a8946a" strokeWidth="6" fill="none" />}
    <rect x="-220" y="-10" width="420" height="40" fill="#5a4030" />
  </g>
);
