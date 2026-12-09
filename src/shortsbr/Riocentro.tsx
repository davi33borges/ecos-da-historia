// Short: Riocentro, a bomba que explodiu no colo de quem ia usá-la.
import React from "react";
import CAP from "../../public/shorts/riocentro/captions.json";
import {
  criaTempo, useG, cam, pisca, Visor, Pop, Etiqueta, DataV, NumeroV, CarimboV, Fala, Clarao, ShortV, entre, OURO, type Plano, type C,
  Jornal, P3, Estacionamento, Palanque, Multidao, Pergaminho, Documento, Fumaca, Chamas, Sombra, Liso, Salao,
} from "./comum";

const { w, FIM } = criaTempo(CAP);

/** Pavilhão do show à noite, com palco iluminado e público. */
const Show: React.FC<{ t: number; luz?: number }> = ({ t, luz = 1 }) => (
  <g>
    <Liso cor="#0c0c14" />
    <rect x="360" y="300" width="1200" height="420" fill="#1a1a24" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${560 + i * 200} 300 L${460 + i * 200 + Math.sin(t * 1.5 + i) * 80} 900 L${660 + i * 200 + Math.sin(t * 1.5 + i) * 80} 900Z`} fill={["#f0c860", "#e86a6a", "#6ab0e8", "#f0c860", "#a0e86a"][i]} opacity={0.18 * luz} />)}
    <rect x="460" y="620" width="1000" height="40" fill="#3a3a48" />
    <rect x="-400" y="860" width="2800" height="500" fill="#14141c" />
    <Multidao t={t} y={1010} n={60} escala={1.2} agita={0.8 * luz} semente="rioShow" />
  </g>
);

// 1 · 30 de abril de 1981: show do Dia do Trabalhador
const R1: C = ({ de, dur }) => {
  const g = useG(de), vin = w("cerca de vinte mil");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.05], [de + dur, 960, 600, 1.25]])}><Show t={g} /></Visor>
      <DataV g={g} em={de + 0.1} ate={vin} l1="30 DE ABRIL DE 1981" l2="RIOCENTRO · RIO DE JANEIRO" />
      <NumeroV g={g} em={vin} ate={de + dur + 1} valor={20000} prefixo="~" rotulo="pessoas no show" y={240} tam={180} />
    </>
  );
};
// 2 · muitos jovens, artistas contrários à ditadura
const R2: C = ({ de, dur }) => {
  const g = useG(de), art = w("artistas contrarios");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 860, 1.7], [art, 960, 520, 1.4], [de + dur, 960, 500, 1.55]])}><Show t={g} /><P3 id="estudante" x={960} y={620} s={0.5} gesto={0.6 + 0.3 * Math.sin(g * 3)} /></Visor>
      <Pop g={g} em={de + 0.1} ate={art} texto="MUITOS JOVENS" y={270} tam={116} />
      <Pop g={g} em={art} ate={de + dur + 1} texto="ARTISTAS CONTRA A DITADURA" y={260} tam={88} cor={OURO} />
    </>
  );
};
// 3 · no estacionamento, um carro no escuro: um Puma
const R3: C = ({ de, dur }) => {
  const g = useG(de), pum = w("um puma");
  return (
    <>
      <Visor {...cam(g, [[de, 560, 560, 1.0], [de + dur, 1350, 820, 1.9]])}><Estacionamento t={g} /></Visor>
      <Pop g={g} em={de + 0.1} ate={pum} texto="NO ESTACIONAMENTO…" y={270} tam={100} />
      <Etiqueta g={g} em={pum} ate={de + dur + 1} nome="UM PUMA" sub="parado no escuro" y={250} />
    </>
  );
};
// 4 · dois militares à paisana: um sargento e um capitão
const R4: C = ({ de, dur }) => {
  const g = useG(de), sar = w("um sargento");
  return (
    <>
      <Visor {...cam(g, [[de, 1350, 800, 2.2], [de + dur, 1350, 800, 2.5]])}>
        <Estacionamento t={g} />
        <circle cx="1310" cy="800" r="18" fill="#e6b893" /><circle cx="1400" cy="800" r="18" fill="#d9a47e" />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={sar} texto="2 MILITARES DO EXÉRCITO" sub="à paisana" y={260} tam={84} />
      <Pop g={g} em={sar} ate={de + dur + 1} texto="SARGENTO + CAPITÃO" y={270} tam={96} cor={OURO} />
    </>
  );
};
// 5 · pouco depois das nove da noite...
const R5: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 1350, 820, 1.7], [de + dur, 1350, 820, 2.3]])}><Estacionamento t={g} /><Sombra k={0.2 + 0.3 * entre(g, de, de + dur)} /></Visor>
      <Pop g={g} em={de + 0.1} ate={de + dur + 1} texto="21H…" y={300} tam={150} />
    </>
  );
};
// 6 · a bomba explode dentro do carro, no colo do sargento
const R6: C = ({ de, dur }) => {
  const g = useG(de), col = w("no colo do sargento");
  return (
    <>
      <Visor {...cam(g, [[de, 1350, 760, 1.4], [de + dur, 1350, 760, 1.2]])} tremor={g < de + 0.8 ? 10 : 0}><Estacionamento t={g} boom={entre(g, de, de + 1.6) * 1.0 + 0.01} /><Fumaca x={1350} y={760} escala={1.4} semente="r6" /></Visor>
      <Clarao g={g} em={de} cor="#ffd070" />
      <Pop g={g} em={de + 0.2} ate={col} texto="BOOM" y={300} tam={170} cor={OURO} />
      <CarimboV g={g} em={col} ate={de + dur + 1} texto="NO COLO DO SARGENTO" y={300} tam={80} />
    </>
  );
};
// 7 · o sargento morre; o capitão sai ferido
const R7: C = ({ de, dur }) => {
  const g = useG(de), cap = w("o capitao wilson");
  return (
    <>
      <Visor {...cam(g, [[de, 1350, 760, 1.3], [de + dur, 1350, 760, 1.45]])}><Estacionamento t={g} /><Chamas x={1350} y={900} larg={220} alt={200} semente="r7" /><Fumaca x={1350} y={700} escala={1.6} semente="r7f" /></Visor>
      <Etiqueta g={g} em={de + 0.1} ate={cap} nome="SGT. GUILHERME DO ROSÁRIO" sub="morre na hora" y={250} />
      <Etiqueta g={g} em={cap} ate={de + dur + 1} nome="CAP. WILSON MACHADO" sub="gravemente ferido" y={250} lado="dir" />
    </>
  );
};
// 8 · outra bomba na casa de força
const R8: C = ({ de, dur }) => {
  const g = useG(de), luz = w("se a luz tivesse"), k = g > luz ? 1 - 0.85 * entre(g, luz, luz + 0.6) : 1;
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.1], [de + dur, 960, 620, 1.25]])}><Show t={g} luz={k} /><Sombra k={0.7 * (1 - k)} /></Visor>
      <Pop g={g} em={de + 0.1} ate={luz} texto="OUTRA BOMBA" sub="na casa de força do pavilhão" y={260} tam={110} />
      <Pop g={g} em={luz + 0.3} ate={de + dur + 1} texto="MILHARES NO ESCURO" y={270} tam={96} cor={OURO} />
    </>
  );
};
// 9 · o plano: culpar a esquerda e frear a abertura
const R9: C = ({ de, dur }) => {
  const g = useG(de), cul = w("o plano era culpar");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 400, 0.9], [de + dur, 960, 420, 1.0]])}><Pergaminho escuro /><Documento x={680} y={170} titulo="O plano" t={g - de} linhas={6} larg={560} alt={620} rot={-2} /></Visor>
      <Pop g={g} em={de + 0.1} ate={cul} texto="O PLANO" sub="segundo as investigações" y={270} tam={130} />
      <ListaVSimples g={g} cul={cul} fim={de + dur + 1} />
    </>
  );
};
const ListaVSimples: React.FC<{ g: number; cul: number; fim: number }> = ({ g, cul, fim }) => (
  <>
    <Pop g={g} em={cul} ate={w("e frear")} texto="CULPAR A ESQUERDA" y={280} tam={96} cor={OURO} />
    <Pop g={g} em={w("e frear")} ate={fim} texto="FREAR A ABERTURA" y={280} tam={96} cor={OURO} />
  </>
);
// 10 · mas a bomba explodiu antes, nas mãos de quem ia usá-la
const R10: C = ({ de, dur }) => {
  const g = useG(de), mao = w("nas maos de quem");
  return (
    <>
      <Visor {...cam(g, [[de, 1350, 780, 1.8], [de + dur, 1350, 780, 2.2]])}><Estacionamento t={g} /><Fumaca x={1350} y={720} escala={1.4} semente="r10" /></Visor>
      <Pop g={g} em={de + 0.1} ate={mao} texto="EXPLODIU ANTES" y={280} tam={116} />
      <CarimboV g={g} em={mao} ate={de + dur + 1} texto="NAS MÃOS DE QUEM IA USAR" y={300} tam={66} />
    </>
  );
};
// 11 · o inquérito: "vítimas"
const R11: C = ({ de, dur }) => {
  const g = useG(de), vit = w("eram vitimas");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 390, 0.9], [de + dur, 960, 410, 1.0]])}><Pergaminho /><Documento x={680} y={150} titulo="Inquérito Policial-Militar" t={g - de} linhas={9} larg={560} alt={720} rot={-1} carimbo={g > vit + 0.2 ? "“VÍTIMAS”" : undefined} /></Visor>
      <DataV g={g} em={de + 0.1} ate={vit} l1="1981" l2="INQUÉRITO MILITAR" />
    </>
  );
};
// 12 · investigações posteriores: a bomba era deles; ninguém condenado
const R12: C = ({ de, dur }) => {
  const g = useG(de), del = w("a bomba era deles"), nin = w("ninguem foi condenado");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 390, 0.9], [de + dur, 960, 410, 1.0]])}><Pergaminho /><Documento x={680} y={150} titulo="Novas investigações" t={g - de + 3} linhas={9} larg={560} alt={720} rot={1} carimbo={g > del ? "ERA DELES" : undefined} /></Visor>
      <Pop g={g} em={de + 0.1} ate={del} texto="SÓ MUITO DEPOIS…" y={270} tam={100} />
      <CarimboV g={g} em={nin} ate={de + dur + 1} texto="NINGUÉM CONDENADO" y={1040} tam={80} />
    </>
  );
};
// 13 · Golbery pede demissão
const R13: C = ({ de, dur }) => {
  const g = useG(de), dem = w("pediu demissao");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.15], [de + dur, 960, 540, 1.3]])}><Liso cor="#2a241e" /><Jornal x={960} y={700} manchete={"GOLBERY\nDEIXA O\nGOVERNO"} sub="Agosto de 1981" nome="O JORNAL" k={entre(g, de, de + 0.6)} rot={-3} /></Visor>
      <Etiqueta g={g} em={de + 0.1} ate={dem} nome="GOLBERY" sub="um dos homens mais poderosos do governo" y={250} />
      <CarimboV g={g} em={dem} ate={de + dur + 1} texto="DEMISSÃO" y={300} tam={110} />
    </>
  );
};
// 14 · o regime nunca mais escondeu de onde vinham as bombas
const R14: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 1350, 820, 2.0], [de + dur, 1100, 700, 1.1]])}><Estacionamento t={g} /><Sombra k={0.35} /></Visor>
      <Pop g={g} em={de + 0.2} ate={de + dur + 1.2} texto="DE ONDE VINHAM AS BOMBAS?" y={270} tam={86} cor={OURO} />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "trinta de abril", el: R1 },
  { a: "muitos jovens", el: R2 },
  { a: "no estacionamento", el: R3 },
  { a: "dentro dele dois militares", el: R4 },
  { a: "pouco depois das nove", el: R5 },
  { a: "uma bomba explode dentro", el: R6 },
  { a: "o sargento guilherme", el: R7 },
  { a: "outra bomba explode", el: R8 },
  { a: "segundo as investigacoes", el: R9 },
  { a: "mas a bomba explodiu antes", el: R10 },
  { a: "mesmo assim", el: R11 },
  { a: "so muito depois", el: R12 },
  { a: "meses depois", el: R13 },
  { a: "e o regime nunca mais", el: R14 },
];

export const ShortRiocentro: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="riocentro" trilha="tenso" hasAudio={hasAudio} />
);
export const FIM_RIOCENTRO = FIM;
