// Teste visual do kit (frame 0 = cenário, frame 1 = mapa).
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Aviao, Bandeira, Barco, Bomba, Camera, CidadeL, Escombros, Estatua, Explosao, Fabrica, MapaLeste, Poco, Predio, Seta, Soldado, Tanque, Ceu, Area } from "./kitSt";

export const KitTeste: React.FC = () => {
  const f = useCurrentFrame();
  if (f === 1) return (
    <AbsoluteFill>
      <Camera>
        <MapaLeste>
          <Area pontos={[[42.5, 49.2], [45.0, 49.2], [45.0, 48.2], [42.5, 48.2]]} cor="#a3201c" />
          <Seta pontos={[[13.4, 52.5], [24, 53], [33, 55], [37.0, 55.6]]} progresso={0.9} cor="#4a4a52" />
          <Seta pontos={[[36, 50], [40, 49.3], [44.2, 48.8]]} progresso={1} />
          <CidadeL lon={37.6} lat={55.75} nome="Moscou" />
          <CidadeL lon={13.4} lat={52.5} nome="Berlim" />
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" destaque />
          <CidadeL lon={49.8} lat={40.4} nome="Baku" />
          <CidadeL lon={43.5} lat={48.7} nome="Kalach" lado={-1} />
        </MapaLeste>
      </Camera>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Camera>
        <Ceu id="c" cores={["#9a8f84", "#d9b38a"]} />
        <Predio x={60} base={820} larg={220} alt={420} semente="a" />
        <Predio x={300} base={820} larg={260} alt={360} ruina semente="b" />
        <Fabrica x={600} base={820} larg={420} alt={200} />
        <Escombros x0={1050} x1={1300} base={820} />
        <Estatua x={1600} base={820} s={0.8} />
        <rect x={0} y={820} width={1920} height={260} fill="#6e675d" />
        <Aviao x={400} y={150} s={0.9} />
        <Aviao x={900} y={120} s={0.7} tipo="ju52" cor="#7a7f6c" />
        <Bomba x={500} y={260} />
        <Explosao x={700} y={800} em={-0.3} />
        <Tanque x={300} y={1000} s={0.8} />
        <Tanque x={800} y={1000} s={0.8} tipo="t34" dir={-1} />
        <Soldado x={1050} y={1000} t={0.3} />
        <Soldado x={1150} y={1000} t={0.3} tipo="sovietico" pose="mira" />
        <Soldado x={1250} y={1000} t={0.3} tipo="romeno" pose="frio" />
        <Soldado x={1350} y={1000} t={0.3} pose="rende" />
        <Poco x={1500} base={1060} s={0.7} />
        <Bandeira x={1700} y={1060} cor="#b8202a" t={0.4} estrela />
        <Barco x={1820} y={960} t={0.2} />
      </Camera>
    </AbsoluteFill>
  );
};
