// Short: a chave dos binóculos do Titanic.
import React from "react";
import { random } from "remotion";
import CAP from "../../public/shorts/chave/captions.json";
import { Titanic, Iceberg, CeuNoite, MarNoite, Portico } from "../titanic/kitT";
import { CestoGavea, Ponte } from "../titanic/cenarios";
import { Pessoa1912, type Corpo1912 } from "../titanic/Pessoa1912";
import { ELENCO_TITANIC as E } from "../titanic/elenco";
import { criaTempo, useG, vis, pisca, cam, Visor, Pop, Etiqueta, DataV, NumeroV, CarimboV, Fala, Clarao, ShortV, entre, OURO, SERIF, type Plano } from "./kitV";

const { w, FIM } = criaTempo(CAP);
type C = React.FC<{ de: number; dur: number }>;
const P = (v: Corpo1912, g: number, f = 0) => ({ ...v, piscar: pisca(g, f), respira: g / 3 + f });
const BLAIR: Corpo1912 = { traje: "oficial", chapeu: "oficial", galoes: 2, bigode: "grosso", cabelo: "#4a3626", corBarba: "#4a3626", penteado: "curto" };
const FLEET = E.fleet.visual as Corpo1912;

/** Chave de latão antiga. */
const Chave: React.FC<{ x: number; y: number; s?: number; rot?: number; brilho?: number }> = ({ x, y, s = 1, rot = 0, brilho = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {brilho > 0 && <circle r="260" fill="#ffd98a" opacity={0.18 * brilho} />}
    <circle cx="-150" cy="0" r="70" fill="none" stroke="#a9802e" strokeWidth="34" />
    <circle cx="-150" cy="0" r="70" fill="none" stroke="#e0b75a" strokeWidth="12" />
    <rect x="-90" y="-16" width="300" height="32" rx="10" fill="#c99a3e" />
    <rect x="-90" y="-16" width="300" height="10" rx="5" fill="#ecc56a" />
    <path d="M150 16 L150 70 L178 70 L178 46 L196 46 L196 70 L214 70 L214 16Z" fill="#c99a3e" />
    <circle cx="-30" cy="0" r="20" fill="#a9802e" />
    <path d="M20 -6 L120 -6" stroke="#fff3c8" strokeWidth="4" opacity="0.6" />
  </g>
);
/** Etiqueta de papel presa à chave. */
const Etiq: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y}) rotate(${-12 + 4 * Math.sin(k * 6)})`} opacity={k}>
    <path d="M0 0 L0 90" stroke="#5a4a30" strokeWidth="3" />
    <path d="M-90 90 L90 90 L110 130 L90 250 L-90 250Z" fill="#efe6d2" stroke="#8a7a5a" strokeWidth="4" />
    <circle cx="0" cy="112" r="10" fill="#5a4a30" />
    <text x="0" y="175" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill="#2a2118">CROW'S</text>
    <text x="0" y="215" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill="#2a2118">NEST</text>
  </g>
);
const Fundo: React.FC<{ cor?: string }> = ({ cor = "#1a1410" }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill={cor} />;
const Holofote: React.FC = () => (
  <g><defs><radialGradient id="hol" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe3a8" stopOpacity="0.35" /><stop offset="1" stopColor="#ffe3a8" stopOpacity="0" /></radialGradient></defs><circle cx="960" cy="540" r="520" fill="url(#hol)" /></g>
);
const CeuDia: React.FC = () => (
  <g><defs><linearGradient id="cdV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb0c4" /><stop offset="1" stopColor="#d9e2e4" /></linearGradient></defs><rect x="-2000" y="-2000" width="6000" height="3000" fill="url(#cdV)" /></g>
);
const MarDia: React.FC<{ y: number; g: number }> = ({ y, g }) => (
  <g><rect x="-2000" y={y} width="6000" height="2000" fill="#4f7e98" />{Array.from({ length: 30 }, (_, i) => { const yy = y + 10 + i * i * 1.6, xx = ((random(`mv${i}`) * 2600 + g * (10 + i)) % 2600) - 300; return <path key={i} d={`M${xx} ${yy} q30 -6 60 0`} stroke="#9cc0d4" strokeWidth="3" fill="none" opacity="0.5" />; })}</g>
);
/** Armário de madeira com os binóculos atrás do vidro e o cadeado. */
const Armario: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-200" y="-260" width="400" height="460" rx="10" fill="#6a4426" stroke="#3a2412" strokeWidth="10" />
    <rect x="-160" y="-220" width="320" height="300" fill="#2a3036" opacity="0.85" />
    <g transform="translate(0 -80)">
      <rect x="-110" y="-40" width="90" height="80" rx="20" fill="#1a1a1c" /><rect x="20" y="-40" width="90" height="80" rx="20" fill="#1a1a1c" />
      <rect x="-30" y="-20" width="60" height="30" fill="#2a2a2c" /><circle cx="-65" cy="40" r="30" fill="#3a4a5a" /><circle cx="65" cy="40" r="30" fill="#3a4a5a" />
    </g>
    <path d="M-150 -210 L-60 -210 L-150 -120Z" fill="#fff" opacity="0.12" />
    <g transform={`translate(0 140) rotate(${Math.sin(t * 3) * 4})`}>
      <path d="M-30 0 Q-30 -50 0 -50 Q30 -50 30 0" stroke="#8a8a90" strokeWidth="12" fill="none" />
      <rect x="-44" y="-4" width="88" height="70" rx="10" fill="#c99a3e" /><circle cy="26" r="9" fill="#2a1a0a" /><rect x="-3" y="26" width="6" height="22" fill="#2a1a0a" />
    </g>
  </g>
);

// 1 · Esta pequena chave pode ter custado o Titanic
const K1: C = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const c = cam(g, [[de, 960, 580, 1.15], [de + dur, 960, 560, 1.35]]);
  return (
    <>
      <Visor {...c}><Fundo /><Holofote /><Chave x={990} y={580} s={0.5} rot={-30 + t * 6} brilho={1} /></Visor>
      <Pop g={g} em={de + 0.15} ate={de + dur + 1} texto="ESTA CHAVE" y={250} tam={130} cor={OURO} sub="pode ter custado o Titanic" />
    </>
  );
};

// 2 · Southampton, abril de 1912: o maior navio do mundo; mudança de última hora
const K2: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, mai = w("maior navio do mundo"), ult = w("de ultima hora");
  const c = cam(g, [[de, 860, 560, 0.95], [mai, 960, 600, 1.0], [de + dur, 1080, 640, 1.15]]);
  return (
    <>
      <Visor {...c}>
        <CeuDia /><MarDia y={760} g={g} />
        <Portico x0={300} x1={1700} base={760} alt={520} />
        <Titanic x={980} y={760} s={0.42} t={g} fumaca={0.6} />
        <rect x="-2000" y="840" width="6000" height="900" fill="#6a5e50" />
        {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${520 + i * 70 + Math.sin(g * 2 + i) * 4} 900)`}><rect x="-12" y="0" width="24" height="60" fill={["#2a2a2e", "#4a3a30", "#3a3a4a"][i % 3]} /><circle cy="-10" r="13" fill="#e6b893" /></g>)}
      </Visor>
      <DataV g={g} em={de + 0.15} ate={mai} l1="ABRIL DE 1912" l2="SOUTHAMPTON · INGLATERRA" />
      <Pop g={g} em={mai} ate={ult} texto="O MAIOR NAVIO DO MUNDO" y={260} tam={88} />
      <CarimboV g={g} em={ult} ate={de + dur + 1} texto="ÚLTIMA HORA" y={280} tam={96} />
    </>
  );
};

// 3 · David Blair, segundo oficial, é tirado do navio
const K3: C = ({ de, dur }) => {
  const g = useG(de), tir = w("e tirado do navio");
  const c = cam(g, [[de, 960, 520, 1.25], [de + dur, 960, 480, 1.4]]);
  return (
    <>
      <Visor {...c}>
        <Fundo cor="#3a3028" /><circle cx="960" cy="420" r="440" fill="#ffd9a0" opacity="0.08" />
        <rect x={-2000} y={880} width={6000} height={800} fill="#4a3a2c" />
        <Pessoa1912 x={960} y={1120} s={1.15} {...P(BLAIR, g)} olhar={0.1} />
      </Visor>
      <Etiqueta g={g} em={de + 0.2} ate={de + dur + 1} nome="DAVID BLAIR" sub="Segundo oficial" y={250} />
      <CarimboV g={g} em={tir} ate={de + dur + 1} texto="FORA DA VIAGEM" y={420} tam={76} />
    </>
  );
};

// 4 · Ele desce a rampa... e leva no bolso uma chave
const K4: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, bol = w("e leva no bolso");
  const anda = entre(g, de, bol + 0.2);
  const px = 860 + anda * 380, py = 820 + anda * 230;
  const c = cam(g, [[de, 1000, 600, 1.05], [bol - 0.2, px, py - 160, 1.1], [bol + 0.6, px - 10, py - 290, 2.6], [de + dur, px - 10, py - 290, 2.8]]);
  return (
    <>
      <Visor {...c}>
        <CeuDia />
        <rect x={-2000} y={-500} width={2700} height={2000} fill="#1c1c20" />
        {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={560} cy={200 + i * 120} r="16" fill="#3a3c40" />)}
        <rect x={-2000} y={1060} width={6000} height={800} fill="#6a5e50" />
        <path d="M620 760 L1500 1060 L1500 1080 L620 790Z" fill="#8a6a44" />
        <path d="M620 700 L1500 1000" stroke="#4a3a28" strokeWidth="8" />
        <Pessoa1912 x={px} y={py} s={0.75} {...P(BLAIR, g)} anda={anda < 1 ? g * 2 : 0} olhar={1} />
        <g opacity={entre(g, bol, bol + 0.5)}><Chave x={px + 18} y={py - 300} s={0.09} rot={70} brilho={1} /></g>
      </Visor>
      <Pop g={g} em={bol} ate={de + dur + 1} texto="NO BOLSO, SEM PERCEBER" y={250} tam={84} cor={OURO} />
    </>
  );
};

// 5 · A chave do armário dos binóculos
const K5: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, bin = w("onde ficavam os binoculos");
  const c = cam(g, [[de, 960, 560, 1.3], [bin, 960, 560, 1.2], [de + dur, 960, 600, 1.35]]);
  return (
    <>
      <Visor {...c}>
        <Fundo cor="#2a2018" /><Holofote />
        <g opacity={1 - entre(g, bin - 0.3, bin + 0.2)}><Chave x={980} y={560} s={0.48} rot={-20 + t * 5} brilho={1} /><Etiq x={1070} y={575} k={entre(g, de + 0.4, de + 0.9)} /></g>
        <g opacity={entre(g, bin - 0.3, bin + 0.2)}><Armario x={960} y={620} s={1.05} t={t} /></g>
      </Visor>
      <Pop g={g} em={de + 0.15} ate={bin} texto="A CHAVE DO ARMÁRIO" y={250} tam={96} />
      <Pop g={g} em={bin} ate={de + dur + 1} texto="DOS BINÓCULOS 🔭" y={250} tam={110} cor={OURO} sub="trancados lá dentro" />
    </>
  );
};

// 6 · O Titanic parte
const K6: C = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const c = cam(g, [[de, 900, 600, 0.95], [de + dur, 1100, 620, 1.05]]);
  return (
    <>
      <Visor {...c}>
        <CeuDia /><MarDia y={760} g={g} />
        <Titanic x={760 + t * 70} y={762} s={0.42} t={g} fumaca={1} />
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(${500 + ((t * 50 + i * 300) % 1100)} ${300 + i * 60})`} d={`M-20 ${Math.sin(g * 8 + i) * 6} Q-10 -8 0 0 Q10 -8 20 ${Math.sin(g * 8 + i) * 6}`} stroke="#2b2b30" strokeWidth="5" fill="none" />)}
      </Visor>
      <Pop g={g} em={de + 0.15} ate={de + dur + 1} texto="O TITANIC PARTE" y={260} tam={100} />
    </>
  );
};

// 7 · No cesto da gávea, os vigias olham a olho nu
const K7: C = ({ de, dur }) => {
  const g = useG(de), nu = w("a olho nu");
  const c = cam(g, [[de, 960, 300, 0.7], [nu - 0.6, 960, 620, 1.15], [de + dur, 960, 640, 1.3]]);
  return (
    <>
      <Visor {...c}>
        <CestoGavea t={g}>
          <Pessoa1912 x={790} y={1330} s={1.85} {...P(FLEET, g)} olhar={0.6} />
          <Pessoa1912 x={1110} y={1340} s={1.8} {...P(FLEET, g, 2)} cabelo="#6a4a30" pele="#e6b893" olhar={0.6} />
        </CestoGavea>
      </Visor>
      <Etiqueta g={g} em={de + 0.3} ate={nu} nome="CESTO DA GÁVEA" sub="no alto do mastro" y={250} />
      <CarimboV g={g} em={nu} ate={de + dur + 1} texto="SEM BINÓCULOS" y={270} tam={92} />
    </>
  );
};

// 8 · 14 de abril, quase meia-noite: sem lua, mar liso, iceberg quase invisível
const K8: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, lua = w("noite sem lua"), liso = w("mar liso"), inv = w("um iceberg e quase invisivel");
  const c = cam(g, [[de, 960, 540, 0.95], [inv, 1100, 620, 1.1], [de + dur, 1250, 680, 1.5]]);
  return (
    <>
      <Visor {...c}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        <g opacity={0.12 + 0.25 * entre(g, inv, inv + 1.5)}><Iceberg x={1250} y={722} s={0.45} noite forma={1} /></g>
        <g opacity={entre(g, inv + 0.5, inv + 1)}><circle cx="1250" cy="640" r={140 + 10 * Math.sin(g * 4)} fill="none" stroke="#e8c870" strokeWidth="5" strokeDasharray="16 10" /></g>
      </Visor>
      <DataV g={g} em={de + 0.15} ate={lua} l1="14 DE ABRIL" l2="QUASE MEIA-NOITE" />
      <Pop g={g} em={lua} ate={liso} texto="NOITE SEM LUA 🌑" y={260} tam={96} />
      <Pop g={g} em={liso} ate={inv} texto="MAR LISO COMO ESPELHO" y={260} tam={86} />
      <Pop g={g} em={inv} ate={de + dur + 1} texto="QUASE INVISÍVEL" y={260} tam={100} cor={OURO} />
    </>
  );
};

// 9 · Fleet vê a mancha, toca o sino três vezes, liga para a ponte
const K9: C = ({ de, dur }) => {
  const g = useG(de), sino = w("toca o sino"), ice = w("iceberg bem em frente");
  const toques = [sino + 0.2, sino + 0.7, sino + 1.2], ult = toques.filter((x) => g >= x).pop() ?? -9;
  const c = cam(g, [[de, 900, 640, 1.25], [sino, 960, 600, 1.15], [ice, 820, 640, 1.5], [de + dur, 820, 640, 1.6]]);
  return (
    <>
      <Visor {...c} tremor={g > sino && g < sino + 1.6 ? 3 : 0}>
        <CestoGavea t={g} sino={ult} gelo={1}>
          <Pessoa1912 x={790} y={1330} s={1.85} {...P(FLEET, g)} olhar={1} gesto={entre(g, ice - 0.6, ice) * 0.9} fala={g > ice && g < ice + 1.6 ? 0.5 + 0.4 * Math.sin(g * 14) : 0} />
          <Pessoa1912 x={1110} y={1340} s={1.8} {...P(FLEET, g, 2)} cabelo="#6a4a30" pele="#e6b893" olhar={1} />
        </CestoGavea>
      </Visor>
      <Etiqueta g={g} em={de + 0.2} ate={sino} nome="FREDERICK FLEET" sub="Vigia, 24 anos" y={250} />
      <Pop g={g} em={sino} ate={ice} texto="3 TOQUES DE SINO" y={260} tam={110} />
      <Fala g={g} em={ice} ate={de + dur + 1} texto="“Iceberg, bem em frente!”" fonte="FLEET, PELO TELEFONE" y={250} tam={74} />
    </>
  );
};

// 10 · O navio começa a virar: 37 segundos. Não dá tempo.
const K10: C = ({ de, dur }) => {
  const g = useG(de), seg = w("trinta e sete segundos"), nao = w("nao da tempo");
  const c = cam(g, [[de, 960, 620, 1.05], [de + dur, 960, 680, 1.2]]);
  return (
    <>
      <Visor {...c} tremor={g > nao ? 2 : 0}>
        <Ponte t={g} gelo={0.4 + 0.6 * entre(g, de, de + dur)} leme={entre(g, de + 0.2, nao)} telegrafo={1}>
          <Pessoa1912 x={960} y={1140} s={1.25} {...P(E.murdoch.visual as Corpo1912, g)} gesto={0.6 + 0.2 * Math.sin(g * 4)} olhar={1} />
        </Ponte>
      </Visor>
      <Pop g={g} em={de + 0.15} ate={seg} texto="VIRA TUDO!" y={260} tam={110} />
      <NumeroV g={g} em={seg} ate={nao} valor={37} rotulo="SEGUNDOS" y={230} contar={0.8} />
      <CarimboV g={g} em={nao} ate={de + dur + 1} texto="NÃO DÁ TEMPO" y={290} tam={78} rot={-5} />
    </>
  );
};

// 11 · O gelo raspa o casco e abre frestas
const K11: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, fr = w("e abre frestas");
  const c = cam(g, [[de, 1150, 640, 1.2], [de + dur, 1200, 680, 1.45]]);
  return (
    <>
      <Visor {...c} tremor={t < 1.8 ? (1.8 - t) * 4 : 0}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        <Titanic x={760 + t * 30} y={722} s={0.8} t={g} luzes={1} noite fumaca={0.5} />
        <Iceberg x={1420 - t * 40} y={724} s={0.75} noite forma={1} />
        {Array.from({ length: 22 }, (_, i) => { const f = (t * 0.6 + random(`pg${i}`)) % 1; return <rect key={i} x={1180 + random(`px${i}`) * 200 - f * 120} y={470 + f * f * 120} width={6 + random(`pw${i}`) * 10} height="6" fill="#d8e8f0" opacity={0.85} />; })}
      </Visor>
      <Clarao g={g} em={de + 0.05} />
      <Pop g={g} em={de + 0.2} ate={fr} texto="O GELO RASPA O CASCO" y={260} tam={86} />
      <Pop g={g} em={fr} ate={de + dur + 1} texto="FRESTAS EMBAIXO DA ÁGUA" y={260} tam={84} cor={OURO} />
    </>
  );
};

// 12 · Menos de três horas depois: no fundo; mais de 1.500 mortos
const K12: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, mor = w("mil e quinhentas");
  const afunda = entre(g, de, de + dur);
  const c = cam(g, [[de, 960, 560, 0.95], [de + dur, 960, 600, 1.05]]);
  return (
    <>
      <Visor {...c}>
        <CeuNoite t={g} />
        <g transform={`translate(-60 ${afunda * 220}) rotate(${-24 - 16 * afunda} 960 722)`}><Titanic x={960} y={722} s={0.42} t={g} noite luzes={1 - afunda} /></g>
        <MarNoite y={760} t={g} />
      </Visor>
      <Pop g={g} em={de + 0.15} ate={mor} texto="MENOS DE 3 HORAS" y={260} tam={100} />
      <NumeroV g={g} em={mor} ate={de + dur + 1} valor={1500} prefixo="+" rotulo="MORTOS" y={230} cor="#ff6b5a" />
    </>
  );
};

// 13 · Fleet sobreviveu; no inquérito: "a tempo de sair do caminho"
const K13: C = ({ de, dur }) => {
  const g = useG(de), sim = w("ele respondeu que sim");
  const c = cam(g, [[de, 960, 620, 1.4], [sim, 960, 600, 1.5], [de + dur, 960, 590, 1.6]]);
  return (
    <>
      <Visor {...c}>
        <Fundo cor="#4a3a2c" />
        <rect x="680" y="80" width="560" height="460" fill="#5a4634" stroke="#2e2016" strokeWidth="8" /><rect x="860" y="120" width="200" height="130" fill="#2a3a6a" />
        <text x="960" y="320" textAnchor="middle" fontFamily={SERIF} fontSize="38" fontWeight={700} fill="#f4ecda">Inquérito</text>
        <rect x={-2000} y={760} width={6000} height={800} fill="#3a2a1e" />
        <Pessoa1912 x={960} y={1120} s={1.1} {...P(FLEET, g)} chapeu="nenhum" traje="terno" cor="#2a2a2e" gesto={0.2} fala={g > sim - 0.2 && g < sim + 2.5 ? 0.4 + 0.3 * Math.sin(g * 13) : 0} />
        <rect x="560" y="940" width="800" height="40" fill="#5a3a20" />
      </Visor>
      <Etiqueta g={g} em={de + 0.2} ate={sim} nome="FLEET SOBREVIVEU" sub="Com binóculos, teria visto antes?" y={250} />
      <Fala g={g} em={sim} ate={de + dur + 1} texto="“Sim. A tempo de sair do caminho.”" fonte="FREDERICK FLEET, NO INQUÉRITO" y={240} tam={70} />
    </>
  );
};

// 14 · Os historiadores discutem até hoje
const K14: C = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const c = cam(g, [[de, 960, 560, 1.2], [de + dur, 960, 560, 1.35]]);
  return (
    <>
      <Visor {...c}>
        <Fundo cor="#2a2018" />
        <g transform={`translate(960 640) scale(0.68) rotate(${Math.sin(t * 2) * 8})`}>
          <rect x="-8" y="-260" width="16" height="320" fill="#a9802e" /><rect x="-260" y="-270" width="520" height="14" rx="6" fill="#c99a3e" />
          <circle cx="-240" cy="-120" r="70" fill="none" stroke="#c99a3e" strokeWidth="10" /><text x="-240" y="-95" textAnchor="middle" fontSize="70">🔭</text>
          <circle cx="240" cy="-120" r="70" fill="none" stroke="#c99a3e" strokeWidth="10" /><text x="240" y="-95" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="90" fill="#f4ecda">?</text>
          <rect x="-90" y="60" width="180" height="20" fill="#a9802e" />
        </g>
      </Visor>
      <Pop g={g} em={de + 0.15} ate={de + dur + 1} texto="VERDADE OU NÃO?" y={260} tam={110} cor={OURO} sub="os historiadores discutem até hoje" />
    </>
  );
};

// 15 · Mas a chave existe: leilão em 2007 por 90 mil libras
const K15: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, ano = w("em dois mil e sete"), lib = w("noventa mil libras");
  const mart = (x: number) => Math.max(0, 1 - Math.abs(g - x) / 0.15);
  const c = cam(g, [[de, 960, 560, 1.2], [de + dur, 960, 560, 1.5]]);
  return (
    <>
      <Visor {...c} tremor={mart(lib + 0.3) * 6}>
        <Fundo /><Holofote />
        <Chave x={980} y={540} s={0.5} rot={-18 + t * 3} brilho={1} />
        <Etiq x={1075} y={555} k={1} />
        <g transform={`translate(850 820) scale(0.7) rotate(${-30 + 40 * mart(lib + 0.3)})`} opacity={entre(g, ano, ano + 0.4)}><rect x="-14" y="0" width="28" height="200" fill="#6a4426" /><rect x="-80" y="-40" width="160" height="60" rx="14" fill="#8a5a30" /></g>
      </Visor>
      <Pop g={g} em={de + 0.15} ate={ano} texto="MAS A CHAVE EXISTE" y={260} tam={100} cor={OURO} />
      <DataV g={g} em={ano} ate={lib} l1="2007" l2="LEILÃO NA INGLATERRA" />
      <NumeroV g={g} em={lib} ate={de + dur + 1} valor={90000} prefixo="£ " rotulo="NOVENTA MIL LIBRAS" y={230} contar={0.9} tam={170} />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "esta pequena chave", el: K1 },
  { a: "southampton inglaterra", el: K2 },
  { a: "um deles o segundo oficial", el: K3 },
  { a: "ele desce a rampa", el: K4 },
  { a: "a chave do armario", el: K5 },
  { a: "o titanic parte", el: K6 },
  { a: "la no alto do mastro", el: K7 },
  { a: "catorze de abril", el: K8 },
  { a: "o vigia frederick fleet", el: K9 },
  { a: "o navio comeca a virar", el: K10 },
  { a: "o gelo raspa", el: K11 },
  { a: "menos de tres horas", el: K12 },
  { a: "fleet sobreviveu", el: K13 },
  { a: "os historiadores discutem", el: K14 },
  { a: "mas a chave existe", el: K15 },
];

export const ShortChave: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="chave" trilha="tenso" hasAudio={hasAudio} />
);
export const FIM_CHAVE = FIM;
