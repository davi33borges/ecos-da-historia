// Capítulo 3 (A guerra que veio de fora), 4 (Os estudantes) e 5 (O país sem rosto).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, NomeMapa, Linha, mistura,
  SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H, AF, MUNDO, LUGAR, AFG_VERDE, TALIBA, SOV, MapaAf, P, F, boca, Palco, foco, viagem, Sepia, FundoEscuro, Ficha,
  Radio, Pipa, Proibido, Icone,
} from "./base";
import { Cap, PinoL, pinta } from "./cenasA";
import { Cabul, Aldeia, Palacio, EscolaFora, SalaAula, Montes, CeuAf, CasaBarro, Acampamento, Madraca, Bamiyan, NovaYork, Estadio, Carro } from "./cenarios";
import { Kremlin, Documento, Multidao, Tanque, Helicoptero } from "../urss/cenarios";
import { Retrato } from "../urss/objetos";
import { ONU } from "../urss/objetos2";
import { ELENCO_AFEG } from "./elenco";

const L = (id: string) => LUGAR[id];
const lento = (g: number, de: number, dur: number, a = 1.03, b = 1.1) => a + (b - a) * entre(g, de, de + dur);

/** Bandeira simples que tremula. */
const Flamula: React.FC<{ x: number; y: number; cor: string; t: number; l?: number; a?: number; emblema?: boolean }> = ({ x, y, cor, t, l = 220, a = 140, emblema }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-6" y="0" width="8" height={a * 2.4} fill="#4a3a2a" />
    <path d={`M0 0 Q${l * 0.25} ${Math.sin(t * 3) * 10} ${l * 0.5} 0 T${l} 0 L${l} ${a} Q${l * 0.75} ${a + Math.sin(t * 3 + 1) * 10} ${l * 0.5} ${a} T0 ${a}Z`} fill={cor} />
    {emblema && <circle cx={l * 0.22} cy={a * 0.3} r={a * 0.16} fill="none" stroke={DOURADO} strokeWidth="5" />}
  </g>
);

// ───────────── CAPÍTULO 3: A guerra que veio de fora ─────────────
export const D1Cap3: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="TRÊS" titulo="A guerra que veio de fora" fundo={<g><CeuAf id="cap3" hora="tarde" /><Montes t={g} /></g>} />; };

export const D2Golpe: Cena = ({ de, dur }) => {
  const g = useG(de), morto = w("o presidente daoud e morto");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)} tremor={g < morto ? 6 : 0}>
        <Palacio t={g} hora="tarde" />
        <Tanque x={300 + 200 * entre(g, de, de + 4)} y={960} s={1.1} t={g} cor="#5a6044" />
        <Tanque x={1500 - 200 * entre(g, de, de + 4)} y={980} s={1.2} t={g} cor="#5a6044" virado />
        <g opacity={entre(g, morto, morto + 0.8)}><rect width={W} height={H} fill="#000" opacity="0.55" /><Retrato x={960} y={470} s={1.1} pessoa={P_VIS.daoud} luto={entre(g, morto + 0.4, morto + 1.4)} nome="Mohammed Daoud" anos="1909 – 1978" /></g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={morto} linha1="Abril de 1978" linha2="Golpe comunista em Cabul" />
    </AbsoluteFill>
  );
};
const P_VIS = Object.fromEntries(Object.entries(ELENCO_AFEG).map(([k, v]) => [k, v.visual])) as Record<string, (typeof ELENCO_AFEG)[string]["visual"]>;

export const D3Reformas: Cena = ({ de, dur }) => {
  const g = useG(de), band = w("trocam a bandeira");
  return (
    <AbsoluteFill>
      <Papel />
      <Palco z={1}><g opacity={entre(g, band, band + 0.6)}><Flamula x={1360} y={300} cor="#b3312a" t={g} l={360} a={230} emblema /></g></Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="Modelo soviético" sub="E com pressa" />
      <ListaG g={g} claro={false} itens={[[w("reforma agraria"), "Reforma agrária"], [band, "Bandeira toda vermelha"], [w("limitam o dote"), "Limite para o dote"], [w("uma idade minima"), "Idade mínima para casar"], [w("frequente aulas de alfabetizacao"), "Aulas de alfabetização para todos"]]} ate={de + dur + 1} x={120} y={300} tam={54} />
    </AbsoluteFill>
  );
};

export const D4Forca: Cena = ({ de, dur }) => {
  const g = useG(de), forca = w("mas elas chegam as aldeias"), op = w("milhares de opositores");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, forca - 0.3, forca + 0.3) }}><Papel /><Grande g={g} em={de + 0.3} ate={forca} texto="No papel: mais direitos" sub="para as mulheres" y={400} cor={TINTA} /></AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, forca - 0.3, forca + 0.3) }}>
        <Palco {...viagem([960, 600, 1.05], [900, 700, 1.3], entre(g, forca, op))}>
          <Aldeia t={g} />
          <F f="oficialAfg" x={600} y={1020} s={0.85} fuzil gesto={0.5} fala={boca(g, g < op)} piscar={pisca(g)} />
          <F f="oficialAfg" x={430} y={1010} s={0.8} fuzil piscar={pisca(g, 2)} />
          <F f="anciao" x={980} y={1020} s={0.82} virado piscar={pisca(g, 3)} />
          <F f="mulher" x={1180} y={1020} s={0.78} virado piscar={pisca(g, 4)} />
          <F f="mulher" cor="#5a4a3a" veu="#3a3a3a" x={1320} y={1020} s={0.74} virado />
        </Palco>
        <Carimbo g={g} em={forca + 0.4} ate={op} texto="PELA FORÇA" x={1160} y={200} tam={66} />
      </AbsoluteFill>
      <Escuro k={0.65 * entre(g, op - 0.2, op + 0.6)} />
      <Grande g={g} em={op} ate={de + dur + 1} texto="Milhares de presos" sub="líderes religiosos, chefes tribais · muitos mortos" y={420} />
    </AbsoluteFill>
  );
};

export const D5Explode: Cena = ({ de, dur }) => {
  const g = useG(de), her = w("a cidade de herat"), esp = w("as revoltas se espalham");
  const focos: [number, number][] = [[70.5, 35.2], [65.5, 31.5], [67.5, 36.4], [69.3, 33.4], [64, 35.5], [71, 34.8], [68.5, 35.6], [66.8, 33.1]];
  const [lon, lat, z] = chave(g, [[de, 66, 34, 2.6], [her, 63, 34.5, 4], [esp, 66.5, 34, 2.8]]);
  return (
    <AbsoluteFill>
      <MapaAf lon={lon} lat={lat} z={z} cor={(c) => (c === "AFG" ? mistura("#e6d8b6", "#e8b8a0", entre(g, esp, esp + 3)) : undefined)}
        filhos={(zz) => <>
          <PinoL z={zz} g={g} l="herat" em={her} nome="Herat" sub="Março de 1979" />
          {focos.map(([lo, la], i) => { const [x, y] = AF.proj(lo, la), k = entre(g, esp + i * 0.25, esp + 0.6 + i * 0.25); return <circle key={i} cx={x} cy={y} r={(14 + 6 * Math.sin(g * 4 + i)) * k / zz * 2} fill={VERMELHO} opacity={0.7 * k} />; })}
        </>} />
      <Grande g={g} em={de + 0.1} ate={her} texto="O país explode" y={160} tam={90} />
      <Rotulo t={g} em={her + 1} ate={esp} nome="A revolta de Herat" sub="A repressão deixa milhares de mortos" lado="dir" />
      <Rotulo t={g} em={w("o governo comunista esta perdendo")} ate={de + dur + 1} nome="Perdendo o controle" sub="Revoltas por todo o interior" lado="dir" />
    </AbsoluteFill>
  );
};

export const D6Moscou: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur, 1.1, 1.2)} x={-120}><Kremlin t={g} /></Palco>
      <Rotulo t={g} em={de + 0.4} ate={de + dur + 1} nome="Moscou" sub="Medo de perder um vizinho para os rebeldes islâmicos" />
    </AbsoluteFill>
  );
};

export const D7Invasao: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("colunas de tanques");
  return (
    <AbsoluteFill>
      <MapaAf lon={66} lat={35.5} z={2.3} cor={pinta(g, { AFG: [AFG_VERDE, de], TKM: [SOV, de], UZB: [SOV, de], TJK: [SOV, de], KGZ: [SOV, de], KAZ: [SOV, de], RUS: [SOV, de] })}
        filhos={(zz) => <>
          <NomeMapa mapa={AF} lon={63} lat={39.5} z={zz} g={g} em={de + 0.3} texto="União Soviética" tam={40} cor={PAPEL} />
          <Linha mapa={AF} pontos={[L("termez"), L("mazar"), [68.7, 35.6], L("cabul")]} z={zz} k={entre(g, t0, t0 + 4)} seta larg={12} cor={SOV} />
          <Linha mapa={AF} pontos={[L("kushka"), L("herat"), [62.9, 32.4], L("kandahar")]} z={zz} k={entre(g, t0 + 0.6, t0 + 4.6)} seta larg={12} cor={SOV} />
        </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Dezembro de 1979" linha2="A invasão soviética" />
    </AbsoluteFill>
  );
};

export const D8Amin: Cena = ({ de, dur }) => {
  const g = useG(de), mata = w("e matam o proprio presidente"), troca = w("no lugar dele colocam");
  const AMIN = { traje: "terno" as const, cor: "#2c2e34", cabelo: "#2a2220", penteado: "penteadoTras" as const, pele: "#d9a47e", sobrancelhas: "grossas" as const };
  const KARMAL = { traje: "terno" as const, cor: "#34363c", cabelo: "#3a3430", penteado: "penteadoTras" as const, bigode: "fino" as const, pele: "#d9a47e", largura: 1.08 };
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)} tremor={g < mata + 1 ? 4 : 0}>
        <Palacio t={g} hora="noite" />
        {Array.from({ length: 6 }, (_, i) => <F key={i} f="soldadoSov" x={-200 + i * 130 + 500 * entre(g, de, de + 5)} y={1000} s={0.62} anda={g * 0.9 + i * 0.3} />)}
        <g opacity={entre(g, mata, mata + 0.6)}><rect width={W} height={H} fill="#000" opacity="0.5" /><Retrato x={troca > g ? 960 : 620} y={470} s={1} pessoa={AMIN} luto={entre(g, mata + 0.6, mata + 1.6)} nome="Hafizullah Amin" anos="Presidente, 1979" /></g>
        <g opacity={entre(g, troca, troca + 0.6)}><Retrato x={1300} y={470} s={1} pessoa={KARMAL} nome="Babrak Karmal" anos="Escolhido por Moscou" /></g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={mata} linha1="27 de dezembro de 1979" linha2="Palácio presidencial, Cabul" />
    </AbsoluteFill>
  );
};

export const D9Guerra: Cena = ({ de, dur }) => {
  const g = useG(de), dez = w("vai durar quase dez anos");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <CeuAf id="d9" hora="tarde" /><Montes t={g} />
        <Helicoptero x={1700 - 140 * (g - de)} y={300 + Math.sin(g) * 20} s={1} t={g} />
        <Helicoptero x={2100 - 140 * (g - de)} y={420 + Math.sin(g + 1) * 20} s={0.8} t={g} />
        <Tanque x={500 + 40 * (g - de)} y={980} s={1} t={g} cor="#4e5838" />
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={dez} nome="A mesma guerra" sub="Do vídeo sobre a queda da União Soviética" />
      <Grande g={g} em={w("deveria durar meses")} ate={dez} texto="Meses?" y={420} tam={90} />
      <Grande g={g} em={dez} ate={de + dur + 1} texto="Quase 10 anos" sub="1979 – 1989" y={420} tam={100} />
    </AbsoluteFill>
  );
};

export const D10Mujahidin: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 680, 1.25], entre(g, de, de + dur))}>
        <CeuAf id="d10" hora="dia" /><Montes t={g} base={820} />
        {Array.from({ length: 7 }, (_, i) => <P key={i} id="mujahid" x={300 + i * 210} y={1000 + (i % 2) * 30} s={0.8 - (i % 3) * 0.05} virado={i % 2 === 1} piscar={pisca(g, i)} respira={g * 0.3 + i} />)}
      </Palco>
      <Conceito t={g} em={w("os mujahidin")} ate={de + dur + 1} rotulo="QUEM SÃO" titulo="Mujahidin" texto="Os combatentes da guerra santa" />
      <Rotulo t={g} em={w("sao dezenas de grupos")} ate={de + dur + 1} nome="Dezenas de grupos" sub="Divididos entre si, unidos contra os soviéticos" lado="dir" y={720} />
    </AbsoluteFill>
  );
};

export const D11Apoio: Cena = ({ de, dur }) => {
  const g = useG(de), eua = w("por meio da cia"), sau = w("a arabia saudita entra"), pak = w("e quem distribui tudo");
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={50} lat={30} z={2.4} cor={pinta(g, { AFG: [AFG_VERDE, de], SAU: ["#6a9a5a", sau], PAK: ["#3a7a4a", pak] })}
        filhos={(zz) => <>
          <Linha mapa={MUNDO} pontos={[[8, 30], [30, 30], [55, 29], [69, 31.5]]} z={zz} k={entre(g, eua, eua + 2)} seta larg={10} cor="#2a4a8a" />
          <NomeMapa mapa={MUNDO} lon={18} lat={33} z={zz} g={g} em={eua} texto="EUA · CIA" tam={40} cor="#2a4a8a" />
          <Linha mapa={MUNDO} pontos={[L("riad"), [60, 27], [68, 30]]} z={zz} k={entre(g, sau, sau + 1.6)} seta larg={10} cor="#3a6a2a" />
          <NomeMapa mapa={MUNDO} lon={45} lat={22} z={zz} g={g} em={sau} texto="Arábia Saudita" tam={36} />
          <NomeMapa mapa={MUNDO} lon={70} lat={27.5} z={zz} g={g} em={pak} texto="Paquistão" tam={36} />
          {[0, 1, 2].map((i) => <Linha key={i} mapa={MUNDO} pontos={[[70.5, 31], [67 + i * 1.5, 33.6 + i * 0.6]]} z={zz} k={entre(g, pak + 1 + i * 0.3, pak + 2 + i * 0.3)} seta larg={7} cor={VERMELHO} />)}
        </>} />
      <Grande g={g} em={w("e o auge da guerra fria")} ate={eua} texto="Guerra Fria" y={160} tam={90} />
      <Conceito t={g} em={w("o seu proprio vietna")} ate={eua} rotulo="O PLANO" titulo="Um Vietnã soviético" texto="Atolar os soviéticos numa guerra sem fim" lado="dir" />
      <Rotulo t={g} em={eua} ate={pak} nome="Bilhões de dólares em armas" sub="Estados Unidos e Arábia Saudita" lado="dir" />
      <Rotulo t={g} em={pak + 0.6} ate={de + dur + 1} nome="O serviço secreto do Paquistão" sub="Prefere os grupos mais religiosos e mais radicais" lado="dir" />
    </AbsoluteFill>
  );
};

export const D12BinLaden: Cena = ({ de, dur }) => {
  const g = useG(de), ob = w("chamado osama bin laden");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 640, 1.4], entre(g, ob - 1, ob + 1))}>
        <CeuAf id="d12" hora="tarde" /><Montes t={g} base={800} />
        <P id="mujahid" x={600} y={1010} s={0.8} piscar={pisca(g)} />
        <P id="binladen" x={960} y={1020} s={0.9} piscar={pisca(g, 2)} respira={g * 0.3} />
        <P id="mujahid" x={1300} y={1010} s={0.8} virado piscar={pisca(g, 4)} />
      </Palco>
      <Rotulo t={g} em={de + 0.4} ate={ob} nome="Voluntários estrangeiros" sub="De vários países" />
      <Rotulo t={g} em={ob} ate={de + dur + 1} nome="Osama bin Laden" sub="Jovem saudita, de família riquíssima" />
    </AbsoluteFill>
  );
};

export const D13Devasta: Cena = ({ de, dur }) => {
  const g = useG(de), minas = w("o pais fica cheio de minas");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)} tremor={g < minas ? 3 : 0}><Aldeia t={g} hora="cinza" fumaca={1} /></Palco>
      <Escuro k={0.25} />
      <Grande g={g} em={de + 0.2} ate={w("os sovieticos bombardeiam")} texto="Uma guerra devastadora" y={180} tam={80} />
      <Rotulo t={g} em={w("os sovieticos bombardeiam")} ate={minas} nome="Aldeias bombardeadas" sub="Para tirar o apoio dos rebeldes" />
      <Rotulo t={g} em={minas} ate={de + dur + 1} nome="Minas terrestres" sub="Espalhadas pelo país inteiro" />
      <Numero t={g} em={w("mais de um milhao")} ate={de + dur + 1} valor={1000000} prefixo="+" rotulo="afegãos mortos (estimativa)" y={560} tam={130} />
    </AbsoluteFill>
  );
};

export const D14Refugiados: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = de + 0.3, maior = w("os afegaos viram o maior");
  return (
    <AbsoluteFill>
      <MapaAf lon={64} lat={32.5} z={1.9} cor={pinta(g, { AFG: [AFG_VERDE, de], PAK: ["#c89a6a", t0 + 1], IRN: ["#c89a6a", t0 + 1.6] })}
        filhos={(zz) => <>
          {[[[69, 34], [72, 33.6]], [[66, 31.5], [67.5, 29.5]], [[70, 35], [72.5, 34.2]], [[68, 32.5], [69.5, 30.2]]].map((p, i) => <Linha key={i} mapa={AF} pontos={p as [number, number][]} z={zz} k={entre(g, t0 + i * 0.3, t0 + 1.6 + i * 0.3)} seta larg={11} />)}
          {[[[62.5, 34.3], [59.5, 34]], [[62, 32], [59, 31.5]]].map((p, i) => <Linha key={"i" + i} mapa={AF} pontos={p as [number, number][]} z={zz} k={entre(g, t0 + 0.8 + i * 0.3, t0 + 2.4 + i * 0.3)} seta larg={11} />)}
          <NomeMapa mapa={AF} lon={71} lat={29} z={zz} g={g} em={t0 + 1} texto="Paquistão" tam={38} />
          <NomeMapa mapa={AF} lon={56} lat={33} z={zz} g={g} em={t0 + 1.6} texto="Irã" tam={38} />
        </>} />
      <Numero t={g} em={de + 0.2} ate={de + dur + 1} valor={5000000} prefixo="+" rotulo="afegãos fogem do país" x={1360} y={180} tam={110} />
      <Rotulo t={g} em={maior} ate={de + dur + 1} nome="O maior grupo de refugiados do planeta" sub="Anos 1980" y={860} />
    </AbsoluteFill>
  );
};

export const D15Campos: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [900, 700, 1.3], entre(g, de, de + dur))}>
        <Acampamento t={g} />
        {Array.from({ length: 5 }, (_, i) => <F key={i} f="menino" x={500 + i * 190} y={1010 + (i % 2) * 16} s={0.85} virado={i % 2 === 1} piscar={pisca(g, i)} />)}
      </Palco>
      <Rotulo t={g} em={de + 0.4} ate={de + dur + 1} nome="Campos de refugiados" sub="Paquistão, anos 1980" />
      <Frase t={g} em={w("uma geracao inteira de meninos")} ate={de + dur + 1} texto="Uma geração de meninos que nunca viu o próprio país em paz." tam={52} />
    </AbsoluteFill>
  );
};

export const D16Madracas: Cena = ({ de, dur }) => {
  const g = useG(de), longe = w("longe das maes");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur, 1.04, 1.16)}><Madraca t={g} meninos={12} /></Palco>
      <Conceito t={g} em={w("as madracas")} ate={longe} rotulo="ESCOLAS RELIGIOSAS" titulo="Madraças" texto="Pagas por doadores de países ricos do Golfo" />
      <ListaG g={g} itens={[[w("uma versao muito rigida"), "Uma versão rígida da religião"], [longe, "Longe das mães e das irmãs"], [w("de qualquer mulher"), "Longe de qualquer mulher"]]} ate={de + dur + 1} x={110} y={560} tam={50} />
    </AbsoluteFill>
  );
};

export const D17Talib: Cena = ({ de, dur }) => {
  const g = useG(de), pl = w("no plural");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <div style={{ position: "absolute", top: 340, width: W, textAlign: "center", fontFamily: SERIF, color: PAPEL }}>
        <div style={{ fontSize: 40, letterSpacing: 10, color: DOURADO, opacity: entre(g, de + 0.2, de + 0.8) }}>{g < pl ? "O ALUNO" : "OS ALUNOS"}</div>
        <div style={{ fontSize: 200, fontWeight: 700, letterSpacing: 16, opacity: entre(g, w("e chamado de talib"), w("e chamado de talib") + 0.6) }}>TALIB{g > pl ? <span style={{ color: VERMELHO, opacity: entre(g, pl + 0.4, pl + 1) }}>Ã</span> : null}</div>
        <div style={{ fontSize: 44, opacity: entre(g, pl + 0.6, pl + 1.4) }}>em pashto, “estudantes”</div>
      </div>
    </AbsoluteFill>
  );
};

/** Ponte sobre o Amu Dária. */
const Ponte: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <CeuAf id="ponte" hora="cinza" />
    <Montes t={t} base={640} neve />
    <rect y={760} width={W} height={320} fill="#5a6a70" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-100 + i * 260 + ((t * 30) % 260)} ${820 + (i % 3) * 70} q60 -10 120 0`} stroke="#8a9aa0" strokeWidth="4" fill="none" />)}
    <rect x="-20" y="700" width="1960" height="40" fill="#6a6258" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={60 + i * 260} y="740" width="40" height="300" fill="#5a524a" />)}
    <path d="M-20 700 L1940 700" stroke="#3a3430" strokeWidth="6" />
    {Array.from({ length: 30 }, (_, i) => <rect key={"g" + i} x={i * 66} y="660" width="6" height="40" fill="#3a3430" />)}
  </g>
);

export const D18Ponte: Cena = ({ de, dur }) => {
  const g = useG(de), sov = w("a uniao sovietica perdeu"), af = w("o afeganistao perdeu muito mais");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <Ponte t={g} />
        {[0, 1].map((i) => <Tanque key={i} x={-300 + i * 500 + 220 * (g - de)} y={705} s={0.75} t={g} cor="#4e5838" />)}
        <F f="soldadoSov" chapeu90="quepeSov" fuzil={false} x={1200 + 40 * (g - de)} y={705} s={0.6} anda={g * 0.7} />
      </Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="15 de fevereiro de 1989" linha2="Ponte sobre o rio Amu Dária" />
      <Numero t={g} em={sov} ate={af} valor={15000} prefixo="~" rotulo="soldados soviéticos mortos" y={320} tam={120} />
      <Grande g={g} em={af} ate={de + dur + 1} texto="O Afeganistão perdeu muito mais" y={320} tam={74} />
    </AbsoluteFill>
  );
};

export const D19Embora: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={50} lat={30} z={2.4} cor={(c) => (c === "AFG" ? mistura(AFG_VERDE, "#9a8a7a", entre(g, de, de + dur)) : undefined)}
        filhos={(zz) => <><Linha mapa={MUNDO} pontos={[[68, 33], [50, 32], [25, 33], [0, 34]]} z={zz} k={entre(g, de + 1, de + 4)} seta larg={10} cor="#2a4a8a" tracejada /><NomeMapa mapa={MUNDO} lon={14} lat={37} z={zz} g={g} em={de + 2} texto="EUA" tam={40} cor="#2a4a8a" /></>} />
      <Rotulo t={g} em={de + 0.5} ate={de + dur + 1} nome="Os americanos perdem o interesse" sub="E também vão embora" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 4: Os estudantes ─────────────
export const E1Cap4: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="QUATRO" titulo="Os estudantes" fundo={<Madraca t={g} />} />; };

export const E2Najibullah: Cena = ({ de, dur }) => {
  const g = useG(de), cai = w("em abril de mil novecentos e noventa e dois"), entram = w("os mujahidin entram em cabul");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <Palacio t={g} hora="tarde" />
        <g opacity={1 - entre(g, entram, entram + 0.6)}><P id="najibullah" x={960} y={1040} s={1.2} piscar={pisca(g)} respira={g * 0.3} /></g>
        {g > entram && Array.from({ length: 7 }, (_, i) => <P key={i} id="mujahid" x={-300 + i * 170 + 700 * entre(g, entram, entram + 4)} y={1000 + (i % 2) * 20} s={0.75} anda={g * 0.8 + i * 0.3} />)}
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={cai} nome="Najibullah" sub="Presidente comunista · resiste mais três anos" />
      <Carimbo g={g} em={cai} ate={entram + 1} texto="ABRIL 1992 · CAI" x={1100} y={220} tam={60} />
      <Rotulo t={g} em={entram + 0.3} ate={de + dur + 1} nome="Os mujahidin em Cabul" sub="Como vencedores" lado="dir" />
    </AbsoluteFill>
  );
};

export const E3GuerraCivil: Cena = ({ de, dur }) => {
  const g = useG(de), dest = w("e destruida por foguetes");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)} tremor={4 + 6 * Math.max(0, Math.sin(g * 1.7))}>
        <Cabul t={g} epoca={1994} hora="cinza" />
        {Array.from({ length: 5 }, (_, i) => { const c = ((g * 0.6 + i * 0.37) % 1); return <path key={i} d={`M${200 + i * 380} ${100} L${200 + i * 380 + 300 * c} ${100 + 500 * c}`} stroke="#f0d8a0" strokeWidth="5" opacity={c < 0.9 ? 0.8 : 0} />; })}
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={dest} nome="Bairro por bairro" sub="Os comandantes disputam a capital" />
      <Rotulo t={g} em={dest} ate={de + dur + 1} nome="Cabul destruída" sub="Por foguetes disparados pelos próprios afegãos" />
      <Grande g={g} em={w("dezenas de milhares de civis")} ate={de + dur + 1} texto="Dezenas de milhares de civis mortos" y={820} tam={60} />
    </AbsoluteFill>
  );
};

export const E4Estradas: Cena = ({ de, dur }) => {
  const g = useG(de), rel = w("ha relatos de saques");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 700, 1.25], entre(g, de, rel))}>
        <CeuAf id="e4" hora="tarde" /><Montes t={g} base={760} />
        <path d="M760 1080 L900 700 L1020 700 L1160 1080Z" fill="#b8a07a" />
        <path d="M600 820 L1320 820" stroke="#6a4a2a" strokeWidth="10" /><rect x="590" y="760" width="20" height="160" fill="#4a3a2a" /><rect x="1310" y="760" width="20" height="160" fill="#4a3a2a" />
        <F f="homem" fuzil x={560} y={1000} s={0.85} piscar={pisca(g)} />
        <F f="chefe" fuzil x={1380} y={1000} s={0.9} virado piscar={pisca(g, 2)} gesto={0.4} />
        <Carro x={960 + 80 * Math.sin(g * 0.2)} y={900} s={0.9} cor="#8a8a7a" />
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={rel} nome="Senhores da guerra" sub="Cada estrada com o seu pedágio" />
      <Escuro k={0.7 * entre(g, rel - 0.2, rel + 0.6)} />
      <ListaG g={g} itens={[[rel, "Saques"], [w("de execucoes"), "Execuções"], [w("e de mulheres e meninas"), "Mulheres e meninas sequestradas"]]} ate={de + dur + 1} x={360} y={340} tam={66} />
    </AbsoluteFill>
  );
};

export const E5Kandahar: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("perto de kandahar");
  return (
    <AbsoluteFill>
      <MapaAf lon={66} lat={32.5} z={chave(g, [[de, 2.4], [t0, 2.4], [t0 + 2, 4.6]])[0]} cor={(c) => (c === "AFG" ? "#e6d8b6" : undefined)}
        filhos={(zz) => <PinoL z={zz} g={g} l="kandahar" em={t0} nome="Kandahar" sub="Sul do Afeganistão, 1994" />} />
      <Grande g={g} em={de + 0.2} ate={t0} texto="O caos" y={180} tam={90} />
      <Rotulo t={g} em={w("um pequeno grupo")} ate={de + dur + 1} nome="Estudantes religiosos armados" sub="Um pequeno grupo" lado="dir" />
    </AbsoluteFill>
  );
};

export const E6Omar: Cena = ({ de, dur }) => {
  const g = useG(de), nome = w("mula mohammad omar");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 620, 1.05], [960, 560, 1.7], entre(g, de, nome + 1))}>
        <Aldeia t={g} hora="tarde" />
        <P id="omar" x={960} y={1040} s={1.0} piscar={pisca(g)} respira={g * 0.3} />
        <P id="taliba" x={700} y={1030} s={0.85} piscar={pisca(g, 2)} />
        <P id="taliba" x={1220} y={1030} s={0.85} virado piscar={pisca(g, 4)} />
      </Palco>
      <Rotulo t={g} em={w("perdido um olho")} ate={nome} nome="Um mulá de aldeia" sub="Perdeu um olho na guerra contra os soviéticos" />
      <Rotulo t={g} em={nome} ate={de + dur + 1} nome="Mulá Mohammad Omar" sub="Fundador do Talibã" />
    </AbsoluteFill>
  );
};

export const E7Lenda: Cena = ({ de, dur }) => {
  const g = useG(de), dv = w("ninguem sabe se"), mostra = w("mas ela mostra");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <Aldeia t={g} hora="cinza" />
        <Tanque x={1400} y={980} s={1} t={g} cor="#4e5838" />
        {[0, 1, 2, 3].map((i) => <P key={i} id="taliba" x={300 + i * 170 + 200 * entre(g, w("omar e trinta homens"), w("omar e trinta homens") + 3)} y={1000} s={0.75} anda={g * 0.8 + i * 0.3} />)}
      </Palco>
      <Sepia k={0.55} />
      <Rotulo t={g} em={de + 0.4} ate={dv} nome="A história que o Talibã conta" sub="Duas meninas sequestradas · um comandante punido" />
      <Carimbo g={g} em={dv} ate={de + dur + 1} texto="LENDA?" x={760} y={240} tam={96} />
      <Frase t={g} em={mostra} ate={de + dur + 1} texto="Como queria ser visto: quem traz ordem e protege o povo." tam={52} />
    </AbsoluteFill>
  );
};

export const E8Funciona: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><CeuAf id="e8" hora="dia" /><Montes t={g} base={760} /><path d="M760 1080 L900 700 L1020 700 L1160 1080Z" fill="#b8a07a" /><Carro x={900 + 120 * (g - de)} y={920} s={0.9} cor="#c8b89a" /></Palco>
      <Grande g={g} em={w("e para muita gente")} ate={w("os talibas acabam")} texto="Funciona" sub="para muita gente cansada de guerra" y={200} tam={90} />
      <ListaG g={g} itens={[[w("acabam com os pedagios"), "Fim dos pedágios"], [w("desarmam milicias"), "Milícias desarmadas"], [w("e as estradas ficam seguras"), "Estradas seguras"]]} ate={de + dur + 1} x={110} y={200} tam={58} />
    </AbsoluteFill>
  );
};

export const E9Avanco: Cena = ({ de, dur }) => {
  const g = useG(de), kan = w("tomam kandahar"), pak = w("recebem armas"), mad = w("e milhares de alunos das madracas");
  const [x, y] = AF.proj(...L("kandahar"));
  return (
    <AbsoluteFill>
      <MapaAf lon={67} lat={32.5} z={2.6} cor={pinta(g, { AFG: ["#e6d8b6", de], PAK: ["#c8b08a", pak] })}
        filhos={(zz) => <>
          <circle cx={x} cy={y} r={(20 + 70 * entre(g, kan, de + dur)) / 1} fill={TALIBA} opacity={0.35 * entre(g, kan, kan + 1)} />
          <PinoL z={zz} g={g} l="kandahar" em={kan} nome="Kandahar" sub="Novembro de 1994" />
          <Linha mapa={AF} pontos={[L("quetta"), [66.4, 31]]} z={zz} k={entre(g, pak, pak + 1.4)} seta larg={11} cor="#3a7a4a" />
          <NomeMapa mapa={AF} lon={69.3} lat={30.6} z={zz} g={g} em={pak} texto="Paquistão" tam={36} />
          {[[L("quetta"), [66.2, 31.3]], [L("peshawar"), [70.2, 34.2]], [[69.5, 31], [67.4, 31.8]]].map((p, i) => <Linha key={i} mapa={AF} pontos={p as [number, number][]} z={zz} k={entre(g, mad + i * 0.4, mad + 2 + i * 0.4)} seta larg={7} cor={TALIBA} />)}
        </>} />
      <Rotulo t={g} em={pak} ate={mad} nome="Armas, dinheiro e conselheiros" sub="Do Paquistão" lado="dir" />
      <Rotulo t={g} em={mad} ate={de + dur + 1} nome="Alunos das madraças" sub="Atravessam a fronteira aos milhares" lado="dir" />
    </AbsoluteFill>
  );
};

export const E10Cabul96: Cena = ({ de, dur }) => {
  const g = useG(de), naj = w("o ultimo presidente comunista najibullah"), tiram = w("os talibas o tiram");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, naj - 0.3, naj + 0.4) }}>
        <Palco z={lento(g, de, dur)}>
          <Cabul t={g} epoca={1994} />
          {[0, 1].map((i) => <g key={i} transform={`translate(${-500 + i * 700 + 260 * (g - de)} 0)`}><Carro x={0} y={930} s={1.1} cor="#e8e4da" />{[0, 1, 2].map((k) => <P key={k} id="taliba" x={-50 + k * 50} y={900} s={0.45} />)}</g>)}
        </Palco>
        <Data t={g} em={de + 0.3} ate={naj} linha1="27 de setembro de 1996" linha2="O Talibã entra em Cabul" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, naj - 0.3, naj + 0.4) }}>
        <Palco z={1}><ONU t={g} /><rect width={W} height={H} fill="#000" opacity={0.35 + 0.25 * entre(g, tiram, tiram + 1)} /><Retrato x={960} y={460} s={1.1} pessoa={P_VIS.najibullah} luto={entre(g, tiram, tiram + 1.2)} nome="Najibullah" anos="1947 – 1996" /></Palco>
        <Rotulo t={g} em={naj + 0.5} ate={tiram} nome="Escondido num prédio da ONU" sub="Havia quatro anos" />
        <Rotulo t={g} em={tiram + 0.4} ate={de + dur + 1} nome="Morto pelo Talibã" sub="O corpo exposto no centro da cidade" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const E11Radio: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#2a2420" }}>
      <Palco z={lento(g, de, dur, 1.05, 1.2)}>
        <rect width={W} height={H} fill="#3a3028" /><rect y={760} width={W} height={320} fill="#5a4636" />
        <Radio x={960} y={700} s={1.4} t={g} som={entre(g, de + 1, de + 2)} />
        <F f="homem" x={420} y={1080} s={0.9} piscar={pisca(g)} /><F f="mulher" x={1500} y={1080} s={0.85} virado piscar={pisca(g, 3)} />
      </Palco>
      <Rotulo t={g} em={de + 0.8} ate={de + dur + 1} nome="As primeiras ordens" sub="Pelo rádio, no dia seguinte" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 5: O país sem rosto ─────────────
export const F1Cap5: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="CINCO" titulo="O país sem rosto" fundo={<g><Cabul t={g} epoca={1994} />{[0, 1, 2].map((i) => <P key={i} id="burca" x={700 + i * 220} y={1000} s={0.8} />)}</g>} />; };

export const F2Decretos: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Papel />
      <ListaG g={g} claro={false} itens={[[w("estao proibidas de trabalhar"), "Proibidas de trabalhar fora de casa"], [w("as escolas para meninas sao fechadas"), "Escolas de meninas fechadas"], [w("a universidade tambem"), "Universidade fechada"]]} ate={de + dur + 1} x={140} y={260} tam={62} />
      <Carimbo g={g} em={de + 0.3} ate={de + dur + 1} texto="DECRETO" x={1380} y={120} tam={60} />
    </AbsoluteFill>
  );
};

export const F3Burca: Cena = ({ de, dur }) => {
  const g = useG(de), mah = w("o mahram"), bur = w("e sem a burca");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [1000, 640, 1.5], entre(g, bur, bur + 2))}>
        <Cabul t={g} epoca={1994} />
        <F f="homem" x={800 + 30 * (g - de)} y={1000} s={0.85} anda={g * 0.7} />
        <P id="burca" x={1000 + 30 * (g - de)} y={1000} s={0.82} />
        <P id="burca" x={1500} y={995} s={0.7} burca="#6a8aa8" />
      </Palco>
      <Conceito t={g} em={mah} ate={bur} rotulo="MAHRAM" titulo="Um parente homem" texto="Nenhuma mulher sai sozinha" />
      <Conceito t={g} em={bur} ate={de + dur + 1} rotulo="BURCA" titulo="O corpo inteiro coberto" texto="Uma tela de pano na frente dos olhos" />
    </AbsoluteFill>
  );
};

export const F4Janelas: Cena = ({ de, dur }) => {
  const g = useG(de), pinta = entre(g, w("devem ser pintadas"), w("devem ser pintadas") + 2.5), barba = w("deixar a barba crescer");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <CeuAf id="f4" hora="dia" />
        <rect x="360" y="180" width="1200" height="900" fill="#c9a77c" />
        {[0, 1, 2].map((i) => <g key={i}><rect x={480 + i * 360} y={620} width={240} height={240} fill="#5a7a8a" /><rect x={480 + i * 360} y={620 + 240 * (1 - pinta)} width={240} height={240 * pinta} fill="#f2eee6" /><rect x={480 + i * 360} y={300} width={240} height={200} fill="#5a7a8a" /></g>)}
        <g opacity={entre(g, barba, barba + 0.5)}><F f="homem" barba="cheia" x={1700} y={1080} s={1.1} virado piscar={pisca(g)} /></g>
      </Palco>
      <ListaG g={g} itens={[[w("as janelas das casas"), "Janelas pintadas"], [w("sapatos que facam barulho"), "Sapatos sem barulho"], [barba, "Barba obrigatória para os homens"]]} ate={de + dur + 1} x={80} y={80} tam={52} />
    </AbsoluteFill>
  );
};

export const F5Proibidos: Cena = ({ de, dur }) => {
  const g = useG(de);
  const itens: [string, Parameters<typeof Icone>[0]["tipo"], string][] = [["a televisao e proibida", "tv", "Televisão"], ["a musica e proibida", "musica", "Música"], ["fotografias", "foto", "Fotos"], ["filmes", "tv", "Filmes"], ["e ate soltar pipa", "pipa", "Pipa"]];
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Grande g={g} em={de + 0.1} ate={de + dur + 1} texto="E não são só as mulheres" y={120} tam={64} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {itens.map(([f, tipo, r], i) => <Proibido key={i} x={260 + i * 350} y={560} r={120} k={entre(g, w(f), w(f) + 0.5)} rotulo={r}><Icone tipo={tipo} /></Proibido>)}
      </svg>
    </AbsoluteFill>
  );
};

export const F6Ministerio: Cena = ({ de, dur }) => {
  const g = useG(de), fisc = w("os fiscais andam");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 660, 1.25], entre(g, fisc, de + dur))}>
        <Cabul t={g} epoca={1994} />
        {[0, 1].map((i) => <g key={i}><P id="taliba" fuzil={false} x={700 + i * 300 + 40 * (g - de)} y={1000} s={0.85} anda={g * 0.7 + i} /><path d={`M${740 + i * 300 + 40 * (g - de)} 760 L${800 + i * 300 + 40 * (g - de)} 600`} stroke="#5a3a1a" strokeWidth="8" strokeLinecap="round" /></g>)}
        <P id="burca" x={1500} y={1000} s={0.8} />
      </Palco>
      <Conceito t={g} em={de + 0.4} ate={fisc} rotulo="QUEM FISCALIZA" titulo="Ministério da Promoção da Virtude e da Prevenção do Vício" texto="A polícia religiosa do Talibã" />
      <Rotulo t={g} em={fisc} ate={de + dur + 1} nome="Fiscais com chicotes e varas" sub="Punições ali mesmo, na frente de todos" />
    </AbsoluteFill>
  );
};

export const F7Viuvas: Cena = ({ de, dur }) => {
  const g = useG(de), hosp = w("os hospitais quase param");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><Cabul t={g} epoca={1994} hora="cinza" /><P id="burca" x={760} y={1010} s={0.82} /><P id="burca" x={1060} y={1015} s={0.76} burca="#6a8aa8" /><F f="menino" x={1220} y={1010} s={0.8} /></Palco>
      <ListaG g={g} itens={[[w("havia milhares de mulheres"), "Milhares trabalhavam"], [w("viuvas de guerra"), "Muitas eram viúvas de guerra"], [w("perdem o emprego"), "Perdem o emprego"], [w("pedir esmola"), "Pedem esmola na rua"]]} ate={hosp} x={100} y={140} tam={52} />
      <Rotulo t={g} em={hosp} ate={de + dur + 1} nome="Hospitais quase param" sub="Mulheres só atendidas com muitas restrições" />
    </AbsoluteFill>
  );
};

export const F8Secreta: Cena = ({ de, dur }) => {
  const g = useG(de), desc = w("se a escola for descoberta");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 640, 1.25], entre(g, de, de + dur))}>
        <rect width={W} height={H} fill="#3a2e26" /><rect y={820} width={W} height={260} fill="#6a4a3a" />
        <rect x="160" y="200" width="300" height="220" fill="#1a1612" /><rect x="190" y="230" width="240" height="160" fill="#2a2a3a" />
        <rect x="700" y="260" width="520" height="300" fill="#2e3a34" stroke="#5a4a3a" strokeWidth="14" />
        <F f="professora" x={1420} y={1000} s={0.95} virado gesto={0.4} fala={boca(g)} piscar={pisca(g)} />
        {Array.from({ length: 5 }, (_, i) => <F key={i} f="menina1920" veu="#d8d0c0" x={360 + i * 190} y={1060} s={0.68} piscar={pisca(g, i)} />)}
        <circle cx="300" cy="160" r="140" fill="#f0d8a0" opacity="0.12" />
      </Palco>
      <Carimbo g={g} em={w("organizam escolas secretas")} ate={de + dur + 1} texto="ESCOLA SECRETA" x={700} y={120} tam={64} />
      <Rotulo t={g} em={w("livros escondidos")} ate={desc} nome="Livros escondidos" sub="Debaixo da roupa" />
      <Rotulo t={g} em={desc} ate={de + dur + 1} nome="Se for descoberta" sub="A professora pode ser presa" />
    </AbsoluteFill>
  );
};

export const F9Estadio: Cena = ({ de, dur }) => {
  const g = useG(de), film = w("uma ativista afega filma");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><Estadio t={g} /></Palco>
      <Escuro k={0.4} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Novembro de 1999" linha2="Estádio de futebol de Cabul" />
      <Rotulo t={g} em={w("chamada zarmina")} ate={film} nome="Zarmina" sub="Mãe de sete filhos · executada em público" />
      <Rotulo t={g} em={film} ate={de + dur + 1} nome="Filmado em segredo" sub="Câmera escondida debaixo da burca · RAWA" />
      <Grande g={g} em={w("as imagens correm o mundo")} ate={de + dur + 1} texto="As imagens correm o mundo" y={800} tam={64} />
    </AbsoluteFill>
  );
};

export const F10Reconhecido: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("o paquistao a arabia saudita"), fech = w("para o resto do mundo");
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={60} lat={28} z={2.2} cor={(c) => (c === "AFG" ? mistura(TALIBA, "#4a4a4a", entre(g, fech, fech + 2)) : c === "PAK" || c === "SAU" || c === "ARE" ? mistura("#dccba6", "#c46a3a", entre(g, t0 + (c === "PAK" ? 0 : c === "SAU" ? 0.7 : 1.4), t0 + (c === "PAK" ? 0.8 : c === "SAU" ? 1.5 : 2.2))) : mistura("#dccba6", "#a8a296", entre(g, fech, fech + 2)))}
        filhos={(zz) => <>
          <NomeMapa mapa={MUNDO} lon={69} lat={28} z={zz} g={g} em={t0} texto="Paquistão" tam={34} />
          <NomeMapa mapa={MUNDO} lon={45} lat={23} z={zz} g={g} em={t0 + 0.7} texto="Arábia Saudita" tam={34} />
          <NomeMapa mapa={MUNDO} lon={54} lat={22} z={zz} g={g} em={t0 + 1.4} texto="Emirados" tam={30} />
        </>} />
      <Grande g={g} em={de + 0.3} ate={fech} texto="Só 3 países reconhecem" y={140} tam={72} />
      <Rotulo t={g} em={fech} ate={de + dur + 1} nome="Um país fechado" sub="Ninguém de fora sabe o que acontece lá dentro" />
    </AbsoluteFill>
  );
};

export const F11AlQaeda: Cena = ({ de, dur }) => {
  const g = useG(de), aq = w("a organizacao dele");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 640, 1.3], [960, 600, 1.05], entre(g, aq, aq + 2))}>
        <CeuAf id="f11" hora="tarde" /><Montes t={g} base={800} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${200 + i * 280} 960 l90 -110 l90 110Z`} fill={["#8a7a5a", "#7a6a4a"][i % 2]} opacity={entre(g, aq + i * 0.2, aq + 0.6 + i * 0.2)} />)}
        <P id="binladen" x={960} y={1030} s={0.95} piscar={pisca(g)} respira={g * 0.3} />
      </Palco>
      <Rotulo t={g} em={w("desde mil novecentos e noventa e seis osama")} ate={aq} nome="Osama bin Laden" sub="Hóspede do Talibã desde 1996" />
      <Carimbo g={g} em={aq} ate={de + dur + 1} texto="AL-QAEDA" x={1200} y={200} tam={70} />
      <Rotulo t={g} em={aq + 1} ate={de + dur + 1} nome="Campos de treinamento" sub="No Afeganistão" />
    </AbsoluteFill>
  );
};

export const F12Budas: Cena = ({ de, dur }) => {
  const g = useG(de), din = w("o taliba dinamita"), prot = w("o mundo protesta");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)} tremor={g > din + 1 && g < din + 3 ? 10 : 0}><Bamiyan t={g} explosao={entre(g, din + 1, din + 4)} /></Palco>
      <Data t={g} em={de + 0.3} ate={prot} linha1="Março de 2001" linha2="Bamiyan" />
      <Numero t={g} em={w("cerca de mil e quinhentos anos")} ate={prot} valor={1500} prefixo="~" rotulo="anos de história" x={1440} y={220} tam={110} />
      <Rotulo t={g} em={prot} ate={de + dur + 1} nome="O mundo protesta" sub="Não adianta" />
    </AbsoluteFill>
  );
};

export const F13Massoud: Cena = ({ de, dur }) => {
  const g = useG(de), nove = w("em nove de setembro"), morre = w("massoud morre");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 580, 1.4], entre(g, de, nove))}>
        <CeuAf id="f13" hora="dia" /><Montes t={g} base={780} neve />
        <P id="massoud" x={960} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.3} />
        <g opacity={entre(g, morre, morre + 0.8)}><rect width={W} height={H} fill="#000" opacity="0.6" /><Retrato x={960} y={460} s={1.1} pessoa={P_VIS.massoud} luto={entre(g, morre + 0.3, morre + 1.3)} nome="Ahmad Shah Massoud" anos="1953 – 2001" /></g>
      </Palco>
      <Rotulo t={g} em={w("ahmad shah massoud")} ate={nove} nome="Ahmad Shah Massoud" sub="O Leão do Panjshir" />
      <Data t={g} em={nove} ate={morre} linha1="9 de setembro de 2001" linha2="Falsos jornalistas · câmera com explosivos" />
    </AbsoluteFill>
  );
};

export const F14Setembro: Cena = ({ de, dur }) => {
  const g = useG(de), pl = w("os ataques foram planejados");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><NovaYork t={g} fumaca={entre(g, w("as torres gemeas"), w("as torres gemeas") + 2)} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="11 de setembro de 2001" linha2="Estados Unidos" />
      <ListaG g={g} itens={[[w("quatro avioes sequestrados"), "4 aviões sequestrados"], [w("as torres gemeas"), "Torres Gêmeas, Nova York"], [w("o pentagono"), "Pentágono, Washington"]]} ate={pl} x={100} y={160} tam={52} />
      <Numero t={g} em={w("quase tres mil mortos")} ate={pl} valor={3000} prefixo="~" rotulo="mortos" x={1400} y={600} tam={120} />
      <Rotulo t={g} em={pl} ate={de + dur + 1} nome="Planejados pela Al-Qaeda" sub="A partir do Afeganistão" />
    </AbsoluteFill>
  );
};

export const F15Recusa: Cena = ({ de, dur }) => {
  const g = useG(de), rec = w("mula omar se recusa");
  return (
    <AbsoluteFill style={{ background: "#2e2822" }}>
      <Palco z={lento(g, de, dur)}>
        <Ficha x={620} y={520} s={1.1} titulo="Exigência dos EUA" campos={[["Entregar", "Osama bin Laden"], ["Prazo", "Imediato"]]} k={entre(g, de + 0.2, de + 0.8)} />
        <g opacity={entre(g, rec - 0.3, rec + 0.3)}><P id="omar" x={1450} y={1000} s={1.1} virado piscar={pisca(g)} /></g>
      </Palco>
      <Carimbo g={g} em={rec + 0.3} ate={de + dur + 1} texto="RECUSADO" x={420} y={600} tam={84} />
    </AbsoluteFill>
  );
};

export const F16Bombardeio: Cena = ({ de, dur }) => {
  const g = useG(de), cab = w("em treze de novembro"), kan = w("em dezembro perde kandahar");
  const alvos: [number, number][] = [[69.2, 34.5], [65.7, 31.6], [67.1, 36.7], [70.4, 34.4], [62.2, 34.3], [68.9, 36.7]];
  return (
    <AbsoluteFill>
      <MapaAf lon={66.5} lat={34} z={2.7} cor={(c) => (c === "AFG" ? "#e6d8b6" : undefined)}
        filhos={(zz) => <>
          {alvos.map(([lo, la], i) => { const [x, y] = AF.proj(lo, la), k = entre(g, de + 0.4 + i * 0.4, de + 0.8 + i * 0.4); return <g key={i} opacity={k}><circle cx={x} cy={y} r={(16 + 8 * Math.sin(g * 6 + i)) / zz * 2} fill="#e8a040" opacity="0.6" /><circle cx={x} cy={y} r={6 / zz * 2} fill={VERMELHO} /></g>; })}
          <Linha mapa={AF} pontos={[L("mazar"), [68.5, 35.6], L("cabul")]} z={zz} k={entre(g, w("junto com as milicias"), cab)} seta larg={11} cor="#2a4a8a" />
          <PinoL z={zz} g={g} l="cabul" em={cab} nome="Cabul" sub="13 de novembro" />
          <PinoL z={zz} g={g} l="kandahar" em={kan} nome="Kandahar" sub="Dezembro" lado={-1} />
        </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="7 de outubro de 2001" linha2="Começam os bombardeios americanos" />
    </AbsoluteFill>
  );
};

export const F17Barba: Cena = ({ de, dur }) => {
  const g = useG(de), rad = w("alguem liga um radio"), lev = w("levantam a burca");
  const k = entre(g, lev + 0.5, lev + 2);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, rad - 0.3, rad + 0.3) }}>
        <Palco z={lento(g, de, rad)}><Cabul t={g} epoca={1994} />{Array.from({ length: 5 }, (_, i) => <F key={i} f="homem" barba={i === 0 ? "aparada" : "cheia"} x={500 + i * 200} y={1000} s={0.8} virado={i === 0} piscar={pisca(g, i)} />)}<rect x="300" y="700" width="200" height="300" fill="#8a3a2a" /><path d="M330 720 L330 990 M470 720 L470 990" stroke="#f2eee6" strokeWidth="14" strokeDasharray="30 20" /></Palco>
        <Rotulo t={g} em={de + 0.3} ate={rad} nome="Fila na barbearia" sub="Para tirar a barba" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, rad - 0.3, rad + 0.3) }}>
        <Palco {...viagem([960, 600, 1.05], [1000, 600, 1.3], entre(g, lev, lev + 2))}>
          <Cabul t={g} epoca={1994} />
          <Radio x={420} y={900} s={0.8} t={g} som={entre(g, rad, rad + 1)} />
          <g opacity={1 - k}><P id="burca" x={1000} y={1000} s={0.9} /></g>
          <g opacity={k}><F f="mulher" veu="#4f7fb8" x={1000} y={1000} s={0.9} piscar={pisca(g)} /></g>
        </Palco>
        <Rotulo t={g} em={rad + 0.2} ate={lev} nome="Música" sub="Pela primeira vez em cinco anos" />
        <Rotulo t={g} em={lev + 0.5} ate={de + dur + 1} nome="A burca levantada" sub="Ainda com medo" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
