// Peças comuns às cenas de "Da volta de Vargas à Constituição" (Parte 3). Reaproveita a base das Partes 1 e 2.
import React from "react";
import { ATL } from "../brasil1/base";
import { Pino } from "../brasil1/base";
import { LUGAR as LUGAR2, Cap, Riscados, Cartaz } from "../brasil2/base";
import { PessoaB3, ELENCO_B3 } from "./elenco";
import type { CorpoB2 } from "../brasil2/elenco";
export {
  useG, vis, chave, pisca, Papel, Grande, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, MapaPaises, NomeMapa, Pino, Linha, mistura,
  SERIF, PAPEL, TINTA, VERMELHO, DOURADO, Palco, foco, viagem, boca, Sepia, LinhaTempo, FundoEscuro, Ficha, entre, W, H, ATL, MapaBR, pinta, NomeL, Rota, px, Digitado, Sobre, Barras, boca2,
} from "../brasil1/base";
export type { Cena, Mapa } from "../brasil1/base";
export { Cap, Riscados, Cartaz };

export const LUGAR: Record<string, [number, number]> = {
  ...LUGAR2,
  brasilia: [-47.88, -15.79], saoBorja: [-56.0, -28.66], juizDeFora: [-43.35, -21.76], araguaia: [-48.5, -6.4], maraba: [-49.1, -5.37],
  saoBernardo: [-46.56, -23.69], contagem: [-44.05, -19.93], osasco: [-46.79, -23.53], goiania: [-49.25, -16.68], cuiaba3: [-56.1, -15.6],
  catete: [-43.18, -22.93], tonelero: [-43.19, -22.97], centralBrasil: [-43.19, -22.9], montevideu2: [-56.16, -34.9], salvador2: [-38.5, -12.97],
  fortaleza2: [-38.52, -3.73], manaus: [-60.02, -3.1], belem2: [-48.5, -1.45],
};
export const L = (id: string) => LUGAR[id];
export const PinoL: React.FC<{ z: number; g: number; l: string; em: number; ate?: number; nome: string; sub?: string; lado?: 1 | -1 }> = ({ l, ...r }) => <Pino mapa={ATL} lon={L(l)[0]} lat={L(l)[1]} {...r} />;

export type IdB3 = keyof typeof ELENCO_B3;
export const P: React.FC<{ id: IdB3; x: number; y: number; s?: number; virado?: boolean } & Partial<CorpoB2>> = ({ id, x, y, s = 1, ...r }) => (
  <PessoaB3 x={x} y={y} s={s} {...ELENCO_B3[id].visual} {...(r as CorpoB2)} />
);

import { vis as vis_, SERIF as SERIF_, DOURADO as DOURADO_ } from "../brasil1/base";
/** Lista que vai aparecendo item por item, em letra clara sobre uma faixa escura (legível em qualquer cenário). */
export const ListaG: React.FC<{ g: number; itens: [number, string][]; ate: number; x?: number; y?: number; tam?: number; claro?: boolean }> = ({ g, itens, ate, x = 120, y = 300, tam = 46 }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: SERIF_ }}>
    {itens.map(([em, txt], i) => {
      const k = vis_(g, em, ate, 0.45);
      return <div key={i} style={{ opacity: k, transform: `translateX(${(1 - k) * -24}px)`, fontSize: tam, fontWeight: 700, color: "#f4ecda", background: "rgba(20,16,12,.62)", padding: "4px 18px 6px", marginBottom: 10, width: "fit-content", textShadow: "0 2px 8px rgba(0,0,0,.6)" }}><span style={{ color: DOURADO_ }}>— </span>{txt}</div>;
    })}
  </div>
);
