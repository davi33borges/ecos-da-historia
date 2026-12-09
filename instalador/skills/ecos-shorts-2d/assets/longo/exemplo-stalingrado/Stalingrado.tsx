// Vídeo "Stalingrado: a batalha que quebrou Hitler" (16:9, estilo 2D do canal).
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Sons, type Efeito } from "../Sons";
import { Textura } from "./kitSt";
import * as L1 from "./cenas1";
import * as L2 from "./cenas2";
import * as L3 from "./cenas3";

type Item = { de: number; el: React.FC<{ dur: number }>; fusao?: boolean };

// Início de cada plano (s), tirado de public/stalingrado/captions.json. Corte seco, salvo `fusao`.
export const PLANOS: Item[] = [
  { de: 0, el: L1.A1Abertura },
  { de: 14.1, el: L1.A2Comodo },
  { de: 22.7, el: L1.A3Rende },
  { de: 29.7, el: L1.A4Titulo, fusao: true },
  { de: 34.7, el: L1.A5Barbarossa, fusao: true },
  { de: 51.8, el: L1.A6Petroleo },
  { de: 57.9, el: L1.A7Caucaso },
  { de: 69.9, el: L1.A8CasoAzul },
  { de: 81.7, el: L1.A9Cidade },
  { de: 96.4, el: L1.A10Nome },
  { de: 108.4, el: L1.A11Ordem227 },
  { de: 120.7, el: L2.B1Bombardeio },
  { de: 134.5, el: L2.B2Tanques },
  { de: 139.6, el: L2.B3Paulus },
  { de: 151.2, el: L2.B4Fortaleza },
  { de: 163.4, el: L2.B5Tchuikov },
  { de: 176.7, el: L2.B6Abraco },
  { de: 191.6, el: L2.B7Andares },
  { de: 197.4, el: L2.B8Ratos },
  { de: 207.6, el: L2.B9Fabrica },
  { de: 217.5, el: L2.B10Kurgan },
  { de: 223.1, el: L2.B11Travessia },
  { de: 232.5, el: L2.B12Pavlov, fusao: true },
  { de: 253.5, el: L2.B13Zaitsev },
  { de: 261.9, el: L2.B14Duelo },
  { de: 276.8, el: L2.B15Like, fusao: true },
  { de: 291.7, el: L3.C1Novembro, fusao: true },
  { de: 303.5, el: L3.C2Flancos },
  { de: 318.3, el: L3.C3Jukov },
  { de: 325.4, el: L3.C4Urano },
  { de: 343.2, el: L3.C5Presa },
  { de: 352.5, el: L3.C6Proibe },
  { de: 359.7, el: L3.C7Goring },
  { de: 374.8, el: L3.C8Inverno },
  { de: 383.0, el: L3.C9Manstein },
  { de: 398.9, el: L3.C10Janeiro },
  { de: 405.3, el: L3.C11Porao },
  { de: 408.8, el: L3.C12Marechal },
  { de: 425.7, el: L3.C13Rendicao },
  { de: 434.6, el: L3.C14Prisioneiros },
  { de: 449.8, el: L3.C15Baixas },
  { de: 463.1, el: L3.C16Luto },
  { de: 471.3, el: L3.C17Berlim },
  { de: 485.6, el: L3.C18Patria, fusao: true },
  { de: 508.0, el: L3.C19Final, fusao: true },
];

export const EFEITOS_STALINGRADO: Efeito[] = [
  { em: 0.0, som: "vento", vol: 0.3, dur: 9 },
  { em: 2.0, som: "estrondo", vol: 0.3 },
  { em: 7.6, som: "estrondo", vol: 0.25 },
  { em: 14.0, som: "whoosh", vol: 0.25 },
  { em: 25.0, som: "riser", vol: 0.25 },
  { em: 28.3, som: "impacto", vol: 0.5 },
  { em: 30.9, som: "tambores", vol: 0.3 },
  { em: 34.6, som: "whoosh", vol: 0.25 },
  { em: 37.6, som: "tambores", vol: 0.25 },
  { em: 47.3, som: "vento", vol: 0.3, dur: 5 },
  { em: 51.7, som: "whoosh", vol: 0.25 },
  { em: 64.7, som: "impacto", vol: 0.3 },
  { em: 78.5, som: "impacto", vol: 0.4 },
  { em: 93.3, som: "impacto", vol: 0.3 },
  { em: 100.0, som: "riser", vol: 0.2 },
  { em: 111.4, som: "impacto", vol: 0.35 },
  { em: 115.2, som: "impacto", vol: 0.55 },
  { em: 121.5, som: "estrondo", vol: 0.45 },
  { em: 124.0, som: "estrondo", vol: 0.35 },
  { em: 127.0, som: "estrondo", vol: 0.35 },
  { em: 128.4, som: "fogo", vol: 0.3, dur: 6 },
  { em: 134.5, som: "tambores", vol: 0.25 },
  { em: 139.5, som: "whoosh", vol: 0.25 },
  { em: 157.8, som: "impacto", vol: 0.4 },
  { em: 163.3, som: "whoosh", vol: 0.25 },
  { em: 165.9, som: "estrondo", vol: 0.2 },
  { em: 185.4, som: "impacto", vol: 0.45 },
  { em: 197.3, som: "vento", vol: 0.25, dur: 6 },
  { em: 201.2, som: "impacto", vol: 0.4 },
  { em: 212.6, som: "tambores", vol: 0.25 },
  { em: 220.1, som: "estrondo", vol: 0.3 },
  { em: 221.0, som: "estrondo", vol: 0.25 },
  { em: 224.6, som: "estrondo", vol: 0.25 },
  { em: 227.7, som: "estrondo", vol: 0.25 },
  { em: 249.7, som: "impacto", vol: 0.35 },
  { em: 258.7, som: "impacto", vol: 0.3 },
  { em: 267.2, som: "impacto", vol: 0.45 },
  { em: 276.7, som: "whoosh", vol: 0.25 },
  { em: 287.0, som: "riser", vol: 0.25 },
  { em: 303.4, som: "riser", vol: 0.25 },
  { em: 307.2, som: "impacto", vol: 0.4 },
  { em: 322.1, som: "impacto", vol: 0.3 },
  { em: 326.4, som: "tambores", vol: 0.35 },
  { em: 330.3, som: "estrondo", vol: 0.3 },
  { em: 332.5, som: "estrondo", vol: 0.3 },
  { em: 339.7, som: "impacto", vol: 0.45 },
  { em: 343.4, som: "impacto", vol: 0.5 },
  { em: 355.1, som: "impacto", vol: 0.5 },
  { em: 365.0, som: "impacto", vol: 0.35 },
  { em: 374.8, som: "vento", vol: 0.35, dur: 8 },
  { em: 392.1, som: "impacto", vol: 0.4 },
  { em: 397.1, som: "impacto", vol: 0.35 },
  { em: 401.7, som: "impacto", vol: 0.35 },
  { em: 413.4, som: "riser", vol: 0.2 },
  { em: 416.0, som: "impacto", vol: 0.35 },
  { em: 426.2, som: "vento", vol: 0.3, dur: 8 },
  { em: 428.1, som: "impacto", vol: 0.5 },
  { em: 434.6, som: "vento", vol: 0.25, dur: 14 },
  { em: 454.4, som: "impacto", vol: 0.4 },
  { em: 471.2, som: "whoosh", vol: 0.25 },
  { em: 479.0, som: "tambores", vol: 0.3 },
  { em: 484.0, som: "impacto", vol: 0.45 },
  { em: 485.6, som: "vento", vol: 0.2, dur: 10 },
  { em: 504.5, som: "riser", vol: 0.2 },
  { em: 506.8, som: "impacto", vol: 0.4 },
];

const FUSAO = 12; // frames

const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export type StalingradoProps = { hasAudio: boolean };

export const Stalingrado: React.FC<StalingradoProps> = ({ hasAudio }) => {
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
      {hasAudio ? <Audio src={staticFile("stalingrado/narracao.wav")} /> : null}
      {hasAudio ? <Sons efeitos={EFEITOS_STALINGRADO} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarStalingrado({ props }: { props: StalingradoProps }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("stalingrado/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
