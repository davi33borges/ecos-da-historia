// Vídeo "A queda da União Soviética: a história completa" (16:9, ~35 min).
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Trilha } from "../Sons";
import { Textura } from "../roma2d/kit16";
import { w } from "./tempo";
import type { Cena } from "./base";
import CAP from "../../public/urss/captions.json";
import * as A from "./cenasA";
import * as B from "./cenasB";
import * as C from "./cenasC";
import * as D from "./cenasD";

type Item = { a: string | number; el: Cena; fusao?: boolean; apos?: number; antes?: number };
// Cada plano começa na frase `a` da narração (ou num tempo fixo em segundos).
export const ROTEIRO: Item[] = [
  { a: 0, el: A.A1Moscou },
  { a: "as sete da noite", el: A.A2TVs },
  { a: "o nome dele e", el: A.A3Gorbachev },
  { a: "ele le um discurso", el: A.A4Assina },
  { a: "pouco depois no alto", el: A.A5Bandeira },
  { a: "nao houve guerra", el: A.A6SemGuerra },
  { a: "e mesmo assim o maior", el: A.A7Desaparece },
  { a: "esta e a historia da queda", el: A.A8Titulo, fusao: true },
  { a: "por quase setenta anos", el: A.A9Superpotencia, fusao: true },
  { a: "em menos de sete anos", el: A.A10Sete },
  { a: "neste video", el: A.A11Pergunta, fusao: true },
  { a: "capitulo um", el: A.B1Cap1, fusao: true, antes: 1.3 },
  { a: "para entender a queda", el: A.B2Tamanho },
  { a: "a uniao sovietica nasce", el: A.B3Revolucao },
  { a: "liderados por vladimir", el: A.B4Lenin },
  { a: "a promessa e enorme", el: A.B5Promessa },
  { a: "depois de anos de guerra civil", el: A.B6Fundacao },
  { a: "quando lenin morre", el: A.B7Stalin },
  { a: "stalin quer transformar", el: A.B8Coletiva },
  { a: "o resultado e uma das piores", el: A.B9Holodomor },
  { a: "poucos anos depois vem", el: A.B10Terror },
  { a: "milhoes de outros vao parar", el: A.B11Gulag },
  { a: "e mesmo assim o pais se industrializa", el: A.B12Industria },
  { a: "em mil novecentos e quarenta e um", el: A.B13Guerra },
  { a: "mas e o exercito vermelho", el: A.B14Berlim },
  { a: "os sovieticos ficam na polonia", el: A.B15Pacto },
  { a: "a europa fica cortada", el: A.B16Cortina },
  { a: "stalin morre em", el: A.B17Khrushchev },
  { a: "em mil novecentos e cinquenta e seis a hungria", el: A.B18Hungria },
  { a: "em mil novecentos e sessenta e oito", el: A.B19Praga },
  { a: "em mil novecentos e sessenta e um a alemanha", el: A.B20Muro },
  { a: "ao mesmo tempo a uniao sovietica assusta", el: A.B21Espaco },
  { a: "no auge a uniao", el: A.B22Auge },
  { a: "russos ucranianos", el: A.B23Povos },
  { a: "capitulo dois", el: A.C1Cap2, fusao: true, antes: 1.3 },
  { a: "novembro de mil novecentos e oitenta e dois", el: A.C2Brejnev },
  { a: "no lugar dele entra", el: A.C3Andropov },
  { a: "o proximo e konstantin", el: A.C4Chernenko },
  { a: "tres lideres mortos", el: A.C5Funerais },
  { a: "o pais e governado", el: A.C6Velhos },
  { a: "entao em onze de marco", el: A.C7Escolha },
  { a: "ele e filho de camponeses", el: A.C8Rua },
  { a: "o ocidente ja tinha reparado", el: A.C9Thatcher },
  { a: "e gorbachev e comunista", el: A.C10Salvar },
  { a: "capitulo tres", el: B.D1Cap3, fusao: true, antes: 1.3 },
  { a: "na uniao sovietica quase tudo", el: B.D2Plano },
  { a: "na teoria ninguem", el: B.D3Pregos },
  { a: "e ai falta tudo", el: B.D4Filas },
  { a: "e como o salario", el: B.D5Ditado },
  { a: "enquanto isso uma parte gigantesca", el: B.D6Armas },
  { a: "e desde mil novecentos e setenta e nove", el: B.D7Afeganistao },
  { a: "gorbachev chama a solucao", el: B.D8Perestroika },
  { a: "mas a primeira grande medida", el: B.D9Vodca },
  { a: "as pessoas nao param de beber", el: B.D10Acucar },
  { a: "ao mesmo tempo chega o golpe", el: B.D11Petroleo },
  { a: "o caixa do pais", el: B.D12Caixa },
  { a: "capitulo quatro", el: B.E1Cap4, fusao: true, antes: 1.3 },
  { a: "vinte e seis de abril", el: B.E2Mapa },
  { a: "durante um teste", el: B.E3Explode, apos: 0 },
  { a: "a cidade mais proxima", el: B.E4Pripyat },
  { a: "os primeiros a chegar", el: B.E5Bombeiros },
  { a: "em moscou a primeira reacao", el: B.E6Silencio },
  { a: "o mundo so fica sabendo", el: B.E7Suecia },
  { a: "so depois disso a televisao", el: B.E8Noticia },
  { a: "anos mais tarde ele mesmo", el: B.E9Causa },
  { a: "capitulo cinco", el: B.F1Cap5, fusao: true, antes: 1.3 },
  { a: "a ideia da glasnost", el: B.F2Abertura },
  { a: "e ai acontece uma coisa", el: B.F3Mentira },
  { a: "em vinte e oito de maio", el: B.F4Rust },
  { a: "desce do aviao", el: B.F5Pouso },
  { a: "o pais que tinha o maior", el: B.F6Vexame },
  { a: "ao mesmo tempo gorbachev muda", el: B.F7Reykjavik },
  { a: "duas semanas depois do pouso", el: B.F8Derrube },
  { a: "so que gorbachev esta pensando", el: B.F9Custo },
  { a: "em dezembro de mil novecentos e oitenta e oito", el: B.F10ONU },
  { a: "para quem estava em varsovia", el: B.F11Tanques },
  { a: "capitulo seis", el: C.G1Cap6, fusao: true, antes: 1.3 },
  { a: "em fevereiro o ultimo soldado", el: C.G2Afeg },
  { a: "na polonia o governo comunista", el: C.G3Polonia },
  { a: "na hungria o governo", el: C.G4Cerca },
  { a: "em agosto num piquenique", el: C.G5Piquenique },
  { a: "em vinte e tres de agosto", el: C.G6Baltico },
  { a: "o porta voz do governo sovietico", el: C.G7Sinatra },
  { a: "na alemanha oriental os protestos", el: C.G8Leipzig },
  { a: "e entao chega a noite", el: C.G9Coletiva, fusao: true },
  { a: "nao era para ser assim", el: C.G10Erro },
  { a: "mas a noticia ja esta", el: C.G11Postos },
  { a: "no posto da rua bornholmer", el: C.G12Jager },
  { a: "milhares de pessoas atravessam", el: C.G13Queda },
  { a: "depois disso e efeito domino", el: C.G14Domino },
  { a: "so um ditador resiste", el: C.G15Ceausescu },
  { a: "em dezesseis de dezembro", el: C.G16Timisoara },
  { a: "ceausescu acha que consegue", el: C.G17Sacada },
  { a: "mas ja e tarde", el: C.G18Fuga },
  { a: "no dia vinte e cinco de dezembro natal", el: C.G19Natal },
  { a: "em janeiro de mil novecentos e oitenta e nove todos", el: C.G20Balanco },
  { a: "capitulo sete", el: C.H1Cap7, fusao: true, antes: 1.3 },
  { a: "ate aqui o que caiu", el: C.H2Lituania },
  { a: "no caucaso", el: C.H3Caucaso },
  { a: "e na maior das republicas", el: C.H4Yeltsin },
  { a: "em julho de mil novecentos e noventa", el: C.H5Congresso },
  { a: "enquanto isso a economia afunda", el: C.H6Cupons },
  { a: "em outubro de mil novecentos e noventa gorbachev", el: C.H7Nobel },
  { a: "pressionado pelos dois lados", el: C.H8Shevardnadze },
  { a: "um mes depois em janeiro", el: C.H9Vilnius },
  { a: "para tentar salvar a uniao", el: C.H10Referendo },
  { a: "tres meses depois em doze de junho", el: C.H11Eleicao },
  { a: "gorbachev prepara um novo tratado", el: C.H12Tratado },
  { a: "capitulo oito", el: D.I1Cap8, fusao: true, antes: 1.3 },
  { a: "dezoito de agosto", el: D.I2Foros },
  { a: "no fim da tarde", el: D.I3Preso },
  { a: "na manha seguinte dezenove", el: D.I4Bale },
  { a: "ate que vem o anuncio", el: D.I5Junta },
  { a: "tanques entram em moscou", el: D.I6Tanques },
  { a: "a tarde os lideres", el: D.I7Maos },
  { a: "do outro lado da cidade", el: D.I8YeltsinTanque },
  { a: "dezenas de milhares de moscovitas", el: D.I9Barricadas },
  { a: "na madrugada do dia vinte e um", el: D.I10Tunel },
  { a: "sao as unicas mortes", el: D.I11Fim },
  { a: "gorbachev volta para moscou", el: D.I12Volta },
  { a: "em moscou uma multidao", el: D.I13Estatua },
  { a: "no parlamento russo na frente", el: D.I14Humilha },
  { a: "gorbachev ainda e presidente", el: D.I15Poder },
  { a: "nas semanas seguintes", el: D.I16Independencias },
  { a: "capitulo nove", el: D.J1Cap9, fusao: true, antes: 1.3 },
  { a: "primeiro de dezembro", el: D.J2Ucrania },
  { a: "sete dias depois", el: D.J3Cabana },
  { a: "exatamente os tres paises", el: D.J4Fundadores },
  { a: "eles assinam um documento", el: D.J5Assinam },
  { a: "depois pegam o telefone", el: D.J6Telefones },
  { a: "gorbachev fica furioso", el: D.J7AlmaAta },
  { a: "gorbachev e um presidente sem pais", el: D.J8SemPais },
  { a: "e entao chega o dia vinte e cinco", el: D.J9Discurso },
  { a: "ao terminar gorbachev assina", el: D.J10Maleta },
  { a: "no alto do kremlin a bandeira vermelha desce", el: D.J11Bandeira },
  { a: "no dia seguinte o parlamento", el: D.J12Morte },
  { a: "epilogo", el: D.K1Epilogo, fusao: true, antes: 1.3 },
  { a: "no lugar de um pais", el: D.K2Quinze },
  { a: "para muita gente", el: D.K3Liberdade },
  { a: "na russia dos anos noventa", el: D.K4Noventa },
  { a: "milhoes de russos acordam", el: D.K5Fronteiras },
  { a: "em dois mil e cinco", el: D.K6Putin },
  { a: "mikhail gorbachev viveu", el: D.K7Gorbachev },
  { a: "entao o que matou", el: D.K8Causas, fusao: true },
  { a: "gorbachev abriu a porta", el: D.K9Casa },
  { a: "vinte e cinco de dezembro de mil novecentos e noventa e um moscou no alto", el: D.K10Final, fusao: true },
  { a: "se voce chegou ate aqui", el: D.K11CTA, fusao: true },
];
// Começa um pouco antes da palavra, para o corte cair na respiração.
export const PLANOS = ROTEIRO.map((p) => ({ ...p, de: typeof p.a === "number" ? p.a : Math.max(0, w(p.a, p.apos ?? 0) - 0.25 - (p.antes ?? 0)) }));

const FUSAO = 12;
const Envolve: React.FC<{ frames: number; fusao: boolean; children: React.ReactNode }> = ({ frames, fusao, children }) => {
  const f = useCurrentFrame();
  const entra = fusao ? interpolate(f, [0, FUSAO], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: f < frames ? entra : 1 }}>{children}</AbsoluteFill>;
};

export type URSSProps = { hasAudio: boolean };
export const URSSVideo: React.FC<URSSProps> = ({ hasAudio }) => {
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
      {hasAudio ? <Audio src={staticFile("urss/narracao.wav")} /> : null}
      {hasAudio ? <Trilha src="trilhas/tenso.wav" captions={CAP} fala={0.07} pausa={0.18} /> : null}
    </AbsoluteFill>
  );
};

export async function carregarURSS({ props }: { props: URSSProps }) {
  try {
    const s = await getAudioDurationInSeconds(staticFile("urss/narracao.wav"));
    return { durationInFrames: Math.ceil((s + 1) * 30), props: { ...props, hasAudio: true } };
  } catch {
    return { props };
  }
}
