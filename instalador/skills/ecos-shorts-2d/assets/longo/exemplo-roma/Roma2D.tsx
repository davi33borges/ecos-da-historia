// Vídeo "A história de Roma em 8 minutos" no estilo 2D (16:9). Mesma narração do vídeo 3D.
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { EFEITOS_ROMA, Sons } from "../Sons";
import { Textura } from "./kit16";
import * as L1 from "./cenas1";
import * as L2 from "./cenas2";
import * as L3 from "./cenas3";

type Item = { de: number; el: React.FC<{ dur: number }>; fusao?: boolean };

// Início de cada plano (s), tirado de public/captions.json. Corte seco, salvo `fusao`.
export const PLANOS: Item[] = [
  { de: 0, el: L1.P1Cabanas },
  { de: 5.6, el: L1.P2Cidade, fusao: true },
  { de: 10.6, el: L1.P3Queda },
  { de: 17.8, el: L1.P4Lenda, fusao: true },
  { de: 38.3, el: L1.P5Republica },
  { de: 57.1, el: L1.P6aMapaAnibal },
  { de: 65.5, el: L1.P6bAnibal },
  { de: 72.3, el: L1.P6cAlpes },
  { de: 83.5, el: L1.P7Canas },
  { de: 103.5, el: L1.P8Cartago },
  { de: 113.0, el: L1.P9aEscravos },
  { de: 120.5, el: L1.P9bEspartaco },
  { de: 145.0, el: L2.P10ViaApia },
  { de: 151.3, el: L2.P11Cesar },
  { de: 171.0, el: L2.P12aMapaRubicao },
  { de: 176.5, el: L2.P12bRubicao },
  { de: 182.2, el: L2.P13aDitador },
  { de: 186.6, el: L2.P13bIdos },
  { de: 222.2, el: L2.P14aAugusto },
  { de: 241.6, el: L2.P14bPax },
  { de: 254.6, el: L2.P15Teutoburgo },
  { de: 268.2, el: L2.P16Caligula },
  { de: 294.3, el: L2.P17aIncendio },
  { de: 297.4, el: L2.P17bNero },
  { de: 319.0, el: L2.P18Vesuvio },
  { de: 323.3, el: L3.P19Coliseu },
  { de: 329.4, el: L3.P20Imperio },
  { de: 345.0, el: L3.P21Crise },
  { de: 359.8, el: L3.P22Divisao },
  { de: 367.0, el: L3.P23Visigodos },
  { de: 373.5, el: L3.P24Romulo },
  { de: 394.6, el: L3.P25aOriente, fusao: true },
  { de: 403.7, el: L3.P25bConstantinopla },
  { de: 414.0, el: L3.P26Legado },
  { de: 436.1, el: L3.P26bForma, fusao: true },
  { de: 444.4, el: L3.P27Final, fusao: true },
];

const FUSAO = 12; // frames

const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export const Roma2D: React.FC<{ hasAudio: boolean; captions: Caption[] }> = ({ hasAudio }) => {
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
      {hasAudio ? <Audio src={staticFile("narracao.wav")} /> : null}
      {hasAudio ? <Sons efeitos={EFEITOS_ROMA} /> : null}
    </AbsoluteFill>
  );
};
