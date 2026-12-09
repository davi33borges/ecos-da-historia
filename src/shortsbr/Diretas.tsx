// Short: as Diretas Já perderam por 22 votos (e 113 deputados não apareceram).
import React from "react";
import CAP from "../../public/shorts/diretas/captions.json";
import {
  criaTempo, useG, cam, pisca, Visor, Pop, Etiqueta, DataV, NumeroV, CarimboV, Fala, Clarao, ShortV, entre, OURO, type Plano, type C,
  P3, Plenario, Brasilia, Candelaria, Anhangabau, Multidao, Palanque, Urna, Livro, Sombra, Liso,
} from "./comum";

const { w, FIM } = criaTempo(CAP);
const AMARELO = "#f0c820";

// 1 · 25 de abril de 1984, Brasília
const D1: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.15], [de + dur, 960, 580, 1.3]])}><Brasilia t={g} hora="tarde" /></Visor>
      <DataV g={g} em={de + 0.1} ate={de + dur + 1} l1="25 DE ABRIL DE 1984" l2="BRASÍLIA" />
    </>
  );
};
// 2 · depois de 20 anos de ditadura, o Congresso decide se o povo volta a escolher
const D2: C = ({ de, dur }) => {
  const g = useG(de), pov = w("se o povo pode");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.1], [de + dur, 960, 620, 1.3]])}><Plenario t={g} /></Visor>
      <NumeroV g={g} em={de + 0.1} ate={pov} valor={20} rotulo="anos de ditadura" y={240} tam={210} />
      <Pop g={g} em={pov} ate={de + dur + 1} texto="O POVO VOLTA A VOTAR?" sub="para presidente" y={260} tam={96} cor={OURO} />
    </>
  );
};
// 3 · Emenda Dante de Oliveira; o país vai às ruas
const D3: C = ({ de, dur }) => {
  const g = useG(de), rua = w("o pais inteiro");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 620, 1.3], [rua, 960, 620, 1.05], [de + dur, 960, 640, 1.15]])}>
        <Plenario t={g} />
        <g opacity={1 - entre(g, rua, rua + 0.6)}><P3 id="dante" x={960} y={1050} s={1.1} piscar={pisca(g)} gesto={0.4} /></g>
        <g opacity={entre(g, rua, rua + 0.6)}><Liso cor="#e8b070" /><Anhangabau t={g} /><Multidao t={g} y={950} n={56} agita={0.8} semente="d3" bandeiras={2} /></g>
      </Visor>
      <Etiqueta g={g} em={de + 0.1} ate={rua} nome="EMENDA DANTE DE OLIVEIRA" sub="eleição direta para presidente" y={250} />
      <Pop g={g} em={rua} ate={de + dur + 1} texto="O PAÍS VAI ÀS RUAS" y={270} tam={104} />
    </>
  );
};
// 4 · Candelária: cerca de 1 milhão
const D4: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.0], [de + dur, 960, 660, 1.2]])}><Candelaria t={g} /><Multidao t={g} y={860} n={70} escala={0.7} cor={AMARELO} agita={0.6} semente="d4" /><Multidao t={g} y={950} n={56} cor={AMARELO} agita={0.8} semente="d4b" bandeiras={3} /></Visor>
      <Etiqueta g={g} em={de + 0.1} ate={de + dur + 1} nome="CANDELÁRIA · RIO" sub="cerca de 1 milhão de pessoas" y={250} />
    </>
  );
};
// 5 · Anhangabaú: mais de 1 milhão, todo mundo de amarelo
const D5: C = ({ de, dur }) => {
  const g = useG(de), ama = w("todo mundo de amarelo");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.0], [de + dur, 960, 700, 1.35]])}><Anhangabau t={g} /><Multidao t={g} y={860} n={70} escala={0.7} cor={AMARELO} agita={0.6} semente="d5" /><Multidao t={g} y={950} n={56} cor={AMARELO} agita={0.9} semente="d5b" bandeiras={3} /></Visor>
      <Etiqueta g={g} em={de + 0.1} ate={ama} nome="ANHANGABAÚ · SÃO PAULO" sub="mais de 1 milhão" y={250} />
      <Pop g={g} em={ama} ate={de + dur + 1} texto="TODO MUNDO DE AMARELO" y={260} tam={92} cor={AMARELO} />
    </>
  );
};
// 6 · Diretas Já!
const D6: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 520, 1.25], [de + dur, 960, 540, 1.1]])} tremor={3}>
        <Palanque t={g} faixa="DIRETAS JÁ" cor="#d8a820" fundo={<Multidao t={g} y={950} n={60} agita={1} semente="d6" cor={AMARELO} bandeiras={3} />}
          orador={<P3 id="ulysses" x={960} y={860} s={0.78} piscar={pisca(g)} gesto={0.8} />} />
      </Visor>
      <Clarao g={g} em={de} cor={AMARELO} />
      <Pop g={g} em={de + 0.1} ate={de + dur + 1} texto="DIRETAS JÁ!" y={300} tam={150} cor={AMARELO} />
    </>
  );
};
// 7 · precisa de 2/3: 320 votos
const D7: C = ({ de, dur }) => {
  const g = useG(de), tre = w("trezentos e vinte");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.05], [de + dur, 960, 600, 1.2]])}><Plenario t={g} /><Sombra k={0.35} /></Visor>
      <Pop g={g} em={de + 0.1} ate={tre} texto="2/3 DA CÂMARA" y={270} tam={120} />
      <NumeroV g={g} em={tre} ate={de + dur + 1} valor={320} rotulo="votos necessários" y={240} tam={210} />
    </>
  );
};
// 8 · medidas de emergência: tropas, rádios e TVs proibidas ao vivo
const D8: C = ({ de, dur }) => {
  const g = useG(de), tro = w("tropas nas ruas"), tv = w("radios e tvs");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 580, 1.1], [de + dur, 960, 600, 1.3]])}><Brasilia t={g} hora="noite" tropas={entre(g, tro - 0.5, tro + 0.5)} /></Visor>
      <CarimboV g={g} em={de + 0.2} ate={tro} texto="EMERGÊNCIA" y={300} tam={110} />
      <Pop g={g} em={tro} ate={tv} texto="TROPAS NAS RUAS" y={270} tam={104} />
      <CarimboV g={g} em={tv} ate={de + dur + 1} texto="PROIBIDO AO VIVO" y={300} tam={96} />
    </>
  );
};
// 9 · a votação vara a noite; o resultado de madrugada
const D9: C = ({ de, dur }) => {
  const g = useG(de), mad = w("o resultado sai");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.05], [de + dur, 960, 620, 1.3]])}><Plenario t={g} /><Sombra k={0.45} /></Visor>
      <Pop g={g} em={de + 0.1} ate={mad} texto="A NOITE INTEIRA" y={270} tam={110} />
      <DataV g={g} em={mad} ate={de + dur + 1} l1="MADRUGADA" l2="O RESULTADO" />
    </>
  );
};
// 10 · 298 a favor
const D10: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.1], [de + dur, 960, 600, 1.2]])}><Plenario t={g} /><Sombra k={0.4} /></Visor>
      <NumeroV g={g} em={de + 0.1} ate={de + dur + 1} valor={298} rotulo="votos a favor" y={240} tam={230} cor="#9ad08a" contar={1.4} />
    </>
  );
};
// 11 · 65 contra
const D11: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.2], [de + dur, 960, 600, 1.3]])}><Plenario t={g} /><Sombra k={0.45} /></Visor>
      <NumeroV g={g} em={de + 0.1} ate={de + dur + 1} valor={65} rotulo="votos contra" y={240} tam={230} cor="#e8a090" />
    </>
  );
};
// 12 · faltaram 22
const D12: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.3], [de + dur, 960, 600, 1.5]])} tremor={g < de + 0.5 ? 6 : 0}><Plenario t={g} /><Sombra k={0.55} /></Visor>
      <NumeroV g={g} em={de + 0.1} ate={de + dur + 1} valor={22} rotulo="votos faltaram" y={240} tam={260} cor={OURO} contar={0.6} />
    </>
  );
};
// 13 · 113 deputados não apareceram
const D13: C = ({ de, dur }) => {
  const g = useG(de), ces = w("cento e treze"), nem = w("nao votaram nem");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.05], [de + dur, 960, 600, 1.2]])}><Plenario t={g} deputados={g > ces ? 1 - 0.45 * entre(g, ces, ces + 1.5) : 1} /><Sombra k={0.3} /></Visor>
      <Pop g={g} em={de + 0.1} ate={ces} texto="O DETALHE QUE MAIS DÓI" y={270} tam={88} />
      <NumeroV g={g} em={ces} ate={nem} valor={113} rotulo="deputados não apareceram" y={240} tam={230} />
      <CarimboV g={g} em={nem} ate={de + dur + 1} texto="NEM SIM, NEM NÃO" y={300} tam={100} />
    </>
  );
};
// 14 · a emenda caiu; o próximo presidente, indireto
const D14: C = ({ de, dur }) => {
  const g = useG(de), ind = w("o presidente seguinte");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 1.15], [de + dur, 960, 620, 1.3]])}><Plenario t={g} /><Sombra k={0.35} /></Visor>
      <CarimboV g={g} em={de + 0.2} ate={ind} texto="A EMENDA CAIU" y={300} tam={110} />
      <Pop g={g} em={ind} ate={de + dur + 1} texto="DE NOVO SEM O VOTO DO POVO" y={260} tam={84} />
    </>
  );
};
// 15 · mas a multidão amarela já tinha mudado o país; a ditadura acaba em 1985
const D15: C = ({ de, dur }) => {
  const g = useG(de), dit = w("a ditadura acabou");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 760, 1.5], [de + dur, 960, 640, 1.05]])}><Anhangabau t={g} hora="tarde" /><Multidao t={g} y={860} n={70} escala={0.7} cor={AMARELO} agita={0.6} semente="d15" /><Multidao t={g} y={950} n={56} cor={AMARELO} agita={0.9} semente="d15b" bandeiras={3} /></Visor>
      <Pop g={g} em={de + 0.1} ate={dit} texto="O PAÍS JÁ TINHA MUDADO" y={260} tam={92} cor={AMARELO} />
      <DataV g={g} em={dit} ate={de + dur + 1} l1="1985" l2="FIM DA DITADURA" />
    </>
  );
};
// 16 · o voto direto volta na Constituição de 1988
const D16: C = ({ de, dur }) => {
  const g = useG(de), con = w("na constituicao");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 760, 1.4], [de + dur, 960, 700, 1.2]])}>
        <Liso cor="#d8ccb0" /><rect x="-3000" y="900" width="8000" height="400" fill="#8a7a6a" />
        <Urna x={760} y={960} s={1.2} /><P3 id="eleitor89" x={1160} y={1050} s={0.95} virado piscar={pisca(g)} gesto={0.4} />
        <g opacity={entre(g, con, con + 0.6)}><Livro x={960} y={420} s={0.6} /></g>
      </Visor>
      <Pop g={g} em={de + 0.1} ate={con} texto="O VOTO DIRETO VOLTOU" y={260} tam={96} cor={OURO} />
      <DataV g={g} em={con} ate={de + dur + 1.2} l1="CONSTITUIÇÃO DE 1988" l2="ELEIÇÃO DIRETA PARA PRESIDENTE" />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "vinte e cinco de abril", el: D1 },
  { a: "depois de vinte anos", el: D2 },
  { a: "a proposta se chama", el: D3 },
  { a: "na candelaria", el: D4 },
  { a: "no anhangabau", el: D5 },
  { a: "diretas ja", el: D6 },
  { a: "mas a emenda precisa", el: D7 },
  { a: "no dia o governo", el: D8 },
  { a: "a votacao vara", el: D9 },
  { a: "duzentos e noventa e oito", el: D10 },
  { a: "sessenta e cinco contra", el: D11 },
  { a: "faltaram vinte e dois", el: D12 },
  { a: "e o detalhe", el: D13 },
  { a: "a emenda caiu", el: D14 },
  { a: "mas aquela multidao", el: D15 },
  { a: "e o voto direto", el: D16 },
];

export const ShortDiretas: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="diretas" trilha="reflexivo" hasAudio={hasAudio} />
);
export const FIM_DIRETAS = FIM;
