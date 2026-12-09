// Miniatura (capa) do vídeo de Roma no mesmo estilo 2D. Renderizar como imagem 1280x720.
import { AbsoluteFill } from "remotion";
import { Busto, Camera, Casario, Ceu, Chamas, Coluna, FONTE, Fumaca, OURO, W } from "./kit16";

export const MiniaturaRoma: React.FC = () => (
  <AbsoluteFill>
    <Camera>
      <Ceu id="mini" cores={["#1a0c10", "#6a2014", "#e0703a"]} ate={820} />
      <circle cx="1350" cy="640" r="260" fill="#f6a25a" opacity="0.35" />
      <Fumaca x={1100} y={560} escala={1.8} semente="m1" /><Fumaca x={1650} y={540} escala={1.6} semente="m2" />
      {/* templo desabando */}
      <rect x={830} y={760} width={1000} height="24" fill="#c9b08a" />
      {[880, 1000, 1120, 1240, 1360, 1480, 1600, 1720].map((x, i) => (
        <Coluna key={x} x={x} base={760} h={360} larg={58} cor="#e2d2b2" giro={[0, -12, 0, 28, -6, 55, 0, 18][i]} />
      ))}
      <g transform="rotate(-9 1300 380)">
        <rect x={860} y={360} width={760} height="34" fill="#e2d2b2" />
        <path d="M850 360 L1240 230 L1630 360Z" fill="#e2d2b2" />
      </g>
      <Casario x0={-60} x1={W + 60} base={880} semente="mini" cor="#5a3a2a" telhado="#3a2018" janelasAcesas={0.6} />
      <Chamas x={1000} y={800} larg={300} alt={150} semente="mc1" /><Chamas x={1650} y={810} larg={380} alt={170} semente="mc2" />
      <rect x={-300} y={878} width={W + 600} height={400} fill="#1e1210" />
      <defs>
        <radialGradient id="leitura" cx="0.75" cy="0.15" r="0.55"><stop offset="0" stopColor="#0c0608" stopOpacity="0.6" /><stop offset="1" stopColor="#0c0608" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-300} y={-300} width={W + 600} height={1700} fill="url(#leitura)" />
      <Busto id="cesar" x={470} y={820} s={1.85} semente={0} pose={{ olhos: 1.28, sobrancelha: 20, olhar: 0.7, cabeca: 4 }} />
    </Camera>
    <div style={{ position: "absolute", right: 70, top: 40, textAlign: "right", fontFamily: FONTE, fontWeight: 900, lineHeight: 0.86 }}>
      <div style={{ fontSize: 300, color: "#fff8ea", WebkitTextStroke: "10px #1a0c08", paintOrder: "stroke", textShadow: "0 12px 0 rgba(0,0,0,0.45), 0 0 50px rgba(0,0,0,0.7)" }}>ROMA</div>
      <div style={{ fontSize: 176, color: OURO, WebkitTextStroke: "8px #1a0c08", paintOrder: "stroke", textShadow: "0 10px 0 rgba(0,0,0,0.45), 0 0 40px rgba(0,0,0,0.7)" }}>NUNCA CAIU?</div>
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>
);
