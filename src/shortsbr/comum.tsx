// Peças comuns dos Shorts da série História do Brasil (reaproveitam cenários e elenco das Partes 1 a 3).
import React from "react";
export { P as P1, boca2 } from "../brasil1/base";
export { P as P2 } from "../brasil2/base";
export { P as P3 } from "../brasil3/base";
export { Museu, Cranio, Ipiranga, Salao, Pergaminho, Ceu, Mata, Oceano, Nau, Lisboa, rnd, BandeiraImperio } from "../brasil1/cenarios";
import { Montaria } from "../brasil1/cenasD";
export { Montaria };
export { Paco, Rua, CaisNoite, BandeiraRep, QuartoHotel } from "../brasil2/cenarios";
export { Estacionamento, Plenario, Brasilia, Candelaria, Anhangabau, Carro, Chamas, Fumaca, Livro, Urna, Palanque, Jornal } from "../brasil3/cenarios";
export { Multidao, Documento } from "../urss/cenarios";
export { criaTempo, useG, vis, cam, pisca, Visor, Pop, Etiqueta, DataV, NumeroV, ListaV, CarimboV, Fala, Clarao, ShortV, entre, OURO, VERMELHO, type Plano } from "../shorts/kitV";

export type C = React.FC<{ de: number; dur: number }>;
/** Fundo liso que cobre o mundo todo. */
export const Liso: React.FC<{ cor?: string }> = ({ cor = "#1e1812" }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill={cor} />;
/** Vinheta escura por cima do mundo (dá leitura ao texto). */
export const Sombra: React.FC<{ k?: number }> = ({ k = 0.45 }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill="#000" opacity={k} />;
/** Gaveta de museu que abre com o crânio dentro. */
export const Gaveta: React.FC<{ abre: number; cranio?: number }> = ({ abre, cranio = 1 }) => (
  <g>
    <rect x="360" y="300" width="1200" height="700" fill="#5a4030" /><rect x="380" y="320" width="1160" height="320" fill="#4a3424" />
    <g transform={`translate(0 ${abre * 260})`}><rect x="420" y="500" width="1080" height="300" fill="#6a4a34" /><rect x="440" y="520" width="1040" height="260" fill="#d8ccb0" /><rect x="900" y="770" width="120" height="20" rx="8" fill="#c8a860" /></g>
  </g>
);
/** Moldura dourada de quadro (para a pintura de Pedro Américo). */
export const Moldura: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x - 40} y={y - 40} width={w + 80} height={h + 80} fill="none" stroke="#b8902a" strokeWidth="60" /><rect x={x - 58} y={y - 58} width={w + 116} height={h + 116} fill="none" stroke="#7a5a1a" strokeWidth="8" /></g>
);

/** Cavaleiro SENTADO na montaria: as pernas do boneco ficam escondidas abaixo da sela e uma perna desce pelo flanco.
 * `rider(ry)` desenha o boneco (P1/P2/P3) com a origem y recebida, no mesmo x da montaria. */
export const Cavaleiro: React.FC<{ x: number; y: number; s?: number; rs?: number; t: number; mula?: boolean; cor?: string; anda?: boolean; empina?: number; virado?: boolean; bota?: string; calca?: string; rider: (ry: number) => React.ReactNode }> = ({ x, y, s = 1, rs = 0.7, t, mula, cor, anda = true, empina = 0, virado = false, bota = "#1a1410", calca = "#e8e0cc", rider }) => {
  const id = React.useId().replace(/:/g, "");
  const sela = y - 214 * s - empina * 40 * s, ry = sela + 150 * rs, d = virado ? -1 : 1;
  return (
    <g>
      <Montaria x={x} y={y} s={s} t={t} mula={mula} cor={cor} anda={anda} empina={empina} virado={virado} />
      <defs><clipPath id={`cav${id}`}><rect x={x - 400} y={sela - 2000} width={800} height={2000 + 6 * s} /></clipPath></defs>
      <g clipPath={`url(#cav${id})`}>{rider(ry)}</g>
      <path d={`M${x} ${sela} L${x + d * 34 * rs} ${sela + 70 * rs} L${x + d * 26 * rs} ${sela + 128 * rs}`} stroke={calca} strokeWidth={30 * rs} strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d={`M${x + d * 10 * rs} ${sela + 100 * rs} L${x + d * 42 * rs} ${sela + 100 * rs} L${x + d * 52 * rs} ${sela + 150 * rs} L${x + d * 8 * rs} ${sela + 150 * rs}Z`} fill={bota} />
    </g>
  );
};
