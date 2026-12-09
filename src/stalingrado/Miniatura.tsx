// Miniatura (capa) do vídeo de Stalingrado. Renderizar como imagem.
import { AbsoluteFill } from "remotion";
import { Aviao, BustoM, Camera, Ceu, Chamas, FONTE, Fumaca, OURO, Particulas, W } from "./kitSt";
import { CidadeRuina } from "./cenas1";

export const MiniaturaStalingrado: React.FC = () => (
  <AbsoluteFill>
    <Camera>
      <Ceu id="mini" cores={["#120c10", "#5a1c14", "#d8602e"]} ate={860} />
      <circle cx="1350" cy="640" r="280" fill="#f6a25a" opacity="0.3" />
      <Fumaca x={1000} y={640} escala={2} semente="m1" cor="#1a1210" /><Fumaca x={1650} y={620} escala={1.8} semente="m2" cor="#1a1210" />
      <CidadeRuina x0={700} x1={W + 200} base={900} semente="mini" />
      <Chamas x={950} y={900} larg={300} alt={170} semente="mc1" /><Chamas x={1600} y={900} larg={380} alt={190} semente="mc2" />
      <rect x={-300} y={850} width={W + 600} height={500} fill="#eef3f6" />
      <Aviao x={1200} y={200} s={0.7} /><Aviao x={1650} y={300} s={0.5} />
      <Particulas n={90} cor="#fff" tam={5} vel={0} semente="mn" />
      <defs>
        <radialGradient id="leituraS" cx="0.75" cy="0.15" r="0.55"><stop offset="0" stopColor="#0c0608" stopOpacity="0.65" /><stop offset="1" stopColor="#0c0608" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-300} y={-300} width={W + 600} height={1700} fill="url(#leituraS)" />
      <BustoM id="hitler" x={470} y={840} s={1.85} semente={0} pose={{ olhos: 1.28, sobrancelha: 20, olhar: 0.7, cabeca: 4, boca: 0.5 }} />
    </Camera>
    <div style={{ position: "absolute", right: 60, top: 50, textAlign: "right", fontFamily: FONTE, fontWeight: 900, lineHeight: 0.88 }}>
      <div style={{ fontSize: 210, color: "#fff8ea", WebkitTextStroke: "10px #1a0c08", paintOrder: "stroke", textShadow: "0 12px 0 rgba(0,0,0,0.45), 0 0 50px rgba(0,0,0,0.7)" }}>STALINGRADO</div>
      <div style={{ fontSize: 150, color: OURO, WebkitTextStroke: "8px #1a0c08", paintOrder: "stroke", textShadow: "0 10px 0 rgba(0,0,0,0.45), 0 0 40px rgba(0,0,0,0.7)" }}>QUEBROU HITLER</div>
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>
);
