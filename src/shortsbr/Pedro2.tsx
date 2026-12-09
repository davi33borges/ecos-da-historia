// Short: o menino que virou imperador aos 14 anos ("Quero já!").
import React from "react";
import CAP from "../../public/shorts/pedro2/captions.json";
import {
  criaTempo, useG, cam, pisca, Visor, Pop, Etiqueta, DataV, NumeroV, ListaV, CarimboV, Fala, Clarao, ShortV, entre, OURO, VERMELHO, type Plano, type C,
  P1, P2, boca2, Salao, Oceano, Nau, Rua, Pergaminho, Documento, Multidao, Sombra, Chamas, Fumaca,
} from "./comum";

const { w, FIM } = criaTempo(CAP);
const DOURADO = "#d8b050";

// 1 · 7 de abril de 1831: Dom Pedro I abdica e volta para a Europa
const R1: C = ({ de, dur }) => {
  const g = useG(de), ab = w("abdica do trono");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 520, 0.9], [de + dur, 960, 520, 1.0]])}><Pergaminho escuro /><Documento x={680} y={170} titulo="Abdicação" t={g - de} linhas={7} larg={560} alt={680} rot={-2} carimbo={g > ab + 0.3 ? "ABDICO" : undefined} /></Visor>
      <DataV g={g} em={de + 0.1} ate={ab} l1="7 DE ABRIL DE 1831" l2="RIO DE JANEIRO" />
      <Etiqueta g={g} em={ab} ate={de + dur + 1} nome="DOM PEDRO I" sub="abdica e volta para a Europa" y={250} />
    </>
  );
};
// 2 · deixa para trás o herdeiro: um menino de cinco anos
const R2: C = ({ de, dur }) => {
  const g = useG(de), cin = w("um menino de cinco anos");
  return (
    <>
      <Visor {...cam(g, [[de, 1100, 640, 1.0], [cin, 700, 760, 1.6], [de + dur, 700, 740, 1.75]])}>
        <Oceano t={g} hora="tarde"><Nau x={1300 + (g - de) * 40} y={760} s={0.5} t={g} cruz={false} bandeira="#2a6a3a" /></Oceano>
        <rect x="-400" y="900" width="1400" height="400" fill="#b8a888" />
        <P2 id="pedro2Menino" x={700} y={1000} s={0.95} cabeca={-6} piscar={pisca(g)} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={cin} texto="O HERDEIRO FICA" y={260} tam={104} />
      <NumeroV g={g} em={cin} ate={de + dur + 1} valor={5} rotulo="anos de idade" y={240} tam={230} />
    </>
  );
};
// 3 · Pedro de Alcântara: a mãe já tinha morrido, o pai vai embora
const R3: C = ({ de, dur }) => {
  const g = useG(de), mae = w("a mae ja tinha"), pai = w("agora o pai");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 760, 1.7], [de + dur, 960, 680, 1.25]])}><Salao t={g} cor="#c8bca0" /><Sombra k={0.3} /><P2 id="pedro2Menino" x={960} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.4} cabeca={-5} /></Visor>
      <Etiqueta g={g} em={de + 0.1} ate={mae} nome="PEDRO DE ALCÂNTARA" sub="o herdeiro do trono" y={250} />
      <ListaV g={g} itens={[[mae, "A mãe já tinha morrido"], [pai, "O pai vai embora"]]} ate={de + dur + 1} y={250} tam={68} />
    </>
  );
};
// 4 · cresce no palácio, estudando do amanhecer até a noite
const R4: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 680, 1.3], [de + dur, 960, 700, 1.5]])}>
        <Salao t={g} trono={false} cor="#d8ccb0" />
        <rect x="660" y="820" width="600" height="26" fill="#6a4a2a" /><rect x="700" y="846" width="20" height="200" fill="#5a3a1a" /><rect x="1200" y="846" width="20" height="200" fill="#5a3a1a" />
        {[0, 1, 2].map((i) => <rect key={i} x={720 + i * 90} y={800 - i * 8} width="80" height="20" fill={["#8a2a22", "#2a4a6a", "#4a6a2a"][i]} />)}
        <P2 id="pedro2Menino" x={960} y={1040} s={1.0} cabeca={14} piscar={pisca(g)} />
        <P2 id="regente" x={1300} y={1060} s={1.05} virado gesto={0.3 * Math.max(0, Math.sin(g * 1.4))} fala={boca2(g)} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={de + dur + 1} texto="DO AMANHECER ATÉ A NOITE" sub="cercado de professores" y={250} tam={88} />
    </>
  );
};
// 5 · só governa aos 18; até lá, regentes
const R5: C = ({ de, dur }) => {
  const g = useG(de), reg = w("nas maos de regentes");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 760, 1.5], [reg, 960, 660, 1.05], [de + dur, 960, 640, 1.0]])}>
        <Salao t={g} />
        <P2 id="pedro2Menino" x={960} y={860} s={0.8} piscar={pisca(g)} cabeca={-4} />
        <g opacity={entre(g, reg, reg + 0.6)}>{[0, 1].map((i) => <P2 key={i} id="regente" x={[700, 1220][i]} y={1060} s={1} virado={i > 0} piscar={pisca(g, i + 1)} gesto={0.3 * Math.max(0, Math.sin(g * 1.5 + i))} />)}</g>
      </Visor>
      <NumeroV g={g} em={de + 0.1} ate={reg} valor={18} rotulo="anos: a idade para governar" y={240} tam={210} />
      <Pop g={g} em={reg} ate={de + dur + 1} texto="OS REGENTES" sub="governam no lugar dele" y={260} tam={110} />
    </>
  );
};
// 6 · esses anos são um caos: revoltas pelo país
const R6: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.1], [de + dur, 960, 660, 1.3]])} tremor={2}>
        <Rua t={g} hora="noite" ano={1880} />
        <Chamas x={760} y={900} larg={300} alt={260} semente="r6" /><Fumaca x={760} y={680} escala={1.4} semente="r6f" />
        <Multidao t={g} y={1060} n={34} escala={1.6} agita={1} semente="r6m" />
      </Visor>
      <Clarao g={g} em={de} cor="#ff9040" />
      <ListaV g={g} itens={[[w("a cabanagem"), "Cabanagem · Pará"], [w("a sabinada"), "Sabinada · Bahia"], [w("a balaiada"), "Balaiada · Maranhão"], [w("a farroupilha"), "Farroupilha · Sul"]]} ate={de + dur + 1} y={230} tam={64} />
    </>
  );
};
// 7 · medo de que o Brasil se parta em pedaços
const R7: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.05], [de + dur, 960, 560, 1.2]])}><Rua t={g} hora="noite" ano={1880} fogo={0.6} /><Sombra k={0.4} /></Visor>
      <CarimboV g={g} em={de + 0.2} ate={de + dur + 1} texto="EM PEDAÇOS?" y={300} tam={120} />
    </>
  );
};
// 8 · 1840: e se o menino assumisse antes da hora?
const R8: C = ({ de, dur }) => {
  const g = useG(de), ide = w("e se o menino");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.15], [de + dur, 960, 660, 1.35]])}>
        <Salao t={g} trono={false} cor="#5a4a3a" />
        {[0, 1, 2].map((i) => <P2 key={i} id="deputado" x={640 + i * 320} y={1060} s={1} virado={i === 2} piscar={pisca(g, i)} gesto={0.3 + 0.2 * Math.sin(g * 2 + i)} fala={boca2(g + i, i === 1)} />)}
      </Visor>
      <DataV g={g} em={de + 0.1} ate={ide} l1="1840" l2="POLÍTICOS LIBERAIS" />
      <Pop g={g} em={ide} ate={de + dur + 1} texto="E SE ELE ASSUMISSE ANTES?" y={260} tam={86} cor={OURO} />
    </>
  );
};
// 9 · perguntam se quer governar; Quero já!
const R9: C = ({ de, dur }) => {
  const g = useG(de), que = w("quero ja");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 700, 1.4], [que, 960, 640, 1.9], [de + dur, 960, 640, 2.0]])}>
        <Salao t={g} />
        <P2 id="pedro2Menino" x={960} y={1040} s={1.15} altura={0.8} piscar={pisca(g)} gesto={g > que ? 0.7 : 0.1} fala={boca2(g, g > que && g < que + 0.9)} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={que} texto="QUER GOVERNAR?" y={270} tam={110} />
      <Fala g={g} em={que} ate={de + dur + 1} texto="“Quero já!”" fonte="SEGUNDO A TRADIÇÃO" y={250} tam={120} />
    </>
  );
};
// 10 · 23 de julho de 1840: a maioridade aos 14 anos
const R10: C = ({ de, dur }) => {
  const g = useG(de), cat = w("ele tem catorze anos");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 620, 1.1], [de + dur, 960, 640, 1.3]])}>
        <Salao t={g} />
        <P2 id="pedro2Menino" x={960} y={1040} s={1.2} altura={0.8} piscar={pisca(g)} />
        {[0, 1].map((i) => <P2 key={i} id="deputado" x={[560, 1360][i]} y={1080} s={0.95} virado={i > 0} gesto={0.4} />)}
      </Visor>
      <DataV g={g} em={de + 0.1} ate={cat} l1="23 DE JULHO DE 1840" l2="GOLPE DA MAIORIDADE" />
      <NumeroV g={g} em={cat} ate={de + dur + 1} valor={14} rotulo="anos de idade" y={240} tam={230} />
    </>
  );
};
// 11 · um ano depois, coroado Dom Pedro II
const R11: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.6], [de + dur, 960, 640, 1.1]])}>
        <Salao t={g} trono />
        <P2 id="pedro2" x={960} y={1060} s={1.05} altura={0.94} chapeuBR="coroa" capa={VERMELHO} corForroCapa={DOURADO} piscar={pisca(g)} />
      </Visor>
      <Clarao g={g} em={de} cor="#ffe0a0" />
      <Etiqueta g={g} em={de + 0.3} ate={de + dur + 1} nome="DOM PEDRO II" sub="imperador do Brasil · 1841" y={250} />
    </>
  );
};
// 12 · governou quase meio século
const R12: C = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de + 0.5, de + dur - 0.5);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.35], [de + dur, 960, 620, 1.35]])}>
        <Salao t={g} trono cor="#d8ccb0" />
        <g opacity={1 - k}><P2 id="pedro2" x={960} y={1060} s={1.05} altura={0.94} piscar={pisca(g)} /></g>
        <g opacity={k}><P2 id="pedro2Velho" x={960} y={1060} s={1.05} piscar={pisca(g)} /></g>
      </Visor>
      <NumeroV g={g} em={de + 0.1} ate={de + dur + 1} valor={49} rotulo="anos no trono · quase meio século" y={240} tam={210} />
    </>
  );
};
// 13 · até ser derrubado, já velho, em 1889
const R13: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.3], [de + dur, 960, 660, 1.5]])}>
        <Salao t={g} trono={false} cor="#3a3430" /><rect x={-3000} y={-3000} width={8000} height={8000} fill="#0a1020" opacity="0.45" />
        <P2 id="pedro2Velho" x={960} y={1050} s={1.1} piscar={pisca(g)} cabeca={8} objeto="bengala" />
      </Visor>
      <CarimboV g={g} em={de + 0.3} ate={de + dur + 1.2} texto="DERRUBADO · 1889" y={300} tam={96} />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "sete de abril", el: R1 },
  { a: "e deixa para tras", el: R2 },
  { a: "pedro de alcantara", el: R3 },
  { a: "ele cresce no palacio", el: R4 },
  { a: "pela constituicao", el: R5 },
  { a: "e esses anos sao um caos", el: R6 },
  { a: "muita gente teme", el: R7 },
  { a: "entao em mil oitocentos e quarenta", el: R8 },
  { a: "perguntam a ele", el: R9 },
  { a: "vinte e tres de julho", el: R10 },
  { a: "um ano depois", el: R11 },
  { a: "o menino que ficou sozinho", el: R12 },
  { a: "ate ser derrubado", el: R13 },
];

export const ShortPedro2: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="pedro2" trilha="reflexivo" hasAudio={hasAudio} />
);
export const FIM_PEDRO2 = FIM;
