// Lote 1 (0 a 120,7 s): abertura, Barbarossa, petróleo, Caso Azul, a cidade, o nome, a ordem 227.
import { interpolate, random } from "remotion";
import {
  Aviao, BustoM, Barco, Bandeira, Camera, Cartao, Ceu, Chamas, CidadeL, Colina, Contador, Escombros, Explosao, Fabrica, Flash, Fumaca,
  H, Hud, Lista, MapaLeste, OURO, Particulas, Poco, Predio, Rotulo, Selo, Seta, Soldado, TextoPop, W, cl, entre, focoMapa, onda, useMovK, useT, FONTE, SERIFA, Area,
} from "./kitSt";

export type Cena = React.FC<{ dur: number }>;
const NEVE = "#eef3f6";
const CINZA_ALEMAO = "#4a4a52";

/** Rio Volga em primeiro plano, com reflexos andando. */
export const Volga: React.FC<{ t: number; y?: number; cor?: string; noite?: boolean }> = ({ t, y = 900, cor = "#4f7e98", noite }) => (
  <g>
    <path d={onda(y, 6, 0.01, t * 1.1, y + 400)} fill={noite ? "#1c2a38" : cor} />
    {Array.from({ length: 16 }, (_, i) => {
      const x = ((random(`vg${i}`) * W + t * 50) % (W + 400)) - 200;
      return <line key={i} x1={x} y1={y + 24 + (i % 5) * 18} x2={x + 80} y2={y + 24 + (i % 5) * 18} stroke="#cfe3ef" strokeOpacity={noite ? 0.15 : 0.4} strokeWidth="4" strokeLinecap="round" />;
    })}
  </g>
);
/** Silhueta da cidade industrial em ruínas, entre x0 e x1. */
export const CidadeRuina: React.FC<{ x0: number; x1: number; base: number; semente: string; ruina?: number; escala?: number }> = ({ x0, x1, base, semente, ruina = 1, escala = 1 }) => {
  const itens = [];
  let x = x0, i = 0;
  while (x < x1) {
    const r = random(`${semente}${i}`);
    const larg = (120 + r * 160) * escala, alt = (180 + random(`${semente}a${i}`) * 260) * escala;
    if (r < 0.18) itens.push(<Fabrica key={i} x={x} base={base} larg={larg * 1.8} alt={alt * 0.5} chamines={2} />), (x += larg * 1.8);
    else itens.push(<Predio key={i} x={x} base={base} larg={larg} alt={alt} ruina={random(`${semente}r${i}`) < ruina} semente={`${semente}${i}`} />), (x += larg + 8);
    i++;
  }
  return <g>{itens}</g>;
};

// ---------- A1. Abertura: a cidade às margens do Volga ----------
export const A1Abertura: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.08, -60, 0, [[0, 1, 0, 0], [9.6, 1, 0, 0], [10.6, 1.1, 120, 60]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="a1" cores={["#4a3d3a", "#a0644a", "#e2a46a"]} ate={820} />
        <circle cx="1500" cy="520" r="120" fill="#ffd9a0" opacity="0.5" />
        <Fumaca x={300} y={700} escala={1.6} semente="a1a" cor="#2c2624" />
        <Fumaca x={1200} y={680} escala={1.3} semente="a1b" cor="#2c2624" />
        <CidadeRuina x0={-200} x1={W + 200} base={830} semente="a1" />
        <Chamas x={420} y={830} larg={160} alt={110} semente="a1c" />
        <Chamas x={1380} y={830} larg={120} alt={90} semente="a1d" />
        <Escombros x0={600} x1={900} base={845} semente="a1e" />
        <Volga t={t} y={850} />
        <Explosao x={700} y={760} em={2.0} tam={140} />
        <Explosao x={1600} y={740} em={5.2} tam={110} />
        <Explosao x={250} y={780} em={7.6} tam={120} />
        {[0, 1, 2].map((i) => <Aviao key={i} x={-300 + ((t * 160 + i * 380) % 2600)} y={170 + i * 60} s={0.45 - i * 0.06} />)}
      </Camera>
      <Hud titulo="AGOSTO DE 1942" linha="STALINGRADO · RIO VOLGA" em={0.3} ate={9.6} />
      <Lista itens={[[10.4, "FÁBRICAS"], [11.4, "PORÕES"], [12.2, "ESCADAS"], [12.9, "COZINHAS"]]} ate={dur + 0.2} x={130} y={300} tam={76} />
    </>
  );
};

// ---------- A2. Prédio em corte: um andar, um cômodo ----------
export const PredioCorte: React.FC<{ t: number; x: number; base: number }> = ({ t, x, base }) => {
  const andar = 150, larg = 900;
  return (
    <g>
      <path d={`M${x} ${base} L${x} ${base - andar * 4 + 30} L${x + 180} ${base - andar * 4 - 40} L${x + 420} ${base - andar * 4 + 10} L${x + 640} ${base - andar * 4 - 60} L${x + larg} ${base - andar * 4} L${x + larg} ${base}Z`} fill="#8c8478" />
      {[0, 1, 2, 3].map((a) => (
        <g key={a}>
          <rect x={x + 30} y={base - (a + 1) * andar + 26} width={larg - 60} height={andar - 40} fill={a % 2 ? "#4a3f37" : "#3e352f"} />
          <rect x={x + 30} y={base - (a + 1) * andar + 14} width={larg - 60} height={14} fill="#6e675d" />
          {[0.3, 0.62].map((k) => <rect key={k} x={x + larg * k} y={base - (a + 1) * andar + 26} width="18" height={andar - 40} fill="#6e675d" />)}
        </g>
      ))}
      <Escombros x0={x + 60} x1={x + 300} base={base - andar + 0} alt={26} semente="pc1" />
      {/* alemães em cima, soviéticos embaixo */}
      {[0, 1].map((i) => <Soldado key={`a${i}`} x={x + 420 + i * 70} y={base - andar * 2 - 14} s={0.6} t={t} tipo="alemao" pose="mira" dir={-1} fase={i} />)}
      {[0, 1].map((i) => <Soldado key={`s${i}`} x={x + 330 + i * 80} y={base - andar - 14} s={0.6} t={t} tipo="sovietico" pose="mira" fase={i} />)}
      <Soldado x={x + 780} y={base - andar * 3 - 14} s={0.6} t={t} tipo="sovietico" pose="mira" dir={-1} />
      <Soldado x={x + 120} y={base - andar * 3 - 14} s={0.6} t={t} tipo="alemao" pose="parado" />
      {[0, 1, 2].map((i) => {
        const k = ((t * 1.5 + i * 0.33) % 1);
        return <circle key={i} cx={x + 470 - k * 120} cy={base - andar * 2 - 104} r="4" fill="#ffd66b" opacity={1 - k} />;
      })}
    </g>
  );
};
export const A2Comodo: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.04, 0, 0, [[0, 1, 0, 0], [2.6, 1, 0, 0], [3.4, 1.7, -60, 110], [5.0, 1.7, -60, 110], [5.8, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="a2" cores={["#6a5a52", "#c58a5c"]} ate={1000} />
        <Fumaca x={1600} y={600} escala={1.2} semente="a2" cor="#2c2624" />
        <Predio x={-80} base={960} larg={300} alt={520} ruina semente="a2b" />
        <Predio x={1520} base={960} larg={360} alt={480} ruina semente="a2c" />
        <PredioCorte t={t} x={510} base={960} />
        <rect x={-300} y={950} width={W + 600} height={400} fill="#5a534a" />
      </Camera>
      <TextoPop texto="UM ÚNICO CÔMODO" em={2.9} ate={5.4} y={150} tam={110} fundo="rgba(26,18,14,0.85)" cor={OURO} />
      <Selo texto="5" sub="MESES DE LUTA" em={5.4} ate={dur + 0.2} x={1640} y={250} r={130} />
      <Flash em={5.4} />
    </>
  );
};

// ---------- A3. O exército mais temido... se rende ----------
export const A3Rende: Cena = ({ dur }) => {
  const t = useT();
  const sobe = entre(t, 5.0, 6.0);
  const cam = useMovK(dur, 1.06, 1.0, 0, 0, [[0, 1, 0, 0], [4.8, 1, 0, 0], [5.6, 1.12, 0, 60]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="a3" cores={["#5d6670", "#b9c0c4", "#dfe3e4"]} ate={900} />
        <CidadeRuina x0={-200} x1={W + 200} base={800} semente="a3" escala={0.9} />
        <rect x={-300} y={790} width={W + 600} height={500} fill={NEVE} />
        <Escombros x0={200} x1={560} base={830} semente="a3e" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Soldado key={i} x={420 + i * 190} y={1000 + (i % 2) * 30} s={1.15} t={t} tipo="alemao" pose={t > 4.9 + i * 0.12 ? "rende" : "frio"} fase={i * 1.3} dir={-1} />
        ))}
        <g transform={`translate(0 ${(1 - sobe) * 260})`} opacity={sobe}>
          <Bandeira x={1560} y={940} cor="#f4f4ef" t={t} alt={330} larg={160} />
        </g>
        <Particulas n={90} cor="#fff" tam={4} vel={70} vento={-30} semente="a3n" />
      </Camera>
      <TextoPop texto="O EXÉRCITO MAIS TEMIDO DO MUNDO" em={1.0} ate={4.6} y={170} tam={78} fundo="rgba(26,18,14,0.85)" />
      <TextoPop texto="SE RENDE." em={5.6} ate={dur + 0.2} y={200} tam={170} cor="#fff8ea" rot={-3} />
      <Flash em={5.6} />
    </>
  );
};

// ---------- A4. Título ----------
export const A4Titulo: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.08, 0, 0, [[0, 1, 0, 0]]);
  const k1 = entre(t, 1.2, 1.9), k2 = entre(t, 2.7, 3.3);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="a4" cores={["#1d1416", "#5a2a1e", "#b0482a"]} ate={900} />
        <Fumaca x={500} y={760} escala={1.8} semente="a4a" cor="#1a1312" />
        <Fumaca x={1400} y={760} escala={1.6} semente="a4b" cor="#1a1312" />
        <CidadeRuina x0={-200} x1={W + 200} base={880} semente="a4" />
        <Chamas x={300} y={880} larg={200} alt={140} semente="a4c" />
        <Chamas x={980} y={880} larg={260} alt={160} semente="a4d" />
        <Chamas x={1650} y={880} larg={200} alt={130} semente="a4e" />
        <rect x={-300} y={870} width={W + 600} height={400} fill="#1d1416" />
        <Particulas n={60} cor="#ffb347" tam={3} vel={-50} vento={20} semente="a4f" />
      </Camera>
      <div style={{ position: "absolute", width: W, top: 300, textAlign: "center", fontFamily: FONTE }}>
        <div style={{ fontWeight: 900, fontSize: 210, color: "#fff8ea", letterSpacing: 10 * k1, opacity: k1, transform: `scale(${1.3 - 0.3 * k1})`, textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 0 40px rgba(0,0,0,0.6)" }}>STALINGRADO</div>
        <div style={{ height: 5, width: 900 * k2, margin: "6px auto 14px", background: OURO }} />
        <div style={{ fontFamily: SERIFA, fontStyle: "italic", fontWeight: 600, fontSize: 72, color: OURO, opacity: k2, textShadow: "0 3px 12px rgba(0,0,0,0.7)" }}>a batalha que quebrou Hitler</div>
      </div>
    </>
  );
};

// ---------- A5. Mapa: Operação Barbarossa e o inverno ----------
export const A5Barbarossa: Cena = ({ dur }) => {
  const t = useT();
  const a = focoMapa(30, 53, 1.0), b = focoMapa(36, 55, 1.7);
  const k = entre(t, 9.0, 13.0);
  const neve = entre(t, 12.6, 14.5);
  const pr = (d: number) => entre(t, 3.0 + d, 11.0 + d) * (1 - 0.0);
  return (
    <>
      <Camera z={a.z + (b.z - a.z) * k} x={a.x + (b.x - a.x) * k} y={a.y + (b.y - a.y) * k}>
        <MapaLeste>
          <Seta pontos={[[21, 55], [25, 56.5], [28.5, 58], [30.0, 59.6]]} progresso={pr(0.4) * 0.97} cor={CINZA_ALEMAO} />
          <Seta pontos={[[23.5, 52.5], [27.5, 53.9], [32, 54.8], [35.5, 55.3], [36.8, 55.6]]} progresso={pr(0) * 0.94} cor={CINZA_ALEMAO} larg={32} />
          <Seta pontos={[[23.5, 50.5], [27, 50.3], [30.5, 50.45], [34, 48.5], [37.5, 47.6]]} progresso={pr(0.8)} cor={CINZA_ALEMAO} />
          <CidadeL lon={13.4} lat={52.5} nome="Berlim" em={0.5} />
          <CidadeL lon={30.3} lat={59.9} nome="Leningrado" em={6} />
          <CidadeL lon={30.5} lat={50.45} nome="Kiev" em={7} lado={-1} />
          <CidadeL lon={37.6} lat={55.75} nome="MOSCOU" em={9.2} tam={40} destaque={t > 9.2} />
        </MapaLeste>
        <rect x={-2000} y={-2000} width={6000} height={6000} fill="#dfeaf2" opacity={neve * 0.35} />
      </Camera>
      <svg width={W} height={H} style={{ position: "absolute", opacity: neve }}><Particulas n={140} cor="#fff" tam={4} vel={90} vento={-40} semente="a5n" /></svg>
      <Hud titulo="JUNHO DE 1941" linha="OPERAÇÃO BARBAROSSA" em={0.3} ate={8.8} />
      <Contador rotulo="SOLDADOS DO EIXO" valor={3000000} prefixo="+" em={4.8} ate={8.8} contar={1.4} />
      <Rotulo x={130} y={110} nome="AS PORTAS DE MOSCOU" sub="DEZEMBRO DE 1941" em={9.4} ate={12.4} tam={60} />
      <TextoPop texto="❄️ O INVERNO CHEGA ANTES" em={13.6} ate={15.8} y={200} tam={86} fundo="rgba(26,40,70,0.88)" />
      <TextoPop texto="A OFENSIVA TRAVA" em={16.0} ate={dur + 0.2} y={200} tam={110} fundo="rgba(26,18,14,0.88)" cor={OURO} />
    </>
  );
};

// ---------- A6. Hitler muda de alvo ----------
export const A6Petroleo: Cena = ({ dur }) => {
  const cam = useMovK(dur, 1.0, 1.06, -30, 0, [[0, 1, 0, 0], [4.2, 1, 0, 0], [4.9, 1.12, -120, 40]]);
  return (
    <>
      <Camera {...cam}>
        <g opacity="0.55" transform="translate(-200 0)"><MapaLeste terra="#a08a68" mar="#24384a" /></g>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#1a1412" opacity="0.45" />
        <BustoM id="hitler" x={1380} y={640} s={1.3} pose={{ sobrancelha: 4, olhar: -0.6 }} semente={1} />
      </Camera>
      <Rotulo x={130} y={110} nome="ADOLF HITLER" sub="1942 · O NOVO PLANO" em={0.3} ate={3.6} tam={66} />
      <TextoPop texto="NÃO SÓ A CAPITAL..." em={3.0} ate={4.6} x={560} y={430} tam={84} fundo="rgba(26,18,14,0.85)" />
      <Cartao em={4.5} ate={dur + 0.2} titulo="PETRÓLEO" texto="O VERDADEIRO ALVO" icone="🛢️" lado="esq" y={420} />
    </>
  );
};

// ---------- A7. Os poços do Cáucaso ----------
export const A7Caucaso: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.1, -160, 0, [[0, 1, 0, 0], [6.4, 1, 0, 0], [7.0, 1.08, 0, 30]]);
  const escurece = entre(t, 6.4, 7.6) * (1 - entre(t, 8.0, 9.0));
  return (
    <>
      <Camera {...cam}>
        <Ceu id="a7" cores={["#6f8aa6", "#e9c99a", "#f2a96a"]} ate={820} />
        {[[200, 520, 700], [700, 420, 900], [1250, 470, 800], [1750, 540, 700]].map(([x, alt, larg], i) => (
          <g key={i}>
            <path d={`M${x - larg / 2} 820 L${x} ${820 - alt} L${x + larg / 2} 820Z`} fill={i % 2 ? "#7d7a8e" : "#8f8ca0"} />
            <path d={`M${x - 70} ${820 - alt + 90} L${x} ${820 - alt} L${x + 70} ${820 - alt + 90} L${x + 30} ${820 - alt + 70} L${x} ${820 - alt + 100} L${x - 30} ${820 - alt + 70}Z`} fill="#f4f4f0" />
          </g>
        ))}
        <rect x={-400} y={800} width={W + 800} height={500} fill="#8a7448" />
        {[180, 420, 700, 960, 1240, 1520, 1800, 2050].map((x, i) => <Poco key={x} x={x} base={980 + (i % 2) * 40} s={0.9 + (i % 3) * 0.12} />)}
        {[420, 1240, 1800].map((x, i) => {
          const k = ((t * 0.8 + i * 0.4) % 1);
          return <circle key={x} cx={x} cy={980 - 240 - k * 60} r={10 + k * 16} fill="#1b1b1b" opacity={0.7 * (1 - k)} />;
        })}
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#000" opacity={escurece * 0.55} />
      </Camera>
      <Rotulo x={130} y={110} nome="CÁUCASO" sub="OS POÇOS DO SUL" em={0.4} ate={4.6} tam={70} />
      <Cartao em={2.2} ate={6.2} titulo="A MAIOR PARTE" texto="DO COMBUSTÍVEL DA GUERRA SOVIÉTICA" icone="⛽" />
      <TextoPop texto="SEM ELE, A URSS SUFOCA" em={6.6} ate={8.0} y={430} tam={96} cor="#ffb0a0" />
      <Cartao em={8.2} ate={dur + 0.2} titulo="COM ELE..." texto="A ALEMANHA LUTARIA POR ANOS" icone="⚙️" lado="esq" />
    </>
  );
};

// ---------- A8. Caso Azul: o caminho passa por Stalingrado ----------
export const A8CasoAzul: Cena = ({ dur }) => {
  const t = useT();
  const a = focoMapa(40, 48, 1.4), b = focoMapa(44.5, 48.7, 2.6);
  const k = entre(t, 6.4, 9.0);
  return (
    <>
      <Camera z={a.z + (b.z - a.z) * k} x={a.x + (b.x - a.x) * k} y={a.y + (b.y - a.y) * k}>
        <MapaLeste>
          <Area pontos={[[31, 52], [36.6, 51.2], [37.5, 49.6], [38.2, 47.2], [33, 46.5]]} cor={CINZA_ALEMAO} op={0.3} k={entre(t, 0.2, 1.0)} />
          <Seta pontos={[[37.5, 48.5], [39.7, 47.3], [40.6, 45.3], [43.0, 44.0], [45.4, 43.4]]} progresso={entre(t, 1.2, 5.0)} cor={CINZA_ALEMAO} larg={20} />
          <Seta pontos={[[37.5, 50.0], [40.2, 49.6], [42.6, 49.0], [44.1, 48.75]]} progresso={entre(t, 2.6, 7.0)} cor={CINZA_ALEMAO} larg={20} />
          <CidadeL lon={45.7} lat={43.3} nome="Grozny" em={4.5} tam={24} />
          <CidadeL lon={39.7} lat={47.2} nome="Rostov" em={2.0} lado={-1} tam={24} />
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" em={7.2} tam={28} destaque={t > 8.6} />
        </MapaLeste>
      </Camera>
      <Hud titulo="1942" linha="O PLANO: CASO AZUL" em={0.3} ate={6.2} />
      <Cartao em={1.8} ate={5.8} titulo="DUAS FRENTES" texto="CÁUCASO E RIO VOLGA" icone="🧭" />
      <TextoPop texto="STALINGRADO" em={8.7} ate={dur + 0.2} y={210} tam={150} cor="#fff8ea" />
      <Cartao em={9.8} ate={dur + 0.2} titulo="A CIDADE DE STÁLIN" texto="UM NOME QUASE PROVOCATIVO" icone="★" />
    </>
  );
};

// ---------- A9. A cidade comprida, as fábricas e a estrada do Volga ----------
export const A9Cidade: Cena = ({ dur }) => {
  const t = useT();
  const pan = interpolate(t, [0, dur], [0, -1500], { ...cl });
  const corte = entre(t, 12.0, 12.6);
  return (
    <>
      <Camera z={1} x={pan} y={0}>
        <Ceu id="a9" cores={["#8fb0c8", "#e8dcc0"]} ate={760} />
        <rect x={-400} y={-400} width={W * 3} height={1200} fill="url(#a9)" />
        {[0, 1, 2].map((i) => <Fumaca key={i} x={600 + i * 900} y={500} escala={1.1} semente={`a9f${i}`} cor="#6a6460" />)}
        <g>
          {Array.from({ length: 9 }, (_, i) => i % 3 === 1
            ? <Fabrica key={i} x={i * 400 - 100} base={760} larg={360} alt={170} />
            : <Predio key={i} x={i * 400 - 100} base={760} larg={330} alt={200 + (i % 4) * 50} semente={`a9${i}`} acesas={0} />)}
        </g>
        <rect x={-400} y={750} width={W * 3} height={60} fill="#9a8a6c" />
        <path d={onda(800, 5, 0.01, t, 1400)} fill="#4f7e98" transform="scale(2.2 1)" />
        {[0, 1, 2, 3].map((i) => {
          const x = 300 + i * 850 + t * 40;
          return (
            <g key={i} transform={`translate(${x} ${905 + (i % 2) * 70})`}>
              <path d="M-140 0 L140 0 L120 34 L-120 34Z" fill="#4a3424" />
              {i % 3 === 0 && [-80, -30, 20, 70].map((bx) => <rect key={bx} x={bx} y="-40" width="36" height="40" rx="6" fill="#2b2b28" />)}
              {i % 3 === 1 && <path d="M-110 0 Q0 -70 110 0Z" fill="#d9b85a" />}
              {i % 3 === 2 && <Barco x={0} y={-6} s={1.5} t={t} n={6} />}
            </g>
          );
        })}
        <g opacity={corte}>
          <line x1={2050} y1={780} x2={2350} y2={1080} stroke="#b8202a" strokeWidth="26" strokeLinecap="round" />
          <line x1={2350} y1={780} x2={2050} y2={1080} stroke="#b8202a" strokeWidth="26" strokeLinecap="round" />
        </g>
      </Camera>
      <Rotulo x={130} y={110} nome="STALINGRADO" sub="DEZENAS DE KM AO LONGO DO VOLGA" em={0.4} ate={3.6} tam={70} />
      <Lista itens={[[4.0, "🚜 TRATORES"], [5.5, "🔫 ARMAS"], [6.4, "⚙️ AÇO"]]} ate={7.4} x={130} y={140} tam={70} />
      <Cartao em={7.6} ate={11.8} titulo="O VOLGA É UMA ESTRADA" texto="PETRÓLEO · GRÃOS · SOLDADOS" icone="🚢" lado="esq" y={120} larg={640} />
      <TextoPop texto="TOMAR A CIDADE = CORTAR A ESTRADA" em={12.0} ate={dur + 0.2} y={200} tam={84} fundo="rgba(120,20,20,0.9)" />
    </>
  );
};

// ---------- A10. O peso de um nome (Hitler x Stálin) ----------
export const A10Nome: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.03, 0, 0, [[0, 1, 0, 0], [5.0, 1, 0, 0], [5.8, 1.16, 300, 40], [9.0, 1.16, 300, 40], [9.8, 1.16, -300, 40]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W / 2 + 400} height={H + 800} fill="#3a3c40" />
        <rect x={W / 2} y={-400} width={W / 2 + 400} height={H + 800} fill="#5a1d1c" />
        <path d={`M${W / 2 - 30} -400 L${W / 2 + 30} -400 L${W / 2 + 10} ${H + 400} L${W / 2 - 50} ${H + 400}Z`} fill="#1a1412" />
        <BustoM id="hitler" x={520} y={660} s={1.15} pose={{ sorriso: t > 5.3 && t < 9.3 ? 0.5 : 0, olhar: 0.6 }} semente={2} />
        <BustoM id="stalin" x={1400} y={660} s={1.15} pose={{ sobrancelha: t > 9.6 ? 8 : 0, olhar: -0.6 }} semente={4} />
      </Camera>
      <TextoPop texto="SÓ MAIS UM OBJETIVO..." em={0.6} ate={3.4} y={130} tam={84} fundo="rgba(26,18,14,0.85)" />
      <TextoPop texto="MAS O NOME PESAVA" em={3.6} ate={5.2} y={130} tam={100} cor={OURO} />
      <Cartao em={5.9} ate={9.2} titulo="HUMILHAR O INIMIGO" texto="TOMAR A CIDADE DE STÁLIN" icone="🎯" lado="dir" y={880} />
      <Cartao em={9.9} ate={dur + 0.2} titulo="PERDÊ-LA? IMPENSÁVEL" texto="A CIDADE COM O SEU NOME" icone="★" lado="esq" y={880} />
    </>
  );
};

// ---------- A11. Ordem nº 227: nem um passo atrás ----------
const Documento: React.FC<{ t: number }> = ({ t }) => {
  const k = entre(t, 1.6, 2.4), carimbo = entre(t, 3.0, 3.25);
  return (
    <g transform={`translate(${1320 + (1 - k) * 700} 520) rotate(${4 - k * 2})`}>
      <rect x="-300" y="-380" width="600" height="760" fill="#000" opacity="0.25" transform="translate(14 18)" />
      <rect x="-300" y="-380" width="600" height="760" fill="#efe6cf" />
      <text x="0" y="-290" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="58" fill="#2a1d10">ORDEM Nº 227</text>
      <text x="0" y="-235" textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize="28" fill="#6a5a48">28 DE JULHO DE 1942</text>
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x="-240" y={-170 + i * 38} width={i % 4 === 3 ? 300 : 480} height="12" rx="6" fill="#b9ad94" />)}
      <g opacity={carimbo} transform={`translate(110 250) rotate(-14) scale(${1.6 - 0.6 * carimbo})`}>
        <rect x="-170" y="-58" width="340" height="116" rx="12" fill="none" stroke="#b8202a" strokeWidth="10" />
        <text x="0" y="22" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="62" fill="#b8202a">STÁLIN</text>
      </g>
    </g>
  );
};
export const A11Ordem227: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.05, 0, 0, [[0, 1, 0, 0], [6.4, 1, 0, 0], [6.9, 1.12, 260, 20]]);
  return (
    <>
      <Camera {...cam} tremor={interpolate(t, [6.8, 7.0, 7.8], [0, 14, 0], cl)}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#4a2a24" />
        <rect x={-400} y={780} width={W + 800} height={500} fill="#3a2019" />
        <circle cx="520" cy="420" r="420" fill="#ffd9a0" opacity="0.08" />
        <BustoM id="stalin" x={520} y={640} s={1.3} pose={{ sobrancelha: t > 6.8 ? 10 : 2, olhar: 0.5 }} semente={3} />
        <Documento t={t} />
      </Camera>
      <Hud titulo="JULHO DE 1942" linha="STÁLIN ASSINA" em={0.4} ate={5.6} />
      <TextoPop texto="NEM UM PASSO ATRÁS!" em={6.8} ate={dur + 0.2} x={700} y={160} tam={130} fundo="rgba(140,20,20,0.92)" />
      <Flash em={6.8} cor="#b8202a" />
      <Cartao em={8.9} ate={dur + 0.2} titulo="RECUAR SEM ORDEM" texto="= TRAIÇÃO" icone="⚠️" lado="esq" y={780} />
    </>
  );
};
