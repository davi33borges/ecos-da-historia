// Capítulo 6 (A abertura lenta), Capítulo 7 (Diretas Já) e Epílogo (Onde estava o povo?).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, pisca, boca2, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, entre, W, H, VERMELHO, SERIF, PAPEL,
  Palco, MapaBR, pinta, PinoL, P, Cap, Cartaz, Riscados, LinhaTempo, Sepia, TituloCapitulo,
} from "./base";
import {
  Predio, Plenario, Porao, Catedral, Fabrica, FabricaSP, Estadio, Aeroporto, Estacionamento, Candelaria, Anhangabau, Brasilia, Palanque, Rua, Salao, Pergaminho,
  Multidao, Tanque, Documento, Urna, Livro, Chamas, Fumaca, Jornal, SalaTV, Petroleo,
} from "./cenarios";
import { mov } from "./cenasA";

const AMARELO = "#f0c820";
const Velas: React.FC<{ t: number; n?: number }> = ({ t, n = 26 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const x = 80 + i * ((W - 160) / (n - 1)), y = 1010 + (i % 3) * 18;
    return <g key={i}><rect x={x - 5} y={y - 40} width="10" height="40" fill="#f4ecda" /><ellipse cx={x} cy={y - 52 + Math.sin(t * 9 + i) * 2} rx="7" ry="13" fill="#ffd060" opacity="0.9" /></g>;
  })}</g>
);

// ───────────── CAPÍTULO 6: A abertura lenta ─────────────
export const L1Cap6: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SEIS" titulo="A abertura lenta" fundo={<Brasilia t={g} hora="aurora" />} />; };
export const L2Geisel: Cena = ({ de, dur }) => {
  const g = useG(de), pro = w("ele promete uma abertura", de - 2), vol = w("os militares voltariam", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Predio t={g} hora="dia" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.2} /><P id="geisel" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={pro} nome="Ernesto Geisel" sub="4º general-presidente · 1974–1979" lado="esq" />
      <Grande g={g} em={pro + 1.5} ate={vol} texto="“Lenta, gradual e segura”" y={180} tam={80} />
      <Frase t={g} em={vol} ate={de + dur + 1} texto="De volta aos quartéis… no tempo deles, sem perder o controle." tam={48} />
    </AbsoluteFill>
  );
};
export const L3Susto: Cena = ({ de, dur }) => {
  const g = useG(de), ele = w("na eleicao de novembro", de - 2), sus = w("o governo leva um susto", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} nome="SEÇÃO ELEITORAL" /><Urna x={960} y={960} s={1.2} /><P id="cidadao50" x={560} y={1050} s={1} chapeu={undefined} piscar={pisca(g)} /><P id="eleitor89" x={1360} y={1050} s={0.95} piscar={pisca(g, 2)} virado /></Palco>
      <Frase t={g} em={de + 0.3} ate={ele} texto="A abertura escapa do roteiro no primeiro teste." tam={52} />
      <Numero t={g} em={w("e ganha dezesseis", ele)} ate={sus} valor={16} sufixo=" de 22" rotulo="vagas no Senado para o MDB · 1974" x={960} y={330} tam={150} />
      <ListaG g={g} itens={[[sus, "O governo leva um susto"], [w("e a linha dura", sus), "A linha dura não gosta"]]} ate={de + dur + 1} x={110} y={200} tam={52} claro={false} />
    </AbsoluteFill>
  );
};
export const L4Herzog: Cena = ({ de, dur }) => {
  const g = useG(de), apr = w("se apresenta voluntariamente", de - 2), mor = w("no dia seguinte esta morto", de - 2);
  return (
    <AbsoluteFill>
      {g < apr ? (
        <Palco {...mov(g, de, apr - de, [960, 620, 1.05], [960, 620, 1.18])}><Salao t={g} trono={false} cor="#5a5a62" /><P id="herzog" x={960} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      ) : g < mor ? (
        <Palco {...mov(g, apr, mor - apr, [960, 620, 1.05], [960, 620, 1.2])}><Predio t={g} hora="cinza" nome="DOI-CODI" /><Escuro k={0.3} /><P id="herzog" x={960} y={1050} s={1} piscar={pisca(g)} anda={g * 0.5} /></Palco>
      ) : <AbsoluteFill style={{ background: "#000" }} />}
      <Data t={g} em={de + 0.3} ate={mor} linha1="Outubro de 1975" linha2="São Paulo" />
      <Rotulo t={g} em={w("o jornalista vladimir herzog", de - 2)} ate={mor} nome="Vladimir Herzog" sub="Diretor de jornalismo da TV Cultura" lado="esq" />
      <Grande g={g} em={mor} ate={de + dur + 1} texto="No dia seguinte, está morto." y={540} tam={86} />
    </AbsoluteFill>
  );
};
export const L5Versao: Cena = ({ de, dur }) => {
  const g = useG(de), fot = w("o exercito divulga uma foto", de - 2), nin = w("ninguem acredita", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho />
        <Documento x={520} y={160} titulo="Versão oficial" t={g - de} linhas={9} larg={540} alt={700} rot={-3} carimbo={g > nin ? "FALSA" : undefined} />
        <g opacity={entre(g, fot, fot + 0.6)} transform="translate(1300 520) rotate(4)"><rect x="-260" y="-200" width="520" height="400" fill="#f4efe2" /><rect x="-230" y="-170" width="460" height="300" fill="#7a7670" />
          <path d="M-230 -40 L230 -40 M-230 -100 L230 -100" stroke="#4a4640" strokeWidth="8" /><text x="0" y="170" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="28" fill="#2a2420">FOTO DIVULGADA PELO EXÉRCITO</text></g></Palco>
      <Frase t={g} em={de + 0.3} ate={fot} texto="A versão oficial: suicídio na cela." tam={52} />
      <ListaG g={g} itens={[[w("numa grade baixa", fot), "Uma grade baixa"], [w("com os joelhos dobrados", fot), "Joelhos dobrados"], [w("e os pes no chao", fot), "Pés no chão"]]} ate={nin} x={110} y={200} tam={50} claro={false} />
      <Grande g={g} em={nin} ate={de + dur + 1} texto="Ninguém acredita." y={180} tam={86} />
    </AbsoluteFill>
  );
};
export const L6Se: Cena = ({ de, dur }) => {
  const g = useG(de), mai = w("e o maior ato contra", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.18])}><Catedral t={g} dentro /><Multidao t={g} y={920} n={56} semente="l6" escala={0.9} /></Palco>
      <Data t={g} em={de + 0.3} ate={mai} linha1="31 de outubro de 1975" linha2="Culto ecumênico na Catedral da Sé" />
      <ListaG g={g} itens={[[w("um cardeal catolico", de - 2), "Um cardeal católico"], [w("um rabino", de - 2), "Um rabino"], [w("e um pastor", de - 2), "Um pastor"]]} ate={mai} x={110} y={200} tam={50} claro={false} />
      <Grande g={g} em={mai} ate={de + dur + 1} texto="O maior ato contra a ditadura desde 1968." y={180} tam={60} />
    </AbsoluteFill>
  );
};
export const L7Fiel: Cena = ({ de, dur }) => {
  const g = useG(de), dem = w("desta vez geisel demite", de - 2), rec = w("era um recado", de - 2);
  return (
    <AbsoluteFill>
      {g < dem ? (
        <Palco {...mov(g, de, dem - de, [960, 620, 1.05], [960, 620, 1.15])}><Porao t={g} luz={0.6} /><P id="metalurgico" x={960} y={1050} s={1.05} piscar={pisca(g)} cabeca={-8} /></Palco>
      ) : (
        <Palco {...mov(g, dem, de + dur - dem, [960, 620, 1.05], [960, 620, 1.15])}><Salao t={g} trono={false} cor="#d8ccb0" /><P id="geisel" x={700} y={1050} s={1.1} piscar={pisca(g)} gesto={0.5} /><P id="general" x={1300} y={1050} s={1.05} piscar={pisca(g, 2)} virado cabeca={-6} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={dem} linha1="Janeiro de 1976" linha2="Mesmo lugar, mesma versão" />
      <Rotulo t={g} em={w("o operario manoel fiel filho", de - 2)} ate={dem} nome="Manoel Fiel Filho" sub="Operário metalúrgico" lado="esq" />
      <Carimbo g={g} em={dem + 1.5} ate={rec} texto="DEMITIDO" x={1300} y={380} tam={80} />
      <Frase t={g} em={rec} ate={de + dur + 1} texto="O recado para a linha dura: o presidente estava no comando." tam={48} />
    </AbsoluteFill>
  );
};
export const L8Bionicos: Cena = ({ de, dur }) => {
  const g = useG(de), abr = w("em abril de mil novecentos e setenta e sete", de - 2), mud = w("e muda as regras", de - 2), bio = w("o povo apelida", de - 2), obj = w("o objetivo era claro", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} vazio={g > abr && g < mud} cor="#3a3a3a" /><Escuro k={0.3} /></Palco>
      <Frase t={g} em={de + 0.3} ate={abr} texto="Mas a abertura de Geisel tinha limites." tam={54} />
      <Data t={g} em={abr} ate={mud} linha1="Abril de 1977 · “Pacote de Abril”" linha2="Congresso fechado por duas semanas" />
      <Conceito t={g} em={mud} ate={bio} rotulo="Por decreto" titulo="1/3 do Senado indireto" texto="Senadores escolhidos sem voto popular" lado="dir" />
      <Grande g={g} em={bio} ate={obj} texto="Senadores “biônicos”" y={180} tam={86} />
      <Frase t={g} em={obj} ate={de + dur + 1} texto="Garantir que o governo não perdesse a maioria." tam={50} />
    </AbsoluteFill>
  );
};

// ───────────── O despertar ─────────────
export const M1ABC: Cena = ({ de, dur }) => {
  const g = useG(de), par = w("os metalurgicos param", de - 2), ass = w("no ano seguinte as assembleias", de - 2), lul = w("o lider delas", de - 2);
  return (
    <AbsoluteFill>
      {g < par ? (
        <MapaBR lon={-46.6} lat={-23.6} z={30} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="saoPaulo" em={de + 0.3} nome="São Paulo" />
          <PinoL z={zz} g={g} l="saoBernardo" em={de + 1} nome="ABC paulista" sub="Fábricas de automóveis" lado={-1} />
        </>} />
      ) : g < ass ? (
        <Palco {...mov(g, par, ass - par, [960, 600, 1.05], [960, 620, 1.15])}><FabricaSP t={g} greve={1} />{Array.from({ length: 5 }, (_, i) => <P key={i} id="metalurgico" x={300 + i * 330} y={1050} s={0.9} piscar={pisca(g, i)} />)}</Palco>
      ) : (
        <Palco {...mov(g, ass, de + dur - ass, [960, 600, 1.05], [960, 640, 1.2])}><Estadio t={g} cor={["#3a5a8a", "#3a5a8a", "#e8e2d4", "#4a4a52"]} agita={0.6} />
          <g opacity={entre(g, lul, lul + 0.5)}><P id="lula79" x={960} y={1050} s={1.15} piscar={pisca(g)} gesto={0.6} fala={boca2(g)} /></g></Palco>
      )}
      <Data t={g} em={par} ate={ass} linha1="1978" linha2="A primeira grande greve em dez anos" />
      <Rotulo t={g} em={lul} ate={de + dur + 1} nome="Luiz Inácio da Silva, o Lula" sub="Líder dos metalúrgicos do ABC" lado="esq" />
    </AbsoluteFill>
  );
};
export const M2Figueiredo: Cena = ({ de, dur }) => {
  const g = useG(de), ass = w("assume o quinto", de - 2);
  return (
    <AbsoluteFill>
      {g < ass ? (
        <Palco {...mov(g, de, ass - de, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Documento x={960} y={150} titulo="Ato Institucional nº 5" t={10} linhas={10} larg={620} alt={720} rot={-1} carimbo={g > de + 1.5 ? "REVOGADO" : undefined} /></Palco>
      ) : (
        <Palco {...mov(g, ass, de + dur - ass, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} hora="dia" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.2} /><P id="figueiredo" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={ass} linha1="1º de janeiro de 1979" linha2="O AI-5 deixa de valer" />
      <Rotulo t={g} em={ass} ate={de + dur + 1} nome="João Figueiredo" sub="5º e último general-presidente · 1979–1985" lado="esq" />
    </AbsoluteFill>
  );
};
export const M3Anistia: Cena = ({ de, dur }) => {
  const g = useG(de), aer = w("nos aeroportos", de - 2), met = w("mas a anistia tem", de - 2), nin = w("ninguem responde", de - 2);
  return (
    <AbsoluteFill>
      {g < met ? (
        <Palco {...mov(g, de, met - de, [960, 620, 1.05], [960, 640, 1.18])}><Aeroporto t={g} /><P id="estudante" x={760} y={1050} s={1} piscar={pisca(g)} gesto={entre(g, aer, aer + 1)} /><P id="migranteM" x={1020} y={1050} s={0.95} virado piscar={pisca(g, 2)} gesto={entre(g, aer, aer + 1)} /></Palco>
      ) : (
        <Palco {...mov(g, met, de + dur - met, [960, 620, 1.05], [960, 620, 1.12])}><Porao t={g} luz={0.4} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={aer} linha1="Agosto de 1979" linha2="Lei da Anistia" />
      <ListaG g={g} itens={[[w("presos politicos sao soltos", de - 2), "Presos políticos soltos"], [w("os exilados voltam", de - 2), "Exilados voltam"]]} ate={met} x={110} y={200} tam={50} claro={false} />
      <Conceito t={g} em={met} ate={nin} rotulo="A outra metade" titulo="Perdão aos torturadores" texto="Agentes do Estado também são anistiados" lado="dir" />
      <Grande g={g} em={nin} ate={de + dur + 1} texto="Ninguém responde por esses crimes." y={180} tam={68} />
    </AbsoluteFill>
  );
};
export const M4Partidos: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.05])}><Pergaminho escuro /></Palco>
      <Riscados g={g} itens={[[de + 0.5, "ARENA"], [de + 1.0, "MDB"]]} ate={de + dur + 1} x={760} y={380} tam={90} />
      <Grande g={g} em={w("e novos partidos", de - 1)} ate={de + dur + 1} texto="Novos partidos podem ser criados." y={820} tam={60} />
    </AbsoluteFill>
  );
};
export const M5Bombas: Cena = ({ de, dur }) => {
  const g = useG(de), bom = w("bombas explodem", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Rua t={g} ano={1930} hora="noite" /><Chamas x={700} y={900} larg={280} alt={240} semente="m5" /><Fumaca x={700} y={700} escala={1.2} semente="m5f" /></Palco>
      <Frase t={g} em={de + 0.3} ate={bom} texto="A linha dura não desiste." tam={56} />
      <ListaG g={g} itens={[[w("bancas que vendem", de - 2), "Bancas de jornal incendiadas"], [bom, "Bombas em jornais"], [w("e na sede da ordem", bom), "Bomba na OAB: uma secretária morre"]]} ate={de + dur + 1} x={1000} y={200} tam={44} claro={false} />
    </AbsoluteFill>
  );
};
export const M6Riocentro: Cena = ({ de, dur }) => {
  const g = useG(de), exp = w("no estacionamento uma bomba", de - 2), era = w("a bomba era para o show", de - 2), inq = w("e o inquerito militar", de - 2);
  return (
    <AbsoluteFill>
      {g < inq ? (
        <Palco {...mov(g, de, inq - de, [960, 620, 1.05], [960, 640, 1.2])}><Estacionamento t={g} boom={entre(g, exp + 1.2, exp + 1.4)} /></Palco>
      ) : (
        <Palco {...mov(g, inq, de + dur - inq, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Documento x={960} y={150} titulo="Inquérito Policial-Militar" t={g - inq} linhas={9} larg={620} alt={720} rot={-1} carimbo={g > inq + 2.5 ? "“VÍTIMAS”" : undefined} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={exp} linha1="30 de abril de 1981" linha2="Show do Dia do Trabalho, Riocentro" />
      <ListaG g={g} itens={[[w("no colo de um sargento", exp), "Sargento do Exército: morto"], [w("o capitao ao lado", exp), "Capitão: gravemente ferido"]]} ate={era} x={110} y={200} tam={50} claro={false} />
      <Grande g={g} em={era} ate={inq} texto="A bomba era para o show." y={180} tam={80} />
      <Frase t={g} em={inq + 3} ate={de + dur + 1} texto="Investigações posteriores apontaram o contrário." tam={46} />
    </AbsoluteFill>
  );
};
export const M7Crise: Cena = ({ de, dur }) => {
  const g = useG(de), inf = w("a inflacao passa de cem", de - 2), gov = w("em mil novecentos e oitenta e dois pela primeira vez", de - 2), opo = w("e a oposicao ganha", de - 2);
  return (
    <AbsoluteFill>
      {g < gov ? (
        <Palco {...mov(g, de, gov - de, [960, 600, 1.05], [960, 600, 1.12])}><Fabrica t={g} /><Escuro k={0.5} /></Palco>
      ) : (
        <Palco {...mov(g, gov, de + dur - gov, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} nome="SEÇÃO ELEITORAL" /><Urna x={960} y={960} s={1.2} />{[0, 1, 2].map((i) => <P key={i} id={(["cidadao50", "eleitor89", "metalurgico"] as const)[i]} x={480 + i * 480} y={1050} s={0.95} chapeu={undefined} piscar={pisca(g, i)} />)}</Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={inf} texto="A dívida externa explode." tam={56} />
      <Numero t={g} em={inf} ate={gov} valor={200} prefixo="+" sufixo="%" rotulo="inflação ao ano" x={960} y={380} tam={170} />
      <Data t={g} em={gov} ate={opo} linha1="1982" linha2="Voto direto para governador, o primeiro desde 1965" />
      <Grande g={g} em={opo} ate={de + dur + 1} texto="A oposição ganha nos estados mais ricos." y={180} tam={62} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 7: Diretas Já ─────────────
export const N1Cap7: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SETE" titulo="Diretas Já" fundo={<Anhangabau t={g} />} />; };
export const N2Dante: Cena = ({ de, dur }) => {
  const g = useG(de), ide = w("ela tem uma ideia simples", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.15])}><Plenario t={g} /><P id="dante" x={960} y={1050} s={1.1} piscar={pisca(g)} gesto={0.5} fala={boca2(g)} /></Palco>
      <Rotulo t={g} em={w("chamado dante de oliveira", de - 2)} ate={ide} nome="Dante de Oliveira" sub="Deputado de Mato Grosso, 31 anos" lado="esq" />
      <Data t={g} em={de + 0.3} ate={ide} linha1="1983" linha2="Uma emenda à Constituição" />
      <Grande g={g} em={ide + 1} ate={de + dur + 1} texto="Presidente eleito pelo voto direto." y={180} tam={70} />
    </AbsoluteFill>
  );
};
export const N3Onda: Cena = ({ de, dur }) => {
  const g = useG(de), cre = w("a campanha cresce", de - 2), ama = w("todo mundo de amarelo", de - 2);
  const n = Math.round(12 + 50 * entre(g, cre, ama));
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 660, 1.25])}><Palanque t={g} faixa="DIRETAS JÁ" cor="#d8a820" fundo={<Multidao t={g} y={950} n={n} agita={0.7} semente="n3" cor={g > ama ? AMARELO : undefined} />} orador={<><P id="ulysses" x={760} y={860} s={0.75} piscar={pisca(g)} gesto={0.5} /><P id="tancredo" x={960} y={860} s={0.75} piscar={pisca(g, 1)} /><P id="lula79" x={1160} y={860} s={0.75} piscar={pisca(g, 2)} gesto={0.6} /></>} />
        </Palco>
      <Frase t={g} em={de + 0.3} ate={cre} texto="No começo, poucos milhares de pessoas." tam={52} />
      <ListaG g={g} itens={[[w("politicos rivais", cre), "Políticos rivais no mesmo palanque"], [w("artistas jogadores", cre), "Artistas e jogadores"], [w("sindicalistas", cre), "Sindicalistas"], [w("estudantes", cre), "Estudantes"]]} ate={ama} x={1100} y={200} tam={44} claro={false} />
      <Grande g={g} em={ama} ate={de + dur + 1} texto="Todo mundo de amarelo." y={180} tam={84} cor={AMARELO} />
    </AbsoluteFill>
  );
};
export const N4Milhao: Cena = ({ de, dur }) => {
  const g = useG(de), sp = w("dezesseis de abril", de - 2), mai = w("sao as maiores manifestacoes", de - 2);
  return (
    <AbsoluteFill>
      {g < sp ? (
        <Palco {...mov(g, de, sp - de, [960, 600, 1.05], [960, 640, 1.2])}><Candelaria t={g} /><Multidao t={g} y={860} n={70} escala={0.7} cor={AMARELO} agita={0.6} semente="n4" /><Multidao t={g} y={950} n={56} cor={AMARELO} agita={0.8} semente="n4b" bandeiras={3} /></Palco>
      ) : (
        <Palco {...mov(g, sp, de + dur - sp, [960, 600, 1.05], [960, 660, 1.25])}><Anhangabau t={g} /><Multidao t={g} y={860} n={70} escala={0.7} cor={AMARELO} agita={0.6} semente="n4c" /><Multidao t={g} y={950} n={56} cor={AMARELO} agita={0.8} semente="n4d" bandeiras={3} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={sp} linha1="10 de abril de 1984" linha2="Candelária, Rio · cerca de 1 milhão" />
      <Data t={g} em={sp} ate={mai} linha1="16 de abril de 1984" linha2="Anhangabaú, São Paulo · mais de 1 milhão" />
      <Grande g={g} em={mai} ate={de + dur + 1} texto="As maiores manifestações da história do Brasil" sub="até então" y={180} tam={60} />
    </AbsoluteFill>
  );
};
export const N5Votacao: Cena = ({ de, dur }) => {
  const g = useG(de), mai = w("a emenda tem a maioria", de - 2), fal = w("faltam vinte e dois votos", de - 2), cem = w("e mais de cem deputados", de - 2);
  return (
    <AbsoluteFill>
      {g < mai ? (
        <Palco {...mov(g, de, mai - de, [960, 600, 1.05], [960, 600, 1.15])}><Brasilia t={g} hora="noite" tropas={1} /></Palco>
      ) : (
        <Palco {...mov(g, mai, de + dur - mai, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} deputados={g > cem ? 0.6 : 1} /><Escuro k={0.3} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={mai} linha1="25 de abril de 1984" linha2="Brasília cercada · TV e rádio proibidas de transmitir ao vivo" />
      <Numero t={g} em={mai} ate={fal} valor={298} rotulo="votos a favor · precisava de 2/3 (320)" x={960} y={360} tam={160} />
      <Numero t={g} em={fal} ate={cem} valor={22} rotulo="votos faltaram" x={960} y={360} tam={190} cor="#e8a090" />
      <Numero t={g} em={cem} ate={de + dur + 1} valor={113} rotulo="deputados não apareceram" x={960} y={360} tam={190} />
    </AbsoluteFill>
  );
};
export const N6Tancredo: Cena = ({ de, dur }) => {
  const g = useG(de), cand = w("o candidato e um politico mineiro", de - 2), vic = w("para o vice uma surpresa", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.15])}><Plenario t={g} />
        <g opacity={entre(g, cand, cand + 0.5)}><P id="tancredo" x={760} y={1050} s={1.1} piscar={pisca(g)} /></g><g opacity={entre(g, vic, vic + 0.5)}><P id="sarney" x={1200} y={1050} s={1.05} piscar={pisca(g, 2)} virado /></g></Palco>
      <Frase t={g} em={de + 0.3} ate={cand} texto="De novo, eleição indireta: um colégio eleitoral." tam={50} />
      <Rotulo t={g} em={cand} ate={vic} nome="Tancredo Neves" sub="74 anos · ex-primeiro-ministro de Jango" lado="esq" />
      <Rotulo t={g} em={vic} ate={de + dur + 1} nome="José Sarney (vice)" sub="Até pouco antes, presidia o partido da ditadura" lado="dir" />
    </AbsoluteFill>
  );
};
export const N7Vence: Cena = ({ de, dur }) => {
  const g = useG(de), civ = w("depois de vinte e um anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.2])}><Brasilia t={g} hora="tarde" povo={1} /><Multidao t={g} y={950} n={56} cor={AMARELO} agita={0.9} semente="n7" bandeiras={3} /></Palco>
      <Data t={g} em={de + 0.3} ate={civ} linha1="15 de janeiro de 1985" linha2="Tancredo vence no colégio eleitoral" />
      <Grande g={g} em={civ} ate={de + dur + 1} texto="Depois de 21 anos, um civil." y={180} tam={80} />
    </AbsoluteFill>
  );
};
export const N8Hospital: Cena = ({ de, dur }) => {
  const g = useG(de), mor = w("em vinte e um de abril", de - 2), sar = w("quem governa e sarney", de - 2);
  return (
    <AbsoluteFill>
      {g < sar ? (
        <Palco {...mov(g, de, sar - de, [960, 600, 1.05], [960, 640, 1.18])}><Predio t={g} hora="noite" nome="HOSPITAL" /><Multidao t={g} y={950} n={50} semente="n8" /><Velas t={g} /></Palco>
      ) : (
        <Palco {...mov(g, sar, de + dur - sar, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} hora="dia" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.2} /><P id="sarney" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      )}
      <ListaG g={g} itens={[[de + 0.3, "Véspera da posse: levado ao hospital"], [w("faz sete cirurgias", de - 2), "Sete cirurgias"], [w("o pais inteiro reza", de - 2), "O país reza na porta"]]} ate={mor} x={110} y={170} tam={48} claro={false} />
      <Data t={g} em={mor} ate={sar} linha1="21 de abril de 1985" linha2="Dia de Tiradentes" />
      <Grande g={g} em={w("sem tomar posse", mor)} ate={sar} texto="Morre sem tomar posse." y={180} tam={80} />
      <Rotulo t={g} em={sar} ate={de + dur + 1} nome="José Sarney" sub="Presidente, 1985–1990" lado="esq" />
    </AbsoluteFill>
  );
};

// ───────────── A Constituição ─────────────
export const O1Cruzado: Cena = ({ de, dur }) => {
  const g = useG(de), fev = w("em fevereiro de mil novecentos e oitenta e seis", de - 2), fis = w("gente comum vira fiscal", de - 2), som = w("mas os produtos comecam", de - 2), vol = w("a inflacao volta", som);
  return (
    <AbsoluteFill>
      {g < fis ? (
        <Palco {...mov(g, de, fis - de, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} hora="dia" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.25} /><P id="sarney" x={1150} y={1050} s={1.15} piscar={pisca(g)} fala={g > fev ? boca2(g) : 0} /></Palco>
      ) : (
        <Palco {...mov(g, fis, de + dur - fis, [960, 620, 1.05], [960, 620, 1.18])}><Predio t={g} hora="dia" nome="SUPERMERCADO" fechado={entre(g, som, som + 1)} />
          {[0, 1, 2].map((i) => <P key={i} id={(["eleitor89", "cidadao50", "povo80M"] as const)[i]} x={560 + i * 400} y={1050} s={0.95} chapeu={undefined} piscar={pisca(g, i)} gesto={g < som ? 0.6 : 0} />)}
          <Cartaz x={960} y={330} w={640} h={180} titulo="FISCAL DO SARNEY" k={entre(g, fis + 0.5, fis + 1) * (1 - entre(g, som, som + 0.5))} rot={-2} /></Palco>
      )}
      <Numero t={g} em={de + 0.4} ate={fev} valor={200} prefixo="+" sufixo="%" rotulo="inflação ao ano, 1985" x={560} y={330} tam={130} />
      <Conceito t={g} em={fev} ate={fis} rotulo="Fevereiro de 1986" titulo="Plano Cruzado" texto="Nova moeda e todos os preços congelados" lado="esq" />
      <ListaG g={g} itens={[[som, "Produtos somem das prateleiras"], [w("logo depois da eleicao", som), "O plano desmorona"], [vol, "A inflação volta, ainda maior"]]} ate={de + dur + 1} x={110} y={170} tam={46} claro={false} />
    </AbsoluteFill>
  );
};
export const O2Muda: Cena = ({ de, dur }) => {
  const g = useG(de), ana = w("os analfabetos ganham", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.05])}><Pergaminho /></Palco>
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="Mesmo assim, o país muda." y={170} tam={76} cor="#2a2118" />
      <ListaG g={g} itens={[[ana, "Analfabetos votam (1985)"], [w("os partidos proibidos", ana), "Partidos proibidos voltam"], [w("a censura acaba", ana), "A censura acaba"]]} ate={de + dur + 1} x={420} y={380} tam={64} />
    </AbsoluteFill>
  );
};
export const O3Constituinte: Cena = ({ de, dur }) => {
  const g = useG(de), qui = w("quinhentos e cinquenta e nove", de - 2), pop = w("e pela primeira vez a populacao", de - 2), ass = w("mais de cem emendas populares", de - 2), ind = w("indigenas trabalhadores rurais", de - 2);
  return (
    <AbsoluteFill>
      {g < ind ? (
        <Palco {...mov(g, de, ind - de, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} /></Palco>
      ) : (
        <Palco {...mov(g, ind, de + dur - ind, [960, 620, 1.05], [960, 620, 1.15])}><Salao t={g} trono={false} cor="#d8d0c0" />
          {(["indigena88", "migrante", "povo80M", "metalurgico", "povo80N"] as const).map((id, i) => <P key={i} id={id} x={300 + i * 330} y={1050} s={0.95} chapeuBR={id === "migrante" ? "abas" : undefined} piscar={pisca(g, i)} gesto={0.3 + 0.3 * Math.sin(g + i)} />)}</Palco>
      )}
      <Data t={g} em={de + 0.3} ate={qui} linha1="1º de fevereiro de 1987" linha2="Assembleia Nacional Constituinte" />
      <Numero t={g} em={qui} ate={pop} valor={559} rotulo="deputados e senadores eleitos" x={960} y={330} tam={160} />
      <Numero t={g} em={ass} ate={ind} valor={12} prefixo="+" sufixo=" milhões" rotulo="de assinaturas em mais de 100 emendas populares" x={960} y={330} tam={150} />
      <Frase t={g} em={pop} ate={ass} texto="Pela primeira vez, a população pode mandar propostas." tam={52} />
      <ListaG g={g} itens={[[ind, "Indígenas"], [w("trabalhadores rurais", ind), "Trabalhadores rurais"], [w("mulheres", ind), "Mulheres"], [w("pessoas com deficiencia", ind), "Pessoas com deficiência"], [w("movimento negro", ind), "Movimento negro"]]} ate={de + dur + 1} x={110} y={150} tam={44} claro={false} />
    </AbsoluteFill>
  );
};
export const O4Ulysses: Cena = ({ de, dur }) => {
  const g = useG(de), lev = w("levanta o livro", de - 2), cid = w("ele a chama de", de - 2), odi = w("e diz que tem odio", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 600, 1.2])}><Plenario t={g} /><P id="ulysses" x={960} y={1050} s={1.15} piscar={pisca(g)} gesto={entre(g, lev, lev + 0.8)} fala={g > cid ? boca2(g) : 0} />
        <g opacity={entre(g, lev, lev + 0.5)}><Livro x={1180} y={600 - 140 * entre(g, lev, lev + 0.8)} s={0.6} titulo="CONSTITUIÇÃO" sub="1988" /></g></Palco>
      <Data t={g} em={de + 0.3} ate={lev} linha1="5 de outubro de 1988" linha2="Promulgação da Constituição" />
      <Rotulo t={g} em={w("ulysses guimaraes", de - 2)} ate={cid} nome="Ulysses Guimarães" sub="Presidente da Constituinte, 72 anos" lado="esq" />
      <Grande g={g} em={cid} ate={odi} texto="“Constituição Cidadã”" y={180} tam={92} />
      <Frase t={g} em={odi} ate={de + dur + 1} texto="Ódio e nojo à ditadura." tam={60} />
    </AbsoluteFill>
  );
};
export const O5Direitos: Cena = ({ de, dur }) => {
  const g = useG(de), d = de - 2;
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.06])}><Pergaminho /><Livro x={1500} y={600} s={1.1} titulo="CONSTITUIÇÃO" sub="1988" rot={4} /></Palco>
      <ListaG g={g} itens={[
        [w("o presidente sera eleito", d), "Presidente pelo voto direto"],
        [w("jovens de dezesseis anos", d), "Voto aos 16 anos e dos analfabetos"],
        [w("tortura passa a ser", d), "Tortura: crime inafiançável"],
        [w("racismo tambem", d), "Racismo: crime inafiançável"],
        [w("cria um sistema unico", d), "Sistema Único de Saúde (SUS)"],
        [w("garante aos povos indigenas", d), "Terras indígenas garantidas"],
        [w("proibe a censura", d), "Censura proibida"],
      ]} ate={de + dur + 1} x={110} y={140} tam={50} />
    </AbsoluteFill>
  );
};
export const O6Urnas: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Predio t={g} nome="SEÇÃO ELEITORAL" /><Urna x={960} y={960} s={1.3} /><P id="eleitor89" x={700} y={1050} s={1.05} piscar={pisca(g)} gesto={0.4} /><P id="povo80N" x={1260} y={1050} s={1} cor="#d8d0bc" piscar={pisca(g, 2)} virado /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1989" linha2="Primeira eleição direta para presidente em 29 anos" />
    </AbsoluteFill>
  );
};

// ───────────── EPÍLOGO ─────────────
export const Q1Epilogo: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.04 + 0.06 * entre(g, de, de + dur)}><Anhangabau t={g} hora="tarde" /><Multidao t={g} y={950} n={60} cor={AMARELO} semente="q1" /></Palco>
      <Escuro k={0.6} />
      <TituloCapitulo t={g - de} numero="EPÍLOGO" titulo="Onde estava o povo?" ate={dur - 0.2} />
    </AbsoluteFill>
  );
};
export const Q2Tres: Cena = ({ de, dur }) => {
  const g = useG(de), d = de - 1;
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.04])}><Pergaminho /></Palco>
      <Frase t={g} em={de + 0.3} ate={w("na primeira", d)} texto="Três partes, a mesma pergunta." tam={56} />
      {g > w("na primeira", d) - 0.3 && <LinhaTempo g={g} marcos={[
        { ano: "Parte 1", rotulo: "Um território tomado", em: w("na primeira", d) },
        { ano: "1822", rotulo: "Independência de um príncipe", em: w("e uma independencia", d) },
        { ano: "Parte 2", rotulo: "Um império cai numa manhã", em: w("na segunda", d) },
        { ano: "1889", rotulo: "República de generais", em: w("uma republica feita", d) },
        { ano: "Parte 3", rotulo: "Golpe, ditadura, eleição indireta", em: w("e nesta terceira", d) },
      ]} />}
    </AbsoluteFill>
  );
};
export const Q3Outra: Cena = ({ de, dur }) => {
  const g = useG(de), d = de - 1, pet = w("viu multidoes nas ruas", d), est = w("viu os estudantes", d), ama = w("viu mais de um milhao", d), ass = w("e doze milhoes", d), pri = w("pela primeira vez nesta historia", d);
  const fundo = g < est ? <Rua t={g} ano={1930} hora="dia" /> : g < ama ? <Catedral t={g} dentro /> : g < ass ? <Anhangabau t={g} /> : <Plenario t={g} />;
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}>{fundo}<Multidao t={g} y={950} n={56} agita={0.6} cor={g > ama && g < ass ? AMARELO : undefined} semente={"q3" + (g < est ? 1 : g < ama ? 2 : 3)} /></Palco>
      <Grande g={g} em={de + 0.2} ate={pet} texto="Mas a gente também viu outra coisa." y={180} tam={70} />
      <ListaG g={g} itens={[[pet, "1953–54: o petróleo e Vargas"], [est, "1968: os estudantes"], [w("as greves do abc", est), "1978: as greves do ABC"], [w("o culto na catedral", est), "1975: o culto na Sé"], [ama, "1984: as Diretas Já"], [ass, "1987: 12 milhões de assinaturas"]]} ate={pri} x={110} y={180} tam={46} claro={false} />
      <Grande g={g} em={pri} ate={de + dur + 1} texto="A maior mudança não foi decidida só lá em cima." y={180} tam={60} />
    </AbsoluteFill>
  );
};
export const Q4Milhoes: Cena = ({ de, dur }) => {
  const g = useG(de), d = de - 1, pov = w("em mil novecentos e oitenta e oito quem entrou", d), nao = w("nao por um homem", d);
  return (
    <AbsoluteFill>
      {g < pov ? (
        <Palco {...mov(g, de, pov - de, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho /><Documento x={960} y={130} titulo="Carta-testamento" t={10} linhas={10} larg={640} alt={760} rot={-1} /></Palco>
      ) : (
        <Palco {...mov(g, pov, de + dur - pov, [960, 620, 1.05], [960, 660, 1.25])}><Anhangabau t={g} hora="tarde" /><Multidao t={g} y={860} n={70} escala={0.7} cor={AMARELO} semente="q4" /><Multidao t={g} y={950} n={56} cor={AMARELO} agita={0.6} semente="q4b" bandeiras={3} /></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={pov} texto="Vargas saiu da vida para entrar na história." tam={56} />
      <Grande g={g} em={pov} ate={nao} texto="Em 1988, quem entrou na história foi o povo." y={180} tam={64} />
      <Grande g={g} em={nao} ate={de + dur + 1} texto="Não por um homem. Por milhões." y={180} tam={80} />
    </AbsoluteFill>
  );
};
export const Q5Vota: Cena = ({ de, dur }) => {
  const g = useG(de), d = de - 1, mas = w("mas desde entao", d);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.15])}><Predio t={g} nome="SEÇÃO ELEITORAL" /><Urna x={960} y={960} s={1.3} /><P id="eleitor89" x={700} y={1050} s={1.05} piscar={pisca(g)} gesto={entre(g, mas, mas + 1)} /></Palco>
      <ListaG g={g} itens={[[w("nao resolveu tudo", d), "Não resolveu tudo"], [w("a desigualdade continuou", d), "A desigualdade continuou"], [w("a inflacao ainda ia durar", d), "A inflação ainda durou anos"]]} ate={mas} x={110} y={170} tam={50} claro={false} />
      <Grande g={g} em={mas} ate={de + dur + 1} texto="Quem escolhe o presidente é quem vota." y={180} tam={70} />
    </AbsoluteFill>
  );
};
export const Q6Fim: Cena = ({ de, dur }) => {
  const g = useG(de), d = de - 1, obr = w("se voce assistiu", d);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.06])}><Brasilia t={g} hora="tarde" /></Palco>
      <Escuro k={0.55} />
      <Grande g={g} em={de + 0.2} ate={obr} texto="Fim da série História do Brasil" sub="Do primeiro povo à Constituição de 1988" y={400} tam={80} />
      <Grande g={g} em={obr} ate={de + dur + 1} texto="Obrigado por vir junto até o fim." y={440} tam={80} cor="#e8c870" />
    </AbsoluteFill>
  );
};
export const Q7Comenta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.04])}><Pergaminho escuro /></Palco>
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="Qual parte mais te surpreendeu?" sub="Conta nos comentários" y={420} tam={84} />
    </AbsoluteFill>
  );
};
export const Q8Inscreva: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.06])}><Anhangabau t={g} hora="noite" /></Palco>
      <Escuro k={0.55} />
      <Grande g={g} em={de + 0.3} ate={de + dur + 2} texto="Inscreva-se" sub="Ainda tem muita história para contar" y={420} tam={110} cor="#e8c870" />
    </AbsoluteFill>
  );
};
export { FabricaSP, Estadio, Aeroporto, Tanque, Jornal, SalaTV, Petroleo, Porao, VERMELHO, SERIF, PAPEL, H, MapaBR, pinta, PinoL, Sepia };
