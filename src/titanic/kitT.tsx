// Kit do vídeo "Titanic": navio de perfil, outros navios, iceberg, botes, foguetes, céu e mar da noite.
import React from "react";
import { random } from "remotion";
import { W, H } from "../roma2d/kit16";

export const CORT = {
  casco: "#17171b", antiincrustante: "#7a2620", branco: "#ecebe4", brancoSombra: "#c9c8c0", chamine: "#d08a3a", topo: "#141414",
  ouro: "#d9b45a", luz: "#f6d27a", marNoite: "#0c1622", ceuNoite: "#070c16", gelo: "#e8f2f6", geloSombra: "#a9c4d2", papel: "#efe6d2", tinta: "#2a2118",
};

/** O Titanic de perfil, proa para a direita. Origem no meio da linha d'água; comprimento 2000. */
export const Titanic: React.FC<{
  x: number; y: number; s?: number; t?: number; luzes?: number; fumaca?: number; botes?: number; submerso?: boolean; metade?: "proa" | "popa";
  chamines?: number; noite?: boolean; virado?: boolean; soLuzes?: boolean; soCasco?: boolean;
}> = (props) => {
  const { x, y, s = 1, t = 0, luzes = 0, fumaca = 0, botes = 16, submerso = false, metade, chamines = 4, noite = false, virado = false, soLuzes = false, soCasco = false } = props;
  if (noite && luzes > 0 && !soLuzes) return <><Titanic {...props} luzes={0} /><Titanic {...props} noite={false} soLuzes /></>;
  const FUN = [-380, -120, 140, 400];
  const corte = metade === "proa" ? "M-60 -600 L1100 -600 L1100 200 L80 200 L20 0 L-40 -150Z" : metade === "popa" ? "M-1100 -600 L-60 -600 L-40 -150 L20 0 L80 200 L-1100 200Z" : undefined;
  const id = `tt${metade ?? "i"}`;
  const janelas = (y0: number, x0: number, x1: number, passo: number, r: number, sem: string) =>
    Array.from({ length: Math.floor((x1 - x0) / passo) }, (_, i) => {
      const xx = x0 + i * passo;
      const acesa = luzes > 0 && random(`${sem}${i}`) < 0.55 + 0.45 * luzes;
      return <circle key={i} cx={xx} cy={y0} r={r} fill={acesa ? CORT.luz : noite ? "#2a2c30" : "#3a3c40"} opacity={acesa ? 0.6 + 0.4 * luzes : 1} />;
    });
  if (soLuzes) {
    const acesas = (y0: number, x0: number, x1: number, passo: number, r: number, sem: string) =>
      Array.from({ length: Math.floor((x1 - x0) / passo) }, (_, i) => random(`${sem}${i}`) < 0.55 + 0.45 * luzes ? <circle key={sem + i} cx={x0 + i * passo} cy={y0} r={r} fill={CORT.luz} /> : null);
    const ret = (y0: number, sem: string, lim: number) => Array.from({ length: 46 }, (_, i) => random(`${sem}${i}`) < lim + (1 - lim) * luzes ? <rect key={sem + i} x={-740 + i * 30} y={y0} width="18" height="14" fill={CORT.luz} /> : null);
    return (
      <g transform={`translate(${x} ${y}) scale(${(virado ? -1 : 1) * s} ${s})`} opacity={luzes}>
        {corte && <defs><clipPath id={id + "L"}><path d={corte} /></clipPath></defs>}
        <g clipPath={corte ? `url(#${id}L)` : undefined}>
          <g opacity="0.35" style={{ filter: "blur(6px)" }}>{ret(-160, "s", 0.7)}{ret(-194, "a", 0.6)}{acesas(-96, -900, 920, 22, 6, "p1")}{acesas(-66, -880, 930, 22, 6, "p2")}</g>
          {ret(-160, "s", 0.7)}{ret(-194, "a", 0.6)}{acesas(-96, -900, 920, 22, 4, "p1")}{acesas(-66, -880, 930, 22, 4, "p2")}{acesas(-36, -840, 900, 26, 3.5, "p3")}
          <circle cx="688" cy="-470" r="6" fill="#fff6dc" /><circle cx="-732" cy="-452" r="5" fill="#fff6dc" />
        </g>
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${(virado ? -1 : 1) * s} ${s})`} style={noite ? { filter: "brightness(0.62) saturate(0.8)" } : undefined}>
      {corte && <defs><clipPath id={id}><path d={corte} /></clipPath></defs>}
      <g clipPath={corte ? `url(#${id})` : undefined}>
        {/* fumaça das chaminés (as três primeiras; a quarta era ventilação) */}
        {fumaca > 0 && FUN.slice(1).map((fx, k) => Array.from({ length: 7 }, (_, i) => {
          const fase = (t * 0.35 + i / 7 + k * 0.13) % 1;
          return <circle key={`${k}${i}`} cx={fx - 30 - fase * 520} cy={-420 - fase * 120} r={26 + fase * 70} fill={noite ? "#3a3e46" : "#55524c"} opacity={(1 - fase) * 0.4 * fumaca} />;
        }))}
        {!soCasco && <>{/* mastros e antena */}
        <path d="M700 -150 L688 -480 M-720 -150 L-732 -460" stroke="#6a5a44" strokeWidth="9" />
        <path d="M688 -470 L-732 -452" stroke="#3a3a3a" strokeWidth="1.5" opacity="0.7" />
        <path d="M688 -470 L1000 -178 M-732 -452 L-1000 -152" stroke="#3a3a3a" strokeWidth="1.5" opacity="0.6" />
        <rect x="678" y="-345" width="22" height="18" rx="3" fill="#6a5a44" />{/* cesto da gávea */}
        {/* chaminés */}
        {FUN.slice(4 - chamines).map((fx) => (
          <g key={fx}>
            <path d={`M${fx - 36} -222 L${fx + 36} -222 L${fx + 18} -410 L${fx - 54} -410Z`} fill={CORT.chamine} />
            <path d={`M${fx - 50} -372 L${fx + 22} -372 L${fx + 18} -410 L${fx - 54} -410Z`} fill={CORT.topo} />
            <path d={`M${fx + 18} -222 L${fx + 36} -222 L${fx + 18} -372 L${fx + 4} -372Z`} fill="#00000022" />
            <path d={`M${fx - 40} -300 L${fx - 120} -222 M${fx + 10} -300 L${fx + 90} -222`} stroke="#3a3a3a" strokeWidth="1.2" opacity="0.5" />
          </g>
        ))}
        {/* superestrutura */}
        <path d="M-600 -200 L600 -200 L600 -224 L-600 -224Z" fill={CORT.branco} />
        <path d="M560 -224 L645 -224 L645 -206 L560 -206Z" fill={CORT.branco} />{/* ponte */}
        <path d="M-760 -138 L640 -138 L640 -202 L-760 -202Z" fill={CORT.branco} />
        <path d="M-760 -202 L640 -202" stroke="#9a9890" strokeWidth="3" />
        <path d="M-760 -168 L640 -168" stroke={CORT.brancoSombra} strokeWidth="2" />
        {/* janelas da superestrutura */}
        {Array.from({ length: 46 }, (_, i) => {
          const xx = -740 + i * 30; const acesa = luzes > 0 && random(`s${i}`) < 0.7 + 0.3 * luzes;
          return <rect key={i} x={xx} y="-160" width="18" height="14" fill={acesa ? CORT.luz : "#4a4c50"} opacity={acesa ? 0.65 + 0.35 * luzes : 0.8} />;
        })}
        {Array.from({ length: 46 }, (_, i) => {
          const xx = -740 + i * 30; const acesa = luzes > 0 && random(`a${i}`) < 0.6 + 0.4 * luzes;
          return <rect key={i} x={xx} y="-194" width="18" height="14" fill={acesa ? CORT.luz : "#4a4c50"} opacity={acesa ? 0.6 + 0.4 * luzes : 0.7} />;
        })}
        {/* botes salva-vidas no convés (8 à frente, 8 atrás, vistos de um lado) */}
        {[...[470, 510, 550, 590].slice(0, Math.max(0, Math.min(4, botes - 12))), ...[-560, -510, -460, -410].slice(0, Math.max(0, Math.min(4, Math.ceil(botes / 4))))].map((bx, i) => (
          <g key={i}><path d={`M${bx - 18} -236 L${bx + 18} -236 L${bx + 14} -226 L${bx - 14} -226Z`} fill="#f4f2ea" stroke="#8a8880" strokeWidth="1" />
            <path d={`M${bx - 16} -238 L${bx - 16} -250 M${bx + 16} -238 L${bx + 16} -250`} stroke="#5a5a5a" strokeWidth="2" /></g>
        ))}
        </>}
        {/* casco */}
        <path d="M-1000 -152 Q-200 -128 760 -150 L760 -166 Q900 -170 1000 -180 L986 0 L-955 0 Q-992 -60 -1000 -152Z" fill={CORT.casco} />
        <path d="M-996 -146 Q-200 -122 760 -144 L760 -160 Q900 -164 994 -172" stroke={CORT.ouro} strokeWidth="3" fill="none" />
        {submerso && <path d="M-955 0 L986 0 L980 70 Q0 82 -900 66Z" fill={CORT.antiincrustante} />}
        {janelas(-96, -900, 920, 22, 4, "p1")}
        {janelas(-66, -880, 930, 22, 4, "p2")}
        {janelas(-36, -840, 900, 26, 3.5, "p3")}
        <text x="880" y="-118" fontSize="15" fontFamily="serif" fill={CORT.ouro} opacity="0.9" textAnchor="middle">TITANIC</text>
      </g>
    </g>
  );
};

/** Navio de uma chaminé (Carpathia, Californian, New York). Proa para a direita, comprimento 1000. */
export const NavioUm: React.FC<{ x: number; y: number; s?: number; t?: number; chamine?: string; topo?: string; luzes?: number; fumaca?: number; noite?: boolean; virado?: boolean }> = ({ x, y, s = 1, t = 0, chamine = "#c8452a", topo = "#141414", luzes = 0, fumaca = 0, noite = false, virado = false }) => (
  <g transform={`translate(${x} ${y}) scale(${(virado ? -1 : 1) * s} ${s})`} style={noite ? { filter: "brightness(0.62) saturate(0.8)" } : undefined}>
    {fumaca > 0 && Array.from({ length: 7 }, (_, i) => { const f = (t * 0.4 + i / 7) % 1; return <circle key={i} cx={-30 - f * 420} cy={-300 - f * 90} r={22 + f * 60} fill="#4a4844" opacity={(1 - f) * 0.4 * fumaca} />; })}
    <path d="M340 -110 L330 -360 M-380 -100 L-390 -330" stroke="#5a4a3a" strokeWidth="7" />
    <path d="M-40 -160 L40 -160 L26 -300 L-60 -300Z" fill={chamine} /><path d="M-56 -268 L28 -268 L26 -300 L-60 -300Z" fill={topo} />
    <path d="M-260 -100 L260 -100 L260 -160 L-260 -160Z" fill={CORT.branco} />
    <path d="M180 -160 L250 -160 L250 -178 L180 -178Z" fill={CORT.branco} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-246 + i * 31} y="-140" width="14" height="12" fill={luzes > 0 && random(`n${i}`) < 0.7 ? CORT.luz : "#4a4c50"} />)}
    <path d="M-500 -110 Q0 -92 400 -108 L400 -120 Q460 -122 500 -130 L490 0 L-470 0 Q-496 -40 -500 -110Z" fill={CORT.casco} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-440 + i * 30} cy="-60" r="3.5" fill={luzes > 0 && random(`m${i}`) < 0.6 ? CORT.luz : "#33353a"} />)}
    {luzes > 0 && noite && <><circle cx="330" cy="-330" r="6" fill={CORT.luz} /><circle cx="-390" cy="-300" r="5" fill={CORT.luz} opacity="0.8" /></>}
  </g>
);

/** Iceberg. Origem na linha d'água. `fundo` mostra a parte submersa (cerca de 7/8 do gelo). */
export const Iceberg: React.FC<{ x: number; y: number; s?: number; noite?: boolean; fundo?: boolean; forma?: number }> = ({ x, y, s = 1, noite = false, fundo = false, forma = 0 }) => {
  const topo = forma === 1
    ? "M-260 0 L-200 -90 L-150 -110 L-110 -230 L-40 -300 L10 -250 L60 -280 L120 -160 L200 -120 L260 0Z"
    : "M-300 0 L-230 -70 L-170 -90 L-120 -200 L-60 -240 L-10 -330 L40 -260 L110 -230 L160 -130 L240 -80 L300 0Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fundo && <path d="M-300 0 L300 0 L420 160 L360 420 L120 620 L-180 600 L-400 380 L-420 140Z" fill={noite ? "#1a3448" : "#7fb0c8"} opacity="0.55" />}
      <path d={topo} fill={noite ? "#4a5a68" : CORT.gelo} />
      <path d="M-60 -240 L-10 -330 L40 -260 L10 -120 L-40 0 L-120 0Z" fill={noite ? "#2c3a46" : CORT.geloSombra} opacity="0.8" />
      <path d="M-230 -70 L-170 -90 L-150 -20 L-200 0Z M160 -130 L240 -80 L300 0 L220 0Z" fill={noite ? "#2c3a46" : CORT.geloSombra} opacity="0.6" />
    </g>
  );
};

/** Céu sem lua, com estrelas que cintilam. */
export const CeuNoite: React.FC<{ t: number; n?: number; ate?: number }> = ({ t, n = 160, ate = H }) => (
  <g>
    <defs><linearGradient id="ceuN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03060d" /><stop offset="1" stopColor="#0d1a2c" /></linearGradient></defs>
    <rect x={-600} y={-600} width={W + 1200} height={ate + 600} fill="url(#ceuN)" />
    {Array.from({ length: n }, (_, i) => {
      const r = random(`e${i}`), tw = 0.55 + 0.45 * Math.sin(t * (1 + r * 2) + i);
      return <circle key={i} cx={-500 + random(`ex${i}`) * (W + 1000)} cy={-500 + random(`ey${i}`) * (ate + 450)} r={0.8 + r * 1.8} fill="#eef2ff" opacity={tw * (0.4 + r * 0.6)} />;
    })}
  </g>
);

/** Mar parado da noite: espelho escuro com reflexo das estrelas. */
export const MarNoite: React.FC<{ y: number; t: number; cor?: string }> = ({ y, t, cor = CORT.marNoite }) => (
  <g>
    <rect x={-600} y={y} width={W + 1200} height={H + 900 - y} fill={cor} />
    {Array.from({ length: 26 }, (_, i) => {
      const yy = y + 8 + i * i * 2.2, xx = ((random(`mr${i}`) * W * 1.5 + t * (6 + i)) % (W + 600)) - 300;
      return <path key={i} d={`M${xx} ${yy} L${xx + 60 + i * 6} ${yy}`} stroke="#9fb6d0" strokeWidth={1 + i * 0.08} opacity={0.12 + 0.05 * Math.sin(t + i)} />;
    })}
  </g>
);

/** Bote salva-vidas visto de lado, com `n` pessoas e remadas. Comprimento ~300. */
export const Bote: React.FC<{ x: number; y: number; s?: number; t: number; n?: number; rema?: boolean; lotado?: number; noite?: boolean; lanterna?: boolean; virado?: boolean; capota?: boolean }> = ({ x, y, s = 1, t, n = 8, rema = true, noite = true, lanterna = false, virado = false, capota = false }) => {
  const bal = Math.sin(t * 1.3) * 2;
  if (capota) return (
    <g transform={`translate(${x} ${y + bal}) scale(${s})`}>
      <path d="M-150 -10 Q0 -40 150 -10 L140 6 L-140 6Z" fill={noite ? "#9a9890" : "#e8e4d8"} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + bal}) rotate(${Math.sin(t * 0.9) * 1.5}) scale(${(virado ? -1 : 1) * s} ${s})`}>
      {Array.from({ length: n }, (_, i) => {
        const px = -120 + (i + 0.5) * (240 / n), fase = Math.sin(t * 2.2 + i * 0.3);
        return (
          <g key={i} transform={`translate(${px} -36)`}>
            <path d="M-11 0 L11 0 L9 -34 L-9 -34Z" fill={["#3a3530", "#5a4636", "#2e3440", "#6a5a48", "#4a3a44"][i % 5]} />
            <circle cx="0" cy="-44" r="10" fill={noite ? "#b08a6a" : "#e6b893"} />
            {i % 3 === 1 && <path d="M-11 -50 Q0 -62 11 -50Z" fill="#2a2420" />}
            {rema && i % 2 === 0 && <path d={`M4 -18 L${34 + fase * 22} 40`} stroke="#8a6a44" strokeWidth="4" />}
          </g>
        );
      })}
      <path d="M-150 -40 L150 -40 Q160 -36 156 -26 L132 6 Q0 16 -132 6 L-156 -26 Q-160 -36 -150 -40Z" fill={noite ? "#bdb9ae" : "#f4f2ea"} />
      <path d="M-150 -34 L150 -34" stroke="#8a8478" strokeWidth="3" />
      {lanterna && <g><path d="M120 -40 L120 -70" stroke="#5a4a3a" strokeWidth="3" /><circle cx="120" cy="-74" r="7" fill={CORT.luz} /><circle cx="120" cy="-74" r="26" fill={CORT.luz} opacity="0.18" /></g>}
    </g>
  );
};

/** Foguete de socorro branco: sobe e estoura em estrelas brancas. */
export const Foguete: React.FC<{ x: number; y0: number; y1: number; t: number; em: number }> = ({ x, y0, y1, t, em }) => {
  const d = t - em; if (d < 0 || d > 3.2) return null;
  const sobe = Math.min(1, d / 0.9), yy = y0 + (y1 - y0) * (1 - (1 - sobe) ** 2);
  return (
    <g>
      {d < 0.9 && <path d={`M${x} ${y0} L${x} ${yy}`} stroke="#fff6dc" strokeWidth="3" opacity="0.5" />}
      {d < 0.9 && <circle cx={x} cy={yy} r="5" fill="#fff" />}
      {d >= 0.9 && Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2, k = d - 0.9, r = 30 + k * 70;
        return <circle key={i} cx={x + Math.cos(a) * r} cy={y1 + Math.sin(a) * r + k * k * 18} r={4 - k} fill="#ffffff" opacity={Math.max(0, 1 - k / 2.3)} />;
      })}
      {d >= 0.9 && d < 1.3 && <circle cx={x} cy={y1} r="80" fill="#ffffff" opacity={(1.3 - d) * 0.8} />}
    </g>
  );
};

/** Pórtico de aço do estaleiro (Arrol Gantry), em treliça. */
export const Portico: React.FC<{ x0: number; x1: number; base: number; alt: number; cor?: string }> = ({ x0, x1, base, alt, cor = "#4a4640" }) => {
  const cols = Math.round((x1 - x0) / 120);
  return (
    <g stroke={cor} fill="none">
      {Array.from({ length: cols + 1 }, (_, i) => <path key={i} d={`M${x0 + i * 120} ${base} L${x0 + i * 120} ${base - alt}`} strokeWidth="8" />)}
      {[0.25, 0.5, 0.75, 1].map((k) => <path key={k} d={`M${x0} ${base - alt * k} L${x1} ${base - alt * k}`} strokeWidth={k === 1 ? 12 : 5} />)}
      {Array.from({ length: cols * 4 }, (_, i) => {
        const c = i % cols, f = Math.floor(i / cols);
        const xa = x0 + c * 120, ya = base - alt * (f * 0.25), yb = base - alt * ((f + 1) * 0.25);
        return <path key={i} d={c % 2 ? `M${xa} ${ya} L${xa + 120} ${yb}` : `M${xa} ${yb} L${xa + 120} ${ya}`} strokeWidth="2.5" opacity="0.8" />;
      })}
    </g>
  );
};
