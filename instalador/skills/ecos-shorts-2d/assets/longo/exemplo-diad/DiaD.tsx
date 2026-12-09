// Vídeo "Dia D: as primeiras 24 horas" (16:9, estilo 2D do canal).
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Sons, type Efeito } from "../Sons";
import { Textura } from "./kitD";
import * as L1 from "./cenas1";
import * as L2 from "./cenas2";
import * as L3 from "./cenas3";

type Item = { de: number; el: React.FC<{ dur: number }>; fusao?: boolean };

// Início de cada plano (s), tirado de public/diad/captions.json. Corte seco, salvo `fusao`.
export const PLANOS: Item[] = [
  { de: 0, el: L1.D1Rommel },
  { de: 22.6, el: L1.D2Casa },
  { de: 34.1, el: L1.D3Titulo, fusao: true },
  { de: 43.7, el: L1.D4Front, fusao: true },
  { de: 61.5, el: L1.D5Muralha },
  { de: 76.7, el: L1.D6Aspargos },
  { de: 87.8, el: L1.D7Onde },
  { de: 97.7, el: L1.D8Fortitude },
  { de: 122.3, el: L1.D9Patton },
  { de: 127.0, el: L1.D10Garbo },
  { de: 149.7, el: L1.D11Tempestade },
  { de: 167.1, el: L1.D12Decisao },
  { de: 188.3, el: L1.D13Zarpa },
  { de: 194.3, el: L1.D14Bilhete },
  { de: 207.3, el: L1.D15Casa },
  { de: 220.7, el: L2.E1Avioes, fusao: true },
  { de: 238.7, el: L2.E2Caos },
  { de: 255.5, el: L2.E3Grilo },
  { de: 266.7, el: L2.E4Igreja },
  { de: 281.4, el: L2.E5Pegasus },
  { de: 301.7, el: L2.E6Frota, fusao: true },
  { de: 319.3, el: L2.E7Praias },
  { de: 333.1, el: L2.E8Dormindo },
  { de: 352.6, el: L2.E9Like, fusao: true },
  { de: 364.9, el: L3.F1Omaha, fusao: true },
  { de: 381.5, el: L3.F2Rampas },
  { de: 393.8, el: L3.F3Areia },
  { de: 407.2, el: L3.F4Subida },
  { de: 423.0, el: L3.F5PrecoOmaha },
  { de: 435.8, el: L3.F6Utah },
  { de: 462.6, el: L3.F7PointeDuHoc },
  { de: 484.9, el: L3.F8Juno },
  { de: 496.1, el: L3.F9Gaiteiro },
  { de: 512.4, el: L3.F10Fim },
  { de: 525.2, el: L3.F11Preco },
  { de: 541.6, el: L3.F12Caen },
  { de: 560.2, el: L3.F13Calais },
  { de: 573.4, el: L3.F14Berlim },
  { de: 593.9, el: L3.F15Longo, fusao: true },
  { de: 606.6, el: L3.F16Final, fusao: true },
];

export const EFEITOS_DIAD: Efeito[] = [
  { em: 0.0, som: "vento", vol: 0.3, dur: 17 },
  { em: 16.4, som: "impacto", vol: 0.45 },
  { em: 17.5, som: "vento", vol: 0.25, dur: 5 },
  { em: 26.3, som: "impacto", vol: 0.3 },
  { em: 34.0, som: "riser", vol: 0.25 },
  { em: 35.4, som: "impacto", vol: 0.5 },
  { em: 39.0, som: "estrondo", vol: 0.25 },
  { em: 41.0, som: "estrondo", vol: 0.2 },
  { em: 43.6, som: "whoosh", vol: 0.25 },
  { em: 61.4, som: "tambores", vol: 0.3 },
  { em: 80.9, som: "impacto", vol: 0.35 },
  { em: 87.7, som: "whoosh", vol: 0.25 },
  { em: 91.3, som: "impacto", vol: 0.45 },
  { em: 97.6, som: "whoosh", vol: 0.25 },
  { em: 104.7, som: "riser", vol: 0.2 },
  { em: 107.9, som: "impacto", vol: 0.4 },
  { em: 122.2, som: "tambores", vol: 0.3 },
  { em: 139.4, som: "impacto", vol: 0.4 },
  { em: 149.6, som: "vento", vol: 0.4, dur: 17 },
  { em: 154.9, som: "estrondo", vol: 0.35 },
  { em: 159.4, som: "estrondo", vol: 0.3 },
  { em: 161.1, som: "impacto", vol: 0.4 },
  { em: 175.6, som: "riser", vol: 0.2 },
  { em: 187.4, som: "impacto", vol: 0.55 },
  { em: 188.3, som: "tambores", vol: 0.35 },
  { em: 201.5, som: "impacto", vol: 0.3 },
  { em: 207.2, som: "vento", vol: 0.25, dur: 8 },
  { em: 220.7, som: "vento", vol: 0.25, dur: 18 },
  { em: 225.0, som: "estrondo", vol: 0.25 },
  { em: 229.5, som: "estrondo", vol: 0.25 },
  { em: 234.0, som: "whoosh", vol: 0.3 },
  { em: 236.0, som: "whoosh", vol: 0.25 },
  { em: 238.7, som: "impacto", vol: 0.4 },
  { em: 241.5, som: "estrondo", vol: 0.3 },
  { em: 244.0, som: "estrondo", vol: 0.25 },
  { em: 260.9, som: "impacto", vol: 0.3 },
  { em: 263.2, som: "impacto", vol: 0.3 },
  { em: 277.4, som: "estrondo", vol: 0.25 },
  { em: 281.6, som: "whoosh", vol: 0.35 },
  { em: 284.0, som: "impacto", vol: 0.4 },
  { em: 286.0, som: "tambores", vol: 0.3 },
  { em: 294.8, som: "impacto", vol: 0.5 },
  { em: 296.0, som: "estrondo", vol: 0.3 },
  { em: 307.0, som: "riser", vol: 0.25 },
  { em: 309.6, som: "tambores", vol: 0.35 },
  { em: 314.0, som: "estrondo", vol: 0.4 },
  { em: 316.5, som: "estrondo", vol: 0.35 },
  { em: 329.3, som: "whoosh", vol: 0.3 },
  { em: 345.1, som: "impacto", vol: 0.35 },
  { em: 349.0, som: "tambores", vol: 0.25 },
  { em: 361.8, som: "riser", vol: 0.3 },
  { em: 364.9, som: "tambores", vol: 0.35 },
  { em: 370.2, som: "estrondo", vol: 0.35 },
  { em: 374.3, som: "estrondo", vol: 0.35 },
  { em: 375.5, som: "estrondo", vol: 0.3 },
  { em: 381.5, som: "vento", vol: 0.3, dur: 12 },
  { em: 388.5, som: "estrondo", vol: 0.45 },
  { em: 391.1, som: "estrondo", vol: 0.4 },
  { em: 395.3, som: "estrondo", vol: 0.3 },
  { em: 400.3, som: "estrondo", vol: 0.3 },
  { em: 417.6, som: "estrondo", vol: 0.45 },
  { em: 419.8, som: "impacto", vol: 0.4 },
  { em: 423.0, som: "vento", vol: 0.25, dur: 12 },
  { em: 457.1, som: "impacto", vol: 0.35 },
  { em: 459.0, som: "tambores", vol: 0.3 },
  { em: 464.5, som: "whoosh", vol: 0.3 },
  { em: 473.0, som: "impacto", vol: 0.4 },
  { em: 479.5, som: "estrondo", vol: 0.5 },
  { em: 480.0, som: "estrondo", vol: 0.4 },
  { em: 484.9, som: "whoosh", vol: 0.25 },
  { em: 506.0, som: "tambores", vol: 0.25 },
  { em: 512.4, som: "vento", vol: 0.2, dur: 12 },
  { em: 525.2, som: "vento", vol: 0.25, dur: 15 },
  { em: 551.4, som: "impacto", vol: 0.4 },
  { em: 573.4, som: "whoosh", vol: 0.25 },
  { em: 586.5, som: "impacto", vol: 0.5 },
  { em: 593.9, som: "vento", vol: 0.25, dur: 12 },
  { em: 598.4, som: "riser", vol: 0.2 },
  { em: 600.2, som: "impacto", vol: 0.45 },
];

const FUSAO = 12; // frames

const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export type DiaDProps = { hasAudio: boolean };

export const DiaD: React.FC<DiaDProps> = ({ hasAudio }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const total = durationInFrames / fps;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {PLANOS.map((p, i) => {
        const ate = PLANOS[i + 1]?.de ?? total;
        const de = Math.round(p.de * fps);
        const prox = PLANOS[i + 1];
        const frames = Math.round(ate * fps) - de + (prox?.fusao ? FUSAO : 0);
        const El = p.el;
        return (
          <Sequence key={i} from={de} durationInFrames={frames} name={`Plano ${i + 1}`}>
            <Envolve frames={frames} fusao={!!p.fusao}><El dur={ate - p.de} /></Envolve>
          </Sequence>
        );
      })}
      <Textura />
      {hasAudio ? <Audio src={staticFile("diad/narracao.wav")} /> : null}
      {hasAudio ? <Sons efeitos={EFEITOS_DIAD} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarDiaD({ props }: { props: DiaDProps }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("diad/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
