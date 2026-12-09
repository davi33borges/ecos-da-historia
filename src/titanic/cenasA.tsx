// Abertura e Capítulo 1 (O maior navio do mundo).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { Titanic, NavioUm, Iceberg, CeuNoite, MarNoite, Portico, CORT } from "./kitT";
import { CestoGavea, Ponte, Escadaria, CorteCasco } from "./cenarios";
import { Pessoa1912 } from "./Pessoa1912";
import { ELENCO_TITANIC as E } from "./elenco";
import { Rotulo, Data, Conceito, Frase, Numero, TituloCapitulo, Alfinete } from "./textos";
import { w, wf } from "./tempo";
import { type Cena, useG, pisca, vis, IL, AT, LUGAR, ROTA, Papel, Grande, ListaG, Carimbo, SERIF, TINTA, VERMELHO, DOURADO, PAPEL } from "./base";

const DIA = "#b9cdd8", MAR_DIA = "#4f7e98";
const CeuDia: React.FC<{ cor?: string }> = ({ cor = DIA }) => (
  <g><defs><linearGradient id="cdia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb0c4" /><stop offset="1" stopColor={cor} /></linearGradient></defs><rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="url(#cdia)" /></g>
);
const Nuvens: React.FC<{ g: number; y?: number; op?: number }> = ({ g, y = 120, op = 0.8 }) => (
  <g opacity={op}>{Array.from({ length: 6 }, (_, i) => { const x = ((random(`nv${i}`) * W * 1.6 + g * (8 + i * 2)) % (W + 800)) - 400; return <g key={i}><ellipse cx={x} cy={y + i * 30} rx={160 + i * 20} ry="34" fill="#f2f0ea" /><ellipse cx={x + 70} cy={y + i * 30 - 20} rx="90" ry="30" fill="#f2f0ea" /></g>; })}</g>
);
const MarDia: React.FC<{ y: number; g: number }> = ({ y, g }) => (
  <g><rect x="-600" y={y} width={W + 1200} height={H + 800} fill={MAR_DIA} />{Array.from({ length: 30 }, (_, i) => { const yy = y + 10 + i * i * 1.6, xx = ((random(`md${i}`) * W * 1.4 + g * (10 + i)) % (W + 400)) - 200; return <path key={i} d={`M${xx} ${yy} q30 -6 60 0`} stroke="#9cc0d4" strokeWidth="3" fill="none" opacity="0.5" />; })}</g>
);

// 1 · Noite no Atlântico, a câmera sobe até o cesto da gávea
export const A1Noite: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const k = entre(t, 0, dur);
  const kz = entre(t, 5, dur), z = 0.9 + 2.6 * kz, cx = (W / 2 - (1104 + k * 60)) * kz, cy = (H / 2 - 553) * kz;
  const m29 = w("29 metros"), cesto = w("dentro de um cesto");
  return (
    <AbsoluteFill>
      <Camera z={z} x={cx} y={cy}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        <Titanic x={760 + k * 60} y={722} s={0.5} t={g} luzes={1} noite fumaca={0.7} />
        <g opacity={vis(g, m29, cesto + 3)}>
          <path d="M1112 722 L1112 556" stroke={DOURADO} strokeWidth={3 / z * 2} strokeDasharray="8 6" />
          <path d="M1100 722 L1124 722 M1100 556 L1124 556" stroke={DOURADO} strokeWidth="2.5" />
          <text x="1132" y="644" fontFamily={SERIF} fontWeight={700} fontSize={14} fill="#f4ecda">29 m</text>
        </g>
        {g > cesto && <circle cx={1105} cy={552} r={10 + 3 * Math.sin(g * 4)} fill="none" stroke={DOURADO} strokeWidth="1.5" opacity={vis(g, cesto, de + dur + 1)} />}
      </Camera>
      <Data t={g} em={de + 0.4} ate={de + dur} linha1="14 de abril de 1912 · 23h39" linha2="Atlântico Norte" />
    </AbsoluteFill>
  );
};

const Vigias: React.FC<{ g: number; olhar?: number; braco?: number }> = ({ g, olhar = 0.6, braco = 0 }) => (
  <>
    <Pessoa1912 x={790} y={1330} s={1.85} {...E.fleet.visual} olhar={olhar} piscar={pisca(g)} respira={g / 3} gesto={braco} cabeca={Math.sin(g * 0.7) * 1.5} />
    <Pessoa1912 x={1110} y={1340} s={1.8} {...E.fleet.visual} cabelo="#6a4a30" pele="#e6b893" olhar={olhar} piscar={pisca(g, 2)} respira={g / 3.2} />
  </>
);
const Bafo: React.FC<{ g: number; x: number; y: number }> = ({ g, x, y }) => (
  <g>{[0, 1, 2].map((i) => { const f = (g * 0.5 + i / 3) % 1; return <circle key={i} cx={x + f * 60} cy={y - f * 40} r={8 + f * 22} fill="#dfe8f0" opacity={(1 - f) * 0.25} />; })}</g>
);

// 2 · Os vigias; o mar parado; a sombra escura
export const A2Vigias: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const sombra = w("de repente");
  const gelo = entre(g, sombra + 1, sombra + 4);
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.08 * entre(t, 0, dur)} y={-20 * entre(t, 0, dur)}>
        <CestoGavea t={g} gelo={gelo}><Vigias g={g} olhar={g > sombra ? 1 : 0.3} /></CestoGavea>
        <Bafo g={g} x={810} y={460} /><Bafo g={g + 0.7} x={1130} y={480} />
      </Camera>
      <Rotulo t={g} em={w("frederick fleet") - 0.3} ate={w("o mar esta parado") + 1} nome="Frederick Fleet" sub="Vigia · 24 anos" />
      <Grande g={g} em={w("como um espelho")} ate={sombra} texto="sem lua · mar parado" tam={58} y={140} />
    </AbsoluteFill>
  );
};

// 3 · O sino, o telefone, "Iceberg, bem à frente!"
export const A3Sino: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const sino = w("ele toca o sino") + 0.7, fone = w("pega o telefone"), grito = w("iceberg bem a frente");
  const toques = [sino, sino + 0.55, sino + 1.1];
  const ultimo = toques.filter((x) => g >= x).pop() ?? -9;
  return (
    <AbsoluteFill>
      <Camera z={1.1 + 0.25 * entre(t, 0, dur)} x={-60 * entre(t, 0, dur)} y={40 * entre(t, 0, dur)}>
        <CestoGavea t={g} sino={ultimo} gelo={1}><Vigias g={g} olhar={1} braco={entre(g, fone, fone + 0.6) * 0.9} /></CestoGavea>
      </Camera>
      {toques.map((x, i) => <Grande key={i} g={g} em={x} ate={x + 0.5} texto="DING" tam={40} y={300 + i * 50} cor="#e8d8a0" />)}
      <Frase t={g} em={grito - 0.2} ate={de + dur + 0.3} texto="“Iceberg, bem à frente!”" fonte="Frederick Fleet, pelo telefone" tam={74} />
    </AbsoluteFill>
  );
};

// 4 · Na ponte: leme e máquinas
export const A4Ponte: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const leme = w("virar o leme"), maq = w("parar as maquinas");
  return (
    <AbsoluteFill>
      <Camera z={1.02 + 0.06 * entre(t, 0, dur)} x={-30 * entre(t, 0, dur)}>
        <Ponte t={g} gelo={0.6 + 0.4 * entre(t, 0, dur)} telegrafo={entre(g, maq, maq + 0.8)} leme={entre(g, leme, leme + 2.5)}>
          <Pessoa1912 x={700} y={1120} s={1.35} {...E.murdoch.visual} gesto={entre(g, leme - 0.4, leme + 0.2) * 0.6} olhar={1} piscar={pisca(g)} respira={g / 3} cabeca={Math.sin(g * 3) * 2} />
          <Pessoa1912 x={1150} y={1140} s={1.3} traje="marinheiro" cor="#252b3c" penteado="curto" cabelo="#4a3626" olhar={-1} piscar={pisca(g, 1)} respira={g / 3} virado />
        </Ponte>
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={de + dur} nome="Na ponte de comando" sub="O oficial de serviço reage" />
    </AbsoluteFill>
  );
};

// 5 · 37 segundos e a colisão
export const A5Colisao: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const conta = w("passam uns"), raspa = w("raspa no gelo");
  const avanco = entre(g, de, raspa + 0.4);
  const tranco = g > raspa && g < raspa + 1.4 ? Math.sin((g - raspa) * 40) * 6 * (1 - (g - raspa) / 1.4) : 0;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.12 * entre(t, 0, dur)} tremor={Math.abs(tranco)}>
        <CeuNoite t={g} /><MarNoite y={700} t={g} />
        <g transform={`rotate(${-2.5 * entre(g, conta, raspa)} 900 700)`}><Titanic x={-200 + avanco * 980} y={702} s={0.62} t={g} luzes={1} noite fumaca={0.6} /></g>
        <Iceberg x={1540} y={702} s={0.62} noite forma={1} />
        {g > raspa && Array.from({ length: 14 }, (_, i) => { const f = Math.min(1, (g - raspa) / 1.6); return <rect key={i} x={1300 + i * 12 + f * (random(`ix${i}`) * 80 - 40)} y={560 + f * f * 140} width={10 + random(`iw${i}`) * 12} height="8" fill="#c8d8e0" opacity={1 - f * 0.6} transform={`rotate(${i * 30 * f} ${1300 + i * 12} 560)`} />; })}
      </Camera>
      <Numero t={g} em={conta} ate={de + dur} valor={37} rotulo="segundos" dur={Math.max(1, raspa - conta - 0.3)} y={110} tam={130} />
    </AbsoluteFill>
  );
};

// 6 · Título
export const A6Titulo: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const k = vis(g, de + 0.4, de + dur + 0.6, 1.0);
  return (
    <AbsoluteFill>
      <Camera z={1.08 - 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={760} t={g} />
        <Titanic x={500 + t * 26} y={762} s={0.42} t={g} luzes={1} noite fumaca={0.5} />
      </Camera>
      <div style={{ position: "absolute", left: 0, width: W, top: 250, textAlign: "center", opacity: k, fontFamily: SERIF }}>
        <div style={{ fontSize: 30, letterSpacing: 16, color: DOURADO, fontWeight: 700 }}>ECOS DA HISTÓRIA</div>
        <div style={{ fontSize: 190, fontWeight: 700, color: "#f4ecda", letterSpacing: 18, textShadow: "0 6px 30px rgba(0,0,0,.8)", lineHeight: 1.1 }}>TITANIC</div>
        <div style={{ height: 2, width: 600 * entre(g, de + 1, de + 2.6), background: DOURADO, margin: "8px auto" }} />
        <div style={{ fontSize: 40, fontStyle: "italic", fontWeight: 600, color: "#e6d2a8" }}>o que realmente afundou o navio</div>
      </div>
    </AbsoluteFill>
  );
};

// 7 · Não é a história toda: a corrente de erros
const ELOS: [string, string][] = [["avisos que nao chegaram", "avisos que não chegaram"], ["uma regra que ninguem", "uma regra que ninguém mudou"], ["botes que desceram", "botes quase vazios"], ["um navio que estava perto", "um navio perto demais"]];
export const A7Corrente: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const elo = w("ultimo elo");
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={760} t={g} />
        <g opacity={1 - 0.6 * entre(g, elo, elo + 1)}><Iceberg x={W / 2} y={762} s={1.15} noite fundo /></g>
        {/* corrente */}
        {[...ELOS.map((e) => w(e[0])), elo].map((em, i) => {
          const k = entre(g, em, em + 0.5), x = 260 + i * 350, y = 470;
          return <g key={i} opacity={k} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * k})`}>
            <rect x="-120" y="-50" width="240" height="100" rx="50" fill="none" stroke={i === 4 ? "#9fc4d8" : DOURADO} strokeWidth="18" />
            {i < 4 && <path d="M120 0 L230 0" stroke={DOURADO} strokeWidth="18" opacity={entre(g, em + 0.3, em + 0.8)} />}
          </g>;
        })}
      </Camera>
      <Grande g={g} em={w("e verdade mas")} ate={elo} texto="É verdade. Mas não é a história toda." tam={64} y={150} />
      {ELOS.map(([a, txt], i) => <div key={i} style={{ position: "absolute", left: 260 + i * 350 - 160, width: 320, top: 560, textAlign: "center", opacity: vis(g, w(a), de + dur + 1), fontFamily: SERIF, fontSize: 32, fontWeight: 700, color: "#f4ecda", textShadow: "0 2px 10px #000" }}>{txt}</div>)}
      <div style={{ position: "absolute", left: 260 + 4 * 350 - 160, width: 320, top: 560, textAlign: "center", opacity: vis(g, elo, de + dur + 1), fontFamily: SERIF, fontSize: 32, fontWeight: 700, color: "#cfe6f0", textShadow: "0 2px 10px #000" }}>o iceberg · o último elo</div>
    </AbsoluteFill>
  );
};

// 8 · O roteiro do vídeo e a pergunta
export const A8Pergunta: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const cam = AT.useFoco([-34, 48, 0.95], [-33, 47, 1.1], 0, dur);
  const perg = w("o que realmente afundou");
  return (
    <AbsoluteFill>
      <Camera {...cam}>
        <AT.Fundo terra="#d9c49a" mar="#5e7f92" />
        <AT.Seta pontos={ROTA} progresso={entre(g, w("da construcao"), w("na ordem"))} cor={VERMELHO} larg={7} tracejada />
        {(() => { const [x, y] = AT.proj(...LUGAR.belfast); return <Alfinete x={x} y={y} z={cam.z} t={g} em={w("da construcao")} nome="Belfast, 1909" sub="a construção" lado={1} />; })()}
        {(() => { const [x, y] = AT.proj(...LUGAR.naufragio); return <Alfinete x={x} y={y} z={cam.z} t={g} em={w("fundo do mar")} nome="O fundo do mar" sub="1912 · 1985" lado={-1} />; })()}
      </Camera>
      <div style={{ position: "absolute", inset: 0, background: "rgba(10,8,6,.55)", opacity: entre(g, perg - 0.4, perg + 0.4) }} />
      <Grande g={g} em={perg} ate={de + dur + 0.5} texto="O que realmente afundou o Titanic?" tam={84} y={430} />
    </AbsoluteFill>
  );
};

/** Fundo dos títulos de capítulo: mar escuro com o navio ao longe. */
export const FundoCapitulo: React.FC<{ g: number; t: number; dur: number; dia?: boolean }> = ({ g, t, dur, dia }) => (
  <Camera z={1.05 + 0.05 * entre(t, 0, dur)}>
    {dia ? <><CeuDia /><MarDia y={760} g={g} /></> : <><CeuNoite t={g} /><MarNoite y={760} t={g} /></>}
    <Titanic x={1300 + t * 14} y={762} s={0.22} t={g} luzes={dia ? 0 : 1} noite={!dia} fumaca={0.5} />
    <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#000" opacity="0.45" />
  </Camera>
);
export const CapituloCena = (numero: string, titulo: string, dia = false): Cena => ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (<AbsoluteFill><FundoCapitulo g={g} t={t} dur={dur} dia={dia} /><TituloCapitulo t={t} numero={numero} titulo={titulo} ate={dur} /></AbsoluteFill>);
};
export const A9Cap1 = CapituloCena("UM", "O maior navio do mundo", true);

// 10 · Belfast no mapa
export const A10Belfast: Cena = ({ de, dur }) => {
  const g = useG(de);
  const cam = IL.useFoco([-4, 53.5, 0.9], [-5.93, 54.6, 2.6], de + 0.2 - de, dur);
  const [x, y] = IL.proj(...LUGAR.belfast);
  return (
    <AbsoluteFill>
      <Camera {...cam}><IL.Fundo terra="#d9c49a" mar="#5e7f92" /><Alfinete x={x} y={y} z={cam.z} t={g} em={de + 0.8} nome="Belfast" sub="Irlanda · 1909" /></Camera>
      <Data t={g} em={de + 0.3} ate={de + dur} linha1="1909" linha2="Belfast, Irlanda" />
    </AbsoluteFill>
  );
};

/** Casco em construção: armação de costelas e chapas que vão cobrindo. */
const CascoObra: React.FC<{ x: number; y: number; s?: number; chapas: number; nome?: string }> = ({ x, y, s = 1, chapas, nome }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${-980 + i * 33} 0 L${-980 + i * 33} ${-150 - (i > 45 ? (i - 45) * 2 : 0)}`} stroke="#5a4a3a" strokeWidth="5" />)}
    <path d="M-1000 -152 Q-200 -128 760 -150 L760 -166 Q900 -170 1000 -180 L986 0 L-955 0 Q-992 -60 -1000 -152Z" fill="none" stroke="#3a3028" strokeWidth="8" />
    <defs><clipPath id={`ch${nome}`}><rect x="-1000" y="-200" width={2000 * chapas} height="220" /></clipPath></defs>
    <path clipPath={`url(#ch${nome})`} d="M-1000 -152 Q-200 -128 760 -150 L760 -166 Q900 -170 1000 -180 L986 0 L-955 0 Q-992 -60 -1000 -152Z" fill="#6a6058" />
    {Array.from({ length: Math.floor(40 * chapas) }, (_, i) => <path key={i} d={`M${-980 + i * 50} -150 L${-980 + i * 50} 0`} stroke="#4a423c" strokeWidth="2" />)}
    {nome && <text x="0" y="60" textAnchor="middle" fontFamily={SERIF} fontSize="54" fontWeight={700} fill={TINTA}>{nome}</text>}
  </g>
);
const Operario: React.FC<{ x: number; y: number; s?: number; g: number; f?: number; martela?: boolean; anda?: boolean }> = ({ x, y, s = 0.5, g, f = 0, martela, anda }) => (
  <Pessoa1912 x={x + (anda ? ((g * 30 + f * 200) % 400) - 200 : 0)} y={y} s={s} traje="casaco" cor={["#4a4236", "#3a3a40", "#5a4a3a"][Math.floor(f) % 3]} calca="#2e2a26" chapeu="boina" corChapeu="#2e2a24" penteado="curto" bigode={f % 2 ? "grosso" : undefined} cabelo="#3a2a1e" gesto={martela ? 0.6 + 0.3 * Math.abs(Math.sin(g * 6 + f)) : 0} anda={anda ? g * 1.3 + f : 0} piscar={pisca(g, f)} />
);

// 11 · O estaleiro e os três navios irmãos
export const A11Estaleiro: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const irmaos = w("tres navios irmaos"), ol = w("o primeiro e o olympic"), ti = w("o segundo o titanic");
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.08 * entre(t, 0, dur)} x={-40 * entre(t, 0, dur)}>
        <CeuDia /><Nuvens g={g} />
        <rect x="-600" y="820" width={W + 1200} height="600" fill="#6a5e50" />
        <Portico x0={120} x1={1800} base={820} alt={560} />
        <CascoObra x={960} y={800} s={0.78} chapas={0.35 + 0.1 * entre(t, 0, dur)} />
        {Array.from({ length: 8 }, (_, i) => <Operario key={i} x={200 + i * 210} y={1000} s={0.42} g={g} f={i} anda={i % 3 === 0} martela={i % 3 === 1} />)}
      </Camera>
      <Rotulo t={g} em={w("no estaleiro") + 0.3} ate={irmaos} nome="Harland and Wolff" sub="Estaleiro em Belfast" />
      {[0, 1, 2].map((i) => {
        const k = vis(g, irmaos + i * 0.35, de + dur + 1), nome = i === 0 ? (g > ol ? "Olympic" : "1") : i === 1 ? (g > ti ? "Titanic" : "2") : "3";
        return <div key={i} style={{ position: "absolute", left: 380 + i * 420, top: 120, width: 360, textAlign: "center", opacity: k, fontFamily: SERIF, background: "rgba(239,230,210,.9)", padding: "10px 0", borderTop: `5px solid ${i === 1 && g > ti ? VERMELHO : DOURADO}` }}>
          <svg width="300" height="70" viewBox="-1050 -480 2100 520"><Titanic x={0} y={0} s={1} /></svg>
          <div style={{ fontSize: 40, fontWeight: 700, color: TINTA }}>{nome}</div>
        </div>;
      })}
    </AbsoluteFill>
  );
};

// 12 · Maior e mais luxuoso, não mais rápido
export const A12Luxo: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const rap = w("o navio mais rapido"), lux = w("e ser o maior");
  return (
    <AbsoluteFill>
      <Camera z={1.03 + 0.05 * entre(t, 0, dur)}><CeuDia /><Nuvens g={g} /><MarDia y={760} g={g} /><Titanic x={900 + t * 20} y={762} s={0.62} t={g} fumaca={0.8} /></Camera>
      <div style={{ position: "absolute", left: 140, top: 110, display: "flex", gap: 40, fontFamily: SERIF }}>
        {[[rap, "o mais rápido", false], [lux, "o maior e o mais luxuoso", true]].map(([em, txt, ok], i) => {
          const k = vis(g, em as number, de + dur);
          return <div key={i} style={{ opacity: k, background: "rgba(239,230,210,.92)", padding: "16px 30px", fontSize: 46, fontWeight: 700, color: TINTA, borderLeft: `8px solid ${ok ? "#3a6a3a" : VERMELHO}` }}>
            <span style={{ color: ok ? "#3a6a3a" : VERMELHO }}>{ok ? "✓ " : "✗ "}</span>{txt as string}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// 13 · O pórtico, os rebites e os operários mortos
export const A13Rebites: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const reb = w("tres milhoes de rebites"), mortos = w("pelo menos oito");
  const zoom = entre(g, reb - 0.5, reb + 1.5) * (1 - entre(g, mortos - 0.6, mortos + 0.6));
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 1.6 * zoom} x={-500 * zoom} y={-260 * zoom}>
        <CeuDia /><Nuvens g={g} y={80} />
        <rect x="-600" y="820" width={W + 1200} height="600" fill="#6a5e50" />
        <Portico x0={60} x1={1860} base={820} alt={600} />
        <g opacity="0.7"><CascoObra x={980} y={760} s={0.66} chapas={0.85} /></g>
        <CascoObra x={940} y={810} s={0.8} chapas={0.55 + 0.15 * entre(t, 0, dur)} />
        {Array.from({ length: 10 }, (_, i) => <Operario key={i} x={160 + i * 180} y={1010} s={0.4} g={g} f={i} martela={i % 2 === 0} anda={i % 2 === 1} />)}
        {Array.from({ length: 6 }, (_, i) => <Operario key={`m${i}`} x={1300 + i * 60} y={720} s={0.3} g={g} f={i + 3} martela />)}
        {Array.from({ length: 6 }, (_, i) => Math.sin(g * 6 + i + 3) > 0.9 ? <circle key={`f${i}`} cx={1320 + i * 60} cy={640} r="10" fill="#ffd27a" opacity="0.8" /> : null)}
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={reb} nome="O pórtico de aço" sub="Olympic e Titanic, lado a lado" />
      <Numero t={g} em={reb} ate={mortos - 0.2} valor={3000000} rotulo="rebites, muitos martelados à mão" y={120} tam={120} />
      <Numero t={g} em={mortos} ate={de + dur} valor={8} rotulo="operários mortos na construção, pelo menos" y={120} tam={120} dur={0.8} cor="#e6c0a8" />
    </AbsoluteFill>
  );
};

// 14 · O lançamento: 31 de maio de 1911
export const A14Lancamento: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const desl = w("desliza para a agua"), gar = w("nao ha garrafa"), sebo = w("para o casco escorregar"), cem = w("100 mil pessoas");
  const k = entre(g, desl, desl + 6);
  return (
    <AbsoluteFill>
      <Camera z={1.05 - 0.05 * entre(t, 0, dur)}>
        <CeuDia /><Nuvens g={g} />
        <MarDia y={800} g={g} />
        <path d="M-200 700 L700 820 L700 1200 L-200 1200Z" fill="#7a6e60" />
        <g transform={`translate(${k * 900} ${k * 70}) rotate(${4 - 4 * k} 400 760)`}>
          <Titanic x={420} y={760} s={0.5} soCasco t={g} />
        </g>
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-100 + (i % 20) * 40} cy={880 + Math.floor(i / 20) * 40 + Math.sin(g * 3 + i) * 2} r="12" fill={["#3a3530", "#5a4636", "#2e3440"][i % 3]} opacity={entre(g, cem - 1, cem)} />)}
      </Camera>
      <Data t={g} em={de + 0.3} ate={gar} linha1="31 de maio de 1911" linha2="Lançamento do casco" />
      <Conceito t={g} em={gar} ate={sebo} rotulo="CURIOSIDADE" titulo="Sem champanhe" texto="A White Star Line não batizava os seus navios com garrafa quebrada na proa." lado="dir" />
      <Numero t={g} em={sebo + 1.2} ate={cem - 0.2} valor={20} rotulo="toneladas de sebo e sabão na rampa" y={140} tam={120} dur={0.9} />
      <Numero t={g} em={cem} ate={de + dur} valor={100000} rotulo="pessoas assistem" y={140} tam={120} />
    </AbsoluteFill>
  );
};

// 15 · Dez meses de acabamento: as chaminés sobem
export const A15Acabamento: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ch = Math.min(4, Math.floor(entre(g, w("as chamines"), w("cada detalhe") + 1) * 4.99));
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)} x={-30 * entre(t, 0, dur)}>
        <CeuDia /><Nuvens g={g} /><MarDia y={800} g={g} />
        <rect x="-600" y="780" width="900" height="400" fill="#7a6e60" />
        <path d="M200 790 L200 200 L620 200" stroke="#4a4640" strokeWidth="16" fill="none" />
        <path d={`M600 200 L600 ${300 + Math.sin(g) * 20}`} stroke="#2a2a2a" strokeWidth="3" />
        <Titanic x={1000} y={802} s={0.55} chamines={ch} botes={ch * 4} t={g} />
      </Camera>
      <Numero t={g} em={w("dez meses") - 0.2} ate={de + dur} valor={10} rotulo="meses de acabamento" y={120} tam={120} dur={0.8} />
    </AbsoluteFill>
  );
};

// 16 · O Olympic bate no Hawke
export const A16Hawke: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const bate = w("bate num navio de guerra") + 0.8;
  const tr = g > bate && g < bate + 1 ? (1 - (g - bate)) * 10 : 0;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.1 * entre(t, 0, dur)} tremor={tr}>
        <CeuDia /><Nuvens g={g} /><MarDia y={720} g={g} />
        <Titanic x={780 + entre(g, de, bate) * 140} y={722} s={0.48} t={g} fumaca={0.8} />
        <g transform={`translate(${-300 + entre(g, de, bate) * 580} 0)`}><NavioUm x={0} y={740} s={0.32} chamine="#8a8a8a" topo="#5a5a5a" t={g} /></g>
        {g > bate && <circle cx={445} cy={705} r={30 + (g - bate) * 60} fill="#fff" opacity={Math.max(0, 0.6 - (g - bate) * 0.4)} />}
      </Camera>
      <Data t={g} em={w("em setembro") - 0.2} ate={de + dur} linha1="Setembro de 1911" linha2="Perto da Inglaterra" />
      <Rotulo t={g} em={w("o irmao mais velho") - 0.2} ate={bate} nome="Olympic" sub="O irmão mais velho" />
      <Rotulo t={g} em={bate + 0.3} ate={de + dur} nome="HMS Hawke" sub="Navio de guerra britânico" lado="dir" />
    </AbsoluteFill>
  );
};

// 17 · Volta para Belfast; a viagem é adiada
export const A17Adiada: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const cam = IL.useFoco([-3.5, 52.5, 1.0], [-4, 52.8, 1.15], 0, dur);
  const adia = w("marcada para")
  return (
    <AbsoluteFill>
      <Camera {...cam}>
        <IL.Fundo terra="#d9c49a" mar="#5e7f92" />
        <IL.Seta pontos={[LUGAR.wight, [-5.5, 50.0], [-6.5, 52.5], [-5.5, 54.1], LUGAR.belfast]} progresso={entre(g, de + 0.3, de + 4)} cor={VERMELHO} larg={8} tracejada />
        {(() => { const [x, y] = IL.proj(...LUGAR.belfast); return <Alfinete x={x} y={y} z={cam.z} t={g} em={de + 3.5} nome="Belfast" sub="o Olympic volta para o reparo" />; })()}
      </Camera>
      <div style={{ position: "absolute", right: 140, top: 300, display: "flex", gap: 30, fontFamily: SERIF, opacity: vis(g, adia, de + dur + 0.6) }}>
        {["MARÇO", "ABRIL"].map((m, i) => (
          <div key={m} style={{ width: 220, background: PAPEL, boxShadow: "0 8px 20px rgba(0,0,0,.35)", textAlign: "center", position: "relative", opacity: i === 1 ? entre(g, w("abril", adia), w("abril", adia) + 0.4) : 1 }}>
            <div style={{ background: VERMELHO, color: "#fff", fontSize: 34, fontWeight: 700, padding: 6 }}>{m}</div>
            <div style={{ fontSize: 110, fontWeight: 700, color: TINTA }}>{i === 0 ? 20 : 10}</div>
            {i === 0 && <div style={{ position: "absolute", left: 10, top: 90, width: 200 * entre(g, w("abril", adia) - 0.6, w("abril", adia)), height: 10, background: VERMELHO, transform: "rotate(-20deg)" }} />}
          </div>
        ))}
      </div>
      <Grande g={g} em={adia} ate={de + dur} texto="viagem inaugural adiada" tam={44} y={720} />
    </AbsoluteFill>
  );
};

// 18 · 269 metros, quatro chaminés (a quarta é falsa)
export const A18Medidas: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const m = w("269 metros"), ch = w("tem quatro chamines"), q = w("a quarta");
  const foco4 = entre(g, q, q + 1);
  return (
    <AbsoluteFill>
      <Camera z={1 + 0.9 * foco4} x={260 * foco4} y={180 * foco4}>
        <CeuDia /><Nuvens g={g} /><MarDia y={760} g={g} />
        <Titanic x={W / 2} y={762} s={0.86} t={g} fumaca={0.7} />
        <g opacity={vis(g, m, ch)}><path d={`M${W / 2 - 860} 820 L${W / 2 + 860} 820`} stroke={DOURADO} strokeWidth="5" /><path d={`M${W / 2 - 860} 800 L${W / 2 - 860} 840 M${W / 2 + 860} 800 L${W / 2 + 860} 840`} stroke={DOURADO} strokeWidth="5" /></g>
        {[-380, -120, 140, 400].map((fx, i) => <g key={i} opacity={entre(g, ch + i * 0.3, ch + i * 0.3 + 0.3) * (1 - entre(g, q - 0.3, q))}><circle cx={W / 2 + fx * 0.86 - 15} cy={410} r="34" fill={VERMELHO} /><text x={W / 2 + fx * 0.86 - 15} y="424" textAnchor="middle" fontFamily={SERIF} fontSize="40" fontWeight={700} fill="#fff">{i + 1}</text></g>)}
        <g opacity={entre(g, q + 0.5, q + 1)}><rect x={W / 2 - 380 * 0.86 - 60} y={400} width="90" height="170" fill="none" stroke={VERMELHO} strokeWidth="5" strokeDasharray="12 8" /></g>
      </Camera>
      <Numero t={g} em={m} ate={ch - 0.2} valor={269} rotulo="metros de comprimento" y={110} tam={130} dur={1} />
      <Conceito t={g} em={w("maior objeto")} ate={ch} rotulo="NA ÉPOCA" titulo="O maior objeto em movimento" texto="já construído pelo ser humano" lado="dir" />
      <Conceito t={g} em={q + 1} ate={de + dur} rotulo="A QUARTA CHAMINÉ" titulo="Só ventilação" texto="Servia para ventilar e deixar o navio mais imponente" lado="dir" />
    </AbsoluteFill>
  );
};

// 19 · O luxo da primeira classe
export const A19Escadaria: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.1 * entre(t, 0, dur)} y={60 * entre(t, 0, dur)}>
        <Escadaria t={g}>
          <Pessoa1912 x={760} y={760 + entre(t, 1, 8) * 180} s={0.75 + 0.15 * entre(t, 1, 8)} {...E.astor.visual} anda={t < 8 ? g * 1.2 : 0} piscar={pisca(g)} />
          <Pessoa1912 x={1180} y={900} s={0.9} traje="vestido" cor="#6a3a4a" cabelo="#4a2e1e" penteado="ondulado" chapeu="feminino" corChapeu="#3a2030" pluma="#e8d8c8" piscar={pisca(g, 2)} respira={g / 3} olhar={-1} />
          <Pessoa1912 x={1300} y={910} s={0.9} traje="terno" cor="#22222a" cabelo="#3a2a1e" bigode="grosso" piscar={pisca(g, 3)} respira={g / 3} olhar={-1} gesto={0.15} />
        </Escadaria>
      </Camera>
      <ListaG g={g} ate={de + dur} x={120} y={540} tam={42} itens={[[w("escadaria de madeira"), "escadaria com cúpula de vidro"], [w("piscina aquecida"), "piscina aquecida"], [w("banho turco"), "banho turco"], [w("quadra de squash"), "quadra de squash"], [w("restaurantes"), "restaurantes à la carte"]]} />
      <Rotulo t={g} em={de + 0.3} ate={w("escadaria de madeira") + 0.3} nome="Primeira classe" sub="O luxo por dentro" lado="dir" y={80} />
    </AbsoluteFill>
  );
};

// 20 · Ismay e Andrews
export const A20Homens: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const is = w("bruce ismay"), an = w("e thomas andrews");
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.07 * entre(t, 0, dur)} x={-40 * entre(t, 0, dur)}>
        <rect width={W} height={H} fill="#5a4630" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 250 + 20} y="80" width="210" height="480" fill="#6a5238" stroke="#3e2e1e" strokeWidth="6" />)}
        <rect x="560" y="140" width="800" height="380" fill="#2a4a6a" stroke="#1a2a3a" strokeWidth="10" />
        <g opacity="0.8"><svg x="600" y="230" width="720" height="200" viewBox="-1050 -480 2100 560"><g stroke="#cfe0f0" strokeWidth="5" fill="none"><path d="M-1000 -152 Q-200 -128 760 -150 L760 -166 Q900 -170 1000 -180 L986 0 L-955 0 Q-992 -60 -1000 -152Z" />{[-380, -120, 140, 400].map((fx) => <path key={fx} d={`M${fx - 36} -222 L${fx + 36} -222 L${fx + 18} -410 L${fx - 54} -410Z`} />)}{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-940 + i * 125} -140 L${-940 + i * 125} 0`} />)}</g></svg></g>
        <rect x="0" y="760" width={W} height="400" fill="#3a2a1c" />
        <Pessoa1912 x={600} y={1080} s={1.15} {...E.ismay.visual} olhar={1} piscar={pisca(g)} respira={g / 3} gesto={entre(g, is, is + 0.5) * 0.35 * (1 - entre(g, an, an + 0.5))} />
        <Pessoa1912 x={1320} y={1080} s={1.15} {...E.andrews.visual} olhar={-1} piscar={pisca(g, 2)} respira={g / 3.3} gesto={entre(g, an + 1, an + 1.6) * 0.5} virado />
        <rect x="380" y="900" width="1160" height="40" fill="#6a4a2c" /><rect x="420" y="940" width="40" height="160" fill="#4a3220" /><rect x="1460" y="940" width="40" height="160" fill="#4a3220" />
        <rect x="600" y="880" width="600" height="22" fill="#dfe8f0" transform="rotate(-2 900 890)" />
      </Camera>
      <Rotulo t={g} em={is} ate={an} nome="Bruce Ismay" sub="Presidente da White Star Line" />
      <Rotulo t={g} em={an} ate={de + dur} nome="Thomas Andrews" sub="Engenheiro do estaleiro" lado="dir" />
    </AbsoluteFill>
  );
};

// 21 · Os 16 compartimentos estanques
export const A21Compartimentos: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const portas = w("as portas se fecham"), dois = w("com dois compartimentos"), quatro = w("ate com os quatro");
  const ag = (i: number) => (i < 2 ? entre(g, dois, dois + 1.5) * 0.55 : 0) + (i < 4 ? entre(g, quatro, quatro + 1.5) * (i < 2 ? 0.2 : 0.7) : 0);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <CorteCasco t={g} agua={Array.from({ length: 16 }, (_, i) => ag(i))} />
        {Array.from({ length: 15 }, (_, i) => { const k = entre(g, portas + i * 0.06, portas + 0.4 + i * 0.06); return <rect key={i} x={160 + (i + 1) * 100 - 9} y={800 - 120 * k} width="18" height={120 * k} fill={VERMELHO} opacity={k * (1 - entre(g, dois - 0.5, dois))} />; })}
      </Camera>
      <Conceito t={g} em={de + 0.4} ate={de + dur} titulo="Compartimentos estanques" texto="16 partes separadas por paredes; se a água entra, as portas se fecham" />
      <Grande g={g} em={dois} ate={quatro} texto="2 inundados: flutua" tam={56} y={900} cor={TINTA} />
      <Grande g={g} em={quatro} ate={de + dur} texto="os 4 primeiros: ainda flutua" tam={56} y={900} cor={TINTA} />
    </AbsoluteFill>
  );
};

// 22 · "Praticamente inafundável"
export const A22Inafundavel: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Papel escuro />
      <div style={{ position: "absolute", left: 560, top: 90 + 20 * entre(t, 0, dur), width: 800, height: 880, background: "#efe6d2", boxShadow: "0 20px 50px rgba(0,0,0,.6)", transform: `rotate(-2deg) scale(${1 + 0.06 * entre(t, 0, dur)})`, fontFamily: SERIF, padding: 50, color: TINTA }}>
        <div style={{ fontSize: 66, fontWeight: 700, textAlign: "center", borderBottom: `3px double ${TINTA}`, paddingBottom: 10 }}>THE SHIPBUILDER</div>
        <div style={{ fontSize: 26, textAlign: "center", letterSpacing: 4, margin: "10px 0 30px" }}>REVISTA TÉCNICA · 1911</div>
        <div style={{ fontSize: 34, lineHeight: 1.5, opacity: 0.55 }}>{"Os novos navios da White Star Line, Olympic e Titanic, trazem portas estanques acionadas da ponte de comando, de modo que o navio é".split(" ").map((x, i) => <span key={i}>{x} </span>)}</div>
        <div style={{ fontSize: 58, fontWeight: 700, marginTop: 20, background: `linear-gradient(transparent 55%, rgba(232,193,74,${entre(g, w("praticamente inafundavel"), w("praticamente inafundavel") + 0.8)}) 55%)` }}>praticamente inafundável.</div>
      </div>
      <Carimbo g={g} em={w("nunca chegou")} ate={de + dur + 1} texto="A COMPANHIA NUNCA PROMETEU" x={600} y={700} tam={40} />
      <Grande g={g} em={w("mas a ideia pegou")} ate={de + dur} texto="mas a ideia pegou" tam={54} y={960} />
    </AbsoluteFill>
  );
};

// 23 · A lei dos botes
export const A23LeiBotes: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const lei = w("a lei britanica"), p16 = w("precisava de 16"), p20 = w("ele leva 20"), cabem = w("so cabem neles");
  const n = g > p20 ? 16 + Math.min(4, Math.floor(entre(g, p20, p20 + 1) * 4.99)) : Math.floor(16 * entre(g, p16, p16 + 1.5));
  return (
    <AbsoluteFill>
      <Papel />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(0 ${-20 * entre(t, 0, dur)})`}>
          {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${240 + (i % 10) * 150} ${560 + Math.floor(i / 10) * 120})`}><path d="M-60 0 L60 0 L48 30 L-48 30Z" fill={i >= 16 ? VERMELHO : "#f7f3e8"} stroke={TINTA} strokeWidth="4" /></g>)}
        </g>
      </svg>
      <Conceito t={g} em={lei} ate={p16} rotulo="A REGRA DE 1894" titulo="Botes pelo tamanho" texto="A lei contava os botes pela tonelagem do navio, numa tabela feita para barcos bem menores" topo={100} />
      <Grande g={g} em={p16} ate={p20} texto="a regra pedia 16 botes" tam={60} y={180} cor={TINTA} />
      <Grande g={g} em={p20} ate={cabem} texto="o Titanic levava 20" tam={60} y={180} cor={TINTA} />
      <Numero t={g} em={cabem} ate={de + dur} valor={1178} rotulo="lugares nos botes" y={150} cor={VERMELHO} tam={140} />
    </AbsoluteFill>
  );
};
