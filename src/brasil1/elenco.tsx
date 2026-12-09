// Elenco de "O Brasil antes de Cabral" (Parte 1). Traços tirados dos retratos da época quando existem.
// Quem não tem retrato (Zumbi, Tiradentes, Aleijadinho, Caramuru) aparece com traços genéricos, sem inventar rosto "oficial".
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { PessoaBR, type CorpoBR } from "./PessoaBR";

const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
export const PELE_IND = "#b07a4e", PELE_IND2 = "#9a6840", PELE_AFR = "#6a4430", PELE_AFR2 = "#7a5038", PELE_EUR = "#e6b893", PELE_EUR2 = "#d9a47e";

type Ficha = { nome: string; papel: string; ficha: string[]; visual: CorpoBR };
export const ELENCO_BR: Record<string, Ficha> = {
  luzia: { nome: "Luzia", papel: "Lagoa Santa, ~11 mil anos", ficha: ["Jovem de ~20 anos", "Rosto da reconstrução do crânio", "Cabelo preto curto"],
    visual: { traje: "nu", pele: "#8a5a3a", cabelo: "#1a1412", cabeloBR: "crespo", tanga: "#8a6a4a", altura: 0.88, largura: 0.9, colarContas: "#e8dcc0" } },
  niede: { nome: "Niède Guidon", papel: "Arqueóloga, Serra da Capivara", ficha: ["Cabelo branco e curto", "Roupa de campo", "Chapéu de sol"],
    visual: { traje: "casaco", cor: "#b8a47a", calca: "#8a7a5a", pele: PELE_EUR, cabelo: "#ece8e2", penteado: "curto", idade: 1, altura: 0.9, chapeuBR: "abas", corChapeuBR: "#d8c8a0" } },
  tupinamba: { nome: "Guerreiro tupinambá", papel: "Litoral, século 16", ficha: ["Cocar de penas", "Pintura de jenipapo e urucum", "Arco e flecha"],
    visual: { traje: "nu", pele: PELE_IND, cabelo: "#141010", cabeloBR: "cuia", chapeuBR: "cocar", plumaBR: "#e8b830", pintura: "ambas", tanga: "#a08050", colarContas: "#f0e8d8", objBR: "arco" } },
  tupiMulher: { nome: "Mulher tupi", papel: "Aldeia do litoral", ficha: ["Cabelo longo e liso", "Pintura de jenipapo", "Figurante"],
    visual: { traje: "nu", pele: PELE_IND, cabelo: "#141010", cabeloBR: "longo", pintura: "jenipapo", tanga: "#a08050", colarContas: "#c8302a", altura: 0.9, largura: 0.88 } },
  paje: { nome: "Pajé", papel: "Líder espiritual", ficha: ["Cocar maior", "Maracá na mão", "Figurante"],
    visual: { traje: "nu", pele: PELE_IND2, cabelo: "#2a2420", cabeloBR: "cuia", chapeuBR: "cocar", plumaBR: "#c8302a", pintura: "urucum", tanga: "#8a6a40", colarContas: "#f0e8d8", idade: 1 } },
  staden: { nome: "Hans Staden", papel: "Alemão capturado, 1554", ficha: ["Barba cheia", "Camisa rasgada", "Escreveu o livro em 1557"],
    visual: { traje: "gibao", cor: "#c8bca0", calca: "#7a6a50", pele: PELE_EUR, cabelo: "#6a4a2a", penteado: "curto", barba: "cheia", descalco: true } },
  cabral: { nome: "Pedro Álvares Cabral", papel: "Comandante da frota, 1500", ficha: ["Barba castanha cheia", "Boina preta com pluma", "Capa e Cruz da Ordem de Cristo"],
    visual: { traje: "gibao", cor: "#3a2a2a", calca: "#2b2832", pele: "#f1c7a0", cabelo: "#5a3823", penteado: "curto", barba: "cheia", chapeuBR: "boinaRen", corChapeuBR: "#1d1b22", capa: "#1d1b22", corForroCapa: "#b3261e", gola: "babado", meias: "#2b2832", objBR: "espada", cruzCristo: true } },
  caminha: { nome: "Pero Vaz de Caminha", papel: "Escrivão da frota", ficha: ["Mais velho, barba grisalha", "Boina simples", "Pena e papel"],
    visual: { traje: "gibao", cor: "#4a3a2e", calca: "#3a302a", pele: PELE_EUR, cabelo: "#9a948c", penteado: "calvo", barba: "aparada", corBarba: "#b4aea6", idade: 1, chapeuBR: "boinaRen", corChapeuBR: "#3a302a", plumaBR: "#3a302a", meias: "#3a302a", objBR: "pena" } },
  marujo: { nome: "Marinheiro português", papel: "Frota de 1500", ficha: ["Camisa clara, barrete", "Pés descalços", "Figurante"],
    visual: { traje: "gibao", cor: "#d8ccb0", calca: "#6a5a44", pele: PELE_EUR2, cabelo: "#3a2a1a", penteado: "curto", barba: "aparada", chapeu: "boina", corChapeu: "#9c2a22", descalco: true } },
  frei: { nome: "Frei Henrique de Coimbra", papel: "Rezou a primeira missa", ficha: ["Hábito franciscano marrom", "Cabeça raspada no alto", "Cruz na mão"],
    visual: { traje: "casaco", cor: "#6a4a30", pele: PELE_EUR, cabelo: "#5a4a3a", penteado: "calvo", batina: "#6a4a30", objBR: "cruz", idade: 0.6 } },
  caramuru: { nome: "Diogo Álvares, o Caramuru", papel: "Náufrago na Bahia", ficha: ["Sem retrato da época", "Barba, roupa gasta", "Viveu com os tupinambás"],
    visual: { traje: "gibao", cor: "#b8a888", calca: "#8a7a5a", pele: "#d8a070", cabelo: "#4a3020", cabeloBR: "comprido", barba: "cheia", descalco: true, colarContas: "#f0e8d8" } },
  paraguacu: { nome: "Paraguaçu", papel: "Filha de chefe tupinambá", ficha: ["Cabelo longo", "Colar de contas", "Casou com o Caramuru"],
    visual: { traje: "nu", pele: PELE_IND, cabelo: "#141010", cabeloBR: "longo", tanga: "#a08050", colarContas: "#e8b830", pintura: "jenipapo", altura: 0.9, largura: 0.88 } },
  martim: { nome: "Martim Afonso de Sousa", papel: "Fundou São Vicente, 1532", ficha: ["Barba escura", "Armadura e capa", "Gola de rufo"],
    visual: { traje: "oficial", cor: "#5a5a60", calca: "#2a2a2e", pele: PELE_EUR, cabelo: "#2a2018", penteado: "curto", barba: "cheia", gola: "rufo", capa: "#7a2020", meias: "#2a2a2e", objBR: "espada", chapeuBR: "boinaRen", corChapeuBR: "#2a2a2e" } },
  tome: { nome: "Tomé de Sousa", papel: "1º governador-geral, 1549", ficha: ["Barba grisalha", "Gola de rufo", "Fundou Salvador"],
    visual: { traje: "gibao", cor: "#2a2a30", calca: "#2a2a30", pele: PELE_EUR, cabelo: "#7a746c", penteado: "calvo", barba: "cheia", corBarba: "#8a847c", gola: "rufo", capa: "#2a2a30", meias: "#1a1a1e", idade: 1, chapeuBR: "boinaRen", corChapeuBR: "#1a1a1e" } },
  nobrega: { nome: "Manuel da Nóbrega", papel: "Jesuíta, chegou em 1549", ficha: ["Batina preta", "Barba escura", "Cruz na mão"],
    visual: { traje: "casaco", cor: "#1c1a1e", pele: PELE_EUR, cabelo: "#2a2018", penteado: "calvo", barba: "cheia", batina: "#1c1a1e", objBR: "cruz" } },
  anchieta: { nome: "José de Anchieta", papel: "Jesuíta, São Paulo, 1554", ficha: ["Jovem, sem barba", "Batina preta", "Escreveu na língua tupi"],
    visual: { traje: "casaco", cor: "#1c1a1e", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "curto", batina: "#1c1a1e", objBR: "pena", largura: 0.9 } },
  villegagnon: { nome: "Nicolas de Villegagnon", papel: "França Antártica, 1555", ficha: ["Barba longa", "Armadura francesa", "Almirante"],
    visual: { traje: "oficial", cor: "#6a6a70", calca: "#1e2a4a", pele: PELE_EUR, cabelo: "#5a4030", penteado: "calvo", barbaLongaBR: true, corBarba: "#6a5040", gola: "rufo", capa: "#1e2a5a", corForroCapa: "#e8c040", meias: "#1e2a4a" } },
  estacio: { nome: "Estácio de Sá", papel: "Fundou o Rio, 1565", ficha: ["Jovem, barba curta", "Elmo e couraça", "Morreu de uma flechada"],
    visual: { traje: "oficial", cor: "#7a7a80", calca: "#3a2a2a", pele: PELE_EUR, cabelo: "#2a2018", penteado: "curto", barba: "aparada", chapeuBR: "elmo", gola: "rufo", meias: "#3a2a2a", objBR: "espada" } },
  senhor: { nome: "Senhor de engenho", papel: "Pernambuco e Bahia", ficha: ["Chapéu de abas largas", "Roupa clara e botas", "Figurante"],
    visual: { traje: "gibao", cor: "#e8e0cc", calca: "#4a3a2a", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "curto", bigode: "grosso", barba: "aparada", chapeuBR: "abas", corChapeuBR: "#3a2a1e", botas: "#3a2a1a", largura: 1.12 } },
  feitor: { nome: "Feitor", papel: "Capataz do engenho", ficha: ["Chapéu de palha", "Chicote", "Figurante"],
    visual: { traje: "gibao", cor: "#8a7a5a", calca: "#5a4a3a", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", chapeuBR: "abas", corChapeuBR: "#c8b078", botas: "#3a2a1a", objBR: "chicote" } },
  escravizado: { nome: "Homem escravizado", papel: "Engenho, séculos 16 a 19", ficha: ["Calça de algodão cru", "Pés descalços", "Figurante"],
    visual: { traje: "nu", pele: PELE_AFR, calca: "#d8ccb0", cabelo: "#141010", cabeloBR: "crespo", descalco: true } },
  escravizada: { nome: "Mulher escravizada", papel: "Engenho e cidade", ficha: ["Turbante e saia longa", "Pés descalços", "Figurante"],
    visual: { traje: "vestido", cor: "#e8dcc4", pele: PELE_AFR2, cabelo: "#141010", chapeuBR: "turbante", turbanteCor: "#c86a3a", saiaBR: "#8a5a3a", descalco: true, altura: 0.9 } },
  cativo: { nome: "Africano no porão", papel: "Navio negreiro", ficha: ["Correntes nos pulsos", "Quase sem roupa", "Figurante"],
    visual: { traje: "nu", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", tanga: "#a89a80", correntes: true } },
  zumbi: { nome: "Zumbi dos Palmares", papel: "Líder de Palmares, morto em 1695", ficha: ["Não existe retrato dele", "Traços genéricos, de guerreiro", "Lança e colar"],
    visual: { traje: "nu", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", calca: "#8a6a4a", colarContas: "#e8dcc0", faixa: "#8a3a2a", objBR: "lanca", descalco: true, largura: 1.05 } },
  gangaZumba: { nome: "Ganga Zumba", papel: "Líder de Palmares até 1678", ficha: ["Sem retrato", "Mais velho, manto", "Aceitou o acordo"],
    visual: { traje: "nu", pele: PELE_AFR2, cabelo: "#5a5450", cabeloBR: "crespo", calca: "#8a6a4a", capa: "#6a3a2a", corForroCapa: "#c8a040", colarContas: "#e8b830", idade: 1, barba: "aparada", corBarba: "#8a847c", descalco: true } },
  quilombola: { nome: "Quilombola", papel: "Palmares", ficha: ["Roupa simples", "Enxada ou lança", "Figurante"],
    visual: { traje: "nu", pele: PELE_AFR2, cabelo: "#141010", cabeloBR: "crespo", calca: "#b8a888", descalco: true, objBR: "foice" } },
  jorgeVelho: { nome: "Domingos Jorge Velho", papel: "Bandeirante, Palmares 1694", ficha: ["Chapéu de abas", "Gibão de couro", "Mosquete e botas"],
    visual: { traje: "gibao", cor: "#7a5a3a", calca: "#4a3a2a", pele: PELE_EUR2, cabelo: "#3a2a1a", penteado: "curto", barba: "cheia", chapeuBR: "abas", corChapeuBR: "#4a3a2a", botas: "#2a1e14", objBR: "mosquete" } },
  bandeirante: { nome: "Bandeirante", papel: "São Paulo, séculos 17 e 18", ficha: ["Gibão de couro acolchoado", "Chapéu de abas", "Mosquete"],
    visual: { traje: "gibao", cor: "#8a6a44", calca: "#5a4a34", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", barba: "cheia", chapeuBR: "abas", corChapeuBR: "#5a4a34", botas: "#2a1e14", objBR: "mosquete" } },
  raposo: { nome: "Antônio Raposo Tavares", papel: "Bandeirante, Guairá ~1630", ficha: ["Barba grisalha", "Gibão e chapéu de abas", "Atacou as missões"],
    visual: { traje: "gibao", cor: "#6a4a30", calca: "#4a3a2a", pele: PELE_EUR2, cabelo: "#6a645c", penteado: "curto", barba: "cheia", corBarba: "#8a847c", chapeuBR: "abas", corChapeuBR: "#2a2018", plumaBR: "#c8302a", botas: "#2a1e14", objBR: "espada", idade: 0.6 } },
  nassau: { nome: "Maurício de Nassau", papel: "Governador do Brasil holandês, 1637–44", ficha: ["Cabelo longo e bigode", "Armadura e gola larga", "Faixa laranja"],
    visual: { traje: "oficial", cor: "#4a4a50", calca: "#2a2a2e", pele: PELE_EUR, cabelo: "#5a3a22", cabeloBR: "comprido", bigode: "fino", cavanhaque: true, gola: "larga", faixa: "#e07a20", botas: "#2a1e14", objBR: "espada" } },
  holandes: { nome: "Soldado holandês", papel: "Recife, 1630–54", ficha: ["Chapéu de abas", "Gola larga branca", "Mosquete"],
    visual: { traje: "gibao", cor: "#3a3a40", calca: "#4a3a2a", pele: PELE_EUR, cabelo: "#8a6a3a", penteado: "curto", bigode: "fino", chapeuBR: "abas", corChapeuBR: "#1e1e22", plumaBR: "#e07a20", gola: "larga", botas: "#2a1e14", objBR: "mosquete" } },
  camarao: { nome: "Filipe Camarão", papel: "Líder potiguar, Guararapes", ficha: ["Indígena potiguar", "Farda e espada", "Sem retrato da época"],
    visual: { traje: "oficial", cor: "#2a3a5a", calca: "#2a2a2e", pele: PELE_IND, cabelo: "#141010", cabeloBR: "cuia", faixa: "#c8302a", botas: "#2a1e14", objBR: "espada" } },
  henriqueDias: { nome: "Henrique Dias", papel: "Comandante negro, Guararapes", ficha: ["Farda e chapéu", "Perdeu a mão esquerda em combate", "Sem retrato da época"],
    visual: { traje: "oficial", cor: "#5a2a2a", calca: "#2a2a2e", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", chapeuBR: "abas", corChapeuBR: "#1e1e22", botas: "#2a1e14", objBR: "espada" } },
  vidal: { nome: "André Vidal de Negreiros", papel: "Senhor de engenho, Guararapes", ficha: ["Bigode e cavanhaque", "Armadura", "Paraibano"],
    visual: { traje: "oficial", cor: "#6a6a70", calca: "#2a2a2e", pele: PELE_EUR, cabelo: "#2a2018", cabeloBR: "comprido", bigode: "fino", cavanhaque: true, gola: "larga", botas: "#2a1e14", objBR: "espada" } },
  vieira: { nome: "João Fernandes Vieira", papel: "Senhor de engenho, Guararapes", ficha: ["Bigode", "Armadura e faixa", "Nascido na Madeira"],
    visual: { traje: "oficial", cor: "#5a5a60", calca: "#2a2a2e", pele: PELE_EUR, cabelo: "#3a2a1a", cabeloBR: "comprido", bigode: "grosso", gola: "larga", faixa: "#c8302a", botas: "#2a1e14", objBR: "espada" } },
  minerador: { nome: "Minerador escravizado", papel: "Minas Gerais, século 18", ficha: ["Dentro da água fria", "Bateia na mão", "Figurante"],
    visual: { traje: "nu", pele: PELE_AFR, cabelo: "#141010", cabeloBR: "crespo", calca: "#c8bca0", descalco: true, objBR: "bateia" } },
  emboaba: { nome: "Emboaba", papel: "Recém-chegado às minas", ficha: ["Português ou baiano", "Chapéu e casaco", "Figurante"],
    visual: { traje: "gibao", cor: "#5a3a3a", calca: "#3a3a3a", pele: PELE_EUR, cabelo: "#2a2018", cabeloBR: "rabo", barba: "aparada", chapeuBR: "tricornio", meias: "#e8e0cc", objBR: "mosquete" } },
  aleijadinho: { nome: "Aleijadinho", papel: "Antônio Francisco Lisboa, 1738–1814", ficha: ["Não existe retrato confiável", "Capuz, rosto na sombra", "Ferramentas amarradas às mãos"],
    visual: { traje: "gibao", cor: "#4a3a30", calca: "#3a302a", pele: "#a8744a", cabelo: "#1a1412", penteado: "curto", chapeuBR: "capuz", corChapeuBR: "#3a2e24", objBR: "machado" } },
  gusmao: { nome: "Alexandre de Gusmão", papel: "Diplomata, Tratado de Madri", ficha: ["Peruca branca", "Casaca bordada", "Nascido em Santos"],
    visual: { traje: "casaco", cor: "#3a4a6a", calca: "#3a4a6a", pele: PELE_EUR, cabelo: "#ece8e2", cabeloBR: "rabo", gola: "babado", meias: "#f0ece2", objBR: "carta" } },
  tiradentesMito: { nome: "Tiradentes (o mito)", papel: "Imagem criada na República", ficha: ["Barba e cabelo longos", "Camisola branca", "Não é um retrato real"],
    visual: { traje: "casaco", cor: "#f0ece2", calca: "#f0ece2", pele: PELE_EUR, cabelo: "#4a3020", cabeloBR: "comprido", barbaLongaBR: true, corBarba: "#4a3020", descalco: true } },
  tiradentes: { nome: "Tiradentes, o alferes", papel: "Joaquim José da Silva Xavier", ficha: ["Ninguém sabe o rosto dele", "Farda azul de alferes", "Rosto genérico, sem barba longa"],
    visual: { traje: "oficial", cor: "#2a3a6a", calca: "#e8dcc0", pele: PELE_EUR, cabelo: "#3a2a1a", cabeloBR: "rabo", chapeuBR: "tricornio", gola: "babado", botas: "#1a1412" } },
  silverio: { nome: "Joaquim Silvério dos Reis", papel: "O delator, 1789", ficha: ["Peruca e tricórnio", "Casaca vermelha", "Devia muito à Coroa"],
    visual: { traje: "casaco", cor: "#6a2a2a", calca: "#6a2a2a", pele: PELE_EUR, cabelo: "#d8d4cc", cabeloBR: "rabo", chapeuBR: "tricornio", gola: "babado", meias: "#f0ece2", objBR: "carta" } },
  inconfidente: { nome: "Inconfidente", papel: "Poeta ou padre, Vila Rica", ficha: ["Peruca e casaca", "Homem rico e culto", "Figurante"],
    visual: { traje: "casaco", cor: "#2a3a3a", calca: "#2a3a3a", pele: PELE_EUR, cabelo: "#d8d4cc", cabeloBR: "rabo", gola: "babado", meias: "#f0ece2" } },
  alfaiate: { nome: "Alfaiate de Salvador", papel: "Conjuração Baiana, 1798", ficha: ["Homem negro livre", "Roupa simples", "Figurante"],
    visual: { traje: "casaco", cor: "#d8ccb0", calca: "#5a4a3a", pele: PELE_AFR2, cabelo: "#141010", cabeloBR: "crespo", gola: "babado", descalco: true } },
  mariaI: { nome: "Dona Maria I", papel: "Rainha de Portugal", ficha: ["Senhora idosa", "Vestido escuro e coroa", "Considerada louca"],
    visual: { traje: "vestido", cor: "#2a2a3a", pele: PELE_EUR, cabelo: "#d8d4cc", penteado: "coque", idade: 1, chapeuBR: "coroa", capa: "#5a1a2a", altura: 0.9 } },
  napoleao: { nome: "Napoleão Bonaparte", papel: "Imperador da França", ficha: ["Bicorne preto atravessado", "Farda azul e colete branco", "Baixo e de cabelo curto"],
    visual: { traje: "oficial", cor: "#1e2a5a", calca: "#f0ece2", pele: PELE_EUR, cabelo: "#2a2018", penteado: "curto", chapeuBR: "bicorne", corChapeuBR: "#141418", plumaBR: "#2a4a9a", dragonas: true, botas: "#141418", altura: 0.94 } },
  domJoao: { nome: "Dom João VI", papel: "Príncipe regente, rei em 1818", ficha: ["Rosto redondo, papada", "Casaca com faixa e medalhas", "Lábio grosso"],
    visual: { traje: "casaco", cor: "#2a3a2a", calca: "#2a3a2a", pele: PELE_EUR, cabelo: "#6a5a4a", penteado: "entradas", faixa: "#c8302a", medalhas: 4, gola: "babado", meias: "#f0ece2", largura: 1.28, idade: 1 } },
  debret: { nome: "Jean-Baptiste Debret", papel: "Pintor francês, no Rio 1816–31", ficha: ["Cabelo grisalho encaracolado", "Casaca escura", "Desenhou o Rio inteiro"],
    visual: { traje: "casaco", cor: "#2a2a30", calca: "#3a3a40", pele: PELE_EUR, cabelo: "#9a948c", penteado: "cacheado", gola: "babado", botas: "#1a1412", objBR: "pena", idade: 0.6 } },
  pedro: { nome: "Dom Pedro I", papel: "Príncipe regente, imperador em 1822", ficha: ["23 anos, suíças grossas", "Cabelo escuro cacheado", "Farda com dragonas"],
    visual: { traje: "oficial", cor: "#1e2a4a", calca: "#f0ece2", pele: PELE_EUR, cabelo: "#2a1e16", penteado: "cacheado", suicas: true, dragonas: true, faixa: "#2a7a3a", botas: "#141418", chapeuBR: "bicorne", corChapeuBR: "#141418", plumaBR: "#2a7a3a" } },
  pedroViagem: { nome: "Dom Pedro na estrada", papel: "7 de setembro de 1822", ficha: ["Roupa de viagem", "Chapéu e botas", "Sem uniforme de gala"],
    visual: { traje: "gibao", cor: "#5a4a3a", calca: "#d8ccb0", pele: PELE_EUR, cabelo: "#2a1e16", penteado: "cacheado", suicas: true, botas: "#2a1e14", chapeuBR: "bicorne", corChapeuBR: "#2a2620", plumaBR: "#2a6a3a" } },
  leopoldina: { nome: "Maria Leopoldina", papel: "Princesa, da Áustria", ficha: ["Cabelo claro, rosto redondo", "Vestido império verde", "Estudava plantas e minerais"],
    visual: { traje: "vestido", cor: "#2a6a4a", pele: "#f0cfb0", cabelo: "#b08a50", penteado: "coque", colar: true, altura: 0.9, objBR: "carta" } },
  bonifacio: { nome: "José Bonifácio", papel: "Patriarca da Independência", ficha: ["Cabelo branco", "Testa alta, sem barba", "Cientista de Santos"],
    visual: { traje: "casaco", cor: "#1e1e24", calca: "#1e1e24", pele: PELE_EUR, cabelo: "#ece8e2", penteado: "entradas", gola: "babado", idade: 1, botas: "#141418" } },
  quiteria: { nome: "Maria Quitéria", papel: "1ª mulher soldado, 1823", ficha: ["Farda azul com saiote", "Barretina com pluma", "Cabelo curto"],
    visual: { traje: "oficial", cor: "#1e2a5a", calca: "#1e2a5a", saiaBR: "#1e2a5a", pele: "#d9a47e", cabelo: "#1a1412", penteado: "curto", chapeuBR: "tricornio", corChapeuBR: "#141418", objBR: "mosquete", altura: 0.9, largura: 0.9 } },
  joana: { nome: "Sóror Joana Angélica", papel: "Abadessa, morta em 1822", ficha: ["Hábito de freira", "Véu preto", "Convento da Lapa, Salvador"],
    visual: { traje: "vestido", cor: "#3a3a3a", pele: PELE_EUR, cabelo: "#1a1412", penteado: "coque", chapeuBR: "capuz", corChapeuBR: "#141414", idade: 1, altura: 0.9 } },
  cochrane: { nome: "Lorde Cochrane", papel: "Almirante escocês", ficha: ["Cabelo ruivo", "Farda azul de almirante", "Comandou a marinha"],
    visual: { traje: "oficial", cor: "#1a2240", calca: "#1a2240", pele: "#ecc4a8", cabelo: "#9a4a22", penteado: "ondulado", dragonas: true, botas: "#141418", chapeuBR: "bicorne", corChapeuBR: "#141418", galoes: 3 } },
  soldadoPT: { nome: "Soldado português", papel: "1822–1823", ficha: ["Farda azul e branca", "Barretina", "Mosquete"],
    visual: { traje: "oficial", cor: "#2a3a6a", calca: "#f0ece2", pele: PELE_EUR, cabelo: "#3a2a1a", penteado: "curto", bigode: "grosso", chapeuBR: "tricornio", botas: "#141418", objBR: "mosquete" } },
  guarda: { nome: "Guarda de honra", papel: "Comitiva de 1822", ficha: ["Farda simples", "Chapéu de viagem", "Figurante"],
    visual: { traje: "gibao", cor: "#4a4a3a", calca: "#d8ccb0", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", bigode: "grosso", chapeuBR: "bicorne", corChapeuBR: "#2a2620", botas: "#2a1e14" } },
  bombeiro: { nome: "Bombeiro", papel: "Rio de Janeiro, 2018", ficha: ["Farda caqui e capacete", "Figurante"],
    visual: { traje: "casaco", cor: "#9a8a5a", calca: "#7a6a44", pele: PELE_EUR2, cabelo: "#2a2018", penteado: "curto", chapeu90: "capaceteBombeiro" } },
  pesquisadora: { nome: "Pesquisadora do museu", papel: "2018", ficha: ["Jaleco branco", "Figurante"],
    visual: { traje: "vestido", cor: "#f0ece4", pele: "#c8926c", cabelo: "#2a1e16", penteado: "coque", altura: 0.9 } },
};
const POR_PAGINA = 5;
export const PAGINAS_BR = Math.ceil(Object.keys(ELENCO_BR).length / POR_PAGINA);

export const ElencoBR: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_BR;
  const ids = Object.keys(ELENCO_BR).slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#d8d2c2, #efe6d2)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={SERIF} fontWeight={700} fontSize="56" fill="#2a2118">Elenco · O Brasil antes de Cabral</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_BR}</text>
        {ids.map((id, i) => {
          const e = ELENCO_BR[id];
          const x = 200 + i * 380;
          return (
            <g key={id}>
              <rect x={x - 180} y="110" width="360" height="950" rx="18" fill="#fffaf0" opacity="0.55" />
              <PessoaBR x={x} y={760} s={1.0} {...e.visual} respira={0.2} />
              <rect x={x - 180} y="790" width="360" height="64" fill="#2a2118" />
              <text x={x} y="834" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={e.nome.length > 22 ? 24 : e.nome.length > 16 ? 29 : 35} fill="#efe0b0">{e.nome}</text>
              <text x={x} y="886" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={e.papel.length > 30 ? 18 : 21} fill="#5a4a38">{e.papel}</text>
              {e.ficha.map((f, k) => <text key={k} x={x - 164} y={928 + k * 30} fontFamily={SERIF} fontWeight={600} fontSize="21" fill="#2a2118">• {f}</text>)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
