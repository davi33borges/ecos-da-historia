import { AbsoluteFill } from "remotion";
import { TERRA, proj } from "./mapaCanal";
export const MapaTeste: React.FC = () => {
  const pts: [string, number, number][] = [["Caen", -0.37, 49.18], ["Calais", 1.86, 50.95], ["Portsmouth", -1.09, 50.8], ["Cherbourg", -1.62, 49.64], ["Omaha", -0.87, 49.37], ["Utah", -1.18, 49.42], ["Sword", -0.27, 49.29], ["Paris", 2.35, 48.86], ["Londres", -0.12, 51.5]];
  return (
    <AbsoluteFill style={{ background: "#2f5f7f" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <path d={TERRA} fill="#d9b98a" stroke="#b8945e" strokeWidth="3" />
        {pts.map(([n, lo, la]) => { const [x, y] = proj(lo, la); return <g key={n}><circle cx={x} cy={y} r="8" fill="#a3201c" /><text x={x + 12} y={y + 8} fontSize="28">{n}</text></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
