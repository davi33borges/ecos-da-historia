// Capítulo 6 (O ano em que tudo caiu) e capítulo 7 (A casa racha por dentro).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { w } from "./tempo";
import { Cena, useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, MapaPaises, NomeMapa, Pino, Linha, URSS, EUROPA, REPUBLICAS, PACTO, NOMES_REP, VERM_SOV, LUGAR, mistura, SERIF, DOURADO, VERMELHO, TINTA } from "./base";
import { Kremlin, TV, Escritorio, Mesa, Loja, Muro, Tanque, Multidao, CeuU, Montanhas, Helicoptero, Sacada, Documento, Bandeira } from "./cenarios";
import { Retrato, Politburo } from "./objetos";
import { Cerca, Guarita, Velas, TorreTV, Urna, Cupom, Disco, Congresso } from "./objetos3";
import { Pessoa1990 } from "./Pessoa1990";
import { ELENCO_URSS as E } from "./elenco";
import { Cap } from "./cenasA";

const v = (id: keyof typeof E) => E[id].visual;
const boca = (g: number, ativo = true) => (ativo ? Math.max(0, Math.sin(g * 11) * 0.5 + Math.sin(g * 7.3) * 0.4) : 0);
const S: React.FC<{ z?: number; x?: number; y?: number; children: React.ReactNode }> = (p) => <Camera z={p.z} x={p.x} y={p.y}>{p.children}</Camera>;
const lento = (g: number, de: number, dur: number, a = 1.03, b = 1.1) => a + (b - a) * entre(g, de, de + dur);
const C6 = () => w("capitulo seis");
const semTanques = (n: number) => w("moscou nao manda tanques", n === 1 ? C6() : w("moscou nao manda tanques", C6()) + 1);
const corPacto = (c: string, livre: Record<string, number>, g: number) => {
  if (REPUBLICAS.includes(c)) return VERM_SOV;
  if (PACTO.includes(c)) return mistura("#d0685a", "#f0e2b8", livre[c] ? entre(g, livre[c], livre[c] + 1) : 0);
  return undefined;
};

// ───────────── CAPÍTULO 6 ─────────────
export const G1Cap6: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SEIS" titulo="O ano em que tudo caiu" fundo={<Muro t={g} />} />; };

export const G2Afeg: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Montanhas t={g} />{[0, 1, 2].map((i) => <Tanque key={i} x={500 + i * 520 - 1400 * entre(g, de, de + dur)} y={920} s={0.6} t={g} virado />)}</S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Fevereiro de 1989" linha2="O último soldado sai do Afeganistão" />
      <Grande g={g} em={w("a guerra termina sem vitoria")} ate={de + dur + 1} texto="Sem vitória" y={420} tam={96} />
    </AbsoluteFill>
  );
};

export const G3Polonia: Cena = ({ de, dur }) => {
  const g = useG(de), vota = w("os poloneses votam"), ago = w("em agosto a polonia"), sem = semTanques(1);
  return (
    <AbsoluteFill>
      {g < vota ? <S z={lento(g, de, vota - de)}><rect x="-200" y="-200" width="2400" height="1500" fill="#4a3a30" /><ellipse cx="960" cy="760" rx="620" ry="170" fill="#6a4a2a" /><ellipse cx="960" cy="740" rx="600" ry="160" fill="#7a5a34" />
          {Array.from({ length: 8 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * i / 7); return <Pessoa1990 key={i} x={960 - Math.cos(a) * 640} y={560 + Math.sin(a) * 40} s={0.5} traje="terno" cor={i < 4 ? "#2c2e33" : "#4a4a44"} cabelo={["#5a4a3a", "#8a8680", "#3a2a20"][i % 3]} penteado={i % 2 ? "curto" : "entradas"} bigode={i === 5 ? "grosso" : undefined} virado={i >= 4} />; })}</S>
        : <MapaPaises mapa={EUROPA} lon={19} lat={52} z={3} cor={(c) => corPacto(c, { POL: ago }, g)} filhos={(z) => <><NomeMapa mapa={EUROPA} lon={19.3} lat={52.1} z={z} g={g} em={vota} texto="Polônia" /><Pino mapa={EUROPA} lon={21.01} lat={52.23} z={z} g={g} em={vota} nome="Varsóvia" /></>} />}
      <Conceito t={g} em={w("com o solidariedade")} ate={vota} rotulo="QUEM É" titulo="Solidariedade" texto="Sindicato independente, proibido pelo governo" lado="dir" />
      <Data t={g} em={vota - 0.3} ate={ago} linha1="4 de junho de 1989" linha2="Eleições parcialmente livres" />
      <ListaG g={g} itens={[[w("todas as cadeiras que podia"), "Câmara: todas as cadeiras disputáveis"], [w("noventa e nove das cem"), "Senado: 99 de 100"]]} ate={ago} x={100} y={640} tam={50} />
      <Rotulo t={g} em={ago} ate={sem} nome="Primeiro governo não comunista" sub="Do bloco soviético, desde os anos 1940" />
      <Grande g={g} em={sem} ate={de + dur + 1} texto="Moscou não manda tanques." y={760} tam={78} />
    </AbsoluteFill>
  );
};

export const G4Cerca: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Cerca t={g} corte={entre(g, de + 1, de + dur - 1)} />
        {[0, 1].map((i) => <Pessoa1990 key={i} x={820 + i * 280} y={880} s={0.8} {...v("soldado")} cor="#6a6a4a" chapeu90="quepeRDA" gesto={0.4 + 0.2 * Math.sin(g * 4 + i)} />)}</S>
      <Rotulo t={g} em={w("na hungria o governo")} ate={de + dur + 1} nome="Fronteira da Hungria com a Áustria" sub="O arame farpado começa a cair" />
    </AbsoluteFill>
  );
};

export const G5Piquenique: Cena = ({ de, dur }) => {
  const g = useG(de), pq = w("num piquenique na fronteira"), set = w("em setembro a hungria"), sem = semTanques(2);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={16.5} lat={48} z={3.4} cor={(c) => corPacto(c, { HUN: set }, g)}
        filhos={(z) => <><Linha mapa={EUROPA} pontos={[[16.9, 47.3], [16.4, 48.2]]} z={z} k={entre(g, pq + 1, pq + 3)} cor="#f4ecda" larg={14} seta />
          <Pino mapa={EUROPA} lon={16.7} lat={47.68} z={z} g={g} em={pq} nome="Sopron" sub="O piquenique" lado={-1} />
          <NomeMapa mapa={EUROPA} lon={15} lat={47.4} z={z} g={g} em={de} texto="Áustria" /><NomeMapa mapa={EUROPA} lon={19} lat={47} z={z} g={g} em={de} texto="Hungria" /></>} />
      <Data t={g} em={pq - 0.3} ate={set} linha1="Agosto de 1989" linha2="Uma porteira aberta por horas" />
      <Numero t={g} em={w("cerca de seiscentos alemaes")} ate={set} valor={600} prefixo="~" rotulo="alemães orientais fogem" y={700} />
      <Rotulo t={g} em={set} ate={sem} nome="Setembro: fronteira aberta" sub="Dezenas de milhares fogem por ali" />
      <Grande g={g} em={sem} ate={de + dur + 1} texto="Moscou não manda tanques." y={760} tam={78} />
    </AbsoluteFill>
  );
};

export const G6Baltico: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("quase dois milhoes de pessoas"), pacto = w("a data nao e por acaso");
  return (
    <AbsoluteFill>
      {g < pacto ? <MapaPaises mapa={EUROPA} lon={24.5} lat={57} z={4} cor={(c) => (["EST", "LVA", "LTU"].includes(c) ? "#c8584a" : REPUBLICAS.includes(c) ? VERM_SOV : undefined)}
        filhos={(z) => <><Linha mapa={EUROPA} pontos={[[24.75, 59.44], [25.3, 58.4], [24.1, 56.95], [24.4, 55.9], [25.28, 54.69]]} z={z} k={entre(g, t0, t0 + 4)} cor="#f4d860" larg={12} />
          {[["Tallinn", ...LUGAR.tallinn], ["Riga", ...LUGAR.riga], ["Vilnius", ...LUGAR.vilnius]].map(([n, lo, la], i) => <Pino key={n as string} mapa={EUROPA} lon={lo as number} lat={la as number} z={z} g={g} em={w("a estonia") + i * 0.6} nome={n as string} />)}</>} />
        : <S z={lento(g, pacto, de + dur - pacto)}><CeuU id="bal" topo="#8aa8c4" base="#f0e8d0" /><path d="M-200 700 L2200 700 L2200 1200 L-200 1200Z" fill="#7a9a5a" /><rect x="-200" y="820" width="2400" height="120" fill="#6a6a66" />
          {Array.from({ length: 14 }, (_, i) => <Pessoa1990 key={i} x={-40 + i * 150} y={880} s={0.6} traje={i % 2 ? "vestido" : "casaco"} cor={["#3a5a8a", "#8a6a3a", "#5a3a4a", "#4a6a4a"][i % 4]} cabelo={["#c8a060", "#5a4030", "#3a2a20"][i % 3]} penteado={i % 2 ? "coque" : "curto"} gesto={0.42} bracoEsq={0.42} />)}</S>}
      <Data t={g} em={de + 0.3} ate={pacto} linha1="23 de agosto de 1989" linha2="A Corrente Báltica" />
      <Numero t={g} em={t0} ate={w("formam uma corrente")} valor={2000000} prefixo="~" rotulo="pessoas de mãos dadas" y={720} />
      <Numero t={g} em={w("formam uma corrente")} ate={pacto} valor={675} prefixo="~" sufixo=" km" rotulo="ligando as três capitais" y={720} />
      <Conceito t={g} em={pacto + 1} ate={de + dur + 1} rotulo="1939" titulo="Pacto Stalin–Hitler" texto="50 anos antes, entregou os países bálticos à URSS" />
    </AbsoluteFill>
  );
};

export const G7Sinatra: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill><Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}><Disco x={1400} y={520} r={300} t={g} /></svg>
      <Frase t={g} em={w("doutrina sinatra")} ate={de + dur + 1} texto="Cada um faz do seu jeito." fonte="Porta-voz soviético, outubro de 1989" carimbo="DOUTRINA SINATRA" />
    </AbsoluteFill>
  );
};

export const G8Leipzig: Cena = ({ de, dur }) => {
  const g = useG(de), na = w("nao atira");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><CeuU id="lpz" topo="#0e1424" base="#2a2a40" /><rect x="-200" y="260" width="2400" height="560" fill="#3a3640" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-100 + i * 220} y="320" width="90" height="140" fill="#e8c870" opacity="0.4" />)}<Velas t={g} y={700} n={46} /></S>
      <Data t={g} em={w("em outubro so em leipzig")} ate={de + dur + 1} linha1="Outubro de 1989" linha2="Leipzig, Alemanha Oriental" />
      <Numero t={g} em={w("setenta mil pessoas")} ate={w("a policia esta pronta")} valor={70000} rotulo="pessoas nas ruas" y={300} />
      <Rotulo t={g} em={w("a policia esta pronta")} ate={de + dur + 1} nome="A polícia pronta para atirar" sub="…e não atira" />
      <Grande g={g} em={na} ate={de + dur + 1} texto="Não atira." y={300} tam={96} />
    </AbsoluteFill>
  );
};

const Coletiva: React.FC<{ g: number; zoom?: number }> = ({ g, zoom = 0 }) => (
  <g>
    <rect x="-200" y="-200" width="2400" height="1500" fill="#6a7078" />
    <rect x="360" y="80" width="1200" height="380" fill="#4a5058" />
    <Pessoa1990 x={760} y={1000} s={1.1} traje="terno" cor="#3a3c42" cabelo="#6a5a4a" penteado="entradas" oculos="aro" piscar={pisca(g, 2)} />
    <Pessoa1990 x={960} y={1000} s={1.15} {...v("schabowski")} gesto={0.15 + 0.1 * Math.sin(g * 2)} fala={boca(g)} piscar={pisca(g)} cabeca={zoom * 10} />
    <Pessoa1990 x={1160} y={1000} s={1.1} traje="terno" cor="#3a3c42" cabelo="#9a9690" penteado="calvo" piscar={pisca(g, 3)} />
    <Mesa x={960} y={780} larg={1100} microfones={5} />
  </g>
);

export const G9Coletiva: Cena = ({ de, dur }) => {
  const g = useG(de), z = entre(g, w("um jornalista pergunta"), w("um jornalista pergunta") + 1.5);
  return (
    <AbsoluteFill>
      <S z={1.05 + 1.1 * z} y={330 * z}><Coletiva g={g} zoom={entre(g, w("olha para as folhas"), w("olha para as folhas") + 0.5)} /><Multidao t={g} y={980} n={14} escala={1.3} /></S>
      <Data t={g} em={w("e entao chega a noite") + 0.3} ate={w("um jornalista pergunta")} linha1="9 de novembro de 1989" linha2="Entrevista coletiva ao vivo" />
      <Rotulo t={g} em={w("gunter schabowski")} ate={w("ele recebeu o papel")} nome="Günter Schabowski" sub="Porta-voz da Alemanha Oriental" />
      <Rotulo t={g} em={w("ele recebeu o papel")} ate={w("um jornalista pergunta")} nome="Não leu o papel direito" sub="Novas regras para viajar" lado="dir" />
      <Frase t={g} em={w("quando isso comeca a valer")} ate={w("e responde")} texto="“Quando isso começa a valer?”" fonte="Um jornalista" />
      <Frase t={g} em={w("pelo que eu sei imediatamente")} ate={de + dur + 1} texto="“Pelo que eu sei… imediatamente. Sem demora.”" fonte="Günter Schabowski" />
    </AbsoluteFill>
  );
};

export const G10Erro: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#2a221c" }}>
      <S z={lento(g, de, dur)}><Documento x={640} y={140} titulo="NOVAS REGRAS DE VIAGEM" t={g - de} linhas={12} larg={640} alt={760} /></S>
      <Rotulo t={g} em={w("no dia seguinte com controle")} ate={de + dur + 1} nome="Deveria valer só no dia seguinte" sub="E com controle" />
      <Carimbo g={g} em={w("nao era para ser assim") + 0.3} ate={de + dur + 1} texto="ERRO" x={1240} y={640} tam={100} />
    </AbsoluteFill>
  );
};

export const G11Postos: Cena = ({ de, dur }) => {
  const g = useG(de), n = Math.round(10 + 34 * entre(g, de, de + dur));
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Muro t={g} /><Multidao t={g} y={880} n={n} agita={0.4} /></S>
      <Rotulo t={g} em={w("mas a noticia ja esta")} ate={w("milhares de pessoas correm")} nome="Na televisão" sub="A notícia se espalha" />
      <Rotulo t={g} em={w("milhares de pessoas correm")} ate={de + dur + 1} nome="Milhares nos postos do muro" sub="Os guardas não têm ordens" lado="dir" />
    </AbsoluteFill>
  );
};

export const G12Jager: Cena = ({ de, dur }) => {
  const g = useG(de), abre = w("ele abre a cancela"), escolhas = w("ele tem duas escolhas");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}>
        <CeuU id="bh" topo="#0e1424" base="#2a3048" />
        <rect x="-200" y="860" width="2400" height="400" fill="#2a2a2c" />
        <Guarita x={760} y={880} abre={entre(g, abre, abre + 1.5)} />
        <Pessoa1990 x={600} y={900} s={0.75} {...v("jager")} gesto={g < escolhas ? 0.9 : 0.2} cabeca={g < escolhas ? 8 : 0} piscar={pisca(g)} />
        <Multidao t={g} y={900} n={20} agita={0.9} semente="bh" />
      </S>
      <Rotulo t={g} em={w("no posto da rua bornholmer")} ate={escolhas} nome="Harald Jäger" sub="Oficial do posto da rua Bornholmer" />
      <Frase t={g} em={w("abram o portao")} ate={escolhas} texto="“Abram o portão!”" fonte="A multidão" />
      <ListaG g={g} itens={[[w("atirar ou abrir"), "Atirar"], [w("ou abrir"), "…ou abrir"]]} ate={abre} x={1300} y={260} tam={70} />
      <Data t={g} em={abre - 0.5} ate={de + dur + 1} linha1="Pouco antes da meia-noite" linha2="A cancela sobe" lado="esq" />
    </AbsoluteFill>
  );
};

export const G13Queda: Cena = ({ de, dur }) => {
  const g = useG(de), cai = w("o muro de berlim cai naquela noite");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.02, 1.12)}><Muro t={g} aberto={entre(g, de, cai)} />
        {Array.from({ length: 7 }, (_, i) => <Pessoa1990 key={i} x={160 + i * 260} y={560} s={0.45} traje={i % 2 ? "vestido" : "casaco"} cor={["#3a5a8a", "#8a3a34", "#5a7a3a", "#6a5a42"][i % 4]} cabelo="#5a4030" penteado="curto" gesto={0.6 + 0.4 * Math.sin(g * 5 + i)} bracoEsq={0.5 + 0.4 * Math.sin(g * 4 + i)} />)}
        <Multidao t={g} y={880} n={40} agita={1.2} />
      </S>
      <ListaG g={g} itens={[[w("estranhos se abracam"), "Estranhos se abraçam"], [w("sobem no muro"), "Sobem no muro"], [w("trazem martelos"), "Martelos no concreto"]]} ate={cai} x={100} y={100} tam={52} />
      <Grande g={g} em={cai} ate={w("por um erro numa entrevista")} texto="Não por uma explosão." y={140} tam={78} />
      <Grande g={g} em={w("por um erro numa entrevista")} ate={de + dur + 1} texto="Por um erro numa entrevista." y={140} tam={78} />
    </AbsoluteFill>
  );
};

export const G14Domino: Cena = ({ de, dur }) => {
  const g = useG(de), hv = w("o dramaturgo vaclav havel");
  const livre = { POL: de - 5, HUN: de - 5, DDR: de, BGR: w("da bulgaria"), TCH: w("na tchecoslovaquia uma passeata") + 2 };
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={20} lat={47} z={1.75} cor={(c) => corPacto(c, livre, g)}
        filhos={(z) => <><Pino mapa={EUROPA} lon={23.32} lat={42.7} z={z} g={g} em={w("da bulgaria")} nome="Bulgária" sub="10 de novembro" />
          <Pino mapa={EUROPA} lon={14.42} lat={50.08} z={z} g={g} em={w("na tchecoslovaquia uma passeata")} nome="Praga" sub="17 de novembro" lado={-1} /></>} />
      <svg width={W} height={H} style={{ position: "absolute" }}><Retrato x={1560} y={360} s={0.75} pessoa={v("havel")} nome="Václav Havel" anos="Presidente em dezembro de 1989" k={entre(g, hv, hv + 0.6)} /></svg>
      <Grande g={g} em={de + 0.2} ate={w("da bulgaria")} texto="Efeito dominó" y={760} tam={84} />
      <Conceito t={g} em={w("por isso chamam")} ate={de + dur + 1} titulo="Revolução de Veludo" texto="Sem uma morte" topo={720} />
    </AbsoluteFill>
  );
};

export const G15Ceausescu: Cena = ({ de, dur }) => {
  const g = useG(de), casa = w("em casa falta comida");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Escritorio t={g} tom="#3a2e2a" bandeira="urss" /><Pessoa1990 x={960} y={1060} s={1.35} {...v("ceausescu")} piscar={pisca(g)} respira={g * 0.3} /></S>
      <Rotulo t={g} em={w("nicolae ceausescu")} ate={de + dur + 1} nome="Nicolae Ceaușescu" sub="Há quase 25 anos no poder" />
      <ListaG g={g} itens={[[w("falta comida"), "Falta comida"], [w("falta aquecimento"), "Falta aquecimento"], [w("a luz e cortada"), "Luz cortada à noite"]]} ate={w("enquanto isso ele constroi")} x={100} y={100} tam={54} />
      <Conceito t={g} em={w("enquanto isso ele constroi")} ate={w("e a policia secreta")} rotulo="BUCARESTE" titulo="O palácio" texto="Um dos maiores do mundo, construído na fome" lado="dir" />
      <Conceito t={g} em={w("a securitate")} ate={de + dur + 1} rotulo="POLÍCIA SECRETA" titulo="Securitate" texto="Vigia todo mundo" lado="dir" />
    </AbsoluteFill>
  );
};

export const G16Timisoara: Cena = ({ de, dur }) => {
  const g = useG(de), at = w("os soldados atiram");
  return (
    <AbsoluteFill>
      {g < at - 1 ? <MapaPaises mapa={EUROPA} lon={24} lat={45.8} z={3.6} cor={(c) => corPacto(c, {}, g)} filhos={(z) => <Pino mapa={EUROPA} lon={21.23} lat={45.75} z={z} g={g} em={de + 0.4} nome="Timișoara" sub="16 de dezembro de 1989" />} />
        : <S z={lento(g, at - 1, de + dur - at + 1)}><CeuU id="tm" topo="#0e1424" base="#2a2a40" /><rect x="-200" y="240" width="2400" height="600" fill="#4a4248" /><Velas t={g} y={720} n={40} semente="tm" /></S>}
      <Rotulo t={g} em={w("um pastor protestante")} ate={at} nome="László Tőkés" sub="Pastor que criticava o regime" />
      <Rotulo t={g} em={w("os fieis fazem")} ate={at} nome="Cordão humano" sub="Em volta da casa do pastor" lado="dir" />
      <Grande g={g} em={at} ate={de + dur + 1} texto="Os soldados atiram" y={300} tam={84} />
    </AbsoluteFill>
  );
};

export const G17Sacada: Cena = ({ de, dur }) => {
  const g = useG(de), vaia = w("a multidao comeca a vaiar"), corta = w("a transmissao e cortada");
  const close = entre(g, w("o pais inteiro ve"), w("o pais inteiro ve") + 1);
  return (
    <AbsoluteFill style={{ background: "#1a1410" }}>
      <S z={lento(g, de, dur)}>
        <TV x={480} y={160} s={1} t={g} chiado={g > corta ? 0.8 : 0.04}>
          {g < corta && <g transform={`translate(${480 - 480 * (1 + 1.4 * close)} ${310 - 310 * (1 + 1.4 * close) - 200 * close}) scale(${0.5 * (1 + 1.4 * close)})`}>
            <Sacada t={g} /><Pessoa1990 x={960} y={760} s={0.5} {...v("ceausescu")} gesto={g > w("ele levanta a mao") ? 0.8 : 0.4} fala={boca(g, g < vaia + 2)} cabeca={g > vaia ? -6 : 0} piscar={0} /><Multidao t={g} y={860} n={34} agita={g > vaia ? 1 : 0.2} />
          </g>}
        </TV>
      </S>
      <Data t={g} em={de + 0.3} ate={vaia} linha1="21 de dezembro de 1989" linha2="Bucareste, ao vivo" />
      <Grande g={g} em={vaia} ate={corta} texto="Vaias" y={860} tam={90} />
      <Carimbo g={g} em={corta} ate={de + dur + 1} texto="TRANSMISSÃO CORTADA" x={560} y={860} tam={56} />
    </AbsoluteFill>
  );
};

export const G18Fuga: Cena = ({ de, dur }) => {
  const g = useG(de), heli = w("fogem de helicoptero"), cap = w("sao capturados horas depois");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Sacada t={g} /><Helicoptero x={960 + 900 * entre(g, heli + 1, cap)} y={60 - 300 * entre(g, heli + 1, cap)} s={0.9} t={g} /><Multidao t={g} y={860} n={34} agita={0.8} bandeiras={6} /></S>
      <Rotulo t={g} em={w("o exercito muda de lado")} ate={heli} nome="O exército muda de lado" sub="22 de dezembro de 1989" />
      <Rotulo t={g} em={heli} ate={de + dur + 1} nome="Fuga de helicóptero" sub="Do teto da sede do partido" lado="dir" />
      <Grande g={g} em={cap} ate={de + dur + 1} texto="Capturados" y={140} tam={84} />
    </AbsoluteFill>
  );
};

export const G19Natal: Cena = ({ de, dur }) => {
  const g = useG(de), mil = w("a revolucao romena deixa");
  return (
    <AbsoluteFill><Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}><Retrato x={1380} y={520} s={0.8} pessoa={v("ceausescu")} luto={entre(g, w("eles sao fuzilados"), w("eles sao fuzilados") + 0.8)} nome="Nicolae" /><Retrato x={1700} y={540} s={0.7} pessoa={v("elena")} luto={entre(g, w("eles sao fuzilados"), w("eles sao fuzilados") + 0.8)} nome="Elena" /></svg>
      <Data t={g} em={de + 0.2} ate={de + dur + 1} linha1="25 de dezembro de 1989" linha2="Natal" lado="esq" />
      <Numero t={g} em={w("o julgamento dura")} ate={w("eles sao fuzilados")} valor={1} prefixo="~" sufixo=" hora" rotulo="de julgamento" x={560} y={340} />
      <Numero t={g} em={w("eles sao fuzilados")} ate={mil} valor={25} sufixo="/12" rotulo="fuzilados no mesmo dia" x={560} y={340} />
      <Numero t={g} em={mil} ate={de + dur + 1} valor={1000} prefixo="+ de " rotulo="mortos na revolução romena" x={560} y={340} />
      <Rotulo t={g} em={w("e a unica do bloco")} ate={de + dur + 1} nome="A única em sangue" sub="De todo o bloco soviético" />
    </AbsoluteFill>
  );
};

export const G20Balanco: Cena = ({ de, dur }) => {
  const g = useG(de), doze = w("em doze meses");
  const livre: Record<string, number> = { POL: doze, HUN: doze + 0.3, DDR: doze + 0.6, TCH: doze + 0.9, BGR: doze + 1.2, ROU: doze + 1.5 };
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={22} lat={49.5} z={1.9} cor={(c) => corPacto(c, livre, g)} />
      <Data t={g} em={de + 0.2} ate={doze} linha1="Janeiro de 1989" linha2="Todos comunistas e leais a Moscou" />
      <Grande g={g} em={doze + 0.5} ate={de + dur + 1} texto="12 meses depois: nenhum" y={800} tam={80} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 7 ─────────────
export const H1Cap7: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SETE" titulo="A casa racha por dentro" fundo={<Kremlin t={g} />} />; };

export const H2Lituania: Cena = ({ de, dur }) => {
  const g = useG(de), dec = w("a lituania declara independencia"), corta = w("mas corta o petroleo");
  const [lon, lat, z] = chave(g, [[de, 50, 56, 1.3], [dec, 24, 55.3, 6]]);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={lon} lat={lat} z={z} cor={(c) => (c === "LTU" ? mistura(VERM_SOV, "#e8c860", entre(g, dec, dec + 1)) : REPUBLICAS.includes(c) ? VERM_SOV : undefined)}
        filhos={(zz) => <Pino mapa={URSS} lon={25.28} lat={54.69} z={zz} g={g} em={dec} nome="Vilnius" />} />
      <Frase t={g} em={w("se a polonia pode sair")} ate={dec - 0.5} texto="Se a Polônia pode sair, por que a Lituânia não pode?" />
      <Data t={g} em={dec - 0.3} ate={de + dur + 1} linha1="11 de março de 1990" linha2="A Lituânia declara independência" />
      <ListaG g={g} itens={[[corta, "Sem petróleo"], [w("e o gas"), "Sem gás"], [w("andam de bicicleta"), "De bicicleta, por meses"]]} ate={de + dur + 1} x={100} y={560} tam={56} />
    </AbsoluteFill>
  );
};

export const H3Caucaso: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={45} lat={41} z={6} cor={(c) => (["ARM", "AZE", "GEO"].includes(c) ? "#c8584a" : REPUBLICAS.includes(c) ? VERM_SOV : undefined)}
        filhos={(z) => <><Pino mapa={URSS} lon={46.75} lat={39.82} z={z} g={g} em={w("nagorno karabakh")} nome="Nagorno-Karabakh" sub="Armênios × azerbaijanos" />
          <Pino mapa={URSS} lon={44.79} lat={41.72} z={z} g={g} em={w("em tbilisi")} nome="Tbilisi" sub="9 de abril de 1989" lado={-1} /></>} />
      <Numero t={g} em={w("vinte e uma pessoas morreram")} ate={de + dur + 1} valor={21} rotulo="mortos em Tbilisi" y={720} />
      <Rotulo t={g} em={w("com pas e gas")} ate={de + dur + 1} nome="Pás e gás" sub="Contra uma manifestação" />
    </AbsoluteFill>
  );
};

export const H4Yeltsin: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Escritorio t={g} bandeira="russia" tom="#3a4048" /><Pessoa1990 x={760} y={1080} s={1.4} {...v("yeltsin")} piscar={pisca(g)} respira={g * 0.3} gesto={0.15} /></S>
      <Rotulo t={g} em={w("o nome dele e boris")} ate={de + dur + 1} nome="Boris Yeltsin" sub="O rival de Gorbachev" lado="dir" />
      <ListaG g={g} itens={[[w("ex chefe do partido"), "Ex-chefe do Partido em Moscou"], [w("grande barulhento"), "Grande, barulhento, popular"], [w("por criticar as reformas"), "Achava as reformas lentas"], [w("como lider do parlamento"), "Volta como líder do parlamento russo"]]} ate={de + dur + 1} x={1080} y={140} tam={44} />
    </AbsoluteFill>
  );
};

export const H5Congresso: Cena = ({ de, dur }) => {
  const g = useG(de), sai = w("levanta e atravessa");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Congresso t={g} /><Pessoa1990 x={200 + 1300 * entre(g, sai, de + dur)} y={760} s={0.9} {...v("yeltsin")} anda={g > sai ? g * 0.8 : 0} piscar={pisca(g)} /></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Julho de 1990" linha2="Congresso do Partido Comunista" />
      <Grande g={g} em={w("yeltsin anuncia que esta saindo")} ate={sai} texto="“Estou saindo do partido.”" y={880} tam={70} />
      <Rotulo t={g} em={sai} ate={de + dur + 1} nome="Ao vivo" sub="Atravessa o salão na frente de todos" />
    </AbsoluteFill>
  );
};

export const H6Cupons: Cena = ({ de, dur }) => {
  const g = useG(de), cup = w("cupons de racionamento");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.1, 1.25)}><Loja t={g} vazia /></S>
      <Rotulo t={g} em={w("o plano antigo")} ate={cup} nome="O plano antigo já não funciona" sub="E o novo ainda não começou" />
      <svg width={W} height={H} style={{ position: "absolute" }}>{["КАРНЕ", "САХАР", "ВОДКА"].map((it, i) => <Cupom key={it} x={560 + i * 400} y={300} rot={-6 + i * 6} item={["Carne", "Açúcar", "Vodca"][i]} k={entre(g, cup - 0.5 + i * 0.3, cup + i * 0.3)} s={1.1} />)}</svg>
    </AbsoluteFill>
  );
};

export const H7Nobel: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Escritorio t={g} /><Pessoa1990 x={960} y={1060} s={1.35} {...v("gorbachev")} piscar={pisca(g)} respira={g * 0.3} /><circle cx={960} cy={500} r={34 * entre(g, de + 0.5, de + 1.2)} fill="#d9b45a" stroke="#a8842a" strokeWidth="4" /></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Outubro de 1990" linha2="Prêmio Nobel da Paz" />
      <Rotulo t={g} em={w("no ocidente ele e um heroi")} ate={de + dur + 1} nome="No Ocidente: herói" sub="Acabou com a Guerra Fria" />
      <Rotulo t={g} em={w("em casa e cada vez")} ate={de + dur + 1} nome="Em casa: odiado" sub="Por conservadores e reformistas" lado="dir" />
    </AbsoluteFill>
  );
};

export const H8Shevardnadze: Cena = ({ de, dur }) => {
  const g = useG(de), she = w("eduard shevardnadze");
  return (
    <AbsoluteFill>
      {g < she ? <S z={lento(g, de, she - de)}><rect x="-200" y="-200" width="2400" height="1500" fill="#3a3430" /><Politburo x={960} y={980} n={7} s={0.85} t={g} /></S>
        : <S z={lento(g, she, de + dur - she)}><Congresso t={g} /><rect x="760" y="560" width="400" height="300" fill="#6a3a30" /><Pessoa1990 x={960} y={600} s={0.85} {...v("shevardnadze")} fala={boca(g)} gesto={0.3} piscar={pisca(g)} /></S>}
      <Rotulo t={g} em={w("da uma guinada")} ate={she} nome="Guinada para a linha-dura" sub="Conservadores no governo, na polícia e no exército" />
      <Rotulo t={g} em={she} ate={de + dur + 1} nome="Eduard Shevardnadze" sub="Ministro das Relações Exteriores · renuncia" />
      <Frase t={g} em={w("uma ditadura esta chegando")} ate={de + dur + 1} texto="“Uma ditadura está chegando.”" fonte="Dezembro de 1990" />
    </AbsoluteFill>
  );
};

export const H9Vilnius: Cena = ({ de, dur }) => {
  const g = useG(de), deb = w("gorbachev diz que nao deu a ordem");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><CeuU id="vln" topo="#0a0e1a" base="#22263a" neve={60} t={g} /><TorreTV x={1200} y={860} /><rect x="-200" y="860" width="2400" height="400" fill="#e8e8ee" />
        <Tanque x={600} y={930} s={0.8} t={g} /><Velas t={g} y={860} n={26} semente="vn" /></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Janeiro de 1991" linha2="Torre de TV de Vilnius" />
      <Numero t={g} em={w("catorze civis morrem")} ate={deb} valor={14} rotulo="civis mortos" y={260} />
      <Rotulo t={g} em={w("tentando proteger o predio")} ate={de + dur + 1} nome="Desarmados" sub="Protegendo o prédio com o corpo" />
      <Carimbo g={g} em={w("ate hoje isso e discutido")} ate={de + dur + 1} texto="EM DEBATE" x={1280} y={300} />
      <Frase t={g} em={deb} ate={de + dur + 1} texto="Gorbachev diz que não deu a ordem" />
    </AbsoluteFill>
  );
};

export const H10Referendo: Cena = ({ de, dur }) => {
  const g = useG(de), boi = w("seis republicas boicotam"), vt = w("oitenta por cento das pessoas");
  const boic = ["LTU", "LVA", "EST", "GEO", "ARM", "MDA"];
  return (
    <AbsoluteFill>
      {g < boi ? <S z={lento(g, de, boi - de)}><rect x="-200" y="-200" width="2400" height="1500" fill="#3a3430" /><Urna x={960} y={860} s={1.4} k={entre(g, de + 1, de + 3)} /></S>
        : <MapaPaises mapa={URSS} lon={60} lat={52} z={1.6} cor={(c) => (boic.includes(c) ? mistura(VERM_SOV, "#5a5450", entre(g, boi, boi + 1)) : REPUBLICAS.includes(c) ? VERM_SOV : undefined)} />}
      <Data t={g} em={de + 0.3} ate={boi} linha1="17 de março de 1991" linha2="O referendo da União" />
      <Frase t={g} em={w("a pergunta e se")} ate={boi} texto="Manter a URSS como uma federação renovada, de repúblicas iguais?" tam={50} />
      <Rotulo t={g} em={boi} ate={vt} nome="Seis repúblicas boicotam" sub="Bálticos, Geórgia, Armênia e Moldávia" />
      <svg width={W} height={H} style={{ position: "absolute" }}><rect x="1080" y="560" width="760" height="300" rx="10" fill="#1a1410" opacity={0.7 * vis(g, vt, de + dur + 1)} /></svg>
      {g > vt && <div style={{ position: "absolute", left: 1120, top: 600, opacity: vis(g, vt, de + dur + 1) }}><svg width={700} height={260}><BarraS y={60} valor={0.8} k={entre(g, vt, vt + 1.2)} rotulo="Foram votar" /><BarraS y={190} valor={0.76} k={entre(g, w("dizem sim"), w("dizem sim") + 1.2)} rotulo="Disseram SIM" cor="#d9b45a" /></svg></div>}
      <Grande g={g} em={w("a maioria dos sovieticos")} ate={de + dur + 1} texto="A maioria queria continuar junta" y={140} tam={70} />
    </AbsoluteFill>
  );
};
const BarraS: React.FC<{ y: number; valor: number; k: number; rotulo: string; cor?: string }> = ({ y, valor, k, rotulo, cor = VERM_SOV }) => (
  <g fontFamily={SERIF}>
    <text x="0" y={y - 14} fontSize="34" fontWeight={700} fill="#f4ecda">{rotulo}</text>
    <rect x="0" y={y} width="540" height="50" rx="8" fill="#ffffff22" />
    <rect x="0" y={y} width={540 * valor * k} height="50" rx="8" fill={cor} />
    <text x={540 * valor * k + 14} y={y + 38} fontSize="38" fontWeight={700} fill="#f4ecda">{Math.round(valor * 100 * k)}%</text>
  </g>
);

export const H11Eleicao: Cena = ({ de, dur }) => {
  const g = useG(de), dois = w("agora ha dois presidentes");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}>
        <Escritorio t={g} bandeira="russia" tom="#3a4048" />
        <Pessoa1990 x={g < dois ? 960 : 1320} y={1060} s={1.3} {...v("yeltsin")} piscar={pisca(g)} gesto={g < dois ? 0.6 : 0.1} />
        {g > dois && <Pessoa1990 x={600} y={1060} s={1.3} {...v("gorbachev")} piscar={pisca(g, 1)} />}
      </S>
      <Data t={g} em={de + 0.3} ate={dois} linha1="12 de junho de 1991" linha2="1ª eleição direta para presidente da Rússia" />
      <Numero t={g} em={w("cinquenta e sete por cento")} ate={dois} valor={57} sufixo="%" rotulo="Yeltsin, eleito presidente" x={500} y={300} />
      <Rotulo t={g} em={w("gorbachev da uniao")} ate={de + dur + 1} nome="Gorbachev" sub="URSS · nunca eleito pelo povo" />
      <Rotulo t={g} em={w("e yeltsin da russia")} ate={de + dur + 1} nome="Yeltsin" sub="Rússia · eleito" lado="dir" />
    </AbsoluteFill>
  );
};

export const H12Tratado: Cena = ({ de, dur }) => {
  const g = useG(de), nunca = w("ela nunca acontece");
  return (
    <AbsoluteFill style={{ background: "#2a221c" }}>
      <S z={lento(g, de, dur)}><Documento x={640} y={140} titulo="NOVO TRATADO DA UNIÃO" t={g - de} linhas={12} larg={640} alt={760} /></S>
      <Rotulo t={g} em={w("daria muito mais poder")} ate={de + dur + 1} nome="Mais poder às repúblicas" sub="O plano de Gorbachev" />
      <Data t={g} em={w("marcada para vinte de agosto")} ate={de + dur + 1} linha1="Assinatura: 20 de agosto de 1991" />
      <Carimbo g={g} em={nunca} ate={de + dur + 1} texto="NUNCA ASSINADO" x={1160} y={640} tam={64} />
      <Escuro k={0.5 * entre(g, nunca + 0.5, de + dur)} />
    </AbsoluteFill>
  );
};
