import { useMemo } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";

// Legendas estilo TikTok: agrupa palavras em "páginas" e destaca a palavra falada.
export const Legendas: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 1200 }),
    [captions],
  );

  return (
    <>
      {pages.map((page, i) => {
        const proxima = pages[i + 1];
        const inicio = Math.round((page.startMs / 1000) * fps);
        const fimMs = proxima ? proxima.startMs : page.startMs + page.durationMs;
        const duracao = Math.max(1, Math.round(((fimMs - page.startMs) / 1000) * fps));
        return (
          <Sequence key={i} from={inicio} durationInFrames={duracao} layout="none">
            <Pagina page={page} />
          </Sequence>
        );
      })}
    </>
  );
};

const Pagina: React.FC<{ page: ReturnType<typeof createTikTokStyleCaptions>["pages"][number] }> = ({ page }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const agoraMs = page.startMs + (frame / fps) * 1000;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: "6%" }}>
      <div
        style={{
          fontFamily: "Arial Black, Arial, sans-serif",
          fontSize: width * 0.042,
          fontWeight: 900,
          textAlign: "center",
          color: "white",
          WebkitTextStroke: "3px black",
          paintOrder: "stroke",
          maxWidth: "85%",
          whiteSpace: "pre-wrap",
        }}
      >
        {page.tokens.map((t) => {
          const ativa = agoraMs >= t.fromMs && agoraMs < t.toMs;
          return (
            <span key={t.fromMs} style={{ color: ativa ? "#ffd400" : "white" }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
