// Vídeo "Afeganistão: como as mulheres perderam tudo" (16:9, ~28 min).
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Trilha } from "../Sons";
import { Textura } from "../roma2d/kit16";
import { w } from "./tempo";
import type { Cena } from "./base";
import CAP from "../../public/afeganistao/captions.json";
import * as A from "./cenasA";
import * as B from "./cenasB";
import * as C from "./cenasC";

type Item = { a: string | number; el: Cena; fusao?: boolean; apos?: number; antes?: number };
// Cada plano começa na frase `a` da narração (ou num tempo fixo em segundos).
export const ROTEIRO: Item[] = [
  { a: 0, el: A.A1Rua },
  { a: "muitas nao entram numa sala", el: A.A2Livros },
  { a: "elas entram", el: A.A3Sala },
  { a: "e entao chega um recado", el: A.A4Recado },
  { a: "as professoras mandam", el: A.A5Portao },
  { a: "era para ser temporario", el: A.A6Temporario },
  { a: "cerca de dois milhoes", el: A.A7Fora },
  { a: "hoje o afeganistao e o unico", el: A.A8Unico },
  { a: "e esta semana uma noticia", el: A.A9Noticia },
  { a: "so que nem sempre foi assim", el: A.A10Anos60, fusao: true },
  { a: "esta e a historia do afeganistao", el: A.A11Titulo, fusao: true },
  { a: "neste video a gente vai seguir", el: A.A12Linha, fusao: true },
  // Capítulo 1
  { a: "capitulo um", el: A.B1Cap1, fusao: true, antes: 1.3 },
  { a: "o afeganistao fica num lugar dificil", el: A.B2Lugar },
  { a: "ao norte ficava o imperio russo", el: A.B3Imperios },
  { a: "por dentro o pais e um mosaico", el: A.B4Mosaico },
  { a: "a maior parte da populacao vive em aldeias", el: A.B5Aldeias },
  { a: "em mil novecentos e dezenove um jovem rei", el: A.B6Amanullah },
  { a: "ao lado dele esta a mulher", el: A.B7Soraya },
  { a: "em mil novecentos e vinte soraya abre", el: A.B8Escola },
  { a: "amanullah faz uma constituicao", el: A.B9Leis },
  { a: "entre o fim de mil novecentos e vinte e sete", el: A.B10Viagem },
  { a: "e os jornais europeus publicam", el: A.B11Jornais },
  { a: "essas fotos chegam ao afeganistao", el: A.B12Aldeia },
  { a: "em outubro de mil novecentos e vinte e oito", el: A.B13Veu },
  { a: "um mes depois as tribos do leste", el: A.B14Revolta },
  { a: "amanullah abdica", el: A.B15Abdica },
  { a: "o homem que toma o poder", el: A.B16Fecha },
  { a: "e ela deixa uma licao", el: A.B17Licao, fusao: true },
  // Capítulo 2
  { a: "capitulo dois", el: A.C1Cap2, fusao: true, antes: 1.3 },
  { a: "depois da revolta o pais anda devagar", el: A.C2Devagar },
  { a: "em mil novecentos e trinta e tres sobe ao trono", el: A.C3Zahir },
  { a: "as escolas para meninas reabrem", el: A.C4Reabrem },
  { a: "em agosto de mil novecentos e cinquenta e nove", el: A.C5Palanque },
  { a: "alguns lideres religiosos protestam", el: A.C6Protesto },
  { a: "em mil novecentos e sessenta e quatro o afeganistao", el: A.C7Constituicao },
  { a: "no ano seguinte as primeiras mulheres", el: A.C8Parlamento },
  { a: "nas fotos de cabul dessa epoca", el: A.C9Fotos },
  { a: "mas e preciso contar a outra metade dessa foto", el: A.C10Metade },
  { a: "em mil novecentos e setenta e tres enquanto o rei", el: A.C11Daoud },
  // Capítulo 3
  { a: "capitulo tres", el: B.D1Cap3, fusao: true, antes: 1.3 },
  { a: "abril de mil novecentos e setenta e oito", el: B.D2Golpe },
  { a: "os novos donos do poder", el: B.D3Reformas },
  { a: "no papel algumas dessas leis", el: B.D4Forca },
  { a: "o pais explode", el: B.D5Explode },
  { a: "e em moscou os velhos lideres", el: B.D6Moscou },
  { a: "no fim de dezembro de mil novecentos e setenta e nove", el: B.D7Invasao },
  { a: "na noite do dia vinte e sete", el: B.D8Amin },
  { a: "e a mesma guerra que aparece", el: B.D9Guerra },
  { a: "do outro lado estao os mujahidin", el: B.D10Mujahidin },
  { a: "e eles nao estao sozinhos", el: B.D11Apoio },
  { a: "de varios paises chegam voluntarios", el: B.D12BinLaden },
  { a: "a guerra e devastadora", el: B.D13Devasta },
  { a: "mais de cinco milhoes fogem", el: B.D14Refugiados },
  { a: "e aqui comeca uma parte", el: B.D15Campos, fusao: true },
  { a: "muitos estudam em escolas religiosas", el: B.D16Madracas },
  { a: "o aluno dessas escolas", el: B.D17Talib, fusao: true },
  { a: "em quinze de fevereiro de mil novecentos e oitenta e nove", el: B.D18Ponte, fusao: true },
  { a: "os americanos que tinham pago", el: B.D19Embora },
  // Capítulo 4
  { a: "capitulo quatro", el: B.E1Cap4, fusao: true, antes: 1.3 },
  { a: "o governo comunista que os sovieticos", el: B.E2Najibullah },
  { a: "e ai comecam a lutar entre si", el: B.E3GuerraCivil },
  { a: "no interior cada estrada", el: B.E4Estradas },
  { a: "e nesse caos que", el: B.E5Kandahar },
  { a: "o lider e um mula de aldeia", el: B.E6Omar },
  { a: "o proprio taliba conta", el: B.E7Lenda },
  { a: "e para muita gente cansada de guerra", el: B.E8Funciona },
  { a: "em novembro de mil novecentos e noventa e quatro", el: B.E9Avanco },
  { a: "em vinte e sete de setembro de mil novecentos e noventa e seis", el: B.E10Cabul96 },
  { a: "no dia seguinte os moradores de cabul", el: B.E11Radio },
  // Capítulo 5
  { a: "capitulo cinco", el: B.F1Cap5, fusao: true, antes: 1.3 },
  { a: "os decretos chegam um atras do outro", el: B.F2Decretos },
  { a: "nenhuma mulher pode sair na rua", el: B.F3Burca },
  { a: "as janelas das casas", el: B.F4Janelas },
  { a: "e nao sao so as mulheres", el: B.F5Proibidos },
  { a: "quem fiscaliza e um ministerio", el: B.F6Ministerio },
  { a: "em cabul havia milhares de mulheres", el: B.F7Viuvas },
  { a: "mesmo assim as afegas resistem", el: B.F8Secreta },
  { a: "em novembro de mil novecentos e noventa e nove", el: B.F9Estadio },
  { a: "o governo do taliba e reconhecido", el: B.F10Reconhecido },
  { a: "mas tem alguem que sabe muito bem", el: B.F11AlQaeda },
  { a: "em marco de dois mil e um", el: B.F12Budas },
  { a: "no norte um ultimo comandante", el: B.F13Massoud },
  { a: "dois dias depois e onze de setembro", el: B.F14Setembro },
  { a: "os estados unidos exigem", el: B.F15Recusa },
  { a: "em sete de outubro de dois mil e um", el: B.F16Bombardeio },
  { a: "em cabul os homens fazem fila", el: B.F17Barba },
  // Capítulo 6
  { a: "capitulo seis", el: C.G1Cap6, fusao: true, antes: 1.3 },
  { a: "comeca um novo afeganistao", el: C.G2Karzai },
  { a: "e as meninas voltam para a escola", el: C.G3Escola },
  { a: "escolas foram reconstruidas", el: C.G4Tendas },
  { a: "a constituicao de dois mil e quatro", el: C.G5Cadeiras },
  { a: "mulheres viram juizas", el: C.G6Profissoes },
  { a: "em dois mil e dezessete uma jovem de herat", el: C.G7Nome },
  { a: "a campanha cresce", el: C.G8Identidade },
  { a: "mas de novo e preciso contar", el: C.G9Outra },
  { a: "o taliba tinha perdido o governo", el: C.G10Volta },
  { a: "e o governo de cabul nao ajudava", el: C.G11Corrupcao },
  { a: "em dois mil e onze bin laden", el: C.G12Mortes },
  { a: "os estados unidos ja tinham gasto", el: C.G13Custo },
  { a: "em vinte e nove de fevereiro de dois mil e vinte", el: C.G14Doha },
  { a: "em abril de dois mil e vinte e um", el: C.G15Biden },
  // Capítulo 7
  { a: "capitulo sete", el: C.H1Cap7, fusao: true, antes: 1.3 },
  { a: "no verao de dois mil e vinte e um", el: C.H2Avanco },
  { a: "quinze de agosto de dois mil e vinte e um", el: C.H3Ghani },
  { a: "a noite combatentes do taliba", el: C.H4Mesa },
  { a: "em cabul as mulheres correm para casa", el: C.H5Correm },
  { a: "e milhares de pessoas correm", el: C.H6Aeroporto },
  { a: "uma delas era um garoto", el: C.H7Zaki, fusao: true },
  { a: "dois dias depois o porta voz", el: C.H8Coletiva, fusao: true },
  { a: "em vinte e seis de agosto", el: C.H9Atentado },
  { a: "em trinta de agosto", el: C.H10Ultimo },
  // Capítulo 8
  { a: "capitulo oito", el: C.I1Cap8, fusao: true, antes: 1.3 },
  { a: "desta vez o taliba nao faz", el: C.I2Aos },
  { a: "em setembro de dois mil e vinte e um o ministerio", el: C.I3Ministerio },
  { a: "no mesmo mes o ensino medio", el: C.I4Esperem },
  { a: "em dezembro as mulheres ficam proibidas", el: C.I5Km },
  { a: "em marco de dois mil e vinte e dois chega o dia", el: C.I6Volta, fusao: true },
  { a: "em maio o lider supremo", el: C.I7Akhundzada },
  { a: "as apresentadoras de televisao passam", el: C.I8Apresentadora },
  { a: "em novembro as mulheres sao proibidas", el: C.I9Parques },
  { a: "em vinte de dezembro de dois mil e vinte e dois", el: C.I10Universidade },
  { a: "quatro dias depois as mulheres", el: C.I11ONGs },
  { a: "em julho de dois mil e vinte e tres", el: C.I12Saloes },
  { a: "em agosto de dois mil e vinte e quatro", el: C.I13Lei },
  { a: "em dezembro de dois mil e vinte e quatro", el: C.I14Enfermagem },
  { a: "e os decretos nao param", el: C.I15Decretos },
  { a: "em julho de dois mil e vinte e cinco", el: C.I16Haia },
  { a: "e entao chegamos a esta semana", el: C.I17Bibi, fusao: true },
  { a: "o taliba nega que exista", el: C.I18Nega },
  { a: "lembra da campanha", el: C.I19Laleh },
  { a: "hoje uma menina afega", el: C.I20Hoje, fusao: true },
  // Epílogo
  { a: "epilogo", el: C.J1Epilogo, fusao: true, antes: 1.3 },
  { a: "entao como um pais chega", el: C.J2Pergunta },
  { a: "mas o afeganistao e o unico pais", el: C.J3Mapa },
  { a: "a universidade de al azhar", el: C.J4AlAzhar },
  { a: "a arabia saudita o catar", el: C.J5Condenam },
  { a: "a resposta esta nos ultimos", el: C.J6Resposta, fusao: true },
  { a: "esta nas mudancas que vieram", el: C.J6Cima },
  { a: "esta nas potencias estrangeiras", el: C.J7Potencias },
  { a: "esta em mais de quarenta anos", el: C.J8Guerra },
  { a: "esta numa geracao de meninos", el: C.J9Meninos },
  { a: "e esta num acordo de paz", el: C.J10Acordo },
  { a: "em cada uma dessas viradas", el: C.J11Elas, fusao: true },
  { a: "uma menina volta para casa", el: C.J12Final, fusao: true, antes: 3.2 },
  { a: "se voce chegou ate aqui", el: C.J13CTA, fusao: true },
];
// Começa um pouco antes da palavra, para o corte cair na respiração.
export const PLANOS = ROTEIRO.map((p) => ({ ...p, de: typeof p.a === "number" ? p.a : Math.max(0, w(p.a, p.apos ?? 0) - 0.25 - (p.antes ?? 0)) }));

const FUSAO = 12;
const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export type AfegProps = { hasAudio: boolean };
export const AfegVideo: React.FC<AfegProps> = ({ hasAudio }) => {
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
      {hasAudio ? <Audio src={staticFile("afeganistao/narracao.wav")} /> : null}
      {hasAudio ? <Trilha src="trilhas/tenso.wav" captions={CAP} fala={0.07} pausa={0.18} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarAfeg({ props }: { props: AfegProps }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("afeganistao/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
