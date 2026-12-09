// Elenco do vídeo "A queda da União Soviética" (1917–1991). Traços conferidos em fotos públicas de cada pessoa.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/CormorantGaramond";
import { Pessoa1990, type Corpo1990 } from "./Pessoa1990";

const { fontFamily: SERIF } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
const TERNO = "#2c2e33", CINZA = "#4a4c50", KHAKI = "#6e6a48", OLIVA = "#56603e";

type Ficha = { nome: string; papel: string; ficha: string[]; visual: Corpo1990 };
export const ELENCO_URSS: Record<string, Ficha> = {
  lenin: { nome: "Vladimir Lênin", papel: "Líder bolchevique, 1917", ficha: ["Calvo, cavanhaque e bigode ruivos", "Terno escuro e colete", "Fundador da URSS"],
    visual: { traje: "terno", cor: "#2a2624", colete: "#34302c", cabelo: "#8a5a34", penteado: "calvo", cavanhaque: true, pele: "#e8bc9c", altura: 0.94 } },
  stalin: { nome: "Josef Stalin", papel: "Ditador, 1924–1953", ficha: ["Bigode grosso, cabelo para trás", "Túnica simples cáqui", "Cachimbo"],
    visual: { traje: "telegrafista", cor: KHAKI, calca: "#5e5a3e", cabelo: "#3a3430", penteado: "penteadoTras", bigode: "grosso", cachimbo: true, pele: "#dcae8e", altura: 0.95 } },
  khrushchev: { nome: "Nikita Khrushchev", papel: "Líder, 1953–1964", ficha: ["Calvo, rosto redondo", "Denunciou os crimes de Stalin", "Terno largo"],
    visual: { traje: "terno", cor: "#33353a", cabelo: "#c8c0b4", penteado: "calvo", largura: 1.14, altura: 0.92, pele: "#eab89a", idade: 0.6 } },
  brejnev: { nome: "Leonid Brejnev", papel: "Líder, 1964–1982", ficha: ["Sobrancelhas grossas e escuras", "Cabelo escuro para trás", "Estrelas de Herói no peito"],
    visual: { traje: "terno", cor: TERNO, cabelo: "#2e2a28", penteado: "penteadoTras", sobrancelhas: "grossas", estrelas: 5, medalhas: 10, largura: 1.1, idade: 1, pele: "#e0b090" } },
  andropov: { nome: "Iuri Andropov", papel: "Ex-chefe da KGB, 1982–1984", ficha: ["Óculos de aro grosso", "Cabelo grisalho e ralo", "Magro, sério"],
    visual: { traje: "terno", cor: "#303236", cabelo: "#b0aca6", penteado: "penteadoTras", oculos: "grosso", idade: 1, largura: 0.94, pele: "#e4b898" } },
  chernenko: { nome: "Konstantin Chernenko", papel: "Líder, 1984–1985", ficha: ["Cabelo branco para trás", "Rosto largo, cansado", "Enfisema"],
    visual: { traje: "terno", cor: "#34363a", cabelo: "#dedad2", penteado: "penteadoTras", idade: 1, largura: 1.06, pele: "#e8bca0", altura: 0.94 } },
  gorbachev: { nome: "Mikhail Gorbachev", papel: "Líder, 1985–1991", ficha: ["Marca de nascença na testa", "Careca, laterais grisalhas", "Terno escuro, 54 anos em 1985"],
    visual: { traje: "terno", cor: "#2a2c32", gravata: "#6a2a2a", cabelo: "#8a8078", penteado: "calvo", mancha: true, largura: 1.04, pele: "#e8b898" } },
  yeltsin: { nome: "Boris Yeltsin", papel: "Presidente da Rússia, 1991", ficha: ["Alto e largo", "Cabelo grisalho volumoso", "Terno, voz de comando"],
    visual: { traje: "terno", cor: "#383a40", gravata: "#2a3a5a", cabelo: "#d4d0ca", penteado: "volumoso", altura: 1.1, largura: 1.12, pele: "#e8b494" } },
  reagan: { nome: "Ronald Reagan", papel: "Presidente dos EUA", ficha: ["Topete castanho-escuro", "Pele bronzeada", "Terno azul-marinho"],
    visual: { traje: "terno", cor: "#1e2638", gravata: "#7a2a2a", cabelo: "#3e2c22", penteado: "topete", altura: 1.04, pele: "#e0a888", idade: 0.6 } },
  thatcher: { nome: "Margaret Thatcher", papel: "Primeira-ministra britânica", ficha: ["Cabelo loiro-acinzentado armado", "Conjunto azul", "Colar de pérolas"],
    visual: { traje: "vestido", cor: "#24407a", cabelo: "#c8b48c", penteado: "laque", colar: true, pele: "#f0c8aa", altura: 0.92 } },
  rust: { nome: "Mathias Rust", papel: "Piloto amador, 18 anos", ficha: ["Pousou ao lado da Praça Vermelha", "Óculos, cabelo castanho", "Jaqueta vermelha de voo"],
    visual: { traje: "casaco", cor: "#9a2a26", calca: "#2e3440", cabelo: "#6a4a30", penteado: "curto", oculos: "aro", pele: "#f0c8a8", largura: 0.92 } },
  schabowski: { nome: "Günter Schabowski", papel: "Porta-voz da Alemanha Oriental", ficha: ["Cabelo grisalho, óculos", "Terno cinza", "A coletiva de 9 de novembro"],
    visual: { traje: "terno", cor: CINZA, cabelo: "#b8b4ae", penteado: "penteadoTras", oculos: "aro", objeto: "papel", gesto: 0.5, pele: "#ecc0a2" } },
  jager: { nome: "Harald Jäger", papel: "Oficial do posto da rua Bornholmer", ficha: ["Abriu a cancela pouco antes da meia-noite", "Uniforme cinza-esverdeado", "Quepe da Alemanha Oriental"],
    visual: { traje: "telegrafista", cor: "#62665e", cabelo: "#4a3a2c", penteado: "curto", chapeu90: "quepeRDA", platinas: "#4a5048", pele: "#e8bc9c" } },
  ceausescu: { nome: "Nicolae Ceaușescu", papel: "Ditador da Romênia", ficha: ["Cabelo grisalho ondulado", "Sobretudo escuro", "Vaiado ao vivo em 21/12/1989"],
    visual: { traje: "casaco", cor: "#262628", cabelo: "#8a8680", penteado: "cacheado", idade: 1, pele: "#e2b496", altura: 0.94 } },
  elena: { nome: "Elena Ceaușescu", papel: "Mulher de Ceaușescu", ficha: ["Cabelo escuro preso", "Casaco escuro", "Fuzilada com ele no Natal"],
    visual: { traje: "vestido", cor: "#2e2a2c", cabelo: "#3a3030", penteado: "coque", idade: 1, pele: "#e8bca0", altura: 0.88 } },
  havel: { nome: "Václav Havel", papel: "Dramaturgo, presidente em 1989", ficha: ["Cabelo castanho ondulado", "Bigode", "Jaqueta simples"],
    visual: { traje: "casaco", cor: "#5a5246", calca: "#3a3630", cabelo: "#6a4a32", penteado: "cacheado", bigode: "fino", pele: "#ecc0a0" } },
  shevardnadze: { nome: "Eduard Shevardnadze", papel: "Ministro das Relações Exteriores", ficha: ["Cabelo branco volumoso", "Georgiano", "Renunciou em dezembro de 1990"],
    visual: { traje: "terno", cor: "#303238", cabelo: "#d6d2cc", penteado: "volumoso", pele: "#e2b090" } },
  ianaiev: { nome: "Guennadi Ianaiev", papel: "Vice-presidente, líder do golpe", ficha: ["Cabelo ralo para trás", "Rosto inchado", "As mãos tremiam na coletiva"],
    visual: { traje: "terno", cor: "#2e3036", cabelo: "#6a625a", penteado: "entradas", largura: 1.06, pele: "#e8b494" } },
  kravchuk: { nome: "Leonid Kravchuk", papel: "Presidente da Ucrânia", ficha: ["Cabelo grisalho para trás", "Terno escuro", "Belaveja, 8/12/1991"],
    visual: { traje: "terno", cor: "#2c2e34", cabelo: "#b4b0aa", penteado: "penteadoTras", pele: "#e6b898" } },
  shushkevich: { nome: "Stanislau Shushkevich", papel: "Líder da Bielorrússia", ficha: ["Anfitrião na floresta", "Cabelo grisalho", "Físico de formação"],
    visual: { traje: "terno", cor: "#34363c", cabelo: "#a8a49e", penteado: "repartido", pele: "#e8bc9c" } },
  bush: { nome: "George Bush", papel: "Presidente dos EUA, 1991", ficha: ["Alto e magro", "Cabelo grisalho de lado", "Terno azul-escuro"],
    visual: { traje: "terno", cor: "#1e2434", cabelo: "#8a8278", penteado: "lateral", altura: 1.08, largura: 0.94, pele: "#ecc0a2" } },
  putin: { nome: "Vladimir Putin", papel: "Presidente da Rússia (epílogo)", ficha: ["Cabelo ralo, claro", "Terno escuro", "Ex-agente da KGB"],
    visual: { traje: "terno", cor: "#25272c", cabelo: "#9a8a72", penteado: "entradas", altura: 0.94, pele: "#ecc4a6" } },
  soldado: { nome: "Soldado soviético", papel: "Afeganistão, tanques de 1991", ficha: ["Uniforme oliva", "Capacete", "Figurante"],
    visual: { traje: "telegrafista", cor: OLIVA, calca: "#4a5236", cabelo: "#5a4030", penteado: "curto", chapeu90: "capacete", platinas: "#3e4630", pele: "#e2b090" } },
  bombeiro: { nome: "Bombeiro de Chernobyl", papel: "Abril de 1986", ficha: ["Capacete de bombeiro", "Lona escura", "Figurante"],
    visual: { traje: "casaco", cor: "#3a3e44", calca: "#2e3238", cabelo: "#4a3a2c", penteado: "curto", chapeu90: "capaceteBombeiro", pele: "#e6b893" } },
  fila: { nome: "Na fila", papel: "Cidadãos soviéticos", ficha: ["Lenço na cabeça, casaco", "Gorro de pele (ushanka)", "Usados nas filas e multidões"],
    visual: { traje: "vestido", cor: "#5a4a42", cabelo: "#5a4030", penteado: "lenco", corLenco: "#8a3a34", pele: "#ecc4a4", altura: 0.9, objeto: "nenhum" } },
};
const POR_PAGINA = 4;
export const PAGINAS_URSS = Math.ceil(Object.keys(ELENCO_URSS).length / POR_PAGINA);

export const ElencoURSS: React.FC = () => {
  const pagina = useCurrentFrame() % PAGINAS_URSS;
  const ids = Object.keys(ELENCO_URSS).slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#d8d2c2, #efe6d2)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x="60" y="76" fontFamily={SERIF} fontWeight={700} fontSize="56" fill="#2a2118">Elenco · A queda da União Soviética</text>
        <text x="1860" y="76" textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize="34" fill="#5a4a38">página {pagina + 1} de {PAGINAS_URSS}</text>
        {ids.map((id, i) => {
          const e = ELENCO_URSS[id];
          const x = 240 + i * 480;
          return (
            <g key={id}>
              <rect x={x - 225} y="110" width="450" height="950" rx="18" fill="#fffaf0" opacity="0.55" />
              <Pessoa1990 x={x} y={760} s={1.05} {...e.visual} respira={0.2} />
              {id === "fila" && <Pessoa1990 x={x + 120} y={750} s={0.95} traje="casaco" cor="#4a4440" calca="#2e2c2a" cabelo="#4a3a2c" penteado="curto" chapeu90="ushanka" pele="#e2b494" bigode="grosso" />}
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
