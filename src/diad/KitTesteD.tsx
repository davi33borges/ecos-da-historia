// Teste visual do kit do Dia D (frame 0 = praia, frame 1 = noite).
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Aspargo, Balao, Bunker, C47, Camera, Ceu, Flak, Gaiteiro, Higgins, Holofote, Igreja, Mar, Navio, Ourico, Paraquedista, Penhasco, Planador, Ponte, TanqueInflavel, Tropa, COR, W } from "./kitD";

export const KitTesteD: React.FC = () => {
  const f = useCurrentFrame();
  const t = 2 + f / 30;
  if (f === 1) return (
    <AbsoluteFill><Camera>
      <Ceu id="n" cores={["#0b1020", "#1c2840"]} ate={1080} />
      <Holofote x={300} y={1080} t={t} /><Holofote x={1500} y={1080} t={t} fase={2} />
      <Flak t={t} />
      <C47 x={500} y={200} s={0.8} noite /><C47 x={1200} y={300} s={0.6} noite />
      <Paraquedista x={700} y0={300} y1={800} em={0} dur={6} s={1.2} noite />
      <Paraquedista x={1000} y0={250} y1={800} em={0.5} dur={6} noite />
      <Igreja x={1500} base={1000} s={0.9} preso t={t} />
      <Ponte x={600} y={900} s={0.8} />
      <Planador x0={100} y0={600} x1={300} y1={820} em={0} dur={3} s={0.8} />
    </Camera></AbsoluteFill>
  );
  return (
    <AbsoluteFill><Camera>
      <Ceu id="p" cores={["#8a98a4", "#d9d2c0"]} ate={700} />
      <Balao x={300} y={150} t={t} s={0.8} />
      <Navio x={500} y={560} s={0.6} t={t} atira={1.8} grande />
      <Navio x={1300} y={570} s={0.5} t={t} atira={1.6} />
      <Mar y={600} t={t} />
      <Penhasco x={1900} base={900} alt={380} larg={500} />
      <rect x={-300} y={820} width={W + 600} height={400} fill={COR.areia} />
      <Higgins x={400} y={760} t={t} s={1.1} rampa={0.7} />
      <Ourico x={800} y={880} /><Ourico x={1000} y={900} s={0.8} /><Aspargo x={1200} y={880} mina />
      <Bunker x={1600} y={760} s={0.8} t={t} atira />
      <TanqueInflavel x={300} y={1040} s={0.6} k={0.5} />
      <Tropa x0={700} y={1050} n={5} t={t} tipo="americano" pose="corre" />
      <Gaiteiro x={1500} y={1050} t={t} s={1.2} />
    </Camera></AbsoluteFill>
  );
};
