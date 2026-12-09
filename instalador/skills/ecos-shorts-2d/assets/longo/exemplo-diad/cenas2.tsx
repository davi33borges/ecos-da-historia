// Lote 2 do Dia D (220,7 a 364,9 s): a noite, os paraquedistas, a Pegasus Bridge, o amanhecer, as praias, Hitler dormindo, CTA.
import { interpolate, random } from "remotion";
import {
  Balao, BustoD, BustoM, Bunker, C47, Camera, Fumaca, Cartao, Ceu, Contador, Explosao, Flak, Flash, H, Higgins, Holofote, Hud, Igreja, Lista, Mar,
  Navio, Nuvem, OURO, Paraquedista, Particulas, Planador, Ponte, Rotulo, Selo, Soldado, Tanque, TextoPop, W, cl, criaMapa, entre, useMovK, useT, FONTE, SERIFA, COR,
} from "./kitD";
import { TERRA as T_PR, proj as P_PR } from "./mapaPraias";
import type { Cena } from "./cenas1";

export const PR = criaMapa(T_PR, P_PR);
const NOITE = ["#070b16", "#121c30", "#1e2a40"];
export const PRAIAS: { nome: string; lon: number; lat: number; cor: string; pais: string }[] = [
  { nome: "UTAH", lon: -1.18, lat: 49.42, cor: "#3f6e3a", pais: "EUA" },
  { nome: "OMAHA", lon: -0.87, lat: 49.37, cor: "#3f6e3a", pais: "EUA" },
  { nome: "GOLD", lon: -0.58, lat: 49.345, cor: "#b8202a", pais: "REINO UNIDO" },
  { nome: "JUNO", lon: -0.43, lat: 49.335, cor: "#c97a1a", pais: "CANADÁ" },
  { nome: "SWORD", lon: -0.27, lat: 49.295, cor: "#b8202a", pais: "REINO UNIDO" },
];
/** Céu noturno com estrelas, holofotes e flak. */
const Noite: React.FC<{ t: number; id: string; flak?: number }> = ({ t, id, flak = 1 }) => (
  <g>
    <Ceu id={id} cores={NOITE} ate={H} />
    {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={random(`${id}s${i}`) * W} cy={random(`${id}y${i}`) * 600} r="2" fill="#fff" opacity={0.4 + 0.3 * Math.sin(t * 2 + i)} />)}
    <circle cx="1650" cy="160" r="46" fill="#f2ecd0" opacity="0.8" />
    <g opacity={flak}><Holofote x={300} y={H + 40} t={t} /><Holofote x={1400} y={H + 40} t={t} fase={2.2} /><Flak t={t} n={10} semente={id} /></g>
  </g>
);

// ---------- E1. Noite de 5 para 6 de junho: mil aviões ----------
export const E1Avioes: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.08, 0, 0, [[0, 1, 0, 0], [12.8, 1, 0, 0], [13.8, 1.12, -100, -40]]);
  return (
    <>
      <Camera {...cam}>
        <Noite t={t} id="e1" flak={entre(t, 4, 7)} />
        {Array.from({ length: 12 }, (_, i) => <C47 key={i} x={-500 + ((t * (120 + (i % 3) * 20) + i * 260) % 2700)} y={130 + (i % 4) * 90 + (i % 3) * 20} s={0.35 + (i % 4) * 0.08} noite />)}
        {Array.from({ length: 14 }, (_, i) => <Paraquedista key={i} x={200 + i * 120} y0={250 + (i % 3) * 40} y1={1150} em={13.0 + i * 0.3} dur={6} s={0.7 + (i % 3) * 0.15} noite />)}
        <path d="M-400 1000 Q900 960 2400 990 L2400 1300 L-400 1300Z" fill="#0d1408" />
      </Camera>
      <Hud titulo="5 DE JUNHO, NOITE" linha="MIL AVIÕES CRUZAM O CANAL" em={0.3} ate={7.6} />
      <Contador rotulo="AVIÕES" valor={1000} prefixo="+" em={2.0} ate={7.6} contar={1.4} />
      <Lista itens={[[7.8, "🌉 PONTES"], [8.8, "✖ CRUZAMENTOS"], [9.6, "🛣️ ESTRADAS"]]} ate={12.8} x={130} y={140} tam={68} />
      <Cartao em={8.0} ate={12.8} titulo="ANTES DO AMANHECER" texto="PARAQUEDISTAS ATRÁS DAS PRAIAS" icone="🪂" lado="dir" y={820} />
    </>
  );
};

// ---------- E2. Quase nada sai como planejado ----------
const Pantano: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M-400 860 Q900 820 2400 850 L2400 1300 L-400 1300Z" fill="#14202a" />
    {Array.from({ length: 20 }, (_, i) => { const x = ((random(`pt${i}`) * 2200 + t * 15) % 2200) - 100; return <line key={i} x1={x} y1={900 + (i % 5) * 35} x2={x + 90} y2={900 + (i % 5) * 35} stroke="#6a8aa0" strokeWidth="3" opacity="0.4" />; })}
    {Array.from({ length: 30 }, (_, i) => <path key={`r${i}`} d={`M${i * 70 - 100} 870 q${4 + Math.sin(t * 2 + i) * 3} -50 ${8} -80`} stroke="#2e3a20" strokeWidth="5" fill="none" />)}
  </g>
);
export const E2Caos: Cena = ({ dur }) => {
  const t = useT();
  const pantano = entre(t, 6.2, 6.8);
  const cam = useMovK(dur, 1.05, 1.12, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam} tremor={t < 6.5 ? 5 : 0}>
        <Noite t={t} id="e2" />
        {Array.from({ length: 6 }, (_, i) => <C47 key={i} x={-300 + ((t * 150 + i * 400) % 2600)} y={150 + (i % 3) * 110} s={0.45} noite />)}
        {Array.from({ length: 10 }, (_, i) => <Paraquedista key={i} x={100 + random(`e2x${i}`) * 1700} y0={150 + random(`e2y${i}`) * 200} y1={pantano > 0.5 ? 900 : 1100} em={i * 0.5} dur={5 + random(`e2d${i}`) * 3} s={0.6 + random(`e2s${i}`) * 0.4} noite />)}
        <g opacity={pantano}><Pantano t={t} />
          {[0, 1, 2].map((i) => { const k = ((t - 7 - i * 1.3) % 3) / 3; return k > 0 ? <g key={i}><ellipse cx={500 + i * 450} cy={930} rx={40 + k * 120} ry={(40 + k * 120) * 0.25} fill="none" stroke="#cfe0ea" strokeWidth="4" opacity={1 - k} /></g> : null; })}
        </g>
      </Camera>
      <TextoPop texto="QUASE NADA SAI COMO PLANEJADO" em={0.2} ate={2.3} y={200} tam={84} fundo="rgba(140,20,20,0.9)" />
      <Lista itens={[[2.4, "☁️ NUVENS"], [3.2, "💥 FOGO ANTIAÉREO"], [4.2, "↪️ PILOTOS DESVIANDO"]]} ate={6.4} x={130} y={140} tam={66} />
      <Cartao em={6.6} ate={dur + 0.2} titulo="LONGE DO ALVO" texto="ALGUNS DENTRO DE PÂNTANOS INUNDADOS" icone="🌊" lado="dir" y={140} larg={620} />
    </>
  );
};

// ---------- E3. O grilo de metal ----------
export const E3Grilo: Cena = ({ dur }) => {
  const t = useT();
  const clique = (em: number) => Math.max(0, 1 - Math.abs(t - em) * 4);
  const um = clique(5.4), dois = Math.max(clique(7.7), clique(8.0));
  const cam = useMovK(dur, 1.0, 1.05, 0, 0, [[0, 1, 0, 0], [3.4, 1, 0, 0], [4.0, 1.5, 120, -40], [8.4, 1.5, 120, -40], [9.2, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="e3" cores={NOITE} ate={H} />
        <path d="M-400 700 Q300 600 900 690 Q1500 600 2400 700 L2400 1300 L-400 1300Z" fill="#0f180c" />
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={i * 180 - 60} cy={690 + Math.sin(i) * 20} r={90} fill="#14200f" />)}
        <g transform="translate(820 520) scale(1.7)">
          <path d="M-40 60 Q0 -40 120 -30 Q170 -20 160 30 Q120 70 -40 60Z" fill="#e0b48c" />
          <rect x="-40" y="-30" width="150" height="60" rx="16" fill="#c9a24a" transform={`rotate(${-6 + um * 4 + dois * 4})`} />
          <rect x="-10" y="-40" width="70" height="14" rx="6" fill="#8a6a1a" />
          {[um, dois].map((k, i) => <circle key={i} cx="40" cy="0" r={60 + (1 - k) * 160} fill="none" stroke="#ffd66b" strokeWidth="6" opacity={k} />)}
        </g>
        <g opacity={entre(t, 8.4, 9.0)}>
          <Soldado x={500} y={900} s={1.2} t={t} tipo="americano" pose="mira" />
          <Soldado x={1400} y={900} s={1.2} t={t} tipo="americano" pose="parado" dir={-1} />
        </g>
      </Camera>
      <TextoPop texto="UM GRILO DE METAL" em={3.5} ate={5.2} y={180} tam={100} fundo="rgba(26,18,14,0.85)" cor={OURO} />
      <TextoPop texto="CLIQUE..." em={5.3} ate={6.5} x={1300} y={300} tam={110} cor="#ffd66b" />
      <TextoPop texto="CLIQUE-CLIQUE!" em={7.6} ate={dur + 0.2} x={1300} y={300} tam={110} cor="#ffd66b" rot={4} />
      <Cartao em={0.3} ate={3.3} titulo="COMO SE RECONHECER?" texto="NO ESCURO, ATRÁS DAS LINHAS" icone="🌑" lado="esq" y={140} />
    </>
  );
};

// ---------- E4. Sainte-Mère-Église: preso na torre ----------
export const E4Igreja: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.04, 0, 0, [[0, 1, 0, 0], [5.6, 1, 0, 0], [6.4, 1.7, -545, 90], [10.4, 1.7, -545, 90], [11.2, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Noite t={t} id="e4" />
        <rect x={-400} y={1000} width={W + 800} height={300} fill="#1a1712" />
        <g transform="translate(400 1000)"><rect x="-140" y="-200" width="280" height="200" fill="#3a2c22" /><path d="M-160 -200 L0 -290 L160 -200Z" fill="#2a201a" /></g>
        <g opacity={0.9}><Fumaca x={400} y={800} escala={1.1} semente="e4f" cor="#2a2422" /></g>
        <rect x={300} y={790} width={200} height={20} fill="#e2541f" opacity={0.6 + 0.4 * Math.sin(t * 9)} />
        <Igreja x={1300} base={1000} s={1.1} preso t={t} />
        {Array.from({ length: 5 }, (_, i) => <Paraquedista key={i} x={200 + i * 300} y0={100} y1={1000} em={i * 1.3} dur={5} s={0.6} noite />)}
        <g opacity={entre(t, 10.6, 11.2)}>
          {[0, 1, 2, 3].map((i) => <Soldado key={i} x={(t - 10.6) * 160 + i * 140} y={1010} s={0.8} t={t} tipo={i % 2 ? "alemao" : "americano"} pose="corre" />)}
          {[0, 1, 2].map((i) => { const k = ((t * 2 + i * 0.3) % 1); return <line key={i} x1={300 + k * 900} y1={940 - i * 20} x2={330 + k * 900} y2={940 - i * 20} stroke="#ffb347" strokeWidth="4" opacity={1 - k} />; })}
        </g>
      </Camera>
      <Rotulo x={130} y={110} nome="SAINTE-MÈRE-ÉGLISE" sub="UMA VILA ATRÁS DE UTAH" em={0.4} ate={5.6} tam={66} />
      <Cartao em={6.2} ate={10.4} titulo="JOHN STEELE" texto="HORAS PENDURADO, FINGINDO ESTAR MORTO" icone="🪂" lado="esq" y={820} larg={640} />
    </>
  );
};

// ---------- E5. Pegasus Bridge: a invasão começou ----------
export const E5Pegasus: Cena = ({ dur }) => {
  const t = useT();
  const corre = entre(t, 4.4, 10.0);
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0], [13.2, 1, 0, 0], [14.0, 1.12, 0, -40]]);
  const sinal = (k: number) => Math.max(0, 1 - Math.abs(((t + k) % 3) - 1.5) / 1.5);
  return (
    <>
      <Camera {...cam}>
        <Noite t={t} id="e5" flak={0.4} />
        <circle cx={1500} cy={180} r={12} fill="#fff4c0" opacity={sinal(0.5)} /><circle cx={1500} cy={180} r={260} fill="#fff4c0" opacity={sinal(0.5) * 0.1} />
        <rect x={-400} y={880} width={W + 800} height={400} fill="#1a2014" />
        <path d={`M-400 960 L2400 960 L2400 1040 L-400 1040Z`} fill="#24384a" />
        <Ponte x={1180} y={900} s={1.1} />
        <Planador x0={-500} y0={500} x1={300} y1={860} em={0.4} dur={3.2} s={0.9} />
        <Planador x0={-700} y0={380} x1={-60} y1={850} em={1.4} dur={3.4} s={0.75} />
        {Array.from({ length: 7 }, (_, i) => <Soldado key={i} x={200 + corre * 900 + i * 70} y={880} s={0.7} t={t} tipo="britanico" pose={corre > 0 && corre < 1 ? "corre" : "mira"} fase={i} />)}
        {t > 4.4 && t < 9 && [0, 1, 2].map((i) => { const k = ((t * 2.3 + i * 0.33) % 1); return <line key={i} x1={1600 - k * 600} y1={840 - i * 12} x2={1570 - k * 600} y2={840 - i * 12} stroke="#ffb347" strokeWidth="4" opacity={1 - k} />; })}
      </Camera>
      <Hud titulo="00:16" linha="PLANADORES BRITÂNICOS" em={0.3} ate={6.6} />
      <Contador rotulo="MINUTOS PARA TOMAR A PONTE" valor={10} prefixo="~" em={6.8} ate={10.4} contar={1.0} />
      <Rotulo x={130} y={110} nome="PEGASUS BRIDGE" sub="CANAL DE CAEN" em={10.6} ate={13.2} tam={70} />
      <TextoPop texto="A INVASÃO COMEÇOU." em={13.4} ate={dur + 0.2} y={200} tam={130} cor="#fff8ea" />
      <Flash em={13.4} />
    </>
  );
};

// ---------- E6. O amanhecer: o mar coberto de navios ----------
export const E6Frota: Cena = ({ dur }) => {
  const t = useT();
  const binoculo = 1 - entre(t, 5.2, 6.0);
  const recua = entre(t, 11.8, 17.0);
  return (
    <>
      <Camera z={1.3 - recua * 0.35} x={0} y={-80 + recua * 60}>
        <Ceu id="e6" cores={["#4a5a6a", "#c9a07a", "#f2c890"]} ate={640} />
        <circle cx="1500" cy="600" r="140" fill="#ffd9a0" opacity="0.6" />
        {[200, 900, 1600].map((x, i) => <Balao key={x} x={x} y={300 + i * 30} s={0.4} t={t} />)}
        {Array.from({ length: 26 }, (_, i) => <Navio key={i} x={-600 + (i % 13) * 260 + (i > 12 ? 130 : 0)} y={590 + (i > 12 ? 40 : 0)} s={i > 12 ? 0.32 : 0.24} t={t} atira={i % 4 === 0 ? 7 + (i % 5) * 0.5 : -1} grande={i % 5 === 0} />)}
        <Mar y={630} t={t} cor="#3e5f74" />
        {Array.from({ length: 10 }, (_, i) => <Higgins key={i} x={-400 + i * 300} y={760 + (i % 3) * 60} s={0.45} t={t} />)}
        {Array.from({ length: 4 }, (_, i) => <C47 key={i} x={-300 + ((t * 200 + i * 600) % 2800)} y={120 + i * 40} s={0.3} />)}
      </Camera>
      <svg width={W} height={H} style={{ position: "absolute", opacity: binoculo }}>
        <defs><mask id="bino"><rect width={W} height={H} fill="#fff" /><circle cx={760} cy={500} r={330} fill="#000" /><circle cx={1160} cy={500} r={330} fill="#000" /></mask></defs>
        <rect width={W} height={H} fill="#0b0a09" mask="url(#bino)" />
      </svg>
      <TextoPop texto="O MAR ESTÁ COBERTO DE NAVIOS" em={5.4} ate={7.8} y={180} tam={86} fundo="rgba(26,18,14,0.85)" />
      <Contador rotulo="EMBARCAÇÕES" valor={7000} prefixo="~" em={7.9} ate={dur + 0.2} contar={1.6} />
      <Cartao em={9.4} ate={dur + 0.2} titulo="A MAIOR FROTA" texto="DE INVASÃO DA HISTÓRIA" icone="⚓" lado="esq" y={840} />
    </>
  );
};

// ---------- E7. Cinco praias ----------
export const E7Praias: Cena = ({ dur }) => {
  const t = useT();
  const cam = PR.useFoco([-0.75, 49.33, 1.0], [-0.72, 49.35, 1.15], 0, dur);
  const em = [3.0, 3.6, 5.6, 8.0, 6.4];
  return (
    <>
      <Camera {...cam}>
        <PR.Fundo>
          {PRAIAS.map((p, i) => {
            const [x, y] = PR.proj(p.lon, p.lat);
            const k = entre(t, em[i], em[i] + 0.4);
            return (
              <g key={p.nome} opacity={k}>
                <PR.Seta pontos={[[p.lon - 0.05, p.lat + 0.32], [p.lon, p.lat + 0.03]]} progresso={entre(t, 10, 13) } cor={p.cor} larg={18} />
                <rect x={x - 70} y={y - 20} width="140" height="14" rx="6" fill={p.cor} />
                <text x={x} y={y - 34} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={38 + 6 * k} fill="#fff8ea" stroke="#2a1d10" strokeWidth="6" paintOrder="stroke">{p.nome}</text>
                <text x={x} y={y + 40} textAnchor="middle" fontFamily={FONTE} fontWeight={800} fontSize="22" fill={p.cor} stroke="#f3e6c8" strokeWidth="4" paintOrder="stroke">{p.pais}</text>
              </g>
            );
          })}
          <PR.Cidade lon={-0.37} lat={49.18} nome="Caen" em={1.0} tam={30} />
          <PR.Cidade lon={-1.62} lat={49.64} nome="Cherbourg" em={1.2} tam={28} />
        </PR.Fundo>
      </Camera>
      <Hud titulo="5 PRAIAS" linha="NOMES DE CÓDIGO" em={0.2} ate={2.8} />
    </>
  );
};

// ---------- E8. Hitler está dormindo; os tanques esperam ----------
export const E8Dormindo: Cena = ({ dur }) => {
  const t = useT();
  const tanques = entre(t, 5.2, 5.8);
  const anda = t > 15.6;
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <g opacity={1 - tanques}>
          <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#141826" />
          <rect x={1300} y={160} width={300} height={380} fill="#0a0d16" stroke="#2a2e3a" strokeWidth="14" />
          <circle cx={1450} cy={260} r={30} fill="#f2ecd0" opacity="0.6" />
          <g transform="translate(500 380)"><circle r="110" fill="#e9e2cc" stroke="#3a3228" strokeWidth="12" /><line x1="0" y1="0" x2="0" y2="-70" stroke="#2a1d10" strokeWidth="10" transform={`rotate(${t * 30})`} /><line x1="0" y1="0" x2="50" y2="0" stroke="#2a1d10" strokeWidth="12" transform={`rotate(${t * 2.5})`} /></g>
          <BustoM id="hitler" x={960} y={760} s={1.15} pose={{ piscar: 1, cabeca: 6 }} semente={0} />
          {[0, 1, 2].map((i) => { const k = ((t * 0.5 + i / 3) % 1); return <text key={i} x={1120 + k * 80} y={420 - k * 120} fontFamily={FONTE} fontWeight={900} fontSize={40 + k * 30} fill="#cfd6e6" opacity={1 - k}>Z</text>; })}
        </g>
        <g opacity={tanques}>
          <Ceu id="e8" cores={["#8a98a4", "#d9d2c0"]} ate={760} />
          <rect x={-400} y={740} width={W + 800} height={600} fill="#7f945c" />
          {[0, 1, 2, 3].map((i) => <Tanque key={i} x={200 + i * 420 + (anda ? (t - 15.6) * 160 : 0)} y={940 - (i % 2) * 40} s={0.75} anda={anda} />)}
          {!anda && [0, 1, 2, 3].map((i) => { const k = ((t * 0.7 + i * 0.25) % 1); return <circle key={i} cx={60 + i * 420 - k * 40} cy={880 - k * 60} r={10 + k * 20} fill="#8a8480" opacity={0.5 * (1 - k)} />; })}
        </g>
      </Camera>
      <Hud titulo="ALEMANHA" linha="BERGHOF, MADRUGADA" em={0.2} ate={3.0} />
      <TextoPop texto="NINGUÉM TEM CORAGEM DE ACORDÁ-LO" em={3.2} ate={5.2} y={180} tam={80} fundo="rgba(26,18,14,0.85)" />
      <Cartao em={5.6} ate={11.8} titulo="OS BLINDADOS ESPERAM" texto="SÓ SE MOVEM COM A ORDEM DELE" icone="⏸️" lado="dir" y={140} />
      <TextoPop texto="E ESSA ORDEM DEMORA..." em={12.0} ate={13.7} y={200} tam={96} cor="#fff8ea" />
      <Selo texto="TARDE" sub="OS TANQUES SÃO LIBERADOS" em={13.8} ate={dur + 0.2} x={1640} y={260} r={140} />
    </>
  );
};

// ---------- E9. CTA no meio: like e inscrição, e agora... Omaha ----------
export const E9Like: Cena = ({ dur }) => {
  const t = useT();
  const like = entre(t, 0.6, 1.1), clique = t > 1.6;
  const insc = entre(t, 5.8, 6.3), inscrito = t > 6.8;
  const omaha = entre(t, 9.0, 9.6);
  return (
    <>
      <Camera z={1.05} x={0} y={0}>
        <Ceu id="e9" cores={["#20191a", "#3a2c26"]} ate={H} />
        <g opacity={0.3 + omaha * 0.5}>
          <Mar y={700} t={t} cor="#2e4f66" />
          {[0, 1, 2, 3].map((i) => <Higgins key={i} x={200 + i * 450 + t * 30} y={820 + (i % 2) * 60} s={0.6} t={t} />)}
        </g>
      </Camera>
      <div style={{ position: "absolute", left: 0, width: W, top: 260, textAlign: "center", fontFamily: FONTE, opacity: 1 - omaha }}>
        <div style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * like})`, opacity: like, background: clique ? "#2f6fd8" : "#fff8ea", color: clique ? "#fff" : "#2a1d10", borderRadius: 80, padding: "26px 60px", fontWeight: 900, fontSize: 80, boxShadow: "0 16px 40px rgba(0,0,0,.5)" }}>👍 GOSTEI</div>
        <div style={{ height: 40 }} />
        <div style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * insc})`, opacity: insc, background: inscrito ? "#6b6b6b" : "#cc0000", color: "#fff", borderRadius: 18, padding: "26px 70px", fontWeight: 900, fontSize: 80, boxShadow: "0 16px 40px rgba(0,0,0,.5)" }}>{inscrito ? "✓ INSCRITO" : "INSCREVA-SE"}</div>
        <div style={{ marginTop: 26, opacity: insc, fontWeight: 800, fontSize: 44, color: OURO, letterSpacing: 3 }}>ECOS DA HISTÓRIA</div>
      </div>
      <TextoPop texto="AGORA... OMAHA" em={9.2} ate={dur + 0.2} y={400} tam={150} cor="#fff8ea" />
    </>
  );
};
