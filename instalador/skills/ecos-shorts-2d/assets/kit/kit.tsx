// Kit do estilo "Shorts 2D" do canal Ecos da História (Remotion 4 + React).
// Copie para src/curta/kit.tsx. Quadro de 1080x1920, 30 fps.
// Regra de ouro: tudo é função do frame (useCurrentFrame). Nada de Math.random/Date/CSS animation.
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useMemo } from "react";
import type { Caption } from "@remotion/captions";
import { loadFont } from "@remotion/google-fonts/FiraSansExtraCondensed";

const { fontFamily } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });
export const FONTE = fontFamily;
export const W = 1080, H = 1920;
export const OURO = "#e8ab3a";
export const ease = Easing.bezier(0.45, 0, 0.55, 1);
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Tempo local (s) dentro da <Sequence> atual. */
export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

/** Câmera: zoom e deslocamento do cenário inteiro (o HUD e a legenda ficam fora dela). */
export const Camera: React.FC<{ z: number; x?: number; y?: number; children: React.ReactNode }> = ({ z, x = 0, y = 0, children }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
    <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-W / 2 + x} ${-H / 2 + y})`}>{children}</g>
  </svg>
);

/** Movimento padrão de câmera de um plano: empurrão lento + pequeno deslocamento. */
export const useEmpurrao = (dur: number, zoomFinal = 1.06, dx = 0, dy = 0) => {
  const t = useT();
  return {
    z: interpolate(t, [0, dur], [1, zoomFinal], { ...cl, easing: ease }),
    x: interpolate(t, [0, dur], [0, dx], { ...cl, easing: ease }),
    y: interpolate(t, [0, dur], [0, dy], { ...cl, easing: ease }),
  };
};

/** Céu em degradê (cores de cima para baixo). */
export const Ceu: React.FC<{ id: string; cores: string[]; ate?: number }> = ({ id, cores, ate = H }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        {cores.map((c, i) => <stop key={i} offset={i / (cores.length - 1)} stopColor={c} />)}
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={W + 400} height={ate + 200} fill={`url(#${id})`} />
  </>
);

export const Nuvem: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 0.95 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M-150 30 Q-150 -10 -100 -10 Q-90 -60 -30 -55 Q10 -95 70 -60 Q130 -70 140 -10 Q180 -5 180 30Z" fill="#fffaf0" />
    <path d="M-150 30 L180 30 Q150 18 100 22 Q20 14 -60 22 Q-120 18 -150 30Z" fill="#e9e2d6" />
  </g>
);

/** Caminho de onda (mar, morros ondulados, fumaça horizontal). `fase` = t * velocidade. */
export function onda(base: number, amp: number, k: number, fase: number, fundo = H + 50) {
  let d = `M-80 ${fundo} L-80 ${base}`;
  for (let x = -80; x <= W + 80; x += 24) d += ` L${x} ${(base + Math.sin(x * k + fase) * amp + Math.sin(x * k * 2.3 + fase * 1.7) * amp * 0.35).toFixed(1)}`;
  return d + ` L${W + 80} ${fundo}Z`;
}

export const Gaivota: React.FC<{ x: number; y: number; s?: number; bate: number }> = ({ x, y, s = 1, bate }) => {
  const a = Math.sin(bate) * 18;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-34 ${a * 0.4} Q-16 ${-10 - a} 0 0 Q16 ${-10 - a} 34 ${a * 0.4}`} stroke="#2b2b30" strokeWidth="6" fill="none" strokeLinecap="round" />;
};

/** Faz algo "brotar" com rebote (prédios montando peça por peça, morros surgindo). */
export const usePop = (atrasoSeg: number, damping = 11) => {
  const t = useT();
  const { fps } = useVideoConfig();
  return spring({ frame: (t - atrasoSeg) * fps, fps, config: { damping, stiffness: 120 } });
};

/** Legenda palavra a palavra a partir do captions.json (1 a 3 palavras por vez, palavra falada em dourado). */
export const LegendaPalavras: React.FC<{ captions: Caption[]; maxPalavras?: number; maxMs?: number; topo?: number; grandes?: string[] }> = ({ captions, maxPalavras = 3, maxMs = 1100, topo = 0.66, grandes = [] }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (f / fps) * 1000;
  const paginas = useMemo(() => {
    const ps: Caption[][] = [];
    for (const c of captions) {
      const ult = ps[ps.length - 1];
      const fimFrase = ult && /[.!?:]$/.test(ult[ult.length - 1].text.trim());
      if (!ult || ult.length >= maxPalavras || c.startMs - ult[0].startMs > maxMs || fimFrase) ps.push([c]);
      else ult.push(c);
    }
    return ps;
  }, [captions, maxPalavras, maxMs]);
  const i = paginas.findIndex((p, k) => ms >= p[0].startMs && ms < (paginas[k + 1]?.[0].startMs ?? p[p.length - 1].endMs + 400));
  if (i < 0) return null;
  const p = paginas[i];
  const grande = p.length === 1 && grandes.includes(p[0].text.trim().toUpperCase());
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: H * topo, textAlign: "center" }}>
      {p.map((c, k) => {
        if (ms < c.startMs) return null;
        const pop = spring({ frame: ((ms - c.startMs) / 1000) * fps, fps, config: { damping: 12, stiffness: 260 } });
        const ativa = ms < (p[k + 1]?.startMs ?? Infinity);
        return (
          <span key={k} style={{
            display: "inline-block", margin: "0 14px", fontFamily: FONTE, fontWeight: 900, fontSize: grande ? 210 : 104, lineHeight: 1.05,
            color: ativa ? OURO : "#fffaf0", transform: `scale(${0.82 + pop * 0.18})`,
            textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 0 18px rgba(0,0,0,0.55)", WebkitTextStroke: "3px rgba(40,30,20,0.55)", paintOrder: "stroke",
          }}>{c.text.trim().toUpperCase()}</span>
        );
      })}
    </div>
  );
};

/** HUD do canto superior esquerdo: número grande + linha dourada. Troque `linha` para "atualizar" o HUD. */
export const Hud: React.FC<{ titulo: string; linha: string; entraEm?: number }> = ({ titulo, linha, entraEm = 0.15 }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const entra = spring({ frame: (t - entraEm) * fps, fps, config: { damping: 14 } });
  return (
    <div style={{ position: "absolute", left: 70, top: 150, opacity: entra, transform: `translateX(${(1 - entra) * -40}px)`, fontFamily: FONTE }}>
      <div style={{ fontWeight: 900, fontSize: 150, lineHeight: 0.9, color: "#fff8ea", textShadow: "0 5px 0 rgba(0,0,0,0.25), 0 0 20px rgba(0,0,0,0.35)" }}>{titulo}</div>
      <div style={{ fontWeight: 800, fontSize: 44, color: OURO, letterSpacing: 1, textShadow: "0 3px 10px rgba(0,0,0,0.5)" }}>{linha}</div>
    </div>
  );
};

/** Granulado de papel + vinheta suave (vai por cima de tudo). */
export const Textura: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(40,25,10,0.28) 100%)" }} />
      <svg width={W} height={H} style={{ position: "absolute", opacity: 0.07, mixBlendMode: "multiply" }}>
        <filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(f / 2) % 8} /></filter>
        <rect width={W} height={H} filter="url(#grao)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Card de CTA ("A história completa está no canal") para os últimos segundos. */
export const CardCTA: React.FC<{ titulo: string; sub?: string }> = ({ titulo, sub = "VÍDEO COMPLETO NO CANAL" }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const k = spring({ frame: t * fps, fps, config: { damping: 13 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 560, background: `rgba(10,8,6,${0.55 * k})` }}>
      <div style={{ fontFamily: FONTE, fontWeight: 900, fontSize: 64, color: "#fff8ea", opacity: k }}>{sub}</div>
      <div style={{ marginTop: 30, transform: `scale(${0.85 + 0.15 * k})`, opacity: k, background: "#fff8ea", borderRadius: 24, padding: "36px 48px", maxWidth: 820, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        <div style={{ fontFamily: FONTE, fontWeight: 900, fontSize: 72, color: "#2a1d10", lineHeight: 1 }}>{titulo}</div>
        <div style={{ fontFamily: FONTE, fontWeight: 800, fontSize: 36, color: OURO, marginTop: 12 }}>ECOS DA HISTÓRIA</div>
      </div>
    </AbsoluteFill>
  );
};
