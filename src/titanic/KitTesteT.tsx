import { AbsoluteFill } from "remotion";
import { useT } from "../roma2d/kit16";
import { Titanic, NavioUm, Iceberg, CeuNoite, MarNoite, Bote, Foguete, Portico } from "./kitT";
export const KitTesteT: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: "#9fb8c8" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <rect x="0" y="0" width="1920" height="540" fill="#b8cad4" />
        <rect x="0" y="420" width="1920" height="120" fill="#4f7e98" />
        <Portico x0={60} x1={900} base={420} alt={330} />
        <Titanic x={500} y={420} s={0.4} t={t} fumaca={1} />
        <NavioUm x={1450} y={420} s={0.4} t={t} fumaca={1} />
        <Iceberg x={1100} y={420} s={0.35} fundo />
        <defs><clipPath id="metB"><rect x="0" y="540" width="1920" height="540" /></clipPath></defs><g clipPath="url(#metB)"><g transform="translate(0 540)">
          <CeuNoite t={t} ate={540} />
          <MarNoite y={380} t={t} />
          <Titanic x={560} y={400} s={0.45} t={t} luzes={1} noite fumaca={0.6} />
          <Iceberg x={1300} y={400} s={0.4} noite />
          <Bote x={1650} y={480} s={0.6} t={t} lanterna />
          <Foguete x={700} y0={200} y1={40} t={t} em={0} />
        </g></g>
      </svg>
    </AbsoluteFill>
  );
};
