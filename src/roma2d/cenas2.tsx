// Lote 2 (planos 10 a 18): da Via Ápia ao Vesúvio.
import { interpolate, random } from "remotion";
import {
  Cartao, TextoPop, Lista, Selo, Flash, useMovK, OURO as OURO_, Busto, Camera, Casario, Ceu, Chamas, CidadeMapa, Citacao, Colina, Contador, Figurante, Fumaca, H, Hud, MapaFundo,
  Nuvem, Particulas, Rota, Rotulo, Templo, W, cl, entre, onda, proj, useMov, useT,
} from "./kit16";
import type { Cena } from "./cenas1";

const useMapaFoco = (lon: number, lat: number, z0: number, z1: number, dur: number) => {
  const t = useT();
  const [px, py] = proj(lon, lat);
  const k = entre(t, 0, dur);
  return { z: z0 + (z1 - z0) * k, x: W / 2 - px, y: H / 2 - py };
};

// ---------- 10. Via Ápia ao entardecer ----------
export const P10ViaApia: Cena = ({ dur }) => {
  const cam = useMov(dur, 1, 1.07, 0, 0);
  const fuga: [number, number] = [960, 560];
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p10" cores={["#3a1418", "#8a2c1c", "#e07a3a"]} ate={600} />
        <circle cx="960" cy="560" r="120" fill="#f6b35c" opacity="0.8" />
        {[150, 600, 1350, 1800].map((x, i) => <Colina key={x} x={x} base={600} larg={700} alt={90 + i * 15} cor="#3a1a16" />)}
        <rect x={-300} y={590} width={W + 600} height={600} fill="#4a2a20" />
        <path d={`M${fuga[0] - 6} ${fuga[1] + 30} L${fuga[0] + 6} ${fuga[1] + 30} L1500 ${H + 60} L420 ${H + 60}Z`} fill="#6a4a3a" />
        {Array.from({ length: 16 }, (_, i) => {
          const k = Math.pow((i + 1) / 16, 1.8);
          return [-1, 1].map((lado) => {
            const x = fuga[0] + lado * (40 + k * 760), y = fuga[1] + 30 + k * 520, s = 0.12 + k * 1.3;
            return (
              <g key={`${i}${lado}`} transform={`translate(${x} ${y}) scale(${s})`} fill="#140a0a">
                <rect x="-6" y="-220" width="12" height="220" />
                <rect x="-60" y="-180" width="120" height="10" />
              </g>
            );
          });
        })}
      </Camera>
      <Hud titulo="VIA ÁPIA" linha="A ESTRADA QUE LEVAVA A ROMA" em={0.3} ate={dur} />
      <Contador rotulo="CRUCIFICADOS, SEGUNDO APIANO" valor={6000} em={0.4} contar={1.6} />
      <TextoPop texto="UM AVISO." em={4.6} ate={dur + 0.1} y={780} tam={110} fundo="rgba(26,10,10,0.85)" cor={OURO_} />
    </>
  );
};

// ---------- 11. Júlio César e as legiões ----------
export const P11Cesar: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.05, -30, 0, [[0, 1, 0, 0], [11.4, 1, 0, 0], [12.4, 1.15, -300, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p11" cores={["#8ea9c0", "#e3e6df"]} ate={720} />
        <Nuvem x={400 + t * 8} y={160} s={1.2} />
        {[300, 900, 1500].map((x) => <Colina key={x} x={x} base={720} larg={900} alt={120} cor="#93a37a" />)}
        <rect x={-300} y={710} width={W + 600} height={500} fill="#a8a06a" />
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 22 }, (_, c) => (
          <Figurante key={`${r}-${c}`} x={-60 + c * 92 + (r % 2) * 46} y={760 + r * 34} s={0.5 + r * 0.06} t={t} anda={false} tipo="soldado" lanca={c % 3 === 0} />
        )))}
        {[200, 700, 1100].map((x, i) => (
          <g key={x} transform={`translate(${x} ${700 + Math.sin(t * 1.4 + i) * 3})`}>
            <rect x="-4" y="-200" width="8" height="200" fill="#5a3a22" />
            <circle cx="0" cy="-210" r="18" fill="#d9a43a" />
            <path d="M-40 -215 Q0 -195 40 -215 L30 -205 Q0 -190 -30 -205Z" fill="#d9a43a" />
            <rect x="-34" y="-180" width="68" height="70" fill="#a3201c" />
          </g>
        ))}
        <Busto id="cesar" x={1400} y={640} s={1.3} semente={4} pose={{ olhar: -0.3 }} />
      </Camera>
      <Cartao em={0.5} ate={4.0} lado="esq" y={140} titulo="TANTO PODER, TANTA RIQUEZA" texto="E A REPÚBLICA COMEÇA A RACHAR" icone="💰" />
      <TextoPop texto="A REPÚBLICA RACHA" em={4.2} ate={7.0} x={700} y={460} tam={100} rot={-3} fundo="rgba(26,18,14,0.85)" />
      <Cartao em={5.8} ate={11.6} lado="esq" y={140} titulo="EXÉRCITOS FIÉIS AO GENERAL" texto="NÃO AO SENADO" icone="⚔️" />
      <Cartao em={14.8} ate={17.6} lado="esq" y={800} titulo="CONQUISTA A GÁLIA" texto="E VOLTA COM UM EXÉRCITO LEAL" icone="🗺️" />
      <TextoPop texto="ALGO PROIBIDO" em={17.6} ate={dur + 0.1} x={700} y={560} tam={100} cor="#e8473a" fundo="rgba(26,18,14,0.88)" />
      <Rotulo x={130} y={110} nome="CAIO JÚLIO CÉSAR" sub="O MAIS AMBICIOSO DOS GENERAIS" em={12.0} ate={dur} tam={72} />
    </>
  );
};

// ---------- 12a. Mapa: rumo ao Rubicão ----------
export const P12aMapaRubicao: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMapaFoco(11.5, 43.5, 2.5, 2.8, dur);
  return (
    <>
      <Camera {...cam}>
        <MapaFundo>
          <Rota pontos={[[6.5, 46.2], [9.2, 45.5], [11.3, 44.5], [12.2, 44.4], [12.42, 44.1], [12.8, 43.6], [12.6, 42.6], [12.48, 41.9]]} progresso={entre(t, 0.3, dur - 0.3)} />
          <CidadeMapa lon={12.42} lat={44.1} nome="RUBICÃO" em={0.8} tam={26} />
          <CidadeMapa lon={12.48} lat={41.9} nome="ROMA" em={0.5} tam={26} lado={-1} />
          <CidadeMapa lon={7.5} lat={46.3} nome="GÁLIA" em={0.2} tam={26} />
        </MapaFundo>
      </Camera>
      <Hud titulo="49 a.C." linha="CÉSAR MARCHA SOBRE ROMA" em={0.3} ate={dur} />
    </>
  );
};

// ---------- 12b. A travessia do Rubicão ----------
export const P12bRubicao: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.05, -40, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p12" cores={["#8ea9c0", "#dfe6e4"]} ate={700} />
        {[250, 900, 1600].map((x) => <Colina key={x} x={x} base={700} larg={900} alt={140} cor="#7d9a6a" />)}
        <rect x={-300} y={690} width={W + 600} height={80} fill="#6f8a55" />
        <path d={onda(770, 8, 0.01, t * 2)} fill="#4a7d9b" />
        {Array.from({ length: 16 }, (_, i) => <line key={i} x1={((random(`rb${i}`) * W + t * 90) % (W + 200)) - 100} y1={800 + (i % 6) * 40} x2={((random(`rb${i}`) * W + t * 90) % (W + 200)) - 20} y2={800 + (i % 6) * 40} stroke="#d2e6f0" strokeOpacity="0.5" strokeWidth="4" />)}
        {Array.from({ length: 12 }, (_, i) => {
          const x = ((i * 170 + t * 60) % 2200) - 200;
          return <g key={i} transform={`translate(0 ${30})`}><Figurante x={x} y={880} s={0.95} t={t} fase={i} tipo="soldado" lanca={i % 2 === 0} /></g>;
        })}
        <rect x={-300} y={880} width={W + 600} height={300} fill="#3d6f8d" opacity="0.85" />
      </Camera>
      <Hud titulo="49 a.C." linha="O RIO RUBICÃO" em={0.2} ate={1.0} />
      <Citacao texto="A sorte está lançada." tag="SEGUNDO SUETÔNIO" em={1.2} ate={dur + 0.2} x={240} y={130} tam={76} />
    </>
  );
};

// ---------- 13a. Ditador vitalício ----------
export const P13aDitador: Cena = ({ dur }) => {
  const cam = useMov(dur, 1.05, 1.12, 0, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p13a" cores={["#6a2a2a", "#2a1416"]} />
        <Templo x={960} base={980} larg={1500} alt={620} colunas={10} cor="#d8c8a8" />
        <Busto id="cesar" x={960} y={650} s={1.35} semente={5} pose={{ sobrancelha: 4 }} />
      </Camera>
      <Rotulo x={130} y={110} nome="DITADOR VITALÍCIO" sub="E O JURAMENTO DE NUNCA MAIS TER UM REI?" em={0.2} ate={dur} tam={72} />
    </>
  );
};

// ---------- 13b. Idos de Março ----------
export const P13bIdos: Cena = ({ dur }) => {
  const t = useT();
  const fecha = entre(t, 1, 7.5);
  const golpe = Math.max(0, 1 - Math.abs(t - 7.8) * 2.5);
  const caido = entre(t, 8, 9.5);
  const cam = useMovK(dur, 1, 1.08, 0, 0, [[0, 1, 0, 0], [7.4, 1, 0, 0], [7.9, 1.18, 0, 40], [10.5, 1.18, 0, 40], [11.5, 1.05, 0, 0], [17, 1.05, 0, 0], [18, 1.15, 0, 30], [28, 1.15, 0, 30], [29, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam} tremor={golpe * 18}>
        <Ceu id="p13b" cores={["#3a1416", "#1a0c0e"]} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 240 - 40} y="0" width="70" height="900" fill="#5a2a26" />)}
        <rect x={-300} y={880} width={W + 600} height={400} fill="#2a1814" />
        <g opacity={1 - caido * 0.85} transform={`translate(0 ${caido * 60})`}>
          <Busto id="cesar" x={960} y={660} s={1.25} semente={6} pose={{ olhos: 1 + golpe * 0.3, sobrancelha: 18 * Math.min(1, fecha * 1.2), piscar: caido > 0.6 ? 1 : 0, cabeca: caido * 8 }} />
        </g>
        {[-1, 1].map((lado) => [0, 1, 2].map((k) => (
          <Busto key={`${lado}${k}`} id="senador" x={960 + lado * (1100 + k * 210 - fecha * 680)} y={760 + k * 50} s={0.95 - k * 0.1} semente={7 + k} pose={{ cabeca: lado * -4, sobrancelha: -4 }} />
        )))}
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#a3201c" opacity={golpe * 0.45} />
      </Camera>
      <Hud titulo="44 a.C." linha="15 DE MARÇO · OS IDOS DE MARÇO" em={0.3} ate={7.5} />
      <Contador rotulo="FACADAS" valor={23} em={7.8} contar={1.0} cor="#e8473a" ate={15} />
      <Flash em={7.8} cor="#a3201c" />
      <Cartao em={11.0} ate={15.0} lado="esq" y={800} titulo="BRUTUS ESTAVA ENTRE ELES" texto="CÉSAR O TRATAVA QUASE COMO UM FILHO" icone="🗡️" />
      <TextoPop texto="UM DETALHE..." em={15.4} ate={17.2} y={420} tam={110} rot={-3} fundo="rgba(26,18,14,0.88)" cor={OURO_} />
      <Citacao texto="Até tu, Brutus?" tag="SHAKESPEARE, NÃO AS FONTES ANTIGAS" em={17.1} ate={23.0} x={240} y={130} tam={80} />
      <Cartao em={18.9} ate={23.0} y={800} titulo="SHAKESPEARE, 1599" texto="UMA PEÇA DE TEATRO, NÃO UMA FONTE ANTIGA" icone="🎭" />
      <TextoPop texto="QUASE EM SILÊNCIO" em={23.3} ate={27.3} y={330} tam={100} rot={-2} />
      <Cartao em={23.2} ate={27.3} y={800} titulo="SEGUNDO SUETÔNIO" texto="CÉSAR MORREU QUASE SEM DIZER NADA" icone="📜" />
      <Cartao em={27.4} ate={31.6} y={800} titulo="SÓ COMO BOATO, EM GREGO" texto="«KAÌ SÝ, TÉKNON?»" icone="🗣️" />
      <Cartao em={31.9} ate={dur + 0.1} y={800} titulo="QUERIAM SALVAR A REPÚBLICA" texto="CONSEGUIRAM EXATAMENTE O CONTRÁRIO" icone="🏛️" />
      <Citacao texto="Até tu, filho?" tag="BOATO REGISTRADO POR SUETÔNIO" em={29.3} ate={dur + 0.2} x={240} y={130} tam={80} />
    </>
  );
};

// ---------- 14a. Augusto ----------
export const P14aAugusto: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.05, 20, 0, [[0, 1, 0, 0], [9, 1, 0, 0], [10, 1.12, 250, 0], [15.5, 1.12, 250, 0], [16.5, 1, 0, 0]]);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p14a" cores={["#7fa9c9", "#e6ecea"]} ate={900} />
        <Nuvem x={1300 - t * 6} y={160} />
        <Templo x={1300} base={860} larg={900} alt={420} colunas={8} />
        <rect x={-300} y={904} width={W + 600} height={400} fill="#cdbb95" />
        <Busto id="augusto" x={560} y={640} s={1.3} semente={8} pose={{ sorriso: 0.3 }} />
      </Camera>
      <Rotulo x={1000} y={110} nome="OTAVIANO" sub="O HERDEIRO DE CÉSAR" em={0.4} ate={7.2} tam={72} />
      <Hud titulo="27 a.C." linha="AUGUSTO, O PRIMEIRO IMPERADOR" em={7.5} ate={dur} />
      <Cartao em={5.3} ate={9.4} y={800} titulo="VENCE TODOS OS RIVAIS" texto="INCLUSIVE MARCO ANTÔNIO E CLEÓPATRA" icone="🏆" />
      <Selo texto="27" sub="a.C. · VIRA AUGUSTO" em={9.6} ate={13.4} x={1560} y={440} />
      <Cartao em={11.2} ate={16.0} y={800} titulo="NUNCA SE CHAMA DE REI" texto="MANTÉM O SENADO E AS APARÊNCIAS" icone="🎭" />
      <TextoPop texto="NA PRÁTICA: IMPERADOR" em={16.3} ate={dur + 0.1} x={1240} y={560} tam={84} rot={-2} fundo="rgba(139,26,26,0.92)" />
    </>
  );
};

// ---------- 14b. Pax Romana: estradas pelo império ----------
const DESTINOS: [number, number, string][] = [[-0.38, 39.47, ""], [2.35, 48.85, ""], [-0.12, 51.5, ""], [16.37, 48.21, ""], [28.98, 41.01, "BIZÂNCIO"], [36.2, 33.5, ""], [31.24, 30.04, "ALEXANDRIA"], [10.2, 36.8, "CARTAGO"], [-6.0, 37.4, ""], [23.7, 37.98, "ATENAS"]];
export const P14bPax: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMapaFoco(14, 40, 1.15, 1.25, dur);
  const [rx, ry] = proj(12.48, 41.9);
  return (
    <>
      <Camera {...cam}>
        <MapaFundo>
          {DESTINOS.map(([lo, la], i) => {
            const [x, y] = proj(lo, la);
            const k = entre(t, 0.4 + i * 0.35, 1.6 + i * 0.35);
            return <line key={i} x1={rx} y1={ry} x2={rx + (x - rx) * k} y2={ry + (y - ry) * k} stroke="#8b1a1a" strokeWidth="5" strokeDasharray="10 8" />;
          })}
          {DESTINOS.filter((d) => d[2]).map(([lo, la, n], i) => <CidadeMapa key={n} lon={lo} lat={la} nome={n} em={1.5 + i * 0.5} tam={26} />)}
          <CidadeMapa lon={12.48} lat={41.9} nome="ROMA" em={0.1} tam={30} lado={-1} />
        </MapaFundo>
      </Camera>
      <Rotulo x={130} y={110} nome="PAX ROMANA" sub="CERCA DE DOIS SÉCULOS DE RELATIVA ESTABILIDADE" em={0.3} ate={8.6} tam={72} />
      <Lista itens={[[4.0, "ESTRADAS"], [4.7, "AQUEDUTOS"], [5.7, "COMÉRCIO DO ATLÂNTICO AO ORIENTE"]]} ate={8.6} y={330} tam={60} />
      <Rotulo x={130} y={110} nome="NEM AUGUSTO ERA INVENCÍVEL" em={8.8} ate={dur} tam={60} />
    </>
  );
};

// ---------- 15. Teutoburgo ----------
export const P15Teutoburgo: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.06, -40, 0);
  return (
    <>
      <Camera {...cam}>
        <Ceu id="p15" cores={["#3a4a42", "#6f7f72"]} />
        {Array.from({ length: 26 }, (_, i) => {
          const x = -100 + i * 85 + random(`tx${i}`) * 40, h = 500 + random(`th${i}`) * 250;
          return <path key={i} d={`M${x - 70} 860 L${x} ${860 - h} L${x + 70} 860Z`} fill={i % 2 ? "#22362a" : "#1b2c22"} />;
        })}
        <rect x={-300} y={850} width={W + 600} height={400} fill="#2a3326" />
        {[760, 960, 1160].map((x, i) => {
          const k = Math.max(0, t - 4 - i * 0.6);
          const giro = Math.min(80, k * k * 60) * (i === 1 ? -1 : 1);
          return (
            <g key={x} transform={`rotate(${giro} ${x} 880)`}>
              <rect x={x - 5} y={600} width="10" height="280" fill="#5a3a22" />
              <circle cx={x} cy={585} r="22" fill="#d9a43a" />
              <path d={`M${x - 50} 580 Q${x} 604 ${x + 50} 580 L${x + 38} 592 Q${x} 612 ${x - 38} 592Z`} fill="#d9a43a" />
            </g>
          );
        })}
        {Array.from({ length: 8 }, (_, i) => <Figurante key={i} x={300 + i * 180} y={900} s={0.8} t={t} fase={i} tipo="soldado" anda={false} />)}
        {Array.from({ length: 90 }, (_, i) => {
          const x = (random(`ch${i}`) * (W + 400) - 200 + t * 120) % (W + 200), y = ((random(`cy${i}`) * H + t * 900) % H);
          return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} stroke="#cfd8d2" strokeOpacity="0.35" strokeWidth="2" />;
        })}
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#d8e0da" opacity="0.12" />
      </Camera>
      <Hud titulo="9 d.C." linha="TEUTOBURGO: TRÊS LEGIÕES DESTRUÍDAS" em={0.3} ate={10.6} />
      <Contador rotulo="LEGIÕES DESTRUÍDAS" valor={3} em={2.2} ate={6.4} contar={0.6} cor="#e8473a" />
      <Cartao em={6.2} ate={10.8} y={800} titulo="AUGUSTO DESESPERADO" texto="BATIA A CABEÇA NAS PORTAS DO PALÁCIO" icone="🚪" />
      <Citacao texto="Quintílio Varo, devolve minhas legiões!" tag="AUGUSTO, SEGUNDO SUETÔNIO" em={11.0} ate={dur + 0.2} x={200} y={130} tam={64} vel={34} />
    </>
  );
};

// ---------- 16. Calígula ----------
export const P16Caligula: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMovK(dur, 1, 1.06, -20, 0, [[0, 1, 0, 0], [12.4, 1, 0, 0], [13.4, 1.15, 350, -60], [16.4, 1.15, 350, -60], [17.4, 1, 0, 0]]);
  const cavalo = entre(t, 12.5, 13.3);
  return (
    <>
      <Camera {...cam}>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#2e1a2a" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 420 - 100} 0 Q${i * 420 + 110} ${300 + Math.sin(t + i) * 10} ${i * 420 + 40} 900 L${i * 420 - 100} 900Z`} fill="#5a2a5a" />)}
        {[200, 620, 1040, 1460, 1880].map((x) => <rect key={x} x={x - 40} y="0" width="80" height="900" fill="#d8c8a8" opacity="0.9" />)}
        <rect x={-300} y={880} width={W + 600} height={400} fill="#3a2430" />
        <g transform={`translate(${380} ${880}) scale(${1.2})`} opacity={cavalo}>
          <path d="M-150 -170 Q-60 -200 60 -180 Q120 -260 160 -250 Q190 -240 175 -205 Q150 -190 130 -150 Q120 -120 110 -100 L105 0 L88 0 L90 -90 Q20 -95 -80 -95 L-90 0 L-108 0 L-112 -100 Q-160 -110 -160 -150 Q-190 -130 -205 -80 Q-195 -150 -150 -170Z" fill="#f1ece0" />
          <path d="M-60 -95 L-66 0 L-50 0 L-44 -95Z M40 -95 L44 0 L60 0 L56 -95Z" fill="#e3dccc" />
          <path d="M60 -180 Q100 -240 150 -250" stroke="#d9a43a" strokeWidth="8" fill="none" />
        </g>
        <Busto id="caligula" x={1350} y={640} s={1.3} semente={9} pose={{ olhar: -0.6 * cavalo }} />
      </Camera>
      <Hud titulo="37–41 d.C." linha="CALÍGULA" em={6.0} ate={20.2} />
      <Rotulo x={130} y={110} nome="O PODER ABSOLUTO" sub="VOCÊ NÃO ESCOLHE QUEM VEM DEPOIS" em={0.3} ate={5.8} tam={64} />
      <Selo texto="4" sub="ANOS NO TRONO" em={7.2} ate={10.4} x={720} y={460} />
      <Lista itens={[[9.4, "EXCESSOS"], [10.5, "CRUELDADE"], [12.4, "UM CAVALO CÔNSUL?"]]} ate={16.6} y={300} tam={62} />
      <Cartao em={16.9} ate={20.4} y={120} titulo="TALVEZ EXAGERO" texto="DOS INIMIGOS, DIZEM ALGUNS HISTORIADORES" icone="🤔" />
      <Flash em={22.0} cor="#a3201c" />
      <Rotulo x={130} y={110} nome="ASSASSINADO" sub="PELA PRÓPRIA GUARDA, EM 41 d.C." em={20.6} ate={dur} tam={72} />
    </>
  );
};

// ---------- 17a. Roma em chamas ----------
const RomaArdendo: React.FC = () => {
  return (
    <g>
      <Ceu id="p17" cores={["#120808", "#3a160e", "#7a2a12"]} ate={800} />
      <Fumaca x={500} y={620} escala={1.6} semente="r1" /><Fumaca x={1200} y={600} escala={1.8} semente="r2" /><Fumaca x={1700} y={640} escala={1.3} semente="r3" />
      <g opacity="0.9"><Templo x={960} base={720} larg={520} alt={240} colunas={8} cor="#7a5a48" /></g>
      <Casario x0={-60} x1={W + 60} base={860} semente="rm" cor="#5a3a2a" telhado="#3a2018" janelasAcesas={0.7} />
      <Chamas x={350} y={760} larg={420} alt={170} semente="ra" /><Chamas x={1000} y={740} larg={520} alt={210} semente="rb" /><Chamas x={1650} y={770} larg={380} alt={150} semente="rc" />
      <rect x={-300} y={858} width={W + 600} height={400} fill="#1e1210" />
      <Particulas n={110} cor="#ffb347" tam={3} vel={-90} vento={25} semente="fag2" />
    </g>
  );
};
export const P17aIncendio: Cena = ({ dur }) => {
  const cam = useMov(dur, 1.08, 1.0, 0, 0);
  return (
    <>
      <Camera {...cam}><RomaArdendo /></Camera>
      <Hud titulo="64 d.C." linha="O GRANDE INCÊNDIO DE ROMA" em={0.3} ate={dur} />
    </>
  );
};
// ---------- 17b. Nero ----------
export const P17bNero: Cena = ({ dur }) => {
  const t = useT();
  const cam = useMov(dur, 1, 1.05, 20, 0);
  return (
    <>
      <Camera {...cam}>
        <g transform="translate(-200 0)"><RomaArdendo /></g>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#ff7a2a" opacity={0.12 + Math.sin(t * 9) * 0.03} />
        <Busto id="nero" x={1350} y={650} s={1.3} semente={10} pose={{ olhar: -0.5 }} />
      </Camera>
      <TextoPop texto="TOCOU LIRA?" em={0.3} ate={3.2} x={700} y={420} tam={110} rot={-4} fundo="rgba(26,10,10,0.88)" cor={OURO_} />
      <Cartao em={8.5} ate={12.6} lado="esq" y={800} titulo="ABRIU SEUS JARDINS" texto="PARA ABRIGAR OS DESABRIGADOS" icone="🏡" />
      <Cartao em={16.6} ate={dur + 0.1} lado="esq" y={800} titulo="E O IMPÉRIO CONTINUA CRESCENDO" texto="APESAR DE TUDO" icone="📈" />
      <Citacao texto="Nero estava fora de Roma quando o fogo começou." tag="SEGUNDO TÁCITO" em={3.4} ate={12.6} x={170} y={130} tam={54} vel={30} />
      <Rotulo x={130} y={110} nome="OS CRISTÃOS" sub="O CULPADO ESCOLHIDO POR NERO" em={13.3} ate={dur} tam={72} />
    </>
  );
};

// ---------- 18. Vesúvio sobre Pompeia ----------
export const P18Vesuvio: Cena = ({ dur }) => {
  const t = useT();
  const tremor = interpolate(t, [0, 0.3, 3], [0, 10, 2], cl);
  const cam = useMov(dur, 1, 1.05, 0, 0);
  const sobe = entre(t, 0, dur);
  return (
    <>
      <Camera {...cam} tremor={tremor}>
        <Ceu id="p18" cores={["#3a2a28", "#8a5a42", "#d9a07a"]} ate={800} />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={980 + Math.sin(i * 1.7) * (60 + sobe * 160)} cy={300 - i * 20 * sobe - sobe * 80} r={60 + i * 10 + sobe * 60} fill="#4a403c" opacity={0.85} />)}
        <path d="M300 820 L860 330 Q980 300 1100 330 L1660 820Z" fill="#5a4a40" />
        <path d="M860 330 Q980 300 1100 330 L1040 380 Q980 360 920 380Z" fill="#e2541f" />
        <Chamas x={980} y={340} larg={200} alt={120} semente="v" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${940 + i * 9} ${360} Q${900 + i * 20} ${470 + i * 10} ${850 + i * 22} ${560 + i * 25}`} stroke="#f5822a" strokeWidth="10" fill="none" opacity={0.25 + 0.1 * Math.sin(t * 4 + i)} />)}
        <rect x={-300} y={810} width={W + 600} height={400} fill="#8a7a5a" />
        <Casario x0={-60} x1={W + 60} base={920} semente="pomp" cor="#e0c8a0" telhado="#b0603a" />
        <rect x={-300} y={918} width={W + 600} height={300} fill="#a8936a" />
        <Particulas n={120} cor="#6a605a" tam={4} vel={40} vento={-30} semente="cinza" />
      </Camera>
      <Hud titulo="79 d.C." linha="O VESÚVIO SOTERRA POMPEIA" em={0.2} ate={dur} />
    </>
  );
};

