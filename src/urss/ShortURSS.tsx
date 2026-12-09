// Short vertical (1080x1920) cortado do vídeo longo: fundo desfocado, título em cima, legenda palavra a palavra.
import { useMemo } from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { SERIF, VERMELHO } from "../titanic/textos";

export type ShortProps = { nome: string; titulo: string; ano?: number; src?: string; tag?: string; durMs: number; captions: Caption[] };

const Legenda: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(() => createTikTokStyleCaptions({ captions: captions.map((c, i) => ({ ...c, text: (i ? " " : "") + c.text.trim() })), combineTokensWithinMilliseconds: 900 }), [captions]);
  return (
    <>
      {pages.map((p, i) => {
        const de = Math.round((p.startMs / 1000) * fps);
        const ate = pages[i + 1] ? pages[i + 1].startMs : p.startMs + p.durationMs + 600;
        return (
          <Sequence key={i} from={de} durationInFrames={Math.max(1, Math.round(((ate - p.startMs) / 1000) * fps))} layout="none">
            <Pagina p={p} />
          </Sequence>
        );
      })}
    </>
  );
};

const Pagina: React.FC<{ p: ReturnType<typeof createTikTokStyleCaptions>["pages"][number] }> = ({ p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const agora = p.startMs + (f / fps) * 1000;
  const pop = interpolate(f, [0, 4], [0.9, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1290, textAlign: "center", transform: `scale(${pop})`, fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: 74, lineHeight: 1.15, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke", textTransform: "uppercase" }}>
      {p.tokens.map((t) => (
        <span key={t.fromMs} style={{ color: agora >= t.fromMs && agora < t.toMs ? "#ffd84a" : "#fff" }}>{t.text}</span>
      ))}
    </div>
  );
};

export const ShortURSS: React.FC<ShortProps> = ({ nome, titulo, ano = 1991, src: arq, tag, captions }) => {
  const f = useCurrentFrame();
  const src = staticFile(arq ?? `urss/shorts/${nome}.mp4`);
  const k = interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#0d0a08" }}>
      <AbsoluteFill style={{ filter: "blur(40px) brightness(0.45)", transform: "scale(1.25)" }}>
        <OffthreadVideo src={src} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 640, width: 1080, height: 608, boxShadow: "0 20px 60px rgba(0,0,0,.7)" }}>
        <OffthreadVideo src={src} style={{ width: 1080, height: 608 }} />
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 230, textAlign: "center", fontFamily: SERIF, opacity: k, transform: `translateY(${(1 - k) * -20}px)` }}>
        <div style={{ display: "inline-block", background: VERMELHO, color: "#fff", fontSize: 34, fontWeight: 700, letterSpacing: 5, padding: "4px 18px", marginBottom: 22 }}>{tag ?? `URSS · ${ano}`}</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: "#f4ecda", textShadow: "0 4px 24px #000" }}>{titulo}</div>
      </div>
      <Legenda captions={captions} />
    </AbsoluteFill>
  );
};
