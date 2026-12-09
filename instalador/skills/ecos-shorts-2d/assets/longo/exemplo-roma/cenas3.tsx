// Lote 3 (planos 19 a 27): do Coliseu ao encerramento.
import { random, spring, useVideoConfig } from "remotion";
import {
  Cartao, TextoPop, Lista, Selo, Flash, useMovK, Ave, Busto, Camera, Casario, Ceu, Chamas, CidadeMapa, Citacao, Colina, Contador, FONTE, Figurante, Fumaca, H, Hud, MapaFundo,
  Nuvem, OURO, Particulas, Rotulo, SERIFA, Templo, Coluna, W, entre, onda, proj, useMov, useT,
} from "./kit16";
import { TERRA } from "./mapaBase";
import type { Cena } from "./cenas1";

const useMapaFoco = (lon: number, lat: number, z0: number, z1: number, dur: number) => {
  const t = useT();
  const [px, py] = proj(lon, lat);
  const k = entre(t, 0, dur);
  return { z: z0 + (z1 - z0) * k, x: W / 2 - px, y: H / 2 - py };
};

// ---------- 19. O Coliseu sendo erguido ----------
export const P19Coliseu: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.05, 0, -15);
  const andares = [0, 1, 2];
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p19" cores={["#7fa9c9", "#e6e2d6"]} ate={860} />
        <Nuvem x={300 + t * 10} y={150} /><Nuvem x={1500 - t * 8} y={120} s={0.8} />
        {andares.map((a) => Array.from({ length: 13 }, (_, i) => {
          const ordem = (a * 13 + i) / 39;
          const k = Math.min(1, Math.max(0, (t / 4.2 - ordem) * 5));
          if (k <= 0) return null;
          const x = 300 + i * 102, y = 840 - a * 170;
          return (
            <g key={`${a}-${i}`} transform={`translate(0 ${(1 - k) * 60})`} opacity={k}>
              <path d={`M${x} ${y} L${x} ${y - 170} L${x + 102} ${y - 170} L${x + 102} ${y} L${x + 86} ${y} L${x + 86} ${y - 90} Q${x + 51} ${y - 140} ${x + 16} ${y - 90} L${x + 16} ${y}Z`} fill={a === 2 ? "#d8c39a" : "#cdb48a"} />
              <rect x={x} y={y - 178} width="102" height="10" fill="#b89a6a" />
            </g>
          );
        }))}
        <rect x={-300} y={838} width={W + 600} height={400} fill="#cbb48a" />
        {Array.from({ length: 20 }, (_, i) => <Figurante key={i} x={((i * 120 + t * 30 * (i % 2 ? 1 : -1)) % 2200 + 2200) % 2200 - 150} y={960} s={0.75} t={t} fase={i} cor={["#a8553a", "#5a7a8a", "#c9b28a", "#7a5a8a"][i % 4]} dir={i % 2 ? 1 : -1} />)}
      </Camera>
      <Hud titulo="80 d.C." linha="TITO INAUGURA O COLISEU" em={0.2} ate={dur} />
      <Contador rotulo="DIAS DE JOGOS" valor={100} em={1.4} ate={3.6} contar={0.8} />
      <Contador rotulo="ESPECTADORES" valor={50000} prefixo="≈" em={3.7} ate={dur + 0.1} contar={1.0} />
    </>
  );
};

// ---------- 20. O império no auge (117 d.C.) ----------
const IMPERIO_117: [number, number][] = [
  [-5.5, 50], [-4.5, 55], [-1.5, 55.3], [1.6, 51.2], [6, 51.8], [7.5, 50], [8.8, 48.6], [10.5, 48.5], [13, 48.3], [16.5, 48.2], [19, 47.8], [21, 46.5],
  [22, 47.8], [25, 47.9], [27, 46], [28.5, 45.4], [29.8, 45.1], [29, 41.4], [32, 42.2], [37, 41.6], [41, 41.4], [44.5, 41.2], [46.5, 39], [47.6, 36],
  [48.6, 31], [47.8, 29.6], [45, 30.6], [38.5, 29.6], [36, 27.8], [34.4, 27.6], [33.4, 25.4], [32.6, 23.6], [31, 22.4], [29.5, 24.5], [28.5, 29],
  [25, 30.8], [20, 30.2], [15, 30.8], [11, 32.2], [8, 33.8], [5.5, 34.6], [2, 34.9], [-1, 34.5], [-5, 33.8], [-7, 34], [-9.6, 36.6], [-9.8, 39],
  [-9.4, 42.8], [-8, 44], [-2, 43.8], [-1.6, 46], [-4.8, 48], [-1.5, 49.8], [-5.5, 50],
];
const caminho = (pts: [number, number][]) => pts.map(([lo, la], i) => { const [x, y] = proj(lo, la); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join("") + "Z";
const Imperio: React.FC<{ revelar: number; cor?: string; corte?: number; afasta?: number; corLeste?: string; opOeste?: number; brilhoLeste?: number }> = ({ revelar, cor = "#a3201c", corte, afasta = 0, corLeste, opOeste = 1, brilhoLeste = 0 }) => {
  const [rx, ry] = proj(12.48, 41.9);
  const xCorte = corte !== undefined ? proj(corte, 40)[0] : 99999;
  return (
    <g>
      <defs>
        <clipPath id="terraClip"><path d={TERRA} /></clipPath>
        <clipPath id="revela"><circle cx={rx} cy={ry} r={revelar * 1600} /></clipPath>
        <clipPath id="oeste"><rect x={-2000} y={-2000} width={xCorte + 2000} height={6000} /></clipPath>
        <clipPath id="leste"><rect x={xCorte} y={-2000} width={6000} height={6000} /></clipPath>
      </defs>
      <g clipPath="url(#revela)">
        <g clipPath="url(#terraClip)">
          <g transform={`translate(${-afasta} 0)`} clipPath={corte !== undefined ? "url(#oeste)" : undefined} opacity={opOeste}>
            <path d={caminho(IMPERIO_117)} fill={cor} opacity="0.62" />
          </g>
          {corte !== undefined && (
            <g transform={`translate(${afasta} 0)`} clipPath="url(#leste)">
              <path d={caminho(IMPERIO_117)} fill={corLeste ?? cor} opacity={0.62 + brilhoLeste * 0.3} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
export const P20Imperio: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMapaFoco(16, 40, 1.0, 1.08, dur);
  return (
    <>
      <Camera {...cam}>
        <MapaFundo>
          <Imperio revelar={entre(t, 0.3, 6)} />
          <CidadeMapa lon={12.48} lat={41.9} nome="ROMA" em={0.2} lado={-1} tam={26} />
          <CidadeMapa lon={-1.5} lat={52.5} nome="BRITÂNIA" em={4.2} tam={26} />
          <CidadeMapa lon={-4} lat={40} nome="HISPÂNIA" em={3.0} tam={26} />
          <CidadeMapa lon={30.5} lat={27} nome="EGITO" em={4.6} tam={26} />
          <CidadeMapa lon={43.5} lat={33.5} nome="MESOPOTÂMIA" em={5.4} tam={26} lado={-1} />
        </MapaFundo>
      </Camera>
      <Hud titulo="117 d.C." linha="AUGE DO IMPÉRIO, SOB TRAJANO" em={0.3} ate={9.2} />
      <Contador rotulo="KM² SOB O CONTROLE DE ROMA (APROX.)" valor={5000000} prefixo="≈" em={2.4} ate={9.2} contar={2.2} />
      <Rotulo x={130} y={110} nome="PARECIA ETERNO" sub="MAS O TOPO TAMBÉM É ONDE COMEÇA A DESCIDA" em={9.6} ate={dur} tam={64} />
    </>
  );
};

// ---------- 21. A crise do século III ----------
export const P21Crise: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.06, 0, 0);
  return (
    <>
      <Camera {...cam}>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#1c1616" />
        {[260, 560, 1360, 1660].map((x) => <Coluna key={x} x={x} base={900} h={760} larg={90} cor="#6a5a50" />)}
        <rect x={-300} y={900} width={W + 600} height={400} fill="#2a2020" />
        {/* trono vazio */}
        <g transform="translate(960 900)">
          <rect x="-150" y="-420" width="300" height="420" rx="20" fill="#5a2a5a" />
          <rect x="-190" y="-200" width="380" height="60" rx="14" fill="#7a3a7a" />
          <rect x="-200" y="-150" width="40" height="150" fill="#d9a43a" /><rect x="160" y="-150" width="40" height="150" fill="#d9a43a" />
          <rect x="-150" y="-440" width="300" height="34" rx="14" fill="#d9a43a" />
        </g>
        {Array.from({ length: 22 }, (_, i) => {
          const queda = 1 + i * 0.6;
          const k = Math.max(0, t - queda);
          const y = -120 + Math.min(1040, k * k * 900);
          const x = 200 + random(`cr${i}`) * 1520;
          return k > 0 && (
            <g key={i} transform={`translate(${x} ${y}) rotate(${k * 120 * (i % 2 ? 1 : -1)})`} opacity={y > 900 ? 0.5 : 1}>
              {Array.from({ length: 9 }, (_, j) => <ellipse key={j} cx={Math.cos(Math.PI + (j / 8) * Math.PI) * 50} cy={Math.sin(Math.PI + (j / 8) * Math.PI) * 18} rx="16" ry="7" fill="#4f7a3a" />)}
            </g>
          );
        })}
        <Particulas n={40} cor="#8a7a5a" tam={3} vel={30} semente="po3" />
      </Camera>
      <Hud titulo="SÉCULO III" linha="O IMPÉRIO ENTRA EM CRISE" em={0.2} ate={7.5} />
      <Contador rotulo="IMPERADORES EM CERCA DE 50 ANOS" valor={20} prefixo="+" em={3.1} contar={4} />
      <Lista itens={[[7.8, "INFLAÇÃO"], [8.9, "PRAGAS"], [9.5, "INVASÕES"]]} ate={dur + 0.2} y={300} tam={72} />
      <Cartao em={11.4} ate={dur + 0.1} y={800} titulo="GRANDE DEMAIS" texto="PARA UM SÓ GOVERNANTE" icone="🗺️" />
    </>
  );
};

// ---------- 22. A divisão (395) ----------
export const P22Divisao: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMapaFoco(16, 40, 1.08, 1.12, dur);
  const k = entre(t, 0.8, 3);
  const [lx, ly0] = proj(19.5, 50), [, ly1] = proj(19.5, 28);
  return (
    <>
      <Camera {...cam}>
        <MapaFundo>
          <Imperio revelar={1} corte={19.5} afasta={k * 26} corLeste="#c9a227" />
          <line x1={lx} y1={ly0} x2={lx} y2={ly0 + (ly1 - ly0) * entre(t, 0.2, 1)} stroke="#2a1d10" strokeWidth="5" strokeDasharray="14 10" />
          <text x={proj(4, 45)[0]} y={proj(4, 45)[1]} fontFamily={FONTE} fontWeight={900} fontSize="56" fill="#7a1414" stroke="#f3e6c8" strokeWidth="8" paintOrder="stroke" opacity={k}>OCIDENTE</text>
          <text x={proj(26, 44)[0]} y={proj(26, 44)[1]} fontFamily={FONTE} fontWeight={900} fontSize="56" fill="#7a5a10" stroke="#f3e6c8" strokeWidth="8" paintOrder="stroke" opacity={k}>ORIENTE</text>
        </MapaFundo>
      </Camera>
      <Hud titulo="395" linha="O IMPÉRIO SE DIVIDE DE VEZ" em={0.2} ate={dur} />
    </>
  );
};

// ---------- 23. Os visigodos saqueiam Roma (410) ----------
export const P23Visigodos: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.05, -40, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p23" cores={["#0e0a12", "#2a1420", "#5a2414"]} ate={820} />
        <Fumaca x={800} y={640} escala={1.5} semente="v1" /><Fumaca x={1500} y={620} escala={1.4} semente="v2" />
        <Templo x={1200} base={760} larg={600} alt={260} colunas={8} cor="#6a5248" />
        <Casario x0={-60} x1={W + 60} base={860} semente="vis" cor="#4a3428" telhado="#2e1d16" janelasAcesas={0.6} />
        <Chamas x={700} y={760} larg={360} alt={150} semente="va" /><Chamas x={1500} y={770} larg={300} alt={130} semente="vb" />
        <rect x={-300} y={858} width={W + 600} height={400} fill="#1a1214" />
        {Array.from({ length: 16 }, (_, i) => <Figurante key={i} x={-200 + ((i * 130 + t * 85) % 2300)} y={990 + (i % 3) * 18} s={1.15} t={t} fase={i} tipo="sombra" lanca={i % 2 === 0} />)}
        <Particulas n={80} cor="#ffb347" tam={3} vel={-80} vento={20} semente="fag3" />
      </Camera>
      <Hud titulo="410" linha="OS VISIGODOS SAQUEIAM ROMA" em={0.2} ate={dur} />
      <Selo texto="800" sub="ANOS SEM UM SAQUE ASSIM" em={4.4} ate={dur + 0.1} x={1600} y={420} r={120} />
    </>
  );
};

// ---------- 24. Rômulo Augústulo (476) ----------
export const P24Romulo: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.06, 20, 0, [[0, 1, 0, 0], [3.6, 1, 0, 0], [4.6, 1.2, 0, 60], [7.4, 1.2, 0, 60], [8.4, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#241a22" />
        {[180, 600, 1320, 1740].map((x) => <Coluna key={x} x={x} base={900} h={760} larg={100} cor="#8a7a68" />)}
        <path d="M760 0 Q960 120 1160 0 L1160 900 L760 900Z" fill="#4a2a4a" />
        <rect x={-300} y={900} width={W + 600} height={400} fill="#2e2228" />
        <Busto id="romuloAugustulo" x={960} y={650} s={1.3} semente={11} pose={{ coroaQueda: entre(t, 4.0, 6.0), olhar: -0.3 * entre(t, 4, 5), sobrancelha: 8 * entre(t, 4, 5) }} />
      </Camera>
      <Hud titulo="476" linha="FIM DO IMPÉRIO ROMANO DO OCIDENTE" em={0.3} ate={7.6} />
      <Rotulo x={130} y={110} nome="RÔMULO AUGÚSTULO" sub="O ÚLTIMO IMPERADOR DO OCIDENTE" em={7.8} ate={11.6} tam={72} />
      <Rotulo x={130} y={110} nome="RÔMULO" sub="COMO O FUNDADOR" em={11.9} ate={dur} tam={72} />
      <Rotulo x={1380} y={110} nome="AUGUSTO" sub="COMO O PRIMEIRO IMPERADOR" em={13.4} ate={dur} tam={72} />
      <Cartao em={3.0} ate={7.4} y={800} titulo="ODOACRO" texto="CHEFE GERMÂNICO, DEPÕE UM ADOLESCENTE" icone="⚔️" />
      <TextoPop texto="UM GAROTO COM OS DOIS NOMES" em={18.0} ate={dur + 0.1} y={900} tam={80} fundo="rgba(26,18,14,0.88)" cor={OURO} />
    </>
  );
};

// ---------- 25a. Não houve batalha final ----------
export const P25aOriente: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMapaFoco(22, 39, 1.12, 1.3, dur);
  return (
    <>
      <Camera {...cam}>
        <MapaFundo>
          <Imperio revelar={1} corte={19.5} afasta={26} corLeste="#c9a227" opOeste={1 - entre(t, 0.5, 3) * 0.75} brilhoLeste={entre(t, 3, 5)} />
          <CidadeMapa lon={28.98} lat={41.01} nome="CONSTANTINOPLA" em={4.5} tam={30} />
        </MapaFundo>
      </Camera>
      <Rotulo x={130} y={110} nome="NÃO HOUVE BATALHA FINAL" sub="MUITA GENTE MAL PERCEBEU A DIFERENÇA" em={0.3} ate={dur} tam={64} />
      <Cartao em={6.0} ate={dur + 0.1} y={820} titulo="A METADE ORIENTAL" texto="CONTINUOU DE PÉ" icone="🏛️" />
    </>
  );
};

// ---------- 25b. Constantinopla ----------
const Cupula: React.FC<{ x: number; base: number; r: number; cor: string }> = ({ x, base, r, cor }) => (
  <g>
    <rect x={x - r} y={base - r * 0.9} width={r * 2} height={r * 0.9} fill="#d8c3a0" />
    <path d={`M${x - r} ${base - r * 0.9} A${r} ${r} 0 0 1 ${x + r} ${base - r * 0.9}Z`} fill={cor} />
  </g>
);
export const P25bConstantinopla: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.05, -50, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p25" cores={["#e9a86a", "#f3d7a6", "#cfe0e6"]} ate={760} />
        <circle cx="1500" cy="560" r="90" fill="#fde8bb" />
        <Casario x0={-60} x1={W + 60} base={760} semente="cst" cor="#e3cfa8" telhado="#b0603a" />
        <Cupula x={760} base={640} r={160} cor="#8aa0a8" />
        <Cupula x={560} base={680} r={80} cor="#8aa0a8" /><Cupula x={960} base={680} r={80} cor="#8aa0a8" />
        <rect x={-300} y={740} width={W + 600} height="60" fill="#b9a07a" />
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-200 + i * 80} y={710} width="40" height="30" fill="#b9a07a" />)}
        <path d={onda(800, 8, 0.01, t * 1.4)} fill="#3d6f8d" />
        {[0, 1, 2].map((i) => {
          const x = ((i * 700 + t * 40) % 2400) - 200, y = 880 + i * 50 + Math.sin(t * 1.5 + i) * 6;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + i * 0.2})`}>
              <path d="M-90 0 L90 0 L70 30 L-70 30Z" fill="#6b4426" />
              <rect x="-3" y="-120" width="6" height="120" fill="#4a2f1a" />
              <path d="M3 -115 L70 -20 L3 -20Z" fill="#efe6d2" />
            </g>
          );
        })}
        <path d={onda(1000, 12, 0.008, t * 1.8 + 2)} fill="#2f5a75" />
        {[0, 1, 2].map((i) => <Ave key={i} x={((t * 70 + i * 400) % 2200) - 100} y={300 + i * 50} bate={t * 8 + i} />)}
      </Camera>
      <Rotulo x={130} y={110} nome="CONSTANTINOPLA" sub="A METADE ORIENTAL CONTINUOU DE PÉ" em={0.3} ate={7.8} tam={72} />
      <Hud titulo="1453" linha="QUASE MIL ANOS DEPOIS, O FIM DO ORIENTE" em={8.0} ate={dur} />
      <Cartao em={3.6} ate={7.6} y={800} titulo="SE CHAMAVAM DE ROMANOS" texto="MESMO FALANDO GREGO" icone="🏛️" />
      <Contador rotulo="ANOS A MAIS QUE O OCIDENTE" valor={977} prefixo="+" em={6.2} ate={dur + 0.1} contar={1.4} />
    </>
  );
};

// ---------- 26. O legado (placa de papel) ----------
const Item: React.FC<{ em: number; y: number; icone: React.ReactNode; titulo: string; texto: string }> = ({ em, y, icone, titulo, texto }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const k = spring({ frame: (t - em) * fps, fps, config: { damping: 13 } });
  if (t < em) return null;
  return (
    <g transform={`translate(${(1 - k) * -40} ${y})`} opacity={k}>
      <g transform="translate(560 0)">{icone}</g>
      <text x="660" y="-6" fontFamily={FONTE} fontWeight={900} fontSize="64" fill="#2a1d10">{titulo}</text>
      <text x="662" y="40" fontFamily={SERIFA} fontStyle="italic" fontSize="38" fill="#7a5a2a">{texto}</text>
    </g>
  );
};
export const P26Legado: Cena = ({ dur }) => {
  const cam = useMovK(dur, 1, 1.04, 0, 0, [[0, 1, 0, 0], [5.5, 1, 0, 0], [6.5, 1.12, 0, 120], [10.6, 1.12, 0, 40], [11.6, 1.12, 0, 0], [14.6, 1.12, 0, 0], [15.6, 1.12, 0, -90], [19, 1.12, 0, -90], [20, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#3a2e24" />
        <rect x="440" y="120" width="1040" height="860" rx="18" fill="#efe2c2" />
        <rect x="470" y="150" width="980" height="800" rx="10" fill="none" stroke="#c9a96a" strokeWidth="4" />
        <text x="960" y="250" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="58" fill="#7a1414" letterSpacing="4">O LEGADO DE ROMA</text>
        <Item em={6.1} y={360} titulo="JULHO" texto="vem de Júlio César" icone={<g><rect x="-40" y="-50" width="80" height="80" rx="8" fill="#fff" stroke="#7a1414" strokeWidth="5" /><rect x="-40" y="-50" width="80" height="22" fill="#a3201c" /><text x="0" y="22" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="36" fill="#2a1d10">VII</text></g>} />
        <Item em={8.4} y={500} titulo="AGOSTO" texto="vem de Augusto" icone={<g><rect x="-40" y="-50" width="80" height="80" rx="8" fill="#fff" stroke="#7a1414" strokeWidth="5" /><rect x="-40" y="-50" width="80" height="22" fill="#a3201c" /><text x="0" y="22" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="34" fill="#2a1d10">VIII</text></g>} />
        <Item em={11.2} y={640} titulo="DIREITO" texto="leis com raízes no direito romano" icone={<g stroke="#7a5a2a" strokeWidth="6" fill="none"><line x1="0" y1="-50" x2="0" y2="30" /><line x1="-45" y1="-35" x2="45" y2="-35" /><path d="M-45 -35 L-60 0 L-30 0Z M45 -35 L30 0 L60 0Z" fill="#d9a43a" /><line x1="-25" y1="30" x2="25" y2="30" /></g>} />
        <Item em={15.2} y={780} titulo="LATIM → PORTUGUÊS" texto="a língua que você está ouvindo" icone={<g><rect x="-30" y="-55" width="60" height="90" rx="20" fill="#efe2c2" stroke="#7a5a2a" strokeWidth="5" /><line x1="-15" y1="-30" x2="15" y2="-30" stroke="#7a5a2a" strokeWidth="4" /><line x1="-15" y1="-12" x2="15" y2="-12" stroke="#7a5a2a" strokeWidth="4" /><line x1="-15" y1="6" x2="10" y2="6" stroke="#7a5a2a" strokeWidth="4" /></g>} />
      </Camera>
      <Rotulo x={130} y={110} nome="ROMA CAIU?" sub="TALVEZ NÃO TOTALMENTE" em={0.2} ate={5.8} tam={64} />
      <Selo texto="LATIM" sub="DOS SOLDADOS E COLONOS" em={19.0} ate={dur + 0.1} x={1690} y={800} r={130} />
    </>
  );
};

// ---------- 26b. Roma não desapareceu ----------
export const P26bForma: Cena = ({ dur }) => {
  const cam = useMov(dur, 1.08, 1.0, 0, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p26b" cores={["#3a2a4a", "#c9704a", "#f3c27a"]} ate={820} />
        <circle cx="960" cy="720" r="160" fill="#fde0a0" opacity="0.9" />
        {[260, 1660].map((x) => <Colina key={x} x={x} base={820} larg={1100} alt={160} cor="#5a3a3a" />)}
        <Templo x={960} base={800} larg={760} alt={320} colunas={8} cor="#c9a48a" />
        <rect x={-300} y={844} width={W + 600} height={400} fill="#4a3030" />
        <Particulas n={60} cor="#ffe0a0" tam={3} vel={-15} vento={10} semente="luz" />
      </Camera>
      <Citacao texto="Roma não desapareceu. Ela só mudou de forma." tag="E VOCÊ AINDA VIVE DENTRO DELA" em={0.2} ate={dur + 0.2} x={260} y={130} tam={64} vel={26} />
    </>
  );
};

// ---------- 27. Encerramento ----------
export const P27Final: Cena = ({ dur }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const cam = useMov(dur, 1, 1.06, 0, 0);
  const card = spring({ frame: (t - 0.3) * fps, fps, config: { damping: 14 } });
  const botao = (em: number, texto: string, cor: string) => {
    const k = spring({ frame: (t - em) * fps, fps, config: { damping: 11 } });
    return t < em ? null : (
      <div style={{ transform: `scale(${0.6 + 0.4 * k})`, opacity: k, background: cor, color: "#fff", fontFamily: FONTE, fontWeight: 900, fontSize: 44, padding: "16px 40px", borderRadius: 16, boxShadow: "0 10px 30px rgba(0,0,0,0.4)", letterSpacing: 1 }}>{texto}</div>
    );
  };
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p27" cores={["#2a2238", "#a85a3a", "#f0b870"]} ate={820} />
        <Templo x={960} base={800} larg={1100} alt={360} colunas={10} cor="#b99a7a" />
        <rect x={-300} y={844} width={W + 600} height={400} fill="#3a2828" />
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#120c10" opacity={0.5 * card} />
      </Camera>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", opacity: card, transform: `translateY(${(1 - card) * 30}px)` }}>
        <div style={{ fontFamily: FONTE, fontWeight: 800, fontSize: 34, color: OURO, letterSpacing: 10 }}>CANAL</div>
        <div style={{ fontFamily: FONTE, fontWeight: 900, fontSize: 150, color: "#fff8ea", lineHeight: 1, textShadow: "0 6px 0 rgba(0,0,0,0.3)" }}>ECOS DA HISTÓRIA</div>
        <div style={{ height: 4, width: 520, background: OURO, margin: "18px auto" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", justifyContent: "center", gap: 36 }}>
        {botao(5.0, "💬 QUAL CAPÍTULO PRIMEIRO?", "#2c3e66")}
        {botao(12.7, "👍 LIKE", "#3a3a3a")}
        {botao(13.4, "🔔 INSCREVA-SE", "#c4161c")}
      </div>
    </>
  );
};

