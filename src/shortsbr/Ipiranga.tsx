// Short: Dom Pedro declarou a Independência montado numa mula (e o quadro foi inventado depois).
import React from "react";
import CAP from "../../public/shorts/ipiranga/captions.json";
import {
  criaTempo, useG, cam, pisca, Visor, Pop, Etiqueta, DataV, NumeroV, CarimboV, Fala, Clarao, ShortV, entre, OURO, type Plano, type C,
  P1, boca2, Ipiranga, Salao, Montaria, Cavaleiro, Moldura, Liso, Sombra, Lisboa,
} from "./comum";
import { Documento } from "../urss/cenarios";

const { w, FIM } = criaTempo(CAP);

/** A pintura de Pedro Américo (versão heroica), dentro de uma moldura. */
const Quadro: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Liso cor="#2a2018" />
    <Ipiranga t={t} quadro hora="dia" />
    <Cavaleiro x={960} y={920} s={1.1} rs={0.7} t={t} anda={false} empina={0.35} cor="#3a2a1a" rider={(ry) => <P1 id="pedro" x={960} y={ry} s={0.7} gesto={1} objBR="espada" />} />
    {[0, 1, 2, 3].map((i) => { const x = [300, 460, 1460, 1660][i]; return <Cavaleiro key={i} x={x} y={960} s={0.75} rs={0.55} t={t} anda={false} cor="#5a3a22" virado={i >= 2} calca="#2a3a6a" rider={(ry) => <P1 id="guarda" x={x} y={ry} s={0.55} gesto={0.9} objBR="espada" virado={i >= 2} />} />; })}
    <Moldura x={0} y={0} w={1920} h={1080} />
  </g>
);

// 1 · o quadro mais famoso da Independência
const I1: C = ({ de, dur }) => {
  const g = useG(de), esp = w("de espada para o alto"), sol = w("cercado de soldados");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 0.7], [esp, 950, 640, 1.5], [sol, 1500, 820, 1.2], [de + dur, 1300, 760, 1.05]])}><Quadro t={g} /></Visor>
      <Pop g={g} em={de + 0.1} ate={de + dur + 1} texto="O QUADRO MAIS FAMOSO" sub="da Independência do Brasil" y={250} tam={96} />
    </>
  );
};
// 2 · só que quase nada ali aconteceu desse jeito
const I2: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 600, 0.85], [de + dur, 960, 600, 0.95]])} tremor={g < de + 0.4 ? 5 : 0}><Quadro t={g} /><Sombra k={0.35} /></Visor>
      <CarimboV g={g} em={de + 0.2} ate={de + dur + 1} texto="NÃO FOI ASSIM" y={300} tam={110} />
    </>
  );
};
// 3 · 7 de setembro de 1822: voltando de Santos para São Paulo
const I3: C = ({ de, dur }) => {
  const g = useG(de), sp = w("santos para sao paulo");
  const x = 500 + (g - de) * 70;
  return (
    <>
      <Visor {...cam(g, [[de, x - 80, 640, 1.3], [de + dur, x + 40, 660, 1.3]])}>
        <Ipiranga t={g} hora="tarde" />
        <Cavaleiro x={x} y={960} s={0.8} rs={0.6} t={g} mula rider={(ry) => <P1 id="pedroViagem" x={x} y={ry} s={0.6} piscar={pisca(g)} />} />
        <Cavaleiro x={x - 330} y={980} s={0.7} rs={0.52} t={g + 1} cor="#4a3424" calca="#2a3a6a" rider={(ry) => <P1 id="guarda" x={x - 330} y={ry} s={0.52} />} />
      </Visor>
      <DataV g={g} em={de + 0.1} ate={sp} l1="7 DE SETEMBRO DE 1822" l2="À TARDE" />
      <Etiqueta g={g} em={sp} ate={de + dur + 1} nome="DOM PEDRO" sub="de Santos para São Paulo" y={250} />
    </>
  );
};
// 4 · com dor de barriga, parando várias vezes
const I4: C = ({ de, dur }) => {
  const g = useG(de), par = w("parando varias vezes");
  return (
    <>
      <Visor {...cam(g, [[de, 1180, 560, 1.6], [de + dur, 1200, 560, 1.75]])}>
        <Ipiranga t={g} hora="tarde" />
        <Montaria x={760} y={960} s={0.8} t={g} mula anda={false} />
        <P1 id="pedroViagem" x={1200} y={1000} s={0.85} cabeca={10 + 4 * Math.sin(g * 2)} bracoEsq={0.3} piscar={pisca(g)} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={par} texto="DOR DE BARRIGA" sub="segundo uma testemunha" y={260} tam={104} cor={OURO} />
      <Pop g={g} em={par} ate={de + dur + 1} texto="PARANDO VÁRIAS VEZES" y={270} tam={88} />
    </>
  );
};
// 5 · não num cavalo de raça: numa mula
const I5: C = ({ de, dur }) => {
  const g = useG(de), mul = w("viaja numa mula");
  return (
    <>
      <Visor {...cam(g, [[de, 760, 760, 1.7], [mul, 820, 700, 1.5], [de + dur, 820, 700, 1.6]])}>
        <Ipiranga t={g} hora="tarde" />
        <Montaria x={760} y={960} s={0.9} t={g} mula anda={false} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={mul} texto="CAVALO DE RAÇA?" y={270} tam={100} />
      <CarimboV g={g} em={mul} ate={de + dur + 1} texto="UMA MULA" y={290} tam={120} />
    </>
  );
};
// 6 · perto do riacho Ipiranga, dois mensageiros com cartas
const I6: C = ({ de, dur }) => {
  const g = useG(de);
  const x = 1350 - (g - de) * 120;
  return (
    <>
      <Visor {...cam(g, [[de, 1450, 700, 1.25], [de + dur, 1250, 700, 1.25]])}>
        <Ipiranga t={g} hora="tarde" />
        {[0, 1].map((i) => <Cavaleiro key={i} x={x + i * 280} y={900 + i * 30} s={0.75} rs={0.56} t={g * 1.4 + i} virado cor="#5a3a22" calca="#2a3a6a" rider={(ry) => <P1 id="guarda" x={x + i * 280} y={ry} s={0.56} chapeuBR="bicorne" objBR="carta" virado />} />)}
      </Visor>
      <Etiqueta g={g} em={de + 0.1} ate={de + dur + 1} nome="RIACHO IPIRANGA" sub="dois mensageiros com cartas" y={250} />
    </>
  );
};
// 7 · Lisboa quer tirar os poderes dele
const I7: C = ({ de, dur }) => {
  const g = useG(de);
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.1], [de + dur, 960, 540, 1.3]])}><Lisboa t={g} hora="dia" /><Sombra k={0.3} /></Visor>
      <Pop g={g} em={de + 0.1} ate={de + dur + 1} texto="LISBOA:" sub="tirar os poderes e mandá-lo de volta" y={250} tam={110} />
    </>
  );
};
// 8 · Leopoldina e José Bonifácio pedem que ele rompa
const I8: C = ({ de, dur }) => {
  const g = useG(de), bon = w("jose bonifacio");
  return (
    <>
      <Visor {...cam(g, [[de, 1180, 640, 1.3], [bon, 660, 640, 1.3], [de + dur, 900, 660, 1.05]])}>
        <Salao t={g} trono={false} />
        <P1 id="leopoldina" x={1180} y={1040} s={1} virado piscar={pisca(g)} gesto={0.3} />
        <P1 id="bonifacio" x={660} y={1040} s={1} piscar={pisca(g, 2)} gesto={0.3 * Math.max(0, Math.sin(g * 1.3))} />
      </Visor>
      <Etiqueta g={g} em={de + 0.2} ate={bon} nome="LEOPOLDINA" sub="a esposa" y={250} lado="dir" />
      <Etiqueta g={g} em={bon} ate={w("pedem que ele")} nome="JOSÉ BONIFÁCIO" sub="o ministro" y={250} />
      <Pop g={g} em={w("pedem que ele")} ate={de + dur + 1} texto="ROMPA DE VEZ" y={270} tam={110} cor={OURO} />
    </>
  );
};
// 9 · lê as cartas, arranca o laço, declara o Brasil separado
const I9: C = ({ de, dur }) => {
  const g = useG(de), laco = w("arranca do chapeu"), dec = w("e declara o brasil");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 620, 1.7], [dec, 960, 640, 1.4], [de + dur, 960, 640, 1.3]])}>
        <Ipiranga t={g} />
        <P1 id="pedroViagem" x={960} y={1060} s={1.1} objBR={g < laco ? "carta" : undefined} gesto={g > dec ? 0.8 : g > laco ? 0.6 : 0.35} piscar={pisca(g)} />
        {g > laco && <g transform={`translate(${1060 + (g - laco) * 80} ${520 + (g - laco) ** 2 * 120}) rotate(${(g - laco) * 200})`} opacity={1 - entre(g, laco + 2, laco + 3)}><circle r="16" fill="#2a4a9a" /><circle r="8" fill="#f4efe2" /></g>}
      </Visor>
      <Pop g={g} em={laco} ate={dec} texto="FORA, PORTUGAL" sub="o laço com as cores de Portugal" y={260} tam={96} />
      <Pop g={g} em={dec} ate={de + dur + 1} texto="BRASIL SEPARADO" y={260} tam={108} cor={OURO} />
    </>
  );
};
// 10 · testemunhas não concordam; Independência ou morte!
const I10: C = ({ de, dur }) => {
  const g = useG(de), gri = w("independencia ou morte");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 560, 1.35], [gri, 960, 520, 1.6], [de + dur, 960, 500, 1.8]])} tremor={g > gri && g < gri + 0.5 ? 6 : 0}>
        <Ipiranga t={g} />
        <P1 id="pedroViagem" x={960} y={1060} s={1.1} gesto={g > gri ? 1 : 0.4} fala={boca2(g, g > gri && g < gri + 1.6)} piscar={pisca(g)} />
        <P1 id="guarda" x={620} y={1060} s={0.95} piscar={pisca(g, 2)} /><P1 id="guarda" x={1300} y={1060} s={0.95} virado piscar={pisca(g, 3)} />
      </Visor>
      <Pop g={g} em={de + 0.1} ate={gri} texto="RELATOS DIFERENTES" sub="nem as palavras são as mesmas" y={260} tam={90} />
      <Fala g={g} em={gri} ate={de + dur + 1} texto="“Independência ou morte!”" y={260} tam={86} />
    </>
  );
};
// 11 · E o quadro? Pedro Américo, 66 anos depois, em 1888
const I11: C = ({ de, dur }) => {
  const g = useG(de), ped = w("foi pintado por pedro americo"), ses = w("sessenta e seis anos");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 540, 0.62], [de + dur, 960, 540, 0.7]])}><Quadro t={g} /></Visor>
      <Pop g={g} em={de + 0.1} ate={ped} texto="E O QUADRO?" y={280} tam={120} />
      <Etiqueta g={g} em={ped} ate={ses} nome="PEDRO AMÉRICO" sub="o pintor" y={250} />
      <NumeroV g={g} em={ses} ate={de + dur + 1} valor={66} rotulo="anos depois · em 1888" y={240} tam={210} />
    </>
  );
};
// 12 · o pintor não estava lá; trocou a mula por um cavalo
const I12: C = ({ de, dur }) => {
  const g = useG(de), tro = w("e trocou a mula"), her = w("um heroi precisava");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 700, 1.0], [de + dur, 960, 680, 0.95]])}>
        <Liso cor="#b8902a" />
        <g opacity={1 - entre(g, tro, tro + 0.8)}><Ipiranga t={g} /><Montaria x={960} y={960} s={0.9} t={g} anda={false} mula /></g>
        <g opacity={entre(g, tro, tro + 0.8)}><Ipiranga t={g} quadro hora="dia" /><Montaria x={960} y={960} s={1.1} t={g} anda={false} empina={0.35 * entre(g, her, her + 0.6)} cor="#3a2a1a" /></g>
      </Visor>
      <Pop g={g} em={de + 0.1} ate={tro} texto="ELE NÃO ESTAVA LÁ" y={270} tam={96} />
      <Pop g={g} em={tro} ate={her} texto="MULA → CAVALO" y={270} tam={110} cor={OURO} />
      <Fala g={g} em={her} ate={de + dur + 1} texto="Um herói precisava de um cavalo." y={260} tam={70} />
    </>
  );
};
// 13 · a imagem da Independência foi inventada décadas depois
const I13: C = ({ de, dur }) => {
  const g = useG(de), inv = w("foi inventada");
  return (
    <>
      <Visor {...cam(g, [[de, 960, 540, 0.66], [de + dur, 960, 540, 0.58]])}><Quadro t={g} /><Sombra k={0.25} /></Visor>
      <Pop g={g} em={de + 0.1} ate={inv} texto="A IMAGEM QUE O BRASIL GUARDOU…" y={260} tam={80} />
      <CarimboV g={g} em={inv} ate={de + dur + 1.2} texto="INVENTADA" y={300} tam={120} />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "o quadro mais famoso", el: I1 },
  { a: "so que quase nada", el: I2 },
  { a: "sete de setembro", el: I3 },
  { a: "segundo uma testemunha", el: I4 },
  { a: "e nao esta num cavalo", el: I5 },
  { a: "perto de um riacho", el: I6 },
  { a: "lisboa quer tirar", el: I7 },
  { a: "a esposa leopoldina", el: I8 },
  { a: "dom pedro le as cartas", el: I9 },
  { a: "as testemunhas nao concordam", el: I10 },
  { a: "e o quadro", el: I11 },
  { a: "o pintor nao estava", el: I12 },
  { a: "no fim a imagem", el: I13 },
];

export const ShortIpiranga: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="ipiranga" trilha="reflexivo" hasAudio={hasAudio} />
);
export const FIM_IPIRANGA = FIM;
