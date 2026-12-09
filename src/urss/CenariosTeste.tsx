// Prancha de conferência dos cenários (1 quadro por cenário, fps 1).
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kremlin, TV, Escritorio, Mesa, Loja, Muro, Usina, Tanque, CasaBranca, Floresta, Sacada, Multidao, Montanhas, Helicoptero, Aviao, SaoBasilio, CeuU, Documento } from "./cenarios";
import { Pessoa1990 } from "./Pessoa1990";
import { ELENCO_URSS as E } from "./elenco";
import { MapaPaises, URSS, EUROPA, REPUBLICAS, PACTO, VERM_SOV, NomeMapa, Pino, LUGAR } from "./base";
import { W, H } from "../roma2d/kit16";

const CENAS = 13;
export const N_CENARIOS = CENAS;
export const CenariosURSS: React.FC = () => {
  const f = useCurrentFrame() % CENAS, t = 2.3;
  const svg = (c: React.ReactNode) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{c}</svg>;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {f === 0 && svg(<Kremlin t={t} />)}
      {f === 1 && svg(<><Escritorio t={t} /><Pessoa1990 x={960} y={1000} s={1.25} {...E.gorbachev.visual} fala={0.5} /><Mesa x={960} y={820} larg={900} /><TV x={60} y={60} s={0.3} t={t}><CeuU id="tvc" topo="#223" base="#446" /></TV></>)}
      {f === 2 && svg(<><Loja t={t} />{Array.from({ length: 7 }, (_, i) => <Pessoa1990 key={i} x={300 + i * 150} y={900} s={0.8} {...(i % 2 ? E.fila.visual : { traje: "casaco", cor: "#4a4440", cabelo: "#4a3a2c", penteado: "curto", chapeu90: "ushanka" })} virado />)}</>)}
      {f === 3 && svg(<><Muro t={t} aberto={0.6} /><Multidao t={t} y={880} n={30} agita={1} /></>)}
      {f === 4 && svg(<Usina t={t} explosao={1} />)}
      {f === 5 && svg(<><CasaBranca t={t} /><Tanque x={700} y={930} t={t} bandeira /><Pessoa1990 x={640} y={735} s={0.7} {...E.yeltsin.visual} gesto={0.6} /><Tanque x={1500} y={960} s={0.9} t={t} virado /><Multidao t={t} y={940} n={26} bandeiras={5} /></>)}
      {f === 6 && svg(<><Floresta t={t} /><Pessoa1990 x={700} y={960} s={0.6} {...E.yeltsin.visual} /><Pessoa1990 x={1250} y={960} s={0.6} {...E.kravchuk.visual} virado /></>)}
      {f === 7 && svg(<><Sacada t={t} /><Pessoa1990 x={960} y={760} s={0.5} {...E.ceausescu.visual} gesto={0.5} /><Multidao t={t} y={860} n={34} agita={0.5} /></>)}
      {f === 8 && svg(<><Montanhas t={t} /><Helicoptero x={600} y={300} s={0.8} t={t} /><Tanque x={1300} y={900} s={0.7} t={t} /><Pessoa1990 x={900} y={950} s={0.6} {...E.soldado.visual} /></>)}
      {f === 9 && svg(<><CeuU id="pv" topo="#6a8ab0" base="#dce0e0" /><SaoBasilio x={1300} y={420} s={1} /><rect x="-100" y="880" width="2200" height="300" fill="#7a6e66" /><Aviao x={700} y={820} s={1.2} t={t} /><Pessoa1990 x={480} y={930} s={0.55} {...E.rust.visual} /></>)}
      {f === 10 && <MapaPaises mapa={URSS} lon={95} lat={56} z={1} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : undefined)} filhos={(z) => <><NomeMapa mapa={URSS} lon={90} lat={62} z={z} g={5} em={0} texto="União Soviética" tam={44} /><Pino mapa={URSS} lon={LUGAR.moscou[0]} lat={LUGAR.moscou[1]} z={z} g={5} em={0} nome="Moscou" /></>} />}
      {f === 11 && <MapaPaises mapa={EUROPA} lon={18} lat={51} z={1} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : PACTO.includes(c) ? "#d98a70" : undefined)} filhos={(z) => <Pino mapa={EUROPA} lon={LUGAR.berlim[0]} lat={LUGAR.berlim[1]} z={z} g={5} em={0} nome="Berlim" />} />}
      {f === 12 && svg(<><rect width={W} height={H} fill="#3a3028" /><Documento x={640} y={140} titulo="ПРАВДА" t={t} carimbo="CENSURADO" /></>)}
    </AbsoluteFill>
  );
};
