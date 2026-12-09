// Capítulo 2 (Cinquenta anos em cinco) e Capítulo 3 (A vassoura e o comício).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, pisca, boca2, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, entre, W, H, VERMELHO,
  Palco, MapaBR, pinta, PinoL, NomeL, Rota, P, Cap, Cartaz, Riscados, L, Sepia,
} from "./base";
import {
  Cerrado, Brasilia, Estadio, Fabrica, Palanque, Plenario, Ceu, Nuvens, Multidao, Tanque, Documento, Mesa, Urna, Radio, Carro, Rua, Morro,
  Copacabana, Pergaminho, Salao, Aviao, Encouracado, Predio, Livro,
} from "./cenarios";
import { mov } from "./cenasA";

const Vassoura: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -20 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x="-6" y="-300" width="12" height="300" fill="#8a6a3a" />
    <path d="M-50 0 L50 0 L70 120 L-70 120Z" fill="#d8b860" /><path d="M-50 20 L50 20 M-58 60 L58 60" stroke="#a8883a" strokeWidth="6" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-62 + i * 11} 120 L${-66 + i * 12} 140`} stroke="#c8a850" strokeWidth="4" />)}
  </g>
);
/** Plano-piloto: duas asas e o eixo monumental, desenhado a traço. */
const PlanoPiloto: React.FC<{ k: number }> = ({ k }) => (
  <g transform="translate(960 560)" fill="none" stroke="#2a3a5a" strokeWidth="10" strokeLinecap="round">
    <path d="M-620 -40 Q0 220 620 -40" strokeDasharray="1600" strokeDashoffset={1600 * (1 - k)} />
    <path d="M0 -380 L0 360" strokeDasharray="760" strokeDashoffset={760 * (1 - entre(k, 0.3, 1))} />
    <path d="M-60 -300 L60 -300 M-40 -240 L40 -240" opacity={entre(k, 0.7, 1)} />
  </g>
);

// ───────────── CAPÍTULO 2: Cinquenta anos em cinco ─────────────
export const D1Cap2: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="DOIS" titulo="Cinquenta anos em cinco" fundo={<Cerrado t={g} obra={0.6} />} />; };
export const D2JK: Cena = ({ de, dur }) => {
  const g = useG(de), nome = w("juscelino kubitschek", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.18])}><Palanque t={g} faixa="JK 1955" fundo={<Multidao t={g} y={950} n={50} agita={0.5} semente="d2" />} orador={<><P id="jk" x={960} y={860} s={0.78} piscar={pisca(g)} gesto={0.5 + 0.3 * Math.sin(g * 2)} fala={boca2(g)} /></>} />
        </Palco>
      <Data t={g} em={de + 0.3} ate={nome} linha1="1955" linha2="Um médico mineiro, ex-prefeito de BH" lado="esq" />
      <Rotulo t={g} em={nome} ate={de + dur + 1} nome="Juscelino Kubitschek" sub="JK · presidente 1956–1961" lado="esq" />
    </AbsoluteFill>
  );
};
export const D3Lott: Cena = ({ de, dur }) => {
  const g = useG(de), lott = w("o marechal henrique lott", de - 2), golpe = w("um golpe", lott);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.18])}><Rua t={g} ano={1930} hora="aurora" /><Tanque x={500} y={940} s={1} t={g} /><Tanque x={1500} y={960} s={0.9} t={g} virado />
        <g opacity={entre(g, lott, lott + 0.5)}><P id="lott" x={1000} y={1050} s={1.15} piscar={pisca(g)} /></g></Palco>
      <Frase t={g} em={de + 0.3} ate={lott} texto="Militares e Lacerda tentam impedir a posse." tam={52} />
      <Rotulo t={g} em={lott} ate={golpe} nome="Marechal Henrique Lott" sub="Ministro da Guerra · 11 de novembro de 1955" lado="esq" />
      <Grande g={g} em={golpe} ate={de + dur + 1} texto="Um golpe… para garantir a posse." y={180} tam={72} />
    </AbsoluteFill>
  );
};
export const D4Cinquenta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 600, 1.1])}><Cerrado t={g} obra={0.3} /><Escuro k={0.45} /></Palco>
      <Grande g={g} em={de + 0.6} ate={de + dur + 1} texto="50 anos em 5" sub="O lema de JK" y={420} tam={150} />
    </AbsoluteFill>
  );
};
export const D5Fabricas: Cena = ({ de, dur }) => {
  const g = useG(de), car = w("o brasil passa a produzir", de - 2), est = w("constroem se estradas", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.15])}><Fabrica t={g} />
        <Carro x={-200 + 900 * entre(g, car, car + 3)} y={1000} s={1.1} t={g} fusca cor="#3a6a9a" /><Carro x={-500 + 900 * entre(g, car + 0.5, car + 3.5)} y={1000} s={1.1} t={g} fusca cor="#c8a03a" /></Palco>
      <ListaG g={g} itens={[[car, "Carros e caminhões"], [car + 1.2, "Eletrodomésticos"], [est, "Estradas"], [w("e hidreletricas", est), "Hidrelétricas"]]} ate={de + dur + 1} x={110} y={170} tam={48} claro={false} />
    </AbsoluteFill>
  );
};
export const D6Cidade: Cena = ({ de, dur }) => {
  const g = useG(de), ide = w("a ideia de levar a capital", de - 2), nin = w("ninguem tinha feito", de - 2);
  return (
    <AbsoluteFill>
      {g < ide ? (
        <Palco {...mov(g, de, ide - de, [960, 600, 1.0], [960, 600, 1.1])}><Cerrado t={g} /></Palco>
      ) : (
        <Palco {...mov(g, ide, de + dur - ide, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Livro x={960} y={560} s={1.4} titulo="CONSTITUIÇÃO" sub="1891" k={entre(g, ide, ide + 0.6)} /></Palco>
      )}
      <Grande g={g} em={de + 0.2} ate={ide} texto="E, acima de tudo, uma cidade." y={180} tam={78} />
      <Conceito t={g} em={ide + 1} ate={nin} rotulo="Desde 1891" titulo="Capital no centro do país" texto="Estava na Constituição" lado="dir" />
      <Carimbo g={g} em={nin} ate={de + dur + 1} texto="NINGUÉM FEZ" x={1400} y={760} />
    </AbsoluteFill>
  );
};
export const D7Candangos: Cena = ({ de, dur }) => {
  const g = useG(de), cand = w("os candangos", de - 2);
  return (
    <AbsoluteFill>
      {g < de + 3 ? (
        <MapaBR lon={-48} lat={-15} z={3} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="brasilia" em={de + 0.4} nome="Planalto Central" sub="Goiás" />
          <NomeL z={zz} g={g} lon={-39} lat={-8} em={de + 1.2} texto="Nordeste" tam={30} />
          <Rota pontos={[[-39, -8], L("brasilia")]} z={zz} k={entre(g, de + 1.2, de + 2.8)} seta tracejada />
        </>} />
      ) : (
        <Palco {...mov(g, de + 3, dur - 3, [960, 620, 1.05], [960, 620, 1.2])}><Cerrado t={g} obra={entre(g, de + 3, de + dur)} hora={g > cand + 3 ? "noite" : "dia"} />
          {Array.from({ length: 5 }, (_, i) => <P key={i} id="candango" x={300 + i * 330} y={1050} s={0.9} gesto={0.5 + 0.5 * Math.sin(g * 3 + i)} piscar={pisca(g, i)} />)}</Palco>
      )}
      <Rotulo t={g} em={cand} ate={de + dur + 1} nome="Candangos" sub="Trabalhadores do Nordeste e de Minas" lado="esq" />
      <Frase t={g} em={w("trabalham dia e noite", de - 2)} ate={de + dur + 1} texto="Dia e noite." tam={50} />
    </AbsoluteFill>
  );
};
export const D8Plano: Cena = ({ de, dur }) => {
  const g = useG(de), luc = w("desenhado por lucio costa", de - 2), osc = w("oscar niemeyer", de - 2);
  return (
    <AbsoluteFill>
      {g < osc ? (
        <Palco {...mov(g, de, osc - de, [960, 560, 1.0], [960, 560, 1.06])}><Pergaminho /><PlanoPiloto k={entre(g, de + 0.3, osc - 0.3)} /></Palco>
      ) : (
        <Palco {...mov(g, osc, de + dur - osc, [960, 600, 1.1], [960, 600, 1.0])}><Brasilia t={g} /></Palco>
      )}
      <Rotulo t={g} em={luc} ate={osc} nome="Lúcio Costa" sub="O plano-piloto, em forma de avião" lado="esq" />
      <Rotulo t={g} em={osc} ate={de + dur + 1} nome="Oscar Niemeyer" sub="Os prédios" lado="esq" />
    </AbsoluteFill>
  );
};
export const D9Inaugura: Cena = ({ de, dur }) => {
  const g = useG(de), men = w("menos de quatro anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Brasilia t={g} povo={1} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="21 de abril de 1960" linha2="Brasília é inaugurada" />
      <Numero t={g} em={men} ate={de + dur + 1} valor={4} prefixo="menos de " sufixo=" anos" rotulo="do começo das obras à inauguração" x={560} y={300} tam={100} />
    </AbsoluteFill>
  );
};
export const D10Satelites: Cena = ({ de, dur }) => {
  const g = useG(de), vil = w("vao morar em vilas", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.18])}><Morro t={g} hora="tarde" /><P id="candango" x={760} y={1050} s={1} piscar={pisca(g)} /><P id="migranteM" x={1100} y={1050} s={0.95} piscar={pisca(g, 2)} /></Palco>
      <Frase t={g} em={de + 0.3} ate={vil} texto="Quem levantou a cidade, em grande parte, não cabe nela." tam={50} />
      <Grande g={g} em={w("que viram cidades satelites", vil - 1)} ate={de + dur + 1} texto="Cidades-satélites" y={180} tam={86} />
    </AbsoluteFill>
  );
};
export const D11Guanabara: Cena = ({ de, dur }) => {
  const g = useG(de), est = w("a guanabara", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-43.3} lat={-22.9} z={22} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="rio" em={de + 0.4} nome="Rio de Janeiro" sub="Capital desde 1763" />
        <NomeL z={zz} g={g} lon={-43.5} lat={-23.05} em={est} texto="ESTADO DA GUANABARA" tam={30} cor={VERMELHO} />
      </>} />
    </AbsoluteFill>
  );
};
export const D12Copa: Cena = ({ de, dur }) => {
  const g = useG(de), copa = w("em mil novecentos e cinquenta e oito o brasil ganha", de - 2), pele = w("chamado pele", de - 2), bos = w("no rio nasce a bossa nova", de - 2);
  return (
    <AbsoluteFill>
      {g < copa ? (
        <Palco {...mov(g, de, copa - de, [960, 600, 1.0], [960, 600, 1.08])}><Copacabana t={g} forte={false} /><Sepia k={0.25} /></Palco>
      ) : g < bos ? (
        <Palco {...mov(g, copa, bos - copa, [960, 620, 1.05], [960, 640, 1.2])}><Estadio t={g} agita={0.8} /><P id="pele" x={960} y={1050} s={1.1} piscar={pisca(g)} gesto={entre(g, pele, pele + 0.5)} /></Palco>
      ) : (
        <Palco {...mov(g, bos, de + dur - bos, [960, 600, 1.05], [960, 600, 1.15])}><Copacabana t={g} forte={false} /><Escuro k={0.3} /><P id="estudante" x={960} y={1050} s={1} piscar={pisca(g)} cabeca={6} /></Palco>
      )}
      <Grande g={g} em={de + 0.2} ate={copa} texto="Os anos dourados" y={180} tam={90} />
      <Data t={g} em={copa} ate={pele} linha1="1958 · Suécia" linha2="Primeira Copa do Mundo" />
      <Rotulo t={g} em={pele} ate={bos} nome="Pelé" sub="17 anos" lado="dir" />
      <Grande g={g} em={bos} ate={de + dur + 1} texto="Bossa nova" sub="Nasce no Rio" y={180} tam={90} />
    </AbsoluteFill>
  );
};
export const D13Conta: Cena = ({ de, dur }) => {
  const g = useG(de), cheg = w("mas a conta chega", de - 2), inf = w("a inflacao dispara", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Brasilia t={g} hora={g > cheg ? "cinza" : "tarde"} /><Escuro k={0.3 * entre(g, cheg, cheg + 1)} /></Palco>
      <Frase t={g} em={de + 0.3} ate={cheg} texto="O país parece ter encontrado o caminho do futuro." tam={52} />
      <Grande g={g} em={cheg} ate={inf - 1.5} texto="Mas a conta chega." y={180} tam={86} />
      <ListaG g={g} itens={[[w("o governo imprime dinheiro", de - 2), "Dinheiro impresso"], [w("e pede emprestimos", de - 2), "Empréstimos lá fora"], [inf, "Inflação dispara"], [w("e a divida externa cresce", de - 2), "Dívida externa cresce"]]} ate={de + dur + 1} x={110} y={330} tam={52} claro={false} />
    </AbsoluteFill>
  );
};
export const D14Vassoura: Cena = ({ de, dur }) => {
  const g = useG(de), sim = w("o simbolo da campanha", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.2])}><Palanque t={g} faixa="JÂNIO 1960" fundo={<Multidao t={g} y={950} n={50} agita={0.6} semente="d14" />} orador={<><P id="janio" x={960} y={860} s={0.78} piscar={pisca(g)} gesto={0.8} fala={boca2(g)} /></>} />
        <g opacity={entre(g, sim, sim + 0.4)}><Vassoura x={990} y={700} s={0.8} rot={-25 + 10 * Math.sin(g * 3)} /></g></Palco>
      <Frase t={g} em={de + 0.3} ate={sim} texto="O candidato promete varrer a bagunça." tam={52} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 3: A vassoura e o comício ─────────────
export const E1Cap3: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="TRÊS" titulo="A vassoura e o comício" fundo={<Palanque t={g} faixa="REFORMAS JÁ" />} />; };
export const E2Janio: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Predio t={g} hora="dia" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.2} /><P id="janio" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="Jânio Quadros" sub="A maior votação da história até então" lado="esq" />
    </AbsoluteFill>
  );
};
export const E3Teatral: Cena = ({ de, dur }) => {
  const g = useG(de), sand = w("faz discursos comendo", de - 2), cas = w("aparece com o paleto", de - 2), bil = w("escreve bilhetes", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [900, 620, 1.2])}><Rua t={g} ano={1930} hora="dia" /><Multidao t={g} y={950} n={30} semente="e3" />
        <P id="janio" x={900} y={1050} s={1.1} piscar={pisca(g)} gesto={0.6} fala={boca2(g)} cabeca={g > cas && g < bil ? 8 : 0} /></Palco>
      <Grande g={g} em={de + 0.2} ate={sand} texto="Teatral." y={180} tam={96} />
      <ListaG g={g} itens={[[sand, "Discursos comendo mortadela"], [cas, "Paletó sujo de caspa"], [bil, "Bilhetinhos para os ministros"]]} ate={de + dur + 1} x={1100} y={200} tam={44} claro={false} />
    </AbsoluteFill>
  );
};
export const E4Proibe: Cena = ({ de, dur }) => {
  const g = useG(de), bq = w("o biquini", de - 2), gal = w("as brigas de galo", de - 2), lan = w("e o lanca perfume", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.06])}><Pergaminho escuro /></Palco>
      <Frase t={g} em={de + 0.2} ate={bq} texto="Como presidente, ele proíbe…" tam={56} />
      <Riscados g={g} itens={[[bq, "Biquíni nos concursos de miss"], [gal, "Brigas de galo"], [lan, "Lança-perfume"]]} ate={de + dur + 1} x={420} y={380} tam={66} />
    </AbsoluteFill>
  );
};
export const E5Che: Cena = ({ de, dur }) => {
  const g = useG(de), che = w("che guevara", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Salao t={g} trono={false} cor="#d8ccb0" />
        <g transform="translate(960 600)" opacity={entre(g, che, che + 0.6)}><circle r="70" fill="#d9b45a" stroke="#8a6a2a" strokeWidth="6" /><path d="M0 -50 L12 -12 L50 -12 L18 10 L30 48 L0 24 L-30 48 L-18 10 L-50 -12 L-12 -12Z" fill="#f4ecda" /><path d="M-30 -70 L-50 -200 L50 -200 L30 -70" fill="#2a4a8a" /></g>
        <P id="janio" x={600} y={1050} s={1.05} piscar={pisca(g)} gesto={0.4} /></Palco>
      <Frase t={g} em={de + 0.3} ate={che} texto="Para irritar os americanos…" tam={52} />
      <Rotulo t={g} em={che} ate={de + dur + 1} nome="Che Guevara condecorado" sub="Ordem do Cruzeiro do Sul, agosto de 1961" lado="dir" />
    </AbsoluteFill>
  );
};
export const E6Renuncia: Cena = ({ de, dur }) => {
  const g = useG(de), car = w("janio manda uma carta", de - 2), for_ = w("diz que forcas terriveis", de - 2), ren = w("e renuncia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho /><g opacity={entre(g, car, car + 0.6)}><Documento x={960} y={150} titulo="Ao Congresso Nacional" t={g - car} linhas={9} larg={620} alt={720} rot={-1} carimbo={g > ren ? "RENÚNCIA" : undefined} /></g></Palco>
      <Data t={g} em={de + 0.3} ate={car} linha1="25 de agosto de 1961" linha2="Menos de 7 meses de governo" />
      <Frase t={g} em={for_} ate={ren} texto="“Forças terríveis levantaram-se contra mim.”" tam={54} />
    </AbsoluteFill>
  );
};
export const E7Misterio: Cena = ({ de, dur }) => {
  const g = useG(de), exp = w("a explicacao mais aceita", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Salao t={g} trono={false} cor="#4a4a50" /><Escuro k={0.45} /><P id="janio" x={960} y={1050} s={1.15} piscar={pisca(g)} cabeca={-6} /></Palco>
      <Grande g={g} em={de + 0.3} ate={exp} texto="O que ele queria?" y={180} tam={86} />
      <Conceito t={g} em={exp} ate={de + dur + 1} rotulo="A explicação mais aceita" titulo="Voltar mais forte" texto="O Congresso recusaria e o povo pediria a volta dele" lado="dir" />
    </AbsoluteFill>
  );
};
export const E8Aceita: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} /></Palco>
      <Carimbo g={g} em={de + 0.8} ate={de + dur + 1} texto="ACEITA" x={960} y={460} tam={110} />
    </AbsoluteFill>
  );
};
export const E9Jango: Cena = ({ de, dur }) => {
  const g = useG(de), her = w("herdeiro politico de vargas", de - 2), chi = w("em viagem oficial", de - 2);
  return (
    <AbsoluteFill>
      {g < chi ? (
        <Palco {...mov(g, de, chi - de, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} hora="dia" /><Escuro k={0.2} /><P id="jango" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      ) : (
        <Palco {...mov(g, chi, de + dur - chi, [960, 560, 1.0], [960, 560, 1.1])}><Ceu id="e9" hora="dia" /><Nuvens t={g} n={6} /><Aviao x={-200 + 2200 * entre(g, chi, de + dur)} y={500} s={1.2} t={g} /></Palco>
      )}
      <Rotulo t={g} em={de + 0.3} ate={chi} nome="João Goulart, o Jango" sub="Vice-presidente" lado="esq" />
      <ListaG g={g} itens={[[her, "Herdeiro político de Vargas"], [w("ligado aos sindicatos", her), "Ligado aos sindicatos"]]} ate={chi} x={1100} y={300} tam={46} claro={false} />
      <Data t={g} em={chi} ate={de + dur + 1} linha1="Agosto de 1961" linha2="Em viagem oficial à China comunista" />
    </AbsoluteFill>
  );
};
export const E10Veto: Cena = ({ de, dur }) => {
  const g = useG(de), pre = w("sera preso", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.18])}><Salao t={g} trono={false} cor="#5a5a4a" /><Escuro k={0.3} />
        <P id="general" x={600} y={1050} s={1.05} piscar={pisca(g)} /><P id="general" x={960} y={1050} s={1.1} piscar={pisca(g, 1)} gesto={0.4} fala={boca2(g)} /><P id="general" x={1320} y={1050} s={1.05} piscar={pisca(g, 2)} virado /></Palco>
      <Frase t={g} em={de + 0.3} ate={pre - 2} texto="Os ministros militares vetam a posse de Jango." tam={52} />
      <Grande g={g} em={pre - 1.6} ate={de + dur + 1} texto="“Será preso.”" y={180} tam={96} />
    </AbsoluteFill>
  );
};
export const E11Brizola: Cena = ({ de, dur }) => {
  const g = useG(de), rad = w("coloca radios", de - 2), leg = w("a campanha da legalidade", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.2])}><Salao t={g} trono={false} cor="#c8b896" /><Radio x={1400} y={720} s={1.3} t={g} on={entre(g, rad, rad + 0.5)} />
        <P id="brizola" x={800} y={1050} s={1.15} piscar={pisca(g)} gesto={0.6} fala={boca2(g)} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={leg} nome="Leonel Brizola" sub="Governador do RS · cunhado de Jango" lado="esq" />
      <Conceito t={g} em={leg} ate={de + dur + 1} rotulo="Porto Alegre, 1961" titulo="Campanha da Legalidade" texto="Rádios em cadeia e armas para a população" lado="dir" />
    </AbsoluteFill>
  );
};
export const E12Civil: Cena = ({ de, dur }) => {
  const g = useG(de), gue = w("o pais chega perto", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.18])}><Ceu id="e12" hora="cinza" /><rect x="-200" y="760" width={W + 400} height="600" fill="#6a6a52" />
        <Tanque x={500} y={900} s={1} t={g} /><Tanque x={1450} y={920} s={1} t={g} virado />{Array.from({ length: 4 }, (_, i) => <P key={i} id={i % 2 ? "soldado64N" : "soldado64"} x={760 + i * 140} y={1050} s={0.8} piscar={pisca(g, i)} />)}</Palco>
      <Frase t={g} em={de + 0.3} ate={gue} texto="O comandante do Exército no Sul fica do lado de Brizola." tam={50} />
      <Grande g={g} em={gue} ate={de + dur + 1} texto="Perto de uma guerra civil." y={180} tam={80} />
    </AbsoluteFill>
  );
};
export const E13Gambiarra: Cena = ({ de, dur }) => {
  const g = useG(de), par = w("mas o brasil vira parlamentarista", de - 2), pri = w("quem governa de verdade", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} /></Palco>
      <Grande g={g} em={de + 0.2} ate={par} texto="Uma gambiarra." y={180} tam={90} />
      <Conceito t={g} em={par} ate={de + dur + 1} rotulo="Setembro de 1961" titulo="Parlamentarismo" texto="Quem governa é um primeiro-ministro" lado="dir" />
      <Frase t={g} em={pri} ate={de + dur + 1} texto="Jango assume, mas com poderes cortados." tam={48} />
    </AbsoluteFill>
  );
};
export const E14Plebiscito: Cena = ({ de, dur }) => {
  const g = useG(de), jan = w("em janeiro de mil novecentos e sessenta e tres", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} nome="SEÇÃO ELEITORAL" /><Urna x={960} y={960} s={1.3} />
        <P id="cidadao50" x={600} y={1050} s={1} piscar={pisca(g)} /><P id="migranteM" x={1320} y={1050} s={0.95} piscar={pisca(g, 2)} virado /></Palco>
      <Data t={g} em={jan} ate={de + dur + 1} linha1="Janeiro de 1963" linha2="Plebiscito devolve os poderes ao presidente" />
    </AbsoluteFill>
  );
};
export const E15Partido: Cena = ({ de, dur }) => {
  const g = useG(de), par = w("e o pais esta partido", de - 2);
  return (
    <AbsoluteFill>
      {g < par ? (
        <MapaBR lon={-52} lat={-28} z={6} cor={pinta(g, { BRA: ["#d6c08e", de], URY: ["#e8e0c8", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="portoAlegre" em={w("entrando por porto alegre", de - 2)} nome="Porto Alegre" sub="Jango entra pelo Sul" />
        </>} />
      ) : (
        <Palco {...mov(g, par, de + dur - par, [960, 620, 1.05], [960, 620, 1.12])}><Rua t={g} ano={1930} hora="tarde" />
          <g transform="translate(0 0)"><Multidao t={g} y={920} n={24} semente="e15a" cor="#5a2a22" /></g><rect x="955" y="0" width="10" height={H} fill="#f4ecda" opacity={entre(g, par, par + 0.6)} /></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={par} texto="Jango agora governa de fato." tam={52} />
      <Grande g={g} em={par} ate={de + dur + 1} texto="Um país partido ao meio." y={180} tam={80} />
    </AbsoluteFill>
  );
};

// ───────────── O golpe de 1964 ─────────────
export const F1Reformas: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.15])}><Palanque t={g} faixa="REFORMAS DE BASE" orador={<><P id="jango" x={960} y={860} s={0.78} piscar={pisca(g)} gesto={0.6} fala={boca2(g)} /></>} /></Palco>
      <ListaG g={g} itens={[[w("reforma agraria", de - 2), "Reforma agrária"], [w("reforma urbana", de - 2), "Reforma urbana"], [w("reforma do ensino", de - 2), "Reforma do ensino"], [w("voto para os analfabetos", de - 2), "Voto dos analfabetos"]]} ate={de + dur + 1} x={110} y={170} tam={48} claro={false} />
    </AbsoluteFill>
  );
};
export const F2Uns: Cena = ({ de, dur }) => {
  const g = useG(de), out = w("para outros", de - 2), cub = w("era a guerra fria", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 600, 1.08])}><Pergaminho escuro /></Palco>
      <Grande g={g} em={de + 0.2} ate={cub} texto="Justiça" y={360} tam={100} cor="#a8d0a0" />
      <Grande g={g} em={out} ate={cub} texto="ou comunismo?" y={560} tam={100} cor="#e8a090" />
      <Conceito t={g} em={cub} ate={de + dur + 1} rotulo="1959" titulo="Revolução Cubana" texto="Só cinco anos antes" lado="dir" />
    </AbsoluteFill>
  );
};
export const F3Central: Cena = ({ de, dur }) => {
  const g = useG(de), anu = w("anuncia a desapropriacao", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.2])}><Palanque t={g} faixa="REFORMAS JÁ" hora="noite" fundo={<Multidao t={g} y={950} n={64} agita={0.6} semente="f3" bandeiras={3} vermelhas />} orador={<><P id="jango" x={960} y={860} s={0.78} piscar={pisca(g)} gesto={0.7} fala={boca2(g)} /></>} />
        </Palco>
      <Data t={g} em={de + 0.3} ate={anu} linha1="13 de março de 1964" linha2="Comício da Central do Brasil" />
      <Numero t={g} em={w("cerca de duzentas mil pessoas", de - 2)} ate={anu} valor={200} prefixo="~" sufixo=" mil" rotulo="pessoas" x={480} y={300} tam={100} />
      <ListaG g={g} itens={[[anu, "Desapropriação de terras"], [w("e a estatizacao de refinarias", anu), "Refinarias estatizadas"]]} ate={de + dur + 1} x={110} y={200} tam={46} claro={false} />
    </AbsoluteFill>
  );
};
export const F4Marcha: Cena = ({ de, dur }) => {
  const g = useG(de), nom = w("e a marcha da familia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.2])}><Rua t={g} ano={1930} hora="dia" /><Catedral t={g} /><Multidao t={g} y={920} n={64} agita={0.3} semente="f4" cor="#3a3a44" /></Palco>
      <Data t={g} em={de + 0.3} ate={nom} linha1="19 de março de 1964" linha2="São Paulo" />
      <Grande g={g} em={nom} ate={de + dur + 1} texto="Marcha da Família com Deus pela Liberdade" y={160} tam={62} />
    </AbsoluteFill>
  );
};
import { Catedral } from "./cenarios";
export const F5Marinheiros: Cena = ({ de, dur }) => {
  const g = useG(de), hie = w("para muitos oficiais", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Ceu id="f5" hora="cinza" /><rect x="-200" y="700" width={W + 400} height="600" fill="#5a6a72" /><Encouracado x={1300} y={760} s={0.8} t={g} />
        {Array.from({ length: 5 }, (_, i) => <P key={i} id="soldadoRep" x={300 + i * 170} y={1050} s={0.85} cor="#f0ece4" calca="#f0ece4" quepe={undefined} piscar={pisca(g, i)} gesto={0.6} />)}</Palco>
      <Data t={g} em={de + 0.3} ate={hie} linha1="Fim de março de 1964" linha2="Revolta dos marinheiros no Rio" />
      <Frase t={g} em={hie} ate={de + dur + 1} texto="Para muitos oficiais, a hierarquia estava sendo quebrada." tam={50} />
    </AbsoluteFill>
  );
};
export const F6Conspira: Cena = ({ de, dur }) => {
  const g = useG(de), eua = w("e o governo dos estados unidos", de - 2);
  return (
    <AbsoluteFill>
      {g < eua ? (
        <Palco {...mov(g, de, eua - de, [960, 620, 1.05], [960, 620, 1.2])}><Salao t={g} trono={false} cor="#3a3a3a" /><Escuro k={0.45} />
          <P id="general" x={520} y={1050} s={1} piscar={pisca(g)} /><P id="constituinte" x={860} y={1050} s={1} piscar={pisca(g, 1)} /><P id="delfim" x={1200} y={1050} s={1} piscar={pisca(g, 2)} virado /><P id="lacerda" x={1520} y={1050} s={1} piscar={pisca(g, 3)} virado /><Mesa x={1000} y={1000} larg={1300} papeis /></Palco>
      ) : (
        <Palco {...mov(g, eua, de + dur - eua, [960, 600, 1.0], [960, 600, 1.12])}><Ceu id="f6" hora="aurora" /><rect x="-200" y="640" width={W + 400} height="700" fill="#3a5a78" /><Encouracado x={700} y={720} s={0.8} t={g} /><Encouracado x={1400} y={760} s={0.6} t={g} /></Palco>
      )}
      <ListaG g={g} itens={[[w("empresarios", de - 2), "Empresários"], [w("politicos", de - 2), "Políticos"], [w("oficiais", de - 2), "Oficiais"]]} ate={eua} x={110} y={170} tam={50} claro={false} />
      <Conceito t={g} em={eua + 0.5} ate={de + dur + 1} rotulo="Documentos liberados nos EUA" titulo="Operação Brother Sam" texto="Navios prontos para apoiar o golpe, se fosse preciso" lado="dir" />
    </AbsoluteFill>
  );
};
export const F7Mourao: Cena = ({ de, dur }) => {
  const g = useG(de), sai = w("sai de juiz de fora", de - 2), fam = w("se o nome parece familiar", de - 2);
  return (
    <AbsoluteFill>
      {g < sai + 1 ? (
        <Palco {...mov(g, de, sai + 1 - de, [960, 620, 1.05], [960, 620, 1.18])}><Ceu id="f7" hora="aurora" /><rect x="-200" y="760" width={W + 400} height="600" fill="#6a7a52" /><P id="mourao" x={960} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      ) : g < fam ? (
        <MapaBR lon={-43.3} lat={-22.3} z={18} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="juizDeFora" em={sai} nome="Juiz de Fora" />
          <PinoL z={zz} g={g} l="rio" em={sai + 1.5} nome="Rio de Janeiro" lado={-1} />
          <Rota pontos={[L("juizDeFora"), L("rio")]} z={zz} k={entre(g, sai + 1, fam - 0.5)} cor={VERMELHO} seta />
        </>} />
      ) : (
        <Palco {...mov(g, fam, de + dur - fam, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Documento x={600} y={160} titulo="Plano Cohen" t={g - fam} linhas={9} larg={560} alt={700} rot={-3} carimbo="FALSO" /><P id="mourao" x={1400} y={1050} s={1.1} piscar={pisca(g)} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={sai} linha1="31 de março de 1964" linha2="Começa o golpe" />
      <Rotulo t={g} em={w("o general olimpio mourao filho", de - 2)} ate={fam} nome="Gen. Olímpio Mourão Filho" sub="Rumo ao Rio com suas tropas" lado="esq" />
      <Conceito t={g} em={fam + 1} ate={de + dur + 1} rotulo="1937" titulo="Ele escreveu o Plano Cohen" texto="A desculpa para a ditadura de Vargas" lado="dir" />
    </AbsoluteFill>
  );
};
export const F8Vago: Cena = ({ de, dur }) => {
  const g = useG(de), mad = w("na madrugada de dois de abril", de - 2);
  return (
    <AbsoluteFill>
      {g < mad ? (
        <Palco {...mov(g, de, mad - de, [960, 620, 1.05], [960, 620, 1.15])}><Rua t={g} ano={1930} hora="dia" /><Tanque x={960} y={940} s={1.1} t={g} /></Palco>
      ) : (
        <Palco {...mov(g, mad, de + dur - mad, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} cor="#2a3a5a" /></Palco>
      )}
      <Grande g={g} em={de + 0.2} ate={mad} texto="Quase ninguém resiste." y={180} tam={80} />
      <Data t={g} em={mad} ate={de + dur + 1} linha1="2 de abril de 1964" linha2="Com Jango ainda no Brasil" />
      <Carimbo g={g} em={w("o cargo de presidente esta vago", mad) + 1} ate={de + dur + 1} texto="CARGO VAGO" x={960} y={460} tam={100} />
    </AbsoluteFill>
  );
};
export const F9Exilio: Cena = ({ de, dur }) => {
  const g = useG(de), nun = w("e nunca mais volta", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-54} lat={-30} z={6} cor={pinta(g, { BRA: ["#d6c08e", de], URY: ["#c8d8b0", de + 0.5] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="portoAlegre" em={de + 0.3} nome="Porto Alegre" />
        <PinoL z={zz} g={g} l="montevideu" em={de + 1.5} nome="Montevidéu" sub="Exílio no Uruguai" lado={-1} />
        <Rota pontos={[L("portoAlegre"), L("montevideu")]} z={zz} k={entre(g, de + 0.5, de + 2)} tracejada seta />
      </>} />
      <Grande g={g} em={nun} ate={de + dur + 1} texto="Nunca mais volta vivo ao país." y={900} tam={62} />
    </AbsoluteFill>
  );
};
export const F10VinteUm: Cena = ({ de, dur }) => {
  const g = useG(de), vin = w("eles ficariam vinte e um anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.12])}><Predio t={g} hora="cinza" nome="PALÁCIO DO PLANALTO" /><Tanque x={500} y={960} s={0.9} t={g} /><Tanque x={1450} y={960} s={0.9} t={g} virado /></Palco>
      <Frase t={g} em={de + 0.3} ate={vin} texto="Muitos achavam que os militares devolveriam o poder em pouco tempo." tam={50} />
      <Numero t={g} em={vin} ate={de + dur + 1} valor={21} sufixo=" anos" rotulo="de ditadura militar" x={960} y={420} tam={180} />
    </AbsoluteFill>
  );
};
export { Copacabana, Carro, Morro, Mesa, Urna, Documento, Brasilia };
