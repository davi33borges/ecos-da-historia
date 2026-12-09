// Prancha do elenco de Stalingrado (para aprovação). Cada frame = uma página com 3 personagens e a ficha de traços.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/FiraSansExtraCondensed";
import { ELENCO_STALINGRADO, Militar } from "./Militar";

const { fontFamily } = loadFont("normal", { weights: ["600", "800"], subsets: ["latin", "latin-ext"] });
export const PAGINAS_ELENCO = Math.ceil(Object.keys(ELENCO_STALINGRADO).length / 3);

export const ElencoStalingrado: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_ELENCO;
  const ids = Object.keys(ELENCO_STALINGRADO).slice(pagina * 3, pagina * 3 + 3);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#cdd3cf, #e9e1cf)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={fontFamily} fontWeight={800} fontSize="50" fill="#2a1d10">ELENCO · STALINGRADO (1942)</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={fontFamily} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_ELENCO}</text>
        {ids.map((id, i) => {
          const e = ELENCO_STALINGRADO[id];
          const x = 320 + i * 640;
          return (
            <g key={id}>
              <rect x={x - 300} y="110" width="600" height="950" rx="22" fill="#fffaf0" opacity="0.55" />
              <g transform={`translate(${x} 440) scale(0.64)`}><Militar {...e.visual} {...e.pose} /></g>
              <rect x={x - 300} y="800" width="600" height="70" fill="#2a1d10" />
              <text x={x} y="848" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="42" fill="#f3d98a">{e.nome}</text>
              <text x={x} y="904" textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize="28" fill="#5a4a38">{e.papel}</text>
              {e.ficha.map((f, k) => (
                <text key={k} x={x - 270} y={944 + k * 26} fontFamily={fontFamily} fontWeight={600} fontSize="25" fill="#2a1d10">• {f}</text>
              ))}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
