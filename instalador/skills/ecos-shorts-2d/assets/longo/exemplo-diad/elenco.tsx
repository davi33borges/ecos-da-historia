// Elenco do vídeo "Dia D" (6 de junho de 1944). Traços reais conferidos em fotos da época.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/FiraSansExtraCondensed";
import type { Pose } from "../roma2d/Romano";
import { useT } from "../roma2d/kit16";
import { ELENCO_STALINGRADO, Militar, type VisualMilitar } from "../stalingrado/Militar";

type Ficha = { nome: string; papel: string; ficha: string[]; visual: VisualMilitar; pose?: Partial<Pose> };
const OURO = "#d9a43a";

export const ELENCO_DIAD: Record<string, Ficha> = {
  eisenhower: {
    nome: "Dwight Eisenhower", papel: "comandante supremo aliado, 53 anos",
    ficha: ["Careca no alto, cabelo ralo claro dos lados", "Sorriso largo, o famoso \"sorriso do Ike\"", "Olhos azuis, rosto redondo", "Jaqueta verde-oliva, camisa e gravata", "4 estrelas de general no ombro"],
    visual: { penteado: "calvo", cabelo: "#b89a6a", pele: "#f0c6a0", largura: 1.04, corOlhos: "#4d6f9c", farda: "americano", gola: "aberta", estrelasOmbro: 4, ombreira: "#5a5a3a", sorrisoAberto: true },
    pose: { sorriso: 0.9 },
  },
  rommel: {
    nome: "Erwin Rommel", papel: "marechal alemão, 52 anos",
    ficha: ["Rosto anguloso, queixo forte", "Olhos azuis-claros, sem barba", "Quepe de marechal com os óculos de proteção", "Gola vermelha bordada a ouro", "Cruz de Cavaleiro no pescoço"],
    visual: { penteado: "lisoTras", cabelo: "#5a4030", largura: 0.95, corOlhos: "#6f93b8", cobertura: "quepe", oculosQuepe: true, quepeCor: "#6d7363", quepeFaixa: "#3e4a3c", quepeCordao: OURO, insignia: "aguia", farda: "alemao", gola: "aberta", golaCor: "#b3202a", golaDetalhe: OURO, ombreira: "#c9a24a", medalhas: ["cruzCavaleiro", "cruzFerro"] },
  },
  montgomery: {
    nome: "Bernard Montgomery", papel: "comandante das forças de terra, 56 anos",
    ficha: ["Rosto fino, nariz comprido e pontudo", "Bigode pequeno e aparado, grisalho", "Boina preta com duas insígnias", "Farda cáqui britânica", "Gola vermelha de general"],
    visual: { penteado: "raspado", cabelo: "#9c9690", grisalho: true, largura: 0.86, nariz: 1.3, bigode: "fino", corBigode: "#8e8984", cobertura: "boina", boinaCor: "#1d1b20", boinaInsignias: 2, farda: "britanico", golaCor: "#b3202a" },
  },
  roosevelt: {
    nome: "Theodore Roosevelt Jr.", papel: "general americano em Utah, 56 anos",
    ficha: ["Óculos redondos, bigode pequeno", "Capacete M1", "Bengala (artrite)", "O único general na primeira onda", "Uma estrela de general-de-brigada"],
    visual: { penteado: "raspado", cabelo: "#7a6a58", grisalho: true, largura: 0.92, oculos: true, bigode: "fino", corBigode: "#6a5a48", cobertura: "m1", farda: "americano", estrelasOmbro: 1, objeto: "bengala" },
  },
  stagg: {
    nome: "James Stagg", papel: "meteorologista-chefe, 43 anos",
    ficha: ["Escocês, alto e magro", "Cabelo escuro repartido", "Farda azul da RAF (capitão de grupo)", "Carta do tempo na mão", "A previsão que decidiu a data"],
    visual: { penteado: "lisoTras", cabelo: "#2e241c", largura: 0.88, farda: "terno", corFarda: "#5a6a86", gola: "aberta", objeto: "mapa" },
  },
  millin: {
    nome: "Bill Millin", papel: "gaiteiro escocês, 21 anos",
    ficha: ["Jovem, rosto redondo", "Boina com insígnia", "Farda britânica (e kilt de tartã)", "Gaita de foles, sem fuzil", "Tocou sob fogo em Sword"],
    visual: { pele: "#f2caa4", penteado: "raspado", cabelo: "#6a4a30", cobertura: "boina", boinaCor: "#3d4436", boinaInsignias: 1, farda: "britanico", objeto: "gaita" },
  },
  patton: {
    nome: "George Patton", papel: "general do exército falso, 58 anos",
    ficha: ["Queixo quadrado, lábios finos", "Olhar duro, olhos azuis", "Capacete envernizado com 3 estrelas", "Farda impecável, gravata", "O general mais temido pelos alemães"],
    visual: { penteado: "raspado", cabelo: "#c9c2b4", grisalho: true, largura: 1.02, corOlhos: "#6f93b8", cobertura: "m1", estrelasCapacete: 3, farda: "americano", gola: "aberta", estrelasOmbro: 3, ombreira: "#5a5a3a" },
    pose: { sobrancelha: -3 },
  },
  garbo: {
    nome: "Juan Pujol, \"Garbo\"", papel: "agente duplo espanhol, 32 anos",
    ficha: ["Cabelo escuro penteado para trás", "Bigode fino", "Terno e gravata", "Enganou Berlim com espiões inventados", "Condecorado pelos dois lados"],
    visual: { penteado: "entradas", cabelo: "#2a201a", bigode: "fino", corBigode: "#2a201a", pele: "#e8bc94", largura: 0.94, farda: "terno", corFarda: "#3e4048", gola: "aberta", objeto: "bilhete" },
    pose: { sorriso: 0.35 },
  },
  hitler: { ...ELENCO_STALINGRADO.hitler, papel: "Führer, 55 anos" },
  soldadoAmericano: {
    nome: "Soldado americano", papel: "figurante",
    ficha: ["Capacete M1", "Farda verde-oliva", "Fuzil M1 Garand", "Mochila e colete de assalto"],
    visual: { penteado: "raspado", cabelo: "#6a4a30", cobertura: "m1", farda: "americano", objeto: "fuzil" },
  },
  soldadoBritanico: {
    nome: "Soldado britânico", papel: "figurante (canadense igual, com distintivo)",
    ficha: ["Capacete Brodie (de aba larga)", "Farda cáqui de combate", "Fuzil Lee-Enfield"],
    visual: { penteado: "raspado", cabelo: "#5a4030", cobertura: "brodie", farda: "britanico", objeto: "fuzil" },
  },
  soldadoAlemao: { ...ELENCO_STALINGRADO.soldadoAlemao, papel: "figurante (nos bunkers)" },
};

export const BustoD: React.FC<{ id: keyof typeof ELENCO_DIAD; x: number; y: number; s?: number; pose?: Partial<Pose>; semente?: number; extra?: Partial<VisualMilitar> }> = ({ id, x, y, s = 1, pose = {}, semente = 0, extra = {} }) => {
  const t = useT();
  const ciclo = 3.1 + (semente % 3) * 0.4;
  const fase = ((t + semente * 0.7) % ciclo) / ciclo;
  const e = ELENCO_DIAD[id];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Militar {...e.visual} {...extra} respira={t / 3.4} piscar={fase > 0.94 ? 1 : 0} {...e.pose} {...pose} />
    </g>
  );
};

const { fontFamily } = loadFont("normal", { weights: ["600", "800"], subsets: ["latin", "latin-ext"] });
export const PAGINAS_DIAD = Math.ceil(Object.keys(ELENCO_DIAD).length / 3);
export const ElencoDiaD: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_DIAD;
  const ids = Object.keys(ELENCO_DIAD).slice(pagina * 3, pagina * 3 + 3);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#cdd6d9, #e9e1cf)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={fontFamily} fontWeight={800} fontSize="50" fill="#2a1d10">ELENCO · DIA D (1944)</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={fontFamily} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_DIAD}</text>
        {ids.map((id, i) => {
          const e = ELENCO_DIAD[id];
          const x = 320 + i * 640;
          return (
            <g key={id}>
              <rect x={x - 300} y="110" width="600" height="950" rx="22" fill="#fffaf0" opacity="0.55" />
              <g transform={`translate(${x} 440) scale(0.64)`}><Militar {...e.visual} {...e.pose} /></g>
              <rect x={x - 300} y="800" width="600" height="70" fill="#2a1d10" />
              <text x={x} y="848" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="40" fill="#f3d98a">{e.nome}</text>
              <text x={x} y="904" textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize="27" fill="#5a4a38">{e.papel}</text>
              {e.ficha.map((f, k) => <text key={k} x={x - 270} y={944 + k * 26} fontFamily={fontFamily} fontWeight={600} fontSize="25" fill="#2a1d10">• {f}</text>)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
