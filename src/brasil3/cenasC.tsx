// Capítulo 4 (Os generais), 1968 e o AI-5, Capítulo 5 (Os anos de chumbo), o milagre e o Brasil que muda de lugar.
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, pisca, boca2, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, entre, W, H, VERMELHO, SERIF, PAPEL,
  Palco, MapaBR, pinta, PinoL, NomeL, Rota, P, Cap, Cartaz, Riscados, L, Sepia,
} from "./base";
import {
  Predio, Plenario, Porao, Redacao, Estrada, Ponte, SalaTV, TVMovel, Estadio, Fabrica, Petroleo, PauDeArara, Morro, Rua, Palanque, Salao, Pergaminho,
  Ceu, Nuvens, Mata, Multidao, Tanque, Documento, Mesa, Urna, Radio, Carro, Aviao, Chamas, Fumaca, Escritorio, Jornal, Livro, Brasilia, Cerrado, Catedral,
} from "./cenarios";
import { mov } from "./cenasA";

const Bolo: React.FC<{ x: number; y: number; s: number; fatia?: number }> = ({ x, y, s, fatia = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="40" rx="180" ry="34" fill="#e8e0d0" />
    <path d="M-150 -60 L-150 30 Q0 64 150 30 L150 -60Z" fill="#a8683a" /><ellipse cx="0" cy="-60" rx="150" ry="30" fill="#f4e6d0" />
    <path d="M-150 -40 Q-120 -20 -90 -40 T-30 -40 T30 -40 T90 -40 T150 -40" stroke="#f4e6d0" strokeWidth="14" fill="none" />
    <g opacity={fatia} transform="translate(230 10)"><path d="M0 -60 L60 -50 L60 30 L0 40Z" fill="#a8683a" /><path d="M0 -60 L60 -50 L50 -66Z" fill="#f4e6d0" /></g>
  </g>
);
/** Bonequinhos: de três brasileiros, quantos no campo (verde) e quantos na cidade (cinza). */
const Tres: React.FC<{ x: number; y: number; campo: number; k: number; rotulo: string }> = ({ x, y, campo, k, rotulo }) => (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    {[0, 1, 2].map((i) => {
      const c = i < campo ? "#6a9a4a" : "#6a6a7a";
      return <g key={i} transform={`translate(${(i - 1) * 150} 0)`}><circle cx="0" cy="-150" r="40" fill={c} /><path d="M-55 0 L-45 -95 Q0 -115 45 -95 L55 0Z" fill={c} /></g>;
    })}
    <text x="0" y="70" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="46" fill={PAPEL}>{rotulo}</text>
  </g>
);

// ───────────── CAPÍTULO 4: Os generais ─────────────
export const G1Cap4: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="QUATRO" titulo="Os generais" fundo={<Predio t={g} hora="cinza" nome="PALÁCIO DO PLANALTO" />} />; };
export const G2Castelo: Cena = ({ de, dur }) => {
  const g = useG(de), esc = w("escolhido por um congresso", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Predio t={g} hora="dia" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.2} /><P id="castelo" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="Marechal Castelo Branco" sub="1º general-presidente · 1964–1967" lado="esq" />
      <Frase t={g} em={esc} ate={de + dur + 1} texto="Escolhido por um Congresso já cercado." tam={48} />
    </AbsoluteFill>
  );
};
export const G3Atos: Cena = ({ de, dur }) => {
  const g = useG(de), dec = w("decretos que ficam acima", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Livro x={1300} y={640} s={1.1} titulo="CONSTITUIÇÃO" sub="1946" rot={4} />
        <g opacity={entre(g, de + 1, de + 1.6)}><Documento x={500} y={150} titulo="Ato Institucional" t={g - de - 1} linhas={9} larg={560} alt={700} rot={-3} /></g></Palco>
      <Conceito t={g} em={dec} ate={de + dur + 1} rotulo="A ferramenta da ditadura" titulo="Atos institucionais" texto="Decretos acima da própria Constituição" lado="dir" />
    </AbsoluteFill>
  );
};
export const G4UNE: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 600, 1.18])}><Predio t={g} hora="noite" nome="UNE" /><Chamas x={960} y={760} larg={700} alt={420} semente="g4" /><Fumaca x={960} y={380} escala={1.6} semente="g4f" /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1º de abril de 1964" linha2="Sede da UNE incendiada no Rio" />
    </AbsoluteFill>
  );
};
export const G5SNI: Cena = ({ de, dur }) => {
  const g = useG(de), mon = w("anos depois o proprio criador", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Escritorio t={g} tom="#3a3a34" bandeira="russia" /><Escuro k={0.35} /><P id="general" x={960} y={1050} s={1.1} piscar={pisca(g)} /></Palco>
      <Conceito t={g} em={de + 0.3} ate={mon} rotulo="Junho de 1964" titulo="SNI" texto="Serviço Nacional de Informações: vigiar os “inimigos”" lado="dir" />
      <Frase t={g} em={mon} ate={de + dur + 1} texto="O próprio criador diria: “Criei um monstro.”" tam={54} />
    </AbsoluteFill>
  );
};
export const G6Cassados: Cena = ({ de, dur }) => {
  const g = useG(de), cen = w("centenas de pessoas perdem", de - 2), jg = w("jango janio", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 600, 1.08])}><Pergaminho />
        {g < cen ? <Documento x={960} y={150} titulo="Ato Institucional nº 1" t={g - de} linhas={10} larg={620} alt={720} rot={-1} /> : (
          <>{(["jango", "janio", "jk"] as const).map((id, i) => <g key={id} opacity={entre(g, jg + i * 0.9, jg + i * 0.9 + 0.4)}><P id={id} x={480 + i * 480} y={1000} s={1.05} piscar={pisca(g, i)} /></g>)}</>
        )}</Palco>
      <Data t={g} em={de + 0.3} ate={cen} linha1="Abril de 1964" linha2="Cassar mandatos e suspender direitos" />
      {(["Jango", "Jânio", "JK"]).map((n, i) => <Carimbo key={n} g={g} em={jg + i * 0.9 + 0.5} ate={de + dur + 1} texto="CASSADO" x={480 + i * 480} y={380} tam={48} />)}
      <Frase t={g} em={w("que era o favorito", de - 2)} ate={de + dur + 1} texto="JK era o favorito para 1965." tam={48} />
    </AbsoluteFill>
  );
};
export const G7Nunca: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.12])}><Predio t={g} hora="cinza" nome="SEÇÃO ELEITORAL" fechado={1} /><Urna x={960} y={950} s={1.2} /></Palco>
      <Carimbo g={g} em={de + 0.6} ate={de + dur + 1} texto="ELEIÇÃO CANCELADA" x={960} y={420} tam={80} />
    </AbsoluteFill>
  );
};
export const G8AI2: Cena = ({ de, dur }) => {
  const g = useG(de), dois = w("no lugar deles", de - 2), piada = w("na epoca o povo fazia piada", de - 2), sen = w("e o partido do sim senhor", de - 2);
  const card = (x: number, t: string, s: string, em: number, cor: string) => (
    <g opacity={entre(g, em, em + 0.5)} transform={`translate(${x} 540)`}><rect x="-300" y="-170" width="600" height="340" fill={cor} stroke="#f4ecda" strokeWidth="6" />
      <text x="0" y="0" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="120" fill="#f4ecda">{t}</text><text x="0" y="90" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="40" fill="#f4ecda">{s}</text></g>
  );
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.05])}><Pergaminho escuro /></Palco>
      <Data t={g} em={de + 0.3} ate={dois} linha1="1965 · AI-2" linha2="Todos os partidos são extintos" />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
        {card(560, "ARENA", g > piada ? "o partido do “sim”" : "do governo", w("a arena do governo", de - 2), "#2a4a7a")}
        {card(1360, "MDB", g > sen ? "o do “sim, senhor”" : "oposição consentida", w("e o mdb", de - 2), "#7a2a22")}
      </svg>
    </AbsoluteFill>
  );
};
export const G9Indireta: Cena = ({ de, dur }) => {
  const g = useG(de), gov = w("depois a de governador", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} /></Palco>
      <ListaG g={g} itens={[[de + 0.3, "Presidente: eleição indireta"], [gov, "Governador: eleição indireta"]]} ate={de + dur + 1} x={110} y={170} tam={52} claro={false} />
    </AbsoluteFill>
  );
};
export const G10Frente: Cena = ({ de, dur }) => {
  const g = useG(de), jun = w("ele se junta aos antigos", de - 2), pro = w("a frente e proibida", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.15])}><Salao t={g} trono={false} cor="#c8b896" />
        <P id="lacerda" x={g < jun ? 960 : 560} y={1050} s={1.1} piscar={pisca(g)} gesto={0.3} />
        <g opacity={entre(g, jun, jun + 0.6)}><P id="jk" x={960} y={1050} s={1.05} piscar={pisca(g, 1)} /><P id="jango" x={1360} y={1050} s={1.05} piscar={pisca(g, 2)} virado /></g></Palco>
      <Frase t={g} em={de + 0.3} ate={jun} texto="Lacerda apoiou o golpe e queria ser presidente." tam={50} />
      <Conceito t={g} em={jun + 1} ate={pro} rotulo="1966–1968" titulo="Frente Ampla" texto="Lacerda, JK e Jango contra a ditadura" lado="dir" />
      <Carimbo g={g} em={pro} ate={de + dur + 1} texto="PROIBIDA" x={960} y={360} tam={90} />
    </AbsoluteFill>
  );
};
export const G11CostaSilva: Cena = ({ de, dur }) => {
  const g = useG(de), exp = w("e o ano seguinte", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Predio t={g} hora="dia" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.2 + 0.4 * entre(g, exp, exp + 1)} /><P id="costaSilva" x={1150} y={1050} s={1.15} piscar={pisca(g)} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={exp} nome="Artur da Costa e Silva" sub="2º general-presidente · 1967" lado="esq" />
      <Grande g={g} em={exp} ate={de + dur + 1} texto="1968" sub="O ano em que tudo explode" y={380} tam={150} />
    </AbsoluteFill>
  );
};

// ───────────── 1968 e o AI-5 ─────────────
export const H1Mundo68: Cena = ({ de, dur }) => {
  const g = useG(de), bra = w("e no brasil tambem", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-40} lat={15} z={1.1} cor={pinta(g, { BRA: ["#d6c08e", bra], FRA: ["#c89a7a", de + 0.5], USA: ["#c89a7a", de + 1], MEX: ["#c89a7a", de + 1.5] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="paris" em={w("em paris", de - 1)} nome="Paris" />
        <PinoL z={zz} g={g} l="novaYork" em={w("nos estados unidos", de - 1)} nome="EUA" lado={-1} />
        <PinoL z={zz} g={g} l="rio" em={bra} nome="Brasil" />
      </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1968" linha2="Estudantes nas ruas do mundo" lado="esq" />
    </AbsoluteFill>
  );
};
export const H2Calabouco: Cena = ({ de, dur }) => {
  const g = useG(de), inv = w("a policia militar invade", de - 2), ed = w("edson luis", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}><Predio t={g} hora="tarde" nome="RESTAURANTE CALABOUÇO" />
        {Array.from({ length: 5 }, (_, i) => <P key={i} id={i === 2 ? "edson" : i % 2 ? "estudanteM" : "estudante"} x={300 + i * 250} y={1050} s={0.95} piscar={pisca(g, i)} gesto={0.5 + 0.4 * Math.sin(g * 2 + i)} />)}
        <g opacity={entre(g, inv, inv + 0.5)}>{[0, 1].map((i) => <P key={i} id="pm" x={1600 + i * 160} y={1050} s={1} virado piscar={pisca(g, i + 3)} />)}</g></Palco>
      <Clarao2 g={g} em={ed - 0.4} />
      <Data t={g} em={de + 0.3} ate={inv} linha1="28 de março de 1968" linha2="Protesto no restaurante Calabouço, Rio" />
      <Rotulo t={g} em={ed} ate={de + dur + 1} nome="Edson Luís" sub="Estudante secundarista, 18 anos" lado="esq" />
    </AbsoluteFill>
  );
};
const Clarao2: React.FC<{ g: number; em: number }> = ({ g, em }) => {
  const k = g < em ? 0 : Math.max(0, 1 - (g - em) / 0.5);
  return k > 0 ? <AbsoluteFill style={{ background: "#fff8e8", opacity: k }} /> : null;
};
export const H3Enterro: Cena = ({ de, dur }) => {
  const g = useG(de), ent = w("o enterro vira", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.18])}><Rua t={g} ano={1930} hora="cinza" /><Multidao t={g} y={860} n={56} escala={0.85} semente="h3" /><Multidao t={g} y={950} n={44} semente="h3b" /></Palco>
      <Sepia k={0.3} />
      <Frase t={g} em={de + 0.3} ate={ent} texto="Os colegas carregam o corpo para a Assembleia." tam={50} />
      <Grande g={g} em={ent} ate={de + dur + 1} texto="Um enterro que vira protesto." y={180} tam={74} />
    </AbsoluteFill>
  );
};
export const H4CemMil: Cena = ({ de, dur }) => {
  const g = useG(de), fes = w("nos festivais de musica", de - 2), fab = w("nas fabricas de contagem", de - 2);
  return (
    <AbsoluteFill>
      {g < fes ? (
        <Palco {...mov(g, de, fes - de, [960, 600, 1.05], [960, 640, 1.2])}><Rua t={g} ano={1930} hora="dia" /><Catedral t={g} /><Multidao t={g} y={920} n={64} agita={0.6} semente="h4" bandeiras={2} />
          <Cartaz x={960} y={430} w={820} h={220} titulo="ABAIXO A DITADURA" k={entre(g, de + 1, de + 1.6)} rot={-2} /></Palco>
      ) : g < fab ? (
        <Palco {...mov(g, fes, fab - fes, [960, 600, 1.05], [960, 600, 1.15])}><Palanque t={g} hora="noite" faixa="FESTIVAL DA CANÇÃO" fundo={<Multidao t={g} y={950} n={60} agita={0.6} semente="h4b" />} orador={<><P id="estudante" x={960} y={860} s={0.78} piscar={pisca(g)} fala={boca2(g)} gesto={0.4} /></>} /></Palco>
      ) : (
        <MapaBR lon={-45} lat={-21.5} z={9} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="contagem" em={fab} nome="Contagem (MG)" sub="Greve operária" />
          <PinoL z={zz} g={g} l="osasco" em={w("e de osasco", fab)} nome="Osasco (SP)" sub="Greve operária" lado={-1} />
        </>} />
      )}
      <Data t={g} em={de + 0.3} ate={fes} linha1="26 de junho de 1968" linha2="Passeata dos Cem Mil, centro do Rio" />
      <ListaG g={g} itens={[[w("estudantes artistas", de - 2), "Estudantes"], [w("artistas padres", de - 2), "Artistas"], [w("padres intelectuais", de - 2), "Padres"], [w("intelectuais maes", de - 2), "Intelectuais"], [w("maes", de - 2), "Mães"]]} ate={fes} x={110} y={170} tam={46} claro={false} />
    </AbsoluteFill>
  );
};
export const H5Marcio: Cena = ({ de, dur }) => {
  const g = useG(de), ofe = w("os militares se sentem", de - 2), vot = w("em dezembro o congresso vota", de - 2), nao = w("e diz nao", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.15])}><Plenario t={g} /><g opacity={1 - entre(g, vot, vot + 0.5)}><P id="constituinte" x={960} y={1050} s={1.05} piscar={pisca(g)} gesto={0.6} fala={g < ofe ? boca2(g) : 0} /></g></Palco>
      <Rotulo t={g} em={w("marcio moreira alves", de - 2)} ate={ofe} nome="Márcio Moreira Alves" sub="Deputado do MDB · setembro de 1968" lado="esq" />
      <Frase t={g} em={ofe} ate={vot} texto="Os militares exigem que ele seja processado." tam={50} />
      <Carimbo g={g} em={nao} ate={de + dur + 1} texto="NÃO" x={960} y={420} tam={150} />
    </AbsoluteFill>
  );
};
export const H6AI5: Cena = ({ de, dur }) => {
  const g = useG(de), fec = w("o congresso e fechado", de - 2), pod = w("o presidente pode cassar", de - 2), hab = w("acaba o habeas corpus", de - 2), cen = w("e a censura passa a valer", de - 2);
  return (
    <AbsoluteFill>
      {g < fec ? (
        <Palco {...mov(g, de, fec - de, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho /><Documento x={960} y={130} titulo="Ato Institucional nº 5" t={g - de} linhas={11} larg={640} alt={780} rot={-1} /></Palco>
      ) : g < cen ? (
        <Palco {...mov(g, fec, cen - fec, [960, 600, 1.05], [960, 600, 1.15])}><Plenario t={g} vazio cor="#3a3a3a" /><Escuro k={0.45} /></Palco>
      ) : (
        <Palco {...mov(g, cen, de + dur - cen, [960, 560, 1.0], [960, 560, 1.05])}><Pergaminho escuro /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={fec} linha1="13 de dezembro de 1968" linha2="O AI-5" />
      <Carimbo g={g} em={fec} ate={pod} texto="CONGRESSO FECHADO" x={960} y={300} tam={76} />
      <ListaG g={g} itens={[[pod, "Cassar qualquer mandato"], [w("demitir juizes", pod), "Demitir juízes"], [w("e governar por decreto", pod), "Governar por decreto"]]} ate={hab} x={110} y={200} tam={52} claro={false} />
      <Conceito t={g} em={hab} ate={cen} rotulo="Fim do habeas corpus" titulo="Preso sem juiz" texto="Nenhum juiz pode mandar soltar um preso político" lado="dir" />
      <Riscados g={g} itens={[[cen + 0.8, "Jornais"], [cen + 1.3, "Livros"], [cen + 1.8, "Filmes"], [cen + 2.3, "Músicas"], [cen + 2.8, "Peças de teatro"]]} ate={de + dur + 1} x={700} y={260} tam={62} />
    </AbsoluteFill>
  );
};
export const H7DezAnos: Cena = ({ de, dur }) => {
  const g = useG(de), dez = w("ele vai durar dez anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho escuro /></Palco>
      <Frase t={g} em={de + 0.3} ate={dez} texto="O AI-5 não tinha data para acabar." tam={60} />
      <Numero t={g} em={dez} ate={de + dur + 1} valor={10} sufixo=" anos" rotulo="1968 – 1978" x={960} y={440} tam={190} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 5: Os anos de chumbo ─────────────
export const I1Cap5: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="CINCO" titulo="Os anos de chumbo" fundo={<Porao t={g} luz={0.6} />} />; };
export const I2Medici: Cena = ({ de, dur }) => {
  const g = useG(de), jun = w("uma junta de tres militares", de - 2), med = w("depois o terceiro general", de - 2), dur_ = w("e o periodo mais duro", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Predio t={g} hora="cinza" nome="PALÁCIO DO PLANALTO" /><Escuro k={0.25} />
        {g < med ? <g opacity={entre(g, jun, jun + 0.5)}>{[0, 1, 2].map((i) => <P key={i} id="general" x={560 + i * 400} y={1050} s={1} piscar={pisca(g, i)} />)}</g> : <P id="medici" x={1150} y={1050} s={1.15} piscar={pisca(g)} />}</Palco>
      <Data t={g} em={de + 0.3} ate={med} linha1="1969" linha2="Costa e Silva sofre um derrame · assume uma junta militar" />
      <Rotulo t={g} em={med} ate={de + dur + 1} nome="Emílio Garrastazu Médici" sub="3º general-presidente · 1969–1974" lado="esq" />
      <Grande g={g} em={dur_} ate={de + dur + 1} texto="O período mais duro." y={900} tam={66} />
    </AbsoluteFill>
  );
};
export const I3Armada: Cena = ({ de, dur }) => {
  const g = useG(de), ass = w("assaltam bancos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Rua t={g} ano={1930} hora="noite" /><Escuro k={0.3} />{[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "estudanteM" : "estudante"} x={700 + i * 260} y={1050} s={1} piscar={pisca(g, i)} />)}</Palco>
      <Frase t={g} em={de + 0.3} ate={ass} texto="Grupos de esquerda, a maioria jovens, partem para a luta armada." tam={50} />
      <Conceito t={g} em={ass} ate={de + dur + 1} rotulo="Guerrilha urbana" titulo="Assaltos a bancos" texto="Para financiar a luta armada" lado="dir" />
    </AbsoluteFill>
  );
};
export const I4Elbrick: Cena = ({ de, dur }) => {
  const g = useG(de), tro = w("em troca da vida dele", de - 2), out = w("outros embaixadores", de - 2);
  return (
    <AbsoluteFill>
      {g < tro ? (
        <Palco {...mov(g, de, tro - de, [960, 620, 1.05], [960, 640, 1.2])}><Rua t={g} ano={1930} hora="dia" /><Carro x={600} y={980} s={1.2} t={g} cor="#1a1a1e" /><Carro x={1250} y={990} s={1.1} t={g} fusca cor="#c8a03a" virado /></Palco>
      ) : (
        <Palco {...mov(g, tro, de + dur - tro, [960, 560, 1.0], [960, 560, 1.1])}><Ceu id="i4" hora="dia" /><Nuvens t={g} n={5} /><Aviao x={-200 + 2300 * entre(g, tro + 1, de + dur)} y={480} s={1.2} t={g} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={tro} linha1="Setembro de 1969" linha2="Sequestro do embaixador dos EUA" />
      <Rotulo t={g} em={w("charles elbrick", de - 2)} ate={tro} nome="Charles Elbrick" sub="Embaixador dos Estados Unidos" lado="esq" />
      <Numero t={g} em={tro + 1} ate={out} valor={15} sufixo=" presos políticos" rotulo="libertados e mandados para o México" x={960} y={300} tam={100} />
      <Frase t={g} em={out} ate={de + dur + 1} texto="Outros embaixadores seriam sequestrados." tam={50} />
    </AbsoluteFill>
  );
};
export const I5Repressao: Cena = ({ de, dur }) => {
  const g = useG(de), doi = w("os militares montam centros", de - 2), cho = w("choques eletricos", de - 2), des = w("pessoas desaparecem", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}><Porao t={g} luz={1 - 0.4 * entre(g, des, des + 1)} /></Palco>
      <Conceito t={g} em={doi} ate={cho} rotulo="Centros de interrogatório" titulo="DOI-Codi" texto="Presos interrogados sob tortura" lado="dir" />
      <ListaG g={g} itens={[[cho, "Choques elétricos"], [w("afogamentos", cho), "Afogamentos"], [w("espancamentos", cho), "Espancamentos"], [w("o pau de arara", cho), "Pau de arara"]]} ate={des} x={110} y={200} tam={50} claro={false} />
      <Grande g={g} em={des} ate={de + dur + 1} texto="Pessoas desaparecem." sub="As famílias nunca recebem os corpos" y={420} tam={84} />
    </AbsoluteFill>
  );
};
export const I6Censura: Cena = ({ de, dur }) => {
  const g = useG(de), qua = w("quando uma noticia era cortada", de - 2), bol = w("o jornal da tarde", de - 2), mus = w("musicas eram vetadas", de - 2), art = w("artistas como caetano", de - 2);
  return (
    <AbsoluteFill>
      {g < qua ? (
        <Palco {...mov(g, de, qua - de, [960, 620, 1.05], [960, 620, 1.18])}><Redacao t={g} /><P id="jornalista" x={700} y={1050} s={1} piscar={pisca(g)} /><P id="censor" x={1250} y={1050} s={1.05} piscar={pisca(g, 2)} virado gesto={0.5} /></Palco>
      ) : g < mus ? (
        <Palco {...mov(g, qua, mus - qua, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho />
          <Jornal x={620} y={520} manchete={"As armas e os barões\nassinalados…"} sub="Os Lusíadas, de Camões" nome="O ESTADO DE S. PAULO" k={entre(g, qua + 1, qua + 1.6)} rot={-3} />
          <Jornal x={1320} y={560} manchete={"BOLO DE\nFUBÁ"} sub="3 ovos, 2 xícaras de açúcar…" nome="JORNAL DA TARDE" k={entre(g, bol, bol + 0.6)} rot={3} /></Palco>
      ) : (
        <Palco {...mov(g, mus, de + dur - mus, [960, 560, 1.0], [960, 560, 1.05])}><Pergaminho escuro /></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={qua} texto="Censores leem os jornais antes da impressão." tam={50} />
      <Riscados g={g} itens={[[mus, "Músicas vetadas"], [w("pecas fechadas", mus), "Peças fechadas"], [w("livros recolhidos", mus), "Livros recolhidos"]]} ate={art} x={560} y={340} tam={64} />
      <ListaG g={g} itens={[[art + 0.5, "Caetano Veloso"], [w("gilberto gil", art), "Gilberto Gil"], [w("e chico buarque", art), "Chico Buarque"]]} ate={de + dur + 1} x={640} y={300} tam={60} claro={false} />
      <Grande g={g} em={w("vao para o exilio", art)} ate={de + dur + 1} texto="Exílio" y={880} tam={80} cor="#e8a090" />
    </AbsoluteFill>
  );
};
export const I7Araguaia: Cena = ({ de, dur }) => {
  const g = useG(de), exe = w("o exercito manda milhares", de - 2), cor = w("a maioria dos corpos", de - 2);
  return (
    <AbsoluteFill>
      {g < exe ? (
        <MapaBR lon={-49} lat={-7} z={6} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="araguaia" em={de + 0.8} nome="Rio Araguaia" sub="Sul do Pará" />
        </>} />
      ) : (
        <Palco {...mov(g, exe, de + dur - exe, [960, 620, 1.05], [960, 640, 1.2])}><Ceu id="i7" hora="cinza" /><Mata t={g} escura densa={1.3} />{Array.from({ length: 5 }, (_, i) => <P key={i} id={i % 2 ? "soldado64N" : "soldado64"} x={300 + i * 300} y={1050} s={0.85} anda={g * 0.7 + i * 0.2} />)}</Palco>
      )}
      <Rotulo t={g} em={de + 0.4} ate={exe} nome="Guerrilha do Araguaia" sub="Militantes do PCdoB, 1972–1974" lado="esq" />
      <Grande g={g} em={cor} ate={de + dur + 1} texto="A maioria dos corpos nunca foi encontrada." y={180} tam={60} />
    </AbsoluteFill>
  );
};
export const I8CNV: Cena = ({ de, dur }) => {
  const g = useG(de), num = w("ela reconheceu", de - 2), ind = w("e calculou que milhares", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}><Pergaminho /><Documento x={520} y={150} titulo="Comissão Nacional da Verdade" t={g - de} linhas={10} larg={560} alt={720} rot={-2} /></Palco>
      <Data t={g} em={de + 0.3} ate={num} linha1="2014" linha2="Relatório final, criado pelo próprio Estado" />
      <Numero t={g} em={num} ate={de + dur + 1} valor={434} rotulo="mortos e desaparecidos políticos" x={1340} y={330} tam={170} />
      <Frase t={g} em={ind} ate={de + dur + 1} texto="E milhares de indígenas mortos por ações e omissões do governo." tam={48} />
    </AbsoluteFill>
  );
};
export const I9Festa: Cena = ({ de, dur }) => {
  const g = useG(de), fes = w("uma festa", de - 2);
  return (
    <AbsoluteFill>
      {g < fes ? <Palco {...mov(g, de, fes - de, [960, 620, 1.05], [960, 620, 1.12])}><Porao t={g} luz={0.5} /></Palco>
        : <Palco {...mov(g, fes, de + dur - fes, [960, 600, 1.2], [960, 600, 1.0])}><Estadio t={g} agita={0.9} /></Palco>}
      <Frase t={g} em={de + 0.3} ate={fes} texto="Enquanto isso, nos porões… na superfície, o país vivia outra coisa." tam={50} />
      <Grande g={g} em={fes} ate={de + dur + 1} texto="Uma festa." y={180} tam={100} />
    </AbsoluteFill>
  );
};

// ───────────── O milagre ─────────────
export const J1Milagre: Cena = ({ de, dur }) => {
  const g = useG(de), mil = w("o governo chama isso", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Fabrica t={g} /><Escuro k={0.35} /></Palco>
      <Numero t={g} em={de + 0.5} ate={de + dur + 1} valor={10} prefixo="+" sufixo="% ao ano" rotulo="crescimento médio, 1968–1973" x={960} y={330} tam={150} />
      <Grande g={g} em={mil} ate={de + dur + 1} texto="“Milagre brasileiro”" y={760} tam={84} />
    </AbsoluteFill>
  );
};
export const J2Obras: Cena = ({ de, dur }) => {
  const g = useG(de), tra = w("a rodovia transamazonica", de - 2), hid = w("hidreletricas usinas", de - 2), cla = w("a classe media compra", de - 2);
  return (
    <AbsoluteFill>
      {g < tra ? <Palco {...mov(g, de, tra - de, [960, 600, 1.05], [960, 600, 1.15])}><Ponte t={g} /></Palco>
        : g < cla ? <Palco {...mov(g, tra, cla - tra, [960, 620, 1.05], [960, 620, 1.18])}><Estrada t={g} /></Palco>
        : <Palco {...mov(g, cla, de + dur - cla, [960, 620, 1.05], [960, 620, 1.15])}><SalaTV t={g} /><P id="cidadao50" x={1300} y={1050} s={1} cor="#5a6a8a" calca="#3a3a44" chapeu={undefined} piscar={pisca(g)} /><P id="eleitor89" x={1560} y={1050} s={0.95} piscar={pisca(g, 2)} /></Palco>}
      <Frase t={g} em={de + 0.3} ate={tra} texto="Com dinheiro emprestado de fora: obras enormes." tam={50} />
      <Rotulo t={g} em={w("a ponte rio niteroi", de - 2)} ate={tra} nome="Ponte Rio–Niterói" sub="Inaugurada em 1974" lado="esq" />
      <Rotulo t={g} em={tra} ate={hid} nome="Transamazônica" sub="Para cortar a floresta de leste a oeste" lado="esq" />
      <ListaG g={g} itens={[[hid, "Hidrelétricas"], [w("usinas", hid), "Usinas"], [w("aeroportos", hid), "Aeroportos"]]} ate={cla} x={1300} y={200} tam={48} claro={false} />
      <ListaG g={g} itens={[[cla + 0.8, "O primeiro carro"], [w("a televisao", cla), "A televisão"], [w("o apartamento", cla), "O apartamento"]]} ate={de + dur + 1} x={110} y={170} tam={48} claro={false} />
    </AbsoluteFill>
  );
};
export const J3Tri: Cena = ({ de, dur }) => {
  const g = useG(de), tri = w("vira tricampea", de - 2), tv = w("e a primeira copa transmitida", de - 2), pro = w("o governo usa a vitoria", de - 2);
  return (
    <AbsoluteFill>
      {g < tv ? (
        <Palco {...mov(g, de, tv - de, [960, 620, 1.05], [960, 640, 1.2])}><Estadio t={g} agita={entre(g, tri, tri + 1) * 0.9 + 0.2} /><P id="pele" x={960} y={1050} s={1.1} piscar={pisca(g)} gesto={entre(g, tri, tri + 0.6)} /></Palco>
      ) : g < pro ? (
        <Palco {...mov(g, tv, pro - tv, [960, 620, 1.05], [960, 620, 1.15])}><SalaTV t={g}><Estadio t={g} agita={0.8} /></SalaTV><P id="migranteM" x={500} y={1050} s={1} piscar={pisca(g)} gesto={0.8} /><P id="migrante" x={760} y={1050} s={1} piscar={pisca(g, 1)} gesto={0.9} /></Palco>
      ) : (
        <Palco {...mov(g, pro, de + dur - pro, [960, 620, 1.05], [960, 620, 1.2])}><Rua t={g} ano={1930} hora="dia" /><Carro x={960} y={980} s={1.6} t={g} fusca cor="#3a6a9a" />
          <g opacity={entre(g, pro + 1.5, pro + 2)}><rect x="760" y="820" width="400" height="60" fill="#f4ecda" stroke="#1a3a1a" strokeWidth="4" /><text x="960" y="862" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="30" fill="#1a4a1a">BRASIL, AME-O OU DEIXE-O</text></g></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={tri} linha1="Junho de 1970 · México" linha2="Pelé, Tostão, Gérson, Jairzinho, Rivellino" />
      <Grande g={g} em={tri} ate={tv} texto="Tricampeão do mundo" y={180} tam={86} />
      <Frase t={g} em={tv} ate={pro} texto="A primeira Copa ao vivo na TV para o país." tam={50} />
      <Grande g={g} em={w("nos carros um adesivo diz", pro)} ate={de + dur + 1} texto="“Brasil, ame-o ou deixe-o”" y={180} tam={74} />
    </AbsoluteFill>
  );
};
export const J4Bolo: Cena = ({ de, dur }) => {
  const g = useG(de), sal = w("o salario minimo perde", de - 2), del = w("o ministro da fazenda", de - 2), des = w("na decada do milagre", de - 2);
  return (
    <AbsoluteFill>
      {g < del ? (
        <Palco {...mov(g, de, del - de, [960, 600, 1.05], [960, 600, 1.15])}><Fabrica t={g} /><Escuro k={0.4} /></Palco>
      ) : (
        <Palco {...mov(g, del, de + dur - del, [960, 620, 1.05], [960, 620, 1.15])}><Salao t={g} trono={false} cor="#d8ccb0" /><P id="delfim" x={560} y={1050} s={1.1} piscar={pisca(g)} gesto={0.5} fala={g < des ? boca2(g) : 0} />
          <Bolo x={1250} y={760} s={1 + 0.5 * entre(g, w("fazer o bolo crescer", del), w("para depois dividir", del))} fatia={entre(g, w("para depois dividir", del), w("para depois dividir", del) + 1) * (1 - entre(g, des, des + 0.6))} /></Palco>
      )}
      <Frase t={g} em={de + 0.3} ate={sal} texto="O lado que não aparecia na propaganda:" tam={50} />
      <ListaG g={g} itens={[[sal, "Salário mínimo perde valor"], [w("e os sindicatos nao podem", sal), "Greve proibida"], [w("a riqueza cresce", sal), "A riqueza fica no alto"]]} ate={del} x={110} y={200} tam={52} claro={false} />
      <Rotulo t={g} em={del} ate={des} nome="Delfim Netto" sub="Ministro da Fazenda · “primeiro crescer o bolo”" lado="esq" />
      <Grande g={g} em={des} ate={de + dur + 1} texto="Um dos países mais desiguais do mundo." y={180} tam={64} />
    </AbsoluteFill>
  );
};
export const J5Transa: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 620, 1.18])}><Estrada t={g} lama trator={false} hora="cinza" /></Palco>
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="Transamazônica" sub="Grande parte ainda é de terra" y={180} tam={86} />
    </AbsoluteFill>
  );
};
export const J6Petroleo: Cena = ({ de, dur }) => {
  const g = useG(de), qua = w("e o preco quadruplica", de - 2), aca = w("o milagre acaba", de - 2), con = w("e a conta dos emprestimos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 600, 1.15])}><Petroleo t={g} jorro={0.4} /><Escuro k={0.2 + 0.4 * entre(g, aca, aca + 1)} /></Palco>
      <Data t={g} em={de + 0.3} ate={qua} linha1="Outubro de 1973" linha2="Países árabes cortam a venda de petróleo" />
      <Numero t={g} em={qua} ate={aca} valor={4} prefixo="×" rotulo="o preço do petróleo" x={960} y={360} tam={190} />
      <Grande g={g} em={aca} ate={con} texto="O milagre acaba." y={420} tam={100} />
      <Grande g={g} em={con} ate={de + dur + 1} texto="A dívida continua crescendo." y={420} tam={80} cor="#e8a090" />
    </AbsoluteFill>
  );
};

// ───────────── O Brasil que muda de lugar ─────────────
export const K1Lugar: Cena = ({ de, dur }) => {
  const g = useG(de), lug = w("o pais estava mudando de lugar", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.15])}><Estrada t={g} hora="tarde" trator={false} /><PauDeArara x={-300 + 2400 * entre(g, de, de + dur)} y={940} s={1} t={g} /></Palco>
      <Frase t={g} em={de + 0.3} ate={lug} texto="Uma mudança mais silenciosa transformava o Brasil por dentro." tam={50} />
      <Grande g={g} em={lug} ate={de + dur + 1} texto="O país estava mudando de lugar." y={180} tam={76} />
    </AbsoluteFill>
  );
};
export const K2Cidades: Cena = ({ de, dur }) => {
  const g = useG(de), tri = w("trinta anos depois", de - 2), mig = w("foi uma das maiores migracoes", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.05])}><Pergaminho escuro /></Palco>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
        <Tres x={520} y={560} campo={2} k={entre(g, de + 0.5, de + 1)} rotulo="1950: 2 em 3 no campo" />
        <Tres x={1400} y={560} campo={1} k={entre(g, tri, tri + 0.5)} rotulo="1980: 2 em 3 na cidade" />
      </svg>
      <Grande g={g} em={mig} ate={de + dur + 1} texto="Uma das maiores migrações da história." sub="Em uma geração" y={860} tam={58} />
    </AbsoluteFill>
  );
};
export const K3PauArara: Cena = ({ de, dur }) => {
  const g = useG(de), mui = w("muitos viajam dias", de - 2), sp = w("em sao paulo eles levantam", de - 2), fav = w("e sem dinheiro para morar", de - 2);
  return (
    <AbsoluteFill>
      {g < mui ? (
        <MapaBR lon={-42} lat={-15} z={3} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <NomeL z={zz} g={g} lon={-39} lat={-7} em={de + 0.4} texto="NORDESTE" tam={34} cor="#5a3a1a" />
          <PinoL z={zz} g={g} l="saoPaulo" em={de + 1.5} nome="São Paulo" />
          <PinoL z={zz} g={g} l="rio" em={de + 1.8} nome="Rio" lado={-1} />
          <Rota pontos={[[-39, -7], L("saoPaulo")]} z={zz} k={entre(g, de + 0.8, de + 2.5)} cor={VERMELHO} seta />
        </>} />
      ) : g < sp ? (
        <Palco {...mov(g, mui, sp - mui, [960, 620, 1.05], [960, 620, 1.15])}><Estrada t={g} hora="dia" trator={false} /><PauDeArara x={400 + 900 * entre(g, mui, sp)} y={940} s={1.3} t={g} /></Palco>
      ) : g < fav ? (
        <Palco {...mov(g, sp, fav - sp, [960, 620, 1.05], [960, 620, 1.15])}><Cerrado t={g} obra={1} hora="dia" />{[0, 1, 2].map((i) => <P key={i} id="migrante" x={500 + i * 420} y={1050} s={0.95} chapeuBR={undefined} chapeu90="capacete" gesto={0.5 + 0.4 * Math.sin(g * 3 + i)} piscar={pisca(g, i)} />)}</Palco>
      ) : (
        <Palco {...mov(g, fav, de + dur - fav, [960, 600, 1.05], [960, 620, 1.18])}><Morro t={g} hora="tarde" /></Palco>
      )}
      <Rotulo t={g} em={mui} ate={sp} nome="Pau de arara" sub="Dias de viagem em caminhões de carga" lado="esq" />
      <ListaG g={g} itens={[[sp, "Levantam os prédios"], [w("trabalham nas fabricas", sp), "Trabalham nas fábricas"], [w("abrem as estradas", sp), "Abrem as estradas"]]} ate={fav} x={110} y={170} tam={48} claro={false} />
      <Grande g={g} em={w("as favelas crescem", fav)} ate={de + dur + 1} texto="As favelas crescem junto com as cidades." y={180} tam={62} />
    </AbsoluteFill>
  );
};
export const K4TV: Cena = ({ de, dur }) => {
  const g = useG(de), pri = w("em mil novecentos e cinquenta a primeira emissora", de - 2), nov = w("as novelas o futebol", de - 2), mes = w("pela primeira vez o pais inteiro", de - 2), dit = w("e a ditadura sabia disso", de - 2);
  return (
    <AbsoluteFill>
      {g < mes ? (
        <Palco {...mov(g, de, mes - de, [960, 620, 1.05], [960, 620, 1.18])}><SalaTV t={g} luz={0.8} /><P id="migrante" x={600} y={1050} s={1} chapeuBR={undefined} piscar={pisca(g)} /><P id="migranteM" x={850} y={1050} s={0.95} piscar={pisca(g, 2)} /></Palco>
      ) : g < dit ? (
        <MapaBR lon={-52} lat={-14} z={1.9} cor={pinta(g, { BRA: ["#e8c870", mes] })} filhos={(zz) => <>
          {(["manaus", "belem2", "fortaleza2", "recife", "salvador", "brasilia", "beloHorizonte", "rio", "saoPaulo", "portoAlegre"] as const).map((l, i) => <PinoL key={l} z={zz} g={g} l={l} em={mes + 0.3 + i * 0.12} nome="" />)}
        </>} />
      ) : (
        <Palco {...mov(g, dit, de + dur - dit, [960, 600, 1.05], [960, 600, 1.2])}><SalaTV t={g}><Escritorio t={g} tom="#3a3a34" bandeira="russia" /><P id="medici" x={960} y={1000} s={1.2} piscar={pisca(g)} fala={boca2(g)} /></SalaTV></Palco>
      )}
      <Data t={g} em={pri} ate={nov} linha1="1950" linha2="A primeira emissora de TV do Brasil, em São Paulo" />
      <ListaG g={g} itens={[[nov, "Novelas"], [w("o futebol", nov), "Futebol"], [w("e o jornal da noite", nov), "Jornal da noite"]]} ate={mes} x={1300} y={200} tam={52} claro={false} />
      <Grande g={g} em={mes} ate={dit} texto="O país inteiro vê as mesmas imagens na mesma hora." y={920} tam={52} />
      <Grande g={g} em={dit + 1} ate={de + dur + 1} texto="O melhor alto-falante do governo." y={180} tam={68} />
    </AbsoluteFill>
  );
};
export const K5Novo: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.18])}><Rua t={g} ano={1930} hora="tarde" /><Multidao t={g} y={920} n={56} semente="k5" /></Palco>
      <ListaG g={g} itens={[[de + 0.8, "Urbano"], [de + 1.4, "Operário"], [de + 2, "Conectado"]]} ate={de + dur + 1} x={110} y={170} tam={60} claro={false} />
      <Grande g={g} em={w("vai sair as ruas", de)} ate={de + dur + 1} texto="Vai sair às ruas." y={860} tam={86} />
    </AbsoluteFill>
  );
};
export { TVMovel, Radio, Mesa, Urna, Tanque, Brasilia, Rota, NomeL, Cartaz, Livro, Data, Escuro };
