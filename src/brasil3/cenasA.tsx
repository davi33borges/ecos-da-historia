// Abertura (o tiro no Catete) e Capítulo 1 (A volta do velho).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, pisca, boca2, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, VERMELHO, entre, W, H,
  Palco, viagem, MapaBR, pinta, PinoL, NomeL, P, Cap, Cartaz, Digitado, LinhaTempo, Sepia,
} from "./base";
import {
  QuartoCatete, Predio, Rua, Salao, Pergaminho, Ceu, Nuvens, Multidao, Tanque, Documento, Mesa, Chamas, Fumaca, Urna, Livro, Jornal, Radio,
  Palanque, Fabrica, Petroleo, Redacao, Carro, Copacabana, Catedral, BandeiraRep, Arvore,
} from "./cenarios";

export const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));
const Clarao: React.FC<{ g: number; em: number }> = ({ g, em }) => {
  const k = g < em ? 0 : Math.max(0, 1 - (g - em) / 0.5);
  return k > 0 ? <AbsoluteFill style={{ background: "#fff8e8", opacity: k }} /> : null;
};
/** Pampa de São Borja: campo aberto, cerca e casa da estância. */
export const Estancia: React.FC<{ t: number; hora?: "dia" | "tarde" | "noite" | "cinza" | "aurora" }> = ({ t, hora = "tarde" }) => (
  <g>
    <Ceu id={"est" + hora} hora={hora} /><Nuvens t={t} n={4} />
    <path d={`M-200 700 Q500 640 1000 690 T${W + 200} 680 L${W + 200} ${H + 200} L-200 ${H + 200}Z`} fill="#8a9a5a" />
    <path d={`M-200 800 Q700 760 ${W + 200} 790 L${W + 200} ${H + 200} L-200 ${H + 200}Z`} fill="#7a8a4a" />
    <g transform="translate(1450 700)"><rect x="-170" y="-120" width="340" height="120" fill="#ece2cc" /><path d="M-200 -120 L0 -210 L200 -120Z" fill="#9a4a2a" /><rect x="-30" y="-70" width="60" height="70" fill="#4a3020" />
      <rect x="-130" y="-90" width="50" height="40" fill="#5a6a7a" /><rect x="80" y="-90" width="50" height="40" fill="#5a6a7a" /></g>
    {Array.from({ length: 14 }, (_, i) => <g key={i}><rect x={-100 + i * 160} y="800" width="10" height="90" fill="#5a4030" /></g>)}
    <path d="M-100 820 L2100 820 M-100 850 L2100 850" stroke="#5a4030" strokeWidth="4" />
    <Arvore x={300} y={760} s={1.2} />
  </g>
);

// ───────────── ABERTURA ─────────────
export const A1Catete: Cena = ({ de, dur }) => {
  const g = useG(de), oito = w("pouco depois das oito", de - 1);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.15])}><Predio t={g} hora="aurora" nome="PALÁCIO DO CATETE" /></Palco>
      <Data t={g} em={de + 0.4} ate={de + dur + 1} linha1="24 de agosto de 1954" linha2="Rio de Janeiro" />
      <Grande g={g} em={oito} ate={de + dur + 1} texto="8h30 da manhã" y={880} tam={64} />
    </AbsoluteFill>
  );
};
export const A2Quarto: Cena = ({ de, dur }) => {
  const g = useG(de), fora = w("la fora os jornais", de - 2), gen = w("os generais tambem", de - 2);
  return (
    <AbsoluteFill>
      {g < fora ? (
        <Palco {...mov(g, de, fora - de, [960, 600, 1.05], [900, 620, 1.2])}><QuartoCatete t={g} carta={0} /><P id="vargas50" x={760} y={1050} s={1.15} cor="#dcdcec" calca="#dcdcec" gravata={undefined} charuto={false} piscar={pisca(g)} cabeca={-6} /></Palco>
      ) : (
        <Palco {...mov(g, fora, de + dur - fora, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho />
          <Jornal x={620} y={520} manchete={"RENÚNCIA\nJÁ!"} sub="Oposição exige a saída do presidente" nome="TRIBUNA DA IMPRENSA" k={entre(g, fora, fora + 0.6)} rot={-4} />
          <Jornal x={1320} y={560} manchete={"GENERAIS\nPEDEM SAÍDA"} sub="Manifesto militar" nome="O GLOBO" k={entre(g, gen, gen + 0.6)} rot={3} /></Palco>
      )}
      <Rotulo t={g} em={w("um homem de setenta e um anos", de - 2)} ate={fora} nome="Terceiro andar" sub="Um homem de 71 anos, de pijama" lado="dir" />
    </AbsoluteFill>
  );
};
export const A3Reuniao: Cena = ({ de, dur }) => {
  const g = useG(de), dito = w("ele tinha dito que so sairia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.18])}><Salao t={g} trono={false} cor="#6a5a48" /><Escuro k={0.35} />
        <P id="general" x={560} y={1050} s={1} piscar={pisca(g, 1)} virado /><P id="vargas50" x={960} y={1050} s={1.1} piscar={pisca(g)} fala={g > dito ? boca2(g) : 0} gesto={g > dito ? 0.4 : 0} />
        <P id="dutra" x={1380} y={1050} s={1} chapeu={undefined} piscar={pisca(g, 2)} /><Mesa x={960} y={1000} larg={1100} /></Palco>
      <Data t={g} em={de + 0.3} ate={dito} linha1="Madrugada" linha2="Reunião de ministros no Catete" lado="esq" />
      <Frase t={g} em={dito} ate={de + dur + 1} texto="“Só saio daqui morto.”" tam={64} />
    </AbsoluteFill>
  );
};
export const A4Tiro: Cena = ({ de, dur }) => {
  const g = useG(de), tiro = w("um tiro", de - 1), ent = w("quando entram no quarto", de - 1), mesa = w("em cima da mesa", de - 1);
  return (
    <AbsoluteFill>
      {g < ent ? <AbsoluteFill style={{ background: "#000" }} /> : (
        <Palco {...mov(g, ent, de + dur - ent, [960, 620, 1.05], [1100, 700, 1.6])}><QuartoCatete t={g} escuro={0.25} carta={1} /></Palco>
      )}
      <Clarao g={g} em={tiro + 0.1} />
      <Grande g={g} em={tiro + 0.2} ate={ent} texto="Um tiro." y={540} tam={120} />
      <Rotulo t={g} em={mesa} ate={de + dur + 1} nome="Em cima da mesa" sub="Uma carta" lado="esq" />
    </AbsoluteFill>
  );
};
export const A5Carta: Cena = ({ de, dur }) => {
  const g = useG(de), saio = w("saio da vida", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho /><Documento x={960} y={130} titulo="Carta-testamento" t={g - de} linhas={10} larg={640} alt={760} rot={-1} /></Palco>
      <Escuro k={0.3 * entre(g, saio - 0.5, saio)} />
      <Digitado g={g} em={saio} ate={de + dur + 0.5} texto="“Saio da vida para entrar na história.”" y={540} tam={68} />
    </AbsoluteFill>
  );
};
export const A6Vargas: Cena = ({ de, dur }) => {
  const g = useG(de), q = w("ele tinha governado", de - 2), oito = w("oito deles como ditador", de - 2), der = w("tinha sido derrubado", de - 2), volt = w("e tinha voltado ao poder", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.2], [960, 620, 1.05])}><Predio t={g} hora="dia" nome="PALÁCIO DO CATETE" /><Escuro k={0.25} /><P id="vargas50" x={1300} y={1050} s={1.25} piscar={pisca(g)} gesto={0.2} /></Palco>
      <Rotulo t={g} em={de + 0.2} ate={de + dur + 1} nome="Getúlio Vargas" sub="1882–1954" lado="esq" />
      <ListaG g={g} itens={[[q, "15 anos seguidos no poder"], [oito, "8 deles como ditador"], [der, "Derrubado em 1945"], [volt, "Voltou eleito pelo povo"]]} ate={de + dur + 1} x={110} y={330} tam={50} claro={false} />
    </AbsoluteFill>
  );
};
export const A7Ruas: Cena = ({ de, dur }) => {
  const g = useG(de), cho = w("choram quebram", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.2])}><Rua t={g} ano={1930} hora="dia" fogo={entre(g, cho, cho + 2)} />
        <Multidao t={g} y={880} n={46} agita={0.6} semente="a7" /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="24 de agosto de 1954" linha2="Multidões nas ruas" lado="esq" />
    </AbsoluteFill>
  );
};
export const A8Adiado: Cena = ({ de, dur }) => {
  const g = useG(de), adi = w("e adiado por dez anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.15])}><Ceu id="a8" hora="cinza" /><rect x="-200" y="760" width={W + 400} height="600" fill="#6a6a62" />
        <Tanque x={700} y={900} s={1.1} t={g} /><Tanque x={1350} y={920} s={1.0} t={g} virado /></Palco>
      <Frase t={g} em={de + 0.3} ate={adi} texto="E um golpe que parecia certo…" tam={58} />
      <Grande g={g} em={adi} ate={de + dur + 1} texto="Adiado por dez anos." y={170} tam={92} />
    </AbsoluteFill>
  );
};
export const A9Titulo: Cena = ({ de, dur }) => {
  const g = useG(de), ter = w("a terceira e ultima parte", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Brasilia1988 t={g} /></Palco>
      <Escuro k={0.45} />
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="Da volta de Vargas à Constituição" sub="História do Brasil" y={420} tam={92} />
      <Grande g={g} em={ter} ate={de + dur + 1} texto="Parte 3 de 3" y={760} tam={60} cor="#e8c870" />
    </AbsoluteFill>
  );
};
import { Brasilia } from "./cenarios";
const Brasilia1988: React.FC<{ t: number }> = ({ t }) => <Brasilia t={t} hora="tarde" />;

export const A10Linha: Cena = ({ de, dur }) => {
  const g = useG(de), ag = w("agora a gente vai atravessar", de - 2);
  const m = (s: string) => w(s, ag - 1);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.04])}><Pergaminho /></Palco>
      <Frase t={g} em={de + 0.3} ate={ag} texto="A Parte 2 terminou em 1945, com Vargas deposto." tam={54} />
      {g > ag - 0.3 && <LinhaTempo g={g} marcos={[
        { ano: "1954", rotulo: "O tiro", em: m("a volta de vargas") },
        { ano: "1960", rotulo: "Brasília", em: m("uma capital construida") },
        { ano: "1961", rotulo: "Renúncia", em: m("um presidente que renuncia") },
        { ano: "1964", rotulo: "O golpe", em: m("o golpe de mil novecentos e sessenta e quatro") },
        { ano: "1968", rotulo: "AI-5", em: m("vinte e um anos de ditadura") },
        { ano: "1984", rotulo: "Diretas Já", em: m("as maiores manifestacoes") },
        { ano: "1988", rotulo: "Constituição", em: m("e a constituicao de mil novecentos e oitenta e oito") },
      ]} />}
    </AbsoluteFill>
  );
};
export const A11Povo: Cena = ({ de, dur }) => {
  const g = useG(de), onde = w("onde estava o povo", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.2])}><Ceu id="a11" hora="tarde" /><rect x="-200" y="760" width={W + 400} height="600" fill="#8a7a62" /><Multidao t={g} y={900} n={60} agita={0.3} semente="a11" /></Palco>
      <Escuro k={0.3} />
      <Grande g={g} em={onde} ate={de + dur + 1} texto="Onde estava o povo?" y={420} tam={110} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 1: A volta do velho ─────────────
export const B1Cap1: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="UM" titulo="A volta do velho" fundo={<Estancia t={g} />} />; };
export const B2SaoBorja: Cena = ({ de, dur }) => {
  const g = useG(de), faz = w("ele vai para a fazenda", de - 2);
  return (
    <AbsoluteFill>
      {g < faz + 2.5 ? (
        <MapaBR lon={-52} lat={-26} z={6} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="rio" em={de + 0.5} nome="Rio de Janeiro" sub="Deposto em 29/10/1945" />
          <PinoL z={zz} g={g} l="saoBorja" em={faz} nome="São Borja (RS)" sub="A fazenda de Vargas" lado={-1} />
        </>} />
      ) : (
        <Palco {...mov(g, faz + 2.5, de + dur - faz - 2.5, [960, 620, 1.05], [960, 620, 1.15])}><Estancia t={g} /><P id="vargas50" x={800} y={1050} s={1.1} cor="#c8b896" calca="#6a5a44" gravata={undefined} piscar={pisca(g)} charuto /></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={faz} texto="Vargas foi deposto, mas não foi preso." tam={52} />
    </AbsoluteFill>
  );
};
export const B3Dutra: Cena = ({ de, dur }) => {
  const g = useG(de), gen = w("o general eurico gaspar dutra", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.15])}><Salao t={g} trono={false} cor="#d8ccb0" />
        <Urna x={500} y={960} s={1.1} /><g opacity={entre(g, gen - 0.3, gen + 0.4)}><P id="dutra" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></g></Palco>
      <Data t={g} em={de + 0.3} ate={gen} linha1="Dezembro de 1945" linha2="Eleição para presidente" />
      <Rotulo t={g} em={gen} ate={de + dur + 1} nome="Eurico Gaspar Dutra" sub="Apoiado por Vargas · ex-ministro da Guerra" lado="dir" />
    </AbsoluteFill>
  );
};
export const B4Cassinos: Cena = ({ de, dur }) => {
  const g = useG(de), fec = w("e fecha todos os cassinos", de - 2), noite = w("da noite para o dia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.18])}><Salao t={g} trono={false} cor="#3a2a3a" /><Escuro k={0.25 + 0.3 * entre(g, fec, fec + 1)} />
        {["cidadao50", "jornalista", "estudanteM", "cidadao50"].map((id, i) => <P key={i} id={id} x={360 + i * 400} y={1050} s={0.95} piscar={pisca(g, i)} cabeca={g > noite ? -8 : 0} />)}</Palco>
      <Frase t={g} em={de + 0.3} ate={fec} texto="Dutra proíbe os jogos de azar." tam={56} />
      <Carimbo g={g} em={fec} ate={de + dur + 1} texto="CASSINOS FECHADOS" x={960} y={300} tam={70} />
      <ListaG g={g} itens={[[noite + 0.6, "Músicos"], [noite + 1.1, "Dançarinas"], [noite + 1.6, "Garçons"]]} ate={de + dur + 1} x={1380} y={480} tam={50} claro={false} />
    </AbsoluteFill>
  );
};
export const B5Const46: Cena = ({ de, dur }) => {
  const g = useG(de), par = w("ha partidos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Livro x={620} y={560} s={1.4} titulo="CONSTITUIÇÃO" sub="1946" k={entre(g, de, de + 0.8)} rot={-4} /></Palco>
      <ListaG g={g} itens={[[par, "Partidos"], [w("eleicoes", par), "Eleições"], [w("imprensa livre", par), "Imprensa livre"]]} ate={de + dur + 1} x={1100} y={380} tam={60} />
    </AbsoluteFill>
  );
};
export const B6GuerraFria: Cena = ({ de, dur }) => {
  const g = useG(de), esc = w("e o brasil escolhe", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-60} lat={10} z={1.4} cor={pinta(g, { USA: ["#4a6a9a", de + 0.5], BRA: ["#d6c08e", de], CUB: ["#dccba6", de] })} filhos={(zz) => <>
        <NomeL z={zz} g={g} lon={-98} lat={39} em={de + 0.5} texto="EUA" tam={40} cor="#1a2a4a" />
        <NomeL z={zz} g={g} lon={-52} lat={-10} em={esc} texto="BRASIL" tam={40} cor="#1a2a4a" />
      </>} />
      <Conceito t={g} em={de + 0.4} ate={de + dur + 1} rotulo="1947–1991" titulo="Guerra Fria" texto="Estados Unidos × União Soviética" lado="dir" />
      <Grande g={g} em={esc} ate={de + dur + 1} texto="O Brasil escolhe o lado americano." y={950} tam={56} />
    </AbsoluteFill>
  );
};
export const B7PCB: Cena = ({ de, dur }) => {
  const g = useG(de), ile = w("e colocado na ilegalidade", de - 2), seg = w("no ano seguinte os deputados", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Documento x={600} y={150} titulo="Partido Comunista do Brasil" t={g - de} linhas={9} larg={600} alt={720} rot={-2} carimbo={g > ile ? "CASSADO" : undefined} /></Palco>
      <Numero t={g} em={de + 0.6} ate={ile} valor={10} prefixo="quase " sufixo="%" rotulo="dos votos em 1945" x={1400} y={400} tam={120} />
      <Data t={g} em={ile} ate={seg} linha1="1947" linha2="O PCB vai para a ilegalidade" />
      <Data t={g} em={seg} ate={de + dur + 1} linha1="1948" linha2="Os deputados perdem os mandatos" />
    </AbsoluteFill>
  );
};
export const B8Espera: Cena = ({ de, dur }) => (
  <AbsoluteFill>
    <Palco {...mov(useG(de), de, dur, [960, 620, 1.0], [860, 640, 1.2])}><Estancia t={useG(de)} hora="tarde" /><P id="vargas50" x={860} y={1050} s={1.1} cor="#c8b896" calca="#6a5a44" gravata={undefined} charuto piscar={pisca(useG(de))} /></Palco>
    <Grande g={useG(de)} em={de + 0.3} ate={de + dur + 1} texto="E Vargas espera." y={180} tam={86} />
  </AbsoluteFill>
);
export const B9Campanha: Cena = ({ de, dur }) => {
  const g = useG(de), via = w("viaja o pais inteiro", de - 2);
  return (
    <AbsoluteFill>
      {g < via ? (
        <MapaBR lon={-47} lat={-15} z={2.6} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          {(["saoBorja", "portoAlegre", "saoPaulo", "rio", "beloHorizonte", "salvador", "recife"] as const).map((l, i) => <PinoL key={l} z={zz} g={g} l={l} em={de + 0.3 + i * 0.25} nome="" />)}
        </>} />
      ) : (
        <Palco {...mov(g, via, de + dur - via, [960, 600, 1.05], [960, 620, 1.18])}><Palanque t={g} faixa="GETÚLIO 1950" fundo={<Multidao t={g} y={950} n={50} agita={0.5} semente="b9" />} orador={<><P id="vargas50" x={960} y={860} s={0.78} piscar={pisca(g)} gesto={0.6 + 0.3 * Math.sin(g * 2)} fala={boca2(g)} /></>} />
          </Palco>
      )}
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1950" linha2="Vargas, 67 anos, candidato" lado="esq" />
    </AbsoluteFill>
  );
};
export const B10Ganha: Cena = ({ de, dur }) => {
  const g = useG(de), dit = w("o ditador deposto", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Predio t={g} hora="dia" nome="PALÁCIO DO CATETE" /><Escuro k={0.2} /><Urna x={500} y={950} s={1} /></Palco>
      <Numero t={g} em={de + 0.3} ate={dit} valor={48.7} sufixo="%" rotulo="dos votos" x={1300} y={380} tam={150} />
      <Grande g={g} em={dit} ate={de + dur + 1} texto="O ditador deposto volta eleito." y={200} tam={72} />
    </AbsoluteFill>
  );
};
export const B11Bandeira: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Fabrica t={g} /></Palco>
      <Grande g={g} em={de + 0.5} ate={de + dur + 1} texto="Desenvolvimento nacional" y={180} tam={80} />
    </AbsoluteFill>
  );
};
export const B12Petroleo: Cena = ({ de, dur }) => {
  const g = useG(de), lema = w("o petroleo e nosso", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.18])}><Rua t={g} ano={1930} hora="dia" /><Multidao t={g} y={900} n={44} agita={0.6} semente="b12" bandeiras={2} />
        <Cartaz x={960} y={420} w={900} h={260} titulo="O PETRÓLEO É NOSSO!" k={entre(g, lema, lema + 0.6)} rot={-2} /></Palco>
    </AbsoluteFill>
  );
};
export const B13Petrobras: Cena = ({ de, dur }) => {
  const g = useG(de), mon = w("com o monopolio", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 600, 1.15])}><Petroleo t={g} jorro={entre(g, de + 1, de + 3)} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="3 de outubro de 1953" linha2="Vargas cria a Petrobras" />
      <Rotulo t={g} em={mon} ate={de + dur + 1} nome="Petrobras" sub="Monopólio estatal do petróleo" lado="esq" />
    </AbsoluteFill>
  );
};
export const B14Salario: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.12])}><Fabrica t={g} /><Escuro k={0.4} /></Palco>
      <Numero t={g} em={de + 0.4} ate={de + dur + 1} valor={100} prefixo="+" sufixo="%" rotulo="salário mínimo, maio de 1954" x={960} y={420} tam={170} />
    </AbsoluteFill>
  );
};
export const B15Lacerda: Cena = ({ de, dur }) => {
  const g = useG(de), car = w("carlos lacerda jornalista", de - 2), tod = w("todos os dias no jornal", de - 2);
  return (
    <AbsoluteFill>
      {g < tod ? (
        <Palco {...mov(g, de, tod - de, [960, 620, 1.05], [960, 620, 1.15])}><Redacao t={g} /><g opacity={entre(g, car - 0.5, car + 0.3)}><P id="lacerda" x={1100} y={1050} s={1.15} piscar={pisca(g)} gesto={0.5} fala={boca2(g)} /></g></Palco>
      ) : (
        <Palco {...mov(g, tod, de + dur - tod, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho />
          <Jornal x={640} y={520} manchete={"MAR DE\nCORRUPÇÃO"} sub="Lacerda acusa o governo" nome="TRIBUNA DA IMPRENSA" k={entre(g, tod, tod + 0.6)} rot={-3} />
          <Radio x={1380} y={620} s={1.4} t={g} /></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={car} texto="Para os adversários, tudo isso é demagogia." tam={52} />
      <Rotulo t={g} em={car} ate={tod} nome="Carlos Lacerda" sub="Jornalista e orador, inimigo de Vargas" lado="esq" />
    </AbsoluteFill>
  );
};
export const B16Escutam: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}><Salao t={g} trono={false} cor="#5a5a4a" /><Escuro k={0.35} /><Radio x={960} y={760} s={1.2} t={g} />
        <P id="general" x={600} y={1050} s={1} piscar={pisca(g)} /><P id="general" x={1320} y={1050} s={1} piscar={pisca(g, 2)} virado /></Palco>
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="Os militares escutam." y={180} tam={80} />
    </AbsoluteFill>
  );
};

// ───────────── O atentado da Rua Tonelero ─────────────
export const C1Tonelero: Cena = ({ de, dur }) => {
  const g = useG(de), cheg = w("carlos lacerda chega em casa", de - 2), vaz = w("rubens vaz", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.2])}><Rua t={g} ano={1930} hora="noite" />
        <Carro x={-300 + 1200 * entre(g, cheg - 0.5, cheg + 2)} y={980} s={1.1} t={g} cor="#2a2a30" />
        <g opacity={entre(g, vaz, vaz + 0.5)}><P id="lacerda" x={1100} y={1050} s={1} piscar={pisca(g)} /><P id="majorVaz" x={1350} y={1050} s={1} piscar={pisca(g, 2)} /></g></Palco>
      <Data t={g} em={de + 0.3} ate={vaz} linha1="5 de agosto de 1954" linha2="Madrugada · Rua Tonelero, Copacabana" />
      <Rotulo t={g} em={vaz} ate={de + dur + 1} nome="Major Rubens Vaz" sub="Aeronáutica · segurança de Lacerda" lado="dir" />
    </AbsoluteFill>
  );
};
export const C2Atira: Cena = ({ de, dur }) => {
  const g = useG(de), ati = w("e atira", de - 2), pe = w("lacerda leva um tiro no pe", de - 2), morre = w("o major vaz morre", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 660, 1.25])}><Rua t={g} ano={1930} hora="noite" /><Escuro k={0.3} />
        <P id="majorVaz" x={1200} y={1050} s={1} piscar={1} cabeca={g > morre ? 40 : 0} />
        <g opacity={1 - entre(g, pe, pe + 1)}><P id="pm" x={400} y={1050} s={1} cor="#1a1a1e" calca="#1a1a1e" chapeu90={undefined} virado /></g></Palco>
      <Clarao g={g} em={ati + 0.15} />
      <ListaG g={g} itens={[[pe, "Lacerda: um tiro no pé"], [morre, "Major Vaz: morto na calçada"]]} ate={de + dur + 1} x={110} y={170} tam={50} claro={false} />
    </AbsoluteFill>
  );
};
export const C3Galeao: Cena = ({ de, dur }) => {
  const g = useG(de), pis = w("e a pista leva", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Documento x={560} y={150} titulo="Inquérito da Aeronáutica" t={g - de} linhas={10} larg={600} alt={740} rot={-2} /></Palco>
      <Conceito t={g} em={de + 0.5} ate={pis} rotulo="Base do Galeão" titulo="“República do Galeão”" texto="A Aeronáutica investiga por conta própria" lado="dir" />
      <Grande g={g} em={pis} ate={de + dur + 1} texto="A pista leva ao palácio." y={880} tam={70} />
    </AbsoluteFill>
  );
};
export const C4Gregorio: Cena = ({ de, dur }) => {
  const g = useG(de), dec = w("um homem que protegia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.1], [960, 620, 1.0])}><Predio t={g} hora="noite" nome="PALÁCIO DO CATETE" /><Escuro k={0.3} /><P id="gregorio" x={1150} y={1050} s={1.2} piscar={pisca(g)} /></Palco>
      <Rotulo t={g} em={de + 0.4} ate={de + dur + 1} nome="Gregório Fortunato" sub="Chefe da guarda pessoal do presidente" lado="esq" />
      <Frase t={g} em={dec} ate={de + dur + 1} texto="Protegia Vargas havia décadas." tam={50} />
    </AbsoluteFill>
  );
};
export const C5SemProva: Cena = ({ de, dur }) => {
  const g = useG(de), arq = w("mas ao abrir os arquivos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.1])}><Pergaminho />
        <g opacity={entre(g, arq, arq + 0.6)}><Documento x={560} y={170} titulo="Arquivo de Gregório" t={g - arq} linhas={9} larg={520} alt={680} rot={-4} /><Documento x={1100} y={200} titulo="Negócios" t={g - arq - 0.4} linhas={8} larg={480} alt={640} rot={5} carimbo="SUSPEITO" /></g></Palco>
      <Frase t={g} em={de + 0.3} ate={arq} texto="Não há prova de que Vargas soubesse do plano." tam={56} />
    </AbsoluteFill>
  );
};
export const C6Lama: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [900, 600, 1.3])}><QuartoCatete t={g} carta={0} escuro={0.3} /><P id="vargas50" x={900} y={1050} s={1.15} piscar={pisca(g)} cabeca={-10} /></Palco>
      <Grande g={g} em={de + 0.8} ate={de + dur + 1} texto="“Um mar de lama”" y={180} tam={100} />
    </AbsoluteFill>
  );
};
export const C7Renuncia: Cena = ({ de, dur }) => {
  const g = useG(de), bri = w("os brigadeiros pedem", de - 2), man = w("um manifesto assinado", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.1])}><Pergaminho />
        <Jornal x={520} y={460} w={520} manchete={"RENÚNCIA!"} nome="TRIBUNA DA IMPRENSA" k={entre(g, de, de + 0.5)} rot={-5} />
        <Documento x={760} y={240} larg={420} alt={560} titulo="Brigadeiros" t={g - bri} linhas={6} rot={3} />
        <g opacity={entre(g, man, man + 0.5)}><Documento x={1220} y={200} larg={480} alt={640} titulo="Manifesto dos generais" t={g - man} linhas={8} rot={-2} carimbo="RENÚNCIA" /></g></Palco>
      <Data t={g} em={man} ate={de + dur + 1} linha1="22 de agosto" linha2="Manifesto dos generais" lado="esq" />
    </AbsoluteFill>
  );
};
export const C8Madrugada: Cena = ({ de, dur }) => {
  const g = useG(de), lic = w("a saida combinada", de - 2), cedo = w("mas logo cedo", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.18])}><Salao t={g} trono={false} cor="#5a4a3a" /><Escuro k={0.4} />
        <P id="vargas50" x={960} y={1050} s={1.1} piscar={pisca(g)} cabeca={g > cedo ? -8 : 0} /><P id="dutra" x={520} y={1050} s={0.95} chapeu={undefined} piscar={pisca(g, 1)} virado={false} /><P id="jango" x={1400} y={1050} s={0.95} piscar={pisca(g, 2)} virado /><Mesa x={960} y={1000} larg={1200} /></Palco>
      <Data t={g} em={de + 0.3} ate={lic} linha1="Madrugada do dia 24" linha2="Última reunião no Catete" />
      <Conceito t={g} em={lic} ate={cedo} rotulo="A saída combinada" titulo="Licença" texto="Vargas se afastaria por um tempo" lado="dir" />
      <Carimbo g={g} em={cedo + 1.2} ate={de + dur + 1} texto="NÃO ACEITAM" x={960} y={330} tam={80} />
    </AbsoluteFill>
  );
};
export const C9Sobe: Cena = ({ de, dur }) => {
  const g = useG(de), oito = w("as oito e meia", de - 2);
  return (
    <AbsoluteFill>
      {g < oito ? (
        <Palco {...mov(g, de, oito - de, [960, 620, 1.0], [1000, 600, 1.15])}><QuartoCatete t={g} carta={1} /><P id="vargas50" x={300 + 400 * entre(g, de, oito)} y={1050} s={1.1} cor="#dcdcec" calca="#dcdcec" gravata={undefined} anda={g * 0.6} charuto={false} /></Palco>
      ) : <AbsoluteFill style={{ background: "#000" }} />}
      <Clarao g={g} em={oito + 0.9} />
      <Grande g={g} em={oito + 0.2} ate={de + dur + 1} texto="8h30. O tiro." y={540} tam={100} />
    </AbsoluteFill>
  );
};
export const C10Radio: Cena = ({ de, dur }) => {
  const g = useG(de), vira = w("e o pais vira", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}><Ceu id="c10" hora="dia" /><rect x="-200" y="300" width={W + 400} height={H} fill="#d8ccb0" /><Radio x={960} y={700} s={1.5} t={g} />
        <P id="migranteM" x={560} y={1050} s={1} piscar={pisca(g)} cabeca={-10} /><P id="cidadao50" x={1360} y={1050} s={1} piscar={pisca(g, 2)} virado cabeca={-6} /></Palco>
      <Grande g={g} em={vira} ate={de + dur + 1} texto="E o país vira." y={180} tam={86} />
    </AbsoluteFill>
  );
};
export const C11Revolta: Cena = ({ de, dur }) => {
  const g = useG(de), cam = w("caminhoes de jornais", de - 2), emb = w("a embaixada americana", de - 2), esc = w("lacerda precisa se esconder", de - 2);
  return (
    <AbsoluteFill>
      {g < cam ? (
        <MapaBR lon={-47} lat={-23} z={4} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="rio" em={w("no rio", de - 1)} nome="Rio de Janeiro" />
          <PinoL z={zz} g={g} l="portoAlegre" em={w("em porto alegre", de - 1)} nome="Porto Alegre" lado={-1} />
          <PinoL z={zz} g={g} l="beloHorizonte" em={w("em belo horizonte", de - 1)} nome="Belo Horizonte" />
        </>} />
      ) : (
        <Palco {...mov(g, cam, de + dur - cam, [960, 600, 1.05], [960, 620, 1.18])}><Rua t={g} ano={1930} hora="dia" fogo={1} /><Carro x={900} y={980} s={1.2} t={g} cor="#5a5a4a" virado /><Chamas x={900} y={900} larg={300} alt={260} semente="c11" />
          <Fumaca x={900} y={700} escala={1.4} semente="c11f" /><Multidao t={g} y={920} n={40} agita={0.8} semente="c11m" /></Palco>
      )}
      <ListaG g={g} itens={[[cam, "Jornais de oposição queimados"], [emb, "Embaixada dos EUA apedrejada"], [esc, "Lacerda se esconde"]]} ate={de + dur + 1} x={110} y={170} tam={48} claro={false} />
    </AbsoluteFill>
  );
};
export const C12Caixao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 620, 1.18])}><Rua t={g} ano={1930} hora="cinza" /><Multidao t={g} y={860} n={60} semente="c12" escala={0.85} />
        <g transform={`translate(${400 + 700 * entre(g, de, de + dur)} 880)`}><rect x="-130" y="-40" width="260" height="60" rx="10" fill="#3a2418" /><rect x="-120" y="-50" width="240" height="14" fill="#5a3a28" /></g>
        <Multidao t={g} y={950} n={50} semente="c12b" /></Palco>
      <Sepia k={0.3} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="25 de agosto de 1954" linha2="O enterro sai do Catete" lado="esq" />
    </AbsoluteFill>
  );
};
export const C13CartaDiz: Cena = ({ de, dur }) => {
  const g = useG(de), vid = w("e que dava a vida", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho /><Documento x={960} y={130} titulo="Carta-testamento" t={10} linhas={10} larg={640} alt={760} rot={-1} /></Palco>
      <Escuro k={0.45} />
      <Frase t={g} em={de + 0.3} ate={vid} texto="Forças estrangeiras e nacionais, unidas contra ele e contra o povo." tam={54} />
      <Grande g={g} em={vid} ate={de + dur + 1} texto="Dava a vida em troca." y={540} tam={86} />
    </AbsoluteFill>
  );
};
export const C14Recuam: Cena = ({ de, dur }) => {
  const g = useG(de), adia = w("a morte de vargas adia", de - 2), nao = w("mas nao acaba com ele", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.15])}><Ceu id="c14" hora="cinza" /><rect x="-200" y="760" width={W + 400} height="600" fill="#6a6a62" />
        <Tanque x={1100 + 500 * entre(g, de, nao)} y={900} s={1.1} t={g} virado={false} /></Palco>
      <Grande g={g} em={adia} ate={nao} texto="A morte adia o golpe." y={180} tam={80} />
      <Grande g={g} em={nao} ate={de + dur + 1} texto="Mas não acaba com ele." y={180} tam={80} cor="#e8a090" />
    </AbsoluteFill>
  );
};
export { Copacabana, Catedral, BandeiraRep, VERMELHO, H };
