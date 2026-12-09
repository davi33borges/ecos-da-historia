// Short: a República foi proclamada por um monarquista (dois boatos e uma rivalidade).
import React from "react";
import CAP from "../../public/shorts/republica/captions.json";
import {
  criaTempo, useG, cam, pisca, Visor, Pop, Etiqueta, DataV, NumeroV, CarimboV, Fala, Clarao, ShortV, entre, OURO, type Plano, type C,
  P2, boca2, Salao, Paco, Rua, CaisNoite, BandeiraRep, BandeiraImperio, Montaria, Cavaleiro, Multidao, Sombra,
} from "./comum";
import { QuartoHotel } from "../brasil2/cenarios";

const { w, FIM } = criaTempo(CAP);

// 1 · 15 de novembro de 1889: proclamada por um monarquista
const D1: C = ({ de, dur }) => {
  const g = useG(de), mon = w("era monarquista");
  return (
    <>
      <Visor {...cam(g, [[de, 1300, 520, 1.6], [mon, 960, 640, 1.0], [de + dur, 960, 640, 1.08]])}>
        <Paco t={g} hora="dia" luzes={0} tropa={1} />
        <BandeiraRep x={1500} y={430} larg={220} t={g} />
      </Visor>
      <DataV g={g} em={de + 0.1} ate={mon} l1="15 DE NOVEMBRO DE 1889" l2="PROCLAMAÇÃO DA REPÚBLICA" />
      <CarimboV g={g} em={mon + 0.2} ate={de + dur + 1} texto="POR UM MONARQUISTA" y={300} tam={84} />
    </>
  );
};
// 2 · oficiais republicanos preparam um golpe
const D2: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.2], [de + dur, 960, 640, 1.35]])}>
        <Salao t={g} trono={false} cor="#5a4a3a" /><Sombra k={0.35} />
        <P2 id="benjamin" x={960} y={1050} s={1.05} piscar={pisca(g)} gesto={0.5} fala={boca2(g)} />
        {[0, 1].map((i) => <P2 key={i} id="tenente" x={640 + i * 640} y={1060} s={0.95} virado={i === 1} piscar={pisca(g, i + 2)} />)}
      </Visor>
      <Pop g={g} em={de + 0.1} ate={de + dur + 1} texto="UM GOLPE" sub="contra o império" y={260} tam={120} />
    </>
  );
};
// 3 · escolhem Deodoro; o problema: amigo do imperador
const D3: C = ({ de, dur }) => {
  const g = useG(de), pro = w("o problema");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 700, 1.2], [pro, 960, 560, 1.7], [de + dur, 960, 560, 1.8]])}>
        <Salao t={g} trono={false} cor="#5a4a3a" />
        <P2 id="deodoro" x={960} y={1050} s={1.1} piscar={pisca(g)} />
      </Visor>
      <Etiqueta g={g} em={de + 0.1} ate={pro} nome="MARECHAL DEODORO" sub="o militar mais respeitado do país" y={250} />
      <Pop g={g} em={pro} ate={de + dur + 1} texto="AMIGO DO IMPERADOR" y={270} tam={96} cor={OURO} />
    </>
  );
};
// 4 · 62 anos, de cama, com falta de ar
const D4: C = ({ de, dur }) => {
  const g = useG(de), fal = w("com falta de ar");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.2], [de + dur, 960, 680, 1.45]])}>
        <QuartoHotel t={g} /><Sombra k={0.35} />
        <P2 id="deodoro" x={960} y={1050} s={1.05} piscar={pisca(g)} cabeca={10} respira={g * 0.9} />
      </Visor>
      <NumeroV g={g} em={de + 0.1} ate={fal} valor={62} rotulo="anos · doente" y={240} tam={210} />
      <Pop g={g} em={fal} ate={de + dur + 1} texto="FALTA DE AR" y={270} tam={110} />
    </>
  );
};
// 5 · o boato: o governo ia mandar prender Deodoro
const D5: C = ({ de, dur }) => {
  const g = useG(de), pre = w("ia mandar prender");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.1], [de + dur, 960, 660, 1.3]])}>
        <Rua t={g} hora="noite" ano={1880} />
        {[0, 1].map((i) => <P2 key={i} id="tenente" x={760 + i * 400} y={1050} s={1} virado={i === 1} gesto={0.15} cabeca={i ? -8 : 8} fala={boca2(g + i * 2)} />)}
      </Visor>
      <Pop g={g} em={de + 0.1} ate={pre} texto="UM BOATO" y={270} tam={120} cor={OURO} />
      <Fala g={g} em={pre} ate={de + dur + 1} texto="“O governo vai prender Deodoro.”" y={260} tam={70} />
    </>
  );
};
// 6 · na madrugada, monta num cavalo até o quartel-general
const D6: C = ({ de, dur }) => {
  const g = useG(de), x = 500 + entre(g, de, de + dur) * 700, qg = w("ate o quartel general");
  return (
    <>
      <Visor {...cam(g, [[de, 600, 700, 1.3], [de + dur, 1200, 700, 1.3]])}>
        <Rua t={g} hora="noite" ano={1880} />
        <Cavaleiro x={x} y={1060} s={1.05} rs={0.77} t={g} cor="#5a4030" calca="#2a3050" rider={(ry) => <P2 id="deodoro" x={x} y={ry} s={0.77} piscar={pisca(g)} cabeca={6} />} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={qg} texto="DE MADRUGADA" y={270} tam={110} />
      <Etiqueta g={g} em={qg} ate={de + dur + 1} nome="QUARTEL-GENERAL" sub="centro do Rio" y={250} />
    </>
  );
};
// 7 · derruba o Visconde de Ouro Preto
const D7: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 620, 1.05], [de + dur, 960, 640, 1.2]])}><Paco t={g} hora="dia" luzes={0} tropa={1} /><BandeiraImperio x={1500} y={430} larg={220} t={g} /></Visor>
      <Etiqueta g={g} em={de + 0.1} ate={de + dur + 1} nome="VISCONDE DE OURO PRETO" sub="chefe do governo · derrubado" y={250} />
    </>
  );
};
// 8 · ainda não fala em república; quer só trocar o ministério
const D8: C = ({ de, dur }) => {
  const g = useG(de), tro = w("quer so trocar");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.6], [de + dur, 960, 600, 1.8]])}>
        <Paco t={g} hora="dia" luzes={0} tropa={1} />
        <P2 id="deodoro" x={960} y={1050} s={1.1} piscar={pisca(g)} gesto={0.3} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={tro} texto="REPÚBLICA? AINDA NÃO" sub="segundo vários relatos" y={260} tam={88} />
      <Pop g={g} em={tro} ate={de + dur + 1} texto="SÓ TROCAR O MINISTÉRIO" y={270} tam={86} cor={OURO} />
    </>
  );
};
// 9 · outro boato: Gaspar Silveira Martins
const D9: C = ({ de, dur }) => {
  const g = useG(de), gas = w("gaspar silveira martins");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.15], [de + dur, 960, 600, 1.45]])}>
        <Salao t={g} trono={false} cor="#4a3e34" /><Sombra k={0.3} />
        <g opacity={entre(g, de, de + 0.5)}><P2 id="deputado" x={960} y={1050} s={1.1} piscar={pisca(g)} barbaBranca cabelo="#e8e4dc" /></g>
      </Visor>
      <Pop g={g} em={de + 0.1} ate={gas} texto="OUTRO BOATO" y={270} tam={120} cor={OURO} />
      <Etiqueta g={g} em={gas} ate={de + dur + 1} nome="SILVEIRA MARTINS" sub="o novo chefe do governo?" y={250} />
    </>
  );
};
// 10 · inimigo pessoal de Deodoro: disputaram a mesma mulher
const D10: C = ({ de, dur }) => {
  const g = useG(de), mul = w("o amor da mesma mulher");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 0.9], [de + dur, 960, 640, 1.0]])}>
        <Salao t={g} trono={false} cor="#4a3e34" />
        <P2 id="deodoro" x={780} y={1050} s={0.95} piscar={pisca(g)} cabeca={-6} />
        <P2 id="deputado" x={1140} y={1050} s={0.95} virado piscar={pisca(g, 2)} barbaBranca cabelo="#e8e4dc" />
        <g opacity={entre(g, mul, mul + 0.6)} transform={`translate(960 ${520 + 10 * Math.sin(g * 3)})`}><path d="M0 40 C-90 -30 -50 -90 0 -40 C50 -90 90 -30 0 40Z" fill="#c8282a" /><path d="M-8 -60 L10 -10 L-10 10 L8 50" stroke="#1a1410" strokeWidth="8" fill="none" /></g>
      </Visor>
      <Pop g={g} em={de + 0.1} ate={mul} texto="INIMIGOS PESSOAIS" y={270} tam={100} />
      <Pop g={g} em={mul} ate={de + dur + 1} texto="A MESMA MULHER" sub="segundo os relatos" y={270} tam={104} cor={OURO} />
    </>
  );
};
// 11 · Deodoro decide: fim da monarquia
const D11: C = ({ de, dur }) => {
  const g = useG(de), fim = w("e o fim da monarquia"), k = entre(g, fim, fim + 0.8);
  return (
    <>
      <Visor {...cam(g, [[de, 1500, 480, 1.9], [de + dur, 1500, 460, 2.1]])}>
        <Paco t={g} hora="tarde" luzes={0} tropa={1} />
        <g opacity={1 - k}><BandeiraImperio x={1500} y={430} larg={220} t={g} /></g>
        <g opacity={k}><BandeiraRep x={1500} y={430} larg={220} t={g} /></g>
      </Visor>
      <Clarao g={g} em={fim} />
      <CarimboV g={g} em={fim} ate={de + dur + 1} texto="FIM DA MONARQUIA" y={300} tam={96} />
    </>
  );
};
// 12 · dois dias depois, o exílio de madrugada
const D12: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.2], [de + dur, 960, 620, 1.05]])}><CaisNoite t={g} partida={entre(g, de + 1, de + dur)} /></Visor>
      <DataV g={g} em={de + 0.1} ate={de + dur + 1} l1="17 DE NOVEMBRO DE 1889" l2="O EXÍLIO NA EUROPA" />
    </>
  );
};
// 13 · dois boatos e uma rivalidade
const D13: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.1], [de + dur, 960, 600, 1.25]])}><Paco t={g} hora="tarde" luzes={0} tropa={1} /><BandeiraRep x={1500} y={430} larg={220} t={g} /><Sombra k={0.45} /></Visor>
      <Pop g={g} em={de + 0.1} ate={w("de uma rivalidade")} texto="2 BOATOS" y={260} tam={140} cor={OURO} />
      <Pop g={g} em={w("de uma rivalidade")} ate={de + dur + 1} texto="+ 1 RIVALIDADE" y={260} tam={120} />
    </>
  );
};
// 14 · e o povo? bestializado
const D14: C = ({ de, dur }) => {
  const g = useG(de), bes = w("um jornalista escreveu");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 760, 1.4], [de + dur, 960, 700, 1.15]])}><Rua t={g} ano={1880} /><Multidao t={g} y={1090} n={46} agita={0.1} escala={1.05} semente="d14" /></Visor>
      <Pop g={g} em={de + 0.1} ate={bes} texto="E O POVO?" y={280} tam={130} />
      <Fala g={g} em={bes} ate={de + dur + 1.2} texto="“O povo assistiu àquilo bestializado.”" fonte="ARISTIDES LOBO · JORNALISTA" y={250} tam={70} />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "quinze de novembro", el: D1 },
  { a: "oficiais republicanos", el: D2 },
  { a: "e escolhem o militar", el: D3 },
  { a: "ele tem sessenta e dois", el: D4 },
  { a: "entao os conspiradores", el: D5 },
  { a: "na madrugada", el: D6 },
  { a: "la derruba o chefe", el: D7 },
  { a: "mas segundo varios relatos", el: D8 },
  { a: "ai chega outro boato", el: D9 },
  { a: "um inimigo pessoal", el: D10 },
  { a: "e deodoro decide", el: D11 },
  { a: "dois dias depois", el: D12 },
  { a: "o brasil virou republica", el: D13 },
  { a: "e o povo", el: D14 },
];

export const ShortRepublica: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="republica" trilha="reflexivo" hasAudio={hasAudio} />
);
export const FIM_REPUBLICA = FIM;
