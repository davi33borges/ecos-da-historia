// Teste de 20 s no estilo da referência (proporção realista, cenário detalhado, ritmo calmo, textos sóbrios).
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { Camera, entre, useT, W, H } from "../roma2d/kit16";
import { CA } from "../diad/cenas1";

const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
const PAPEL = "#efe6d2", TINTA = "#2a2118", VERMELHO = "#9c2a22";

type Corpo = {
  pele?: string; cabelo?: string; penteado?: "calvo" | "repartido"; roupa: string; calca?: string; gravata?: string;
  estrelas?: number; altura?: number; largura?: number; gesto?: number; fala?: number; olhar?: number; piscar?: number; respira?: number; anda?: number; cabeca?: number; fumo?: number;
};
/** Pessoa de proporção realista (cabeça ~1/7 da altura), origem nos pés. */
export const Pessoa: React.FC<Corpo & { x: number; y: number; s?: number }> = ({ x, y, s = 1, pele = "#e6b893", cabelo = "#b89a6a", penteado = "calvo", roupa, calca, gravata = "#2a2a26", estrelas = 0, altura = 1, largura = 1, gesto = 0, fala = 0, olhar = 0, piscar = 0, respira = 0, anda = 0, cabeca = 0, fumo = 0 }) => {
  const sombra = "#00000022", calcaCor = calca ?? roupa;
  const peito = Math.sin(respira * Math.PI * 2) * 1.5;
  const braco = -gesto * 95; // gesto 0 = braço caído, 1 = apontando
  const passo = anda ? Math.sin(anda * Math.PI * 2) : 0, pulo = anda ? Math.abs(passo) * -6 : 0;
  return (
    <g transform={`translate(${x} ${y + pulo}) scale(${s * largura} ${s * altura})`}>
      <ellipse cx="0" cy="4" rx="70" ry="10" fill={sombra} />
      {/* pernas e sapatos */}
      <g transform={`rotate(${passo * 14} -20 -250)`}><path d="M-34 -250 L-6 -250 L-10 -12 L-34 -12Z" fill={calcaCor} /><path d="M-38 -14 L-6 -14 L-4 0 L-48 0 Q-48 -10 -38 -14Z" fill="#1d1a16" /></g>
      <g transform={`rotate(${-passo * 14} 20 -250)`}><path d="M6 -250 L34 -250 L34 -12 L10 -12Z" fill={calcaCor} /><path d="M6 -14 L38 -14 Q48 -10 48 0 L4 0Z" fill="#1d1a16" /></g>
      {/* tronco */}
      <g transform={`translate(0 ${-peito})`}>
        <path d="M-58 -440 Q-66 -330 -46 -236 L46 -236 Q66 -330 58 -440 Q0 -462 -58 -440Z" fill={roupa} />
        <path d="M-14 -444 L0 -410 L14 -444Z" fill="#d8d0bc" />
        <path d="M-5 -428 L5 -428 L8 -360 L0 -350 L-8 -360Z" fill={gravata} />
        <path d="M-58 -440 L-14 -444 L-2 -380 L-30 -330Z M58 -440 L14 -444 L2 -380 L30 -330Z" fill="#00000018" />
        <rect x="-48" y="-262" width="96" height="14" fill="#3a2c1e" />
        {Array.from({ length: estrelas }, (_, i) => <circle key={i} cx={-50 + i * 7} cy={-438} r="3" fill="#e8e4d8" />)}
        {/* braço esquerdo (caído) e direito (gesto) */}
        <g transform={`rotate(${-passo * 10 - fumo * 70} -58 -430)`}>
          <path d="M-58 -432 Q-74 -360 -68 -280" stroke={roupa} strokeWidth="26" fill="none" strokeLinecap="round" />
          <circle cx="-68" cy="-272" r="13" fill={pele} />
          {fumo > 0 && <rect x="-72" y="-292" width="22" height="5" rx="2" fill="#f2eee4" transform="rotate(-20 -68 -290)" />}
        </g>
        <g transform={`rotate(${braco} 56 -430)`}>
          <path d="M56 -432 Q72 -360 66 -280" stroke={roupa} strokeWidth="26" fill="none" strokeLinecap="round" />
          <circle cx="66" cy="-272" r="13" fill={pele} />
        </g>
        {/* cabeça */}
        <g transform={`translate(0 -456) rotate(${cabeca} 0 10)`}>
          <rect x="-12" y="-6" width="24" height="12" fill={pele} />
          <ellipse cx="-34" cy="-36" rx="7" ry="10" fill={pele} /><ellipse cx="34" cy="-36" rx="7" ry="10" fill={pele} />
          <ellipse cx="0" cy="-40" rx="34" ry="42" fill={pele} />
          {penteado === "calvo"
            ? <path d="M-35 -40 Q-38 -72 -24 -78 Q-30 -60 -30 -40Z M35 -40 Q38 -72 24 -78 Q30 -60 30 -40Z" fill={cabelo} />
            : <path d="M-35 -42 Q-40 -86 0 -86 Q40 -86 35 -42 Q30 -70 10 -72 L-6 -66 Q-30 -70 -35 -42Z" fill={cabelo} />}
          {[-12, 12].map((ex) => <g key={ex} transform={`translate(${ex + olhar * 2} -44) scale(1 ${Math.max(0.1, 1 - piscar)})`}><ellipse rx="3.4" ry="4" fill={TINTA} /></g>)}
          <path d="M-18 -55 Q-12 -58 -6 -55 M6 -55 Q12 -58 18 -55" stroke={cabelo === "#2e241c" ? "#2e241c" : "#7a5a3a"} strokeWidth="2.5" fill="none" />
          <path d="M0 -42 L-4 -26 L2 -25" stroke="#b98a68" strokeWidth="2.5" fill="none" />
          {fala > 0.1 ? <ellipse cx="0" cy="-14" rx="7" ry={2 + fala * 5} fill="#6e2a20" /> : <path d="M-9 -15 Q0 -11 9 -15" stroke="#7a3a2a" strokeWidth="2.5" fill="none" />}
        </g>
      </g>
    </g>
  );
};

/** Sala de operações de Southwick House (madrugada, chuva). */
const Sala: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#4a3a2c" />
    {Array.from({ length: 16 }, (_, i) => <g key={i}><rect x={-300 + i * 160} y={40} width={140} height={560} rx={4} fill="#5a4634" /><rect x={-290 + i * 160} y={50} width={120} height={540} rx={3} fill="#614c38" /></g>)}
    <rect x={-400} y={600} width={W + 800} height={40} fill="#3a2c20" />
    <rect x={-400} y={640} width={W + 800} height={600} fill="#6b5440" />
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-300 + i * 180} y1={640} x2={-500 + i * 260} y2={1200} stroke="#5d4836" strokeWidth="3" />)}
    {/* mapa do Canal na parede */}
    <g transform="translate(520 110)">
      <rect x="-14" y="-14" width="728" height="428" fill="#2e2218" />
      <clipPath id="mapaParede"><rect x="0" y="0" width="700" height="400" /></clipPath>
      <g clipPath="url(#mapaParede)"><g transform="scale(0.42) translate(-180 -280)"><CA.Fundo terra="#d9c49a" mar="#5e7f92" /></g></g>
      {[[355, 312], [420, 322], [470, 318]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r="7" fill={VERMELHO} />)}
      <path d="M300 130 Q330 230 380 305" stroke={VERMELHO} strokeWidth="5" fill="none" strokeDasharray="10 7" />
    </g>
    {/* janela com chuva */}
    <g transform="translate(1420 120)">
      <rect x="-12" y="-12" width="284" height="344" fill="#2e2218" />
      <rect x="0" y="0" width="260" height="320" fill="#1c2430" />
      {Array.from({ length: 40 }, (_, i) => { const yy = ((i * 47 + t * 520) % 340) - 20; const xx = (i * 61) % 260; return <line key={i} x1={xx} y1={yy} x2={xx - 6} y2={yy + 22} stroke="#8fa6ba" strokeWidth="2" opacity="0.6" />; })}
      <path d="M130 0 L130 320 M0 160 L260 160" stroke="#2e2218" strokeWidth="10" />
    </g>
    {/* relógio */}
    <g transform="translate(330 200)"><circle r="54" fill="#efe6d2" stroke="#2e2218" strokeWidth="8" /><line x1="0" y1="0" x2="0" y2="-34" stroke={TINTA} strokeWidth="5" transform="rotate(127)" /><line x1="0" y1="0" x2="0" y2="-44" stroke={TINTA} strokeWidth="3" transform={`rotate(${90 + t * 6})`} /></g>
  </g>
);
/** Mesa com cartas e luminária (fica na frente das pessoas). */
const Mesa: React.FC = () => (
  <g>
    {/* mesa com cartas */}
    <path d="M300 760 L1500 760 L1620 860 L180 860Z" fill="#7a5a3c" />
    <rect x={180} y={860} width={1440} height={30} fill="#5a4028" />
    {[220, 1560].map((lx) => <rect key={lx} x={lx} y={890} width="26" height="200" fill="#4a3420" />)}
    <path d="M520 770 L860 770 L880 830 L500 830Z" fill="#efe6d2" />
    <path d="M940 775 L1180 775 L1196 820 L928 820Z" fill="#e6dcc4" />
    {[0, 1, 2].map((i) => <path key={i} d={`M540 ${785 + i * 14} Q680 ${776 + i * 14} 850 ${786 + i * 14}`} stroke="#5e7f92" strokeWidth="3" fill="none" />)}
    <g transform="translate(1300 700)"><rect x="-6" y="0" width="12" height="70" fill="#2e2218" /><path d="M-50 0 L50 0 L30 -50 L-30 -50Z" fill="#3e5a3a" /><ellipse cx="0" cy="40" rx="120" ry="40" fill="#ffd9a0" opacity="0.12" /></g>
  </g>
);

const Rotulo: React.FC<{ t: number; em: number; ate: number; nome: string; sub: string }> = ({ t, em, ate, nome, sub }) => {
  const k = entre(t, em, em + 0.8) * (1 - entre(t, ate - 0.8, ate));
  return (
    <div style={{ position: "absolute", left: 110, bottom: 110, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, fontFamily: SERIF }}>
      <div style={{ fontWeight: 700, fontSize: 50, color: "#f4ecda", letterSpacing: 3, textShadow: "0 2px 10px rgba(0,0,0,.6)" }}>{nome}</div>
      <div style={{ height: 2, width: 360 * k, background: "#c9a45a", margin: "6px 0" }} />
      <div style={{ fontWeight: 600, fontSize: 24, color: "#e6d2a8", letterSpacing: 4, textShadow: "0 2px 8px rgba(0,0,0,.6)" }}>{sub}</div>
    </div>
  );
};
const Conceito: React.FC<{ t: number; em: number; ate: number }> = ({ t, em, ate }) => {
  const k = entre(t, em, em + 0.8) * (1 - entre(t, ate - 0.8, ate));
  return (
    <div style={{ position: "absolute", left: 110, top: 100, width: 600, opacity: k, transform: `translateY(${(1 - k) * -14}px)`, background: PAPEL, borderLeft: `8px solid ${VERMELHO}`, padding: "18px 26px", boxShadow: "0 10px 30px rgba(0,0,0,.35)", fontFamily: SERIF }}>
      <div style={{ fontSize: 18, letterSpacing: 5, color: VERMELHO, fontWeight: 700 }}>▤ CONCEITO</div>
      <div style={{ fontSize: 44, fontWeight: 700, color: TINTA, lineHeight: 1.05, marginTop: 4 }}>Operação Overlord</div>
      <div style={{ fontSize: 26, fontWeight: 600, color: "#5a4a38", marginTop: 6 }}>o plano aliado para invadir a Europa ocupada pelo oeste</div>
    </div>
  );
};
const Frase: React.FC<{ t: number; em: number; ate: number }> = ({ t, em, ate }) => {
  const k = entre(t, em, em + 0.8) * (1 - entre(t, ate - 0.8, ate));
  const carimbo = entre(t, em + 1.6, em + 1.9);
  return (
    <div style={{ position: "absolute", left: 80, bottom: 100, opacity: k, fontFamily: SERIF, textAlign: "left", background: "rgba(20,14,8,.55)", padding: "16px 30px", borderRadius: 6 }}>
      <div style={{ fontSize: 64, fontStyle: "italic", fontWeight: 600, color: "#f4ecda", textShadow: "0 3px 14px rgba(0,0,0,.7)" }}>“OK, vamos.”</div>
      <div style={{ fontSize: 24, letterSpacing: 4, color: "#e6d2a8", fontWeight: 700 }}>EISENHOWER, SEGUNDO TESTEMUNHAS</div>
      <div style={{ display: "inline-block", marginTop: 16, transform: `rotate(-6deg) scale(${1.6 - 0.6 * carimbo})`, opacity: carimbo, border: `4px solid ${VERMELHO}`, color: VERMELHO, padding: "4px 14px", fontWeight: 700, fontSize: 30, letterSpacing: 4, background: "rgba(239,230,210,.9)" }}>EM DEBATE</div>
    </div>
  );
};

const FALAS: [number, number, string][] = [
  [0.3, 4.9, "Cinco de junho de 1944, quatro e quinze da manhã. Southwick House, perto de Portsmouth."],
  [5.2, 8.8, "Lá dentro, o chefe dos meteorologistas, James Stagg, traz uma previsão."],
  [9.0, 13.2, "Uma brecha na tempestade, no dia seis, sobre as praias da Normandia."],
  [13.4, 17.0, "É a Operação Overlord: a invasão da Europa pelo oeste."],
  [17.2, 21.5, "Eisenhower decide: “OK, vamos.”"],
];
const PRAIAS: [number, number][] = [[-1.18, 49.42], [-0.87, 49.37], [-0.58, 49.345], [-0.43, 49.335], [-0.27, 49.295]];
/** Mapa do Canal em tela cheia com zoom até Southwick House. */
const MapaAbertura: React.FC<{ t: number }> = ({ t }) => {
  const cam = CA.useFoco([-0.6, 50.6, 0.75], [-1.11, 50.88, 3.4], 0.4, 4.2);
  const [px, py] = CA.proj(-1.11, 50.88);
  const pin = entre(t, 2.6, 3.2);
  return (
    <Camera {...cam}>
      <CA.Fundo terra="#d9c49a" mar="#5e7f92" />
      <g transform={`translate(${px} ${py}) scale(${(0.4 + 0.6 * pin) / cam.z})`} opacity={pin}>
        <circle r={22 + 8 * Math.sin(t * 5)} fill="none" stroke={VERMELHO} strokeWidth="5" />
        <path d="M0 0 C-14 -20 -18 -34 0 -50 C18 -34 14 -20 0 0Z" fill={VERMELHO} transform="translate(0 -6)" />
        <text x="30" y="-26" fontFamily={SERIF} fontWeight={700} fontSize="44" fill={TINTA} stroke={PAPEL} strokeWidth="6" paintOrder="stroke">Southwick House</text>
        <text x="30" y="12" fontFamily={SERIF} fontWeight={600} fontSize="28" fill="#5a4a38" stroke={PAPEL} strokeWidth="5" paintOrder="stroke">5 de junho de 1944 · 4h15</text>
      </g>
    </Camera>
  );
};
/** Inserção: o mapa vira tela cheia; rota até a Normandia, a tempestade se abre, as praias acendem. */
const MapaNormandia: React.FC<{ t: number }> = ({ t }) => {
  const cam = CA.useFoco([-0.9, 50.2, 1.9], [-0.75, 49.75, 2.5], 9.0, 13.4);
  const abre = entre(t, 10.4, 12.2);
  const acende = entre(t, 11.2, 11.8);
  const centro = CA.proj(-0.75, 49.7)[0];
  return (
    <Camera {...cam}>
      <defs><filter id="nuvemMacia" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
      <CA.Fundo terra="#d9c49a" mar="#5e7f92" />
      <CA.Seta pontos={[[-1.1, 50.78], [-1.0, 50.2], [-0.8, 49.5]]} progresso={entre(t, 9.4, 11.4)} cor={VERMELHO} larg={7} tracejada />
      {PRAIAS.map(([lo, la], i) => { const [x, y] = CA.proj(lo, la); return <circle key={i} cx={x} cy={y} r={(8 + 3 * Math.sin(t * 6 + i)) * acende} fill="#e8c14a" stroke={VERMELHO} strokeWidth="2.5" />; })}
      {(() => { const [x, y] = CA.proj(-0.72, 49.27); return <text x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="22" fill={TINTA} stroke={PAPEL} strokeWidth="4" paintOrder="stroke" opacity={acende}>praias da Normandia · 6 de junho</text>; })()}
      {Array.from({ length: 10 }, (_, i) => {
        const [cx, cy] = CA.proj(-1.8 + (i % 5) * 0.55, 49.7 + Math.floor(i / 5) * 0.35);
        const lado = cx < centro ? -1 : 1;
        return <ellipse key={i} cx={cx + lado * abre * 160 + Math.sin(t * 0.8 + i) * 6} cy={cy} rx={70 + (i % 3) * 25} ry={30 + (i % 2) * 14} fill="#3a4450" opacity={0.5 * (1 - abre * 0.85)} filter="url(#nuvemMacia)" />;
      })}
      {(() => { const [x, y] = CA.proj(-0.75, 49.6); return <ellipse cx={x} cy={y} rx={120 * abre} ry={70 * abre} fill="#ffe9a0" opacity={0.25 * abre} />; })()}
    </Camera>
  );
};
/** Legenda de exemplo (só no teste): o que o narrador estaria dizendo. */
const FalaExemplo: React.FC<{ t: number }> = ({ t }) => {
  const f = FALAS.find(([a, b]) => t >= a && t <= b);
  if (!f) return null;
  const k = entre(t, f[0], f[0] + 0.3) * (1 - entre(t, f[1] - 0.3, f[1]));
  return (
    <div style={{ position: "absolute", left: 0, width: W, bottom: 28, textAlign: "center", opacity: k * 0.9, fontFamily: SERIF }}>
      <span style={{ background: "rgba(0,0,0,.55)", color: "#d8d0c0", fontStyle: "italic", fontSize: 30, padding: "6px 18px", borderRadius: 6 }}>🎙️ {f[2]}</span>
    </div>
  );
};

export const CenaReal: React.FC = () => {
  const t = useT();
  const fala = (a: number, b: number) => (t > a && t < b ? Math.abs(Math.sin(t * 11)) * 0.8 : 0);
  const pisca = (sem: number) => (((t + sem) % 3.7) < 0.12 ? 1 : 0);
  const sala = entre(t, 4.6, 5.3);
  const insercao = entre(t, 9.0, 9.6) * (1 - entre(t, 13.0, 13.6));
  const acende = 0;
  const staggX = interpolate(t, [5.2, 7.6], [1320, 1180], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const staggAnda = t > 5.2 && t < 7.6 ? t * 1.6 : 0;
  const oficialX = interpolate(t, [4.8, 9.0], [2200, 1500], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) + interpolate(t, [13.6, 17.0], [0, 900], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: 1 - sala }}><MapaAbertura t={t} /></AbsoluteFill>
      <AbsoluteFill style={{ opacity: sala }}>
      <Camera z={1.0 + t * 0.006} x={-t * 5} y={t * 2}>
        <Sala t={t} />
        <Pessoa x={oficialX} y={740} s={0.95} roupa="#7a6a48" calca="#6a5c3e" gravata="#3a3226" penteado="repartido" cabelo="#5a4030" anda={(t > 4.8 && t < 9) || t > 13.6 ? t * 1.4 : 0} olhar={t < 9 ? -1 : 1} gesto={t > 9.2 && t < 13.4 ? 0.3 : 0} piscar={pisca(2)} respira={t / 3} />
        <g transform="translate(520 110)"><g transform="scale(0.42) translate(-180 -280)">
          {PRAIAS.map(([lo, la], i) => { const [x, y] = CA.proj(lo, la); return <circle key={i} cx={x} cy={y} r={16 + 6 * Math.sin(t * 6 + i)} fill="#e8c14a" opacity={acende * 0.9} stroke={VERMELHO} strokeWidth="4" />; })}
          {(() => { const [x, y] = CA.proj(-0.7, 49.6); return <text x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="40" fill={TINTA} stroke={PAPEL} strokeWidth="6" paintOrder="stroke" opacity={acende}>Normandia · 6/6</text>; })()}
        </g></g>
        <Pessoa x={760} y={1110} s={1.5} roupa="#5a573c" calca="#4e4b34" estrelas={4} gesto={0} fala={fala(19.2, 20.4)} olhar={t > 17 ? 0.2 : 0.7} cabeca={t > 18.4 && t < 19.2 ? Math.sin((t - 18.4) * 16) * 4 : Math.sin(t * 0.7) * 1.5} fumo={t < 17 ? 0.5 + 0.5 * Math.sin(t * 0.6) : 0} piscar={pisca(0.3)} respira={t / 3.4} />
        {t < 17.5 && Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.35 + i / 6) % 1); return <circle key={i} cx={640 + Math.sin(k * 5 + i) * 14 - k * 40} cy={600 - k * 320} r={4 + k * 26} fill="#ece8e0" opacity={0.28 * (1 - k) * Math.min(1, k * 6)} />; })}
        <Pessoa x={staggX} y={1110} s={1.58} altura={1.04} largura={0.92} penteado="repartido" cabelo="#2e241c" pele="#e8bc98" roupa="#4c5a78" calca="#46526e" gravata="#1d1b20" anda={staggAnda} gesto={entre(t, 7.8, 8.6) * (1 - entre(t, 14.0, 14.8)) * 0.95} fala={fala(5.4, 13)} olhar={-0.6} cabeca={Math.sin(t * 1.1) * 2} piscar={pisca(1.4)} respira={t / 3.2 + 0.4} />
        <Mesa />
      </Camera>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: insercao }}><MapaNormandia t={t} /></AbsoluteFill>
      <Rotulo t={t} em={5.8} ate={8.9} nome="JAMES STAGG" sub="METEOROLOGISTA-CHEFE" />
      <Conceito t={t} em={13.6} ate={17.2} />
      <Frase t={t} em={17.6} ate={22.0} />
      <FalaExemplo t={t} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(20,12,6,0.5) 100%)", pointerEvents: "none" }} />
      <Audio src={staticFile("trilhas/reflexivo.wav")} volume={(f) => 0.18 * Math.min(1, f / 45) * Math.min(1, (660 - f) / 45)} />
    </AbsoluteFill>
  );
};
