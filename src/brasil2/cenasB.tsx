// Capítulo 3 (O império do café) e Capítulo 4 (A guerra do Paraguai).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H,
  Palco, viagem, Sepia, MapaBR, pinta, PinoL, NomeL, Rota, P, Cap, Sobre, L, Barras, Cartaz, px,
} from "./base";
import { Cafezal, Terreiro, Trem, Trilhos, Salao, Oceano, Nau, NavioNegreiro, Vapor, PraiaBahia, Rua, Pergaminho, Pantano, Fortaleza, Acampamento, Balao, MataChaco, Flamula, BandeiraImperio, Ceu, Nuvens, Fumaca, Chamas, Mar, rnd } from "./cenarios";
import { Documento, Multidao } from "../urss/cenarios";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));
const PY = ["#d52b1e", "#ffffff", "#0038a8"], AR = ["#74acdf", "#ffffff", "#74acdf"], UY = ["#ffffff", "#0038a8", "#ffffff", "#0038a8", "#ffffff"];

// ───────────── CAPÍTULO 3: O império do café ─────────────
export const D1Cap3: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="TRÊS" titulo="O império do café" fundo={<Cafezal t={g} />} />; };
export const D2PedroII: Cena = ({ de, dur }) => {
  const g = useG(de), tel = w("conta se que numa exposicao", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [900, 620, 1.2])}>
        <Salao t={g} trono={false} cor="#e0d4b8" />
        <g transform="translate(1340 860)"><rect x="-200" y="-30" width="400" height="30" fill="#6a4a2a" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-180 + i * 34} y={-110 + (i % 2) * 10} width="28" height={80 - (i % 2) * 10} fill={["#7a2a22", "#2a4a6a", "#4a5a2a"][i % 3]} />)}
          <g transform="translate(140 -30)"><path d="M0 0 L-30 -140 M0 0 L30 -140 M0 0 L0 -150" stroke="#3a2e24" strokeWidth="5" /><rect x="-90" y="-190" width="150" height="36" rx="10" fill="#8a7a5a" transform="rotate(-25 0 -170)" /></g></g>
        <P id="pedro2" x={760} y={1040} s={1.05} piscar={pisca(g)} respira={g * 0.3} objBR="carta" gesto={0.3} cabeca={-4} />
      </Palco>
      <ListaG g={g} itens={[[w("timido", de - 2), "Tímido, sério, estudioso"], [w("le o tempo todo", de - 2), "Lê o tempo todo"], [w("aprende varias linguas", de - 2), "Aprende várias línguas"], [w("gosta de astronomia", de - 2), "Astronomia, fotografia, ciência"]]} ate={tel} x={110} y={140} tam={42} claro={false} />
      <Data t={g} em={tel} ate={de + dur + 1} linha1="Filadélfia, 1876" linha2="Testa o telefone de Graham Bell" lado="esq" />
      <Rotulo t={g} em={w("casa se com uma princesa italiana", de - 2)} ate={de + dur + 1} nome="Teresa Cristina" sub="Princesa de Nápoles · casam em 1843" lado="dir" />
      <Grande g={g} em={w("e vai governar o brasil por quase", de - 2)} ate={de + dur + 1} texto="Quase 50 anos no trono" y={820} tam={60} />
    </AbsoluteFill>
  );
};
export const D3Planta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 900, 2.4], [960, 700, 1.3])}><Cafezal t={g} frutos={1} /></Palco>
      <Grande g={g} em={w("vive de uma planta", de - 2)} ate={de + dur + 1} texto="O café." y={180} tam={130} />
    </AbsoluteFill>
  );
};
export const D4Vale: Cena = ({ de, dur }) => {
  const g = useG(de), vale = w("as plantacoes sobem pelos morros", de - 2), bar = w("os baroes do cafe", de - 2);
  return (
    <AbsoluteFill>
      {g < vale + 3 ? (
        <MapaBR lon={-45} lat={-22.6} z={11} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="rio" em={de + 0.5} nome="Rio de Janeiro" />
          <PinoL z={zz} g={g} l="saoPaulo" em={de + 0.9} nome="São Paulo" lado={-1} />
          <g opacity={entre(g, vale, vale + 0.8)}><path d={(() => { const a = px(-46.2, -23.1), b = px(-43.8, -22.2); return `M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${a[1] - 40 / zz} ${b[0]} ${b[1]}`; })()} stroke="#4a6a2a" strokeWidth={34 / zz} strokeLinecap="round" opacity="0.6" fill="none" /></g>
          <NomeL z={zz} g={g} lon={-45} lat={-22.3} em={vale} texto="Vale do Paraíba" tam={36} cor="#3a5a2a" />
        </>} />
      ) : (
        <Palco {...mov(g, vale + 3, de + dur - vale - 3, [960, 600, 1.0], [1300, 560, 1.3])}><Cafezal t={g} /><P id="fazendeiro" x={1120} y={960} s={0.7} piscar={pisca(g)} charuto /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={vale + 3} linha1="A partir de 1830" linha2="O principal produto que o Brasil vende" />
      <Rotulo t={g} em={bar} ate={de + dur + 1} nome="Os barões do café" sub="Fazendeiros ricos ganham títulos de nobreza" lado="dir" />
    </AbsoluteFill>
  );
};
export const D5Quem: Cena = ({ de, dur }) => {
  const g = useG(de), esc = w("pessoas escravizadas", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 700, 1.25], [960, 660, 1.05])}>
        <Terreiro t={g} />
        {[0, 1, 2, 3, 4].map((i) => <P key={i} id={i % 2 ? "escravizada" : "escravizado"} x={200 + i * 300} y={1000 + (i % 2) * 30} s={0.85} gesto={0.4 + 0.3 * Math.sin(g * 2 + i)} cabeca={8} piscar={pisca(g, i)} />)}
      </Palco>
      <Frase t={g} em={de + 0.3} ate={esc} texto="E quem planta, colhe e carrega esse café?" tam={54} />
      <Grande g={g} em={esc} ate={de + dur + 1} texto="Pessoas escravizadas." y={170} tam={90} />
    </AbsoluteFill>
  );
};
export const D6Ingles: Cena = ({ de, dur }) => {
  const g = useG(de), ing = w("so para ingles ver", de - 2), dec = w("nas duas decadas seguintes", de - 2);
  return (
    <AbsoluteFill>
      {g < dec ? (
        <Palco {...mov(g, de, dec - de, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho escuro /><Documento x={680} y={170} titulo="Lei de 7 de novembro de 1831" t={g - de} linhas={8} larg={560} alt={660} rot={-2} carimbo={g > ing ? "PARA INGLÊS VER" : undefined} /></Palco>
      ) : (
        <Palco {...mov(g, dec, de + dur - dec, [960, 620, 1.1], [960, 640, 1.25])}><PraiaBahia t={g} hora="noite" monte={false} /><NavioNegreiro t={g} corte={0} luz={0} /></Palco>
      )}
      <Rotulo t={g} em={de + 0.3} ate={dec} nome="Proibido trazer africanos" sub="Mas ninguém cumpria" />
      <Numero t={g} em={dec} ate={de + dur + 1} valor={700} prefixo="~" sufixo=" mil" rotulo="africanos trazidos ilegalmente, 1831–1850" x={960} y={220} tam={130} />
    </AbsoluteFill>
  );
};
export const D7Inglaterra: Cena = ({ de, dur }) => {
  const g = useG(de), lei = w("e aprova a lei eusebio de queiros", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}>
        <Oceano t={g} hora="dia">
          <Nau x={1300 - (g - de) * 40} y={760} s={0.42} t={g} cruz={false} bandeira="#3a3a3a" />
          <Vapor x={500 + (g - de) * 50} y={780} s={0.6} t={g} bandeira="#c8102e" />
        </Oceano>
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={lei} nome="Marinha britânica" sub="Persegue navios negreiros, até nos portos brasileiros" />
      <Data t={g} em={lei} ate={de + dur + 1} linha1="Setembro de 1850" linha2="Lei Eusébio de Queirós" />
      <Grande g={g} em={w("dessa vez o trafico acaba", de - 2)} ate={de + dur + 1} texto="O tráfico acaba de fato" y={160} tam={70} />
    </AbsoluteFill>
  );
};
export const D8Terras: Cena = ({ de, dur }) => {
  const g = useG(de), terra = w("a lei de terras", de - 2), din = w("quem nao tem dinheiro", de - 2), pesa = w("e isso vai pesar", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.0], [960, 640, 1.15])}>
        <Ceu id="lt" hora="tarde" /><path d="M-200 620 Q800 560 2120 620 L2120 1200 L-200 1200Z" fill="#8a9a5a" />
        {Array.from({ length: 24 }, (_, i) => <g key={i} opacity={entre(g, terra + i * 0.05, terra + i * 0.05 + 0.3)}><rect x={-100 + i * 90} y="760" width="10" height="90" fill="#6a4a2a" /><path d={`M${-100 + i * 90} 780 L${-10 + i * 90} 780 M${-100 + i * 90} 810 L${-10 + i * 90} 810`} stroke="#6a4a2a" strokeWidth="4" /></g>)}
        <g opacity={entre(g, din, din + 0.8)}><P id="liberto" x={960} y={1040} s={1} piscar={pisca(g)} cabeca={-6} /></g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={din} linha1="Duas semanas depois · 1850" linha2="A Lei de Terras" />
      <Frase t={g} em={terra + 1} ate={din} texto="Terra só comprando." tam={60} />
      <Grande g={g} em={din} ate={pesa} texto="Sem dinheiro, sem terra." y={170} tam={80} />
      <Frase t={g} em={pesa} ate={de + dur + 1} texto="E isso vai pesar, décadas depois." tam={54} />
    </AbsoluteFill>
  );
};
export const D9Imigrantes: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.15])}><Cafezal t={g} fazenda />{[0, 1, 2, 3].map((i) => <P key={i} id="imigrante" x={300 + i * 200 + (g - de) * 20} y={1000} s={0.7} anda={g * 0.8 + i} chapeuBR="abas" corChapeuBR="#c8b078" />)}</Palco>
      <Rotulo t={g} em={w("logo comecam a chegar", de - 2)} ate={de + dur + 1} nome="Os primeiros imigrantes europeus" sub="Para as fazendas de café" />
    </AbsoluteFill>
  );
};
export const D10Maua: Cena = ({ de, dur }) => {
  const g = useG(de), ferro = w("e constroi a primeira ferrovia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.15])}>
        <Ceu id="mau" hora="dia" /><Nuvens t={g} n={4} /><path d="M-200 700 Q800 640 2120 700 L2120 1200 L-200 1200Z" fill="#7a9a5a" />
        <Trilhos y={900} />
        <g opacity={entre(g, ferro, ferro + 0.5)}><Trem x={-400 + entre(g, ferro, de + dur) * 1800} y={900} s={0.8} t={g} vagoes={2} /></g>
        <g opacity={1 - entre(g, ferro, ferro + 0.6)}><P id="maua" x={960} y={1060} s={1.05} piscar={pisca(g)} /></g>
      </Palco>
      <Rotulo t={g} em={w("irineu evangelista de sousa", de - 2)} ate={ferro} nome="Barão de Mauá" sub="Irineu Evangelista de Sousa" />
      <ListaG g={g} itens={[[w("ele monta estaleiros", de - 2), "Estaleiros"], [w("bancos", de - 2), "Bancos"], [w("fabricas", de - 2), "Fábricas"]]} ate={ferro} x={1300} y={300} tam={56} claro={false} />
      <Data t={g} em={ferro} ate={de + dur + 1} linha1="30 de abril de 1854" linha2="A primeira ferrovia do Brasil" />
    </AbsoluteFill>
  );
};
export const D11Falencia: Cena = ({ de, dur }) => {
  const g = useG(de), fal = w("maua vai a falencia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.1], [960, 620, 1.0])}><Salao t={g} trono={false} cor="#cfc2a6" /><P id="maua" x={960} y={1040} s={1.05} piscar={pisca(g)} cabeca={g > fal ? 10 : 0} chapeu="nenhum" /></Palco>
      <Frase t={g} em={de + 0.3} ate={fal} texto="Num país de fazendeiros e escravizados, quase ninguém acompanha." tam={46} />
      <Carimbo g={g} em={fal} ate={de + dur + 1} texto="FALÊNCIA · 1875" x={1400} y={300} />
    </AbsoluteFill>
  );
};
export const D12Moderno: Cena = ({ de, dur }) => {
  const g = useG(de), base = w("mas a base de tudo", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.15])}>
        <Rua t={g} hora="noite" ano={1880} />
        <g opacity={entre(g, base, base + 1)}>{[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "escravizada" : "escravizado"} x={500 + i * 420} y={1040} s={0.9} piscar={pisca(g, i)} />)}</g>
      </Palco>
      <Escuro k={0.3} /><ListaG g={g} itens={[[w("o imperador viaja", de - 2), "Viaja, recebe cientistas"], [w("iluminacao a gas", de - 2), "Iluminação a gás"], [w("mais ferrovias", de - 2), "Ferrovias"], [w("o telegrafo", de - 2), "Telégrafo"]]} ate={base} x={110} y={140} tam={44} />
      <Frase t={g} em={w("por fora o imperio parece", de - 2)} ate={base} texto="Por fora, um país moderno." tam={52} />
      <Grande g={g} em={base} ate={de + dur + 1} texto="A base continua a mesma." y={160} tam={76} />
    </AbsoluteFill>
  );
};
export const D13Nuvem: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1 + 0.1 * entre(g, de, de + dur)}><Pantano t={g} linhas={0} fumaca={entre(g, de, de + dur)} /></Palco>
      <Escuro k={0.35} />
      <Frase t={g} em={de + 0.4} ate={de + dur + 1} texto="Uma guerra que ninguém imaginava que fosse durar tanto." tam={52} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 4: A guerra ─────────────
export const E1Cap4: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="QUATRO" titulo="A guerra" fundo={<Pantano t={g} />} />; };
export const E2Uruguai: Cena = ({ de, dur }) => {
  const g = useG(de), lopez = w("e francisco solano lopez", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-57} lat={-29} z={4} cor={pinta(g, { BRA: ["#d6c08e", de], URY: ["#a8c0d8", de + 0.4], PRY: ["#e0a090", w("do outro lado do rio", de - 2)], ARG: ["#e8e0c8", de] })} filhos={(zz) => <>
        <Rota pontos={[[-54.5, -31], [-56, -33], [-56.16, -34.6]]} z={zz} k={entre(g, de + 1, de + 3)} cor={VERMELHO} larg={8} seta />
        <NomeL z={zz} g={g} lon={-56} lat={-32.6} em={de + 0.8} texto="Uruguai" tam={36} />
        <NomeL z={zz} g={g} lon={-58.2} lat={-23.4} em={w("do outro lado do rio", de - 2)} texto="Paraguai" tam={40} cor={VERMELHO} />
      </>} />
      <Data t={g} em={de + 0.3} ate={lopez} linha1="Fim de 1864" linha2="O Brasil invade o Uruguai" />
      <Rotulo t={g} em={lopez} ate={de + dur + 1} nome="Francisco Solano López" sub="Presidente do Paraguai" lado="dir" />
    </AbsoluteFill>
  );
};
export const E3Lopez: Cena = ({ de, dur }) => {
  const g = useG(de), inv = w("solano lopez reage e invade", de - 2);
  return (
    <AbsoluteFill>
      {g < inv ? (
        <Palco {...mov(g, de, inv - de, [960, 620, 1.15], [960, 640, 1.05])}><Salao t={g} trono={false} cor="#d8c8a8" /><Flamula x={1500} y={760} larg={260} t={g} faixas={PY} /><P id="lopez" x={900} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      ) : (
        <MapaBR lon={-56} lat={-22} z={3} cor={pinta(g, { BRA: ["#d6c08e", de], PRY: ["#e0a090", de], ARG: ["#e8e0c8", de], URY: ["#e8e0c8", de], BOL: ["#e8e0c8", de] })} filhos={(zz) => <>
          <Rota pontos={[[-57.6, -22.5], [-57.5, -19.5], [-56.1, -15.8]]} z={zz} k={entre(g, inv + 0.3, inv + 2)} cor={VERMELHO} larg={8} seta />
          <Rota pontos={[[-57.5, -26.8], [-58.8, -27.5]]} z={zz} k={entre(g, w("e depois uma provincia", de - 2), w("e depois uma provincia", de - 2) + 1.5)} cor={VERMELHO} larg={8} seta />
          <NomeL z={zz} g={g} lon={-56} lat={-17} em={inv + 1} texto="Mato Grosso" tam={30} />
          <NomeL z={zz} g={g} lon={-59.5} lat={-28.6} em={w("e depois uma provincia", de - 2)} texto="Corrientes" tam={30} />
        </>} />
      )}
      <ListaG g={g} itens={[[w("o paraguai era um pais pequeno", de - 2), "País pequeno"], [w("sem saida para o mar", de - 2), "Sem saída para o mar"], [w("mas com o exercito mais preparado", de - 2), "Exército mais preparado da região"]]} ate={inv} x={110} y={160} tam={44} />
    </AbsoluteFill>
  );
};
export const E4Triplice: Cena = ({ de, dur }) => {
  const g = useG(de), meses = w("todos acham que a guerra", de - 2), cinco = w("vai durar mais de cinco anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.08])}>
        <Pergaminho escuro />
        <g transform="translate(0 120)"><BandeiraImperio x={520} y={200} larg={300} t={g} k={entre(g, de + 0.5, de + 1)} /><Flamula x={860} y={560} larg={300} t={g} faixas={AR} k={entre(g, de + 0.9, de + 1.4)} /><Flamula x={1200} y={560} larg={300} t={g} faixas={UY} k={entre(g, de + 1.3, de + 1.8)} /></g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={meses} linha1="Maio de 1865" linha2="Brasil, Argentina e Uruguai" />
      <Grande g={g} em={de + 1.5} ate={meses} texto="A Tríplice Aliança" y={120} tam={80} />
      <Frase t={g} em={meses} ate={cinco} texto="Todos acham que vai durar alguns meses." tam={52} />
      <Grande g={g} em={cinco} ate={de + dur + 1} texto="Mais de cinco anos." y={120} tam={96} cor={VERMELHO} />
    </AbsoluteFill>
  );
};
export const E5Riachuelo: Cena = ({ de, dur }) => {
  const g = useG(de), tui = w("em maio de mil oitocentos e sessenta e seis vem", de - 2);
  return (
    <AbsoluteFill>
      {g < tui ? (
        <Palco {...mov(g, de, tui - de, [960, 620, 1.05], [960, 640, 1.2])}>
          <Ceu id="ria" hora="cinza" /><path d="M-200 560 Q800 520 2120 560 L2120 640 L-200 640Z" fill="#4a6a3a" />
          <rect x="-200" y="620" width={W + 400} height="600" fill="#6a7a6a" /><Mar y={640} t={g} cor="#6a7a6a" espuma={false} />
          {[0, 1, 2].map((i) => <Vapor key={i} x={300 + i * 420} y={800 + i * 30} s={0.5} t={g + i} bandeira="#2a8a3a" />)}
          {[0, 1].map((i) => <Vapor key={i} x={1500 + i * 260} y={760} s={0.42} t={g + i} virado cor="#4a3a3a" bandeira="#d52b1e" />)}
          <Fumaca x={1100} y={700} escala={1.6} cor="#c8c4bc" semente="riaf" n={8} />
        </Palco>
      ) : (
        <Palco {...mov(g, tui, de + dur - tui, [960, 620, 1.1], [960, 640, 1.25])}><Pantano t={g} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={tui} linha1="11 de junho de 1865" linha2="Batalha naval do Riachuelo" />
      <Frase t={g} em={w("e o paraguai fica cercado", de - 2)} ate={tui} texto="O Paraguai fica cercado pelos rios." tam={52} />
      <Data t={g} em={tui} ate={de + dur + 1} linha1="24 de maio de 1866" linha2="Batalha de Tuiuti" />
      <Grande g={g} em={w("e considerada a maior batalha", de - 2)} ate={de + dur + 1} texto="A maior batalha campal da América do Sul" y={140} tam={60} />
    </AbsoluteFill>
  );
};
export const E6Humaita: Cena = ({ de, dur }) => {
  const g = useG(de), doe = w("os soldados morrem mais de doenca", de - 2);
  return (
    <AbsoluteFill>
      {g < doe ? (
        <Palco {...mov(g, de, doe - de, [960, 600, 1.05], [960, 580, 1.2])}><Fortaleza t={g} tiros={1} /></Palco>
      ) : (
        <Palco {...mov(g, doe, de + dur - doe, [960, 640, 1.1], [960, 660, 1.25])}><Acampamento t={g} chuva={1} />{[0, 1, 2].map((i) => <P key={i} id="voluntario" x={600 + i * 340} y={1040} s={0.85} cabeca={12} objBR={undefined} piscar={pisca(g, i)} />)}</Palco>
      )}
      <Rotulo t={g} em={w("humaita", de - 2)} ate={doe} nome="Fortaleza de Humaitá" sub="Trava os aliados por mais de dois anos" />
      <ListaG g={g} itens={[[w("colera", de - 2), "Cólera"], [w("disenteria", de - 2), "Disenteria"], [w("fome", de - 2), "Fome"]]} ate={de + dur + 1} x={110} y={200} tam={64} />
    </AbsoluteFill>
  );
};
export const E7Voluntarios: Cena = ({ de, dur }) => {
  const g = useG(de), forca = w("depois vao a forca", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.15])}>
        <Rua t={g} ano={1880} />
        <Cartaz x={1500} y={460} w={460} h={300} titulo="VOLUNTÁRIOS DA PÁTRIA" sub="Alistai-vos!" k={entre(g, de + 0.5, de + 1.2)} />
        {Array.from({ length: 6 }, (_, i) => <P key={i} id="voluntario" x={160 + i * 180} y={1040} s={0.8} anda={g * 0.8} piscar={pisca(g, i)} />)}
        <g opacity={entre(g, forca, forca + 0.6)}>{[0, 1].map((i) => <P key={i} id="soldadoRep" x={1200 + i * 360} y={1060} s={0.9} quepe="#2a3a6a" gesto={0.5} />)}<P id="eleitor" x={1380} y={1060} s={0.9} cabeca={-10} /></g>
      </Palco>
      <Conceito t={g} em={w("os voluntarios da patria", de - 2)} ate={forca} rotulo="1865" titulo="Voluntários da Pátria" texto="No começo, por vontade própria" lado="esq" />
      <Grande g={g} em={forca} ate={de + dur + 1} texto="Depois, à força." y={160} tam={84} />
    </AbsoluteFill>
  );
};
export const E8Substitutos: Cena = ({ de, dur }) => {
  const g = useG(de), troca = w("em troca esses homens", de - 2), sobre = w("se sobreviverem", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.2])}>
        <Salao t={g} trono={false} cor="#d8c8a8" />
        <P id="fazendeiro" x={500} y={1040} s={1} piscar={pisca(g)} gesto={0.45} chapeuBR={undefined} />
        <P id="pedro2Menino" x={300} y={1040} s={0.85} altura={0.9} cabelo="#3a2a1a" faixa={undefined} />
        <P id="soldadoNegro" x={1200} y={1040} s={1} virado piscar={pisca(g, 2)} objBR={g > troca ? "mosquete" : undefined} quepe={g > troca ? "#2a3a6a" : undefined} />
      </Palco>
      <Frase t={g} em={w("senhores ricos mandam para a guerra", de - 2)} ate={troca} texto="No lugar dos próprios filhos." tam={56} />
      <Rotulo t={g} em={troca} ate={sobre} nome="Em troca, a liberdade" sub="Prometida a quem fosse lutar" lado="dir" />
      <Grande g={g} em={sobre} ate={de + dur + 1} texto="Se sobrevivessem." y={170} tam={84} />
    </AbsoluteFill>
  );
};
export const E9Negros: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.2], [960, 620, 1.05])}>
        <Pantano t={g} linhas={0} fumaca={0.5} />
        {Array.from({ length: 9 }, (_, i) => <P key={i} id={i % 3 ? "soldadoNegro" : "voluntario"} x={100 + i * 220} y={1000 + (i % 2) * 40} s={0.8} anda={g * 0.7 + i * 0.2} />)}
      </Palco>
      <Frase t={g} em={de + 0.3} ate={de + dur + 1} texto="Milhares de negros lutam pelo Império que ainda mantinha escravizada a sua gente." tam={46} />
    </AbsoluteFill>
  );
};
export const E10Caxias: Cena = ({ de, dur }) => {
  const g = useG(de), bal = w("usa ate baloes", de - 2), cai = w("humaita finalmente cai", de - 2);
  return (
    <AbsoluteFill>
      {g < bal ? (
        <Palco {...mov(g, de, bal - de, [960, 620, 1.15], [960, 640, 1.05])}><Acampamento t={g} hora="dia" /><P id="caxias" x={960} y={1060} s={1.05} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      ) : (
        <Palco {...mov(g, bal, de + dur - bal, [960, 560, 1.0], [960, 600, 1.1])}><Fortaleza t={g} tiros={g < cai ? 0.6 : 0} caiu={entre(g, cai, cai + 1.5)} /><Balao x={1500} y={300} s={0.8} t={g} /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={bal} linha1="1866" linha2="Caxias assume o comando" />
      <Rotulo t={g} em={w("reorganiza o exercito", de - 2)} ate={bal} nome="Duque de Caxias" sub="Reorganiza o exército" lado="dir" />
      <Rotulo t={g} em={bal} ate={cai} nome="Balões de observação" sub="Para ver as linhas inimigas" />
      <Data t={g} em={cai} ate={de + dur + 1} linha1="Julho de 1868" linha2="Humaitá cai" />
    </AbsoluteFill>
  );
};
export const E11Assuncao: Cena = ({ de, dur }) => {
  const g = useG(de), foge = w("mas solano lopez foge", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-57} lat={-25} z={7} cor={pinta(g, { BRA: ["#d6c08e", de], PRY: ["#e0a090", de], ARG: ["#e8e0c8", de], BOL: ["#e8e0c8", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="humaita" em={de + 0.3} nome="Humaitá" />
        <PinoL z={zz} g={g} l="assuncao" em={de + 1} nome="Assunção" lado={-1} />
        <Rota pontos={[L("humaita"), [-57.9, -26.2], L("assuncao")]} z={zz} k={entre(g, de + 0.6, de + 2.4)} cor="#2a6a3a" larg={9} seta />
        <Rota pontos={[L("assuncao"), [-56.8, -24.5], [-56.2, -23.2], L("cerroCora")]} z={zz} k={entre(g, foge, foge + 3)} cor={VERMELHO} larg={7} tracejada seta />
      </>} />
      <Data t={g} em={de + 0.3} ate={foge} linha1="Janeiro de 1869" linha2="Os aliados entram em Assunção" />
      <Frase t={g} em={w("para muitos a guerra tinha acabado", de - 2)} ate={foge} texto="Para muitos, a guerra tinha acabado." tam={52} />
      <Rotulo t={g} em={foge} ate={de + dur + 1} nome="López foge para o interior" sub="E continua lutando" />
    </AbsoluteFill>
  );
};
export const E12Conde: Cena = ({ de, dur }) => {
  const g = useG(de), triste = w("e essa fase e a mais triste", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 640, 1.2])}><Acampamento t={g} hora="dia" /><P id="condeEu" x={820} y={1060} s={1.05} piscar={pisca(g)} /><g opacity={0.9}><P id="isabel" x={1180} y={1060} s={0.95} virado piscar={pisca(g, 2)} objBR={undefined} /></g></Palco>
      <Rotulo t={g} em={de + 0.3} ate={triste} nome="Conde d'Eu" sub="Genro do imperador, casado com a princesa Isabel" />
      <Frase t={g} em={triste} ate={de + dur + 1} texto="A fase mais triste da guerra." tam={56} />
    </AbsoluteFill>
  );
};
export const E13Criancas: Cena = ({ de, dur }) => {
  const g = useG(de), acosta = w("numa batalha em agosto", de - 2), dia = w("no paraguai ate hoje", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 680, 1.25])}>
        <MataChaco t={g} riacho={false} />
        {Array.from({ length: 6 }, (_, i) => <P key={i} id={i < 2 ? "soldadoPY" : "meninoPY"} x={200 + i * 280} y={1040} s={i < 2 ? 0.85 : 0.95} idade={i < 2 ? 1 : 0} cabelo={i < 2 ? "#d8d4cc" : "#141010"} anda={g < acosta ? g * 0.7 + i : 0} piscar={pisca(g, i)} />)}
      </Palco>
      <ListaG g={g} itens={[[w("e o que sobrou eram velhos", de - 2), "Velhos"], [w("feridos", de - 2), "Feridos"], [w("e criancas", de - 2), "Crianças"]]} ate={acosta} x={110} y={160} tam={56} />
      <Data t={g} em={acosta} ate={dia} linha1="16 de agosto de 1869" linha2="Acosta Ñu" />
      <Frase t={g} em={w("com barbas pintadas", de - 2)} ate={dia} texto="Barbas pintadas para parecer adultos." tam={52} />
      <Grande g={g} em={dia} ate={de + dur + 1} texto="Día del Niño" sub="16 de agosto · Dia das Crianças no Paraguai" y={180} tam={90} />
    </AbsoluteFill>
  );
};
export const E14CerroCora: Cena = ({ de, dur }) => {
  const g = useG(de), morto = w("solano lopez e morto", de - 2), acaba = w("a guerra acaba", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 660, 1.1], [960, 700, 1.3])}>
        <MataChaco t={g} riacho />
        <g opacity={1 - entre(g, morto, morto + 1)}><P id="lopez" x={960} y={950} s={0.9} piscar={pisca(g)} cabeca={-6} /></g>
        {Array.from({ length: 5 }, (_, i) => <P key={i} id="voluntario" x={i < 3 ? 160 + i * 150 : 1500 + (i - 3) * 160} y={1020} s={0.75} virado={i >= 3} />)}
      </Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1º de março de 1870" linha2="Cerro Corá · norte do Paraguai" />
      <Frase t={g} em={morto} ate={acaba} texto="Solano López é morto na beira de um riacho." tam={50} />
      <Grande g={g} em={acaba} ate={de + dur + 1} texto="A guerra acaba." y={170} tam={96} />
      <Escuro k={entre(g, acaba, de + dur) * 0.4} />
    </AbsoluteFill>
  );
};
export const E15Destruido: Cena = ({ de, dur }) => {
  const g = useG(de), ger = w("durante uma geracao inteira", de - 2);
  return (
    <AbsoluteFill>
      {g < ger ? (
        <Palco z={1}><Pergaminho escuro /></Palco>
      ) : (
        <Palco {...mov(g, ger, de + dur - ger, [960, 640, 1.05], [960, 640, 1.15])}><MataChaco t={g} riacho={false} hora="tarde" />{[0, 1, 2, 3, 4].map((i) => <P key={i} id={i === 2 ? "idoso" : i % 2 ? "meninoPY" : "anita"} x={360 + i * 300} y={1040} s={i % 2 ? 0.8 : 0.95} barba={undefined} pele="#b88050" cor={i % 2 ? "#e8e0cc" : "#6a5a4a"} piscar={pisca(g, i)} />)}</Palco>
      )}
      {g < ger && <Barras g={g} em={w("os historiadores estimam", de - 2)} itens={[{ rotulo: "Perda mínima", valor: 25, texto: "1/4 da população", cor: "#c8a060" }, { rotulo: "Perda máxima", valor: 60, texto: "mais da metade", cor: VERMELHO }]} x={560} y={420} larg={1000} max={100} />}
      <Grande g={g} em={de + 0.3} ate={ger} texto="O Paraguai sai destruído" y={130} tam={76} />
      <Frase t={g} em={w("entre os homens adultos", de - 2)} ate={ger} texto="Entre os homens adultos, a perda foi muito maior." tam={46} />
      <Frase t={g} em={ger} ate={de + dur + 1} texto="Um país de mulheres, crianças e velhos." tam={56} />
    </AbsoluteFill>
  );
};
export const E16Custo: Cena = ({ de, dur }) => {
  const g = useG(de), div = w("e o imperio gastou uma fortuna", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.15])}>
        <Ceu id="cru" hora="cinza" /><rect x="-200" y="700" width={W + 400} height="600" fill="#7a7a5a" />
        {Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${40 + (i % 10) * 190 + (Math.floor(i / 10) % 2) * 90} ${760 + Math.floor(i / 10) * 90}) scale(${0.6 + Math.floor(i / 10) * 0.15})`}><path d="M0 0 L0 -90 M-28 -62 L28 -62" stroke="#e8e0cc" strokeWidth="9" /></g>)}
      </Palco>
      <Grande g={g} em={de + 0.3} ate={div} texto="Dezenas de milhares de brasileiros mortos" sub="A maioria, de doença" y={130} tam={60} />
      <Rotulo t={g} em={div} ate={de + dur + 1} nome="Uma fortuna" sub="Boa parte emprestada de bancos ingleses" />
    </AbsoluteFill>
  );
};
export const E17DuasMudancas: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1}><Pergaminho escuro /></Palco>
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="A guerra muda o Brasil" sub="De duas maneiras" y={360} tam={90} />
    </AbsoluteFill>
  );
};
export const E18Exercito: Cena = ({ de, dur }) => {
  const g = useG(de), ideias = w("muitos oficiais passam a ler", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.2])}>
        <Rua t={g} ano={1880} />
        {Array.from({ length: 7 }, (_, i) => <P key={i} id={i === 3 ? "benjamin" : "voluntario"} x={180 + i * 260} y={1040} s={0.9} objBR={g > ideias && i % 2 ? "carta" : i === 3 ? undefined : "mosquete"} piscar={pisca(g, i)} anda={g < ideias ? g * 0.8 : 0} />)}
      </Palco>
      <Conceito t={g} em={w("a primeira o exercito", de - 2)} ate={de + dur + 1} rotulo="1" titulo="O exército" texto="Volta grande, orgulhoso e ressentido com os políticos" lado="esq" />
      <Rotulo t={g} em={ideias} ate={de + dur + 1} nome="Ideias novas da Europa" sub="E a palavra “república”" lado="dir" y={420} />
    </AbsoluteFill>
  );
};
export const E19Escravidao: Cena = ({ de, dur }) => {
  const g = useG(de), jorn = w("nos jornais nos teatros", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.15])}>
        <Rua t={g} ano={1880} hora="tarde" />
        {[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "voluntario" : "soldadoNegro"} x={600 + i * 360} y={1040} s={0.95} piscar={pisca(g, i)} />)}
        <g opacity={entre(g, jorn, jorn + 1)}><Cartaz x={1550} y={420} w={420} h={300} titulo="ABOLIÇÃO JÁ!" sub="Gazeta da Tarde" rot={4} /></g>
      </Palco>
      <Conceito t={g} em={w("a segunda a escravidao", de - 2)} ate={de + dur + 1} rotulo="2" titulo="A escravidão" texto="Um dos últimos países do mundo a permitir" lado="esq" />
      <Frase t={g} em={jorn} ate={de + dur + 1} texto="Cada vez mais difícil de defender." tam={52} />
    </AbsoluteFill>
  );
};
