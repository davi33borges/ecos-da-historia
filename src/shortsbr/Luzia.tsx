// Short: Luzia sobreviveu a 11 mil anos e ao incêndio do Museu Nacional.
import React from "react";
import CAP from "../../public/shorts/luzia/captions.json";
import {
  criaTempo, useG, cam, pisca, Visor, Pop, Etiqueta, DataV, NumeroV, ListaV, CarimboV, Clarao, ShortV, entre, OURO, type Plano, type C,
  P1, Museu, Cranio, Ceu, Mata, Oceano, Nau, rnd, Gaveta, Liso, Sombra,
} from "./comum";

const { w, FIM } = criaTempo(CAP);

const Caverna: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Ceu id="lapa" hora="tarde" /><Mata t={t} base={700} />
    <path d="M-200 1200 L-200 380 Q300 220 760 340 Q1000 260 1300 360 Q1800 240 2200 420 L2200 1200Z" fill="#8a5a40" />
    <path d="M560 1000 Q560 560 960 520 Q1360 560 1360 1000Z" fill="#1a120c" />
    <path d="M-200 960 L2200 960 L2200 1300 L-200 1300Z" fill="#6a4a34" />
    {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1900} cy={980 + rnd(i + 3) * 120} rx={20 + rnd(i + 5) * 40} ry="12" fill="#4a3424" />)}
  </g>
);
const Escombros: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Museu t={t} hora="cinza" ruina={1} />
    <rect x="-400" y="860" width="2800" height="500" fill="#4a4440" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={rnd(i) * 1900} y={880 + rnd(i + 4) * 180} width={30 + rnd(i + 8) * 60} height={14 + rnd(i + 9) * 20} fill="#2a2420" transform={`rotate(${rnd(i + 2) * 40 - 20})`} />)}
  </g>
);
const Natureza: React.FC<{ t: number }> = ({ t }) => (
  <g><Ceu id="luzN" hora="aurora" /><Mata t={t} base={760} /><rect x="-400" y="940" width="2800" height="500" fill="#8a7a4a" /></g>
);

// 1 · 2 de setembro de 2018, o Museu Nacional pega fogo
const L1: C = ({ de, dur }) => {
  const g = useG(de), mus = w("o museu nacional"), fogo = w("pega fogo");
  const f = 0.05 + 0.95 * entre(g, fogo, fogo + 2.5);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.05], [de + dur, 960, 520, 1.2]])}><Museu t={g} hora="noite" fogo={f} luzes={0.15} /></Visor>
      <DataV g={g} em={de + 0.1} ate={mus} l1="2 DE SETEMBRO DE 2018" l2="RIO DE JANEIRO" />
      <Pop g={g} em={mus} ate={de + dur + 1} texto="MUSEU NACIONAL" sub="o mais antigo do Brasil" y={250} tam={104} />
    </>
  );
};
// 2 · em poucas horas, duzentos anos de história
const L2: C = ({ de, dur }) => {
  const g = useG(de), dz = w("duzentos anos");
  return (
    <>
      <Visor {...cam(g, [[de, 900, 480, 1.4], [de + dur, 1020, 470, 1.6]])} tremor={2}><Museu t={g} hora="noite" fogo={1} /></Visor>
      <Clarao g={g} em={de} cor="#ffb050" />
      <Pop g={g} em={de + 0.1} ate={dz} texto="EM POUCAS HORAS" y={260} tam={96} />
      <NumeroV g={g} em={dz} ate={de + dur + 1} valor={200} rotulo="anos de história em chamas" y={240} tam={210} />
    </>
  );
};
// 3 · vinte milhões de peças: múmias, fósseis, meteoritos
const L3: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 540, 1.25], [de + dur, 960, 540, 1.4]])}><Museu t={g} hora="noite" fogo={1} /><Sombra k={0.55} /></Visor>
      <NumeroV g={g} em={de + 0.1} ate={de + dur + 1} valor={20000000} prefixo="~" rotulo="peças no acervo" y={230} tam={130} contar={1.2} />
      <ListaV g={g} itens={[[w("mumias"), "Múmias"], [w("fosseis"), "Fósseis"], [w("meteoritos"), "Meteoritos"]]} ate={de + dur + 1} y={560} tam={72} />
    </>
  );
};
// 4 · e, guardado com cuidado, o crânio de uma mulher
const L4: C = ({ de, dur }) => {
  const g = useG(de), abre = entre(g, de + 0.2, de + 1.6), mul = w("o cranio de uma mulher");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 640, 1.05], [de + dur, 960, 700, 1.35]])}>
        <Liso cor="#14100c" /><Gaveta abre={abre} />
        <g opacity={abre}><Cranio x={960} y={760} s={1.25} /></g>
      </Visor>
      <Pop g={g} em={mul} ate={de + dur + 1} texto="O CRÂNIO DE UMA MULHER" y={260} tam={88} cor={OURO} />
    </>
  );
};
// 5 · encontrada em 1975, na Lapa Vermelha, Minas Gerais; uns vinte anos
const L5: C = ({ de, dur }) => {
  const g = useG(de), vin = w("tinha uns vinte anos");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.0], [de + dur, 960, 700, 1.4]])}><Caverna t={g} /></Visor>
      <DataV g={g} em={de + 0.1} ate={vin} l1="1975" l2="LAPA VERMELHA · MINAS GERAIS" />
      <NumeroV g={g} em={vin} ate={de + dur + 1} valor={20} prefixo="~" rotulo="anos quando morreu" y={240} tam={200} />
    </>
  );
};
// 6 · os cientistas deram a ela um nome: Luzia
const L6: C = ({ de, dur }) => {
  const g = useG(de), nome = w("luzia");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.2], [de + dur, 960, 520, 1.45]])}>
        <Natureza t={g} />
        <g opacity={entre(g, de, de + 0.8)}><P1 id="luzia" x={960} y={1040} s={1.05} piscar={pisca(g)} respira={g * 0.3} /></g>
      </Visor>
      <Etiqueta g={g} em={nome} ate={de + dur + 1} nome="LUZIA" sub="nome dado pelos cientistas" y={260} />
    </>
  );
};
// 7 · viveu há cerca de onze mil anos; um dos esqueletos mais antigos das Américas
const L7: C = ({ de, dur }) => {
  const g = useG(de), esq = w("e um dos esqueletos");
  return (
    <>
      <Visor {...cam(g, [[de, 1000, 600, 1.0], [de + dur, 900, 580, 1.15]])}>
        <Natureza t={g} />
        <P1 id="luzia" x={900} y={1040} s={0.95} piscar={pisca(g)} anda={g * 0.6} />
      </Visor>
      <NumeroV g={g} em={de + 0.1} ate={esq} valor={11000} prefixo="~" rotulo="anos atrás" y={240} tam={200} />
      <Pop g={g} em={esq} ate={de + dur + 1} texto="UM DOS MAIS ANTIGOS DAS AMÉRICAS" y={250} tam={84} />
    </>
  );
};
// 8 · muito antes de Cabral, já havia gente vivendo aqui
const L8: C = ({ de, dur }) => {
  const g = useG(de), gen = w("ja havia gente");
  return (
    <>
      <Visor {...cam(g, [[de, 1200, 600, 1.1], [de + dur, 960, 620, 1.0]])}>
        <Oceano t={g} hora="tarde"><g opacity={1 - entre(g, gen, gen + 0.8)}><Nau x={1250} y={760} s={0.55} t={g} /></g></Oceano>
        <g opacity={entre(g, gen, gen + 0.8)}><rect x="-400" y="860" width="2800" height="500" fill="#c8b07a" /><P1 id="luzia" x={960} y={1000} s={0.8} piscar={pisca(g)} /></g>
      </Visor>
      <Pop g={g} em={de + 0.1} ate={gen} texto="MUITO ANTES DE CABRAL" y={260} tam={96} />
      <CarimboV g={g} em={gen} ate={de + dur + 1} texto="JÁ HAVIA GENTE AQUI" y={280} tam={74} />
    </>
  );
};
// 9 · quando o fogo apaga, sobra a casca; Luzia virou cinza?
const L9: C = ({ de, dur }) => {
  const g = useG(de), sem = w("por semanas");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 520, 1.05], [de + dur, 960, 560, 1.25]])}><Museu t={g} hora="cinza" ruina={1} /></Visor>
      <Pop g={g} em={de + 0.1} ate={sem} texto="SÓ A CASCA DO PRÉDIO" y={260} tam={92} />
      <Pop g={g} em={sem} ate={de + dur + 1} texto="LUZIA VIROU CINZA?" y={260} tam={104} cor={OURO} />
    </>
  );
};
// 10 · pesquisadores procuram pedaço por pedaço; em outubro, a notícia
const L10: C = ({ de, dur }) => {
  const g = useG(de), out = w("em outubro");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 700, 1.15], [de + dur, 860, 820, 1.6]])}>
        <Escombros t={g} />
        <P1 id="pesquisadora" x={820} y={1040} s={0.8} cabeca={14} gesto={0.2 + 0.1 * Math.sin(g * 3)} />
        <P1 id="bombeiro" x={1180} y={1040} s={0.8} virado />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={out} texto="PEDAÇO POR PEDAÇO" sub="com pincel, nos escombros" y={260} tam={92} />
      <DataV g={g} em={out} ate={de + dur + 1} l1="OUTUBRO DE 2018" l2="A NOTÍCIA" />
    </>
  );
};
// 11 · Encontraram Luzia
const L11: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 900, 2.2], [de + dur, 960, 880, 2.6]])}>
        <Escombros t={g} />
        <circle cx="960" cy="980" r="260" fill="#ffe0a0" opacity={0.25 * entre(g, de, de + 0.6)} />
        <g opacity={entre(g, de, de + 0.5)}><Cranio x={960} y={1000} s={0.4} quebrado={0.5} cinza={0.3} /></g>
      </Visor>
      <Clarao g={g} em={de} />
      <Pop g={g} em={de + 0.1} ate={de + dur + 1} texto="ENCONTRARAM LUZIA" y={280} tam={110} cor={OURO} />
    </>
  );
};
// 12 · quebrado, mas cerca de 80% dos fragmentos recuperados
const L12: C = ({ de, dur }) => {
  const g = useG(de), oit = w("cerca de oitenta por cento");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 700, 1.15], [de + dur, 960, 720, 1.3]])}><Liso cor="#1a1612" /><circle cx="960" cy="700" r="420" fill="#ffd9a0" opacity="0.1" /><Cranio x={960} y={760} s={1.1} quebrado={entre(g, de, oit) * 0.6} /></Visor>
      <Pop g={g} em={de + 0.1} ate={oit} texto="QUEBRADO" y={270} tam={110} />
      <NumeroV g={g} em={oit} ate={de + dur + 1} valor={80} prefixo="~" sufixo="%" rotulo="dos fragmentos recuperados" y={240} tam={210} />
    </>
  );
};
// 13 · a mulher que atravessou onze mil anos... sobreviveu também ao fogo
const L13: C = ({ de, dur }) => {
  const g = useG(de), sob = w("sobreviveu tambem");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.1], [de + dur, 960, 520, 1.35]])}>
        <g opacity={1 - entre(g, sob - 0.6, sob + 0.6)}><Museu t={g} hora="cinza" ruina={1} /></g>
        <g opacity={entre(g, sob - 0.6, sob + 0.6)}><Natureza t={g} /></g>
        <P1 id="luzia" x={960} y={1040} s={1.05} piscar={pisca(g)} respira={g * 0.3} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={sob} texto="11 MIL ANOS…" y={270} tam={110} />
      <Pop g={g} em={sob} ate={de + dur + 1} texto="…E O FOGO." y={270} tam={120} cor={OURO} />
    </>
  );
};
// 14 · símbolo de um país que quase perdeu a própria memória
const L14: C = ({ de, dur }) => {
  const g = useG(de), mem = w("quase perdeu");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 760, 1.7], [de + dur, 960, 640, 1.05]])}><Museu t={g} hora="tarde" ruina={1} /><Sombra k={0.25} /><P1 id="luzia" x={960} y={1040} s={1.0} piscar={pisca(g)} respira={g * 0.3} /></Visor>
      <Pop g={g} em={de + 0.1} ate={mem} texto="UM SÍMBOLO" y={270} tam={110} />
      <Pop g={g} em={mem} ate={de + dur + 1.2} texto="DA MEMÓRIA DO BRASIL" y={260} tam={98} cor={OURO} />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "dois de setembro", el: L1 },
  { a: "em poucas horas", el: L2 },
  { a: "la dentro havia", el: L3 },
  { a: "e guardado com cuidado", el: L4 },
  { a: "ela foi encontrada", el: L5 },
  { a: "os cientistas deram", el: L6 },
  { a: "e luzia viveu", el: L7 },
  { a: "muito antes de cabral", el: L8 },
  { a: "quando o fogo apaga", el: L9 },
  { a: "os pesquisadores entram", el: L10 },
  { a: "encontraram luzia", el: L11 },
  { a: "o cranio estava quebrado", el: L12 },
  { a: "a mulher que atravessou", el: L13 },
  { a: "e virou o simbolo", el: L14 },
];

export const ShortLuzia: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="luzia" trilha="reflexivo" hasAudio={hasAudio} />
);
export const FIM_LUZIA = FIM;
