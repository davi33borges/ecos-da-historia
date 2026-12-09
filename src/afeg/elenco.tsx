// Elenco do vídeo "Afeganistão: como as mulheres perderam tudo" (1919–2026). Traços conferidos em fotos públicas.
// Figurantes (meninas, mulheres, combatentes) são genéricos, sem rosto de pessoa real.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { PessoaAfeg, type CorpoAfeg } from "./PessoaAfeg";

const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
const PELE = "#d9a47e", PELE2 = "#c8926c", PELE3 = "#e2b28c";
const KAMEEZ = "#8a8270", OLIVA = "#5a6044", AZUL_BURCA = "#4f7fb8";

type Ficha = { nome: string; papel: string; ficha: string[]; visual: CorpoAfeg };
export const ELENCO_AFEG: Record<string, Ficha> = {
  amanullah: { nome: "Amanullah Khan", papel: "Rei, 1919–1929", ficha: ["Bigode fino, cabelo escuro", "Farda de gala com quepe", "Abriu as escolas de meninas"],
    visual: { traje: "oficial", cor: "#2a2e3a", galoes: 3, medalhas: 5, cabelo: "#2a2220", penteado: "curto", bigode: "fino", chapeuAf: "kepiReal", pele: PELE3 } },
  soraya: { nome: "Rainha Soraya Tarzi", papel: "Rainha, 1919–1929", ficha: ["Cabelo escuro curto, anos 20", "Vestido europeu e colar", "Tirou o véu em público (1928)"],
    visual: { traje: "vestido", cor: "#3a4a6a", cabelo: "#241c1a", penteado: "ondulado", colar: true, pele: PELE3, altura: 0.92 } },
  zahir: { nome: "Zahir Shah", papel: "Rei, 1933–1973", ficha: ["Calvo, bigode grisalho", "Chapéu karakul cinza", "Terno escuro"],
    visual: { traje: "terno", cor: "#2c2e34", cabelo: "#9a948c", penteado: "calvo", bigode: "fino", chapeuAf: "karakul", pele: PELE3, altura: 1.04 } },
  noorzai: { nome: "Kubra Noorzai", papel: "1ª ministra mulher, 1965", ficha: ["Cabelo preso, sem véu", "Conjunto dos anos 60", "Ministério da Saúde"],
    visual: { traje: "vestido", cor: "#5a6a5a", cabelo: "#2a2220", penteado: "coque", pele: PELE3, altura: 0.9 } },
  estudante: { nome: "Estudante de Cabul", papel: "Anos 60 e 70", ficha: ["Saia e cabelo solto", "Livros na mão", "Figurante"],
    visual: { traje: "vestido", cor: "#9a5a3a", cabelo: "#2a201c", penteado: "ondulado", pele: PELE, altura: 0.88, livros: true } },
  daoud: { nome: "Mohammed Daoud", papel: "Presidente, 1973–1978", ficha: ["Cabeça raspada", "Óculos, olhar duro", "Primo do rei"],
    visual: { traje: "terno", cor: "#26282e", cabelo: "#5a5450", penteado: "calvo", oculos: "aro", sobrancelhas: "grossas", pele: PELE, largura: 1.06 } },
  najibullah: { nome: "Najibullah", papel: "Presidente comunista, 1986–1992", ficha: ["Grande e forte", "Bigode grosso, cabelo preto", "Morto pelo Talibã em 1996"],
    visual: { traje: "terno", cor: "#2a2c32", cabelo: "#1e1a18", penteado: "penteadoTras", bigode: "grosso", pele: PELE, largura: 1.16, altura: 1.04 } },
  mujahid: { nome: "Mujahid", papel: "Rebelde, anos 80", ficha: ["Chapéu pakol, barba cheia", "Kameez e colete", "Figurante"],
    visual: { traje: "casaco", cor: KAMEEZ, calca: "#a09886", colete: "#4a4a3e", cabelo: "#2a2220", penteado: "curto", barba: "cheia", chapeuAf: "pakol", fuzil: true, pele: PELE2 } },
  binladen: { nome: "Osama bin Laden", papel: "Fundador da Al-Qaeda", ficha: ["Alto e magro", "Turbante branco, barba longa", "Jaqueta militar"],
    visual: { traje: "casaco", cor: "#6a6a4e", calca: "#d8d0c0", cabelo: "#2a2220", corBarba: "#4a3e36", barbaLonga: true, chapeuAf: "turbante", corTurbante: "#f0ece2", pele: PELE3, altura: 1.1, largura: 0.86 } },
  omar: { nome: "Mulá Mohammad Omar", papel: "Fundador do Talibã", ficha: ["Turbante preto", "Barba longa e preta", "Perdeu o olho direito"],
    visual: { traje: "casaco", cor: "#3a3a3e", calca: "#5a5a5e", cabelo: "#1a1616", barbaLonga: true, chapeuAf: "turbante", corTurbante: "#1c1c20", olhoFechado: true, pele: PELE2, altura: 1.06 } },
  massoud: { nome: "Ahmad Shah Massoud", papel: "O Leão do Panjshir", ficha: ["Pakol inclinado", "Barba curta, rosto magro", "Jaqueta militar"],
    visual: { traje: "casaco", cor: OLIVA, calca: "#4a4e3a", cabelo: "#2a2220", barba: "aparada", chapeuAf: "pakol", pele: PELE3, largura: 0.92 } },
  taliba: { nome: "Combatente do Talibã", papel: "1996 e 2021", ficha: ["Turbante preto", "Barba, kameez, colete", "Figurante"],
    visual: { traje: "casaco", cor: "#5a5a5e", calca: "#6a6a6e", colete: "#2e2e30", cabelo: "#1e1a18", barba: "cheia", chapeuAf: "turbante", corTurbante: "#1e1e22", fuzil: true, pele: PELE2 } },
  burca: { nome: "Mulher de burca", papel: "1996–2001 e hoje", ficha: ["Burca azul inteira", "Tela na frente dos olhos", "Figurante"],
    visual: { traje: "vestido", burca: AZUL_BURCA, altura: 0.92 } },
  karzai: { nome: "Hamid Karzai", papel: "Presidente, 2001–2014", ficha: ["Calvo, barba grisalha curta", "Chapéu karakul", "Manto chapan verde e roxo"],
    visual: { traje: "casaco", cor: "#e8e2d4", calca: "#e8e2d4", cabelo: "#8a847e", penteado: "calvo", barba: "aparada", corBarba: "#8a847e", chapeuAf: "karakul", chapan: "#3e5a3a", pele: PELE3, largura: 0.94 } },
  laleh: { nome: "Laleh Osmany", papel: "Ativista, Herat", ficha: ["Lenço colorido", "Campanha 'Onde está meu nome?'", "Jovem, 2017"],
    visual: { traje: "vestido", cor: "#5a3a5a", cabelo: "#2a201c", penteado: "curto", veu: "#c8786a", pele: PELE3, altura: 0.9 } },
  ghani: { nome: "Ashraf Ghani", papel: "Presidente, 2014–2021", ficha: ["Calvo, barba grisalha", "Óculos", "Fugiu em 15/08/2021"],
    visual: { traje: "terno", cor: "#2e3036", cabelo: "#aaa49c", penteado: "calvo", barba: "aparada", corBarba: "#b4aea6", oculos: "aro", pele: PELE3, largura: 0.9, idade: 1 } },
  biden: { nome: "Joe Biden", papel: "Presidente dos EUA, 2021", ficha: ["Cabelo branco ralo", "Terno azul-marinho", "Anunciou a retirada"],
    visual: { traje: "terno", cor: "#1e2638", gravata: "#2a3a6a", cabelo: "#ece8e2", penteado: "entradas", pele: "#ecc4a8", idade: 1 } },
  soldadoEUA: { nome: "Soldado americano", papel: "2001–2021", ficha: ["Capacete e farda cor de areia", "Colete tático", "Figurante"],
    visual: { traje: "casaco", cor: "#a8986e", calca: "#9a8a64", colete: "#7a6e50", cabelo: "#5a4030", penteado: "curto", chapeuAf: "capaceteEUA", fuzil: true, pele: "#e8bc9c" } },
  mujahidPorta: { nome: "Zabihullah Mujahid", papel: "Porta-voz do Talibã", ficha: ["Turbante preto", "Barba longa e preta", "Colete escuro"],
    visual: { traje: "casaco", cor: "#d4cec0", calca: "#d4cec0", colete: "#2a2e3a", cabelo: "#1a1616", barbaLonga: true, chapeuAf: "turbante", corTurbante: "#1c1c20", pele: PELE } },
  akhundzada: { nome: "Hibatullah Akhundzada", papel: "Líder supremo desde 2016", ficha: ["Turbante branco", "Barba longa grisalha", "Quase nunca aparece em público"],
    visual: { traje: "casaco", cor: "#e8e2d4", calca: "#e8e2d4", cabelo: "#3a3430", corBarba: "#8a8278", barbaLonga: true, chapeuAf: "turbante", corTurbante: "#f2eee6", pele: PELE, idade: 1, largura: 1.06 } },
  menina: { nome: "Aluna, 2022", papel: "Ensino médio", ficha: ["Uniforme preto, lenço branco", "Livros apertados no peito", "Figurante"],
    visual: { traje: "vestido", cor: "#1e1e22", cabelo: "#2a201c", penteado: "curto", veu: "#f4f2ec", livros: true, pele: PELE3, altura: 0.76 } },
  apresentadora: { nome: "Apresentadora de TV", papel: "Maio de 2022", ficha: ["Lenço escuro", "Rosto coberto por ordem", "Figurante"],
    visual: { traje: "vestido", cor: "#2a2a34", cabelo: "#2a201c", penteado: "curto", veu: "#2a2a30", rostoCoberto: true, pele: PELE3, altura: 0.9 } },
};
const POR_PAGINA = 4;
export const PAGINAS_AFEG = Math.ceil(Object.keys(ELENCO_AFEG).length / POR_PAGINA);

export const ElencoAfeg: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_AFEG;
  const ids = Object.keys(ELENCO_AFEG).slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#d8d2c2, #efe6d2)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={SERIF} fontWeight={700} fontSize="56" fill="#2a2118">Elenco · Afeganistão</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_AFEG}</text>
        {ids.map((id, i) => {
          const e = ELENCO_AFEG[id];
          const x = 240 + i * 480;
          return (
            <g key={id}>
              <rect x={x - 225} y="110" width="450" height="950" rx="18" fill="#fffaf0" opacity="0.55" />
              <PessoaAfeg x={x} y={760} s={1.05} {...e.visual} respira={0.2} />
              <rect x={x - 225} y="790" width="450" height="64" fill="#2a2118" />
              <text x={x} y="836" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={e.nome.length > 18 ? 31 : 37} fill="#efe0b0">{e.nome}</text>
              <text x={x} y="890" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="24" fill="#5a4a38">{e.papel}</text>
              {e.ficha.map((f, k) => <text key={k} x={x - 205} y={934 + k * 30} fontFamily={SERIF} fontWeight={600} fontSize="24" fill="#2a2118">• {f}</text>)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
