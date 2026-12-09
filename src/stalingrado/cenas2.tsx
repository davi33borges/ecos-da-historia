// Lote 2 (120,7 a 291,7 s): o bombardeio, Paulus, a cidade-fortaleza, Tchuikov, guerra de ratos, Pavlov, Zaitsev, CTA.
import { interpolate, random } from "remotion";
import {
  Aviao, Bandeira, Barco, Bomba, BustoM, Camera, Cartao, Ceu, Chamas, Citacao, Colina, Contador, Escombros, Explosao, Fabrica, Flash, Fumaca,
  H, Hud, Lista, OURO, Particulas, Predio, Rotulo, Selo, Soldado, Tanque, TextoPop, W, cl, entre, onda, useMovK, useT, FONTE,
} from "./kitSt";
import { CidadeRuina, PredioCorte, Volga, type Cena } from "./cenas1";

const NOITE = ["#0e1420", "#1c2738", "#2c3446"];

// ---------- B1. 23 de agosto: o bombardeio ----------
export const B1Bombardeio: Cena = ({ dur }) => {
  const t = useT();
  const fogo = entre(t, 7.6, 10.0);
  const cam = useMovK(dur, 1.0, 1.08, 0, 40, [[0, 1, 0, 0], [10.0, 1, 0, 0], [10.8, 1.12, 0, -40]]);
  const bombas = Array.from({ length: 14 }, (_, i) => ({ x: 120 + random(`b1x${i}`) * 1700, t0: 1.0 + i * 0.55 }));
  return (
    <>
      <Camera {...cam} tremor={t > 1.6 && t < 10 ? 5 : 0}>
        <Ceu id="b1" cores={["#5a4a48", "#b0704a", "#e0a066"]} ate={900} />
        <Fumaca x={400} y={760} escala={1.2 + fogo} semente="b1a" cor="#2a2422" />
        <Fumaca x={1200} y={760} escala={1.1 + fogo} semente="b1b" cor="#2a2422" />
        <CidadeRuina x0={-200} x1={W + 200} base={860} semente="b1" ruina={0.2 + fogo * 0.8} />
        <g opacity={fogo}>
          {[200, 640, 1080, 1520].map((x, i) => <Chamas key={x} x={x} y={860} larg={200} alt={130 + i * 10} semente={`b1c${i}`} />)}
        </g>
        <rect x={-300} y={850} width={W + 600} height={400} fill="#4a4038" />
        {bombas.map((b, i) => {
          const k = (t - b.t0) / 1.0;
          return k > 0 && k < 1 ? <Bomba key={i} x={b.x + k * 60} y={180 + k * 640} s={0.9} /> : null;
        })}
        {bombas.map((b, i) => <Explosao key={i} x={b.x + 60} y={830} em={b.t0 + 1.0} tam={110 + (i % 3) * 30} />)}
        {Array.from({ length: 7 }, (_, i) => <Aviao key={i} x={-400 + ((t * 170 + i * 330) % 2700)} y={110 + (i % 3) * 70} s={0.55 - (i % 3) * 0.08} />)}
      </Camera>
      <Hud titulo="23 DE AGOSTO" linha="A LUFTWAFFE ATACA" em={0.3} ate={6.6} />
      <Cartao em={3.6} ate={7.4} titulo="CENTENAS DE TONELADAS" texto="DE BOMBAS EM POUCAS HORAS" icone="💣" />
      <TextoPop texto="ESCOMBROS E FOGO" em={10.0} ate={11.9} y={300} tam={110} fundo="rgba(26,18,14,0.85)" cor={OURO} />
      <Cartao em={12.0} ate={dur + 0.2} titulo="MILHARES DE CIVIS" texto="MORREM NO MESMO DIA" icone="🕯️" lado="esq" />
    </>
  );
};

// ---------- B2. Os tanques chegam ao Volga ----------
export const B2Tanques: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.06, -80, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b2" cores={["#8a8c90", "#d9b38a"]} ate={760} />
        <Fumaca x={1500} y={620} escala={1.3} semente="b2" cor="#3a3634" />
        <Colina x={400} base={760} larg={1200} alt={120} cor="#9a8a64" />
        <rect x={-300} y={740} width={W + 600} height={200} fill="#a08e66" />
        <path d={onda(860, 6, 0.01, t, 1400)} fill="#4f7e98" />
        {[0, 1, 2].map((i) => <Tanque key={i} x={-300 + i * 420 + t * 110} y={800 - i * 18} s={0.75 - i * 0.08} />)}
        {[0, 1, 2, 3].map((i) => <Soldado key={i} x={-120 + i * 160 + t * 110} y={820} s={0.7} t={t} fase={i} />)}
      </Camera>
      <Rotulo x={130} y={110} nome="NORTE DA CIDADE" sub="OS TANQUES ALEMÃES CHEGAM AO VOLGA" em={0.4} ate={dur + 0.2} tam={66} />
    </>
  );
};

// ---------- B3. Paulus e o 6º Exército ----------
const Mesa: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#3e3a33" />
    <rect x={-400} y={-400} width={W + 800} height={560} fill="#4c463c" />
    <g transform="translate(330 140) rotate(-3)">
      <rect x="0" y="0" width="760" height="520" fill="#e6dcc0" />
      <path d="M560 0 Q520 120 600 260 Q640 380 560 520" stroke="#4f86a8" strokeWidth="12" fill="none" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 40} ${120 + i * 90} L${380 + i * 30 + entre(t, 1 + i * 0.4, 3 + i * 0.4) * 80} ${120 + i * 90}`} stroke="#4a4a52" strokeWidth="18" strokeLinecap="round" />)}
      <circle cx="575" cy="300" r="22" fill="#b8202a" />
    </g>
  </g>
);
export const B3Paulus: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0], [8.0, 1, 0, 0], [8.7, 1.1, -160, 20]]);
  return (
    <>
      <Camera {...cam}>
        <Mesa t={t} />
        <BustoM id="paulus" x={1420} y={660} s={1.25} pose={{ olhar: -0.6 }} semente={2} />
      </Camera>
      <Rotulo x={130} y={760} nome="FRIEDRICH PAULUS" sub="GENERAL · 6º EXÉRCITO ALEMÃO" em={1.6} ate={5.0} tam={66} />
      <Cartao em={5.0} ate={7.9} titulo="6º EXÉRCITO" texto="UMA DAS FORÇAS MAIS PODEROSAS DA ALEMANHA" icone="🪖" lado="esq" larg={620} />
      <Cartao em={8.2} ate={dur + 0.2} titulo="O PLANO" texto="TOMAR A CIDADE EM POUCAS SEMANAS" icone="📅" lado="esq" larg={620} />
    </>
  );
};

// ---------- B4. A cidade destruída vira fortaleza ----------
export const B4Fortaleza: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.04, 1.12, 120, 0, [[0, 1, 0, 0], [6.5, 1, 0, 0], [7.1, 1.1, 0, -60]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b4" cores={["#7a6e66", "#c99a70"]} ate={860} />
        <Fumaca x={1500} y={700} escala={1.2} semente="b4" cor="#3a3634" />
        <CidadeRuina x0={-300} x1={W + 300} base={820} semente="b4" />
        <rect x={-300} y={810} width={W + 600} height={500} fill="#5a534a" />
        <Escombros x0={-100} x1={500} base={960} alt={110} semente="b4a" />
        <Escombros x0={700} x1={1200} base={990} alt={90} semente="b4b" />
        <Escombros x0={1350} x1={1950} base={970} alt={120} semente="b4c" />
        {[[260, 900], [960, 930], [1640, 910]].map(([x, y], i) => <Soldado key={i} x={x} y={y} s={0.85} t={t} tipo="sovietico" pose="mira" dir={i % 2 ? -1 : 1} />)}
        <g opacity={entre(t, 10.5, 11.2)}>
          <rect x={860} y={1000} width={200} height={70} fill="#1d1a16" />
          <Soldado x={930} y={1062} s={0.45} t={t} tipo="sovietico" pose="parado" />
        </g>
      </Camera>
      <TextoPop texto="UMA CIDADE DESTRUÍDA NÃO É ABERTA..." em={3.1} ate={6.4} y={170} tam={78} fundo="rgba(26,18,14,0.85)" />
      <TextoPop texto="É UMA FORTALEZA." em={6.6} ate={7.9} y={190} tam={140} cor={OURO} />
      <Lista itens={[[8.0, "🧱 TIJOLOS → TRINCHEIRA"], [10.6, "🕳️ PORÃO → ESCONDERIJO"]]} ate={dur + 0.2} x={130} y={150} tam={66} />
    </>
  );
};

// ---------- B5. Tchuikov e o 62º Exército ----------
export const B5Tchuikov: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.06, 40, 0, [[0, 1, 0, 0], [8.4, 1, 0, 0], [9.0, 1.14, 260, 30]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b5" cores={["#5a5a62", "#a48064"]} ate={800} />
        <CidadeRuina x0={700} x1={W + 400} base={760} semente="b5" escala={0.8} />
        <Volga t={t} y={760} />
        <Explosao x={1500} y={700} em={2.5} />
        <Explosao x={1100} y={720} em={6.4} tam={90} />
        <BustoM id="tchuikov" x={520} y={660} s={1.3} pose={{ sorriso: t > 8.6 && t < 10.5 ? 0.8 : 0.1, olhar: 0.5 }} semente={1} />
      </Camera>
      <Rotulo x={1020} y={110} nome="VASSILI TCHUIKOV" sub="GENERAL · 62º EXÉRCITO SOVIÉTICO" em={1.0} ate={7.8} tam={66} />
      <TextoPop texto="ELE PERCEBE UMA COISA" em={8.6} ate={10.3} x={1340} y={300} tam={70} fundo="rgba(26,18,14,0.85)" />
      <Cartao em={10.4} ate={dur + 0.2} titulo="OS ALEMÃES DOMINAM" texto="O CÉU E A ARTILHARIA" icone="✈️" lado="dir" y={260} />
    </>
  );
};

// ---------- B6. Abraçar o inimigo (diagrama) ----------
export const B6Abraco: Cena = ({ dur }) => {
  const t = useT();
  const perto = entre(t, 1.0, 4.0);
  const ax = 360 + perto * 380, sx = 1560 - perto * 380;
  const aviao = entre(t, 3.6, 5.2);
  const cam = useMovK(dur, 1.0, 1.05, 0, 0, [[0, 1, 0, 0], [8.4, 1, 0, 0], [9.0, 1.15, 0, -80]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b6" cores={["#93a8b8", "#d9c9a4"]} ate={820} />
        <rect x={-300} y={800} width={W + 600} height={500} fill="#8a7a5e" />
        <path d={`M${ax - 160} 820 L${ax + 40} 820 L${ax + 40} 860 L${ax - 160} 860Z`} fill="#5a4a36" />
        <path d={`M${sx - 40} 820 L${sx + 160} 820 L${sx + 160} 860 L${sx - 40} 860Z`} fill="#5a4a36" />
        {[0, 1].map((i) => <Soldado key={`a${i}`} x={ax - 110 + i * 90} y={850} s={0.85} t={t} tipo="alemao" pose="mira" />)}
        {[0, 1].map((i) => <Soldado key={`s${i}`} x={sx + 20 + i * 90} y={850} s={0.85} t={t} tipo="sovietico" pose="mira" dir={-1} />)}
        <g opacity={aviao}>
          <Aviao x={W / 2 - 300 + aviao * 300} y={230} s={0.9} />
          <g opacity={entre(t, 5.0, 5.4)}>
            <circle cx={W / 2} cy={520} r="70" fill="#fff8ea" stroke="#b8202a" strokeWidth="10" />
            <text x={W / 2} y={560} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="110" fill="#b8202a">?</text>
          </g>
        </g>
        <g opacity={entre(t, 12.2, 12.8)}>
          <line x1={ax + 40} y1={700} x2={sx - 40} y2={700} stroke="#2a1d10" strokeWidth="6" />
          <path d={`M${ax + 40} 680 L${ax + 40} 720 M${sx - 40} 680 L${sx - 40} 720`} stroke="#2a1d10" strokeWidth="6" />
          <text x={W / 2} y={670} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="56" fill="#2a1d10">POUCOS METROS</text>
        </g>
      </Camera>
      <Cartao em={5.6} ate={8.3} titulo="BOMBARDEAR?" texto="ACERTARIA OS PRÓPRIOS SOLDADOS" icone="✈️" />
      <TextoPop texto="ABRAÇAR O INIMIGO" em={8.8} ate={12.0} y={170} tam={130} fundo="rgba(140,20,20,0.9)" />
    </>
  );
};

// ---------- B7. Mesmo prédio, andares diferentes ----------
export const B7Andares: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.2, 1.3, 0, 60, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b7" cores={["#6a5a52", "#c58a5c"]} ate={1000} />
        <PredioCorte t={t} x={510} base={960} />
        <rect x={-300} y={950} width={W + 600} height={400} fill="#5a534a" />
      </Camera>
      <TextoPop texto="O MESMO PRÉDIO" em={1.2} ate={dur + 0.2} y={130} tam={100} fundo="rgba(26,18,14,0.85)" cor={OURO} />
      <Lista itens={[[2.4, "⬆️ ALEMÃES"], [3.2, "⬇️ SOVIÉTICOS"]]} ate={dur + 0.2} x={1440} y={420} tam={58} />
    </>
  );
};

// ---------- B8. Guerra de ratos ----------
export const B8Ratos: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.05, 1.15, -60, 0, [[0, 1, 0, 0], [3.6, 1, 0, 0], [4.1, 1.1, 0, 20]]);
  const lanterna = 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 3.1);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#1a1612" />
        <rect x={-400} y={-400} width={W + 800} height={300} fill="#2a241e" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 190} y={-100} width={60} height={1300} fill="#221d18" />)}
        <circle cx={1240} cy={560} r={360} fill="#ffcf80" opacity={0.08 + 0.06 * lanterna} />
        <rect x={-400} y={880} width={W + 800} height={400} fill="#2a241e" />
        <Escombros x0={200} x1={620} base={890} alt={60} semente="b8a" />
        {[0, 1, 2].map((i) => <Soldado key={i} x={500 + i * 300} y={890} s={1.05} t={t} tipo={i === 1 ? "sovietico" : "alemao"} pose={i === 1 ? "mira" : "anda"} dir={i === 1 ? -1 : 1} sombra fase={i} />)}
        {Array.from({ length: 5 }, (_, i) => {
          const x = ((t * (260 + i * 40) + i * 400) % 2400) - 200;
          return (
            <g key={i} transform={`translate(${x} ${905 + (i % 2) * 20}) scale(${0.9 + (i % 3) * 0.2})`}>
              <ellipse cx="0" cy="-12" rx="26" ry="13" fill="#4a3f36" /><circle cx="24" cy="-16" r="9" fill="#4a3f36" />
              <path d={`M-24 -10 Q-50 ${-4 + Math.sin(t * 20 + i) * 6} -66 -14`} stroke="#4a3f36" strokeWidth="3" fill="none" />
            </g>
          );
        })}
      </Camera>
      <TextoPop texto="GUERRA DE RATOS" em={3.8} ate={6.2} y={260} tam={150} cor="#e9d6b0" />
      <Rotulo x={W / 2} y={360} nome="" sub="RATTENKRIEG, DIZIAM OS ALEMÃES" em={4.4} ate={6.2} tam={60} alinhar="center" />
      <Lista itens={[[6.6, "💣 GRANADAS"], [8.0, "🔪 FACAS"], [8.8, "⛏️ PÁS"]]} ate={dur + 0.2} x={130} y={200} tam={74} />
    </>
  );
};

// ---------- B9. A fábrica de tratores ----------
export const B9Fabrica: Cena = ({ dur }) => {
  const t = useT();
  const sai = entre(t, 5.0, 8.5);
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0], [4.8, 1, 0, 0], [5.6, 1.08, -140, 20]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#4a3f36" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 300 - 200} 140 L${i * 300 - 50} 40 L${i * 300 - 50} 140Z`} fill="#5a4e44" />)}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 300 - 60} y={60} width={50} height={90} fill="#8fb0c8" opacity="0.35" />)}
        <rect x={-400} y={140} width={W + 800} height={24} fill="#3a3028" />
        {[200, 620, 1040].map((x, i) => (
          <g key={x}>
            <rect x={x} y={560} width={260} height={300} fill="#5f5a50" />
            <g transform={`translate(${x + 80} 620) rotate(${t * 60 * (i % 2 ? -1 : 1)})`}><circle r="56" fill="#7a7468" />{[0, 45, 90, 135].map((a) => <rect key={a} x="-8" y="-70" width="16" height="140" fill="#7a7468" transform={`rotate(${a})`} />)}<circle r="18" fill="#4a453d" /></g>
            <rect x={x + 150} y={500} width={90} height={60} fill="#6a645a" />
          </g>
        ))}
        <rect x={-400} y={860} width={W + 800} height={400} fill="#3a322a" />
        <rect x={1460} y={400} width={480} height={460} fill="#d9b38a" />
        <Tanque x={1420 + sai * 700} y={860} s={1.0} tipo="t34" anda={t > 5} />
        <Soldado x={480} y={860} s={0.9} t={t} tipo="sovietico" pose="mira" dir={-1} />
        <Soldado x={920} y={860} s={0.9} t={t} tipo="alemao" pose="mira" />
        {[0, 1].map((i) => {
          const k = ((t * 1.7 + i * 0.5) % 1);
          return <circle key={i} cx={560 + k * 340} cy={710} r="5" fill="#ffd66b" opacity={1 - k} />;
        })}
      </Camera>
      <Cartao em={0.2} ate={3.0} titulo="A LINHA DE FRENTE" texto="PASSA ENTRE AS MÁQUINAS" icone="⚙️" lado="esq" y={220} />
      <Rotulo x={130} y={110} nome="FÁBRICA DE TRATORES" sub="NORTE DE STALINGRADO" em={3.2} ate={dur + 0.2} tam={64} />
      <Cartao em={5.4} ate={dur + 0.2} titulo="DA LINHA DE MONTAGEM" texto="DIRETO PARA A BATALHA" icone="🏭" lado="dir" y={240} />
    </>
  );
};

// ---------- B10. Mamaiev Kurgan troca de mãos ----------
export const B10Kurgan: Cena = ({ dur }) => {
  const t = useT();
  const troca = t < 2.5 ? 0 : Math.floor((t - 2.5) / 0.75);
  const cam = useMovK(dur, 1.0, 1.12, 0, 60, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b10" cores={["#6a6270", "#c79a74"]} ate={900} />
        <Fumaca x={700} y={560} escala={1.0} semente="b10" cor="#3a3634" />
        <Colina x={960} base={900} larg={1700} alt={430} cor="#7a6a52" />
        <Colina x={960} base={900} larg={1100} alt={380} cor="#6e5e48" />
        <rect x={-300} y={890} width={W + 600} height={300} fill="#5a4c3a" />
        <Bandeira x={960} y={525} cor={troca % 2 ? "#4a4a52" : "#b8202a"} t={t} alt={240} larg={150} estrela={troca % 2 === 0} />
        <Explosao x={700} y={700} em={2.6} />
        <Explosao x={1250} y={680} em={3.4} />
        <Explosao x={900} y={720} em={4.4} />
        {[0, 1, 2].map((i) => <Soldado key={i} x={500 + i * 140} y={860 - i * 60} s={0.6} t={t} tipo="sovietico" fase={i} />)}
      </Camera>
      <Rotulo x={130} y={110} nome="MAMAIEV KURGAN" sub="A COLINA NO MEIO DA CIDADE" em={1.8} ate={dur + 0.2} tam={66} />
      <Selo texto="↔" sub="TROCA DE MÃOS VÁRIAS VEZES" em={3.4} ate={dur + 0.2} x={1640} y={260} r={130} />
    </>
  );
};

// ---------- B11. Travessia noturna do Volga ----------
export const B11Travessia: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.08, -60, 0, [[0, 1, 0, 0], [5.6, 1, 0, 0], [6.4, 1.12, 0, 60]]);
  const sinal = (k: number) => Math.max(0, 1 - Math.abs(((t + k) % 3) - 1.5) / 1.5);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b11" cores={NOITE} ate={700} />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random(`b11s${i}`) * W} cy={random(`b11y${i}`) * 400} r="2" fill="#fff" opacity="0.6" />)}
        <circle cx={600} cy={160} r={14} fill="#fff4c0" opacity={sinal(0)} />
        <circle cx={600} cy={160} r={240} fill="#fff4c0" opacity={sinal(0) * 0.12} />
        <CidadeRuina x0={-300} x1={W + 300} base={600} semente="b11" escala={0.6} />
        <rect x={-300} y={590} width={W + 600} height={50} fill="#1a1712" />
        <Chamas x={500} y={600} larg={100} alt={60} semente="b11c" />
        <Volga t={t} y={630} noite />
        {[0, 1, 2, 3].map((i) => <Barco key={i} x={300 + i * 420 - t * 22} y={880 - i * 50} s={1.4 - i * 0.15} t={t} n={6} />)}
        {[1.5, 3.2, 4.6, 6.8, 8.1].map((em, i) => {
          const k = (t - em) / 0.9;
          const x = 300 + (i * 397) % 1400;
          return k > 0 && k < 1 ? <g key={i}><path d={`M${x - 30} 900 Q${x} ${900 - 260 * Math.sin(k * Math.PI)} ${x + 30} 900Z`} fill="#dfeaf2" opacity={1 - k} /><circle cx={x} cy={900} r={60 * k} fill="#ffd66b" opacity={(1 - k) * 0.6} /></g> : null;
        })}
      </Camera>
      <Cartao em={0.8} ate={5.4} titulo="TODAS AS NOITES" texto="REFORÇOS CRUZAM O VOLGA SOB FOGO" icone="🚣" lado="esq" y={120} larg={620} />
      <TextoPop texto="MUITOS NÃO CHEGAM À MARGEM" em={5.8} ate={dur + 0.2} y={200} tam={84} fundo="rgba(10,14,24,0.85)" cor="#dfeaf2" />
    </>
  );
};

// ---------- B12. A Casa de Pavlov ----------
const CasaPavlov: React.FC<{ t: number; minas: number; buracos: number }> = ({ t, minas, buracos }) => (
  <g>
    <rect x={620} y={300} width={760} height={560} fill="#b3a690" />
    <rect x={1220} y={300} width={160} height={560} fill="#000" opacity="0.1" />
    {[0, 1, 2, 3].map((a) => [0, 1, 2, 3, 4, 5].map((j) => <rect key={`${a}${j}`} x={660 + j * 120} y={340 + a * 128} width="56" height="74" fill="#2a2622" />))}
    {[[700, 820], [940, 690], [1180, 820], [1300, 560]].map(([x, y], i) => (
      <g key={i} opacity={entre(buracos, i * 0.25, i * 0.25 + 0.2)}>
        <circle cx={x} cy={y} r="26" fill="#1a1612" />
        <circle cx={x + 30 * ((t * 4) % 1)} cy={y} r="5" fill="#ffd66b" />
      </g>
    ))}
    <rect x={500} y={860} width={1000} height={20} fill="#6e675d" />
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i} opacity={entre(minas, i / 14, i / 14 + 0.1)}>
        <ellipse cx={420 + i * 100} cy={960 + (i % 2) * 40} rx="22" ry="9" fill="#3a3a32" />
        <circle cx={420 + i * 100} cy={954 + (i % 2) * 40} r="5" fill="#b8202a" />
      </g>
    ))}
  </g>
);
export const B12Pavlov: Cena = ({ dur }) => {
  const t = useT();
  const minas = entre(t, 10.6, 12.2), buracos = entre(t, 12.0, 14.0);
  const pav = entre(t, 6.4, 7.0) * (1 - entre(t, 9.6, 10.2));
  const cam = useMovK(dur, 1.0, 1.04, 0, 0, [[0, 1, 0, 0], [16.8, 1, 0, 0], [18.0, 0.92, 0, -30]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b12" cores={["#7a7a82", "#d0b08c"]} ate={900} />
        <Predio x={-100} base={860} larg={420} alt={420} ruina semente="b12a" />
        <Predio x={1560} base={860} larg={460} alt={380} ruina semente="b12b" />
        <rect x={-300} y={880} width={W + 600} height={400} fill="#8a8072" />
        <rect x={-300} y={1000} width={W + 600} height={300} fill="#7a7062" />
        <CasaPavlov t={t} minas={minas} buracos={buracos} />
        {[0, 1, 2, 3].map((i) => <Soldado key={i} x={-100 + i * 110 + entre(t, 0.5, 5.5) * 900} y={1000} s={0.8} t={t} tipo="sovietico" pose={t > 5.5 ? "parado" : "anda"} fase={i} />)}
        <g opacity={pav} transform={`translate(${(1 - pav) * -200} 0)`}><BustoM id="pavlov" x={380} y={700} s={1.1} pose={{ olhar: 0.6 }} semente={2} /></g>
      </Camera>
      <Hud titulo="SETEMBRO DE 1942" linha="UM PRÉDIO DE 4 ANDARES DIANTE DE UMA PRAÇA" em={0.4} ate={6.2} />
      <Rotulo x={130} y={110} nome="SARGENTO IAKOV PAVLOV" sub="UM DOS LÍDERES DO GRUPO" em={6.8} ate={9.8} tam={62} />
      <Lista itens={[[10.6, "💣 MINAS EM VOLTA"], [12.0, "🔫 BURACOS PARA METRALHADORAS"]]} ate={15.0} x={130} y={120} tam={60} />
      <Selo texto="~2" sub="MESES DE RESISTÊNCIA" em={15.2} ate={17.0} x={1680} y={240} r={130} />
      <Rotulo x={W / 2} y={110} nome="CASA DE PAVLOV" sub="O NOME CONTINUA ATÉ HOJE" em={17.3} ate={dur + 0.2} tam={84} alinhar="center" />
    </>
  );
};

// ---------- B13. Zaitsev ----------
export const B13Zaitsev: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.08, -60, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b13" cores={["#6e7480", "#c8b496"]} ate={800} />
        <CidadeRuina x0={-300} x1={W + 300} base={780} semente="b13" escala={0.8} />
        <rect x={-300} y={770} width={W + 600} height={400} fill="#6e675d" />
        <Escombros x0={900} x1={1900} base={1080} alt={160} semente="b13e" />
        <BustoM id="zaitsev" x={1360} y={660} s={1.25} pose={{ olhar: -0.7, sobrancelha: 3 }} semente={3} />
      </Camera>
      <Rotulo x={130} y={110} nome="VASSILI ZAITSEV" sub="ATIRADOR DE ELITE · EX-MARINHEIRO" em={2.4} ate={dur + 0.2} tam={66} />
      <Contador rotulo="INIMIGOS ABATIDOS (CREDITADOS)" valor={225} em={5.2} ate={dur + 0.2} contar={1.4} />
    </>
  );
};

// ---------- B14. O duelo: verdade ou propaganda? ----------
export const B14Duelo: Cena = ({ dur }) => {
  const t = useT();
  const mira = interpolate(t, [0, 4.5], [-220, 0], { ...cl });
  const some = entre(t, 8.6, 9.6);
  return (
    <>
      <Camera z={1.05} x={mira * 0.3} y={0}>
        <Ceu id="b14" cores={["#6e7480", "#c8b496"]} ate={900} />
        <Predio x={480} base={900} larg={900} alt={640} ruina semente="b14" />
        <rect x={-300} y={890} width={W + 600} height={400} fill="#6e675d" />
        <g transform="translate(900 470)">
          <rect x="-50" y="-40" width="100" height="90" fill="#1a1612" />
          <path d="M-26 6 Q-24 -26 0 -28 Q26 -26 26 4 L34 14 L-34 14Z" fill="#59614f" />
          <line x1="0" y1="10" x2="-90" y2="16" stroke="#2b2b28" strokeWidth="8" />
        </g>
      </Camera>
      <svg width={W} height={H} style={{ position: "absolute", opacity: 1 - some }}>
        <defs><mask id="luneta"><rect width={W} height={H} fill="#fff" /><circle cx={W / 2 + mira} cy={H / 2 - 70} r="300" fill="#000" /></mask></defs>
        <rect width={W} height={H} fill="#0d0c0b" mask="url(#luneta)" />
        <circle cx={W / 2 + mira} cy={H / 2 - 70} r="300" fill="none" stroke="#0d0c0b" strokeWidth="16" />
        <line x1={W / 2 + mira - 300} y1={H / 2 - 70} x2={W / 2 + mira + 300} y2={H / 2 - 70} stroke="#111" strokeWidth="3" />
        <line x1={W / 2 + mira} y1={H / 2 - 370} x2={W / 2 + mira} y2={H / 2 + 230} stroke="#111" strokeWidth="3" />
      </svg>
      <Cartao em={0.5} ate={5.0} titulo="O DUELO DO FILME" texto="CÍRCULO DE FOGO (2001)" icone="🎬" lado="dir" y={830} />
      <TextoPop texto="MITO?" em={5.3} ate={8.8} y={200} tam={170} cor="#fff8ea" fundo="rgba(140,20,20,0.9)" />
      <svg width={W} height={H} style={{ position: "absolute", pointerEvents: "none" }}><rect width={W} height={H} fill="#000" opacity={some * 0.55} /></svg>
      <Citacao texto="A guerra também se luta com histórias." tag="O DUELO PODE TER SIDO PROPAGANDA" em={9.2} ate={dur + 0.2} x={260} y={330} tam={74} />
    </>
  );
};

// ---------- B15. CTA: like e inscrição ----------
export const B15Like: Cena = ({ dur }) => {
  const t = useT();
  const like = entre(t, 1.6, 2.1), clique = t > 2.3 ? 1 : 0;
  const insc = entre(t, 6.6, 7.1), inscrito = t > 7.6;
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0]]);
  const pulso = 1 + 0.06 * Math.max(0, Math.sin((t - 2.3) * 8)) * Math.exp(-(t - 2.3) * 2) * clique;
  return (
    <>
      <Camera {...cam}>
        <Ceu id="b15" cores={["#2a2224", "#4a3a34"]} ate={H} />
        <g opacity="0.35"><CidadeRuina x0={-300} x1={W + 300} base={1000} semente="b15" escala={0.9} /></g>
        <Particulas n={50} cor="#fff" tam={3} vel={40} vento={-10} semente="b15n" />
      </Camera>
      <div style={{ position: "absolute", left: 0, width: W, top: 230, textAlign: "center", fontFamily: FONTE }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 26, transform: `scale(${(0.6 + 0.4 * like) * pulso})`, opacity: like, background: clique ? "#2f6fd8" : "#fff8ea", color: clique ? "#fff" : "#2a1d10", borderRadius: 80, padding: "26px 60px", fontWeight: 900, fontSize: 80, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>👍 GOSTEI</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 520, textAlign: "center", fontFamily: FONTE }}>
        <div style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * insc})`, opacity: insc, background: inscrito ? "#6b6b6b" : "#cc0000", color: "#fff", borderRadius: 18, padding: "26px 70px", fontWeight: 900, fontSize: 80, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>{inscrito ? "✓ INSCRITO" : "INSCREVA-SE"}</div>
        <div style={{ marginTop: 26, opacity: insc, fontWeight: 800, fontSize: 44, color: OURO, letterSpacing: 3 }}>ECOS DA HISTÓRIA</div>
      </div>
      <TextoPop texto="A VIRADA ESTÁ CHEGANDO..." em={11.6} ate={dur + 0.2} y={930} tam={80} fundo="rgba(140,20,20,0.9)" />
    </>
  );
};
