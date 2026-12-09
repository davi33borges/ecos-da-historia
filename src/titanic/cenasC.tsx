// Capítulo 4 (Onze e quarenta), Capítulo 5 (Os botes) e Capítulo 6 (O navio que estava perto).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { Titanic, NavioUm, Iceberg, CeuNoite, MarNoite, Bote, Foguete, CORT } from "./kitT";
import { CestoGavea, Ponte, SalaRadio, Caldeiras, ConvesBotes, CorteCasco } from "./cenarios";
import { Pessoa1912, type Corpo1912 } from "./Pessoa1912";
import { ELENCO_TITANIC as E } from "./elenco";
import { Rotulo, Data, Conceito, Frase, Numero, Alfinete } from "./textos";
import { w } from "./tempo";
import { type Cena, useG, pisca, vis, AT, LUGAR, Papel, Grande, ListaG, Carimbo, SERIF, TINTA, VERMELHO, DOURADO, PAPEL } from "./base";
import { CapituloCena } from "./cenasA";

const P = (v: Corpo1912, g: number, f = 0) => ({ ...v, piscar: pisca(g, f), respira: g / 3 + f });
/** Figurante de passageiro (roupa de 1912), variado pela semente. */
const passageiro = (i: number): Corpo1912 => {
  const mulher = i % 2 === 1;
  return mulher
    ? { traje: "vestido", cor: ["#5a3a4a", "#3a3a4a", "#6a5040", "#2e2a30"][i % 4], cabelo: ["#3a2a1e", "#8a6a3a", "#1e1612"][i % 3], penteado: "coque", chapeu: i % 3 ? "feminino" : "nenhum", corChapeu: "#2a2026", pluma: "#cbbca8" }
    : { traje: i % 3 ? "casaco" : "terno", cor: ["#2a2a2e", "#3a3530", "#4a4236"][i % 3], cabelo: ["#3a2a1e", "#5a4030", "#1e1612"][i % 3], penteado: "repartido", bigode: i % 4 === 0 ? "grosso" : undefined, chapeu: i % 5 === 0 ? "coco" : "nenhum" };
};
/** O Titanic visto de cima (proa para a direita). */
const NavioCima: React.FC<{ x: number; y: number; s?: number; rot?: number; luzes?: boolean; botes?: { lado: 1 | -1; k: number; cheio: number }[] }> = ({ x, y, s = 1, rot = 0, luzes = true, botes = [] }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-500 -40 Q-520 0 -500 40 L380 46 Q480 40 520 0 Q480 -40 380 -46Z" fill="#1a1a1e" />
    <path d="M-440 -30 L340 -32 L340 32 L-440 30Z" fill="#c9c8c0" />
    {[-190, -60, 70, 200].map((fx) => <ellipse key={fx} cx={fx} cy="0" rx="26" ry="18" fill={CORT.chamine} stroke="#141414" strokeWidth="6" />)}
    {[[-360, -1], [-310, -1], [-260, -1], [250, -1], [290, -1], [330, -1], [-360, 1], [-310, 1], [-260, 1], [250, 1], [290, 1], [330, 1]].map(([bx, l], i) => <rect key={i} x={bx - 16} y={l * 38 - 6} width="32" height="12" rx="5" fill="#f4f2ea" />)}
    {luzes && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-470 + i * 32} cy={i % 2 ? -42 : 42} r="3" fill={CORT.luz} />)}
    {botes.map((b, i) => <g key={`b${i}`} transform={`translate(${-300 + i * 140} ${b.lado * (60 + b.k * 260)})`} opacity={b.k > 0 ? 1 : 0}><rect x="-36" y="-12" width="72" height="24" rx="10" fill="#e8e4d8" /><rect x="-30" y="-8" width={60 * b.cheio} height="16" rx="6" fill={b.cheio < 0.6 ? "#c9a45a" : "#3a6a3a"} /></g>)}
  </g>
);

export const C1Cap4 = CapituloCena("QUATRO", "Onze e quarenta");

// O sino de novo, mais perto
export const C2Sino: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const s0 = de + 0.6, toques = [s0, s0 + 0.55, s0 + 1.1], ult = toques.filter((x) => g >= x).pop() ?? -9;
  return (
    <AbsoluteFill>
      <Camera z={1.6 + 0.2 * entre(t, 0, dur)} x={-300} y={20}>
        <CestoGavea t={g} sino={ult} gelo={1}><Pessoa1912 x={790} y={1330} s={1.85} {...P(E.fleet.visual, g)} olhar={1} gesto={entre(g, s0 + 1.4, s0 + 2) * 0.9} /><Pessoa1912 x={1110} y={1340} s={1.8} {...P(E.fleet.visual, g, 2)} cabelo="#6a4a30" olhar={1} /></CestoGavea>
      </Camera>
      <Data t={g} em={de + 0.2} ate={de + dur} linha1="23h39" linha2="14 de abril de 1912" />
      <Frase t={g} em={w("iceberg bem a frente", 600) - 0.2} ate={de + dur + 0.3} texto="“Iceberg, bem à frente!”" tam={70} />
    </AbsoluteFill>
  );
};

// Murdoch: leme e máquinas a ré
export const C3Murdoch: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const rev = w("reverter as maquinas", 600);
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.1 * entre(t, 0, dur)} x={60 * entre(t, 0, dur)}>
        <Ponte t={g} gelo={1} telegrafo={1 - 0.0 * entre(g, rev, rev + 0.6)} leme={entre(g, de + 0.8, de + 3)}>
          <Pessoa1912 x={700} y={1120} s={1.35} {...P(E.murdoch.visual, g)} gesto={0.6 + 0.2 * Math.sin(g * 4)} olhar={1} cabeca={Math.sin(g * 5) * 2} fala={entre(g, de + 0.3, de + 1) * (0.4 + 0.4 * Math.sin(g * 14)) * (1 - entre(g, rev + 1, rev + 1.3))} />
          <Pessoa1912 x={1150} y={1140} s={1.3} traje="marinheiro" cor="#252b3c" penteado="curto" cabelo="#4a3626" olhar={-1} piscar={pisca(g, 1)} respira={g / 3} gesto={0.5} virado />
        </Ponte>
      </Camera>
      <Rotulo t={g} em={w("william murdock") - 0.3} ate={de + dur} nome="William Murdoch" sub="Primeiro oficial, de serviço" />
      <ListaG g={g} ate={de + dur} x={1180} y={120} tam={40} itens={[[de + 1.2, "leme todo a bombordo"], [rev, "máquinas a ré"]]} />
    </AbsoluteFill>
  );
};

// Visto de cima: a proa desvia... não deu
export const C4Desvio: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const nao = w("nao deu", 600);
  const vira = entre(g, de, nao + 1) * -14;
  const avan = entre(g, de, de + dur);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.15 * entre(t, 0, dur)}>
        <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#0d1826" />
        {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${random(`wx${i}`) * W} ${random(`wy${i}`) * H} l40 0`} stroke="#2a4058" strokeWidth="2" />)}
        <g transform="translate(1250 470) scale(1.1)"><path d="M-120 -40 L-60 -110 L40 -90 L120 -20 L90 80 L-20 110 L-110 60Z" fill="#c8dce6" /><path d="M-60 -110 L40 -90 L0 0 L-110 60 L-120 -40Z" fill="#9fbccc" /></g>
        <NavioCima x={360 + avan * 380} y={560 - avan * 40} s={0.82} rot={vira} />
        <path d={`M${360 + avan * 380 + 430} ${560 - avan * 40 - 30} L1150 470`} stroke={VERMELHO} strokeWidth="3" strokeDasharray="10 8" opacity={entre(g, nao, nao + 0.3)} />
      </Camera>
      <Grande g={g} em={w("parece que deu tempo", 600)} ate={nao} texto="parece que deu tempo…" tam={64} y={880} />
      <Carimbo g={g} em={nao} ate={de + dur + 1} texto="NÃO DEU" x={760} y={820} tam={70} />
    </AbsoluteFill>
  );
};

// O gelo raspa o lado direito; pedaços caem no convés
export const C5Raspa: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ped = w("pedacos de gelo", 600), brinca = w("ha quem brinque", 600);
  const tr = t < 2 ? (2 - t) * 4 : 0;
  return (
    <AbsoluteFill>
      <Camera z={1.25 + 0.15 * entre(t, 0, dur)} x={-200} y={-60} tremor={tr}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        <Titanic x={760 + t * 30} y={722} s={0.8} t={g} luzes={1} noite fumaca={0.5} />
        <Iceberg x={1420 - t * 40} y={724} s={0.75} noite forma={1} />
        {Array.from({ length: 26 }, (_, i) => { const f = ((g - de) * 0.6 + random(`pg${i}`)) % 1; return <rect key={i} x={1180 + random(`px${i}`) * 200 - f * 120} y={470 + f * f * 120} width={6 + random(`pw${i}`) * 10} height="6" fill="#d8e8f0" opacity={g > ped - 2 ? 0.9 : 0.3} />; })}
        {g > brinca - 0.5 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${1290 + i * 34} 595)`}><path d="M-6 0 L6 0 L5 -20 L-5 -20Z" fill={["#3a3530", "#5a4a3a", "#2e3440"][i]} /><circle cy="-25" r="5.5" fill="#d8aa86" /><path d={`M4 -16 L${12 + Math.sin(g * 6 + i) * 5} -26`} stroke="#3a3530" strokeWidth="3" /></g>)}
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={ped} nome="Lado direito do navio" sub="O iceberg passa raspando" />
      <Grande g={g} em={w("mal sentem o tranco", 600) - 0.3} ate={ped} texto="muitos mal sentem o tranco" tam={52} y={90} />
      <Grande g={g} em={brinca} ate={de + dur} texto="há quem brinque com o gelo" tam={52} y={90} />
    </AbsoluteFill>
  );
};

// Embaixo d'água: chapas amassadas e frestas ao longo de 90 metros
export const C6Frestas: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const fr = w("abriu frestas", 600), m90 = w("quase 90 metros", 600);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.08 * entre(t, 0, dur)} y={-30 * entre(t, 0, dur)}>
        <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#081420" />
        <rect x="-600" y="-600" width={W + 1200} height="780" fill="#0d1a28" />
        <path d="M-600 180 L2600 180" stroke="#4a6a88" strokeWidth="3" />
        <text x="80" y="160" fontFamily={SERIF} fontSize="30" fontWeight={700} fill="#8aaac0">linha d'água</text>
        <path d="M-100 200 L1440 200 Q1520 240 1540 330 L1500 640 L-100 640Z" fill="#1c1c22" />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-60 + i * 100} 200 L${-60 + i * 100} 640`} stroke="#2e2e36" strokeWidth="4" />)}
        {[300, 420, 540].map((y) => <path key={y} d={`M-100 ${y} L1520 ${y}`} stroke="#2e2e36" strokeWidth="4" />)}
        {Array.from({ length: 64 }, (_, i) => <circle key={i} cx={-50 + (i % 16) * 100} cy={210 + Math.floor(i / 16) * 120} r="3" fill="#3e3e48" />)}
        <path d="M1480 120 L1820 160 L1900 420 L1760 700 L1500 680 L1560 360Z" fill="#2a5470" opacity="0.85" />
        {Array.from({ length: 6 }, (_, i) => { const x = 1460 - i * 130, k = entre(g, fr + i * 0.25, fr + i * 0.25 + 0.4); return <g key={i} opacity={k}><path d={`M${x} ${260 + (i % 2) * 40} l-90 6 l-40 -4`} stroke="#9ed0e8" strokeWidth="5" fill="none" />{Array.from({ length: 5 }, (_, j) => { const f = ((g * 1.5 + j / 5) % 1); return <circle key={j} cx={x - 40 - f * 120} cy={266 + (i % 2) * 40 + f * 60} r={5 + f * 8} fill="#9ed0e8" opacity={0.6 * (1 - f)} />; })}</g>; })}
        <g opacity={entre(g, m90, m90 + 0.5)}><path d="M1460 400 L760 400" stroke={DOURADO} strokeWidth="5" /><path d="M1460 380 L1460 420 M760 380 L760 420" stroke={DOURADO} strokeWidth="5" /></g>
      </Camera>
      <Grande g={g} em={de + 0.3} ate={fr} texto="embaixo da linha da água" tam={56} y={80} />
      <Numero t={g} em={m90} ate={de + dur} valor={90} prefixo="~" rotulo="metros de frestas no casco" y={620} tam={110} />
      <Conceito t={g} em={fr} ate={m90 - 0.2} rotulo="O DANO" titulo="Não foi um rasgo" texto="O gelo amassou as chapas e abriu frestas estreitas entre elas" topo={720} />
    </AbsoluteFill>
  );
};

// Os cinco primeiros compartimentos
export const C7Cinco: Cena = ({ de, dur }) => {
  const g = useG(de);
  const ag = (i: number) => (i < 5 ? entre(g, de + 0.3 + i * 0.25, de + 2.5 + i * 0.25) * (0.9 - i * 0.12) : 0);
  return (
    <AbsoluteFill>
      <Camera z={1.05}><CorteCasco t={g} agua={Array.from({ length: 16 }, (_, i) => ag(i))} rasgo={entre(g, de, de + 1)} /></Camera>
      <Grande g={g} em={de + 0.4} ate={de + dur} texto="a água entra em 5 compartimentos" tam={58} y={120} cor={TINTA} />
    </AbsoluteFill>
  );
};

// Sala de caldeiras 6: o jato e a porta estanque
export const C8Caldeira: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const jato = w("um jato de agua", 600), porta = w("a porta estanque", 600);
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.08 * entre(t, 0, dur)} tremor={g > jato && g < jato + 0.8 ? 6 : 0}>
        <Caldeiras t={g} agua={entre(g, jato, jato + 0.4)} porta={entre(g, porta, porta + 2.2)} nivel={entre(g, jato, de + dur) * 0.25}>
          {Array.from({ length: 5 }, (_, i) => { const corre = entre(g, jato + 0.5 + i * 0.2, porta + 1.5); return <Pessoa1912 key={i} x={260 + i * 190 + corre * 1250} y={1020 - corre * 40} s={0.75} traje="foguista" cabelo="#2a2018" penteado="curto" bigode={i % 2 ? "grosso" : undefined} pele={["#d8a882", "#c89870", "#e0b08c"][i % 3]} anda={corre > 0 && corre < 1 ? g * 2.4 + i : 0} gesto={corre > 0 ? 0.8 : 0.4 * Math.abs(Math.sin(g * 3 + i))} piscar={pisca(g, i)} />; })}
        </Caldeiras>
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={jato + 1.5} nome="Sala de caldeiras nº 6" sub="Os foguistas alimentam as fornalhas" />
      <Grande g={g} em={porta} ate={de + dur} texto="a porta estanque se fecha" tam={54} y={90} />
    </AbsoluteFill>
  );
};

// A sala do correio
export const C9Correio: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const nivel = entre(g, de, de + dur) * 0.35;
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.06 * entre(t, 0, dur)}>
        <rect width={W} height={H} fill="#5a4a38" />
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, c) => <rect key={`${r}${c}`} x={80 + c * 150} y={80 + r * 110} width="130" height="90" fill="#6a5844" stroke="#3a2a1c" strokeWidth="4" />))}
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={90 + (i % 12) * 150} y={100 + Math.floor(i / 12) * 110} width="110" height="60" fill={PAPEL} opacity="0.85" />)}
        <path d="M1560 1080 L1760 560 L1820 560 L1620 1080Z" fill="#3a2a1c" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={1600 + i * 22} y={1000 - i * 60} width="70" height="10" fill="#6a5844" />)}
        <rect x="0" y="800" width={W} height="300" fill="#4a3a2a" />
        {Array.from({ length: 5 }, (_, i) => { const f = ((g - de) * 0.18 + i / 5) % 1; const x = 300 + f * 1350, y = 1000 - Math.max(0, (x - 1560) / 200) * 440; return <g key={i}><Pessoa1912 x={x} y={y} s={0.7} traje="terno" cor="#2e3440" cabelo="#3a2a1e" penteado="repartido" bigode={i % 2 ? "fino" : undefined} anda={g * 2 + i} gesto={0.7} piscar={pisca(g, i)} /><ellipse cx={x + 64} cy={y - 262} rx="40" ry="30" fill="#c8b490" stroke="#8a7650" strokeWidth="3" /></g>; })}
        <rect x="-100" y={1080 - nivel * 400} width={W + 200} height={nivel * 400 + 10} fill="#1d3a4a" opacity="0.85" />
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={de + dur} nome="Sala do correio" sub="Cinco funcionários salvam as cartas" />
    </AbsoluteFill>
  );
};

// Lembra da conta? Com cinco, a água transborda de um compartimento para o outro
export const C10Conta: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const quatro = w("aguentava ate quatro", 600), cinco = w("com cinco", 600), forma = w("de uma forminha", 600);
  const incl = entre(g, cinco + 1, cinco + 4) * -5;
  const ag = (i: number) => {
    if (g < cinco) return i < 4 ? 0.7 * entre(g, quatro, quatro + 1) : 0;
    if (i < 5) return 0.75 + 0.25 * entre(g, cinco, cinco + 3);
    return entre(g, cinco + 2 + (i - 5) * 1.3, cinco + 3.2 + (i - 5) * 1.3);
  };
  return (
    <AbsoluteFill>
      <Camera z={1.05}><g transform={`rotate(${incl} ${W / 2} 600)`}><CorteCasco t={g} agua={Array.from({ length: 16 }, (_, i) => ag(i))} destaque={g > cinco ? 5 : 4} /></g></Camera>
      <Grande g={g} em={de + 0.2} ate={quatro} texto="lembra da conta?" tam={66} y={110} cor={TINTA} />
      <Grande g={g} em={quatro} ate={cinco} texto="aguentava até 4" tam={66} y={110} cor={TINTA} />
      <Grande g={g} em={cinco} ate={forma - 0.5} texto="com 5, a proa afunda" tam={66} y={110} cor={VERMELHO} />
      <Grande g={g} em={forma - 0.5} ate={de + dur} texto="e a água passa por cima das paredes" tam={56} y={110} cor={VERMELHO} />
    </AbsoluteFill>
  );
};

// Andrews faz as contas: uma hora, talvez uma hora e meia
export const C11Andrews: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const contas = w("faz as contas", 600), hora = w("mais uma hora", 600);
  return (
    <AbsoluteFill>
      <Camera z={1.06 + 0.1 * entre(t, 0, dur)} x={-40 * entre(t, 0, dur)}>
        <Ponte t={g}>
          <Pessoa1912 x={720} y={1120} s={1.35} {...P(E.andrews.visual, g)} objeto="papel" gesto={0.5 + 0.1 * Math.sin(g * 1.5)} olhar={1} fala={g > hora - 1 && g < hora + 3 ? 0.3 + 0.4 * Math.abs(Math.sin(g * 9)) : 0} />
          <Pessoa1912 x={1180} y={1120} s={1.35} {...P(E.smith.visual, g, 2)} olhar={-1} virado cabeca={g > hora ? -4 : 0} />
        </Ponte>
      </Camera>
      <Rotulo t={g} em={de + 0.2} ate={hora - 0.8} nome="Thomas Andrews" sub="Desce e vê os compartimentos" />
      <Frase t={g} em={hora - 0.5} ate={de + dur} texto="“Uma hora. Talvez uma hora e meia.”" fonte="Andrews ao capitão Smith" tam={60} />
    </AbsoluteFill>
  );
};

// O Titanic vai afundar (pausa)
export const C12Sentenca: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.1 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        <g transform={`rotate(${1.5 * entre(t, 0, dur)} 1100 722)`}><Titanic x={900} y={730} s={0.7} t={g} luzes={1} noite /></g>
      </Camera>
      <Grande g={g} em={de + 0.4} ate={de + dur + 0.5} texto="O Titanic vai afundar." tam={96} y={140} />
    </AbsoluteFill>
  );
};

export const C13Cap5 = CapituloCena("CINCO", "Os botes");

// Meia-noite: preparar os botes, pedir socorro
export const C14MeiaNoite: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.06 * entre(t, 0, dur)}>
        <ConvesBotes t={g}>
          {[300, 900, 1500].map((bx, i) => <g key={i}><path d={`M${bx - 60} 820 L${bx - 60} 560 Q${bx - 60} 520 ${bx - 20} 520 M${bx + 140} 820 L${bx + 140} 560 Q${bx + 140} 520 ${bx + 100} 520`} stroke="#e4e0d4" strokeWidth="12" fill="none" /><Bote x={bx + 40} y={600 + Math.sin(g + i) * 2} s={0.7} t={0} n={0} rema={false} /><rect x={bx - 110} y="540" width="300" height={60 * (1 - entre(g, de + 1 + i * 0.6, de + 2 + i * 0.6))} fill="#8a8478" /></g>)}
          {Array.from({ length: 6 }, (_, i) => <Pessoa1912 key={i} x={200 + i * 300} y={1000} s={0.7} traje="marinheiro" cor="#252b3c" penteado="curto" cabelo="#3a2a1e" gesto={0.5 + 0.3 * Math.sin(g * 3 + i)} anda={i % 2 ? g * 1.5 : 0} piscar={pisca(g, i)} />)}
          <Pessoa1912 x={960} y={1060} s={0.85} {...P(E.smith.visual, g)} gesto={0.6} />
        </ConvesBotes>
      </Camera>
      <Data t={g} em={de + 0.2} ate={de + dur} linha1="Meia-noite" linha2="15 de abril de 1912" />
      <ListaG g={g} ate={de + dur} x={120} y={120} tam={42} itens={[[de + 0.8, "preparar os botes"], [w("pedi socorro", 600), "pedir socorro pelo rádio"]]} />
    </AbsoluteFill>
  );
};

// 20 botes para 2.200 pessoas
export const C15Contas: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const pess = w("duas mil e duzentas", 600), fica = w("mais de mil vao ficar", 600);
  const n = 220, salvo = 118;
  return (
    <AbsoluteFill>
      <Papel />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {Array.from({ length: 20 }, (_, i) => <path key={i} transform={`translate(${170 + i * 80} 300)`} d="M-30 0 L30 0 L24 16 L-24 16Z" fill="#f7f3e8" stroke={TINTA} strokeWidth="3" opacity={entre(g, de + 0.5 + i * 0.05, de + 0.8 + i * 0.05)} />)}
        {Array.from({ length: n }, (_, i) => { const k = entre(g, pess + i * 0.006, pess + 0.3 + i * 0.006); const fora = i >= salvo && g > fica; return <circle key={i} cx={170 + (i % 22) * 72} cy={420 + Math.floor(i / 22) * 52} r="14" fill={fora ? VERMELHO : TINTA} opacity={k * (fora ? 1 : 0.85)} />; })}
      </svg>
      <Grande g={g} em={de + 0.4} ate={de + dur} texto="20 botes · 2.200 pessoas" tam={64} y={130} cor={TINTA} />
      <div style={{ position: "absolute", left: 0, width: W, top: 980, textAlign: "center", fontFamily: SERIF, fontSize: 40, fontWeight: 700, color: VERMELHO, opacity: entre(g, fica, fica + 0.5) }}>cada ponto = 10 pessoas · mesmo com os botes cheios, mais de mil ficam para trás</div>
    </AbsoluteFill>
  );
};

// O primeiro bote desce quase vazio
export const C16PrimeiroBote: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const desce = w("desce o primeiro bote", 600), cap = w("tem lugar para 65", 600), leva = w("leva umas vinte e oito", 600);
  const baixa = entre(g, desce, de + dur) * 420;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.08 * entre(t, 0, dur)} y={-baixa * 0.3}>
        <ConvesBotes t={g} frente={<g><path d={`M820 520 L820 ${600 + baixa} M1100 520 L1100 ${600 + baixa}`} stroke="#d8d4c8" strokeWidth="3" /><Bote x={960} y={640 + baixa} s={0.95} t={g} n={7} rema={false} /></g>}>
          {Array.from({ length: 5 }, (_, i) => <Pessoa1912 key={i} x={300 + i * 330} y={1000} s={0.72} {...P(passageiro(i), g, i)} olhar={i < 2 ? 1 : -1} virado={i > 2} />)}
        </ConvesBotes>
      </Camera>
      <Data t={g} em={w("quarenta e cinco minutos", 600) - 0.3} ate={cap} linha1="00h45" linha2="O primeiro bote desce" />
      <div style={{ position: "absolute", right: 120, top: 140, width: 560, fontFamily: SERIF, opacity: vis(g, cap, de + dur + 0.5), background: "rgba(16,12,8,.6)", padding: 24, borderRadius: 8 }}>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 4, color: "#e6d2a8" }}>BOTE 7</div>
        <div style={{ height: 44, background: "rgba(239,230,210,.3)", marginTop: 12, position: "relative" }}><div style={{ width: `${(28 / 65) * 100 * entre(g, leva, leva + 1)}%`, height: "100%", background: DOURADO }} /></div>
        <div style={{ fontSize: 46, fontWeight: 700, color: "#f4ecda", marginTop: 10 }}>{g > leva ? "~28" : "?"} de 65 lugares</div>
      </div>
    </AbsoluteFill>
  );
};

// O navio iluminado parece mais seguro
export const C17Seguro: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)} x={-80 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={700} t={g} />
        <g transform={`rotate(${1.8} 900 702)`}><Titanic x={760} y={708} s={0.8} t={g} luzes={1} noite /></g>
        <Bote x={1600} y={820} s={0.45} t={g} n={5} />
      </Camera>
      <Grande g={g} em={de + 0.3} ate={w("la fora esta frio", 600)} texto="muita gente não acredita" tam={60} y={110} />
      <Grande g={g} em={w("parece muito mais seguro", 600) - 0.5} ate={de + dur} texto="o navio parece mais seguro do que um barquinho" tam={48} y={110} />
    </AbsoluteFill>
  );
};

/** Violino tocado (desenho simples). */
const Violino: React.FC<{ x: number; y: number; g: number; f?: number }> = ({ x, y, g, f = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(-30)`}><ellipse rx="34" ry="16" fill="#8a4a1e" /><rect x="30" y="-4" width="60" height="8" fill="#2a1a10" /><path d={`M${-30 + Math.sin(g * 5 + f) * 25} -40 L${10 + Math.sin(g * 5 + f) * 25} 40`} stroke="#d8c8a0" strokeWidth="3" /></g>
);
// A banda toca no salão; passageiros de pijama e casaco de pele
export const C18Banda: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const pij = w("passageiros de primeira classe sobem", 600);
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.08 * entre(t, 0, dur)} x={-50 * entre(t, 0, dur)}>
        <rect width={W} height={H} fill="#6a5034" />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={30 + i * 270} y="100" width="230" height="460" fill="#7a5e3e" stroke="#4a3420" strokeWidth="6" />)}
        {[400, 960, 1520].map((cx) => <g key={cx}><path d={`M${cx} 0 L${cx} 80`} stroke="#c8a060" strokeWidth="4" /><circle cx={cx} cy="100" r="34" fill="#fff0c0" /><circle cx={cx} cy="100" r="90" fill="#fff0c0" opacity="0.15" /></g>)}
        <rect x="0" y="640" width={W} height="440" fill="#8a6a48" />
        {[0, 1, 2, 3].map((i) => <g key={i}><Pessoa1912 x={240 + i * 170} y={980} s={0.85} traje="terno" cor="#1e1c22" cabelo={["#3a2a1e", "#5a4030", "#1e1612", "#6a4a30"][i]} penteado="repartido" bigode={i % 2 ? "fino" : undefined} piscar={pisca(g, i)} respira={g / 3} cabeca={Math.sin(g * 2 + i) * 3} gesto={0.45} /><Violino x={285 + i * 170} y={625} g={g} f={i} /></g>)}
        {Array.from({ length: 5 }, (_, i) => { const k = entre(g, pij + i * 0.3, pij + 1.5 + i * 0.3); return <Pessoa1912 key={i} x={1900 - k * (750 - i * 150)} y={1000} s={0.8} {...P(i % 2 ? { traje: "casaco", cor: "#8a7a6a", cabelo: "#3a2a1e", penteado: "repartido" } : { traje: "vestido", cor: ["#c9b8d0", "#6a4a3a", "#d8ccb8"][i % 3], cabelo: "#5a3a2a", penteado: "coque" }, g, i)} olhar={-1} virado anda={k > 0 && k < 1 ? g * 1.3 : 0} />; })}
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={pij} nome="A banda do navio" sub="Música animada para manter a calma" />
      <Grande g={g} em={pij} ate={de + dur} texto="de pijama e casaco de pele, reclamando do frio" tam={46} y={90} />
    </AbsoluteFill>
  );
};

// Mulheres e crianças primeiro: duas interpretações (visto de cima)
export const C19Ordem: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ent = w("entendem a ordem", 600), lt = w("de um lado do navio", 600), md = w("do outro lado", 600);
  const botes = [0, 1, 2, 3, 4].flatMap((i) => [
    { lado: -1 as const, k: entre(g, lt + 1 + i * 1, lt + 2.5 + i * 1), cheio: 0.35 + 0.08 * i },
    { lado: 1 as const, k: entre(g, md + 0.5 + i * 0.8, md + 2 + i * 0.8), cheio: 0.7 + 0.05 * i },
  ]);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#0d1826" />
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${random(`ox${i}`) * W} ${random(`oy${i}`) * H} l40 0`} stroke="#2a4058" strokeWidth="2" />)}
        <NavioCima x={W / 2} y={H / 2} s={1.3} botes={botes} />
      </Camera>
      <Grande g={g} em={de + 0.3} ate={lt} texto="“mulheres e crianças primeiro”" sub={g > ent ? "dois oficiais, dois jeitos de entender" : undefined} tam={64} y={90} />
      <Rotulo t={g} em={lt} ate={de + dur} nome="Bombordo · Lightoller" sub="Só mulheres e crianças, botes com lugares vazios" y={840} />
      <div style={{ position: "absolute", right: 110, top: 70, textAlign: "right", fontFamily: SERIF, opacity: vis(g, md, de + dur) }}>
        <div style={{ fontWeight: 700, fontSize: 52, color: "#f4ecda", textShadow: "0 2px 12px #000" }}>Estibordo · Murdoch</div>
        <div style={{ fontWeight: 600, fontSize: 25, color: "#e6d2a8", letterSpacing: 4, textTransform: "uppercase" }}>Homens entram se não há mulheres por perto</div>
      </div>
    </AbsoluteFill>
  );
};

// A terceira classe: labirinto e portões
export const C20Labirinto: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const por = w("alguns portoes", 600);
  const paredes = Array.from({ length: 26 }, (_, i) => ({ x: 120 + (i % 7) * 260, y: 160 + Math.floor(i / 7) * 210, v: random(`lb${i}`) > 0.5 }));
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.12 * entre(t, 0, dur)} y={-20 * entre(t, 0, dur)}>
        <rect width={W} height={H} fill="#e9dfc6" />
        <rect x="100" y="140" width="1720" height="840" fill="none" stroke={TINTA} strokeWidth="10" />
        {paredes.map((p, i) => <path key={i} d={p.v ? `M${p.x} ${p.y} L${p.x} ${p.y + 200}` : `M${p.x} ${p.y} L${p.x + 240} ${p.y}`} stroke={TINTA} strokeWidth="8" />)}
        {[0, 1, 2].map((i) => <g key={i} opacity={entre(g, por + i * 0.4, por + i * 0.4 + 0.3)}>{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${560 + i * 520 + k * 14} 400 L${560 + i * 520 + k * 14} 560`} stroke={VERMELHO} strokeWidth="6" />)}</g>)}
        {Array.from({ length: 14 }, (_, i) => { const f = ((g * 0.06 + random(`lp${i}`)) % 1); const x = 160 + f * 1600, y = 220 + (i % 4) * 210 + Math.sin(g + i) * 20; return <circle key={i} cx={x} cy={y} r="14" fill="#8a6a50" />; })}
        <text x="1800" y="120" textAnchor="end" fontFamily={SERIF} fontSize="34" fontWeight={700} fill={TINTA}>↑ convés dos botes</text>
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={de + dur} nome="Terceira classe" sub="Longe dos botes, nos andares de baixo" />
      <ListaG g={g} ate={de + dur} x={1150} y={720} tam={40} claro={false} itens={[[w("muitos passageiros nao falam", 600), "muitos não falam inglês"], [por, "portões entre as classes fechados"]]} />
    </AbsoluteFill>
  );
};

// O casal Straus fica junto
export const C21Straus: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const rec = w("recusa o lugar", 600), viveu = w("viveu a vida inteira", 600), juntos = w("os dois ficam juntos", 600);
  const volta = entre(g, rec + 0.4, viveu + 1.5);
  return (
    <AbsoluteFill>
      <Camera z={1.08 + 0.18 * entre(g, juntos - 1, de + dur)} x={140 * entre(g, juntos - 1, de + dur)}>
        <ConvesBotes t={g} frente={<Bote x={1500} y={760} s={0.9} t={g} n={8} rema={false} />}>
          <Pessoa1912 x={760} y={1000} s={0.9} {...P(E.isidor.visual, g)} olhar={1} gesto={0.15} />
          <Pessoa1912 x={1300 - volta * 440} y={1000} s={0.88} {...P(E.ida.visual, g, 2)} olhar={-1} virado anda={volta > 0 && volta < 1 ? g * 1.2 : 0} />
          {Array.from({ length: 3 }, (_, i) => <Pessoa1912 key={i} x={1640 + i * 90} y={990} s={0.7} {...P(passageiro(i + 3), g, i)} olhar={-1} />)}
        </ConvesBotes>
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={rec + 1} nome="Isidor e Ida Straus" sub="Casados havia 41 anos" />
      <Frase t={g} em={viveu - 0.3} ate={juntos + 0.4} texto="“Vivemos juntos todos esses anos. Aonde você for, eu vou.”" fonte="Ida Straus, segundo testemunhas" tam={58} />
      <Grande g={g} em={juntos + 0.4} ate={de + dur} texto="os dois ficam juntos no convés" tam={54} y={100} />
    </AbsoluteFill>
  );
};

// Bote 6: Molly Brown; bote 8: a condessa ao leme
export const C22Molly: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const mb = w("margaret brown", 600), b8 = w("no bot 8", 600);
  const cam8 = entre(g, b8 - 0.4, b8 + 0.8);
  return (
    <AbsoluteFill>
      <Camera z={1.15} x={-cam8 * 700 + 120}>
        <CeuNoite t={g} /><MarNoite y={640} t={g} />
        <Titanic x={500} y={650} s={0.4} t={g} luzes={1} noite />
        <g transform="translate(860 860) scale(1.6)"><Bote x={0} y={0} s={1} t={g} n={9} />
          <Pessoa1912 x={-40} y={-30} s={0.18} {...P(E.molly.visual, g)} gesto={0.4 + 0.2 * Math.sin(g * 4)} fala={0.3 + 0.3 * Math.abs(Math.sin(g * 7))} />
          <Pessoa1912 x={110} y={-30} s={0.18} traje="marinheiro" cor="#252b3c" chapeu="marinheiro" cabelo="#3a2a1e" penteado="curto" virado gesto={0.5 + 0.2 * Math.sin(g * 3)} />
        </g>
        <g transform="translate(1660 880) scale(1.5)"><Bote x={0} y={0} s={1} t={g + 1} n={8} />
          <Pessoa1912 x={130} y={-30} s={0.18} traje="vestido" cor="#3a3036" cabelo="#2a1e18" penteado="coque" chapeu="feminino" corChapeu="#1e1a1e" pluma="#d8d0c0" gesto={0.3} virado />
        </g>
      </Camera>
      <Rotulo t={g} em={mb - 0.3} ate={b8 - 0.4} nome="Margaret “Molly” Brown" sub="Bote 6 · a “inafundável”" />
      <Grande g={g} em={w("manda as mulheres", 600)} ate={b8 - 0.4} texto="manda as mulheres remarem" tam={48} y={90} />
      <Rotulo t={g} em={b8 + 0.4} ate={de + dur} nome="Condessa de Rothes" sub="Bote 8 · assume o leme" lado="dir" />
    </AbsoluteFill>
  );
};

// Lowe dispara para o alto
export const C23Lowe: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const tiro = w("dispara tiros", 600);
  const tiros = [tiro + 0.3, tiro + 1.0, tiro + 1.6];
  const flash = tiros.some((x) => g > x && g < x + 0.12);
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.1 * entre(t, 0, dur)} tremor={flash ? 5 : 0}>
        <ConvesBotes t={g} inclina={-3} frente={<Bote x={1300} y={760} s={1} t={g} n={10} rema={false} />}>
          {Array.from({ length: 12 }, (_, i) => <Pessoa1912 key={i} x={120 + i * 110 + Math.sin(g * 2 + i) * 6} y={1000 + (i % 2) * 20} s={0.7} {...P(passageiro(i), g, i)} olhar={1} gesto={0.3 * Math.abs(Math.sin(g + i))} />)}
          <Pessoa1912 x={1540} y={1010} s={0.85} {...P(E.lowe.visual, g)} gesto={entre(g, tiro - 0.3, tiro + 0.1)} virado />
          {flash && <circle cx={1468} cy={560} r="30" fill="#fff6d0" />}
        </ConvesBotes>
      </Camera>
      <Rotulo t={g} em={w("harold low", 600) - 0.3} ate={de + dur} nome="Harold Lowe" sub="Quinto oficial" lado="dir" />
      <Grande g={g} em={de + 0.3} ate={tiro} texto="a multidão aumenta no convés" tam={48} y={90} />
    </AbsoluteFill>
  );
};

export const C24Cap6 = CapituloCena("SEIS", "O navio que estava perto");

// CQD e SOS
const MORSE: Record<string, string> = { C: "-.-.", Q: "--.-", D: "-..", S: "...", O: "---" };
export const C25SOS: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const cqd = w("c q d", 800), sos = w("s o s", 800);
  const Linha: React.FC<{ txt: string; em: number; y: number }> = ({ txt, em, y }) => (
    <div style={{ position: "absolute", left: 0, width: W, top: y, textAlign: "center", fontFamily: SERIF, opacity: vis(g, em, de + dur + 1) }}>
      <div style={{ fontSize: 110, fontWeight: 700, color: "#f4ecda", letterSpacing: 30, textShadow: "0 4px 20px #000" }}>{txt}</div>
      <div style={{ fontSize: 64, color: DOURADO, letterSpacing: 10, fontWeight: 700 }}>{txt.split("").map((c) => MORSE[c]).join("   ").split("").map((c, i) => <span key={i} style={{ opacity: entre(g, em + i * 0.05, em + i * 0.05 + 0.1) }}>{c === "-" ? "—" : c === "." ? "•" : " "}</span>)}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Camera z={1.1 + 0.1 * entre(t, 0, dur)} y={-80}>
        <SalaRadio t={g} faisca={1} papeis={20}><Pessoa1912 x={720} y={1150} s={1.25} {...P(E.phillips.visual, g)} gesto={0.35 + 0.08 * Math.sin(g * 22)} /></SalaRadio>
      </Camera>
      <div style={{ position: "absolute", inset: 0, background: "rgba(10,8,6,.45)", opacity: entre(g, cqd - 0.3, cqd) }} />
      <Linha txt="CQD" em={cqd} y={200} />
      <Linha txt="SOS" em={sos} y={520} />
      <Rotulo t={g} em={de + 0.2} ate={cqd - 0.2} nome="Jack Phillips" sub="Envia o pedido de socorro" />
    </AbsoluteFill>
  );
};

// O Carpathia responde, a 93 km
export const C26Carpathia: Cena = ({ de, dur }) => {
  const g = useG(de);
  const cam = AT.useFoco([-48, 43, 2.2], [-49.6, 41.5, 6.5], 0, 2.5);
  const [tx, ty] = AT.proj(...LUGAR.naufragio), [cx, cy] = AT.proj(...LUGAR.carpathia);
  return (
    <AbsoluteFill>
      <Camera {...cam}>
        <AT.Fundo terra="#d9c49a" mar="#5e7f92" />
        <Alfinete x={tx} y={ty} z={cam.z} t={g} em={de} nome="Titanic" lado={-1} />
        <Alfinete x={cx} y={cy} z={cam.z} t={g} em={de + 1} nome="Carpathia" sub="a cerca de 93 km" />
        <AT.Seta pontos={[LUGAR.carpathia, LUGAR.naufragio]} progresso={entre(g, w("93 quilometros", 800), de + dur)} cor={VERMELHO} larg={2} tracejada />
      </Camera>
    </AbsoluteFill>
  );
};

// Rostron corre no escuro entre icebergs
export const C27Rostron: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const corre = w("desviando de icebergs", 800);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={700} t={g * 3} />
        {[0, 1, 2, 3].map((i) => <Iceberg key={i} x={((1900 + i * 600 - t * 160) % 2400) - 200} y={702} s={0.2 + (i % 2) * 0.1} noite forma={i % 2} />)}
        <NavioUm x={820} y={705} s={0.75} t={g * 2} luzes={1} noite fumaca={1} chamine="#c8452a" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${1200 - i * 60} ${712 + i * 4} q-60 8 -140 4`} stroke="#9fb6d0" strokeWidth="3" fill="none" opacity={0.4 - i * 0.05} />)}
      </Camera>
      <Rotulo t={g} em={de + 0.2} ate={de + dur} nome="Arthur Rostron" sub="Capitão do Carpathia" />
      <ListaG g={g} ate={corre + 1} x={1100} y={120} tam={40} itens={[[w("desligar o aquecimento", 800), "aquecimento e água quente desligados"], [w("todo o vapor", 800), "todo o vapor para as máquinas"]]} />
      <Grande g={g} em={corre + 0.5} ate={de + dur} texto="mais rápido do que fora feito para andar" tam={46} y={110} />
    </AbsoluteFill>
  );
};

// Quase 4 horas; cobertores, sopa e médicos
export const C28Preparo: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.08 * entre(t, 0, dur)}>
        <Ponte t={g}>
          <Pessoa1912 x={760} y={1120} s={1.35} {...P(E.rostron.visual, g)} gesto={0.5 + 0.1 * Math.sin(g * 2)} olhar={1} fala={0.2 + 0.3 * Math.abs(Math.sin(g * 6))} />
          <Pessoa1912 x={1200} y={1120} s={1.3} traje="oficial" cor="#1a1e2a" galoes={2} chapeu="oficial" cabelo="#4a3626" penteado="repartido" olhar={-1} piscar={pisca(g, 1)} respira={g / 3} virado />
        </Ponte>
      </Camera>
      <Numero t={g} em={de + 0.2} ate={de + 3.5} valor={4} prefixo="quase " rotulo="horas até chegar" y={110} tam={110} dur={0.6} />
      <ListaG g={g} ate={de + dur} x={1080} y={120} tam={40} itens={[[w("sopa quente", 800) - 1.2, "cobertores"], [w("sopa quente", 800), "sopa quente e café"], [w("tres medicos", 800), "3 médicos: um para cada classe"]]} />
    </AbsoluteFill>
  );
};

// As luzes de um navio parado; os foguetes
export const C29Foguetes: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const fog = w("dispara foguetes brancos", 800);
  const n = Math.min(8, Math.max(0, Math.floor((g - fog) / 0.6) + 1));
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={760} t={g} />
        <circle cx="1560" cy="752" r="4" fill={CORT.luz} /><circle cx="1576" cy="750" r="3" fill="#fff" /><circle cx="1568" cy="752" r={22 + 4 * Math.sin(g * 2)} fill={CORT.luz} opacity="0.15" />
        <g transform="rotate(4 700 762)"><Titanic x={520} y={770} s={0.62} t={g} luzes={1} noite /></g>
        {Array.from({ length: 8 }, (_, i) => <Foguete key={i} x={760 + (i % 3) * 30} y0={560} y1={160 + (i % 2) * 40} t={g} em={fog + i * 1.6} />)}
      </Camera>
      <Grande g={g} em={de + 0.4} ate={fog} texto="as luzes de um navio parado, muito mais perto" tam={46} y={100} />
      <Numero t={g} em={fog + 0.5} ate={de + dur} valor={8} rotulo="foguetes brancos" y={100} tam={110} dur={2} />
    </AbsoluteFill>
  );
};

// No Californian: veem os foguetes, ninguém acorda o telegrafista
export const C30Californian: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const contam = w("eles contam os foguetes", 800), cap = w("a visao e um capitao", 800), ning = w("ninguem acorda", 800);
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.08 * entre(t, 0, dur)}>
        <Ponte t={g}>
          <Pessoa1912 x={720} y={1120} s={1.3} traje="oficial" cor="#1e2228" galoes={2} chapeu="oficial" cabelo="#3a2a1e" penteado="repartido" gesto={entre(g, contam - 0.5, contam) * 0.7} olhar={1} piscar={pisca(g)} respira={g / 3} />
          <Pessoa1912 x={1150} y={1120} s={1.28} traje="marinheiro" cor="#22262e" chapeu="marinheiro" cabelo="#4a3626" penteado="curto" olhar={1} piscar={pisca(g, 2)} respira={g / 3} />
        </Ponte>
        {Array.from({ length: 4 }, (_, i) => <Foguete key={i} x={1060 + i * 10} y0={420} y1={170} t={g} em={de + 0.5 + i * 2.2} />)}
      </Camera>
      <Rotulo t={g} em={de + 0.2} ate={contam + 0.5} nome="No Californian" sub="Os oficiais de vigia veem os foguetes" />
      <div style={{ position: "absolute", right: 130, top: 120, fontFamily: SERIF, fontSize: 80, color: "#f4ecda", fontWeight: 700, opacity: vis(g, contam, cap), textShadow: "0 2px 12px #000" }}>{"| ".repeat(Math.min(8, Math.max(1, Math.floor((g - contam) * 1.6) + 1)))}</div>
      <Grande g={g} em={w("acham estranho", 800)} ate={cap} texto="acham estranho" tam={52} y={90} />
      <Grande g={g} em={cap} ate={ning} texto="avisam o capitão, que está descansando" tam={48} y={90} />
      <Carimbo g={g} em={ning + 0.4} ate={de + dur + 1} texto="RÁDIO DESLIGADO" x={140} y={220} tam={46} />
    </AbsoluteFill>
  );
};

// O Californian não se mexe; a distância em debate
export const C31NaoMexe: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const deb = w("ate hoje a distancia", 800);
  return (
    <AbsoluteFill>
      <Camera z={1.0 - 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        <NavioUm x={460} y={722} s={0.42} chamine="#d8a0a0" luzes={1} noite t={g} />
        <g transform="rotate(6 1500 722)"><Titanic x={1500} y={735} s={0.3} t={g} luzes={1} noite /></g>
        <Foguete x={1460} y0={600} y1={380} t={g} em={de + 1} />
        <Foguete x={1470} y0={600} y1={400} t={g} em={de + 4} />
        <g opacity={entre(g, deb, deb + 0.6)}><path d="M640 790 L1300 790" stroke={DOURADO} strokeWidth="4" strokeDasharray="14 10" /><text x="970" y="850" textAnchor="middle" fontFamily={SERIF} fontSize="56" fontWeight={700} fill="#f4ecda">? km</text></g>
      </Camera>
      <Grande g={g} em={de + 0.3} ate={deb} texto="O Californian não se mexe." tam={80} y={140} />
      <Frase t={g} em={deb} ate={de + dur} texto="A distância e o que o Californian poderia ter feito" carimbo="EM DEBATE" tam={50} />
    </AbsoluteFill>
  );
};
