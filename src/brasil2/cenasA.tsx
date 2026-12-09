// Abertura (o exílio e a Ilha Fiscal), Capítulo 1 (O imperador que foi embora) e Capítulo 2 (O país sem rei).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w, wf } from "./tempo";
import {
  Cena, useG, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H,
  Palco, viagem, Sepia, LinhaTempo, MapaBR, pinta, PinoL, NomeL, Rota, P, Cap, Sobre, L, Digitado, boca2, px,
} from "./base";
import { IlhaFiscal, Baile, Paco, CaisNoite, Vapor, Salao, Museu, Lisboa, Oceano, Nau, Forca, Pergaminho, Rua, Mata, Ceu, Nuvens, Fumaca, Chamas, Predio, Pantano, Caatinga, Palmeira, rnd } from "./cenarios";
import { Documento, Multidao } from "../urss/cenarios";
import { Montaria } from "../brasil1/cenasD";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));

// ───────────── ABERTURA ─────────────
export const A1Madrugada: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 600, 1.18])}><Paco t={g} hora="noite" luzes={entre(g, de + 2, de + 5) * 0.25} tropa={entre(g, w("do lado de fora soldados", de - 2) - 1, w("do lado de fora soldados", de - 2) + 1)} /></Palco>
      <Data t={g} em={de + 0.6} ate={de + dur + 1} linha1="17 de novembro de 1889" linha2="Rio de Janeiro · quase 2 da madrugada" lado="esq" />
    </AbsoluteFill>
  );
};
export const A2Acordado: Cena = ({ de, dur }) => {
  const g = useG(de), sold = w("do lado de fora soldados", de - 2), ordem = w("ele recebe a ordem", de - 2), agora = w("agora", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [900, 620, 1.25], [960, 640, 1.1])}>
        <Salao t={g} trono={false} cor="#3a3430" />
        <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#0a1020" opacity="0.45" />
        <circle cx="760" cy="520" r="420" fill="#ffd88a" opacity="0.12" />
        <P id="pedro2Velho" x={760} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.3} cabeca={g > ordem ? -4 : 2} />
        <g opacity={entre(g, sold, sold + 0.6)}>{[0, 1, 2].map((i) => <P key={i} id="soldadoRep" x={1240 + i * 170} y={1040} s={0.95} virado piscar={pisca(g, i + 2)} />)}</g>
      </Palco>
      <Rotulo t={g} em={de + 0.4} ate={sold} nome="63 anos" sub="Barba toda branca · acordado no palácio" />
      <Frase t={g} em={ordem} ate={agora} texto="Deixar o país." tam={64} />
      <Grande g={g} em={agora} ate={de + dur + 1} texto="AGORA." y={180} tam={130} />
    </AbsoluteFill>
  );
};
export const A3Reclama: Cena = ({ de, dur }) => {
  const g = useG(de), diz = w("diz que nao e um fugitivo", de - 2), nada = w("nao adianta", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [760, 560, 1.4], [800, 580, 1.55])}>
        <Salao t={g} trono={false} cor="#3a3430" /><rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#0a1020" opacity="0.45" />
        <P id="pedro2Velho" x={760} y={1040} s={1.1} piscar={pisca(g)} gesto={g > diz && g < nada ? 0.55 : 0.1} fala={boca2(g, g > diz && g < nada)} />
      </Palco>
      <Digitado g={g} em={diz} ate={nada + 0.3} texto="“Não sou um fugitivo para sair escondido no meio da noite.”" fonte="Segundo testemunhas" y={130} tam={50} />
      <Grande g={g} em={nada + 0.2} ate={de + dur + 1} texto="Não adianta." y={200} tam={90} />
    </AbsoluteFill>
  );
};
export const A4Cais: Cena = ({ de, dur }) => {
  const g = useG(de), emb = w("e embarcam num pequeno navio", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [700, 600, 1.15], [1000, 620, 1.05])}>
        <CaisNoite t={g} partida={entre(g, emb + 1.5, de + dur + 2) * 0.4} />
        {(["pedro2Velho", "teresa", "isabel", "condeEu"] as const).map((id, i) => <P key={id} id={id} x={240 + i * 150 + (g - de) * 12} y={880} s={0.55} anda={g * 0.8} />)}
        {[0, 1].map((i) => <P key={i} id="pedro2Menino" x={840 + i * 70 + (g - de) * 12} y={880} s={0.5} anda={g * 0.8 + i} cabelo="#c8a068" />)}
      </Palco>
      <ListaG g={g} itens={[[w("ele a mulher", de - 2), "O imperador e a imperatriz"], [w("a filha o genro", de - 2), "A filha e o genro"], [w("e os netos", de - 2), "Os netos"]]} ate={emb} x={110} y={130} tam={44} />
      <Rotulo t={g} em={emb} ate={de + dur + 1} nome="Rumo à Europa" sub="Num pequeno vapor, ainda de madrugada" />
    </AbsoluteFill>
  );
};
export const A5Quem: Cena = ({ de, dur }) => {
  const g = useG(de), cinq = w("imperador do brasil por quase", de - 2), exp = w("e ele esta sendo expulso", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 520, 1.12])}>
        <Pergaminho escuro />
        <g transform="translate(960 560)"><rect x="-260" y="-360" width="520" height="680" fill="#2a2018" /><rect x="-240" y="-340" width="480" height="640" fill="#d8ccb0" /><P id="pedro2Velho" x={0} y={560} s={1.3} piscar={pisca(g)} /></g>
      </Palco>
      <Sepia k={0.3} />
      <Rotulo t={g} em={de + 0.3} ate={cinq} nome="Dom Pedro II" sub="Imperador do Brasil" />
      <Numero t={g} em={cinq} ate={exp} valor={49} rotulo="anos no trono, de 1840 a 1889" x={1460} y={420} tam={150} />
      <Frase t={g} em={exp} ate={de + dur + 1} texto="Expulso do único país em que já tinha vivido." tam={54} />
    </AbsoluteFill>
  );
};
export const A6Baile: Cena = ({ de, dur }) => {
  const g = useG(de), ilha = w("a ilha fiscal", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.0], [960, 660, 1.3])}><IlhaFiscal t={g} luzes={1} fogos={entre(g, ilha, ilha + 2)} /></Palco>
      <Data t={g} em={de + 0.4} ate={de + dur + 1} linha1="9 de novembro de 1889" linha2="Oito dias antes" />
      <Rotulo t={g} em={ilha} ate={de + dur + 1} nome="Ilha Fiscal" sub="O maior baile da história do Império" />
      <ListaG g={g} itens={[[w("milhares de convidados", de - 2), "Milhares de convidados"], [w("banda luzes", de - 2), "Banda e luzes"], [w("comida ate de madrugada", de - 2), "Comida até de madrugada"]]} ate={de + dur + 1} x={110} y={520} tam={44} />
    </AbsoluteFill>
  );
};
export const A7Ultimo: Cena = ({ de, dur }) => {
  const g = useG(de), ning = w("e quase ninguem ali sabia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 600, 1.2])}><Baile t={g} luz={1 - entre(g, ning + 1, de + dur) * 0.6} /></Palco>
      <Grande g={g} em={de + 0.4} ate={ning} texto="O último baile da monarquia" y={140} tam={78} />
      <Frase t={g} em={ning} ate={de + dur + 1} texto="E quase ninguém ali sabia disso." tam={56} />
      <Escuro k={entre(g, de + dur - 1, de + dur) * 0.5} />
    </AbsoluteFill>
  );
};
export const A8Pergunta: Cena = ({ de, dur }) => {
  const g = useG(de), depois = w("e o que acontece com ele depois", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.15], [960, 540, 1.0])}><Paco t={g} hora="aurora" luzes={0} /></Palco>
      <Escuro k={0.45} />
      <Grande g={g} em={de + 0.3} ate={depois} texto="Uma manhã." sub="Sem guerra · sem multidão na rua" y={300} tam={110} />
      <Frase t={g} em={depois} ate={de + dur + 1} texto="E o que acontece com ele depois?" tam={62} />
    </AbsoluteFill>
  );
};
export const A9Titulo: Cena = ({ de, dur }) => {
  const g = useG(de), seg = w("a segunda parte da serie", de - 2);
  return (
    <AbsoluteFill>
      <Palco z={1 + 0.06 * entre(g, de, de + dur)}><IlhaFiscal t={g} luzes={1} fogos={0.6} perto /></Palco>
      <Escuro k={0.55} />
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="DO IMPÉRIO A VARGAS" sub="1822 – 1945" y={330} tam={120} cor="#f4ecda" />
      <Grande g={g} em={seg} ate={de + dur + 1} texto="" sub="HISTÓRIA DO BRASIL · PARTE 2" y={640} tam={10} cor={DOURADO} />
    </AbsoluteFill>
  );
};
export const A10Linha: Cena = ({ de, dur }) => {
  const g = useG(de);
  const M = (ano: string, rotulo: string, frase: string) => ({ ano, rotulo, em: w(frase, de) });
  return (
    <AbsoluteFill>
      <Palco z={1}><Pergaminho escuro /></Palco>
      <LinhaTempo g={g} y={600} marcos={[
        M("1831", "Abdicação", "um imperador que abdica"), M("1840", "Maioridade", "um menino que vira rei"), M("1845", "Revoltas", "um pais quase se partindo"),
        M("1850", "Café", "o cafe"), M("1864", "Paraguai", "a guerra mais sangrenta"), M("1888", "Abolição", "o fim da escravidao"),
        M("1889", "República", "o golpe da republica"), M("1897", "Canudos", "os sertoes"), M("1904", "Cidades", "as revoltas nas cidades"), M("1930", "Vargas", "e um gaucho que governou"),
      ]} />
      <Grande g={g} em={w("agora a gente vai atravessar", de - 2)} ate={de + dur + 1} texto="123 anos" sub="Na ordem em que as coisas aconteceram" y={180} tam={96} />
    </AbsoluteFill>
  );
};
export const A11Povo: Cena = ({ de, dur }) => {
  const g = useG(de), onde = w("onde estava o povo", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.0], [960, 620, 1.12])}><Rua t={g} ano={1880} hora="tarde" /><Multidao t={g} y={1000} n={40} escala={1.6} cor="#3a3230" /></Palco>
      <Escuro k={0.5} />
      <Frase t={g} em={de + 0.3} ate={onde} texto="E no final, fica uma pergunta..." tam={56} />
      <Grande g={g} em={onde} ate={de + dur + 1} texto="Onde estava o povo?" y={380} tam={110} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 1: O imperador que foi embora ─────────────
export const B1Cap1: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="UM" titulo="O imperador que foi embora" fundo={<Salao t={g} />} />; };
export const B2Pedro1: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.2], [960, 640, 1.05])}><Salao t={g} /><P id="pedro" x={960} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.3} gesto={0.15 + 0.1 * Math.sin(g)} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1822" linha2="O Brasil é independente" />
      <Rotulo t={g} em={w("e dom pedro primeiro tem", de - 2)} ate={de + dur + 1} nome="Dom Pedro I" sub="24 anos" />
      <ListaG g={g} itens={[[w("ele e popular", de - 2), "Popular"], [w("impulsivo", de - 2), "Impulsivo"], [w("e gosta de mandar", de - 2), "Gosta de mandar"]]} claro={false} ate={de + dur + 1} x={1260} y={520} tam={52} />
    </AbsoluteFill>
  );
};
export const B3Assembleia: Cena = ({ de, dur }) => {
  const g = useG(de), cerca = w("manda o exercito cercar", de - 2), fecha = w("fecha a assembleia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 660, 1.2])}>
        <Salao t={g} trono={false} cor="#e8dcc0" />
        {Array.from({ length: 7 }, (_, i) => <P key={i} id="deputado" x={180 + i * 260} y={1000} s={0.8} virado={i > 3} piscar={pisca(g, i)} gesto={g < cerca ? 0.3 * Math.max(0, Math.sin(g * 2 + i)) : 0} />)}
        <g transform={`translate(${-900 + entre(g, cerca, cerca + 2) * 900} 0)`}>{Array.from({ length: 6 }, (_, i) => <P key={i} id="soldadoPT" x={100 + i * 120} y={1060} s={0.9} />)}</g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={cerca} linha1="1823" linha2="Assembleia Constituinte" />
      <Frase t={g} em={w("mas os deputados querem limitar", de - 2)} ate={cerca} texto="Limitar o poder do imperador." tam={56} />
      <Carimbo g={g} em={fecha} ate={de + dur + 1} texto="FECHADA" x={1400} y={260} />
      <Rotulo t={g} em={w("e prende alguns deputados", de - 2)} ate={de + dur + 1} nome="Deputados presos" sub="Alguns são mandados para o exílio" />
    </AbsoluteFill>
  );
};
export const B4Moderador: Cena = ({ de, dur }) => {
  const g = useG(de), mod = w("o poder moderador", de - 2), pode = w("com ele o imperador pode", de - 2), prat = w("na pratica quem manda e ele", de - 2);
  const poder = (x: number, y: number, t: string, em: number, cor = TINTA) => (
    <g opacity={entre(g, em, em + 0.5)} transform={`translate(${x} ${y})`}><rect x="-190" y="-60" width="380" height="120" rx="10" fill="#efe6d2" stroke={cor} strokeWidth="5" /><text y="16" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="44" fill={cor}>{t}</text></g>
  );
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 560, 1.06])}><Pergaminho escuro /></Palco>
      <Sobre>
        {poder(500, 760, "Executivo", de + 1)}{poder(960, 760, "Legislativo", de + 1.4)}{poder(1420, 760, "Judiciário", de + 1.8)}
        {poder(960, 460, "Moderador", mod, VERMELHO)}
        <g opacity={entre(g, mod + 0.5, mod + 1)} stroke={VERMELHO} strokeWidth="6">{[500, 960, 1420].map((x) => <path key={x} d={`M960 520 L${x} 700`} />)}</g>
        <g opacity={entre(g, prat, prat + 0.5)}><path d="M900 400 L910 340 L940 370 L960 320 L980 370 L1010 340 L1020 400Z" fill={DOURADO} /></g>
      </Sobre>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1824" linha2="A Constituição dada pelo imperador" lado="esq" />
      <ListaG g={g} itens={[[w("dissolver a camara", de - 2), "Dissolver a Câmara"], [w("escolher ministros", de - 2), "Escolher ministros e senadores"], [w("e dar a ultima palavra", de - 2), "Dar a última palavra"]]} ate={prat} x={110} y={140} tam={40} claro={false} />
      <Grande g={g} em={prat} ate={de + dur + 1} texto="Quem manda é ele." y={170} tam={76} />
      {g > pode && null}
    </AbsoluteFill>
  );
};
export const B5Confederacao: Cena = ({ de, dur }) => {
  const g = useG(de), esm = w("o governo esmaga", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-38} lat={-7} z={4.5} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="recife" em={de + 0.4} nome="Recife" sub="Pernambuco" />
        <NomeL z={zz} g={g} lon={-39} lat={-5.5} em={w("a confederacao do equador", de - 2)} texto="Confederação do Equador" tam={40} cor={VERMELHO} />
      </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1824" linha2="Rebeldes de várias províncias do Nordeste" />
      <Carimbo g={g} em={esm} ate={de + dur + 1} texto="ESMAGADA" x={1400} y={760} />
    </AbsoluteFill>
  );
};
export const B6Caneca: Cena = ({ de, dur }) => {
  const g = useG(de), forca = w("e condenado a forca", de - 2), nenhum = w("mas nenhum carrasco aceita", de - 2), fuz = w("no fim ele e fuzilado", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.1], [900, 620, 1.25])}>
        <Ceu id="cnc" hora="cinza" /><rect x="-200" y="860" width={W + 400} height="400" fill="#8a7a62" />
        <g opacity={1 - entre(g, fuz, fuz + 0.6)}><Forca x={1300} y={900} s={1.2} /></g>
        <P id="freiCaneca" x={760} y={1000} s={1.05} piscar={pisca(g)} cabeca={g > fuz ? 6 : 0} />
        <g opacity={entre(g, nenhum, nenhum + 0.6) * (1 - entre(g, fuz, fuz + 0.6))}>{[0, 1].map((i) => <P key={i} id="soldadoPT" x={1200 + i * 200} y={1000} s={0.9} virado objBR={undefined} gesto={0} cabeca={-10} />)}</g>
        <g opacity={entre(g, fuz, fuz + 0.6)}>{[0, 1, 2, 3].map((i) => <P key={i} id="soldadoPT" x={1240 + i * 140} y={1020} s={0.85} virado />)}</g>
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={forca} nome="Frei Caneca" sub="Padre carmelita, um dos líderes" />
      <Frase t={g} em={nenhum} ate={fuz} texto="Nenhum carrasco aceita enforcá-lo." tam={56} />
      <Data t={g} em={fuz} ate={de + dur + 1} linha1="Janeiro de 1825" linha2="Fuzilado no Recife" />
    </AbsoluteFill>
  );
};
export const B7Cisplatina: Cena = ({ de, dur }) => {
  const g = useG(de), uru = w("o uruguai", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-56} lat={-31} z={5} cor={pinta(g, { BRA: ["#d6c08e", de], URY: [g < uru ? "#d6c08e" : "#8ab0d8", g < uru ? de : uru] })} filhos={(zz) => <>
        <NomeL z={zz} g={g} lon={-56} lat={-32.8} em={w("chamada cisplatina", de - 2)} ate={uru} texto="Cisplatina" tam={44} cor={VERMELHO} />
        <NomeL z={zz} g={g} lon={-56} lat={-32.8} em={uru} texto="URUGUAI" tam={52} />
        <PinoL z={zz} g={g} l="montevideu" em={de + 0.8} nome="Montevidéu" lado={-1} />
      </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1825 – 1828" linha2="Guerra da Cisplatina" />
      <ListaG g={g} itens={[[w("a guerra e cara", de - 2), "Cara"], [w("impopular", de - 2), "Impopular"], [w("e termina mal", de - 2), "Termina mal"]]} ate={uru} x={110} y={160} tam={52} claro={false} />
    </AbsoluteFill>
  );
};
export const B8Domitila: Cena = ({ de, dur }) => {
  const g = useG(de), leo = w("a imperatriz leopoldina", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 640, 1.2])}>
        <Salao t={g} trono={false} />
        <g opacity={1 - entre(g, leo, leo + 0.8)}><P id="pedro" x={760} y={1040} s={1} piscar={pisca(g)} chapeuBR={undefined} /><P id="domitila" x={1100} y={1040} s={1} virado piscar={pisca(g, 2)} /></g>
        <g opacity={entre(g, leo, leo + 0.8)}><P id="leopoldina" x={960} y={1040} s={1.05} piscar={pisca(g)} cabeca={-8} objBR={undefined} /></g>
      </Palco>
      <Rotulo t={g} em={w("domitila de castro", de - 2)} ate={leo} nome="Domitila de Castro" sub="Ganha título de marquesa e casa perto do palácio" lado="dir" />
      <Rotulo t={g} em={leo} ate={de + dur + 1} nome="Leopoldina" sub="Morre em 1826, humilhada e doente" />
      {g > leo && <Sepia k={0.4 * entre(g, leo, leo + 1)} />}
    </AbsoluteFill>
  );
};
export const B9Portugal: Cena = ({ de, dur }) => {
  const g = useG(de), filha = w("e passa a coroa para a filha", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-26} lat={-2} z={1.6} cor={pinta(g, { BRA: ["#d6c08e", de], PRT: ["#c8a88a", de + 0.5] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="rio" em={de + 0.3} nome="Rio" />
        <PinoL z={zz} g={g} l="lisboa" em={de + 0.8} nome="Lisboa" />
        <Rota pontos={[L("rio"), [-25, -5], L("lisboa")]} z={zz} k={entre(g, de + 1, de + 3)} cor={VERMELHO} larg={6} tracejada seta />
      </>} />
      <Data t={g} em={w("quando o pai dele morre", de - 2)} ate={de + dur + 1} linha1="1826" linha2="Morre Dom João VI" />
      <Rotulo t={g} em={filha} ate={de + dur + 1} nome="Rei de Portugal por dias" sub="Passa a coroa para a filha, Maria, de 7 anos" />
      <Frase t={g} em={w("para muitos brasileiros ele parece", de - 2)} ate={de + dur + 1} texto="Mais preocupado com Lisboa do que com o Rio." tam={48} />
    </AbsoluteFill>
  );
};
export const B10Abril: Cena = ({ de, dur }) => {
  const g = useG(de), tropa = w("a tropa se junta ao povo", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}>
        <Rua t={g} hora="noite" ano={1880} />
        <Multidao t={g} y={1000} n={46} escala={1.7} agita={1} />
        <g opacity={entre(g, tropa, tropa + 1)}>{Array.from({ length: 8 }, (_, i) => <P key={i} id="soldadoPT" x={120 + i * 230} y={1080} s={0.8} gesto={0.5} />)}</g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="7 de abril de 1831" linha2="Dias de protestos no Rio" />
      <Frase t={g} em={tropa} ate={de + dur + 1} texto="A tropa se junta ao povo." tam={58} />
    </AbsoluteFill>
  );
};
export const B11Abdica: Cena = ({ de, dur }) => {
  const g = useG(de), ab = w("abdica do trono", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho escuro /><Documento x={680} y={170} titulo="Abdicação" t={g - de} linhas={7} larg={560} alt={680} rot={-2} carimbo={g > ab ? "ABDICO" : undefined} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="De madrugada" sub="Dom Pedro I assina um papel" />
      <Frase t={g} em={w("em favor do filho", de - 2)} ate={de + dur + 1} texto="Em favor do filho." tam={58} />
    </AbsoluteFill>
  );
};
export const B12Menino: Cena = ({ de, dur }) => {
  const g = useG(de), cinco = w("e tem cinco anos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 760, 1.6], [960, 640, 1.05])}><Salao t={g} /><P id="pedro2Menino" x={960} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.4} cabeca={4 * Math.sin(g * 0.8)} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="Pedro" sub="Como o pai" />
      <Numero t={g} em={cinco} ate={de + dur + 1} valor={5} rotulo="anos de idade" x={1460} y={420} tam={170} />
    </AbsoluteFill>
  );
};
export const B13Volta: Cena = ({ de, dur }) => {
  const g = useG(de), morre = w("mas morre pouco depois", de - 2), nunca = w("o menino que ficou no brasil", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.15])}>
        <Oceano t={g} hora="tarde"><Nau x={1200 + (g - de) * 30} y={760} s={0.5} t={g} cruz={false} bandeira="#2a6a3a" /></Oceano>
        <g opacity={entre(g, nunca, nunca + 0.8)}><rect x="-200" y="900" width={W + 400} height="300" fill="#b8a888" /><P id="pedro2Menino" x={520} y={1000} s={0.9} virado={false} cabeca={-6} piscar={pisca(g)} /></g>
      </Palco>
      <ListaG g={g} itens={[[w("dom pedro primeiro volta", de - 2), "Volta para a Europa"], [w("luta uma guerra contra o proprio irmao", de - 2), "Guerra contra o irmão, Miguel"], [w("e vence", de - 2), "E vence"]]} ate={morre} x={110} y={140} tam={46} />
      <Data t={g} em={morre} ate={nunca} linha1="1834" linha2="Morre de tuberculose, aos 35 anos" />
      <Frase t={g} em={nunca} ate={de + dur + 1} texto="O menino nunca mais vê o pai." tam={58} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 2: O país sem rei ─────────────
export const C1Cap2: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="DOIS" titulo="O país sem rei" fundo={<Salao t={g} trono />} />; };
export const C2Regencia: Cena = ({ de, dur }) => {
  const g = useG(de), reg = w("o brasil passa a ser governado por regentes", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 700, 1.3], [960, 640, 1.05])}>
        <Salao t={g} />
        <P id="pedro2Menino" x={960} y={860} s={0.8} piscar={pisca(g)} cabeca={-4} />
        <g opacity={entre(g, reg, reg + 0.8)}>{[0, 1, 2].map((i) => <P key={i} id="regente" x={[420, 1500, 1720][i]} y={1060} s={1} virado={i > 0} piscar={pisca(g, i + 1)} gesto={0.3 * Math.max(0, Math.sin(g * 1.5 + i))} />)}</g>
      </Palco>
      <Frase t={g} em={de + 0.3} ate={reg} texto="Um menino de cinco anos não governa ninguém." tam={52} />
      <Conceito t={g} em={reg} ate={de + dur + 1} rotulo="1831 – 1840" titulo="Regência" texto="Políticos governam no lugar do imperador" lado="dir" />
    </AbsoluteFill>
  );
};
export const C3Desmanchar: Cena = ({ de, dur }) => {
  const g = useG(de);
  const rev: [string, number, number, string][] = [["Cabanagem", -48.5, -1.45, "1835"], ["Balaiada", -44.3, -3.5, "1838"], ["Sabinada", -38.5, -12.97, "1837"], ["Malês", -38.3, -13.6, "1835"], ["Farroupilha", -52, -30, "1835"]];
  return (
    <AbsoluteFill>
      <MapaBR lon={-48} lat={-14} z={1.8} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>{rev.map(([n, lo, la], i) => {
        const em = de + 0.8 + i * 0.6, [x, y] = px(lo, la);
        return <g key={n} opacity={entre(g, em, em + 0.4)}><circle cx={x} cy={y} r={(10 + 4 * Math.sin(g * 5 + i)) / zz} fill={VERMELHO} opacity="0.8" /><circle cx={x} cy={y} r={(24 + 10 * ((g * 1.5 + i * 0.3) % 1)) / zz} fill="none" stroke={VERMELHO} strokeWidth={3 / zz} /></g>;
      })}</>} />
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="Quase dez anos" sub="Um país que parece que vai se desmanchar" y={120} tam={74} />
    </AbsoluteFill>
  );
};
export const C4Cabanagem: Cena = ({ de, dur }) => {
  const g = useG(de), bel = w("tomam belem", de - 2), rep = w("a repressao e brutal", de - 2), terco = w("talvez um terco", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.2])}>
        <Ceu id="cab" hora="tarde" /><Mata t={g} base={640} escura />
        <rect x="-200" y="780" width={W + 400} height="500" fill="#6a7a6a" />
        {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${100 + i * 330} 800)`}><path d="M-80 0 L-80 -70 L80 -70 L80 0Z" fill="#a8865a" /><path d="M-100 -70 L0 -140 L100 -70Z" fill="#c8a868" />{[-60, 60].map((sx) => <path key={sx} d={`M${sx} 0 L${sx} 60`} stroke="#5a4030" strokeWidth="8" />)}</g>)}
        {Array.from({ length: 6 }, (_, i) => <P key={i} id="cabano" x={260 + i * 260} y={1060} s={0.8} anda={g > bel ? g * 0.9 + i : 0} piscar={pisca(g, i)} />)}
        {g > rep && <g opacity={entre(g, rep, rep + 1)}><Fumaca x={700} y={700} escala={2} semente="cbf" n={10} /></g>}
      </Palco>
      <Data t={g} em={de + 0.3} ate={rep} linha1="Pará, 1835" linha2="A Cabanagem" />
      <ListaG g={g} itens={[[w("indigenas negros", de - 2), "Indígenas, negros e mestiços pobres"], [w("que moravam em cabanas", de - 2), "Moravam em cabanas na beira dos rios"], [bel, "Tomam Belém"]]} ate={rep} x={110} y={160} tam={42} />
      <Grande g={g} em={rep + 0.5} ate={terco} texto="Dezenas de milhares de mortos" y={160} tam={70} />
      <Numero t={g} em={terco} ate={de + dur + 1} valor={1} prefixo="" sufixo="/3" rotulo="da população da província, talvez" x={960} y={340} tam={160} />
    </AbsoluteFill>
  );
};
export const C5Farrapos: Cena = ({ de, dur }) => {
  const g = useG(de), farr = w("a farroupilha", de - 2), dez = w("a guerra dura dez anos", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-50} lat={-20} z={2.2} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <NomeL z={zz} g={g} lon={-38.5} lat={-12.5} em={de + 0.2} texto="Sabinada · Bahia" tam={30} cor={VERMELHO} />
        <NomeL z={zz} g={g} lon={-44.5} lat={-4.5} em={w("no maranhao a balaiada", de - 2)} texto="Balaiada · Maranhão" tam={30} cor={VERMELHO} />
        <NomeL z={zz} g={g} lon={-53} lat={-29.5} em={farr} texto="Farroupilha · Rio Grande do Sul" tam={34} cor={VERMELHO} />
      </>} />
      <ListaG g={g} itens={[[w("os grandes criadores de gado", de - 2), "Grandes criadores de gado"], [w("irritados com os impostos", de - 2), "Contra o imposto sobre o charque"], [w("declaram uma republica separada", de - 2), "Declaram uma república separada"]]} ate={de + dur + 1} x={1180} y={440} tam={38} claro={false} />
      <Numero t={g} em={dez} ate={de + dur + 1} valor={10} rotulo="anos de guerra (1835 – 1845)" x={1500} y={260} tam={120} cor={TINTA} />
    </AbsoluteFill>
  );
};
export const C6Garibaldi: Cena = ({ de, dur }) => {
  const g = useG(de), an = w("anita", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.15], [960, 640, 1.05])}>
        <Ceu id="pampa" hora="tarde" /><Nuvens t={g} n={3} />
        <path d="M-200 700 Q600 640 1200 690 Q1700 660 2120 700 L2120 1200 L-200 1200Z" fill="#8a9a5a" />
        {Array.from({ length: 4 }, (_, i) => <P key={i} id="farrapo" x={200 + i * 170} y={980} s={0.7} piscar={pisca(g, i)} />)}
        <P id="garibaldi" x={1080} y={1040} s={1} piscar={pisca(g)} gesto={0.15} />
        <g opacity={entre(g, an, an + 0.6)}><P id="anita" x={1380} y={1040} s={0.98} virado piscar={pisca(g, 3)} /></g>
      </Palco>
      <Rotulo t={g} em={w("giuseppe garibaldi", de - 2)} ate={de + dur + 1} nome="Giuseppe Garibaldi" sub="Italiano · depois herói da unificação da Itália" />
      <Rotulo t={g} em={an} ate={de + dur + 1} nome="Anita" sub="Brasileira, de Laguna, Santa Catarina" lado="dir" y={300} />
    </AbsoluteFill>
  );
};
export const C7Males: Cena = ({ de, dur }) => {
  const g = useG(de), males = w("eles eram chamados de males", de - 2), arabe = w("muitos sabiam ler e escrever em arabe", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}>
        <Rua t={g} hora="noite" ano={1880} />
        {Array.from({ length: 7 }, (_, i) => <P key={i} id="males" x={160 + i * 260} y={1060} s={0.85} anda={g * 0.9 + i * 0.3} piscar={pisca(g, i)} gesto={0.25} />)}
      </Palco>
      <Data t={g} em={de + 0.3} ate={males} linha1="Salvador · janeiro de 1835" linha2="Madrugada" />
      <ListaG g={g} itens={[[w("centenas de africanos", de - 2), "Africanos escravizados e libertos"], [w("a maioria muculmanos", de - 2), "A maioria muçulmanos"]]} ate={males} x={110} y={160} tam={44} />
      <Conceito t={g} em={males} ate={de + dur + 1} rotulo="DO IORUBÁ IMALE" titulo="Malês" texto="Muçulmanos" lado="esq" />
      <Grande g={g} em={arabe} ate={de + dur + 1} texto="بسم الله" sub="Liam e escreviam em árabe · planejaram tudo em segredo" y={160} tam={110} />
    </AbsoluteFill>
  );
};
export const C8MalesFim: Cena = ({ de, dur }) => {
  const g = useG(de), ass = w("mas assusta tanto", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.0], [960, 540, 1.1])}><Pergaminho escuro /><Documento x={680} y={180} titulo="Ordem da polícia · Salvador" t={g - de} linhas={9} larg={560} alt={640} rot={-3} carimbo={g > ass + 1 ? "VIGIAR" : undefined} /></Palco>
      <Frase t={g} em={de + 0.3} ate={ass} texto="Derrotada em poucas horas." tam={56} />
      <ListaG g={g} itens={[[w("vigiados", de - 2), "Vigiados"], [w("revistados", de - 2), "Revistados"], [w("e expulsos", de - 2), "Expulsos"]]} ate={de + dur + 1} x={110} y={300} tam={60} />
    </AbsoluteFill>
  );
};
export const C9Caxias: Cena = ({ de, dur }) => {
  const g = useG(de), cax = w("luis alves de lima e silva", de - 2), duque = w("o futuro duque de caxias", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 620, 1.25])}>
        <Ceu id="gn" hora="dia" /><rect x="-200" y="860" width={W + 400} height="400" fill="#a89a80" />
        {Array.from({ length: 8 }, (_, i) => <P key={i} id="voluntario" x={160 + i * 140} y={980} s={0.62} quepe="#2a3a5a" anda={g * 0.8} />)}
        <g opacity={entre(g, cax, cax + 0.8)}><P id="caxias" x={1500} y={1040} s={1} virado piscar={pisca(g)} idade={0.3} cabelo="#3a2a1a" corBarba="#3a2a1a" /></g>
      </Palco>
      <Conceito t={g} em={de + 0.3} ate={cax} rotulo="1831" titulo="Guarda Nacional" texto="Tropas mandadas para as províncias" lado="esq" />
      <Rotulo t={g} em={cax} ate={de + dur + 1} nome="Luís Alves de Lima e Silva" sub="O futuro Duque de Caxias" lado="esq" />
      <ListaG g={g} itens={[[w("ele derrota a balaiada", de - 2), "Derrota a Balaiada"], [w("negocia o fim da farroupilha", de - 2), "Negocia o fim da Farroupilha (1845)"]]} ate={de + dur + 1} x={110} y={360} tam={42} />
      {g > duque && null}
    </AbsoluteFill>
  );
};
export const C10Conclusao: Cena = ({ de, dur }) => {
  const g = useG(de), ado = w("e o unico que existia", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.15])}>
        <Salao t={g} trono />
        {Array.from({ length: 6 }, (_, i) => <P key={i} id="deputado" x={160 + i * 330} y={1060} s={0.9} virado={i > 2} piscar={pisca(g, i)} cabeca={i > 2 ? -6 : 6} />)}
      </Palco>
      <Frase t={g} em={w("para o pais nao se partir", de - 2)} ate={ado} texto="Era preciso um imperador de novo." tam={56} />
      <Grande g={g} em={ado} ate={de + dur + 1} texto="E o único era um adolescente." y={160} tam={70} />
    </AbsoluteFill>
  );
};
export const C11Maioridade: Cena = ({ de, dur }) => {
  const g = useG(de), golpe = w("e o chamado golpe da maioridade", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.1], [960, 640, 1.0])}><Salao t={g} /><P id="pedro2Menino" x={960} y={1040} s={1.25} altura={0.8} piscar={pisca(g)} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Julho de 1840" linha2="Uma manobra que a lei não previa" />
      <Numero t={g} em={w("com catorze anos", de - 2)} ate={golpe} valor={14} rotulo="anos · declarado maior de idade" x={1460} y={420} tam={150} />
      <Grande g={g} em={golpe} ate={de + dur + 1} texto="Golpe da Maioridade" y={160} tam={84} />
    </AbsoluteFill>
  );
};
export const C12Coroacao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.3], [960, 640, 1.05])}>
        <Salao t={g} trono />
        <P id="pedro2" x={960} y={1060} s={1.05} altura={0.94} barba={undefined} chapeuBR="coroa" capa={VERMELHO} corForroCapa={DOURADO} piscar={pisca(g)} />
        {Array.from({ length: 4 }, (_, i) => <P key={i} id="deputado" x={[300, 520, 1400, 1620][i]} y={1080} s={0.85} virado={i > 1} />)}
      </Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="18 de julho de 1841" linha2="Aos 15 anos" />
      <Rotulo t={g} em={de + 1} ate={de + dur + 1} nome="Dom Pedro II" sub="Coroado Imperador do Brasil" lado="esq" y={340} />
    </AbsoluteFill>
  );
};
export { Montaria, Museu, Lisboa, Pantano, Caatinga, Predio, Palmeira, Chamas, Vapor, rnd, Nuvens };
