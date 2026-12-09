// Lote 1 (planos 1 a 9): da fundação a Espártaco.
import { interpolate, random } from "remotion";
import {
  Cartao, TextoPop, Lista, Selo, Flash, useMovK, OURO as OURO_, Contador, Aqueduto, Ave, Busto, Camera, Casario, Ceu, Chamas, CidadeMapa, Citacao, Colina, Elefante, Figurante, Fumaca, H, Hud, MapaFundo,
  Nuvem, Particulas, Rota, Rotulo, Templo, W, cl, entre, onda, proj, useMov, useT, FONTE,
} from "./kit16";

export type Cena = React.FC<{ dur: number }>;

// ---------- 1. Cabanas à beira do Tibre ----------
const Cabana: React.FC<{ x: number; y: number; s?: number; t: number; i: number }> = ({ x, y, s = 1, t, i }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-45" y="-60" width="90" height="60" fill="#7a5533" />
    <path d="M-62 -58 L0 -128 L62 -58Z" fill="#b38b4a" />
    <path d="M0 -128 L62 -58 L30 -58Z" fill="#9a7638" />
    <rect x="-12" y="-38" width="24" height="38" fill="#3a2a1a" />
    {[0, 1, 2].map((k) => {
      const ph = ((t * 0.35 + k / 3 + i * 0.13) % 1);
      return <circle key={k} cx={10 + ph * 40} cy={-130 - ph * 160} r={10 + ph * 22} fill="#d8d2c8" opacity={0.5 * (1 - ph)} />;
    })}
  </g>
);
const Tibre: React.FC<{ t: number; y?: number; cor?: string }> = ({ t, y = 870, cor = "#4a7d9b" }) => (
  <g>
    <path d={onda(y, 6, 0.01, t * 1.2, y + 90)} fill={cor} />
    {Array.from({ length: 14 }, (_, i) => {
      const x = ((random(`rio${i}`) * W + t * 60) % (W + 200)) - 100;
      return <line key={i} x1={x} y1={y + 20 + (i % 4) * 16} x2={x + 70} y2={y + 20 + (i % 4) * 16} stroke="#cfe3ef" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />;
    })}
  </g>
);
export const P1Cabanas: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.06, 0, 10, [[0, 1, 0, 0], [3.2, 1, 0, 0], [4.4, 1.12, 80, -40]]);
  return (
    <>
    <Camera {...cam}>
      <Ceu id="p1" cores={["#86aecb", "#e9d8b6", "#f6c58c"]} ate={780} />
      <circle cx="1450" cy="600" r="150" fill="#fde8bb" opacity="0.35" />
      <circle cx="1450" cy="600" r="85" fill="#fde8bb" />
      <Nuvem x={300 + t * 12} y={200} s={1.2} /><Nuvem x={1200 - t * 8} y={130} s={0.8} op={0.8} />
      {[160, 430, 700, 960, 1230, 1500, 1770].map((x, i) => <Colina key={x} x={x} base={790} larg={420} alt={110 + (i % 3) * 40} cor="#8fa07c" />)}
      {[300, 800, 1350].map((x, i) => <Colina key={x} x={x} base={800} larg={700} alt={90 + i * 15} cor="#76885f" />)}
      <rect x={-300} y={780} width={W + 600} height={400} fill="#7f8a52" />
      {[[260, 840, 1], [430, 830, 0.85], [600, 845, 1.05], [1150, 835, 0.9], [1320, 845, 1], [1500, 832, 0.85]].map(([x, y, s], i) => <Cabana key={i} x={x} y={y} s={s} t={t} i={i} />)}
      <Tibre t={t} />
      <rect x={-300} y={960} width={W + 600} height={300} fill="#6e7a46" />
      {[0, 1, 2].map((i) => <Ave key={i} x={-100 + ((t * 90 + i * 300) % 2200)} y={260 + i * 40} bate={t * 8 + i} />)}
    </Camera>
    <Rotulo x={130} y={110} nome="O RIO TIBRE" sub="UM PUNHADO DE CABANAS" em={0.6} ate={4.0} tam={64} />
    <TextoPop texto="MIL ANOS DEPOIS..." em={4.2} ate={dur + 0.2} y={420} tam={110} fundo="rgba(26,18,14,0.85)" cor={OURO_} />
    </>
  );
};

// ---------- 2 e 3. Roma de mármore (montando e depois desabando) ----------
const CidadeRoma: React.FC<{ montar?: boolean; queda?: number; escurece?: number }> = ({ montar = false, queda, escurece = 0 }) => {
  const t = useT();
  const pop = (a: number) => (montar ? Math.min(1, Math.max(0, (t - a) * 2.2)) : 1);
  return (
    <g>
      <Ceu id="p2" cores={["#7fa9c9", "#cfe0e6", "#efe6d2"]} ate={800} />
      <rect x={-300} y={-300} width={W + 600} height={1100} fill="#2a2228" opacity={escurece * 0.75} />
      <Nuvem x={260 + t * 10} y={170} s={1.1} /><Nuvem x={1400 - t * 7} y={110} s={0.8} op={0.85} />
      {[200, 700, 1250, 1750].map((x, i) => <Colina key={x} x={x} base={780} larg={760} alt={150 + (i % 2) * 60} cor="#94a582" />)}
      <Aqueduto x0={-40} x1={760} base={780} alt={230} pop={pop(0.2)} />
      <Templo x={430} base={760} larg={300} alt={170} colunas={4} pop={pop(1.0)} queda={queda !== undefined ? queda + 0.4 : undefined} />
      <Templo x={1500} base={760} larg={380} alt={200} colunas={5} pop={pop(1.3)} queda={queda !== undefined ? queda + 0.2 : undefined} />
      <Templo x={960} base={780} larg={560} alt={280} colunas={8} pop={pop(0.6)} queda={queda} />
      <rect x={-300} y={800} width={W + 600} height={400} fill="#cdbb95" />
      <g opacity={pop(1.6)}><Casario x0={-60} x1={W + 60} base={930} semente="cr" /></g>
      <rect x={-300} y={928} width={W + 600} height={300} fill="#b9a57d" />
      <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#1a1416" opacity={escurece * 0.35} />
    </g>
  );
};
export const P2Cidade: Cena = ({ dur }) => {
  const cam = useMov(dur, 1, 1.05, 0, -20);
  return (
    <>
      <Camera {...cam}><CidadeRoma montar /></Camera>
      <TextoPop texto="❄️ DA BRITÂNIA" em={1.2} ate={dur + 0.1} x={600} y={300} tam={88} rot={-4} fundo="rgba(26,40,70,0.88)" />
      <TextoPop texto="AO EGITO ☀️" em={2.8} ate={dur + 0.1} x={1340} y={450} tam={88} rot={3} fundo="rgba(140,70,20,0.9)" />
    </>
  );
};
export const P3Queda: Cena = ({ dur }) => {
  const t = useT();
  const tremor = interpolate(t, [0, 0.2, 2.2], [0, 16, 0], cl);
  const cam = useMov(dur, 1.05, 0.98, 0, 0);
  return (
    <>
      <Camera {...cam} tremor={tremor}>
        <CidadeRoma queda={0} escurece={entre(t, 0.3, 2.5)} />
        <Particulas n={120} cor="#cbb89a" tam={5} vel={-25} vento={30} semente="poeira" />
      </Camera>
      <Flash em={0.05} />
      <Hud titulo="ROMA" linha="ASCENSÃO E QUEDA" em={1.0} ate={4.4} />
      <Citacao texto="E se Roma nunca caiu de verdade?" tag="A PERGUNTA" em={2.8} ate={dur + 0.2} x={260} y={150} />
    </>
  );
};

// ---------- 4. A lenda (noite, loba sob a lua) ----------
const Loba: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#121a2b">
    <path d={`M-120 -60 Q-60 -95 40 -88 Q90 -86 110 -110 L130 -150 L140 -112 Q175 -112 190 -96 L150 -80 Q130 -60 120 -40 L110 0 L95 0 L96 -38 Q40 -40 -60 -36 L-70 0 L-86 0 L-90 -40 Q-115 -42 -125 -50 Q-170 ${-60 + Math.sin(t * 2) * 6} -190 -30 Q-160 -70 -120 -60Z`} />
    <path d="M-40 -36 L-48 0 L-34 0 L-26 -36Z M60 -38 L58 0 L72 0 L74 -38Z" />
  </g>
);
export const P4Lenda: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.04, 1.0, -60, 0, [[0, 1, 0, 0], [4.2, 1, 0, 0], [5.4, 1.2, -60, -60], [10.6, 1.2, -60, -60], [11.8, 1, 0, 0], [17.2, 1, 0, 0], [18.4, 1.08, 0, -30]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p4" cores={["#0b1426", "#1d2c4a", "#3a4766"]} ate={820} />
        {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={random(`e${i}`) * W} cy={random(`ey${i}`) * 520} r={1.5 + random(`er${i}`) * 2.5} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}
        <circle cx="1450" cy="230" r="150" fill="#f4ecd2" opacity="0.12" />
        <circle cx="1450" cy="230" r="78" fill="#f4ecd2" />
        {[250, 650, 1050, 1450, 1850].map((x, i) => <Colina key={x} x={x} base={820} larg={520} alt={170 + (i % 3) * 50} cor="#1a2438" />)}
        <Loba x={1080} y={640} s={1.1} t={t} />
        {[300, 1350].map((x) => <Colina key={x} x={x} base={860} larg={900} alt={120} cor="#141c2c" />)}
        <rect x={-300} y={850} width={W + 600} height={400} fill="#111827" />
        {[[420, 900], [620, 910], [1500, 905]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 45} y={y - 60} width="90" height="60" fill="#2a2030" />
            <path d={`M${x - 62} ${y - 58} L${x} ${y - 128} L${x + 62} ${y - 58}Z`} fill="#3a3040" />
            <rect x={x - 12} y={y - 38} width="24" height="38" fill="#ffb347" opacity={0.75 + 0.25 * Math.sin(t * 9 + i)} />
          </g>
        ))}
        <Chamas x={520} y={940} larg={60} alt={70} semente="fog" />
      </Camera>
      <Hud titulo="753 a.C." linha="FUNDAÇÃO LENDÁRIA" em={0.4} ate={dur} />
      <Rotulo x={1180} y={700} nome="RÔMULO E REMO" sub="CRIADOS POR UMA LOBA, DIZ A LENDA" em={4.4} ate={8.2} tam={52} />
      <Cartao em={8.3} ate={11.0} lado="esq" titulo="RÔMULO MATA REMO" texto="E DÁ SEU NOME À CIDADE: ROMA" icone="🗡️" />
      <TextoPop texto="É MITO." em={11.1} ate={13.8} y={380} tam={130} fundo="rgba(26,18,14,0.85)" cor={OURO_} />
      <Cartao em={13.6} ate={17.2} titulo="MAS OS ROMANOS ACREDITAVAM" texto="E ISSO DIZ MUITO SOBRE ELES" icone="🏛️" />
      <Lista itens={[[17.5, "NASCIDOS DA VIOLÊNCIA"], [18.8, "DESTINADOS A VENCER"]]} ate={dur + 0.3} y={300} tam={64} />
    </>
  );
};

// ---------- 5. A República: senador diante do Senado ----------
export const P5Republica: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.05, -20, 0, [[0, 1, 0, 0], [7.4, 1, 0, 0], [8.5, 1.22, -290, 30], [10.3, 1.22, -290, 30], [11.3, 1, 0, 0], [14.3, 1, 0, 0], [15.6, 1.15, 300, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p5" cores={["#7fa9c9", "#d8e4e8"]} ate={900} />
        <Nuvem x={900 + t * 6} y={150} s={1} />
        <Templo x={1250} base={840} larg={980} alt={430} colunas={8} />
        <g transform={`translate(1250 ${560 + Math.sin(t * 1.5) * 4})`}>
          <rect x="-110" y="-150" width="220" height="300" fill="#8b1a1a" />
          <rect x="-96" y="-136" width="192" height="272" fill="none" stroke="#e2a93b" strokeWidth="6" />
          <text x="0" y="22" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="76" fill="#e2a93b">SPQR</text>
        </g>
        <rect x={-300} y={884} width={W + 600} height={400} fill="#cdbb95" />
        <Busto id="senador" x={520} y={640} s={1.3} semente={1} pose={{ cabeca: 2 * Math.sin(t * 0.8) }} />
      </Camera>
      <Hud titulo="509 a.C." linha="NASCE A REPÚBLICA" em={0.6} ate={14} />
      <Cartao em={1.0} ate={5.1} titulo="PRIMEIRO, OS REIS" texto="SETE, SEGUNDO A TRADIÇÃO" icone="👑" />
      <Cartao em={5.3} ate={10.4} titulo="O ÚLTIMO REI É EXPULSO" texto="E ROMA JURA: NUNCA MAIS UM REI" icone="🚫" />
      <Lista itens={[[10.9, "SENADORES"], [11.8, "CÔNSULES ELEITOS"], [13.1, "LEIS ESCRITAS"]]} ate={14.9} x={1180} y={740} tam={56} />
      <Citacao texto="Nunca mais um rei." tag="O JURAMENTO" em={15.2} ate={dur + 0.2} x={980} y={140} />
    </>
  );
};

// ---------- 6a. Mapa: a rota de Aníbal ----------
const ROTA_ANIBAL: [number, number][] = [[-0.98, 37.6], [0.3, 39.5], [1.5, 41.2], [2.8, 42.5], [4.6, 43.7], [6.0, 44.6], [7.0, 45.1], [8.5, 45.1], [10.0, 44.9], [12.0, 43.5], [14.5, 42.0], [16.13, 41.3]];
const useMapaFoco = (lon: number, lat: number, z0: number, z1: number, dur: number) => {
  const t = useT();
  const [px, py] = proj(lon, lat);
  const k = entre(t, 0, dur);
  return { z: z0 + (z1 - z0) * k, x: W / 2 - px, y: H / 2 - py };
};
export const P6aMapaAnibal: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMapaFoco(7.5, 40.5, 1.6, 1.75, dur);
  return (
    <>
      <Camera {...cam}>
        <MapaFundo>
          <Rota pontos={ROTA_ANIBAL} progresso={entre(t, 0.8, dur - 0.6)} />
          <CidadeMapa lon={-0.98} lat={37.6} nome="CARTAGENA" em={0.3} lado={-1} />
          <CidadeMapa lon={10.32} lat={36.85} nome="CARTAGO" em={0.6} />
          <CidadeMapa lon={12.48} lat={41.9} nome="ROMA" em={1.0} lado={-1} />
          <CidadeMapa lon={7.0} lat={45.6} nome="ALPES" em={3.6} />
        </MapaFundo>
      </Camera>
      <Hud titulo="218 a.C." linha="ANÍBAL PARTE DA HISPÂNIA" em={0.3} ate={dur} />
      <Cartao em={3.4} ate={dur + 0.1} lado="esq" y={800} titulo="ROMA DOMINA A ITÁLIA" texto="MAS HÁ UMA RIVAL À ALTURA: CARTAGO" icone="⚔️" />
    </>
  );
};

// ---------- 6b. Aníbal ----------
export const P6bAnibal: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.05, 10, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p6b" cores={["#8ea3b8", "#dfe6ea"]} ate={900} />
        {[300, 800, 1300, 1800].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 330} 820 L${x} ${380 + (i % 2) * 90} L${x + 330} 820Z`} fill="#6b7686" />
            <path d={`M${x - 110} ${527 + (i % 2) * 60} L${x} ${380 + (i % 2) * 90} L${x + 110} ${527 + (i % 2) * 60} L${x + 60} ${560 + (i % 2) * 60} L${x} ${520 + (i % 2) * 60} L${x - 60} ${565 + (i % 2) * 60}Z`} fill="#eef2f6" />
          </g>
        ))}
        <rect x={-300} y={800} width={W + 600} height={400} fill="#c9b48e" />
        {[1150, 1420, 1650].map((x, i) => <path key={x} d={`M${x - 80} 880 L${x} 760 L${x + 80} 880Z`} fill={i % 2 ? "#b28a5a" : "#9c7448"} />)}
        <Busto id="anibal" x={620} y={640} s={1.3} semente={2} pose={{ olhar: 0.4 * Math.sin(t * 0.7) }} />
      </Camera>
      <Rotulo x={1080} y={360} nome="ANÍBAL" sub="O GENERAL DE CARTAGO" em={0.4} ate={dur} tam={72} />
      <Cartao em={2.2} ate={dur + 0.1} titulo="O IMPOSSÍVEL" texto="ATRAVESSAR OS ALPES" icone="🏔️" />
    </>
  );
};

// ---------- 6c. Travessia dos Alpes ----------
export const P6cAlpes: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.02, 1.08, -70, 0, [[0, 1, 0, 0], [5.6, 1, 0, 0], [6.8, 1.12, 0, -40]]);
  const marcha = t * 55;
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p6c" cores={["#6e7f98", "#b9c6d3"]} ate={900} />
        {[100, 520, 900, 1300, 1700, 2050].map((x, i) => {
          const topo = 220 + (i % 3) * 70;
          return (
            <g key={x}>
              <path d={`M${x - 360} 820 L${x} ${topo} L${x + 360} 820Z`} fill={i % 2 ? "#566173" : "#626d80"} />
              <path d={`M${x - 120} ${topo + 200} L${x} ${topo} L${x + 120} ${topo + 200} L${x + 50} ${topo + 170} L${x} ${topo + 220} L${x - 60} ${topo + 175}Z`} fill="#f1f4f8" />
            </g>
          );
        })}
        <path d={`M-300 900 L${W + 300} 820 L${W + 300} 1300 L-300 1300Z`} fill="#e9eef3" />
        <path d={`M-300 905 L${W + 300} 825`} stroke="#c9d2dc" strokeWidth="10" />
        {Array.from({ length: 9 }, (_, i) => {
          const x = ((i * 230 + marcha) % 2300) - 250;
          const y = 905 - (x + 300) * (80 / (W + 600));
          return i % 3 === 1
            ? <Elefante key={i} x={x} y={y} s={0.55} t={t} fase={i} />
            : <g key={i}>{[0, 40, 80].map((d) => <Figurante key={d} x={x - d} y={y + 2} s={0.62} t={t} fase={i + d} tipo="soldado" lanca />)}</g>;
        })}
        <Particulas n={140} cor="#ffffff" tam={4} vel={90} vento={40} semente="neve" />
      </Camera>
      <Hud titulo="218 a.C." linha="ANÍBAL ATRAVESSA OS ALPES" em={0.3} ate={dur} />
      <Contador rotulo="ELEFANTES NA PARTIDA, SEGUNDO POLÍBIO" valor={37} em={0.9} ate={5.8} />
      <Lista itens={[[3.2, "NEVE"], [4.1, "FRIO"], [4.5, "EMBOSCADAS"]]} ate={7.4} y={260} tam={80} />
      <TextoPop texto="MAS ELE CHEGA." em={7.6} ate={dur + 0.1} y={400} tam={130} cor={OURO_} />
    </>
  );
};

// ---------- 7. Canas (vista de cima em placa de papel) ----------
export const P7Canas: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.08, 0, 0, [[0, 1, 0, 0], [6.4, 1, 0, 0], [7.8, 1.15, 0, -30], [11.4, 1.15, 0, -30], [12.4, 1, 0, 0]]);
  const k = entre(t, 2.5, 9);
  const avanço = entre(t, 0.5, 6) * 90;
  const cx = 960, cy = 560;
  return (
    <>
      <Camera {...cam}>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#e7d9bb" />
        {Array.from({ length: 30 }, (_, i) => <line key={i} x1={-300} y1={i * 50} x2={W + 300} y2={i * 50 + 20} stroke="#cdb98f" strokeOpacity="0.25" strokeWidth="2" />)}
        <path d={`M-300 ${H - 40} Q${W / 2} ${H - 120} ${W + 300} ${H - 30}`} stroke="#7aa0b8" strokeWidth="40" fill="none" opacity="0.6" />
        {/* romanos: bloco grande */}
        {Array.from({ length: 8 * 14 }, (_, i) => {
          const r = Math.floor(i / 14), c = i % 14;
          const comprime = 1 - k * 0.25;
          return <rect key={i} x={cx - 14 * 22 * comprime / 2 + c * 22 * comprime} y={cy + 120 - avanço + r * 22 * comprime} width={16 * comprime} height={14} fill="#a3201c" />;
        })}
        {/* cartagineses: linha que vira arco e fecha o cerco */}
        {Array.from({ length: 56 }, (_, i) => {
          const p = i / 55;
          // começo: linha reta ao norte dos romanos
          const lx = cx - 520 + p * 1040, ly = cy - 60;
          // fim: arco em volta do bloco romano (centro abaixo), pontas descendo pelos flancos
          const fecha = entre(t, 7, 11);
          const ang = Math.PI * (1.12 + fecha * 0.18) - p * Math.PI * (1.24 + fecha * 0.36);
          const ax = cx + Math.cos(ang) * 420, ay = cy + 150 - Math.sin(ang) * 270;
          return <rect key={i} x={lx + (ax - lx) * k - 9} y={ly + (ay - ly) * k - 7} width="18" height="14" fill={i < 8 || i > 47 ? "#3e5a3a" : "#c9a227"} />;
        })}
        <text x={cx} y={cy + 300} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="38" fill="#7a1414" opacity={entre(t, 1, 1.5)}>ROMANOS</text>
        <text x={cx + 470} y={cy - 160} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="38" fill="#7a5a10" opacity={entre(t, 3, 3.5)}>CARTAGINESES</text>
      </Camera>
      <Hud titulo="216 a.C." linha="BATALHA DE CANAS" em={0.3} ate={11.4} />
      <Citacao texto="Roma, não." tag="NEM DEPOIS DE CANAS" em={15.2} ate={dur + 0.2} x={240} y={110} tam={80} />
      <Cartao em={2.6} ate={5.6} lado="esq" y={820} titulo="UM EXÉRCITO MUITO MAIOR" texto="E MESMO ASSIM FOI CERCADO" icone="⚔️" />
      <Flash em={6.0} cor="#a3201c" />
      <Contador rotulo="ROMANOS MORTOS EM UM DIA (ESTIMATIVA)" valor={50000} prefixo="≈" em={5.1} ate={11.4} contar={1.4} cor="#c4161c" />
      <Cartao em={8.7} ate={11.6} lado="esq" y={820} titulo="UMA DAS PIORES DERROTAS" texto="DA HISTÓRIA DE ROMA" icone="💀" />
      <Cartao em={11.8} ate={15.2} y={820} titulo="QUALQUER OUTRO POVO" texto="TERIA PEDIDO PAZ" icone="🏳️" />
      <Cartao em={16.1} ate={dur + 0.1} y={820} titulo="RECRUTA NOVOS EXÉRCITOS" texto="E AGUENTA ANOS DE GUERRA" icone="🛡️" />
    </>
  );
};

// ---------- 8. Cartago em chamas ----------
export const P8Cartago: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1.1, 1.0, 0, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p8" cores={["#140a0c", "#3a1a12", "#6a2a14"]} ate={820} />
        <Fumaca x={600} y={640} escala={1.4} semente="c1" /><Fumaca x={1300} y={620} escala={1.6} semente="c2" />
        <Casario x0={-60} x1={W + 60} base={820} semente="cart" cor="#4a3426" telhado="#2e1f18" janelasAcesas={0.65} />
        <Chamas x={500} y={720} larg={360} alt={140} semente="ca" /><Chamas x={1250} y={700} larg={420} alt={170} semente="cb" /><Chamas x={1750} y={730} larg={240} alt={110} semente="cc" />
        <path d={onda(840, 8, 0.01, t * 1.2)} fill="#1b2533" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={((random(`r${i}`) * W + t * 30) % W)} y1={880 + (i % 5) * 30} x2={((random(`r${i}`) * W + t * 30) % W) + 80} y2={880 + (i % 5) * 30} stroke="#e2541f" strokeOpacity="0.35" strokeWidth="4" />)}
        <Particulas n={90} cor="#ffb347" tam={3} vel={-80} vento={20} semente="fag" />
      </Camera>
      <Hud titulo="146 a.C." linha="CARTAGO É DESTRUÍDA" em={0.3} ate={dur} />
      <Cartao em={2.2} ate={5.8} y={800} titulo="DESTRUÍDA POR COMPLETO" texto="O FIM DA GRANDE RIVAL" icone="🔥" />
      <TextoPop texto="ROMA PODE PERDER BATALHAS..." em={6.0} ate={dur + 0.1} y={380} tam={88} rot={-3} />
      <TextoPop texto="...MAS QUASE NUNCA PERDE GUERRAS" em={8.0} ate={dur + 0.1} y={530} tam={92} rot={2} cor={OURO_} />
    </>
  );
};

// ---------- 9a. Uma potência construída sobre escravos ----------
export const P9aEscravos: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.05, -40, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p9a" cores={["#e7c48a", "#f3dfb7"]} ate={760} />
        <circle cx="1500" cy="260" r="90" fill="#fff1c6" />
        {[200, 800, 1400, 1950].map((x, i) => <Colina key={x} x={x} base={760} larg={800} alt={140 + i * 20} cor="#c79f6a" />)}
        <rect x={-300} y={750} width={W + 600} height={500} fill="#d4b383" />
        {Array.from({ length: 11 }, (_, i) => {
          const x = ((i * 190 + t * 38) % 2200) - 150;
          return (
            <g key={i}>
              <Figurante x={x} y={900} s={1.1} t={t * 0.7} fase={i} cor="#8c7a5c" />
              <rect x={x - 26} y={900 - 170} width="52" height="34" fill="#a8977a" transform={`rotate(-8 ${x} 750)`} />
            </g>
          );
        })}
        <Figurante x={1600} y={960} s={1.35} t={t} anda={false} tipo="soldado" lanca dir={-1} />
      </Camera>
      <TextoPop texto="MILHÕES." em={5.4} ate={dur + 0.1} y={560} tam={150} cor={OURO_} fundo="rgba(26,18,14,0.85)" />
      <Rotulo x={130} y={110} nome="MILHÕES DE ESCRAVOS" sub="A BASE DA RIQUEZA DE ROMA" em={1.2} ate={dur} tam={64} />
    </>
  );
};

// ---------- 9b. Espártaco ----------
export const P9bEspartaco: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.06, 30, 0, [[0, 1, 0, 0], [14.6, 1, 0, 0], [15.6, 1.15, -250, 0], [22, 1.15, -250, 0], [23, 1, 0, 0]]);
  const firme = entre(t, 9, 10);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p9b" cores={["#9cb3c4", "#e6ddc8"]} ate={700} />
        {/* muro curvo da arena/escola de gladiadores */}
        <path d="M-300 700 Q960 560 2220 700 L2220 820 L-300 820Z" fill="#b8956a" />
        {Array.from({ length: 22 }, (_, i) => {
          const x = -200 + i * 110, y = 650 - Math.sin((i / 21) * Math.PI) * 120;
          return <path key={i} d={`M${x} ${y + 150} L${x} ${y + 60} Q${x + 40} ${y + 20} ${x + 80} ${y + 60} L${x + 80} ${y + 150}Z`} fill="#6b4a2e" />;
        })}
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={random(`pub${i}`) * W} cy={560 + random(`puby${i}`) * 80 - Math.sin((random(`pub${i}`)) * Math.PI) * 100} r="12" fill="#3a2a22" opacity="0.8" />)}
        <rect x={-300} y={810} width={W + 600} height={500} fill="#e2c99a" />
        <Particulas n={50} cor="#d9bf8e" tam={4} vel={-15} vento={50} semente="areia" />
        <Busto id="espartaco" x={1280} y={640} s={1.3} semente={3} pose={{ sobrancelha: 6 * firme, cabeca: -2 * firme }} />
      </Camera>
      <Hud titulo="73 a.C." linha="A REVOLTA DE ESPÁRTACO" em={0.3} ate={10.5} />
      <Rotulo x={130} y={330} nome="ESPÁRTACO" sub="GLADIADOR QUE FUGIU DE CÁPUA" em={1.4} ate={10.5} tam={72} />
      <Contador rotulo="FUGITIVOS DE CÁPUA" valor={70} prefixo="≈" em={5.0} ate={8.8} />
      <Contador rotulo="REBELDES, POUCO TEMPO DEPOIS" valor={70000} prefixo="≈" em={9.0} ate={14.4} contar={1.4} />
      <TextoPop texto="VITÓRIA ATRÁS DE VITÓRIA" em={10.7} ate={14.6} x={600} y={560} tam={76} rot={-3} fundo="rgba(26,18,14,0.85)" />
      <Cartao em={19.2} ate={22.8} lado="esq" y={800} titulo="ESPÁRTACO MORRE EM BATALHA" texto="A REVOLTA É ESMAGADA" icone="⚔️" />
      <TextoPop texto="6.000 CRUCIFICADOS" em={23.0} ate={dur + 0.1} x={620} y={560} tam={96} cor="#e8473a" fundo="rgba(26,18,14,0.88)" />
      <Rotulo x={130} y={110} nome="ROMA ENVIA CRASSO" sub="UM DOS HOMENS MAIS RICOS DA CIDADE" em={15.4} ate={dur} tam={64} />
    </>
  );
};
