import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CestoGavea, Ponte, SalaRadio, Caldeiras, Escadaria, ConvesBotes, CorteCasco, Naufragio } from "./cenarios";
import { Pessoa1912 } from "./Pessoa1912";
import { ELENCO_TITANIC as E } from "./elenco";
export const CenariosTeste: React.FC = () => {
  const f = useCurrentFrame(), t = 2;
  const c = [
    <CestoGavea t={t} sino={1.8} gelo={0.6}><Pessoa1912 x={800} y={1500} s={1.9} {...E.fleet.visual} olhar={1} /><Pessoa1912 x={1120} y={1500} s={1.9} {...E.fleet.visual} cabelo="#7a5a3a" /></CestoGavea>,
    <Ponte t={t} gelo={0.5} telegrafo={1}><Pessoa1912 x={760} y={1100} s={1.3} {...E.murdoch.visual} gesto={0.4} /></Ponte>,
    <SalaRadio t={t} faisca={1}><Pessoa1912 x={700} y={1150} s={1.3} {...E.phillips.visual} /></SalaRadio>,
    <Caldeiras t={t} porta={0.5} agua={1} />,
    <Escadaria t={t}><Pessoa1912 x={900} y={950} s={0.9} {...E.astor.visual} /></Escadaria>,
    <ConvesBotes t={t} inclina={3}><Pessoa1912 x={600} y={1000} s={1.1} {...E.lightoller.visual} gesto={0.6} /></ConvesBotes>,
    <CorteCasco t={t} agua={[1, 0.9, 0.8, 0.7, 0.6]} rasgo={1} destaque={5} />,
    <Naufragio t={t} />,
  ][f];
  return <AbsoluteFill style={{ background: "#000" }}><svg viewBox="0 0 1920 1080" width={1920} height={1080}>{c}</svg></AbsoluteFill>;
};
