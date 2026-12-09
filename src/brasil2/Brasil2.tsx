// Vídeo "Do Império a Vargas" (História do Brasil, Parte 2). 16:9, ~35 min.
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Trilha } from "../Sons";
import { Textura } from "../roma2d/kit16";
import { w } from "./tempo";
import type { Cena } from "./base";
import CAP from "../../public/brasil2/captions.json";
import * as A from "./cenasA";
import * as B from "./cenasB";
import * as C from "./cenasC";
import * as D from "./cenasD";

type Item = { a: string | number; el: Cena; fusao?: boolean; apos?: string; antes?: number };
// Cada plano começa na frase `a` da narração. `apos` = frase anterior que desambigua a busca.
export const ROTEIRO: Item[] = [
  { a: 0, el: A.A1Madrugada },
  { a: "um homem de sessenta e tres anos", el: A.A2Acordado },
  { a: "segundo quem estava la", el: A.A3Reclama },
  { a: "ele a mulher a filha", el: A.A4Cais },
  { a: "esse homem e dom pedro segundo", el: A.A5Quem },
  { a: "oito dias antes", el: A.A6Baile, fusao: true },
  { a: "foi o ultimo baile", el: A.A7Ultimo },
  { a: "como um pais inteiro troca", el: A.A8Pergunta },
  { a: "esta e a historia do brasil", el: A.A9Titulo, fusao: true },
  { a: "na primeira parte a gente viu", el: A.A10Linha, fusao: true },
  { a: "e no final fica uma pergunta", el: A.A11Povo, fusao: true },
  { a: "capitulo um", el: A.B1Cap1, fusao: true, antes: 1.2 },
  { a: "mil oitocentos e vinte e dois o brasil e independente", el: A.B2Pedro1 },
  { a: "no ano seguinte uma assembleia", el: A.B3Assembleia },
  { a: "em mil oitocentos e vinte e quatro ele mesmo", el: A.B4Moderador },
  { a: "em pernambuco a reacao", el: A.B5Confederacao },
  { a: "um dos lideres um padre", el: A.B6Caneca },
  { a: "e os problemas continuam", el: A.B7Cisplatina },
  { a: "em casa a vida do imperador", el: A.B8Domitila },
  { a: "e dom pedro continua de olho", el: A.B9Portugal },
  { a: "sete de abril de mil oitocentos e trinta e um", el: A.B10Abril, fusao: true },
  { a: "de madrugada dom pedro assina", el: A.B11Abdica },
  { a: "o filho se chama pedro", el: A.B12Menino },
  { a: "dom pedro primeiro volta para a europa", el: A.B13Volta },
  { a: "capitulo dois", el: A.C1Cap2, fusao: true, antes: 1.2 },
  { a: "um menino de cinco anos", el: A.C2Regencia },
  { a: "e o periodo da regencia", el: A.C3Desmanchar },
  { a: "no para em mil oitocentos e trinta e cinco", el: A.C4Cabanagem },
  { a: "na bahia a sabinada", el: A.C5Farrapos },
  { a: "do lado dos rebeldes luta", el: A.C6Garibaldi },
  { a: "e em salvador numa madrugada", el: A.C7Males },
  { a: "a revolta e derrotada", el: A.C8MalesFim },
  { a: "para apagar esses incendios", el: A.C9Caxias },
  { a: "mas enquanto isso os politicos", el: A.C10Conclusao },
  { a: "em mil oitocentos e quarenta o parlamento", el: A.C11Maioridade },
  { a: "no ano seguinte aos quinze anos", el: A.C12Coroacao, fusao: true },
  { a: "capitulo tres", el: B.D1Cap3, fusao: true, antes: 1.2 },
  { a: "o novo imperador e quase", el: B.D2PedroII },
  { a: "o brasil que ele governa vive", el: B.D3Planta },
  { a: "a partir dos anos de mil oitocentos e trinta", el: B.D4Vale },
  { a: "e quem planta colhe", el: B.D5Quem },
  { a: "desde mil oitocentos e trinta e um", el: B.D6Ingles },
  { a: "quem pressiona de verdade", el: B.D7Inglaterra },
  { a: "mas duas semanas depois", el: B.D8Terras },
  { a: "com o fim do trafico", el: B.D9Imigrantes },
  { a: "o dinheiro que antes ia", el: B.D10Maua },
  { a: "mas num pais de fazendeiros", el: B.D11Falencia },
  { a: "o imperador viaja", el: B.D12Moderno },
  { a: "e e nesse momento que o brasil", el: B.D13Nuvem, fusao: true },
  { a: "capitulo quatro", el: B.E1Cap4, fusao: true, antes: 1.2 },
  { a: "no fim de mil oitocentos e sessenta e quatro", el: B.E2Uruguai },
  { a: "o paraguai era um pais pequeno", el: B.E3Lopez },
  { a: "em maio de mil oitocentos e sessenta e cinco", el: B.E4Triplice },
  { a: "em junho de mil oitocentos e sessenta e cinco", el: B.E5Riachuelo },
  { a: "mas a guerra emperra", el: B.E6Humaita },
  { a: "o brasil nao tinha soldados", el: B.E7Voluntarios },
  { a: "e acontece uma coisa", el: B.E8Substitutos },
  { a: "milhares de negros lutam", el: B.E9Negros, fusao: true },
  { a: "em mil oitocentos e sessenta e seis caxias", el: B.E10Caxias },
  { a: "em janeiro de mil oitocentos e sessenta e nove", el: B.E11Assuncao },
  { a: "o comando da ultima fase", el: B.E12Conde },
  { a: "solano lopez recua", el: B.E13Criancas },
  { a: "primeiro de marco de mil oitocentos e setenta", el: B.E14CerroCora, fusao: true },
  { a: "o paraguai sai destruido", el: B.E15Destruido },
  { a: "do lado brasileiro morreram", el: B.E16Custo },
  { a: "mas a guerra muda o brasil", el: B.E17DuasMudancas, fusao: true },
  { a: "a primeira o exercito", el: B.E18Exercito },
  { a: "a segunda a escravidao", el: B.E19Escravidao },
  { a: "capitulo cinco", el: C.F1Cap5, fusao: true, antes: 1.2 },
  { a: "o fim nao veio de uma vez", el: C.F2Devagar },
  { a: "em mil oitocentos e setenta e um o governo", el: C.F3Ventre },
  { a: "em mil oitocentos e oitenta e cinco vem", el: C.F4Sexagenarios },
  { a: "enquanto o governo andava devagar", el: C.F5Depressa },
  { a: "um deles tinha uma historia", el: C.F6Gama },
  { a: "aprendeu a ler ja adolescente", el: C.F7GamaAdv },
  { a: "havia outros", el: C.F8Outros },
  { a: "e havia gente comum", el: C.F9Jangadeiros },
  { a: "em mil oitocentos e oitenta e quatro o ceara", el: C.F10Ceara },
  { a: "mas quem mais empurrou", el: C.F11Fugas },
  { a: "os fazendeiros pedem ao exercito", el: C.F12Recusa },
  { a: "treze de maio de mil oitocentos e oitenta e oito", el: C.F13Isabel, fusao: true },
  { a: "na epoca cerca de setecentas mil", el: C.F14Festa },
  { a: "e depois a lei nao dizia", el: C.F15Depois, fusao: true },
  { a: "nao houve terra para os libertos", el: C.F16Nada },
  { a: "e os fazendeiros muitos ficaram", el: C.F17Treze },
  { a: "o imperio tinha agora inimigos", el: C.F18Conta },
  { a: "capitulo seis", el: C.G1Cap6, fusao: true, antes: 1.2 },
  { a: "em mil oitocentos e oitenta e nove a monarquia", el: C.G2Sozinha },
  { a: "o imperador esta velho", el: C.G3Velho },
  { a: "nas sombras um grupo", el: C.G4Conspira },
  { a: "na noite de catorze de novembro", el: C.G5Boato },
  { a: "na manha de quinze de novembro", el: C.G6Manha },
  { a: "um dos republicanos daquele dia", el: C.G7Bestializado },
  { a: "dois dias depois vem a madrugada", el: C.G8Exilio, fusao: true },
  { a: "dom pedro segundo vai morar", el: C.G9Paris },
  { a: "capitulo sete", el: D.H1Cap7, fusao: true, antes: 1.2 },
  { a: "a republica comeca com uma promessa", el: D.H2Militares },
  { a: "depois o poder passa para os civis", el: D.H3CafeLeite },
  { a: "e como eles ganham as eleicoes", el: D.H4Cabresto },
  { a: "e quem ficava fora", el: D.H5Fora },
  { a: "no sertao da bahia", el: D.H6Conselheiro },
  { a: "para os fazendeiros e para a igreja", el: D.H7Perigo },
  { a: "o governo manda uma expedicao", el: D.H8Expedicoes },
  { a: "a quarta expedicao tem", el: D.H9Quarta },
  { a: "um jornalista que acompanhou", el: D.H10Euclides },
  { a: "nas cidades a republica tambem", el: D.H11Cidades },
  { a: "em mil novecentos e quatro o medico", el: D.H12Vacina },
  { a: "em mil novecentos e dez outra revolta", el: D.H13Chibata },
  { a: "o lider e um marinheiro gaucho", el: D.H14JoaoCandido },
  { a: "o governo promete acabar", el: D.H15Anistia },
  { a: "no sul entre o parana", el: D.H16Contestado },
  { a: "enquanto isso o brasil muda de cara", el: D.H17Imigrantes },
  { a: "em mil novecentos e vinte e dois cem anos", el: D.H18Semana },
  { a: "no mesmo ano a insatisfacao", el: D.H19Forte },
  { a: "e em mil novecentos e vinte e nove", el: D.H20Crise },
  { a: "capitulo oito", el: D.I1Cap8, fusao: true, antes: 1.2 },
  { a: "mil novecentos e trinta era a vez", el: D.I2Eleicao },
  { a: "julio prestes vence a eleicao", el: D.I3JoaoPessoa },
  { a: "em novembro de mil novecentos e trinta vargas", el: D.I4Obelisco },
  { a: "vargas assume dizendo", el: D.I5Provisorio },
  { a: "o primeiro problema era o cafe", el: D.I6Queima },
  { a: "enquanto isso vargas comeca", el: D.I7Trabalho },
  { a: "em mil novecentos e trinta e dois sao paulo", el: D.I8SP32 },
  { a: "em mil novecentos e trinta e cinco comunistas", el: D.I9Intentona },
  { a: "as eleicoes estavam marcadas", el: D.I10Cohen },
  { a: "dez de novembro de mil novecentos e trinta e sete", el: D.I11EstadoNovo, fusao: true },
  { a: "os partidos sao proibidos", el: D.I12Censura },
  { a: "e e ai que a historia fica complicada", el: D.I13CLT },
  { a: "la fora comeca a segunda guerra", el: D.I14Guerra },
  { a: "em agosto de mil novecentos e quarenta e dois", el: D.I15Submarinos },
  { a: "em mil novecentos e quarenta e quatro mais de", el: D.I16FEB },
  { a: "no inverno na neve", el: D.I17Castello },
  { a: "e ai aparece a contradicao", el: D.I18Contradicao, fusao: true },
  { a: "vinte e nove de outubro", el: D.I19Deposto },
  { a: "epilogo", el: D.J1Epilogo, fusao: true, antes: 1.2 },
  { a: "olhe para tudo", el: D.J2Olhe },
  { a: "quase todas as grandes mudancas", el: D.J3CimaBaixo, fusao: true },
  { a: "mas nao todas", el: D.J4NaoTodas },
  { a: "petropolis dezembro", el: D.J5Petropolis, fusao: true },
  { a: "e quem preside a cerimonia", el: D.J6Vargas },
  { a: "o imperador expulso numa madrugada", el: D.J7Volta },
  { a: "no proximo video", el: D.J8Parte3, fusao: true },
  { a: "se voce chegou ate aqui", el: D.J9Comenta, fusao: true },
  { a: "e se voce gosta de historia", el: D.J10Inscreva, fusao: true },
];
// Começa um pouco antes da palavra, para o corte cair na respiração.
// Cada âncora é procurada depois da anterior, para não casar com uma ocorrência mais cedo.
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

export type Brasil2Props = { hasAudio: boolean };
export const Brasil2Video: React.FC<Brasil2Props> = ({ hasAudio }) => {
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
      {hasAudio ? <Audio src={staticFile("brasil2/narracao.wav")} /> : null}
      {hasAudio ? <Trilha src="trilhas/reflexivo.wav" captions={CAP} fala={0.07} pausa={0.18} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarBrasil2({ props }: { props: Brasil2Props }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("brasil2/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
