// Prancha de conferência dos cenários (um por quadro, fps=1).
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Camera } from "../roma2d/kit16";
import * as C from "./cenarios";
import { PessoaBR } from "./PessoaBR";
import { ELENCO_BR } from "./elenco";

const t = 3;
const LISTA = [
  <C.Museu t={t} fogo={0.8} />, <C.Museu t={t} hora="cinza" ruina={1} />, <C.Museu t={t} hora="dia" epoca={1810} />,
  <C.PedraFurada t={t} />, <C.Sambaqui t={t} corte />, <C.Aldeia t={t} />, <C.PraiaBahia t={t} naus={4} />,
  <C.Oceano t={t}><C.Nau x={960} y={800} s={1} t={t} /></C.Oceano>, <C.Lisboa t={t} naus={5} />, <C.Engenho t={t} />,
  <g><rect width={1920} height={1080} fill="#2a2a30" /><C.NavioNegreiro t={t} /></g>, <C.Palmares t={t} cerco={1} />, <C.Recife t={t} />, <C.Serra t={t} rio ouro={1} />,
  <C.VilaRica t={t} />, <C.IgrejaDourada t={t} />, <C.RioColonial t={t} naus={3} />, <C.Salao t={t} />, <C.Ipiranga t={t} />,
  <g><C.Pergaminho /><C.Cranio x={700} y={600} s={2} /><C.Urna x={1300} y={800} s={1.4} /><C.BandeiraImperio x={1500} y={120} larg={360} t={t} /></g>,
  <g><C.PraiaBahia t={t} monte={false} />{(["tupinamba", "tupiMulher", "cabral", "caminha", "frei", "marujo"] as const).map((id, i) => <PessoaBR key={id} x={260 + i * 280} y={1000} s={0.95} {...ELENCO_BR[id].visual} />)}</g>,
];
export const N_CENARIOS_BR = LISTA.length;
export const CenariosBR: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: "#000" }}><Camera>{LISTA[f % LISTA.length]}</Camera></AbsoluteFill>;
};
