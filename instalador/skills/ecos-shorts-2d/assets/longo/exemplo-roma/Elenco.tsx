// Prancha do elenco (para aprovação): todos os personagens do vídeo de Roma lado a lado.
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/FiraSansExtraCondensed";
import { ELENCO, Romano } from "./Romano";

const { fontFamily } = loadFont("normal", { weights: ["800"], subsets: ["latin", "latin-ext"] });

export const Elenco: React.FC = () => {
  const ids = Object.keys(ELENCO);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#cfe0e6, #efe6d2)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {ids.map((id, i) => {
          const col = i % 5, lin = Math.floor(i / 5);
          const x = 200 + col * 380, y = 360 + lin * 520;
          return (
            <g key={id}>
              <g transform={`translate(${x} ${y}) scale(0.5)`}><Romano {...ELENCO[id].visual} vento={i} /></g>
              <rect x={x - 150} y={y + 115} width="300" height="56" rx="10" fill="#2a1d10" opacity="0.85" />
              <text x={x} y={y + 156} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="38" fill="#f3d98a">{ELENCO[id].nome}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
