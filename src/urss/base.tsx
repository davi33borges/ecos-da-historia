// Peças comuns às cenas de "A queda da União Soviética".
import React from "react";
import { useT, entre, W, H } from "../roma2d/kit16";
import * as MU from "./mapaURSS";
import * as ME from "./mapaEuropa";
import { SERIF, PAPEL, TINTA, VERMELHO, DOURADO, Alfinete } from "../titanic/textos";
export { Papel, Grande, ListaG, Carimbo, Escuro } from "../titanic/base";
export { Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, Alfinete } from "../titanic/textos";
export { SERIF, PAPEL, TINTA, VERMELHO, DOURADO };

export type Cena = React.FC<{ de: number; dur: number }>;
/** Tempo global (s) dentro da cena. */
export const useG = (de: number) => useT() + de;
export const pisca = (t: number, f = 0) => { const c = (t + f * 1.7) % 4.3; return c < 0.14 ? 1 - Math.abs(c - 0.07) / 0.07 : 0; };
export const vis = (g: number, a: number, b: number, e = 0.6) => entre(g, a, a + e) * (1 - entre(g, b - e, b));
/** Interpola entre quadros-chave [tempo, ...valores]. */
export const chave = (t: number, ks: number[][]) => {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const k = entre(t, ks[i - 1][0], ks[i][0]); return ks[i].slice(1).map((v, j) => ks[i - 1][j + 1] + (v - ks[i - 1][j + 1]) * k); }
  return ks[ks.length - 1].slice(1);
};

export const VERM_SOV = "#b3312a", VERM_CLARO = "#cf6a52";
export const REPUBLICAS = ["RUS", "UKR", "BLR", "MDA", "EST", "LVA", "LTU", "GEO", "ARM", "AZE", "KAZ", "UZB", "TKM", "KGZ", "TJK"];
export const NOMES_REP: Record<string, string> = { RUS: "Rússia", UKR: "Ucrânia", BLR: "Bielorrússia", MDA: "Moldávia", EST: "Estônia", LVA: "Letônia", LTU: "Lituânia", GEO: "Geórgia", ARM: "Armênia", AZE: "Azerbaijão", KAZ: "Cazaquistão", UZB: "Uzbequistão", TKM: "Turcomenistão", KGZ: "Quirguistão", TJK: "Tajiquistão" };
export const PACTO = ["POL", "DDR", "TCH", "HUN", "ROU", "BGR"];
export const CORES_15 = ["#b3312a", "#d4a23a", "#5a8a4a", "#8a5a9a", "#3a7aa0", "#c46a3a", "#4a9a8a", "#9a4a5a", "#a08a3a", "#6a7ab0", "#b07a5a", "#5aa06a", "#c08aa0", "#7a6a4a", "#4a6a9a"];

export type Mapa = { PAISES: Record<string, string>; CENTRO: Record<string, [number, number]>; proj: (lon: number, lat: number) => [number, number] };
export const URSS: Mapa = MU, EUROPA: Mapa = ME;

export type CorPais = (cod: string) => string | undefined;
/** Mapa de países com câmera (centro em lon/lat e zoom). `filhos` desenha por cima em coordenadas do mapa e recebe o zoom. */
export const MapaPaises: React.FC<{ mapa: Mapa; lon: number; lat: number; z: number; cor?: CorPais; terra?: string; mar?: string; borda?: string; filhos?: (z: number) => React.ReactNode }> = ({ mapa, lon, lat, z, cor, terra = "#dccba6", mar = "#2c4656", borda = "#8a7656", filhos }) => {
  const [cx, cy] = mapa.proj(lon, lat);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
      <rect width={W} height={H} fill={mar} />
      <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>
        {Array.from({ length: 36 }, (_, i) => <line key={"m" + i} x1={-4000 + i * 240} y1={-4000} x2={-4000 + i * 240} y2={6000} stroke="#fff" strokeOpacity="0.045" strokeWidth={2 / z} />)}
        {Array.from({ length: 36 }, (_, i) => <line key={"p" + i} x1={-4000} y1={-4000 + i * 240} x2={8000} y2={-4000 + i * 240} stroke="#fff" strokeOpacity="0.045" strokeWidth={2 / z} />)}
        {Object.entries(mapa.PAISES).map(([cod, d]) => <path key={"s" + cod} d={d} fill="#000" opacity="0.16" transform={`translate(${4 / z} ${6 / z})`} />)}
        {Object.entries(mapa.PAISES).map(([cod, d]) => <path key={cod} d={d} fill={cor?.(cod) ?? terra} stroke={borda} strokeWidth={1.4 / z} strokeLinejoin="round" />)}
        {filhos?.(z)}
      </g>
    </svg>
  );
};

/** Nome escrito no mapa, com contorno de papel. Tamanho constante na tela. */
export const NomeMapa: React.FC<{ mapa: Mapa; lon: number; lat: number; z: number; g: number; em: number; ate?: number; texto: string; tam?: number; cor?: string; caixa?: boolean }> = ({ mapa, lon, lat, z, g, em, ate = 1e9, texto, tam = 34, cor = TINTA, caixa = true }) => {
  const k = vis(g, em, ate, 0.4);
  if (k <= 0) return null;
  const [x, y] = mapa.proj(lon, lat);
  return <text x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={tam / z} letterSpacing={caixa ? 3 / z : 0} fill={cor} stroke={PAPEL} strokeWidth={6 / z} paintOrder="stroke" opacity={k}>{caixa ? texto.toUpperCase() : texto}</text>;
};

/** Alfinete posicionado por lon/lat. */
export const Pino: React.FC<{ mapa: Mapa; lon: number; lat: number; z: number; g: number; em: number; ate?: number; nome: string; sub?: string; lado?: 1 | -1 }> = ({ mapa, lon, lat, ...r }) => {
  const [x, y] = mapa.proj(lon, lat);
  return <Alfinete x={x} y={y} z={r.z} t={r.g} em={r.em} ate={r.ate} nome={r.nome} sub={r.sub} lado={r.lado} />;
};

/** Linha que se desenha entre pontos (lon/lat), com ponta opcional. */
export const Linha: React.FC<{ mapa: Mapa; pontos: [number, number][]; z: number; k: number; cor?: string; larg?: number; tracejada?: boolean; seta?: boolean }> = ({ mapa, pontos, z, k, cor = VERMELHO, larg = 8, tracejada, seta }) => {
  if (k <= 0) return null;
  const p = pontos.map(([lo, la]) => mapa.proj(lo, la));
  const segs = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
  let resta = segs.reduce((a, b) => a + b, 0) * Math.min(1, k), d = `M${p[0][0]} ${p[0][1]}`, fim = p[0], ang = 0;
  for (let i = 0; i < segs.length && resta > 0; i++) {
    const f = Math.min(1, resta / segs[i]);
    fim = [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f];
    ang = Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]); d += ` L${fim[0]} ${fim[1]}`; resta -= segs[i];
  }
  const l = larg / z, c = Math.cos(ang), s = Math.sin(ang), L = l * 2.2, A = l * 1.6;
  return (
    <g>
      <path d={d} fill="none" stroke={cor} strokeWidth={l} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={tracejada ? `${l * 1.6} ${l * 1.2}` : undefined} />
      {seta && <path d={`M${fim[0] + c * L} ${fim[1] + s * L} L${fim[0] - s * A} ${fim[1] + c * A} L${fim[0] + s * A} ${fim[1] - c * A}Z`} fill={cor} />}
    </g>
  );
};

/** Mistura duas cores hex. */
export const mistura = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, "0")).join("");
};

export const LUGAR: Record<string, [number, number]> = {
  moscou: [37.62, 55.75], leningrado: [30.31, 59.94], kiev: [30.52, 50.45], minsk: [27.56, 53.9], vilnius: [25.28, 54.69], riga: [24.1, 56.95], tallinn: [24.75, 59.44],
  tbilisi: [44.79, 41.72], erevan: [44.51, 40.18], baku: [49.87, 40.41], almaAta: [76.95, 43.24], chernobyl: [30.1, 51.39], forsmark: [18.17, 60.4],
  berlim: [13.4, 52.52], varsovia: [21.01, 52.23], budapeste: [19.04, 47.5], praga: [14.42, 50.08], bucareste: [26.1, 44.43], sofia: [23.32, 42.7],
  leipzig: [12.37, 51.34], timisoara: [21.23, 45.75], helsinque: [24.94, 60.17], cabul: [69.17, 34.53], foros: [33.79, 44.39], viskuli: [23.83, 52.57],
  reykjavik: [-21.9, 64.15], londres: [-0.12, 51.5], sopron: [16.6, 47.68], nagorno: [46.75, 39.82],
};
