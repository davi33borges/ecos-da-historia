// Elenco de "Do Império a Vargas" (Parte 2). Traços tirados de retratos e fotografias da época.
// Quem não tem retrato confiável (Frei Caneca, Dragão do Mar jovem, combatentes anônimos) aparece com traços genéricos.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { PessoaBR, type CorpoBR } from "../brasil1/PessoaBR";
import { ELENCO_BR, PELE_EUR, PELE_EUR2, PELE_AFR, PELE_AFR2, PELE_IND } from "../brasil1/elenco";

const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
const DOURADO = "#d9b45a";

export type CorpoB2 = CorpoBR & {
  charuto?: boolean;
  quepe?: string;           // quepe militar do século 19 (cor)
  chapeuCouro?: boolean;    // chapéu de couro do sertanejo
  cajado?: boolean;
  bigodeGrande?: boolean;   // bigode largo de pontas (Nabuco, Floriano, Oswaldo Cruz)
  barbaBranca?: boolean;    // barba cheia arredondada, longa (Pedro II velho, Deodoro)
  costeletas?: boolean;     // suíças grandes até o queixo (Caxias, Mauá)
};

/** PessoaBR com as peças de 1822–1945: charuto, quepe, chapéu de couro, cajado, bigode de pontas, barba branca. */
export const PessoaB2: React.FC<CorpoB2 & { x: number; y: number; s?: number; virado?: boolean }> = (p) => {
  const { charuto, quepe, chapeuCouro, cajado, bigodeGrande, barbaBranca, costeletas, ...r } = p;
  const { x, y, s = 1, virado = false, largura = 1, altura = 1, cabeca = 0, cabelo = "#2a2018", corBarba, gesto = 0, respira = 0, anda = 0 } = r;
  const pelo = corBarba ?? cabelo;
  const peito = Math.sin(respira * Math.PI * 2) * 1.5;
  const pulo = anda ? Math.abs(Math.sin(anda * Math.PI * 2)) * -6 : 0;
  const T = `translate(${x} ${y + pulo}) scale(${(virado ? -1 : 1) * s * largura} ${s * altura})`;
  const H = `translate(0 -456) rotate(${cabeca} 0 10)`;
  return (
    <g>
      <PessoaBR {...r} />
      <g transform={T}>
        {cajado && <g transform={`rotate(${-gesto * 95} 58 -430)`}><path d="M74 -470 Q84 -490 70 -500 M72 -480 L68 -10" stroke="#6a4a2a" strokeWidth="8" fill="none" strokeLinecap="round" /></g>}
        <g transform={`translate(0 ${-peito}) ${H}`}>
          {barbaBranca && <path d="M-34 -40 Q-42 4 -28 30 Q-12 50 0 52 Q12 50 28 30 Q42 4 34 -40 Q30 -18 14 -14 Q0 -10 -14 -14 Q-30 -18 -34 -40Z" fill={pelo} stroke="#00000018" strokeWidth="1.5" />}
          {barbaBranca && <path d="M-20 -17 Q-12 -28 0 -24 Q12 -28 20 -17 Q10 -21 0 -19 Q-10 -21 -20 -17Z" fill={pelo} />}
          {costeletas && <path d="M-36 -52 Q-42 -14 -26 2 Q-18 -4 -20 -14 Q-28 -30 -30 -52Z M36 -52 Q42 -14 26 2 Q18 -4 20 -14 Q28 -30 30 -52Z" fill={pelo} />}
          {bigodeGrande && <path d="M-2 -22 Q-16 -30 -30 -20 Q-38 -14 -42 -22 Q-36 -10 -22 -12 Q-10 -14 0 -18 Q10 -14 22 -12 Q36 -10 42 -22 Q38 -14 30 -20 Q16 -30 2 -22Z" fill={pelo} />}
          {charuto && <g><path d="M8 -16 L44 -10" stroke="#6a4024" strokeWidth="6" strokeLinecap="round" /><circle cx="46" cy="-10" r="3.5" fill="#e86a2a" /></g>}
          {quepe && <g><path d="M-34 -66 L-30 -112 Q0 -118 32 -114 L36 -66 Q0 -74 -34 -66Z" fill={quepe} /><path d="M-36 -66 Q0 -74 36 -66 L40 -58 Q0 -64 -40 -58Z" fill="#141414" /><path d="M-34 -78 Q0 -86 36 -78" stroke={DOURADO} strokeWidth="3" fill="none" /></g>}
          {chapeuCouro && <g><path d="M-74 -64 Q-60 -84 -40 -78 Q-40 -118 0 -120 Q40 -118 40 -78 Q60 -84 74 -64 Q40 -60 0 -70 Q-40 -60 -74 -64Z" fill="#7a5032" /><path d="M-40 -80 Q0 -92 40 -80" stroke="#4a2e1a" strokeWidth="4" fill="none" />{[-20, 0, 20].map((k) => <circle key={k} cx={k} cy="-100" r="3" fill="#c8a060" />)}</g>}
        </g>
      </g>
    </g>
  );
};

type Ficha = { nome: string; papel: string; ficha: string[]; visual: CorpoB2 };
const PRETO = "#16161a", AZUL_IMP = "#1e2a4a", VERDE_IMP = "#2a6a3a";

const NOVOS: Record<string, Ficha> = {
  pedro2Velho: { nome: "Dom Pedro II (1889)", papel: "Imperador, 63 anos", ficha: ["Barba toda branca e cheia", "Casaca preta, sem uniforme", "Alto, olhos azuis"],
    visual: { traje: "casaco", cor: PRETO, calca: PRETO, pele: "#ecc8aa", cabelo: "#ece8e2", penteado: "entradas", barbaBranca: true, corBarba: "#f2eee8", gola: "babado", botas: "#141418", altura: 1.06, idade: 1 } },
  pedro2: { nome: "Dom Pedro II jovem", papel: "Imperador a partir de 1840", ficha: ["Barba clara, loira-castanha", "Alto e magro", "Casaca escura e faixa"],
    visual: { traje: "casaco", cor: PRETO, calca: PRETO, pele: "#f0d0b4", cabelo: "#a87a48", penteado: "ondulado", barba: "aparada", corBarba: "#b08a58", faixa: VERDE_IMP, gola: "babado", botas: "#141418", altura: 1.06 } },
  pedro2Menino: { nome: "Pedrinho", papel: "O futuro Pedro II, 5 a 14 anos", ficha: ["Cabelo loiro", "Roupa de gala infantil", "Órfão de mãe"],
    visual: { traje: "casaco", cor: AZUL_IMP, calca: "#f0ece2", pele: "#f4d6bc", cabelo: "#d8b070", penteado: "ondulado", gola: "babado", faixa: VERDE_IMP, altura: 0.62, largura: 0.82 } },
  teresa: { nome: "Teresa Cristina", papel: "Imperatriz, de Nápoles", ficha: ["Baixa e de rosto redondo", "Cabelo escuro em coque", "Chamada de mãe dos brasileiros"],
    visual: { traje: "vestido", cor: "#4a2a3a", pele: "#ecc8a8", cabelo: "#2a1e16", penteado: "coque", colar: true, altura: 0.84, largura: 1.08, idade: 0.6 } },
  isabel: { nome: "Princesa Isabel", papel: "Herdeira do trono", ficha: ["Cabelo castanho preso", "Rosto redondo", "Vestido claro de gala"],
    visual: { traje: "vestido", cor: "#e8dcc8", pele: "#f0cfb0", cabelo: "#5a3a22", penteado: "coque", colar: true, altura: 0.9, objBR: "pena" } },
  condeEu: { nome: "Conde d'Eu", papel: "Gastão de Orléans, genro do imperador", ficha: ["Barba castanha cheia", "Farda de marechal", "Francês, meio surdo"],
    visual: { traje: "oficial", cor: AZUL_IMP, calca: "#1a1a22", pele: "#ecc8aa", cabelo: "#6a4a2a", penteado: "entradas", barba: "cheia", corBarba: "#7a5432", dragonas: true, medalhas: 3, botas: "#141418" } },
  domitila: { nome: "Domitila de Castro", papel: "Marquesa de Santos", ficha: ["Cabelo escuro em cachos", "Vestido de gala", "Amante de Dom Pedro I"],
    visual: { traje: "vestido", cor: "#8a2a3a", pele: "#ecc4a0", cabelo: "#1e1410", penteado: "cacheado", colar: true, altura: 0.9 } },
  freiCaneca: { nome: "Frei Caneca", papel: "Confederação do Equador, 1824", ficha: ["Frade carmelita", "Hábito marrom e capa branca", "Sem retrato confiável"],
    visual: { traje: "casaco", cor: "#5a3a24", pele: PELE_EUR2, cabelo: "#2a1e16", penteado: "calvo", batina: "#5a3a24", capa: "#f0ece2", corForroCapa: "#d8d0c0", idade: 0.4 } },
  deputado: { nome: "Deputado", papel: "Assembleia e Parlamento", ficha: ["Casaca escura", "Gravata branca", "Figurante"],
    visual: { traje: "terno", cor: "#22222a", calca: "#22222a", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "repartido", bigode: "grosso", barba: "aparada", gravata: "#f0ece2" } },
  cabano: { nome: "Cabano", papel: "Pará, 1835", ficha: ["Ribeirinho pobre", "Camisa de algodão, descalço", "Figurante"],
    visual: { traje: "gibao", cor: "#d8ccb0", calca: "#8a7a5a", pele: "#a87048", cabelo: "#141010", cabeloBR: "cuia", descalco: true, objBR: "lanca" } },
  farrapo: { nome: "Farrapo", papel: "Rio Grande do Sul, 1835–45", ficha: ["Poncho e chapéu de aba", "Lenço no pescoço", "Botas e lança"],
    visual: { traje: "gibao", cor: "#8a3a2a", calca: "#d8ccb0", pele: PELE_EUR2, cabelo: "#3a2a1a", penteado: "curto", bigode: "grosso", barba: "aparada", chapeuBR: "abas", corChapeuBR: "#2a2018", botas: "#2a1e14", objBR: "lanca" } },
  garibaldi: { nome: "Giuseppe Garibaldi", papel: "Lutou na Farroupilha", ficha: ["Barba e cabelo ruivo-loiro", "Poncho e lenço", "Depois famoso na Itália"],
    visual: { traje: "gibao", cor: "#a8302a", calca: "#5a4a3a", pele: "#ecc4a0", cabelo: "#b8804a", cabeloBR: "comprido", barba: "cheia", corBarba: "#b8804a", botas: "#2a1e14", objBR: "espada" } },
  anita: { nome: "Anita Garibaldi", papel: "De Santa Catarina", ficha: ["Cabelo escuro", "Roupa de montaria", "Lutou ao lado dele"],
    visual: { traje: "vestido", cor: "#3a3a4a", pele: PELE_EUR2, cabelo: "#1e1410", penteado: "coque", altura: 0.9, botas: "#2a1e14" } },
  males: { nome: "Malê", papel: "Salvador, janeiro de 1835", ficha: ["Muçulmano, africano", "Túnica branca (abadá) e barrete", "Amuleto com escrita árabe"],
    visual: { traje: "casaco", cor: "#f2eee4", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", batina: "#f2eee4", barba: "aparada", chapeuBR: "turbante", turbanteCor: "#f2eee4", descalco: true, objBR: "espada" } },
  regente: { nome: "Regente", papel: "Governa no lugar do menino", ficha: ["Político de casaca", "Figurante"],
    visual: { traje: "terno", cor: "#2a2a30", calca: "#2a2a30", pele: PELE_EUR, cabelo: "#8a847c", penteado: "entradas", suicas: true, corBarba: "#8a847c", gravata: "#f0ece2", idade: 1 } },
  caxias: { nome: "Duque de Caxias", papel: "Luís Alves de Lima e Silva", ficha: ["Calvo, suíças e bigode brancos", "Farda de marechal", "Medalhas e faixa"],
    visual: { traje: "oficial", cor: AZUL_IMP, calca: "#f0ece2", pele: "#e8bfa0", cabelo: "#ece8e2", penteado: "calvo", costeletas: true, bigode: "grosso", corBarba: "#ece8e2", dragonas: true, medalhas: 5, faixa: "#c8302a", botas: "#141418", idade: 1, objBR: "espada" } },
  maua: { nome: "Barão de Mauá", papel: "Irineu Evangelista de Sousa", ficha: ["Calvo, suíças grossas", "Casaca e gravata", "Empresário"],
    visual: { traje: "terno", cor: "#1e1e24", calca: "#1e1e24", pele: PELE_EUR, cabelo: "#5a4a3a", penteado: "calvo", costeletas: true, corBarba: "#6a5a4a", gravata: "#1d1b20", colete: "#4a3a2a", chapeu: "cartola", corChapeu: "#141414" } },
  fazendeiro: { nome: "Barão do café", papel: "Vale do Paraíba", ficha: ["Bigode e barba", "Terno claro e chapéu", "Figurante"],
    visual: { traje: "terno", cor: "#e8e0cc", calca: "#e8e0cc", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "repartido", bigode: "grosso", barba: "aparada", chapeuBR: "abas", corChapeuBR: "#e8dcc0", largura: 1.12, botas: "#3a2a1a" } },
  lopez: { nome: "Francisco Solano López", papel: "Presidente do Paraguai", ficha: ["Barba escura cheia", "Farda e quepe", "Corpulento"],
    visual: { traje: "oficial", cor: "#2a2a3a", calca: "#f0ece2", pele: "#d8a880", cabelo: "#1e1410", penteado: "curto", barba: "cheia", corBarba: "#1e1410", quepe: "#2a2a3a", dragonas: true, medalhas: 2, botas: "#141418", largura: 1.12, objBR: "espada" } },
  voluntario: { nome: "Voluntário da Pátria", papel: "Soldado brasileiro, 1865–70", ficha: ["Farda azul e quepe", "Fuzil", "Figurante"],
    visual: { traje: "oficial", cor: "#2a3a6a", calca: "#f0ece2", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", quepe: "#2a3a6a", botas: "#141418", objBR: "mosquete" } },
  soldadoNegro: { nome: "Soldado negro", papel: "Guerra do Paraguai", ficha: ["Farda azul e quepe", "Muitos eram ex-escravizados", "Figurante"],
    visual: { traje: "oficial", cor: "#2a3a6a", calca: "#f0ece2", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", quepe: "#2a3a6a", botas: "#141418", objBR: "mosquete" } },
  soldadoPY: { nome: "Soldado paraguaio", papel: "1864–70", ficha: ["Camisa vermelha", "Descalço", "Figurante"],
    visual: { traje: "gibao", cor: "#a82a22", calca: "#f0ece2", pele: "#b07a4e", cabelo: "#141010", penteado: "curto", quepe: "#1e1e22", descalco: true, objBR: "mosquete" } },
  meninoPY: { nome: "Menino paraguaio", papel: "Acosta Ñu, agosto de 1869", ficha: ["Criança, barba pintada", "Camisa vermelha", "Descalço"],
    visual: { traje: "gibao", cor: "#a82a22", calca: "#f0ece2", pele: "#b88050", cabelo: "#141010", penteado: "curto", barba: "aparada", corBarba: "#2a2a2a", descalco: true, altura: 0.68, largura: 0.82 } },
  luizGama: { nome: "Luiz Gama", papel: "Advogado abolicionista", ficha: ["Homem negro", "Cavanhaque e bigode", "Terno escuro"],
    visual: { traje: "terno", cor: "#1e1e24", calca: "#1e1e24", pele: PELE_AFR2, cabelo: "#2a2420", cabeloBR: "crespo", bigode: "fino", cavanhaque: true, corBarba: "#2a2420", gravata: "#1d1b20", objBR: "carta" } },
  gamaMenino: { nome: "Luiz Gama menino", papel: "Vendido aos 10 anos, 1840", ficha: ["Criança", "Roupa simples", "Descalço"],
    visual: { traje: "gibao", cor: "#d8ccb0", calca: "#8a7a5a", pele: PELE_AFR2, cabelo: "#141010", cabeloBR: "crespo", descalco: true, altura: 0.6, largura: 0.78 } },
  reboucas: { nome: "André Rebouças", papel: "Engenheiro abolicionista", ficha: ["Homem negro", "Barba cheia e bigode", "Terno e gravata"],
    visual: { traje: "terno", cor: "#2a2a30", calca: "#2a2a30", pele: PELE_AFR2, cabelo: "#2a2420", cabeloBR: "crespo", barba: "cheia", corBarba: "#2a2420", gravata: "#1d1b20" } },
  patrocinio: { nome: "José do Patrocínio", papel: "Jornalista abolicionista", ficha: ["Homem negro", "Bigode grosso", "Terno claro"],
    visual: { traje: "terno", cor: "#4a4a52", calca: "#4a4a52", pele: PELE_AFR, cabelo: "#1a1412", cabeloBR: "crespo", bigode: "grosso", gravata: "#9c2a22", objBR: "carta" } },
  nabuco: { nome: "Joaquim Nabuco", papel: "Deputado abolicionista", ficha: ["Alto, cabelo ondulado", "Bigode de pontas", "De família rica"],
    visual: { traje: "terno", cor: "#1e1e24", calca: "#1e1e24", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "ondulado", bigodeGrande: true, gravata: "#1d1b20", altura: 1.06 } },
  dragao: { nome: "Dragão do Mar", papel: "Francisco José do Nascimento", ficha: ["Jangadeiro de Fortaleza", "Bigode", "Chapéu de palha"],
    visual: { traje: "gibao", cor: "#e8e0cc", calca: "#c8bca0", pele: "#8a5a3a", cabelo: "#1a1412", penteado: "curto", bigode: "grosso", chapeuBR: "abas", corChapeuBR: "#d8c088", descalco: true } },
  jangadeiro: { nome: "Jangadeiro", papel: "Ceará, 1881", ficha: ["Camisa clara", "Chapéu de palha", "Figurante"],
    visual: { traje: "gibao", cor: "#f0e8d8", calca: "#c8bca0", pele: "#9a6a44", cabelo: "#1a1412", penteado: "curto", chapeuBR: "abas", corChapeuBR: "#d8c088", descalco: true } },
  liberto: { nome: "Liberto", papel: "Depois de 1888", ficha: ["Roupa gasta", "Chapéu de palha", "Figurante"],
    visual: { traje: "gibao", cor: "#d8ccb0", calca: "#7a6a54", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", chapeuBR: "abas", corChapeuBR: "#c8b078", descalco: true } },
  libertaMae: { nome: "Mãe escravizada", papel: "Lei do Ventre Livre, 1871", ficha: ["Turbante e saia longa", "Bebê no colo", "Figurante"],
    visual: { traje: "vestido", cor: "#e8dcc4", pele: PELE_AFR2, cabelo: "#141010", chapeuBR: "turbante", turbanteCor: "#3a6a9a", saiaBR: "#6a4a3a", descalco: true, altura: 0.9 } },
  idoso: { nome: "Idoso escravizado", papel: "Lei dos Sexagenários, 1885", ficha: ["Cabelo e barba brancos", "Bengala", "Figurante"],
    visual: { traje: "gibao", cor: "#c8bca0", calca: "#7a6a54", pele: PELE_AFR, cabelo: "#d8d4cc", cabeloBR: "crespo", barba: "aparada", corBarba: "#d8d4cc", descalco: true, idade: 1, objeto: "bengala" } },
  benjamin: { nome: "Benjamin Constant", papel: "Professor da escola militar", ficha: ["Barba escura cheia", "Testa alta", "Farda de tenente-coronel"],
    visual: { traje: "oficial", cor: "#2a3a5a", calca: "#2a3a5a", pele: PELE_EUR, cabelo: "#2a2018", penteado: "entradas", barba: "cheia", corBarba: "#2a2018", dragonas: true, botas: "#141418" } },
  deodoro: { nome: "Marechal Deodoro", papel: "Proclamou a República, 1889", ficha: ["Barba grisalha cheia", "Farda de marechal", "62 anos, doente"],
    visual: { traje: "oficial", cor: AZUL_IMP, calca: AZUL_IMP, pele: "#e8bfa0", cabelo: "#9a948c", penteado: "entradas", barbaBranca: true, corBarba: "#b4aea6", dragonas: true, medalhas: 4, botas: "#141418", quepe: AZUL_IMP, idade: 1, objBR: "espada" } },
  floriano: { nome: "Floriano Peixoto", papel: "O Marechal de Ferro", ficha: ["Bigode e cavanhaque grisalhos", "Rosto fechado", "Farda escura"],
    visual: { traje: "oficial", cor: "#1e2238", calca: "#1e2238", pele: "#d8a880", cabelo: "#6a645c", penteado: "entradas", bigodeGrande: true, cavanhaque: true, corBarba: "#7a746c", dragonas: true, botas: "#141418", idade: 0.6 } },
  aristides: { nome: "Aristides Lobo", papel: "Jornalista republicano", ficha: ["Barba cheia", "Terno escuro", "Escreveu “bestializado”"],
    visual: { traje: "terno", cor: "#22222a", calca: "#22222a", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "repartido", barba: "cheia", gravata: "#1d1b20", objBR: "pena" } },
  conselheiro: { nome: "Antônio Conselheiro", papel: "Canudos, 1893–97", ficha: ["Barba e cabelo longos", "Camisolão azul", "Cajado de peregrino"],
    visual: { traje: "casaco", cor: "#2a3a6a", pele: "#c8946a", cabelo: "#4a4440", cabeloBR: "comprido", barbaLongaBR: true, corBarba: "#5a544e", batina: "#2a3a6a", descalco: true, cajado: true, largura: 0.86, idade: 1 } },
  sertanejo: { nome: "Sertanejo", papel: "Canudos", ficha: ["Chapéu de couro", "Roupa de algodão", "Figurante"],
    visual: { traje: "gibao", cor: "#c8b08a", calca: "#8a6a4a", pele: "#b07a50", cabelo: "#1a1412", penteado: "curto", bigode: "grosso", chapeuCouro: true, descalco: true } },
  sertaneja: { nome: "Sertaneja", papel: "Canudos", ficha: ["Lenço na cabeça", "Saia longa", "Figurante"],
    visual: { traje: "vestido", cor: "#d8c8a8", pele: "#a87048", cabelo: "#141010", chapeuBR: "turbante", turbanteCor: "#e8dcc4", saiaBR: "#7a5a3a", descalco: true, altura: 0.9 } },
  soldadoRep: { nome: "Soldado da República", papel: "1893–1910", ficha: ["Farda azul e quepe", "Fuzil", "Figurante"],
    visual: { traje: "oficial", cor: "#2a3450", calca: "#2a3450", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", quepe: "#2a3450", botas: "#141418", objBR: "mosquete" } },
  coronel: { nome: "Coronel", papel: "Dono de terras no interior", ficha: ["Terno branco e chapéu", "Bigode", "Figurante"],
    visual: { traje: "terno", cor: "#f0ece2", calca: "#f0ece2", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "repartido", bigodeGrande: true, chapeuBR: "abas", corChapeuBR: "#e8dcc0", largura: 1.2, botas: "#3a2a1a", charuto: true } },
  eleitor: { nome: "Eleitor", papel: "Interior, República Velha", ficha: ["Roupa simples", "Chapéu na mão", "Figurante"],
    visual: { traje: "gibao", cor: "#c8bca0", calca: "#6a5a44", pele: "#c08a5a", cabelo: "#1a1412", penteado: "curto", bigode: "grosso", descalco: true } },
  euclides: { nome: "Euclides da Cunha", papel: "Escreveu Os Sertões, 1902", ficha: ["Magro, bigode", "Cabelo escuro", "Terno"],
    visual: { traje: "terno", cor: "#2a2a30", calca: "#2a2a30", pele: "#d8a880", cabelo: "#1e1410", penteado: "repartido", bigode: "grosso", gravata: "#1d1b20", largura: 0.88, objBR: "pena" } },
  oswaldo: { nome: "Oswaldo Cruz", papel: "Médico sanitarista", ficha: ["Bigode grosso", "Cabelo crespo", "Terno claro"],
    visual: { traje: "terno", cor: "#e8e4dc", calca: "#e8e4dc", pele: PELE_EUR, cabelo: "#2a2018", penteado: "ondulado", bigodeGrande: true, gravata: "#1d1b20" } },
  joaoCandido: { nome: "João Cândido", papel: "O Almirante Negro, 1910", ficha: ["Marinheiro negro, gaúcho", "Bigode", "Uniforme branco"],
    visual: { traje: "marinheiro", cor: "#f0ece4", calca: "#f0ece4", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", bigode: "grosso", chapeu: "marinheiro" } },
  marinheiro: { nome: "Marinheiro", papel: "Revolta da Chibata, 1910", ficha: ["Uniforme branco", "Figurante"],
    visual: { traje: "marinheiro", cor: "#f0ece4", calca: "#f0ece4", pele: PELE_AFR2, cabelo: "#141010", cabeloBR: "crespo", chapeu: "marinheiro" } },
  imigrante: { nome: "Imigrante italiano", papel: "Chegada a Santos", ficha: ["Boina e colete", "Mala na mão", "Figurante"],
    visual: { traje: "terno", cor: "#5a4a3a", calca: "#4a3a2a", pele: PELE_EUR, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", chapeu: "boina", corChapeu: "#3a3a3a", colete: "#3a2a1a" } },
  imigranteJP: { nome: "Imigrante japonês", papel: "Kasato Maru, 1908", ficha: ["Terno escuro e chapéu", "Mala", "Figurante"],
    visual: { traje: "terno", cor: "#2a2a30", calca: "#2a2a30", pele: "#e8c49a", cabelo: "#141010", penteado: "curto", chapeu: "coco", corChapeu: "#1a1a1e" } },
  operario: { nome: "Operário", papel: "São Paulo, 1917", ficha: ["Boné e camisa", "Figurante"],
    visual: { traje: "terno", cor: "#4a4a52", calca: "#3a3a40", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", chapeu90: "boneOperario" } },
  tenente: { nome: "Tenente", papel: "Forte de Copacabana, 1922", ficha: ["Farda cáqui", "Jovem", "Figurante"],
    visual: { traje: "oficial", cor: "#8a7a54", calca: "#8a7a54", pele: PELE_EUR, cabelo: "#2a2018", penteado: "curto", quepe: "#7a6a48", botas: "#2a1e14", objBR: "mosquete" } },
  prestes: { nome: "Luís Carlos Prestes", papel: "Coluna Prestes, 1925–27", ficha: ["Barba escura cheia", "Farda de campanha", "Chapéu de aba"],
    visual: { traje: "oficial", cor: "#7a6a4a", calca: "#7a6a4a", pele: PELE_EUR, cabelo: "#1e1410", penteado: "curto", barba: "cheia", corBarba: "#1e1410", chapeuBR: "abas", corChapeuBR: "#5a4a34", botas: "#2a1e14", largura: 0.9 } },
  vargas: { nome: "Getúlio Vargas", papel: "Presidente, 1930–45", ficha: ["Baixo e de rosto redondo", "Sem barba, cabelo ralo", "Charuto e sorriso calmo"],
    visual: { traje: "terno", cor: "#3a3a40", calca: "#3a3a40", pele: "#e8c0a0", cabelo: "#3a3430", penteado: "entradas", gravata: "#3a2a4a", charuto: true, altura: 0.88, largura: 1.12 } },
  vargas30: { nome: "Vargas em 1930", papel: "Revolução de 1930", ficha: ["Farda de campanha", "Chapéu gaúcho", "Charuto"],
    visual: { traje: "oficial", cor: "#7a6a4a", calca: "#7a6a4a", pele: "#e8c0a0", cabelo: "#3a3430", penteado: "entradas", chapeuBR: "abas", corChapeuBR: "#5a4a34", botas: "#2a1e14", charuto: true, altura: 0.88, largura: 1.12 } },
  gaucho30: { nome: "Soldado gaúcho", papel: "Revolução de 1930", ficha: ["Lenço vermelho", "Chapéu de aba", "Figurante"],
    visual: { traje: "gibao", cor: "#6a5a40", calca: "#d8ccb0", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", chapeuBR: "abas", corChapeuBR: "#3a2e22", faixa: "#c8302a", botas: "#2a1e14", objBR: "mosquete" } },
  joaoPessoa: { nome: "João Pessoa", papel: "Governador da Paraíba", ficha: ["Bigode", "Terno escuro", "Assassinado em 1930"],
    visual: { traje: "terno", cor: "#22222a", calca: "#22222a", pele: PELE_EUR, cabelo: "#2a2018", penteado: "repartido", bigode: "grosso", gravata: "#1d1b20" } },
  olga: { nome: "Olga Benário", papel: "Comunista alemã, 1908–42", ficha: ["Cabelo escuro curto", "Roupa simples", "Grávida em 1936"],
    visual: { traje: "vestido", cor: "#4a4a52", pele: PELE_EUR, cabelo: "#2a1e16", penteado: "curto", altura: 0.92 } },
  eleitora: { nome: "Eleitora", papel: "Voto feminino, 1932", ficha: ["Chapéu e vestido dos anos 30", "Figurante"],
    visual: { traje: "vestido", cor: "#5a3a4a", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "ondulado", chapeu: "feminino", corChapeu: "#3a2a3a", altura: 0.9, objBR: "carta" } },
  paulista32: { nome: "Soldado paulista", papel: "Revolução de 1932", ficha: ["Capacete de aço", "Farda cáqui", "Figurante"],
    visual: { traje: "oficial", cor: "#8a7a54", calca: "#8a7a54", pele: PELE_EUR, cabelo: "#2a2018", penteado: "curto", chapeu90: "capacete", botas: "#2a1e14", objBR: "mosquete" } },
  pracinha: { nome: "Pracinha da FEB", papel: "Itália, 1944–45", ficha: ["Capacete e farda verde-oliva", "Distintivo da cobra fumando", "Fuzil"],
    visual: { traje: "oficial", cor: "#5a5a3a", calca: "#5a5a3a", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", chapeu90: "capacete", botas: "#2a1e14", objBR: "mosquete" } },
  pracinhaNegro: { nome: "Pracinha da FEB", papel: "Itália, 1944–45", ficha: ["Capacete e farda verde-oliva", "Figurante"],
    visual: { traje: "oficial", cor: "#5a5a3a", calca: "#5a5a3a", pele: PELE_AFR2, cabelo: "#141010", cabeloBR: "crespo", chapeu90: "capacete", botas: "#2a1e14", objBR: "mosquete" } },
  general45: { nome: "General", papel: "Outubro de 1945", ficha: ["Farda e quepe", "Figurante"],
    visual: { traje: "oficial", cor: "#5a5a3a", calca: "#5a5a3a", pele: PELE_EUR, cabelo: "#8a847c", penteado: "entradas", chapeu: "oficial", corChapeu: "#4a4a30", medalhas: 3, botas: "#2a1e14", idade: 0.6 } },
  povo30: { nome: "Trabalhador", papel: "Anos 1930–40", ficha: ["Chapéu e terno simples", "Figurante"],
    visual: { traje: "terno", cor: "#6a5a4a", calca: "#5a4a3a", pele: "#b07a50", cabelo: "#1a1412", penteado: "curto", bigode: "fino", chapeu: "coco", corChapeu: "#2a2a2a" } },
};

// Reaproveita o elenco da Parte 1 (Dom Pedro I, Leopoldina, escravizados, figurantes) e soma os novos.
export const ELENCO_B2: Record<string, Ficha> = { ...(ELENCO_BR as Record<string, Ficha>), ...NOVOS };
export const IDS_NOVOS = Object.keys(NOVOS);

const POR_PAGINA = 6;
export const PAGINAS_B2 = Math.ceil(IDS_NOVOS.length / POR_PAGINA);
export const ElencoB2: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_B2;
  const ids = IDS_NOVOS.slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#d8d2c2, #efe6d2)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={SERIF} fontWeight={700} fontSize="56" fill="#2a2118">Elenco · Do Império a Vargas</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_B2}</text>
        {ids.map((id, i) => {
          const e = NOVOS[id];
          const x = 170 + i * 316;
          return (
            <g key={id}>
              <rect x={x - 150} y="110" width="300" height="950" rx="18" fill="#fffaf0" opacity="0.55" />
              <PessoaB2 x={x} y={760} s={0.95} {...e.visual} respira={0.2} />
              <rect x={x - 150} y="790" width="300" height="64" fill="#2a2118" />
              <text x={x} y="834" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={e.nome.length > 20 ? 23 : e.nome.length > 15 ? 28 : 33} fill="#efe0b0">{e.nome}</text>
              <text x={x} y="886" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={e.papel.length > 28 ? 17 : 20} fill="#5a4a38">{e.papel}</text>
              {e.ficha.map((f, k) => <text key={k} x={x - 138} y={928 + k * 30} fontFamily={SERIF} fontWeight={600} fontSize="19" fill="#2a2118">• {f}</text>)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export { PELE_EUR, PELE_EUR2, PELE_AFR, PELE_AFR2, PELE_IND };
