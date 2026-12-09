// Abertura, capítulo 1 (Antes de Cabral) e capítulo 2 (Terra à vista).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w, wf } from "./tempo";
import {
  Cena, useG, vis, chave, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H,
  Palco, foco, viagem, Sepia, LinhaTempo, FundoEscuro, MapaBR, pinta, PinoL, NomeL, Rota, px, P, boca2, Cap, Digitado, Sobre, L, TORDESILHAS, VERDE_BR, PORTUGAL, ESPANHA, mistura,
} from "./base";
import { Museu, PedraFurada, Sambaqui, Aldeia, PraiaBahia, Oceano, Nau, Lisboa, Mata, Pergaminho, Cranio, Urna, PauBrasil, Ceu, Nuvens, Arvore, Salao, rnd } from "./cenarios";
import { Documento } from "../urss/cenarios";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));

// ───────────── ABERTURA ─────────────
export const A1Noite: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.25], [960, 560, 1.1])}><Museu t={g} hora="noite" luzes={0.15} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="2 de setembro de 2018" linha2="Rio de Janeiro · domingo à noite" />
    </AbsoluteFill>
  );
};
export const A2Fogo: Cena = ({ de, dur }) => {
  const g = useG(de), f = entre(g, w("comeca a pegar fogo"), w("comeca a pegar fogo") + 3) * 0.5 + 0.5 * entre(g, w("em poucas horas"), w("em poucas horas") + 3);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.1], [960, 540, 1.25])}><Museu t={g} hora="noite" fogo={f * 0.95 + 0.05} /></Palco>
      <Rotulo t={g} em={w("e o museu nacional")} ate={w("em poucas horas")} nome="Museu Nacional" sub="O museu mais antigo do Brasil · 1818" />
      <Rotulo t={g} em={w("em poucas horas")} ate={de + dur + 1} nome="Três andares" sub="Tomados pelo fogo em poucas horas" lado="dir" />
    </AbsoluteFill>
  );
};
export const A3Pecas: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.3 + 0.1 * entre(g, de, de + dur)}><Museu t={g} hora="noite" fogo={1} /></Palco>
      <Escuro k={0.55} />
      <Numero t={g} em={w("cerca de vinte milhoes")} ate={de + dur + 1} valor={20000000} prefixo="~" rotulo="peças no acervo" y={170} tam={120} />
      <ListaG g={g} itens={[[w("mumias"), "Múmias"], [w("meteoritos"), "Meteoritos"], [w("fosseis"), "Fósseis"], [w("documentos"), "Documentos"], [w("gravacoes de linguas"), "Gravações de línguas indígenas"]]} ate={de + dur + 1} x={560} y={480} tam={52} />
    </AbsoluteFill>
  );
};
export const A4Gaveta: Cena = ({ de, dur }) => {
  const g = useG(de), abre = entre(g, de + 0.2, de + 1.6);
  return (
    <AbsoluteFill style={{ background: "#14100c" }}>
      <Palco {...mov(g, de, dur, [960, 640, 1], [960, 600, 1.35])}>
        <rect x="360" y="300" width="1200" height="700" fill="#5a4030" /><rect x="380" y="320" width="1160" height="320" fill="#4a3424" />
        <g transform={`translate(0 ${abre * 260})`}><rect x="420" y="500" width="1080" height="300" fill="#6a4a34" /><rect x="440" y="520" width="1040" height="260" fill="#d8ccb0" /><rect x="900" y="770" width="120" height="20" rx="8" fill="#c8a860" /></g>
        <g opacity={abre}><Cranio x={960} y={760} s={1.25} /></g>
        <rect x="0" y="0" width="1920" height="1080" fill="url(#luzG)" />
        <defs><radialGradient id="luzG" cx="50%" cy="65%" r="55%"><stop offset="0.4" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.75" /></radialGradient></defs>
      </Palco>
      <Rotulo t={g} em={w("uns vinte anos")} ate={w("os cientistas deram")} nome="Uma jovem" sub="Cerca de 20 anos quando morreu" />
      <Rotulo t={g} em={w("luzia")} ate={de + dur + 1} nome="Luzia" sub="Nome dado pelos cientistas" />
    </AbsoluteFill>
  );
};
export const A5Mapa: Cena = ({ de, dur }) => {
  const g = useG(de);
  const [lon, lat, z] = chave(g, [[de, -55, -14, 1.6], [de + 2.5, -45, -19, 4]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })}
        filhos={(zz) => <><PinoL z={zz} g={g} l="lagoaSanta" em={w("onde hoje e minas gerais")} nome="Lagoa Santa" sub="Minas Gerais" /><NomeL z={zz} g={g} lon={-52} lat={-10} em={de + 0.3} ate={de + 2.6} texto="Brasil" tam={44} /></>} />
      <Numero t={g} em={w("ha cerca de onze mil anos")} ate={de + dur + 1} valor={11000} rotulo="anos atrás" prefixo="~" y={700} tam={110} />
    </AbsoluteFill>
  );
};
export const A6Cinzas: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.05], [960, 600, 1.2])}><Museu t={g} hora="cinza" ruina={1} /></Palco>
      <Data t={g} em={de + 0.4} ate={de + dur + 1} linha1="3 de setembro de 2018" linha2="O dia seguinte" />
      <Frase t={g} em={w("por semanas")} ate={de + dur + 1} texto="Luzia virou cinza?" tam={70} />
    </AbsoluteFill>
  );
};
export const A7Palacio: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.1], [1000, 620, 1.25])}>
        <Museu t={g} hora="dia" epoca={1810} />
        <P id="domJoao" x={900} y={1000} s={0.55} piscar={pisca(g)} respira={g * 0.3} />
        <P id="escravizado" x={1080} y={1000} s={0.5} piscar={pisca(g, 2)} />
      </Palco>
      <Sepia k={0.35} />
      <Rotulo t={g} em={w("a casa de um rei")} ate={de + dur + 1} nome="Paço de São Cristóvão" sub="Casa de Dom João, que fugiu da Europa" />
    </AbsoluteFill>
  );
};
export const A8Princesa: Cena = ({ de, dur }) => {
  const g = useG(de), dia = w("no mesmo dia do ano");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 600, 1.4])}>
        <Salao t={g} trono={false} />
        <rect x="700" y="760" width="520" height="30" fill="#6a4a2a" /><rect x="720" y="790" width="20" height="200" fill="#5a3a22" /><rect x="1180" y="790" width="20" height="200" fill="#5a3a22" />
        <P id="leopoldina" x={960} y={1000} s={0.9} gesto={0.25 + 0.1 * Math.sin(g * 2)} piscar={pisca(g)} />
        <rect x="900" y="740" width="90" height="26" fill="#f2ecdc" transform="rotate(-6 945 753)" />
      </Palco>
      <Sepia k={0.25} />
      <Rotulo t={g} em={w("uma princesa assinou")} ate={dia} nome="Leopoldina" sub="Rio de Janeiro · 1822" />
      <Data t={g} em={dia} ate={de + dur + 1} linha1="2 de setembro de 1822" linha2="2 de setembro de 2018" />
    </AbsoluteFill>
  );
};
export const A9Titulo: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de + 0.3, de + 1.6), s = entre(g, w("a parte que a escola"), w("a parte que a escola") + 0.8);
  return (
    <AbsoluteFill style={{ background: "#0e0c0a" }}>
      <Palco z={1.1 + 0.05 * entre(g, de, de + dur)}><g opacity={0.35}><PraiaBahia t={g} naus={3} /></g></Palco>
      <Escuro k={0.45} />
      <div style={{ position: "absolute", top: 330, width: W, textAlign: "center", fontFamily: SERIF, color: PAPEL, opacity: k }}>
        <div style={{ fontSize: 40, letterSpacing: 16, color: DOURADO, fontWeight: 700 }}>HISTÓRIA DO BRASIL · PARTE 1</div>
        <div style={{ fontSize: 124, fontWeight: 700, letterSpacing: 4, marginTop: 10 }}>O BRASIL ANTES DE CABRAL</div>
        <div style={{ fontSize: 50, fontWeight: 600, marginTop: 4 }}>e até a Independência</div>
        <div style={{ fontSize: 40, fontStyle: "italic", color: "#e6d2a8", opacity: s, marginTop: 30 }}>a parte que a escola contou com pressa</div>
      </div>
    </AbsoluteFill>
  );
};
export const A10Linha: Cena = ({ de, dur }) => {
  const g = useG(de);
  const marcos: [string, string, string][] = [["~11.000 a.C.", "Os primeiros povos", "os povos que ja estavam"], ["1500", "Os portugueses", "a chegada dos portugueses"], ["1550", "O açúcar", "o acucar"], ["1570", "A escravidão", "a escravidao"], ["1695", "O ouro", "o ouro"], ["1789", "As revoltas", "as revoltas"], ["1808", "O rei foge", "um rei fugindo"], ["1822", "A Independência", "o dia em que um principe"]];
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Grande g={g} em={w("mais de dez mil anos")} ate={w("os povos que ja estavam")} texto="Mais de 10 mil anos" sub="na ordem em que as coisas aconteceram" y={380} />
      <LinhaTempo g={g} marcos={marcos.map(([ano, rotulo, fr]) => ({ ano, rotulo, em: w(fr) }))} y={540} />
    </AbsoluteFill>
  );
};
export const A11Pergunta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 540, 1], [960, 540, 1.12])}><Mata t={g} base={700} escura /></Palco>
      <Escuro k={0.6} />
      <Frase t={g} em={w("independente para quem")} ate={de + dur + 1} texto="Independente… mas para quem?" centro tam={88} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 1: Antes de Cabral ─────────────
export const B1Cap1: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="UM" titulo="Antes de Cabral" fundo={<g><Ceu id="cap1" hora="aurora" /><Mata t={g} base={720} /></g>} />; };

export const B2Chegada: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("vieram da asia");
  const [lon, lat, z] = chave(g, [[de, -110, 25, 0.5], [t0, -120, 35, 0.55], [de + dur, -75, 0, 0.62]]);
  const rota: [number, number][] = [[-172, 64], [-158, 63], [-140, 60], [-125, 52], [-115, 40], [-104, 25], [-90, 15], [-79, 7], [-74, -2], [-68, -10], [-58, -15], [-46, -19]];
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} filhos={(zz) => <>
        <Rota pontos={rota} z={zz} k={entre(g, t0, wf("ao longo de milhares de anos"))} cor={VERMELHO} larg={9} tracejada seta />
        <NomeL z={zz} g={g} lon={-160} lat={70} em={t0} texto="Ásia" tam={36} />
        <NomeL z={zz} g={g} lon={-100} lat={45} em={de + 0.5} texto="América" tam={40} />
      </>} />
      <Frase t={g} em={de + 0.3} ate={t0 - 0.2} texto="Quando chegaram os primeiros humanos?" tam={54} />
      <Rotulo t={g} em={w("pelo extremo norte")} ate={de + dur + 1} nome="Pelo extremo norte" sub="Da Ásia para a América, descendo o continente" />
    </AbsoluteFill>
  );
};
export const B3Luzia: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1], [900, 560, 1.2])}><Pergaminho /><Cranio x={700} y={620} s={2.2} /><P id="luzia" x={1420} y={960} s={1.05} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      <Rotulo t={g} em={w("foi encontrado nos anos setenta")} ate={w("com cerca de onze mil")} nome="Lagoa Santa, MG" sub="Caverna · encontrado nos anos 1970" />
      <Rotulo t={g} em={w("com cerca de onze mil")} ate={de + dur + 1} nome="~11 mil anos" sub="Um dos esqueletos mais antigos das Américas" />
    </AbsoluteFill>
  );
};
export const B4Piaui: Cena = ({ de, dur }) => {
  const g = useG(de);
  const [lon, lat, z] = chave(g, [[de, -50, -14, 2.4], [de + 2.2, -42.6, -8.8, 6]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <PinoL z={zz} g={g} l="capivara" em={w("no sul do piaui")} nome="Serra da Capivara" sub="Sul do Piauí" />} />
      <Frase t={g} em={de + 0.3} ate={w("no sul do piaui")} texto="Uma data muito mais antiga?" tam={56} />
    </AbsoluteFill>
  );
};
export const B5Niede: Cena = ({ de, dur }) => {
  const g = useG(de), duv = w("a maioria dos arqueologos");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [880, 700, 1.35])}><PedraFurada t={g} pinturas={0.25} /><P id="niede" x={760} y={1000} s={0.85} piscar={pisca(g)} fala={boca2(g, false)} gesto={0.2} /></Palco>
      <Rotulo t={g} em={w("niede guidon")} ate={w("ela defendia")} nome="Niède Guidon" sub="Arqueóloga · Pedra Furada" />
      <Frase t={g} em={w("ela defendia")} ate={de + dur + 1} texto="Gente ali há dezenas de milhares de anos?" carimbo={g > duv ? "A MAIORIA DUVIDA" : undefined} tam={54} />
    </AbsoluteFill>
  );
};
export const B6Pinturas: Cena = ({ de, dur }) => {
  const g = useG(de), p = entre(g, w("milhares de pinturas"), w("milhares de pinturas") + 3);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.1], [1000, 580, 1.3])}><PedraFurada t={g} pinturas={p} perto /></Palco>
      <ListaG g={g} itens={[[w("com cacadas"), "Caçadas"], [w("dancas"), "Danças"], [w("animais"), "Animais"], [w("cenas de familia"), "Cenas de família"]]} ate={de + dur + 1} x={120} y={140} tam={48} />
      <Rotulo t={g} em={w("pintadas em vermelho")} ate={de + dur + 1} nome="Pintadas em vermelho" sub="Há milhares de anos" lado="dir" />
    </AbsoluteFill>
  );
};

// ── bloco 2 ──
export const C1Sambaqui: Cena = ({ de, dur }) => {
  const g = useG(de), cresce = entre(g, w("foram juntando as conchas"), w("viraram morros") + 1);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 560, 1])}><Sambaqui t={g} cresce={0.1 + 0.9 * cresce} /></Palco>
      <ListaG g={g} itens={[[w("mariscos"), "Mariscos"], [w("ostras"), "Ostras"], [w("e peixes"), "Peixes"]]} ate={w("sao os sambaquis")} x={110} y={140} tam={50} />
      <Conceito t={g} em={w("sao os sambaquis")} ate={de + dur + 1} titulo="Sambaqui" texto="Morro de conchas juntadas durante milhares de anos" lado="dir" />
    </AbsoluteFill>
  );
};
export const C2Altura: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("alguns tem mais de trinta"), pr = entre(g, w("como um predio"), w("como um predio") + 1);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1], [960, 600, 1.08])}>
        <Sambaqui t={g} cresce={1} />
        <g opacity={pr} transform="translate(1500 860)"><rect x="0" y="-440" width="160" height="440" fill="#b8b0a4" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x="20" y={-430 + i * 43} width="120" height="26" fill="#5a6a7a" />)}</g>
        <g opacity={entre(g, t0, t0 + 0.6)}><path d="M1440 860 L1440 420" stroke={VERMELHO} strokeWidth="6" /><path d="M1424 420 L1456 420 M1424 860 L1456 860" stroke={VERMELHO} strokeWidth="6" /></g>
      </Palco>
      <Numero t={g} em={t0} ate={de + dur + 1} valor={30} prefixo="+ de " sufixo=" m" rotulo="de altura · um prédio de 10 andares" y={120} tam={110} />
    </AbsoluteFill>
  );
};
export const C3Dentro: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [1100, 700, 1.4], [1140, 720, 1.7])}><Sambaqui t={g} cresce={1} corte /></Palco>
      <ListaG g={g} itens={[[w("ferramentas"), "Ferramentas"], [w("fogueiras"), "Fogueiras"], [w("e sepulturas"), "Sepulturas"]]} ate={w("nao era so lixo")} x={110} y={160} tam={52} />
      <Frase t={g} em={w("nao era so lixo")} ate={de + dur + 1} texto="Não era só lixo. Era também um lugar para os mortos." tam={52} />
    </AbsoluteFill>
  );
};
export const C4Marajo: Cena = ({ de, dur }) => {
  const g = useG(de);
  const [lon, lat, z] = chave(g, [[de, -55, -8, 2.2], [de + 2.4, -49.5, -1, 6.5]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <><PinoL z={zz} g={g} l="marajo" em={w("na ilha de marajo")} nome="Ilha de Marajó" sub="Foz do Amazonas" /><NomeL z={zz} g={g} lon={-56} lat={-2.6} em={de + 0.8} texto="Rio Amazonas" tam={28} /></>} />
      <Rotulo t={g} em={w("uma das culturas mais sofisticadas")} ate={de + dur + 1} nome="Cultura marajoara" sub="Uma das mais sofisticadas da América do Sul" />
    </AbsoluteFill>
  );
};
export const C5Ceramica: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("e fez uma ceramica");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1], [960, 600, 1.15])}>
        <Pergaminho escuro />
        <g opacity={entre(g, de, w("aterros enormes") + 1.2) * (1 - entre(g, t0 - 0.4, t0 + 0.2))}>
          <path d="M200 900 Q500 700 900 720 Q1300 700 1700 900Z" fill="#7a6a40" /><path d="M-100 960 L2100 960 L2100 1100 L-100 1100Z" fill="#4a7a98" />
          {[600, 960, 1320].map((cx) => <g key={cx}><path d={`M${cx - 60} 760 L${cx} 710 L${cx + 60} 760Z`} fill="#b8984a" /><rect x={cx - 50} y="760" width="100" height="40" fill="#9a7a4a" /></g>)}
        </g>
        <Urna x={600} y={900} s={1.3} k={entre(g, t0, t0 + 0.8)} /><Urna x={1000} y={900} s={1.6} k={entre(g, w("urnas funerarias"), w("urnas funerarias") + 0.8)} /><Urna x={1400} y={900} s={1.1} k={entre(g, w("vasos"), w("vasos") + 0.8)} />
      </Palco>
      <Data t={g} em={w("entre os anos")} ate={de + dur + 1} linha1="Anos 400 a 1400" linha2="Povo marajoara" />
      <Rotulo t={g} em={w("aterros enormes")} ate={t0} nome="Aterros enormes" sub="Para escapar das cheias" />
      <Rotulo t={g} em={w("desenhos geometricos")} ate={de + dur + 1} nome="Cerâmica marajoara" sub="Urnas, vasos e estatuetas" />
    </AbsoluteFill>
  );
};
export const C6Floresta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 540, 1.15], [960, 560, 1.05])}><Ceu id="fl" hora="dia" /><Mata t={g} base={680} densa={1.2} /></Palco>
      <Frase t={g} em={w("se achou que ela era")} ate={de + dur + 1} texto="Uma mata intocada, quase vazia de gente?" carimbo={g > w("se achou que ela era") + 2 ? "NÃO ERA" : undefined} tam={56} />
    </AbsoluteFill>
  );
};
/** Vista aérea: mata sendo derrubada e geoglifos aparecendo no chão. */
const Aereo: React.FC<{ g: number; derruba: number; geo: number }> = ({ g, derruba, geo }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#a8905a" />
    {[[560, 520, "c"], [1200, 420, "q"], [980, 820, "c"], [300, 860, "q"], [1600, 760, "c"]].map(([cx, cy, f], i) => (
      <g key={i} opacity={geo} fill="none" stroke="#5a4426" strokeWidth="26">
        {f === "c" ? <><circle cx={cx as number} cy={cy as number} r="150" /><circle cx={cx as number} cy={cy as number} r="100" strokeWidth="12" /></> : <><rect x={(cx as number) - 150} y={(cy as number) - 150} width="300" height="300" /><path d={`M${(cx as number) - 150} ${cy} L${(cx as number) - 300} ${cy}`} /></>}
      </g>
    ))}
    {Array.from({ length: 160 }, (_, i) => {
      const x = (i % 16) * 130 - 40 + rnd(i) * 40, y = Math.floor(i / 16) * 120 - 40 + rnd(i + 9) * 40;
      const some = rnd(i + 33) < derruba;
      return some ? null : <circle key={i} cx={x} cy={y} r={70 + rnd(i + 3) * 20} fill={["#3a6a3a", "#2e5a32", "#4a7a40"][i % 3]} />;
    })}
  </g>
);
export const C7Geoglifos: Cena = ({ de, dur }) => {
  const g = useG(de), d = entre(g, w("o desmatamento derrubou"), w("apareceram no chao") + 0.5);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 540, 1.2], [960, 600, 1])}><Aereo g={g} derruba={d} geo={1} /></Palco>
      <Rotulo t={g} em={w("no acre")} ate={w("ja foram encontrados")} nome="Acre" sub="Visto de cima, depois do desmatamento" />
      <Numero t={g} em={w("ja foram encontrados")} ate={de + dur + 1} valor={400} prefixo="+ de " rotulo="geoglifos encontrados" y={720} tam={110} />
    </AbsoluteFill>
  );
};
export const C8TerraPreta: Cena = ({ de, dur }) => {
  const g = useG(de), cult = w("era uma floresta cultivada");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1], [960, 560, 1.12])}>
        <Ceu id="tp" hora="dia" /><Mata t={g} base={420} densa={0.8} />
        <rect x="-200" y="500" width={W + 400} height="700" fill="#b8925a" />
        <path d="M300 500 L1620 500 L1560 900 L360 900Z" fill="#2a2018" />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={360 + rnd(i) * 1200} cy={540 + rnd(i + 4) * 330} r={4 + rnd(i + 8) * 6} fill={["#c86a3a", "#1a1410", "#8a7a6a"][i % 3]} />)}
      </Palco>
      <Conceito t={g} em={w("a chamada terra preta")} ate={cult} titulo="Terra preta" texto="Solo fértil criado com carvão, restos de comida e cerâmica, durante séculos" />
      <Grande g={g} em={cult} ate={de + dur + 1} texto="Era uma floresta cultivada" y={160} tam={84} />
    </AbsoluteFill>
  );
};
export const C9Xingu: Cena = ({ de, dur }) => {
  const g = useG(de), aldeias = entre(g, w("vestigios de aldeias"), w("vestigios de aldeias") + 1.5), est = entre(g, w("por estradas retas"), w("por estradas retas") + 1.5);
  const A = [[480, 420], [1100, 360], [1500, 720], [760, 820]];
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.05], [960, 580, 1.2])}>
        <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#4a7a3a" />
        {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rnd(i) * 2000 - 40} cy={rnd(i + 7) * 1160 - 40} r={50 + rnd(i + 3) * 30} fill="#3a6a32" />)}
        <g opacity={est} stroke="#c8a868" strokeWidth="22">{A.slice(1).map(([x, y], i) => <line key={i} x1={A[i][0]} y1={A[i][1]} x2={x} y2={y} />)}</g>
        {A.map(([x, y], i) => <g key={i} opacity={aldeias}><circle cx={x} cy={y} r="130" fill="#c8a868" /><circle cx={x} cy={y} r="146" fill="none" stroke="#5a4426" strokeWidth="14" />{Array.from({ length: 8 }, (_, k) => <circle key={k} cx={x + Math.cos(k) * 90} cy={y + Math.sin(k) * 90} r="16" fill="#8a6a3a" />)}</g>)}
      </Palco>
      <Rotulo t={g} em={w("no alto xingu")} ate={w("e os descendentes")} nome="Alto Xingu" sub="Mato Grosso · aldeias ligadas por estradas" />
      <Rotulo t={g} em={w("e os descendentes")} ate={de + dur + 1} nome="Kuikuros" sub="Descendentes que vivem lá até hoje" />
    </AbsoluteFill>
  );
};
export const C10Milhoes: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("alguns milhoes de pessoas");
  return (
    <AbsoluteFill>
      <MapaBR lon={-52} lat={-13} z={2.1 + 0.15 * entre(g, de, de + dur)} cor={(c) => (c === "BRA" ? "#cdb88a" : undefined)} filhos={(zz) => (
        <g>{Array.from({ length: 220 }, (_, i) => {
          const lo = -72 + rnd(i) * 37, la = 4 - rnd(i + 50) * 32, [x, y] = px(lo, la);
          const dentro = !(lo < -60 && la < -18) && !(lo > -40 && la > -4) && !(lo > -36) && !(lo < -66 && la < -12) && !(lo > -45 && la < -24);
          return dentro ? <circle key={i} cx={x} cy={y} r={3.4 / zz * 2} fill={VERMELHO} opacity={entre(g, t0 + (i % 40) * 0.05, t0 + (i % 40) * 0.05 + 0.4)} /> : null;
        })}</g>
      )} />
      <Grande g={g} em={w("as estimativas vao")} ate={w("eles formavam centenas")} texto="De 2 a mais de 5 milhões" sub="Ninguém sabe o número exato" y={760} tam={80} />
      <ListaG g={g} itens={[[w("eles formavam centenas"), "Centenas de povos"], [w("falando centenas de linguas"), "Centenas de línguas"]]} ate={de + dur + 1} x={110} y={760} tam={56} />
    </AbsoluteFill>
  );
};
export const C11Tupi: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 700, 1.25])}>
        <Aldeia t={g} />
        <P id="tupinamba" x={560} y={1010} s={0.9} piscar={pisca(g)} respira={g * 0.3} />
        <P id="tupiMulher" x={1300} y={1000} s={0.82} piscar={pisca(g, 2)} gesto={0.3 + 0.2 * Math.sin(g * 2)} />
        <P id="paje" x={1600} y={1000} s={0.8} piscar={pisca(g, 4)} virado />
      </Palco>
      <Rotulo t={g} em={w("povos tupis")} ate={w("viviam em aldeias")} nome="Povos tupis" sub="Como os tupinambás, no litoral" />
      <ListaG g={g} itens={[[w("grandes casas compridas"), "Casas compridas"], [w("plantavam mandioca"), "Mandioca"], [w("pescavam"), "Pesca"], [w("e faziam guerra"), "Guerra com os vizinhos"]]} ate={de + dur + 1} x={110} y={140} tam={46} />
    </AbsoluteFill>
  );
};
export const C12Tapuia: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.1}><Ceu id="tap" hora="tarde" /><Mata t={g} base={760} escura /></Palco>
      <Escuro k={0.35} />
      <Conceito t={g} em={de + 0.2} ate={de + dur + 1} rotulo="PALAVRA DOS PORTUGUESES" titulo="Tapuias" texto="Nome único, quase um apelido, para todos os povos que não falavam tupi" />
    </AbsoluteFill>
  );
};
export const C13Ritual: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 700, 1.3], [960, 760, 1.5])}>
        <Aldeia t={g} hora="noite" />
        {[0, 1, 2, 3, 4].map((i) => <P key={i} id="tupinamba" x={520 + i * 220} y={1010 + (i % 2) * 20} s={0.7} anda={i % 2 ? g * 0.6 : 0} piscar={pisca(g, i)} virado={i > 2} />)}
      </Palco>
      <Escuro k={0.25} />
      <Frase t={g} em={w("nao era fome")} ate={de + dur + 1} texto="Não era fome. Era vingança, e uma forma de honrar a coragem do inimigo." tam={50} />
    </AbsoluteFill>
  );
};
export const C14Staden: Cena = ({ de, dur }) => {
  const g = useG(de), livro = entre(g, w("e escreveu um livro"), w("e escreveu um livro") + 0.8);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.1], [860, 640, 1.3])}>
        <Aldeia t={g} fogo={false} />
        <P id="staden" x={760} y={1010} s={0.95} piscar={pisca(g)} cabeca={-4} />
        <P id="tupinamba" x={1180} y={1010} s={0.9} piscar={pisca(g, 3)} virado />
        <g opacity={livro} transform={`translate(1500 360) rotate(-6) scale(${0.8 + 0.2 * livro})`}><rect x="-160" y="-200" width="320" height="420" fill="#6a2a20" /><rect x="-140" y="-180" width="280" height="380" fill="#f0e6cc" /><text x="0" y="-100" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill={TINTA}>Duas viagens</text><text x="0" y="-60" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill={TINTA}>ao Brasil</text><text x="0" y="140" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="30" fill="#5a4a38">Hans Staden · 1557</text></g>
      </Palco>
      <Rotulo t={g} em={w("hans staden")} ate={de + dur + 1} nome="Hans Staden" sub="Alemão capturado pelos tupinambás" />
    </AbsoluteFill>
  );
};
export const C15Nome: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("esse nome ainda nao existia");
  return (
    <AbsoluteFill>
      <MapaBR lon={-52} lat={-13} z={2} cor={(c) => (c === "BRA" ? "#cdb88a" : undefined)} filhos={(zz) => <NomeL z={zz} g={g} lon={-52} lat={-10} em={de + 0.3} ate={t0 + 0.4} texto="Brasil" tam={60} />} />
      <Carimbo g={g} em={t0} ate={de + dur + 1} texto="SEM NOME AINDA" x={760} y={460} tam={70} />
    </AbsoluteFill>
  );
};
export const C16Velas: Cena = ({ de, dur }) => {
  const g = useG(de), v = entre(g, w("apareceram as velas"), w("apareceram as velas") + 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.1], [960, 600, 1.3])}>
        <PraiaBahia t={g} naus={0}>
          <g opacity={v}>{[0, 1, 2, 3, 4].map((i) => <Nau key={i} x={500 + i * 240} y={612} s={0.12} t={g} />)}</g>
          <P id="tupinamba" x={760} y={1010} s={0.8} piscar={pisca(g)} cabeca={-6} />
          <P id="tupiMulher" x={960} y={1000} s={0.72} piscar={pisca(g, 2)} />
        </PraiaBahia>
      </Palco>
      <Data t={g} em={w("no ano de mil e quinhentos")} ate={de + dur + 1} linha1="Ano de 1500" linha2="No horizonte do mar" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 2: Terra à vista ─────────────
export const D1Cap2: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="DOIS" titulo="Terra à vista" fundo={<Oceano t={g}><Nau x={960} y={800} s={0.9} t={g} /></Oceano>} />; };
export const D2Tordesilhas: Cena = ({ de, dur }) => {
  const g = useG(de), lin = w("uma linha imaginaria"), oeste = w("a oeste seria da espanha"), leste = w("a leste de portugal"), pedaco = w("um pedaco da america do sul");
  const [lon, lat, z] = chave(g, [[de, -30, 10, 0.8], [pedaco, -30, 10, 0.8], [pedaco + 2, -45, -12, 1.7]]);
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} cor={pinta(g, { BRA: ["#d6c08e", pedaco] })} filhos={(zz) => {
        const [x0, ytop] = px(TORDESILHAS, 75), [, ybot] = px(TORDESILHAS, -60);
        return <>
          <rect x={x0 - 3000} y={ytop} width={3000} height={ybot - ytop} fill={ESPANHA} opacity={0.28 * entre(g, oeste, oeste + 0.8)} />
          <rect x={x0} y={ytop} width={3000} height={ybot - ytop} fill={PORTUGAL} opacity={0.28 * entre(g, leste, leste + 0.8)} />
          <line x1={x0} y1={ytop} x2={x0} y2={ytop + (ybot - ytop) * entre(g, lin, lin + 1.6)} stroke={VERMELHO} strokeWidth={7 / zz} strokeDasharray={`${18 / zz} ${10 / zz}`} />
          <NomeL z={zz} g={g} lon={-75} lat={30} em={oeste} texto="Espanha" tam={46} cor={TINTA} /><NomeL z={zz} g={g} lon={-20} lat={30} em={leste} texto="Portugal" tam={46} cor={TINTA} />
        </>;
      }} />
      <Data t={g} em={w("em mil quatrocentos e noventa e quatro")} ate={de + dur + 1} linha1="Tratado de Tordesilhas" linha2="7 de junho de 1494" />
      <Frase t={g} em={w("antes mesmo de qualquer")} ate={de + dur + 1} texto="Antes mesmo de qualquer português pisar nele." tam={50} />
    </AbsoluteFill>
  );
};
export const D3Frota: Cena = ({ de, dur }) => {
  const g = useG(de), sai = entre(g, w("sai de lisboa"), de + dur);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [1100, 640, 1.2])}><Lisboa t={g} naus={7} partida={sai * 0.4} /></Palco>
      <Data t={g} em={w("em marco de mil e quinhentos")} ate={de + dur + 1} linha1="9 de março de 1500" linha2="Lisboa" />
      <Numero t={g} em={w("treze navios")} ate={de + dur + 1} valor={13} rotulo="navios · cerca de 1.500 homens" y={640} tam={120} />
    </AbsoluteFill>
  );
};
export const D4Cabral: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.2], [960, 520, 1.55])}><Oceano t={g} y={820}><Nau x={1500} y={860} s={0.7} t={g} /></Oceano><P id="cabral" x={760} y={1080} s={1.35} piscar={pisca(g)} respira={g * 0.3} capa="#1d1b22" /></Palco>
      <Rotulo t={g} em={w("pedro alvares cabral")} ate={de + dur + 1} nome="Pedro Álvares Cabral" sub="Nobre, trinta e poucos anos" />
    </AbsoluteFill>
  );
};
export const D5Rota: Cena = ({ de, dur }) => {
  const g = useG(de), india = w("o destino oficial"), afasta = w("mas a frota se afasta");
  const [lon, lat, z] = chave(g, [[de, 10, 5, 0.55], [afasta, 0, 5, 0.6], [afasta + 3, -25, -5, 0.95]]);
  const rotaIndia: [number, number][] = [[-9.1, 38.7], [-17, 28], [-23.5, 15], [-18, 0], [5, -30], [18.5, -36], [35, -25], [50, -5], [65, 8], [75.8, 11.3]];
  const rotaReal: [number, number][] = [[-9.1, 38.7], [-17, 28], [-23.5, 15], [-28, 0], [-34, -12], [-39.2, -16.5]];
  return (
    <AbsoluteFill>
      <MapaBR lon={lon} lat={lat} z={z} filhos={(zz) => <>
        <Rota pontos={rotaIndia} z={zz} k={entre(g, india, india + 2.5)} cor={DOURADO} larg={7} tracejada seta />
        <Rota pontos={rotaReal} z={zz} k={entre(g, afasta, afasta + 3)} cor={VERMELHO} larg={10} seta />
        <PinoL z={zz} g={g} l="lisboa" em={de + 0.3} nome="Lisboa" />
        <PinoL z={zz} g={g} l="calicute" em={india + 1.8} nome="Índia" sub="Especiarias" lado={-1} />
      </>} />
      <Frase t={g} em={w("ate hoje os historiadores")} ate={de + dur + 1} texto="Por acaso, pelos ventos, ou de propósito?" carimbo="EM DEBATE" tam={54} />
    </AbsoluteFill>
  );
};
export const D6Pascoal: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 500, 1.6], [980, 560, 1.15])}><PraiaBahia t={g} naus={3} /></Palco>
      <Data t={g} em={w("no dia vinte e dois de abril")} ate={de + dur + 1} linha1="22 de abril de 1500" linha2="Litoral sul da Bahia" />
      <Rotulo t={g} em={w("monte pascoal")} ate={de + dur + 1} nome="Monte Pascoal" sub="Era semana de Páscoa" />
    </AbsoluteFill>
  );
};
export const D7Encontro: Cena = ({ de, dur }) => {
  const g = useG(de), troca = w("trocam presentes"), gest = w("por gestos");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 700, 1.15], [960, 760, 1.4])}>
        <PraiaBahia t={g} naus={3} monte={false}>
          <P id="tupinamba" x={560} y={1010} s={0.85} piscar={pisca(g)} gesto={g > gest ? 0.5 + 0.3 * Math.sin(g * 3) : 0} />
          <P id="tupiMulher" x={360} y={1000} s={0.75} piscar={pisca(g, 2)} />
          <P id="marujo" x={1300} y={1010} s={0.85} virado piscar={pisca(g, 3)} gesto={g > troca ? 0.45 : 0} />
          <P id="cabral" x={1540} y={1010} s={0.88} virado piscar={pisca(g, 1)} gesto={g > gest ? 0.3 + 0.2 * Math.sin(g * 2.6) : 0} />
          <g opacity={entre(g, troca, troca + 0.6)}><rect x="900" y="820" width="60" height="40" fill="#c8a860" /><circle cx="1000" cy="840" r="18" fill="#c8302a" /><rect x="1030" y="826" width="40" height="30" fill="#a8b8c8" /></g>
        </PraiaBahia>
      </Palco>
      <Rotulo t={g} em={w("os tupiniquins")} ate={de + dur + 1} nome="Tupiniquins" sub="Os primeiros a encontrar os portugueses" />
    </AbsoluteFill>
  );
};
export const D8Missa: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.25])}>
        <PraiaBahia t={g} naus={2} monte={false}>
          <path d="M960 1000 L960 560 M880 660 L1040 660" stroke="#5a3a22" strokeWidth="26" />
          <P id="frei" x={1080} y={1010} s={0.85} gesto={0.6 + 0.1 * Math.sin(g * 2)} piscar={pisca(g)} />
          <P id="cabral" x={1340} y={1010} s={0.85} virado piscar={pisca(g, 2)} />
          <P id="marujo" x={1520} y={1020} s={0.8} virado />
          {[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "tupiMulher" : "tupinamba"} x={300 + i * 180} y={1020} s={0.78} piscar={pisca(g, i + 4)} cabeca={i % 2 ? 6 : -4} />)}
        </PraiaBahia>
      </Palco>
      <Data t={g} em={w("no dia vinte e seis")} ate={de + dur + 1} linha1="26 de abril de 1500" linha2="Domingo · a primeira missa" />
    </AbsoluteFill>
  );
};
export const D9Caminha: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.15], [900, 620, 1.35])}>
        <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#3a2a1e" />
        <rect x="0" y="0" width="1920" height="600" fill="#5a4030" /><rect x="1260" y="160" width="300" height="220" fill="#8ab0c8" /><path d="M1410 160 L1410 380 M1260 270 L1560 270" stroke="#3a2a1e" strokeWidth="10" />
        <rect x="560" y="780" width="900" height="40" fill="#6a4a2a" />
        <P id="caminha" x={760} y={1040} s={0.95} gesto={0.55 + 0.05 * Math.sin(g * 8)} piscar={pisca(g)} cabeca={8} />
        <Documento x={900} y={640} titulo="Senhor," t={g - de} linhas={6} larg={360} alt={150} rot={-4} />
      </Palco>
      <Rotulo t={g} em={w("pero vaz de caminha")} ate={de + dur + 1} nome="Pero Vaz de Caminha" sub="Escrivão da frota" />
      <ListaG g={g} itens={[[w("descreve as pessoas"), "As pessoas"], [w("as pinturas no corpo"), "As pinturas no corpo"], [w("as arvores"), "As árvores"], [w("as aguas"), "As águas"]]} ate={w("e diz que a terra")} x={110} y={140} tam={44} />
      <Digitado g={g} em={w("e diz que a terra")} ate={w("a famosa frase")} texto="“querendo-a aproveitar, dar-se-á nela tudo”" fonte="Carta de Caminha, 1500 (grafia atualizada)" y={160} tam={58} />
      <Frase t={g} em={w("a famosa frase")} ate={de + dur + 1} texto="“Em se plantando, tudo dá”" carimbo="RESUMO FEITO DEPOIS" tam={64} />
    </AbsoluteFill>
  );
};
export const D10Certidao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 540, 1], [960, 520, 1.15])}><Pergaminho /><Documento x={660} y={150} titulo="Carta a el-rei D. Manuel" t={g - de} linhas={12} larg={600} alt={760} rot={-2} /></Palco>
      <Numero t={g} em={w("por mais de duzentos")} ate={w("hoje ela e chamada")} valor={250} prefixo="+ de " rotulo="anos esquecida num arquivo" y={380} tam={110} />
      <Conceito t={g} em={w("hoje ela e chamada")} ate={de + dur + 1} titulo="Certidão de nascimento do Brasil" texto="Publicada só no século 19" lado="dir" />
    </AbsoluteFill>
  );
};
export const D11Parte: Cena = ({ de, dur }) => {
  const g = useG(de), vai = entre(g, w("e segue viagem"), w("e segue viagem") + 4), volta = entre(g, w("manda um navio de volta"), w("manda um navio de volta") + 4);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 640, 1.2])}>
        <PraiaBahia t={g} naus={0} monte={false}>
          {[0, 1, 2, 3].map((i) => <Nau key={i} x={400 + i * 300 + vai * 900} y={650} s={0.3} t={g} />)}
          <Nau x={260 - volta * 500} y={660} s={0.3} t={g} virado />
          <P id="marujo" x={860} y={1010} s={0.8} cabeca={-6} piscar={pisca(g)} />
          <P id="marujo" x={1040} y={1010} s={0.78} virado piscar={pisca(g, 2)} barba="cheia" chapeu="nenhum" />
        </PraiaBahia>
      </Palco>
      <Rotulo t={g} em={w("uns dez dias")} ate={w("deixa dois condenados")} nome="Só uns dez dias" sub="Um navio volta a Portugal com a notícia" />
      <Rotulo t={g} em={w("deixa dois condenados")} ate={de + dur + 1} nome="Dois degredados" sub="Deixados na praia para aprender a língua" />
    </AbsoluteFill>
  );
};
export const D12Arvore: Cena = ({ de, dur }) => {
  const g = useG(de), arv = w("havia uma arvore");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1], [960, 600, 1.15])}><Ceu id="pb2" hora="dia" /><Mata t={g} base={700} densa={0.6} /><g opacity={entre(g, arv, arv + 1)}><PauBrasil x={960} y={1000} s={1.4} t={g} /></g><rect x="-200" y="980" width={W + 400} height="300" fill="#6a5a3a" /></Palco>
      <ListaG g={g} itens={[[w("nao havia ouro"), "Ouro? Não"], [w("nem especiarias"), "Especiarias? Não"]]} ate={arv} x={110} y={160} tam={56} />
      <Rotulo t={g} em={w("o pau brasil")} ate={de + dur + 1} nome="Pau-brasil" sub="Miolo vermelho · tinta cor de brasa" />
      <Frase t={g} em={w("uma madeira de miolo")} ate={w("o pau brasil")} texto="Uma tinta cor de brasa, cara na Europa" tam={50} />
    </AbsoluteFill>
  );
};
export const D13Escambo: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [1060, 660, 1.2])}>
        <PraiaBahia t={g} naus={2} monte={false}>
          <PauBrasil x={260} y={900} s={0.8} cortada={1} />
          {[0, 1].map((i) => <g key={i} transform={`translate(${520 + i * 300 + ((g * 60) % 300)} 0)`}><rect x="-120" y="890" width="240" height="40" rx="18" fill="#6a3424" /><P id="tupinamba" x={0} y={1020} s={0.75} anda={g * 0.8 + i * 0.5} chapeuBR={undefined} objBR={undefined} /></g>)}
          <P id="marujo" x={1460} y={1020} s={0.8} virado gesto={0.4} objBR="machado" />
        </PraiaBahia>
      </Palco>
      <ListaG g={g} itens={[[w("trocam machados"), "Machados"], [w("facas"), "Facas"], [w("e espelhos"), "Espelhos"]]} ate={w("a madeira da nome")} x={110} y={150} tam={50} />
      <Grande g={g} em={w("a madeira da nome")} ate={w("o brasil nao ganhou")} texto="BRASIL" sub="o nome veio da madeira" y={300} tam={140} />
      <Frase t={g} em={w("o brasil nao ganhou")} ate={de + dur + 1} texto="Não por causa de quem vivia nele. Por causa do que dava para tirar dele." tam={50} />
    </AbsoluteFill>
  );
};
