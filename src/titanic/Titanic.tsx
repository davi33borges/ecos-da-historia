// Vídeo "Titanic: o que realmente afundou o navio" (16:9, ~22 min).
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Trilha } from "../Sons";
import { Textura } from "../roma2d/kit16";
import { w } from "./tempo";
import type { Cena } from "./base";
import CAP from "../../public/titanic/captions.json";
import * as A from "./cenasA";
import * as B from "./cenasB";
import * as C from "./cenasC";
import * as D from "./cenasD";

type Item = { a: string | number; el: Cena; fusao?: boolean; apos?: number; antes?: number };
// Cada plano começa na palavra `a` da narração (ou num tempo fixo em segundos).
export const ROTEIRO: Item[] = [
  { a: 0, el: A.A1Noite },
  { a: "um deles se chama", el: A.A2Vigias },
  { a: "ele toca o sino", el: A.A3Sino },
  { a: "la embaixo", el: A.A4Ponte },
  { a: "o navio e enorme", el: A.A5Colisao },
  { a: "esta e a historia", el: A.A6Titulo, fusao: true },
  { a: "e verdade mas", el: A.A7Corrente, fusao: true },
  { a: "neste video", el: A.A8Pergunta, fusao: true },
  { a: "capitulo 1", el: A.A9Cap1, fusao: true, antes: 1.3 },
  { a: "belfast na irlanda", el: A.A10Belfast },
  { a: "no estaleiro", el: A.A11Estaleiro },
  { a: "a ideia nao e", el: A.A12Luxo },
  { a: "os dois primeiros crescem", el: A.A13Rebites },
  { a: "em 31 de maio", el: A.A14Lancamento },
  { a: "depois disso ainda", el: A.A15Acabamento },
  { a: "e ai acontece", el: A.A16Hawke },
  { a: "volta para belfast", el: A.A17Adiada },
  { a: "o titanic tem 269", el: A.A18Medidas },
  { a: "por dentro a primeira classe", el: A.A19Escadaria, fusao: true },
  { a: "por tras do projeto", el: A.A20Homens },
  { a: "o casco e dividido", el: A.A21Compartimentos },
  { a: "uma revista tecnica", el: A.A22Inafundavel },
  { a: "e tem um detalhe", el: A.A23LeiBotes },
  { a: "capitulo 2", el: B.B1Cap2, fusao: true, antes: 1.3 },
  { a: "10 de abril de 1912 porto", el: B.B2Southampton },
  { a: "ao meio dia", el: B.B3Partida },
  { a: "na saida do porto", el: B.B4NewYork },
  { a: "e o titanic quase nem sai", el: B.B5Carvao },
  { a: "no comando esta", el: B.B6Smith },
  { a: "a noite o navio para", el: B.B7Rota },
  { a: "e o navio e um retrato", el: B.B8Primeira },
  { a: "na segunda classe", el: B.B9Terceira },
  { a: "a diferenca entre os andares", el: B.B10Precos },
  { a: "e entre os tripulantes", el: B.B11Jessop },
  { a: "e o titanic leva", el: B.B12Radio },
  { a: "recados para a familia", el: B.B13Mensagens },
  { a: "capitulo 3", el: B.B14Cap3, fusao: true, antes: 1.3 },
  { a: "14 de abril domingo", el: B.B15Domingo },
  { a: "naquele ano", el: B.B16Gelo },
  { a: "ao longo do dia", el: B.B17Avisos },
  { a: "o capitao smith ate mostra", el: B.B18Bolso },
  { a: "as 9 da manha", el: B.B19ListaAvisos },
  { a: "ao anoitecer", el: B.B20Frio, fusao: true },
  { a: "o segundo oficial", el: B.B21Lightoller },
  { a: "as 9h20", el: B.B22SmithRecolhe },
  { a: "as 9h40", el: B.B23Mesaba },
  { a: "e o titanic segue", el: B.B24Velocidade },
  { a: "so que aquela noite", el: B.B25Espuma },
  { a: "la em cima no sexto", el: B.B26Binoculos },
  { a: "as 11h30", el: B.B27Californian },
  { a: "capitulo 4", el: C.C1Cap4, fusao: true, antes: 1.3 },
  { a: "frederick fleet toca o sino", el: C.C2Sino },
  { a: "na ponte o primeiro oficial", el: C.C3Murdoch },
  { a: "a proa comeca", el: C.C4Desvio },
  { a: "passa raspando", el: C.C5Raspa },
  { a: "mas embaixo da linha", el: C.C6Frestas, fusao: true },
  { a: "a agua entra nos primeiros", el: C.C7Cinco },
  { a: "na sala de caldeiras", el: C.C8Caldeira },
  { a: "na sala do correio", el: C.C9Correio },
  { a: "lembra da conta", el: C.C10Conta },
  { a: "tomas", el: C.C11Andrews },
  { a: "o titanic vai afundar", el: C.C12Sentenca, fusao: true },
  { a: "capitulo 5", el: C.C13Cap5, fusao: true },
  { a: "meia noite", el: C.C14MeiaNoite },
  { a: "agora a regra antiga", el: C.C15Contas },
  { a: "e eles nao saem cheios", el: C.C16PrimeiroBote },
  { a: "muita gente nao acredita", el: C.C17Seguro },
  { a: "no salao a banda", el: C.C18Banda },
  { a: "a ordem e mulheres", el: C.C19Ordem },
  { a: "e a terceira classe fica longe", el: C.C20Labirinto },
  { a: "em um dos botes", el: C.C21Straus },
  { a: "no botes 6", el: C.C22Molly },
  { a: "perto do fim", el: C.C23Lowe },
  { a: "capitulo 6", el: C.C24Cap6, fusao: true, antes: 1.3 },
  { a: "no radio jack phillips", el: C.C25SOS },
  { a: "o navio que responde", el: C.C26Carpathia },
  { a: "arthur rossron", el: C.C27Rostron },
  { a: "quase 4 horas", el: C.C28Preparo },
  { a: "enquanto isso no horizonte", el: C.C29Foguetes },
  { a: "no california os oficiais", el: C.C30Californian },
  { a: "o california nao se mexe", el: C.C31NaoMexe },
  { a: "capitulo 7", el: D.D1Cap7, fusao: true, antes: 1.3 },
  { a: "perto das duas", el: D.D2Proa },
  { a: "os musicos da banda", el: D.D3Banda },
  { a: "na sala do radio o capitao", el: D.D4Dispensa },
  { a: "os ultimos dois botes", el: D.D5Dobravel },
  { a: "a poupa comeca", el: D.D6Parte },
  { a: "durante muitos anos", el: D.D7Duvida },
  { a: "aprou a fundo", el: D.D8Desce },
  { a: "22h20", el: D.D9Desaparece, fusao: true },
  { a: "a agua esta a 2", el: D.D10Agua, fusao: true },
  { a: "por um tempo os gritos", el: D.D11Lowe },
  { a: "as duas metades", el: D.D12Fundo },
  { a: "capitulo 8", el: D.D13Cap8, fusao: true, antes: 1.3 },
  { a: "4 da manha", el: D.D14Amanhecer },
  { a: "e a conta nao", el: D.D15Conta },
  { a: "entre os mortos", el: D.D16Mortos },
  { a: "harold bride o outro", el: D.D17Ismay },
  { a: "em 18 de abril", el: D.D18NovaYork },
  { a: "nos estados unidos", el: D.D19Inqueritos },
  { a: "epilogo", el: D.D20Epilogo, fusao: true, antes: 1.3 },
  { a: "um iceberg abriu", el: D.D21Corrente },
  { a: "e ainda ha perguntas", el: D.D22Hipoteses },
  { a: "depois do titanic o mundo", el: D.D23Regras },
  { a: "em 1 de setembro", el: D.D24Achado },
  { a: "no leito do oceano", el: D.D25Sapatos },
  { a: "14 de abril de 1912 11h39", el: D.D26Volta, fusao: true },
  { a: "ele sobreviveu naquela", el: D.D27Fleet },
  { a: "mas a resposta nunca", el: D.D28Resposta },
  { a: "se esse video te ajudou", el: D.D29Fim, fusao: true },
];
// Começa um pouco antes da palavra, para o corte cair na respiração.
export const PLANOS = ROTEIRO.map((p) => ({ ...p, de: typeof p.a === "number" ? p.a : Math.max(0, w(p.a, p.apos ?? 0) - 0.25 - (p.antes ?? 0)) }));

const FUSAO = 12;
const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export type TitanicProps = { hasAudio: boolean };
export const TitanicVideo: React.FC<TitanicProps> = ({ hasAudio }) => {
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
      {hasAudio ? <Audio src={staticFile("titanic/narracao.wav")} /> : null}
      {hasAudio ? <Trilha src="trilhas/tenso.wav" captions={CAP} fala={0.07} pausa={0.18} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarTitanic({ props }: { props: TitanicProps }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("titanic/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
