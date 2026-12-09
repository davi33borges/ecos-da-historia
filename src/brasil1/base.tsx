// Peças comuns às cenas de "O Brasil antes de Cabral" (Parte 1).
import React from "react";
import { AbsoluteFill } from "remotion";
import { entre, W, H } from "../roma2d/kit16";
import * as MA from "./mapaAtl";
import { MapaPaises, NomeMapa, Pino, Linha, mistura, type Mapa, type Cena, useG, TituloCapitulo, Escuro, SERIF, PAPEL, TINTA, VERMELHO, DOURADO } from "../urss/base";
import { Palco } from "../afeg/base";
import { PessoaBR, type CorpoBR } from "./PessoaBR";
import { ELENCO_BR } from "./elenco";
export { useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, MapaPaises, NomeMapa, Pino, Linha, mistura, SERIF, PAPEL, TINTA, VERMELHO, DOURADO } from "../urss/base";
export type { Cena, Mapa } from "../urss/base";
export { Palco, foco, viagem, boca, Sepia, LinhaTempo, FundoEscuro, Ficha } from "../afeg/base";
export { entre, W, H };

export const ATL: Mapa = MA;
export const LUGAR: Record<string, [number, number]> = {
  lagoaSanta: [-43.9, -19.6], capivara: [-42.55, -8.83], marajo: [-49.5, -0.9], acre: [-67.8, -10], xingu: [-53, -12.2], lisboa: [-9.14, 38.72],
  pascoal: [-39.4, -16.9], portoSeguro: [-39.06, -16.45], caboVerde: [-23.5, 15.1], saoVicente: [-46.39, -23.96], salvador: [-38.5, -12.97],
  saoPaulo: [-46.63, -23.55], rio: [-43.2, -22.9], recife: [-34.88, -8.05], luanda: [13.23, -8.84], congo: [12.4, -6.0], mina: [-1.35, 5.08],
  palmares: [-36.08, -9.25], amsterda: [4.9, 52.37], novaYork: [-74.0, 40.7], guaira: [-54.25, -24.08], ouroPreto: [-43.5, -20.39],
  diamantina: [-43.6, -18.24], congonhas: [-43.86, -20.5], cuiaba: [-56.1, -15.6], goias: [-50.14, -15.93], madri: [-3.7, 40.4], londres: [-0.12, 51.5],
  porto: [-8.61, 41.15], santos: [-46.33, -23.96], ipiranga: [-46.61, -23.59], belem: [-48.5, -1.45], saoLuis: [-44.3, -2.53], oeiras: [-42.13, -7.02],
  paris: [2.35, 48.86], viena: [16.37, 48.2], beringia: [-168, 65], cabul: [69, 34], calicute: [75.78, 11.25], olinda: [-34.85, -8.0], guanabara: [-43.15, -22.85],
  caribe: [-70, 18], sevilha: [-5.98, 37.39], boaEsperanca: [18.47, -34.36],
};
export const L = (id: string) => LUGAR[id];
export const TORDESILHAS = -46.5;
export const VERDE_BR = "#5a8a4a", PORTUGAL = "#3a6a9a", ESPANHA = "#c8a03a";

/** Mapa do Atlântico (Américas, Europa e África) com câmera em lon/lat. */
export const MapaBR: React.FC<{ lon?: number; lat?: number; z?: number; cor?: (c: string) => string | undefined; filhos?: (z: number) => React.ReactNode; mar?: string }> = ({ lon = -45, lat = -12, z = 1, cor, filhos, mar }) => (
  <MapaPaises mapa={ATL} lon={lon} lat={lat} z={z} cor={cor} filhos={filhos} mar={mar} />
);
/** Cor de países: cada código recebe [cor, instante em que acende]. */
export const pinta = (g: number, mapa: Record<string, [string, number]>, base = "#dccba6") => (c: string) => (mapa[c] ? mistura(base, mapa[c][0], entre(g, mapa[c][1], mapa[c][1] + 0.8)) : undefined);
export const PinoL: React.FC<{ z: number; g: number; l: string; em: number; ate?: number; nome: string; sub?: string; lado?: 1 | -1 }> = ({ l, ...r }) => <Pino mapa={ATL} lon={L(l)[0]} lat={L(l)[1]} {...r} />;
export const NomeL: React.FC<{ z: number; g: number; lon: number; lat: number; em: number; ate?: number; texto: string; tam?: number; cor?: string }> = (p) => <NomeMapa mapa={ATL} {...p} />;
export const Rota: React.FC<{ pontos: [number, number][]; z: number; k: number; cor?: string; larg?: number; tracejada?: boolean; seta?: boolean }> = (p) => <Linha mapa={ATL} {...p} />;
export const px = (lon: number, lat: number) => ATL.proj(lon, lat);

/** Pessoa do elenco por id. */
export type IdBR = keyof typeof ELENCO_BR;
export const P: React.FC<{ id: IdBR; x: number; y: number; s?: number; virado?: boolean } & Partial<CorpoBR>> = ({ id, x, y, s = 1, ...r }) => (
  <PessoaBR x={x} y={y} s={s} {...ELENCO_BR[id].visual} {...(r as CorpoBR)} />
);
export const boca2 = (g: number, ativo = true) => (ativo ? Math.max(0, Math.sin(g * 11) * 0.5 + Math.sin(g * 7.3) * 0.4) : 0);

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

/** Texto grande que aparece palavra por palavra (citação "digitada"). */
export const Digitado: React.FC<{ g: number; em: number; ate: number; texto: string; fonte?: string; y?: number; tam?: number; vel?: number; escuro?: boolean }> = ({ g, em, ate, texto, fonte, y = 380, tam = 64, vel = 24, escuro = true }) => {
  const k = entre(g, em, em + 0.4) * (1 - entre(g, ate - 0.5, ate));
  if (k <= 0) return null;
  const n = Math.floor(Math.max(0, g - em) * vel);
  return (
    <div style={{ position: "absolute", left: 160, right: 160, top: y, textAlign: "center", opacity: k, fontFamily: SERIF }}>
      <div style={{ display: "inline-block", background: escuro ? "rgba(16,12,8,.62)" : "rgba(239,230,210,.92)", padding: "20px 40px", borderRadius: 6 }}>
        <div style={{ fontSize: tam, fontStyle: "italic", fontWeight: 600, color: escuro ? "#f4ecda" : TINTA, lineHeight: 1.15 }}>
          {texto.slice(0, n)}<span style={{ opacity: 0 }}>{texto.slice(n)}</span>
        </div>
        {fonte && <div style={{ fontSize: 26, letterSpacing: 4, color: escuro ? "#e6d2a8" : VERMELHO, fontWeight: 700, marginTop: 10, textTransform: "uppercase", opacity: entre(g, em + texto.length / vel, em + texto.length / vel + 0.5) }}>{fonte}</div>}
      </div>
    </div>
  );
};

/** Bloco SVG por cima da tela (coordenadas 1920x1080). */
export const Sobre: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>{children}</svg>
);

/** Barra de comparação (duas ou mais barras horizontais que crescem). */
export const Barras: React.FC<{ g: number; em: number; itens: { rotulo: string; valor: number; cor?: string; texto?: string }[]; x?: number; y?: number; larg?: number; max?: number }> = ({ g, em, itens, x = 360, y = 380, larg = 1200, max }) => {
  const M = max ?? Math.max(...itens.map((i) => i.valor));
  return (
    <Sobre>
      {itens.map((it, i) => {
        const k = entre(g, em + i * 0.5, em + i * 0.5 + 1.2);
        return (
          <g key={i} transform={`translate(${x} ${y + i * 120})`} opacity={entre(g, em + i * 0.5, em + i * 0.5 + 0.3)}>
            <text x="-24" y="48" textAnchor="end" fontFamily={SERIF} fontWeight={700} fontSize="42" fill={PAPEL}>{it.rotulo}</text>
            <rect x="0" y="0" width={(larg * it.valor * k) / M} height="70" rx="6" fill={it.cor ?? VERMELHO} />
            <text x={(larg * it.valor * k) / M + 20} y="50" fontFamily={SERIF} fontWeight={700} fontSize="44" fill={DOURADO}>{it.texto ?? ""}</text>
          </g>
        );
      })}
    </Sobre>
  );
};
