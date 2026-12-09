// Vídeo "O Brasil antes de Cabral: a história que a escola pulou" (História do Brasil, Parte 1). 16:9, ~35 min.
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Trilha } from "../Sons";
import { Textura } from "../roma2d/kit16";
import { w } from "./tempo";
import type { Cena } from "./base";
import CAP from "../../public/brasil1/captions.json";
import * as A from "./cenasA";
import * as B from "./cenasB";
import * as C from "./cenasC";
import * as D from "./cenasD";

type Item = { a: string | number; el: Cena; fusao?: boolean; apos?: string; antes?: number };
// Cada plano começa na frase `a` da narração. `apos` = frase anterior que desambigua a busca.
export const ROTEIRO: Item[] = [
  { a: 0, el: A.A1Noite },
  { a: "no meio da quinta da boa vista", el: A.A2Fogo },
  { a: "la dentro havia cerca", el: A.A3Pecas },
  { a: "e numa gaveta", el: A.A4Gaveta, fusao: true },
  { a: "e luzia viveu aqui", el: A.A5Mapa },
  { a: "quando o fogo apaga", el: A.A6Cinzas, fusao: true },
  { a: "aquele palacio tinha sido", el: A.A7Palacio, fusao: true },
  { a: "e foi naquela cidade", el: A.A8Princesa },
  { a: "esta e a historia do brasil", el: A.A9Titulo, fusao: true },
  { a: "neste video a gente vai", el: A.A10Linha, fusao: true },
  { a: "e no final fica uma pergunta", el: A.A11Pergunta, fusao: true },
  // Capítulo 1
  { a: "capitulo um", el: A.B1Cap1, fusao: true, antes: 1.2 },
  { a: "ninguem sabe exatamente", el: A.B2Chegada },
  { a: "luzia e uma das provas", el: A.B3Luzia },
  { a: "mas ha quem defenda", el: A.B4Piaui },
  { a: "a arqueologa niede guidon", el: A.B5Niede },
  { a: "mas ninguem discute", el: A.B6Pinturas },
  { a: "no litoral outros povos", el: A.C1Sambaqui, fusao: true },
  { a: "alguns tem mais de trinta", el: A.C2Altura },
  { a: "dentro deles os arqueologos", el: A.C3Dentro },
  { a: "no norte na ilha de marajo", el: A.C4Marajo },
  { a: "entre os anos quatrocentos", el: A.C5Ceramica },
  { a: "e a propria floresta amazonica", el: A.C6Floresta, fusao: true },
  { a: "mas nas ultimas decadas", el: A.C7Geoglifos },
  { a: "em varios pontos da amazonia", el: A.C8TerraPreta },
  { a: "no alto xingu", el: A.C9Xingu },
  { a: "quando os europeus chegaram", el: A.C10Milhoes },
  { a: "no litoral a maioria", el: A.C11Tupi },
  { a: "para os grupos que nao falavam", el: A.C12Tapuia },
  { a: "os tupinambas eram temidos", el: A.C13Ritual },
  { a: "a gente conhece esse ritual", el: A.C14Staden },
  { a: "esses povos nao chamavam", el: A.C15Nome, fusao: true },
  { a: "e no ano de mil e quinhentos", el: A.C16Velas, fusao: true },
  // Capítulo 2
  { a: "capitulo dois", el: A.D1Cap2, fusao: true, antes: 1.2 },
  { a: "seis anos antes", el: A.D2Tordesilhas },
  { a: "em marco de mil e quinhentos", el: A.D3Frota },
  { a: "o comandante e um nobre", el: A.D4Cabral },
  { a: "o destino oficial", el: A.D5Rota },
  { a: "no dia vinte e dois de abril", el: A.D6Pascoal, fusao: true },
  { a: "na praia os portugueses", el: A.D7Encontro },
  { a: "no dia vinte e seis", el: A.D8Missa },
  { a: "tudo isso a gente sabe", el: A.D9Caminha },
  { a: "a carta fica esquecida", el: A.D10Certidao },
  { a: "cabral fica so uns dez dias", el: A.D11Parte },
  { a: "nos primeiros anos portugal", el: A.D12Arvore },
  { a: "os portugueses trocam machados", el: A.D13Escambo },
  // Capítulo 3
  { a: "capitulo tres", el: B.E1Cap3, fusao: true, antes: 1.2 },
  { a: "durante trinta anos", el: B.E2Franceses },
  { a: "alguns europeus tambem ficam", el: B.E3Caramuru },
  { a: "portugal reage", el: B.E4Martim },
  { a: "mas o rei nao tem dinheiro", el: B.E5Capitanias },
  { a: "quase todas fracassam", el: B.E6Fracasso },
  { a: "entao em mil quinhentos e quarenta e nove", el: B.E7Salvador },
  { a: "com tome de sousa chegam", el: B.E8Jesuitas },
  { a: "os franceses ainda nao desistiram", el: B.E9Rio },
  { a: "mas nesses mesmos anos", el: B.E10Doencas, fusao: true },
  { a: "junto com as doencas", el: B.E11Queda },
  // Capítulo 4
  { a: "capitulo quatro", el: B.F1Cap4, fusao: true, antes: 1.2 },
  { a: "o que finalmente faz portugal", el: B.F2Cana },
  { a: "no litoral de pernambuco", el: B.F3Engenho },
  { a: "mas quem faz esse trabalho", el: B.F4Quem },
  { a: "comeca um dos maiores crimes", el: B.F5Trafico, fusao: true },
  { a: "sao colocados nos poroes", el: B.F6Porao },
  { a: "ao longo de tres seculos", el: B.F7Numeros, fusao: true },
  { a: "nos engenhos o trabalho", el: B.F8Trabalho },
  { a: "o maior de todos fica", el: B.F9Palmares },
  { a: "em mil seiscentos e setenta e oito", el: B.F10Zumbi },
  { a: "zumbi lidera palmares", el: B.F11Fim },
  // Capítulo 5
  { a: "capitulo cinco", el: B.G1Cap5, fusao: true, antes: 1.2 },
  { a: "enquanto isso na europa", el: B.G2Uniao },
  { a: "o problema e que a espanha", el: B.G3Holanda },
  { a: "em mil seiscentos e vinte e quatro", el: B.G4Ataques },
  { a: "para governar o brasil holandes", el: B.G5Nassau },
  { a: "em pouco tempo o recife", el: B.G6Sinagoga },
  { a: "quando os holandeses perdem", el: B.G7NovaYork },
  { a: "mas nassau volta para a europa", el: B.G8Revolta },
  { a: "a guerra para expulsar", el: B.G9Guararapes },
  { a: "em mil seiscentos e cinquenta e quatro os holandeses", el: B.G10Saida },
  { a: "os holandeses vao embora", el: B.G11Caribe },
  // Capítulo 6
  { a: "capitulo seis", el: C.H1Cap6, fusao: true, antes: 1.2 },
  { a: "em sao paulo uma vila pobre", el: C.H2Bandeiras },
  { a: "hoje eles tem estatuas", el: C.H3CacarGente },
  { a: "atacavam ate as missoes", el: C.H4Guaira },
  { a: "mas as bandeiras fazem", el: C.H5Oeste },
  { a: "no fim do seculo dezessete", el: C.H6Ouro, fusao: true },
  { a: "a noticia se espalha", el: C.H7Corrida },
  { a: "chegam tambem muitos milhares", el: C.H8Minas },
  { a: "logo vem a briga", el: C.H9Emboabas },
  { a: "as vilas crescem depressa", el: C.H10VilaRica },
  { a: "a coroa quer a sua parte", el: C.H11Quinto },
  { a: "o ouro paga igrejas", el: C.H12Barroco, fusao: true },
  { a: "seu maior nome", el: C.H13Aleijadinho },
  { a: "com o ouro o centro", el: C.H14Capital },
  { a: "mas a maior parte do ouro", el: C.H15Saida },
  // Capítulo 7
  { a: "capitulo sete", el: C.I1Cap7, fusao: true, antes: 1.2 },
  { a: "no fim do seculo dezoito", el: C.I2Derrama },
  { a: "em vila rica um grupo", el: C.I3Reuniao },
  { a: "o mais animado do grupo", el: C.I4Tiradentes },
  { a: "o plano nunca sai do papel", el: C.I5Delator },
  { a: "os conspiradores sao presos", el: C.I6Presos },
  { a: "no dia vinte e um de abril", el: C.I7Forca, fusao: true },
  { a: "e aqui vai um detalhe", el: C.I8Rosto },
  { a: "poucos anos depois em mil setecentos", el: C.I9Baiana },
  { a: "a punicao e ainda mais dura", el: C.I10Punicao, fusao: true },
  // Capítulo 8
  { a: "capitulo oito", el: C.J1Cap8, fusao: true, antes: 1.2 },
  { a: "novembro de mil oitocentos e sete", el: C.J2Napoleao },
  { a: "quem governa o reino", el: C.J3DomJoao },
  { a: "no dia vinte e nove de novembro", el: C.J4Partida },
  { a: "em janeiro de mil oitocentos e oito", el: C.J5Portos },
  { a: "em marco a corte chega", el: C.J6PR },
  { a: "mas o rio muda depressa", el: C.J7RioMuda },
  { a: "em mil oitocentos e dezesseis", el: C.J8Debret },
  { a: "dom joao passa a morar", el: C.J9Paco, fusao: true },
  { a: "em mil oitocentos e quinze", el: C.J10Reino },
  { a: "mas nem todo mundo", el: C.J11Revoltas },
  { a: "em abril de mil oitocentos e vinte e um", el: C.J12Volta },
  // Capítulo 9
  { a: "capitulo nove", el: D.K1Cap9, fusao: true, antes: 1.2 },
  { a: "o filho que fica", el: D.K2Pedro },
  { a: "em lisboa as cortes", el: D.K3Cortes },
  { a: "em nove de janeiro", el: D.K4Fico },
  { a: "em agosto dom pedro viaja", el: D.K5Viagem },
  { a: "e no dia dois de setembro", el: D.K6Conselho },
  { a: "o mensageiro corre", el: D.K7Mensageiro },
  { a: "sete de setembro de mil oitocentos", el: D.K8Mula, fusao: true },
  { a: "ele le as cartas", el: D.K9Grito },
  { a: "o quadro famoso", el: D.K10Quadro, fusao: true },
  { a: "em outubro dom pedro", el: D.K11Coroacao },
  { a: "o novo pais ganha", el: D.K12Bandeira },
  { a: "mas a independencia nao foi so", el: D.K13Guerra },
  { a: "no interior baiano", el: D.K14Quiteria },
  { a: "o governo contrata", el: D.K15Julho },
  { a: "em mil oitocentos e vinte e cinco", el: D.K16Divida },
  // Epílogo
  { a: "epilogo", el: D.L1Epilogo, fusao: true, antes: 1.2 },
  { a: "em mil oitocentos e vinte e dois o brasil nasce", el: D.L2Nasce },
  { a: "e um imperio governado", el: D.L3Imperio },
  { a: "os povos indigenas que estavam", el: D.L4Esquecidos },
  { a: "entao a independencia foi", el: D.L5Farsa },
  { a: "o brasil ficou independente de portugal", el: D.L6Pergunta, fusao: true },
  { a: "rio de janeiro outubro", el: D.L7Escombros, fusao: true },
  { a: "o palacio onde morou", el: D.L8Sobreviveu, fusao: true },
  { a: "no proximo video", el: D.L9Parte2, fusao: true },
  { a: "se voce chegou ate aqui", el: D.L10Comenta, fusao: true },
  { a: "e se voce gosta de historia", el: D.L11Inscreva, fusao: true },
];
// Começa um pouco antes da palavra, para o corte cair na respiração.
export const PLANOS = ROTEIRO.map((p) => ({ ...p, de: typeof p.a === "number" ? p.a : Math.max(0, w(p.a, p.apos ? w(p.apos) : 0) - 0.25 - (p.antes ?? 0)) }));

const FUSAO = 12;
const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export type Brasil1Props = { hasAudio: boolean };
export const Brasil1Video: React.FC<Brasil1Props> = ({ hasAudio }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const total = durationInFrames / fps;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {PLANOS.map((p, i) => {
        const prox = PLANOS[i + 1];
        const ate = prox?.de ?? total;
        const de = Math.round(p.de * fps);
        const frames = Math.round(ate * fps) - de + (prox?.fusao ? FUSAO : 0);
        const El = p.el;
        return (
          <Sequence key={i} from={de} durationInFrames={Math.max(1, frames)} name={`Plano ${i + 1}`}>
            <Envolve frames={frames} fusao={!!p.fusao}><El de={p.de} dur={ate - p.de} /></Envolve>
          </Sequence>
        );
      })}
      <Textura />
      {hasAudio ? <Audio src={staticFile("brasil1/narracao.wav")} /> : null}
      {hasAudio ? <Trilha src="trilhas/reflexivo.wav" captions={CAP} fala={0.07} pausa={0.18} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarBrasil1({ props }: { props: Brasil1Props }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("brasil1/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
