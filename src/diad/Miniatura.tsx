// Miniatura (capa) do vídeo do Dia D. Renderizar como imagem.
import { AbsoluteFill } from "remotion";
import { BustoD, C47, Camera, Ceu, Chamas, FONTE, Fumaca, Higgins, Mar, OURO, Ourico, W } from "./kitD";

export const MiniaturaDiaD: React.FC = () => (
  <AbsoluteFill>
    <Camera>
      <Ceu id="mini" cores={["#2a2630", "#7a4a3a", "#d8803e"]} ate={620} />
      <Fumaca x={900} y={560} escala={2} semente="m1" cor="#2a2422" /><Fumaca x={1600} y={540} escala={1.8} semente="m2" cor="#2a2422" />
      <path d="M-300 600 Q600 470 1200 520 Q1700 470 2300 560 L2300 700 L-300 700Z" fill="#4f5a3a" />
      <Chamas x={1100} y={600} larg={260} alt={140} semente="mc1" /><Chamas x={1700} y={590} larg={300} alt={160} semente="mc2" />
      <circle cx={1350} cy={560} r={160} fill="#ffb347" opacity="0.5" /><circle cx={1350} cy={560} r={90} fill="#ffd66b" opacity="0.8" />
      <rect x={-300} y={680} width={W + 600} height={120} fill="#c9b28a" />
      {[900, 1150, 1400, 1650].map((x, i) => <Ourico key={x} x={x} y={770 + (i % 2) * 20} s={1.0} />)}
      <Mar y={790} t={1} cor="#2e4f66" />
      <Higgins x={1350} y={950} s={1.6} t={1} rampa={0.9} />
      <C47 x={1300} y={160} s={0.6} /><C47 x={1700} y={250} s={0.45} />
      <defs><radialGradient id="leituraD" cx="0.75" cy="0.15" r="0.55"><stop offset="0" stopColor="#0c0608" stopOpacity="0.65" /><stop offset="1" stopColor="#0c0608" stopOpacity="0" /></radialGradient></defs>
      <rect x={-300} y={-300} width={W + 600} height={1700} fill="url(#leituraD)" />
      <BustoD id="soldadoAmericano" x={470} y={840} s={1.85} semente={0} pose={{ olhos: 1.28, sobrancelha: 20, olhar: 0.7, cabeca: 4, boca: 0.5 }} extra={{ objeto: undefined }} />
    </Camera>
    <div style={{ position: "absolute", right: 60, top: 40, textAlign: "right", fontFamily: FONTE, fontWeight: 900, lineHeight: 0.86 }}>
      <div style={{ fontSize: 300, color: "#fff8ea", WebkitTextStroke: "10px #1a0c08", paintOrder: "stroke", textShadow: "0 12px 0 rgba(0,0,0,0.45), 0 0 50px rgba(0,0,0,0.7)" }}>DIA D</div>
      <div style={{ fontSize: 150, color: OURO, WebkitTextStroke: "8px #1a0c08", paintOrder: "stroke", textShadow: "0 10px 0 rgba(0,0,0,0.45), 0 0 40px rgba(0,0,0,0.7)" }}>24 HORAS</div>
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>
);
