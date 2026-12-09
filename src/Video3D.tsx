import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Caption } from "@remotion/captions";
import { Legendas } from "./Legendas";
import { EFEITOS_ROMA, Sons } from "./Sons";

export type Video3DProps = {
  captions: Caption[];
  hasAudio: boolean;
};

// Objeto 3D animado pelo frame atual (nunca use useFrame/relógio do three:
// no Remotion tudo deve depender de useCurrentFrame para renderizar igual).
const Objeto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame, fps, config: { damping: 12 } });
  const rot = frame / 40;

  return (
    <mesh rotation={[rot * 0.6, rot, 0]} scale={entrada * 1.4}>
      <torusKnotGeometry args={[1, 0.32, 220, 32]} />
      <meshStandardMaterial color="#7c5cff" metalness={0.6} roughness={0.2} />
    </mesh>
  );
};

export const Video3D: React.FC<Video3DProps> = ({ captions, hasAudio }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const fundo = interpolate(frame, [0, 120], [0, 40], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, hsl(255 60% ${10 + fundo / 4}%), #05040a 70%)` }}>
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <pointLight position={[-4, -2, 3]} intensity={30} color="#00e0ff" />
        <Objeto />
      </ThreeCanvas>

      {hasAudio ? <Audio src={staticFile("narracao.wav")} /> : null}
      {hasAudio ? <Sons efeitos={EFEITOS_ROMA} /> : null}
      <Legendas captions={captions} />
    </AbsoluteFill>
  );
};
