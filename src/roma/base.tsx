import { useMemo } from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

export const COR = {
  fundo: "#07080d",
  ouro: "#d4a944",
  ouroClaro: "#f3d98a",
  marmore: "#e6dfcf",
  sangue: "#8b1a1a",
  noite: "#0d1424",
};

// Tempo local da cena, em segundos (dentro de uma <Sequence>).
export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

export const suave = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};
export const entre = (t: number, a: number, b: number) => suave((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export type V3 = [number, number, number];
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// Câmera controlada pelo tempo (nada de relógio do three: tudo depende do frame).
const Camera: React.FC<{ pos: V3; olhar: V3; fov?: number }> = ({ pos, olhar, fov = 45 }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  camera.lookAt(...olhar);
  const cam = camera as THREE.PerspectiveCamera;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
  return null;
};

// Palco 3D padrão: fundo, névoa, luzes e câmera que vai de "de" até "ate" ao longo de "dur" segundos.
export const Palco: React.FC<{
  dur: number;
  de: V3; ate: V3; olhar?: V3; olharAte?: V3;
  fundo?: string; nevoa?: [number, number];
  luz?: string; luzForca?: number; ambiente?: number;
  fov?: number;
  children: React.ReactNode;
}> = ({ dur, de, ate, olhar = [0, 0, 0], olharAte, fundo = COR.fundo, nevoa = [12, 40], luz = "#ffd9a0", luzForca = 2.2, ambiente = 0.35, fov, children }) => {
  const t = useT();
  const { width, height } = useVideoConfig();
  const k = suave(t / dur);
  return (
    <ThreeCanvas width={width} height={height} style={{ background: fundo }} camera={{ position: de, fov: fov ?? 45, near: 0.1, far: 200 }}>
      <color attach="background" args={[fundo]} />
      <fog attach="fog" args={[fundo, nevoa[0], nevoa[1]]} />
      <ambientLight intensity={ambiente} />
      <hemisphereLight args={["#9fb4ff", "#2a1a0a", 0.35]} />
      <directionalLight position={[6, 10, 6]} intensity={luzForca} color={luz} />
      <directionalLight position={[-8, 4, -6]} intensity={0.6} color="#5b7cff" />
      <Camera pos={lerp3(de, ate, k)} olhar={lerp3(olhar, olharAte ?? olhar, k)} fov={fov} />
      {children}
    </ThreeCanvas>
  );
};

// Poeira/partículas flutuando (dão profundidade a qualquer cena).
export const Poeira: React.FC<{ n?: number; area?: number; cor?: string; tam?: number; sobe?: number; semente?: string }> = ({ n = 300, area = 20, cor = "#f3d98a", tam = 0.05, sobe = 0.15, semente = "p" }) => {
  const t = useT();
  const base = useMemo(() => Array.from({ length: n }, (_, i) => [
    (random(`${semente}x${i}`) - 0.5) * area, random(`${semente}y${i}`) * area * 0.5, (random(`${semente}z${i}`) - 0.5) * area,
  ]), [n, area, semente]);
  const pos = new Float32Array(n * 3); // novo a cada frame: o three recria o atributo
  base.forEach(([x, y, z], i) => {
    pos[i * 3] = x + Math.sin(t * 0.3 + i) * 0.3;
    const H = area * 0.5; // sobe < 0 faz cair (neve, cinzas)
    pos[i * 3 + 1] = (((y + t * sobe * (0.5 + random(`${semente}v${i}`))) % H) + H) % H;
    pos[i * 3 + 2] = z + Math.cos(t * 0.25 + i) * 0.3;
  });
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute key={t} attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial color={cor} size={tam} transparent opacity={0.7} depthWrite={false} />
    </points>
  );
};

export const Chao: React.FC<{ cor?: string; y?: number; tam?: number }> = ({ cor = "#1a1712", y = 0, tam = 120 }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
    <planeGeometry args={[tam, tam]} />
    <meshStandardMaterial color={cor} roughness={1} />
  </mesh>
);

// Textura com texto/desenho feita num <canvas> (para moedas, estandartes etc.).
export function useTexturaCanvas(desenhar: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, chave: string, w = 1024, h = 1024) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    desenhar(c.getContext("2d")!, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave, w, h]);
}
