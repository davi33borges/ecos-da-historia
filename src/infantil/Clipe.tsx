// Clipe musical infantil: monta o vídeo a partir da estrutura da música (seções + letra alinhada).
// REGRA DO PROJETO: o refrão é SEMPRE o mesmo <Refrao/> com a mesma coreografia (cena por linha do refrão),
// então toda repetição do refrão fica idêntica. As estrofes ganham cenas próprias por linha da letra.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Crianca, TURMA } from "./Crianca";
import { Bolinhas, CameraRitmo, Confete, Enfeites, Karaoke, Raios, Titulo, Xadrez, batidas, passo, piscada, useMs, type Linha, type Musica, type Passo } from "./kitInfantil";

export type Ctx = { ms: number; b: number; t: number; tl: number }; // b = batidas de dança; t = s na seção; tl = s na linha atual
export type Cena = { z?: number; desenho: (c: Ctx) => React.ReactNode };
export type Cenas = { estrofes?: Record<string, Cena[]>; ponte?: Cena[]; ritmoDanca?: number };

export const Kid: React.FC<{ nome: keyof typeof TURMA; x: number; y?: number; s?: number; passo: Passo; c: Ctx; d?: number; virar?: boolean }> = ({ nome, x, y = 1000, s = 1, passo: ps, c, d = 0, virar }) => (
  <Crianca v={TURMA[nome]} x={x} y={y} s={s} virar={virar} p={{ ...passo(ps, c.b, d), piscar: piscada(c.ms, nome.length + d * 10) }} />
);
const fila = (ps: Passo, c: Ctx, s = 0.98) => (["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={s} passo={ps} c={c} d={i * 0.06} />);

// ---------- Refrão: uma cena por par de linhas (Vem vem… / Bate palma… / Pula pula… / Com amigos…) ----------
const REFRAO: Cena[] = [
  { desenho: (c) => <><Raios a="#ffb703" b="#ffd60a" ms={c.ms} /><Enfeites ms={c.ms} />{fila("aceno", c)}</> },
  { z: 1.08, desenho: (c) => <><Xadrez a="#ff006e" b="#e0005f" ms={c.ms} /><Enfeites ms={c.ms} />{c.tl < 1.8 || c.tl > 4.5 ? fila("palmas", c) : fila("giro", c)}</> },
  { desenho: (c) => <><Raios a="#3a86ff" b="#5aa0ff" ms={c.ms} /><Enfeites ms={c.ms} />{fila("pulinho", c)}</> },
  { desenho: (c) => <><Xadrez a="#8338ec" b="#7026d6" ms={c.ms} /><Enfeites ms={c.ms} />{fila("bracosCima", c)}<Confete ms={c.ms} /></> },
];

// ---------- Cenas genéricas (sem cena própria) ----------
const GENERICAS: Cena[] = [
  { z: 1.1, desenho: (c) => <><Xadrez a="#7b2cbf" b="#6a1fb0" ms={c.ms} /><Enfeites ms={c.ms} /><Kid nome="Theo" x={700} s={1.1} passo="balanco" c={c} /><Kid nome="Lia" x={1220} s={1.1} passo="balanco" c={c} virar /></> },
  { z: 1.1, desenho: (c) => <><Bolinhas a="#06d6a0" b="#2ee6b8" ms={c.ms} /><Enfeites ms={c.ms} /><Kid nome="Gui" x={700} s={1.1} passo="aceno" c={c} /><Kid nome="Nina" x={1220} s={1.1} passo="aceno" c={c} virar /></> },
  { desenho: (c) => <><Raios a="#00b4d8" b="#33c6e3" ms={c.ms} /><Enfeites ms={c.ms} />{fila("estrela", c)}</> },
];

// ---------- Interlúdio instrumental: festa de dança (troca a cada 8 batidas de dança) ----------
const FESTA: { fundo: (ms: number) => React.ReactNode; ps: Passo }[] = [
  { fundo: (ms) => <Raios a="#ff006e" b="#ff3d8b" ms={ms} />, ps: "estrela" },
  { fundo: (ms) => <Xadrez a="#06d6a0" b="#05c090" ms={ms} />, ps: "giro" },
  { fundo: (ms) => <Bolinhas a="#3a86ff" b="#5aa0ff" ms={ms} />, ps: "pulinho" },
  { fundo: (ms) => <Raios a="#ff7b00" b="#ff9a3c" ms={ms} />, ps: "balanco" },
  { fundo: (ms) => <Xadrez a="#8338ec" b="#7026d6" ms={ms} />, ps: "bracosCima" },
];

const linhaAtual = (m: Musica, ms: number, nome?: string) => {
  let l: Linha | undefined;
  for (const x of m.letra) if ((!nome || x.secao === nome) && ms >= x.ini - 250) l = x;
  return l;
};

const Secao: React.FC<{ m: Musica; i: number; cenas: Cenas }> = ({ m, i, cenas }) => {
  const s = m.secoes[i];
  const ms = useMs(s.de);
  const ritmo = cenas.ritmoDanca ?? 1;
  const bTot = batidas(ms, m);
  const b = bTot * ritmo;
  const t = (ms - s.de) / 1000;
  const l = linhaAtual(m, ms, s.nome);
  const c: Ctx = { ms, b, t, tl: l ? (ms - l.ini) / 1000 : t };
  let cena: Cena | undefined;
  let chave = "";
  if (s.tipo === "refrao") { const n = l?.n ?? 0; cena = REFRAO[Math.floor(n / 2) % 4]; chave = `r${Math.floor(n / 2)}`; }
  else if (s.tipo === "estrofe" || s.tipo === "ponte") {
    const n = l?.n ?? 0;
    const lista = s.tipo === "ponte" ? cenas.ponte : cenas.estrofes?.[s.nome ?? ""];
    cena = lista?.[n] ?? GENERICAS[n % GENERICAS.length]; chave = `${s.nome}${n}`;
  } else if (s.tipo === "interludio") {
    const k = Math.floor(Math.max(0, b - batidas(s.de, m) * ritmo) / 8);
    const f = FESTA[k % FESTA.length];
    cena = { desenho: (cc) => <>{f.fundo(cc.ms)}<Enfeites ms={cc.ms} qtd={14} />{fila(f.ps, cc)}<Confete ms={cc.ms} /></> };
    chave = `f${k}`;
  }
  // tempo local da cena (para zoom lento recomeçar a cada corte)
  const linhaIni = l ? Math.max(s.de, l.ini - 250) : s.de;
  const tCena = (ms - linhaIni) / 1000;
  if (!cena) return <Abertura m={m} deMs={s.de} fim={s.tipo === "final"} c={c} />;
  const z = (cena.z ?? 1) * interpolate(tCena, [0, 6], [1, 1.05], { extrapolateRight: "clamp" });
  return <CameraRitmo key={chave} b={bTot * 0.5} z={z}>{cena.desenho(c)}</CameraRitmo>;
};

const Abertura: React.FC<{ m: Musica; deMs: number; fim?: boolean; c: Ctx }> = ({ m, deMs, fim, c }) => (
  <>
    <CameraRitmo b={c.b}>
      <Raios a={fim ? "#ff7b00" : "#ff006e"} b={fim ? "#ff9a3c" : "#ff3d8b"} ms={c.ms} />
      <Enfeites ms={c.ms} />
      {(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => (
        <Crianca key={n} v={TURMA[n]} x={360 + i * 400} y={1030} s={0.92} p={{ ...passo(fim ? "tchau" : "aceno", c.b, i * 0.25), piscar: piscada(c.ms, i) }} />
      ))}
    </CameraRitmo>
    <Titulo texto={fim ? "TCHAU!" : m.titulo.toUpperCase()} ms={c.ms} deMs={deMs} y={90} tam={fim ? 190 : 130} />
  </>
);

export const Clipe: React.FC<{ musica: Musica; cenas?: Cenas }> = ({ musica: m, cenas = {} }) => {
  const { fps } = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  return (
    <AbsoluteFill style={{ background: "#2a1450" }}>
      {m.secoes.map((s, i) => (
        <Sequence key={i} from={f(s.de)} durationInFrames={Math.max(1, f(s.ate) - f(s.de))}>
          <Secao m={m} i={i} cenas={cenas} />
        </Sequence>
      ))}
      <KaraokeGlobal m={m} />
      {m.audio && <Audio src={staticFile(m.audio)} />}
    </AbsoluteFill>
  );
};

const KaraokeGlobal: React.FC<{ m: Musica }> = ({ m }) => <Karaoke letra={m.letra} ms={useMs(0)} />;
