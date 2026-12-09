// Capítulo 7 (A República dos coronéis), Capítulo 8 (O homem que ficou quinze anos) e Epílogo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, TINTA, VERMELHO, entre, W,
  Palco, viagem, Sepia, MapaBR, pinta, PinoL, NomeL, Rota, P, Cap, Cartaz, L, Digitado, LinhaTempo, px,
} from "./base";
import {
  Rua, Morro, Salao, Pergaminho, Mar, Ceu, Nuvens, Paco, BandeiraRep, Caatinga, Encouracado, NavioImigrantes, FabricaSP, Theatro, Copacabana,
  CafeQueimando, Siderurgica, MonteNeve, Catedral, Predio, Obelisco, Cafezal, Chamas, Fumaca, Vapor, MataChaco, Trem, Trilhos, Flamula,
} from "./cenarios";
import { Documento, Multidao, Aviao, Tanque } from "../urss/cenarios";
import { Montaria } from "../brasil1/cenasD";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));

// ───────────── CAPÍTULO 7: A República dos coronéis ─────────────
export const H1Cap7: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SETE" titulo="A República dos coronéis" fundo={<Caatinga t={g} />} />; };
export const H2Militares: Cena = ({ de, dur }) => {
  const g = useG(de), flo = w("o vice floriano peixoto", de - 2), arm = w("a marinha se revolta", de - 2), rs = w("no rio grande do sul explode", de - 2), ven = w("floriano vence as duas", de - 2);
  return (
    <AbsoluteFill>
      {g < arm ? (
        <Palco {...mov(g, de, arm - de, [960, 640, 1.05], [960, 640, 1.2])}><Salao t={g} trono={false} cor="#d8ccb0" />
          <g opacity={1 - entre(g, flo, flo + 0.6)}><P id="deodoro" x={960} y={1050} s={1.1} piscar={pisca(g)} /></g>
          <g opacity={entre(g, flo, flo + 0.6)}><P id="floriano" x={960} y={1050} s={1.1} piscar={pisca(g)} /></g></Palco>
      ) : g < rs ? (
        <Palco {...mov(g, arm, rs - arm, [960, 620, 1.05], [960, 640, 1.15])}><Ceu id="arm" hora="cinza" /><rect x="-200" y="620" width={W + 400} height="600" fill="#5a6a72" /><Mar y={640} t={g} cor="#5a6a72" />
          <path d="M-200 640 L300 520 L520 600 L700 560 L800 640Z" fill="#4a5a3a" /><Encouracado x={1200} y={800} s={0.9} t={g} canhoes={1} /><Fumaca x={400} y={560} escala={1.2} cor="#bab4aa" semente="armf" n={6} /></Palco>
      ) : (
        <MapaBR lon={-53} lat={-29} z={9} cor={pinta(g, { BRA: ["#d6c08e", de], URY: ["#e8e0c8", de], ARG: ["#e8e0c8", de] })} filhos={(zz) => <>
          <NomeL z={zz} g={g} lon={-53.2} lat={-29.6} em={rs} texto="Rio Grande do Sul" tam={36} cor={VERMELHO} />
          <PinoL z={zz} g={g} l="portoAlegre" em={rs + 0.5} nome="Porto Alegre" />
        </>} />
      )}
      <Frase t={g} em={de + 0.3} ate={flo} texto="Nos primeiros anos, quem manda são os militares." tam={50} />
      <Rotulo t={g} em={flo} ate={arm} nome="Floriano Peixoto" sub="O “Marechal de Ferro”" lado="dir" />
      <Data t={g} em={arm} ate={rs} linha1="1893" linha2="Revolta da Armada: a capital bombardeada" />
      <Conceito t={g} em={rs} ate={ven} rotulo="1893–1895" titulo="Revolução Federalista" texto="Prisioneiros degolados dos dois lados" lado="dir" />
      <Grande g={g} em={ven} ate={de + dur + 1} texto="Floriano vence as duas." y={160} tam={76} />
    </AbsoluteFill>
  );
};
export const H3CafeLeite: Cena = ({ de, dur }) => {
  const g = useG(de), rev = w("os dois estados mais ricos", de - 2), nome = w("ficou conhecido como a politica", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-46} lat={-20.5} z={5} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <NomeL z={zz} g={g} lon={-48.5} lat={-22.3} em={de + 0.8} texto="SÃO PAULO" tam={40} cor="#5a3a1a" />
        <NomeL z={zz} g={g} lon={-44.5} lat={-18.5} em={de + 1.3} texto="MINAS GERAIS" tam={40} cor="#5a3a1a" />
        <g opacity={entre(g, rev, rev + 0.8)}><path d={(() => { const a = px(-48.5, -22.3), b = px(-44.5, -18.5); return `M${a[0]} ${a[1]} Q${a[0] + 20} ${b[1]} ${b[0]} ${b[1]}`; })()} stroke={VERMELHO} strokeWidth={6 / zz * 5} fill="none" strokeDasharray="10 8" /></g>
      </>} />
      <Rotulo t={g} em={de + 0.3} ate={rev} nome="O poder passa para os civis" sub="Grandes fazendeiros de SP e MG" />
      <Grande g={g} em={nome} ate={de + dur + 1} texto="Café com leite" sub="SP e MG se revezam na presidência" y={150} tam={96} />
    </AbsoluteFill>
  );
};
export const H4Cabresto: Cena = ({ de, dur }) => {
  const g = useG(de), cor = w("quem mandava era o coronel", de - 2), cab = w("era o voto de cabresto", de - 2), atas = w("e quando isso nao bastava", de - 2);
  return (
    <AbsoluteFill>
      {g < atas ? (
        <Palco {...mov(g, de, atas - de, [960, 640, 1.05], [960, 640, 1.2])}><Predio t={g} nome="SEÇÃO ELEITORAL" /><g opacity={entre(g, cor, cor + 0.6)}><P id="coronel" x={1300} y={1050} s={1.1} charuto gesto={0.5} piscar={pisca(g)} virado /></g><P id="eleitor" x={700} y={1050} s={1} cabeca={8} piscar={pisca(g, 2)} /></Palco>
      ) : (
        <Palco {...mov(g, atas, de + dur - atas, [960, 560, 1.0], [960, 560, 1.1])}><Pergaminho /><Documento x={680} y={160} titulo="Ata da eleição" t={g - atas} linhas={9} larg={560} alt={700} rot={2} carimbo={g > atas + 1.5 ? "FALSIFICADA" : undefined} /></Palco>
      )}
      <Riscados2 g={g} itens={[[w("o voto nao era secreto", de - 2), "Voto secreto"], [w("mulheres nao votavam", de - 2), "Mulheres"], [w("quem nao sabia ler", de - 2), "Analfabetos"]]} ate={cor} />
      <Rotulo t={g} em={cor} ate={cab} nome="O coronel" sub="O fazendeiro mais poderoso da região" lado="esq" />
      <Grande g={g} em={cab} ate={atas} texto="Voto de cabresto" y={160} tam={90} />
    </AbsoluteFill>
  );
};
import { Riscados as Riscados2 } from "./base";
export const H5Fora: Cena = ({ de, dur }) => {
  const g = useG(de), mai = w("a maior parte do pais", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.0], [960, 640, 1.12])}><Caatinga t={g} hora="tarde" /></Palco>
      <Frase t={g} em={de + 0.3} ate={mai} texto="E quem ficava fora desse arranjo?" tam={56} />
      <Grande g={g} em={mai} ate={de + dur + 1} texto="A maior parte do país." y={170} tam={86} />
    </AbsoluteFill>
  );
};
export const H6Conselheiro: Cena = ({ de, dur }) => {
  const g = useG(de), can = w("canudos", de - 2), eram = w("eram sertanejos pobres", de - 2), casas = w("em pouco tempo canudos", de - 2);
  return (
    <AbsoluteFill>
      {g < can ? (
        <Palco {...mov(g, de, can - de, [960, 660, 1.15], [960, 640, 1.05])}><Caatinga t={g} /><P id="conselheiro" x={960} y={1050} s={1.1} piscar={pisca(g)} cajado anda={g * 0.6} /></Palco>
      ) : (
        <Palco {...mov(g, can, de + dur - can, [960, 640, 1.0], [960, 620, 1.15])}><Caatinga t={g} arraial={entre(g, can, casas + 2)} />{Array.from({ length: 6 }, (_, i) => <P key={i} id={i % 2 ? "sertaneja" : "sertanejo"} x={240 + i * 280} y={1050} s={0.85} gesto={0.3 + 0.3 * Math.sin(g + i)} piscar={pisca(g, i)} />)}</Palco>
      )}
      <Rotulo t={g} em={w("antonio conselheiro", de - 2)} ate={can} nome="Antônio Conselheiro" sub="Pregador andarilho, sertão da Bahia" lado="dir" />
      <Grande g={g} em={can} ate={eram} texto="Canudos" sub="À beira do rio Vaza-Barris" y={160} tam={110} />
      <ListaG g={g} itens={[[eram, "Sertanejos pobres"], [w("ex escravizados", de - 2), "Ex-escravizados"], [w("indigenas", de - 2), "Indígenas"], [w("gente que fugia da seca", de - 2), "Fugitivos da seca e dos coronéis"]]} ate={casas} x={110} y={170} tam={46} claro={false} />
      <Numero t={g} em={casas} ate={de + dur + 1} valor={5} prefixo="~" sufixo=" mil casas" rotulo="Canudos em poucos anos" x={1380} y={280} tam={110} />
    </AbsoluteFill>
  );
};
export const H7Perigo: Cena = ({ de, dur }) => {
  const g = useG(de), jor = w("para os jornais do rio", de - 2), fal = w("o que nao era verdade", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Cartaz x={960} y={500} w={820} h={480} titulo="NINHO DE MONARQUISTAS" sub="Canudos ameaça a República!" k={entre(g, jor, jor + 0.6)} rot={-2} /></Palco>
      <Frase t={g} em={de + 0.3} ate={jor} texto="Para os fazendeiros e para a Igreja, aquilo era perigoso." tam={50} />
      <Carimbo g={g} em={fal} ate={de + dur + 1} texto="FALSO" x={1460} y={760} />
    </AbsoluteFill>
  );
};
export const H8Expedicoes: Cena = ({ de, dur }) => {
  const g = useG(de), e2 = w("manda outra", de - 2), e3 = w("a terceira comandada", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.2])}><Caatinga t={g} arraial={1} />{Array.from({ length: 5 }, (_, i) => <P key={i} id="soldadoRep" x={160 + i * 160} y={1050} s={0.8} anda={g * 0.8} quepe="#2a3a6a" />)}</Palco>
      <ListaG g={g} itens={[[de + 0.2, "1ª expedição: derrotada"], [e2, "2ª expedição: derrotada"], [e3, "3ª expedição: destruída, o comandante morto"]]} ate={de + dur + 1} x={110} y={170} tam={46} claro={false} />
    </AbsoluteFill>
  );
};
export const H9Quarta: Cena = ({ de, dur }) => {
  const g = useG(de), cai = w("canudos cai", de - 2), deg = w("muitos prisioneiros", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 620, 1.2])}><Caatinga t={g} arraial={1} fogo={entre(g, cai, cai + 2)} />{Array.from({ length: 8 }, (_, i) => <P key={i} id="soldadoRep" x={100 + i * 120} y={1060} s={0.75} quepe="#2a3a6a" objBR="mosquete" />)}</Palco>
      <Grande g={g} em={de + 0.3} ate={cai} texto="A 4ª expedição" sub="Milhares de soldados e canhões" y={150} tam={76} />
      <Data t={g} em={cai} ate={de + dur + 1} linha1="Outubro de 1897" linha2="Canudos cai" />
      <Frase t={g} em={deg} ate={de + dur + 1} texto="Prisioneiros degolados, mesmo depois de se renderem." tam={48} />
      <Escuro k={entre(g, deg, de + dur) * 0.35} />
    </AbsoluteFill>
  );
};
export const H10Euclides: Cena = ({ de, dur }) => {
  const g = useG(de), liv = w("os sertoes", de - 2), cri = w("ele chamou aquilo de crime", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.1], [960, 620, 1.2])}><Salao t={g} trono={false} cor="#d8c8a8" /><P id="euclides" x={800} y={1050} s={1.1} piscar={pisca(g)} objBR="carta" cabeca={6} /><g opacity={entre(g, liv, liv + 0.6)}><Documento x={1120} y={380} titulo="Os Sertões" t={4} linhas={5} larg={420} alt={520} rot={4} /></g></Palco>
      <Rotulo t={g} em={w("euclides da cunha", de - 2)} ate={cri} nome="Euclides da Cunha" sub="Jornalista que acompanhou a guerra" lado="dir" />
      <Data t={g} em={liv} ate={cri} linha1="1902" linha2="Os Sertões" lado="esq" />
      <Grande g={g} em={cri} ate={de + dur + 1} texto="“Um crime.”" y={170} tam={110} />
    </AbsoluteFill>
  );
};
export const H11Cidades: Cena = ({ de, dur }) => {
  const g = useG(de), der = w("derruba corticos inteiros", de - 2);
  return (
    <AbsoluteFill>
      {g < der + 2 ? (
        <Palco {...mov(g, de, der + 2 - de, [960, 640, 1.0], [960, 640, 1.12])}><Rua t={g} ano={1904} /></Palco>
      ) : (
        <Palco {...mov(g, der + 2, de + dur - der - 2, [960, 640, 1.05], [960, 620, 1.15])}><Morro t={g} />{[0, 1].map((i) => <P key={i} id={i ? "libertaMae" : "liberto"} x={760 + i * 360} y={1060} s={0.95} anda={g * 0.6} />)}</Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={w("no rio de janeiro o governo", de - 2)} texto="A República também é dura com os pobres." tam={52} />
      <Rotulo t={g} em={w("como paris", de - 2)} ate={der} nome="Uma capital “como Paris”" sub="Avenidas largas no Rio" />
      <Rotulo t={g} em={der} ate={de + dur + 1} nome="Cortiços derrubados" sub="Os moradores vão para os morros" lado="dir" />
    </AbsoluteFill>
  );
};
export const H12Vacina: Cena = ({ de, dur }) => {
  const g = useG(de), exp = w("a cidade explode", de - 2), nome = w("e a revolta da vacina", de - 2);
  return (
    <AbsoluteFill>
      {g < exp ? (
        <Palco {...mov(g, de, exp - de, [960, 620, 1.1], [960, 640, 1.2])}><Rua t={g} ano={1904} /><P id="oswaldo" x={800} y={1050} s={1.1} piscar={pisca(g)} /><g opacity={entre(g, w("agentes entram", de - 2), w("agentes entram", de - 2) + 0.6)}>{[0, 1].map((i) => <P key={i} id="soldadoRep" x={1250 + i * 240} y={1050} s={0.95} virado quepe="#2a3a6a" />)}</g></Palco>
      ) : (
        <Palco {...mov(g, exp, de + dur - exp, [960, 640, 1.05], [960, 640, 1.2])}><Rua t={g} ano={1904} bonde={1} fogo={entre(g, exp, exp + 1.5)} /><Multidao t={g} y={1090} n={36} agita={1} escala={1} /></Palco>
      )}
      <Rotulo t={g} em={w("o medico oswaldo cruz", de - 2)} ate={exp} nome="Oswaldo Cruz" sub="Vacinação obrigatória contra a varíola" lado="dir" />
      <Data t={g} em={de + 0.3} ate={w("o medico oswaldo cruz", de - 2)} linha1="1904" linha2="Rio de Janeiro" />
      <ListaG g={g} itens={[[w("barricadas", de - 2), "Barricadas"], [w("bondes queimados", de - 2), "Bondes queimados"], [w("e tiros nas ruas", de - 2), "Tiros nas ruas"]]} ate={nome} x={110} y={180} tam={56} />
      <Grande g={g} em={nome} ate={de + dur + 1} texto="A Revolta da Vacina" y={160} tam={86} />
    </AbsoluteFill>
  );
};
export const H13Chibata: Cena = ({ de, dur }) => {
  const g = useG(de), dep = w("depois de um marinheiro receber", de - 2), tom = w("tomam os navios de guerra", de - 2);
  return (
    <AbsoluteFill>
      {g < tom ? (
        <Palco {...mov(g, de, tom - de, [960, 640, 1.1], [960, 660, 1.25])}><Ceu id="chi" hora="cinza" /><rect x="-200" y="700" width={W + 400} height="600" fill="#7a6a5a" />{Array.from({ length: 5 }, (_, i) => <P key={i} id="marinheiro" x={300 + i * 330} y={1060} s={0.95} cabeca={10} piscar={pisca(g, i)} />)}</Palco>
      ) : (
        <Palco {...mov(g, tom, de + dur - tom, [960, 620, 1.0], [960, 620, 1.15])}><Ceu id="chi2" hora="dia" /><rect x="-200" y="620" width={W + 400} height="600" fill="#4a6a7a" /><Mar y={640} t={g} cor="#4a6a7a" /><Encouracado x={900} y={800} s={1} t={g} canhoes={entre(g, tom + 1, tom + 3)} bandeiraVermelha /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={dep} linha1="Novembro de 1910" linha2="Revolta da Chibata" />
      <Frase t={g} em={w("ainda eram castigados a chicotadas", de - 2)} ate={dep} texto="Castigados a chicotadas, como no tempo da escravidão." tam={48} />
      <Numero t={g} em={dep} ate={tom} valor={250} sufixo="" prefixo="" rotulo="chibatadas num único marinheiro" x={960} y={300} tam={150} />
      <Frase t={g} em={tom + 1} ate={de + dur + 1} texto="Os canhões apontados para o Rio." tam={54} />
    </AbsoluteFill>
  );
};
export const H14JoaoCandido: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.15], [960, 620, 1.05])}><Ceu id="jc" hora="dia" /><rect x="-200" y="700" width={W + 400} height="600" fill="#8a8a82" /><P id="joaoCandido" x={960} y={1060} s={1.15} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="João Cândido" sub="O “Almirante Negro”" lado="dir" />
    </AbsoluteFill>
  );
};
export const H15Anistia: Cena = ({ de, dur }) => {
  const g = useG(de), esq = w("poucos dias depois a anistia", de - 2), jc = w("joao candido sobrevive", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.2])}><Ceu id="an" hora="cinza" /><rect x="-200" y="700" width={W + 400} height="600" fill="#6a6a62" /><P id="joaoCandido" x={960} y={1060} s={1.05} cabeca={g > jc ? 12 : 0} piscar={pisca(g)} /></Palco>
      <Frase t={g} em={de + 0.3} ate={esq} texto="Fim da chibata e anistia. Os marinheiros se entregam." tam={50} />
      <Carimbo g={g} em={esq} ate={jc} texto="ANISTIA ESQUECIDA" x={1380} y={300} />
      <ListaG g={g} itens={[[w("muitos sao presos", de - 2), "Presos"], [w("mortos", de - 2), "Mortos"], [w("ou mandados para a amazonia", de - 2), "Mandados para a Amazônia"]]} ate={jc} x={110} y={200} tam={56} />
      <Frase t={g} em={jc} ate={de + dur + 1} texto="Expulso da Marinha, morre pobre." tam={54} />
    </AbsoluteFill>
  );
};
export const H16Contestado: Cena = ({ de, dur }) => {
  const g = useG(de), cam = w("camponeses expulsos", de - 2), av = w("e usa ate avioes", de - 2);
  return (
    <AbsoluteFill>
      {g < cam ? (
        <MapaBR lon={-51} lat={-26.5} z={10} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <NomeL z={zz} g={g} lon={-51.5} lat={-25} em={de + 0.5} texto="Paraná" tam={34} />
          <NomeL z={zz} g={g} lon={-50.5} lat={-27.6} em={de + 0.8} texto="Santa Catarina" tam={34} />
          <PinoL z={zz} g={g} l="contestado" em={de + 1.3} nome="Contestado" sub="1912–1916" />
        </>} />
      ) : (
        <Palco {...mov(g, cam, de + dur - cam, [960, 640, 1.05], [960, 620, 1.15])}><MataChaco t={g} riacho={false} hora="dia" /><Trilhos y={980} />{[0, 1, 2].map((i) => <P key={i} id="sertanejo" x={500 + i * 420} y={1060} s={0.95} anda={g * 0.7 + i} />)}<g opacity={entre(g, av, av + 0.5)}><Aviao x={300 + entre(g, av, de + dur) * 1400} y={260} s={0.6} t={g} /></g></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={cam} texto="A história de Canudos se repete." tam={54} />
      <Rotulo t={g} em={cam} ate={av} nome="Expulsos das terras" sub="Por uma ferrovia americana e madeireiras" />
      <Rotulo t={g} em={av} ate={de + dur + 1} nome="Aviões" sub="Pela primeira vez numa guerra no Brasil" lado="dir" />
    </AbsoluteFill>
  );
};
export const H17Imigrantes: Cena = ({ de, dur }) => {
  const g = useG(de), jp = w("em mil novecentos e oito", de - 2), fab = w("nas cidades nascem fabricas", de - 2), gre = w("uma greve geral", de - 2);
  return (
    <AbsoluteFill>
      {g < fab ? (
        <Palco {...mov(g, de, fab - de, [960, 640, 1.05], [960, 640, 1.15])}><NavioImigrantes t={g} nome={g > jp ? "KASATO MARU" : ""} />{(g > jp ? [0, 1, 2] : [0, 1, 2, 3]).map((i) => <P key={i} id={g > jp ? "imigranteJP" : "imigrante"} x={400 + i * 300} y={1070} s={0.85} anda={g * 0.7 + i} />)}</Palco>
      ) : (
        <Palco {...mov(g, fab, de + dur - fab, [960, 640, 1.05], [960, 640, 1.15])}><FabricaSP t={g} greve={entre(g, gre, gre + 1)} />{Array.from({ length: 5 }, (_, i) => <P key={i} id="operario" x={300 + i * 300} y={1060} s={0.9} gesto={g > gre ? 0.9 : 0.2} piscar={pisca(g, i)} />)}</Palco>
      )}
      <Numero t={g} em={w("chegam milhoes de imigrantes", de - 2)} ate={jp} valor={4} sufixo=" milhões" prefixo="~" rotulo="imigrantes entre 1880 e 1930" x={1360} y={260} tam={110} />
      <ListaG g={g} itens={[[w("italianos", de - 2), "Italianos"], [w("portugueses", de - 2), "Portugueses"], [w("espanhois", de - 2), "Espanhóis"], [w("alemaes", de - 2), "Alemães"]]} ate={jp} x={110} y={170} tam={50} />
      <Data t={g} em={jp} ate={fab} linha1="Santos, 1908" linha2="Kasato Maru: os primeiros japoneses" />
      <ListaG g={g} itens={[[w("operarios", de - 2), "Operários"], [w("sindicatos", de - 2), "Sindicatos"], [w("greves", de - 2), "Greves"]]} ate={gre} x={110} y={170} tam={56} />
      <Data t={g} em={gre} ate={de + dur + 1} linha1="1917" linha2="Greve geral para São Paulo inteira" />
    </AbsoluteFill>
  );
};
export const H18Semana: Cena = ({ de, dur }) => {
  const g = useG(de), vai = w("sao vaiados", de - 2), muda = w("mas a semana de arte moderna", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 620, 1.15])}><Theatro t={g} hora={g < vai ? "noite" : "noite"} dentro={g > w("poemas pinturas", de - 2)} /></Palco>
      <Data t={g} em={de + 0.3} ate={vai} linha1="Fevereiro de 1922" linha2="Theatro Municipal de São Paulo" />
      <Frase t={g} em={vai} ate={muda} texto="São vaiados." tam={70} />
      <Grande g={g} em={muda} ate={de + dur + 1} texto="Semana de Arte Moderna" sub="O Brasil passa a olhar para si mesmo" y={150} tam={76} />
    </AbsoluteFill>
  );
};
export const H19Forte: Cena = ({ de, dur }) => {
  const g = useG(de), quase = w("quase todos morrem", de - 2), ten = w("e o comeco do tenentismo", de - 2), col = w("uma coluna de rebeldes", de - 2);
  return (
    <AbsoluteFill>
      {g < ten ? (
        <Palco {...mov(g, de, ten - de, [960, 620, 1.05], [1100, 640, 1.2])}><Copacabana t={g} />{Array.from({ length: 6 }, (_, i) => <P key={i} id="tenente" x={300 + i * 170 + entre(g, de + 2, ten) * 300} y={1060} s={0.85} anda={g * 0.8 + i} objBR="mosquete" />)}</Palco>
      ) : g < col ? (
        <Palco {...mov(g, ten, col - ten, [960, 640, 1.1], [960, 640, 1.2])}><Rua t={g} ano={1930} />{[0, 1, 2].map((i) => <P key={i} id="tenente" x={560 + i * 400} y={1060} s={1} piscar={pisca(g, i)} />)}</Palco>
      ) : (
        <MapaBR lon={-50} lat={-15} z={2.4} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <Rota pontos={[[-54.5, -25.5], [-52, -18], [-48, -14], [-44, -8], [-39, -6], [-42, -12], [-48, -15.5], [-56, -17]]} z={zz} k={entre(g, col + 0.5, de + dur - 0.5)} cor={VERMELHO} larg={8} tracejada />
          <NomeL z={zz} g={g} lon={-46} lat={-11} em={col + 1} texto="Coluna Prestes" tam={40} cor={VERMELHO} />
        </>} />
      )}
      <Data t={g} em={de + 0.3} ate={quase} linha1="5 de julho de 1922" linha2="Revolta do Forte de Copacabana" />
      <Grande g={g} em={w("ficaram conhecidos como", de - 2)} ate={ten} texto="Os 18 do Forte" y={160} tam={86} />
      <Conceito t={g} em={ten} ate={col} rotulo="anos 1920" titulo="Tenentismo" texto="Jovens oficiais contra o governo dos coronéis" lado="dir" />
      <Rotulo t={g} em={w("luis carlos prestes", de - 2)} ate={de + dur + 1} nome="Luís Carlos Prestes" sub="Mais de dois anos, ~25 mil km, sem ser derrotada" lado="dir" />
    </AbsoluteFill>
  );
};
export const H20Crise: Cena = ({ de, dur }) => {
  const g = useG(de), mun = w("o mundo para de comprar", de - 2), sem = w("fica sem chao", de - 2);
  return (
    <AbsoluteFill>
      {g < mun ? (
        <Palco {...mov(g, de, mun - de, [960, 600, 1.0], [960, 600, 1.15])}><Predio t={g} nome="STOCK EXCHANGE" cor="#d8d0c0" /><Multidao t={g} y={1090} n={40} agita={0.8} escala={1} /></Palco>
      ) : (
        <Palco {...mov(g, mun, de + dur - mun, [960, 640, 1.05], [960, 660, 1.2])}><Cafezal t={g} hora="tarde" /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={mun} linha1="Outubro de 1929" linha2="A bolsa de Nova York quebra" />
      <svg viewBox="0 0 1920 1080" width={W} height={1080} style={{ position: "absolute" }}><g opacity={entre(g, mun, mun + 0.5) * (1 - entre(g, sem, sem + 0.5))}><path d={`M1300 300 L1450 330 L1560 ${330 + 380 * entre(g, mun + 0.5, mun + 2.5)}`} stroke={VERMELHO} strokeWidth="14" fill="none" strokeLinecap="round" /><text x="1290" y="270" fontSize="44" fontWeight={700} fill="#f2ead8" fontFamily="Georgia">Preço do café</text></g></svg>
      <Grande g={g} em={sem} ate={de + dur + 1} texto="O café com leite fica sem chão" y={160} tam={68} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 8: O homem que ficou quinze anos ─────────────
export const I1Cap8: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="OITO" titulo="O homem que ficou quinze anos" fundo={<Obelisco t={g} />} />; };
export const I2Eleicao: Cena = ({ de, dur }) => {
  const g = useG(de), jul = w("julio prestes", de - 2), min = w("minas fica furiosa", de - 2), vg = w("getulio vargas", de - 2);
  return (
    <AbsoluteFill>
      {g < vg - 2.5 ? (
        <MapaBR lon={-45} lat={-17} z={2.6} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <NomeL z={zz} g={g} lon={-48.5} lat={-22.3} em={de + 0.6} texto="SP" tam={44} cor="#5a3a1a" />
          <NomeL z={zz} g={g} lon={-44.5} lat={-18.5} em={de + 0.9} texto="MG" tam={44} cor={g > min ? VERMELHO : "#5a3a1a"} />
          <NomeL z={zz} g={g} lon={-53.2} lat={-29.6} em={min + 1} texto="RS" tam={44} cor={VERMELHO} />
          <NomeL z={zz} g={g} lon={-36.8} lat={-7.2} em={min + 1.6} texto="PB" tam={44} cor={VERMELHO} />
        </>} />
      ) : (
        <Palco {...mov(g, vg - 2.5, de + dur - vg + 2.5, [960, 640, 1.2], [960, 620, 1.05])}><Salao t={g} trono={false} cor="#d8c8a8" /><P id="vargas30" x={960} y={1050} s={1.1} piscar={pisca(g)} charuto respira={g * 0.3} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={jul} linha1="1930" linha2="Era a vez de Minas indicar o presidente" />
      <Rotulo t={g} em={jul} ate={min} nome="Júlio Prestes" sub="Outro paulista" />
      <Rotulo t={g} em={min} ate={vg - 2.5} nome="Aliança Liberal" sub="Minas, Rio Grande do Sul e Paraíba" lado="dir" />
      <ListaG g={g} itens={[[w("um homem baixo", de - 2), "Baixo"], [w("de charuto", de - 2), "De charuto"], [w("sorriso calmo", de - 2), "Sorriso calmo"]]} ate={vg} x={110} y={200} tam={56} claro={false} />
      <Grande g={g} em={vg} ate={de + dur + 1} texto="Getúlio Vargas" y={160} tam={110} />
    </AbsoluteFill>
  );
};
export const I3JoaoPessoa: Cena = ({ de, dur }) => {
  const g = useG(de), jp = w("o candidato a vice de vargas", de - 2), out = w("em outubro a oposicao", de - 2);
  return (
    <AbsoluteFill>
      {g < out ? (
        <Palco {...mov(g, de, out - de, [960, 640, 1.05], [960, 640, 1.2])}><Rua t={g} ano={1930} /><g opacity={entre(g, jp, jp + 0.6)}><P id="joaoPessoa" x={960} y={1050} s={1.05} piscar={pisca(g)} /></g></Palco>
      ) : (
        <Palco {...mov(g, out, de + dur - out, [960, 640, 1.05], [1100, 640, 1.15])}><Rua t={g} ano={1930} />{Array.from({ length: 7 }, (_, i) => <P key={i} id="gaucho30" x={160 + i * 230} y={1060} s={0.85} anda={g * 0.9 + i} objBR="mosquete" />)}</Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={jp} texto="Júlio Prestes vence. Fraudes dos dois lados." tam={52} />
      <Rotulo t={g} em={jp} ate={out} nome="João Pessoa" sub="Assassinado no Recife · a morte vira bandeira" lado="dir" />
      <Data t={g} em={out} ate={de + dur + 1} linha1="Outubro de 1930" linha2="A oposição se levanta em armas" />
    </AbsoluteFill>
  );
};
export const I4Obelisco: Cena = ({ de, dur }) => {
  const g = useG(de), aca = w("a republica dos coroneis tinha acabado", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 620, 1.15])}><Obelisco t={g} />{[0, 1, 2].map((i) => <g key={i}><Montaria x={500 + i * 420} y={1040} s={0.75} t={g} anda={false} cor={["#5a3a22", "#3a2a1a", "#7a5a3a"][i]} virado={i === 2} /><P id="gaucho30" x={420 + i * 420} y={1060} s={0.8} piscar={pisca(g, i)} /></g>)}</Palco>
      <Data t={g} em={de + 0.3} ate={aca} linha1="Novembro de 1930" linha2="Cavalos amarrados no obelisco da Avenida Rio Branco" />
      <Grande g={g} em={aca} ate={de + dur + 1} texto="Fim da República dos coronéis" y={160} tam={70} />
    </AbsoluteFill>
  );
};
export const I5Provisorio: Cena = ({ de, dur }) => {
  const g = useG(de), q = w("vai ficar quinze anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.15], [960, 620, 1.05])}><Salao t={g} trono={false} cor="#e0d4b8" /><P id="vargas30" x={960} y={1050} s={1.1} piscar={pisca(g)} charuto /></Palco>
      <Frase t={g} em={de + 0.3} ate={q} texto="“Governo provisório.”" tam={64} />
      <Grande g={g} em={q} ate={de + dur + 1} texto="Quinze anos." y={170} tam={120} />
    </AbsoluteFill>
  );
};
export const I6Queima: Cena = ({ de, dur }) => {
  const g = useG(de), que = w("o governo compra a producao", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 620, 1.2])}><CafeQueimando t={g} fogo={entre(g, que, que + 1.5)} /></Palco>
      <Frase t={g} em={de + 0.3} ate={que} texto="Ninguém queria comprar. Armazéns lotados." tam={52} />
      <Numero t={g} em={w("dezenas de milhoes de sacas", de - 2)} ate={de + dur + 1} valor={78} sufixo=" milhões" prefixo="~" rotulo="sacas de café queimadas (1931–1944)" x={960} y={240} tam={120} />
    </AbsoluteFill>
  );
};
export const I7Trabalho: Cena = ({ de, dur }) => {
  const g = useG(de), cart = w("e a carteira de trabalho", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.15])}><FabricaSP t={g} />{Array.from({ length: 4 }, (_, i) => <P key={i} id="operario" x={360 + i * 380} y={1060} s={0.95} piscar={pisca(g, i)} />)}<g opacity={entre(g, cart, cart + 0.6)}><Documento x={1300} y={300} titulo="Carteira de Trabalho" t={4} linhas={4} larg={360} alt={460} rot={5} /></g></Palco>
      <Rotulo t={g} em={w("os trabalhadores das cidades", de - 2)} ate={de + dur + 1} nome="Os trabalhadores das cidades" sub="Ministério do Trabalho, 1930" />
    </AbsoluteFill>
  );
};
export const I8SP32: Cena = ({ de, dur }) => {
  const g = useG(de), cod = w("um novo codigo eleitoral", de - 2), con = w("em mil novecentos e trinta e quatro sai", de - 2);
  return (
    <AbsoluteFill>
      {g < cod ? (
        <Palco {...mov(g, de, cod - de, [960, 640, 1.05], [960, 640, 1.2])}><Rua t={g} ano={1930} /><Flamula x={1500} y={300} larg={300} t={g} faixas={["#ffffff", "#111111", "#ffffff", "#111111", "#ffffff"]} />{Array.from({ length: 5 }, (_, i) => <P key={i} id="paulista32" x={260 + i * 280} y={1060} s={0.9} anda={g * 0.8 + i} objBR="mosquete" />)}</Palco>
      ) : (
        <Palco {...mov(g, cod, de + dur - cod, [960, 640, 1.1], [960, 640, 1.2])}><Predio t={g} nome="SEÇÃO ELEITORAL" /><P id="eleitora" x={960} y={1050} s={1.05} piscar={pisca(g)} objBR="carta" /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={cod} linha1="1932" linha2="Revolução Constitucionalista" />
      <Frase t={g} em={w("a guerra dura quase tres meses", de - 2)} ate={cod} texto="Quase três meses. Os paulistas perdem." tam={52} />
      <ListaG g={g} itens={[[w("o voto passa a ser secreto", de - 2), "Voto secreto"], [w("e as mulheres passam a poder votar", de - 2), "Mulheres votam"]]} ate={con} x={110} y={180} tam={64} />
      <Data t={g} em={con} ate={de + dur + 1} linha1="1934" linha2="Nova Constituição · Vargas eleito pelo Congresso" />
    </AbsoluteFill>
  );
};
export const I9Intentona: Cena = ({ de, dur }) => {
  const g = useG(de), olga = w("a mulher dele olga benario", de - 2), filha = w("a filha nasce numa prisao", de - 2);
  return (
    <AbsoluteFill>
      {g < olga ? (
        <Palco {...mov(g, de, olga - de, [960, 640, 1.05], [960, 640, 1.2])}><Rua t={g} hora="noite" ano={1930} fogo={0.4} /><P id="prestes" x={960} y={1050} s={1.05} piscar={pisca(g)} /></Palco>
      ) : (
        <Palco {...mov(g, olga, de + dur - olga, [960, 640, 1.1], [960, 660, 1.25])}><Ceu id="olg" hora="noite" /><rect x="-200" y="680" width={W + 400} height="600" fill="#3a3a3e" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={200 + i * 130} y={200} width="12" height="700" fill="#222" />)}<P id="olga" x={960} y={1050} s={1.05} piscar={pisca(g)} cabeca={8} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={w("prestes e preso", de - 2)} linha1="1935" linha2="Levante comunista nos quartéis" />
      <Rotulo t={g} em={w("prestes e preso", de - 2)} ate={olga} nome="Luís Carlos Prestes" sub="Preso" lado="dir" />
      <Rotulo t={g} em={olga} ate={filha} nome="Olga Benario" sub="Comunista alemã e judia, grávida" />
      <Frase t={g} em={w("e entregue pelo governo brasileiro", de - 2)} ate={filha} texto="Entregue à Alemanha nazista." tam={56} />
      <Frase t={g} em={filha} ate={de + dur + 1} texto="Morta, em 1942, num campo nazista." tam={52} />
      <Escuro k={entre(g, filha, de + dur) * 0.35} />
    </AbsoluteFill>
  );
};
export const I10Cohen: Cena = ({ de, dur }) => {
  const g = useG(de), fal = w("o plano era falso", de - 2), des = w("mas serve de desculpa", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.1])}><Pergaminho escuro /><Documento x={680} y={160} titulo="Plano Cohen" t={g - de} linhas={9} larg={560} alt={700} rot={-2} carimbo={g > fal ? "FALSO" : undefined} /></Palco>
      <Data t={g} em={de + 0.3} ate={w("o plano cohen", de - 2)} linha1="Eleições marcadas para 1938" linha2="Setembro de 1937: um “plano comunista”" />
      <Frase t={g} em={w("tinha sido escrito", de - 2)} ate={des} texto="Escrito por um militar do próprio governo." tam={52} />
      <Grande g={g} em={des} ate={de + dur + 1} texto="Serve de desculpa." y={150} tam={84} />
    </AbsoluteFill>
  );
};
export const I11EstadoNovo: Cena = ({ de, dur }) => {
  const g = useG(de), ditad = w("uma ditadura", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 600, 1.15])}><Predio t={g} nome="CONGRESSO NACIONAL" fechado={entre(g, de + 2, de + 3.5)} /></Palco>
      <Data t={g} em={de + 0.3} ate={w("comeca o estado novo", de - 2)} linha1="10 de novembro de 1937" linha2="Congresso fechado, eleições canceladas" />
      <Grande g={g} em={w("comeca o estado novo", de - 2)} ate={de + dur + 1} texto="Estado Novo" sub={g > ditad ? "Uma ditadura." : undefined} y={150} tam={110} />
    </AbsoluteFill>
  );
};
export const I12Censura: Cena = ({ de, dur }) => {
  const g = useG(de), ban = w("as bandeiras dos estados sao queimadas", de - 2), pai = w("o pai dos pobres", de - 2);
  return (
    <AbsoluteFill>
      {g < ban ? (
        <Palco z={1}><Pergaminho /><Documento x={680} y={160} titulo="Departamento de Imprensa" t={g - de} linhas={10} larg={560} alt={700} rot={2} carimbo="CENSURADO" /></Palco>
      ) : (
        <Palco {...mov(g, ban, de + dur - ban, [960, 640, 1.05], [960, 640, 1.15])}><Rua t={g} ano={1930} /><Multidao t={g} y={1090} n={40} escala={1} /><Chamas x={960} y={980} larg={260} alt={260} semente="band" />{g > pai && <Cartaz x={1500} y={380} w={420} h={520} titulo="GETÚLIO" sub="O pai dos pobres" />}</Palco>
      )}
      <ListaG g={g} itens={[[w("os partidos sao proibidos", de - 2), "Partidos proibidos"], [w("jornais radios livros", de - 2), "Censura: jornais, rádios, livros, até marchinhas"], [w("opositores sao presos", de - 2), "Opositores presos e torturados"]]} ate={ban} x={110} y={170} tam={44} />
      <Data t={g} em={ban} ate={pai} linha1="Rio, 27 de novembro de 1937" linha2="As bandeiras dos estados queimadas" />
    </AbsoluteFill>
  );
};
export const I13CLT: Cena = ({ de, dur }) => {
  const g = useG(de), clt = w("tudo isso e reunido na clt", de - 2), mas = w("mas os sindicatos ficam presos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.15])}><FabricaSP t={g} />{Array.from({ length: 4 }, (_, i) => <P key={i} id="operario" x={360 + i * 380} y={1060} s={0.95} piscar={pisca(g, i)} gesto={g > clt && g < mas ? 0.6 : 0.1} />)}</Palco>
      <Frase t={g} em={de + 0.3} ate={w("salario minimo", de - 2)} texto="E é aí que a história fica complicada." tam={54} />
      <ListaG g={g} itens={[[w("salario minimo", de - 2), "Salário mínimo"], [w("e a justica do trabalho", de - 2), "Justiça do Trabalho"], [w("e garante ferias", de - 2), "Férias"], [w("e jornada de oito horas", de - 2), "Jornada de 8 horas"]]} ate={clt} x={110} y={170} tam={56} />
      <Data t={g} em={clt} ate={mas} linha1="1943" linha2="CLT, Consolidação das Leis do Trabalho" />
      <Frase t={g} em={w("pela primeira vez milhoes", de - 2)} ate={mas} texto="Direitos garantidos por lei, pela primeira vez." tam={50} />
      <Grande g={g} em={mas} ate={de + dur + 1} texto="Greve vira crime." sub="Sindicatos presos ao governo" y={160} tam={80} />
    </AbsoluteFill>
  );
};
export const I14Guerra: Cena = ({ de, dur }) => {
  const g = useG(de), vr = w("em volta redonda", de - 2);
  return (
    <AbsoluteFill>
      {g < vr - 2 ? (
        <Palco {...mov(g, de, vr - 2 - de, [960, 640, 1.1], [960, 640, 1.2])}><Salao t={g} trono={false} cor="#d8c8a8" /><P id="vargas" x={960} y={1050} s={1.1} piscar={pisca(g)} charuto gesto={0.3} /></Palco>
      ) : (
        <Palco {...mov(g, vr - 2, de + dur - vr + 2, [960, 640, 1.0], [960, 640, 1.15])}><Siderurgica t={g} /></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={vr - 2} texto="Vargas negocia com os dois lados." tam={54} />
      <Rotulo t={g} em={vr - 2} ate={de + dur + 1} nome="Volta Redonda" sub="A primeira grande siderúrgica, com dinheiro americano" />
    </AbsoluteFill>
  );
};
export const I15Submarinos: Cena = ({ de, dur }) => {
  const g = useG(de), ruas = w("o povo vai as ruas", de - 2);
  return (
    <AbsoluteFill>
      {g < ruas ? (
        <MapaBR lon={-38} lat={-12} z={8} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          {[[-37.2, -11.4], [-37.6, -12.2], [-38.2, -13.4], [-36.9, -11.0], [-38.6, -14.4]].map(([lo, la], i) => { const p = px(lo, la); return <g key={i} opacity={entre(g, de + 0.8 + i * 0.5, de + 1.1 + i * 0.5)}><circle cx={p[0]} cy={p[1]} r={7 / zz * 8} fill={VERMELHO} /><circle cx={p[0]} cy={p[1]} r={(14 + 8 * Math.sin(g * 4 + i)) / zz * 8} fill="none" stroke={VERMELHO} strokeWidth={2 / zz * 8} /></g>; })}
          <PinoL z={zz} g={g} l="salvador" em={de + 0.4} nome="Salvador" lado={-1} />
          <PinoL z={zz} g={g} l="aracaju" em={de + 0.6} nome="Aracaju" lado={-1} />
        </>} />
      ) : (
        <Palco {...mov(g, ruas, de + dur - ruas, [960, 640, 1.05], [960, 640, 1.15])}><Rua t={g} ano={1930} /><Multidao t={g} y={1090} n={56} agita={1} escala={1.05} bandeiras={5} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={ruas} linha1="Agosto de 1942" linha2="Submarinos alemães na costa da Bahia e de Sergipe" />
      <Numero t={g} em={w("centenas de pessoas morrem", de - 2)} ate={ruas} valor={600} prefixo="+" sufixo="" rotulo="mortos em poucos dias" x={1400} y={760} tam={100} />
      <Grande g={g} em={w("e o brasil declara guerra", de - 2)} ate={de + dur + 1} texto="O Brasil declara guerra ao Eixo" y={150} tam={66} />
    </AbsoluteFill>
  );
};
export const I16FEB: Cena = ({ de, dur }) => {
  const g = useG(de), feb = w("e a forca expedicionaria", de - 2);
  return (
    <AbsoluteFill>
      {g < feb + 1.5 ? (
        <MapaBR lon={-15} lat={5} z={0.9} cor={pinta(g, { BRA: ["#d6c08e", de], ITA: ["#c8a090", de + 1] })} filhos={(zz) => <>
          <Rota pontos={[L("rio"), [-25, -5], [-10, 25], [5, 37], L("napoles")]} z={zz} k={entre(g, de + 0.5, de + 3)} cor={VERMELHO} larg={6} seta />
          <PinoL z={zz} g={g} l="napoles" em={de + 3} nome="Nápoles" />
        </>} />
      ) : (
        <Palco {...mov(g, feb + 1.5, de + dur - feb - 1.5, [960, 640, 1.05], [960, 640, 1.15])}><Ceu id="feb" hora="cinza" /><rect x="-200" y="700" width={W + 400} height="600" fill="#6a6a5a" />{Array.from({ length: 7 }, (_, i) => <P key={i} id={i % 3 === 1 ? "pracinhaNegro" : "pracinha"} x={160 + i * 260} y={1060} s={0.9} anda={g * 0.8 + i} objBR="mosquete" />)}</Palco>
      )}
      <Numero t={g} em={de + 0.3} ate={feb} valor={25} sufixo=" mil" prefixo="+" rotulo="soldados brasileiros para a Itália, 1944" x={1400} y={760} tam={110} />
      <Grande g={g} em={feb} ate={de + dur + 1} texto="FEB" sub="Força Expedicionária Brasileira" y={150} tam={120} />
    </AbsoluteFill>
  );
};
export const I17Castello: Cena = ({ de, dur }) => {
  const g = useG(de), mc = w("monte castello", de - 2), qui = w("quase quinhentos brasileiros", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 580, 1.2])}><MonteNeve t={g} tiros={g < qui ? 1 : 0} />{Array.from({ length: 6 }, (_, i) => <P key={i} id={i % 3 === 1 ? "pracinhaNegro" : "pracinha"} x={200 + i * 200 + entre(g, de, qui) * 200} y={1060 - i * 10} s={0.75} anda={g < qui ? g * 0.7 + i : 0} objBR="mosquete" />)}</Palco>
      <Data t={g} em={mc} ate={qui} linha1="21 de fevereiro de 1945" linha2="Monte Castello" />
      <Numero t={g} em={qui} ate={de + dur + 1} valor={467} prefixo="" sufixo="" rotulo="brasileiros mortos na Itália" x={960} y={260} tam={140} />
    </AbsoluteFill>
  );
};
export const I18Contradicao: Cena = ({ de, dur }) => {
  const g = useG(de), sen = w("sendo ele mesmo", de - 2), vol = w("quando os soldados voltam", de - 2);
  return (
    <AbsoluteFill>
      {g < vol ? (
        <Palco z={1}><Pergaminho escuro /></Palco>
      ) : (
        <Palco {...mov(g, vol, de + dur - vol, [960, 640, 1.05], [960, 640, 1.15])}><Rua t={g} ano={1930} /><Multidao t={g} y={1090} n={50} agita={0.8} escala={1.05} bandeiras={4} />{[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "pracinhaNegro" : "pracinha"} x={600 + i * 360} y={1040} s={0.95} anda={g * 0.7} />)}</Palco>
      )}
      <Grande g={g} em={de + 0.3} ate={sen} texto="Contra ditaduras na Europa…" y={360} tam={76} />
      <Grande g={g} em={sen} ate={vol} texto="…sendo uma ditadura." y={540} tam={86} cor={VERMELHO} />
      <Frase t={g} em={vol} ate={de + dur + 1} texto="1945: a pergunta está em todo lugar." tam={54} />
    </AbsoluteFill>
  );
};
export const I19Deposto: Cena = ({ de, dur }) => {
  const g = useG(de), sai = w("e getulio vargas que tinha chegado", de - 2), dep = w("deposto pelo exercito", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 620, 1.15])}>
        <Paco t={g} hora="noite" luzes={0.6} tropa={1} />
        <Tanque x={300} y={1000} s={0.6} t={g} cor="#4a5a3a" />
        <g opacity={entre(g, sai, sai + 0.6)}><P id="vargas" x={1100} y={1050} s={1} piscar={pisca(g)} cabeca={8} /></g>
        {[0, 1].map((i) => <P key={i} id="general45" x={700 + i * 700} y={1060} s={1} virado={i === 1} />)}
      </Palco>
      <Data t={g} em={de + 0.3} ate={dep} linha1="29 de outubro de 1945" linha2="Os generais cercam o palácio" />
      <Grande g={g} em={dep} ate={de + dur + 1} texto="Deposto pelo exército." y={150} tam={84} />
    </AbsoluteFill>
  );
};

// ───────────── EPÍLOGO ─────────────
export const J1Epilogo: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="EPÍLOGO" titulo="Onde estava o povo?" fundo={<Rua t={g} ano={1904} hora="tarde" />} />; };
export const J2Olhe: Cena = ({ de, dur }) => {
  const g = useG(de);
  const marcos = [
    { ano: "1823", rotulo: "Assembleia fechada", em: w("um imperador fecha uma assembleia", de - 2) },
    { ano: "1840", rotulo: "Golpe da Maioridade", em: w("outro assume o trono", de - 2) },
    { ano: "1888", rotulo: "Abolição sem plano", em: w("a escravidao acaba sem nenhum plano", de - 2) },
    { ano: "1889", rotulo: "República de uma manhã", em: w("a republica e proclamada numa manha", de - 2) },
    { ano: "1894", rotulo: "Coronéis", em: w("os coroneis decidem", de - 2) },
    { ano: "1937", rotulo: "Estado Novo", em: w("e o homem que prometeu", de - 2) },
  ];
  return (
    <AbsoluteFill>
      <Palco z={1}><Pergaminho escuro /></Palco>
      <Frase t={g} em={de + 0.2} ate={marcos[0].em} texto="Olhe para tudo o que aconteceu neste vídeo." tam={56} />
      <LinhaTempo g={g} marcos={marcos} y={560} />
    </AbsoluteFill>
  );
};
export const J3CimaBaixo: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 600, 1.1])}><Paco t={g} hora="tarde" luzes={0.2} /></Palco>
      <Escuro k={0.35} />
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="De cima para baixo." sub="Quase todas as grandes mudanças" y={420} tam={100} />
    </AbsoluteFill>
  );
};
export const J4NaoTodas: Cena = ({ de, dur }) => {
  const g = useG(de), der = w("quase sempre foram derrotados", de - 2);
  const grupo: [string, number][] = [["escravizado", w("a abolicao foi empurrada", de - 2)], ["jangadeiro", w("por jangadeiros", de - 2)], ["luizGama", w("advogados", de - 2)], ["patrocinio", w("e jornalistas", de - 2)], ["joaoCandido", w("os marinheiros da chibata", de - 2)], ["operario", w("os operarios das greves", de - 2)], ["sertanejo", w("os sertanejos de canudos", de - 2)], ["eleitora", w("e as mulheres que conquistaram", de - 2)]];
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.0], [960, 640, 1.08])}><Rua t={g} ano={1904} hora="tarde" />{grupo.map(([id, em], i) => <g key={i} opacity={entre(g, em, em + 0.5)}><P id={id as never} x={150 + i * 230} y={1060} s={0.85} piscar={pisca(g, i)} /></g>)}</Palco>
      <Grande g={g} em={de + 0.2} ate={w("a abolicao foi empurrada", de - 2)} texto="Mas não todas." y={170} tam={100} />
      <Frase t={g} em={der} ate={de + dur + 1} texto="Quase sempre derrotados. Mas deixaram marcas." tam={54} />
    </AbsoluteFill>
  );
};
export const J5Petropolis: Cena = ({ de, dur }) => {
  const g = useG(de), cin = w("fazia cinquenta anos", de - 2), tum = w("naquele dia eles sao levados", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 620, 1.2])}><Catedral t={g} dentro={g > tum} hora="dia" /></Palco>
      <Data t={g} em={de + 0.3} ate={tum} linha1="Petrópolis, 5 de dezembro de 1939" linha2="Os restos de D. Pedro II e Teresa Cristina" />
      <Frase t={g} em={cin} ate={tum} texto="Cinquenta anos depois da expulsão." tam={52} />
      <Rotulo t={g} em={tum} ate={de + dur + 1} nome="Catedral de Petrópolis" sub="O túmulo imperial" lado="dir" />
    </AbsoluteFill>
  );
};
export const J6Vargas: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.1], [960, 640, 1.2])}><Catedral t={g} dentro /><P id="vargas" x={960} y={1050} s={1.05} piscar={pisca(g)} cabeca={6} /></Palco>
      <Rotulo t={g} em={w("getulio vargas", de - 2)} ate={de + dur + 1} nome="Getúlio Vargas" sub="O ditador da vez preside a cerimônia" lado="dir" />
    </AbsoluteFill>
  );
};
export const J7Volta: Cena = ({ de, dur }) => {
  const g = useG(de), rec = w("recebido pelo homem", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 600, 1.15])}><Catedral t={g} dentro />{[0, 1, 2, 3].map((i) => <P key={i} id="general45" x={300 + i * 440} y={1060} s={0.9} />)}</Palco>
      <Sepia k={0.4} />
      <Frase t={g} em={de + 0.3} ate={rec} texto="Expulso numa madrugada, volta com honras de chefe de Estado." tam={48} />
      <Frase t={g} em={rec} ate={de + dur + 1} texto="Recebido por quem fechou o Congresso da República que o expulsou." tam={46} />
    </AbsoluteFill>
  );
};
export const J8Parte3: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1}><Pergaminho escuro /></Palco>
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="Parte 3" sub="A última da série" y={160} tam={100} />
      <ListaG g={g} itens={[[w("a volta de vargas", de - 2), "A volta de Vargas e o tiro no peito"], [w("a construcao de brasilia", de - 2), "Brasília"], [w("o golpe de mil novecentos e sessenta e quatro", de - 2), "O golpe de 1964 e a ditadura"], [w("as diretas ja", de - 2), "Diretas Já"], [w("e a constituicao de mil novecentos e oitenta e oito", de - 2), "A Constituição de 1988"]]} ate={de + dur + 1} x={500} y={380} tam={50} />
    </AbsoluteFill>
  );
};
export const J9Comenta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 600, 1.08])}><IlhaFiscalFundo t={g} /></Palco>
      <Escuro k={0.4} />
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="Qual momento mais te surpreendeu?" sub="Conta nos comentários" y={420} tam={70} />
    </AbsoluteFill>
  );
};
import { IlhaFiscal as IlhaFiscalFundo } from "./cenarios";
export const J10Inscreva: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1 + 0.05 * entre(g, de, de + dur)}><Pergaminho escuro /></Palco>
      <Grande g={g} em={de + 0.3} ate={de + dur + 2} texto="Inscreva-se" sub="Para não perder a Parte 3" y={420} tam={110} />
    </AbsoluteFill>
  );
};
