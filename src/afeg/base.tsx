// Peças comuns às cenas do vídeo do Afeganistão.
import React from "react";
import { Camera, entre, W, H } from "../roma2d/kit16";
import * as MA from "./mapaAfeg";
import * as MU from "./mapaMundo";
import { MapaPaises, type Mapa, SERIF, PAPEL, TINTA, VERMELHO, DOURADO } from "../urss/base";
import { PessoaAfeg, type CorpoAfeg } from "./PessoaAfeg";
import { ELENCO_AFEG } from "./elenco";
export { useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, MapaPaises, NomeMapa, Pino, Linha, mistura, SERIF, PAPEL, TINTA, VERMELHO, DOURADO } from "../urss/base";
export type { Cena, Mapa } from "../urss/base";
export { entre, W, H };

export const AF: Mapa = MA, MUNDO: Mapa = MU;
export const LUGAR: Record<string, [number, number]> = {
  cabul: [69.17, 34.53], kandahar: [65.71, 31.61], herat: [62.2, 34.35], mazar: [67.11, 36.71], jalalabad: [70.45, 34.43], bamiyan: [67.83, 34.82],
  panjshir: [69.75, 35.35], zaranj: [61.88, 30.96], kunduz: [68.86, 36.73], khost: [69.92, 33.34], peshawar: [71.58, 34.01], quetta: [67.0, 30.18],
  islamabad: [73.05, 33.69], termez: [67.28, 37.22], kushka: [62.35, 35.27], doha: [51.53, 25.29], teera: [51.39, 35.69], riad: [46.72, 24.71],
  bonn: [7.1, 50.73], novaYork: [-74.0, 40.7], haia: [4.3, 52.08], moscou: [37.62, 55.75], cairo: [31.24, 30.04], ancara: [32.86, 39.93],
  roma: [12.5, 41.9], paris: [2.35, 48.86], londres: [-0.12, 51.5], berlim: [13.4, 52.52], istambul: [28.98, 41.0], damasco: [36.29, 33.51],
};
export const AFG_VERDE = "#5a7a4a", TALIBA = "#2e2e30", SOV = "#b3312a";

/** Mapa da região com câmera em lon/lat. */
export const MapaAf: React.FC<{ lon?: number; lat?: number; z?: number; cor?: (c: string) => string | undefined; filhos?: (z: number) => React.ReactNode; mundo?: boolean }> = ({ lon = 67, lat = 33.5, z = 1, cor, filhos, mundo }) => (
  <MapaPaises mapa={mundo ? MUNDO : AF} lon={lon} lat={lat} z={z} cor={cor} filhos={filhos} />
);

/** Pessoa do elenco por id. */
export const P: React.FC<{ id: keyof typeof ELENCO_AFEG; x: number; y: number; s?: number } & Partial<CorpoAfeg> & { virado?: boolean }> = ({ id, x, y, s = 1, ...r }) => (
  <PessoaAfeg x={x} y={y} s={s} {...ELENCO_AFEG[id].visual} {...r} />
);
export const boca = (g: number, ativo = true) => (ativo ? Math.max(0, Math.sin(g * 11) * 0.5 + Math.sin(g * 7.3) * 0.4) : 0);

/** Palco com câmera: SVG de 1920x1080 dentro de uma câmera que se move. */
export const Palco: React.FC<{ z?: number; x?: number; y?: number; tremor?: number; children: React.ReactNode }> = ({ z = 1, x = 0, y = 0, tremor = 0, children }) => (
  <Camera z={z} x={x} y={y} tremor={tremor}>{children}</Camera>
);
/** Câmera que centraliza o ponto (px, py) com zoom z. */
export const foco = (px: number, py: number, z: number) => ({ z, x: W / 2 - px, y: H / 2 - py });
/** Interpola dois enquadramentos [px, py, z] com k de 0 a 1. */
export const viagem = (a: number[], b: number[], k: number) => foco(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);

const PELE = "#d9a47e", PELE2 = "#c8926c", PELE3 = "#e2b28c";
/** Figurantes genéricos (sem rosto de pessoa real). */
export const FIG: Record<string, CorpoAfeg> = {
  anciao: { traje: "casaco", cor: "#8a8270", calca: "#a09886", cabelo: "#9a948c", corBarba: "#d4ccc0", barbaLonga: true, chapeuAf: "turbante", corTurbante: "#efeae0", pele: PELE2 },
  mula: { traje: "casaco", cor: "#d8d0c0", calca: "#d8d0c0", colete: "#3a3a3e", cabelo: "#2a2220", corBarba: "#3a302a", barbaLonga: true, chapeuAf: "turbante", corTurbante: "#f0ece2", pele: PELE },
  chefe: { traje: "casaco", cor: "#6a5e4a", calca: "#a09886", colete: "#3e3a30", cabelo: "#2a2220", barba: "cheia", chapeuAf: "turbante", corTurbante: "#c8b89a", pele: PELE2, largura: 1.08 },
  homem: { traje: "casaco", cor: "#8a8270", calca: "#a09886", cabelo: "#2a2220", barba: "aparada", chapeuAf: "pakol", pele: PELE },
  homem60: { traje: "terno", cor: "#4a4a52", gravata: "#6a2a2a", cabelo: "#2a2220", penteado: "repartido", bigode: "fino", pele: PELE3 },
  mulher: { traje: "vestido", cor: "#6a4a5a", cabelo: "#2a201c", penteado: "curto", veu: "#8a6a7a", pele: PELE3, altura: 0.9 },
  mulher60: { traje: "vestido", cor: "#3a6a7a", cabelo: "#241c1a", penteado: "ondulado", pele: PELE3, altura: 0.9 },
  medica60: { traje: "vestido", cor: "#f2f0ea", cabelo: "#2a201c", penteado: "coque", pele: PELE, altura: 0.9 },
  professora: { traje: "vestido", cor: "#3a3a44", cabelo: "#2a201c", penteado: "curto", veu: "#5a4a5a", pele: PELE, altura: 0.92 },
  menina1920: { traje: "vestido", cor: "#7a5a4a", cabelo: "#2a201c", penteado: "curto", veu: "#efe8d8", pele: PELE3, altura: 0.74, livros: true },
  menino: { traje: "casaco", cor: "#d8d0c0", calca: "#d8d0c0", cabelo: "#2a201c", penteado: "curto", pele: PELE2, altura: 0.7, largura: 0.9 },
  soldadoSov: { traje: "casaco", cor: "#6a6a4a", calca: "#5a5a3e", cabelo: "#6a4a30", penteado: "curto", chapeu90: "capacete", fuzil: true, pele: "#ecc4a8" },
  oficialAfg: { traje: "oficial", cor: "#5a6044", galoes: 2, cabelo: "#2a2220", penteado: "curto", bigode: "grosso", pele: PELE },
};
export const F: React.FC<{ f: keyof typeof FIG; x: number; y: number; s?: number } & Partial<CorpoAfeg> & { virado?: boolean }> = ({ f, x, y, s = 1, ...r }) => (
  <PessoaAfeg x={x} y={y} s={s} {...FIG[f]} {...r} />
);

/** Tom sépia por cima (cenas do passado distante). */
export const Sepia: React.FC<{ k?: number }> = ({ k = 0.35 }) => <div style={{ position: "absolute", inset: 0, background: "#8a6a3a", mixBlendMode: "color", opacity: k }} />;

/** Rádio antigo de mesa. */
export const Radio: React.FC<{ x: number; y: number; s?: number; t: number; som?: number }> = ({ x, y, s = 1, t, som = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-180" y="-150" width="360" height="200" rx="26" fill="#6a4a2a" /><rect x="-150" y="-120" width="180" height="140" rx="14" fill="#c8b48a" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-140 ${-100 + i * 22} L20 ${-100 + i * 22}`} stroke="#8a744e" strokeWidth="4" />)}
    <circle cx="100" cy="-80" r="26" fill="#3a2a1a" /><circle cx="100" cy="-10" r="18" fill="#3a2a1a" />
    {som > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${200 + k * 34} -120 Q${240 + k * 34} -50 ${200 + k * 34} 20`} stroke="#f4ecda" strokeWidth="6" fill="none" opacity={som * (0.5 + 0.5 * Math.sin(t * 6 - k))} />)}
  </g>
);

/** Pipa colorida. */
export const Pipa: React.FC<{ x: number; y: number; s?: number; cor?: string; t: number; riscada?: number }> = ({ x, y, s = 1, cor = "#c83a3a", t, riscada = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2) * 10}) rotate(${Math.sin(t * 1.4) * 8}) scale(${s})`}>
    <path d="M0 -80 L60 0 L0 90 L-60 0Z" fill={cor} /><path d="M0 -80 L0 90 M-60 0 L60 0" stroke="#00000040" strokeWidth="3" />
    <path d={`M0 90 Q30 160 -10 230 Q-40 300 10 380`} stroke="#3a3a3a" strokeWidth="2" fill="none" />
    {riscada > 0 && <path d={`M-90 -90 L${-90 + 180 * riscada} ${-90 + 180 * riscada}`} stroke={VERMELHO} strokeWidth="16" strokeLinecap="round" />}
  </g>
);

/** Ícone grande riscado (proibido). */
export const Proibido: React.FC<{ x: number; y: number; r?: number; k: number; children?: React.ReactNode; rotulo?: string }> = ({ x, y, r = 120, k, children, rotulo }) => (
  <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * k})`} opacity={k}>
    <circle r={r} fill="#f4ecda" />
    {children}
    <circle r={r} fill="none" stroke={VERMELHO} strokeWidth={r * 0.14} /><path d={`M${-r * 0.7} ${-r * 0.7} L${r * 0.7} ${r * 0.7}`} stroke={VERMELHO} strokeWidth={r * 0.14} />
    {rotulo && <text y={r + 56} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="40" fill="#f4ecda" stroke="#000" strokeWidth="6" paintOrder="stroke">{rotulo}</text>}
  </g>
);

/** Ícones simples para usar dentro de Proibido. */
export const Icone: React.FC<{ tipo: "tv" | "musica" | "foto" | "pipa" | "escola" | "trabalho" | "parque" | "voz" | "livro" | "viagem" | "salao" | "ong" }> = ({ tipo }) => {
  const c = TINTA;
  switch (tipo) {
    case "tv": return <g><rect x="-60" y="-46" width="120" height="84" rx="10" fill={c} /><rect x="-48" y="-36" width="96" height="62" fill="#6a8aa0" /><path d="M-20 -70 L0 -48 L20 -70" stroke={c} strokeWidth="5" fill="none" /></g>;
    case "musica": return <g fill={c}><ellipse cx="-30" cy="40" rx="20" ry="15" /><ellipse cx="34" cy="26" rx="20" ry="15" /><path d="M-12 40 L-12 -50 L52 -64 L52 26 L46 26 L46 -50 L-6 -38 L-6 40Z" /></g>;
    case "foto": return <g><rect x="-62" y="-40" width="124" height="86" rx="12" fill={c} /><rect x="-26" y="-56" width="52" height="20" fill={c} /><circle cy="4" r="28" fill="#6a8aa0" /></g>;
    case "pipa": return <g><path d="M0 -60 L44 0 L0 66 L-44 0Z" fill="#c83a3a" /><path d="M0 66 Q20 90 -6 110" stroke={c} strokeWidth="3" fill="none" /></g>;
    case "escola": return <g fill={c}><path d="M-70 -20 L0 -64 L70 -20Z" /><rect x="-56" y="-20" width="112" height="70" /><rect x="-14" y="10" width="28" height="40" fill="#f4ecda" /></g>;
    case "trabalho": return <g fill={c}><rect x="-60" y="-30" width="120" height="80" rx="10" /><rect x="-24" y="-52" width="48" height="26" rx="6" fill="none" stroke={c} strokeWidth="10" /></g>;
    case "parque": return <g stroke={c} strokeWidth="8" fill="none"><path d="M-60 60 L-40 -50 L40 -50 L60 60" /><path d="M0 -50 L0 30 M-20 30 L20 30" /></g>;
    case "voz": return <g fill={c}><path d="M-50 -20 L-20 -20 L20 -56 L20 56 L-20 20 L-50 20Z" /><path d="M40 -30 Q60 0 40 30" stroke={c} strokeWidth="8" fill="none" /></g>;
    case "livro": return <g><path d="M-64 -40 Q-30 -54 0 -40 Q30 -54 64 -40 L64 50 Q30 36 0 50 Q-30 36 -64 50Z" fill={c} /><path d="M0 -40 L0 50" stroke="#f4ecda" strokeWidth="5" /></g>;
    case "viagem": return <g fill={c}><path d="M-60 20 L-40 -20 L40 -20 L60 20 L60 40 L-60 40Z" /><circle cx="-34" cy="44" r="14" fill="#f4ecda" stroke={c} strokeWidth="6" /><circle cx="34" cy="44" r="14" fill="#f4ecda" stroke={c} strokeWidth="6" /></g>;
    case "salao": return <g fill={c}><circle cx="-24" cy="30" r="20" fill="none" stroke={c} strokeWidth="8" /><circle cx="24" cy="30" r="20" fill="none" stroke={c} strokeWidth="8" /><path d="M-14 14 L30 -60 M14 14 L-30 -60" stroke={c} strokeWidth="9" /></g>;
    case "ong": return <g><circle r="56" fill={c} /><path d="M-14 -36 L14 -36 L14 -14 L36 -14 L36 14 L14 14 L14 36 L-14 36 L-14 14 L-36 14 L-36 -14 L-14 -14Z" fill="#f4ecda" /></g>;
  }
};

/** Linha do tempo horizontal com marcos que acendem. */
export const LinhaTempo: React.FC<{ g: number; marcos: { ano: string; rotulo: string; em: number }[]; y?: number; ativo?: number }> = ({ g, marcos, y = 560 }) => {
  const x0 = 160, x1 = 1760;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
      <line x1={x0} y1={y} x2={x0 + (x1 - x0) * entre(g, marcos[0].em - 0.6, marcos[0].em + 0.4)} y2={y} stroke={DOURADO} strokeWidth="8" strokeLinecap="round" />
      {marcos.map((m, i) => {
        const x = x0 + ((x1 - x0) * i) / (marcos.length - 1), k = entre(g, m.em, m.em + 0.5);
        return (
          <g key={i} opacity={k} transform={`translate(${x} ${y})`}>
            <circle r={18 * k + 4} fill={VERMELHO} stroke={PAPEL} strokeWidth="5" />
            <text y={i % 2 ? 80 : -46} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="46" fill={PAPEL}>{m.ano}</text>
            <text y={i % 2 ? 124 : -98} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="30" fill="#d8ccb0">{m.rotulo}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** Fundo escuro com montanhas desfocadas, para títulos e textos. */
export const FundoEscuro: React.FC<{ g: number }> = ({ g }) => (
  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 60%, #2e2a26 0%, #0e0c0a 80%)" }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", opacity: 0.25 }}>
      {[0, 1, 2].map((k) => <path key={k} d={`M-100 ${1080} L${200 + k * 90 - g * 2} ${640 + k * 60} L${600 - g * 2} ${760 + k * 30} L${1000 + k * 60 - g * 2} ${600 + k * 70} L${1500 - g * 2} ${780} L${2000} ${650 + k * 50} L2100 1080Z`} fill={["#4a4440", "#3a3430", "#2a2622"][k]} />)}
    </svg>
  </div>
);

/** Ficha/documento de papel genérico com campos. */
export const Ficha: React.FC<{ x: number; y: number; s?: number; rot?: number; titulo: string; campos: [string, string][]; k?: number; destaque?: number }> = ({ x, y, s = 1, rot = -3, titulo, campos, k = 1, destaque = -1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={k}>
    <rect x="-300" y="-200" width="600" height={120 + campos.length * 76} fill="#f6f0e0" stroke="#c8b88e" strokeWidth="4" />
    <text x="-260" y="-140" fontFamily={SERIF} fontWeight={700} fontSize="40" fill={TINTA}>{titulo}</text>
    <line x1="-260" y1="-120" x2="260" y2="-120" stroke="#c8b88e" strokeWidth="3" />
    {campos.map(([a, b], i) => (
      <g key={i}>
        <text x="-260" y={-60 + i * 76} fontFamily={SERIF} fontWeight={600} fontSize="28" fill="#7a6a50">{a}</text>
        <text x="-60" y={-60 + i * 76} fontFamily="'Courier New', monospace" fontWeight={700} fontSize="40" fill={i === destaque ? VERMELHO : "#2a3a6a"}>{b}</text>
        <line x1="-70" y1={-48 + i * 76} x2="260" y2={-48 + i * 76} stroke="#d8ccb0" strokeWidth="2" />
      </g>
    ))}
  </g>
);
