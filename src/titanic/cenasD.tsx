// Capítulo 7 (Duas e vinte), Capítulo 8 (A conta) e Epílogo.
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { Titanic, NavioUm, Iceberg, CeuNoite, MarNoite, Bote, Foguete, CORT } from "./kitT";
import { CestoGavea, SalaRadio, ConvesBotes, Naufragio } from "./cenarios";
import { Pessoa1912, type Corpo1912 } from "./Pessoa1912";
import { ELENCO_TITANIC as E } from "./elenco";
import { Rotulo, Data, Conceito, Frase, Numero, Alfinete } from "./textos";
import { w } from "./tempo";
import { type Cena, useG, pisca, vis, AT, LUGAR, ROTA, ROTA_NY, Papel, Grande, ListaG, Carimbo, SERIF, TINTA, VERMELHO, DOURADO, PAPEL } from "./base";
import { CapituloCena } from "./cenasA";

const P = (v: Corpo1912, g: number, f = 0) => ({ ...v, piscar: pisca(g, f), respira: g / 3 + f });
const Cabecas: React.FC<{ g: number; n: number; x0: number; x1: number; y: number; s?: number; semente?: string }> = ({ g, n, x0, x1, y, s = 1, semente = "c" }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = x0 + random(`${semente}x${i}`) * (x1 - x0), yy = y + random(`${semente}y${i}`) * 60 * s + Math.sin(g * 1.5 + i) * 3; return <g key={i}><circle cx={x} cy={yy} r={7 * s} fill="#9a7a62" /><path d={`M${x - 10 * s} ${yy + 4 * s} q${10 * s} -6 ${20 * s} 0`} stroke="#8aa8c0" strokeWidth={2 * s} fill="none" opacity="0.6" /></g>; })}</g>
);
/** Navio afundando: inclinação (graus), afundamento (px) e quebra. */
const Afundando: React.FC<{ g: number; incl: number; desce: number; luzes: number; parte?: number; popaIncl?: number; popaDesce?: number }> = ({ g, incl, desce, luzes, parte = 0, popaIncl = 0, popaDesce = 0 }) => (
  <g>
    {parte < 0.01 ? (
      <g transform={`translate(0 ${desce}) rotate(${incl} 1300 722)`}><Titanic x={960} y={722} s={0.7} t={g} luzes={luzes} noite /></g>
    ) : (
      <>
        <g transform={`translate(${60 * parte} ${desce + 200 * parte}) rotate(${incl + 10 * parte} 1300 722)`}><Titanic x={960} y={722} s={0.7} t={g} luzes={luzes * (1 - parte)} noite metade="proa" /></g>
        <g transform={`translate(0 ${popaDesce}) rotate(${popaIncl} 960 722)`}><Titanic x={960} y={722} s={0.7} t={g} luzes={luzes * (1 - parte)} noite metade="popa" /></g>
      </>
    )}
  </g>
);
const MarNoiteFrente: React.FC<{ y: number }> = ({ y }) => <rect x="-600" y={y} width={W + 1200} height={H + 600} fill={CORT.marNoite} opacity="0.92" />;

export const D1Cap7 = CapituloCena("SETE", "Duas e vinte");

// 2h: a proa debaixo d'água, o último bote, 1.500 a bordo
export const D2Proa: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ult = w("o ultimo bote desce", 905), mil = w("mil e quinhentas", 905);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} />
        <Afundando g={g} incl={8} desce={40} luzes={1} />
        <MarNoite y={722} t={g} />
        <Bote x={1500 + t * 10} y={800} s={0.45} t={g} n={9} lanterna />
      </Camera>
      <Data t={g} em={de + 0.2} ate={ult} linha1="Perto das 2h" linha2="A proa já está debaixo d'água" />
      <Numero t={g} em={mil} ate={de + dur} valor={1500} prefixo="+ de " rotulo="pessoas ainda a bordo" y={100} tam={110} />
    </AbsoluteFill>
  );
};

// A banda toca até o fim
export const D3Banda: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.08 + 0.12 * entre(t, 0, dur)}>
        <ConvesBotes t={g} inclina={6} luzes={0.9}>
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><Pessoa1912 x={560 + i * 190} y={1000} s={0.85} traje="terno" cor="#1e1c22" cabelo={["#3a2a1e", "#5a4030", "#1e1612", "#6a4a30", "#2a2018"][i]} penteado="repartido" bigode={i % 2 ? "fino" : undefined} piscar={pisca(g, i)} respira={g / 3} cabeca={Math.sin(g * 1.4 + i) * 3} gesto={0.45} /><g transform={`translate(${605 + i * 190} 625) rotate(-30)`}><ellipse rx="34" ry="16" fill="#8a4a1e" /><path d={`M${-30 + Math.sin(g * 3 + i) * 25} -40 L${10 + Math.sin(g * 3 + i) * 25} 40`} stroke="#d8c8a0" strokeWidth="3" /></g></g>)}
        </ConvesBotes>
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={w("qual foi a ultima musica", 905)} nome="Os músicos da banda" sub="Tocam até o fim" />
      <Frase t={g} em={w("qual foi a ultima musica", 905) - 0.2} ate={de + dur} texto="Qual foi a última música?" carimbo="EM DEBATE" tam={58} />
    </AbsoluteFill>
  );
};

// Smith dispensa os telegrafistas; Phillips continua
export const D4Dispensa: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const cada = w("cada um por ser", 905), cont = w("phillips continua", 905);
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.1 * entre(t, 0, dur)} y={-40}>
        <g transform={`rotate(${3} ${W / 2} 600)`}>
          <SalaRadio t={g} faisca={1} papeis={24}>
            <Pessoa1912 x={720} y={1150} s={1.25} {...P(E.phillips.visual, g)} gesto={0.35 + 0.08 * Math.sin(g * 22)} />
            <Pessoa1912 x={1100} y={1150} s={1.22} {...P(E.bride.visual, g, 2)} olhar={-1} virado />
            <Pessoa1912 x={1450} y={1160} s={1.3} {...P(E.smith.visual, g, 3)} olhar={-1} virado gesto={entre(g, de + 1, de + 1.6) * 0.4} fala={g < cada + 1.5 && g > de + 1 ? 0.3 + 0.3 * Math.abs(Math.sin(g * 8)) : 0} />
          </SalaRadio>
        </g>
      </Camera>
      <Frase t={g} em={w("diz que eles ja fizeram", 905) - 0.2} ate={cont} texto="“Agora é cada um por si.”" fonte="Capitão Smith, segundo Harold Bride" tam={60} />
      <Grande g={g} em={cont} ate={de + dur} texto="Phillips continua transmitindo" tam={54} y={90} />
    </AbsoluteFill>
  );
};

// Os dobráveis: um cai de cabeça para baixo
export const D5Dobravel: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const cai = w("um deles cai de cabeca", 905), dez = w("dezenas de homens", 905), ent = w("entre eles o segundo", 905);
  const vira = entre(g, cai, cai + 1.5);
  return (
    <AbsoluteFill>
      <Camera z={1.1 + 0.08 * entre(t, 0, dur)}>
        <CeuNoite t={g} />
        <g transform="translate(-300 60)"><Afundando g={g} incl={11} desce={60} luzes={0.8} /></g>
        <MarNoite y={760} t={g} />
        <g transform={`translate(1200 ${700 + vira * 80}) rotate(${vira * 180})`}><Bote x={0} y={0} s={0.8} t={g} n={vira > 0.5 ? 0 : 4} rema={false} /></g>
        {g > dez && Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${1090 + i * 17} ${770 + Math.sin(g * 1.5 + i) * 2})`}><path d="M-6 0 L6 0 L5 -22 L-5 -22Z" fill={i === 4 ? "#1b2030" : i === 9 ? "#22283a" : "#2e2a26"} /><circle cy="-27" r="6" fill="#b08a6a" /></g>)}
        <Cabecas g={g} n={30} x0={600} x1={1800} y={800} s={1} semente="dv" />
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={dez} nome="Os botes dobráveis" sub="Não chegam a ser lançados direito" />
      <Grande g={g} em={dez} ate={ent} texto="dezenas de homens, a noite toda em equilíbrio" tam={46} y={90} />
      <Rotulo t={g} em={ent} ate={de + dur} nome="Lightoller e Bride" sub="Sobrevivem em cima do bote virado" lado="dir" />
    </AbsoluteFill>
  );
};

// A popa sobe, as luzes se apagam, o navio se parte
export const D6Parte: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const sobe = w("a poupa comeca", 905), pisc = w("as luzes piscam", 905), est = w("com um estrondo", 905), parte = w("se parte em dois", 905);
  const incl = 8 + 22 * entre(g, sobe, parte);
  const luz = g < pisc ? 1 : g < pisc + 2.5 ? (random(`lz${Math.floor(g * 10)}`) > 0.4 ? 1 : 0.1) : 0;
  const quebra = entre(g, parte - 0.3, parte + 1.5);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)} tremor={g > est && g < est + 1.6 ? 9 : 0}>
        <CeuNoite t={g} />
        <Afundando g={g} incl={incl} desce={70 + 40 * entre(g, sobe, parte)} luzes={luz} parte={quebra} popaIncl={incl * (1 - quebra * 0.6)} popaDesce={70 + 40 * entre(g, sobe, parte)} />
        <MarNoite y={760} t={g} />
        <Cabecas g={g} n={40} x0={300} x1={1700} y={790} semente="dp" />
        {g > est && g < est + 1 && <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#fff" opacity={(1 - (g - est)) * 0.25} />}
      </Camera>
      <Grande g={g} em={pisc} ate={parte - 0.3} texto="as luzes piscam e se apagam" tam={50} y={90} />
      <Conceito t={g} em={parte} ate={de + dur} rotulo="O QUE SE VIU" titulo="Partido em dois" texto="Entre a terceira e a quarta chaminé" />
    </AbsoluteFill>
  );
};

// Duvidada por anos, confirmada em 1985
export const D7Duvida: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const conf = w("so foi confirmada", 905);
  return (
    <AbsoluteFill>
      <Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(${W / 2} 560) scale(${0.9 + 0.05 * entre(t, 0, dur)})`} opacity="0.85">
          <g transform="translate(-60 0) rotate(-6)"><Titanic x={0} y={0} s={0.55} metade="popa" /></g>
          <g transform={`translate(${80 * entre(g, conf, conf + 1)} ${30 * entre(g, conf, conf + 1)}) rotate(${4 * entre(g, conf, conf + 1)})`}><Titanic x={0} y={0} s={0.55} metade="proa" /></g>
        </g>
      </svg>
      <Carimbo g={g} em={de + 0.6} ate={conf} texto="DUVIDADO" x={720} y={180} />
      <Carimbo g={g} em={conf + 0.3} ate={de + dur + 1} texto="CONFIRMADO EM 1985" x={560} y={180} rot={-4} />
    </AbsoluteFill>
  );
};

// A proa afunda, a popa fica de pé e desce
export const D8Desce: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const fica = w("fica alguns instantes", 905), desce = w("e desce", 905);
  const proaDesce = entre(g, de, fica) * 900;
  const pe = entre(g, de + 0.5, fica + 1), afunda = entre(g, desce, desce + 4);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.08 * entre(t, 0, dur)} y={-40}>
        <CeuNoite t={g} />
        <g transform={`translate(${-200} ${300 + proaDesce}) rotate(40 1300 722)`}><Titanic x={960} y={722} s={0.7} t={g} noite metade="proa" /></g>
        <g transform={`translate(${-420 * pe} ${-120 * pe + afunda * 760}) rotate(${-80 * pe} 960 722)`}><Titanic x={960} y={722} s={0.7} t={g} noite metade="popa" /></g>
        <MarNoite y={760} t={g} />
        <Cabecas g={g} n={46} x0={200} x1={1800} y={790} semente="dd" />
      </Camera>
      <Grande g={g} em={fica} ate={desce} texto="a popa fica alguns instantes de pé" tam={50} y={90} />
    </AbsoluteFill>
  );
};

// 2h20: o Titanic desaparece (pausa longa)
export const D9Desaparece: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const des = w("o titanic desaparece", 905);
  return (
    <AbsoluteFill>
      <Camera z={1.06 - 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        {Array.from({ length: 6 }, (_, i) => { const f = (t * 0.25 + i / 6) % 1; return <ellipse key={i} cx={960} cy={722} rx={40 + f * 600} ry={4 + f * 30} fill="none" stroke="#9fb6d0" strokeWidth="2" opacity={(1 - f) * 0.4} />; })}
        <Cabecas g={g} n={50} x0={300} x1={1620} y={740} s={0.8} semente="dz" />
        <Bote x={1700} y={800} s={0.35} t={g} n={9} lanterna />
      </Camera>
      <Data t={g} em={de + 0.2} ate={de + dur} linha1="2h20 da manhã" linha2="15 de abril de 1912" />
      <Grande g={g} em={des} ate={de + dur + 0.5} texto="O Titanic desaparece." tam={96} y={380} />
    </AbsoluteFill>
  );
};

// A água a -2 °C; o padeiro Joughin
export const D10Agua: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const pad = w("o padeiro", 905), whi = w("bebido whisky", 905), nin = w("ninguem sabe se", 905);
  return (
    <AbsoluteFill>
      <Camera z={1.12 + 0.12 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={640} t={g} />
        <Cabecas g={g} n={40} x0={100} x1={1800} y={680} s={1.3} semente="da" />
        <g opacity={entre(g, pad, pad + 0.6)} transform={`translate(960 ${760 + Math.sin(g * 1.2) * 4})`}>
          <ellipse cx="0" cy="10" rx="90" ry="14" fill="#9fb6d0" opacity="0.3" />
          <g transform="scale(0.55) translate(0 -380)"><Pessoa1912 x={0} y={620} s={1} {...P(E.joughin.visual, g)} chapeu="nenhum" /></g>
          <rect x="-120" y="40" width="240" height="200" fill={CORT.marNoite} />
        </g>
      </Camera>
      <Numero t={g} em={de + 0.2} ate={pad - 0.3} valor={2} prefixo="−" sufixo=" °C" rotulo="a temperatura da água" y={110} tam={120} dur={0.5} />
      <Grande g={g} em={w("quem cai no mar", 905)} ate={pad - 0.3} texto="poucos minutos" tam={60} y={340} />
      <Rotulo t={g} em={pad} ate={de + dur} nome="Charles Joughin" sub="Padeiro-chefe · horas na água gelada" />
      <Frase t={g} em={nin - 0.3} ate={de + dur} texto="Foi o uísque que o salvou?" carimbo="EM DEBATE" tam={54} />
    </AbsoluteFill>
  );
};

// Os botes não voltam; só Lowe volta
export const D11Lowe: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const so = w("so um oficial", 905), volta = w("volta com um deles", 905), pouca = w("ele encontra pouca gente", 905);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={700} t={g} />
        <Cabecas g={g} n={g > pouca ? 6 : 30} x0={700} x1={1300} y={730} semente="dl" />
        {[260, 420, 1600, 1760].map((x, i) => <Bote key={i} x={x} y={780 + (i % 2) * 30} s={0.4} t={g + i} n={9} rema={false} lanterna={i === 0} />)}
        <Bote x={300 + entre(g, volta, de + dur) * 520} y={830} s={0.6} t={g} n={6} lanterna />
      </Camera>
      <Grande g={g} em={w("dos 20 bots", 905)} ate={so} texto="dos 20 botes, quase nenhum volta" tam={52} y={90} />
      <Rotulo t={g} em={so} ate={de + dur} nome="Harold Lowe" sub="Junta os botes e volta com um deles" />
    </AbsoluteFill>
  );
};

// As duas metades descem quase 4 mil metros
export const D12Fundo: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const k = entre(g, de, de + dur);
  return (
    <AbsoluteFill>
      <Camera z={1.0}>
        <defs><linearGradient id="prof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123048" /><stop offset="1" stopColor="#010306" /></linearGradient></defs>
        <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="url(#prof)" />
        <g transform={`translate(-380 ${-200 + k * 900}) rotate(${50 - 30 * k} 1300 722)`}><Titanic x={960} y={722} s={0.45} metade="proa" /></g>
        <g transform={`translate(360 ${-260 + k * 760}) rotate(${-30 + 300 * k} 960 722)`} opacity={1 - 0.3 * k}><Titanic x={960} y={722} s={0.45} metade="popa" /></g>
        {Array.from({ length: 40 }, (_, i) => { const y = (random(`fb${i}`) * H - t * 30 * (1 + random(`fv${i}`))) % H; return <circle key={i} cx={random(`fx${i}`) * W} cy={y < 0 ? y + H : y} r="2.5" fill="#cfe0e8" opacity="0.3" />; })}
        <path d="M1780 60 L1780 1020" stroke={DOURADO} strokeWidth="4" /><circle cx="1780" cy={60 + 960 * k} r="12" fill={DOURADO} />
        <text x="1750" y="1050" textAnchor="end" fontFamily={SERIF} fontSize="40" fontWeight={700} fill="#f4ecda">{Math.round(3800 * k).toLocaleString("pt-BR")} m</text>
      </Camera>
      <Grande g={g} em={w("aproa a funda", 905)} ate={de + dur} texto="a proa afunda quase inteira · a popa se desfaz" tam={44} y={80} />
    </AbsoluteFill>
  );
};

export const D13Cap8 = CapituloCena("OITO", "A conta");

// 4h: o Carpathia chega; ao amanhecer, o campo de gelo
export const D14Amanhecer: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ama = w("no amanhecer", 1040), rec = w("o carpathia recole", 1040);
  const dia = entre(g, ama - 1, ama + 3);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} />
        <g opacity={dia}><defs><linearGradient id="aurora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a7090" /><stop offset="0.75" stopColor="#e8b890" /><stop offset="1" stopColor="#f4d8b0" /></linearGradient></defs><rect x="-600" y="-600" width={W + 1200} height="1320" fill="url(#aurora)" /></g>
        <MarNoite y={720} t={g} cor={dia > 0.5 ? "#3a5a72" : CORT.marNoite} />
        {Array.from({ length: 9 }, (_, i) => <Iceberg key={i} x={-100 + i * 260} y={722} s={0.12 + (i % 3) * 0.06} forma={i % 2} noite={dia < 0.5} />)}
        <NavioUm x={1100} y={724} s={0.55} t={g} luzes={1 - dia} noite={dia < 0.5} fumaca={0.6} />
        {[700, 860, 1500].map((x, i) => <Bote key={i} x={x - entre(g, de, rec) * 60 * (i - 1)} y={800} s={0.35} t={g + i} n={9} noite={dia < 0.5} />)}
      </Camera>
      <Data t={g} em={de + 0.2} ate={ama} linha1="4h da manhã" linha2="O Carpathia chega" />
      <Grande g={g} em={ama + 1} ate={rec} texto="o campo de gelo em que o Titanic estava" tam={48} y={90} />
      <Numero t={g} em={rec + 0.8} ate={w("1 500 morrem", 1040)} valor={710} prefixo="~" rotulo="sobreviventes resgatados" y={100} tam={110} />
      <Numero t={g} em={w("1 500 morrem", 1040)} ate={de + dur} valor={1500} prefixo="+ de " rotulo="mortos" y={100} tam={110} cor="#e6c0a8" />
    </AbsoluteFill>
  );
};

// A conta não é igual para todos (gráfico)
const BARRAS: [string, number, string][] = [["Mulheres · 1ª classe", 97, "#c9a45a"], ["Mulheres · 2ª classe", 86, "#8aa0b0"], ["Mulheres · 3ª classe", 46, "#8a6a50"], ["Homens · 1ª classe", 33, "#c9a45a"], ["Homens · 2ª classe", 8, "#8aa0b0"], ["Homens · 3ª classe", 16, "#8a6a50"]];
export const D15Conta: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ems = [w("quase todas as mulheres", 1040), w("quase todas as mulheres", 1040) + 1.2, w("menos da metade", 1040), w("entre os homens", 1040), w("entre os homens", 1040) + 0.6, w("um em cada seis", 1040)];
  return (
    <AbsoluteFill>
      <Papel />
      <div style={{ position: "absolute", left: 140, top: 90, fontFamily: SERIF, opacity: entre(g, de + 0.2, de + 0.8) }}>
        <div style={{ fontSize: 60, fontWeight: 700, color: TINTA }}>Quem sobreviveu</div>
        <div style={{ fontSize: 28, fontWeight: 600, color: "#5a4a38", letterSpacing: 3 }}>PERCENTUAL DE SOBREVIVENTES POR GRUPO · INQUÉRITO BRITÂNICO</div>
      </div>
      {BARRAS.map(([n, v, c], i) => {
        const k = entre(g, ems[i], ems[i] + 1), dest = (i === 0 || i === 2 || i === 5);
        return (
          <div key={i} style={{ position: "absolute", left: 140, top: 260 + i * 118 + (i > 2 ? 30 : 0), fontFamily: SERIF, display: "flex", alignItems: "center", opacity: 0.25 + 0.75 * entre(g, ems[i] - 0.3, ems[i]) }}>
            <div style={{ width: 420, fontSize: 36, fontWeight: 700, color: TINTA }}>{n}</div>
            <div style={{ width: 1100, height: 64, background: "rgba(42,33,24,.08)" }}><div style={{ width: `${v * k}%`, height: "100%", background: c, borderRight: dest ? `6px solid ${VERMELHO}` : "none" }} /></div>
            <div style={{ width: 160, fontSize: 48, fontWeight: 700, color: dest ? VERMELHO : TINTA, paddingLeft: 20 }}>{Math.round(v * k)}%</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Entre os mortos
export const D16Mortos: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const as = w("john jacob astor o casal", 1040), sm = w("o capitao smith thomas", 1040), ph = w("que ficou no radio", 1040) - 1.5;
  const fichas: [number, Corpo1912, string][] = [[as, E.astor.visual, "John Jacob Astor"], [as + 1.3, E.isidor.visual, "Isidor Straus"], [as + 1.6, E.ida.visual, "Ida Straus"], [sm, E.smith.visual, "Edward Smith"], [sm + 1, E.andrews.visual, "Thomas Andrews"], [ph, E.phillips.visual, "Jack Phillips"]];
  return (
    <AbsoluteFill>
      <Papel escuro />
      <Grande g={g} em={de + 0.2} ate={de + dur} texto="Entre os mortos" tam={60} y={70} />
      {fichas.map(([em, v, n], i) => {
        const k = entre(g, em, em + 0.6);
        return (
          <div key={i} style={{ position: "absolute", left: 140 + i * 280, top: 250, width: 250, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, textAlign: "center", fontFamily: SERIF }}>
            <svg width="250" height="440" viewBox="-160 -620 320 640" style={{ filter: "grayscale(0.75) sepia(0.3)" }}><rect x="-160" y="-620" width="320" height="640" fill="#2a2420" /><Pessoa1912 x={0} y={0} s={1} {...v} /></svg>
            <div style={{ fontSize: 32, fontWeight: 700, color: "#f4ecda", marginTop: 8 }}>{n}</div>
            <div style={{ fontSize: 24, color: "#c9a45a" }}>✝ 15/4/1912</div>
          </div>
        );
      })}
      <Grande g={g} em={ph + 1.5} ate={de + dur} texto="Phillips ficou no rádio até quase o fim" tam={40} y={900} />
    </AbsoluteFill>
  );
};

// Bride sobrevive; Ismay sobe num dos últimos botes
export const D17Ismay: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const br = w("harold bride o outro", 1040), is = w("bruce ismay o presidente", 1040), cov = w("covardia", 1040);
  return (
    <AbsoluteFill>
      <Papel escuro />
      {[[br, E.bride.visual, "Harold Bride", "sobrevive agarrado a um bote virado", 360], [is, E.ismay.visual, "Bruce Ismay", "sobe num dos últimos botes", 1180]].map(([em, v, n, sub, x], i) => {
        const k = entre(g, em as number, (em as number) + 0.6);
        return (
          <div key={i} style={{ position: "absolute", left: x as number, top: 180, width: 420, opacity: k, textAlign: "center", fontFamily: SERIF }}>
            <svg width="420" height="560" viewBox="-200 -620 400 640"><rect x="-200" y="-620" width="400" height="640" fill="#2a2420" /><Pessoa1912 x={0} y={0} s={1} {...(v as Corpo1912)} piscar={pisca(g, i)} respira={g / 3} /></svg>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#f4ecda", marginTop: 8 }}>{n as string}</div>
            <div style={{ fontSize: 28, color: "#e6d2a8" }}>{sub as string}</div>
          </div>
        );
      })}
      <Carimbo g={g} em={cov} ate={de + dur + 1} texto="ACUSADO DE COVARDIA" x={1180} y={760} tam={40} />
    </AbsoluteFill>
  );
};

// Nova York: 40 mil pessoas na chuva; navio recolhe corpos
export const D18NovaYork: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const qm = w("40 mil pessoas", 1040), dias = w("nos dias seguintes", 1040);
  const k2 = entre(g, dias - 0.4, dias + 0.6);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <g opacity={1 - k2}>
          <CeuNoite t={g} n={20} />
          <MarNoite y={680} t={g} />
          <NavioUm x={1000} y={682} s={0.6} t={g} luzes={1} noite />
          <rect x="-600" y="760" width={W + 1200} height="500" fill="#2a2622" />
          {Array.from({ length: 90 }, (_, i) => <g key={i} transform={`translate(${-80 + (i % 45) * 46} ${800 + Math.floor(i / 45) * 50})`}><circle r="12" fill="#3a3430" /><path d="M-22 -6 Q0 -32 22 -6Z" fill={i % 3 ? "#1a1a1a" : "#2a2a30"} /></g>)}
          {Array.from({ length: 120 }, (_, i) => { const y = (random(`ch${i}`) * H + g * 900) % H; return <path key={i} d={`M${random(`cx${i}`) * W} ${y} l-6 26`} stroke="#9fb6d0" strokeWidth="2" opacity="0.4" />; })}
        </g>
        <g opacity={k2}>
          <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#9aa8b2" />
          <rect x="-600" y="700" width={W + 1200} height="800" fill="#4a6070" />
          <NavioUm x={800} y={702} s={0.6} chamine="#c8a040" t={g} fumaca={0.6} />
          {[1300, 1500, 1680].map((x, i) => <Bote key={i} x={x} y={760} s={0.3} t={g + i} n={2} noite={false} />)}
        </g>
      </Camera>
      <Data t={g} em={de + 0.2} ate={dias - 0.3} linha1="18 de abril de 1912 · noite" linha2="Nova York, debaixo de chuva" />
      <Numero t={g} em={qm} ate={dias - 0.3} valor={40000} prefixo="~" rotulo="pessoas esperam no porto" y={110} tam={100} />
      <Numero t={g} em={w("300 corpos", 1040) - 0.5} ate={de + dur} valor={300} prefixo="+ de " rotulo="corpos recolhidos do mar" y={110} tam={100} cor="#e6c0a8" />
    </AbsoluteFill>
  );
};

// As duas investigações
export const D19Inqueritos: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ch = w("as duas chegam", 1040), lord = w("o capitao do californian", 1040);
  const itens: [number, string][] = [[w("rapido demais", 1040), "rápido demais numa área com gelo"], [w("os avisos nao foram", 1040), "avisos não levados a sério"], [w("os botes eram poucos", 1040), "botes de menos"]];
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <rect width={W} height={H} fill="#4a3a2c" />
        {[0, 1].map((i) => <g key={i} transform={`translate(${i * 960} 0)`}><rect x="40" y="60" width="880" height="560" fill="#5a4634" stroke="#2e2016" strokeWidth="8" /><rect x="380" y="100" width="200" height="130" fill={i === 0 ? "#2a3a6a" : "#7a1a1a"} /><text x="480" y="300" textAnchor="middle" fontFamily={SERIF} fontSize="44" fontWeight={700} fill="#f4ecda">{i === 0 ? "Senado dos EUA" : "Inquérito britânico"}</text></g>)}
        <rect x="0" y="640" width={W} height="440" fill="#3a2a1e" />
        <Pessoa1912 x={460} y={1100} s={1.05} {...P(E.fleet.visual, g)} chapeu="nenhum" traje="terno" cor="#2a2a2e" gesto={0.2} />
        <Pessoa1912 x={1420} y={1100} s={1.05} {...P(E.lightoller.visual, g, 2)} chapeu="nenhum" traje="terno" cor="#2a2a2e" virado />
      </Camera>
      <Grande g={g} em={de + 0.2} ate={ch} texto="sobreviventes, oficiais e vigias depõem" tam={48} y={360} />
      <div style={{ position: "absolute", left: 560, top: 330, width: 800, fontFamily: SERIF, background: "rgba(239,230,210,.95)", padding: "18px 30px", boxShadow: "0 10px 30px rgba(0,0,0,.4)", opacity: vis(g, ch, lord) }}>
        <div style={{ fontSize: 22, letterSpacing: 5, color: VERMELHO, fontWeight: 700 }}>▤ CONCLUSÕES PARECIDAS</div>
        {itens.map(([em, txt], i) => <div key={i} style={{ fontSize: 40, fontWeight: 700, color: TINTA, opacity: entre(g, em, em + 0.4), marginTop: 6 }}>— {txt}</div>)}
      </div>
      <Rotulo t={g} em={lord} ate={de + dur} nome="Stanley Lord" sub="Capitão do Californian, duramente criticado" />
    </AbsoluteFill>
  );
};

export const D20Epilogo = CapituloCena("EPÍLOGO", "O que afundou o Titanic");

// A corrente de erros, elo por elo
export const D21Corrente: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const elos: [number, string][] = [[w("um iceberg abriu", 1140), "o iceberg"], [w("toda velocidade", 1140), "velocidade máxima, noite sem lua"], [w("encontrou um radio", 1140), "avisos tratados como recados"], [w("encontrou uma lei", 1140), "lei dos botes pelo tamanho"], [w("e depois do choque", 1140), "botes meio vazios"], [w("e depois do choque", 1140) + 3, "um navio perto, rádio desligado"]];
  const junt = w("juntos eles explicam", 1140);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={860} t={g} />
        {elos.map(([em, _], i) => { const k = entre(g, em, em + 0.5), x = 200 + i * 304, y = 480; const brilho = entre(g, junt, junt + 0.6); return <g key={i} opacity={k} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * k})`}><rect x="-110" y="-50" width="220" height="100" rx="50" fill="none" stroke={i === 0 ? "#9fc4d8" : DOURADO} strokeWidth={16 + 4 * brilho} />{i < 5 && <path d="M110 0 L194 0" stroke={DOURADO} strokeWidth="16" />}</g>; })}
      </Camera>
      {elos.map(([em, txt], i) => <div key={i} style={{ position: "absolute", left: 200 + i * 304 - 145, width: 290, top: 570, textAlign: "center", fontFamily: SERIF, fontSize: 30, fontWeight: 700, color: "#f4ecda", textShadow: "0 2px 10px #000", opacity: entre(g, em, em + 0.5) }}>{txt}</div>)}
      <Grande g={g} em={w("nenhum desses erros", 1140)} ate={junt} texto="nenhum, sozinho, explica" tam={60} y={160} />
      <Grande g={g} em={junt} ate={de + dur} texto="juntos, eles explicam" tam={72} y={160} />
    </AbsoluteFill>
  );
};

// Perguntas abertas: fogo no carvão, rebites, miragem
export const D22Hipoteses: Cena = ({ de, dur }) => {
  const g = useG(de);
  const hs: [number, string, string][] = [[w("um incendio", 1140), "Incêndio no carvão", "queimava num depósito desde Belfast"], [w("os rebites da proa", 1140), "Rebites de ferro", "na proa, mais frágeis que os de aço"], [w("miragem", 1140) - 2, "Miragem", "o ar gelado teria escondido o iceberg"]];
  return (
    <AbsoluteFill>
      <Papel escuro />
      {hs.map(([em, tt, tx], i) => {
        const k = entre(g, em, em + 0.6);
        return (
          <div key={i} style={{ position: "absolute", left: 120 + i * 580, top: 260, width: 520, height: 470, opacity: k, transform: `translateY(${(1 - k) * 30}px) rotate(${(i - 1) * 1.5}deg)`, background: PAPEL, padding: 30, boxShadow: "0 14px 34px rgba(0,0,0,.5)", fontFamily: SERIF }}>
            <div style={{ fontSize: 22, letterSpacing: 5, color: VERMELHO, fontWeight: 700 }}>HIPÓTESE {i + 1}</div>
            <div style={{ fontSize: 52, fontWeight: 700, color: TINTA, marginTop: 8 }}>{tt}</div>
            <div style={{ fontSize: 32, fontWeight: 600, color: "#5a4a38", marginTop: 10 }}>{tx}</div>
            <div style={{ position: "absolute", bottom: 30, left: 30, transform: `rotate(-6deg) scale(${1.6 - 0.6 * entre(g, em + 1, em + 1.3)})`, opacity: entre(g, em + 1, em + 1.3), border: `4px solid ${VERMELHO}`, color: VERMELHO, padding: "4px 14px", fontWeight: 700, fontSize: 30, letterSpacing: 4 }}>EM DEBATE</div>
          </div>
        );
      })}
      <Grande g={g} em={w("sao hipoteses", 1140)} ate={de + dur} texto="são hipóteses" tam={56} y={820} />
    </AbsoluteFill>
  );
};

// As regras mudam: SOLAS 1914 e a patrulha do gelo
export const D23Regras: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const solas = w("em 1914", 1140), pat = w("patrulha internacional", 1140);
  const k2 = entre(g, pat - 0.4, pat + 0.6);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <g opacity={1 - k2}><rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#e9dfc6" />
          {Array.from({ length: 30 }, (_, i) => <path key={i} transform={`translate(${200 + (i % 10) * 160} ${560 + Math.floor(i / 10) * 110})`} d="M-50 0 L50 0 L40 24 L-40 24Z" fill="#f7f3e8" stroke={TINTA} strokeWidth="3" opacity={entre(g, solas + 1 + i * 0.05, solas + 1.3 + i * 0.05)} />)}
        </g>
        <g opacity={k2}><rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#b8cad4" /><rect x="-600" y="720" width={W + 1200} height="700" fill="#4f7e98" />
          <Iceberg x={1400} y={722} s={0.4} forma={1} /><NavioUm x={700 + t * 10} y={724} s={0.4} chamine="#e8e4d8" topo="#1a1a1a" t={g} fumaca={0.5} />
        </g>
      </Camera>
      <Conceito t={g} em={solas} ate={pat - 0.3} rotulo="1914 · CONVENÇÃO SOLAS" titulo="Novas regras no mar" texto="Lugar nos botes para todos a bordo e rádio ligado 24 horas por dia" />
      <Rotulo t={g} em={pat} ate={de + dur} nome="Patrulha Internacional do Gelo" sub="Vigia o Atlântico Norte até hoje" />
    </AbsoluteFill>
  );
};

// 1985: Ballard e Michel encontram o naufrágio
export const D24Achado: Cena = ({ de, dur }) => {
  const g = useG(de);
  const cam = AT.useFoco([-40, 46, 1.2], [-49.95, 41.73, 4], 0, 3.5);
  const [x, y] = AT.proj(...LUGAR.naufragio);
  return (
    <AbsoluteFill>
      <Camera {...cam}><AT.Fundo terra="#d9c49a" mar="#2f5070" /><Alfinete x={x} y={y} z={cam.z} t={g} em={de + 1.2} nome="O naufrágio" sub="quase 4 mil metros de profundidade" /></Camera>
      <Data t={g} em={de + 0.2} ate={de + dur} linha1="1º de setembro de 1985" linha2="O Titanic é encontrado" />
      <Rotulo t={g} em={w("robert ballard", 1140)} ate={de + dur} nome="Robert Ballard e Jean-Louis Michel" sub="Expedição franco-americana" />
      <Grande g={g} em={w("partido em 2", 1140)} ate={de + dur} texto="partido em dois" tam={60} y={820} />
    </AbsoluteFill>
  );
};

// No fundo: sapatos lado a lado; bactérias e ferrugem
export const D25Sapatos: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const bac = w("bacterias", 1140);
  const k2 = entre(g, bac - 0.6, bac + 0.6);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.1 * entre(t, 0, dur)}>
        <g opacity={1 - k2}>
          <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#05090c" />
          <path d="M-600 700 Q600 660 1200 690 T2600 680 L2600 1700 L-600 1700Z" fill="#3a3a30" />
          <ellipse cx="960" cy="760" rx="700" ry="260" fill="#cfe8f0" opacity="0.1" />
          {[[760, 780], [1040, 800], [900, 860]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-60 0 Q-60 -26 -20 -26 L30 -18 Q60 -12 60 0Z" fill="#2a1e16" /><path d="M10 0 Q10 -26 50 -26 L100 -18 Q130 -12 130 0Z" fill="#2a1e16" /></g>)}
        </g>
        <g opacity={k2}><Naufragio t={g} /></g>
      </Camera>
      <Grande g={g} em={w("pares de sapatos", 1140)} ate={bac - 0.6} texto="pares de sapatos, lado a lado" tam={54} y={120} />
      <Conceito t={g} em={bac} ate={de + dur} rotulo="HOJE" titulo="O casco está sumindo" texto="Bactérias comem o ferro e formam estalactites de ferrugem; em poucas décadas, pode desmoronar" lado="dir" />
    </AbsoluteFill>
  );
};

// Volta ao começo: o cesto da gávea
export const D26Volta: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const sino = w("toca o sino tres vezes", 1260) + 0.3;
  const toques = [sino, sino + 0.55, sino + 1.1], ult = toques.filter((x) => g >= x).pop() ?? -9;
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.1 * entre(t, 0, dur)}>
        <CestoGavea t={g} sino={ult} gelo={entre(g, de + 4, de + 8)}><Pessoa1912 x={790} y={1330} s={1.85} {...P(E.fleet.visual, g)} olhar={1} /><Pessoa1912 x={1110} y={1340} s={1.8} {...P(E.fleet.visual, g, 2)} cabelo="#6a4a30" olhar={1} /></CestoGavea>
      </Camera>
      <Data t={g} em={de + 0.3} ate={de + dur} linha1="14 de abril de 1912 · 23h39" linha2="Atlântico Norte" />
    </AbsoluteFill>
  );
};

// Fleet remando o bote 6
export const D27Fleet: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const inv = w("nas investigacoes perguntaram", 1260), dep = w("segundo o depoimento", 1260);
  return (
    <AbsoluteFill>
      <Camera z={1.15 + 0.08 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={640} t={g} />
        <g transform="translate(960 860) scale(1.7)"><Bote x={0} y={0} s={1} t={g} n={9} />
          <Pessoa1912 x={-40} y={-30} s={0.18} {...P(E.fleet.visual, g)} gesto={0.6 + 0.3 * Math.sin(g * 2.2)} />
          <Pessoa1912 x={60} y={-30} s={0.18} {...P(E.molly.visual, g, 1)} virado />
        </g>
      </Camera>
      <Rotulo t={g} em={de + 0.2} ate={inv} nome="Frederick Fleet" sub="Sobrevive remando o bote 6" />
      <Frase t={g} em={inv} ate={dep - 0.2} texto="Com binóculos, teria visto o iceberg antes?" fonte="pergunta nas investigações" tam={52} />
      <Frase t={g} em={dep} ate={de + dur} texto="“A tempo de sair do caminho.”" fonte="Fleet, no depoimento" tam={60} />
    </AbsoluteFill>
  );
};

// A resposta: os 37 segundos
export const D28Resposta: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const s37 = w("trinta e sete segundos", 1260);
  return (
    <AbsoluteFill>
      <Camera z={1.1 - 0.1 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={760} t={g} />
        <Titanic x={760 + t * 14} y={762} s={0.42} t={g} luzes={1} noite fumaca={0.4} />
        <Iceberg x={1560} y={762} s={0.45} noite forma={1} />
      </Camera>
      <Grande g={g} em={de + 0.3} ate={s37 - 0.6} texto="a resposta nunca esteve só nele" tam={58} y={140} />
      <Grande g={g} em={s37 - 0.6} ate={de + dur + 0.5} texto="estava em todas as decisões tomadas antes daqueles 37 segundos" tam={50} y={140} />
    </AbsoluteFill>
  );
};

// Fim: like, inscrição e pergunta
export const D29Fim: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const like = w("deixa o seu like", 1300), com = w("e conta aqui", 1300), sem = w("toda semana", 1300);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={900} t={g} />
        <Titanic x={1560 + t * 6} y={900} s={0.2} t={g} luzes={1} noite />
        <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#000" opacity="0.35" />
      </Camera>
      <div style={{ position: "absolute", left: 0, width: W, top: 200, textAlign: "center", fontFamily: SERIF, opacity: vis(g, de + 0.2, de + dur + 1) }}>
        <div style={{ fontSize: 34, letterSpacing: 14, color: DOURADO, fontWeight: 700 }}>ECOS DA HISTÓRIA</div>
        <div style={{ fontSize: 80, fontWeight: 700, color: "#f4ecda", marginTop: 10 }}>Obrigado por assistir</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 470, display: "flex", justifyContent: "center", gap: 40, fontFamily: SERIF }}>
        {[[like, "👍  Deixe o seu like"], [like + 1.2, "🔔  Inscreva-se"]].map(([em, txt], i) => <div key={i} style={{ opacity: entre(g, em as number, (em as number) + 0.4), transform: `scale(${0.8 + 0.2 * entre(g, em as number, (em as number) + 0.4)})`, background: i ? VERMELHO : PAPEL, color: i ? "#fff" : TINTA, fontSize: 44, fontWeight: 700, padding: "16px 36px", borderRadius: 10 }}>{txt as string}</div>)}
      </div>
      <Grande g={g} em={com} ate={de + dur + 1} texto="Qual tragédia ou mistério você quer ver no próximo capítulo?" tam={44} y={680} />
      <Grande g={g} em={sem} ate={de + dur + 1} texto="toda semana, uma história que mudou o mundo" tam={34} y={830} cor="#e6d2a8" />
    </AbsoluteFill>
  );
};
