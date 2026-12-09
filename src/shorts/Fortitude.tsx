// Short: Operação Fortitude, o exército de mentira que enganou Hitler.
import React from "react";
import { random } from "remotion";
import CAP from "../../public/shorts/fortitude/captions.json";
import { BustoD, TanqueInflavel, Soldado, Higgins, Navio, Ceu, Nuvem, Aviao, Tanque, FONTE as F16 } from "../diad/kitD";
import { CA, PraiaFundo } from "../diad/cenas1";
import { criaTempo, useG, vis, cam, Visor, Pop, Etiqueta, DataV, ListaV, CarimboV, Fala, Clarao, ShortV, entre, OURO, type Plano } from "./kitV";

const { w, FIM } = criaTempo(CAP);
type C = React.FC<{ de: number; dur: number }>;
const ALIADO = "#3f6e3a", CINZA = "#4a4a52";

/** Campo inglês: céu, grama, colinas, nuvens andando. */
const Campo: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Ceu id={id} cores={["#8fb0c8", "#dfe6d8"]} ate={700} />
    <Nuvem x={300 + t * 14} y={180} s={1.2} /><Nuvem x={1400 - t * 10} y={120} s={0.9} /><Nuvem x={900 + t * 6} y={260} s={0.7} op={0.7} />
    <path d="M-400 660 Q300 600 900 650 Q1500 600 2400 650 L2400 1500 L-400 1500Z" fill="#7f945c" />
    <path d="M-400 700 Q400 660 1000 700 Q1600 670 2400 700 L2400 1500 L-400 1500Z" fill="#748a52" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${random(`gx${i}`) * 2000} ${720 + random(`gy${i}`) * 380} l6 -14 l6 14`} stroke="#5f7444" strokeWidth="3" fill="none" />)}
  </g>
);
const Escuro: React.FC<{ cor?: string }> = ({ cor = "#2e2a26" }) => <rect x={-2000} y={-2000} width={6000} height={6000} fill={cor} />;
const Barraca: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={k}>
    <path d="M-110 0 L0 -120 L110 0Z" fill="#8a8458" /><path d="M0 -120 L110 0 L60 0Z" fill="#6e6a46" /><path d="M-18 0 L0 -50 L18 0Z" fill="#2a2a20" />
  </g>
);
const Caminhao: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={k}>
    <rect x="-150" y="-110" width="200" height="90" fill="#6b6a48" stroke="#a89870" strokeWidth="4" strokeDasharray="12 8" />
    <path d="M50 -80 L120 -80 L150 -40 L150 -20 L50 -20Z" fill="#5a5a3c" /><rect x="80" y="-74" width="34" height="28" fill="#9fb6c8" />
    {[-110, 0, 110].map((rx) => <circle key={rx} cx={rx} cy="-14" r="22" fill="#2a2a26" />)}
    <text x="-50" y="-55" textAnchor="middle" fontFamily={F16} fontWeight={900} fontSize="26" fill="#d8cfa8">LONA</text>
  </g>
);
const BarcoFalso: React.FC<{ x: number; y: number; s?: number; k: number; t: number }> = ({ x, y, s = 1, k, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2) * 4}) scale(${s * k})`} opacity={k}>
    <path d="M-160 -60 L160 -60 L130 0 L-140 0Z" fill="#8a7a5a" stroke="#c9b48a" strokeWidth="4" strokeDasharray="14 8" />
    <rect x="-40" y="-120" width="80" height="60" fill="#a8987a" /><path d="M-6 -170 L6 -170 L6 -120 L-6 -120Z" fill="#6a5a40" />
    <text x="0" y="-22" textAnchor="middle" fontFamily={F16} fontWeight={900} fontSize="26" fill="#3a2e20">MADEIRA</text>
  </g>
);
const Radio: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-200" y="-140" width="400" height="160" rx="12" fill="#2b2b28" /><rect x="-190" y="-130" width="380" height="20" fill="#3a3a36" />
    <circle cx="-120" cy="-60" r="36" fill="#6a6a60" /><circle cx="-30" cy="-60" r="36" fill="#6a6a60" />
    <path d={`M-120 -60 L${-120 + Math.cos(t * 2) * 26} ${-60 + Math.sin(t * 2) * 26}`} stroke="#ddd" strokeWidth="5" />
    <rect x="40" y="-100" width="130" height="70" fill="#d9b85a" opacity={0.6 + 0.3 * Math.sin(t * 9)} />
    <rect x="-6" y="-320" width="12" height="190" fill="#4a4a42" />
    {[0, 0.33, 0.66].map((k) => { const r = (t * 0.9 + k) % 1; return <circle key={k} cx="0" cy="-320" r={20 + r * 260} fill="none" stroke="#fff8ea" strokeWidth="5" opacity={1 - r} />; })}
  </g>
);
const Cruz: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 -90 L20 -90 L26 -26 L90 -20 L90 20 L26 26 L20 90 L-20 90 L-26 26 L-90 20 L-90 -20 L-26 -26Z" fill="#111" stroke="#d8d8d8" strokeWidth="8" />
  </g>
);
const MedalhaBR: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 -220 L50 -220 L40 -80 L-40 -80Z" fill="#c4304a" /><path d="M-12 -220 L12 -220 L10 -80 L-10 -80Z" fill="#9a9aa8" />
    <path d="M0 -80 L24 -24 L84 -14 L36 22 L52 84 L0 52 L-52 84 L-36 22 L-84 -14 L-24 -24Z" fill="#d9c27a" stroke="#8a7030" strokeWidth="6" />
    <circle r="26" fill="#c4304a" stroke="#8a7030" strokeWidth="5" />
  </g>
);
/** Silhueta pontilhada de informante inventado. */
const Fantasma: React.FC<{ x: number; y: number; k: number; t: number; i: number }> = ({ x, y, k, t, i }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 6}) scale(${k})`} opacity={k * 0.9}>
    <circle cy="-120" r="44" fill="none" stroke="#e8d8a8" strokeWidth="6" strokeDasharray="10 8" />
    <path d="M-80 20 Q-80 -60 0 -64 Q80 -60 80 20Z" fill="none" stroke="#e8d8a8" strokeWidth="6" strokeDasharray="10 8" />
    <text y="-100" textAnchor="middle" fontFamily={F16} fontWeight={900} fontSize="56" fill="#e8d8a8">?</text>
  </g>
);

// 1 · 1944: a maior invasão... e a arma era uma mentira (tanque de borracha inflando)
const S1: C = ({ de }) => {
  const g = useG(de), t = g - de, men = w("era uma mentira");
  const c = cam(g, [[de, 900, 640, 1.35], [men - 0.2, 900, 700, 1.5], [men + 2, 900, 740, 1.7]]);
  return (
    <>
      <Visor {...c}>
        <Campo t={t} id="f1" />
        <TanqueInflavel x={880} y={860} s={1.0} k={0.08 + 0.92 * entre(g, men, men + 1.6)} />
        {[0, 1].map((i) => <Soldado key={i} x={720 + i * 330} y={900} s={0.9} t={g} tipo="britanico" pose="parado" dir={i ? -1 : 1} />)}
      </Visor>
      <DataV g={g} em={de + 0.2} ate={w("a maior invasao")} l1="1944" l2="INGLATERRA" />
      <Pop g={g} em={w("a maior invasao")} ate={men - 0.1} texto="A MAIOR INVASÃO DA HISTÓRIA" y={260} tam={86} />
      <Pop g={g} em={men} ate={de + 99} texto="UMA MENTIRA" y={260} tam={130} cor="#ff6b5a" />
    </>
  );
};

// 2 · Hitler sabia que vinha, não sabia onde
const S2: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, onde = w("so nao sabia onde");
  const c = cam(g, [[de, 960, 600, 1.15], [de + dur, 960, 590, 1.3]]);
  return (
    <>
      <Visor {...c}>
        <Escuro cor="#2b2420" />
        <circle cx="960" cy="380" r="420" fill="#ffd9a0" opacity="0.07" />
        <BustoD id="hitler" x={960} y={700} s={1.15} pose={{ olhar: 0.2, sobrancelha: -0.4 }} semente={3} />
      </Visor>
      <Etiqueta g={g} em={de + 0.2} ate={onde} nome="HITLER" sub="Sabia que o ataque vinha" y={300} />
      <Pop g={g} em={onde} ate={de + dur + 1} texto="ONDE?" y={250} tam={200} cor="#ff6b5a" />
    </>
  );
};

// 3 · O caminho mais curto: Calais
const S3: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, cal = w("era calais"), acr = w("os aliados decidiram");
  const [cx, cy] = CA.proj(0.9, 50.4);
  const c = cam(g, [[de, cx, cy, 0.55], [cal, cx + 60, cy - 40, 0.75], [de + dur, cx + 80, cy - 40, 0.8]]);
  return (
    <>
      <Visor {...c}>
        <CA.Fundo>
          <CA.Seta pontos={[[1.3, 51.12], [1.6, 51.04], [1.82, 50.97]]} progresso={entre(g, w("o caminho mais curto"), cal)} cor="#a3201c" larg={22} />
          <CA.Cidade lon={-0.12} lat={51.5} nome="Inglaterra" em={0.2} tam={40} />
          <CA.Cidade lon={1.86} lat={50.95} nome="CALAIS" em={cal - de} tam={50} destaque />
          <CA.Cidade lon={-0.6} lat={49.3} nome="Normandia" em={0.5} tam={36} />
          <CA.Marca lon={1.6} lat={50.2} em={acr - de} texto="👁" tam={80} />
        </CA.Fundo>
      </Visor>
      <Pop g={g} em={de + 0.2} ate={cal} texto="O CAMINHO MAIS CURTO" y={250} tam={84} />
      <Pop g={g} em={cal} ate={acr} texto="CALAIS" y={250} tam={150} cor={OURO} sub="onde Hitler esperava a invasão" />
      <Pop g={g} em={acr} ate={de + dur + 1} texto="DEIXAR HITLER ACREDITAR" y={250} tam={80} fundo="rgba(26,18,14,.85)" />
    </>
  );
};

// 4 · Nasce a Operação Fortitude: o exército que não existe
const S4: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, nao = w("um exercito inteiro que nao existe");
  const [cx, cy] = CA.proj(0.9, 51.15);
  const c = cam(g, [[de, cx, cy, 0.9], [de + dur, cx, cy, 1.15]]);
  return (
    <>
      <Visor {...c}>
        <CA.Fundo>
          <CA.Area pontos={[[0.2, 51.45], [1.45, 51.4], [1.4, 51.05], [0.9, 50.92], [0.2, 50.8]]} cor={ALIADO} k={entre(g, w("no sudeste"), w("no sudeste") + 0.6)} />
          {Array.from({ length: 8 }, (_, i) => { const k = entre(g, nao + i * 0.12, nao + 0.3 + i * 0.12); const [x, y] = CA.proj(0.35 + (i % 4) * 0.27, 51.3 - Math.floor(i / 4) * 0.25); return <g key={i} opacity={k} transform={`translate(${x} ${y}) scale(${0.18 * k})`}><TanqueInflavel x={0} y={0} k={1} /></g>; })}
          <CA.Cidade lon={1.86} lat={50.95} nome="Calais" em={0} tam={34} />
        </CA.Fundo>
      </Visor>
      <CarimboV g={g} em={de + 0.25} ate={nao} texto="OPERAÇÃO FORTITUDE" y={270} tam={74} />
      <Pop g={g} em={nao} ate={de + dur + 1} texto="UM EXÉRCITO QUE NÃO EXISTE" y={250} tam={86} cor={OURO} />
    </>
  );
};

// 5 · Tanques de borracha, caminhões e barcos de lona, acampamentos vazios (câmera anda pelo campo)
const S5: C = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const tq = w("tanques de borracha"), bx = w("caminhoes e barcos"), ac = w("acampamentos vazios");
  const c = cam(g, [[de, 620, 640, 1.05], [bx - 0.3, 700, 640, 1.05], [bx + 0.4, 1150, 640, 1.05], [ac - 0.3, 1200, 640, 1.05], [ac + 0.4, 1600, 620, 1.0], [de + dur, 1620, 620, 1.05]]);
  return (
    <>
      <Visor {...c}>
        <Campo t={t} id="f5" />
        <TanqueInflavel x={600} y={930} s={1.0} k={entre(g, tq, tq + 1.5)} />
        {[0, 1].map((i) => <Soldado key={i} x={430 + i * 360} y={980} s={0.9} t={g} tipo="britanico" pose="parado" dir={i ? -1 : 1} />)}
        <Caminhao x={1080} y={860} s={0.9} k={entre(g, bx, bx + 0.4)} />
        <BarcoFalso x={1250} y={1000} s={0.9} k={entre(g, bx + 0.5, bx + 0.9)} t={g} />
        {[0, 1, 2, 3, 4].map((i) => <Barraca key={i} x={1480 + (i % 3) * 140} y={820 + Math.floor(i / 3) * 170} s={0.8} k={entre(g, ac + i * 0.12, ac + 0.3 + i * 0.12)} />)}
      </Visor>
      <ListaV g={g} ate={de + dur + 1} y={240} tam={62} itens={[[tq, "🎈 TANQUES DE BORRACHA"], [bx, "🚚 CAMINHÕES DE LONA"], [bx + 0.5, "⛵ BARCOS DE MADEIRA"], [ac, "⛺ ACAMPAMENTOS VAZIOS"]]} />
    </>
  );
};

// 6 · Visto do alto pelos aviões alemães: parecia uma força gigante
const S6: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, gig = w("parecia uma forca gigantesca");
  const c = cam(g, [[de, 960, 520, 0.9], [gig, 960, 600, 1.0], [de + dur, 960, 640, 1.08]]);
  return (
    <>
      <Visor {...c}>
        <rect x={-2000} y={-2000} width={6000} height={6000} fill="#7a9058" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-400 + i * 230} -500 L${-200 + i * 230} 1600`} stroke="#6c8250" strokeWidth="30" />)}
        {Array.from({ length: 42 }, (_, i) => { const k = i < 6 ? 1 : entre(g, gig + (i - 6) * 0.03, gig + 0.25 + (i - 6) * 0.03); return <g key={i} opacity={k} transform={`translate(${660 + (i % 6) * 110} ${280 + Math.floor(i / 6) * 120}) scale(${0.22 * k})`}><TanqueInflavel x={0} y={0} k={1} /></g>; })}
        <g transform={`translate(${1400 - t * 140} ${330 + t * 10})`}><Aviao x={0} y={0} s={1.3} dir={-1} tipo="alemao" /></g>
        <g opacity={0.9} stroke="#fff" strokeWidth="6" fill="none">
          <path d="M700 260 l0 -50 l50 0 M1220 260 l0 -50 l-50 0 M700 1040 l0 50 l50 0 M1220 1040 l0 50 l-50 0" />
          <path d="M940 650 l40 0 M960 630 l0 40" />
        </g>
      </Visor>
      <Etiqueta g={g} em={de + 0.2} ate={gig} nome="FOTO AÉREA ALEMÃ" sub="o que os pilotos viam" y={250} />
      <Pop g={g} em={gig} ate={de + dur + 1} texto="UMA FORÇA GIGANTESCA" y={250} tam={92} cor={OURO} sub="pronta para atravessar o mar" />
    </>
  );
};

// 7 · Patton: um general de verdade para o exército de mentira
const S7: C = ({ de, dur }) => {
  const g = useG(de), ver = w("um general de verdade"), pat = w("george patton");
  const c = cam(g, [[de, 960, 640, 1.1], [de + dur, 960, 600, 1.3]]);
  return (
    <>
      <Visor {...c}>
        <Escuro cor="#4a4f3a" />
        <circle cx="960" cy="420" r="520" fill="#ffd9a0" opacity="0.08" />
        <BustoD id="patton" x={960} y={700} s={1.15} pose={{ olhar: 0.1, boca: 0 }} semente={2} />
      </Visor>
      <Pop g={g} em={de + 0.2} ate={ver} texto="EXÉRCITO DE MENTIRA" y={250} tam={86} />
      <Pop g={g} em={ver} ate={pat} texto="GENERAL DE VERDADE" y={250} tam={92} cor={OURO} />
      <Etiqueta g={g} em={pat} ate={de + dur + 1} nome="GEORGE PATTON" sub="O americano mais temido pelos alemães" y={260} />
    </>
  );
};

// 8 · O rádio também mentia
const S8: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, fal = w("mensagens falsas"), fan = w("entre unidades que nao existiam");
  const c = cam(g, [[de, 960, 600, 1.15], [de + dur, 960, 640, 1.35]]);
  return (
    <>
      <Visor {...c}>
        <Escuro cor="#3a3028" /><rect x={-2000} y={840} width={6000} height={600} fill="#5a4630" />
        <Radio x={960} y={860} s={1.2} t={t} />
        {Array.from({ length: 8 }, (_, i) => { const k = (t * 0.6 + i / 8) % 1; return <text key={i} x={960 + (i % 2 ? 1 : -1) * k * 300} y={560 - k * 420} textAnchor="middle" fontFamily={F16} fontWeight={900} fontSize={54} fill="#d9b85a" opacity={(1 - k) * entre(g, fal - 0.3, fal)}>✉</text>; })}
      </Visor>
      <Pop g={g} em={de + 0.2} ate={fal} texto="O RÁDIO TAMBÉM MENTIA" y={250} tam={86} />
      <Pop g={g} em={fal} ate={fan} texto="MENSAGENS FALSAS" y={250} tam={100} cor={OURO} />
      <CarimboV g={g} em={fan} ate={de + dur + 1} texto="UNIDADES FANTASMAS" y={280} tam={70} />
    </>
  );
};

// 9 · O espião Garbo: agente duplo e a rede inventada
const S9: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, pj = w("juan pujol"), ach = w("os alemaes achavam"), ver = w("na verdade"), rede = w("tinha inventado");
  const c = cam(g, [[de, 960, 640, 1.15], [rede, 960, 640, 1.2], [rede + 1, 960, 640, 0.95], [de + dur, 960, 640, 1.0]]);
  return (
    <>
      <Visor {...c}>
        <Escuro cor="#2e2824" />
        <circle cx="960" cy="420" r="460" fill="#ffd9a0" opacity="0.07" />
        {Array.from({ length: 6 }, (_, i) => <Fantasma key={i} i={i} t={t} x={960 + (i % 2 ? 1 : -1) * (210 + Math.floor(i / 2) * 20)} y={500 + Math.floor(i / 2) * 230} k={entre(g, rede + 0.3 + i * 0.25, rede + 0.6 + i * 0.25)} />)}
        <BustoD id="garbo" x={960} y={720} s={1.05} pose={{ olhar: 0.3, sorriso: 0.3 }} semente={4} />
        <g opacity={vis(g, ach, ver)}><Cruz x={700} y={420} s={0.7} /></g>
      </Visor>
      <Pop g={g} em={de + 0.2} ate={pj} texto="O ESPIÃO" y={250} tam={110} />
      <Etiqueta g={g} em={pj} ate={ach + 0.2} nome="JUAN PUJOL" sub="codinome GARBO" y={260} />
      <Pop g={g} em={ach} ate={ver} texto="ESPIÃO DOS ALEMÃES?" y={250} tam={88} />
      <CarimboV g={g} em={ver} ate={rede} texto="AGENTE DUPLO" y={270} tam={96} />
      <Pop g={g} em={rede} ate={de + dur + 1} texto="INFORMANTES QUE NUNCA EXISTIRAM" y={240} tam={76} cor={OURO} />
    </>
  );
};

// 10 · Seis de junho: desembarque na Normandia
const S10: C = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const c = cam(g, [[de, 900, 560, 1.0], [de + dur, 1000, 600, 1.1]]);
  return (
    <>
      <Visor {...c}>
        <PraiaFundo t={t} id="f10" ceu={["#7a8a96", "#cfc6b2"]} forte={0.5} />
        <Navio x={600} y={600} s={0.6} t={t} atira={0.4} />
        <Navio x={1350} y={605} s={0.5} t={t} atira={1.2} />
        {[0, 1, 2].map((i) => <Higgins key={i} x={780 + i * 200} y={700 + t * 10 + i * 18} s={0.6} t={t} />)}
      </Visor>
      <DataV g={g} em={de + 0.1} ate={de + dur + 1} l1="6 DE JUNHO" l2="1944 · NORMANDIA" />
      <Clarao g={g} em={de + 0.05} />
    </>
  );
};

// 11 · Garbo avisa Berlim: é só uma distração
const S11: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, dis = w("isso e so uma distracao");
  const c = cam(g, [[de, 960, 680, 1.1], [de + dur, 960, 660, 1.2]]);
  return (
    <>
      <Visor {...c}>
        <Escuro cor="#3a3028" /><rect x={-2000} y={880} width={6000} height={600} fill="#5a4630" />
        <BustoD id="garbo" x={960} y={760} s={0.95} pose={{ olhar: 0.5, boca: 0.4 * Math.abs(Math.sin(t * 9)) * vis(g, dis, dis + 1.6) }} semente={4} />
        <Radio x={1150} y={990} s={0.6} t={t} />
      </Visor>
      <Etiqueta g={g} em={de + 0.2} ate={dis} nome="PARA BERLIM" sub="mensagem de Garbo" y={280} />
      <Fala g={g} em={dis} ate={de + dur + 1} texto="“Isso é só uma distração.”" fonte="GARBO, PARA OS ALEMÃES" y={250} tam={70} />
    </>
  );
};

// 12 · O ataque principal ainda vai ser em Calais (mapa)
const S12: C = ({ de, dur }) => {
  const g = useG(de);
  const [cx, cy] = CA.proj(0.6, 50.2);
  const c = cam(g, [[de, cx, cy, 0.6], [de + dur, cx + 100, cy - 50, 0.72]]);
  return (
    <>
      <Visor {...c}>
        <CA.Fundo>
          <CA.Seta pontos={[[1.0, 51.1], [1.5, 51.05], [1.8, 50.98]]} progresso={entre(g, de + 0.3, de + 1.6)} cor="#a3201c" larg={26} tracejada />
          <CA.Cidade lon={1.86} lat={50.95} nome="CALAIS" em={0.2} tam={52} destaque />
          <CA.Cidade lon={-0.6} lat={49.3} nome="Normandia" em={0} tam={38} />
          <CA.Marca lon={-0.6} lat={49.6} em={0.6} texto="distração?" tam={44} />
        </CA.Fundo>
      </Visor>
      <Pop g={g} em={de + 0.2} ate={de + dur + 1} texto="O ATAQUE DE VERDADE: CALAIS" y={250} tam={80} fundo="rgba(26,18,14,.85)" />
    </>
  );
};

// 13 · Hitler acredita: um exército inteiro parado em Calais
const S13: C = ({ de, dur }) => {
  const g = useG(de), t = g - de, sem = w("por semanas"), nun = w("que nunca chegou");
  const [cx, cy] = CA.proj(2.1, 50.75);
  const c = cam(g, [[de, 960, 600, 1.2], [sem - 0.4, 960, 590, 1.3], [sem, cx, cy, 1.1], [de + dur, cx, cy, 1.3]]);
  const mapa = entre(g, sem - 0.3, sem);
  return (
    <>
      {mapa < 1 && (
        <Visor {...c}>
          <Escuro cor="#2b2420" />
          <BustoD id="hitler" x={960} y={700} s={1.15} pose={{ olhar: -0.2, sorriso: 0.2 }} semente={3} />
        </Visor>
      )}
      {mapa > 0 && (
        <div style={{ position: "absolute", inset: 0, opacity: mapa }}>
          <Visor {...c}>
            <CA.Fundo>
              <CA.Area pontos={[[1.6, 51.1], [2.9, 51.15], [3.0, 50.4], [1.6, 50.3]]} cor={CINZA} op={0.4} k={1} />
              {Array.from({ length: 9 }, (_, i) => { const [x, y] = CA.proj(1.85 + (i % 3) * 0.32, 50.95 - Math.floor(i / 3) * 0.2); return <g key={i} transform={`translate(${x} ${y}) scale(0.17)`}><Tanque x={0} y={0} tipo="alemao" anda={false} dir={-1} /></g>; })}
              <CA.Cidade lon={1.86} lat={50.95} nome="Calais" em={0} tam={34} />
            </CA.Fundo>
          </Visor>
        </div>
      )}
      <Pop g={g} em={de + 0.15} ate={sem} texto="HITLER ACREDITA" y={250} tam={110} cor="#ff6b5a" />
      <Pop g={g} em={sem} ate={nun} texto="SEMANAS ESPERANDO" y={250} tam={96} />
      <CarimboV g={g} em={nun} ate={de + dur + 1} texto="NUNCA CHEGOU" y={280} tam={100} />
    </>
  );
};

// 14 · E Garbo? Medalha alemã... e britânica
const S14: C = ({ de, dur }) => {
  const g = useG(de), al = w("uma medalha da alemanha"), br = w("e outra da inglaterra");
  const c = cam(g, [[de, 960, 680, 1.1], [de + dur, 960, 680, 1.2]]);
  return (
    <>
      <Visor {...c}>
        <Escuro cor="#2e2824" />
        <circle cx="960" cy="420" r="460" fill="#ffd9a0" opacity="0.08" />
        <BustoD id="garbo" x={960} y={760} s={1.0} pose={{ olhar: 0, sorriso: 0.6 * entre(g, br, br + 0.6) }} semente={4} />
        <g opacity={entre(g, al, al + 0.3)}><Cruz x={810} y={560} s={0.75 + 0.1 * entre(g, al, al + 0.3)} /></g>
        <g opacity={entre(g, br, br + 0.3)}><MedalhaBR x={1110} y={600} s={0.6} /></g>
      </Visor>
      <Pop g={g} em={de + 0.1} ate={al} texto="E GARBO?" y={250} tam={130} cor={OURO} />
      <Pop g={g} em={al} ate={de + dur + 1} texto="CRUZ DE FERRO, DA ALEMANHA" y={250} tam={80} />
      <Pop g={g} em={br} ate={de + dur + 1} texto="E MEDALHA DOS INGLESES" y={350} tam={72} cor={OURO} />
    </>
  );
};

const PLANOS: Plano[] = [
  { a: "em mil novecentos", el: S1 },
  { a: "hitler sabia", el: S2 },
  { a: "o caminho mais curto", el: S3 },
  { a: "nasce a operacao fortitude", el: S4 },
  { a: "tanques de borracha", el: S5 },
  { a: "visto do alto", el: S6 },
  { a: "para comandar esse exercito", el: S7 },
  { a: "o radio tambem mentia", el: S8 },
  { a: "e havia o espiao", el: S9 },
  { a: "seis de junho", el: S10 },
  { a: "e garbo avisa berlim", el: S11 },
  { a: "o ataque principal", el: S12 },
  { a: "hitler acredita", el: S13 },
  { a: "e garbo", apos: w("que nunca chegou"), el: S14 },
];

export const FIM_FORTITUDE = FIM;
export const ShortFortitude: React.FC<{ hasAudio: boolean }> = ({ hasAudio }) => (
  <ShortV planos={PLANOS} w={w} FIM={FIM} captions={CAP} pasta="fortitude" trilha="tenso" hasAudio={hasAudio} />
);
