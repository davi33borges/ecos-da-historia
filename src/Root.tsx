import { Composition, staticFile } from "remotion";
import type { Caption } from "@remotion/captions";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Video3D, type Video3DProps } from "./Video3D";
import { Roma, type RomaProps } from "./roma/Roma";
import { CABRAL_TESTE, CabralTeste } from "./curta/CabralTeste";
import { Elenco } from "./roma2d/Elenco";
import { ElencoStalingrado, PAGINAS_ELENCO } from "./stalingrado/ElencoStalingrado";
import { KitTeste } from "./stalingrado/KitTeste";
import { Stalingrado, carregarStalingrado } from "./stalingrado/Stalingrado";
import { MiniaturaStalingrado } from "./stalingrado/Miniatura";
import { ElencoDiaD, PAGINAS_DIAD } from "./diad/elenco";
import { KitTesteD } from "./diad/KitTesteD";
import { MapaTeste } from "./diad/MapaTeste";
import { DiaD, carregarDiaD } from "./diad/DiaD";
import { MiniaturaDiaD } from "./diad/Miniatura";
import { CenaReal } from "./teste/CenaReal";
import { ElencoTitanic, PAGINAS_TITANIC } from "./titanic/elenco";
import { ElencoURSS, PAGINAS_URSS } from "./urss/elenco";
import { ElencoAfeg, PAGINAS_AFEG } from "./afeg/elenco";
import { CenariosAfeg, N_CENARIOS_AFEG } from "./afeg/CenariosTeste";
import { AfegVideo, carregarAfeg } from "./afeg/Afeg";
import { MiniaturaAfeg } from "./afeg/Miniatura";
import { ElencoBR, PAGINAS_BR } from "./brasil1/elenco";
import { CenariosBR, N_CENARIOS_BR } from "./brasil1/CenariosTeste";
import { Brasil1Video, carregarBrasil1 } from "./brasil1/Brasil1";
import { Brasil2Video, carregarBrasil2 } from "./brasil2/Brasil2";
import { MiniaturaBR } from "./brasil1/Miniatura";
import { MiniaturaB2 } from "./brasil2/Miniatura";
import { BannerCanal } from "./canal/Banner";
import { ElencoB2, PAGINAS_B2 } from "./brasil2/elenco";
import { Brasil3Video, carregarBrasil3 } from "./brasil3/Brasil3";
import { MiniaturaB3 } from "./brasil3/Miniatura";
import { ElencoB3, PAGINAS_B3 } from "./brasil3/elenco";
import { CenariosURSS, N_CENARIOS } from "./urss/CenariosTeste";
import { URSSVideo, carregarURSS } from "./urss/URSS";
import { MiniaturaURSS } from "./urss/Miniatura";
import { ShortURSS } from "./urss/ShortURSS";
import { ShortFortitude, FIM_FORTITUDE } from "./shorts/Fortitude";
import { ShortChave, FIM_CHAVE } from "./shorts/Chave";
import { ShortLuzia, FIM_LUZIA } from "./shortsbr/Luzia";
import { ShortIpiranga, FIM_IPIRANGA } from "./shortsbr/Ipiranga";
import { ShortPedro2, FIM_PEDRO2 } from "./shortsbr/Pedro2";
import { ShortRepublica, FIM_REPUBLICA } from "./shortsbr/Republica";
import { ShortRiocentro, FIM_RIOCENTRO } from "./shortsbr/Riocentro";
import { ShortDiretas, FIM_DIRETAS } from "./shortsbr/Diretas";
import { KitTesteT } from "./titanic/KitTesteT";
import { CenariosTeste } from "./titanic/CenariosTeste";
import { TitanicVideo, carregarTitanic } from "./titanic/Titanic";
import { MiniaturaTitanic } from "./titanic/Miniatura";
import { Roma2D } from "./roma2d/Roma2D";
import { MiniaturaRoma } from "./roma2d/Miniatura";
import { InfantilTeste } from "./infantil/Teste";
import { VemBrincar } from "./infantil/VemBrincar";
import { MiniaturaVemBrincar } from "./infantil/MiniaturaVemBrincar";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Horizontal 16:9 (YouTube) */}
      <Composition
        id="Video3D"
        component={Video3D}
        fps={FPS}
        width={1920}
        height={1080}
        durationInFrames={FPS * 8}
        defaultProps={{ captions: [], hasAudio: false } as Video3DProps}
        calculateMetadata={carregarNarracao}
      />
      {/* Vídeo 1: A história de Roma em 8 minutos */}
      <Composition
        id="Roma"
        component={Roma}
        fps={FPS}
        width={1920}
        height={1080}
        durationInFrames={FPS * 8}
        defaultProps={{ captions: [], hasAudio: false } as RomaProps}
        calculateMetadata={carregarNarracao}
      />
      {/* Teste do estilo 2D (Shorts 9:16): Pedro Álvares Cabral, 10 s */}
      <Composition id="CabralTeste" component={CabralTeste} {...CABRAL_TESTE} />
      <Composition id="Stalingrado" component={Stalingrado} fps={30} width={1920} height={1080} durationInFrames={30 * 8} defaultProps={{ hasAudio: false }} calculateMetadata={carregarStalingrado} />
      <Composition id="MiniaturaStalingrado" component={MiniaturaStalingrado} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="ElencoDiaD" component={ElencoDiaD} width={1920} height={1080} fps={30} durationInFrames={PAGINAS_DIAD} />
      <Composition id="KitDiaD" component={KitTesteD} width={1920} height={1080} fps={30} durationInFrames={2} />
      <Composition id="MapaTesteD" component={MapaTeste} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="DiaD" component={DiaD} fps={30} width={1920} height={1080} durationInFrames={30 * 8} defaultProps={{ hasAudio: false }} calculateMetadata={carregarDiaD} />
      <Composition id="MiniaturaDiaD" component={MiniaturaDiaD} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="MiniaturaTitanic" component={MiniaturaTitanic} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Titanic" component={TitanicVideo} fps={30} width={1920} height={1080} durationInFrames={30 * 8} defaultProps={{ hasAudio: false }} calculateMetadata={carregarTitanic} />
      <Composition id="CenariosTeste" component={CenariosTeste} width={1920} height={1080} fps={30} durationInFrames={8} />
      <Composition id="KitTesteT" component={KitTesteT} width={1920} height={1080} fps={30} durationInFrames={120} />
      <Composition id="URSS" component={URSSVideo} width={1920} height={1080} fps={30} durationInFrames={30 * 2110} defaultProps={{ hasAudio: false }} calculateMetadata={carregarURSS} />
      <Composition id="MiniaturaURSS" component={MiniaturaURSS} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="ShortFortitude" component={ShortFortitude} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_FORTITUDE + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortChave" component={ShortChave} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_CHAVE + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortLuzia" component={ShortLuzia} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_LUZIA + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortIpiranga" component={ShortIpiranga} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_IPIRANGA + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortPedro2" component={ShortPedro2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_PEDRO2 + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortRepublica" component={ShortRepublica} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_REPUBLICA + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortRiocentro" component={ShortRiocentro} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_RIOCENTRO + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortDiretas" component={ShortDiretas} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((FIM_DIRETAS + 1.2) * 30)} defaultProps={{ hasAudio: false }} />
      <Composition id="ShortURSS" component={ShortURSS} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ nome: "rust", titulo: "", durMs: 10000, captions: [] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil((props.durMs / 1000) * 30) })} />
      <Composition id="CenariosURSS" component={CenariosURSS} width={1920} height={1080} fps={1} durationInFrames={N_CENARIOS} />
      <Composition id="ElencoURSS" component={ElencoURSS} width={1920} height={1080} fps={1} durationInFrames={PAGINAS_URSS} />
      <Composition id="Afeganistao" component={AfegVideo} width={1920} height={1080} fps={30} durationInFrames={30 * 1716} defaultProps={{ hasAudio: false }} calculateMetadata={carregarAfeg} />
      <Composition id="Brasil1" component={Brasil1Video} width={1920} height={1080} fps={30} durationInFrames={30 * 2130} defaultProps={{ hasAudio: false }} calculateMetadata={carregarBrasil1} />
      <Composition id="Brasil2" component={Brasil2Video} width={1920} height={1080} fps={30} durationInFrames={30 * 2042} defaultProps={{ hasAudio: false }} calculateMetadata={carregarBrasil2} />
      <Composition id="MiniaturaBR" component={MiniaturaBR} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Brasil3" component={Brasil3Video} width={1920} height={1080} fps={30} durationInFrames={30 * 1886} defaultProps={{ hasAudio: false }} calculateMetadata={carregarBrasil3} />
      <Composition id="MiniaturaB3" component={MiniaturaB3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="ElencoB3" component={ElencoB3} width={1920} height={1080} fps={1} durationInFrames={PAGINAS_B3} />
      <Composition id="MiniaturaB2" component={MiniaturaB2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="BannerCanal" component={BannerCanal} width={2048} height={1152} fps={30} durationInFrames={1} />
      <Composition id="CenariosBR" component={CenariosBR} width={1920} height={1080} fps={1} durationInFrames={N_CENARIOS_BR} />
      <Composition id="ElencoB2" component={ElencoB2} width={1920} height={1080} fps={1} durationInFrames={PAGINAS_B2} />
      <Composition id="ElencoBR" component={ElencoBR} width={1920} height={1080} fps={1} durationInFrames={PAGINAS_BR} />
      <Composition id="MiniaturaAfeg" component={MiniaturaAfeg} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="ElencoAfeg" component={ElencoAfeg} width={1920} height={1080} fps={1} durationInFrames={PAGINAS_AFEG} />
      <Composition id="CenariosAfeg" component={CenariosAfeg} width={1920} height={1080} fps={1} durationInFrames={N_CENARIOS_AFEG} />
      <Composition id="ElencoTitanic" component={ElencoTitanic} width={1920} height={1080} fps={30} durationInFrames={PAGINAS_TITANIC} />
      <Composition id="TesteEstiloReal" component={CenaReal} width={1920} height={1080} fps={30} durationInFrames={660} />
      <Composition id="KitStalingrado" component={KitTeste} width={1920} height={1080} fps={30} durationInFrames={2} />
      <Composition id="ElencoStalingrado" component={ElencoStalingrado} width={1920} height={1080} fps={30} durationInFrames={PAGINAS_ELENCO} />
      <Composition id="ElencoRoma" component={Elenco} width={1920} height={1080} fps={30} durationInFrames={30} />
      <Composition id="MiniaturaRoma" component={MiniaturaRoma} width={1920} height={1080} fps={30} durationInFrames={1} />
      {/* Vídeo de Roma refeito no estilo 2D (16:9) */}
      <Composition
        id="Roma2D"
        component={Roma2D}
        fps={FPS}
        width={1920}
        height={1080}
        durationInFrames={FPS * 8}
        defaultProps={{ captions: [], hasAudio: false } as Video3DProps}
        calculateMetadata={carregarNarracao}
      />
      {/* PROJETO 2 — clipes musicais infantis (separado do Ecos da História) */}
      <Composition id="InfantilTeste" component={InfantilTeste} width={1920} height={1080} fps={30} durationInFrames={30 * 12} />
      <Composition id="VemBrincar" component={VemBrincar} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(241.96 * 30)} />
      <Composition id="MiniaturaVemBrincar" component={MiniaturaVemBrincar} width={1920} height={1080} fps={30} durationInFrames={1} />
      {/* Vertical 9:16 (Reels / TikTok / Shorts) */}
      <Composition
        id="Video3DVertical"
        component={Video3D}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={FPS * 8}
        defaultProps={{ captions: [], hasAudio: false } as Video3DProps}
        calculateMetadata={carregarNarracao}
      />
    </>
  );
};

// Lê public/narracao.wav e public/captions.json (gerados por scripts/narrar.mjs)
// e ajusta a duração do vídeo ao tamanho da narração.
async function carregarNarracao<P extends Video3DProps>({ props }: { props: P }) {
  try {
    const segundos = await getAudioDurationInSeconds(staticFile("narracao.wav"));
    const res = await fetch(staticFile("captions.json"));
    const captions: Caption[] = res.ok ? await res.json() : [];
    return {
      durationInFrames: Math.ceil((segundos + 1) * FPS),
      props: { ...props, captions, hasAudio: true },
    };
  } catch {
    return { props }; // sem narração ainda: 8s só com animação
  }
}
