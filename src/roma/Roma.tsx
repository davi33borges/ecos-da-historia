import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { Legendas } from "../Legendas";
import { EFEITOS_ROMA, Sons } from "../Sons";
import { COR, Chao, Palco, Poeira } from "./base";
import {
  Cabanas, ChuvaDeMoedas, Cidade, Coliseu, Coroa, Espadas, Exercito, Floresta, Globo, Moeda, Montanhas, Punhal, Rio, Templo, ViaApia, Vulcao,
} from "./pecas";
import { Citacao, Data, Final, Lista, Numero, Titulo, Vinheta } from "./textos";

export type RomaProps = { captions: Caption[]; hasAudio: boolean };

// Cada cena: início e fim em segundos da narração (tempos tirados de public/captions.json).
// Os textos dentro de cada cena usam tempo relativo ao início da cena.
type Cena = { de: number; ate?: number; el: (dur: number) => React.ReactNode };

const CENAS: Cena[] = [
  { de: 0, el: (d) => (
    <Palco dur={d} de={[0, 3, 13]} ate={[0, 2.2, 8.5]} olhar={[0, 1, 0]} fundo="#1b1a24" nevoa={[10, 38]} luz="#ffb070">
      <Chao cor="#2b2a1c" /><Cabanas /><Poeira n={150} cor="#ffd9a0" />
    </Palco>
  ) },
  { de: 5.6, el: (d) => (
    <Palco dur={d} de={[-7, 1.5, 14]} ate={[0, 3, 10]} olhar={[0, 2.5, 0]}>
      <Chao /><Templo /><Poeira />
    </Palco>
  ) },
  { de: 10.6, el: (d) => (<>
    <Palco dur={d} de={[0, 3, 10]} ate={[0, 5, 17]} olhar={[0, 2, 0]} luzForca={1.6}>
      <Chao /><Templo queda={0} /><Poeira n={500} cor="#cbb89a" sobe={0.25} />
    </Palco>
    <Titulo texto="ROMA" sub="ascensão e queda" em={1.6} dur={5} tam={0.13} />
    <Titulo texto="ROMA NUNCA CAIU?" em={7.5} dur={6.5} />
  </>) },
  { de: 25.0, el: (d) => (<>
    <Palco dur={d} de={[4, 4, 14]} ate={[-2, 2.5, 10]} olhar={[0, 1, -4]} fundo={COR.noite} nevoa={[10, 40]} luz="#9fb4ff" luzForca={1.2}>
      <Chao cor="#141a14" /><Cabanas />
      <mesh position={[8, 9, -25]}><sphereGeometry args={[1.6, 32, 24]} /><meshBasicMaterial color="#f4ecd2" /></mesh>
      <Poeira n={200} cor="#c8d4ff" tam={0.04} />
    </Palco>
    <Data data="753 a.C." texto="Fundação lendária: Rômulo e Remo" em={0.3} dur={9} />
  </>) },
  { de: 38.3, el: (d) => (<>
    <Palco dur={d} de={[0, 1.5, 15]} ate={[0, 2.5, 9]} olhar={[0, 2.6, 0]}>
      <Chao /><Templo colunas={6} estandarte="SPQR" /><Poeira />
    </Palco>
    <Data data="509 a.C." texto="Fim da monarquia: nasce a República" em={1} dur={9} />
  </>) },
  { de: 57.0, el: (d) => (<>
    <Palco dur={d} de={[0, 3, 14]} ate={[3, 4, 9]} olhar={[0, 3, -6]} fundo="#1c2230" nevoa={[14, 45]} luz="#dfe8ff">
      <Chao cor="#d9dee6" /><Montanhas />
      <group position={[0, 0, -2]} scale={0.6}><Exercito linhas={5} colunas={10} /></group>
      <Poeira n={600} cor="#ffffff" tam={0.06} sobe={-0.9} area={24} semente="neve" />
    </Palco>
    <Data data="218 a.C." texto="Aníbal atravessa os Alpes" em={0.3} dur={9} />
  </>) },
  { de: 83.5, el: (d) => (<>
    <Palco dur={d} de={[0, 15, 13]} ate={[0, 10, 10]} olhar={[0, 0, -1]} fundo="#1e1810" nevoa={[18, 50]}>
      <Chao cor="#3a3020" /><Exercito modo="cerco" inicioCerco={2} /><Poeira n={300} cor="#c8a878" />
    </Palco>
    <Data data="216 a.C." texto="Batalha de Canas" em={0.3} dur={8} />
    <Titulo texto="ROMA, NÃO." em={14.8} dur={4} />
  </>) },
  { de: 103.5, el: (d) => (<>
    <Palco dur={d} de={[0, 6, 16]} ate={[0, 4, 11]} olhar={[0, 1, -4]} fundo="#1a0d08" nevoa={[12, 40]} luzForca={0.8}>
      <Chao cor="#20140c" /><Cidade /><Poeira n={300} cor="#ff9a50" sobe={0.5} />
    </Palco>
    <Data data="146 a.C." texto="Cartago é destruída" em={0.3} dur={8} />
  </>) },
  { de: 113.0, el: (d) => (<>
    <Palco dur={d} de={[0, 1.2, 7]} ate={[0, 1.2, 5]} olhar={[0, 1, 0]} fundo="#120e0c" nevoa={[8, 30]} luzForca={2.6} ambiente={0.7}>
      <pointLight position={[2, 3, 4]} intensity={30} color="#ffe2b0" distance={12} />
      <Espadas choques={[2, 5.5, 9.5, 14, 19, 24, 28]} /><Poeira n={200} />
    </Palco>
    <Titulo texto="CONSTRUÍDA SOBRE ESCRAVOS" em={0.8} dur={5.5} tam={0.05} y="12%" />
    <Data data="73 a.C." texto="A revolta de Espártaco" em={7.5} dur={9} />
  </>) },
  { de: 145.0, el: (d) => (<>
    <Palco dur={d} de={[0, 1.6, 8]} ate={[0, 1.8, 2]} olhar={[0, 1.4, -20]} fundo="#2a0d0a" nevoa={[6, 40]} luz="#ff8a5a" luzForca={1.2}>
      <Chao cor="#1c120e" /><ViaApia />
    </Palco>
    <Numero valor={6000} legenda="crucificados na Via Ápia, segundo Apiano" em={0.3} dur={6} contar={1.5} />
  </>) },
  { de: 151.3, el: (d) => (<>
    <Palco dur={d} de={[6, 2, 10]} ate={[-4, 2.5, 8]} olhar={[0, 0.8, -2]} fundo="#191418">
      <Chao cor="#2a2418" /><Exercito linhas={7} colunas={14} /><Poeira n={250} cor="#c8a878" />
    </Palco>
    <Titulo texto="CAIO JÚLIO CÉSAR" sub="conquistador da Gália" em={8} dur={6} tam={0.07} y="12%" />
  </>) },
  { de: 171.0, el: (d) => (<>
    <Palco dur={d} de={[9, 4, 4]} ate={[7, 3, -3]} olhar={[0, 1.5, 0]} fundo="#141b22" nevoa={[12, 40]}>
      <Rio /><Poeira n={150} cor="#c8d4ff" />
    </Palco>
    <Data data="49 a.C." texto="César cruza o rio Rubicão" em={0.3} dur={6} />
    <Citacao texto="A sorte está lançada" fonte="Suetônio" em={6.7} dur={6} />
  </>) },
  { de: 186.6, el: (d) => (<>
    <Palco dur={d} de={[0, 0, 7]} ate={[0, 0.3, 5]} olhar={[0, 0.3, 0]} fundo="#0e0707" nevoa={[6, 20]} luzForca={2.2} ambiente={0.5}>
      <pointLight position={[-1, 2, 4]} intensity={25} color="#ffe2c0" distance={10} />
      <group position={[-2.2, 0, 0]}><Punhal /></group><Poeira n={160} cor="#ff6a5a" tam={0.04} />
    </Palco>
    <Data data="15 de março, 44 a.C." texto="Os Idos de Março" em={0.3} dur={7} />
    <Numero valor={23} legenda="facadas" em={7.8} dur={6} contar={1.2} />
    <Citacao texto="Até tu, Brutus?" fonte="Shakespeare, não as fontes antigas" em={17.1} dur={6.5} />
    <Citacao texto="Até tu, filho?" fonte="boato registrado por Suetônio" em={29.3} dur={5.5} />
  </>) },
  { de: 222.2, el: (d) => (<>
    <Palco dur={d} de={[0, 0, 9]} ate={[0, 0, 7]} olhar={[0, 0, 0]} fundo="#0d0c10" nevoa={[10, 30]} luzForca={2.6}>
      <group position={[2.3, -0.2, 0]} scale={0.85}><Moeda texto="AVGVSTVS" sub="IMP" /></group><Poeira n={200} />
    </Palco>
    <Data data="27 a.C." texto="Augusto, o primeiro imperador" em={7.5} dur={9} />
    <Titulo texto="PAX ROMANA" sub="cerca de dois séculos de relativa estabilidade" em={19.4} dur={8} tam={0.07} y="12%" />
  </>) },
  { de: 254.6, el: (d) => (<>
    <Palco dur={d} de={[0, 1.8, 9]} ate={[0, 2.4, 5.5]} olhar={[0, 1.8, -2]} fundo="#17241b" nevoa={[7, 30]} luz="#cfe6c8" luzForca={2.4} ambiente={0.6}>
      <pointLight position={[0, 4, 3]} intensity={25} color="#ffd9a0" distance={12} />
      <Chao cor="#0f170f" /><Floresta queda={4} /><Poeira n={300} cor="#b8c8b0" tam={0.04} sobe={-0.3} />
    </Palco>
    <Data data="9 d.C." texto="Teutoburgo: três legiões destruídas" em={0.3} dur={9} />
    <Citacao texto="Quintílio Varo, devolve minhas legiões!" fonte="Augusto, segundo Suetônio" em={11.1} dur={3.2} />
  </>) },
  { de: 268.2, el: (d) => (<>
    <Palco dur={d} de={[0, 0, 9]} ate={[0, 0, 7]} olhar={[0, 0, 0]} fundo="#120708" nevoa={[10, 30]} luz="#ff9a8a" luzForca={2.2}>
      <group position={[2.3, -0.2, 0]} scale={0.85}><Moeda texto="CALIGVLA" sub="37-41" /></group><Poeira n={200} cor="#ff9a8a" />
    </Palco>
    <Titulo texto="O PODER ABSOLUTO" sub="você não escolhe quem vem depois" em={0.3} dur={5.5} tam={0.06} y="12%" />
    <Data data="37–41 d.C." texto="Calígula" em={6} dur={8} />
    <Titulo texto="ASSASSINADO" sub="pela própria guarda, em 41 d.C." em={20.6} dur={5} tam={0.065} y="12%" cor="#e23b2e" />
  </>) },
  { de: 294.3, el: (d) => (<>
    <Palco dur={d} de={[0, 8, 18]} ate={[3, 5, 11]} olhar={[0, 1, -5]} fundo="#1a0b06" nevoa={[12, 42]} luzForca={0.6}>
      <Chao cor="#1a120c" /><Cidade /><Poeira n={400} cor="#ff9a50" sobe={0.6} />
    </Palco>
    <Data data="64 d.C." texto="O grande incêndio de Roma" em={0.3} dur={8} />
    <Titulo texto="O BOATO PEGOU" sub="segundo Tácito, Nero estava fora de Roma" em={9.5} dur={5.5} tam={0.06} y="12%" />
    <Titulo texto="OS CULPADOS: OS CRISTÃOS" em={16.3} dur={6} tam={0.05} y="12%" />
  </>) },
  { de: 319.0, el: (d) => (<>
    <Palco dur={d} de={[0, 4, 20]} ate={[0, 5, 16]} olhar={[0, 6, -10]} fundo="#160c08" nevoa={[20, 60]} luzForca={0.7}>
      <Chao cor="#1a1410" /><Vulcao />
    </Palco>
    <Data data="79 d.C." texto="O Vesúvio soterra Pompeia" em={0.2} dur={4} />
  </>) },
  { de: 323.3, el: (d) => (<>
    <Palco dur={d} de={[0, 9, 17]} ate={[6, 6, 12]} olhar={[0, 1.5, 0]} fundo="#1a1612" nevoa={[18, 50]}>
      <Chao cor="#2b251c" /><Coliseu construir={4.5} /><Poeira n={250} cor="#e8d2a0" />
    </Palco>
    <Data data="80 d.C." texto="Tito inaugura o Coliseu: 100 dias de jogos" em={0.2} dur={5.6} />
  </>) },
  { de: 329.4, el: (d) => (<>
    <Palco dur={d} de={[0, 0, 10]} ate={[0, 0.5, 7.5]} olhar={[0, 0, 0]} fundo="#06080f" nevoa={[10, 30]}>
      <Globo dividir={999} /><Poeira n={300} />
    </Palco>
    <Data data="117 d.C." texto="Auge do império, sob Trajano" em={0.3} dur={8} />
    <Titulo texto="DA BRITÂNIA AO EGITO" sub="da Espanha à Mesopotâmia" em={8.5} dur={5.5} tam={0.06} y="10%" />
  </>) },
  { de: 345.0, el: (d) => (<>
    <Palco dur={d} de={[0, 2, 12]} ate={[0, 1, 9]} olhar={[0, 1, -3]} fundo="#0c0a08" nevoa={[8, 30]}>
      <ChuvaDeMoedas />
    </Palco>
    <Titulo texto="CRISE DO SÉCULO III" em={0.2} dur={3.2} tam={0.06} y="12%" />
    <Numero valor={20} prefixo="+" legenda="imperadores em cerca de 50 anos" em={3.1} dur={9} contar={2} />
  </>) },
  { de: 359.8, el: (d) => (<>
    <Palco dur={d} de={[0, 0, 10]} ate={[0, 0, 8]} olhar={[0, 0, 0]} fundo="#06080f" nevoa={[10, 30]}>
      <Globo dividir={0.6} /><Poeira n={250} />
    </Palco>
    <Data data="395" texto="O império se divide: Ocidente e Oriente" em={0.2} dur={6.6} />
  </>) },
  { de: 367.0, el: (d) => (<>
    <Palco dur={d} de={[-6, 5, 14]} ate={[0, 4, 10]} olhar={[0, 1, -4]} fundo="#1a0b06" nevoa={[12, 40]} luzForca={0.6}>
      <Chao cor="#1a120c" /><Cidade /><group position={[0, 0, 5]} scale={0.7}><Exercito linhas={3} colunas={10} /></group>
    </Palco>
    <Data data="410" texto="Os visigodos saqueiam Roma" em={0.2} dur={6.2} />
  </>) },
  { de: 373.5, el: (d) => (<>
    <Palco dur={d} de={[0, 1, 8]} ate={[0, 0.5, 6]} olhar={[0, 0, 0]} fundo="#0a0908" nevoa={[8, 25]} luzForca={2.4}>
      <Coroa queda={10} /><Poeira n={250} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.75, 0]}><circleGeometry args={[6, 48]} /><meshStandardMaterial color="#1a1612" /></mesh>
    </Palco>
    <Data data="476" texto="Fim do Império Romano do Ocidente" em={0.3} dur={7.3} />
    <Titulo texto="RÔMULO AUGÚSTULO" sub="o último imperador do Ocidente" em={7.8} dur={6} tam={0.06} y="10%" />
    <Lista ate={20.5} itens={[{ em: 14.5, a: "RÔMULO", b: "como o fundador" }, { em: 16, a: "AUGUSTO", b: "como o primeiro imperador" }]} />
  </>) },
  { de: 394.6, el: (d) => (<>
    <Palco dur={d} de={[0, 0, 10]} ate={[0, 0.5, 8]} olhar={[0, 0, 0]} fundo="#06080f" nevoa={[10, 30]}>
      <Globo dividir={-5} apagarOeste={1} brilhoLeste={6} /><Poeira n={250} />
    </Palco>
    <Titulo texto="NÃO HOUVE BATALHA FINAL" em={0.5} dur={6} tam={0.05} y="10%" />
    <Titulo texto="CONSTANTINOPLA" sub="o Império Romano do Oriente" em={9.1} dur={5.5} tam={0.065} y="10%" />
    <Data data="1453" texto="Fim do Império Romano do Oriente" em={15.2} dur={4.2} />
  </>) },
  { de: 414.0, el: (d) => (<>
    <Palco dur={d} de={[-8, 2, 15]} ate={[4, 3.5, 11]} olhar={[0, 2.5, 0]} fundo="#2a1e18" nevoa={[14, 45]} luz="#ffc880" luzForca={2.6}>
      <Chao cor="#3a3022" /><Templo /><Poeira n={300} />
    </Palco>
    <Lista ate={22.9} itens={[
      { em: 6.1, a: "JULHO", b: "vem de Júlio César" },
      { em: 7.6, a: "AGOSTO", b: "vem de Augusto" },
      { em: 13.5, a: "DIREITO", b: "raízes no direito romano" },
      { em: 19, a: "LATIM", b: "a origem do português" },
    ]} />
    <Titulo texto="ROMA NÃO DESAPARECEU" sub="ela só mudou de forma" em={23.2} dur={7.2} tam={0.065} y="12%" />
  </>) },
  { de: 444.4, el: (d) => (<>
    <Palco dur={d} de={[12, 10, 14]} ate={[-10, 7, 13]} olhar={[0, 1.5, 0]} fundo="#120f0c" nevoa={[18, 50]}>
      <Chao cor="#2b251c" /><Coliseu construir={0.01} /><Poeira n={300} />
    </Palco>
    <Final comentar={5} like={12.7} />
  </>) },
];

const TRANSICAO = 12; // frames de fusão entre cenas

const Envoltorio: React.FC<{ dur: number; children: React.ReactNode; primeira: boolean }> = ({ dur, children, primeira }) => {
  const f = useCurrentFrame();
  const entrada = primeira ? 1 : interpolate(f, [0, TRANSICAO], [0, 1], { extrapolateRight: "clamp" });
  const saida = interpolate(f, [dur - 1, dur + TRANSICAO - 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: Math.min(entrada, saida) }}>{children}</AbsoluteFill>;
};

export const Roma: React.FC<RomaProps> = ({ captions, hasAudio }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const total = durationInFrames / fps;
  return (
    <AbsoluteFill style={{ background: COR.fundo }}>
      {CENAS.map((c, i) => {
        const ate = CENAS[i + 1]?.de ?? total;
        const dur = ate - c.de;
        const de = Math.round(c.de * fps);
        const frames = Math.round(ate * fps) - de;
        return (
          <Sequence key={i} from={de} durationInFrames={frames + TRANSICAO} name={`Cena ${i + 1}`}>
            <Envoltorio dur={frames} primeira={i === 0}>{c.el(dur + TRANSICAO / fps)}</Envoltorio>
          </Sequence>
        );
      })}
      <Vinheta />
      {hasAudio ? <Audio src={staticFile("narracao.wav")} /> : null}
      {hasAudio ? <Sons efeitos={EFEITOS_ROMA} /> : null}
      <Legendas captions={captions} />
    </AbsoluteFill>
  );
};
