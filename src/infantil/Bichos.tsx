// Bichos e objetos do projeto infantil, no mesmo estilo chibi (cores chapadas, olhos de bolinha).
// Cada peça tem a origem no centro e recebe "t" (segundos) para se mexer sozinha. Nada de random.
import React from "react";

const S = Math.sin;
const Olhos: React.FC<{ dx: number; y: number; r?: number; piscar?: number }> = ({ dx, y, r = 9, piscar = 0 }) => (
  <>
    {[-dx, dx].map((x) => (
      <g key={x} transform={`translate(${x} ${y}) scale(1 ${Math.max(0.1, 1 - piscar)})`}>
        <ellipse rx={r} ry={r * 1.2} fill="#1a1a22" />
        <circle cx={r * 0.35} cy={-r * 0.4} r={r * 0.38} fill="#fff" />
      </g>
    ))}
  </>
);
const Sorriso: React.FC<{ y: number; l: number }> = ({ y, l }) => <path d={`M${-l} ${y} Q0 ${y + l * 0.9} ${l} ${y}`} stroke="#3a1018" strokeWidth={l * 0.28} fill="none" strokeLinecap="round" />;
const pisca = (t: number, k = 0) => { const c = (t * 1000 + k * 700) % 3300; return c < 140 ? 1 - Math.abs(c - 70) / 70 : 0; };

type P = { x: number; y: number; s?: number; t: number; virar?: boolean };
const G: React.FC<P & { children: React.ReactNode; rot?: number }> = ({ x, y, s = 1, virar, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(virar ? -1 : 1) * s} ${s})`}>{children}</g>
);

export const Sol: React.FC<P> = (p) => (
  <G {...p}>
    <g transform={`rotate(${p.t * 25})`}>
      {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-22 -150 L0 -215 L22 -150Z" fill="#ffb703" />)}
    </g>
    <circle r={140} fill="#ffd60a" />
    <ellipse cx={-70} cy={30} rx={22} ry={13} fill="#ff8a5c" opacity={0.6} /><ellipse cx={70} cy={30} rx={22} ry={13} fill="#ff8a5c" opacity={0.6} />
    <Olhos dx={45} y={-15} r={14} piscar={pisca(p.t)} />
    <Sorriso y={30} l={45} />
  </G>
);

export const Passarinho: React.FC<P & { cor?: string }> = ({ cor = "#4cc9f0", ...p }) => {
  const asa = S(p.t * 18) * 35;
  return (
    <G {...p} rot={S(p.t * 3) * 6}>
      <path d="M-70 0 L-110 -25 L-105 20Z" fill={cor} />
      <ellipse rx={75} ry={60} fill={cor} />
      <ellipse cx={10} cy={18} rx={42} ry={30} fill="#fff" opacity={0.7} />
      <path transform={`rotate(${-asa} -10 -10)`} d="M-10 -10 Q-60 -80 -70 -10Z" fill="#3a9fc4" />
      <path d="M70 -5 L105 8 L70 20Z" fill="#ffb703" />
      <Olhos dx={14} y={-18} r={8} piscar={pisca(p.t, 2)} />
    </G>
  );
};

export const Flor: React.FC<P & { cor?: string }> = ({ cor = "#ff4f9a", ...p }) => (
  <G {...p} rot={S(p.t * 2 + p.x) * 6}>
    <rect x={-6} y={0} width={12} height={150} fill="#2a9d4a" />
    <ellipse cx={30} cy={90} rx={34} ry={14} fill="#38b35a" transform="rotate(-25 30 90)" />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} transform={`rotate(${i * 60})`} cy={-45} rx={28} ry={42} fill={cor} />)}
    <circle r={32} fill="#ffd60a" />
    <Olhos dx={11} y={-4} r={5} />
    <Sorriso y={10} l={10} />
  </G>
);

export const Abelha: React.FC<P> = (p) => (
  <G {...p} rot={S(p.t * 4) * 10}>
    <g opacity={0.8}>
      <ellipse cx={-15} cy={-55} rx={28} ry={42} fill="#e0f7ff" transform={`rotate(${-20 + S(p.t * 40) * 15} -15 -30)`} />
      <ellipse cx={20} cy={-55} rx={28} ry={42} fill="#e0f7ff" transform={`rotate(${20 - S(p.t * 40) * 15} 20 -30)`} />
    </g>
    <ellipse rx={70} ry={50} fill="#ffd60a" />
    <rect x={-25} y={-50} width={18} height={100} fill="#1a1a22" /><rect x={10} y={-50} width={18} height={100} fill="#1a1a22" />
    <path d="M-70 0 L-95 0" stroke="#1a1a22" strokeWidth={8} strokeLinecap="round" />
    <circle cx={60} cy={-5} r={36} fill="#ffd60a" />
    <Olhos dx={12} y={-10} r={7} piscar={pisca(p.t, 1)} />
    <Sorriso y={8} l={10} />
    <path d="M60 -38 Q55 -70 40 -78 M70 -38 Q80 -70 95 -75" stroke="#1a1a22" strokeWidth={5} fill="none" />
  </G>
);

export const Estrela: React.FC<P & { cor?: string }> = ({ cor = "#ffd60a", ...p }) => (
  <G {...p} rot={S(p.t * 2 + p.x) * 12}>
    <path d="M0 -100 L29 -40 L95 -31 L47 15 L59 81 L0 50 L-59 81 L-47 15 L-95 -31 L-29 -40Z" fill={cor} stroke="#ffb703" strokeWidth={8} strokeLinejoin="round" />
    <Olhos dx={20} y={-5} r={8} piscar={pisca(p.t, 3)} />
    <Sorriso y={18} l={14} />
  </G>
);

export const Formiga: React.FC<P> = (p) => {
  const pe = S(p.t * 16) * 12;
  return (
    <G {...p}>
      {[-35, 0, 35].map((x, i) => <path key={x} d={`M${x} 20 L${x + (i % 2 ? pe : -pe)} 60`} stroke="#3a1f12" strokeWidth={7} strokeLinecap="round" />)}
      <ellipse cx={-55} cy={0} rx={40} ry={32} fill="#8b3a1f" />
      <ellipse cx={0} cy={5} rx={25} ry={22} fill="#8b3a1f" />
      <circle cx={50} cy={-10} r={38} fill="#a0482a" />
      <path d="M55 -45 Q60 -85 85 -90 M70 -40 Q90 -75 115 -72" stroke="#3a1f12" strokeWidth={5} fill="none" />
      <Olhos dx={12} y={-15} r={7} />
      <g transform="translate(50 0)"><Sorriso y={5} l={10} /></g>
    </G>
  );
};

export const Borboleta: React.FC<P & { cor?: string }> = ({ cor = "#ff70a6", ...p }) => {
  const b = 0.35 + 0.65 * Math.abs(S(p.t * 7));
  return (
    <G {...p} rot={S(p.t * 2) * 8}>
      <g transform={`scale(${b} 1)`}>
        <ellipse cx={-55} cy={-35} rx={55} ry={48} fill={cor} /><ellipse cx={55} cy={-35} rx={55} ry={48} fill={cor} />
        <ellipse cx={-40} cy={35} rx={38} ry={32} fill="#70d6ff" /><ellipse cx={40} cy={35} rx={38} ry={32} fill="#70d6ff" />
        <circle cx={-60} cy={-40} r={16} fill="#ffd60a" /><circle cx={60} cy={-40} r={16} fill="#ffd60a" />
      </g>
      <ellipse rx={14} ry={60} fill="#3a1f4a" />
      <circle cy={-62} r={22} fill="#3a1f4a" />
      <path d="M-6 -80 Q-20 -115 -35 -118 M6 -80 Q20 -115 35 -118" stroke="#3a1f4a" strokeWidth={5} fill="none" />
      <g transform="translate(0 -62)"><Olhos dx={8} y={-2} r={5} /></g>
    </G>
  );
};

export const Coelho: React.FC<P & { pulo?: number }> = ({ pulo = 0, ...p }) => (
  <G {...p}>
    <ellipse cy={10} rx={80 * (1 - pulo / 400)} ry={14} fill="rgba(0,0,0,0.25)" />
    <g transform={`translate(0 ${-pulo})`}>
      <ellipse cx={-35} cy={-250} rx={22} ry={70} fill="#fff" transform="rotate(-10 -35 -200)" /><ellipse cx={-35} cy={-250} rx={10} ry={50} fill="#ffb3c6" transform="rotate(-10 -35 -200)" />
      <ellipse cx={35} cy={-250} rx={22} ry={70} fill="#fff" transform="rotate(12 35 -200)" /><ellipse cx={35} cy={-250} rx={10} ry={50} fill="#ffb3c6" transform="rotate(12 35 -200)" />
      <ellipse cy={-55} rx={75} ry={60} fill="#fff" />
      <circle cx={-70} cy={-40} r={22} fill="#fff" />
      <circle cy={-150} r={75} fill="#fff" />
      <ellipse cx={-38} cy={-128} rx={14} ry={9} fill="#ffb3c6" /><ellipse cx={38} cy={-128} rx={14} ry={9} fill="#ffb3c6" />
      <Olhos dx={26} y={-160} r={10} piscar={pisca(p.t, 4)} />
      <ellipse cy={-138} rx={9} ry={6} fill="#ff6b7a" />
      <rect x={-10} y={-130} width={9} height={12} fill="#fff" stroke="#ddd" /><rect x={1} y={-130} width={9} height={12} fill="#fff" stroke="#ddd" />
      <ellipse cx={-30} cy={0} rx={28} ry={14} fill="#fff" /><ellipse cx={30} cy={0} rx={28} ry={14} fill="#fff" />
    </g>
  </G>
);

export const Pato: React.FC<P & { quack?: number }> = ({ quack = 0, ...p }) => (
  <G {...p} rot={S(p.t * 5) * 5}>
    <path d="M-85 -50 L-120 -80 L-95 -30Z" fill="#ffd60a" />
    <ellipse cy={-50} rx={95} ry={62} fill="#ffd60a" />
    <path d="M-30 -60 Q0 -10 40 -55Z" fill="#ffc300" />
    <circle cx={55} cy={-130} r={55} fill="#ffd60a" />
    <path d={`M95 -130 L150 ${-128 - quack * 18} L150 -122Z`} fill="#ff8c1a" />
    <path d={`M95 -122 L150 ${-118 + quack * 18} L95 -112Z`} fill="#ff7b00" />
    <Olhos dx={14} y={-145} r={8} piscar={pisca(p.t, 5)} />
    <g transform="translate(55 0)"><ellipse cx={-30} cy={-118} rx={10} ry={6} fill="#ff8a5c" opacity={0.6} /></g>
    <path d="M-25 10 L-25 25 M25 10 L25 25" stroke="#ff7b00" strokeWidth={8} />
    <ellipse cx={-25} cy={28} rx={20} ry={8} fill="#ff7b00" /><ellipse cx={25} cy={28} rx={20} ry={8} fill="#ff7b00" />
  </G>
);

export const Sapo: React.FC<P & { papo?: number }> = ({ papo = 0, ...p }) => (
  <G {...p}>
    <ellipse cy={-60} rx={110} ry={70} fill="#52b788" />
    <ellipse cy={-30} rx={70 + papo * 20} ry={30 + papo * 25} fill="#b7e4c7" />
    <circle cx={-55} cy={-125} r={38} fill="#52b788" /><circle cx={55} cy={-125} r={38} fill="#52b788" />
    <circle cx={-55} cy={-128} r={24} fill="#fff" /><circle cx={55} cy={-128} r={24} fill="#fff" />
    <Olhos dx={55} y={-128} r={11} piscar={pisca(p.t, 6)} />
    <path d="M-60 -70 Q0 -35 60 -70" stroke="#1b4332" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={-80} cy={5} rx={40} ry={14} fill="#40916c" /><ellipse cx={80} cy={5} rx={40} ry={14} fill="#40916c" />
  </G>
);

export const Lagoa: React.FC<{ x: number; y: number; t: number; w?: number }> = ({ x, y, t, w = 700 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={w / 2} ry={w * 0.13} fill="#48cae4" />
    <ellipse rx={w * 0.4} ry={w * 0.09} fill="#90e0ef" opacity={0.6} />
    {[0, 1, 2].map((i) => { const k = ((t * 0.6 + i / 3) % 1); return <ellipse key={i} rx={40 + k * 200} ry={(40 + k * 200) * 0.25} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - k} />; })}
    <ellipse cx={-w * 0.3} cy={-10} rx={70} ry={20} fill="#2d6a4f" /><ellipse cx={w * 0.28} cy={8} rx={60} ry={18} fill="#2d6a4f" />
  </g>
);

export const Castelo: React.FC<P> = (p) => (
  <G {...p}>
    {[-170, 170].map((x) => (
      <g key={x}>
        <rect x={x - 60} y={-380} width={120} height={380} fill="#ff8fab" />
        <path d={`M${x - 75} -380 L${x} -500 L${x + 75} -380Z`} fill="#8338ec" />
        <path d={`M${x} -500 L${x} -560 L${x + 45} -545 L${x} -530`} fill="#ffd60a" stroke="#ffd60a" strokeWidth={4} transform={`skewY(${S(p.t * 4) * 6})`} />
        <rect x={x - 20} y={-300} width={40} height={55} rx={20} fill="#3a1f4a" />
      </g>
    ))}
    <rect x={-120} y={-280} width={240} height={280} fill="#ffb3c6" />
    {[-100, -40, 20, 80].map((x) => <rect key={x} x={x} y={-310} width={34} height={34} fill="#ffb3c6" />)}
    <path d="M-55 0 L-55 -110 Q0 -170 55 -110 L55 0Z" fill="#6a1fb0" />
    <circle cx={0} cy={-200} r={30} fill="#ffd60a" />
  </G>
);

export const Foguete: React.FC<P & { fogo?: number }> = ({ fogo = 1, ...p }) => (
  <G {...p} rot={S(p.t * 6) * 2}>
    <path d={`M-40 150 Q0 ${230 + S(p.t * 30) * 25 * fogo} 40 150Z`} fill="#ff7b00" opacity={fogo} />
    <path d={`M-22 150 Q0 ${195 + S(p.t * 37) * 15 * fogo} 22 150Z`} fill="#ffd60a" opacity={fogo} />
    <path d="M-60 60 L-120 160 L-55 140Z" fill="#e63946" /><path d="M60 60 L120 160 L55 140Z" fill="#e63946" />
    <path d="M0 -220 Q85 -110 70 150 L-70 150 Q-85 -110 0 -220Z" fill="#f1f1f1" />
    <path d="M0 -220 Q45 -170 58 -120 L-58 -120 Q-45 -170 0 -220Z" fill="#e63946" />
    <circle cy={-20} r={42} fill="#4cc9f0" stroke="#adb5bd" strokeWidth={12} />
    <circle cx={12} cy={-32} r={10} fill="#fff" opacity={0.8} />
  </G>
);

export const Lua: React.FC<P> = (p) => (
  <G {...p}>
    <circle r={170} fill="#fff3b0" />
    {[[-60, -60, 30], [70, 40, 22], [-30, 90, 18], [90, -70, 14]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffe17a" />)}
    <Olhos dx={50} y={-10} r={13} piscar={pisca(p.t, 7)} />
    <Sorriso y={40} l={42} />
  </G>
);

export const NuvemChuva: React.FC<P & { chuva?: boolean; cor?: string }> = ({ chuva = true, cor = "#cfd8e3", ...p }) => (
  <G {...p}>
    {chuva && Array.from({ length: 14 }, (_, i) => {
      const x = -190 + i * 29, y = 60 + ((p.t * 600 + i * 83) % 500);
      return <path key={i} d={`M${x} ${y} q-10 22 0 30 q10 -8 0 -30Z`} fill="#4cc9f0" />;
    })}
    <g fill={cor}>
      <circle cx={-120} cy={0} r={80} /><circle cx={0} cy={-50} r={110} /><circle cx={125} cy={0} r={85} />
      <rect x={-200} y={0} width={410} height={75} rx={37} />
    </g>
    <Olhos dx={35} y={0} r={11} piscar={pisca(p.t, 8)} />
    <Sorriso y={30} l={22} />
  </G>
);

export const GuardaChuva: React.FC<P & { cor?: string }> = ({ cor = "#ffd60a", ...p }) => (
  <G {...p}>
    <path d="M0 -10 L0 200 Q0 235 -30 225" stroke="#3a1f12" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-200 0 Q-200 -170 0 -175 Q200 -170 200 0 Q167 -30 133 0 Q100 -30 67 0 Q33 -30 0 0 Q-33 -30 -67 0 Q-100 -30 -133 0 Q-167 -30 -200 0Z" fill={cor} />
    <path d="M-67 0 Q-60 -150 0 -175 Q60 -150 67 0" fill="#ff4f9a" opacity={0.85} />
  </G>
);

export const Poca: React.FC<{ x: number; y: number; t: number; splash?: number; w?: number }> = ({ x, y, t, splash = 0, w = 420 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={w / 2} ry={w * 0.12} fill="#4cc9f0" />
    <ellipse cx={-30} rx={w * 0.3} ry={w * 0.06} fill="#90e0ef" />
    {splash > 0 && [-1, -0.5, 0.5, 1].map((k, i) => <circle key={i} cx={k * 120 * splash} cy={-140 * splash * (1 - splash) * 4 * (0.6 + Math.abs(k) * 0.3)} r={16 * (1 - splash * 0.5)} fill="#4cc9f0" />)}
  </g>
);

export const ArcoIris: React.FC<{ x: number; y: number; r?: number; mostra?: number }> = ({ x, y, r = 700, mostra = 1 }) => {
  const cores = ["#ff595e", "#ff924c", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93"];
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id="arcoMostra"><rect x={-r - 60} y={-r - 60} width={(2 * r + 120) * mostra} height={r + 60} /></clipPath></defs>
      <g clipPath="url(#arcoMostra)">
        {cores.map((c, i) => <path key={c} d={`M${-r + i * 45} 0 A${r - i * 45} ${r - i * 45} 0 0 1 ${r - i * 45} 0`} stroke={c} strokeWidth={46} fill="none" />)}
      </g>
    </g>
  );
};

export const Tenis: React.FC<P & { cor?: string }> = ({ cor = "#ff4f9a", ...p }) => (
  <G {...p} rot={S(p.t * 3) * 6}>
    <path d="M-150 0 L-150 -90 Q-150 -120 -110 -120 L-40 -120 Q0 -60 80 -50 Q160 -40 160 0Z" fill={cor} />
    <rect x={-160} y={-5} width={330} height={36} rx={18} fill="#fff" />
    {[-80, -50, -20].map((x) => <path key={x} d={`M${x} -110 L${x + 25} -80`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}
    <path d="M40 -45 Q80 -70 120 -40" stroke="#ffd60a" strokeWidth={14} fill="none" strokeLinecap="round" />
  </G>
);

export const Coracao: React.FC<P & { cor?: string }> = ({ cor = "#ff4f6d", ...p }) => {
  const bate = 1 + 0.08 * Math.max(0, S(p.t * 8));
  return (
    <G {...p} s={(p.s ?? 1) * bate}>
      <path d="M0 80 C-140 -10 -110 -130 -40 -120 C-15 -116 0 -95 0 -80 C0 -95 15 -116 40 -120 C110 -130 140 -10 0 80Z" fill={cor} />
      <Olhos dx={28} y={-45} r={9} />
      <Sorriso y={-15} l={18} />
    </G>
  );
};

export const Brinquedo: React.FC<P> = (p) => (
  // bloco de montar + bola, para a cena "castelo de brinquedo"
  <G {...p}>
    <rect x={-60} y={-120} width={120} height={120} rx={14} fill="#3a86ff" />
    <text x={0} y={-38} textAnchor="middle" fontSize={80} fontWeight={700} fill="#fff" fontFamily="sans-serif">A</text>
    <circle cx={150} cy={-60} r={60} fill="#ff006e" /><path d="M90 -60 Q150 -20 210 -60" stroke="#ffd60a" strokeWidth={14} fill="none" />
  </G>
);
