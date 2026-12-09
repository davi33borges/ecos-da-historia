// Abertura, capítulo 1 (O império vermelho) e capítulo 2 (O enterro dos velhos).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { w, wf } from "./tempo";
import { Cena, useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, MapaPaises, NomeMapa, Pino, Linha, URSS, EUROPA, REPUBLICAS, PACTO, NOMES_REP, VERM_SOV, LUGAR, mistura, SERIF, DOURADO, VERMELHO, TINTA } from "./base";
import { Kremlin, TV, Escritorio, Mesa, Muro, Multidao, CeuU, Bandeira, Tanque, Documento, Neve } from "./cenarios";
import { Fabrica, Campo, Espaco, Hospital, Cama, Retrato, Maleta, Politburo, Caixao, Mausoleu } from "./objetos";
import { Pessoa1990 } from "./Pessoa1990";
import { ELENCO_URSS as E } from "./elenco";

const v = (id: keyof typeof E) => E[id].visual;
const boca = (g: number, ativo = true) => (ativo ? Math.max(0, Math.sin(g * 11) * 0.5 + Math.sin(g * 7.3) * 0.4) : 0);
const S: React.FC<{ z?: number; x?: number; y?: number; children: React.ReactNode }> = (p) => <Camera z={p.z} x={p.x} y={p.y}>{p.children}</Camera>;
const rep = (g: number, em: number, cor = VERM_SOV) => (c: string) => (REPUBLICAS.includes(c) ? mistura("#dccba6", cor, entre(g, em, em + 1)) : undefined);

// ───────────── ABERTURA ─────────────
export const A1Moscou: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de, de + dur);
  return (
    <AbsoluteFill>
      <S z={1.18 - 0.1 * k} y={-40 + 40 * k}><Kremlin t={g} /></S>
      <Data t={g} em={de + 0.4} ate={de + dur + 1} linha1="25 de dezembro de 1991" linha2="Moscou" />
      <Rotulo t={g} em={w("e natal no ocidente")} ate={de + dur + 1} nome="Natal no Ocidente" sub="Em Moscou, só mais um dia de inverno" />
    </AbsoluteFill>
  );
};

/** Gorbachev na mesa, visto numa TV. */
const Discurso: React.FC<{ g: number; falando?: boolean; assina?: number }> = ({ g, falando = true, assina = 0 }) => (
  <g>
    <Escritorio t={g} tom="#34423e" />
    <Pessoa1990 x={480} y={1060} s={1.45} {...v("gorbachev")} fala={boca(g, falando)} piscar={pisca(g)} respira={g * 0.3} gesto={assina ? 0.15 : 0.05 + 0.05 * Math.sin(g)} />
    <Mesa x={480} y={820} larg={760} />
    {assina > 0 && <path d={`M440 808 q20 ${-8 * assina} ${60 * assina} 0`} stroke="#1a1a3a" strokeWidth="4" fill="none" />}
  </g>
);

export const A2TVs: Cena = ({ de, dur }) => {
  const g = useG(de);
  const n = Math.floor(1 + 5 * entre(g, de + 0.4, de + 3.5));
  return (
    <AbsoluteFill style={{ background: "#1a1410" }}>
      <S z={1.02 + 0.04 * entre(g, de, de + dur)}>
        {Array.from({ length: 6 }, (_, i) => i < n && (
          <TV key={i} x={110 + (i % 3) * 590} y={120 + Math.floor(i / 3) * 470} s={0.42} t={g}><g transform="scale(0.5)"><Discurso g={g + i * 0.3} /></g></TV>
        ))}
      </S>
      <Grande g={g} em={w("as sete da noite")} ate={de + dur + 1} texto="19h00" sub="Todas as televisões do país" y={460} tam={120} />
    </AbsoluteFill>
  );
};

export const A3Gorbachev: Cena = ({ de, dur }) => {
  const g = useG(de), close = entre(g, w("marca de nascenca"), w("marca de nascenca") + 1.2);
  return (
    <AbsoluteFill>
      <S z={1 + 1.6 * close} x={480 * close} y={230 * close}><Discurso g={g} falando={false} /></S>
      <Rotulo t={g} em={w("o nome dele e")} ate={de + dur + 1} nome="Mikhail Gorbachev" sub="Presidente da União Soviética" lado="dir" />
      <Frase t={g} em={w("para avisar que vai embora")} ate={de + dur + 1} texto="“Vou embora.”" tam={56} />
    </AbsoluteFill>
  );
};

export const A4Assina: Cena = ({ de, dur }) => {
  const g = useG(de), ass = entre(g, w("assina um papel"), w("assina um papel") + 1.5), mal = entre(g, w("o controle das armas"), w("o controle das armas") + 2);
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.05 * entre(g, de, de + dur)}><Discurso g={g} falando={g < w("depois assina")} assina={ass} />
        <g opacity={mal}><Maleta x={1100 + 500 * mal} y={760} s={1.3} /></g>
      </S>
      <Numero t={g} em={w("pouco mais de dez minutos")} ate={w("assina um papel")} valor={10} rotulo="minutos de discurso" prefixo="~" x={1400} y={300} tam={130} />
      <Conceito t={g} em={w("o controle das armas")} ate={de + dur + 1} rotulo="O PODER" titulo="A maleta nuclear" texto="Passa de Gorbachev para Boris Yeltsin" lado="dir" />
    </AbsoluteFill>
  );
};

export const A5Bandeira: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("desce do mastro"), troca = w("no lugar dela");
  const desce = entre(g, t0 - 0.5, troca) * 240, sobe = 240 - entre(g, troca + 0.3, troca + 3) * 240;
  return (
    <AbsoluteFill>
      <S z={1.6 - 0.3 * entre(g, de, de + dur)} x={-280} y={380}><Kremlin t={g} bandeira={g < troca + 0.2 ? "urss" : "russia"} desce={g < troca + 0.2 ? desce : sobe} /></S>
      <Rotulo t={g} em={w("uma bandeira vermelha")} ate={troca} nome="A foice e o martelo" sub="Pela última vez" />
      <Rotulo t={g} em={troca + 0.5} ate={de + dur + 1} nome="Branca, azul e vermelha" sub="A bandeira da Rússia" lado="dir" />
    </AbsoluteFill>
  );
};

export const A6SemGuerra: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.3} x={-280} y={380}><Kremlin t={g} bandeira="russia" /></S>
      <Escuro k={0.55} />
      <ListaG g={g} itens={[[w("nao houve guerra"), "Sem guerra"], [w("nenhum exercito estrangeiro"), "Sem invasão"], [w("nenhum tiro foi disparado"), "Nenhum tiro"]]} ate={de + dur + 1} x={160} y={340} tam={72} />
    </AbsoluteFill>
  );
};

export const A7Desaparece: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("o maior pais do mundo"), some = entre(g, w("deixou de existir"), w("deixou de existir") + 2.2);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={95} lat={55} z={1 + 0.08 * entre(g, de, de + dur)} cor={(c) => (REPUBLICAS.includes(c) ? mistura(VERM_SOV, "#dccba6", some) : undefined)}
        filhos={(z) => <NomeMapa mapa={URSS} lon={92} lat={62} z={z} g={g} em={t0} ate={w("deixou de existir") + 1.5} texto="O maior país do mundo" tam={50} />} />
      <Numero t={g} em={t0 + 0.5} ate={w("deixou de existir")} valor={22400000} rotulo="km² · um sexto das terras do planeta" x={960} y={760} tam={100} />
    </AbsoluteFill>
  );
};

export const A8Titulo: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de + 0.3, de + 1.6), racha = entre(g, de + 2.2, de + 3.4);
  return (
    <AbsoluteFill style={{ background: "#120c0a" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={k}>
          <Bandeira x={600} y={150} t={g} larg={720} alt={440} />
          <path d={`M980 150 L${960 - 30 * racha} 300 L${1000 + 20 * racha} 420 L${950 - 20 * racha} 590`} stroke="#120c0a" strokeWidth={14 * racha} fill="none" strokeLinejoin="bevel" />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 640, width: W, textAlign: "center", fontFamily: SERIF, opacity: k }}>
        <div style={{ fontSize: 34, letterSpacing: 16, color: DOURADO, fontWeight: 700 }}>A HISTÓRIA COMPLETA</div>
        <div style={{ fontSize: 112, fontWeight: 700, color: "#f4ecda", lineHeight: 1.05, marginTop: 10 }}>A queda da União Soviética</div>
      </div>
    </AbsoluteFill>
  );
};

export const A9Superpotencia: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.05 * entre(g, de, de + dur)}><Espaco t={g} sputnik={entre(g, w("primeiro pais a mandar"), w("primeiro pais a mandar") + 1)} /></S>
      <Numero t={g} em={w("por quase setenta anos")} ate={w("tinha armas nucleares")} valor={69} rotulo="anos de União Soviética" y={300} />
      <ListaG g={g} itens={[[w("armas nucleares"), "Armas nucleares para destruir o mundo"], [w("o maior exercito"), "O maior exército da Terra"], [w("primeiro pais a mandar"), "O primeiro homem no espaço"]]} ate={de + dur + 1} x={120} y={160} tam={54} />
    </AbsoluteFill>
  );
};

export const A10Sete: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de + 0.3, de + 2.5);
  return (
    <AbsoluteFill><Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <path d={`M300 540 L${300 + 1320 * k} 540`} stroke={VERM_SOV} strokeWidth="16" strokeLinecap="round" />
        {[1985, 1986, 1987, 1988, 1989, 1990, 1991].map((a, i) => <g key={a} opacity={entre(g, de + 0.3 + i * 0.3, de + 0.6 + i * 0.3)}><circle cx={300 + i * 220} cy="540" r="16" fill={DOURADO} /><text x={300 + i * 220} y="610" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="44" fill="#f4ecda">{a}</text></g>)}
      </svg>
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="Menos de sete anos" y={300} tam={88} />
    </AbsoluteFill>
  );
};

export const A11Pergunta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={80} lat={52} z={1.25 + 0.1 * entre(g, de, de + dur)} cor={(c) => (REPUBLICAS.includes(c) ? "#8a2a24" : "#4a4238")} terra="#4a4238" mar="#1a2228" />
      <Escuro k={0.35} />
      <Frase t={g} em={w("o que matou a uniao")} ate={de + dur + 1} texto="O que matou a União Soviética?" centro tam={88} />
      <Rotulo t={g} em={w("do comeco ao fim")} ate={w("o que matou a uniao")} nome="Do começo ao fim" sub="Na ordem em que tudo aconteceu" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 1 ─────────────
export const Cap: React.FC<{ de: number; dur: number; numero: string; titulo: string; fundo: React.ReactNode }> = ({ de, dur, numero, titulo, fundo }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.04 + 0.06 * entre(g, de, de + dur)}>{fundo}</S>
      <Escuro k={0.6} />
      <TituloCapitulo t={g - de} numero={numero} titulo={titulo} ate={dur - 0.2} />
    </AbsoluteFill>
  );
};
export const B1Cap1: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="UM" titulo="O império vermelho" fundo={<Kremlin t={g} />} />; };

export const B2Tamanho: Cena = ({ de, dur }) => {
  const g = useG(de);
  const [lon, lat, z] = chave(g, [[de, 37.6, 55.7, 4], [de + dur, 92, 56, 1]]);
  return <AbsoluteFill><MapaPaises mapa={URSS} lon={lon} lat={lat} z={z} cor={rep(g, de)} filhos={(zz) => <Pino mapa={URSS} lon={37.62} lat={55.75} z={zz} g={g} em={de + 0.3} nome="Moscou" />} /></AbsoluteFill>;
};

export const B3Revolucao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.04 + 0.06 * entre(g, de, de + dur)} x={-30 * entre(g, de, de + dur)}>
        <CeuU id="ceu17" topo="#5a5a64" base="#c8b8a0" />
        <rect x="-200" y="200" width="2400" height="600" fill="#b8a080" /><rect x="-200" y="200" width="2400" height="40" fill="#8a7458" />
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-100 + i * 220} y="280" width="90" height="160" fill="#5a5a60" />)}
        <Multidao t={g} y={760} n={36} agita={0.6} bandeiras={8} vermelhas />
      </S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1917" linha2="Petrogrado, Rússia" />
      <Rotulo t={g} em={w("o czar da russia e derrubado")} ate={w("meses depois")} nome="O czar cai" sub="No meio da Primeira Guerra Mundial" />
      <Rotulo t={g} em={w("os bolcheviques")} ate={de + dur + 1} nome="Os bolcheviques" sub="Revolucionários comunistas" />
    </AbsoluteFill>
  );
};

export const B4Lenin: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.1 + 0.08 * entre(g, de, de + dur)} y={60}>
        <CeuU id="ceuLen" topo="#6a6a74" base="#d0c0a4" />
        <Multidao t={g} y={880} n={30} agita={0.4} bandeiras={6} vermelhas />
        <rect x="760" y="640" width="400" height="300" fill="#5a2a22" />
        <Pessoa1990 x={960} y={660} s={0.9} {...v("lenin")} gesto={0.6 + 0.2 * Math.sin(g * 2)} fala={boca(g)} piscar={pisca(g)} />
      </S>
      <Rotulo t={g} em={w("liderados por vladimir lenin")} ate={de + dur + 1} nome="Vladimir Lênin" sub="Líder dos bolcheviques" />
    </AbsoluteFill>
  );
};

export const B5Promessa: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.03 + 0.05 * entre(g, de, de + dur)}><Fabrica t={g} tom="dia" /></S>
      <Escuro k={0.35} />
      <Grande g={g} em={w("acabar com ricos e pobres")} ate={w("as fabricas as terras")} texto="Acabar com ricos e pobres" y={420} />
      <ListaG g={g} itens={[[w("as fabricas"), "As fábricas"], [w("as terras"), "As terras"], [w("e os bancos"), "Os bancos"], [w("passam a ser do estado"), "…tudo do Estado"]]} ate={de + dur + 1} x={140} y={300} tam={64} />
      <Conceito t={g} em={w("em tese e de todos")} ate={de + dur + 1} titulo="Comunismo" texto="Os meios de produção nas mãos do Estado, que seria de todos" lado="dir" />
    </AbsoluteFill>
  );
};

export const B6Fundacao: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("trinta de dezembro");
  const fund = REPUBLICAS.filter((c) => !["EST", "LVA", "LTU", "MDA"].includes(c));
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={70} lat={55} z={1.15 + 0.1 * entre(g, de, de + dur)} cor={(c) => (fund.includes(c) ? mistura("#dccba6", VERM_SOV, entre(g, t0 + fund.indexOf(c) * 0.3, t0 + 1 + fund.indexOf(c) * 0.3)) : undefined)} />
      <Data t={g} em={w("trinta de dezembro")} ate={de + dur + 1} linha1="30 de dezembro de 1922" linha2="Nasce a URSS" />
      <Conceito t={g} em={w("a uniao das republicas")} ate={de + dur + 1} rotulo="O NOME" titulo="URSS" texto="União das Repúblicas Socialistas Soviéticas" topo={620} />
    </AbsoluteFill>
  );
};

export const B7Stalin: Cena = ({ de, dur }) => {
  const g = useG(de), medo = entre(g, w("e a promessa vira medo"), w("e a promessa vira medo") + 1.5);
  return (
    <AbsoluteFill>
      <S z={1.1 + 0.25 * medo} y={120 * medo}>
        <Escritorio t={g} tom={mistura("#4a4a3c", "#1a1814", medo)} />
        <Pessoa1990 x={960} y={1040} s={1.3} {...v("stalin")} piscar={pisca(g)} respira={g * 0.3} cabeca={-4 * medo} />
      </S>
      <Data t={g} em={w("quando lenin morre")} ate={w("quem assume")} linha1="1924" linha2="Morre Lênin" />
      <Rotulo t={g} em={w("josef stalin")} ate={de + dur + 1} nome="Josef Stalin" sub="No poder de 1924 a 1953" />
    </AbsoluteFill>
  );
};

export const B8Coletiva: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.04 + 0.05 * entre(g, de, de + dur)} x={-40 * entre(g, de, de + dur)}>
        <Campo t={g} />
        {Array.from({ length: 5 }, (_, i) => <Pessoa1990 key={i} x={300 + i * 300} y={900 + (i % 2) * 30} s={0.7} traje={i % 2 ? "vestido" : "casaco"} cor={["#6a5a42", "#7a4a3a", "#5a5a4a"][i % 3]} penteado={i % 2 ? "lenco" : "curto"} corLenco="#c8a040" cabelo="#4a3a2a" chapeu={i % 2 ? "nenhum" : "boina"} anda={g * 0.6 + i * 0.3} />)}
        <Tanque x={-200 + 500 * entre(g, de, de + dur)} y={720} s={0.35} t={g} cor="#6a4a3a" />
      </S>
      <Conceito t={g} em={w("fazendas coletivas")} ate={de + dur + 1} rotulo="CONCEITO" titulo="Coletivização" texto="As terras dos camponeses viram fazendas do Estado" />
      <ListaG g={g} itens={[[w("e preso"), "Preso"], [w("deportado"), "Deportado"], [w("ou fuzilado"), "Fuzilado"]]} ate={de + dur + 1} x={1300} y={360} tam={60} />
    </AbsoluteFill>
  );
};

export const B9Holodomor: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("na ucrania entre");
  const [lon, lat, z] = chave(g, [[de, 60, 55, 1.2], [t0, 32, 49, 3.2]]);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={lon} lat={lat} z={z} cor={(c) => (c === "UKR" ? mistura(VERM_SOV, "#2a1a18", entre(g, t0, t0 + 2)) : REPUBLICAS.includes(c) ? VERM_SOV : undefined)}
        filhos={(zz) => <NomeMapa mapa={URSS} lon={31.5} lat={49} z={zz} g={g} em={t0} texto="Ucrânia" cor="#f4ecda" />} />
      <Data t={g} em={t0 + 0.5} ate={de + dur + 1} linha1="1932 – 1933" />
      <Frase t={g} em={w("os ucranianos chamam")} ate={de + dur + 1} texto="Holodomor" fonte="“a morte pela fome”" />
      <Numero t={g} em={w("milhoes de pessoas morrem de fome")} ate={w("os ucranianos chamam")} valor={3500000} prefixo="+ de " rotulo="mortos (estimativas: 3,5 a 5 milhões)" y={640} tam={100} />
    </AbsoluteFill>
  );
};

export const B10Terror: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#2a221c" }}>
      <S z={1.03 + 0.05 * entre(g, de, de + dur)}>
        {[0, 1, 2].map((i) => <Documento key={i} x={80 + i * 230} y={180 + i * 40} t={g - de - i * 0.6} titulo="NKVD" carimbo={i === 2 ? "FUZILADO" : "PRESO"} rot={-6 + i * 5} larg={520} alt={640} />)}
      </S>
      <Data t={g} em={w("vem o grande terror")} ate={de + dur + 1} linha1="O Grande Terror" linha2="1937 – 1938" />
      <Numero t={g} em={w("mais de um milhao e meio")} ate={w("segundo os proprios")} valor={1500000} prefixo="+ de " rotulo="presos" x={1460} y={360} tam={100} />
      <Numero t={g} em={w("mais de seiscentas e oitenta mil")} ate={de + dur + 1} valor={680000} prefixo="+ de " rotulo="fuzilados (registros soviéticos)" x={1460} y={600} tam={100} cor="#f08a7a" />
      <Rotulo t={g} em={w("generais operarios poetas")} ate={de + dur + 1} nome="Ninguém estava a salvo" sub="Generais, operários, poetas, velhos camaradas" />
    </AbsoluteFill>
  );
};

export const B11Gulag: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("os gulags");
  const campos: [number, number][] = [[61, 67], [68, 69], [88, 69], [104, 62], [130, 62], [150, 60], [85, 56], [74, 55], [57, 63], [40, 64], [113, 56], [160, 64], [52, 59], [96, 52], [72, 48]];
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={100} lat={58} z={1.2 + 0.1 * entre(g, de, de + dur)} cor={(c) => (REPUBLICAS.includes(c) ? "#a8584a" : undefined)}
        filhos={(z) => <>{campos.map(([lo, la], i) => { const [x, y] = URSS.proj(lo, la), k = entre(g, t0 - 1 + i * 0.25, t0 - 0.6 + i * 0.25); return <rect key={i} x={x - 10 / z} y={y - 10 / z} width={20 / z} height={20 / z} fill="#1a1412" opacity={k} transform={`rotate(45 ${x} ${y})`} />; })}
          <NomeMapa mapa={URSS} lon={100} lat={66} z={z} g={g} em={w("siberia") - 0.2} texto="Sibéria" tam={46} /></>} />
      <Conceito t={g} em={t0} ate={de + dur + 1} titulo="Gulag" texto="Rede de campos de trabalho forçado" lado="dir" topo={720} />
    </AbsoluteFill>
  );
};

export const B12Industria: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.02 + 0.08 * entre(g, de, de + dur)}><Fabrica t={g} tom="dia" /></S>
      <ListaG g={g} itens={[[w("surgem usinas"), "Usinas"], [w("represas"), "Represas"], [w("cidades inteiras"), "Cidades inteiras"]]} ate={de + dur + 1} x={140} y={200} tam={62} />
    </AbsoluteFill>
  );
};

export const B13Guerra: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("hitler invade");
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={30} lat={52} z={1.1} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : ["DDR", "BRD", "BER"].includes(c) ? "#5a5a5e" : undefined)}
        filhos={(z) => <>
          {[[[14, 53], [28, 55], [37, 55.6]], [[15, 51], [30, 50.4], [44, 48.7]], [[20, 55], [30, 59.9]]].map((p, i) => <Linha key={i} mapa={EUROPA} pontos={p as [number, number][]} z={z} k={entre(g, t0 + i * 0.3, t0 + 2.5 + i * 0.3)} cor="#2a2a2e" larg={14} seta />)}
        </>} />
      <Data t={g} em={t0 - 0.3} ate={de + dur + 1} linha1="1941" linha2="A invasão alemã" />
      <Numero t={g} em={w("vinte e sete milhoes")} ate={de + dur + 1} valor={27000000} prefixo="~" rotulo="soviéticos mortos na guerra" y={700} tam={110} />
    </AbsoluteFill>
  );
};

export const B14Berlim: Cena = ({ de, dur }) => {
  const g = useG(de), fica = w("e quando a guerra acaba");
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={chave(g, [[de, 30], [fica, 16]])[0]} lat={52} z={chave(g, [[de, 1.2], [fica, 1.8]])[0]} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : undefined)}
        filhos={(z) => <><Linha mapa={EUROPA} pontos={[[37.6, 55.7], [30, 54], [21, 52.2], [13.4, 52.5]]} z={z} k={entre(g, de + 0.2, de + 2.5)} cor={VERM_SOV} larg={16} seta />
          <Pino mapa={EUROPA} lon={13.4} lat={52.52} z={z} g={g} em={de + 2.2} nome="Berlim" sub="Maio de 1945" /></>} />
      <Grande g={g} em={fica + 0.4} ate={de + dur + 1} texto="Ele não volta para casa" y={760} tam={80} />
    </AbsoluteFill>
  );
};

export const B15Pacto: Cena = ({ de, dur }) => {
  const g = useG(de);
  const ordem: [string, string][] = [["POL", "na polonia"], ["DDR", "na alemanha oriental"], ["HUN", "na hungria"], ["TCH", "na tchecoslovaquia"], ["ROU", "na romenia"], ["BGR", "e na bulgaria"]];
  const tPacto = w("pacto de varsovia");
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={22} lat={50} z={1.55} cor={(c) => { if (REPUBLICAS.includes(c)) return VERM_SOV; const o = ordem.find(([k]) => k === c); return o ? mistura("#dccba6", "#d0685a", entre(g, w(o[1]), w(o[1]) + 0.7)) : undefined; }}
        filhos={(z) => <>{ordem.map(([c]) => { const p = EUROPA.CENTRO[c]; const k = vis(g, tPacto, 1e9, 0.5); return p && <circle key={c} cx={p[0]} cy={p[1]} r={14 / z} fill={DOURADO} opacity={k} />; })}</>} />
      <Data t={g} em={tPacto - 0.4} ate={de + dur + 1} linha1="1955" linha2="Pacto de Varsóvia" />
      <Rotulo t={g} em={w("governos comunistas leais")} ate={tPacto - 0.4} nome="Governos comunistas" sub="Leais a Moscou" />
    </AbsoluteFill>
  );
};

export const B16Cortina: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("cortina de ferro");
  const linha: [number, number][] = [[10.9, 54.4], [10.7, 53.4], [10.9, 52.6], [10.2, 51.4], [10.2, 50.6], [12.2, 50.3], [13.8, 48.8], [16.9, 48.6], [16.5, 47.5], [16.4, 46.6], [19.5, 45.5], [22.5, 44.2], [22.6, 42.2], [26.3, 41.7], [28, 41.9]];
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={15} lat={50} z={1.5 + 0.1 * entre(g, de, de + dur)} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : PACTO.includes(c) ? "#d0685a" : ["USA"].includes(c) ? undefined : undefined)}
        filhos={(z) => <><Linha mapa={EUROPA} pontos={linha} z={z} k={entre(g, t0 - 0.5, t0 + 2)} cor="#1a1a1c" larg={12} />
          <NomeMapa mapa={EUROPA} lon={2} lat={47.5} z={z} g={g} em={w("de um lado os estados unidos")} texto="Ocidente" tam={44} />
          <NomeMapa mapa={EUROPA} lon={30} lat={50} z={z} g={g} em={w("do outro a uniao")} texto="Bloco soviético" tam={44} cor="#f4ecda" /></>} />
      <Conceito t={g} em={t0} ate={de + dur + 1} titulo="Cortina de Ferro" texto="A divisão da Europa, nas palavras de Winston Churchill" lado="dir" />
      <Grande g={g} em={w("comeca a guerra fria")} ate={de + dur + 1} texto="Guerra Fria" y={820} tam={84} />
    </AbsoluteFill>
  );
};

export const B17Khrushchev: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.08 + 0.06 * entre(g, de, de + dur)}>
        <rect x="-200" y="-200" width="2400" height="1500" fill="#5a2a24" />
        <rect x="660" y="60" width="600" height="420" fill="#7a3a30" /><Bandeira x={810} y={140} t={g} larg={300} alt={190} />
        <Pessoa1990 x={960} y={1080} s={1.35} {...v("khrushchev")} fala={boca(g)} piscar={pisca(g)} gesto={0.3 + 0.2 * Math.sin(g * 1.5)} />
        <Mesa x={960} y={840} larg={760} microfones={2} />
      </S>
      <Data t={g} em={w("stalin morre")} ate={w("tres anos depois")} linha1="1953" linha2="Morre Stalin" />
      <Rotulo t={g} em={w("nikita khrushchev")} ate={de + dur + 1} nome="Nikita Khrushchev" sub="O discurso secreto, 1956" />
      <Frase t={g} em={w("denuncia os crimes de stalin")} ate={w("nao por muito tempo")} texto="Os crimes de Stalin, denunciados" carimbo="SECRETO" />
    </AbsoluteFill>
  );
};

const Invasao: React.FC<{ de: number; dur: number; alvo: [number, number]; nome: string; ano: string; tAno: string; extra?: React.ReactNode }> = ({ de, dur, alvo, nome, ano, tAno, extra }) => {
  const g = useG(de), t0 = w(tAno);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={alvo[0] + 2} lat={alvo[1]} z={3} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : PACTO.includes(c) ? "#d0685a" : undefined)}
        filhos={(z) => <><Linha mapa={EUROPA} pontos={[[alvo[0] + 7, alvo[1] + 1.2], [alvo[0] + 0.3, alvo[1]]]} z={z} k={entre(g, t0 + 1, t0 + 3)} cor="#1a1a1c" larg={18} seta />
          <Pino mapa={EUROPA} lon={alvo[0]} lat={alvo[1]} z={z} g={g} em={t0} nome={nome} sub={ano} lado={-1} /></>} />
      {extra}
    </AbsoluteFill>
  );
};
export const B18Hungria: Cena = (p) => { const g = useG(p.de); return <Invasao {...p} alvo={[19.04, 47.5]} nome="Budapeste" ano="1956" tAno="cinquenta e seis a hungria" extra={<Numero t={g} em={w("milhares de hungaros")} ate={p.de + p.dur + 1} valor={2500} prefixo="~" rotulo="húngaros mortos" y={700} />} />; };
export const B19Praga: Cena = ({ de, dur }) => {
  const g = useG(de), inv = w("em agosto centenas de milhares");
  return (
    <AbsoluteFill>
      {g < inv ? <S z={1.1 + 0.06 * entre(g, de, inv)}><Escritorio t={g} tom="#4a4a52" bandeira="urss" /><Pessoa1990 x={960} y={1060} s={1.3} traje="terno" cor="#3a3c40" cabelo="#5a4a3a" penteado="entradas" altura={1.06} fala={boca(g)} piscar={pisca(g)} /></S>
        : <Invasao de={de} dur={dur} alvo={[14.42, 50.08]} nome="Praga" ano="Agosto de 1968" tAno="em agosto centenas de milhares" />}
      <Rotulo t={g} em={w("alexander dubcek")} ate={inv} nome="Alexander Dubček" sub="Líder da Tchecoslováquia" lado="dir" y={760} />
      <Frase t={g} em={w("socialismo com rosto humano")} ate={inv} texto="“Socialismo com rosto humano”" fonte="A Primavera de Praga" />
      <Grande g={g} em={w("a primavera acaba")} ate={de + dur + 1} texto="Acaba em uma noite" y={780} tam={80} />
    </AbsoluteFill>
  );
};

export const B20Muro: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.08 * entre(g, de, de + dur)}><Muro t={g} noite={false} pichado={false} /></S>
      <Data t={g} em={de + 0.2} ate={de + dur + 1} linha1="1961" linha2="O Muro de Berlim" />
      <Numero t={g} em={w("pelo menos cento e quarenta")} ate={de + dur + 1} valor={140} prefixo="≥ " rotulo="mortos tentando atravessar" y={340} />
    </AbsoluteFill>
  );
};

export const B21Espaco: Cena = ({ de, dur }) => {
  const g = useG(de), gag = w("iuri gagarin"), cuba = w("a crise dos misseis");
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.1 * entre(g, de, de + dur)}><Espaco t={g} /></S>
      <Data t={g} em={w("lanca o sputnik") - 0.4} ate={gag} linha1="1957" linha2="Sputnik, o primeiro satélite" />
      <Data t={g} em={gag} ate={cuba} linha1="1961" linha2="Iuri Gagarin no espaço" />
      <Data t={g} em={cuba} ate={de + dur + 1} linha1="1962" linha2="A crise dos mísseis em Cuba" />
      <Frase t={g} em={cuba + 0.6} ate={de + dur + 1} texto="O mundo à beira de uma guerra nuclear" carimbo="1962" />
    </AbsoluteFill>
  );
};

export const B22Auge: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={92} lat={55} z={1 + 0.06 * entre(g, de, de + dur)} cor={rep(g, de - 2)}
        filhos={(z) => <>{Array.from({ length: 11 }, (_, i) => { const [x] = URSS.proj(22 + i * 15, 50); return <path key={i} d={`M${x} -200 L${x} 1300`} stroke="#f4ecda" strokeWidth={2 / z} strokeDasharray="10 10" opacity={entre(g, w("onze fusos"), w("onze fusos") + 1)} />; })}</>} />
      <Numero t={g} em={w("quinze republicas")} ate={w("onze fusos")} valor={15} rotulo="repúblicas" y={720} />
      <Numero t={g} em={w("onze fusos")} ate={w("um sexto")} valor={11} rotulo="fusos horários" y={720} />
      <Numero t={g} em={w("um sexto")} ate={w("quase trezentos milhoes")} valor={6} prefixo="1/" rotulo="das terras do planeta" y={720} />
      <Numero t={g} em={w("quase trezentos milhoes")} ate={w("mais de cem povos")} valor={290000000} prefixo="~" rotulo="pessoas" y={720} />
      <Numero t={g} em={w("mais de cem povos")} ate={de + dur + 1} valor={100} prefixo="+ de " rotulo="povos diferentes" y={720} />
    </AbsoluteFill>
  );
};

export const B23Povos: Cena = ({ de, dur }) => {
  const g = useG(de);
  const povos: [string, string][] = [["RUS", "russos"], ["UKR", "ucranianos"], ["KAZ", "cazaques"], ["GEO", "georgianos"], ["LTU", "lituanos"], ["ARM", "armenios"]];
  const cr = entre(g, w("ou pelo menos"), w("ou pelo menos") + 2.5);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={62} lat={52} z={1.5} cor={rep(g, de - 2)}
        filhos={(z) => <>
          {povos.map(([c, p]) => { const ct = URSS.CENTRO[c]; return ct && <text key={c} x={c === "RUS" ? URSS.proj(50, 60)[0] : ct[0]} y={c === "RUS" ? URSS.proj(50, 60)[1] : ct[1]} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={36 / z} fill="#f4ecda" stroke="#4a1410" strokeWidth={5 / z} paintOrder="stroke" opacity={entre(g, w(p), w(p) + 0.4)}>{p[0].toUpperCase() + p.slice(1).replace("armenios", "armênios")}</text>; })}
          {cr > 0 && [[40, 70, 52, 58], [55, 45, 70, 52], [30, 52, 45, 50], [75, 40, 90, 55]].map(([a, b, c2, d], i) => { const p1 = URSS.proj(a, b), p2 = URSS.proj(c2, d); return <path key={i} d={`M${p1[0]} ${p1[1]} L${(p1[0] + p2[0]) / 2 + 20} ${(p1[1] + p2[1]) / 2 - 15} L${p1[0] + (p2[0] - p1[0]) * cr} ${p1[1] + (p2[1] - p1[1]) * cr}`} stroke="#1a1210" strokeWidth={6 / z} fill="none" />; })}
        </>} />
      <Frase t={g} em={w("todos debaixo da mesma bandeira")} ate={w("ou pelo menos")} texto="Todos debaixo da mesma bandeira vermelha" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 2 ─────────────
export const C1Cap2: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="DOIS" titulo="O enterro dos velhos" fundo={<><CeuU id="c2" topo="#3a3a44" base="#8a8a90" neve={50} t={g} /><Mausoleu x={960} y={900} /></>} />; };

const Lider: React.FC<{ de: number; dur: number; id: keyof typeof E; anos: string; tMorre: string; tempo?: [string, number, string]; cena?: React.ReactNode; rotSub: string }> = ({ de, dur, id, anos, tMorre, tempo, cena, rotSub }) => {
  const g = useG(de), luto = entre(g, w(tMorre), w(tMorre) + 0.8);
  return (
    <AbsoluteFill style={{ background: "#2a221c" }}>
      <S z={1.04 + 0.06 * entre(g, de, de + dur)}>
        {cena ?? <rect width={W} height={H} fill="#3a2e26" />}
        <Retrato x={cena ? 1560 : 960} y={cena ? 330 : 470} s={cena ? 0.7 : 1.3} pessoa={E[id].visual} luto={luto} nome={E[id].nome} anos={anos} />
      </S>
      <Rotulo t={g} em={de + 0.4} ate={de + dur + 1} nome={E[id].nome} sub={rotSub} />
      {tempo && <Numero t={g} em={w(tempo[0])} ate={de + dur + 1} valor={tempo[1]} rotulo={tempo[2]} x={cena ? 560 : 1500} y={180} tam={120} />}
    </AbsoluteFill>
  );
};
export const C2Brejnev: Cena = (p) => <Lider {...p} id="brejnev" anos="1906 – 1982" tMorre="morre leonid brejnev" tempo={["por dezoito anos", 18, "anos no poder"]} rotSub="Morre em novembro de 1982" />;
export const C3Andropov: Cena = (p) => { const g = useG(p.de); return <Lider {...p} id="andropov" anos="1914 – 1984" tMorre="morre em fevereiro de mil novecentos e oitenta e quatro" tempo={["quinze meses depois", 15, "meses no poder"]} rotSub="Ex-chefe da KGB" cena={<><Hospital t={g} /><Cama x={900} y={860} /></>} />; };
export const C4Chernenko: Cena = (p) => <Lider {...p} id="chernenko" anos="1911 – 1985" tMorre="morre em marco de mil novecentos e oitenta e cinco" tempo={["treze meses depois", 13, "meses no poder"]} rotSub="Mal conseguia terminar um discurso" />;

export const C5Funerais: Cena = ({ de, dur }) => {
  const g = useG(de), dn = w("de novo");
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.08 * entre(g, de, de + dur)}>
        <CeuU id="fun" topo="#4a4a52" base="#9a9aa0" neve={40} t={g} />
        <Mausoleu x={1300} y={860} />
        <rect x="-200" y="860" width="2400" height="400" fill="#5a5048" />
        <Caixao x={-300 + 800 * entre(g, de, de + dur)} y={880} s={1} />
        {Array.from({ length: 8 }, (_, i) => <Pessoa1990 key={i} x={-500 + i * 90 + 800 * entre(g, de, de + dur)} y={960} s={0.45} {...v("soldado")} chapeu90="quepeSov" anda={g * 0.5 + i * 0.25} />)}
      </S>
      {(["brejnev", "andropov", "chernenko"] as const).map((id, i) => <svg key={id} width={W} height={H} style={{ position: "absolute" }}><Retrato x={300 + i * 280} y={260} s={0.5} pessoa={E[id].visual} luto={1} k={entre(g, de + 0.3 + i * 0.6, de + 0.8 + i * 0.6)} /></svg>)}
      <Grande g={g} em={w("tres lideres mortos")} ate={dn - 0.2} texto="3 líderes em 28 meses" y={560} tam={84} />
      <Grande g={g} em={dn} ate={de + dur + 1} texto="De novo." y={560} tam={110} />
    </AbsoluteFill>
  );
};

export const C6Velhos: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.06 * entre(g, de, de + dur)} y={40}>
        <rect x="-200" y="-200" width="2400" height="1500" fill="#6a2a24" />
        <rect x="-200" y="560" width="2400" height="60" fill="#4a1a16" />
        <Politburo x={960} y={980} n={8} s={0.85} t={g} />
      </S>
      <ListaG g={g} itens={[[w("viveram a revolucao"), "A revolução"], [w("a guerra", w("viveram a revolucao")), "A guerra"], [w("e stalin", w("viveram a revolucao")), "Stalin"]]} ate={w("e que nao querem")} x={100} y={120} tam={56} />
      <Grande g={g} em={w("e que nao querem mudar nada")} ate={de + dur + 1} texto="Não querem mudar nada" y={140} tam={78} />
    </AbsoluteFill>
  );
};

export const C7Escolha: Cena = ({ de, dur }) => {
  const g = useG(de), gb = w("mikhail gorbachev cinquenta");
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.1 * entre(g, gb, gb + 3)} y={60 * entre(g, gb, gb + 3)}>
        <rect x="-200" y="-200" width="2400" height="1500" fill="#6a2a24" />
        <Politburo x={960} y={980} n={8} s={0.85} t={g} />
        <g opacity={entre(g, gb - 0.3, gb + 0.6)}><rect x="-200" y="-200" width="2400" height="1500" fill="#000" opacity="0.4" /><Pessoa1990 x={960} y={1060} s={1.35} {...v("gorbachev")} piscar={pisca(g)} respira={g * 0.3} /></g>
      </S>
      <Data t={g} em={de + 0.2} ate={gb} linha1="11 de março de 1985" linha2="O Politburo escolhe" />
      <Rotulo t={g} em={gb} ate={de + dur + 1} nome="Mikhail Gorbachev" sub="54 anos · o mais jovem do grupo" />
    </AbsoluteFill>
  );
};

export const C8Rua: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={1.04 + 0.05 * entre(g, de, de + dur)} x={-60 * entre(g, de, de + dur)}>
        <CeuU id="rua" topo="#8a9ab0" base="#e0dcd0" />
        <rect x="-200" y="260" width="2400" height="560" fill="#c8b89a" />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={-100 + i * 200} y="320" width="90" height="140" fill="#6a7480" />)}
        <rect x="-200" y="820" width="2400" height="400" fill="#7a7672" />
        <Pessoa1990 x={900} y={960} s={0.95} {...v("gorbachev")} gesto={0.4 + 0.2 * Math.sin(g * 2)} fala={boca(g)} piscar={pisca(g)} />
        {Array.from({ length: 5 }, (_, i) => <Pessoa1990 key={i} x={1150 + i * 140} y={960 + (i % 2) * 20} s={0.85} virado traje={i % 2 ? "vestido" : "casaco"} cor={["#5a4a42", "#4a5a6a", "#6a4a3a"][i % 3]} penteado={i % 2 ? "lenco" : "curto"} cabelo="#4a3a2c" corLenco={["#3a5a8a", "#8a3a34"][i % 2]} chapeu90={i === 2 ? "ushanka" : undefined} />)}
      </S>
      <ListaG g={g} itens={[[w("filho de camponeses"), "Filho de camponeses"], [w("estudou direito"), "Estudou direito em Moscou"], [w("fala sem papel"), "Fala sem papel"], [w("anda na rua"), "Conversa com o povo"]]} ate={de + dur + 1} x={100} y={120} tam={50} />
    </AbsoluteFill>
  );
};

export const C9Thatcher: Cena = ({ de, dur }) => {
  const g = useG(de), aperto = entre(g, w("depois do encontro"), w("depois do encontro") + 1);
  return (
    <AbsoluteFill>
      <S z={1.06 + 0.06 * entre(g, de, de + dur)}>
        <Escritorio t={g} tom="#4a4438" />
        <Pessoa1990 x={760 + 40 * aperto} y={1040} s={1.15} {...v("gorbachev")} gesto={0.45 * aperto} piscar={pisca(g)} />
        <Pessoa1990 x={1180 - 40 * aperto} y={1040} s={1.15} {...v("thatcher")} virado gesto={0.45 * aperto} fala={g > w("disse que ele era") ? boca(g) : 0} piscar={pisca(g, 1)} />
      </S>
      <Data t={g} em={w("visitou londres")} ate={w("disse que ele era")} linha1="Dezembro de 1984" linha2="Londres" />
      <Rotulo t={g} em={w("margaret thatcher")} ate={w("disse que ele era")} nome="Margaret Thatcher" sub="Primeira-ministra britânica" lado="dir" />
      <Frase t={g} em={w("disse que ele era")} ate={de + dur + 1} texto="“Um homem com quem dá para fazer negócios.”" fonte="Margaret Thatcher" />
    </AbsoluteFill>
  );
};

export const C10Salvar: Cena = ({ de, dur }) => {
  const g = useG(de), q = w("e quando ele comeca a mexer");
  return (
    <AbsoluteFill>
      <S z={1.2 + 0.2 * entre(g, de, de + dur)} y={250}>
        <Escritorio t={g} />
        <Pessoa1990 x={960} y={1060} s={1.4} {...v("gorbachev")} piscar={pisca(g)} respira={g * 0.3} cabeca={entre(g, q, q + 1) * -5} />
      </S>
      <Grande g={g} em={w("ele quer salva la")} ate={q} texto="Ele quer salvá-la" y={140} tam={84} />
      <Frase t={g} em={q} ate={de + dur + 1} texto="A máquina estava muito mais quebrada do que parecia" carimbo="ALERTA" />
    </AbsoluteFill>
  );
};
