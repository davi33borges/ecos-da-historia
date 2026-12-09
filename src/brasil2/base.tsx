// Peças comuns às cenas de "Do Império a Vargas" (Parte 2). Reaproveita a base da Parte 1.
import React from "react";
import { AbsoluteFill } from "remotion";
import { LUGAR as LUGAR1, ATL, MapaBR } from "../brasil1/base";
import { Pino, Escuro, TituloCapitulo, useG, entre, Palco, SERIF, PAPEL, TINTA, VERMELHO, DOURADO, W, H } from "../brasil1/base";
import { PessoaB2, ELENCO_B2, type CorpoB2 } from "./elenco";
export {
  useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, MapaPaises, NomeMapa, Pino, Linha, mistura,
  SERIF, PAPEL, TINTA, VERMELHO, DOURADO, Palco, foco, viagem, boca, Sepia, LinhaTempo, FundoEscuro, Ficha, entre, W, H, ATL, MapaBR, pinta, NomeL, Rota, px, Digitado, Sobre, Barras, boca2,
} from "../brasil1/base";
export type { Cena, Mapa } from "../brasil1/base";

export const LUGAR: Record<string, [number, number]> = {
  ...LUGAR1,
  ilhaFiscal: [-43.17, -22.9], petropolis: [-43.18, -22.5], fortaleza: [-38.52, -3.73], montevideu: [-56.16, -34.9], buenosAires: [-58.38, -34.6],
  assuncao: [-57.58, -25.28], humaita: [-58.5, -27.06], riachuelo: [-58.7, -27.6], tuiuti: [-58.35, -27.25], cerroCora: [-56.0, -22.65], acostaNu: [-57.0, -25.6],
  corrientes: [-58.83, -27.47], cuiaba2: [-56.1, -15.6], portoAlegre: [-51.23, -30.03], laguna: [-48.78, -28.48], canudos: [-39.3, -9.95], jabaquara: [-46.36, -23.98],
  contestado: [-50.8, -26.8], copacabana: [-43.19, -22.98], recife2: [-34.88, -8.05], joaoPessoa: [-34.86, -7.12], beloHorizonte: [-43.94, -19.92],
  voltaRedonda: [-44.1, -22.52], aracaju: [-37.07, -10.91], napoles: [14.27, 40.85], monteCastello: [10.95, 44.2], berlim: [13.4, 52.52], novaYork: [-74.0, 40.7],
  livramento: [-55.53, -30.89], cisplatina: [-56, -33], uruguaiana: [-57.08, -29.75],
};
export const L = (id: string) => LUGAR[id];
export const PinoL: React.FC<{ z: number; g: number; l: string; em: number; ate?: number; nome: string; sub?: string; lado?: 1 | -1 }> = ({ l, ...r }) => <Pino mapa={ATL} lon={L(l)[0]} lat={L(l)[1]} {...r} />;

export type IdB2 = keyof typeof ELENCO_B2;
export const P: React.FC<{ id: IdB2; x: number; y: number; s?: number; virado?: boolean } & Partial<CorpoB2>> = ({ id, x, y, s = 1, ...r }) => (
  <PessoaB2 x={x} y={y} s={s} {...ELENCO_B2[id].visual} {...(r as CorpoB2)} />
);

/** Título de capítulo sobre um cenário escurecido. */
export const Cap: React.FC<{ de: number; dur: number; numero: string; titulo: string; fundo: React.ReactNode }> = ({ de, dur, numero, titulo, fundo }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.04 + 0.06 * entre(g, de, de + dur)}>{fundo}</Palco>
      <Escuro k={0.6} />
      <TituloCapitulo t={g - de} numero={numero} titulo={titulo} ate={dur - 0.2} />
    </AbsoluteFill>
  );
};

/** Lista de itens que aparecem riscados (X) — "não houve terra, não houve escola...". */
export const Riscados: React.FC<{ g: number; itens: [number, string][]; ate: number; x?: number; y?: number; tam?: number }> = ({ g, itens, ate, x = 640, y = 260, tam = 64 }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
    {itens.map(([em, t], i) => {
      const k = entre(g, em, em + 0.4) * (1 - entre(g, ate - 0.5, ate)), r = entre(g, em + 0.5, em + 0.9);
      return (
        <g key={i} opacity={k} transform={`translate(${x} ${y + i * (tam + 40)})`}>
          <text x="0" y="0" fontFamily={SERIF} fontWeight={700} fontSize={tam} fill={PAPEL}>{t}</text>
          <path d={`M-10 ${-tam * 0.32} L${(t.length * tam * 0.5) * r} ${-tam * 0.32}`} stroke={VERMELHO} strokeWidth="9" strokeLinecap="round" />
        </g>
      );
    })}
  </svg>
);
/** Placa de cartaz/manchete de época, papel amarelado. */
export const Cartaz: React.FC<{ x: number; y: number; w?: number; h?: number; titulo: string; sub?: string; k?: number; rot?: number; cor?: string }> = ({ x, y, w = 560, h = 380, titulo, sub, k = 1, rot = -2, cor = "#efe2c0" }) => (
  <g opacity={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.9 + 0.1 * k})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} fill="#00000030" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={cor} stroke="#8a7a5a" strokeWidth="3" />
    <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} fill="none" stroke={TINTA} strokeWidth="2" />
    <text x="0" y={sub ? -14 : 14} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={Math.min(76, (w * 1.6) / Math.max(6, titulo.length))} fill={TINTA}>{titulo}</text>
    {sub && <text x="0" y="56" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="34" fill={VERMELHO}>{sub}</text>}
  </g>
);
export { DOURADO as OURO };
