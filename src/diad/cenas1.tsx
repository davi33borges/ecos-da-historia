// Lote 1 do Dia D (0 a 220,7 s): Rommel, a Muralha do Atlântico, Fortitude, a tempestade e a decisão.
import { interpolate, random } from "remotion";
import {
  Aspargo, Balao, BustoD, BustoM, Bunker, Camera, Cartao, Ceu, Citacao, Contador, Explosao, Flash, Fumaca, H, Higgins, Hud, Lista, Mar,
  Navio, Nuvem, OURO, Ourico, Particulas, Rotulo, Selo, Soldado, TanqueInflavel, TextoPop, Tropa, W, cl, criaMapa, entre, useMovK, useT, FONTE, SERIFA, COR,
} from "./kitD";
import { TERRA as T_EU, proj as P_EU } from "./mapaEuropa";
import { TERRA as T_CA, proj as P_CA } from "./mapaCanal";

export type Cena = React.FC<{ dur: number }>;
export const EU = criaMapa(T_EU, P_EU);
export const CA = criaMapa(T_CA, P_CA);
const CINZA = "#4a4a52", VERMELHO = "#b8202a", ALIADO = "#3f6e3a";

/** Praia da Normandia vista do alto da duna (mar ao fundo). */
export const PraiaFundo: React.FC<{ t: number; ceu?: string[]; mar?: number; obst?: number; forte?: number; id: string }> = ({ t, ceu = ["#9aa6ae", "#e3d6bd"], mar = 620, obst = 1, forte = 0, id }) => (
  <g>
    <Ceu id={id} cores={ceu} ate={mar + 40} />
    <Nuvem x={300 + t * 14} y={170} s={1.3} op={0.8} cor="#eef0ee" /><Nuvem x={1400 - t * 9} y={110} s={0.9} op={0.7} cor="#eef0ee" />
    <Mar y={mar} t={t} forte={forte} />
    <path d={`M-400 ${mar + 170} Q600 ${mar + 120} 2400 ${mar + 160} L2400 1400 L-400 1400Z`} fill={COR.areia} />
    <path d={`M-400 ${mar + 170} Q600 ${mar + 120} 2400 ${mar + 160} L2400 ${mar + 190} Q600 ${mar + 150} -400 ${mar + 200}Z`} fill={COR.areiaSombra} />
    {Array.from({ length: 9 }, (_, i) => {
      const k = Math.min(1, Math.max(0, obst * 9 - i));
      return <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>{i % 3 === 2 ? <Aspargo x={80 + i * 220} y={mar + 260 + (i % 2) * 40} mina /> : <Ourico x={80 + i * 220} y={mar + 260 + (i % 2) * 40} s={0.9} />}</g>;
    })}
  </g>
);

// ---------- D1. Abril de 1944: Rommel olha o mar ----------
export const D1Rommel: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.05, 0, 0, [[0, 1, 0, 0], [17.4, 1, 0, 0], [20.5, 1.18, -300, 120]]);
  return (
    <>
      <Camera {...cam}>
        <PraiaFundo t={t} id="d1" />
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(${-100 + ((t * 70 + i * 600) % 2300)} ${220 + i * 50})`} d={`M-20 ${Math.sin(t * 8 + i) * 6} Q-10 -8 0 0 Q10 -8 20 ${Math.sin(t * 8 + i) * 6}`} stroke="#2b2b30" strokeWidth="5" fill="none" />)}
        <g opacity={1 - entre(t, 17.2, 18.4)}><BustoD id="rommel" x={1420} y={700} s={1.2} pose={{ olhar: -0.7 }} semente={1} /></g>
      </Camera>
      <Hud titulo="ABRIL DE 1944" linha="COSTA DA NORMANDIA, FRANÇA" em={0.3} ate={8.6} />
      <Rotulo x={130} y={760} nome="ERWIN ROMMEL" sub="MARECHAL · DEFESA DA COSTA" em={4.6} ate={8.8} tam={60} />
      <Citacao texto="As primeiras 24 horas da invasão vão decidir tudo." tag="ROMMEL, SEGUNDO SEU AJUDANTE" em={9.0} ate={16.3} x={160} y={150} tam={60} />
      <TextoPop texto="O DIA MAIS LONGO" em={16.4} ate={dur + 0.2} y={250} tam={150} cor="#fff8ea" />
    </>
  );
};

// ---------- D2. Mas ele estava em casa ----------
const Bolo: React.FC<{ t: number }> = ({ t }) => (
  <g transform="translate(1300 780)">
    <ellipse cx="0" cy="40" rx="260" ry="40" fill="#6a4a30" />
    <rect x="-150" y="-70" width="300" height="110" rx="14" fill="#f3e6d2" />
    <rect x="-150" y="-70" width="300" height="26" rx="12" fill="#e8b4b0" />
    {[-90, -30, 30, 90].map((x, i) => <g key={x}><rect x={x - 6} y="-130" width="12" height="60" fill="#d8c4f0" /><path d={`M${x} -132 Q${x - 10 + Math.sin(t * 9 + i) * 3} -150 ${x} -168 Q${x + 10} -150 ${x} -132Z`} fill="#ffb347" /></g>)}
  </g>
);
export const D2Casa: Cena = ({ dur }) => {
  const t = useT();
  const casa = entre(t, 6.9, 7.6);
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0], [7.0, 1, 0, 0], [7.8, 1.08, 120, 0]]);
  return (
    <>
      <Camera {...cam}>
        <g opacity={1 - casa}>
          <PraiaFundo t={t} id="d2" />
          <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#000" opacity={0.15} />
        </g>
        <g opacity={casa}>
          <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#e2cfa8" />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + i * 180} y={-400} width="8" height={H + 800} fill="#d4bd92" />)}
          <rect x={-400} y={820} width={W + 800} height={400} fill="#8a6a48" />
          <rect x={980} y={180} width={300} height={360} fill="#9fb8c8" stroke="#6a4a30" strokeWidth="16" />
          <path d="M1130 180 L1130 540 M980 360 L1280 360" stroke="#6a4a30" strokeWidth="10" />
          <Bolo t={t} />
          <BustoD id="rommel" x={560} y={700} s={1.2} pose={{ sorriso: 0.6, olhar: 0.6 }} extra={{ cobertura: "nenhuma" }} semente={2} />
        </g>
      </Camera>
      <TextoPop texto="ELE ESTAVA CERTO..." em={0.2} ate={1.6} y={220} tam={96} fundo="rgba(26,18,14,0.85)" />
      <TextoPop texto="SÓ ERROU UM DETALHE" em={1.7} ate={3.6} y={220} tam={96} cor={OURO} />
      <TextoPop texto="NÃO ESTAVA NA PRAIA" em={4.0} ate={6.8} y={220} tam={100} fundo="rgba(140,20,20,0.9)" />
      <Hud titulo="6 DE JUNHO" linha="HERRLINGEN, ALEMANHA" em={7.3} ate={dur + 0.2} />
      <Cartao em={9.0} ate={dur + 0.2} titulo="ANIVERSÁRIO DA ESPOSA" texto="LUCIE ROMMEL FAZ 50 ANOS" icone="🎂" lado="dir" y={140} />
    </>
  );
};

// ---------- D3. Título ----------
export const D3Titulo: Cena = ({ dur }) => {
  const t = useT();
  const k1 = entre(t, 1.2, 1.9), k2 = entre(t, 2.8, 3.4);
  const cam = useMovK(dur, 1.0, 1.1, 0, 30, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="d3" cores={["#2a3040", "#8a6a5a", "#e8a070"]} ate={640} />
        <circle cx="960" cy="640" r="160" fill="#ffd9a0" opacity="0.5" />
        {[[300, 560, 0.35], [700, 570, 0.4], [1200, 565, 0.38], [1600, 560, 0.33]].map(([x, y, s], i) => <Navio key={i} x={x - t * 10} y={y} s={s} t={t} atira={i % 2 ? 1.0 + i * 0.6 : -1} grande={i === 2} />)}
        <Mar y={620} t={t} cor="#3e5f74" />
        {[0, 1, 2, 3, 4].map((i) => <Higgins key={i} x={200 + i * 380} y={760 + (i % 2) * 70 - t * 6} s={0.55 + (i % 2) * 0.1} t={t} />)}
        <Explosao x={1500} y={600} em={5.0} tam={70} />
        <Explosao x={500} y={610} em={7.0} tam={60} />
      </Camera>
      <div style={{ position: "absolute", width: W, top: 260, textAlign: "center", fontFamily: FONTE }}>
        <div style={{ fontWeight: 900, fontSize: 260, color: "#fff8ea", letterSpacing: 18 * k1, opacity: k1, transform: `scale(${1.3 - 0.3 * k1})`, textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 0 40px rgba(0,0,0,0.6)" }}>DIA D</div>
        <div style={{ height: 5, width: 700 * k2, margin: "0 auto 14px", background: OURO }} />
        <div style={{ fontFamily: SERIFA, fontStyle: "italic", fontWeight: 600, fontSize: 76, color: OURO, opacity: k2, textShadow: "0 3px 12px rgba(0,0,0,0.7)" }}>as primeiras 24 horas</div>
      </div>
    </>
  );
};

// ---------- D4. A URSS sozinha e o segundo front ----------
export const D4Front: Cena = ({ dur }) => {
  const t = useT();
  const cam = EU.useFoco([14, 53, 0.9], [8, 50, 1.25], 6.0, 15.0);
  const recua = entre(t, 11.5, 15.0);
  return (
    <>
      <Camera {...cam}>
        <EU.Fundo>
          <EU.Area pontos={[[-4.8, 48.4], [-1.8, 43.4], [3.2, 42.5], [7.5, 43.8], [13.5, 45.5], [19, 47.5], [27 - recua * 4, 50], [30 - recua * 5, 55], [24, 58.5], [12, 64], [5, 62], [4, 52.5], [1.5, 51]]} cor={CINZA} op={0.4} />
          <EU.Seta pontos={[[33.5, 52], [29 - recua * 2, 52], [25 - recua * 3, 51.8]]} progresso={entre(t, 0.8, 4.0)} cor={VERMELHO} larg={34} />
          <EU.Seta pontos={[[-3, 52.5], [-1, 51], [1.3, 50.2]]} progresso={entre(t, 7.2, 9.5)} cor={ALIADO} larg={26} tracejada />
          <EU.Cidade lon={13.4} lat={52.5} nome="Berlim" em={0.3} />
          <EU.Cidade lon={-0.12} lat={51.5} nome="Londres" em={6.8} />
          <EU.Marca lon={2} lat={50.4} em={8.8} texto="?" tam={90} />
        </EU.Fundo>
      </Camera>
      <Hud titulo="1941 – 1944" linha="A GUERRA NO LESTE" em={0.3} ate={6.4} />
      <Cartao em={3.0} ate={6.4} titulo="A URSS LUTA SOZINHA" texto="CONTRA O GROSSO DO EXÉRCITO ALEMÃO" icone="★" lado="dir" y={820} larg={640} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={entre(t, 6.5, 7.0) * (1 - entre(t, 11.0, 11.5))}><BustoM id="stalin" x={1650} y={900} s={0.75} pose={{ olhar: -0.6, sobrancelha: 6 }} semente={1} /></g>
      </svg>
      <Cartao em={7.2} ate={11.2} titulo="STÁLIN COBRA" texto="UM SEGUNDO FRONT, PELO OESTE" icone="📣" lado="esq" y={820} />
      <Lista itens={[[11.6, "⬅ A ALEMANHA RECUA NO LESTE"], [15.0, "■ MAS AINDA DOMINA O OESTE"]]} ate={dur + 0.2} x={130} y={140} tam={58} />
    </>
  );
};

// ---------- D5. A Muralha do Atlântico ----------
const COSTA: [number, number][] = [[17.4, 68.4], [14.4, 67.3], [10.4, 63.4], [5.3, 60.4], [5.7, 58.97], [8.0, 58.1], [8.1, 56.5], [8.6, 55.4], [8.4, 53.6], [6.2, 53.4], [4.5, 52.4], [3.6, 51.4], [2.4, 51.05], [1.6, 50.7], [0.1, 49.5], [-1.0, 49.35], [-1.62, 49.64], [-3.0, 48.8], [-4.5, 48.4], [-3.4, 47.7], [-2.2, 47.27], [-1.2, 46.2], [-1.2, 45], [-1.56, 43.5], [-1.78, 43.37]];
export const D5Muralha: Cena = ({ dur }) => {
  const t = useT();
  const cam = EU.useFoco([8, 56, 0.95], [2, 50.5, 2.6], 11.4, 15.2);
  const prog = entre(t, 5.0, 11.2);
  const ate = Math.floor(prog * COSTA.length);
  return (
    <>
      <Camera {...cam}>
        <EU.Fundo>
          <path d={`M${EU.pts(COSTA.slice(0, Math.max(1, ate)))}`} fill="none" stroke={VERMELHO} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
          {COSTA.slice(0, ate).map(([lo, la], i) => i % 2 === 0 ? <EU.Marca key={i} lon={lo} lat={la} em={5.0 + (i / COSTA.length) * 6.2} texto="▲" tam={30} /> : null)}
          <EU.Cidade lon={17.4} lat={68.4} nome="Noruega" em={8.6} tam={30} />
          <EU.Cidade lon={-1.78} lat={43.37} nome="Espanha" em={10.6} tam={30} />
        </EU.Fundo>
      </Camera>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={entre(t, 2.0, 2.5) * (1 - entre(t, 4.8, 5.2))}><BustoM id="hitler" x={1600} y={900} s={0.8} pose={{ olhar: -0.6, boca: Math.abs(Math.sin(t * 9)) * 0.4 }} semente={1} /></g>
      </svg>
      <Rotulo x={130} y={110} nome="A MURALHA DO ATLÂNTICO" sub="ORDEM DE HITLER" em={2.2} ate={5.0} tam={66} />
      <Lista itens={[[5.0, "🧱 BUNKERS"], [6.6, "💥 CANHÕES"], [7.4, "⛔ OBSTÁCULOS"]]} ate={11.2} x={130} y={140} tam={64} />
      <Cartao em={8.2} ate={11.2} titulo="MILHARES DE KM" texto="DA NORUEGA ATÉ A ESPANHA" icone="📏" lado="dir" y={820} />
      <TextoPop texto="CADA PRAIA, UMA ARMADILHA" em={11.8} ate={dur + 0.2} y={180} tam={90} fundo="rgba(26,18,14,0.85)" />
    </>
  );
};

// ---------- D6. Os aspargos de Rommel ----------
export const D6Aspargos: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.06, -260, 0, [[0, 1, 0, 0], [7.3, 1, 0, 0], [8.2, 1.15, -200, 60]]);
  return (
    <>
      <Camera {...cam}>
        <PraiaFundo t={t} id="d6" obst={entre(t, 0.2, 7.0)} />
        {[0, 1, 2].map((i) => {
          const k = entre(t, 1.0 + i * 1.6, 2.4 + i * 1.6);
          return <g key={i}><Soldado x={300 + i * 520} y={980} s={0.9} t={t} tipo="alemao" pose={k > 0 && k < 1 ? "anda" : "parado"} fase={i} /><g transform={`translate(${370 + i * 520} ${980 - (1 - k) * 120})`} opacity={k}><Aspargo x={0} y={0} mina={i !== 1} s={0.9} /></g></g>;
        })}
        {Array.from({ length: 10 }, (_, i) => <g key={i} opacity={entre(t, 2.0 + i * 0.25, 2.4 + i * 0.25)}><ellipse cx={150 + i * 190} cy={1040} rx="26" ry="10" fill="#3a3a32" /><circle cx={150 + i * 190} cy={1034} r="5" fill={VERMELHO} /></g>)}
      </Camera>
      <Lista itens={[[0.8, "💣 MINAS"], [2.2, "🔩 ESTACAS DE AÇO"]]} ate={3.9} x={130} y={140} tam={70} />
      <TextoPop texto="OS ASPARGOS DE ROMMEL" em={4.2} ate={7.2} y={200} tam={110} cor={OURO} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={entre(t, 4.0, 4.6)}><BustoD id="rommel" x={1650} y={920} s={0.75} pose={{ olhar: -0.6, sorriso: 0.3 }} semente={3} /></g>
      </svg>
    </>
  );
};

// ---------- D7. Onde eles vão desembarcar? ----------
const PONTOS_Q: [number, number][] = [[1.86, 50.95], [-0.6, 49.35], [-3.5, 48.7], [4.3, 52.2], [-1.5, 46.5]];
export const D7Onde: Cena = ({ dur }) => {
  const t = useT();
  const cam = CA.useFoco([0.5, 50.3, 0.62], [0.6, 50.2, 0.9], 0, dur);
  const varre = (t * 0.6) % 1;
  return (
    <>
      <Camera {...cam}>
        <CA.Fundo>
          {PONTOS_Q.map(([lo, la], i) => {
            const [x, y] = CA.proj(lo, la);
            const k = entre(t, 3.6 + i * 0.5, 4.0 + i * 0.5), pulso = 1 + 0.15 * Math.sin(t * 6 + i);
            return <g key={i} opacity={k} transform={`translate(${x} ${y}) scale(${k * pulso})`}><circle r="54" fill={VERMELHO} opacity="0.85" /><text y="28" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="80" fill="#fff8ea">?</text></g>;
          })}
          <rect x={-2000 + varre * 6000} y={-2000} width={140} height={6000} fill="#fff" opacity={0.08} transform="rotate(12)" />
          <CA.Cidade lon={-0.12} lat={51.5} nome="Inglaterra" em={0.2} tam={44} />
          <CA.Cidade lon={2.35} lat={48.86} nome="Paris" em={0.6} tam={38} />
        </CA.Fundo>
      </Camera>
      <Hud titulo="BERLIM" linha="A PERGUNTA DE TODOS" em={0.2} ate={3.4} />
      <TextoPop texto="ONDE?" em={3.5} ate={dur + 0.2} y={180} tam={190} cor="#fff8ea" />
    </>
  );
};

// ---------- D8. Operação Fortitude: o exército de borracha ----------
export const D8Fortitude: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.05, -120, 0, [[0, 1.3, 0, -260], [6.6, 1.3, 0, -260], [7.4, 1.45, 200, -320], [15.6, 1.45, 200, -320], [16.4, 1.3, -100, -260]]);
  const radio = (k: number) => ((t * 0.9 + k) % 1);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="d8" cores={["#8fb0c8", "#dfe6d8"]} ate={700} />
        <Nuvem x={300 + t * 12} y={160} s={1.2} /><Nuvem x={1500 - t * 8} y={120} s={0.8} />
        <rect x={-400} y={640} width={W + 800} height={600} fill="#7f945c" />
        <rect x={-400} y={640} width={W + 800} height={40} fill="#6f8450" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-200 + i * 480} 700 L${-120 + i * 480} 620 L${-40 + i * 480} 700Z`} fill="#c9bf9a" />)}
        <TanqueInflavel x={480} y={960} s={1.4} k={entre(t, 7.0, 11.0)} />
        <TanqueInflavel x={1200} y={920} s={1.15} k={entre(t, 8.0, 12.0)} />
        <g transform={`translate(${1600 + (t > 11 ? (t - 11) * 60 : 0)} 1010) scale(1.3)`}>
          <TanqueInflavel x={0} y={-40} s={0.6} k={1} />
          {[-120, -40, 40].map((sx, i) => <Soldado key={i} x={sx} y={40} s={0.7} t={t} tipo="britanico" pose="anda" fase={i} />)}
        </g>
        <g opacity={entre(t, 16.6, 17.2)} transform="translate(1600 640)">
          <path d="M-120 0 L120 0 L60 -16 L-60 -16Z" fill="#b8a888" /><rect x="-10" y="-70" width="20" height="70" fill="#8a7a5a" />
        </g>
        <g transform="translate(220 620)" opacity={entre(t, 17.8, 18.4)}>
          <rect x="-6" y="-220" width="12" height="220" fill="#4a4a42" />
          {[0, 0.33, 0.66].map((k) => <circle key={k} cx="0" cy="-220" r={20 + radio(k) * 300} fill="none" stroke="#fff8ea" strokeWidth="5" opacity={1 - radio(k)} />)}
        </g>
      </Camera>
      <TextoPop texto="A MELHOR ARMA: UMA MENTIRA" em={0.3} ate={4.4} y={190} tam={88} fundo="rgba(26,18,14,0.85)" />
      <Rotulo x={130} y={110} nome="OPERAÇÃO FORTITUDE" sub="SUL DA INGLATERRA, 1944" em={4.5} ate={8.0} tam={66} />
      <TextoPop texto="UM EXÉRCITO QUE NÃO EXISTE" em={10.2} ate={15.8} y={200} tam={96} cor={OURO} />
      <Lista itens={[[16.0, "🎈 TANQUES DE BORRACHA"], [17.6, "🪵 AVIÕES DE MADEIRA"], [18.7, "⛺ ACAMPAMENTOS VAZIOS"], [20.4, "📻 RÁDIO FALSO"]]} ate={dur + 0.2} x={130} y={130} tam={58} />
      <Contador rotulo="MENSAGENS INVENTADAS" valor={1000} prefixo="+" em={22.0} ate={dur + 0.2} contar={1.2} />
    </>
  );
};

// ---------- D9. Patton no comando ----------
export const D9Patton: Cena = ({ dur }) => {
  const cam = useMovK(dur, 1.0, 1.1, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#4a4f3a" />
        <circle cx="1400" cy="420" r="520" fill="#ffd9a0" opacity="0.08" />
        <BustoD id="patton" x={1400} y={660} s={1.3} pose={{ olhar: -0.5 }} semente={2} />
      </Camera>
      <Rotulo x={130} y={300} nome="GEORGE PATTON" sub="O GENERAL MAIS TEMIDO PELOS ALEMÃES" em={0.6} ate={dur + 0.2} tam={74} />
      <Cartao em={2.0} ate={dur + 0.2} titulo="NO COMANDO" texto="DE UM EXÉRCITO DE MENTIRA" icone="🎭" lado="esq" y={700} />
    </>
  );
};

// ---------- D10. Garbo engana Berlim: o alvo é Calais ----------
export const D10Garbo: Cena = ({ dur }) => {
  const t = useT();
  const mapa = entre(t, 11.9, 12.6);
  const cam = CA.useFoco([0.6, 50.6, 1.0], [0.4, 50.1, 1.35], 12.0, 22.0);
  const msgs = Array.from({ length: 6 }, (_, i) => ((t * 0.7 + i / 6) % 1));
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute", opacity: 1 - mapa }}>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${1 + t * 0.01}) translate(${-W / 2} ${-H / 2})`}>
          <rect width={W} height={H} fill="#3a3028" />
          <rect x="0" y="820" width={W} height="260" fill="#5a4630" />
          <g transform="translate(1200 840)"><rect x="-200" y="-120" width="400" height="140" rx="10" fill="#2b2b28" /><circle cx="-120" cy="-50" r="34" fill="#6a6a60" /><circle cx="-30" cy="-50" r="34" fill="#6a6a60" /><rect x="40" y="-90" width="130" height="70" fill="#d9b85a" opacity="0.8" /></g>
          {msgs.map((k, i) => <text key={i} x={760 + k * 900} y={680 - k * 520 + (i % 2) * 40} fontFamily={FONTE} fontWeight={900} fontSize={42} fill="#d9b85a" opacity={1 - k}>✉</text>)}
          <g transform="translate(1480 280)" opacity={entre(t, 6.6, 7.2)}><circle r="80" fill="#1b1b1b" /><text y="26" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="72" fill="#d7dbe0">✠</text></g>
          <BustoD id="garbo" x={560} y={720} s={0.95} pose={{ olhar: 0.6 }} semente={4} />
        </g>
      </svg>
      <svg width={W} height={H} style={{ position: "absolute", opacity: mapa }}>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-W / 2 + cam.x} ${-H / 2 + cam.y})`}>
          <CA.Fundo>
            <CA.Seta pontos={[[1.3, 51.1], [1.6, 51.0], [1.8, 50.98]]} progresso={entre(t, 12.6, 14.6)} cor={ALIADO} larg={34} tracejada />
            <CA.Area pontos={[[1.2, 51.3], [3.2, 51.4], [3.4, 50.4], [1.5, 50.3]]} cor={CINZA} op={0.5} k={entre(t, 14.0, 15.0)} />
            <CA.Cidade lon={1.86} lat={50.95} nome="CALAIS" em={12.4} tam={48} destaque={t > 13 && t < 16.6} />
            <CA.Cidade lon={-0.6} lat={49.3} nome="Normandia" em={16.6} tam={40} />
            <CA.Marca lon={-0.6} lat={49.7} em={17.0} texto="distração?" tam={46} />
          </CA.Fundo>
        </g>
      </svg>
      <Rotulo x={1020} y={110} nome="JUAN PUJOL, &quot;GARBO&quot;" sub="AGENTE DUPLO ESPANHOL" em={0.8} ate={6.4} tam={60} />
      <Cartao em={4.0} ate={6.4} titulo="INFORMAÇÕES FALSAS" texto="DIRETO PARA BERLIM" icone="📡" lado="dir" y={820} />
      <Cartao em={6.6} ate={11.6} titulo="CONDECORADO" texto="COM A CRUZ DE FERRO, PELOS ALEMÃES" icone="🎖️" lado="dir" y={820} larg={620} />
      <TextoPop texto="O ALVO É CALAIS" em={12.4} ate={16.4} y={180} tam={110} fundo="rgba(26,18,14,0.88)" />
      <Cartao em={18.4} ate={dur + 0.2} titulo="O PONTO MAIS PERTO" texto="DA INGLATERRA: 33 KM" icone="📏" lado="esq" y={820} />
    </>
  );
};

// ---------- D11. A tempestade ----------
export const D11Tempestade: Cena = ({ dur }) => {
  const t = useT();
  const raio = [5.2, 9.7, 11.4, 14.0].some((r) => t > r && t < r + 0.18);
  const cam = useMovK(dur, 1.04, 1.12, 0, 30, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam} tremor={4}>
        <Ceu id="d11" cores={["#1e2430", "#4a5560", "#6a7680"]} ate={700} />
        {[0, 1, 2, 3].map((i) => <Nuvem key={i} x={((i * 500 + t * 120) % 2400) - 200} y={120 + (i % 2) * 80} s={2} cor="#3a424c" op={0.9} />)}
        {raio && <><rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#fff" opacity="0.35" /><path d="M1300 0 L1240 200 L1300 200 L1200 460" stroke="#fff8d0" strokeWidth="10" fill="none" /></>}
        {[0, 1, 2].map((i) => <Navio key={i} x={300 + i * 650} y={620 + Math.sin(t * 2 + i) * 20} s={0.5} t={t} />)}
        <g transform={`rotate(${Math.sin(t * 1.5) * 3} 960 700)`}><Mar y={640} t={t} forte={1} cor="#3e5f74" /></g>
        <Particulas n={200} cor="#cfe0ea" tam={2.5} vel={900} vento={-500} semente="d11c" />
      </Camera>
      <Hud titulo="4 DE JUNHO" linha="A DATA ERA 5 DE JUNHO" em={0.3} ate={6.6} />
      <TextoPop texto="TEMPESTADE NO CANAL" em={3.2} ate={6.6} y={300} tam={100} fundo="rgba(20,30,50,0.88)" />
      <Lista itens={[[6.9, "🌊 ONDAS ALTAS"], [8.0, "💨 VENTO FORTE"], [8.9, "☁️ NUVENS BAIXAS"]]} ate={10.9} x={130} y={140} tam={68} />
      <TextoPop texto="DESEMBARCAR = SUICÍDIO" em={11.3} ate={dur + 0.2} y={240} tam={110} fundo="rgba(140,20,20,0.9)" />
    </>
  );
};

// ---------- D12. Eisenhower ouve Stagg e decide ----------
const CartaTempo: React.FC<{ t: number; brecha: number }> = ({ t, brecha }) => (
  <g transform="translate(960 330)">
    <rect x="-330" y="-230" width="660" height="460" fill="#efe6cf" stroke="#6a4a30" strokeWidth="14" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-300} ${-160 + i * 90} Q${-100} ${-200 + i * 90 + Math.sin(t + i) * 10} ${100} ${-150 + i * 90} T${300} ${-160 + i * 90}`} stroke="#4f86a8" strokeWidth="5" fill="none" />)}
    <circle cx="-120" cy="-30" r={90} fill="none" stroke="#b8202a" strokeWidth="8" />
    <text x="-120" y="-10" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="60" fill="#b8202a">B</text>
    <g opacity={brecha}><circle cx="150" cy="20" r={60 + 10 * Math.sin(t * 4)} fill="#ffd66b" opacity="0.6" /><text x="150" y="40" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="56" fill="#2a1d10">6/6</text></g>
  </g>
);
export const D12Decisao: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.04, 0, 0, [[0, 1, 0, 0], [18.0, 1, 0, 0], [18.6, 1.35, 600, -10]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#5a4a3a" />
        <rect x={-400} y={-400} width={W + 800} height={160} fill="#4a3c2e" />
        <CartaTempo t={t} brecha={entre(t, 8.5, 9.3)} />
        <BustoD id="eisenhower" x={420} y={720} s={1.2} pose={{ sorriso: t > 20 ? 0.9 : 0.05, olhar: 0.7, sobrancelha: t > 13.6 && t < 18 ? 8 : 0 }} semente={1} />
        <g opacity={entre(t, 4.4, 5.0)}><BustoD id="stagg" x={1500} y={720} s={1.2} pose={{ olhar: -0.7, boca: t > 8.5 && t < 13 ? Math.abs(Math.sin(t * 9)) * 0.4 : 0 }} semente={3} /></g>
      </Camera>
      <Rotulo x={130} y={760} nome="DWIGHT EISENHOWER" sub="COMANDANTE SUPREMO ALIADO" em={1.0} ate={4.6} tam={60} />
      <Rotulo x={1200} y={760} nome="JAMES STAGG" sub="METEOROLOGISTA-CHEFE" em={5.4} ate={8.4} tam={60} />
      <TextoPop texto="UMA BRECHA: 6 DE JUNHO" em={8.6} ate={13.4} y={130} tam={90} fundo="rgba(26,18,14,0.88)" cor={OURO} />
      <Cartao em={13.6} ate={18.0} titulo="PERDER A JANELA?" texto="A PRÓXIMA, SÓ SEMANAS DEPOIS" icone="⏳" lado="dir" y={840} />
      <TextoPop texto="VAMOS." em={20.3} ate={dur + 0.2} x={1200} y={300} tam={220} cor="#fff8ea" />
      <Flash em={20.3} />
    </>
  );
};

// ---------- D13. A frota zarpa (só animação) ----------
export const D13Zarpa: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.1, 1.0, 0, 0, [[0, 1, 0, 0]]);
  return (
    <Camera {...cam}>
      <Ceu id="d13" cores={["#6a7884", "#c8c2b0"]} ate={640} />
      {[200, 700, 1300, 1750].map((x, i) => <Balao key={x} x={x} y={160 + (i % 2) * 60} s={0.6} t={t} />)}
      <path d="M-400 600 L600 600 L760 640 L-400 640Z" fill="#6a6a60" />
      <Mar y={630} t={t} cor="#3e5f74" />
      {Array.from({ length: 8 }, (_, i) => <Navio key={i} x={-300 + i * 300 + t * (60 + (i % 3) * 20)} y={640 + (i % 3) * 40} s={0.35 + (i % 3) * 0.08} t={t} />)}
      {Array.from({ length: 6 }, (_, i) => <Higgins key={i} x={-200 + i * 360 + t * 90} y={880 + (i % 2) * 70} s={0.6} t={t} />)}
    </Camera>
  );
};

// ---------- D14. O bilhete no bolso ----------
export const D14Bilhete: Cena = ({ dur }) => {
  const t = useT();
  const dobra = entre(t, 8.6, 10.0);
  const cam = useMovK(dur, 1.0, 1.08, 0, 0, [[0, 1, 0, 0], [3.8, 1, 0, 0], [4.6, 1.12, -200, 40]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#3a3028" />
        <circle cx={500} cy={420} r={420} fill="#ffd9a0" opacity="0.07" />
        <BustoD id="eisenhower" x={500} y={680} s={1.25} pose={{ olhar: 0.6, sobrancelha: 4 }} semente={2} />
        <g transform={`translate(1300 480) rotate(${-4 + dobra * 20}) scale(${1 - dobra * 0.6} ${1 - dobra * 0.8})`} opacity={1 - entre(t, 9.6, 10.4)}>
          <rect x="-330" y="-240" width="660" height="480" fill="#000" opacity="0.25" transform="translate(12 16)" />
          <rect x="-330" y="-240" width="660" height="480" fill="#f4eedc" />
          <text x="-290" y="-160" fontFamily={SERIFA} fontStyle="italic" fontWeight={600} fontSize="40" fill="#2a2a5a">Our landings… have failed…</text>
          <text x="-290" y="-90" fontFamily={SERIFA} fontStyle="italic" fontWeight={600} fontSize="40" fill="#2a2a5a">If any blame or fault attaches</text>
          <text x="-290" y="-20" fontFamily={SERIFA} fontStyle="italic" fontWeight={600} fontSize="40" fill="#2a2a5a">to the attempt, it is mine alone.</text>
          <text x="150" y="140" fontFamily={SERIFA} fontStyle="italic" fontWeight={600} fontSize="44" fill="#2a2a5a">— D. D. E.</text>
        </g>
      </Camera>
      <Cartao em={3.8} ate={8.2} titulo="SE FRACASSAR..." texto="A CULPA É SÓ DELE" icone="✍️" lado="dir" y={860} />
      <TextoPop texto="NUNCA PRECISOU SER LIDO" em={7.2} ate={dur + 0.2} x={1300} y={880} tam={70} fundo="rgba(26,18,14,0.88)" cor={OURO} />
    </>
  );
};

// ---------- D15. Os alemães relaxam; Rommel vai para casa ----------
const Carro: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-140 -30 L-110 -80 L60 -80 L100 -40 L150 -34 L150 0 L-150 0Z" fill="#3a3c38" />
    <path d="M-96 -74 L-10 -74 L-10 -40 L-116 -40Z M2 -74 L56 -74 L86 -40 L2 -40Z" fill="#8a9aa4" />
    {[-90, 90].map((wx) => <g key={wx} transform={`translate(${wx} 0) rotate(${t * 400})`}><circle r="28" fill="#1d1b18" /><rect x="-3" y="-22" width="6" height="44" fill="#4a4a44" /></g>)}
  </g>
);
export const D15Casa: Cena = ({ dur }) => {
  const t = useT();
  const estrada = entre(t, 7.6, 8.2);
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <g opacity={1 - estrada}>
          <Ceu id="d15" cores={["#5a6670", "#9aa6ae"]} ate={700} />
          <Mar y={640} t={t} forte={0.4} cor="#3e5f74" />
          <rect x={-400} y={780} width={W + 800} height={500} fill={COR.areia} />
          <Bunker x={700} y={860} s={1.1} t={t} />
          {[0, 1].map((i) => <Soldado key={i} x={1200 + i * 120} y={980} s={1.0} t={t} tipo="alemao" pose="parado" dir={-1} />)}
          {[0, 1].map((i) => { const k = ((t * 0.5 + i * 0.5) % 1); return <circle key={i} cx={1210 + i * 120 + k * 30} cy={800 - k * 120} r={8 + k * 20} fill="#ccc" opacity={0.5 * (1 - k)} />; })}
          <Particulas n={120} cor="#cfe0ea" tam={2} vel={600} vento={-200} semente="d15c" />
        </g>
        <g opacity={estrada}>
          <Ceu id="d15b" cores={["#9fb8c8", "#e8e2c8"]} ate={700} />
          <rect x={-400} y={650} width={W + 800} height={600} fill="#7f945c" />
          <path d="M-400 900 Q900 820 2400 880 L2400 960 Q900 900 -400 980Z" fill="#9a8f78" />
          {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={i * 380 - 40} y={600} width="16" height="90" fill="#5a4630" /><circle cx={i * 380 - 32} cy={580} r="60" fill="#5f7a44" /></g>)}
          <Carro x={-200 + (t - 7.6) * 220} y={930 - (t - 7.6) * 6} s={0.9} t={t} />
        </g>
      </Camera>
      <Cartao em={0.4} ate={4.8} titulo="COM ESSE TEMPO?" texto="NINGUÉM ATACARIA, CONCLUEM" icone="🌧️" lado="esq" y={120} />
      <TextoPop texto="COMANDANTES DEIXAM SEUS POSTOS" em={5.8} ate={7.9} y={200} tam={78} fundo="rgba(26,18,14,0.85)" />
      <Cartao em={8.2} ate={dur + 0.2} titulo="ROMMEL VIAJA PARA CASA" texto="5 DE JUNHO DE 1944" icone="🚗" lado="dir" y={130} />
    </>
  );
};
