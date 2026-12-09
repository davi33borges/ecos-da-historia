// Capítulo 3 (A terra dividida), 4 (O açúcar e o Atlântico) e 5 (Os holandeses).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w, wf } from "./tempo";
import {
  Cena, useG, chave, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H,
  Palco, viagem, Sepia, FundoEscuro, MapaBR, pinta, PinoL, NomeL, Rota, px, P, Cap, Sobre, L, mistura, Barras,
} from "./base";
import { PraiaBahia, Oceano, Nau, NavioNegreiro, Engenho, Palmares, Recife, Serra, Mata, Aldeia, Ceu, Nuvens, Pergaminho, Canavial, Salao, Igreja, rnd } from "./cenarios";
import { Documento } from "../urss/cenarios";
import { Chamas, Fumaca } from "../roma2d/kit16";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));

// ───────────── CAPÍTULO 3: A terra dividida ─────────────
export const E1Cap3: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="TRÊS" titulo="A terra dividida" fundo={<PraiaBahia t={g} naus={1} />} />; };
export const E2Franceses: Cena = ({ de, dur }) => {
  const g = useG(de), fr = w("navios franceses");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}>
        <PraiaBahia t={g} monte={false}>
          <g opacity={entre(g, fr, fr + 1)}><Nau x={700 + entre(g, fr, de + dur) * 300} y={650} s={0.34} t={g} cruz={false} bandeira="#2a4a9a" /><Nau x={1200} y={665} s={0.3} t={g} cruz={false} bandeira="#2a4a9a" /></g>
          <P id="tupinamba" x={700} y={1010} s={0.8} piscar={pisca(g)} gesto={g > w("fazendo alianca") ? 0.4 : 0} />
        </PraiaBahia>
      </Palco>
      <Rotulo t={g} em={w("durante trinta anos")} ate={fr} nome="Trinta anos" sub="Um litoral enorme e quase sem portugueses" />
      <Rotulo t={g} em={fr} ate={de + dur + 1} nome="Navios franceses" sub="Pau-brasil por conta própria · aliança com indígenas" />
    </AbsoluteFill>
  );
};
export const E3Caramuru: Cena = ({ de, dur }) => {
  const g = useG(de), jr = w("em sao paulo outro portugues");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 660, 1.1], [960, 700, 1.3])}>
        <Aldeia t={g} fogo={false} />
        <g opacity={1 - entre(g, jr - 0.4, jr + 0.4)}><P id="caramuru" x={760} y={1010} s={0.92} piscar={pisca(g)} /><P id="paraguacu" x={1060} y={1005} s={0.86} piscar={pisca(g, 2)} virado /></g>
        <g opacity={entre(g, jr - 0.4, jr + 0.4)}><P id="caramuru" x={760} y={1010} s={0.92} piscar={pisca(g)} barba="cheia" cabelo="#2a2018" /><P id="tupinamba" x={1100} y={1010} s={0.9} chapeuBR="cocar" plumaBR="#2a6ab0" idade={1} virado objBR={undefined} /></g>
      </Palco>
      <Rotulo t={g} em={w("diogo alvares")} ate={w("e se casa")} nome="Diogo Álvares" sub="Náufrago · apelidado de Caramuru" />
      <Rotulo t={g} em={w("e se casa")} ate={jr} nome="Paraguaçu" sub="Filha de um chefe tupinambá" lado="dir" />
      <Rotulo t={g} em={jr} ate={w("esses homens viram")} nome="João Ramalho e Tibiriçá" sub="São Paulo · o português e o cacique" />
      <Frase t={g} em={w("esses homens viram")} ate={de + dur + 1} texto="Intérpretes entre dois mundos. Os filhos, mestiços, entre os primeiros brasileiros." tam={46} />
    </AbsoluteFill>
  );
};
export const E4Martim: Cena = ({ de, dur }) => {
  const g = useG(de), sv = w("ele funda sao vicente");
  const [lon, lat, z] = chave(g, [[de, -42, -18, 2.4], [sv, -44, -21, 3.2], [sv + 2, -46.4, -23.9, 7]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <Rota pontos={[[-30, -5], [-36, -12], [-40, -20], [-46.4, -24.1]]} z={zz} k={entre(g, de + 0.5, sv)} cor={VERMELHO} larg={8} seta />
        <PinoL z={zz} g={g} l="saoVicente" em={sv} nome="São Vicente" sub="1532 · a primeira vila" />
      </>} />
      <Data t={g} em={w("em mil quinhentos e trinta")} ate={sv} linha1="1530" linha2="Martim Afonso de Sousa" />
      <div style={{ position: "absolute", left: 60, bottom: 0, width: 420, height: 620, opacity: entre(g, de + 0.4, de + 1.2) }}>
        <svg viewBox="-200 -560 400 600" width={420} height={620}><P id="martim" x={0} y={20} s={1} piscar={pisca(g)} /></svg>
      </div>
    </AbsoluteFill>
  );
};
export const E5Capitanias: Cena = ({ de, dur }) => {
  const g = useG(de), cor = w("o litoral e cortado"), doa = w("o donatario");
  const faixas = [-2, -4, -6, -8, -10.5, -13, -15, -17.5, -20, -21.5, -24, -26.5, -28.5];
  return (
    <AbsoluteFill>
      <MapaBR lon={-42} lat={-14} z={2.6} cor={(c) => (c === "BRA" ? "#d6c08e" : undefined)} filhos={(zz) => {
        const [x0] = px(-34, 0), [x1] = px(TORD, 0);
        return <g>
          {faixas.slice(0, -1).map((la, i) => {
            const [, y0] = px(0, la), [, y1] = px(0, faixas[i + 1]);
            const k = entre(g, cor + i * 0.25, cor + i * 0.25 + 0.6);
            return <rect key={i} x={x1} y={y0} width={(x0 - x1) * k} height={y1 - y0} fill={["#c8a060", "#8aa060", "#c87a5a", "#6a9aa0", "#b88ab0"][i % 5]} opacity="0.55" stroke={TINTA} strokeWidth={2 / zz} />;
          })}
          <line x1={x1} y1={px(0, 0)[1]} x2={x1} y2={px(0, -30)[1]} stroke={VERMELHO} strokeWidth={5 / zz} strokeDasharray={`${14 / zz} ${8 / zz}`} />
        </g>;
      }} />
      <Data t={g} em={w("em mil quinhentos e trinta e quatro")} ate={de + dur + 1} linha1="1534" linha2="Capitanias hereditárias" />
      <Conceito t={g} em={doa} ate={de + dur + 1} titulo="Donatário" texto="Ocupa, protege e explora com o próprio dinheiro. A capitania passa de pai para filho." />
    </AbsoluteFill>
  );
};
const TORD = -46.5;
export const E6Fracasso: Cena = ({ de, dur }) => {
  const g = useG(de), duas = w("so duas prosperam");
  return (
    <AbsoluteFill>
      <MapaBR lon={-42} lat={-14} z={2.6} cor={(c) => (c === "BRA" ? "#d6c08e" : undefined)} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="saoVicente" em={duas + 0.6} nome="São Vicente" lado={-1} />
        <PinoL z={zz} g={g} l="olinda" em={duas + 1.2} nome="Pernambuco" />
      </>} />
      <Carimbo g={g} em={w("quase todas fracassam")} ate={duas} texto="FRACASSO" x={760} y={440} tam={90} />
      <ListaG g={g} itens={[[w("nem chegam a vir"), "Donatários que nem vieram"], [w("em naufragios"), "Naufrágios"], [w("ou em guerras"), "Guerras com os indígenas"]]} ate={duas} x={110} y={600} tam={46} />
    </AbsoluteFill>
  );
};
export const E7Salvador: Cena = ({ de, dur }) => {
  const g = useG(de), cid = w("e funda uma cidade");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.1], [1000, 620, 1.25])}>
        <PraiaBahia t={g} naus={3} monte={false}>
          <g opacity={entre(g, cid, cid + 2)}><path d="M1300 720 Q1500 560 1900 600 L1900 760Z" fill="#6a8a4a" />{Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={1420 + i * 66} y={600 - (i % 3) * 14} width="60" height="60" fill="#f0e8d6" /><path d={`M${1416 + i * 66} ${600 - (i % 3) * 14} L${1450 + i * 66} ${578 - (i % 3) * 14} L${1484 + i * 66} ${600 - (i % 3) * 14}Z`} fill="#a8553a" /></g>)}</g>
          <P id="tome" x={760} y={1010} s={0.95} piscar={pisca(g)} gesto={0.3} />
          <P id="marujo" x={560} y={1010} s={0.8} />
        </PraiaBahia>
      </Palco>
      <Rotulo t={g} em={w("tome de sousa")} ate={cid} nome="Tomé de Sousa" sub="1º governador-geral · 1549" />
      <Rotulo t={g} em={cid} ate={de + dur + 1} nome="Salvador" sub="Capital do Brasil por mais de 200 anos" lado="dir" />
      <Numero t={g} em={w("com cerca de mil pessoas")} ate={cid} valor={1000} prefixo="~" rotulo="pessoas chegam com ele" y={180} tam={100} />
    </AbsoluteFill>
  );
};
export const E8Jesuitas: Cena = ({ de, dur }) => {
  const g = useG(de), col = w("fundam um colegio");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 600, 1.15])}>
        <Ceu id="jes" hora="dia" /><Nuvens t={g} n={3} />
        <path d="M-200 900 Q500 560 960 520 Q1400 560 2120 900 L2120 1200 L-200 1200Z" fill="#6a8a4a" />
        <g opacity={entre(g, col, col + 1)} transform="translate(960 540)"><rect x="-160" y="-110" width="320" height="110" fill="#e8dcc0" /><path d="M-180 -110 L0 -170 L180 -110Z" fill="#a8553a" /><path d="M0 -210 L0 -170 M-14 -194 L14 -194" stroke="#5a4030" strokeWidth="6" /></g>
        <P id="nobrega" x={620} y={1010} s={0.92} piscar={pisca(g)} />
        <P id="anchieta" x={860} y={1010} s={0.88} piscar={pisca(g, 2)} gesto={0.4} />
        {[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "tupiMulher" : "tupinamba"} x={1220 + i * 170} y={1010} s={0.78} virado chapeuBR={undefined} objBR={undefined} piscar={pisca(g, i + 3)} />)}
      </Palco>
      <Rotulo t={g} em={w("manuel da nobrega")} ate={w("nobrega e jose de anchieta")} nome="Jesuítas" sub="Liderados por Manuel da Nóbrega" />
      <Rotulo t={g} em={w("nobrega e jose de anchieta")} ate={de + dur + 1} nome="Nóbrega e Anchieta" sub="1554 · o colégio que virou São Paulo" />
      <ListaG g={g} itens={[[w("reunem aldeias inteiras"), "Aldeias reunidas"], [w("ensinam a doutrina"), "A doutrina católica"], [w("aprendem as linguas nativas"), "As línguas nativas"]]} ate={col} x={1260} y={140} tam={44} />
    </AbsoluteFill>
  );
};
export const E9Rio: Cena = ({ de, dur }) => {
  const g = useG(de), est = w("estacio de sa");
  const [lon, lat, z] = chave(g, [[de, -44, -22, 4], [de + 2, -43.2, -22.9, 12]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="guanabara" em={w("ilha da baia de guanabara")} ate={est} nome="França Antártica" sub="1555 · Villegagnon" />
        <PinoL z={zz} g={g} l="rio" em={est + 0.6} nome="Rio de Janeiro" sub="1565 · Estácio de Sá" lado={-1} />
      </>} />
      <div style={{ position: "absolute", right: 40, bottom: 0, width: 420, height: 620 }}>
        <svg viewBox="-200 -560 400 600" width={420} height={620}>
          <g opacity={1 - entre(g, est - 0.3, est + 0.3)}><P id="villegagnon" x={0} y={20} s={1} piscar={pisca(g)} /></g>
          <g opacity={entre(g, est - 0.3, est + 0.3)}><P id="estacio" x={0} y={20} s={1} piscar={pisca(g)} /></g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
export const E10Doencas: Cena = ({ de, dur }) => {
  const g = useG(de), vaz = entre(g, w("as aldeias se esvaziam"), w("as aldeias se esvaziam") + 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.2])}><Aldeia t={g} hora="cinza" fogo={false} vazia={vaz} /></Palco>
      <Sepia k={0.3} /><Escuro k={0.25 + 0.25 * vaz} />
      <ListaG g={g} itens={[[w("variola"), "Varíola"], [w("sarampo"), "Sarampo"], [w("gripe"), "Gripe"]]} ate={w("nos anos sessenta")} x={110} y={160} tam={60} />
      <Frase t={g} em={w("nos anos sessenta")} ate={de + dur + 1} texto="Anos 1560: a varíola mata dezenas de milhares de indígenas na Bahia." tam={50} />
    </AbsoluteFill>
  );
};
export const E11Queda: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("vai cair de milhoes");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <ListaG g={g} itens={[[w("as doencas vieram"), "Doenças"], [w("vieram a guerra") + 0.3, "Guerra"], [w("e a escravidao"), "Escravidão"]]} ate={de + dur + 1} x={160} y={200} tam={64} />
      <Barras g={g} em={t0} x={760} y={620} larg={1000} itens={[{ rotulo: "1500", valor: 100, texto: "milhões", cor: "#8a6a4a" }, { rotulo: "Depois", valor: 8, texto: "centenas de milhares", cor: VERMELHO }]} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 4: O açúcar e o Atlântico ─────────────
export const F1Cap4: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="QUATRO" titulo="O açúcar e o Atlântico" fundo={<Engenho t={g} />} />; };
export const F2Cana: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 700, 1.3], [960, 640, 1.05])}><Ceu id="cana" hora="dia" /><Nuvens t={g} /><rect x="-200" y="760" width={W + 400} height="500" fill="#7a9a4a" /><Canavial y={900} t={g} n={90} /></Palco>
      <Rotulo t={g} em={w("a cana de acucar")} ate={w("e na europa")} nome="Cana-de-açúcar" sub="Litoral quente e úmido do Nordeste" />
      <Conceito t={g} em={w("e na europa")} ate={de + dur + 1} rotulo="NA EUROPA" titulo="Um luxo caríssimo" texto="O açúcar valia quase como especiaria" lado="dir" />
    </AbsoluteFill>
  );
};
export const F3Engenho: Cena = ({ de, dur }) => {
  const g = useG(de);
  const [cx, cy, z] = chave(g, [[w("a casa grande") - 0.3, 480, 560, 1.6], [w("a capela"), 860, 560, 1.8], [w("a moenda"), 1340, 600, 1.8], [w("as fornalhas"), 1520, 640, 2], [w("e os canaviais"), 960, 620, 1.05]]);
  return (
    <AbsoluteFill>
      <Palco {...viagem([cx, cy, z], [cx, cy, z], 0)}><Engenho t={g} />
        <P id="senhor" x={480} y={680} s={0.3} piscar={pisca(g)} />
        {[0, 1, 2].map((i) => <P key={i} id="escravizado" x={1280 + i * 40} y={700} s={0.24} anda={g * 0.6 + i} />)}
      </Palco>
      <ListaG g={g} itens={[[w("a casa grande"), "Casa-grande"], [w("a capela"), "Capela"], [w("a moenda"), "Moenda"], [w("as fornalhas"), "Fornalhas"], [w("e os canaviais"), "Canaviais"]]} ate={w("no comeco do seculo dezessete")} x={90} y={130} tam={46} />
      <Grande g={g} em={w("no comeco do seculo dezessete")} ate={de + dur + 1} texto="O maior produtor de açúcar do mundo" sub="começo do século 17" y={160} tam={70} />
    </AbsoluteFill>
  );
};
export const F4Quem: Cena = ({ de, dur }) => {
  const g = useG(de), af = w("a africa");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.15], [960, 660, 1.3])}><Ceu id="quem" hora="tarde" /><rect x="-200" y="760" width={W + 400} height="500" fill="#7a8a4a" /><Canavial y={900} t={g} n={90} corte={0.4} />
        {[0, 1, 2].map((i) => <P key={i} id="tupinamba" x={300 + i * 200} y={1010} s={0.8} chapeuBR={undefined} objBR="foice" pintura={undefined} piscar={pisca(g, i)} />)}
      </Palco>
      <Escuro k={0.4 * entre(g, af - 1, af)} />
      <Frase t={g} em={de + 0.2} ate={w("no comeco os portugueses")} texto="Mas quem faz esse trabalho?" tam={64} />
      <ListaG g={g} itens={[[w("muitos morrem das doencas"), "Morrem das doenças"], [w("outros fogem para o interior"), "Fogem para o interior"], [w("e os jesuitas pressionam"), "Os jesuítas pressionam"]]} ate={af} x={1180} y={160} tam={44} />
      <Grande g={g} em={af} ate={de + dur + 1} texto="A África" y={420} tam={130} />
    </AbsoluteFill>
  );
};
export const F5Trafico: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("sao capturados em guerras");
  const [lon, lat, z] = chave(g, [[de, -15, -5, 0.9], [t0, 5, -5, 1.3], [de + dur, -15, -8, 1.05]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="luanda" em={w("como angola")} nome="Angola" lado={-1} />
        <PinoL z={zz} g={g} l="congo" em={w("o congo")} nome="Congo" />
        <PinoL z={zz} g={g} l="mina" em={w("e a costa da mina")} nome="Costa da Mina" />
        {[["luanda", "salvador"], ["congo", "recife"], ["mina", "salvador"], ["luanda", "rio"]].map(([a, b], i) => <Rota key={i} pontos={[L(a), [(L(a)[0] + L(b)[0]) / 2, (L(a)[1] + L(b)[1]) / 2 - 4], L(b)]} z={zz} k={entre(g, w("sao colocados nos poroes") + i * 0.4, w("sao colocados nos poroes") + i * 0.4 + 2.5)} cor={VERMELHO} larg={6} seta />)}
      </>} />
      <Escuro k={0.15} />
      <Rotulo t={g} em={de + 0.2} ate={t0} nome="Um dos maiores crimes da história" sub="O tráfico de africanos escravizados" />
    </AbsoluteFill>
  );
};
export const F6Porao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#1a1c24" }}>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 660, 1.6])}><Ceu id="neg" hora="cinza" ate={600} /><NavioNegreiro t={g} luz={0.4} /><rect x="-200" y="800" width={W + 400} height="500" fill="#2a3a4a" /></Palco>
      <Escuro k={0.3} />
      <ListaG g={g} itens={[[w("acorrentados"), "Acorrentados"], [w("quase sem ar"), "Quase sem ar e sem água"], [w("por semanas de viagem"), "Semanas de viagem"], [w("muitos morrem no caminho"), "Muitos morrem no caminho"]]} ate={de + dur + 1} x={110} y={140} tam={46} />
    </AbsoluteFill>
  );
};
export const F7Numeros: Cena = ({ de, dur }) => {
  const g = useG(de), q = w("quase quarenta por cento");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Numero t={g} em={w("perto de cinco milhoes")} ate={q} valor={5000000} prefixo="~" rotulo="africanos chegaram vivos ao Brasil" y={300} tam={130} dur={2.2} />
      <Barras g={g} em={q} x={620} y={300} larg={1000} max={100} itens={[{ rotulo: "Brasil", valor: 40, texto: "~40% de todos", cor: VERMELHO }, { rotulo: "EUA", valor: 4, texto: "~4%", cor: "#8a6a4a" }]} />
      <Grande g={g} em={w("e o brasil vai ser o ultimo")} ate={de + dur + 1} texto="O último país das Américas a acabar com a escravidão" y={760} tam={54} />
    </AbsoluteFill>
  );
};
export const F8Trabalho: Cena = ({ de, dur }) => {
  const g = useG(de), noite = entre(g, w("entra pela noite"), w("entra pela noite") + 1.5), res = w("mas a resistencia");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [1340, 620, 1.7], [1300, 640, 1.9])}>
        <Engenho t={g} hora={noite > 0.5 ? "noite" : "tarde"} fornalha={1} />
        {[0, 1, 2, 3].map((i) => <P key={i} id={i % 2 ? "escravizada" : "escravizado"} x={1120 + i * 70} y={700} s={0.26} anda={i % 2 ? 0 : g * 0.6 + i} gesto={0.3 + 0.2 * Math.sin(g * 3 + i)} />)}
        <P id="feitor" x={1050} y={700} s={0.27} virado gesto={0.2} />
      </Palco>
      <Escuro k={0.35 * noite} />
      <Rotulo t={g} em={w("muitos escravizados morrem")} ate={res} nome="Do nascer ao pôr do sol" sub="E na moagem, pela noite" />
      <ListaG g={g} itens={[[w("ha fugas"), "Fugas"], [w("sabotagens"), "Sabotagens"], [w("sabotagens revoltas") + 0.6, "Revoltas"]]} ate={w("e ha os quilombos")} x={110} y={160} tam={56} />
      <Conceito t={g} em={w("e ha os quilombos")} ate={de + dur + 1} titulo="Quilombo" texto="Comunidade livre escondida no mato, formada por quem conseguia fugir" />
    </AbsoluteFill>
  );
};
export const F9Palmares: Cena = ({ de, dur }) => {
  const g = useG(de), pal = w("palmares");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 540, 1.15], [960, 500, 1.3])}><Palmares t={g} /></Palco>
      <Rotulo t={g} em={w("na serra da barriga")} ate={pal + 1} nome="Serra da Barriga" sub="Hoje, Alagoas" />
      <Grande g={g} em={pal} ate={w("nao e uma aldeia")} texto="PALMARES" y={140} tam={120} />
      <ListaG g={g} itens={[[w("varios povoados"), "Vários povoados"], [w("com plantacoes"), "Plantações e comércio"], [w("e milhares de moradores"), "Milhares de moradores"], [w("por quase cem anos"), "Quase 100 anos de resistência"]]} ate={de + dur + 1} x={110} y={140} tam={46} />
    </AbsoluteFill>
  );
};
export const F10Zumbi: Cena = ({ de, dur }) => {
  const g = useG(de), zu = w("o nome dele e zumbi");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.15], [960, 600, 1.35])}>
        <Palmares t={g} />
        <P id="gangaZumba" x={600} y={1010} s={0.95} piscar={pisca(g)} gesto={g < zu ? 0.3 : 0} />
        <g opacity={entre(g, w("mas um jovem chefe"), w("mas um jovem chefe") + 0.8)}><P id="zumbi" x={1260} y={1010} s={1.05} piscar={pisca(g, 2)} virado /></g>
      </Palco>
      <Data t={g} em={w("em mil seiscentos e setenta e oito")} ate={zu} linha1="1678" linha2="O acordo de Ganga Zumba" />
      <Rotulo t={g} em={w("ganga zumba")} ate={w("mas um jovem chefe")} nome="Ganga Zumba" sub="Aceita um acordo com Pernambuco" />
      <Frase t={g} em={w("ele nao aceita uma paz")} ate={zu} texto="Nenhuma paz em que outros continuassem escravizados." tam={50} />
      <Rotulo t={g} em={zu} ate={de + dur + 1} nome="Zumbi" sub="Não existe retrato dele" lado="dir" />
    </AbsoluteFill>
  );
};
export const F11Fim: Cena = ({ de, dur }) => {
  const g = useG(de), cerca = w("cerca e destroi"), mor = w("ele e encontrado e morto");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 540, 1.1], [960, 520, 1.25])}><Palmares t={g} hora={g > cerca ? "tarde" : "dia"} cerco={entre(g, w("um exercito comandado"), cerca)} fogo={entre(g, cerca, cerca + 2)} /></Palco>
      <Escuro k={0.5 * entre(g, mor - 1, mor + 1)} />
      <Data t={g} em={w("em mil seiscentos e noventa e quatro")} ate={mor - 0.5} linha1="1694" linha2="Domingos Jorge Velho" />
      <Rotulo t={g} em={w("zumbi escapa")} ate={mor} nome="Zumbi escapa" sub="Mas é traído no ano seguinte" />
      <Grande g={g} em={w("era vinte de novembro")} ate={de + dur + 1} texto="20 de novembro de 1695" sub="Hoje: Dia da Consciência Negra" y={380} tam={90} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 5: Os holandeses ─────────────
export const G1Cap5: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="CINCO" titulo="Os holandeses" fundo={<Recife t={g} />} />; };
export const G2Uniao: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("passa para o rei da espanha");
  return (
    <AbsoluteFill>
      <MapaBR lon={-2} lat={42} z={4} cor={pinta(g, { PRT: [PORT, de + 0.3], ESP: [ESPA, t0] })} filhos={(zz) => <>
        <NomeL z={zz} g={g} lon={-8} lat={39.5} em={de + 0.5} texto="Portugal" tam={34} />
        <NomeL z={zz} g={g} lon={-3.5} lat={40} em={t0} texto="Espanha" tam={34} />
      </>} />
      <Data t={g} em={w("em mil quinhentos e oitenta")} ate={de + dur + 1} linha1="1580 – 1640" linha2="Uma só coroa" />
      <Numero t={g} em={w("por sessenta anos")} ate={de + dur + 1} valor={60} rotulo="anos sob o mesmo rei" y={720} tam={100} />
    </AbsoluteFill>
  );
};
const PORT = "#3a6a9a", ESPA = "#c8a03a";
export const G3Holanda: Cena = ({ de, dur }) => {
  const g = useG(de), tomar = w("decidiram tomar");
  return (
    <AbsoluteFill>
      <MapaBR lon={-15} lat={20} z={0.9} cor={pinta(g, { NLD: ["#e07a20", de + 0.3], ESP: [ESPA, de + 0.3], PRT: [ESPA, de + 0.3] })} filhos={(zz) => <>
        <NomeL z={zz} g={g} lon={5} lat={56} em={de + 0.6} texto="Holanda" tam={34} />
        <Rota pontos={[L("recife"), [-20, 20], [-10, 45], L("amsterda")]} z={zz} k={entre(g, w("grandes compradores"), w("grandes compradores") + 2)} cor={DOURADO} larg={7} seta />
        <Rota pontos={[L("amsterda"), [-14, 40], [-22, 10], L("recife")]} z={zz} k={entre(g, tomar, tomar + 2)} cor={VERMELHO} larg={10} seta />
      </>} />
      <Rotulo t={g} em={w("esta em guerra com a holanda")} ate={tomar} nome="Espanha × Holanda" sub="Os holandeses refinavam o açúcar do Brasil" />
      <Grande g={g} em={tomar} ate={de + dur + 1} texto="…decidiram tomar." y={760} tam={80} />
    </AbsoluteFill>
  );
};
export const G4Ataques: Cena = ({ de, dur }) => {
  const g = useG(de), pe = w("agora para pernambuco");
  const [lon, lat, z] = chave(g, [[de, -38.5, -13, 6], [pe - 0.5, -38.5, -13, 6], [pe + 1.5, -35, -8, 6]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="salvador" em={w("ataca e toma salvador")} nome="Salvador" sub="1624 · só um ano" lado={-1} />
        <PinoL z={zz} g={g} l="recife" em={pe} nome="Pernambuco" sub="1630 · 24 anos" />
      </>} />
      <Numero t={g} em={w("ficam vinte e quatro anos")} ate={de + dur + 1} valor={24} rotulo="anos de Brasil holandês" y={720} tam={100} />
    </AbsoluteFill>
  );
};
export const G5Nassau: Cena = ({ de, dur }) => {
  const g = useG(de), pint = w("traz pintores");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.2])}>
        <Recife t={g} ponte={entre(g, w("constroi pontes"), w("constroi pontes") + 1)} />
        <P id="nassau" x={700} y={1060} s={1.05} piscar={pisca(g)} gesto={0.3 + 0.15 * Math.sin(g * 2)} />
        <g opacity={entre(g, pint, pint + 0.8)} transform="translate(1380 520) rotate(4)"><rect x="-200" y="-150" width="400" height="300" fill="#6a4a2a" /><rect x="-180" y="-130" width="360" height="260" fill="#c8d8b0" /><path d="M-180 80 Q-60 0 40 60 Q120 20 180 70 L180 130 L-180 130Z" fill="#6a8a4a" /><Arv /></g>
      </Palco>
      <Rotulo t={g} em={w("joao mauricio de nassau")} ate={pint} nome="Maurício de Nassau" sub="Conde alemão · chega em 1637" />
      <ListaG g={g} itens={[[w("constroi pontes"), "Pontes"], [w("palacios"), "Palácios"], [w("jardins"), "Jardins"], [w("um observatorio"), "Um observatório"]]} ate={pint} x={1300} y={150} tam={46} />
      <Rotulo t={g} em={w("tolera judeus e catolicos")} ate={de + dur + 1} nome="Tolerância religiosa" sub="Judeus e católicos" lado="dir" />
    </AbsoluteFill>
  );
};
const Arv: React.FC = () => <g><rect x="60" y="-40" width="10" height="80" fill="#5a4030" /><ellipse cx="65" cy="-50" rx="40" ry="26" fill="#3a6a32" /></g>;
export const G6Sinagoga: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.1], [960, 540, 1.25])}>
        <Ceu id="sin" hora="dia" /><Nuvens t={g} n={3} /><rect x="-200" y="860" width={W + 400} height="400" fill="#a8988a" />
        <g transform="translate(960 860)"><rect x="-260" y="-420" width="520" height="420" fill="#e8d8b8" /><path d="M-260 -420 L-240 -460 L240 -460 L260 -420Z" fill="#a8553a" />
          {[-170, -60, 60, 170].map((jx) => <rect key={jx} x={jx - 30} y="-360" width="60" height="100" rx="30" fill="#3a5a7a" />)}<rect x="-50" y="-160" width="100" height="160" fill="#5a3a22" />
          <path d="M0 -440 l18 30 h-36z M0 -400 l18 -30 h-36z" fill="none" stroke="#2a4a8a" strokeWidth="5" transform="translate(0 -60)" /></g>
      </Palco>
      <Rotulo t={g} em={w("o recife vira")} ate={w("e la que funciona")} nome="Recife" sub="Uma das cidades mais modernas das Américas" />
      <Rotulo t={g} em={w("e la que funciona")} ate={de + dur + 1} nome="Kahal Zur Israel" sub="A primeira sinagoga das Américas" />
    </AbsoluteFill>
  );
};
export const G7NovaYork: Cena = ({ de, dur }) => {
  const g = useG(de), ny = w("hoje essa vila se chama");
  const [lon, lat, z] = chave(g, [[de, -50, 15, 0.9], [ny, -60, 25, 0.9], [ny + 2, -74, 40.7, 3.5]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} filhos={(zz) => <>
        <Rota pontos={[L("recife"), [-45, 5], [-62, 16], [-72, 30], L("novaYork")]} z={zz} k={entre(g, w("acaba chegando"), w("acaba chegando") + 3)} cor={VERMELHO} larg={8} seta />
        <PinoL z={zz} g={g} l="recife" em={de + 0.3} nome="Recife" />
        <PinoL z={zz} g={g} l="novaYork" em={w("chamada nova amsterda")} nome={g > ny ? "Nova York" : "Nova Amsterdã"} sub="1654" lado={-1} />
      </>} />
      <Numero t={g} em={w("de vinte e poucas pessoas")} ate={ny} valor={23} prefixo="~" rotulo="judeus que saíram do Recife" y={720} tam={100} />
      <Frase t={g} em={w("e aquele grupo")} ate={de + dur + 1} texto="A primeira comunidade judaica de Nova York saiu do Recife." tam={50} />
    </AbsoluteFill>
  );
};
export const G8Revolta: Cena = ({ de, dur }) => {
  const g = useG(de), rev = w("e os moradores se revoltam");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 660, 1.25])}>
        <Recife t={g} />
        <g opacity={1 - entre(g, w("a companhia holandesa"), w("a companhia holandesa") + 1)}><Nau x={400 + entre(g, de, de + 4) * -800} y={860} s={0.5} t={g} cruz={false} bandeira="#e07a20" virado /></g>
        <g opacity={entre(g, w("a companhia holandesa"), w("a companhia holandesa") + 1)}><P id="holandes" x={600} y={1060} s={0.95} gesto={0.4} objBR="carta" /><P id="senhor" x={1000} y={1060} s={0.95} virado gesto={g > rev ? 0.7 + 0.2 * Math.sin(g * 6) : 0} /></g>
      </Palco>
      <Data t={g} em={de + 0.2} ate={w("a companhia holandesa")} linha1="1644" linha2="Nassau volta para a Europa" />
      <Rotulo t={g} em={w("a companhia holandesa")} ate={rev} nome="As dívidas" sub="Cobradas sem nenhuma paciência" />
      <Carimbo g={g} em={rev} ate={de + dur + 1} texto="REVOLTA" x={1220} y={300} tam={84} />
    </AbsoluteFill>
  );
};
export const G9Guararapes: Cena = ({ de, dur }) => {
  const g = useG(de), mor = w("nos morros dos guararapes");
  const herois: [string, string, string][] = [["vidal", "André Vidal de Negreiros", "andre vidal"], ["vieira", "João Fernandes Vieira", "joao fernandes vieira"], ["camarao", "Filipe Camarão", "filipe camarao"], ["henriqueDias", "Henrique Dias", "e o negro henrique dias"]];
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 600, 1.2])}>
        <Serra t={g} cor="#6a8a4a" />
        {herois.map(([id, , fr], i) => <g key={id} opacity={entre(g, w(fr), w(fr) + 0.6)}><P id={id as "vidal"} x={420 + i * 360} y={1030} s={0.92} piscar={pisca(g, i)} gesto={g > mor ? 0.8 : 0.2} /></g>)}
      </Palco>
      {herois.map(([, nome, fr], i) => <Rotulo key={i} t={g} em={w(fr)} ate={i < 3 ? w(herois[i + 1][2]) : mor} nome={nome} sub={["Senhor de engenho", "Senhor de engenho", "Indígena potiguar", "Comandante negro"][i]} />)}
      <Data t={g} em={mor} ate={de + dur + 1} linha1="Guararapes" linha2="1648 e 1649 · duas batalhas" />
    </AbsoluteFill>
  );
};
export const G10Saida: Cena = ({ de, dur }) => {
  const g = useG(de), ind = w("portugal aceita pagar");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1], [960, 600, 1.1])}><Oceano t={g}>{[0, 1, 2].map((i) => <Nau key={i} x={700 + i * 300 + entre(g, de, de + dur) * 900} y={800 + i * 20} s={0.45} t={g} cruz={false} bandeira="#e07a20" />)}</Oceano></Palco>
      <Data t={g} em={w("em mil seiscentos e cinquenta e quatro os holandeses")} ate={ind} linha1="1654" linha2="Os holandeses se rendem" />
      <Conceito t={g} em={ind} ate={de + dur + 1} rotulo="TRATADO DE PAZ · 1661" titulo="A última vitória" texto="Portugal paga uma indenização para a Holanda desistir do Nordeste" />
    </AbsoluteFill>
  );
};
export const G11Caribe: Cena = ({ de, dur }) => {
  const g = useG(de), nova = w("portugal precisava de uma nova riqueza");
  return (
    <AbsoluteFill>
      <MapaBR lon={-55} lat={5} z={1.4} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <Rota pontos={[L("recife"), [-50, 8], L("caribe")]} z={zz} k={entre(g, w("levam o que aprenderam"), w("levam o que aprenderam") + 2)} cor="#e07a20" larg={8} seta />
        <NomeL z={zz} g={g} lon={-70} lat={20} em={w("no caribe")} texto="Caribe" tam={36} />
      </>} />
      <Barras g={g} em={w("o acucar brasileiro comeca")} x={560} y={700} larg={900} max={100} itens={[{ rotulo: "Açúcar", valor: Math.max(25, 100 - 75 * entre(g, w("o acucar brasileiro comeca"), w("o acucar brasileiro comeca") + 3)), texto: "perde valor", cor: "#c8a040" }]} />
      <Grande g={g} em={nova} ate={de + dur + 1} texto="Uma nova riqueza" sub="escondida no interior" y={200} tam={80} />
    </AbsoluteFill>
  );
};
