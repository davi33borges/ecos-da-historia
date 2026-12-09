// Abertura, capítulo 1 (A rainha sem véu) e capítulo 2 (Os anos de ouro de Cabul).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w, wf } from "./tempo";
import {
  Cena, useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, NomeMapa, Pino, Linha, mistura,
  SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H, AF, MUNDO, LUGAR, AFG_VERDE, MapaAf, P, F, boca, Palco, foco, viagem, Sepia, LinhaTempo, FundoEscuro, Ficha, type Mapa,
} from "./base";
import { Cabul, Aldeia, Palacio, EscolaFora, SalaAula, Montes, CeuAf, CasaBarro } from "./cenarios";
import { Documento, Multidao } from "../urss/cenarios";
import { Jornal, Onibus } from "../urss/objetos2";
import { Congresso } from "../urss/objetos3";

// ───────── utilidades locais ─────────
const L = (id: string) => LUGAR[id];
export const PinoL: React.FC<{ m?: Mapa; z: number; g: number; l: string; em: number; ate?: number; nome: string; sub?: string; lado?: 1 | -1 }> = ({ m = AF, l, ...r }) => <Pino mapa={m} lon={L(l)[0]} lat={L(l)[1]} {...r} />;
/** Cor de países: cada código recebe [cor, instante em que acende]. */
export const pinta = (g: number, mapa: Record<string, [string, number]>, base = "#dccba6") => (c: string) => (mapa[c] ? mistura(base, mapa[c][0], entre(g, mapa[c][1], mapa[c][1] + 0.8)) : undefined);
export const Cap: React.FC<{ de: number; dur: number; numero: string; titulo: string; fundo: React.ReactNode }> = ({ de, dur, numero, titulo, fundo }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.04 + 0.06 * entre(g, de, de + dur)}>{fundo}</Palco>
      <Escuro k={0.6} />
      <TituloCapitulo t={g - de} numero={numero} titulo={titulo} ate={dur - 0.2} />
    </AbsoluteFill>
  );
};
/** Fila de meninas de uniforme andando pela rua. */
export const Meninas: React.FC<{ g: number; n?: number; y?: number; s?: number; x0?: number; vel?: number; esp?: number }> = ({ g, n = 6, y = 980, s = 0.62, x0 = -200, vel = 60, esp = 260 }) => (
  <g>{Array.from({ length: n }, (_, i) => <P key={i} id="menina" x={x0 + i * esp + ((i * 37) % 60) + g * vel} y={y + (i % 2) * 24} s={s * (1 - (i % 3) * 0.05)} anda={g * 0.9 + i * 0.37} piscar={pisca(g, i)} />)}</g>
);

// ───────────── ABERTURA ─────────────
export const A1Rua: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de, de + dur);
  return (
    <AbsoluteFill>
      <Palco {...foco(960 + 120 * k, 560, 1.05 + 0.12 * k)}><Cabul t={g} epoca={2021} /><Meninas g={g} n={7} x0={-300} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="23 de março de 2022" linha2="Cabul, Afeganistão" />
      <Rotulo t={g} em={w("e o primeiro dia de aula")} ate={w("milhares de meninas")} nome="Primeiro dia de aula" sub="Volta às aulas depois de meses" />
      <Rotulo t={g} em={w("de uniforme preto")} ate={de + dur + 1} nome="Uniforme preto, lenço branco" sub="Alunas do ensino médio" />
    </AbsoluteFill>
  );
};

export const A2Livros: Cena = ({ de, dur }) => {
  const g = useG(de), close = entre(g, w("algumas levam os livros"), w("algumas levam os livros") + 2);
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.1], [980, 760, 2.1], close)}>
        <Cabul t={g} epoca={2021} />
        <P id="menina" x={760} y={990} s={0.75} anda={g * 0.5} piscar={pisca(g)} />
        <P id="menina" x={980} y={1000} s={0.82} piscar={pisca(g, 2)} respira={g * 0.3} />
        <P id="menina" x={1220} y={990} s={0.74} anda={g * 0.5 + 0.4} virado piscar={pisca(g, 4)} />
      </Palco>
      <Rotulo t={g} em={w("ha meses")} ate={w("algumas levam os livros")} nome="Meses sem aula" sub="Desde a volta do Talibã, em 2021" />
      <Frase t={g} em={w("como quem carrega")} ate={de + dur + 1} texto="“Como quem carrega uma coisa preciosa.”" tam={54} />
    </AbsoluteFill>
  );
};

export const A3Sala: Cena = ({ de, dur }) => {
  const g = useG(de), senta = entre(g, w("sentam"), w("sentam") + 0.6);
  return (
    <AbsoluteFill>
      <Palco z={1.04 + 0.05 * entre(g, de, de + dur)}>
        <SalaAula t={g} />
        <F f="professora" x={1560} y={980} s={0.95} fala={boca(g, g > w("algumas professoras"))} gesto={0.3 + 0.1 * Math.sin(g)} piscar={pisca(g)} virado />
        {Array.from({ length: 6 }, (_, i) => <P key={i} id="menina" x={260 + (i % 3) * 360 + (i > 2 ? 120 : 0)} y={(i > 2 ? 1120 : 1010) + 30 * senta} s={i > 2 ? 0.9 : 0.72} virado={false} piscar={pisca(g, i)} />)}
      </Palco>
      <Rotulo t={g} em={w("algumas professoras")} ate={de + dur + 1} nome="A chamada" sub="Primeira aula do ano" lado="dir" />
    </AbsoluteFill>
  );
};

export const A4Recado: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#2a2622" }}>
      <Palco z={1 + 0.04 * entre(g, de, de + dur)}><Documento x={660} y={60} titulo="Ministério da Educação" t={g - de} linhas={8} larg={600} alt={620} carimbo={g > w("nao vao abrir") ? "FECHADO" : undefined} /></Palco>
      <Grande g={g} em={w("a partir do sexto ano")} ate={de + dur + 1} texto="Do 6º ano em diante" sub="as escolas de meninas não vão abrir" y={800} tam={84} />
    </AbsoluteFill>
  );
};

export const A5Portao: Cena = ({ de, dur }) => {
  const g = useG(de), fecha = entre(g, w("as professoras mandam"), w("as professoras mandam") + 3);
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 560, 1.05], [900, 640, 1.35], entre(g, de, de + dur))}>
        <EscolaFora t={g} fecha={fecha} />
        {Array.from({ length: 5 }, (_, i) => <P key={i} id="menina" x={560 + i * 150 - 200 * fecha * (i % 2 ? 1 : -0.3)} y={1000 + (i % 2) * 20} s={0.7} virado={i % 2 === 0} piscar={pisca(g, i)} cabeca={g > w("meninas choram") ? 10 : 0} />)}
      </Palco>
      <Frase t={g} em={w("uma delas diz")} ate={de + dur + 1} texto="“Eu só queria estudar para ser médica.”" fonte="Aluna de Cabul, março de 2022" tam={56} />
    </AbsoluteFill>
  );
};

export const A6Temporario: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.2 + 0.08 * entre(g, de, de + dur)}><EscolaFora t={g} fecha={1} hora="cinza" /></Palco>
      <Escuro k={0.35 * entre(g, w("mais de quatro anos"), w("mais de quatro anos") + 1)} />
      <Carimbo g={g} em={w("temporario")} ate={w("mais de quatro anos")} texto="TEMPORÁRIO" x={620} y={300} tam={90} />
      <Grande g={g} em={w("mais de quatro anos")} ate={de + dur + 1} texto="Mais de 4 anos depois" sub="as escolas continuam fechadas para elas" y={380} />
    </AbsoluteFill>
  );
};

export const A7Fora: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Numero t={g} em={w("cerca de dois milhoes")} ate={w("as universidades tambem")} valor={2400000} rotulo="meninas fora da escola" prefixo="~" y={420} tam={140} />
      <ListaG g={g} itens={[[w("as universidades tambem") - 0.3, "Escolas, do 6º ano em diante"], [w("as universidades tambem") + 0.4, "Universidades"], [w("os cursos de enfermagem"), "Enfermagem e parteira"]]} ate={de + dur + 1} x={360} y={340} tam={66} />
      <Carimbo g={g} em={w("as universidades tambem") + 0.8} ate={de + dur + 1} texto="FECHADAS" x={1260} y={640} tam={72} />
    </AbsoluteFill>
  );
};

export const A8Unico: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("e o unico pais");
  const [lon, lat, z] = chave(g, [[de, 65, 22, 1], [de + dur, 66, 33, 2.4]]);
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={lon} lat={lat} z={z} cor={(c) => (c === "AFG" ? mistura("#dccba6", VERMELHO, entre(g, t0, t0 + 1)) : mistura("#dccba6", "#c4d0a8", entre(g, de, de + 1)))}
        filhos={(zz) => <NomeMapa mapa={MUNDO} lon={66} lat={34} z={zz} g={g} em={t0 + 0.5} texto="Afeganistão" tam={40} />} />
      <Grande g={g} em={t0} ate={de + dur + 1} texto="O único país do mundo" sub="que proíbe meninas de estudar depois dos 12 anos" y={800} tam={80} />
    </AbsoluteFill>
  );
};

export const A9Noticia: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("numa provincia do norte");
  const [lon, lat, z] = chave(g, [[de, 66, 34, 1.6], [t0, 66, 34, 1.6], [t0 + 2, 67.1, 36.2, 3.6]]);
  return (
    <AbsoluteFill>
      <MapaAf lon={lon} lat={lat} z={z} cor={(c) => (c === "AFG" ? "#e6d8b6" : undefined)} filhos={(zz) => <PinoL z={zz} g={g} l="mazar" em={t0 + 1.2} nome="Província de Balkh" sub="Norte do Afeganistão" />} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={entre(g, de + 0.2, de + 1)} transform={`translate(${-560 + 560 * entre(g, de + 0.2, de + 1.2)} 0)`}><Jornal x={120} y={170} s={0.8} nome="ESTA SEMANA" manchete="Mulheres registradas sem nome" rot={-4} /></g>
        <Ficha x={1420} y={640} s={0.8} rot={4} titulo="Registro do hospital" k={entre(g, w("registradas nos hospitais"), w("registradas nos hospitais") + 0.6)} campos={[["Nome", "— — —"], ["Idade", "27"], ["Motivo", "Consulta"]]} destaque={0} />
      </svg>
      <Carimbo g={g} em={w("sem o proprio nome")} ate={de + dur + 1} texto="SEM NOME?" x={1240} y={300} tam={58} />
    </AbsoluteFill>
  );
};

export const A10Anos60: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de, de + dur);
  return (
    <AbsoluteFill>
      <Palco {...foco(980 - 80 * k, 560, 1.06 + 0.08 * k)}>
        <Cabul t={g} epoca={1965} />
        <F f="mulher60" x={400 + g * 30 - de * 30} y={990} s={0.7} anda={g * 0.8} />
        <P id="estudante" x={620 + g * 30 - de * 30} y={1000} s={0.72} anda={g * 0.8 + 0.4} />
        <F f="medica60" x={1240} y={990} s={0.7} virado piscar={pisca(g)} />
        <F f="homem60" x={1420} y={995} s={0.74} virado piscar={pisca(g, 2)} />
      </Palco>
      <Sepia k={0.3} />
      <Data t={g} em={w("nos anos sessenta")} ate={de + dur + 1} linha1="Anos 1960" linha2="Cabul" />
      <ListaG g={g} itens={[[w("votavam"), "Votavam"], [w("estudavam na universidade"), "Estudavam na universidade"], [w("trabalhavam em hospitais"), "Trabalhavam em hospitais"], [w("andavam de saia"), "Andavam de saia"]]} ate={de + dur + 1} x={110} y={170} tam={50} />
    </AbsoluteFill>
  );
};

export const A11Titulo: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de + 0.3, de + 1.6), s = entre(g, de + 1.6, de + 2.6);
  return (
    <AbsoluteFill style={{ background: "#0e0c0a" }}>
      <FundoEscuro g={g} />
      <Palco z={1}><g opacity={0.9 * k}><P id="menina" x={960} y={760} s={0.62} piscar={pisca(g)} respira={g * 0.3} /></g></Palco>
      <div style={{ position: "absolute", top: 760, width: W, textAlign: "center", fontFamily: SERIF, color: PAPEL, opacity: k }}>
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: 14 }}>AFEGANISTÃO</div>
        <div style={{ fontSize: 54, fontWeight: 600, color: DOURADO, opacity: s, marginTop: -6 }}>como as mulheres perderam tudo</div>
      </div>
    </AbsoluteFill>
  );
};

export const A12Linha: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("cem anos de historia");
  const marcos = [["1919", "Um rei moderno"], ["1928", "A rainha sem véu"], ["1965", "Mulheres no parlamento"], ["1979", "Invasão soviética"], ["1996", "Talibã no poder"], ["2001", "20 anos"], ["2021", "O Talibã volta"], ["2026", "Hoje"]];
  const passo = (wf("na ordem em que tudo aconteceu") - t0) / marcos.length;
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <LinhaTempo g={g} marcos={marcos.map(([ano, rotulo], i) => ({ ano, rotulo, em: t0 + i * passo }))} y={520} />
      <Escuro k={0.6 * entre(g, w("e no final"), w("e no final") + 1)} />
      <Frase t={g} em={w("como um pais chega")} ate={de + dur + 1} texto="Como um país chega a esse ponto?" centro tam={72} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 1: A rainha sem véu ─────────────
export const B1Cap1: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="UM" titulo="A rainha sem véu" fundo={<Palacio t={g} />} />; };

export const B2Lugar: Cena = ({ de, dur }) => {
  const g = useG(de), mar = w("sem saida para o mar");
  const [lon, lat, z] = chave(g, [[de, 66, 34, 2.2], [de + dur, 66, 34, 1.15]]);
  return (
    <AbsoluteFill>
      <MapaAf lon={lon} lat={lat} z={z} cor={pinta(g, { AFG: [AFG_VERDE, de + 0.2] })}
        filhos={(zz) => <>
          <NomeMapa mapa={AF} lon={66} lat={33.8} z={zz} g={g} em={de + 0.6} texto="Afeganistão" tam={42} cor={PAPEL} />
          <NomeMapa mapa={AF} lon={62} lat={24} z={zz} g={g} em={mar} texto="Mar Arábico" tam={30} />
          <Linha mapa={AF} pontos={[[66, 30], [64.5, 26.5], [62.5, 25.2]]} z={zz} k={entre(g, mar + 0.3, mar + 1.6)} cor={VERMELHO} tracejada />
        </>} />
      <ListaG g={g} itens={[[w("no meio da asia"), "No meio da Ásia"], [mar, "Sem saída para o mar"], [w("cercado de montanhas"), "Cercado de montanhas"]]} ate={de + dur + 1} x={100} y={140} tam={50} />
    </AbsoluteFill>
  );
};

export const B3Imperios: Cena = ({ de, dur }) => {
  const g = useG(de), norte = w("ao norte ficava"), sul = w("ao sul e a leste"), inv = w("os britanicos invadiram");
  const RU = "#b8584a", BR = "#c89a5a";
  return (
    <AbsoluteFill>
      <MapaAf lon={68} lat={35} z={1.05} cor={pinta(g, { AFG: [AFG_VERDE, de], TKM: [RU, norte], UZB: [RU, norte], TJK: [RU, norte], KAZ: [RU, norte], KGZ: [RU, norte], RUS: [RU, norte], PAK: [BR, sul], IND: [BR, sul], BGD: [BR, sul] })}
        filhos={(zz) => <>
          <NomeMapa mapa={AF} lon={66} lat={41.5} z={zz} g={g} em={norte + 0.4} texto="Império Russo" tam={44} />
          <NomeMapa mapa={AF} lon={76} lat={26} z={zz} g={g} em={sul + 0.4} texto="Índia Britânica" tam={44} />
          <Linha mapa={AF} pontos={[L("peshawar"), [70.9, 34.2], L("cabul")]} z={zz} k={entre(g, inv, inv + 1.4)} seta larg={10} />
          <Linha mapa={AF} pontos={[L("quetta"), [66.5, 30.9], L("kandahar")]} z={zz} k={entre(g, inv + 0.8, inv + 2.2)} seta larg={10} />
          <Linha mapa={AF} pontos={[L("cabul"), [70.9, 34.5], L("peshawar")]} z={zz} k={entre(g, w("sairam com mais problemas"), w("sairam com mais problemas") + 1.4)} seta larg={7} cor="#5a4a3a" tracejada />
        </>} />
      <Conceito t={g} em={w("como num tabuleiro")} ate={inv - 0.2} rotulo="SÉCULO XIX" titulo="O Grande Jogo" texto="Rússia e Grã-Bretanha disputam a região" lado="dir" />
      <Rotulo t={g} em={inv} ate={de + dur + 1} nome="Duas invasões britânicas" sub="1839 e 1878 · duas retiradas" lado="dir" />
    </AbsoluteFill>
  );
};

export const B4Mosaico: Cena = ({ de, dur }) => {
  const g = useG(de);
  const povos: [string, number, number, string][] = [["Pashtuns", 66.2, 31.6, "pashtuns"], ["Tajiques", 70.2, 36.3, "tajiques"], ["Hazaras", 66.4, 34.2, "hazaras"], ["Uzbeques", 65.8, 36.6, "uzbeques"]];
  return (
    <AbsoluteFill>
      <MapaAf lon={66.5} lat={34} z={2.6} cor={(c) => (c === "AFG" ? "#d4dcae" : undefined)}
        filhos={(zz) => <>{povos.map(([n, lo, la, p]) => <NomeMapa key={n} mapa={AF} lon={lo} lat={la} z={zz} g={g} em={w(p)} texto={n} tam={46} cor={VERMELHO} />)}
          <NomeMapa mapa={AF} lon={62.6} lat={34.9} z={zz} g={g} em={w("tajiques") + 0.2} texto="Tajiques" tam={34} cor={VERMELHO} /></>} />
      <Rotulo t={g} em={w("cada povo com a sua lingua")} ate={de + dur + 1} nome="Um mosaico de povos" sub="Cada um com a sua língua, os seus chefes e as suas regras" />
    </AbsoluteFill>
  );
};

export const B5Aldeias: Cena = ({ de, dur }) => {
  const g = useG(de), gd = w("guarde isso");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 560, 1.05], [960, 640, 1.3], entre(g, de, gd))}>
        <Aldeia t={g} fumaca={1} />
        <F f="chefe" x={760} y={1010} s={0.82} fala={boca(g, g > w("o chefe da tribo") && g < gd)} piscar={pisca(g)} gesto={0.15} />
        <F f="anciao" x={1080} y={1010} s={0.8} virado piscar={pisca(g, 3)} />
        <F f="homem" x={1300} y={1020} s={0.74} virado piscar={pisca(g, 5)} />
      </Palco>
      <Rotulo t={g} em={w("o chefe da tribo")} ate={gd} nome="Quem manda na aldeia" sub="O chefe da tribo e o líder religioso" />
      <Escuro k={0.45 * entre(g, gd, gd + 0.8)} />
      <Frase t={g} em={w("o que se decide em cabul")} ate={de + dur + 1} texto="O que se decide em Cabul nem sempre chega às montanhas." tam={58} />
    </AbsoluteFill>
  );
};

export const B6Amanullah: Cena = ({ de, dur }) => {
  const g = useG(de), ind = w("conquista a independencia");
  return (
    <AbsoluteFill>
      <Palco {...foco(940, 560, 1.06 + 0.06 * entre(g, de, de + dur))}><Palacio t={g} /><P id="amanullah" x={900} y={1040} s={1.25} piscar={pisca(g)} respira={g * 0.3} gesto={0.1 + 0.15 * entre(g, w("ideia fixa"), w("ideia fixa") + 1)} /></Palco>
      <Sepia k={0.25} />
      <Data t={g} em={de + 0.3} ate={w("ideia fixa")} linha1="1919" linha2="Cabul" />
      <Rotulo t={g} em={w("amanullah khan")} ate={ind} nome="Amanullah Khan" sub="Rei do Afeganistão, 1919–1929" />
      <Grande g={g} em={w("modernizar o afeganistao")} ate={ind} texto="Modernizar" y={180} tam={90} />
      <Carimbo g={g} em={ind} ate={de + dur + 1} texto="INDEPENDÊNCIA · 1919" x={1080} y={220} tam={56} />
    </AbsoluteFill>
  );
};

export const B7Soraya: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...viagem([940, 560, 1.1], [1060, 620, 1.35], entre(g, de, de + 3))}><Palacio t={g} /><P id="amanullah" x={760} y={1040} s={1.2} piscar={pisca(g)} respira={g * 0.3} /><P id="soraya" x={1120} y={1040} s={1.2} piscar={pisca(g, 2)} respira={g * 0.3 + 0.5} /></Palco>
      <Sepia k={0.25} />
      <Rotulo t={g} em={w("a rainha soraya")} ate={de + dur + 1} nome="Rainha Soraya Tarzi" sub="Rainha do Afeganistão, 1919–1929" lado="dir" />
      <ListaG g={g} itens={[[w("criada na siria"), "Criada na Síria"], [w("fala varias linguas"), "Fala várias línguas"], [w("filha de um intelectual"), "Filha de um intelectual"]]} ate={de + dur + 1} x={100} y={260} tam={52} />
    </AbsoluteFill>
  );
};

export const B8Escola: Cena = ({ de, dur }) => {
  const g = useG(de), rev = w("a mae dela cria");
  return (
    <AbsoluteFill>
      <Palco {...foco(960, 560, 1.08 + 0.05 * entre(g, de, de + dur))}>
        <EscolaFora t={g} placa="ESCOLA DE MENINAS · 1920" />
        {Array.from({ length: 5 }, (_, i) => <F key={i} f="menina1920" x={420 + i * 170 + 120 * entre(g, de, de + 3)} y={1000 + (i % 2) * 20} s={0.66} anda={g * 0.8 + i * 0.3} />)}
        <P id="soraya" x={1500} y={1010} s={0.95} virado piscar={pisca(g)} />
      </Palco>
      <Sepia k={0.3} />
      <Data t={g} em={de + 0.3} ate={rev} linha1="1920" linha2="A primeira escola de meninas" />
      <svg width={W} height={H} style={{ position: "absolute" }}><g opacity={entre(g, rev, rev + 0.6)}><Jornal x={1180} y={120} s={0.7} nome="IRSHAD-E NISWAN" manchete="Uma revista só para mulheres" rot={5} /></g></svg>
    </AbsoluteFill>
  );
};

export const B9Leis: Cena = ({ de, dur }) => {
  const g = useG(de), disc = w("num discurso chega");
  return (
    <AbsoluteFill>
      <Papel />
      <ListaG g={g} claro={false} itens={[[w("faz uma constituicao"), "Uma constituição"], [w("abre escolas"), "Escolas novas"], [w("proibe o casamento de criancas"), "Proíbe o casamento de crianças"], [w("estudarem na turquia"), "Meninas estudando na Turquia"]]} ate={disc} x={140} y={220} tam={60} />
      <Escuro k={0.75 * entre(g, disc - 0.2, disc + 0.6)} />
      <Frase t={g} em={disc + 0.3} ate={de + dur + 1} texto="“O Islã não obriga as mulheres a cobrirem o rosto.”" fonte="Amanullah Khan, num discurso (paráfrase)" tam={56} />
    </AbsoluteFill>
  );
};

export const B10Viagem: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = de + 0.6, cel = w("em todas as capitais");
  const rota: [number, number][] = [L("cabul"), [67, 25], L("cairo"), L("roma"), L("paris"), L("londres"), L("berlim"), L("moscou"), L("ancara"), L("teera"), L("cabul")];
  const cidades: [string, string, number][] = [["cairo", "Cairo", 0.2], ["roma", "Roma", 0.32], ["paris", "Paris", 0.42], ["londres", "Londres", 0.5], ["berlim", "Berlim", 0.58], ["moscou", "Moscou", 0.68], ["ancara", "Ancara", 0.8], ["teera", "Teerã", 0.9]];
  const k = entre(g, t0, de + dur - 0.5);
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={38} lat={42} z={2.5} cor={(c) => (c === "AFG" ? AFG_VERDE : undefined)}
        filhos={(zz) => <>
          <Linha mapa={MUNDO} pontos={rota} z={zz} k={k} larg={7} tracejada />
          {cidades.map(([l, n, f]) => <PinoL key={l} m={MUNDO} z={zz} g={g} l={l} em={t0 + f * (de + dur - 0.5 - t0)} nome={n} lado={l === "londres" || l === "paris" ? -1 : 1} />)}
        </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Dez. 1927 – jul. 1928" linha2="A viagem real pela Europa" lado="esq" />
      <Rotulo t={g} em={cel} ate={de + dur + 1} nome="Recebida como celebridade" sub="Em todas as capitais" lado="dir" />
    </AbsoluteFill>
  );
};

export const B11Jornais: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#3a3026" }}>
      <Palco z={1 + 0.06 * entre(g, de, de + dur)}>
        {[0, 1, 2].map((i) => <g key={i} opacity={entre(g, de + 0.2 + i * 0.5, de + 0.8 + i * 0.5)}><Jornal x={140 + i * 560} y={160 + (i % 2) * 70} s={0.7} nome={["LE JOURNAL", "DAILY NEWS", "BERLINER BLATT"][i]} manchete="A rainha afegã na Europa" rot={-5 + i * 5} /></g>)}
        <g opacity={entre(g, w("com o rosto descoberto"), w("com o rosto descoberto") + 0.6)}><rect x={760} y={420} width={400} height={560} fill="#f4ecda" stroke="#c8b88e" strokeWidth="6" /><P id="soraya" x={960} y={1040} s={0.9} /></g>
      </Palco>
      <Sepia k={0.4} />
      <Rotulo t={g} em={w("com o rosto descoberto")} ate={de + dur + 1} nome="Rosto descoberto, braços de fora" sub="Fotos publicadas na Europa" lado="dir" />
    </AbsoluteFill>
  );
};

export const B12Aldeia: Cena = ({ de, dur }) => {
  const g = useG(de), prova = w("como prova");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.1], [960, 760, 1.5], entre(g, de, de + dur))}>
        <Aldeia t={g} hora="tarde" />
        <F f="anciao" x={700} y={1030} s={0.85} gesto={0.4} fala={boca(g, g > prova)} piscar={pisca(g)} />
        <F f="chefe" x={1000} y={1030} s={0.85} virado piscar={pisca(g, 2)} />
        <F f="homem" x={1240} y={1030} s={0.78} virado piscar={pisca(g, 4)} />
        <g transform="translate(800 600) rotate(-8)"><rect x="-70" y="-90" width="140" height="180" fill="#f4ecda" stroke="#8a7a5a" strokeWidth="4" /><g transform="translate(0 70) scale(0.28)"><P id="soraya" x={0} y={0} /></g></g>
      </Palco>
      <Sepia k={0.3} />
      <Frase t={g} em={prova} ate={de + dur + 1} texto="“O rei traiu a religião.”" fonte="Acusação de líderes religiosos e chefes tribais" tam={58} />
    </AbsoluteFill>
  );
};

export const B13Veu: Cena = ({ de, dur }) => {
  const g = useG(de), tira = w("tira o veu do rosto"), sem = entre(g, tira, tira + 1.2);
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 560, 1.05], [1150, 640, 1.8], entre(g, w("e soraya na frente"), tira + 0.6))}>
        <Palacio t={g} />
        <P id="amanullah" x={780} y={900} s={1.05} fala={boca(g, g < w("e soraya na frente"))} gesto={0.25} piscar={pisca(g)} />
        <g opacity={1 - sem}><P id="soraya" x={1150} y={900} s={1.0} veu="#2a2a30" rostoCoberto piscar={pisca(g, 2)} /></g>
        <g opacity={sem}><P id="soraya" x={1150} y={900} s={1.0} piscar={pisca(g, 2)} /></g>
        <Multidao t={g} y={1100} n={30} agita={0.3 * sem} />
      </Palco>
      <Sepia k={0.25} />
      <Data t={g} em={de + 0.3} ate={tira} linha1="Outubro de 1928" linha2="Grande reunião em Cabul" />
      <Rotulo t={g} em={tira + 0.4} ate={de + dur + 1} nome="Soraya tira o véu" sub="Na frente de todos" lado="esq" />
    </AbsoluteFill>
  );
};

export const B14Revolta: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("as tribos do leste"), jan = w("em janeiro de mil novecentos e vinte e nove");
  return (
    <AbsoluteFill>
      <MapaAf lon={68.5} lat={34.3} z={4} cor={(c) => (c === "AFG" ? "#e6d8b6" : undefined)}
        filhos={(zz) => <>
          <PinoL z={zz} g={g} l="cabul" em={de + 0.3} nome="Cabul" />
          {[[71, 34.9], [70.8, 33.7], [70.2, 35.6], [69.6, 33.1]].map((p, i) => <Linha key={i} mapa={AF} pontos={[p as [number, number], [69.6, 34.5]]} z={zz} k={entre(g, t0 + i * 0.4, t0 + 2.5 + i * 0.4)} seta larg={9} />)}
          {[[67.5, 36], [66.5, 33.5]].map((p, i) => <Linha key={"b" + i} mapa={AF} pontos={[p as [number, number], [68.8, 34.6]]} z={zz} k={entre(g, w("a revolta se espalha") + i * 0.4, w("a revolta se espalha") + 2.4)} seta larg={9} />)}
        </>} />
      <Data t={g} em={t0} ate={jan} linha1="Novembro de 1928" linha2="Revolta das tribos do leste" />
      <Data t={g} em={jan} ate={de + dur + 1} linha1="Janeiro de 1929" linha2="Os rebeldes chegam a Cabul" />
    </AbsoluteFill>
  );
};

export const B15Abdica: Cena = ({ de, dur }) => {
  const g = useG(de), sai = entre(g, w("e foge do pais"), w("e foge do pais") + 4);
  return (
    <AbsoluteFill>
      <Palco z={1.05}><Cabul t={g} epoca={1920} hora="tarde" /><P id="amanullah" x={900 + 900 * sai} y={1000} s={1.0} anda={sai > 0 ? g * 0.8 : 0} virado={false} piscar={pisca(g)} cabeca={8} /><P id="soraya" x={760 + 900 * sai} y={1000} s={0.95} anda={sai > 0 ? g * 0.8 + 0.4 : 0} piscar={pisca(g, 2)} /></Palco>
      <Sepia k={0.35} />
      <Carimbo g={g} em={w("amanullah abdica")} ate={de + dur + 1} texto="ABDICA" x={240} y={220} tam={80} />
      <Rotulo t={g} em={w("morre no exilio")} ate={de + dur + 1} nome="Morre no exílio" sub="Zurique, Suíça, 1960" lado="dir" />
    </AbsoluteFill>
  );
};

export const B16Fecha: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("fecha as escolas de meninas"), lim = w("tinha durado menos de dez anos");
  return (
    <AbsoluteFill>
      <Palco z={1.15 + 0.05 * entre(g, de, de + dur)}><EscolaFora t={g} fecha={entre(g, t0, t0 + 2.5)} placa="ESCOLA DE MENINAS · 1920" hora="tarde" /></Palco>
      <Sepia k={0.4} />
      <Carimbo g={g} em={t0 + 1.5} ate={lim} texto="FECHADA" x={700} y={250} tam={86} />
      <Escuro k={0.5 * entre(g, lim - 1, lim)} />
      <Grande g={g} em={lim - 0.5} ate={de + dur + 1} texto="Menos de 10 anos" sub="A primeira tentativa: 1920 – 1929" y={400} />
    </AbsoluteFill>
  );
};

export const B17Licao: Cena = ({ de, dur }) => {
  const g = useG(de), pg = w("e quem paga primeiro");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Frase t={g} em={w("quando a mudanca vem de cima")} ate={pg} texto="Quando a mudança vem de cima, rápido demais, a reação também vem." centro tam={60} />
      <Grande g={g} em={pg} ate={de + dur + 1} texto="E quem paga primeiro são elas." y={460} tam={80} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 2: Os anos de ouro de Cabul ─────────────
export const C1Cap2: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="DOIS" titulo="Os anos de ouro de Cabul" fundo={<Cabul t={g} epoca={1965} />} />; };

export const C2Devagar: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...foco(860 + 200 * entre(g, de, de + dur), 560, 1.12)}><Cabul t={g} epoca={1920} /></Palco>
      <Sepia k={0.35} />
      <Conceito t={g} em={w("aprenderam com o erro")} ate={de + dur + 1} rotulo="A LIÇÃO" titulo="Devagar" texto="Mudam as coisas aos poucos, quase em silêncio" />
    </AbsoluteFill>
  );
};

export const C3Zahir: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...foco(960, 560, 1.08 + 0.05 * entre(g, de, de + dur))}><Palacio t={g} /><P id="zahir" x={960} y={1040} s={1.25} idade={0} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      <Sepia k={0.2} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1933" linha2="Novo rei, aos 19 anos" />
      <Rotulo t={g} em={w("zahir shah")} ate={de + dur + 1} nome="Zahir Shah" sub="Rei do Afeganistão, 1933–1973" />
      <Grande g={g} em={w("vai reinar por quarenta anos")} ate={de + dur + 1} texto="40 anos de reinado" y={180} tam={76} />
    </AbsoluteFill>
  );
};

export const C4Reabrem: Cena = ({ de, dur }) => {
  const g = useG(de), uni = w("nos anos cinquenta");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, uni - 0.4, uni + 0.4) }}>
        <Palco z={1.05}><SalaAula t={g} />{Array.from({ length: 5 }, (_, i) => <F key={i} f="menina1920" x={300 + i * 300} y={1040} s={0.8} piscar={pisca(g, i)} />)}</Palco>
        <Grande g={g} em={de + 0.4} ate={uni} texto="As escolas de meninas reabrem" sub="primeiro poucas, depois mais" y={160} tam={70} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, uni - 0.4, uni + 0.4) }}>
        <Palco {...foco(930, 600, 1.15)}><Cabul t={g} epoca={1965} />{[0, 1, 2].map((i) => <P key={i} id="estudante" x={700 + i * 180} y={990} s={0.72} anda={g * 0.7 + i} />)}</Palco>
        <Sepia k={0.3} />
        <Rotulo t={g} em={uni + 0.3} ate={de + dur + 1} nome="Universidade de Cabul" sub="As primeiras alunas, anos 1950" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Palanque oficial com bandeirolas. */
const Palanque: React.FC = () => (
  <g>
    <rect x="300" y="760" width="1320" height="60" fill="#7a2a22" /><rect x="300" y="820" width="1320" height="260" fill="#5a1e1a" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${330 + i * 110} 820 L${380 + i * 110} 870 L${430 + i * 110} 820Z`} fill={["#1a1a1a", "#9c2a22", "#3a7a3a"][i % 3]} />)}
  </g>
);

export const C5Palanque: Cena = ({ de, dur }) => {
  const g = useG(de), apar = w("aparecem com o rosto descoberto"), esc = w("desta vez o governo nao obriga");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 560, 1.0], [960, 600, 1.25], entre(g, apar, apar + 3))}>
        <CeuAf id="pal59" hora="dia" /><Montes t={0} base={720} />
        <P id="zahir" x={560} y={770} s={0.85} piscar={pisca(g)} />
        <F f="homem60" x={720} y={770} s={0.82} piscar={pisca(g, 1)} />
        {[0, 1, 2, 3].map((i) => <F key={i} f={i % 2 ? "mulher60" : "medica60"} cor={["#3a5a7a", "#7a4a5a", "#5a6a4a", "#2a3a5a"][i]} x={900 + i * 150} y={770} s={0.8} piscar={pisca(g, i + 2)} />)}
        <Palanque />
        <Multidao t={g} y={1120} n={34} agita={0.15} />
      </Palco>
      <Sepia k={0.25} />
      <Data t={g} em={de + 0.3} ate={apar} linha1="Agosto de 1959" linha2="Festa da independência" />
      <Rotulo t={g} em={apar} ate={esc} nome="Sem véu no palanque" sub="Mulheres da família real e esposas dos ministros" lado="dir" />
      <Frase t={g} em={w("dali em diante")} ate={de + dur + 1} texto="O véu passa a ser uma escolha." tam={64} />
    </AbsoluteFill>
  );
};

export const C6Protesto: Cena = ({ de, dur }) => {
  const g = useG(de), nao = w("o pais nao se revolta");
  return (
    <AbsoluteFill>
      <Palco z={1.06}><Cabul t={g} epoca={1920} hora="tarde" />{[0, 1, 2].map((i) => <F key={i} f={i === 1 ? "mula" : "anciao"} x={700 + i * 260} y={1010} s={0.85} gesto={0.5} fala={boca(g, g < nao)} piscar={pisca(g, i)} />)}</Palco>
      <Sepia k={0.3} />
      <Carimbo g={g} em={w("e sao presos")} ate={nao} texto="PRESOS" x={1200} y={240} tam={74} />
      <Grande g={g} em={nao} ate={de + dur + 1} texto="Desta vez, o país não se revolta" y={180} tam={70} />
    </AbsoluteFill>
  );
};

export const C7Constituicao: Cena = ({ de, dur }) => {
  const g = useG(de), voto = w("as mulheres passam a votar");
  return (
    <AbsoluteFill style={{ background: "#2e2822" }}>
      <Palco z={1.02 + 0.05 * entre(g, de, de + dur)}>
        <Documento x={120} y={120} titulo="Constituição · 1964" t={g - de} linhas={12} larg={600} alt={820} />
        <g opacity={entre(g, voto, voto + 0.6)}><g transform="translate(1500 760)"><rect x="-130" y="-60" width="260" height="240" fill="#8a6a44" stroke="#5a4428" strokeWidth="6" /><rect x="-70" y="-66" width="140" height="12" fill="#2a2018" /><rect x="-50" y={-150 + 90 * entre(g, voto + 0.4, voto + 1.6)} width="100" height="130" fill="#f4ecda" stroke="#c8b88e" strokeWidth="3" opacity={1 - entre(g, voto + 1.4, voto + 1.7)} /><text y="110" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="40" fill="#f4ecda">VOTO</text></g><F f="mulher60" x={1260} y={1060} s={0.9} gesto={0.5} /></g>
      </Palco>
      <ListaG g={g} itens={[[w("os mesmos direitos"), "Mesmos direitos"], [voto, "Mulheres votam"], [w("e a se candidatar"), "E se candidatam"]]} ate={de + dur + 1} x={800} y={200} tam={58} />
    </AbsoluteFill>
  );
};

export const C8Parlamento: Cena = ({ de, dur }) => {
  const g = useG(de), kub = w("kubra noorzai");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, kub - 0.3, kub + 0.4) }}>
        <Palco z={1.05}><Congresso t={g} /></Palco>
        <Sepia k={0.25} />
        <Data t={g} em={de + 0.3} ate={kub} linha1="1965" linha2="As primeiras mulheres no parlamento" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, kub - 0.3, kub + 0.4) }}>
        <Palco {...foco(960, 620, 1.2)}><Cabul t={g} epoca={1965} /><P id="noorzai" x={960} y={1040} s={1.2} piscar={pisca(g)} respira={g * 0.3} /></Palco>
        <Sepia k={0.2} />
        <Rotulo t={g} em={kub + 0.2} ate={de + dur + 1} nome="Kubra Noorzai" sub="Primeira mulher ministra · Saúde, 1965" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const C9Fotos: Cena = ({ de, dur }) => {
  const g = useG(de), hip = w("cabul vira parada");
  return (
    <AbsoluteFill>
      <Palco {...foco(960 + 100 * entre(g, de, de + dur), 600, 1.1)}>
        <Cabul t={g} epoca={1965} />
        {[0, 1].map((i) => <P key={i} id="estudante" x={420 + i * 160} y={990} s={0.7} anda={g * 0.8 + i * 0.5} />)}
        <F f="medica60" x={880} y={995} s={0.72} piscar={pisca(g)} /><F f="medica60" x={1000} y={1000} s={0.7} virado piscar={pisca(g, 2)} />
        <F f="mulher60" x={1260} y={995} s={0.72} cor="#7a5a3a" piscar={pisca(g, 3)} />
        {g > hip - 0.5 && <Onibus x={-700 + 2900 * entre(g, hip, hip + 6)} y={940} s={0.9} t={g} />}
      </Palco>
      <Sepia k={0.35} />
      <ListaG g={g} itens={[[w("estudantes de saia"), "Estudantes de saia"], [w("alunas de medicina"), "Alunas de medicina"], [w("mulheres trabalhando"), "Mulheres no trabalho"]]} ate={hip} x={100} y={150} tam={50} />
      <Rotulo t={g} em={hip + 0.3} ate={de + dur + 1} nome="A rota dos hippies" sub="Da Europa à Índia, de ônibus" />
    </AbsoluteFill>
  );
};

export const C10Metade: Cena = ({ de, dur }) => {
  const g = useG(de), ilha = w("era uma ilha"), ald = w("nas aldeias onde vivia");
  const split = 960 * entre(g, ald - 0.5, ald + 0.8);
  return (
    <AbsoluteFill>
      <Palco z={1.08}><Cabul t={g} epoca={1965} /></Palco>
      <Sepia k={0.35} />
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${W - split}px)` }}><Palco z={1.08}><Aldeia t={g} /></Palco><Sepia k={0.35} /></AbsoluteFill>
      <div style={{ position: "absolute", left: W - split - 4, top: 0, width: 8, height: H, background: PAPEL, opacity: split > 2 ? 1 : 0 }} />
      <Rotulo t={g} em={ilha} ate={de + dur + 1} nome="Cabul moderna" sub="Uma ilha" />
      <Rotulo t={g} em={ald + 0.6} ate={de + dur + 1} nome="As aldeias" sub="Onde vivia a maioria · quase nada mudou" lado="dir" />
      <Grande g={g} em={w("a maior parte das meninas do pais")} ate={w("a distancia entre a capital")} texto="Meninas sem escola · mulheres sem ler" y={140} tam={60} />
      <Grande g={g} em={w("a distancia entre a capital")} ate={de + dur + 1} texto="A mesma distância que derrubou Amanullah" y={140} tam={56} />
    </AbsoluteFill>
  );
};

export const C11Daoud: Cena = ({ de, dur }) => {
  const g = useG(de), pres = w("vira presidente"), cai = w("cinco anos depois e a vez");
  return (
    <AbsoluteFill>
      <Palco {...foco(960, 580, 1.08 + 0.06 * entre(g, de, de + dur))}><Palacio t={g} /><P id="daoud" x={960} y={1040} s={1.25} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      <Data t={g} em={de + 0.3} ate={pres} linha1="Julho de 1973" linha2="O rei está na Itália" />
      <Carimbo g={g} em={w("acaba com a monarquia")} ate={de + dur + 1} texto="FIM DA MONARQUIA" x={1100} y={240} tam={58} />
      <Rotulo t={g} em={w("mohammed daoud")} ate={de + dur + 1} nome="Mohammed Daoud" sub="Primo do rei · presidente, 1973–1978" />
      <Escuro k={0.6 * entre(g, cai, cai + 2)} />
    </AbsoluteFill>
  );
};
