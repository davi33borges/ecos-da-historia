// Lote 3 do Dia D (364,9 s ao fim): Omaha, Utah, Pointe du Hoc, as praias britânicas e canadense, o fim do dia e o legado.
import { interpolate, random } from "remotion";
import {
  Balao, BustoD, Bunker, C47, Camera, Cartao, Ceu, Citacao, Contador, Explosao, Flash, Fumaca, Gaiteiro, H, Higgins, Hud, Lista, Mar, Navio, Nuvem,
  OURO, Ourico, Aspargo, Penhasco, Particulas, Rotulo, Selo, Soldado, Tanque, TextoPop, Tropa, W, cl, entre, useMovK, useT, FONTE, SERIFA, COR,
} from "./kitD";
import { CA, EU, PraiaFundo, type Cena } from "./cenas1";
import { PR, PRAIAS } from "./cenas2";

const CINZA = "#4a4a52", VERMELHO = "#b8202a", ALIADO = "#3f6e3a";

/** Encosta de Omaha vista do mar: areia, pedrisco e o barranco com bunkers. */
const Omaha: React.FC<{ t: number; id: string; atira?: boolean; ceu?: string[] }> = ({ t, id, atira = true, ceu = ["#8a96a0", "#cfc6b0"] }) => (
  <g>
    <Ceu id={id} cores={ceu} ate={520} />
    <path d="M-400 520 Q300 380 900 430 Q1500 360 2400 470 L2400 700 L-400 700Z" fill="#7f8a5c" />
    <path d="M-400 560 Q300 470 900 500 Q1500 450 2400 540 L2400 700 L-400 700Z" fill="#6f7a50" />
    <Bunker x={520} y={540} s={0.55} t={t} atira={atira} />
    <Bunker x={1380} y={520} s={0.5} t={t + 0.4} atira={atira} />
    <rect x={-400} y={640} width={W + 800} height={80} fill="#a89a80" />
    <rect x={-400} y={700} width={W + 800} height={140} fill={COR.areia} />
    {Array.from({ length: 10 }, (_, i) => <Ourico key={i} x={i * 210 - 40} y={810 + (i % 2) * 20} s={0.6} />)}
  </g>
);
/** Traçantes saindo de (x,y) para baixo e para a frente. */
const Tracantes: React.FC<{ x: number; y: number; t: number; n?: number; dx?: number; dy?: number }> = ({ x, y, t, n = 4, dx = 300, dy = 400 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = ((t * 2.2 + i / n) % 1); return <line key={i} x1={x + dx * k} y1={y + dy * k} x2={x + dx * k + 20} y2={y + dy * k + 26} stroke="#ffb347" strokeWidth="5" opacity={1 - k} />; })}</g>
);
/** Coluna d'água de explosão no mar. */
const Coluna: React.FC<{ x: number; y: number; em: number; t: number }> = ({ x, y, em, t }) => {
  const k = (t - em) / 1.0;
  if (k < 0 || k > 1) return null;
  return <path d={`M${x - 30} ${y} Q${x} ${y - 300 * Math.sin(k * Math.PI)} ${x + 30} ${y}Z`} fill="#dfeaf2" opacity={1 - k} />;
};

// ---------- F1. 6h30, Omaha: o bombardeio erra, os tanques afundam ----------
export const F1Omaha: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0], [12.4, 1, 0, 0], [13.2, 1.2, 300, -60]]);
  const afunda = entre(t, 13.4, 16.4);
  return (
    <>
      <Camera {...cam}>
        <Omaha t={t} id="f1" />
        {[0, 1, 2].map((i) => <C47 key={i} x={-300 + ((t * 220 + i * 500) % 2600)} y={110 + i * 50} s={0.4} />)}
        {[9.4, 9.9, 10.5, 11.0, 11.6].map((em, i) => <Explosao key={i} x={200 + i * 380} y={420 - (i % 2) * 40} em={em} tam={80} />)}
        <Mar y={840} t={t} cor="#3e5f74" />
        {[0, 1, 2, 3].map((i) => <Higgins key={i} x={-200 + i * 520 + t * 25} y={960 + (i % 2) * 50} s={0.8} t={t} />)}
        <g transform={`translate(1200 ${930 + afunda * 140})`} opacity={1 - afunda * 0.8}><Tanque x={0} y={0} s={0.7} tipo="sherman" anda={false} /></g>
        {afunda > 0 && [0, 1, 2, 3].map((i) => { const k = ((t * 1.4 + i / 4) % 1); return <circle key={i} cx={1180 + i * 20} cy={950 - k * 80} r={6 + k * 6} fill="none" stroke="#e8f2f6" strokeWidth="3" opacity={(1 - k) * afunda} />; })}
      </Camera>
      <Hud titulo="06:30" linha="PRAIA DE OMAHA" em={0.2} ate={5.0} />
      <TextoPop texto="TUDO DÁ ERRADO" em={3.0} ate={5.2} y={300} tam={120} fundo="rgba(140,20,20,0.9)" />
      <Cartao em={9.2} ate={12.8} titulo="AS BOMBAS CAEM LONGE" texto="ATRÁS DA PRAIA, NÃO NOS BUNKERS" icone="💣" lado="dir" y={130} />
      <Cartao em={13.0} ate={dur + 0.2} titulo="TANQUES ANFÍBIOS" texto="MUITOS AFUNDAM ANTES DA AREIA" icone="🌊" lado="esq" y={130} />
    </>
  );
};

// ---------- F2. As rampas abrem ----------
export const F2Rampas: Cena = ({ dur }) => {
  const t = useT();
  const rampa = entre(t, 1.3, 2.2);
  const cam = useMovK(dur, 1.15, 1.25, 0, 40, [[0, 1, 0, 0], [4.2, 1, 0, 0], [5.0, 1, 0, 180], [8.2, 1, 0, 180], [9.0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam} tremor={t > 6.4 ? 6 : 2}>
        <Omaha t={t} id="f2" />
        <Tracantes x={520} y={540} t={t} n={6} dx={-200} dy={400} />
        <Tracantes x={1380} y={520} t={t + 0.3} n={6} dx={-400} dy={420} />
        <Mar y={800} t={t} cor="#3e5f74" />
        {[7.0, 7.6, 8.4, 9.1, 10.0, 10.8, 11.5].map((em, i) => <Coluna key={i} x={150 + i * 260} y={880} em={em} t={t} />)}
        {[7.4, 9.6, 11.2].map((em, i) => <Explosao key={i} x={400 + i * 550} y={760} em={em} tam={90} />)}
        <Higgins x={600} y={980} s={1.6} t={t} rampa={rampa} n={6} />
        {rampa > 0.8 && Array.from({ length: 6 }, (_, i) => <Soldado key={i} x={830 + (t - 2.2) * 90 + i * 90} y={1000 + (i % 2) * 20} s={0.9} t={t} tipo="americano" pose="corre" fase={i} />)}
        <Higgins x={1500} y={930} s={1.1} t={t} rampa={entre(t, 2.0, 2.8)} />
      </Camera>
      <Cartao em={0.3} ate={4.0} titulo="AS RAMPAS ABREM" texto="DIRETO NO FOGO CRUZADO" icone="🔥" lado="esq" y={130} />
      <TextoPop texto="PENHASCOS QUE NINGUÉM CALOU" em={4.4} ate={6.6} y={200} tam={86} fundo="rgba(26,18,14,0.88)" />
    </>
  );
};

// ---------- F3. Na areia, sem ter para onde ir ----------
export const F3Areia: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.1, 1.16, -100, 0, [[0, 1, 0, 0], [7.6, 1, 0, 0], [8.4, 1.15, 0, 40]]);
  return (
    <>
      <Camera {...cam} tremor={3}>
        <Omaha t={t} id="f3" />
        <Tracantes x={520} y={540} t={t} n={5} dx={-100} dy={300} />
        <Mar y={840} t={t} cor="#3e5f74" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i}>
            <Ourico x={160 + i * 330} y={870} s={1.0} />
            <Soldado x={120 + i * 330} y={880} s={0.85} t={t} tipo="americano" pose={i % 3 === 0 ? "mira" : "frio"} fase={i} />
          </g>
        ))}
        {[1.5, 4.0, 6.5, 9.0, 11.5].map((em, i) => <Explosao key={i} x={300 + ((i * 397) % 1400)} y={760} em={em} tam={80} />)}
      </Camera>
      <Cartao em={0.2} ate={2.8} titulo="MUITOS SE AFOGAM" texto="COM O PESO DO EQUIPAMENTO" icone="🎒" lado="dir" y={130} />
      <TextoPop texto="SEM TER PARA ONDE IR" em={3.0} ate={7.6} y={200} tam={96} fundo="rgba(26,18,14,0.88)" />
      <Cartao em={7.8} ate={dur + 0.2} titulo="RETIRAR AS TROPAS?" texto="OS COMANDANTES CHEGAM A PENSAR" icone="⚠️" lado="esq" y={130} larg={620} />
    </>
  );
};

// ---------- F4. Pequenos grupos sobem as encostas ----------
export const F4Subida: Cena = ({ dur }) => {
  const t = useT();
  const sobe = (i: number) => entre(t, 1.0 + i * 0.7, 11.0 + i * 0.7);
  const cam = useMovK(dur, 1.0, 1.08, 0, 60, [[0, 1, 0, 0], [11.6, 1, 0, 0], [12.4, 1.1, 0, -30]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="f4" cores={["#9aa6ae", "#d9cfb8"]} ate={420} />
        <path d="M-400 440 Q300 300 900 350 Q1500 290 2400 400 L2400 1300 L-400 1300Z" fill="#7f8a5c" />
        <path d="M-400 1000 Q900 980 2400 1000 L2400 1300 L-400 1300Z" fill={COR.areia} />
        <Bunker x={1300} y={390} s={0.6} t={t} atira={t < 10.4} />
        <Explosao x={1300} y={360} em={10.4} tam={150} />
        {t > 10.6 && <Fumaca x={1300} y={360} escala={0.8} semente="f4" cor="#4a4440" />}
        {Array.from({ length: 4 }, (_, g) => Array.from({ length: 3 }, (_, i) => {
          const k = sobe(g);
          const x0 = 200 + g * 380 + i * 50, y0 = 1000;
          return <g key={`${g}${i}`} transform={`rotate(${-18} ${x0} ${y0})`}><Soldado x={x0 + k * 360} y={y0 - k * 560 - i * 6} s={0.6} t={t} tipo="americano" pose="anda" fase={g + i} /></g>;
        }))}
      </Camera>
      <TextoPop texto="MAS AOS POUCOS..." em={0.2} ate={2.6} y={200} tam={100} cor={OURO} />
      <Cartao em={2.8} ate={8.0} titulo="PEQUENOS GRUPOS" texto="MUITAS VEZES SEM OFICIAL, SOBEM POR CONTA PRÓPRIA" icone="⛰️" lado="esq" y={820} larg={680} />
      <Selo texto="✓" sub="OMAHA TOMADA, NO FIM DO DIA" em={12.6} ate={dur + 0.2} x={1640} y={260} r={140} cor={ALIADO} />
    </>
  );
};

// ---------- F5. O preço de Omaha ----------
export const F5PrecoOmaha: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.08, 1.0, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <PraiaFundo t={t} id="f5" ceu={["#6a5a58", "#d9a070", "#f2c890"]} obst={1} />
        {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${200 + i * 260} ${960 + (i % 2) * 30})`}><path d="M-34 0 Q-30 -40 0 -42 Q30 -40 34 0Z" fill={COR.olivaUS} /><line x1="0" y1="-42" x2="0" y2="-110" stroke="#3b2a1a" strokeWidth="6" opacity={i % 3 === 0 ? 1 : 0} /></g>)}
      </Camera>
      <TextoPop texto="UM PREÇO TERRÍVEL" em={0.1} ate={1.9} y={220} tam={110} fundo="rgba(26,18,14,0.85)" />
      <Contador rotulo="BAIXAS AMERICANAS SÓ EM OMAHA" valor={2400} prefixo="~" em={2.0} ate={dur + 0.2} contar={1.4} />
      <Lista itens={[[4.4, "MORTOS"], [5.4, "FERIDOS"], [5.9, "DESAPARECIDOS"]]} ate={dur + 0.2} x={130} y={160} tam={60} />
    </>
  );
};

// ---------- F6. Utah e o general de bengala ----------
export const F6Utah: Cena = ({ dur }) => {
  const t = useT();
  const praia = entre(t, 9.4, 10.0);
  const cam = PR.useFoco([-1.2, 49.45, 2.6], [-1.17, 49.43, 3.4], 0, 9);
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute", opacity: 1 - praia }}>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-W / 2 + cam.x} ${-H / 2 + cam.y})`}>
          <PR.Fundo>
            <PR.Seta pontos={[[-1.1, 49.6], [-1.17, 49.45]]} progresso={entre(t, 0.4, 2.0)} cor="#ffffff" larg={6} tracejada />
            <PR.Seta pontos={[[-1.1, 49.6], [-1.15, 49.5], [-1.165, 49.425]]} progresso={entre(t, 1.6, 4.4)} cor={ALIADO} larg={8} />
            <PR.Marca lon={-1.215} lat={49.452} em={0.6} texto="✕ PREVISTO" tam={12} />
            <PR.Marca lon={-1.215} lat={49.423} em={3.8} texto="REAL ●" tam={12} />
          </PR.Fundo>
        </g>
      </svg>
      <svg width={W} height={H} style={{ position: "absolute", opacity: praia }}>
        <PraiaFundo t={t} id="f6" obst={0.6} />
        <g transform={`translate(${-200 + Math.max(0, t - 22.6) * 50} 0)`}>{Array.from({ length: 6 }, (_, i) => <Soldado key={i} x={900 + i * 120 + Math.max(0, t - 22.6) * 200} y={1050} s={0.9} t={t} tipo="americano" pose={t > 22.6 ? "corre" : "parado"} fase={i} />)}</g>
        <BustoD id="roosevelt" x={480} y={720} s={1.2} pose={{ olhar: 0.6, sobrancelha: t > 18.8 ? 8 : 0, boca: t > 21.3 && t < 22.8 ? 0.5 : 0 }} semente={1} />
      </svg>
      <Hud titulo="UTAH" linha="A CORRENTEZA DESVIA OS BARCOS" em={0.2} ate={5.0} />
      <Contador rotulo="DO PONTO PREVISTO" valor={2} prefixo="~" em={3.3} ate={9.2} contar={0.6} />
      <Cartao em={5.6} ate={9.2} titulo="ISSO SALVA VIDAS" texto="ALI A DEFESA É MAIS FRACA" icone="🍀" lado="dir" y={820} />
      <Rotulo x={1020} y={110} nome="THEODORE ROOSEVELT JR." sub="FILHO DE UM EX-PRESIDENTE" em={10.0} ate={13.4} tam={56} />
      <Lista itens={[[13.5, "56 ANOS"], [15.0, "DE BENGALA"], [16.2, "O ÚNICO GENERAL NA 1ª ONDA"]]} ate={18.6} x={1020} y={120} tam={58} />
      <Citacao texto="A guerra começa daqui mesmo." tag="ROOSEVELT JR., SEGUNDO RELATOS" em={21.3} ate={dur + 0.2} x={1000} y={300} tam={64} />
    </>
  );
};

// ---------- F7. Pointe du Hoc: os Rangers e os canhões sumidos ----------
export const F7PointeDuHoc: Cena = ({ dur }) => {
  const t = useT();
  const topo = entre(t, 10.0, 10.6);
  const cam = useMovK(dur, 1.0, 1.04, 0, 0, [[0, 1, 0, 0], [9.8, 1, 0, 0], [10.6, 1.0, 0, 0]]);
  const corda = (i: number) => entre(t, 1.6 + i * 0.4, 2.4 + i * 0.4);
  return (
    <>
      <Camera {...cam} tremor={t > 16.9 && t < 17.8 ? 14 : 0}>
        <g opacity={1 - topo}>
          <Ceu id="f7" cores={["#8a96a0", "#cfc6b0"]} ate={900} />
          <Mar y={880} t={t} cor="#3e5f74" />
          <Penhasco x={1500} base={900} alt={600} larg={1900} />
          <Bunker x={900} y={300} s={0.5} t={t} atira />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <line x1={500 + i * 160} y1={900} x2={500 + i * 160 + 40} y2={900 - 600 * corda(i)} stroke="#d9cfb0" strokeWidth="4" />
              {Array.from({ length: 2 }, (_, j) => { const k = entre(t, 3 + i * 0.5 + j * 0.8, 9.6 + i * 0.3 + j * 0.4); return <g key={j}><Soldado x={500 + i * 160} y={880 - k * 560} s={0.55} t={t} tipo="americano" pose="anda" fase={i + j} /></g>; })}
            </g>
          ))}
          <Higgins x={300} y={940} s={0.8} t={t} rampa={1} />
        </g>
        <g opacity={topo}>
          <Ceu id="f7b" cores={["#9fb8c8", "#e3d6bd"]} ate={700} />
          <rect x={-400} y={640} width={W + 800} height={700} fill="#6f8450" />
          {[400, 960, 1500].map((x, i) => <g key={x}><circle cx={x} cy={760} r={150} fill="#5a6a40" /><rect x={x - 90} y={730} width={180} height={40} fill="#a39a88" /><line x1={x} y1={740} x2={x + 160} y2={700} stroke="#6a4a30" strokeWidth="18" opacity={i === 1 ? 1 : 0.9} /></g>)}
          <g opacity={entre(t, 13.6, 14.4)}>
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${300 + i * 420} 980)`}><rect x="-100" y="-30" width="200" height="40" fill="#4a4e50" /><rect x="0" y="-60" width="220" height="16" fill="#3a3e40" /><circle cx="-60" cy="12" r="30" fill="#2b2b28" /><circle cx="60" cy="12" r="30" fill="#2b2b28" /><path d="M-130 -70 Q0 -140 130 -70" fill="#4f6a38" opacity={t > 15 ? 0 : 1} /></g>)}
          </g>
          {[16.9, 17.3, 17.7].map((em, i) => <Explosao key={i} x={300 + i * 420} y={960} em={em} tam={140} />)}
          {t > 17.5 && <Fumaca x={720} y={940} escala={1.2} semente="f7f" cor="#4a4440" />}
          {[0, 1, 2].map((i) => <Soldado key={i} x={1500 + i * 100} y={1030} s={0.9} t={t} tipo="americano" pose={t > 18 ? "parado" : "mira"} dir={-1} fase={i} />)}
        </g>
      </Camera>
      <Rotulo x={130} y={110} nome="POINTE DU HOC" sub="OS RANGERS ESCALAM SOB FOGO" em={0.4} ate={7.0} tam={66} />
      <Lista itens={[[2.4, "🪢 CORDAS"], [4.1, "🪜 ESCADAS"]]} ate={7.0} x={130} y={300} tam={64} />
      <TextoPop texto="CADÊ OS CANHÕES?" em={10.4} ate={13.6} y={200} tam={120} cor="#fff8ea" />
      <Cartao em={13.8} ate={17.0} titulo="ESCONDIDOS NO INTERIOR" texto="OS RANGERS OS ENCONTRAM" icone="🔍" lado="esq" y={130} />
      <TextoPop texto="INUTILIZADOS!" em={17.0} ate={dur + 0.2} y={240} tam={120} fundo="rgba(63,110,58,0.9)" />
    </>
  );
};

// ---------- F8. Juno, Gold e Sword ----------
const AVANCO: Record<string, [number, number][]> = {
  GOLD: [[-0.58, 49.36], [-0.62, 49.3], [-0.66, 49.25]],
  JUNO: [[-0.43, 49.345], [-0.46, 49.27], [-0.5, 49.2]],
  SWORD: [[-0.27, 49.3], [-0.3, 49.25], [-0.33, 49.22]],
};
export const F8Juno: Cena = ({ dur }) => {
  const t = useT();
  const cam = PR.useFoco([-0.48, 49.3, 2.2], [-0.45, 49.28, 2.5], 0, dur);
  const em: Record<string, number> = { JUNO: 0.6, GOLD: 8.0, SWORD: 8.6 };
  return (
    <>
      <Camera {...cam}>
        <PR.Fundo>
          {PRAIAS.filter((p) => AVANCO[p.nome]).map((p) => (
            <g key={p.nome}>
              <PR.Seta pontos={AVANCO[p.nome]} progresso={entre(t, em[p.nome], em[p.nome] + 3)} cor={p.cor} larg={10} />
              <PR.Marca lon={p.lon} lat={p.lat + 0.03} em={em[p.nome]} texto={p.nome} tam={16} />
            </g>
          ))}
          <PR.Cidade lon={-0.37} lat={49.18} nome="Caen" em={0.4} tam={14} />
          <PR.Cidade lon={-0.70} lat={49.28} nome="Bayeux" em={0.6} tam={12} />
        </PR.Fundo>
      </Camera>
      <Rotulo x={130} y={110} nome="JUNO · CANADENSES" sub="UMA DAS DEFESAS MAIS DURAS" em={0.4} ate={4.4} tam={62} />
      <Cartao em={4.6} ate={7.8} titulo="OS QUE MAIS AVANÇAM" texto="TERRA ADENTRO NAQUELE DIA" icone="🍁" lado="dir" y={820} />
      <Rotulo x={130} y={110} nome="GOLD E SWORD · BRITÂNICOS" sub="ABREM CAMINHO" em={8.0} ate={dur + 0.2} tam={62} />
    </>
  );
};

// ---------- F9. O gaiteiro de Sword ----------
export const F9Gaiteiro: Cena = ({ dur }) => {
  const t = useT();
  const corpo = entre(t, 4.6, 5.2);
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <PraiaFundo t={t} id="f9" obst={0.5} />
        <g opacity={1 - corpo}><BustoD id="millin" x={1400} y={700} s={1.2} pose={{ olhar: -0.6 }} semente={1} /></g>
        <g opacity={corpo}>
          <Gaiteiro x={700 + Math.max(0, t - 5) * 40} y={1000} s={1.8} t={t} />
          <Tropa x0={-900 + Math.max(0, t - 9.8) * 40} y={1060} n={10} t={t} s={0.9} tipo="britanico" vel={70} esp={110} />
          {[1.0, 3.4].map((em, i) => <Explosao key={i} x={1400 + i * 300} y={760} em={em + 5} tam={80} />)}
        </g>
      </Camera>
      <Rotulo x={130} y={110} nome="SWORD" sub="UM SOLDADO SEM FUZIL" em={0.2} ate={4.4} tam={66} />
      <Rotulo x={130} y={110} nome="BILL MILLIN" sub="O GAITEIRO ESCOCÊS" em={4.9} ate={9.6} tam={66} />
      <Cartao em={6.8} ate={9.6} titulo="TOCANDO SOB FOGO" texto="A PEDIDO DO SEU COMANDANTE, LORD LOVAT" icone="🎵" lado="dir" y={140} larg={640} />
    </>
  );
};

// ---------- F10. O fim do dia: 156 mil em terra ----------
export const F10Fim: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.08, -100, 20, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <PraiaFundo t={t} id="f10" ceu={["#3a3048", "#c07a5a", "#f2b070"]} obst={0.3} />
        <circle cx={1500} cy={600} r={110} fill="#ffcf80" opacity={0.6} />
        {Array.from({ length: 10 }, (_, i) => <Navio key={i} x={-200 + i * 240} y={610} s={0.22} t={t} />)}
        {[300, 900, 1500].map((x) => <Balao key={x} x={x} y={300} s={0.4} t={t} />)}
        <Tropa x0={-600} y={1000} n={12} t={t} s={0.8} tipo="americano" vel={50} esp={110} />
        <Tropa x0={-900} y={1060} n={10} t={t} s={0.9} tipo="britanico" vel={45} esp={120} />
        {[0, 1].map((i) => <Tanque key={i} x={-300 + i * 500 + t * 50} y={940} s={0.5} tipo="sherman" />)}
      </Camera>
      <Hud titulo="6 DE JUNHO, NOITE" linha="FIM DO DIA D" em={0.2} ate={2.6} />
      <Contador rotulo="SOLDADOS ALIADOS NA FRANÇA" valor={156000} prefixo="~" em={2.6} ate={dur + 0.2} contar={1.6} />
      <Lista itens={[[6.2, "🚢 PELO MAR"], [7.4, "🪂 PELO AR"]]} ate={dur + 0.2} x={130} y={160} tam={66} />
    </>
  );
};

// ---------- F11. O preço ----------
export const F11Preco: Cena = ({ dur }) => {
  const t = useT();
  const n = Math.floor(interpolate(t, [0.4, 9], [0, 60], cl));
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="f11" cores={["#8a96a0", "#e3dccb"]} ate={620} />
        <rect x={-400} y={600} width={W + 800} height={700} fill="#7f945c" />
        {Array.from({ length: n }, (_, i) => {
          const col = i % 12, lin = Math.floor(i / 12);
          const x = 160 + col * 140 + (lin % 2) * 40, y = 700 + lin * 80, s = 0.6 + lin * 0.12;
          return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x="-6" y="-70" width="12" height="70" fill="#f2f0ea" /><rect x="-26" y="-56" width="52" height="12" fill="#f2f0ea" /></g>;
        })}
      </Camera>
      <TextoPop texto="O PREÇO É ALTO" em={0.1} ate={2.0} y={200} tam={110} fundo="rgba(26,18,14,0.85)" />
      <Contador rotulo="BAIXAS ALIADAS NO DIA D" valor={10000} prefixo="~" em={2.2} ate={dur + 0.2} contar={1.4} />
      <Cartao em={8.4} ate={11.8} titulo="+4.000 MORTOS" texto="SEGUNDO PESQUISAS RECENTES" icone="🕯️" lado="esq" y={140} />
      <Cartao em={11.9} ate={dur + 0.2} titulo="LADO ALEMÃO" texto="NÚMEROS INCERTOS, ESTIMATIVAS VARIAM" icone="❓" lado="esq" y={140} larg={620} />
    </>
  );
};

// ---------- F12. Caen não cai, mas os aliados ficam ----------
const CABECAS: [number, number][][] = [
  [[-1.25, 49.42], [-1.15, 49.42], [-1.15, 49.36], [-1.28, 49.36]],
  [[-0.95, 49.39], [-0.8, 49.37], [-0.8, 49.34], [-0.95, 49.35]],
  [[-0.65, 49.36], [-0.25, 49.31], [-0.3, 49.22], [-0.55, 49.24], [-0.7, 49.3]],
];
export const F12Caen: Cena = ({ dur }) => {
  const t = useT();
  const cresce = entre(t, 13.8, dur);
  const cam = PR.useFoco([-0.7, 49.3, 1.4], [-0.6, 49.3, 1.6], 0, dur);
  return (
    <>
      <Camera {...cam}>
        <PR.Fundo>
          {CABECAS.map((c, i) => {
            const cx = c.reduce((a, p) => a + p[0], 0) / c.length, cy = c.reduce((a, p) => a + p[1], 0) / c.length;
            const k = 1 + cresce * 0.6;
            return <PR.Area key={i} pontos={c.map(([lo, la]) => [cx + (lo - cx) * k, cy + (la - cy) * k] as [number, number])} cor={ALIADO} op={0.45} k={entre(t, 0.2 + i * 0.3, 0.8 + i * 0.3)} traco={4} />;
          })}
          <PR.Seta pontos={[[-0.4, 49.3], [-0.38, 49.24], [-0.375, 49.205]]} progresso={entre(t, 2.0, 4.0) * 0.8} cor={ALIADO} larg={10} tracejada />
          <PR.Cidade lon={-0.37} lat={49.18} nome="CAEN" em={2.0} tam={26} destaque={t > 2 && t < 8} />
          {t > 7.4 && t < 13 && [[-1.0, 49.36], [-0.73, 49.33]].map(([lo, la], i) => <PR.Marca key={i} lon={lo} lat={la} em={7.4 + i * 0.3} ate={13} texto="⚠" tam={34} />)}
        </PR.Fundo>
      </Camera>
      <TextoPop texto="NEM TUDO FOI CONQUISTADO" em={0.1} ate={2.0} y={190} tam={90} fundo="rgba(26,18,14,0.85)" />
      <Cartao em={2.2} ate={7.2} titulo="CAEN" texto="ERA PARA O 1º DIA; CAI SÓ MAIS DE UM MÊS DEPOIS" icone="🏙️" lado="dir" y={820} larg={700} />
      <Cartao em={7.4} ate={9.6} titulo="CABEÇAS DE PRAIA" texto="AINDA SEPARADAS" icone="⚠️" lado="esq" y={820} />
      <TextoPop texto="MAS ESTÃO EM TERRA." em={9.8} ate={13.6} y={190} tam={110} cor="#fff8ea" />
      <TextoPop texto="E NÃO VÃO SAIR." em={12.0} ate={dur + 0.2} y={330} tam={110} fundo="rgba(63,110,58,0.9)" />
    </>
  );
};

// ---------- F13. Calais esperando; a Normandia recebendo ----------
export const F13Calais: Cena = ({ dur }) => {
  const t = useT();
  const cam = CA.useFoco([0.5, 50.2, 1.0], [-0.2, 50.0, 1.1], 0, dur);
  return (
    <>
      <Camera {...cam}>
        <CA.Fundo>
          <CA.Area pontos={[[1.2, 51.3], [3.2, 51.4], [3.4, 50.4], [1.5, 50.3]]} cor={CINZA} op={0.55} />
          {[0, 1, 2].map((i) => <CA.Marca key={i} lon={1.9 + i * 0.4} lat={50.75 + (i % 2) * 0.2} em={0.4 + i * 0.3} texto="⏳" tam={40} />)}
          <g opacity={0.35 + 0.2 * Math.sin(t * 3)}><CA.Seta pontos={[[1.1, 51.2], [1.6, 51.05]]} progresso={1} cor={ALIADO} larg={24} tracejada /></g>
          {[0, 1, 2, 3].map((i) => {
            const k = ((t * 0.35 + i / 4) % 1);
            return <CA.Seta key={i} pontos={[[-1.1, 50.75], [-0.8, 50.1], [-0.6, 49.45]]} progresso={entre(k, 0, 1) * 0.999} cor={ALIADO} larg={14} />;
          })}
          <CA.Cidade lon={1.86} lat={50.95} nome="Calais" em={0.2} tam={34} />
          <CA.Cidade lon={-0.6} lat={49.3} nome="Normandia" em={7.0} tam={34} destaque />
        </CA.Fundo>
      </Camera>
      <Cartao em={0.4} ate={7.0} titulo="POR SEMANAS" texto="OS ALEMÃES AINDA ESPERAM EM CALAIS" icone="⏳" lado="dir" y={820} larg={640} />
      <Lista itens={[[7.4, "👥 HOMENS"], [8.4, "🛡️ TANQUES"], [9.2, "📦 SUPRIMENTOS"]]} ate={dur + 0.2} x={130} y={140} tam={64} />
    </>
  );
};

// ---------- F14. Paris, os dois fronts, o fim da Alemanha ----------
export const F14Berlim: Cena = ({ dur }) => {
  const t = useT();
  const cam = EU.useFoco([2.5, 49, 2.4], [12, 52, 1.2], 4.8, 9.0);
  return (
    <>
      <Camera {...cam}>
        <EU.Fundo>
          <EU.Seta pontos={[[-0.5, 49.3], [1.2, 49.0], [2.2, 48.9]]} progresso={entre(t, 0.2, 2.0)} cor={ALIADO} larg={14} />
          <EU.Cidade lon={2.35} lat={48.86} nome="PARIS" em={0.6} tam={24} destaque={t < 5} />
          <EU.Seta pontos={[[2.4, 49], [6, 50.3], [9.5, 51.6], [12.6, 52.4]]} progresso={entre(t, 6.0, 12.0)} cor={ALIADO} larg={26} />
          <EU.Seta pontos={[[33, 52], [24, 52.3], [18, 52.5], [14.2, 52.5]]} progresso={entre(t, 6.4, 12.4)} cor={VERMELHO} larg={30} />
          <EU.Cidade lon={13.4} lat={52.5} nome="BERLIM" em={6.0} tam={36} destaque={t > 12} />
        </EU.Fundo>
      </Camera>
      <Hud titulo="AGOSTO DE 1944" linha="PARIS É LIBERTADA" em={0.2} ate={5.4} />
      <Lista itens={[[5.6, "⬅ SOVIÉTICOS PELO LESTE"], [8.6, "➡ ALIADOS PELO OESTE"]]} ate={12.8} x={130} y={140} tam={58} />
      <TextoPop texto="PRESA ENTRE DOIS FRONTS" em={10.4} ate={13.0} y={900} tam={84} fundo="rgba(26,18,14,0.88)" />
      <Selo texto="1945" sub="11 MESES DEPOIS, A ALEMANHA SE RENDE" em={13.1} ate={dur + 0.2} x={1640} y={260} r={150} />
    </>
  );
};

// ---------- F15. O dia mais longo ----------
export const F15Longo: Cena = ({ dur }) => {
  const t = useT();
  const sobe = entre(t, 6.4, dur);
  return (
    <>
      <Camera z={1.0 + sobe * 0.1} x={0} y={sobe * 260}>
        <PraiaFundo t={t} id="f15" ceu={["#2a2440", "#a0506a", "#f2a070"]} obst={1} />
        <circle cx={960} cy={600} r={140} fill="#ffcf80" opacity={0.65} />
        <Nuvem x={400 - t * 8} y={-60} s={1.6} cor="#d08a70" op={0.6} /><Nuvem x={1500 + t * 6} y={20} s={1.3} cor="#d08a70" op={0.5} />
      </Camera>
      <Citacao texto="Vai ser o dia mais longo." tag="ROMMEL TINHA RAZÃO" em={0.4} ate={4.4} x={420} y={200} tam={80} />
      <TextoPop texto="E FOI NELE QUE COMEÇOU O FIM." em={4.6} ate={dur + 0.2} y={300} tam={96} cor="#fff8ea" />
    </>
  );
};

// ---------- F16. Encerramento ----------
export const F16Final: Cena = ({ dur }) => {
  const t = useT();
  const cx = entre(t, 0.4, 1.0);
  const like = entre(t, 7.9, 8.4), insc = entre(t, 8.8, 9.3), sino = entre(t, 10.8, 11.3);
  const fim = entre(t, 16.0, 16.8);
  return (
    <>
      <Camera z={1.04} x={0} y={0}>
        <Ceu id="f16" cores={["#20191a", "#3a2c26"]} ate={H} />
        <g opacity={0.35}><Mar y={780} t={t} cor="#2e4f66" />{[0, 1, 2, 3].map((i) => <Higgins key={i} x={200 + i * 450 + t * 20} y={900 + (i % 2) * 50} s={0.5} t={t} />)}</g>
        <Particulas n={40} cor="#ffb347" tam={3} vel={-30} vento={10} semente="f16" />
      </Camera>
      {t < 7.6 && (
        <div style={{ position: "absolute", left: 360, top: 300, width: 1200, opacity: cx * (1 - entre(t, 7.1, 7.6)), fontFamily: FONTE }}>
          <div style={{ fontWeight: 900, fontSize: 60, color: "#fff8ea", marginBottom: 24 }}>💬 QUAL HISTÓRIA VOCÊ QUER VER?</div>
          <div style={{ background: "#fff8ea", borderRadius: 18, padding: "30px 40px", display: "flex", alignItems: "center", gap: 26, boxShadow: "0 16px 40px rgba(0,0,0,.5)" }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: OURO }} />
            <div style={{ fontWeight: 800, fontSize: 56, color: "#2a1d10" }}>{"Escreve aqui nos comentários".slice(0, Math.floor(interpolate(t, [4.6, 6.4], [0, 28], cl)))}<span style={{ opacity: Math.sin(t * 8) > 0 ? 1 : 0 }}>|</span></div>
          </div>
        </div>
      )}
      {t >= 7.6 && t < 16.8 && (
        <div style={{ position: "absolute", left: 0, width: W, top: 330, textAlign: "center", fontFamily: FONTE, opacity: 1 - fim }}>
          <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * like})`, opacity: like, background: t > 8.6 ? "#2f6fd8" : "#fff8ea", color: t > 8.6 ? "#fff" : "#2a1d10", borderRadius: 80, padding: "24px 56px", fontWeight: 900, fontSize: 72, margin: 20 }}>👍 GOSTEI</span>
          <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * insc})`, opacity: insc, background: t > 9.8 ? "#6b6b6b" : "#cc0000", color: "#fff", borderRadius: 18, padding: "24px 56px", fontWeight: 900, fontSize: 72, margin: 20 }}>{t > 9.8 ? "✓ INSCRITO" : "INSCREVA-SE"}</span>
          <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * sino}) rotate(${Math.sin(t * 20) * 14 * sino * Math.exp(-(t - 10.8))}deg)`, opacity: sino, fontSize: 110, margin: 20 }}>🔔</span>
          <div style={{ marginTop: 30, fontWeight: 900, fontSize: 60, color: OURO, opacity: entre(t, 13.3, 13.8) }}>TODA SEMANA, UMA NOVA HISTÓRIA QUE MUDOU O MUNDO</div>
        </div>
      )}
      <div style={{ position: "absolute", width: W, top: 400, textAlign: "center", fontFamily: FONTE, opacity: fim }}>
        <div style={{ fontWeight: 900, fontSize: 130, color: "#fff8ea", letterSpacing: 6 }}>ECOS DA HISTÓRIA</div>
        <div style={{ height: 5, width: 700 * fim, margin: "10px auto", background: OURO }} />
        <div style={{ fontFamily: SERIFA, fontStyle: "italic", fontWeight: 600, fontSize: 64, color: OURO }}>até o próximo capítulo</div>
      </div>
    </>
  );
};
