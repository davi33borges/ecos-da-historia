// Kit do estilo 2D para vídeo longo 16:9 (1920x1080). Tudo é função do frame.
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/FiraSansExtraCondensed";
import { loadFont as loadSerif } from "@remotion/google-fonts/CormorantGaramond";
import { ELENCO, Romano, type Pose, type Visual } from "./Romano";
import { TERRA, proj } from "./mapaBase";

const { fontFamily: FONTE } = loadFont("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: SERIFA } = loadSerif("italic", { weights: ["500", "600"], subsets: ["latin", "latin-ext"] });
export { FONTE, SERIFA };
export const W = 1920, H = 1080;
export const OURO = "#e2a93b";
export const ease = Easing.bezier(0.45, 0, 0.55, 1);
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
export const usePop = (atraso: number, damping = 11) => {
  const t = useT();
  const { fps } = useVideoConfig();
  return spring({ frame: (t - atraso) * fps, fps, config: { damping, stiffness: 120 } });
};
export const entre = (t: number, a: number, b: number) => (b > a ? interpolate(t, [a, b], [0, 1], { ...cl, easing: ease }) : t >= a ? 1 : 0);

// ---------------- câmera e cenário ----------------
export const Camera: React.FC<{ z?: number; x?: number; y?: number; tremor?: number; children: React.ReactNode }> = ({ z = 1, x = 0, y = 0, tremor = 0, children }) => {
  const f = useCurrentFrame();
  const tx = tremor ? (random(`tx${f}`) - 0.5) * tremor : 0, ty = tremor ? (random(`ty${f}`) - 0.5) * tremor : 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
      <g transform={`translate(${W / 2 + tx} ${H / 2 + ty}) scale(${z}) translate(${-W / 2 + x} ${-H / 2 + y})`}>{children}</g>
    </svg>
  );
};
/** Movimento padrão de um plano: empurrão/afastamento + deslocamento, com suavização. */
export const useMov = (dur: number, z0 = 1, z1 = 1.06, dx = 0, dy = 0) => {
  const t = useT();
  const k = entre(t, 0, dur);
  return { z: z0 + (z1 - z0) * k, x: dx * k, y: dy * k };
};

export const Ceu: React.FC<{ id: string; cores: string[]; ate?: number }> = ({ id, cores, ate = H }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        {cores.map((c, i) => <stop key={i} offset={i / (cores.length - 1)} stopColor={c} />)}
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={W + 600} height={ate + 300} fill={`url(#${id})`} />
  </>
);
export const Nuvem: React.FC<{ x: number; y: number; s?: number; op?: number; cor?: string }> = ({ x, y, s = 1, op = 0.95, cor = "#fffaf0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M-150 30 Q-150 -10 -100 -10 Q-90 -60 -30 -55 Q10 -95 70 -60 Q130 -70 140 -10 Q180 -5 180 30Z" fill={cor} />
  </g>
);
export function onda(base: number, amp: number, k: number, fase: number, fundo = H + 80) {
  let d = `M-200 ${fundo} L-200 ${base}`;
  for (let x = -200; x <= W + 200; x += 30) d += ` L${x} ${(base + Math.sin(x * k + fase) * amp + Math.sin(x * k * 2.3 + fase * 1.7) * amp * 0.35).toFixed(1)}`;
  return d + ` L${W + 200} ${fundo}Z`;
}
/** Colinas (perfil suave) entre x0 e x1. */
export const Colina: React.FC<{ x: number; base: number; larg: number; alt: number; cor: string }> = ({ x, base, larg, alt, cor }) => (
  <path d={`M${x - larg / 2} ${base} Q${x - larg / 4} ${base - alt} ${x} ${base - alt} Q${x + larg / 4} ${base - alt} ${x + larg / 2} ${base}Z`} fill={cor} />
);
export const Ave: React.FC<{ x: number; y: number; s?: number; bate: number; cor?: string }> = ({ x, y, s = 1, bate, cor = "#2b2b30" }) => {
  const a = Math.sin(bate) * 14;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-26 ${a * 0.4} Q-12 ${-8 - a} 0 0 Q12 ${-8 - a} 26 ${a * 0.4}`} stroke={cor} strokeWidth="5" fill="none" strokeLinecap="round" />;
};

// ---------------- arquitetura ----------------
export const Coluna: React.FC<{ x: number; base: number; h: number; larg?: number; cor?: string; giro?: number }> = ({ x, base, h, larg = 34, cor = "#e9e1cf", giro = 0 }) => (
  <g transform={`rotate(${giro} ${x} ${base})`}>
    <rect x={x - larg / 2 - 8} y={base - 14} width={larg + 16} height="14" fill={cor} />
    <rect x={x - larg / 2} y={base - h} width={larg} height={h - 14} fill={cor} />
    <rect x={x - larg / 2 + larg * 0.62} y={base - h} width={larg * 0.38} height={h - 14} fill="#000" opacity="0.08" />
    <rect x={x - larg / 2 - 10} y={base - h - 16} width={larg + 20} height="16" fill={cor} />
  </g>
);
/** Templo com frontão. `queda` (s, tempo local) faz as colunas tombarem em sequência. */
export const Templo: React.FC<{ x: number; base: number; larg: number; alt: number; colunas?: number; cor?: string; queda?: number; pop?: number }> = ({ x, base, larg, alt, colunas = 6, cor = "#e9e1cf", queda, pop = 1 }) => {
  const t = useT();
  const passo = larg / colunas;
  const caiu = (i: number) => (queda === undefined ? 0 : Math.min(90, Math.max(0, t - queda - random(`q${x}${i}`) * 0.9) ** 2 * 260) * (i % 2 ? 1 : -1));
  const telhado = queda === undefined ? 0 : Math.min(alt, Math.max(0, t - queda - 0.5) ** 2 * 900);
  return (
    <g transform={`translate(0 ${(1 - pop) * 120})`} opacity={Math.min(1, pop * 1.4)}>
      <rect x={x - larg / 2 - 30} y={base} width={larg + 60} height="22" fill="#d8cfba" />
      <rect x={x - larg / 2 - 50} y={base + 22} width={larg + 100} height="22" fill="#cdc3ac" />
      {Array.from({ length: colunas }, (_, i) => <Coluna key={i} x={x - larg / 2 + passo / 2 + i * passo} base={base} h={alt} larg={passo * 0.42} cor={cor} giro={caiu(i)} />)}
      <g transform={`translate(0 ${telhado})`} opacity={queda === undefined ? 1 : 1 - Math.min(1, telhado / alt)}>
        <rect x={x - larg / 2 - 20} y={base - alt - 46} width={larg + 40} height="30" fill={cor} />
        <path d={`M${x - larg / 2 - 30} ${base - alt - 46} L${x} ${base - alt - 46 - larg * 0.22} L${x + larg / 2 + 30} ${base - alt - 46}Z`} fill={cor} />
        <path d={`M${x - larg / 2 + 10} ${base - alt - 52} L${x} ${base - alt - 40 - larg * 0.2} L${x + larg / 2 - 10} ${base - alt - 52}Z`} fill="#000" opacity="0.07" />
      </g>
    </g>
  );
};
export const Aqueduto: React.FC<{ x0: number; x1: number; base: number; alt: number; cor?: string; pop?: number }> = ({ x0, x1, base, alt, cor = "#cdb48a", pop = 1 }) => {
  const n = Math.floor((x1 - x0) / 70);
  return (
    <g opacity={pop}>
      <rect x={x0} y={base - alt} width={x1 - x0} height="22" fill={cor} />
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * 70;
        return <path key={i} d={`M${x} ${base} L${x} ${base - alt + 22} L${x + 70} ${base - alt + 22} L${x + 70} ${base} L${x + 58} ${base} L${x + 58} ${base - alt * 0.55} Q${x + 35} ${base - alt * 0.85} ${x + 12} ${base - alt * 0.55} L${x + 12} ${base}Z`} fill={cor} />;
      })}
    </g>
  );
};
/** Casario mediterrâneo em perfil (telhados de telha). */
export const Casario: React.FC<{ x0: number; x1: number; base: number; semente: string; cor?: string; telhado?: string; janelasAcesas?: number }> = ({ x0, x1, base, semente, cor = "#d9c3a0", telhado = "#a8553a", janelasAcesas = 0 }) => {
  const casas = [];
  let x = x0, i = 0;
  while (x < x1) {
    const w = 70 + random(`${semente}w${i}`) * 90, h = 60 + random(`${semente}h${i}`) * 110;
    casas.push(
      <g key={i}>
        <rect x={x} y={base - h} width={w} height={h} fill={i % 2 ? cor : "#cbb38e"} />
        <path d={`M${x - 6} ${base - h} L${x + w / 2} ${base - h - 26} L${x + w + 6} ${base - h}Z`} fill={telhado} />
        {[0.25, 0.6].map((k) => <rect key={k} x={x + w * k} y={base - h * 0.6} width="14" height="20" fill={random(`${semente}j${i}${k}`) < janelasAcesas ? "#ffb347" : "#5a4632"} />)}
      </g>,
    );
    x += w - 4; i++;
  }
  return <g>{casas}</g>;
};

// ---------------- fogo, fumaça, poeira ----------------
export const Chamas: React.FC<{ x: number; y: number; larg: number; alt: number; semente?: string }> = ({ x, y, larg, alt, semente = "f" }) => {
  const t = useT();
  const n = Math.max(3, Math.round(larg / 40));
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const cx = x - larg / 2 + (i + 0.5) * (larg / n);
        const h = alt * (0.6 + 0.4 * Math.abs(Math.sin(t * (5 + random(`${semente}${i}`) * 4) + i)));
        const w = (larg / n) * 0.9;
        return (
          <g key={i}>
            <path d={`M${cx - w / 2} ${y} Q${cx - w / 2} ${y - h * 0.5} ${cx + Math.sin(t * 6 + i) * 8} ${y - h} Q${cx + w / 2} ${y - h * 0.5} ${cx + w / 2} ${y}Z`} fill="#e2541f" />
            <path d={`M${cx - w / 3} ${y} Q${cx - w / 3} ${y - h * 0.35} ${cx} ${y - h * 0.68} Q${cx + w / 3} ${y - h * 0.35} ${cx + w / 3} ${y}Z`} fill="#f59a2a" />
            <path d={`M${cx - w / 6} ${y} Q${cx} ${y - h * 0.4} ${cx + w / 6} ${y}Z`} fill="#ffd66b" />
          </g>
        );
      })}
    </g>
  );
};
export const Fumaca: React.FC<{ x: number; y: number; escala?: number; cor?: string; semente?: string; n?: number }> = ({ x, y, escala = 1, cor = "#3a3634", semente = "s", n = 9 }) => {
  const t = useT();
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const vida = 4 + random(`${semente}v${i}`) * 3;
        const k = ((t + random(`${semente}o${i}`) * vida) % vida) / vida;
        return <circle key={i} cx={x + Math.sin(k * 3 + i) * 30 * escala + k * 80 * escala} cy={y - k * 380 * escala} r={(30 + k * 90) * escala} fill={cor} opacity={0.55 * (1 - k)} />;
      })}
    </g>
  );
};
export const Particulas: React.FC<{ n?: number; cor?: string; tam?: number; vel?: number; semente?: string; vento?: number }> = ({ n = 80, cor = "#fff", tam = 4, vel = 60, semente = "p", vento = 0 }) => {
  const t = useT();
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = (((random(`${semente}x${i}`) * (W + 200) + t * vento) % (W + 200)) + W + 200) % (W + 200) - 100;
        const y = ((random(`${semente}y${i}`) * H + t * vel * (0.6 + random(`${semente}v${i}`))) % H + H) % H;
        return <circle key={i} cx={x} cy={y} r={tam * (0.6 + random(`${semente}r${i}`))} fill={cor} opacity={0.8} />;
      })}
    </g>
  );
};

// ---------------- gente e animais em perfil ----------------
/** Figurante de corpo inteiro em perfil. tipo: civil (túnica), soldado (elmo + escudo), sombra (silhueta). */
export const Figurante: React.FC<{ x: number; y: number; s?: number; t: number; fase?: number; cor?: string; tipo?: "civil" | "soldado" | "sombra"; anda?: boolean; dir?: 1 | -1; lanca?: boolean }> = ({ x, y, s = 1, t, fase = 0, cor = "#b9a07a", tipo = "civil", anda = true, dir = 1, lanca = false }) => {
  const p = anda ? Math.sin(t * 7 + fase) : 0;
  const sombra = tipo === "sombra";
  const pele = sombra ? "#1d1a22" : "#e6b58c", roupa = sombra ? "#1d1a22" : cor, perna = sombra ? "#1d1a22" : "#5a4632";
  return (
    <g transform={`translate(${x} ${y + Math.abs(p) * -3 * s}) scale(${s * dir} ${s})`}>
      <line x1="0" y1="-60" x2={-14 * p} y2="0" stroke={perna} strokeWidth="9" strokeLinecap="round" />
      <line x1="0" y1="-60" x2={14 * p} y2="0" stroke={perna} strokeWidth="9" strokeLinecap="round" />
      <path d="M-16 -118 L16 -118 L20 -56 L-20 -56Z" fill={roupa} />
      <line x1="2" y1="-108" x2={6 + 14 * p} y2="-66" stroke={pele} strokeWidth="8" strokeLinecap="round" />
      <circle cx="2" cy="-134" r="15" fill={pele} />
      {tipo === "soldado" && (
        <g>
          <path d="M-15 -138 Q2 -164 19 -138Z" fill="#8a8a86" />
          <path d="M-8 -150 Q2 -176 14 -150" stroke="#a3201c" strokeWidth="7" fill="none" />
          <rect x="8" y="-110" width="16" height="48" rx="4" fill="#a3201c" />
          {lanca && <line x1="22" y1="-170" x2="22" y2="0" stroke="#6b4a2a" strokeWidth="4" />}
        </g>
      )}
      {sombra && lanca && <line x1="22" y1="-180" x2="22" y2="0" stroke="#1d1a22" strokeWidth="4" />}
    </g>
  );
};
export const Elefante: React.FC<{ x: number; y: number; s?: number; t: number; fase?: number }> = ({ x, y, s = 1, t, fase = 0 }) => {
  const p = Math.sin(t * 4 + fase), tromba = Math.sin(t * 2 + fase) * 10;
  return (
    <g transform={`translate(${x} ${y + Math.abs(p) * -4 * s}) scale(${s})`}>
      {[-70, -30, 30, 70].map((lx, i) => <rect key={lx} x={lx - 12 + (i % 2 ? p : -p) * 8} y="-70" width="26" height="70" rx="8" fill="#7b7470" />)}
      <ellipse cx="0" cy="-110" rx="110" ry="70" fill="#8a837e" />
      <ellipse cx="105" cy="-135" rx="48" ry="45" fill="#8a837e" />
      <path d={`M140 -125 Q170 -80 ${160 + tromba} -30`} stroke="#8a837e" strokeWidth="22" fill="none" strokeLinecap="round" />
      <ellipse cx="85" cy="-130" rx="28" ry="40" fill="#76706b" />
      <circle cx="120" cy="-145" r="5" fill="#2a2420" />
      <path d="M135 -110 Q155 -105 160 -92" stroke="#efe6d2" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M-40 -175 L40 -175 L45 -150 L-45 -150Z" fill="#a3201c" />
    </g>
  );
};

// ---------------- personagem em busto com movimento automático ----------------
export const Busto: React.FC<{ id: keyof typeof ELENCO; x: number; y: number; s?: number; pose?: Pose & Visual; semente?: number }> = ({ id, x, y, s = 1, pose = {}, semente = 0 }) => {
  const t = useT();
  const ciclo = 3.1 + (semente % 3) * 0.4;
  const fase = ((t + semente * 0.7) % ciclo) / ciclo;
  const piscar = fase > 0.94 ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Romano {...ELENCO[id].visual} respira={t / 3.4} piscar={piscar} vento={t * 2 + semente} {...pose} />
    </g>
  );
};

// ---------------- textos (fora da câmera) ----------------
const sombraTxt = "0 3px 0 rgba(0,0,0,0.25), 0 0 16px rgba(0,0,0,0.45)";
/** HUD superior esquerdo: ano grande + linha dourada. */
export const Hud: React.FC<{ titulo: string; linha?: string; em?: number; ate?: number }> = ({ titulo, linha, em = 0.2, ate = 1e9 }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const k = spring({ frame: (t - em) * fps, fps, config: { damping: 14 } }) * (1 - entre(t, ate - 0.4, ate));
  return (
    <div style={{ position: "absolute", left: 90, top: 70, opacity: k, transform: `translateX(${(1 - k) * -30}px)`, fontFamily: FONTE }}>
      <div style={{ fontWeight: 900, fontSize: 104, lineHeight: 0.95, color: "#fff8ea", textShadow: sombraTxt }}>{titulo}</div>
      {linha && <div style={{ fontWeight: 800, fontSize: 32, color: OURO, letterSpacing: 2, marginTop: 6, textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>{linha}</div>}
    </div>
  );
};
/** Rótulo de lugar/personagem: nome grande + traço dourado + sub. Posição em px da tela. */
export const Rotulo: React.FC<{ x: number; y: number; nome: string; sub?: string; em?: number; ate?: number; tam?: number; alinhar?: "left" | "center" }> = ({ x, y, nome, sub, em = 0.3, ate = 1e9, tam = 56, alinhar = "left" }) => {
  const t = useT();
  const k = entre(t, em, em + 0.5) * (1 - entre(t, ate - 0.4, ate));
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: k, transform: `translate(${alinhar === "center" ? "-50%" : "0"}, ${(1 - k) * 12}px)`, fontFamily: FONTE, textAlign: alinhar }}>
      <div style={{ fontWeight: 900, fontSize: tam, color: "#fff8ea", textShadow: sombraTxt, lineHeight: 1 }}>{nome}</div>
      <div style={{ height: 3, width: `${k * 100}%`, background: OURO, margin: "8px 0 6px" }} />
      {sub && <div style={{ fontWeight: 800, fontSize: tam * 0.42, color: OURO, letterSpacing: 2, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>{sub}</div>}
    </div>
  );
};
/** Citação digitada letra a letra (itálico) com etiqueta dourada. */
export const Citacao: React.FC<{ texto: string; tag?: string; em?: number; ate?: number; x?: number; y?: number; tam?: number; vel?: number }> = ({ texto, tag, em = 0.3, ate = 1e9, x = 180, y = 120, tam = 62, vel = 22 }) => {
  const t = useT();
  if (t < em || t > ate) return null;
  const n = Math.min(texto.length, Math.floor((t - em) * vel));
  const some = 1 - entre(t, ate - 0.4, ate);
  const tagK = entre(t, em + texto.length / vel, em + texto.length / vel + 0.4);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: some, maxWidth: 1300 }}>
      <span style={{ fontFamily: SERIFA, fontStyle: "italic", fontSize: tam * 1.6, color: OURO, position: "absolute", left: -tam * 0.9, top: -tam * 0.55 }}>“</span>
      <div style={{ fontFamily: SERIFA, fontStyle: "italic", fontWeight: 600, fontSize: tam, color: "#fff8ea", textShadow: sombraTxt, lineHeight: 1.12 }}>{texto.slice(0, n)}</div>
      {tag && <div style={{ display: "inline-block", marginTop: 14, opacity: tagK, fontFamily: FONTE, fontWeight: 800, fontSize: 24, letterSpacing: 2.5, color: OURO, borderTop: `2px solid ${OURO}`, borderBottom: `2px solid ${OURO}`, padding: "3px 10px", marginLeft: 260 }}>{tag}</div>}
    </div>
  );
};
/** Contador do canto superior direito (rótulo + número que conta). */
export const Contador: React.FC<{ rotulo: string; valor: number; prefixo?: string; em?: number; ate?: number; contar?: number; cor?: string }> = ({ rotulo, valor, prefixo = "", em = 0.3, ate = 1e9, contar = 1.2, cor = "#fff8ea" }) => {
  const t = useT();
  const k = entre(t, em, em + 0.4) * (1 - entre(t, ate - 0.4, ate));
  const n = Math.round(valor * entre(t, em, em + contar));
  return (
    <div style={{ position: "absolute", right: 90, top: 70, opacity: k, textAlign: "right", fontFamily: FONTE }}>
      <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 2.5, color: OURO, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>{rotulo}</div>
      <div style={{ fontWeight: 900, fontSize: 120, color: cor, lineHeight: 1, textShadow: sombraTxt }}>{prefixo}{n.toLocaleString("pt-BR")}</div>
    </div>
  );
};
/** Granulado estático + vinheta (leve para render longo). */
export const Textura: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(40,25,10,0.32) 100%)" }} />
    <svg width={W} height={H} style={{ position: "absolute", opacity: 0.06, mixBlendMode: "multiply" }}>
      <filter id="grao16"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" /></filter>
      <rect width={W} height={H} filter="url(#grao16)" />
    </svg>
  </AbsoluteFill>
);

// ---------------- mapa antigo ----------------
export const MapaFundo: React.FC<{ terra?: string; mar?: string; children?: React.ReactNode }> = ({ terra = "#d9b98a", mar = "#2f5f7f", children }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={mar} />
    {Array.from({ length: 16 }, (_, i) => <line key={`v${i}`} x1={i * 140 - 200} y1={-400} x2={i * 140 - 200} y2={H + 400} stroke="#ffffff" strokeOpacity="0.05" strokeWidth="2" />)}
    {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1={-400} y1={i * 140 - 200} x2={W + 400} y2={i * 140 - 200} stroke="#ffffff" strokeOpacity="0.05" strokeWidth="2" />)}
    <path d={TERRA} fill="#000" opacity="0.18" transform="translate(6 8)" />
    <path d={TERRA} fill={terra} />
    <path d={TERRA} fill="none" stroke="#b8945e" strokeWidth="2.5" />
    {children}
  </g>
);
/** Rota pontilhada que se desenha (progresso 0..1) entre pontos [lon, lat]. */
export const Rota: React.FC<{ pontos: [number, number][]; progresso: number; cor?: string }> = ({ pontos, progresso, cor = "#a3201c" }) => {
  const pts = pontos.map(([lo, la]) => proj(lo, la));
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let resta = total * progresso;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  let fim = pts[0];
  for (let i = 0; i < segs.length && resta > 0; i++) {
    const k = Math.min(1, resta / segs[i]);
    fim = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    d += ` L${fim[0]} ${fim[1]}`;
    resta -= segs[i];
  }
  return (
    <g>
      <path d={d} fill="none" stroke={cor} strokeWidth="7" strokeDasharray="4 16" strokeLinecap="round" />
      {progresso > 0 && progresso < 1 && <circle cx={fim[0]} cy={fim[1]} r="12" fill={cor} />}
    </g>
  );
};
/** Ponto de cidade + nome no mapa (coordenadas geográficas). */
export const CidadeMapa: React.FC<{ lon: number; lat: number; nome: string; em?: number; lado?: 1 | -1; tam?: number }> = ({ lon, lat, nome, em = 0, lado = 1, tam = 30 }) => {
  const t = useT();
  const k = entre(t, em, em + 0.4);
  const [x, y] = proj(lon, lat);
  return (
    <g opacity={k}>
      <circle cx={x} cy={y} r={9 * k} fill="#2a1d10" stroke="#fff8ea" strokeWidth="3" />
      <text x={x + 16 * lado} y={y + 10} textAnchor={lado === 1 ? "start" : "end"} fontFamily={FONTE} fontWeight={900} fontSize={tam} fill="#2a1d10" stroke="#f3e6c8" strokeWidth="5" paintOrder="stroke">{nome}</text>
    </g>
  );
};
export { proj };

// ---------------- RITMO: eventos visuais frequentes (regra: nada parado > ~5 s) ----------------
/** Câmera por chaves [t, z, x, y]: punch-ins e deslocamentos no meio do plano (soma ao useMov). */
export const useChaves = (chaves: [number, number, number, number][]) => {
  const t = useT();
  const ts = chaves.map((c) => c[0]);
  if (chaves.length === 1) return { z: chaves[0][1], x: chaves[0][2], y: chaves[0][3] };
  const v = (i: 1 | 2 | 3) => interpolate(t, ts, chaves.map((c) => c[i]), { ...cl, easing: ease });
  return { z: v(1), x: v(2), y: v(3) };
};
/** Cartão de fato: entra deslizando, com faixa dourada, ícone/emoji, título e texto curto. */
export const Cartao: React.FC<{ em: number; ate: number; titulo: string; texto?: string; icone?: string; x?: number; y?: number; lado?: "esq" | "dir"; larg?: number; escuro?: boolean }> = ({ em, ate, titulo, texto, icone, x, y = 760, lado = "dir", larg = 560, escuro = true }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < em - 0.05 || t > ate) return null;
  const k = spring({ frame: (t - em) * fps, fps, config: { damping: 14, stiffness: 140 } });
  const sai = entre(t, ate - 0.35, ate);
  const dx = (lado === "dir" ? 1 : -1) * ((1 - k) * 120 + sai * 160);
  const px = x ?? (lado === "dir" ? W - 90 - larg : 90);
  const fundo = escuro ? "rgba(26,18,14,0.88)" : "#efe2c2";
  const cor = escuro ? "#fff8ea" : "#2a1d10";
  return (
    <div style={{ position: "absolute", left: px, top: y, width: larg, opacity: k * (1 - sai), transform: `translateX(${dx}px)`, background: fundo, borderLeft: `10px solid ${OURO}`, borderRadius: 10, padding: "20px 26px", boxShadow: "0 14px 40px rgba(0,0,0,0.45)", display: "flex", gap: 20, alignItems: "center" }}>
      {icone && <div style={{ fontSize: 64, lineHeight: 1, transform: `scale(${0.5 + 0.5 * k}) rotate(${(1 - k) * -20}deg)` }}>{icone}</div>}
      <div style={{ fontFamily: FONTE }}>
        <div style={{ fontWeight: 900, fontSize: 42, color: cor, lineHeight: 1.02 }}>{titulo}</div>
        {texto && <div style={{ fontWeight: 700, fontSize: 25, color: OURO, letterSpacing: 1.2, marginTop: 6 }}>{texto}</div>}
      </div>
    </div>
  );
};
/** Palavra/frase carimbada no centro (pop com escala e leve rotação). */
export const TextoPop: React.FC<{ texto: string; em: number; ate: number; x?: number; y?: number; tam?: number; cor?: string; rot?: number; fundo?: string }> = ({ texto, em, ate, x = W / 2, y = H / 2, tam = 140, cor = "#fff8ea", rot = -4, fundo }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < em || t > ate) return null;
  const k = spring({ frame: (t - em) * fps, fps, config: { damping: 9, stiffness: 160 } });
  const sai = entre(t, ate - 0.3, ate);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${(0.3 + 0.7 * k) * (1 + sai * 0.15)}) rotate(${rot}deg)`, opacity: Math.min(1, k * 1.5) * (1 - sai), fontFamily: FONTE, fontWeight: 900, fontSize: tam, color: cor, whiteSpace: "nowrap", lineHeight: 1, letterSpacing: 2, textShadow: fundo ? "none" : sombraTxt, background: fundo, padding: fundo ? "10px 34px" : 0, borderRadius: 8, WebkitTextStroke: fundo ? undefined : "2px rgba(0,0,0,0.25)" }}>{texto}</div>
  );
};
/** Lista que vai aparecendo item por item (ex.: "NEVE · FRIO · EMBOSCADAS"). */
export const Lista: React.FC<{ itens: [number, string][]; ate: number; x?: number; y?: number; tam?: number }> = ({ itens, ate, x = 130, y = 330, tam = 60 }) => {
  const t = useT();
  const sai = entre(t, ate - 0.35, ate);
  if (t > ate) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: 1 - sai, fontFamily: FONTE }}>
      {itens.map(([em, s]) => {
        const k = entre(t, em, em + 0.35);
        return k > 0 && <div key={s} style={{ fontWeight: 900, fontSize: tam, color: "#fff8ea", textShadow: sombraTxt, opacity: k, transform: `translateX(${(1 - k) * -40}px)`, lineHeight: 1.15 }}><span style={{ color: OURO }}>▸ </span>{s}</div>;
      })}
    </div>
  );
};
/** Selo redondo (ano/número) que gira ao entrar. */
export const Selo: React.FC<{ texto: string; sub?: string; em: number; ate: number; x: number; y: number; r?: number; cor?: string }> = ({ texto, sub, em, ate, x, y, r = 110, cor = "#a3201c" }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < em || t > ate) return null;
  const k = spring({ frame: (t - em) * fps, fps, config: { damping: 10 } });
  const sai = entre(t, ate - 0.3, ate);
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: cor, border: `6px solid ${OURO}`, boxShadow: "0 10px 30px rgba(0,0,0,0.45)", transform: `scale(${k}) rotate(${(1 - k) * -90 - 8}deg)`, opacity: 1 - sai, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FONTE, color: "#fff8ea" }}>
      <div style={{ fontWeight: 900, fontSize: r * 0.5, lineHeight: 1 }}>{texto}</div>
      {sub && <div style={{ fontWeight: 800, fontSize: r * 0.16, color: OURO, letterSpacing: 1.5, marginTop: 4, textAlign: "center", maxWidth: r * 1.6 }}>{sub}</div>}
    </div>
  );
};
/** Clarão de corte/impacto (flash branco ou vermelho curto). */
export const Flash: React.FC<{ em: number; cor?: string; dur?: number }> = ({ em, cor = "#ffffff", dur = 0.35 }) => {
  const t = useT();
  const k = t < em ? 0 : Math.max(0, 1 - (t - em) / dur);
  return k > 0 ? <AbsoluteFill style={{ background: cor, opacity: k * 0.55, pointerEvents: "none" }} /> : null;
};
/** useMov + chaves de câmera somadas (zoom multiplica, deslocamento soma). */
export const useMovK = (dur: number, z0: number, z1: number, dx: number, dy: number, chaves: [number, number, number, number][]) => {
  const a = useMov(dur, z0, z1, dx, dy);
  const b = useChaves(chaves);
  return { z: a.z * b.z, x: a.x + b.x, y: a.y + b.y };
};
