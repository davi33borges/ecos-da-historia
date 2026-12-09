// Elenco de "Da volta de Vargas à Constituição" (Parte 3). Traços tirados de fotografias da época.
// Quem não tem foto conhecida do grande público (militantes, operários, estudantes) aparece como figurante genérico.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { PessoaB2, ELENCO_B2, type CorpoB2, PELE_EUR, PELE_EUR2, PELE_AFR, PELE_AFR2 } from "../brasil2/elenco";

const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });

type Ficha = { nome: string; papel: string; ficha: string[]; visual: CorpoB2 };
const OLIVA = "#4e5236", OLIVA2 = "#5e6242", TERNO = "#2a2a30", TERNO2 = "#3e4048", GRIS = "#b8b2aa", BRANCO = "#ece8e2";

const NOVOS: Record<string, Ficha> = {
  vargas50: { nome: "Getúlio Vargas (1954)", papel: "Presidente eleito, 71 anos", ficha: ["Baixo e corpulento", "Cabelo ralo e grisalho", "Terno claro e charuto"],
    visual: { traje: "terno", cor: "#d8d2c4", calca: "#d8d2c4", pele: "#e8c0a0", cabelo: "#a8a49c", penteado: "entradas", gravata: "#3a2a4a", charuto: true, altura: 0.86, largura: 1.16, idade: 1 } },
  dutra: { nome: "Eurico Gaspar Dutra", papel: "Presidente, 1946–51", ficha: ["General, rosto largo", "Cabelo ralo para trás", "Farda de general"],
    visual: { traje: "oficial", cor: OLIVA, calca: OLIVA, pele: "#e0b894", cabelo: "#4a4038", penteado: "entradas", platinas: OLIVA, medalhas: 4, botas: "#1a1a14", largura: 1.1, idade: 0.8 } },
  lacerda: { nome: "Carlos Lacerda", papel: "Jornalista e político", ficha: ["Alto e magro", "Óculos de aro grosso", "Testa alta, cabelo para trás"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: PELE_EUR, cabelo: "#3a3028", penteado: "entradas", oculos: "grosso", gravata: "#7a2a22", altura: 1.06, largura: 0.9 } },
  gregorio: { nome: "Gregório Fortunato", papel: "Chefe da guarda de Vargas", ficha: ["Homem negro, alto e forte", "Terno branco", "Apelidado de Anjo Negro"],
    visual: { traje: "terno", cor: "#ece6da", calca: "#ece6da", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", bigode: "fino", gravata: "#1d1b20", altura: 1.08, largura: 1.12 } },
  majorVaz: { nome: "Major Rubens Vaz", papel: "Aeronáutica, morto em 1954", ficha: ["Farda azul da Aeronáutica", "Bigode fino"],
    visual: { traje: "oficial", cor: "#3a4a6a", calca: "#3a4a6a", pele: PELE_EUR, cabelo: "#2a2018", penteado: "repartido", bigode: "fino", chapeu: "oficial", corChapeu: "#3a4a6a", platinas: "#3a4a6a" } },
  jk: { nome: "Juscelino Kubitschek", papel: "Presidente, 1956–61", ficha: ["Sorriso largo, testa alta", "Cabelo escuro para trás", "Terno escuro"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: "#dcae88", cabelo: "#1e1814", penteado: "penteadoTras", gravata: "#2a3a5a", sobrancelhas: "grossas" } },
  lott: { nome: "Marechal Henrique Lott", papel: "Ministro da Guerra, 1955", ficha: ["Alto e magro", "Cabelo grisalho curto", "Farda e quepe"],
    visual: { traje: "oficial", cor: OLIVA, calca: OLIVA, pele: PELE_EUR, cabelo: "#8a847c", penteado: "curto", bigode: "escovinha", chapeu: "oficial", corChapeu: OLIVA, platinas: OLIVA, medalhas: 5, botas: "#1a1a14", altura: 1.06, largura: 0.9, idade: 0.8 } },
  candango: { nome: "Candango", papel: "Construtor de Brasília", ficha: ["Migrante do Nordeste ou de Minas", "Capacete e camisa suada", "Figurante"],
    visual: { traje: "gibao", cor: "#c8b896", calca: "#5a5a6a", pele: "#b07a50", cabelo: "#1a1412", penteado: "curto", bigode: "grosso", chapeu90: "boneOperario", botas: "#3a2a1a" } },
  pele: { nome: "Pelé (1958)", papel: "17 anos, Copa da Suécia", ficha: ["Garoto negro, magro", "Camisa da seleção", "Cabelo bem curto"],
    visual: { traje: "gibao", cor: "#f2d02a", calca: "#2a4aa8", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", meias: "#f0ece4", altura: 0.94, largura: 0.86 } },
  janio: { nome: "Jânio Quadros", papel: "Presidente, 1961", ficha: ["Óculos de aro grosso", "Bigode fino, cabelo desalinhado", "Terno amarrotado"],
    visual: { traje: "terno", cor: "#4a4a50", calca: "#4a4a50", pele: PELE_EUR, cabelo: "#1e1814", penteado: "volumoso", oculos: "grosso", bigode: "fino", gravata: "#1d1b20", sobrancelhas: "grossas", largura: 0.92 } },
  jango: { nome: "João Goulart (Jango)", papel: "Presidente, 1961–64", ficha: ["Rosto redondo", "Cabelo escuro para trás", "Terno escuro"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: "#e0b894", cabelo: "#1e1814", penteado: "penteadoTras", gravata: "#3a3a44", largura: 1.08 } },
  brizola: { nome: "Leonel Brizola", papel: "Governador do RS, 1961", ficha: ["Cabelo ondulado para trás", "Rosto fino", "Terno e lenço"],
    visual: { traje: "terno", cor: TERNO2, calca: TERNO2, pele: PELE_EUR2, cabelo: "#2a2018", penteado: "ondulado", gravata: "#9a2a22" } },
  mourao: { nome: "Gen. Olímpio Mourão Filho", papel: "Saiu de Juiz de Fora, 1964", ficha: ["Cachimbo", "Farda de campanha", "Autor do Plano Cohen (1937)"],
    visual: { traje: "oficial", cor: OLIVA2, calca: OLIVA2, pele: PELE_EUR, cabelo: "#9a948c", penteado: "entradas", cachimbo: true, chapeu: "oficial", corChapeu: OLIVA2, platinas: OLIVA2, botas: "#1a1a14", idade: 0.8 } },
  castelo: { nome: "Castelo Branco", papel: "1º general, 1964–67", ficha: ["Baixo, pescoço curto", "Cabeça grande e calva", "Farda de marechal"],
    visual: { traje: "oficial", cor: OLIVA, calca: OLIVA, pele: "#e0b894", cabelo: "#8a847c", penteado: "calvo", platinas: OLIVA, medalhas: 6, botas: "#1a1a14", altura: 0.86, largura: 1.06, idade: 0.8 } },
  costaSilva: { nome: "Costa e Silva", papel: "2º general, 1967–69", ficha: ["Óculos de aro grosso", "Cabelo grisalho", "Baixou o AI-5"],
    visual: { traje: "oficial", cor: OLIVA, calca: OLIVA, pele: PELE_EUR, cabelo: GRIS, penteado: "entradas", oculos: "grosso", platinas: OLIVA, medalhas: 5, botas: "#1a1a14", idade: 0.8 } },
  medici: { nome: "Emílio Médici", papel: "3º general, 1969–74", ficha: ["Cabelo branco para trás", "Sobrancelhas grossas", "Terno escuro"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: PELE_EUR, cabelo: BRANCO, penteado: "penteadoTras", sobrancelhas: "grossas", gravata: "#1d1b20", altura: 1.04, idade: 1 } },
  geisel: { nome: "Ernesto Geisel", papel: "4º general, 1974–79", ficha: ["Calvo, alto e magro", "Rosto severo", "Terno escuro"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: PELE_EUR, cabelo: GRIS, penteado: "calvo", gravata: "#1d1b20", altura: 1.06, largura: 0.88, idade: 1 } },
  figueiredo: { nome: "João Figueiredo", papel: "5º general, 1979–85", ficha: ["Óculos escuros", "Cabelo grisalho curto", "Gostava de cavalos"],
    visual: { traje: "terno", cor: TERNO2, calca: TERNO2, pele: "#dcae88", cabelo: GRIS, penteado: "curto", oculos: "grosso", gravata: "#1d1b20", largura: 1.06, idade: 0.8 } },
  delfim: { nome: "Delfim Netto", papel: "Ministro da Fazenda, 1967–74", ficha: ["Óculos grandes", "Rosto redondo", "Terno"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: PELE_EUR, cabelo: "#1e1814", penteado: "repartido", oculos: "grosso", gravata: "#3a2a4a", largura: 1.14 } },
  herzog: { nome: "Vladimir Herzog", papel: "Jornalista, morto em 1975", ficha: ["Cabelo escuro", "Diretor de jornalismo da TV Cultura", "38 anos"],
    visual: { traje: "terno", cor: "#5a5048", calca: "#3a3a40", pele: PELE_EUR, cabelo: "#2a2018", penteado: "ondulado", gravata: "#2a2a30" } },
  edson: { nome: "Edson Luís", papel: "Estudante, 18 anos (1968)", ficha: ["Secundarista paraense", "Camisa clara", "Morto no Calabouço"],
    visual: { traje: "gibao", cor: "#ece6da", calca: "#3a3a48", pele: "#a87048", cabelo: "#141010", cabeloBR: "crespo", largura: 0.88 } },
  estudante: { nome: "Estudante", papel: "1968", ficha: ["Cabelo comprido", "Camisa e calça jeans", "Figurante"],
    visual: { traje: "gibao", cor: "#d8d0bc", calca: "#3a4a6a", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "volumoso", bigode: "fino" } },
  estudanteM: { nome: "Estudante", papel: "1968", ficha: ["Cabelo longo", "Vestido curto", "Figurante"],
    visual: { traje: "vestido", cor: "#c8603a", pele: PELE_EUR, cabelo: "#3a2418", penteado: "lenco", corLenco: "#e8c040", altura: 0.9 } },
  pm: { nome: "Policial militar", papel: "Repressão às passeatas", ficha: ["Capacete e cassetete", "Farda cáqui", "Figurante"],
    visual: { traje: "oficial", cor: "#7a6a48", calca: "#7a6a48", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", chapeu90: "capacete", botas: "#1a1a14" } },
  soldado64: { nome: "Soldado do Exército", papel: "1964", ficha: ["Capacete e farda verde-oliva", "Fuzil", "Figurante"],
    visual: { traje: "oficial", cor: OLIVA2, calca: OLIVA2, pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", chapeu90: "capacete", botas: "#1a1a14", objBR: "mosquete" } },
  soldado64N: { nome: "Soldado do Exército", papel: "1964", ficha: ["Capacete e farda verde-oliva", "Figurante"],
    visual: { traje: "oficial", cor: OLIVA2, calca: OLIVA2, pele: PELE_AFR2, cabelo: "#141010", cabeloBR: "crespo", chapeu90: "capacete", botas: "#1a1a14", objBR: "mosquete" } },
  general: { nome: "General", papel: "Ditadura, 1964–85", ficha: ["Farda e quepe", "Medalhas", "Figurante"],
    visual: { traje: "oficial", cor: OLIVA, calca: OLIVA, pele: PELE_EUR, cabelo: GRIS, penteado: "entradas", chapeu: "oficial", corChapeu: OLIVA, platinas: OLIVA, medalhas: 5, botas: "#1a1a14", idade: 0.8 } },
  censor: { nome: "Censor", papel: "Redações, 1968–78", ficha: ["Terno cinza e gravata", "Carimbo na mão", "Figurante"],
    visual: { traje: "terno", cor: "#6a6a70", calca: "#6a6a70", pele: PELE_EUR, cabelo: "#3a3028", penteado: "repartido", bigode: "fino", oculos: "aro", gravata: "#2a2a30", objeto: "papel" } },
  jornalista: { nome: "Jornalista", papel: "Redação, anos 70", ficha: ["Camisa de manga dobrada", "Figurante"],
    visual: { traje: "terno", cor: "#e8e4dc", calca: "#4a4a52", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "volumoso", bigode: "grosso", gravata: "#6a3a2a" } },
  migrante: { nome: "Migrante nordestino", papel: "Anos 50–70", ficha: ["Chapéu de palha", "Mala de papelão", "Figurante"],
    visual: { traje: "gibao", cor: "#d8ccb0", calca: "#6a5a44", pele: "#a87048", cabelo: "#141010", penteado: "curto", bigode: "grosso", chapeuBR: "abas", corChapeuBR: "#c8a868", objeto: "papel" } },
  migranteM: { nome: "Migrante nordestina", papel: "Anos 50–70", ficha: ["Lenço na cabeça", "Vestido simples", "Figurante"],
    visual: { traje: "vestido", cor: "#7a5a8a", pele: "#b07a50", cabelo: "#141010", penteado: "lenco", corLenco: "#e8dcc4", altura: 0.9 } },
  metalurgico: { nome: "Metalúrgico", papel: "ABC paulista, 1978–80", ficha: ["Macacão azul", "Figurante"],
    visual: { traje: "gibao", cor: "#3a5a8a", calca: "#3a5a8a", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", botas: "#2a2a2a" } },
  lula79: { nome: "Lula (1979)", papel: "Líder metalúrgico", ficha: ["Barba escura cheia", "Cabelo escuro", "Camisa simples"],
    visual: { traje: "gibao", cor: "#e8e2d4", calca: "#4a4a52", pele: "#d8a880", cabelo: "#1e1814", penteado: "volumoso", barba: "cheia", corBarba: "#1e1814", largura: 1.06 } },
  dante: { nome: "Dante de Oliveira", papel: "Deputado de Mato Grosso", ficha: ["Jovem, 31 anos", "Bigode e cabelo escuro", "Terno"],
    visual: { traje: "terno", cor: TERNO2, calca: TERNO2, pele: PELE_EUR2, cabelo: "#1e1814", penteado: "volumoso", bigode: "grosso", gravata: "#8a6a2a" } },
  tancredo: { nome: "Tancredo Neves", papel: "Eleito em 1985, 74 anos", ficha: ["Cabelo branco e ralo", "Rosto largo, papada", "Terno escuro"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: PELE_EUR, cabelo: BRANCO, penteado: "entradas", gravata: "#2a3a5a", largura: 1.12, idade: 1 } },
  sarney: { nome: "José Sarney", papel: "Presidente, 1985–90", ficha: ["Bigode preto grosso", "Cabelo preto", "Terno escuro"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: PELE_EUR2, cabelo: "#141010", penteado: "repartido", bigode: "grosso", corBarba: "#141010", gravata: "#3a2a4a" } },
  ulysses: { nome: "Ulysses Guimarães", papel: "Presidente da Constituinte", ficha: ["Calvo, cabelo branco nas laterais", "Óculos de aro grosso", "71 anos"],
    visual: { traje: "terno", cor: TERNO, calca: TERNO, pele: PELE_EUR, cabelo: BRANCO, penteado: "calvo", oculos: "grosso", gravata: "#3a3a44", idade: 1 } },
  povo80: { nome: "Manifestante", papel: "Diretas Já, 1984", ficha: ["Camiseta amarela", "Figurante"],
    visual: { traje: "gibao", cor: "#f0c820", calca: "#3a4a6a", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "volumoso", bigode: "grosso" } },
  povo80M: { nome: "Manifestante", papel: "Diretas Já, 1984", ficha: ["Camiseta amarela", "Figurante"],
    visual: { traje: "vestido", cor: "#f0c820", pele: "#a87048", cabelo: "#141010", penteado: "cacheado", altura: 0.9 } },
  povo80N: { nome: "Manifestante", papel: "Diretas Já, 1984", ficha: ["Camiseta amarela", "Figurante"],
    visual: { traje: "gibao", cor: "#f0c820", calca: "#4a4a52", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo" } },
  constituinte: { nome: "Constituinte", papel: "1987–88", ficha: ["Terno e gravata", "Figurante"],
    visual: { traje: "terno", cor: TERNO2, calca: TERNO2, pele: PELE_EUR, cabelo: "#5a4a3a", penteado: "repartido", bigode: "grosso", gravata: "#6a2a2a" } },
  indigena88: { nome: "Liderança indígena", papel: "Constituinte, 1987–88", ficha: ["Cocar de penas", "Pintura de urucum", "Figurante"],
    visual: { traje: "gibao", cor: "#c8603a", calca: "#5a4a3a", pele: "#a86a40", cabelo: "#141010", cabeloBR: "cuia", chapeuBR: "cocar", plumaBR: "#e8c040", pintura: "urucum" } },
  eleitor89: { nome: "Eleitora", papel: "1989", ficha: ["Roupa dos anos 80", "Título de eleitor", "Figurante"],
    visual: { traje: "vestido", cor: "#2a6a8a", pele: PELE_AFR2, cabelo: "#141010", penteado: "cacheado", altura: 0.9, objBR: "carta" } },
  cidadao50: { nome: "Trabalhador", papel: "Anos 50", ficha: ["Chapéu e terno simples", "Figurante"],
    visual: { traje: "terno", cor: "#6a5a4a", calca: "#5a4a3a", pele: "#b07a50", cabelo: "#1a1412", penteado: "curto", bigode: "fino", chapeu: "coco", corChapeu: "#2a2a2a" } },
};

export const ELENCO_B3: Record<string, Ficha> = { ...(ELENCO_B2 as Record<string, Ficha>), ...NOVOS };
export const IDS_NOVOS3 = Object.keys(NOVOS);
export { PessoaB2 as PessoaB3 };

const POR_PAGINA = 6;
export const PAGINAS_B3 = Math.ceil(IDS_NOVOS3.length / POR_PAGINA);
export const ElencoB3: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_B3;
  const ids = IDS_NOVOS3.slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#d8d2c2, #efe6d2)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={SERIF} fontWeight={700} fontSize="56" fill="#2a2118">Elenco · Da volta de Vargas à Constituição</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_B3}</text>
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
export { PELE_EUR, PELE_EUR2, PELE_AFR, PELE_AFR2 };
