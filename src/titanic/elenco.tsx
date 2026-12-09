// Elenco do vídeo "Titanic" (abril de 1912). Traços conferidos em fotos da época.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { Pessoa1912, type Corpo1912 } from "./Pessoa1912";

const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
const AZUL = "#1b2030";

type Ficha = { nome: string; papel: string; ficha: string[]; visual: Corpo1912 };
export const ELENCO_TITANIC: Record<string, Ficha> = {
  fleet: { nome: "Frederick Fleet", papel: "Vigia, 24 anos", ficha: ["Viu o iceberg do cesto da gávea", "Rosto liso, cabelo escuro curto", "Malha de marinheiro, boné"],
    visual: { traje: "marinheiro", cor: "#252b3c", penteado: "curto", cabelo: "#3a2a1e", chapeu: "marinheiro", pele: "#e2b28c" } },
  smith: { nome: "Edward Smith", papel: "Capitão, 62 anos", ficha: ["Barba branca aparada e bigode", "Cabelo branco", "Quepe da White Star, 4 galões"],
    visual: { traje: "oficial", cor: AZUL, cabelo: "#e8e4dc", corBarba: "#eeeae2", barba: "aparada", penteado: "entradas", chapeu: "oficial", galoes: 4, idade: 1, pele: "#e8b89a", largura: 1.06 } },
  murdoch: { nome: "William Murdoch", papel: "Primeiro oficial, 39 anos", ficha: ["De serviço na colisão", "Rosto liso, cabelo escuro", "Escocês, 3 galões"],
    visual: { traje: "oficial", cor: AZUL, cabelo: "#3a2a1e", penteado: "repartido", chapeu: "oficial", galoes: 3, pele: "#e6b893" } },
  ismay: { nome: "Bruce Ismay", papel: "Presidente da White Star Line, 49 anos", ficha: ["Alto, bigode escuro grosso", "Cabelo escuro repartido", "Terno escuro e colete"],
    visual: { traje: "terno", cor: "#2a2a2e", colete: "#3a3a3e", cabelo: "#2a2420", bigode: "grosso", penteado: "repartido", altura: 1.06, pele: "#e4b896" } },
  andrews: { nome: "Thomas Andrews", papel: "Engenheiro do estaleiro, 39 anos", ficha: ["Projetou o navio", "Rosto liso, cabelo escuro ondulado", "Terno marrom, robusto"],
    visual: { traje: "terno", cor: "#4a3c30", colete: "#5a4a3a", gravata: "#2a2420", cabelo: "#2e2218", penteado: "repartido", largura: 1.08, pele: "#e6b893" } },
  lightoller: { nome: "Charles Lightoller", papel: "Segundo oficial, 38 anos", ficha: ["Comandou botes a bombordo", "Rosto liso, cabelo castanho", "2 galões"],
    visual: { traje: "oficial", cor: AZUL, cabelo: "#5a4030", penteado: "repartido", chapeu: "oficial", galoes: 2, pele: "#e4b28c" } },
  phillips: { nome: "Jack Phillips", papel: "Telegrafista-chefe, 25 anos", ficha: ["Funcionário da Marconi", "Rosto liso, cabelo escuro", "Uniforme da Marconi"],
    visual: { traje: "telegrafista", cor: "#22283a", cabelo: "#2e241c", penteado: "repartido", pele: "#e6b893" } },
  bride: { nome: "Harold Bride", papel: "Segundo telegrafista, 22 anos", ficha: ["Sobreviveu no bote dobrável B", "Rosto redondo, liso", "Cabelo castanho-claro"],
    visual: { traje: "telegrafista", cor: "#22283a", cabelo: "#8a6a48", penteado: "curto", pele: "#ecc4a0", largura: 0.96, altura: 0.96 } },
  lowe: { nome: "Harold Lowe", papel: "Quinto oficial, 29 anos", ficha: ["Atirou para o alto no bote 14", "Voltou para buscar sobreviventes", "Galês, 1 galão"],
    visual: { traje: "oficial", cor: AZUL, cabelo: "#3a2a1e", penteado: "curto", chapeu: "oficial", galoes: 1, pele: "#e2b28c" } },
  isidor: { nome: "Isidor Straus", papel: "Dono da Macy's, 67 anos", ficha: ["Ficou a bordo com a mulher", "Barba branca cheia", "Calvo, terno escuro"],
    visual: { traje: "terno", cor: "#26262a", colete: "#34343a", cabelo: "#d8d4cc", corBarba: "#e4e0d8", barba: "cheia", penteado: "calvo", idade: 1, altura: 0.94, pele: "#e8bc9c", objeto: "bengala" } },
  ida: { nome: "Ida Straus", papel: "Esposa de Isidor, 63 anos", ficha: ["Recusou lugar no bote", "Cabelo grisalho preso", "Vestido escuro, chapéu"],
    visual: { traje: "vestido", cor: "#2e2630", cabelo: "#b4aca4", penteado: "coque", chapeu: "feminino", corChapeu: "#241c26", pluma: "#4a3a4a", idade: 0.8, altura: 0.9, largura: 0.9, pele: "#ecc4a4" } },
  astor: { nome: "John Jacob Astor", papel: "Milionário, 47 anos", ficha: ["O homem mais rico a bordo", "Alto, bigode, cabelo ralo", "Casaco longo"],
    visual: { traje: "casaco", cor: "#2a2c30", cabelo: "#4a3a2c", bigode: "grosso", penteado: "entradas", altura: 1.07, pele: "#e6b893" } },
  molly: { nome: "Margaret \"Molly\" Brown", papel: "Passageira, 44 anos", ficha: ["Mandou remar no bote 6", "Chapéu grande de abas", "Casaco de pele"],
    visual: { traje: "vestido", cor: "#5a3a2c", cabelo: "#7a4a2a", penteado: "ondulado", chapeu: "feminino", corChapeu: "#3a2a22", pluma: "#c8b8a0", largura: 1.04, pele: "#ecc0a0" } },
  jessop: { nome: "Violet Jessop", papel: "Camareira, 24 anos", ficha: ["Sobreviveu a três naufrágios", "Cabelo escuro, touca branca", "Vestido preto e avental"],
    visual: { traje: "camareira", cor: "#1e1c20", cabelo: "#2a1e18", penteado: "coque", chapeu: "touca", altura: 0.93, largura: 0.88, pele: "#ecc4a0" } },
  rostron: { nome: "Arthur Rostron", papel: "Capitão do Carpathia, 42 anos", ficha: ["Correu 4 horas para o resgate", "Rosto liso, entradas", "Uniforme da Cunard"],
    visual: { traje: "oficial", cor: "#1a1e2a", cabelo: "#5a4634", penteado: "entradas", chapeu: "oficial", galoes: 4, pele: "#e4b490" } },
  lord: { nome: "Stanley Lord", papel: "Capitão do Californian, 34 anos", ficha: ["Parado no gelo, perto demais", "Rosto liso, cabelo escuro", "Uniforme da Leyland Line"],
    visual: { traje: "oficial", cor: "#1e2228", cabelo: "#2e241c", penteado: "repartido", chapeu: "oficial", galoes: 4, pele: "#e6b893" } },
  joughin: { nome: "Charles Joughin", papel: "Padeiro-chefe, 33 anos", ficha: ["Horas na água gelada", "Sobreviveu (uísque?)", "Dólmã branco, calça xadrez"],
    visual: { traje: "padeiro", cor: "#efeae0", cabelo: "#4a3626", penteado: "curto", chapeu: "padeiro", largura: 1.1, pele: "#e8b894" } },
  terceira: { nome: "Figurantes", papel: "Terceira classe e tripulação", ficha: ["Imigrantes com boina e xale", "Foguistas de regata suja", "Usados nas multidões"],
    visual: { traje: "casaco", cor: "#4a4236", calca: "#3a342c", cabelo: "#5a4030", bigode: "fino", penteado: "curto", chapeu: "boina", corChapeu: "#3e382e", pele: "#dcae88" } },
};
export const PAGINAS_TITANIC = Math.ceil(Object.keys(ELENCO_TITANIC).length / 3);

export const ElencoTitanic: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_TITANIC;
  const ids = Object.keys(ELENCO_TITANIC).slice(pagina * 3, pagina * 3 + 3);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#d8d2c2, #efe6d2)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={SERIF} fontWeight={700} fontSize="56" fill="#2a2118">Elenco · Titanic (1912)</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_TITANIC}</text>
        {ids.map((id, i) => {
          const e = ELENCO_TITANIC[id];
          const x = 320 + i * 640;
          return (
            <g key={id}>
              <rect x={x - 300} y="110" width="600" height="950" rx="18" fill="#fffaf0" opacity="0.55" />
              <Pessoa1912 x={x} y={770} s={1.12} {...e.visual} respira={0.2} />
              {id === "terceira" && <>
                <Pessoa1912 x={x - 170} y={760} s={0.9} traje="vestido" cor="#6a5a48" cabelo="#3a2a1e" penteado="coque" pele="#e4b896" />
                <Pessoa1912 x={x + 175} y={760} s={0.95} traje="foguista" cabelo="#2a2018" penteado="curto" bigode="grosso" pele="#d8a882" />
              </>}
              <rect x={x - 300} y="800" width="600" height="70" fill="#2a2118" />
              <text x={x} y="850" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="42" fill="#efe0b0">{e.nome}</text>
              <text x={x} y="906" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="28" fill="#5a4a38">{e.papel}</text>
              {e.ficha.map((f, k) => <text key={k} x={x - 270} y={950 + k * 30} fontFamily={SERIF} fontWeight={600} fontSize="27" fill="#2a2118">• {f}</text>)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
