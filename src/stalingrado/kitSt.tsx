// Kit do vídeo de Stalingrado (16:9): reaproveita o kit16 de Roma e acrescenta a 2ª Guerra.
import { random } from "remotion";
import { useT, entre, W, H, FONTE } from "../roma2d/kit16";
import type { Pose } from "../roma2d/Romano";
import { ELENCO_STALINGRADO, Militar, type VisualMilitar } from "./Militar";
import { TERRA, proj } from "./mapaLeste";

export {
  Camera, useMov, useMovK, useChaves, Ceu, Nuvem, onda, Colina, Chamas, Fumaca, Particulas,
  Hud, Rotulo, Citacao, Contador, Textura, Cartao, TextoPop, Lista, Selo, Flash,
  useT, usePop, entre, cl, ease, OURO, FONTE, SERIFA, W, H,
} from "../roma2d/kit16";
export { proj };

export const CORES = {
  alemao: "#6d7363", sovietico: "#7d7650", romeno: "#7b6a45",
  ruina: "#8c8478", ruinaSombra: "#6e675d", concreto: "#b3a690", vermelho: "#b8202a", cinzaAlemao: "#59614f",
};

// ---------------- personagem em busto (pisca e respira sozinho) ----------------
export const BustoM: React.FC<{ id: keyof typeof ELENCO_STALINGRADO; x: number; y: number; s?: number; pose?: Partial<Pose>; semente?: number; extra?: Partial<VisualMilitar> }> = ({ id, x, y, s = 1, pose = {}, semente = 0, extra = {} }) => {
  const t = useT();
  const ciclo = 3.1 + (semente % 3) * 0.4;
  const fase = ((t + semente * 0.7) % ciclo) / ciclo;
  const e = ELENCO_STALINGRADO[id];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Militar {...e.visual} {...extra} respira={t / 3.4} piscar={fase > 0.94 ? 1 : 0} {...e.pose} {...pose} />
    </g>
  );
};

// ---------------- mapa da frente leste ----------------
export const RIOS: Record<string, [number, number][]> = {
  volga: [[47.3, 57.0], [48.6, 55.6], [49.2, 54.4], [50.1, 53.2], [48.6, 53.4], [47.6, 52.5], [46.0, 51.5], [45.5, 50.6], [45.0, 49.8], [44.5, 48.7], [45.6, 47.9], [46.9, 46.9], [48.0, 46.35], [48.8, 45.9]],
  don: [[38.4, 53.6], [39.2, 51.7], [39.9, 50.6], [40.9, 49.9], [42.3, 49.6], [43.3, 49.1], [43.4, 48.6], [42.9, 48.0], [42.1, 47.6], [40.6, 47.5], [39.7, 47.2], [39.3, 47.1]],
  dnieper: [[30.6, 55.0], [30.4, 52.2], [30.5, 50.45], [32.0, 49.5], [35.0, 48.45], [34.8, 47.6], [33.2, 46.8], [32.0, 46.5]],
};
const CASPIO: [number, number][] = [[47.0, 46.6], [49.0, 46.4], [51.3, 47.0], [53.0, 46.7], [53.2, 45.3], [51.3, 44.6], [50.3, 44.4], [51.0, 43.2], [52.7, 42.0], [53.0, 40.5], [49.2, 40.5], [48.6, 41.8], [47.6, 43.0], [47.3, 44.5], [46.8, 45.6]];
export const pts = (p: [number, number][]) => p.map(([lo, la]) => proj(lo, la).join(" ")).join(" L");

export const MapaLeste: React.FC<{ terra?: string; mar?: string; children?: React.ReactNode }> = ({ terra = "#d9b98a", mar = "#2f5f7f", children }) => (
  <g>
    <rect x={-1200} y={-1200} width={W + 2400} height={H + 2400} fill={mar} />
    {Array.from({ length: 30 }, (_, i) => <line key={`v${i}`} x1={i * 140 - 1200} y1={-1200} x2={i * 140 - 1200} y2={H + 1200} stroke="#fff" strokeOpacity="0.05" strokeWidth="2" />)}
    {Array.from({ length: 24 }, (_, i) => <line key={`h${i}`} x1={-1200} y1={i * 140 - 1200} x2={W + 1200} y2={i * 140 - 1200} stroke="#fff" strokeOpacity="0.05" strokeWidth="2" />)}
    <path d={TERRA} fill="#000" opacity="0.18" transform="translate(6 8)" />
    <path d={TERRA} fill={terra} />
    <path d={`M${pts(CASPIO)}Z`} fill={mar} />
    <path d={TERRA} fill="none" stroke="#b8945e" strokeWidth="2.5" />
    {Object.entries(RIOS).map(([k, p]) => <path key={k} d={`M${pts(p)}`} fill="none" stroke="#4f86a8" strokeWidth={k === "volga" ? 7 : 5} strokeLinecap="round" strokeLinejoin="round" />)}
    {children}
  </g>
);
/** Recorta a polilinha [lon,lat] em `progresso` (0..1). Devolve o caminho e o ângulo da ponta. */
function parcial(pontos: [number, number][], progresso: number) {
  const p = pontos.map(([lo, la]) => proj(lo, la));
  const segs = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
  let resta = segs.reduce((a, b) => a + b, 0) * progresso;
  let d = `M${p[0][0]} ${p[0][1]}`, fim = p[0], ang = 0;
  for (let i = 0; i < segs.length && resta > 0; i++) {
    const k = Math.min(1, resta / segs[i]);
    fim = [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k];
    ang = Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]);
    d += ` L${fim[0]} ${fim[1]}`;
    resta -= segs[i];
  }
  return { d, fim, ang };
}
/** Seta grossa de ofensiva que avança (progresso 0..1). */
export const Seta: React.FC<{ pontos: [number, number][]; progresso: number; cor?: string; larg?: number }> = ({ pontos, progresso, cor = "#a3201c", larg = 26 }) => {
  if (progresso <= 0) return null;
  const { d, fim, ang } = parcial(pontos, progresso);
  const c = Math.cos(ang), s = Math.sin(ang), L = larg * 1.6, A = larg * 1.3;
  const ponta = `M${fim[0] + c * L} ${fim[1] + s * L} L${fim[0] - s * A} ${fim[1] + c * A} L${fim[0] + s * A} ${fim[1] - c * A}Z`;
  return (
    <g>
      <path d={d} fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth={larg * 1.3} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${larg * 0.15} ${larg * 0.22})`} />
      <path d={d} fill="none" stroke={cor} strokeWidth={larg} strokeLinecap="round" strokeLinejoin="round" />
      <path d={ponta} fill={cor} />
    </g>
  );
};
/** Rota pontilhada (como no mapa de Roma). */
export const RotaL: React.FC<{ pontos: [number, number][]; progresso: number; cor?: string }> = ({ pontos, progresso, cor = "#a3201c" }) => {
  const { d, fim } = parcial(pontos, progresso);
  return (
    <g>
      <path d={d} fill="none" stroke={cor} strokeWidth="7" strokeDasharray="4 16" strokeLinecap="round" />
      {progresso > 0 && progresso < 1 && <circle cx={fim[0]} cy={fim[1]} r="12" fill={cor} />}
    </g>
  );
};
/** Área (território / bolsão) em [lon,lat], revelada por opacidade k. */
export const Area: React.FC<{ pontos: [number, number][]; cor: string; k?: number; op?: number; borda?: string; tracejado?: boolean; traco?: number }> = ({ pontos, cor, k = 1, op = 0.45, borda, tracejado, traco = 5 }) => (
  <path d={`M${pts(pontos)}Z`} fill={cor} fillOpacity={op * k} stroke={borda ?? cor} strokeOpacity={k} strokeWidth={traco} strokeDasharray={tracejado ? `${traco * 2.8} ${traco * 2}` : undefined} strokeLinejoin="round" />
);
export const CidadeL: React.FC<{ lon: number; lat: number; nome: string; em?: number; lado?: 1 | -1; tam?: number; destaque?: boolean }> = ({ lon, lat, nome, em = 0, lado = 1, tam = 30, destaque }) => {
  const t = useT();
  const k = entre(t, em, em + 0.4);
  const [x, y] = proj(lon, lat);
  const e = tam / 30;
  return (
    <g opacity={k}>
      {destaque && <circle cx={x} cy={y} r={(16 + 10 * Math.abs(Math.sin(t * 3))) * e} fill="none" stroke="#a3201c" strokeWidth={4 * e} />}
      <circle cx={x} cy={y} r={9 * k * e} fill="#2a1d10" stroke="#fff8ea" strokeWidth={3 * e} />
      <text x={x + 16 * lado * e} y={y + 10 * e} textAnchor={lado === 1 ? "start" : "end"} fontFamily={FONTE} fontWeight={900} fontSize={tam} fill="#2a1d10" stroke="#f3e6c8" strokeWidth={5 * e} paintOrder="stroke">{nome}</text>
    </g>
  );
};
/** Foco de câmera num ponto do mapa: devolve {z,x,y} para a Camera. */
export const focoMapa = (lon: number, lat: number, z: number) => {
  const [px, py] = proj(lon, lat);
  return { z, x: W / 2 - px, y: H / 2 - py };
};

// ---------------- cidade ----------------
/** Prédio de concreto (inteiro ou em ruína) com janelas em grade. */
export const Predio: React.FC<{ x: number; base: number; larg: number; alt: number; ruina?: boolean; semente?: string; cor?: string; acesas?: number }> = ({ x, base, larg, alt, ruina = false, semente = "p", cor, acesas = 0 }) => {
  const c = cor ?? (ruina ? "#8c8478" : "#c2b296");
  const cols = Math.max(2, Math.floor(larg / 46)), andares = Math.max(2, Math.floor(alt / 70));
  let topo = `M${x} ${base} L${x} ${base - alt}`;
  if (ruina) {
    const n = 7;
    for (let i = 1; i <= n; i++) topo += ` L${x + (larg * i) / n} ${base - alt * (0.45 + random(`${semente}t${i}`) * 0.55)}`;
  } else topo += ` L${x + larg} ${base - alt}`;
  topo += ` L${x + larg} ${base}Z`;
  const id = `clip${semente}${Math.round(x)}`;
  return (
    <g>
      <defs><clipPath id={id}><path d={topo} /></clipPath></defs>
      <path d={topo} fill={c} />
      <g clipPath={`url(#${id})`}>
        <rect x={x + larg * 0.72} y={base - alt} width={larg * 0.28} height={alt} fill="#000" opacity="0.1" />
        {Array.from({ length: andares }, (_, a) => Array.from({ length: cols }, (_, j) => {
          const r = random(`${semente}j${a}${j}`);
          const buraco = ruina && r < 0.22;
          const wx = x + (larg / cols) * (j + 0.28), wy = base - (a + 1) * (alt / andares) + 16;
          return <rect key={`${a}${j}`} x={wx - (buraco ? 8 : 0)} y={wy - (buraco ? 8 : 0)} width={larg / cols * 0.44 + (buraco ? 16 : 0)} height={alt / andares * 0.5 + (buraco ? 14 : 0)} rx={buraco ? 10 : 2} fill={!ruina && r < acesas ? "#ffb347" : "#2a2622"} />;
        }))}
      </g>
    </g>
  );
};
/** Pilha de escombros entre x0 e x1. */
export const Escombros: React.FC<{ x0: number; x1: number; base: number; alt?: number; semente?: string }> = ({ x0, x1, base, alt = 60, semente = "e" }) => {
  const n = Math.round((x1 - x0) / 34);
  return (
    <g>
      <path d={`M${x0} ${base} Q${(x0 + x1) / 2} ${base - alt * 1.6} ${x1} ${base}Z`} fill="#6e675d" />
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + (i + 0.5) * ((x1 - x0) / n), r = random(`${semente}${i}`);
        const h = Math.sin(((x - x0) / (x1 - x0)) * Math.PI) * alt * 1.2;
        return <rect key={i} x={x - 16} y={base - h - 10 * r} width={26 + 16 * r} height={14 + 10 * r} fill={r < 0.5 ? "#8c8478" : "#a0644a"} transform={`rotate(${(r - 0.5) * 60} ${x} ${base - h})`} />;
      })}
    </g>
  );
};
/** Fábrica com telhado em serra e chaminés. */
export const Fabrica: React.FC<{ x: number; base: number; larg: number; alt: number; cor?: string; chamines?: number }> = ({ x, base, larg, alt, cor = "#9a7b62", chamines = 3 }) => {
  const dentes = Math.max(3, Math.round(larg / 90));
  let d = `M${x} ${base} L${x} ${base - alt}`;
  for (let i = 0; i < dentes; i++) { const a = x + (larg * i) / dentes, b = x + (larg * (i + 1)) / dentes; d += ` L${a + (b - a) * 0.75} ${base - alt - 50} L${a + (b - a) * 0.75} ${base - alt} L${b} ${base - alt}`; }
  d += ` L${x + larg} ${base}Z`;
  return (
    <g>
      {Array.from({ length: chamines }, (_, i) => <rect key={i} x={x + larg * (0.15 + i * 0.3)} y={base - alt - 230} width="34" height="230" fill={cor} />)}
      <path d={d} fill={cor} />
      {Array.from({ length: Math.floor(larg / 70) }, (_, i) => <rect key={i} x={x + 24 + i * 70} y={base - alt * 0.7} width="40" height={alt * 0.4} fill="#3a2c22" />)}
    </g>
  );
};

// ---------------- máquinas ----------------
/** Avião de mergulho/bombardeiro em perfil, olhando para a direita (dir=-1 vira). */
export const Aviao: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; cor?: string; inclina?: number; tipo?: "alemao" | "ju52" }> = ({ x, y, s = 1, dir = 1, cor = "#6b7466", inclina = 0, tipo = "alemao" }) => {
  const t = useT();
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${inclina})`}>
      <path d="M-120 -6 L-142 -54 L-112 -54 L-88 -10Z" fill={cor} />
      <path d="M-130 -6 Q-60 -28 90 -20 Q132 -12 132 0 Q122 12 90 13 Q-60 18 -130 4Z" fill={cor} />
      <path d="M-130 4 Q-60 18 90 13 Q122 12 132 0 Q60 10 -130 0Z" fill="#000" opacity="0.15" />
      <path d="M0 -20 Q36 -44 74 -20Z" fill="#a9c1cf" />
      <ellipse cx="10" cy="4" rx="84" ry="9" fill="#000" opacity="0.25" />
      {tipo === "alemao" && <path d="M44 10 L50 42 L66 42 L58 10Z" fill={cor} />}
      {tipo === "ju52" && <path d="M-40 -18 L120 -18 L120 -6 L-40 -6Z" fill="#000" opacity="0.08" />}
      <g transform="translate(-58 -4)"><rect x="-12" y="-4" width="24" height="8" fill="#fff" /><rect x="-4" y="-12" width="8" height="24" fill="#fff" /><rect x="-9" y="-2" width="18" height="4" fill="#111" /><rect x="-2" y="-9" width="4" height="18" fill="#111" /></g>
      <ellipse cx="134" cy="0" rx="4" ry={36 + Math.sin(t * 40) * 6} fill="#222" opacity="0.35" />
    </g>
  );
};
export const Bomba: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -26 Q12 -10 9 14 L-9 14 Q-12 -10 0 -26Z" fill="#2b2b28" transform="rotate(180)" /><path d="M-10 -20 L10 -20 L0 -8Z" fill="#2b2b28" /></g>
);
/** Explosão que começa em `em` (s, tempo local). */
export const Explosao: React.FC<{ x: number; y: number; em: number; tam?: number }> = ({ x, y, em, tam = 120 }) => {
  const t = useT();
  const k = (t - em) / 1.1;
  if (k < 0 || k > 1) return null;
  return (
    <g>
      <circle cx={x} cy={y - tam * 0.4 * k} r={tam * (0.6 + 1.1 * k)} fill="#3a3634" opacity={0.55 * (1 - k)} />
      <circle cx={x} cy={y} r={tam * (0.3 + 0.9 * Math.min(1, k * 3))} fill="#e2541f" opacity={1 - k} />
      <circle cx={x} cy={y} r={tam * (0.2 + 0.5 * Math.min(1, k * 3))} fill="#ffd66b" opacity={1 - k * 1.3} />
    </g>
  );
};
/** Tanque em perfil (alemão Panzer III ou soviético T-34), olhando para a direita. */
export const Tanque: React.FC<{ x: number; y: number; s?: number; tipo?: "alemao" | "t34" | "sherman"; dir?: 1 | -1; anda?: boolean }> = ({ x, y, s = 1, tipo = "alemao", dir = 1, anda = true }) => {
  const t = useT();
  const cor = tipo === "alemao" ? "#5f6656" : tipo === "sherman" ? "#5a5a3a" : "#4f5a35", esc = tipo === "alemao" ? "#4a5043" : tipo === "sherman" ? "#48482e" : "#3e4729";
  const giro = anda ? t * 240 : 0, sob = anda ? Math.sin(t * 18) * 1.5 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      <rect x="-155" y="-52" width="310" height="52" rx="26" fill="#2b2b28" />
      {[-110, -66, -22, 22, 66, 110].map((wx) => (
        <g key={wx} transform={`translate(${wx} -26) rotate(${giro})`}><circle r="20" fill="#4a4a44" /><rect x="-3" y="-17" width="6" height="34" fill="#2b2b28" /></g>
      ))}
      <g transform={`translate(0 ${sob})`}>
        {tipo === "alemao"
          ? <><path d="M-150 -52 L-140 -98 L140 -98 L160 -52Z" fill={cor} /><path d="M-62 -98 L-52 -146 L56 -146 L72 -98Z" fill={esc} /><rect x="60" y="-128" width="130" height="11" fill={esc} />
              <g transform="translate(-80 -74)"><rect x="-13" y="-4" width="26" height="8" fill="#fff" /><rect x="-4" y="-13" width="8" height="26" fill="#fff" /><rect x="-10" y="-2" width="20" height="4" fill="#111" /><rect x="-2" y="-10" width="4" height="20" fill="#111" /></g></>
          : tipo === "sherman"
            ? <><path d="M-150 -52 L-140 -96 L90 -110 L160 -52Z" fill={cor} /><path d="M-60 -106 Q-56 -156 10 -158 Q60 -156 66 -108Z" fill={esc} /><rect x="56" y="-140" width="140" height="12" fill={esc} />
                <g transform="translate(-60 -76)"><circle r="24" fill="#f2f0e8" /><polygon points="0,-18 5,-6 18,-6 8,2 12,15 0,7 -12,15 -8,2 -18,-6 -5,-6" fill={cor} /></g></>
          : <><path d="M-156 -52 L-120 -100 L120 -100 L164 -52Z" fill={cor} /><path d="M-70 -100 Q-62 -150 10 -152 Q50 -150 64 -100Z" fill={esc} /><rect x="50" y="-134" width="150" height="12" fill={esc} /></>}
      </g>
    </g>
  );
};
export const Barco: React.FC<{ x: number; y: number; s?: number; t: number; n?: number }> = ({ x, y, s = 1, t, n = 5 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.4 + x) * 5}) scale(${s}) rotate(${Math.sin(t * 1.9 + x) * 2})`}>
    {Array.from({ length: n }, (_, i) => <g key={i}><circle cx={-50 + i * 25} cy={-14} r="10" fill="#e0b48c" /><path d={`M${-62 + i * 25} -16 Q${-50 + i * 25} -34 ${-38 + i * 25} -16Z`} fill="#4f5a35" /></g>)}
    <path d="M-80 -6 L80 -6 L64 18 L-64 18Z" fill="#4a3424" />
  </g>
);

// ---------------- gente ----------------
/** Soldado de corpo inteiro em perfil (origem nos pés). pose: anda | mira | rende | parado. */
export const Soldado: React.FC<{ x: number; y: number; s?: number; t: number; tipo?: "alemao" | "sovietico" | "romeno" | "americano" | "britanico"; pose?: "anda" | "mira" | "rende" | "parado" | "frio" | "corre"; dir?: 1 | -1; fase?: number; sombra?: boolean }> = ({ x, y, s = 1, t, tipo = "alemao", pose = "anda", dir = 1, fase = 0, sombra = false }) => {
  const p = pose === "anda" ? Math.sin(t * 7 + fase) : pose === "corre" ? Math.sin(t * 12 + fase) * 1.4 : pose === "frio" ? Math.sin(t * 3 + fase) * 0.4 : 0;
  const farda = sombra ? "#1d1a22" : tipo === "alemao" ? "#6d7363" : tipo === "romeno" ? "#7b6a45" : tipo === "americano" ? "#6b6a45" : tipo === "britanico" ? "#8a7a52" : "#7d7650";
  const capa = sombra ? "#1d1a22" : tipo === "alemao" ? "#59614f" : tipo === "romeno" ? "#6f6243" : tipo === "americano" ? "#55553a" : tipo === "britanico" ? "#5a5c42" : "#4f5a35";
  const pele = sombra ? "#1d1a22" : "#e6b58c", bota = sombra ? "#1d1a22" : "#2b2622";
  const longo = pose === "frio" || pose === "rende";
  return (
    <g transform={`translate(${x} ${y + Math.abs(p) * -3 * s}) scale(${s * dir} ${s}) rotate(${pose === "corre" ? 8 : 0} 0 -80)`}>
      <line x1="0" y1="-80" x2={-16 * p} y2="-4" stroke={farda} strokeWidth="13" strokeLinecap="round" />
      <line x1="0" y1="-80" x2={16 * p} y2="-4" stroke={farda} strokeWidth="13" strokeLinecap="round" />
      <rect x={-16 * p - 9} y="-12" width="22" height="12" rx="4" fill={bota} />
      <rect x={16 * p - 9} y="-12" width="22" height="12" rx="4" fill={bota} />
      <path d={longo ? "M-22 -152 L22 -152 L30 -40 L-28 -40Z" : "M-20 -152 L22 -152 L24 -76 L-22 -76Z"} fill={farda} />
      <rect x="-22" y="-92" width="46" height="8" fill="#3b2a1a" />
      <circle cx="3" cy="-170" r="16" fill={pele} />
      {tipo === "alemao" && <path d="M-16 -172 Q-14 -196 4 -198 Q22 -196 22 -176 L30 -166 L22 -166 Q4 -172 -20 -166Z" fill={capa} />}
      {tipo === "sovietico" && <path d="M-16 -170 Q-12 -198 4 -198 Q22 -196 22 -172 L26 -168 L-20 -168Z" fill={capa} />}
      {tipo === "americano" && <path d="M-17 -168 Q-14 -198 4 -199 Q22 -198 24 -168Z" fill={capa} />}
      {tipo === "britanico" && <g fill={capa}><path d="M-10 -176 Q-6 -196 4 -196 Q14 -196 18 -176Z" /><path d="M-26 -176 Q4 -184 34 -176 Q4 -170 -26 -176Z" /></g>}
      {tipo === "romeno" && <g fill={capa}><path d="M-14 -174 Q-10 -198 4 -198 Q20 -196 20 -174Z" /><path d="M-26 -174 L32 -174 L30 -168 L-24 -168Z" /></g>}
      {pose === "rende" ? (
        <g stroke={farda} strokeWidth="11" strokeLinecap="round"><line x1="0" y1="-146" x2="-12" y2="-206" /><line x1="6" y1="-146" x2="18" y2="-206" /></g>
      ) : pose === "mira" ? (
        <g><line x1="-6" y1="-150" x2="70" y2="-152" stroke="#3b2a1a" strokeWidth="8" /><line x1="2" y1="-144" x2="34" y2="-150" stroke={farda} strokeWidth="11" strokeLinecap="round" /></g>
      ) : (
        <g><line x1="-16" y1="-90" x2="34" y2="-176" stroke="#3b2a1a" strokeWidth="7" /><line x1="4" y1="-146" x2={pose === "frio" ? 14 : 22} y2="-112" stroke={farda} strokeWidth="11" strokeLinecap="round" /></g>
      )}
    </g>
  );
};
/** Torre de petróleo (Cáucaso). */
export const Poco: React.FC<{ x: number; base: number; s?: number; cor?: string }> = ({ x, base, s = 1, cor = "#2b2622" }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`} stroke={cor} strokeWidth="7" fill="none">
    <path d="M-60 0 L-10 -260 L10 -260 L60 0" />
    {[-50, -100, -150, -200].map((y) => <line key={y} x1={-60 + (-y / 260) * 50} y1={y} x2={60 - (-y / 260) * 50} y2={y} />)}
    <path d="M-50 -50 L42 -100 M-42 -100 L34 -150 M-34 -150 L26 -200" />
  </g>
);
/** Bandeira que tremula. */
export const Bandeira: React.FC<{ x: number; y: number; cor: string; t: number; alt?: number; larg?: number; estrela?: boolean }> = ({ x, y, cor, t, alt = 220, larg = 130, estrela }) => {
  const o = (k: number) => Math.sin(t * 5 + k * 3) * 10 * k;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-4" y={-alt} width="8" height={alt} fill="#3b2a1a" />
      <path d={`M4 ${-alt} Q${larg / 2} ${-alt + o(0.5)} ${larg} ${-alt + o(1)} L${larg} ${-alt + 80 + o(1)} Q${larg / 2} ${-alt + 80 + o(0.5)} 4 ${-alt + 80}Z`} fill={cor} />
      {estrela && <circle cx="34" cy={-alt + 22} r="9" fill="#e9b843" />}
    </g>
  );
};
/** A Pátria-Mãe Chama (Volgogrado, 1967): mulher com a espada erguida e o braço estendido. */
export const Estatua: React.FC<{ x: number; base: number; s?: number; cor?: string }> = ({ x, base, s = 1, cor = "#cfc8ba" }) => {
  const somb = "#a9a294";
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M-90 -40 Q-140 -260 -40 -380 L40 -380 Q120 -250 110 -40Z" fill={cor} />
      <path d="M40 -380 Q160 -330 260 -360 Q190 -280 110 -260 Q130 -160 110 -40 L60 -40 Q80 -220 40 -380Z" fill={somb} />
      <path d="M-34 -380 L34 -380 L28 -440 L-28 -440Z" fill={cor} />
      <ellipse cx="0" cy="-470" rx="34" ry="40" fill={cor} />
      <path d="M-30 -490 Q0 -530 34 -486 L40 -450 Q50 -430 70 -430" stroke={somb} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M20 -420 L130 -540" stroke={cor} strokeWidth="34" strokeLinecap="round" />
      <path d="M118 -528 L330 -760 L346 -746 L134 -514Z" fill="#e6e1d6" />
      <rect x="100" y="-540" width="50" height="14" fill={somb} transform="rotate(-48 125 -533)" />
      <path d="M-24 -420 L-210 -350" stroke={cor} strokeWidth="32" strokeLinecap="round" />
      <path d="M-210 -350 L-250 -330 M-210 -350 L-246 -360" stroke={cor} strokeWidth="16" strokeLinecap="round" />
      <path d="M-140 0 L-110 -40 L120 -40 L150 0Z" fill={somb} />
    </g>
  );
};
export { H as ALTURA };
