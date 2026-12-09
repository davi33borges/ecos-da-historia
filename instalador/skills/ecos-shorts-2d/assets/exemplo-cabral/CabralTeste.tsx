import { AbsoluteFill, Audio, Easing, Freeze, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/FiraSansExtraCondensed";
import { Cabral, CabralCostas } from "./Cabral";

const { fontFamily: CONDENSADA } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });

const W = 1080, H = 1920, FPS = 30;
const OURO = "#e8ab3a";
const ease = Easing.bezier(0.45, 0, 0.55, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const useT = () => useCurrentFrame() / FPS;

// ---------------- peças de cenário ----------------
function onda(base: number, amp: number, k: number, fase: number, fundo = H + 50) {
  let d = `M-80 ${fundo} L-80 ${base}`;
  for (let x = -80; x <= W + 80; x += 24) d += ` L${x} ${(base + Math.sin(x * k + fase) * amp + Math.sin(x * k * 2.3 + fase * 1.7) * amp * 0.35).toFixed(1)}`;
  return d + ` L${W + 80} ${fundo}Z`;
}

const Ceu: React.FC<{ id: string; cores: string[]; ate?: number }> = ({ id, cores, ate = H }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        {cores.map((c, i) => <stop key={i} offset={i / (cores.length - 1)} stopColor={c} />)}
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={W + 400} height={ate + 200} fill={`url(#${id})`} />
  </>
);

const Nuvem: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 0.95 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M-150 30 Q-150 -10 -100 -10 Q-90 -60 -30 -55 Q10 -95 70 -60 Q130 -70 140 -10 Q180 -5 180 30Z" fill="#fffaf0" />
    <path d="M-150 30 L180 30 Q150 18 100 22 Q20 14 -60 22 Q-120 18 -150 30Z" fill="#e9e2d6" />
  </g>
);

const Gaivota: React.FC<{ x: number; y: number; s?: number; bate: number }> = ({ x, y, s = 1, bate }) => {
  const a = Math.sin(bate) * 18;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-34 ${a * 0.4} Q-16 ${-10 - a} 0 0 Q16 ${-10 - a} 34 ${a * 0.4}`} stroke="#2b2b30" strokeWidth="6" fill="none" strokeLinecap="round" />;
};

// Nau portuguesa com velas da Cruz da Ordem de Cristo. Largura ~420 px em escala 1.
const Cruz: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-10 -30h20l-5 20 20-5v20l-20-5 5 20h-20l5-20-20 5v-20l20 5z" fill="#b3261e" />
);
const Vela: React.FC<{ x: number; y: number; w: number; h: number; inflar: number }> = ({ x, y, w, h, inflar }) => (
  <g>
    <path d={`M${x - w / 2} ${y} Q${x} ${y - 8} ${x + w / 2} ${y} Q${x + w / 2 + inflar} ${y + h / 2} ${x + w / 2 - 6} ${y + h} Q${x} ${y + h + 10 + inflar * 0.6} ${x - w / 2 + 6} ${y + h} Q${x - w / 2 + inflar} ${y + h / 2} ${x - w / 2} ${y}Z`} fill="#efe6d2" />
    <path d={`M${x + w / 2} ${y} Q${x + w / 2 + inflar} ${y + h / 2} ${x + w / 2 - 6} ${y + h} L${x + w / 2 - 22} ${y + h} Q${x + w / 2 - 14 + inflar} ${y + h / 2} ${x + w / 2 - 14} ${y + 4}Z`} fill="#d9cdb3" />
    <Cruz x={x + inflar * 0.3} y={y + h * 0.5} s={(w / 120) * 1.2} />
  </g>
);
export const Nau: React.FC<{ x: number; y: number; s: number; t: number; semente: number }> = ({ x, y, s, t, semente }) => {
  const giro = Math.sin(t * 1.5 + semente) * 2.2;
  const sobe = Math.sin(t * 1.5 + semente + 0.8) * 9;
  const inflar = 10 + Math.sin(t * 2 + semente) * 5;
  return (
    <g transform={`translate(${x} ${y + sobe}) scale(${s}) rotate(${giro})`}>
      {/* mastros */}
      <rect x="-92" y="-330" width="9" height="330" fill="#4a2f1a" />
      <rect x="18" y="-400" width="11" height="400" fill="#4a2f1a" />
      <rect x="128" y="-260" width="8" height="260" fill="#4a2f1a" />
      <Vela x={-88} y={-300} w={120} h={150} inflar={inflar} />
      <Vela x={23} y={-370} w={150} h={180} inflar={inflar} />
      <Vela x={23} y={-170} w={170} h={120} inflar={inflar} />
      <path d={`M132 -240 L210 -70 L132 -70Z`} fill="#e6dcc6" />
      <path d="M23 -400 L60 -392 L23 -384Z" fill="#b3261e" />
      {/* casco */}
      <path d="M-210 -40 L-160 30 Q0 60 170 30 L230 -60 L170 -40 Q0 -20 -150 -40Z" fill="#6b4426" />
      <path d="M-200 -26 Q0 -6 215 -48 L210 -36 Q0 6 -190 -14Z" fill="#4c2f19" />
      <path d="M-210 -40 L-200 -110 L-110 -110 L-110 -40Z" fill="#7a5030" />
      <path d="M150 -40 L160 -100 L230 -100 L230 -60Z" fill="#7a5030" />
      {[-80, -30, 20, 70, 120].map((cx) => <circle key={cx} cx={cx} cy="4" r="7" fill="#2a1a0e" />)}
    </g>
  );
};

// Câmera: zoom e deslocamento aplicados ao cenário inteiro.
const Camera: React.FC<{ z: number; x?: number; y?: number; children: React.ReactNode }> = ({ z, x = 0, y = 0, children }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
    <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-W / 2 + x} ${-H / 2 + y})`}>{children}</g>
  </svg>
);

// ---------------- planos ----------------
const PlanoMar: React.FC = () => {
  const t = useT();
  const z = interpolate(t, [0, 3.4], [1, 1.06], { ...cl, easing: ease });
  return (
    <Camera z={z} y={interpolate(t, [0, 3.4], [0, 18], cl)}>
      <Ceu id="aurora" cores={["#86aecb", "#c7d6d6", "#f3d7a6", "#f6c58c"]} ate={1110} />
      <circle cx="770" cy="1060" r="190" fill="#fde8bb" opacity="0.35" />
      <circle cx="770" cy="1060" r="105" fill="#fde8bb" />
      <Nuvem x={180 + t * 14} y={420} s={1.3} />
      <Nuvem x={820 - t * 9} y={300} s={0.9} op={0.8} />
      <Nuvem x={560 + t * 10} y={640} s={0.7} op={0.7} />
      <path d={onda(1100, 5, 0.012, t * 1.2)} fill="#5b8aa4" />
      <Nau x={150} y={1112} s={0.36} t={t} semente={2} />
      <path d={onda(1135, 8, 0.01, t * 1.5 + 1)} fill="#4a7d9b" />
      <Nau x={460} y={1180} s={0.6} t={t} semente={0} />
      <path d={onda(1215, 12, 0.009, t * 1.8 + 2)} fill="#3d6f8d" />
      <Nau x={915} y={1290} s={0.82} t={t} semente={4} />
      <path d={onda(1330, 18, 0.008, t * 2 + 3)} fill="#2f5a75" />
      <path d={onda(1360, 18, 0.008, t * 2 + 3.2, 1372)} fill="#7fa8bf" opacity="0.5" />
      <path d={onda(1560, 24, 0.007, t * 2.2 + 4)} fill="#264d66" />
      <path d={onda(1780, 28, 0.006, t * 2.4 + 5)} fill="#1d3f55" />
      {[0, 1, 2].map((i) => <Gaivota key={i} x={-100 + ((t * 120 + i * 260) % 1300)} y={760 + i * 60 + Math.sin(t * 2 + i) * 10} s={0.9 - i * 0.2} bate={t * 9 + i} />)}
    </Camera>
  );
};

const PlanoConves: React.FC = () => {
  const t = useT();
  const inflar = 24 + Math.sin(t * 2.4) * 12;
  const piscar = (t > 1.15 && t < 1.27) || (t > 2.55 && t < 2.65) ? 1 : 0;
  const virar = interpolate(t, [1.5, 1.9], [0, 1], { ...cl, easing: ease });
  return (
    <Camera z={1.04} x={interpolate(t, [0, 3.2], [10, -30], { ...cl, easing: ease })}>
      <Ceu id="dia" cores={["#7fa9c9", "#b9d2df", "#e3edf0"]} />
      <Nuvem x={900 - t * 12} y={220} s={0.8} op={0.85} />
      <path d={onda(1180, 6, 0.012, t * 1.4)} fill="#4a7d9b" />
      <rect x="0" y="1190" width={W} height={200} fill="#3d6f8d" />
      {/* mastro, cordas e vela */}
      <path d="M840 -50 L1180 1250 M840 120 L1180 1320 M840 300 L60 1250" stroke="#6b5233" strokeWidth="6" />
      <rect x="826" y="-60" width="30" height="1400" fill="#5a3a22" />
      <path d={`M150 120 Q500 90 830 120 Q${840 + inflar} 520 816 960 Q500 ${1000 + inflar} 170 960 Q${150 + inflar} 520 150 120Z`} fill="#efe6d2" />
      <path d={`M830 120 Q${840 + inflar} 520 816 960 L770 960 Q${790 + inflar} 520 785 126Z`} fill="#d9cdb3" />
      <path d={`M220 110 h560`} stroke="#5a3a22" strokeWidth="18" strokeLinecap="round" />
      <Cruz x={490 + inflar * 0.4} y={440} s={6.5} />
      {/* amurada do convés */}
      <rect x="-40" y="1230" width={W + 80} height="46" fill="#7a5030" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={i * 140 - 20} y="1270" width="22" height="120" fill="#6b4426" />)}
      <rect x="-40" y="1380" width={W + 80} height={600} fill="#8a5c36" />
      {[1440, 1540, 1640, 1740, 1840].map((y) => <rect key={y} x="-40" y={y} width={W + 80} height="6" fill="#6b4426" />)}
      <g transform="translate(540 1250) scale(1.2)">
        <Cabral respira={t / 3.4} piscar={piscar} cabeca={-3.5 * virar} olhar={-0.9 * virar} vento={t * 2.2} sobrancelha={6 * virar} />
      </g>
    </Camera>
  );
};

const PlanoTerra: React.FC = () => {
  const t = useT();
  const z = interpolate(t, [0, 2.6], [1, 1.06], { ...cl, easing: ease });
  const nevoa = interpolate(t, [0, 1.3], [0, 1], { ...cl, easing: ease });
  const sobe = (atraso: number) => spring({ frame: (t - atraso) * FPS, fps: FPS, config: { damping: 11, stiffness: 120 } });
  const morro = (atraso: number, d: string, cor: string) => {
    const k = sobe(atraso);
    return <path d={d} fill={cor} transform={`translate(0 ${(1 - k) * 80})`} opacity={Math.min(1, k * 1.5)} />;
  };
  return (
    <Camera z={z} y={interpolate(t, [0, 2.6], [0, 22], cl)}>
      <Ceu id="dia2" cores={["#7fa9c9", "#b9d2df", "#e8eff0"]} ate={1120} />
      <Nuvem x={250 + t * 10} y={380} s={1.1} />
      <Nuvem x={850 - t * 8} y={560} s={0.7} op={0.8} />
      {morro(0.15, "M120 1110 Q300 1010 470 1060 Q560 1030 640 1110Z", "#7d9c76")}
      {morro(0.3, "M380 1110 Q520 760 700 760 Q880 760 980 1110Z", "#5f8a59")}
      {morro(0.45, "M560 1110 Q640 900 760 890 Q900 900 1000 1110Z", "#4f7a4a")}
      {morro(0.6, "M-40 1110 Q160 1040 330 1110Z M820 1110 Q960 1050 1120 1110Z", "#6a8f61")}
      {/* névoa que se abre */}
      <g opacity={1 - nevoa}>
        <rect x={-100 + nevoa * 700} y="700" width="1300" height="420" fill="#f2f4f2" />
      </g>
      <rect x="0" y="1060" width={W} height="60" fill="#ffffff" opacity={0.35 * (1 - nevoa * 0.5)} />
      <path d={onda(1110, 6, 0.012, t * 1.4)} fill="#4a7d9b" />
      <path d={onda(1200, 12, 0.009, t * 1.8 + 1)} fill="#3d6f8d" />
      <path d={onda(1360, 18, 0.008, t * 2 + 2)} fill="#2f5a75" />
      <path d={onda(1600, 24, 0.007, t * 2.2 + 3)} fill="#264d66" />
      {[0, 1, 2, 3].map((i) => <Gaivota key={i} x={1150 - ((t * 140 + i * 170) % 1400)} y={720 + i * 45 + Math.sin(t * 2 + i) * 8} s={0.7 - i * 0.1} bate={t * 9 + i * 1.3} />)}
      <g transform={`translate(220 ${1760 + Math.sin(t * 1.5) * 6}) scale(0.95) rotate(${Math.sin(t * 1.5) * 1})`}>
        <CabralCostas vento={t * 2.2} />
      </g>
    </Camera>
  );
};

const PlanoClose: React.FC = () => {
  const t = useT();
  const z = interpolate(t, [0, 0.6], [1, 1.12], { ...cl, easing: Easing.bezier(0.2, 0.8, 0.3, 1) });
  const susto = interpolate(t, [0.05, 0.3], [0, 1], { ...cl, easing: ease });
  const riso = interpolate(t, [0.6, 1.1], [0, 1], { ...cl, easing: ease });
  return (
    <Camera z={z} y={-20}>
      <Ceu id="dia3" cores={["#86aecb", "#cfe0e6"]} />
      <path d="M-60 200 Q300 170 620 200 Q650 700 600 1300 L-60 1300Z" fill="#efe6d2" opacity="0.9" />
      <Cruz x={250} y={620} s={5} />
      <g transform="translate(560 1330) scale(2.05)">
        <Cabral respira={t / 3.4} olhos={1 + susto * 0.3} sobrancelha={22 * susto} sorriso={riso} cabeca={2 * susto} vento={t * 2.2} />
      </g>
    </Camera>
  );
};

// ---------------- legendas palavra a palavra ----------------
type Pagina = { de: number; ate: number; palavras: [string, number][]; grande?: boolean };
const PAGINAS: Pagina[] = [
  { de: 0.3, ate: 1.45, palavras: [["QUARENTA", 0.3], ["E", 0.8], ["QUATRO", 0.95]] },
  { de: 1.45, ate: 2.9, palavras: [["DIAS", 1.45], ["NO", 1.8], ["MAR", 2.0]] },
  { de: 3.1, ate: 3.75, palavras: [["ATÉ", 3.1], ["QUE", 3.4]] },
  { de: 3.75, ate: 4.55, palavras: [["ALGUÉM", 3.75]] },
  { de: 4.55, ate: 5.9, palavras: [["GRITA:", 4.55]] },
  { de: 6.05, ate: 8.4, palavras: [["TERRA!", 6.05]], grande: true },
  { de: 8.6, ate: 9.7, palavras: [["UM", 8.6], ["MONTE", 8.85], ["ALTO", 9.2]] },
];

const Legenda: React.FC = () => {
  const t = useT();
  const p = PAGINAS.find((x) => t >= x.de && t < x.ate);
  if (!p) return null;
  const tam = p.grande ? 210 : 104;
  const tremor = p.grande ? Math.sin(t * 60) * interpolate(t - p.de, [0, 0.35], [10, 0], cl) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.66, textAlign: "center", transform: `translateX(${tremor}px)` }}>
      {p.palavras.map(([pal, em], i) => {
        if (t < em) return null;
        const pop = spring({ frame: (t - em) * FPS, fps: FPS, config: { damping: 12, stiffness: 260 } });
        const ativa = t >= em && (p.palavras[i + 1] ? t < p.palavras[i + 1][1] : true);
        return (
          <span key={i} style={{
            display: "inline-block", margin: "0 14px", fontFamily: CONDENSADA, fontWeight: 900, fontSize: tam, lineHeight: 1,
            color: ativa ? OURO : "#fffaf0", transform: `scale(${0.82 + pop * 0.18})`,
            textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 0 18px rgba(0,0,0,0.55)", WebkitTextStroke: "3px rgba(40,30,20,0.55)", paintOrder: "stroke",
          }}>{pal}</span>
        );
      })}
    </div>
  );
};

// ---------------- HUD (canto superior esquerdo) ----------------
const Hud: React.FC = () => {
  const t = useT();
  const entra = spring({ frame: (t - 0.15) * FPS, fps: FPS, config: { damping: 14 } });
  const dias = Math.round(interpolate(t, [0.3, 2.0], [1, 44], { ...cl, easing: ease }));
  const linha = t < 6.05 ? `22 DE ABRIL · ${dias} DIAS NO MAR` : "MONTE PASCOAL · BAHIA";
  const troca = t >= 6.05 ? spring({ frame: (t - 6.05) * FPS, fps: FPS, config: { damping: 14 } }) : 1;
  return (
    <div style={{ position: "absolute", left: 70, top: 150, opacity: entra, transform: `translateX(${(1 - entra) * -40}px)`, fontFamily: CONDENSADA }}>
      <div style={{ fontWeight: 900, fontSize: 150, lineHeight: 0.9, color: "#fff8ea", textShadow: "0 5px 0 rgba(0,0,0,0.25), 0 0 20px rgba(0,0,0,0.35)" }}>1500</div>
      <div style={{ fontWeight: 800, fontSize: 44, color: OURO, letterSpacing: 1, opacity: troca, textShadow: "0 3px 10px rgba(0,0,0,0.5)" }}>{linha}</div>
    </div>
  );
};

// Granulado de papel e vinheta leve.
const Textura: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(40,25,10,0.28) 100%)" }} />
      <svg width={W} height={H} style={{ position: "absolute", opacity: 0.07, mixBlendMode: "multiply" }}>
        <filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(f / 2) % 8} /></filter>
        <rect width={W} height={H} filter="url(#grao)" />
      </svg>
    </AbsoluteFill>
  );
};

export const CabralTeste: React.FC = () => {
  const f = useCurrentFrame();
  const loop = interpolate(f, [288, 299], [0, 1], cl); // fusão para o 1º quadro (emenda do loop)
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={0} durationInFrames={93}><PlanoMar /></Sequence>
      <Sequence from={93} durationInFrames={89}><PlanoConves /></Sequence>
      <Sequence from={182} durationInFrames={76}><PlanoTerra /></Sequence>
      <Sequence from={258} durationInFrames={42}><PlanoClose /></Sequence>
      <Sequence from={288}><AbsoluteFill style={{ opacity: loop }}><Freeze frame={0}><PlanoMar /></Freeze></AbsoluteFill></Sequence>
      <Textura />
      <Hud />
      <Legenda />
      <Audio src={staticFile("sons/sfx-vento.wav")} volume={0.35} />
      <Sequence from={182}><Audio src={staticFile("sons/sfx-impacto.wav")} volume={0.45} /></Sequence>
      <Sequence from={92}><Audio src={staticFile("sons/sfx-riser.wav")} volume={0.25} /></Sequence>
      <Sequence from={255}><Audio src={staticFile("sons/sfx-whoosh.wav")} volume={0.3} /></Sequence>
    </AbsoluteFill>
  );
};

export const CABRAL_TESTE = { width: W, height: H, fps: FPS, durationInFrames: 300 };
