// Capítulo 2 (A viagem inaugural) e Capítulo 3 (Os avisos).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { Titanic, NavioUm, Iceberg, CeuNoite, MarNoite, CORT } from "./kitT";
import { SalaRadio, Ponte, CestoGavea } from "./cenarios";
import { Pessoa1912 } from "./Pessoa1912";
import { ELENCO_TITANIC as E } from "./elenco";
import { Rotulo, Data, Conceito, Frase, Numero, Alfinete } from "./textos";
import { w } from "./tempo";
import { type Cena, useG, pisca, vis, IL, AT, LUGAR, ROTA, Papel, Grande, ListaG, Carimbo, SERIF, TINTA, VERMELHO, DOURADO, PAPEL } from "./base";
import { CapituloCena } from "./cenasA";

const CeuDia: React.FC = () => (<g><defs><linearGradient id="cdiaB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb0c4" /><stop offset="1" stopColor="#c9d6dc" /></linearGradient></defs><rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="url(#cdiaB)" /></g>);
const MarDia: React.FC<{ y: number; g: number }> = ({ y, g }) => (<g><rect x="-600" y={y} width={W + 1200} height={H + 800} fill="#4f7e98" />{Array.from({ length: 30 }, (_, i) => { const yy = y + 10 + i * i * 1.6, xx = ((random(`mb${i}`) * W * 1.4 + g * (10 + i)) % (W + 400)) - 200; return <path key={i} d={`M${xx} ${yy} q30 -6 60 0`} stroke="#9cc0d4" strokeWidth="3" fill="none" opacity="0.5" />; })}</g>);
const Multidao: React.FC<{ g: number; x0: number; x1: number; y: number; n?: number; acena?: boolean; s?: number }> = ({ g, x0, x1, y, n = 30, acena, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = x0 + (i / n) * (x1 - x0) + random(`mx${i}`) * 20, yy = y + (i % 3) * 14 * s; const cor = ["#3a3530", "#5a4636", "#2e3440", "#6a5a48", "#4a3a44"][i % 5];
    return <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}><path d="M-12 0 L12 0 L10 -40 L-10 -40Z" fill={cor} /><circle cy="-50" r="10" fill="#d8aa86" />{i % 2 === 0 && <path d="M-11 -56 Q0 -66 11 -56Z" fill="#2a2420" />}{acena && i % 3 === 0 && <path d={`M8 -36 L${16 + Math.sin(g * 8 + i) * 6} -66`} stroke={cor} strokeWidth="6" strokeLinecap="round" />}</g>; })}</g>
);
const Telegrama: React.FC<{ g: number; em: number; ate: number; de_: string; texto: string; x: number; y: number; rot?: number }> = ({ g, em, ate, de_, texto, x, y, rot = -3 }) => {
  const k = vis(g, em, ate, 0.4);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 520, opacity: k, transform: `rotate(${rot}deg) translateY(${(1 - k) * 30}px)`, background: "#f3ecd8", boxShadow: "0 10px 26px rgba(0,0,0,.5)", padding: "16px 24px", fontFamily: "Courier New, monospace", color: TINTA }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: VERMELHO, borderBottom: "2px solid #b8a888", paddingBottom: 4 }}>MARCONI · TELEGRAMA</div>
      <div style={{ fontSize: 22, marginTop: 8 }}>DE: {de_}</div>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6, lineHeight: 1.25 }}>{texto}</div>
    </div>
  );
};

export const B1Cap2 = CapituloCena("DOIS", "A viagem inaugural", true);

// Southampton no mapa
export const B2Southampton: Cena = ({ de, dur }) => {
  const g = useG(de);
  const cam = IL.useFoco([-3, 52.5, 1.0], [-1.4, 50.9, 3.2], 0, dur);
  const [x, y] = IL.proj(...LUGAR.southampton);
  return (
    <AbsoluteFill>
      <Camera {...cam}><IL.Fundo terra="#d9c49a" mar="#5e7f92" /><Alfinete x={x} y={y} z={cam.z} t={g} em={w("porto de southampton")} nome="Southampton" sub="Inglaterra" /></Camera>
      <Data t={g} em={de + 0.3} ate={de + dur} linha1="10 de abril de 1912" linha2="Partida para Nova York" />
    </AbsoluteFill>
  );
};

// Ao meio-dia, a partida
export const B3Partida: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.08 * entre(t, 0, dur)} x={-60 * entre(t, 0, dur)}>
        <CeuDia /><MarDia y={760} g={g} />
        <rect x="-600" y="740" width={W + 1200} height="70" fill="#7a6e60" />
        <Titanic x={980 + t * 18} y={760} s={0.62} t={g} fumaca={1} />
        <rect x="-600" y="860" width={W + 1200} height="400" fill="#6a5e50" />
        <Multidao g={g} x0={-100} x1={2000} y={960} n={46} acena s={1.4} />
      </Camera>
      <Data t={g} em={de + 0.3} ate={de + dur} linha1="Meio-dia" linha2="O Titanic solta as amarras" />
    </AbsoluteFill>
  );
};

// O quase acidente com o New York
export const B4NewYork: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const puxa = w("arrebenta as cordas"), evita = w("a batida e evitada"), atrasa = w("a partida atrasa");
  const giro = entre(g, puxa, evita) * 22;
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.1 * entre(t, 0, dur)}>
        <CeuDia /><MarDia y={700} g={g} />
        <rect x="-600" y="680" width="1100" height="40" fill="#7a6e60" />
        <Titanic x={500 + entre(g, de, de + dur) * 900} y={702} s={0.5} t={g} fumaca={0.9} />
        <g transform={`translate(${300 + entre(g, puxa, evita) * 260} ${720 + entre(g, puxa, evita) * 60}) rotate(${giro})`}><NavioUm x={0} y={0} s={0.42} chamine="#1a1a1a" topo="#1a1a1a" /></g>
        {g > puxa && g < puxa + 1.2 && [0, 1].map((i) => <path key={i} d={`M${120 + i * 80} 700 q20 -30 40 0`} stroke="#d8c8a0" strokeWidth="4" fill="none" opacity={1 - (g - puxa)} />)}
      </Camera>
      <Rotulo t={g} em={w("o new york") - 0.2} ate={evita} nome="New York" sub="Puxado pela água do casco" />
      <Grande g={g} em={evita} ate={atrasa} texto="a batida é evitada por pouco" tam={54} y={120} />
      <Grande g={g} em={atrasa} ate={de + dur} texto="+ 1 hora de atraso" tam={66} y={120} />
    </AbsoluteFill>
  );
};

// O carvão em falta
export const B5Carvao: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const greve = w("uma greve dos mineiros"), tira = w("a companhia tira carvao"), pass = w("muitos dos passageiros");
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuDia /><MarDia y={720} g={g} />
        <rect x="-600" y="700" width={W + 1200} height="40" fill="#7a6e60" />
        {[0, 1, 2].map((i) => <NavioUm key={i} x={260 + i * 420} y={722} s={0.32} chamine="#c8452a" />)}
        <Titanic x={1560} y={722} s={0.36} t={g} fumaca={0.6} />
        {g > tira && Array.from({ length: 9 }, (_, i) => { const f = ((g - tira) * 0.5 + i / 9) % 1; const x0 = 260 + (i % 3) * 420; return <g key={i} transform={`translate(${x0 + (1360 - x0 - 120) * f} ${660 - Math.sin(f * Math.PI) * 120})`}><rect x="-16" y="-12" width="32" height="24" rx="6" fill="#2a2420" /></g>; })}
        {g > pass && Array.from({ length: 10 }, (_, i) => { const f = ((g - pass) * 0.3 + i / 10) % 1; return <g key={i} transform={`translate(${200 + f * 1200} 710)`}><path d="M-5 0 L5 0 L4 -16 L-4 -16Z" fill="#3a3530" /><circle cy="-20" r="4.5" fill="#d8aa86" /></g>; })}
      </Camera>
      <Conceito t={g} em={greve} ate={tira} rotulo="CONTEXTO" titulo="Greve do carvão" texto="Os mineiros britânicos pararam em 1912 e o combustível faltou nos portos" />
      <Rotulo t={g} em={tira + 0.4} ate={de + dur} nome="Carvão de outros navios" sub="Eles ficam parados no porto" />
    </AbsoluteFill>
  );
};

// O capitão Smith
export const B6Smith: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.06 + 0.08 * entre(t, 0, dur)} x={-40 * entre(t, 0, dur)}>
        <CeuDia /><MarDia y={640} g={g} />
        <rect x="-600" y="700" width={W + 1200} height="500" fill="#e8e4d8" />
        <rect x="-600" y="700" width={W + 1200} height="14" fill="#b8b4a8" />
        {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-300 + i * 110} y="714" width="8" height="200" fill="#d0ccc0" />)}
        <Pessoa1912 x={820} y={1180} s={1.4} {...E.smith.visual} olhar={1} piscar={pisca(g)} respira={g / 3.4} cabeca={Math.sin(g * 0.6) * 2} bracoEsq={0.15} />
        <Pessoa1912 x={1320} y={1120} s={1.05} {...E.murdoch.visual} olhar={-1} piscar={pisca(g, 2)} respira={g / 3} virado />
      </Camera>
      <Rotulo t={g} em={w("capitao edward smith") - 0.2} ate={de + dur} nome="Edward Smith" sub="Capitão · 62 anos" />
      <Conceito t={g} em={w("um dos comandantes") - 0.2} ate={de + dur} rotulo="QUEM ERA" titulo="Veterano da White Star" texto="Um dos comandantes mais experientes da companhia" lado="dir" />
    </AbsoluteFill>
  );
};

// Cherbourg, Queenstown e o Atlântico aberto
export const B7Rota: Cena = ({ de, dur }) => {
  const g = useG(de);
  const ch = w("cherbourg"), qu = w("queenstown"), at = w("segue para o atlantico"), bordo = w("a bordo a cerca");
  const cam = IL.useFoco([-3.5, 50.8, 1.4], [-6.5, 51.0, 1.0], ch - de, at - de + 1.5);
  return (
    <AbsoluteFill>
      <Camera {...cam}>
        <IL.Fundo terra="#d9c49a" mar="#5e7f92" />
        <IL.Seta pontos={ROTA.slice(0, 7)} progresso={entre(g, de, at + 2) * 0.95} cor={VERMELHO} larg={8} tracejada />
        {(() => { const [x, y] = IL.proj(...LUGAR.southampton); return <Alfinete x={x} y={y} z={cam.z} t={g} em={de} nome="Southampton" />; })()}
        {(() => { const [x, y] = IL.proj(...LUGAR.cherbourg); return <Alfinete x={x} y={y} z={cam.z} t={g} em={ch} nome="Cherbourg" sub="França · 10 de abril, à noite" />; })()}
        {(() => { const [x, y] = IL.proj(...LUGAR.queenstown); return <Alfinete x={x} y={y} z={cam.z} t={g} em={qu} nome="Queenstown" sub="Irlanda · 11 de abril" lado={-1} />; })()}
      </Camera>
      <Numero t={g} em={bordo} ate={de + dur} valor={2200} rotulo="pessoas a bordo, cerca de" y={120} tam={120} />
    </AbsoluteFill>
  );
};

// Retrato da sociedade: os três andares (corte do navio em três faixas)
const FAIXAS: [string, string][] = [["1ª classe", "#c9a45a"], ["2ª classe", "#8aa0b0"], ["3ª classe", "#8a6a50"]];
const Classes: React.FC<{ g: number; luz: [number, number, number] }> = ({ g, luz }) => (
  <g>
    <rect x="-600" y="-600" width={W + 1200} height={H + 1200} fill="#e9dfc6" />
    <path d="M120 170 L1260 170 L1290 960 Q690 1000 120 960Z" fill="#f7f1e2" stroke={TINTA} strokeWidth="6" />
    {FAIXAS.map(([n, c], i) => (
      <g key={i}>
        <rect x="130" y={180 + i * 260} width="1140" height="250" fill={c} opacity={0.18 + 0.55 * luz[i]} />
        <text x="150" y={230 + i * 260} fontFamily={SERIF} fontSize="40" fontWeight={700} fill={TINTA}>{n}</text>
      </g>
    ))}
    {[0, 1, 2, 3, 4].map((i) => <Pessoa1912 key={`a${i}`} x={420 + i * 170} y={425} s={0.4} {...(i === 0 ? E.astor.visual : i === 3 ? E.isidor.visual : i === 4 ? E.ida.visual : i === 1 ? { traje: "vestido" as const, cor: "#6a3a4a", cabelo: "#4a2e1e", penteado: "ondulado" as const, chapeu: "feminino" as const, corChapeu: "#3a2030", pluma: "#e8d8c8" } : { traje: "terno" as const, cor: "#22222a", cabelo: "#3a2a1e", bigode: "grosso" as const })} piscar={pisca(g, i)} respira={g / 3} olhar={i > 2 ? -1 : 1} />)}
    {Array.from({ length: 7 }, (_, i) => <Pessoa1912 key={`b${i}`} x={330 + i * 135} y={685} s={0.38} traje={i % 3 === 0 ? "vestido" : "terno"} cor={["#4a4a5a", "#5a4a3a", "#3a4a5a"][i % 3]} penteado={i % 3 === 0 ? "coque" : "repartido"} cabelo="#4a3626" chapeu={i % 2 ? "coco" : "nenhum"} piscar={pisca(g, i)} respira={g / 3} />)}
    {Array.from({ length: 12 }, (_, i) => <Pessoa1912 key={`c${i}`} x={280 + i * 82} y={945} s={0.36} traje={i % 2 ? "vestido" : "casaco"} cor={["#6a5a48", "#4a4236", "#5a4a3a", "#7a6450"][i % 4]} calca="#3a342c" penteado={i % 2 ? "coque" : "curto"} cabelo={["#3a2a1e", "#8a6a3a", "#1e1612"][i % 3]} chapeu={i % 2 ? "nenhum" : "boina"} corChapeu="#3e382e" bigode={i % 4 === 0 ? "grosso" : undefined} piscar={pisca(g, i)} respira={g / 3} />)}
  </g>
);
const Nota: React.FC<{ g: number; em: number; ate: number; y: number; titulo: string; texto: string }> = ({ g, em, ate, y, titulo, texto }) => (
  <div style={{ position: "absolute", left: 1330, top: y, width: 520, fontFamily: SERIF, opacity: vis(g, em, ate), transform: `translateX(${(1 - entre(g, em, em + 0.5)) * 40}px)` }}>
    <div style={{ fontSize: 44, fontWeight: 700, color: TINTA }}>{titulo}</div>
    <div style={{ height: 2, width: 300, background: DOURADO, margin: "4px 0 6px" }} />
    <div style={{ fontSize: 30, fontWeight: 600, color: "#5a4a38", lineHeight: 1.2 }}>{texto}</div>
  </div>
);
export const B8Primeira: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const pc = w("na primeira classe viajam"), as = w("john jacob astor"), st = w("isidore ida");
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.04 * entre(t, 0, dur)}><Classes g={g} luz={[entre(g, pc, pc + 0.5), 0, 0]} /></Camera>
      <Nota g={g} em={de + 0.3} ate={pc} y={200} titulo="Um retrato da sociedade" texto="dividido em três andares" />
      <Nota g={g} em={as} ate={de + dur + 1} y={200} titulo="John Jacob Astor" texto="milionário americano" />
      <Nota g={g} em={st} ate={de + dur + 1} y={420} titulo="Isidor e Ida Straus" texto="donos da loja de departamentos Macy's" />
    </AbsoluteFill>
  );
};
export const B9Terceira: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const sc = w("na segunda classe"), tc = w("e na terceira classe"), im = w("imigrantes da irlanda");
  const k3 = entre(g, tc, tc + 1.2);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.04 * entre(t, 0, dur)}><Classes g={g} luz={[0, entre(g, sc, sc + 0.5) * (1 - k3), k3]} /></Camera>
      <Nota g={g} em={sc} ate={tc} y={440} titulo="Segunda classe" texto="professores, comerciantes, religiosos" />
      <Nota g={g} em={tc} ate={de + dur + 1} y={560} titulo="Terceira: mais de 700" texto="imigrantes que levavam tudo o que tinham" />
      <ListaG g={g} ate={de + dur} x={1330} y={790} tam={38} claro={false} itens={[[im, "Irlanda"], [w("da escandinavia"), "Escandinávia"], [w("do oriente medio"), "Oriente Médio"]]} />
    </AbsoluteFill>
  );
};

// 870 libras x 7 libras; 700 pessoas e duas banheiras
const Bilhete: React.FC<{ k: number; classe: string; preco: string; cor: string; x: number }> = ({ k, classe, preco, cor, x }) => (
  <div style={{ position: "absolute", left: x, top: 260, width: 560, height: 300, opacity: k, transform: `rotate(${x > 900 ? 3 : -3}deg) translateY(${(1 - k) * 40}px)`, background: PAPEL, border: `4px solid ${cor}`, boxShadow: "0 12px 30px rgba(0,0,0,.35)", fontFamily: SERIF, padding: 26 }}>
    <div style={{ fontSize: 26, letterSpacing: 6, color: cor, fontWeight: 700 }}>WHITE STAR LINE · R.M.S. TITANIC</div>
    <div style={{ fontSize: 38, fontWeight: 700, color: TINTA, marginTop: 10 }}>{classe}</div>
    <div style={{ fontSize: 110, fontWeight: 700, color: TINTA, lineHeight: 1.1 }}>{preco}</div>
  </div>
);
export const B10Precos: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const p1 = w("870 libras") - 1.5, p3 = w("7 libras") - 1, ban = w("dividem duas banheiras") - 1.5;
  return (
    <AbsoluteFill>
      <Papel />
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.05 * entre(t, 0, dur)})` }}>
        <Bilhete k={vis(g, p1, ban)} classe="Suíte de 1ª classe" preco="£870" cor={DOURADO} x={240} />
        <Bilhete k={vis(g, p3, ban)} classe="Passagem de 3ª classe" preco="£7" cor="#6a5a48" x={1080} />
      </div>
      <Grande g={g} em={de + 0.2} ate={p1 + 0.5} texto="a diferença entre os andares é enorme" tam={58} y={420} cor={TINTA} />
      <Grande g={g} em={ban} ate={de + dur} texto="700 pessoas · 2 banheiras" sub="na terceira classe" tam={96} y={380} cor={TINTA} />
    </AbsoluteFill>
  );
};

// Violet Jessop, a camareira que sobreviveu a três naufrágios
export const B11Jessop: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const marcas: [number, string, string][] = [[w("a bordo do olimpic"), "Olympic", "1911 · batida com o Hawke"], [w("vai sobreviver ao titanic"), "Titanic", "1912 · bote 16"], [w("britannic"), "Britannic", "1916 · Primeira Guerra"]];
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.08 * entre(t, 0, dur)} x={-30 * entre(t, 0, dur)}>
        <rect width={W} height={H} fill="#4a3a2c" />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={40 + i * 280} y="60" width="240" height="560" fill="#5a4634" stroke="#3a2a1c" strokeWidth="6" />)}
        <rect x="0" y="760" width={W} height="400" fill="#6a5644" />
        <Pessoa1912 x={520} y={1100} s={1.25} {...E.jessop.visual} piscar={pisca(g)} respira={g / 3} olhar={0.5} cabeca={Math.sin(g * 0.8) * 2} />
      </Camera>
      <Rotulo t={g} em={w("violette jessop") - 0.3} ate={de + dur} nome="Violet Jessop" sub="Camareira · 24 anos" />
      {marcas.map(([em, nome, sub], i) => (
        <div key={i} style={{ position: "absolute", left: 960, top: 150 + i * 220, width: 820, opacity: vis(g, em, de + dur + 1), transform: `translateX(${(1 - entre(g, em, em + 0.5)) * 60}px)`, background: "rgba(239,230,210,.94)", padding: "14px 26px", fontFamily: SERIF, display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="220" height="60" viewBox="-1050 -480 2100 520"><Titanic x={0} y={0} s={1} chamines={i === 2 ? 4 : 4} /></svg>
          <div><div style={{ fontSize: 44, fontWeight: 700, color: TINTA }}>{nome} <span style={{ color: "#3a6a3a" }}>✓</span></div><div style={{ fontSize: 26, fontWeight: 600, color: "#5a4a38" }}>{sub}</div></div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// O rádio Marconi e os dois telegrafistas
export const B12Radio: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const mc = w("marconi"), tg = w("jack phillips e harold bride"), nt = w("eles nao trabalham");
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.08 * entre(t, 0, dur)}>
        <SalaRadio t={g} faisca={0.5} papeis={6}>
          <Pessoa1912 x={720} y={1150} s={1.25} {...E.phillips.visual} piscar={pisca(g)} respira={g / 3} gesto={0.35 + 0.05 * Math.sin(g * 14)} />
          <Pessoa1912 x={1280} y={1140} s={1.2} {...E.bride.visual} piscar={pisca(g, 2)} respira={g / 3} olhar={-1} virado />
        </SalaRadio>
      </Camera>
      <Conceito t={g} em={mc - 0.3} ate={tg} rotulo="NOVIDADE" titulo="Rádio sem fio Marconi" texto="Mensagens em código Morse pelo ar, de navio para navio e para a costa" />
      <Rotulo t={g} em={tg} ate={nt + 2.5} nome="Jack Phillips" sub="Telegrafista-chefe · 25 anos" />
      <Rotulo t={g} em={tg + 1} ate={nt + 2.5} nome="Harold Bride" sub="Segundo telegrafista · 22 anos" lado="dir" />
      <Grande g={g} em={nt + 1} ate={de + dur} texto="funcionários da Marconi, não da White Star" tam={46} y={90} />
    </AbsoluteFill>
  );
};

// Mensagens particulares; nenhuma regra de prioridade
export const B13Mensagens: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const cen = w("centenas de telegramas"), reg = w("e nao existe uma regra");
  return (
    <AbsoluteFill>
      <Camera z={1.2 + 0.12 * entre(t, 0, dur)} y={-120}>
        <SalaRadio t={g} faisca={0.7} papeis={Math.min(40, 6 + Math.floor((g - de) * 2.2))}>
          <Pessoa1912 x={720} y={1150} s={1.25} {...E.phillips.visual} piscar={pisca(g)} respira={g / 3} gesto={0.35 + 0.05 * Math.sin(g * 14)} />
        </SalaRadio>
      </Camera>
      <Telegrama g={g} em={w("recados para a familia")} ate={reg} de_="SR. ASTOR" texto="CHEGAMOS QUARTA. TUDO BEM A BORDO." x={1120} y={120} rot={-4} />
      <Telegrama g={g} em={w("reservas de hotel")} ate={reg} de_="PASSAGEIRO 1ª CLASSE" texto="RESERVAR SUÍTE NO WALDORF PARA 17 DE ABRIL." x={1180} y={360} rot={3} />
      <Telegrama g={g} em={w("negocios fechados")} ate={reg} de_="PASSAGEIRO 1ª CLASSE" texto="COMPRE AS AÇÕES. CONFIRME POR RÁDIO." x={1100} y={600} rot={-2} />
      <Numero t={g} em={cen} ate={reg} valor={250} prefixo="+ de " rotulo="telegramas particulares" y={110} tam={100} x={560} />
      <Conceito t={g} em={reg} ate={de + dur} rotulo="O PROBLEMA" titulo="Sem prioridade" texto="Nenhuma regra dizia que aviso de gelo vinha antes de recado de passageiro" lado="dir" />
    </AbsoluteFill>
  );
};

export const B14Cap3 = CapituloCena("TRÊS", "Os avisos", true);

// Domingo: missa e o treino com os botes que não acontece
export const B15Domingo: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const treino = w("um treino com os botes"), nao = w("o treino nao acontece");
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.08 * entre(t, 0, dur)}>
        <rect width={W} height={H} fill="#5a4630" />
        {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={80 + i * 310} y="120" width="220" height="360" fill="#c9d6dc" /><rect x={80 + i * 310} y="120" width="220" height="360" fill="none" stroke="#3e2e1e" strokeWidth="10" /><path d={`M${190 + i * 310} 120 L${190 + i * 310} 480 M${80 + i * 310} 300 L${300 + i * 310} 300`} stroke="#3e2e1e" strokeWidth="6" /></g>)}
        <rect x="0" y="600" width={W} height="500" fill="#7a5a3a" />
        <Pessoa1912 x={960} y={900} s={0.95} {...E.smith.visual} chapeu="nenhum" objeto="papel" gesto={0.3} piscar={pisca(g)} respira={g / 3} />
        {Array.from({ length: 12 }, (_, i) => <Pessoa1912 key={i} x={260 + (i % 6) * 280} y={1060 + Math.floor(i / 6) * 120} s={0.7} traje={i % 2 ? "vestido" : "terno"} cor={["#2a2a2e", "#5a3a4a", "#3a3a4a", "#4a3a2a"][i % 4]} penteado={i % 2 ? "coque" : "repartido"} cabelo={["#3a2a1e", "#8a6a3a", "#1e1612"][i % 3]} chapeu={i % 2 ? "feminino" : "nenhum"} corChapeu="#3a2a30" virado={i % 6 > 2} piscar={pisca(g, i)} />)}
      </Camera>
      <Data t={g} em={de + 0.3} ate={treino} linha1="14 de abril de 1912 · domingo" linha2="Missa no salão da primeira classe" />
      <Conceito t={g} em={treino} ate={de + dur} rotulo="NA AGENDA" titulo="Treino com os botes" texto="Estava marcado para aquele domingo" />
      <Carimbo g={g} em={nao} ate={de + dur + 1} texto="CANCELADO" x={260} y={330} />
    </AbsoluteFill>
  );
};

// O gelo que desceu do Ártico
export const B16Gelo: Cena = ({ de, dur }) => {
  const g = useG(de);
  const cam = AT.useFoco([-45, 52, 1.0], [-48, 44, 1.7], 0, dur);
  const desce = entre(g, w("desceu para o sul") - 2.5, w("desceu para o sul") + 1.5), rota = w("a rota do titanic");
  return (
    <AbsoluteFill>
      <Camera {...cam}>
        <AT.Fundo terra="#d9c49a" mar="#5e7f92" />
        {Array.from({ length: 28 }, (_, i) => { const [x0, y0] = AT.proj(-56 + random(`gx${i}`) * 14, 60 - random(`gy${i}`) * 4); const [x1, y1] = AT.proj(-52 + random(`gz${i}`) * 6, 43 + random(`gw${i}`) * 2.5); return <path key={i} d="M-8 0 L-2 -9 L7 -5 L9 4 L0 8Z" fill="#f4fbff" stroke="#9fc4d8" strokeWidth="1.5" transform={`translate(${x0 + (x1 - x0) * desce} ${y0 + (y1 - y0) * desce}) scale(${1.3 / cam.z * 1.4})`} />; })}
        <AT.Seta pontos={ROTA.slice(5)} progresso={entre(g, rota, rota + 2)} cor={VERMELHO} larg={6} tracejada />
      </Camera>
      <Conceito t={g} em={de + 0.3} ate={rota} rotulo="1912" titulo="Inverno quente no Ártico" texto="Muito gelo se soltou da Groenlândia e desceu para o sul" />
      <Grande g={g} em={rota + 1} ate={de + dur} texto="a rota passa bem perto do gelo" tam={50} y={950} />
    </AbsoluteFill>
  );
};

// Os avisos chegam pelo rádio
export const B17Avisos: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.15 + 0.1 * entre(t, 0, dur)} y={-100}>
        <SalaRadio t={g} faisca={0.6} papeis={14}><Pessoa1912 x={720} y={1150} s={1.25} {...E.phillips.visual} piscar={pisca(g)} respira={g / 3} gesto={0.35 + 0.05 * Math.sin(g * 14)} /></SalaRadio>
      </Camera>
      <Telegrama g={g} em={w("gelo a frente", de) - 0.3} ate={de + dur} de_="NAVIO NA ROTA" texto="GELO À FRENTE. ICEBERGS. CAMPOS DE GELO." x={1140} y={260} rot={-3} />
      <Grande g={g} em={w("alguns desses avisos")} ate={de + dur} texto="alguns chegam à ponte" tam={50} y={90} />
    </AbsoluteFill>
  );
};

// Smith mostra um aviso a Ismay, que guarda no bolso
export const B18Bolso: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const bolso = w("guarda o papel");
  const pos = entre(g, de + 0.8, bolso - 0.4), guarda = entre(g, bolso, bolso + 0.8);
  return (
    <AbsoluteFill>
      <Camera z={1.15 + 0.1 * entre(t, 0, dur)} y={60}>
        <CeuDia /><MarDia y={600} g={g} />
        <rect x="-600" y="700" width={W + 1200} height="500" fill="#c9b898" />
        <Pessoa1912 x={720} y={1150} s={1.3} {...E.smith.visual} gesto={0.55 * pos * (1 - guarda)} piscar={pisca(g)} respira={g / 3} olhar={1} />
        <Pessoa1912 x={1200} y={1160} s={1.36} {...E.ismay.visual} gesto={0.4 * entre(g, bolso - 0.8, bolso)} piscar={pisca(g, 2)} respira={g / 3} olhar={-1} virado />
        <rect x={880 + 140 * guarda} y={720 + 120 * guarda} width="40" height="30" fill={PAPEL} stroke="#a89a7a" strokeWidth="2" opacity={pos * (1 - entre(g, bolso + 0.6, bolso + 0.9))} />
      </Camera>
      <Rotulo t={g} em={de + 0.3} ate={de + dur} nome="Smith e Ismay" sub="Um aviso de gelo vai para o bolso" />
    </AbsoluteFill>
  );
};

// A lista de avisos do dia
export const B19ListaAvisos: Cena = ({ de, dur }) => {
  const g = useG(de);
  const cam = AT.useFoco([-44, 44, 1.6], [-48, 42.5, 2.1], 0, dur);
  const itens: [number, string][] = [[w("as 9 da manha"), "09h00 · Caronia"], [w("do baltic"), "13h42 · Baltic"], [w("3 minutos depois"), "13h45 · Amerika"], [w("a noite o titanic ainda escuta"), "19h30 · Californian"]];
  const nav: [number, number][] = [[-47, 43.5], [-44, 42.2], [-49.5, 41.6], [-50.3, 42.1]];
  const [tx, ty] = AT.proj(-46.5, 41.9);
  return (
    <AbsoluteFill>
      <Camera {...cam}>
        <AT.Fundo terra="#d9c49a" mar="#5e7f92" />
        <AT.Seta pontos={ROTA.slice(6)} progresso={1} cor={VERMELHO} larg={4} tracejada />
        <circle cx={tx} cy={ty} r={6 / cam.z * 2} fill={VERMELHO} />
        {nav.map(([lo, la], i) => { const [x, y] = AT.proj(lo, la); const em = itens[i][0]; const f = ((g - em) * 0.8) % 1; return g > em ? <g key={i}><circle cx={x} cy={y} r={5 / cam.z * 2} fill={TINTA} />{[0, 0.33, 0.66].map((o) => <circle key={o} cx={x} cy={y} r={((f + o) % 1) * 60 / cam.z * 2} fill="none" stroke={TINTA} strokeWidth={2 / cam.z * 2} opacity={1 - ((f + o) % 1)} />)}</g> : null; })}
      </Camera>
      <div style={{ position: "absolute", left: 90, top: 100, background: "rgba(239,230,210,.94)", padding: "20px 30px", fontFamily: SERIF, boxShadow: "0 10px 30px rgba(0,0,0,.35)" }}>
        <div style={{ fontSize: 24, letterSpacing: 5, color: VERMELHO, fontWeight: 700 }}>▤ AVISOS DE GELO · 14 DE ABRIL</div>
        {itens.map(([em, txt], i) => <div key={i} style={{ fontSize: 40, fontWeight: 700, color: TINTA, opacity: entre(g, em, em + 0.4), marginTop: 6 }}>{txt}{i === 2 && g > w("nunca chega aos oficiais") ? <span style={{ color: VERMELHO, fontSize: 28 }}>  · nunca chega aos oficiais</span> : null}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// Anoitece: a temperatura despenca
export const B20Frio: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const noite = entre(t, 0, 3.5), temp = 6 - 6 * entre(g, de + 0.5, w("perto de zero") + 0.5);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuDia /><g opacity={noite}><CeuNoite t={g} /></g>
        <MarDia y={760} g={g} /><rect x="-600" y="760" width={W + 1200} height="900" fill="#0c1622" opacity={noite} />
        <Titanic x={760 + t * 20} y={762} s={0.6} t={g} luzes={noite} noite={noite > 0.5} fumaca={0.6} />
      </Camera>
      <div style={{ position: "absolute", right: 170, top: 160, width: 90, height: 520, fontFamily: SERIF }}>
        <div style={{ position: "absolute", left: 30, top: 0, width: 30, height: 460, background: "rgba(239,230,210,.9)", borderRadius: 15 }} />
        <div style={{ position: "absolute", left: 36, bottom: 70, width: 18, height: 40 + temp * 50, background: "#b83a2a", borderRadius: 9 }} />
        <div style={{ position: "absolute", left: 15, bottom: 0, width: 60, height: 60, background: "#b83a2a", borderRadius: 30 }} />
        <div style={{ position: "absolute", left: 100, top: 400 - temp * 50, fontSize: 64, fontWeight: 700, color: "#f4ecda", textShadow: "0 2px 10px #000", whiteSpace: "nowrap" }}>{temp.toFixed(0)} °C</div>
      </div>
      <Data t={g} em={de + 0.3} ate={de + dur} linha1="21h00" linha2="A temperatura despenca" lado="esq" />
    </AbsoluteFill>
  );
};

// Lightoller pede atenção ao gelo pequeno
export const B21Lightoller: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  return (
    <AbsoluteFill>
      <Camera z={1.04 + 0.06 * entre(t, 0, dur)}>
        <Ponte t={g}>
          <Pessoa1912 x={760} y={1120} s={1.3} {...E.lightoller.visual} gesto={0.3 + 0.1 * Math.sin(g * 2)} piscar={pisca(g)} respira={g / 3} olhar={1} />
          <Pessoa1912 x={1180} y={1130} s={1.25} traje="marinheiro" cor="#252b3c" penteado="curto" cabelo="#4a3626" chapeu="marinheiro" olhar={-1} piscar={pisca(g, 1)} respira={g / 3} virado />
        </Ponte>
      </Camera>
      <Rotulo t={g} em={w("charles", de) - 0.2} ate={de + dur} nome="Charles Lightoller" sub="Segundo oficial" />
      <Frase t={g} em={w("gelo pequeno") - 1.2} ate={de + dur} texto="“Atenção a gelo pequeno.”" fonte="ordem aos vigias" tam={56} centro />
    </AbsoluteFill>
  );
};

// 21h20: Smith vai dormir
export const B22SmithRecolhe: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const ordem = w("se houver qualquer duvida");
  return (
    <AbsoluteFill>
      <Camera z={1.05 + 0.08 * entre(t, 0, dur)}>
        <Ponte t={g}>
          <Pessoa1912 x={900 - entre(g, de + 0.5, ordem) * 500} y={1120} s={1.3} {...E.smith.visual} anda={g < ordem ? g * 1.2 : 0} piscar={pisca(g)} respira={g / 3} virado={g < ordem} gesto={g > ordem ? 0.3 : 0} />
          <Pessoa1912 x={1300} y={1120} s={1.25} {...E.lightoller.visual} olhar={-1} piscar={pisca(g, 2)} respira={g / 3} virado />
        </Ponte>
      </Camera>
      <Data t={g} em={de + 0.3} ate={ordem} linha1="21h20" linha2="O capitão se recolhe" />
      <Frase t={g} em={ordem} ate={de + dur} texto="“Se houver qualquer dúvida, me chamem.”" fonte="Capitão Smith, segundo Lightoller" tam={54} />
    </AbsoluteFill>
  );
};

// 21h40: o aviso do Mesaba nunca chega à ponte
export const B23Mesaba: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const nunca = w("o aviso nunca chega");
  return (
    <AbsoluteFill>
      <Camera z={1.15 + 0.15 * entre(t, 0, dur)} y={-110}>
        <SalaRadio t={g} faisca={0.9} papeis={38}><Pessoa1912 x={720} y={1150} s={1.25} {...E.phillips.visual} piscar={pisca(g)} respira={g / 3} gesto={0.35 + 0.05 * Math.sin(g * 16)} /></SalaRadio>
      </Camera>
      <Data t={g} em={de + 0.3} ate={de + dur} linha1="21h40" linha2="O aviso mais preciso" lado="esq" />
      <Telegrama g={g} em={w("muito gelo e as bergs") - 0.6} ate={de + dur} de_="MESABA" texto="GELO PESADO E GRANDES ICEBERGS. TAMBÉM CAMPO DE GELO. 42°N A 41°25'N, 49° A 50°30'W." x={1100} y={250} rot={-3} />
      <Rotulo t={g} em={w("jack phillips esta atolado")} ate={nunca} nome="Jack Phillips" sub="Atolado de mensagens de passageiros" />
      <Carimbo g={g} em={nunca + 0.4} ate={de + dur + 1} texto="NUNCA CHEGOU À PONTE" x={1080} y={560} tam={46} />
    </AbsoluteFill>
  );
};

// 22 nós, como era o costume
export const B24Velocidade: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const nos = w("22 nos"), cost = w("na epoca isso");
  const ang = -120 + 210 * entre(g, nos - 0.5, nos + 1);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={760} t={g * 3} />
        <Titanic x={500 + t * 70} y={762} s={0.55} t={g * 2} luzes={1} noite fumaca={1} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${980 + t * 70 - i * 70} ${770 + i * 4} q-60 8 -140 4`} stroke="#9fb6d0" strokeWidth="3" fill="none" opacity={0.4 - i * 0.05} />)}
      </Camera>
      <svg width="420" height="320" style={{ position: "absolute", right: 120, top: 100 }} viewBox="-210 -200 420 320">
        <path d="M-170 0 A170 170 0 0 1 170 0" fill="rgba(239,230,210,.9)" stroke={TINTA} strokeWidth="6" />
        {Array.from({ length: 13 }, (_, i) => { const a = (-180 + i * 15) * Math.PI / 180; return <path key={i} d={`M${Math.cos(a) * 150} ${Math.sin(a) * 150} L${Math.cos(a) * 170} ${Math.sin(a) * 170}`} stroke={TINTA} strokeWidth="4" />; })}
        <path d={`M0 0 L${Math.cos((ang - 90) * Math.PI / 180) * 140} ${Math.sin((ang - 90) * Math.PI / 180) * 140}`} stroke={VERMELHO} strokeWidth="8" strokeLinecap="round" />
        <circle r="12" fill={TINTA} />
        <text y="70" textAnchor="middle" fontFamily={SERIF} fontSize="54" fontWeight={700} fill="#f4ecda" opacity={entre(g, nos, nos + 0.5)}>22 nós · 40 km/h</text>
      </svg>
      <Conceito t={g} em={cost} ate={de + dur} rotulo="NA ÉPOCA" titulo="Era o costume" texto="Os navios só reduziam a velocidade se o vigia visse gelo" />
    </AbsoluteFill>
  );
};

// A noite que engana os olhos: sem lua, sem espuma
export const B25Espuma: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const lua = w("nao a lua"), mar = w("e o mar esta tao parado"), esp = w("a espuma branca");
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.05 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={700} t={g} />
        <g opacity={entre(g, mar, mar + 1)}>
          <Iceberg x={560} y={702} s={0.6} noite forma={1} />
          {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={420 + i * 26} cy={706 + Math.sin(g * 3 + i) * 3} rx="22" ry="6" fill="#e8f0f4" opacity={0.85 * entre(g, esp, esp + 0.6)} />)}
          <Iceberg x={1400} y={702} s={0.6} noite forma={1} />
        </g>
      </Camera>
      <Grande g={g} em={de + 0.2} ate={mar} texto="sem lua" sub="nenhum reflexo no gelo" tam={84} y={200} />
      <div style={{ position: "absolute", left: 300, top: 860, width: 520, textAlign: "center", fontFamily: SERIF, fontSize: 34, fontWeight: 700, color: "#f4ecda", opacity: entre(g, esp, esp + 0.6) }}>mar normal: a espuma denuncia</div>
      <div style={{ position: "absolute", left: 1140, top: 860, width: 520, textAlign: "center", fontFamily: SERIF, fontSize: 34, fontWeight: 700, color: "#f4ecda", opacity: entre(g, esp + 1, esp + 1.6) }}>naquela noite: nada</div>
    </AbsoluteFill>
  );
};

// Sem binóculos: a chave foi embora
export const B26Binoculos: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const chave = w("a chave do armario"), deb = w("se os binoculos");
  const voa = entre(g, chave + 1.5, chave + 4.5);
  return (
    <AbsoluteFill>
      <Camera z={1.06 + 0.08 * entre(t, 0, dur)}>
        <CestoGavea t={g}><Pessoa1912 x={790} y={1330} s={1.85} {...E.fleet.visual} piscar={pisca(g)} respira={g / 3} olhar={0.6} /><Pessoa1912 x={1110} y={1340} s={1.8} {...E.fleet.visual} cabelo="#6a4a30" piscar={pisca(g, 2)} respira={g / 3} /></CestoGavea>
      </Camera>
      <div style={{ position: "absolute", left: 120, top: 120, width: 360, height: 260, opacity: vis(g, w("nao tem binoculos"), deb), background: "rgba(239,230,210,.94)", fontFamily: SERIF, textAlign: "center", padding: 20 }}>
        <svg width="200" height="120" viewBox="0 0 200 120"><rect x="30" y="20" width="60" height="90" rx="14" fill={TINTA} /><rect x="110" y="20" width="60" height="90" rx="14" fill={TINTA} /><rect x="86" y="50" width="28" height="20" fill={TINTA} /><path d="M10 10 L190 110 M190 10 L10 110" stroke={VERMELHO} strokeWidth="10" /></svg>
        <div style={{ fontSize: 38, fontWeight: 700, color: TINTA }}>sem binóculos</div>
      </div>
      <div style={{ position: "absolute", left: 560 + voa * 900, top: 240 - voa * 120, opacity: vis(g, chave, deb) * (1 - voa * 0.6), fontSize: 90, transform: `rotate(${voa * 200}deg)` }}>🗝️</div>
      <Grande g={g} em={chave} ate={deb} texto="a chave do armário foi embora com um oficial" tam={44} y={940} />
      <Frase t={g} em={deb} ate={de + dur} texto="Os binóculos teriam salvado o navio?" carimbo="EM DEBATE" tam={56} />
    </AbsoluteFill>
  );
};

// 23h30: o Californian avisa, Phillips manda calar a boca, o rádio desliga
export const B27Californian: Cena = ({ de, dur }) => {
  const g = useG(de), t = g - de;
  const chama = w("o californian chama"), cala = w("calar a boca"), desl = w("o telegrafista do californian"), dorme = w("vai dormir");
  const radioK = 1 - entre(g, desl + 1, desl + 1.6);
  return (
    <AbsoluteFill>
      <Camera z={1.0 + 0.06 * entre(t, 0, dur)}>
        <CeuNoite t={g} /><MarNoite y={720} t={g} />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${100 + i * 70} ${740 + (i % 3) * 20} l20 -6 l24 4 l-10 8Z`} fill="#c8d8e0" opacity="0.6" />)}
        <NavioUm x={560} y={722} s={0.5} chamine="#d8a0a0" luzes={1} noite t={g} />
        <Titanic x={1600} y={722} s={0.22} t={g} luzes={1} noite />
        {g > chama && radioK > 0 && [0, 0.33, 0.66].map((o) => { const f = ((g - chama) * 0.7 + o) % 1; return <circle key={o} cx={560} cy={560} r={f * 500} fill="none" stroke="#cfe6f0" strokeWidth="3" opacity={(1 - f) * radioK * 0.7} />; })}
      </Camera>
      <Data t={g} em={de + 0.3} ate={chama + 2} linha1="23h30" linha2="Parado no gelo, ali perto" />
      <Rotulo t={g} em={chama - 0.4} ate={cala - 0.5} nome="Californian" sub="Chama o Titanic pelo rádio" />
      <Frase t={g} em={cala - 1.2} ate={desl} texto="“Cale a boca! Estou ocupado.”" fonte="Jack Phillips, pelo rádio" tam={64} />
      <Grande g={g} em={desl + 0.8} ate={de + dur} texto={g > dorme ? "o rádio desliga · o telegrafista vai dormir" : "o rádio desliga"} tam={48} y={130} />
    </AbsoluteFill>
  );
};
