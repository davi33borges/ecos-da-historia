// Lote 3 (291,7 s ao fim): a virada, Urano, o cerco, a rendição, o legado e o encerramento.
import { interpolate, random } from "remotion";
import {
  Area, Aviao, Bandeira, BustoM, Camera, Cartao, Ceu, Chamas, CidadeL, Citacao, Colina, Contador, Escombros, Estatua, Flash, Fumaca,
  H, Hud, Lista, MapaLeste, OURO, Particulas, Predio, Rotulo, Selo, Seta, Soldado, TextoPop, W, cl, entre, focoMapa, onda, useMovK, useT, FONTE, SERIFA, proj,
} from "./kitSt";
import { CidadeRuina, Volga, type Cena } from "./cenas1";

const CINZA = "#4a4a52", VERMELHO = "#b8202a", NEVE = "#eef3f6";
type P = [number, number][];
const BOLSAO: P = [[43.4, 49.05], [44.2, 49.15], [44.75, 48.9], [44.6, 48.45], [44.0, 48.35], [43.5, 48.6]];
const ROMENOS_N: P = [[41.0, 49.95], [42.6, 49.8], [43.45, 49.5], [43.35, 49.25], [42.5, 49.5], [41.0, 49.65]];
const ROMENOS_S: P = [[44.35, 48.35], [45.05, 48.1], [45.05, 47.5], [44.6, 47.4], [44.15, 48.0]];
const URANO_N: P = [[42.2, 49.95], [42.6, 49.45], [43.1, 48.98], [43.5, 48.74]];
const URANO_S: P = [[45.3, 47.75], [44.65, 48.05], [44.05, 48.4], [43.62, 48.64]];
/** Câmera que vai de um foco do mapa a outro entre os tempos a e b. */
const useFoco = (de: [number, number, number], para: [number, number, number], a: number, b: number) => {
  const t = useT();
  const k = entre(t, a, b);
  const f0 = focoMapa(...de), f1 = focoMapa(...para);
  return { z: f0.z + (f1.z - f0.z) * k, x: f0.x + (f1.x - f0.x) * k, y: f0.y + (f1.y - f0.y) * k };
};
/** Escala de traço/legenda para que fiquem do mesmo tamanho na tela com zoom z. */
const E = (z: number) => 1 / z;

// ---------- C1. Novembro: quase toda a cidade é alemã ----------
export const C1Novembro: Cena = ({ dur }) => {
  const t = useT();
  const cinza = entre(t, 0.6, 3.6);
  const hit = entre(t, 6.4, 7.0);
  const cam = useMovK(dur, 1.0, 1.08, 0, 0, [[0, 1, 0, 0], [3.6, 1, 0, 0], [4.6, 1.25, -380, 0], [6.3, 1.25, -380, 0], [7.0, 1, 0, 0]]);
  const rio = (x: number) => `M${x} -200 Q${x + 80} 300 ${x - 20} 600 Q${x - 90} 900 ${x + 30} 1300`;
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#d9b98a" />
        <path d={`${rio(1350)} L2400 1300 L2400 -200Z`} fill="#4f7e98" />
        <path d={`${rio(800)} L${1350 + 30} 1300 Q${1260} 900 ${1330} 600 Q${1430} 300 1350 -200Z`} fill="#b9a58a" />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={900 + (i % 4) * 100} y={-150 + Math.floor(i / 4) * 230} width="70" height="60" fill="#8c8478" />)}
        <path d={`${rio(800)} L${1240 + 20} 1300 Q${1170} 900 ${1250} 600 Q${1330} 300 1260 -200Z`} fill={CINZA} opacity={0.75 * cinza} clipPath="none" transform={`translate(${(1 - cinza) * -500} 0)`} />
        {[[-120, 160], [260, 300], [700, 200], [1000, 220]].map(([y, h], i) => (
          <path key={i} d={`M${1262 + (i % 2) * 20} ${y} L${1310 + (i % 2) * 20} ${y} L${1300} ${y + h} L${1252} ${y + h}Z`} fill={VERMELHO} opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 3 + i))} />
        ))}
        <text x={1000} y={540} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="64" fill="#fff8ea" opacity={cinza * (1 - hit)}>ALEMÃES</text>
        <text x={1550} y={540} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="56" fill="#dfeaf2" transform="rotate(80 1550 540)">VOLGA</text>
      </Camera>
      <Hud titulo="NOVEMBRO DE 1942" linha="QUASE TODA A CIDADE É ALEMÃ" em={0.3} ate={6.3} />
      <Cartao em={3.8} ate={6.3} titulo="FAIXAS DE TERRA" texto="O QUE RESTA AOS SOVIÉTICOS, COLADO NO RIO" icone="🟥" lado="dir" y={820} larg={620} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={hit} transform={`translate(${(1 - hit) * -200} 0)`}><BustoM id="hitler" x={360} y={760} s={0.95} pose={{ boca: Math.abs(Math.sin(t * 9)) * (t > 6.4 && t < 10.6 ? 0.5 : 0), olhar: 0.5 }} semente={1} /></g>
      </svg>
      <Citacao texto="Stalingrado está praticamente tomada." tag="HITLER, DISCURSO DE 8 DE NOVEMBRO" em={7.2} ate={dur + 0.2} x={760} y={360} tam={64} />
    </>
  );
};

// ---------- C2. O golpe vem de fora: os flancos romenos ----------
export const C2Flancos: Cena = ({ dur }) => {
  const t = useT();
  const cam = useFoco([44.5, 48.7, 7], [43.4, 48.9, 3.6], 0.3, 4.5);
  const e = E(cam.z);
  const rom = entre(t, 7.6, 8.6);
  return (
    <>
      <Camera {...cam}>
        <MapaLeste>
          <Area pontos={BOLSAO} cor={CINZA} op={0.55} traco={5 * e} />
          <Area pontos={ROMENOS_N} cor="#c99a2e" op={0.6} k={rom} traco={5 * e} />
          <Area pontos={ROMENOS_S} cor="#c99a2e" op={0.6} k={rom} traco={5 * e} />
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" tam={34 * e} />
          <CidadeL lon={42.3} lat={49.9} nome="3º Exército romeno" em={8.4} tam={26 * e} lado={-1} />
          <CidadeL lon={44.9} lat={47.55} nome="4º Exército romeno" em={8.8} tam={26 * e} />
        </MapaLeste>
      </Camera>
      <TextoPop texto="ENQUANTO TODOS OLHAM PARA DENTRO..." em={0.6} ate={3.8} y={150} tam={74} fundo="rgba(26,18,14,0.85)" />
      <TextoPop texto="O GOLPE VEM DE FORA" em={4.0} ate={7.4} y={150} tam={110} cor={OURO} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={entre(t, 8.0, 8.6)}><BustoM id="soldadoRomeno" x={260} y={880} s={0.7} semente={2} /></g>
      </svg>
      <Cartao em={9.2} ate={dur + 0.2} titulo="OS FLANCOS: ROMENOS" texto="POUCOS TANQUES · POUCAS ARMAS ANTITANQUE" icone="⚠️" lado="dir" y={820} larg={680} />
    </>
  );
};

// ---------- C3. Júkov e Vassilevski planejam em segredo ----------
export const C3Jukov: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.08, 60, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2e2a24" />
        <circle cx={1300} cy={380} r={500} fill="#ffd9a0" opacity="0.07" />
        <g transform="translate(980 220) rotate(3)">
          <rect x="0" y="0" width="760" height="520" fill="#e6dcc0" />
          <path d="M520 0 Q480 160 560 300 Q600 420 520 520" stroke="#4f86a8" strokeWidth="12" fill="none" />
          <ellipse cx="470" cy="260" rx="90" ry="60" fill={CINZA} opacity="0.6" />
          <path d={`M150 60 Q${300} 160 ${300 + entre(t, 2.0, 4.5) * 120} 230`} stroke={VERMELHO} strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d={`M680 470 Q${560} 380 ${560 - entre(t, 2.5, 5.0) * 120} 300`} stroke={VERMELHO} strokeWidth="22" fill="none" strokeLinecap="round" />
        </g>
        <BustoM id="jukov" x={520} y={660} s={1.25} pose={{ olhar: 0.6, sobrancelha: 3 }} semente={2} />
      </Camera>
      <Rotulo x={130} y={110} nome="JÚKOV E VASSILEVSKI" sub="OS GENERAIS QUE PLANEJAM O CONTRA-ATAQUE" em={0.6} ate={dur + 0.2} tam={64} />
      <TextoPop texto="EM SEGREDO" em={3.8} ate={dur + 0.2} x={1360} y={900} tam={110} fundo="rgba(140,20,20,0.9)" rot={-6} />
    </>
  );
};

// ---------- C4. Operação Urano: a pinça ----------
export const C4Urano: Cena = ({ dur }) => {
  const t = useT();
  const cam = useFoco([43.6, 48.9, 3.4], [43.9, 48.7, 4.6], 0, dur);
  const e = E(cam.z);
  const n = entre(t, 4.9, 10.0), s = entre(t, 6.4, 11.0);
  return (
    <>
      <Camera {...cam}>
        <MapaLeste>
          <Area pontos={BOLSAO} cor={CINZA} op={0.55} traco={5 * e} />
          <Area pontos={ROMENOS_N} cor="#c99a2e" op={0.6 * (1 - n * 0.7)} traco={5 * e} />
          <Area pontos={ROMENOS_S} cor="#c99a2e" op={0.6 * (1 - s * 0.7)} traco={5 * e} />
          <Seta pontos={URANO_N} progresso={n} cor={VERMELHO} larg={30 * e} />
          <Seta pontos={URANO_S} progresso={s} cor={VERMELHO} larg={30 * e} />
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" tam={30 * e} />
          <CidadeL lon={43.53} lat={48.69} nome="Kalach" em={13.0} tam={34 * e} lado={-1} destaque={t > 13.2} />
        </MapaLeste>
      </Camera>
      <Hud titulo="19 DE NOVEMBRO" linha="OPERAÇÃO URANO" em={0.4} ate={4.6} />
      <Lista itens={[[4.9, "⬇️ PRIMEIRO, AO NORTE"], [6.4, "⬆️ NO DIA SEGUINTE, AO SUL"]]} ate={8.0} x={130} y={140} tam={60} />
      <Cartao em={8.2} ate={12.6} titulo="CENTENAS DE MILHARES" texto="DE SOLDADOS ROMPEM AS LINHAS ROMENAS" icone="★" lado="dir" y={820} larg={680} />
      <Selo texto="23" sub="DE NOVEMBRO · AS PONTAS SE ENCONTRAM" em={12.9} ate={dur + 0.2} x={1640} y={250} r={140} />
      <Flash em={14.3} cor={VERMELHO} />
    </>
  );
};

// ---------- C5. O caçador vira presa ----------
export const C5Presa: Cena = ({ dur }) => {
  const t = useT();
  const cam = useFoco([43.9, 48.7, 4.6], [44.1, 48.75, 6.2], 0, dur);
  const e = E(cam.z);
  const anel = entre(t, 0.4, 2.2);
  return (
    <>
      <Camera {...cam} tremor={interpolate(t, [0.4, 0.6, 1.4], [0, 10, 0], cl)}>
        <MapaLeste>
          <Area pontos={BOLSAO} cor={CINZA} op={0.6} traco={5 * e} />
          <Area pontos={[[43.15, 49.25], [44.3, 49.4], [45.0, 49.0], [44.85, 48.25], [43.9, 48.1], [43.2, 48.5]]} cor={VERMELHO} op={0.12} k={anel} borda={VERMELHO} tracejado traco={9 * e} />
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" tam={30 * e} />
        </MapaLeste>
      </Camera>
      <TextoPop texto="O CAÇADOR VIRA PRESA." em={0.2} ate={2.9} y={170} tam={120} fundo="rgba(140,20,20,0.9)" />
      <Contador rotulo="SOLDADOS DO EIXO CERCADOS" valor={250000} em={3.0} ate={dur + 0.2} contar={1.3} />
      <Cartao em={4.6} ate={dur + 0.2} titulo="250 A 300 MIL" texto="PRESOS DENTRO DE STALINGRADO" icone="⭕" lado="esq" y={820} />
    </>
  );
};

// ---------- C6. Paulus quer sair, Hitler proíbe ----------
export const C6Proibe: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.04, 0, 0, [[0, 1, 0, 0], [2.4, 1, 0, 0], [3.0, 1.12, -300, 30]]);
  return (
    <>
      <Camera {...cam} tremor={interpolate(t, [2.6, 2.8, 3.6], [0, 12, 0], cl)}>
        <rect x={-400} y={-400} width={W / 2 + 400} height={H + 800} fill="#4c5560" />
        <rect x={W / 2} y={-400} width={W / 2 + 400} height={H + 800} fill="#3a3c40" />
        <path d={`M${W / 2 - 30} -400 L${W / 2 + 30} -400 L${W / 2 + 10} ${H + 400} L${W / 2 - 50} ${H + 400}Z`} fill="#1a1412" />
        <Particulas n={40} cor="#fff" tam={3} vel={50} vento={-20} semente="c6" />
        <BustoM id="paulus" x={520} y={660} s={1.15} pose={{ olhar: 0.6, sobrancelha: t > 2.6 ? 12 : 4 }} semente={2} />
        <BustoM id="hitler" x={1400} y={660} s={1.15} pose={{ olhar: -0.6, sobrancelha: -2, boca: t > 2.6 && t < 3.6 ? 0.8 : 0 }} semente={5} />
      </Camera>
      <Cartao em={0.3} ate={2.6} titulo="ROMPER O CERCO?" texto="O PEDIDO DE PAULUS" icone="↗️" lado="esq" y={860} />
      <TextoPop texto="PROIBIDO!" em={2.6} ate={4.0} x={1400} y={220} tam={170} fundo="rgba(140,20,20,0.92)" rot={-8} />
      <Flash em={2.6} cor={VERMELHO} />
      <Cartao em={4.0} ate={dur + 0.2} titulo="FIQUEM ONDE ESTÃO" texto="A ORDEM PARA O 6º EXÉRCITO" icone="✋" lado="dir" y={860} />
    </>
  );
};

// ---------- C7. Göring promete a ponte aérea ----------
export const C7Goring: Cena = ({ dur }) => {
  const t = useT();
  const preciso = entre(t, 7.3, 8.6), entregue = entre(t, 11.7, 13.0);
  const graf = entre(t, 6.9, 7.4);
  const cam = useMovK(dur, 1, 1.05, 0, 0, [[0, 1, 0, 0], [6.6, 1, 0, 0], [7.2, 1, 280, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="c7" cores={["#7d95b0", "#d9d2c0"]} ate={H} />
        {[0, 1, 2].map((i) => <Aviao key={i} x={-300 + ((t * 120 + i * 500) % 2400)} y={180 + i * 110} s={0.6 - i * 0.1} tipo="ju52" cor="#7a7f6c" />)}
        <BustoM id="goring" x={1400} y={660} s={1.25} pose={{ sorriso: t < 5.2 ? 0.7 : 0.1, olhar: -0.5 }} semente={3} />
      </Camera>
      <Rotulo x={130} y={110} nome="HERMANN GÖRING" sub="CHEFE DA LUFTWAFFE" em={0.4} ate={4.8} tam={66} />
      <Cartao em={2.4} ate={5.0} titulo="A PROMESSA" texto="ABASTECER O EXÉRCITO PELO AR" icone="✈️" lado="esq" y={820} />
      <TextoPop texto="IMPOSSÍVEL." em={5.3} ate={6.9} y={260} x={640} tam={150} cor="#ffb0a0" />
      <div style={{ position: "absolute", left: 160, top: 260, width: 1100, opacity: graf, fontFamily: FONTE }}>
        <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: 2, color: OURO, marginBottom: 20 }}>SUPRIMENTOS POR DIA (TONELADAS)</div>
        {[["NECESSÁRIO", 300, preciso, "#fff8ea", "300+"], ["ENTREGUE (MÉDIA)", 100, entregue, "#e2541f", "~100"]].map(([nome, v, k, cor, rot]) => (
          <div key={String(nome)} style={{ marginBottom: 34 }}>
            <div style={{ fontWeight: 900, fontSize: 40, color: "#fff8ea", textShadow: "0 2px 10px rgba(0,0,0,.6)" }}>{nome}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ height: 70, width: (Number(v) / 300) * 900 * Number(k), background: String(cor), borderRadius: 8, boxShadow: "0 8px 20px rgba(0,0,0,.35)" }} />
              <div style={{ fontWeight: 900, fontSize: 64, color: "#fff8ea", opacity: Number(k), textShadow: "0 2px 10px rgba(0,0,0,.6)" }}>{rot}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

// ---------- C8. O inverno ----------
export const C8Inverno: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.04, 1.14, 0, 40, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="c8" cores={["#7d8a96", "#c9d3da", "#e8edf0"]} ate={900} />
        <g opacity="0.8"><CidadeRuina x0={-300} x1={W + 300} base={760} semente="c8" escala={0.8} /></g>
        <rect x={-300} y={740} width={W + 600} height={600} fill={NEVE} />
        <Escombros x0={100} x1={600} base={860} alt={60} semente="c8e" />
        <circle cx={1050} cy={960} r="30" fill="#e2541f" opacity={0.7 + 0.3 * Math.sin(t * 9)} />
        <Chamas x={1050} y={970} larg={60} alt={50} semente="c8f" />
        {[[800, 990, 1], [920, 1010, -1], [1180, 1000, -1], [1300, 985, 1], [700, 960, 1]].map(([x, y, d], i) => (
          <Soldado key={i} x={x} y={y} s={1.1} t={t} tipo="alemao" pose="frio" dir={d as 1 | -1} fase={i} />
        ))}
        <Particulas n={180} cor="#fff" tam={4} vel={140} vento={-120} semente="c8n" />
      </Camera>
      <Contador rotulo="GRAUS CELSIUS" valor={30} prefixo="−" em={1.4} ate={dur + 0.2} contar={1.2} cor="#cfe6ff" />
      <TextoPop texto="O INVERNO CHEGA" em={0.1} ate={1.4} y={230} tam={110} fundo="rgba(26,40,70,0.88)" />
      <Cartao em={3.5} ate={dur + 0.2} titulo="COMEM OS CAVALOS" texto="DEPOIS... O QUE ENCONTRAM" icone="🐴" lado="esq" y={820} />
    </>
  );
};

// ---------- C9. Manstein para a 50 km ----------
export const C9Manstein: Cena = ({ dur }) => {
  const t = useT();
  const cam = useFoco([43.6, 48.3, 3.6], [43.8, 48.25, 4.8], 0, 9);
  const e = E(cam.z);
  const avanco = entre(t, 2.4, 9.0) * (1 - entre(t, 14.2, 15.6) * 0.6);
  const janela = entre(t, 14.0, 15.2);
  return (
    <>
      <Camera {...cam}>
        <MapaLeste>
          <Area pontos={BOLSAO} cor={CINZA} op={0.6} traco={5 * e} />
          <Area pontos={[[43.15, 49.25], [44.3, 49.4], [45.0, 49.0], [44.85, 48.25], [43.9, 48.1], [43.2, 48.5]]} cor={VERMELHO} op={0.1} borda={VERMELHO} tracejado traco={8 * e} />
          <Seta pontos={[[42.6, 47.05], [43.15, 47.63], [43.55, 47.95], [43.8, 48.12]]} progresso={avanco} cor={CINZA} larg={26 * e} />
          <g opacity={entre(t, 6.9, 7.4) * (1 - janela)}>
            {(() => {
              const a = [43.8, 48.12] as const, b = [44.0, 48.36] as const;
              const [ax, ay] = proj(a[0], a[1]), [bx, by] = proj(b[0], b[1]);
              return <g><line x1={ax} y1={ay} x2={bx} y2={by} stroke="#2a1d10" strokeWidth={4 * e} strokeDasharray={`${8 * e} ${6 * e}`} /><text x={(ax + bx) / 2 + 12 * e} y={(ay + by) / 2} fontFamily={FONTE} fontWeight={900} fontSize={34 * e} fill="#2a1d10" stroke="#f3e6c8" strokeWidth={5 * e} paintOrder="stroke">~50 KM</text></g>;
            })()}
          </g>
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" tam={28 * e} />
          <CidadeL lon={43.15} lat={47.63} nome="Kotelnikovo" em={1.2} tam={26 * e} lado={-1} />
        </MapaLeste>
      </Camera>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={entre(t, 0.4, 1.0) * (1 - entre(t, 6.5, 7.0))}><BustoM id="manstein" x={300} y={840} s={0.85} pose={{ olhar: 0.6 }} semente={4} /></g>
      </svg>
      <Rotulo x={560} y={760} nome="ERICH VON MANSTEIN" sub="DEZEMBRO · ABRIR UM CORREDOR" em={0.6} ate={6.6} tam={56} />
      <TextoPop texto="E PARAM." em={9.1} ate={10.3} y={200} tam={140} cor="#fff8ea" />
      <Cartao em={10.3} ate={13.9} titulo="SEM ORDEM DE SAIR" texto="O 6º EXÉRCITO NÃO VAI AO ENCONTRO" icone="⛔" lado="dir" y={820} larg={640} />
      <TextoPop texto="A JANELA SE FECHA" em={14.1} ate={dur + 0.2} y={200} tam={120} fundo="rgba(26,18,14,0.88)" cor={OURO} />
    </>
  );
};

// ---------- C10. Janeiro: Paulus recusa, o bolsão encolhe ----------
export const C10Janeiro: Cena = ({ dur }) => {
  const t = useT();
  const enc = entre(t, 3.6, dur);
  const cam = useFoco([44.1, 48.75, 5.2], [44.4, 48.72, 7.5], 0, dur);
  const e = E(cam.z);
  const c = proj(44.5, 48.7);
  return (
    <>
      <Camera {...cam}>
        <MapaLeste terra="#e8e4dc">
          <g transform={`translate(${c[0]} ${c[1]}) scale(${1 - enc * 0.55}) translate(${-c[0]} ${-c[1]})`}>
            <Area pontos={BOLSAO} cor={CINZA} op={0.65} traco={5 * e} />
          </g>
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" tam={26 * e} />
        </MapaLeste>
      </Camera>
      <Hud titulo="JANEIRO DE 1943" linha="OS SOVIÉTICOS OFERECEM A RENDIÇÃO" em={0.2} ate={2.7} />
      <TextoPop texto="PAULUS RECUSA" em={2.8} ate={4.2} y={230} tam={130} fundo="rgba(26,18,14,0.88)" />
      <Cartao em={4.3} ate={dur + 0.2} titulo="O BOLSÃO ENCOLHE" texto="A CADA DIA" icone="⭕" lado="dir" y={820} />
    </>
  );
};

// ---------- C11. Feridos nos porões ----------
export const C11Porao: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.06, 1.14, -40, 0, [[0, 1, 0, 0]]);
  const luz = 0.75 + 0.25 * Math.sin(t * 7) * Math.sin(t * 2.3);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#16120f" />
        <circle cx={960} cy={380} r={520} fill="#ffcf80" opacity={0.12 * luz} />
        <line x1={960} y1={-100} x2={960} y2={300} stroke="#333" strokeWidth="4" />
        <circle cx={960} cy={320} r="22" fill="#ffd66b" opacity={luz} />
        <rect x={-400} y={820} width={W + 800} height={400} fill="#211b16" />
        {[[420, 880], [760, 900], [1120, 880], [1460, 900]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="-160" y="-30" width="320" height="40" rx="12" fill="#5a5448" />
            <path d="M-130 -30 Q0 -70 120 -30Z" fill="#6d7363" />
            <circle cx="-140" cy="-50" r="26" fill="#d9b08a" />
            <rect x="-160" y="-72" width="44" height="14" rx="6" fill="#efe6d6" />
          </g>
        ))}
      </Camera>
      <Cartao em={0.4} ate={dur + 0.2} titulo="FERIDOS NOS PORÕES" texto="SEM REMÉDIO · SEM COMIDA" icone="🩹" lado="esq" y={140} />
    </>
  );
};

// ---------- C12. Hitler promove Paulus a marechal ----------
export const C12Marechal: Cena = ({ dur }) => {
  const t = useT();
  const promo = t > 4.6;
  const cam = useMovK(dur, 1, 1.06, 0, 0, [[0, 1, 0, 0], [4.4, 1, 0, 0], [5.0, 1.15, 260, 40], [7.0, 1.15, 260, 40], [7.8, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2a2420" />
        <circle cx={520} cy={420} r={460} fill="#ffd9a0" opacity="0.08" />
        <BustoM id="paulus" x={520} y={660} s={1.3} pose={{ olhar: 0.5, sobrancelha: promo ? 10 : 2 }} extra={promo ? { objeto: "bastao" } : {}} semente={2} />
      </Camera>
      <Flash em={4.6} cor="#ffd66b" />
      <Hud titulo="30 DE JANEIRO DE 1943" linha="HITLER PROMOVE PAULUS" em={0.4} ate={4.4} />
      <Selo texto="★" sub="MARECHAL DE CAMPO" em={5.0} ate={7.0} x={1200} y={380} r={150} cor="#8a6a1a" />
      <TextoPop texto="NÃO É UM PRÊMIO." em={7.2} ate={8.5} x={1300} y={300} tam={110} fundo="rgba(26,18,14,0.88)" />
      <Cartao em={8.5} ate={12.6} titulo="NENHUM MARECHAL ALEMÃO" texto="JAMAIS TINHA SE RENDIDO" icone="🎖️" lado="dir" y={760} larg={640} />
      <Citacao texto="Lute até o fim, ou morra antes de se render." tag="A MENSAGEM DE HITLER" em={12.8} ate={dur + 0.2} x={1000} y={300} tam={60} vel={26} />
    </>
  );
};

// ---------- C13. Paulus se rende ----------
export const C13Rendicao: Cena = ({ dur }) => {
  const t = useT();
  const baixa = entre(t, 1.8, 2.6);
  const cam = useMovK(dur, 1.0, 1.1, 0, 30, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="c13" cores={["#7d8a96", "#c9d3da"]} ate={H} />
        <g opacity="0.7"><CidadeRuina x0={-300} x1={W + 300} base={800} semente="c13" escala={0.8} /></g>
        <rect x={-300} y={790} width={W + 600} height={500} fill={NEVE} />
        <Bandeira x={1500} y={900} cor="#f4f4ef" t={t} alt={360 * entre(t, 2.2, 3.4) + 10} larg={150} />
        <BustoM id="paulus" x={720} y={680} s={1.25} pose={{ cabeca: -8 * baixa, olhar: -0.3 * baixa, piscar: baixa > 0.5 ? 0.85 : 0 }} semente={3} />
        <Particulas n={80} cor="#fff" tam={4} vel={60} vento={-20} semente="c13n" />
      </Camera>
      <Hud titulo="31 DE JANEIRO DE 1943" linha="NO DIA SEGUINTE" em={0.2} ate={dur + 0.2} />
      <TextoPop texto="PAULUS SE RENDE" em={2.4} ate={4.2} x={1150} y={330} tam={120} fundo="rgba(26,18,14,0.88)" />
      <Flash em={2.4} />
      <Cartao em={4.3} ate={dur + 0.2} titulo="2 DE FEVEREIRO" texto="O NORTE DA CIDADE TAMBÉM PARA" icone="🏳️" lado="dir" y={820} />
    </>
  );
};

// ---------- C14. Os prisioneiros ----------
export const C14Prisioneiros: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1.0, 1.06, -100, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="c14" cores={["#8a95a0", "#d5dce1"]} ate={800} />
        <rect x={-400} y={640} width={W + 800} height={700} fill={NEVE} />
        <path d="M-400 760 Q900 700 2400 740 L2400 820 Q900 780 -400 840Z" fill="#d7dee3" />
        {Array.from({ length: 26 }, (_, i) => {
          const fila = i % 2, x = ((i * 120 + t * 45) % 3300) - 500, y = 790 + fila * 28 - x * 0.02;
          return <Soldado key={i} x={x} y={y} s={0.55 - fila * 0.04} t={t} tipo="alemao" pose="anda" fase={i * 0.7} />;
        })}
        <Soldado x={1300 + t * 45} y={860} s={0.75} t={t} tipo="sovietico" pose="anda" fase={1} />
        <Particulas n={120} cor="#fff" tam={4} vel={80} vento={-40} semente="c14n" />
      </Camera>
      <Contador rotulo="PRISIONEIROS" valor={91000} prefixo="~" em={0.6} ate={6.0} contar={1.6} />
      <TextoPop texto="A MAIORIA NUNCA VOLTA PARA CASA" em={3.2} ate={6.0} y={300} tam={78} fundo="rgba(26,18,14,0.85)" />
      <Contador rotulo="VOLTAM PARA A ALEMANHA" valor={5000} prefixo="SÓ ~" em={6.2} ate={dur + 0.2} contar={1.4} cor="#ffb0a0" />
      <Selo texto="1955" sub="OS ÚLTIMOS VOLTAM" em={12.8} ate={dur + 0.2} x={300} y={300} r={140} cor="#4a4a52" />
    </>
  );
};

// ---------- C15. O custo: mais de um milhão de baixas ----------
export const C15Baixas: Cena = ({ dur }) => {
  const t = useT();
  const n = Math.floor(interpolate(t, [0.4, 8.8], [0, 900], cl));
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#1d1a18" />
        {Array.from({ length: n }, (_, i) => {
          const col = i % 45, lin = Math.floor(i / 45);
          return <rect key={i} x={140 + col * 37} y={260 + lin * 36} width="20" height="26" rx="8" fill={i % 3 === 0 ? "#8a8f80" : "#b8202a"} opacity={0.85} />;
        })}
      </Camera>
      <Rotulo x={130} y={100} nome="OS DOIS LADOS" sub="MORTOS, FERIDOS E CAPTURADOS" em={0.4} ate={dur + 0.2} tam={60} />
      <Contador rotulo="BAIXAS (ESTIMATIVAS)" valor={1000000} prefixo="+" em={4.6} ate={dur + 0.2} contar={1.4} />
      <TextoPop texto="ALGUMAS PERTO DE 2 MILHÕES" em={7.2} ate={8.8} y={560} tam={86} fundo="rgba(26,18,14,0.9)" cor={OURO} />
      <Cartao em={8.9} ate={dur + 0.2} titulo="ENTRE AS MAIS SANGRENTAS" texto="DA HISTÓRIA DA HUMANIDADE" icone="🕯️" lado="esq" y={840} larg={640} />
    </>
  );
};

// ---------- C16. Luto na Alemanha ----------
export const C16Luto: Cena = ({ dur }) => {
  const t = useT();
  const k = entre(t, 0.2, 1.0);
  const cam = useMovK(dur, 1.0, 1.08, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#3a342e" />
        <g transform={`translate(960 560) rotate(${-4 + k * 2}) scale(${0.7 + 0.3 * k})`} opacity={k}>
          <rect x="-520" y="-400" width="1040" height="800" fill="#000" opacity="0.3" transform="translate(16 20)" />
          <rect x="-520" y="-400" width="1040" height="800" fill="#e9e2d0" />
          <rect x="-520" y="-400" width="1040" height="800" fill="none" stroke="#111" strokeWidth="34" />
          <text x="0" y="-270" textAnchor="middle" fontFamily={SERIFA} fontStyle="italic" fontWeight={600} fontSize="54" fill="#111">fevereiro de 1943</text>
          <text x="0" y="-150" textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize="110" fill="#111">3 DIAS DE LUTO</text>
          <text x="0" y="-60" textAnchor="middle" fontFamily={FONTE} fontWeight={800} fontSize="60" fill="#333">NACIONAL</text>
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-440 + (i % 2) * 470} y={10 + Math.floor(i / 2) * 70} width="410" height="18" rx="8" fill="#bdb49e" />)}
        </g>
      </Camera>
      <Rotulo x={130} y={110} nome="NA ALEMANHA" sub="O GOVERNO DECRETA" em={0.2} ate={3.2} tam={60} />
      <Cartao em={3.4} ate={dur + 0.2} titulo="A PROPAGANDA NÃO ESCONDE" texto="A DERROTA, DESTA VEZ" icone="📻" lado="dir" y={860} larg={620} />
    </>
  );
};

// ---------- C17. A direção muda: até Berlim ----------
export const C17Berlim: Cena = ({ dur }) => {
  const t = useT();
  const cam = useFoco([44.0, 49.0, 2.6], [30.0, 52.5, 1.0], 0.2, 7.5);
  const e = E(cam.z);
  return (
    <>
      <Camera {...cam}>
        <MapaLeste>
          <Seta pontos={[[44.3, 48.8], [39.5, 49.5], [34, 51], [27, 52.3], [20, 52.6], [14.2, 52.5]]} progresso={entre(t, 7.6, 12.8)} cor={VERMELHO} larg={30 * e} />
          <Seta pontos={[[42.0, 49.6], [36, 50.8], [28, 52.2], [17, 52.8]]} progresso={entre(t, 8.4, 12.4) * 0.9} cor={CINZA} larg={14 * e} />
          <CidadeL lon={44.5} lat={48.7} nome="Stalingrado" tam={30 * e} />
          <CidadeL lon={13.4} lat={52.5} nome="BERLIM" em={11.6} tam={40 * e} destaque={t > 12.6} />
        </MapaLeste>
      </Camera>
      <TextoPop texto="NÃO TERMINA A GUERRA" em={0.2} ate={2.1} y={170} tam={100} fundo="rgba(26,18,14,0.88)" />
      <Cartao em={2.2} ate={6.0} titulo="MAIS DE 2 ANOS" texto="DE COMBATES PELA FRENTE" icone="⏳" lado="dir" y={820} />
      <TextoPop texto="MAS A DIREÇÃO MUDA" em={6.1} ate={7.6} y={170} tam={110} cor={OURO} />
      <Lista itens={[[7.8, "⬅️ OS ALEMÃES RECUAM"]]} ate={12.5} x={130} y={140} tam={64} />
      <Selo texto="1945" sub="ATÉ BERLIM" em={12.7} ate={dur + 0.2} x={1640} y={260} r={140} />
    </>
  );
};

// ---------- C18. Hoje: Volgogrado e a Pátria-Mãe Chama ----------
export const C18Patria: Cena = ({ dur }) => {
  const t = useT();
  const sobe = entre(t, 2.6, 9.6);
  const cam = { z: 1.5 - 0.5 * entre(t, 9.8, 13.0), x: 0, y: -420 + sobe * 700 - entre(t, 9.8, 13.0) * 280 };
  return (
    <>
      <Camera {...cam}>
        <Ceu id="c18" cores={["#5f8fb8", "#bcd3e2", "#f2dcb8"]} ate={1100} />
        <rect x={-800} y={-1400} width={W + 1600} height={1600} fill="#5f8fb8" />
        <Nuvem2 x={300 + t * 10} y={-200} /><Nuvem2 x={1500 - t * 8} y={60} />
        <path d={onda(900, 5, 0.01, t, 1600)} fill="#4f7e98" transform="scale(1.6 1) translate(-300 0)" />
        <Colina x={960} base={1040} larg={2400} alt={300} cor="#7f945c" />
        <Colina x={960} base={1040} larg={1400} alt={260} cor="#6f8450" />
        <rect x={-800} y={1030} width={W + 1600} height={600} fill="#6f8450" />
        <Estatua x={960} base={790} s={1.25} />
      </Camera>
      <Hud titulo="HOJE" linha="A CIDADE SE CHAMA VOLGOGRADO" em={0.4} ate={2.7} />
      <Rotulo x={130} y={110} nome="MAMAIEV KURGAN" sub="A ESTÁTUA OLHA PARA O VOLGA" em={2.9} ate={9.6} tam={62} />
      <Rotulo x={130} y={110} nome="A PÁTRIA-MÃE CHAMA" sub="85 METROS · INAUGURADA EM 1967" em={9.9} ate={13.4} tam={70} />
      <Lista itens={[[13.6, "🛢️ COMEÇOU POR PETRÓLEO"], [16.0, "★ VIROU UMA LUTA POR UM NOME"], [18.9, "🌍 MUDOU O RUMO DO SÉCULO XX"]]} ate={dur + 0.2} x={130} y={150} tam={62} />
    </>
  );
};
const Nuvem2: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path transform={`translate(${x} ${y}) scale(1.3)`} d="M-150 30 Q-150 -10 -100 -10 Q-90 -60 -30 -55 Q10 -95 70 -60 Q130 -70 140 -10 Q180 -5 180 30Z" fill="#fffaf0" opacity="0.9" />
);

// ---------- C19. Encerramento: Dia D nos comentários, like, inscrição, sino ----------
export const C19Final: Cena = ({ dur }) => {
  const t = useT();
  const cx = entre(t, 1.2, 1.8), dig = Math.floor(interpolate(t, [9.4, 10.0], [0, 5], cl));
  const like = entre(t, 16.2, 16.7), insc = entre(t, 17.5, 18.0), sino = entre(t, 19.4, 19.9);
  const fim = entre(t, 26.0, 26.8);
  const cam = useMovK(dur, 1.0, 1.06, 0, 0, [[0, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="c19" cores={["#20191a", "#3a2c26"]} ate={H} />
        <g opacity="0.3"><CidadeRuina x0={-300} x1={W + 300} base={1040} semente="c19" escala={0.9} /></g>
        <Particulas n={40} cor="#ffb347" tam={3} vel={-30} vento={10} semente="c19p" />
      </Camera>
      {t < 15.8 && (
        <div style={{ position: "absolute", left: 360, top: 300, width: 1200, opacity: cx * (1 - entre(t, 15.3, 15.8)), transform: `translateY(${(1 - cx) * 40}px)`, fontFamily: FONTE }}>
          <div style={{ fontWeight: 900, fontSize: 60, color: "#fff8ea", marginBottom: 24 }}>💬 E AGORA, EU QUERO SABER DE VOCÊ</div>
          <div style={{ background: "#fff8ea", borderRadius: 18, padding: "30px 40px", display: "flex", alignItems: "center", gap: 26, boxShadow: "0 16px 40px rgba(0,0,0,.5)" }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: OURO }} />
            <div style={{ fontWeight: 800, fontSize: 64, color: "#2a1d10" }}>{"Dia D".slice(0, dig)}<span style={{ opacity: Math.sin(t * 8) > 0 ? 1 : 0 }}>|</span></div>
          </div>
          <div style={{ marginTop: 26, fontWeight: 800, fontSize: 40, color: OURO, opacity: entre(t, 11.0, 11.5) }}>SE O PEDIDO FOR GRANDE, ELE É O PRÓXIMO</div>
        </div>
      )}
      {t >= 15.8 && t < 26.8 && (
        <div style={{ position: "absolute", left: 0, width: W, top: 330, textAlign: "center", fontFamily: FONTE, opacity: 1 - fim }}>
          <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * like})`, opacity: like, background: t > 17 ? "#2f6fd8" : "#fff8ea", color: t > 17 ? "#fff" : "#2a1d10", borderRadius: 80, padding: "24px 56px", fontWeight: 900, fontSize: 72, margin: 20 }}>👍 GOSTEI</span>
          <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * insc})`, opacity: insc, background: t > 18.5 ? "#6b6b6b" : "#cc0000", color: "#fff", borderRadius: 18, padding: "24px 56px", fontWeight: 900, fontSize: 72, margin: 20 }}>{t > 18.5 ? "✓ INSCRITO" : "INSCREVA-SE"}</span>
          <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * sino}) rotate(${Math.sin(t * 20) * 14 * sino * Math.exp(-(t - 19.4))}deg)`, opacity: sino, fontSize: 110, margin: 20 }}>🔔</span>
          <div style={{ marginTop: 30, fontWeight: 900, fontSize: 64, color: OURO, opacity: entre(t, 22.4, 22.9) }}>TODA SEMANA, UMA NOVA HISTÓRIA QUE MUDOU O MUNDO</div>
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
