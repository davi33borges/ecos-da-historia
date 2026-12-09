// Prancha de conferência dos cenários do Afeganistão (um por quadro).
import { AbsoluteFill, useCurrentFrame } from "remotion";
import * as C from "./cenarios";
import { PessoaAfeg } from "./PessoaAfeg";
import { ELENCO_AFEG as E } from "./elenco";

const LISTA: [string, React.ReactNode][] = [
  ["Cabul 1920", <C.Cabul t={0} epoca={1920} />],
  ["Cabul 1965", <C.Cabul t={0} epoca={1965} />],
  ["Cabul 1994", <C.Cabul t={2} epoca={1994} hora="cinza" />],
  ["Cabul 2021 noite", <C.Cabul t={0} epoca={2021} hora="noite" />],
  ["Aldeia", <C.Aldeia t={0} fumaca={1} />],
  ["Palácio", <C.Palacio t={0} />],
  ["Escola", <g><C.EscolaFora t={0} fecha={0.5} /><PessoaAfeg x={500} y={1000} s={0.8} {...E.menina.visual} /><PessoaAfeg x={620} y={1000} s={0.8} {...E.menina.visual} virado /></g>],
  ["Sala de aula", <C.SalaAula t={0} />],
  ["Acampamento", <C.Acampamento t={0} />],
  ["Madraça", <C.Madraca t={0} />],
  ["Bamiyan", <C.Bamiyan t={0} explosao={0.4} />],
  ["Nova York", <C.NovaYork t={0} fumaca={1} />],
  ["Aeroporto", <g><C.Aeroporto t={0} /><C.AviaoCarga x={1100} y={620} s={0.9} rot={-6} /></g>],
  ["Estádio", <C.Estadio t={0} />],
  ["Salão", <C.Salao t={0} pinta={0.6} />],
  ["Estúdio", <g><C.Estudio t={0} /><PessoaAfeg x={760} y={1180} s={1.3} {...E.apresentadora.visual} /></g>],
];
export const N_CENARIOS_AFEG = LISTA.length;
export const CenariosAfeg: React.FC = () => {
  const [nome, el] = LISTA[useCurrentFrame() % LISTA.length];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>{el}</svg>
      <div style={{ position: "absolute", left: 20, top: 16, background: "#000a", color: "#fff", font: "700 34px sans-serif", padding: "4px 14px" }}>{nome}</div>
    </AbsoluteFill>
  );
};
