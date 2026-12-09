// Capítulo 6 (O ouro), 7 (Os rebeldes) e 8 (O rei que fugiu para o Brasil).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w, wf } from "./tempo";
import {
  Cena, useG, chave, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H,
  Palco, viagem, Sepia, FundoEscuro, MapaBR, pinta, PinoL, NomeL, Rota, px, P, Cap, Sobre, L, mistura, Barras, Digitado, TORDESILHAS,
} from "./base";
import { Oceano, Nau, Mata, Serra, VilaRica, IgrejaDourada, RioColonial, Lisboa, Museu, Salao, Ceu, Nuvens, Pergaminho, Forca, PraiaBahia, rnd } from "./cenarios";
import { Documento } from "../urss/cenarios";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));

// ───────────── CAPÍTULO 6: O ouro ─────────────
export const H1Cap6: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SEIS" titulo="O ouro" fundo={<Serra t={g} rio ouro={1} />} />; };
export const H2Bandeiras: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.15], [1060, 660, 1.25])}>
        <Ceu id="band" hora="tarde" /><Mata t={g} base={700} />
        <rect x="-200" y="900" width={W + 400} height="400" fill="#6a5a3a" />
        {[0, 1, 2, 3].map((i) => <P key={i} id={i === 0 ? "raposo" : "bandeirante"} x={200 + i * 230 + (g - de) * 40} y={1010 + (i % 2) * 20} s={0.85} anda={g * 0.9 + i * 0.3} piscar={pisca(g, i)} />)}
      </Palco>
      <Rotulo t={g} em={w("em sao paulo uma vila pobre")} ate={w("as bandeiras")} nome="São Paulo" sub="Vila pobre e isolada no alto da serra" />
      <Conceito t={g} em={w("as bandeiras")} ate={de + dur + 1} titulo="Bandeira" texto="Grupo armado que saía a pé pelo interior, por meses ou anos" lado="dir" />
    </AbsoluteFill>
  );
};
export const H3CacarGente: Cena = ({ de, dur }) => {
  const g = useG(de), cac = w("era cacar gente");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.2])}>
        <Ceu id="est" hora="cinza" />
        <g opacity={1 - entre(g, cac - 0.3, cac + 0.6)}><rect x="760" y="820" width="400" height="200" fill="#8a8a8a" /><g transform="translate(960 830) scale(1.3)"><P id="bandeirante" x={0} y={0} s={1} pele="#9a9a9a" cor="#8a8a8a" calca="#8a8a8a" corChapeuBR="#8a8a8a" botas="#7a7a7a" cabelo="#7a7a7a" /></g></g>
        <g opacity={entre(g, cac - 0.3, cac + 0.6)}><Mata t={g} base={720} escura />
          <P id="bandeirante" x={1400} y={1010} s={0.9} virado />
          {[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "tupiMulher" : "tupinamba"} x={500 + i * 220} y={1010} s={0.8} chapeuBR={undefined} objBR={undefined} correntes cabeca={8} anda={g * 0.5 + i} />)}
        </g>
      </Palco>
      <Rotulo t={g} em={w("hoje eles tem estatuas")} ate={cac} nome="Estátuas e rodovias" sub="Homenagens de hoje" />
      <Frase t={g} em={cac} ate={de + dur + 1} texto="Capturavam indígenas para vender como escravos." tam={54} />
    </AbsoluteFill>
  );
};
export const H4Guaira: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("as missoes do guaira");
  const [lon, lat, z] = chave(g, [[de, -48, -22, 3], [t0, -52, -24, 5]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="saoPaulo" em={de + 0.3} nome="São Paulo" />
        <PinoL z={zz} g={g} l="guaira" em={t0} nome="Missões do Guairá" sub="Atual Paraná" lado={-1} />
        <Rota pontos={[L("saoPaulo"), [-50, -24.5], L("guaira")]} z={zz} k={entre(g, w("atacavam ate as missoes"), t0 + 1)} cor={VERMELHO} larg={8} seta />
        <Rota pontos={[L("guaira"), [-50, -23], L("saoPaulo")]} z={zz} k={entre(g, w("e levam milhares"), w("e levam milhares") + 2)} cor="#6a4a2a" larg={6} tracejada seta />
      </>} />
      <Data t={g} em={w("por volta de mil seiscentos e trinta")} ate={de + dur + 1} linha1="Por volta de 1630" linha2="Antônio Raposo Tavares" />
    </AbsoluteFill>
  );
};
export const H5Oeste: Cena = ({ de, dur }) => {
  const g = useG(de), oe = entre(g, w("empurrando o brasil para o oeste"), w("muito alem da linha") + 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-52} lat={-13} z={2.1} cor={(c) => (c === "BRA" ? "#d6c08e" : undefined)} filhos={(zz) => {
        const [x0, y0] = px(TORDESILHAS, 6), [, y1] = px(TORDESILHAS, -35), [xw] = px(-75, 0);
        return <g>
          <rect x={x0} y={y0} width={3000} height={y1 - y0} fill="#3a6a9a" opacity="0.18" />
          <rect x={x0 - (x0 - xw) * oe} y={y0} width={(x0 - xw) * oe} height={y1 - y0} fill="#3a6a9a" opacity="0.18" />
          <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={VERMELHO} strokeWidth={6 / zz} strokeDasharray={`${16 / zz} ${10 / zz}`} />
          <NomeL z={zz} g={g} lon={TORDESILHAS} lat={7.5} em={de + 0.3} texto="Tordesilhas" tam={30} />
        </g>;
      }} />
      <Frase t={g} em={w("metais preciosos")} ate={de + dur + 1} texto="E procuram metais preciosos." tam={56} />
    </AbsoluteFill>
  );
};
export const H6Ouro: Cena = ({ de, dur }) => {
  const g = useG(de), o = w("aparece ouro");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 900, 1.6])}><Serra t={g} rio ouro={entre(g, o, o + 1)} /><P id="bandeirante" x={900} y={1000} s={0.6} objBR="bateia" cabeca={14} /></Palco>
      <Data t={g} em={w("no fim do seculo dezessete")} ate={de + dur + 1} linha1="Fim do século 17" linha2="Futuras Minas Gerais" />
      <Grande g={g} em={w("muito ouro")} ate={de + dur + 1} texto="Muito ouro" y={200} tam={120} cor="#f0c840" />
    </AbsoluteFill>
  );
};
export const H7Corrida: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("chegam paulistas");
  const [lon, lat, z] = chave(g, [[de, -30, 0, 0.75], [de + dur, -38, -10, 1]]);
  const de2 = [["saoPaulo", "paulistas"], ["salvador", "baianos"], ["recife", "pernambucanos"], ["lisboa", "centenas de milhares de portugueses"], ["luanda", "muitos milhares de africanos"]];
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="ouroPreto" em={de + 0.3} nome="Minas" />
        {de2.map(([l, fr], i) => <Rota key={l} pontos={[L(l), [(L(l)[0] + L("ouroPreto")[0]) / 2, (L(l)[1] + L("ouroPreto")[1]) / 2 + 3], L("ouroPreto")]} z={zz} k={entre(g, w(fr), w(fr) + 2)} cor={i === 4 ? VERMELHO : DOURADO} larg={7} seta />)}
      </>} />
      <Rotulo t={g} em={w("a noticia se espalha")} ate={t0} nome="Corrida do ouro" sub="Uma das maiores da história" />
    </AbsoluteFill>
  );
};
export const H8Minas: Cena = ({ de, dur }) => {
  const g = useG(de), tun = w("e em tuneis escuros");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 860, 1.6], [960, 820, 1.4])}>
        <Serra t={g} rio ouro={0.6} />
        {[0, 1, 2].map((i) => <P key={i} id="minerador" x={700 + i * 260} y={1030} s={0.55} cabeca={16} gesto={0.15 + 0.1 * Math.sin(g * 2 + i)} />)}
      </Palco>
      <Escuro k={0.6 * entre(g, tun, tun + 0.8)} />
      <Rotulo t={g} em={w("levados para trabalhar")} ate={de + dur + 1} nome="Africanos escravizados" sub="Na água fria dos rios e em túneis escuros" />
    </AbsoluteFill>
  );
};
export const H9Emboabas: Cena = ({ de, dur }) => {
  const g = useG(de), perd = w("os paulistas perdem");
  return (
    <AbsoluteFill>
      {g < perd ? (
        <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 660, 1.25])}>
          <Serra t={g} />
          <P id="bandeirante" x={600} y={1020} s={0.95} gesto={0.6} piscar={pisca(g)} />
          <P id="emboaba" x={1320} y={1020} s={0.95} virado gesto={0.6} piscar={pisca(g, 2)} />
        </Palco>
      ) : (
        <MapaBR lon={-50} lat={-16} z={3} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="cuiaba" em={w("onde acham ouro em mato grosso")} nome="Mato Grosso" lado={-1} />
          <PinoL z={zz} g={g} l="goias" em={w("e goias")} nome="Goiás" />
          <Rota pontos={[L("ouroPreto"), L("goias"), L("cuiaba")]} z={zz} k={entre(g, perd, perd + 2.5)} cor={VERMELHO} larg={8} seta />
        </>} />
      )}
      <Conceito t={g} em={w("emboabas")} ate={w("entre mil setecentos e sete")} titulo="Emboabas" texto="Apelido dos paulistas para os recém-chegados" />
      <Data t={g} em={w("entre mil setecentos e sete")} ate={perd} linha1="1707 – 1709" linha2="Guerra dos Emboabas" />
    </AbsoluteFill>
  );
};
export const H10VilaRica: Cena = ({ de, dur }) => {
  const g = useG(de), dia = w("aparecem tambem diamantes");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [1000, 620, 1.2])}><VilaRica t={g} /></Palco>
      <Rotulo t={g} em={w("vila rica")} ate={dia} nome="Vila Rica" sub="A atual Ouro Preto" />
      <Rotulo t={g} em={dia} ate={de + dur + 1} nome="Arraial do Tejuco" sub="Diamantes · a atual Diamantina" lado="dir" />
    </AbsoluteFill>
  );
};
export const H11Quinto: Cena = ({ de, dur }) => {
  const g = useG(de), q = w("cobra o quinto"), fund = w("cria casas de fundicao");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Sobre>
        {[0, 1, 2, 3, 4].map((i) => {
          const rei = i === 4, k = rei ? entre(g, q + 1, q + 2.2) : 0;
          return <g key={i} transform={`translate(${560 + i * 200 + k * 300} ${520 - k * 200})`} opacity={entre(g, q - 0.2 + i * 0.15, q + i * 0.15 + 0.3)}>
            <path d="M-70 0 L-50 -50 L50 -50 L70 0Z" fill={rei ? "#f0c840" : "#d8a830"} stroke="#9a7a2a" strokeWidth="4" />
            {g > fund + 1 && <circle cx="0" cy="-26" r="12" fill="none" stroke={VERMELHO} strokeWidth="4" />}
          </g>;
        })}
        <text x="1660" y="250" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="44" fill={DOURADO} opacity={entre(g, q + 1.6, q + 2.2)}>para o rei</text>
      </Sobre>
      <Conceito t={g} em={q} ate={fund} titulo="O quinto" texto="Um quinto (20%) de todo o ouro ia para o rei" />
      <Rotulo t={g} em={fund} ate={w("quem e pego")} nome="Casas de fundição" sub="O ouro era derretido e carimbado" />
      <Carimbo g={g} em={w("quem e pego")} ate={de + dur + 1} texto="SEM SELO = PRISÃO" x={660} y={760} tam={64} />
    </AbsoluteFill>
  );
};
export const H12Barroco: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 500, 1.15], [960, 560, 1.05])}><IgrejaDourada t={g} /></Palco>
      <Conceito t={g} em={w("o barroco mineiro")} ate={de + dur + 1} titulo="Barroco mineiro" texto="Igrejas cobertas de ouro por dentro" lado="dir" />
    </AbsoluteFill>
  );
};
export const H13Aleijadinho: Cena = ({ de, dur }) => {
  const g = useG(de), prof = w("os doze profetas");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [900, 640, 1.15], [1100, 620, 1.1])}>
        <Ceu id="ale" hora="tarde" /><rect x="-200" y="820" width={W + 400} height="500" fill="#9a8a6a" />
        <P id="aleijadinho" x={560} y={1010} s={1} gesto={0.45 + 0.1 * Math.sin(g * 7)} cabeca={10} />
        {Array.from({ length: 6 }, (_, i) => <g key={i} opacity={entre(g, prof + i * 0.2, prof + i * 0.2 + 0.6)}><rect x={950 + i * 160} y="900" width="110" height="40" fill="#8a8478" /><P id="tiradentesMito" x={1005 + i * 160} y={900} s={0.55} pele="#c8c0b0" cor="#b8b0a0" calca="#b8b0a0" cabelo="#a8a090" corBarba="#a8a090" /></g>)}
      </Palco>
      <Rotulo t={g} em={w("antonio francisco lisboa")} ate={w("uma doenca deformou")} nome="Antônio Francisco Lisboa" sub="Filho de português com mulher escravizada" />
      <Rotulo t={g} em={w("aleijadinho")} ate={prof} nome="Aleijadinho" sub="Ferramentas amarradas às mãos, segundo os relatos" />
      <Rotulo t={g} em={prof} ate={de + dur + 1} nome="Os 12 profetas" sub="Pedra-sabão · Congonhas" lado="dir" />
    </AbsoluteFill>
  );
};
export const H14Capital: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("a capital sai de salvador"), madri = w("assinam o tratado de madri"), cresce = entre(g, w("tordesilhas e enterrado"), w("o mapa do brasil comeca") + 1.5);
  return (
    <AbsoluteFill>
      <MapaBR lon={-50} lat={-14} z={2.1} cor={(c) => (c === "BRA" ? mistura("#e8dcc0", "#d6c08e", cresce) : undefined)} filhos={(zz) => {
        const [x0, y0] = px(TORDESILHAS, 6), [, y1] = px(TORDESILHAS, -35);
        return <>
          <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={VERMELHO} strokeWidth={6 / zz} strokeDasharray={`${16 / zz} ${10 / zz}`} opacity={1 - cresce} />
          <PinoL z={zz} g={g} l="salvador" em={de + 0.3} ate={t0 + 2} nome="Salvador" />
          <PinoL z={zz} g={g} l="rio" em={t0 + 0.8} nome="Rio de Janeiro" sub="Capital desde 1763" lado={-1} />
          <Rota pontos={[L("salvador"), [-40, -18], L("rio")]} z={zz} k={entre(g, t0, t0 + 1.5)} cor={VERMELHO} larg={8} seta />
        </>;
      }} />
      <Data t={g} em={madri} ate={de + dur + 1} linha1="Tratado de Madri · 1750" linha2="Alexandre de Gusmão" />
      <Conceito t={g} em={w("a terra fica com quem")} ate={de + dur + 1} rotulo="A IDEIA DE GUSMÃO" titulo="Quem ocupa, fica" texto="A terra fica com quem já está nela" topo={600} />
    </AbsoluteFill>
  );
};
export const H15Saida: Cena = ({ de, dur }) => {
  const g = useG(de), ing = w("e boa parte acaba na inglaterra");
  return (
    <AbsoluteFill>
      <MapaBR lon={-25} lat={15} z={0.85} filhos={(zz) => <>
        <Rota pontos={[L("rio"), [-30, -5], [-25, 25], L("lisboa")]} z={zz} k={entre(g, w("atravessa o oceano"), w("atravessa o oceano") + 2.5)} cor="#f0c840" larg={10} seta />
        <Rota pontos={[L("lisboa"), [-10, 46], L("londres")]} z={zz} k={entre(g, ing, ing + 1.5)} cor="#f0c840" larg={10} seta />
        <PinoL z={zz} g={g} l="lisboa" em={w("o luxo da corte")} nome="Lisboa" lado={-1} />
        <PinoL z={zz} g={g} l="londres" em={ing + 1} nome="Inglaterra" sub="Vendia tecidos e quase tudo" />
      </>} />
      <Frase t={g} em={de + 0.2} ate={w("atravessa o oceano") + 0.5} texto="A maior parte do ouro não fica aqui." tam={56} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 7: Os rebeldes ─────────────
export const I1Cap7: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SETE" titulo="Os rebeldes" fundo={<VilaRica t={g} hora="tarde" />} />; };
export const I2Derrama: Cena = ({ de, dur }) => {
  const g = useG(de), d = w("a derrama");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Barras g={g} em={de + 0.3} x={560} y={260} larg={1000} max={100} itens={[{ rotulo: "1750", valor: 100, texto: "", cor: "#d8a830" }, { rotulo: "1770", valor: 60, texto: "", cor: "#c8982a" }, { rotulo: "1790", valor: 30, texto: "o ouro acaba", cor: "#a8802a" }]} />
      <Frase t={g} em={w("mas portugal nao acredita")} ate={d} texto="“Os mineiros estão escondendo ouro.”" tam={54} />
      <Conceito t={g} em={d} ate={de + dur + 1} titulo="Derrama" texto="Cobrança forçada de todos os impostos atrasados, de uma vez só" topo={640} />
    </AbsoluteFill>
  );
};
export const I3Reuniao: Cena = ({ de, dur }) => {
  const g = useG(de), eua = w("sobre a independencia dos estados");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 660, 1.1], [960, 680, 1.25])}>
        <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#2a2018" />
        <rect x="-200" y="860" width={W + 400} height="400" fill="#4a3424" />
        <rect x="560" y="780" width="800" height="30" fill="#6a4a2a" />
        <circle cx="960" cy="720" r="40" fill="#f6d27a" opacity={0.6 + 0.1 * Math.sin(g * 9)} /><rect x="952" y="740" width="16" height="40" fill="#efe6d2" />
        {[0, 1, 2, 3, 4].map((i) => <P key={i} id={i === 2 ? "tiradentes" : "inconfidente"} x={480 + i * 240} y={1030} s={0.9} virado={i > 2} piscar={pisca(g, i)} gesto={i === 2 ? 0.4 + 0.3 * Math.sin(g * 3) : 0.1} chapeuBR={i === 2 ? undefined : undefined} />)}
      </Palco>
      <ListaG g={g} itens={[[w("poetas"), "Poetas"], [w("poetas padres") + 0.5, "Padres"], [w("militares"), "Militares"], [w("donos de minas"), "Donos de minas"]]} ate={eua} x={110} y={140} tam={48} />
      <Rotulo t={g} em={eua} ate={w("e planejam fazer")} nome="Estados Unidos, 1776" sub="A independência que eles tinham lido" />
      <Frase t={g} em={w("e planejam fazer")} ate={de + dur + 1} texto="No dia da derrama: revolta, e uma república em Minas." tam={50} />
    </AbsoluteFill>
  );
};
export const I4Tiradentes: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.2], [960, 520, 1.6])}><VilaRica t={g} /><P id="tiradentes" x={960} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      <Conceito t={g} em={w("e um alferes")} ate={w("por isso o apelido")} titulo="Alferes" texto="Oficial de patente baixa" />
      <Rotulo t={g} em={w("por isso o apelido")} ate={de + dur + 1} nome="Tiradentes" sub="Joaquim José da Silva Xavier" />
    </AbsoluteFill>
  );
};
export const I5Delator: Cena = ({ de, dur }) => {
  const g = useG(de), den = w("denuncia todo mundo");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [1000, 640, 1.25])}>
        <Salao t={g} trono={false} cor="#d8ccb0" />
        <P id="silverio" x={720} y={1030} s={1} gesto={g > den ? 0.6 : 0.2} piscar={pisca(g)} />
        <P id="gusmao" x={1240} y={1030} s={1} virado piscar={pisca(g, 2)} cor="#2a2a3a" calca="#2a2a3a" objBR={undefined} />
      </Palco>
      <Frase t={g} em={de + 0.2} ate={w("em mil setecentos e oitenta e nove")} texto="O plano nunca sai do papel." tam={60} />
      <Data t={g} em={w("em mil setecentos e oitenta e nove")} ate={de + dur + 1} linha1="1789" linha2="Joaquim Silvério dos Reis" />
      <Carimbo g={g} em={den} ate={de + dur + 1} texto="DELATOR" x={480} y={300} tam={80} />
      <Rotulo t={g} em={w("ganha o perdao")} ate={de + dur + 1} nome="O prêmio" sub="Perdão das suas dívidas" lado="dir" />
    </AbsoluteFill>
  );
};
export const I6Presos: Cena = ({ de, dur }) => {
  const g = useG(de), um = w("so um nao e perdoado");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.1], [960, 620, 1.3])}>
        <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#3a3430" />
        <P id="tiradentes" x={960} y={1030} s={1} cabeca={6} chapeuBR={undefined} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={260 + i * 130} y="100" width="20" height="980" fill="#1a1816" />)}
        <rect x="200" y="300" width="1520" height="20" fill="#1a1816" />
      </Palco>
      <Numero t={g} em={w("o processo dura quase")} ate={w("o poeta claudio")} valor={3} prefixo="~" rotulo="anos de processo" y={200} tam={110} />
      <ListaG g={g} itens={[[w("o poeta claudio"), "Cláudio Manuel da Costa: morto na prisão"], [w("o poeta tomas"), "Tomás Antônio Gonzaga: mandado para a África"], [w("a rainha troca"), "A rainha troca a morte por exílio"]]} ate={um} x={110} y={160} tam={42} />
      <Grande g={g} em={um} ate={de + dur + 1} texto="Só um não é perdoado" sub="o de patente mais baixa · o que assumiu a culpa" y={180} tam={80} />
    </AbsoluteFill>
  );
};
export const I7Forca: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1], [960, 600, 1.15])}><RioColonial t={g} hora="cinza" /><Forca x={960} y={980} s={1.1} /></Palco>
      <Sepia k={0.3} /><Escuro k={0.3} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="21 de abril de 1792" linha2="Rio de Janeiro" />
      <Frase t={g} em={w("a cabeca fica num poste")} ate={de + dur + 1} texto="Para que ninguém mais pensasse em se revoltar." tam={50} />
    </AbsoluteFill>
  );
};
export const I8Rosto: Cena = ({ de, dur }) => {
  const g = useG(de), cri = w("esse rosto foi criado"), nin = w("ninguem sabe como ele era");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Palco z={1}>
        <g opacity={entre(g, w("voce conhece o rosto"), w("voce conhece o rosto") + 0.8)}><P id="tiradentesMito" x={700} y={960} s={1.2} piscar={pisca(g)} /></g>
        <g opacity={entre(g, nin, nin + 0.8)}><P id="tiradentes" x={1240} y={960} s={1.2} pele="#2a2420" cabelo="#1a1614" cor="#1a1e2a" calca="#2a2a2a" botas="#111" /><text x="1240" y="420" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="120" fill={DOURADO}>?</text></g>
      </Palco>
      <Carimbo g={g} em={cri} ate={de + dur + 1} texto="CRIADO NA REPÚBLICA" x={380} y={240} tam={56} />
      <Rotulo t={g} em={w("nao existe nenhum retrato")} ate={w("e o dia da morte")} nome="Nenhum retrato em vida" sub="Ninguém sabe como ele era" lado="dir" />
      <Rotulo t={g} em={w("e o dia da morte")} ate={de + dur + 1} nome="21 de abril" sub="Feriado nacional" lado="dir" />
    </AbsoluteFill>
  );
};
export const I9Baiana: Cena = ({ de, dur }) => {
  const g = useG(de), pap = w("papeis aparecem colados");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.2])}>
        <Ceu id="ssa" hora="dia" /><rect x="-200" y="200" width={W + 400} height="800" fill="#e8dcc0" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={60 + i * 240} y="300" width="80" height="160" fill="#3a5a7a" />)}
        {[0, 1, 2, 3].map((i) => <g key={i} opacity={entre(g, pap + i * 0.4, pap + i * 0.4 + 0.4)} transform={`translate(${300 + i * 380} ${600}) rotate(${(i % 2 ? 4 : -3)})`}><rect x="-110" y="-80" width="220" height="160" fill="#f4efe2" stroke="#c8b88e" strokeWidth="3" />{[0, 1, 2, 3].map((k) => <rect key={k} x="-90" y={-56 + k * 30} width={160 - k * 20} height="8" fill="#5a4a38" />)}</g>)}
        <rect x="-200" y="1000" width={W + 400} height="300" fill="#a89a80" />
        {[0, 1, 2].map((i) => <P key={i} id="alfaiate" x={600 + i * 380} y={1060} s={0.85} anda={i === 1 ? g * 0.6 : 0} piscar={pisca(g, i)} />)}
      </Palco>
      <Data t={g} em={w("em mil setecentos e noventa e oito")} ate={de + dur + 1} linha1="1798" linha2="Conjuração Baiana · Salvador" />
      <ListaG g={g} itens={[[w("pedem uma republica"), "República"], [w("igualdade entre as pessoas"), "Igualdade"], [w("e o fim da escravidao"), "Fim da escravidão"]]} ate={w("desta vez os rebeldes")} x={110} y={150} tam={52} />
      <Rotulo t={g} em={w("desta vez os rebeldes")} ate={de + dur + 1} nome="Os rebeldes" sub="Alfaiates, soldados, artesãos · negros e mulatos" />
    </AbsoluteFill>
  );
};
export const I10Punicao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="Enforcados em Salvador, 1799" y={160} tam={66} />
      <ListaG g={g} itens={[[w("lucas dantas"), "Lucas Dantas"], [w("manuel faustino"), "Manuel Faustino"], [w("luis gonzaga das virgens"), "Luís Gonzaga das Virgens"], [w("e joao de deus"), "João de Deus"]]} ate={de + dur + 1} x={620} y={360} tam={62} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 8: O rei que fugiu ─────────────
export const J1Cap8: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="OITO" titulo="O rei que fugiu para o Brasil" fundo={<Lisboa t={g} naus={4} />} />; };
export const J2Napoleao: Cena = ({ de, dur }) => {
  const g = useG(de), ord = w("o imperador frances");
  return (
    <AbsoluteFill>
      <MapaBR lon={-2} lat={44} z={3.2} cor={pinta(g, { FRA: ["#3a5aa8", de + 0.2], PRT: ["#3a6a9a", de + 0.2], GBR: ["#c8302a", ord + 1] })} filhos={(zz) => <>
        <Rota pontos={[L("paris"), [-1, 43], [-5, 41.5], L("lisboa")]} z={zz} k={entre(g, w("marcham em direcao"), w("marcham em direcao") + 2.5)} cor="#2a3a8a" larg={10} seta />
        <PinoL z={zz} g={g} l="lisboa" em={de + 0.5} nome="Lisboa" lado={-1} />
      </>} />
      <Data t={g} em={de + 0.2} ate={de + dur + 1} linha1="Novembro de 1807" linha2="Lisboa" />
      <div style={{ position: "absolute", right: 40, bottom: 0, width: 420, height: 620, opacity: entre(g, ord, ord + 0.8) }}><svg viewBox="-200 -560 400 600" width={420} height={620}><P id="napoleao" x={0} y={20} s={1} piscar={pisca(g)} gesto={0.4} /></svg></div>
      <Frase t={g} em={w("fechar os portos")} ate={de + dur + 1} texto="Fechar os portos aos ingleses. Portugal não obedeceu." tam={48} />
    </AbsoluteFill>
  );
};
export const J3DomJoao: Cena = ({ de, dur }) => {
  const g = useG(de), dec = w("e dom joao toma");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 620, 1.2])}>
        <Salao t={g} />
        <P id="domJoao" x={760} y={1040} s={1} piscar={pisca(g)} respira={g * 0.3} />
        <P id="mariaI" x={1220} y={1040} s={0.95} virado piscar={pisca(g, 2)} cabeca={-8 + 4 * Math.sin(g)} />
      </Palco>
      <Rotulo t={g} em={w("o principe regente")} ate={w("a mae dele")} nome="Dom João" sub="Príncipe regente" />
      <Rotulo t={g} em={w("a mae dele")} ate={dec} nome="Dona Maria I" sub="Doente, considerada louca" lado="dir" />
      <Grande g={g} em={w("em vez de ficar")} ate={de + dur + 1} texto="Ele leva o governo para a colônia" y={140} tam={72} />
    </AbsoluteFill>
  );
};
export const J4Partida: Cena = ({ de, dur }) => {
  const g = useG(de), sai = entre(g, w("deixa o rio tejo"), de + dur);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [1200, 680, 1.25])}><Lisboa t={g} naus={8} partida={sai * 0.5} hora="cinza" /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="29 de novembro de 1807" linha2="Rio Tejo" />
      <Rotulo t={g} em={w("protegida pela marinha inglesa")} ate={w("leva a familia real")} nome="Escolta inglesa" sub="A marinha britânica protege a frota" />
      <ListaG g={g} itens={[[w("leva a familia real"), "A família real"], [w("ministros"), "Ministros e nobres"], [w("criados documentos") + 0.5, "Documentos"], [w("e o tesouro"), "O tesouro"]]} ate={w("as tropas francesas entram")} x={110} y={160} tam={46} />
      <Rotulo t={g} em={w("as tropas francesas entram")} ate={de + dur + 1} nome="Os franceses entram em Lisboa" sub="Logo depois da partida" lado="dir" />
    </AbsoluteFill>
  );
};
export const J5Portos: Cena = ({ de, dur }) => {
  const g = useG(de), ab = w("a abertura dos portos");
  return (
    <AbsoluteFill>
      <MapaBR lon={-20} lat={12} z={0.85} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="salvador" em={de + 0.3} nome="Salvador" sub="Janeiro de 1808" lado={-1} />
        {[["londres", VERMELHO], ["amsterda", DOURADO], ["novaYork", DOURADO], ["lisboa", DOURADO]].map(([l, c], i) => <Rota key={l} pontos={[L("salvador"), [(L("salvador")[0] + L(l)[0]) / 2 - 6, (L("salvador")[1] + L(l)[1]) / 2], L(l)]} z={zz} k={entre(g, ab + 0.5 + i * 0.3, ab + 2.5 + i * 0.3)} cor={c} larg={l === "londres" ? 11 : 6} seta />)}
      </>} />
      <Conceito t={g} em={ab} ate={de + dur + 1} rotulo="1808" titulo="Abertura dos portos" texto="Comércio direto com nações amigas. Na prática, com a Inglaterra." topo={640} />
    </AbsoluteFill>
  );
};
export const J6PR: Cena = ({ de, dur }) => {
  const g = useG(de), pr = w("com duas letras"), pon = w("ponha se na rua");
  return (
    <AbsoluteFill>
      {g < pr ? (
        <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.15])}><RioColonial t={g} naus={4} /></Palco>
      ) : (
        <Palco {...mov(g, pr, dur, [960, 560, 1.1], [960, 560, 1.25])}>
          <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#efe4cc" />
          <path d="M660 1080 L660 260 Q960 140 1260 260 L1260 1080Z" fill="#5a3a22" /><path d="M960 220 L960 1080" stroke="#3a2614" strokeWidth="10" />
          <text x="960" y="560" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="240" fill="#f4efe2" opacity={entre(g, pr + 0.3, pr + 1)}>P.R.</text>
          {[0, 1].map((i) => <P key={i} id={i ? "escravizada" : "inconfidente"} x={300 + i * 1300} y={1060} s={0.9} anda={g * 0.7} virado={i === 1} />)}
        </Palco>
      )}
      <Data t={g} em={de + 0.2} ate={pr} linha1="Março de 1808" linha2="A corte chega ao Rio" />
      <Rotulo t={g} em={w("de principe regente")} ate={pon} nome="P.R." sub="Príncipe Regente · o dono tinha que sair" />
      <Grande g={g} em={pon} ate={de + dur + 1} texto="“Ponha-se na rua”" y={120} tam={96} />
    </AbsoluteFill>
  );
};
export const J7RioMuda: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.15])}><RioColonial t={g} naus={3} hora="tarde" /></Palco>
      <Escuro k={0.35} />
      <ListaG g={g} itens={[[w("ganha uma imprensa"), "Imprensa"], [w("o primeiro banco do brasil"), "Banco do Brasil"], [w("o jardim botanico"), "Jardim Botânico"], [w("escolas de medicina"), "Escolas de medicina"], [w("uma biblioteca"), "Biblioteca"], [w("um teatro"), "Teatro"]]} ate={de + dur + 1} x={110} y={120} tam={50} />
    </AbsoluteFill>
  );
};
export const J8Debret: Cena = ({ de, dur }) => {
  const g = useG(de), d = w("jean baptiste debret");
  const esbocos: [string, string][] = [["desenhando tudo a corte", "A corte"], ["as ruas", "As ruas"], ["os vendedores", "Os vendedores"], ["e a violencia da escravidao", "A violência da escravidão"]];
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}>
        <Pergaminho />
        <P id="debret" x={360} y={1040} s={1.05} gesto={0.5 + 0.06 * Math.sin(g * 9)} piscar={pisca(g)} />
        {esbocos.map(([fr], i) => {
          const k = entre(g, w(fr), w(fr) + 0.7);
          return <g key={i} opacity={k} transform={`translate(${820 + (i % 2) * 520} ${300 + Math.floor(i / 2) * 400}) rotate(${i % 2 ? 3 : -2})`}>
            <rect x="-220" y="-160" width="440" height="320" fill="#f6f0e0" stroke="#b8a880" strokeWidth="4" />
            <g transform="translate(0 130) scale(0.45)">
              {i === 0 && <><P id="domJoao" x={-120} y={0} /><P id="mariaI" x={140} y={0} /></>}
              {i === 1 && <><rect x="-420" y="-320" width="840" height="320" fill="#e8dcc0" /><P id="inconfidente" x={-160} y={0} anda={0.3} /><P id="escravizada" x={160} y={0} /></>}
              {i === 2 && <><P id="escravizada" x={-120} y={0} /><ellipse cx={-120} cy={-560} rx="80" ry="24" fill="#a8803a" /><P id="alfaiate" x={160} y={0} /></>}
              {i === 3 && <><P id="feitor" x={-140} y={0} gesto={0.8} /><P id="escravizado" x={160} y={0} cabeca={14} /></>}
            </g>
          </g>;
        })}
      </Palco>
      <Data t={g} em={w("em mil oitocentos e dezesseis")} ate={d} linha1="1816" linha2="Missão artística francesa" />
      <Rotulo t={g} em={d} ate={de + dur + 1} nome="Jean-Baptiste Debret" sub="15 anos desenhando o Rio" />
    </AbsoluteFill>
  );
};
export const J9Paco: Cena = ({ de, dur }) => {
  const g = useG(de), mesmo = w("o mesmo predio"), k = entre(g, mesmo, mesmo + 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.1], [960, 580, 1.2])}><Museu t={g} hora="dia" epoca={1810} /><g opacity={k}><Museu t={g} hora="cinza" ruina={1} /></g></Palco>
      <Rotulo t={g} em={w("o paco de sao cristovao")} ate={mesmo} nome="Paço de São Cristóvão" sub="Quinta da Boa Vista" />
      <Data t={g} em={mesmo + 0.5} ate={de + dur + 1} linha1="O mesmo prédio" linha2="Museu Nacional · 2018" />
    </AbsoluteFill>
  );
};
export const J10Reino: Cena = ({ de, dur }) => {
  const g = useG(de), acl = w("dom joao e aclamado");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}><Salao t={g} /><g opacity={entre(g, acl, acl + 0.8)}><P id="domJoao" x={960} y={1040} s={1} chapeuBR="coroa" capa="#8a1a1a" corForroCapa="#f0e8d8" piscar={pisca(g)} /></g></Palco>
      <Conceito t={g} em={w("em mil oitocentos e quinze")} ate={acl} rotulo="1815" titulo="Reino Unido" texto="de Portugal, Brasil e Algarves: o Brasil deixa de ser colônia" />
      <Data t={g} em={acl} ate={de + dur + 1} linha1="1818 · Dom João VI" linha2="Primeiro rei europeu aclamado nas Américas" />
    </AbsoluteFill>
  );
};
export const J11Revoltas: Cena = ({ de, dur }) => {
  const g = useG(de), port = w("estoura uma revolucao");
  const [lon, lat, z] = chave(g, [[de, -36, -8, 5], [port - 1, -36, -8, 5], [port + 1, -8.6, 41, 5]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="recife" em={w("em mil oitocentos e dezessete")} nome="Pernambuco · 1817" sub="República por uns dois meses" />
        <PinoL z={zz} g={g} l="porto" em={port} nome="Porto · 1820" sub="Exigem a volta do rei" lado={-1} />
      </>} />
      <Frase t={g} em={w("portugal se sentia")} ate={port} texto="Portugal se sentia a colônia da colônia." tam={54} />
    </AbsoluteFill>
  );
};
export const J12Volta: Cena = ({ de, dur }) => {
  const g = useG(de), diz = w("ele diz ao filho");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [900, 660, 1.3])}>
        <RioColonial t={g} naus={2} hora="tarde" casario={0.6} />
        <P id="domJoao" x={760} y={1060} s={1} chapeuBR="coroa" piscar={pisca(g)} gesto={g > diz ? 0.5 : 0.1} />
        <P id="pedro" x={1100} y={1060} s={1} virado piscar={pisca(g, 2)} />
      </Palco>
      <Data t={g} em={de + 0.3} ate={diz} linha1="Abril de 1821" linha2="Dom João VI volta para Lisboa" />
      <Digitado g={g} em={diz + 0.4} ate={de + dur + 1} texto="“Se o Brasil tiver que se separar, que seja com você.”" fonte="Segundo a tradição" y={120} tam={54} />
    </AbsoluteFill>
  );
};
