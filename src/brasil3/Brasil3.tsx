// Vídeo "Da volta de Vargas à Constituição" (História do Brasil, Parte 3). 16:9, ~31 min.
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Trilha } from "../Sons";
import { Textura } from "../roma2d/kit16";
import { w } from "./tempo";
import type { Cena } from "./base";
import CAP from "../../public/brasil3/captions.json";
import * as A from "./cenasA";
import * as B from "./cenasB";
import * as C from "./cenasC";
import * as D from "./cenasD";

type Item = { a: string | number; el: Cena; fusao?: boolean; apos?: string; antes?: number };
// Cada plano começa na frase `a` da narração (sem acento, números por extenso).
export const ROTEIRO: Item[] = [
  { a: 0, el: A.A1Catete },
  { a: "no terceiro andar do palacio", el: A.A2Quarto },
  { a: "poucas horas antes", el: A.A3Reuniao },
  { a: "entao a familia ouve", el: A.A4Tiro },
  { a: "ela termina com uma frase", el: A.A5Carta },
  { a: "esse homem e getulio vargas", el: A.A6Vargas, fusao: true },
  { a: "naquela manha multidoes", el: A.A7Ruas },
  { a: "e um golpe que parecia certo", el: A.A8Adiado },
  { a: "esta e a historia do brasil", el: A.A9Titulo, fusao: true },
  { a: "na parte dois a gente terminou", el: A.A10Linha, fusao: true },
  { a: "e no final a mesma pergunta", el: A.A11Povo, fusao: true },
  { a: "capitulo um", el: A.B1Cap1, fusao: true, antes: 1.2 },
  { a: "mil novecentos e quarenta e cinco vargas foi deposto", el: A.B2SaoBorja },
  { a: "e poucas semanas depois", el: A.B3Dutra },
  { a: "uma das primeiras decisoes de dutra", el: A.B4Cassinos },
  { a: "em mil novecentos e quarenta e seis o pais", el: A.B5Const46 },
  { a: "mas o mundo esta entrando", el: A.B6GuerraFria },
  { a: "em mil novecentos e quarenta e sete o partido", el: A.B7PCB },
  { a: "e vargas espera", el: A.B8Espera, fusao: true },
  { a: "em mil novecentos e cinquenta aos sessenta", el: A.B9Campanha },
  { a: "e ganha com quase", el: A.B10Ganha },
  { a: "o segundo governo vargas", el: A.B11Bandeira },
  { a: "nas ruas uma campanha", el: A.B12Petroleo },
  { a: "em mil novecentos e cinquenta e tres vargas cria", el: A.B13Petrobras },
  { a: "no ano seguinte ele dobra", el: A.B14Salario },
  { a: "mas para os adversarios", el: A.B15Lacerda },
  { a: "os militares escutam", el: A.B16Escutam },
  { a: "cinco de agosto de mil novecentos e cinquenta e quatro", el: A.C1Tonelero, fusao: true },
  { a: "um homem sai das sombras", el: A.C2Atira },
  { a: "a aeronautica abre", el: A.C3Galeao },
  { a: "o atentado tinha sido encomendado", el: A.C4Gregorio },
  { a: "nao ha prova de que vargas", el: A.C5SemProva },
  { a: "o proprio vargas diria", el: A.C6Lama },
  { a: "os jornais pedem a renuncia", el: A.C7Renuncia },
  { a: "na madrugada do dia vinte e quatro", el: A.C8Madrugada },
  { a: "ele sobe para o quarto", el: A.C9Sobe, fusao: true },
  { a: "a noticia corre pelo radio", el: A.C10Radio },
  { a: "no rio em porto alegre", el: A.C11Revolta },
  { a: "o caixao de vargas", el: A.C12Caixao },
  { a: "na carta vargas diz", el: A.C13CartaDiz, fusao: true },
  { a: "os militares que iam derruba", el: A.C14Recuam },
  { a: "capitulo dois", el: B.D1Cap2, fusao: true, antes: 1.2 },
  { a: "mil novecentos e cinquenta e cinco um medico", el: B.D2JK },
  { a: "uma parte dos militares", el: B.D3Lott },
  { a: "jk tem uma promessa", el: B.D4Cinquenta },
  { a: "no governo dele chegam", el: B.D5Fabricas },
  { a: "e acima de tudo uma cidade", el: B.D6Cidade, fusao: true },
  { a: "jk faz", el: B.D7Candangos },
  { a: "o plano da cidade", el: B.D8Plano },
  { a: "em vinte e um de abril de mil novecentos e sessenta", el: B.D9Inaugura, fusao: true },
  { a: "os candangos que levantaram", el: B.D10Satelites },
  { a: "e o rio de janeiro capital", el: B.D11Guanabara },
  { a: "foram os anos dourados", el: B.D12Copa, fusao: true },
  { a: "o pais parece finalmente", el: B.D13Conta },
  { a: "na eleicao de mil novecentos e sessenta", el: B.D14Vassoura },
  { a: "capitulo tres", el: B.E1Cap3, fusao: true, antes: 1.2 },
  { a: "janio quadros ganha", el: B.E2Janio },
  { a: "ele e teatral", el: B.E3Teatral },
  { a: "como presidente proibe", el: B.E4Proibe },
  { a: "e para irritar os americanos", el: B.E5Che },
  { a: "vinte e cinco de agosto de mil novecentos e sessenta e um", el: B.E6Renuncia, fusao: true },
  { a: "ate hoje ninguem sabe", el: B.E7Misterio },
  { a: "o congresso aceita na mesma hora", el: B.E8Aceita },
  { a: "o vice e joao goulart", el: B.E9Jango },
  { a: "os ministros militares anunciam", el: B.E10Veto },
  { a: "no rio grande do sul o governador", el: B.E11Brizola },
  { a: "o comandante do exercito no sul", el: B.E12Civil },
  { a: "a saida e uma gambiarra", el: B.E13Gambiarra },
  { a: "a solucao dura pouco", el: B.E14Plebiscito },
  { a: "jango que tinha voltado", el: B.E15Partido },
  { a: "jango promete as reformas", el: B.F1Reformas, fusao: true },
  { a: "para uns era justica", el: B.F2Uns },
  { a: "treze de marco de mil novecentos e sessenta e quatro", el: B.F3Central, fusao: true },
  { a: "seis dias depois a resposta", el: B.F4Marcha },
  { a: "no fim do mes marinheiros", el: B.F5Marinheiros },
  { a: "e nos bastidores", el: B.F6Conspira },
  { a: "trinta e um de marco", el: B.F7Mourao, fusao: true },
  { a: "quase ninguem resiste", el: B.F8Vago },
  { a: "jango vai para o exilio", el: B.F9Exilio },
  { a: "muitos dos que apoiaram", el: B.F10VinteUm },
  { a: "capitulo quatro", el: C.G1Cap4, fusao: true, antes: 1.2 },
  { a: "o primeiro presidente da ditadura", el: C.G2Castelo },
  { a: "e a ditadura governa", el: C.G3Atos },
  { a: "no primeiro dia do golpe", el: C.G4UNE },
  { a: "em junho o governo cria", el: C.G5SNI },
  { a: "o primeiro ato institucional", el: C.G6Cassados },
  { a: "essa eleicao nunca acontece", el: C.G7Nunca },
  { a: "em mil novecentos e sessenta e cinco o ato", el: C.G8AI2 },
  { a: "a eleicao para presidente passa", el: C.G9Indireta },
  { a: "carlos lacerda que tinha apoiado", el: C.G10Frente },
  { a: "em mil novecentos e sessenta e sete assume", el: C.G11CostaSilva },
  { a: "mil novecentos e sessenta e oito no mundo inteiro", el: C.H1Mundo68, fusao: true },
  { a: "vinte e oito de marco", el: C.H2Calabouco },
  { a: "os colegas carregam", el: C.H3Enterro },
  { a: "em junho a passeata", el: C.H4CemMil },
  { a: "em setembro um deputado", el: C.H5Marcio },
  { a: "no dia seguinte treze de dezembro", el: C.H6AI5, fusao: true },
  { a: "nao tinha data para acabar", el: C.H7DezAnos, antes: 0.6 },
  { a: "capitulo cinco", el: C.I1Cap5, fusao: true, antes: 1.2 },
  { a: "costa e silva sofre um derrame", el: C.I2Medici, antes: 1.6 },
  { a: "com todas as portas fechadas", el: C.I3Armada },
  { a: "e em setembro de mil novecentos e sessenta e nove", el: C.I4Elbrick },
  { a: "a resposta do governo", el: C.I5Repressao, fusao: true },
  { a: "e a censura entra", el: C.I6Censura },
  { a: "no sul do para", el: C.I7Araguaia },
  { a: "em dois mil e catorze", el: C.I8CNV, fusao: true },
  { a: "e enquanto tudo isso acontecia", el: C.I9Festa },
  { a: "entre mil novecentos e sessenta e oito e", el: C.J1Milagre },
  { a: "com dinheiro emprestado", el: C.J2Obras },
  { a: "e em junho de mil novecentos e setenta", el: C.J3Tri },
  { a: "mas o milagre tinha", el: C.J4Bolo, fusao: true },
  { a: "e a transamazonica nunca", el: C.J5Transa },
  { a: "em outubro de mil novecentos e setenta e tres", el: C.J6Petroleo },
  { a: "enquanto os generais se revezavam", el: C.K1Lugar, fusao: true },
  { a: "em mil novecentos e cinquenta de cada tres", el: C.K2Cidades },
  { a: "milhoes de nordestinos", el: C.K3PauArara },
  { a: "e uma caixa de imagens", el: C.K4TV },
  { a: "esse brasil novo", el: C.K5Novo, fusao: true },
  { a: "capitulo seis", el: D.L1Cap6, fusao: true, antes: 1.2 },
  { a: "mil novecentos e setenta e quatro assume", el: D.L2Geisel },
  { a: "so que a abertura", el: D.L3Susto },
  { a: "outubro de mil novecentos e setenta e cinco", el: D.L4Herzog, fusao: true },
  { a: "a versao oficial diz", el: D.L5Versao },
  { a: "dias depois na catedral", el: D.L6Se },
  { a: "tres meses depois outro preso", el: D.L7Fiel },
  { a: "mas a abertura de geisel", el: D.L8Bionicos },
  { a: "mil novecentos e setenta e oito no abc", el: D.M1ABC, fusao: true },
  { a: "no primeiro dia de mil novecentos e setenta e nove", el: D.M2Figueiredo },
  { a: "em agosto o congresso aprova", el: D.M3Anistia },
  { a: "no fim do ano a arena", el: D.M4Partidos },
  { a: "mas a linha dura nao desiste", el: D.M5Bombas },
  { a: "trinta de abril de mil novecentos e oitenta e um", el: D.M6Riocentro, fusao: true },
  { a: "e a economia afunda", el: D.M7Crise },
  { a: "capitulo sete", el: D.N1Cap7, fusao: true, antes: 1.2 },
  { a: "em mil novecentos e oitenta e tres um deputado", el: D.N2Dante },
  { a: "no comeco os comicios", el: D.N3Onda },
  { a: "dez de abril no rio", el: D.N4Milhao, fusao: true },
  { a: "vinte e cinco de abril de mil novecentos e oitenta e quatro", el: D.N5Votacao },
  { a: "o proximo presidente vai ser escolhido", el: D.N6Tancredo },
  { a: "quinze de janeiro de mil novecentos e oitenta e cinco", el: D.N7Vence, fusao: true },
  { a: "na vespera da posse", el: D.N8Hospital },
  { a: "sarney toma posse", el: D.O1Cruzado, fusao: true },
  { a: "mesmo assim o pais muda", el: D.O2Muda },
  { a: "primeiro de fevereiro de mil novecentos e oitenta e sete", el: D.O3Constituinte, fusao: true },
  { a: "cinco de outubro de mil novecentos e oitenta e oito", el: D.O4Ulysses, fusao: true },
  { a: "a constituicao de mil novecentos e oitenta e oito diz", el: D.O5Direitos },
  { a: "no ano seguinte em mil novecentos e oitenta e nove", el: D.O6Urnas },
  { a: "epilogo", el: D.Q1Epilogo, fusao: true, antes: 1.2 },
  { a: "nas tres partes desta serie", el: D.Q2Tres },
  { a: "mas a gente tambem viu", el: D.Q3Outra, fusao: true },
  { a: "vargas escreveu que saia", el: D.Q4Milhoes, fusao: true },
  { a: "a democracia que comecou ali", el: D.Q5Vota },
  { a: "aqui termina a serie", el: D.Q6Fim, fusao: true },
  { a: "me conta nos comentarios", el: D.Q7Comenta, fusao: true },
  { a: "e se voce gosta de historia", el: D.Q8Inscreva, fusao: true },
];
let ultimo = 0;
export const PLANOS = ROTEIRO.map((p) => {
  const t = typeof p.a === "number" ? p.a : w(p.a, p.apos ? w(p.apos, ultimo) : ultimo);
  ultimo = t;
  return { ...p, de: typeof p.a === "number" ? p.a : Math.max(0, t - 0.25 - (p.antes ?? 0)) };
});

const FUSAO = 12;
const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export type Brasil3Props = { hasAudio: boolean };
export const Brasil3Video: React.FC<Brasil3Props> = ({ hasAudio }) => {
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
      {hasAudio ? <Audio src={staticFile("brasil3/narracao.wav")} /> : null}
      {hasAudio ? <Trilha src="trilhas/reflexivo.wav" captions={CAP} fala={0.07} pausa={0.18} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarBrasil3({ props }: { props: Brasil3Props }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("brasil3/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
