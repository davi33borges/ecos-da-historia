// Capítulo 8 (Três dias de agosto), capítulo 9 (O último Natal), epílogo e fechamento.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { w } from "./tempo";
import { Cena, useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, MapaPaises, NomeMapa, Pino, Linha, URSS, EUROPA, REPUBLICAS, PACTO, NOMES_REP, CORES_15, VERM_SOV, LUGAR, mistura, SERIF, DOURADO, VERMELHO, TINTA } from "./base";
import { Kremlin, TV, Escritorio, Mesa, Loja, Tanque, Multidao, CeuU, CasaBranca, Floresta, Documento, Aviao } from "./cenarios";
import { Retrato, Maleta, Politburo, GraficoLinha } from "./objetos";
import { Onibus } from "./objetos2";
import { Velas, Urna, Congresso } from "./objetos3";
import { Dacha, Bale, Estatua, Telefone, Tunel } from "./objetos4";
import { Pessoa1990 } from "./Pessoa1990";
import { ELENCO_URSS as E } from "./elenco";
import { Cap } from "./cenasA";

const v = (id: keyof typeof E) => E[id].visual;
const boca = (g: number, ativo = true) => (ativo ? Math.max(0, Math.sin(g * 11) * 0.5 + Math.sin(g * 7.3) * 0.4) : 0);
const S: React.FC<{ z?: number; x?: number; y?: number; children: React.ReactNode }> = (p) => <Camera z={p.z} x={p.x} y={p.y}>{p.children}</Camera>;
const lento = (g: number, de: number, dur: number, a = 1.03, b = 1.1) => a + (b - a) * entre(g, de, de + dur);
const C8 = () => w("capitulo oito"), C9 = () => w("capitulo nove"), EP = () => w("epilogo");
const terno = (cor: string, cabelo: string, extra = {}) => ({ traje: "terno" as const, cor, cabelo, penteado: "penteadoTras" as const, ...extra });

// ───────────── CAPÍTULO 8 ─────────────
export const I1Cap8: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="OITO" titulo="Três dias de agosto" fundo={<><CasaBranca t={g} /><Tanque x={700} y={930} t={g} /></>} />; };

export const I2Foros: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)} x={-40 * entre(g, de, de + dur)}><Dacha t={g} /><Pessoa1990 x={560} y={900} s={0.6} {...v("gorbachev")} traje="casaco" cor="#c8b898" calca="#5a5a5e" piscar={pisca(g)} /></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="18 de agosto de 1991" linha2="Foros, Crimeia" />
      <Rotulo t={g} em={w("de ferias com a familia")} ate={de + dur + 1} nome="Férias à beira do mar Negro" sub="Gorbachev e a família" />
    </AbsoluteFill>
  );
};

export const I3Preso: Cena = ({ de, dur }) => {
  const g = useG(de), corta = w("os telefones da casa"), preso = w("ele esta preso");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.05, 1.15)}>
        <rect x="-200" y="-200" width="2400" height="1500" fill="#d8ccb4" /><rect x="-200" y="820" width="2400" height="400" fill="#8a7458" />
        <Pessoa1990 x={560} y={1040} s={1.15} {...v("gorbachev")} traje="casaco" cor="#c8b898" calca="#5a5a5e" gesto={g > w("gorbachev se recusa") ? 0.6 : 0.1} piscar={pisca(g)} cabeca={g > w("gorbachev se recusa") ? -6 : 0} />
        {[0, 1, 2].map((i) => <Pessoa1990 key={i} x={1120 + i * 200} y={1040} s={1.05} virado {...terno(["#2c2e33", "#3a3c42", "#2a2c30"][i], ["#8a8680", "#5a4a3a", "#c8c4bc"][i])} piscar={pisca(g, i)} />)}
        <g opacity={entre(g, corta - 0.5, corta)}><Telefone x={900} y={760} s={0.8} /><path d={`M1000 700 Q1040 ${740 + 40 * entre(g, corta, corta + 0.5)} 1090 720`} stroke="#1e1e20" strokeWidth="5" fill="none" /></g>
      </S>
      <Rotulo t={g} em={w("homens do proprio governo")} ate={corta} nome="Homens do próprio governo" sub="Exigem estado de emergência" lado="dir" />
      <Carimbo g={g} em={corta + 0.3} ate={de + dur + 1} texto="LINHA CORTADA" x={760} y={160} />
      <Grande g={g} em={preso} ate={de + dur + 1} texto="Ele está preso." y={380} tam={92} />
    </AbsoluteFill>
  );
};

export const I4Bale: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#1a1410" }}>
      <S z={lento(g, de, dur)}><TV x={480} y={180} t={g}><Bale t={g} /></TV></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="19 de agosto de 1991" linha2="Manhã" />
      <Rotulo t={g} em={w("o lago dos cisnes")} ate={de + dur + 1} nome="O Lago dos Cisnes" sub="Tchaikovsky · sem parar, em todos os canais" />
    </AbsoluteFill>
  );
};

export const I5Junta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><rect x="-200" y="-200" width="2400" height="1500" fill="#5a5e66" /><Politburo x={960} y={1000} n={8} s={0.8} t={g} /><Mesa x={960} y={790} larg={1500} microfones={4} /></S>
      <Numero t={g} em={w("um grupo de oito homens")} ate={w("entre eles")} valor={8} rotulo="homens assumem o país" y={160} />
      <ListaG g={g} itens={[[w("o chefe da kgb"), "O chefe da KGB"], [w("o ministro da defesa", C8()), "O ministro da Defesa"], [w("o vice presidente"), "O vice-presidente, Ianaiev"]]} ate={w("eles dizem que gorbachev")} x={100} y={100} tam={52} />
      <Frase t={g} em={w("eles dizem que gorbachev")} ate={de + dur + 1} texto="“Gorbachev está doente e não pode governar.”" carimbo="MENTIRA" />
    </AbsoluteFill>
  );
};

export const I6Tanques: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, de, de + dur);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Kremlin t={g} noite={false} bandeira="urss" />{[0, 1, 2].map((i) => <Tanque key={i} x={-600 + i * 560 + 1200 * k} y={960} s={0.75} t={g} />)}</S>
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="Tanques em Moscou" y={140} tam={84} />
    </AbsoluteFill>
  );
};

export const I7Maos: Cena = ({ de, dur }) => {
  const g = useG(de), tr = w("as maos de ianaiev"), z = entre(g, tr - 0.3, tr + 0.8);
  return (
    <AbsoluteFill>
      <S z={1.05 + 1.3 * z} y={-60 * z}>
        <rect x="-200" y="-200" width="2400" height="1500" fill="#6a7078" />
        <Pessoa1990 x={960} y={1000} s={1.15} {...v("ianaiev")} gesto={0.35 + (g > tr ? 0.04 * Math.sin(g * 45) : 0)} bracoEsq={0.35 + (g > tr ? 0.04 * Math.sin(g * 41) : 0)} fala={boca(g, g < tr)} piscar={pisca(g)} />
        <Mesa x={960} y={780} larg={1100} microfones={5} />
      </S>
      <Rotulo t={g} em={w("a tarde os lideres")} ate={tr} nome="Guennadi Ianaiev" sub="Vice-presidente · líder do golpe" />
      <Grande g={g} em={tr + 0.5} ate={de + dur + 1} texto="As mãos tremem." y={140} tam={84} />
    </AbsoluteFill>
  );
};

export const I8YeltsinTanque: Cena = ({ de, dur }) => {
  const g = useG(de), sobe = w("sobe em cima de um deles"), foto = w("a foto de yeltsin");
  const k = entre(g, sobe - 0.3, sobe + 0.8), flash = foto > 0 ? Math.max(0, 1 - Math.abs(g - foto - 0.3) * 4) : 0;
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.02, 1.18)} y={60 * entre(g, sobe, sobe + 3)}>
        <CasaBranca t={g} />
        <Tanque x={900} y={950} s={1.1} t={0} />
        <Pessoa1990 x={g < sobe ? 1500 - 400 * entre(g, de, sobe) : 860} y={g < sobe ? 960 : 960 - 270 * k} s={0.85} {...v("yeltsin")} anda={g < sobe ? g * 0.8 : 0} gesto={g > sobe ? 0.55 : 0.1} objeto={g > sobe ? "papel" : "nenhum"} fala={boca(g, g > sobe + 1)} piscar={pisca(g)} />
        <Multidao t={g} y={960} n={20} bandeiras={4} />
      </S>
      <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.7 }} />
      <Rotulo t={g} em={w("boris yeltsin corre")} ate={sobe} nome="A Casa Branca" sub="O parlamento da Rússia" />
      <ListaG g={g} itens={[[w("chama o golpe de ilegal"), "Golpe ilegal"], [w("e pede uma greve geral"), "Greve geral"]]} ate={de + dur + 1} x={100} y={100} tam={64} />
      <Rotulo t={g} em={foto} ate={de + dur + 1} nome="A foto que roda o mundo" sub="19 de agosto de 1991" lado="dir" />
    </AbsoluteFill>
  );
};

export const I9Barricadas: Cena = ({ de, dur }) => {
  const g = useG(de), vira = w("alguns tanques mudam de lado");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}>
        <CasaBranca t={g} />
        <g transform="translate(400 900) rotate(-8)"><Onibus x={0} y={0} s={0.8} /></g>
        <g transform="translate(1500 910) rotate(6)"><Onibus x={0} y={0} s={0.7} /></g>
        <Tanque x={960} y={950} s={0.8} t={g} bandeira={g > vira} canhao={g > vira ? 0 : 0} virado={g > vira + 0.5} />
        <Multidao t={g} y={960} n={40} agita={0.6} bandeiras={8} />
      </S>
      <Rotulo t={g} em={w("dezenas de milhares de moscovitas")} ate={w("montam barricadas")} nome="Dezenas de milhares" sub="Defendem a Casa Branca" />
      <ListaG g={g} itens={[[w("com onibus"), "Ônibus"], [w("bondes"), "Bondes"], [w("bancos de praca"), "Bancos de praça"]]} ate={vira} x={100} y={100} tam={56} />
      <Rotulo t={g} em={vira} ate={de + dur + 1} nome="Tanques mudam de lado" sub="Viram os canhões para defender o prédio" lado="dir" />
    </AbsoluteFill>
  );
};

export const I10Tunel: Cena = ({ de, dur }) => {
  const g = useG(de), nomes = w("dmitri komar");
  return (
    <AbsoluteFill>
      {g < nomes - 0.3 ? <S z={lento(g, de, nomes - de)}><Tunel t={g} /><Tanque x={-300 + 1000 * entre(g, de, nomes)} y={960} s={0.8} t={g} /><Multidao t={g} y={960} n={22} agita={0.8} /></S>
        : <S z={lento(g, nomes, de + dur - nomes, 1, 1.05)}><rect x="-200" y="-200" width="2400" height="1500" fill="#0e0c0a" /><Velas t={g} y={820} n={14} semente="tn" /></S>}
      <Data t={g} em={de + 0.3} ate={nomes} linha1="21 de agosto de 1991" linha2="Madrugada · túnel perto da Casa Branca" />
      <ListaG g={g} itens={[[nomes, "Dmitri Komar"], [w("vladimir usov"), "Vladimir Usov"], [w("e ilia kritchevski"), "Ilia Kritchevski"]]} ate={de + dur + 1} x={700} y={260} tam={70} />
    </AbsoluteFill>
  );
};

export const I11Fim: Cena = ({ de, dur }) => {
  const g = useG(de), sai = w("as tropas comecam a sair");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Kremlin t={g} noite={false} />{[0, 1, 2].map((i) => <Tanque key={i} x={1400 - i * 560 - 1400 * entre(g, sai, de + dur)} y={960} s={0.75} t={g} virado />)}</S>
      <Grande g={g} em={w("sao as unicas mortes")} ate={sai} texto="As únicas mortes do golpe" y={160} tam={74} />
      <Frase t={g} em={w("os soldados nao vao atirar")} ate={sai} texto="Os soldados não vão atirar no próprio povo" />
      <Rotulo t={g} em={sai} ate={de + dur + 1} nome="21 de agosto: as tropas saem" sub="Um dos golpistas tira a própria vida" />
    </AbsoluteFill>
  );
};

export const I12Volta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.05, 1.18)}><CeuU id="aer" topo="#0a0e1a" base="#2a2a3a" /><rect x="-200" y="820" width="2400" height="400" fill="#1e1e22" />
        <g transform="translate(1300 760) scale(3.2)"><Aviao x={0} y={0} t={0} /></g>
        <Pessoa1990 x={700} y={960} s={0.95} {...v("gorbachev")} traje="casaco" cor="#c8b898" calca="#5a5a5e" pele="#e0b8a0" piscar={pisca(g)} anda={g * 0.4} /></S>
      <Rotulo t={g} em={w("gorbachev volta para moscou")} ate={de + dur + 1} nome="A volta a Moscou" sub="Madrugada de 22 de agosto · pálido, de suéter" lado="dir" />
      <Frase t={g} em={w("ele diz que o golpe fracassou")} ate={w("os golpistas queriam")} texto="“O povo agora é diferente.”" fonte="Gorbachev, na volta" />
      <Grande g={g} em={w("em tres dias eles acabaram")} ate={de + dur + 1} texto="Em três dias, acabaram com ela." y={140} tam={70} />
    </AbsoluteFill>
  );
};

export const I13Estatua: Cena = ({ de, dur }) => {
  const g = useG(de), cai = w("uma multidao derruba");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><CeuU id="lub" topo="#2a2a3a" base="#6a6a74" /><rect x="-200" y="300" width="2400" height="540" fill="#b8a888" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-100 + i * 220} y="360" width="90" height="140" fill="#6a7078" />)}
        <Estatua x={960} y={860} queda={entre(g, cai + 1, cai + 5)} /><rect x="-200" y="840" width="2400" height="400" fill="#5a5a56" /><Multidao t={g} y={880} n={36} agita={1} bandeiras={6} /></S>
      <Rotulo t={g} em={cai} ate={de + dur + 1} nome="Félix Dzerjinski" sub="Fundador da polícia secreta · em frente à KGB" />
    </AbsoluteFill>
  );
};

export const I14Humilha: Cena = ({ de, dur }) => {
  const g = useG(de), dec = w("e depois assina");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Congresso t={g} /><rect x="660" y="560" width="400" height="300" fill="#6a3a30" />
        <Pessoa1990 x={860} y={600} s={0.85} {...v("gorbachev")} fala={boca(g, g < dec)} objeto="papel" gesto={0.4} piscar={pisca(g)} />
        <Pessoa1990 x={1240} y={640} s={0.95} {...v("yeltsin")} virado gesto={g < dec ? 0.7 : 0.3} objeto={g > dec ? "papel" : "nenhum"} piscar={pisca(g, 1)} /></S>
      <Rotulo t={g} em={w("yeltsin obriga gorbachev")} ate={dec} nome="Ler em voz alta" sub="A ata dos ministros que apoiaram o golpe" />
      <Carimbo g={g} em={w("que suspende o partido")} ate={de + dur + 1} texto="PARTIDO SUSPENSO" x={1100} y={200} />
    </AbsoluteFill>
  );
};

export const I15Poder: Cena = ({ de, dur }) => {
  const g = useG(de), mas = w("mas o poder agora");
  return (
    <AbsoluteFill><Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Retrato x={640} y={470} s={1} pessoa={v("gorbachev")} nome="Gorbachev" anos="Presidente da URSS" k={1 - 0.6 * entre(g, mas, mas + 1)} />
        <Retrato x={1280} y={470} s={1 + 0.15 * entre(g, mas, mas + 1)} pessoa={v("yeltsin")} nome="Yeltsin" anos="O poder real" k={entre(g, de + 0.6, de + 1.2)} />
      </svg>
    </AbsoluteFill>
  );
};

export const I16Independencias: Cena = ({ de, dur }) => {
  const g = useG(de);
  const ordem: [string, string][] = [["UKR", "a ucrania a bielorrussia"], ["BLR", "a bielorrussia a moldavia"], ["MDA", "a moldavia o azerbaijao"], ["AZE", "o azerbaijao o uzbequistao"], ["UZB", "o uzbequistao o quirguistao"], ["KGZ", "o quirguistao em setembro"], ["EST", "reconhece a independencia"], ["LVA", "reconhece a independencia"], ["LTU", "reconhece a independencia"]];
  const tempo = (c: string) => { const o = ordem.find(([k]) => k === c); return o ? w(o[1], C8()) : 1e9; };
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={62} lat={52} z={1.6} cor={(c) => (REPUBLICAS.includes(c) ? mistura(VERM_SOV, CORES_15[REPUBLICAS.indexOf(c)] === VERM_SOV ? "#e8c860" : CORES_15[REPUBLICAS.indexOf(c)], c === "RUS" ? 0 : entre(g, tempo(c), tempo(c) + 0.6)) : undefined)}
        filhos={(z) => <>{ordem.map(([c]) => { const p = URSS.CENTRO[c]; return p && <text key={c} x={p[0]} y={p[1]} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={26 / z} fill="#f4ecda" stroke="#2a1a10" strokeWidth={4 / z} paintOrder="stroke" opacity={entre(g, tempo(c), tempo(c) + 0.4)}>{NOMES_REP[c]}</text>; })}</>} />
      <Grande g={g} em={de + 0.3} ate={w("a ucrania a bielorrussia", C8())} texto="Uma atrás da outra" y={820} tam={74} />
      <Data t={g} em={w("em setembro moscou")} ate={de + dur + 1} linha1="Setembro de 1991" linha2="Moscou reconhece os bálticos" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 9 ─────────────
export const J1Cap9: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="NOVE" titulo="O último Natal" fundo={<Kremlin t={g} />} />; };

export const J2Ucrania: Cena = ({ de, dur }) => {
  const g = useG(de), noventa = w("mais de noventa por cento");
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={34} lat={49} z={4} cor={(c) => (c === "UKR" ? mistura(VERM_SOV, "#e8c860", entre(g, noventa, noventa + 1)) : REPUBLICAS.includes(c) ? VERM_SOV : undefined)}
        filhos={(z) => <NomeMapa mapa={URSS} lon={31.5} lat={49} z={z} g={g} em={de + 0.5} texto="Ucrânia" />} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1º de dezembro de 1991" linha2="Referendo na Ucrânia" />
      <Numero t={g} em={w("mais de cinquenta milhoes")} ate={noventa} valor={50000000} prefixo="+ de " rotulo="pessoas · a 2ª maior república" y={720} />
      <Numero t={g} em={noventa} ate={de + dur + 1} valor={90} prefixo="+ de " sufixo="%" rotulo="pela independência" y={720} />
      <Grande g={g} em={w("sem a ucrania")} ate={de + dur + 1} texto="Sem a Ucrânia, não faz mais sentido" y={160} tam={66} />
    </AbsoluteFill>
  );
};

export const J3Cabana: Cena = ({ de, dur }) => {
  const g = useG(de);
  const tr: [keyof typeof E, string, number][] = [["yeltsin", "boris yeltsin da russia", 640], ["kravchuk", "leonid kravchuk", 960], ["shushkevich", "stanislau shushkevich", 1280]];
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Floresta t={g} />{tr.map(([id, f, x], i) => <g key={id} opacity={entre(g, w(f) - 0.2, w(f) + 0.4)}><Pessoa1990 x={x} y={960} s={0.65} {...v(id)} piscar={pisca(g, i)} virado={i === 2} /></g>)}</S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="8 de dezembro de 1991" linha2="Floresta de Belaveja, Bielorrússia" />
      {tr.map(([id, f], i) => <Rotulo key={id} t={g} em={w(f)} ate={tr[i + 1] ? w(tr[i + 1][1]) : de + dur + 1} nome={E[id].nome} sub={["Rússia", "Ucrânia", "Bielorrússia"][i]} />)}
    </AbsoluteFill>
  );
};

export const J4Fundadores: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={40} lat={54} z={2.4} cor={(c) => (["RUS", "UKR", "BLR"].includes(c) ? VERM_SOV : REPUBLICAS.includes(c) ? "#c89880" : undefined)} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="1922" linha2="Os três que fundaram a URSS" />
      <Grande g={g} em={de + 0.8} ate={de + dur + 1} texto="Rússia · Ucrânia · Bielorrússia" y={820} tam={70} />
    </AbsoluteFill>
  );
};

export const J5Assinam: Cena = ({ de, dur }) => {
  const g = useG(de), cei = w("a comunidade dos estados");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><rect x="-200" y="-200" width="2400" height="1500" fill="#6a4a2e" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x="-200" y={i * 90} width="2400" height="8" fill="#4a3220" />)}
        {(["yeltsin", "kravchuk", "shushkevich"] as const).map((id, i) => <Pessoa1990 key={id} x={600 + i * 360} y={1040} s={1} {...v(id)} gesto={0.3} objeto={i === 1 ? "papel" : "nenhum"} piscar={pisca(g, i)} />)}
        <Mesa x={960} y={820} larg={1300} /></S>
      <Frase t={g} em={w("a urss deixa de existir")} ate={cei} texto="“A URSS deixa de existir.”" fonte="Acordo de Belaveja" carimbo="8/12/1991" />
      <Conceito t={g} em={cei} ate={de + dur + 1} rotulo="NO LUGAR DELA" titulo="CEI" texto="Comunidade dos Estados Independentes" lado="dir" />
    </AbsoluteFill>
  );
};

export const J6Telefones: Cena = ({ de, dur }) => {
  const g = useG(de), bush = w("yeltsin liga para o presidente");
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <rect width={W / 2} height={H} fill="#3a4a44" /><rect x={W / 2} width={W / 2} height={H} fill="#2a3448" /><path d={`M${W / 2} 0 L${W / 2} ${H}`} stroke="#000" strokeWidth="10" />
        <Pessoa1990 x={480} y={1060} s={1.2} {...v("gorbachev")} gesto={0.9} piscar={pisca(g)} />
        <Telefone x={300} y={700} s={0.7} toca={g < bush ? 1 : 0} t={g} />
        <g opacity={entre(g, bush, bush + 0.6)}><Pessoa1990 x={1440} y={1060} s={1.2} {...v("bush")} gesto={0.9} piscar={pisca(g, 1)} /><Telefone x={1700} y={700} s={0.7} toca={1} t={g} /></g>
      </svg>
      <Rotulo t={g} em={w("shushkevich liga para gorbachev")} ate={de + dur + 1} nome="Gorbachev" sub="Recebe a ligação de Shushkevich" />
      <Rotulo t={g} em={bush} ate={de + dur + 1} nome="George Bush" sub="Recebe a ligação de Yeltsin" lado="dir" />
      <Grande g={g} em={w("quase ao mesmo tempo")} ate={bush} texto="Quase ao mesmo tempo" y={120} tam={64} />
    </AbsoluteFill>
  );
};

export const J7AlmaAta: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("em alma ata"), furia = w("gorbachev fica furioso");
  const onze = REPUBLICAS.filter((c) => !["EST", "LVA", "LTU", "GEO"].includes(c));
  return (
    <AbsoluteFill>
      {g < t0 - 0.3 ? <S z={lento(g, de, t0 - de)}><Escritorio t={g} /><Pessoa1990 x={960} y={1060} s={1.35} {...v("gorbachev")} fala={boca(g)} gesto={0.5 + 0.3 * Math.sin(g * 3)} piscar={pisca(g)} /></S>
        : <MapaPaises mapa={URSS} lon={65} lat={50} z={1.8} cor={(c) => (onze.includes(c) ? mistura(VERM_SOV, "#e8c860", entre(g, t0 + onze.indexOf(c) * 0.15, t0 + 0.5 + onze.indexOf(c) * 0.15)) : REPUBLICAS.includes(c) ? "#8a8078" : undefined)}
          filhos={(z) => <Pino mapa={URSS} lon={76.95} lat={43.24} z={z} g={g} em={t0} nome="Alma-Ata" sub="Cazaquistão" />} />}
      <Frase t={g} em={furia + 0.5} ate={t0 - 0.3} texto="“Três homens não podem dissolver um país inteiro.”" fonte="Gorbachev" />
      <Data t={g} em={t0} ate={de + dur + 1} linha1="21 de dezembro de 1991" linha2="Alma-Ata" />
      <Numero t={g} em={w("onze das quinze")} ate={de + dur + 1} valor={11} sufixo=" de 15" rotulo="repúblicas assinam o acordo" y={760} />
    </AbsoluteFill>
  );
};

export const J8SemPais: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.0, 1.2)}><Escritorio t={g} tom="#2a3430" /><Pessoa1990 x={960} y={1060} s={1.2} {...v("gorbachev")} piscar={pisca(g)} respira={g * 0.3} cabeca={-4} /></S>
      <Escuro k={0.4} />
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="Um presidente sem país" y={160} tam={84} />
    </AbsoluteFill>
  );
};

/** Gorbachev na mesa (o discurso de despedida). */
const Despedida: React.FC<{ g: number; falando?: boolean; assina?: number }> = ({ g, falando = true, assina = 0 }) => (
  <g>
    <Escritorio t={g} tom="#34423e" />
    <Pessoa1990 x={960} y={1060} s={1.45} {...v("gorbachev")} fala={boca(g, falando)} piscar={pisca(g)} respira={g * 0.3} gesto={assina ? 0.15 : 0.08} />
    <Mesa x={960} y={820} larg={760} />
    {assina > 0 && <path d={`M920 808 q20 ${-8 * assina} ${60 * assina} 0`} stroke="#1a1a3a" strokeWidth="4" fill="none" />}
  </g>
);

export const J9Discurso: Cena = ({ de, dur }) => {
  const g = useG(de), c9 = C9();
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.05, 1.2)} y={60}><Despedida g={g} /></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="25 de dezembro de 1991" linha2="19h · em rede nacional" />
      <ListaG g={g} itens={[[w("diz que deixa o cargo", c9), "“Deixo o cargo.”"], [w("o pais tinha tudo", c9), "“Tínhamos tudo, mas vivíamos pior.”"], [w("a sociedade estava sufocando", c9), "“A sociedade sufocava.”"], [w("o povo agora era livre", c9), "“Mas o povo agora é livre.”"]]} ate={de + dur + 1} x={1150} y={430} tam={42} />
    </AbsoluteFill>
  );
};

export const J10Maleta: Cena = ({ de, dur }) => {
  const g = useG(de), c9 = C9(), mal = w("a maleta nuclear vai", c9);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Despedida g={g} falando={false} assina={entre(g, de + 0.5, de + 2)} /><g opacity={entre(g, mal, mal + 0.5)}><Maleta x={1200 + 500 * entre(g, mal, mal + 2.5)} y={760} s={1.3} /></g></S>
      <Rotulo t={g} em={de + 0.5} ate={mal} nome="O último decreto" sub="O comando das armas nucleares" />
      <Conceito t={g} em={mal} ate={de + dur + 1} rotulo="O PODER" titulo="A maleta nuclear" texto="Vai para Boris Yeltsin" lado="dir" />
    </AbsoluteFill>
  );
};

export const J11Bandeira: Cena = ({ de, dur }) => {
  const g = useG(de), desce = entre(g, de + 0.3, de + dur - 0.5) * 240; void desce;
  return (
    <AbsoluteFill>
      <S z={1.6 - 0.2 * entre(g, de, de + dur)} x={-280} y={380}><Kremlin t={g} desce={desce} /></S>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="A bandeira vermelha desce" sub="25 de dezembro de 1991" />
    </AbsoluteFill>
  );
};

export const J12Morte: Cena = ({ de, dur }) => {
  const g = useG(de), c9 = C9(), mor = w("a uniao sovietica morre", c9);
  return (
    <AbsoluteFill>
      {g < mor ? <S z={lento(g, de, mor - de)}><Congresso t={g} /></S> : <Papel escuro />}
      <Rotulo t={g} em={de + 0.3} ate={mor} nome="26 de dezembro de 1991" sub="O parlamento soviético vota a própria dissolução" />
      <Numero t={g} em={mor} ate={w("sem guerra", c9)} valor={69} rotulo="anos · 1922 – 1991" y={300} />
      <ListaG g={g} itens={[[w("sem guerra", c9), "Sem guerra"], [w("sem invasao", c9), "Sem invasão"], [w("quase sem tiros", c9), "Quase sem tiros"]]} ate={de + dur + 1} x={760} y={300} tam={76} />
    </AbsoluteFill>
  );
};

// ───────────── EPÍLOGO ─────────────
export const K1Epilogo: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="EPÍLOGO" titulo="O que sobrou" fundo={<Kremlin t={g} bandeira="russia" />} />; };

export const K2Quinze: Cena = ({ de, dur }) => {
  const g = useG(de), ep = EP();
  const ditos: Record<string, string> = { RUS: "russia ucrania", UKR: "ucrania bielorrussia", BLR: "bielorrussia moldavia", MDA: "moldavia estonia", EST: "estonia letonia", LVA: "letonia lituania", LTU: "lituania georgia", GEO: "georgia armenia", ARM: "armenia azerbaijao", AZE: "azerbaijao cazaquistao", KAZ: "cazaquistao uzbequistao", UZB: "uzbequistao turcomenistao", TKM: "turcomenistao quirguistao", KGZ: "quirguistao e tajiquistao", TJK: "e tajiquistao" };
  const tt = (c: string) => w(ditos[c], ep);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={70} lat={53} z={1.35} cor={(c) => (REPUBLICAS.includes(c) ? mistura(VERM_SOV, CORES_15[REPUBLICAS.indexOf(c)], entre(g, tt(c), tt(c) + 0.4)) : undefined)}
        filhos={(z) => <>{REPUBLICAS.map((c) => { const p = c === "RUS" ? URSS.proj(95, 62) : URSS.CENTRO[c]; return p && <text key={c} x={p[0]} y={p[1]} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={(c === "RUS" ? 44 : 22) / z} fill="#f4ecda" stroke="#2a1a10" strokeWidth={4 / z} paintOrder="stroke" opacity={entre(g, tt(c), tt(c) + 0.3)}>{NOMES_REP[c]}</text>; })}</>} />
      <Grande g={g} em={de + 0.2} ate={tt("RUS")} texto="No lugar de um país, quinze" y={820} tam={72} />
    </AbsoluteFill>
  );
};

export const K3Liberdade: Cena = ({ de, dur }) => {
  const g = useG(de), terr = w("para outros foi o comeco");
  const livres = ["EST", "LVA", "LTU", "POL", "TCH", "DDR"];
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={20} lat={52} z={1.9} cor={(c) => (livres.includes(c) ? mistura("#dccba6", "#7aa86a", entre(g, de + 0.5, de + 2)) : REPUBLICAS.includes(c) ? "#c89880" : undefined)} />
      <Grande g={g} em={de + 0.3} ate={terr} texto="Para muitos, a liberdade" y={140} tam={78} />
      <Rotulo t={g} em={w("nunca quiseram estar ali")} ate={terr} nome="Bálticos, poloneses, tchecos, alemães do Leste" sub="Nunca quiseram estar ali" />
      <Grande g={g} em={terr} ate={de + dur + 1} texto="Para outros, uma década terrível" y={140} tam={70} />
    </AbsoluteFill>
  );
};

export const K4Noventa: Cena = ({ de, dur }) => {
  const g = useG(de), exp = w("a expectativa de vida");
  return (
    <AbsoluteFill>
      {g < exp ? <S z={lento(g, de, exp - de, 1.05, 1.15)}><Loja t={g} vazia /></S>
        : <><Papel escuro /><svg width={W} height={H} style={{ position: "absolute" }}><GraficoLinha x={360} y={300} larg={1200} alt={420} valores={[0.8, 0.78, 0.7, 0.45, 0.3, 0.5]} rotX={["1989", "1990", "1991", "1992", "1993", "1994"]} k={entre(g, exp, exp + 2.5)} titulo="Expectativa de vida dos homens russos" unidade="(tendência)" /></svg></>}
      <ListaG g={g} itens={[[w("os precos disparam"), "Preços disparam"], [w("as economias de uma vida"), "Economias viram pó"], [w("empresas do estado"), "Estatais vendidas por quase nada"], [w("ficam bilionarios"), "Nascem os bilionários"]]} ate={exp} x={100} y={100} tam={52} />
      <Carimbo g={g} em={exp + 2} ate={de + dur + 1} texto="DESPENCA" x={1300} y={720} />
    </AbsoluteFill>
  );
};

export const K5Fronteiras: Cena = ({ de, dur }) => {
  const g = useG(de), gu = w("viram motivo de guerra");
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={45} lat={50} z={2.2} cor={(c) => (REPUBLICAS.includes(c) ? CORES_15[REPUBLICAS.indexOf(c)] : undefined)}
        filhos={(z) => <>{[[33.8, 45.2], [46.7, 39.8], [44, 42.3], [29.4, 47], [38, 48]].map(([lo, la], i) => { const [x, y] = URSS.proj(lo, la), k = entre(g, gu + i * 0.3, gu + 0.5 + i * 0.3); return <g key={i} opacity={k}><circle cx={x} cy={y} r={34 / z} fill="none" stroke="#1a1210" strokeWidth={6 / z} /><path d={`M${x - 20 / z} ${y - 20 / z} L${x + 20 / z} ${y + 20 / z} M${x + 20 / z} ${y - 20 / z} L${x - 20 / z} ${y + 20 / z}`} stroke="#1a1210" strokeWidth={6 / z} /></g>; })}</>} />
      <Numero t={g} em={w("milhoes de russos acordam")} ate={gu} valor={25000000} prefixo="~" rotulo="russos vivendo fora da Rússia" y={760} />
      <Grande g={g} em={gu} ate={de + dur + 1} texto="Fronteiras de papel, guerras de verdade" y={820} tam={64} />
    </AbsoluteFill>
  );
};

export const K6Putin: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Escritorio t={g} bandeira="russia" tom="#3a4048" /><Pessoa1990 x={760} y={1060} s={1.35} {...v("putin")} piscar={pisca(g)} respira={g * 0.3} fala={boca(g, false)} /></S>
      <Rotulo t={g} em={w("vladimir putin")} ate={de + dur + 1} nome="Vladimir Putin" sub="Presidente da Rússia · ex-agente da KGB" lado="dir" />
      <Frase t={g} em={w("a maior catastrofe")} ate={de + dur + 1} texto="“A maior catástrofe geopolítica do século.”" fonte="Vladimir Putin, 2005" />
    </AbsoluteFill>
  );
};

export const K7Gorbachev: Cena = ({ de, dur }) => {
  const g = useG(de), quis = w("ele mesmo dizia");
  return (
    <AbsoluteFill><Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}><Retrato x={960} y={470} s={1.15} pessoa={{ ...v("gorbachev"), cabelo: "#e8e4dc", idade: 1, oculos: "aro" }} nome="Mikhail Gorbachev" anos="1931 – 2022" k={entre(g, de + 0.2, de + 1)} /></svg>
      <Rotulo t={g} em={w("no ocidente ele e lembrado")} ate={quis} nome="No Ocidente" sub="Acabou com a Guerra Fria sem um tiro" />
      <Rotulo t={g} em={w("na russia muita gente")} ate={quis} nome="Na Rússia" sub="O homem que perdeu o país" lado="dir" />
      <Frase t={g} em={quis} ate={de + dur + 1} texto="Nunca quis acabar com a União Soviética. Quis consertá-la." />
    </AbsoluteFill>
  );
};

export const K8Causas: Cena = ({ de, dur }) => {
  const g = useG(de), ep = EP();
  const itens: [string, string][] = [["foi uma economia", "Uma economia que não dava o básico"], ["foi o petroleo", "O petróleo que despencou"], ["foi uma guerra sem fim", "A guerra no Afeganistão"], ["que mostrou o tamanho da mentira", "Chernobyl e a mentira"], ["foi a liberdade de falar", "A liberdade antes da comida"], ["foram mais de cem povos", "Cem povos que não escolheram estar juntos"], ["e foi um golpe", "Um golpe que acabou de matá-la"]];
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={80} lat={52} z={1.25} cor={(c) => (REPUBLICAS.includes(c) ? "#6a2a24" : "#3a342c")} terra="#3a342c" mar="#141a1e" />
      <Escuro k={0.4} />
      <Frase t={g} em={de + 0.2} ate={w("foi uma economia", ep)} texto="O que matou a União Soviética?" centro tam={80} />
      <ListaG g={g} itens={[[w("nao foi uma guerra", ep), "Não foi uma guerra. Não foi uma bomba. Não foi um homem."]]} ate={w("foi uma economia", ep)} x={140} y={640} tam={44} />
      <ListaG g={g} itens={itens.map(([f, t]) => [w(f, ep), t] as [number, string])} ate={de + dur + 1} x={140} y={160} tam={52} />
    </AbsoluteFill>
  );
};

export const K9Casa: Cena = ({ de, dur }) => {
  const g = useG(de), cai = w("e a casa veio abaixo"), k = entre(g, cai, cai + 1.5);
  return (
    <AbsoluteFill>
      <S z={1.05 + 0.05 * entre(g, de, de + dur)}><g transform={`translate(0 ${k * 40}) rotate(${k * 2} 960 900)`}><Kremlin t={g} /></g></S>
      <Escuro k={0.3 + 0.4 * k} />
      <Grande g={g} em={de + 0.3} ate={cai} texto="Abriu a porta para arejar a casa" y={160} tam={70} />
      <Grande g={g} em={cai} ate={de + dur + 1} texto="E a casa veio abaixo." y={420} tam={100} />
    </AbsoluteFill>
  );
};

export const K10Final: Cena = ({ de, dur }) => {
  const g = useG(de), desce = entre(g, de + 2, de + dur - 1) * 240;
  return (
    <AbsoluteFill>
      <S z={1.5 - 0.3 * entre(g, de, de + dur)} x={-280} y={380}><Kremlin t={g} desce={desce} /></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="25 de dezembro de 1991" linha2="Moscou" />
      <Escuro k={entre(g, de + dur - 1.5, de + dur)} />
    </AbsoluteFill>
  );
};

export const K11CTA: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill><Papel escuro />
      <Frase t={g} em={de + 0.3} ate={de + dur + 1} texto="Para você, qual foi o golpe final na União Soviética?" centro tam={64} />
      <Grande g={g} em={w("se inscreve no canal")} ate={de + dur + 1} texto="Ecos da História" sub="Inscreva-se · a história completa, do começo ao fim" y={700} tam={72} />
    </AbsoluteFill>
  );
};
