// Capítulo 9 (Independência ou morte?) e Epílogo (Independente para quem?).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w, wf } from "./tempo";
import {
  Cena, useG, chave, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H,
  Palco, viagem, Sepia, FundoEscuro, MapaBR, pinta, PinoL, NomeL, Rota, px, P, Cap, Sobre, L, mistura, Barras, Digitado, boca2,
} from "./base";
import { Oceano, Nau, Mata, Ipiranga, Salao, Museu, RioColonial, Lisboa, BandeiraImperio, Cranio, Pergaminho, Ceu, Nuvens, Igreja, Aldeia, PraiaBahia, rnd } from "./cenarios";
import { Documento, Multidao } from "../urss/cenarios";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));

/** Cavalo ou mula de perfil (olhando para a direita). Origem no chão, entre as patas. */
export const Montaria: React.FC<{ x: number; y: number; s?: number; t: number; anda?: boolean; mula?: boolean; cor?: string; empina?: number; virado?: boolean }> = ({ x, y, s = 1, t, anda = true, mula = false, cor, empina = 0, virado = false }) => {
  const c = cor ?? (mula ? "#7a6a5a" : "#5a3a22"), p = anda ? t * 7 : 0;
  const perna = (px0: number, f: number) => <path d={`M${px0} -150 L${px0 + Math.sin(p + f) * 22} -60 L${px0 + Math.sin(p + f) * 16} 0`} stroke={c} strokeWidth="20" strokeLinecap="round" fill="none" />;
  return (
    <g transform={`translate(${x} ${y}) scale(${(virado ? -1 : 1) * s} ${s}) rotate(${-empina * 28} -120 -10)`}>
      <ellipse cx="0" cy="6" rx="150" ry="12" fill="#00000022" />
      {perna(-110, 0)}{perna(90, Math.PI)}
      <ellipse cx="0" cy="-180" rx="150" ry="62" fill={c} />
      <path d={`M110 -210 Q150 -${mula ? 270 : 300} 190 -${mula ? 280 : 320} L230 -${mula ? 250 : 280} Q200 -240 160 -170Z`} fill={c} />
      <path d={`M190 -${mula ? 280 : 320} Q250 -${mula ? 270 : 300} 260 -${mula ? 240 : 270} L236 -${mula ? 232 : 262}Z`} fill={c} />
      <path d={mula ? "M186 -282 L176 -350 L196 -290Z M198 -282 L204 -348 L210 -286Z" : "M188 -320 L184 -348 L198 -324Z"} fill={c} />
      <circle cx="214" cy={mula ? -268 : -302} r="5" fill="#111" />
      {!mula && <path d="M110 -220 Q140 -300 186 -326 Q150 -270 130 -200Z" fill="#2a1a10" />}
      <path d={`M-150 -190 Q-200 -${mula ? 140 : 120} -${mula ? 170 : 190} -${mula ? 90 : 60}`} stroke={mula ? "#5a4a3a" : "#2a1a10"} strokeWidth={mula ? 8 : 18} fill="none" strokeLinecap="round" />
      {perna(-80, Math.PI)}{perna(120, 0)}
      <path d="M-50 -236 Q0 -260 50 -236 L44 -200 L-44 -200Z" fill="#6a2a20" />
    </g>
  );
};

// ───────────── CAPÍTULO 9: Independência ou morte? ─────────────
export const K1Cap9: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="NOVE" titulo="Independência ou morte?" fundo={<Ipiranga t={g} />} />; };
export const K2Pedro: Cena = ({ de, dur }) => {
  const g = useG(de), leo = w("ao lado dele esta a mulher");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [760, 600, 1.3], [960, 620, 1.1])}>
        <Salao t={g} trono={false} />
        <P id="pedro" x={700} y={1040} s={1.05} piscar={pisca(g)} respira={g * 0.3} />
        <g opacity={entre(g, leo, leo + 0.8)}><P id="leopoldina" x={1180} y={1040} s={1} virado piscar={pisca(g, 2)} objBR={undefined} /></g>
      </Palco>
      <Rotulo t={g} em={w("o filho que fica")} ate={leo} nome="Dom Pedro" sub="Vinte e poucos anos · impulsivo · popular" />
      <Rotulo t={g} em={leo} ate={de + dur + 1} nome="Leopoldina" sub="Da casa de Habsburgo, da Áustria" lado="dir" />
      <ListaG g={g} itens={[[w("e culta"), "Culta"], [w("fala varias linguas"), "Fala várias línguas"], [w("e estuda plantas"), "Estuda plantas e minerais"]]} ate={de + dur + 1} x={110} y={140} tam={46} />
    </AbsoluteFill>
  );
};
export const K3Cortes: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1], [960, 540, 1.1])}><Pergaminho escuro /><Documento x={300} y={140} titulo="Cortes de Lisboa" t={g - de} linhas={8} larg={520} alt={620} rot={-3} carimbo={g > w("fazer dom pedro voltar") ? "VOLTE" : undefined} /></Palco>
      <Conceito t={g} em={w("as cortes")} ate={de + dur + 1} rotulo="EM LISBOA" titulo="As Cortes" texto="O parlamento português" lado="dir" />
      <ListaG g={g} itens={[[w("tirar poder do rio"), "Tirar poder do Rio"], [w("devolver o comando"), "Devolver o comando a Lisboa"], [w("fazer dom pedro voltar"), "Dom Pedro de volta à Europa"]]} ate={de + dur + 1} x={1080} y={520} tam={44} />
    </AbsoluteFill>
  );
};
export const K4Fico: Cena = ({ de, dur }) => {
  const g = useG(de), fica = w("e responde que fica"), bon = w("jose bonifacio");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1.05], [960, 600, 1.2])}>
        <Ceu id="fico" hora="dia" /><rect x="-200" y="200" width={W + 400} height="560" fill="#efe4cc" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={80 + i * 270} y="300" width="90" height="170" fill="#3a5a7a" />)}
        <rect x="760" y="560" width="400" height="30" fill="#8a6a4a" />
        <P id="pedro" x={900} y={590} s={0.5} gesto={g > fica ? 0.8 : 0.2} piscar={pisca(g)} />
        <g opacity={entre(g, bon, bon + 0.6)}><P id="bonifacio" x={1040} y={590} s={0.48} piscar={pisca(g, 2)} /></g>
        <rect x="-200" y="760" width={W + 400} height="500" fill="#a89a80" />
        <Multidao t={g} y={800} n={34} agita={g > fica ? 1 : 0.2} escala={1.6} />
      </Palco>
      <Data t={g} em={de + 0.3} ate={fica} linha1="9 de janeiro de 1822" linha2="Milhares de assinaturas" />
      <Grande g={g} em={fica + 0.3} ate={bon} texto="“FICO”" sub="O Dia do Fico" y={120} tam={110} />
      <Rotulo t={g} em={bon} ate={de + dur + 1} nome="José Bonifácio" sub="Patriarca da Independência" />
    </AbsoluteFill>
  );
};
export const K5Viagem: Cena = ({ de, dur }) => {
  const g = useG(de), deixa = w("deixa leopoldina no rio");
  return (
    <AbsoluteFill>
      <MapaBR lon={-45} lat={-23.2} z={14} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <PinoL z={zz} g={g} l="rio" em={de + 0.3} nome="Rio de Janeiro" />
        <PinoL z={zz} g={g} l="saoPaulo" em={de + 1.6} nome="São Paulo" lado={-1} />
        <Rota pontos={[L("rio"), [-45, -23], L("saoPaulo")]} z={zz} k={entre(g, de + 0.6, de + 3)} cor={VERMELHO} larg={8} seta />
      </>} />
      <Data t={g} em={de + 0.2} ate={de + dur + 1} linha1="Agosto de 1822" linha2="Dom Pedro viaja para São Paulo" />
      <Rotulo t={g} em={deixa} ate={de + dur + 1} nome="Leopoldina governa" sub="No lugar dele, no Rio" />
    </AbsoluteFill>
  );
};
export const K6Conselho: Cena = ({ de, dur }) => {
  const g = useG(de), ass = w("leopoldina assina a decisao");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 680, 1.35])}>
        <Salao t={g} trono={false} />
        <rect x="560" y="800" width="800" height="30" fill="#6a4a2a" />
        <P id="leopoldina" x={960} y={1040} s={0.95} piscar={pisca(g)} gesto={g > ass ? 0.35 + 0.05 * Math.sin(g * 9) : 0.15} />
        <P id="bonifacio" x={660} y={1040} s={0.95} piscar={pisca(g, 2)} gesto={0.3 * Math.max(0, Math.sin(g * 1.3))} />
        {[0, 1].map((i) => <P key={i} id="inconfidente" x={1260 + i * 200} y={1040} s={0.9} virado piscar={pisca(g, 3 + i)} cabelo="#8a847c" />)}
      </Palco>
      <Data t={g} em={w("e no dia dois de setembro")} ate={de + dur + 1} linha1="2 de setembro de 1822" linha2="Conselho de ministros · Rio" />
      <Frase t={g} em={w("decidem que nao da mais")} ate={ass} texto="Não dá mais para esperar." tam={56} />
      <Rotulo t={g} em={ass} ate={de + dur + 1} nome="Leopoldina assina" sub="E manda cartas: rompa com Portugal" lado="dir" />
    </AbsoluteFill>
  );
};
export const K7Mensageiro: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.15])}>
        <Ipiranga t={g} hora="dia" />
        <g transform={`translate(${-300 + ((g - de) * 260) % 2400} 0)`}><Montaria x={0} y={880} s={0.8} t={g * 1.4} /><P id="guarda" x={0} y={700} s={0.62} chapeuBR="bicorne" objBR="carta" gesto={0.2} /></g>
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="O mensageiro" sub="Dias de estrada até encontrar Dom Pedro" />
    </AbsoluteFill>
  );
};
export const K8Mula: Cena = ({ de, dur }) => {
  const g = useG(de), bar = w("com dor de barriga"), mula = w("numa mula"), parou = g > bar + 1 && g < mula - 0.5;
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 700, 1.3])}>
        <Ipiranga t={g} />
        <g transform={`translate(${200 + (parou ? bar + 1 - de : g - de) * 40} 0)`}>
          <Montaria x={700} y={960} s={0.8} t={g} mula anda={!parou} />
          <g opacity={parou ? 0 : 1}><P id="pedroViagem" x={690} y={790} s={0.6} /></g>
        </g>
        {parou && <P id="pedroViagem" x={1300} y={1000} s={0.85} cabeca={10} bracoEsq={0.3} piscar={pisca(g)} />}
        {[0, 1].map((i) => <g key={i} transform={`translate(${-200 - i * 300 + (parou ? bar + 1 - de : g - de) * 40} 0)`}><Montaria x={700} y={980} s={0.7} t={g + i} anda={!parou} cor="#4a3424" /><P id="guarda" x={690} y={830} s={0.52} /></g>)}
      </Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="7 de setembro de 1822" linha2="À tarde · perto do riacho Ipiranga" />
      <Rotulo t={g} em={bar} ate={mula} nome="Com dor de barriga" sub="Segundo uma testemunha, parando no caminho" />
      <Rotulo t={g} em={mula} ate={de + dur + 1} nome="Numa mula" sub="Para subir a serra · não num cavalo de raça" />
    </AbsoluteFill>
  );
};
export const K9Grito: Cena = ({ de, dur }) => {
  const g = useG(de), laco = w("arranca do chapeu"), grito = w("independencia ou morte", w("a frase que ficou"));
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.3], [960, 600, 1.55])}>
        <Ipiranga t={g} />
        <P id="pedroViagem" x={960} y={1060} s={1.1} objBR={g < laco ? "carta" : undefined} gesto={g > grito ? 1 : g > laco ? 0.6 : 0.35} fala={boca2(g, g > grito && g < grito + 1.5)} piscar={pisca(g)} />
        {g > laco && <g transform={`translate(${1060 + (g - laco) * 80} ${520 + (g - laco) ** 2 * 120}) rotate(${(g - laco) * 200})`} opacity={1 - entre(g, laco + 2, laco + 3)}><circle r="16" fill="#2a4a9a" /><circle r="8" fill="#f4efe2" /></g>}
        <P id="guarda" x={560} y={1060} s={0.95} piscar={pisca(g, 2)} /><P id="guarda" x={1360} y={1060} s={0.95} virado piscar={pisca(g, 3)} />
      </Palco>
      <Rotulo t={g} em={laco} ate={grito} nome="O laço português" sub="Arrancado do chapéu" />
      <Grande g={g} em={grito} ate={de + dur + 1} texto="“Independência ou morte!”" y={120} tam={96} />
      <Frase t={g} em={w("as testemunhas nao concordam")} ate={grito} texto="As testemunhas não concordam nem nas palavras exatas." carimbo="RELATOS DIFERENTES" tam={46} />
    </AbsoluteFill>
  );
};
export const K10Quadro: Cena = ({ de, dur }) => {
  const g = useG(de), sim = w("a cena de verdade");
  const quadro = (
    <g>
      <Ipiranga t={g} quadro hora="dia" />
      <Montaria x={960} y={920} s={1.1} t={g} anda={false} empina={0.35} cor="#3a2a1a" />
      <P id="pedro" x={940} y={700} s={0.7} gesto={1} objBR="espada" />
      {[0, 1, 2, 3].map((i) => <g key={i}><Montaria x={300 + i * (i < 2 ? 160 : 0) + (i >= 2 ? 1300 + (i - 2) * 200 : 0)} y={960} s={0.75} t={g} anda={false} cor="#5a3a22" virado={i >= 2} /><P id="pedro" x={300 + i * (i < 2 ? 160 : 0) + (i >= 2 ? 1300 + (i - 2) * 200 : 0)} y={820} s={0.55} gesto={0.9} objBR="espada" suicas={false} chapeuBR="tricornio" /></g>)}
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#2a2018" }}>
      <Palco {...mov(g, de, dur, [960, 540, 0.82], [960, 540, 0.9])}>
        <rect x="-60" y="-60" width={W + 120} height={H + 120} fill="#b8902a" />
        <g opacity={1 - entre(g, sim, sim + 1)}>{quadro}</g>
        <g opacity={entre(g, sim, sim + 1)}><Ipiranga t={g} /><Montaria x={800} y={960} s={0.8} t={g} anda={false} mula /><P id="pedroViagem" x={1200} y={1000} s={0.85} cabeca={8} /></g>
      </Palco>
      <Rotulo t={g} em={w("foi pintado por pedro americo")} ate={sim} nome="Independência ou Morte!" sub="Pedro Américo · pintado em 1888, 66 anos depois" />
      <Carimbo g={g} em={sim} ate={de + dur + 1} texto="BEM MAIS SIMPLES" x={1180} y={180} tam={64} />
    </AbsoluteFill>
  );
};
export const K11Coroacao: Cena = ({ de, dur }) => {
  const g = useG(de), cor = w("em dezembro e coroado");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 600, 1.25])}><Salao t={g} /><P id="pedro" x={960} y={1040} s={1} chapeuBR={g > cor ? "coroa" : "bicorne"} capa={g > cor ? "#1e7a3a" : undefined} corForroCapa="#f0c430" piscar={pisca(g)} /></Palco>
      <Data t={g} em={de + 0.3} ate={cor} linha1="12 de outubro de 1822" linha2="Aclamado imperador" />
      <Data t={g} em={cor} ate={de + dur + 1} linha1="1º de dezembro de 1822" linha2="Dom Pedro I, imperador do Brasil" />
    </AbsoluteFill>
  );
};
export const K12Bandeira: Cena = ({ de, dur }) => {
  const g = useG(de), rep = w("a republica ia mudar");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Sobre><BandeiraImperio x={560} y={200} larg={800} t={g} k={entre(g, de + 0.2, de + 1)} brasao={g < rep + 0.5} />
        {g > rep + 0.5 && <g opacity={entre(g, rep + 0.5, rep + 1.3)}><circle cx="960" cy="480" r="140" fill="#2a3a8a" /><path d="M830 450 Q960 420 1090 480" stroke="#f4f0e6" strokeWidth="18" fill="none" /></g>}
      </Sobre>
      <Rotulo t={g} em={w("desenhada com a ajuda de debret")} ate={w("a explicacao mais repetida")} nome="Bandeira do Império" sub="Desenhada com a ajuda de Debret" />
      <ListaG g={g} itens={[[w("o verde era a cor"), "Verde: os Bragança, de Pedro"], [w("e o amarelo"), "Amarelo: os Habsburgo, de Leopoldina"]]} ate={rep} x={110} y={880} tam={40} />
      <Carimbo g={g} em={w("a explicacao mais repetida")} ate={rep} texto="A EXPLICAÇÃO MAIS REPETIDA" x={1220} y={140} tam={40} />
      <Frase t={g} em={rep} ate={de + dur + 1} texto="Mas o verde e o amarelo ficaram." tam={56} />
    </AbsoluteFill>
  );
};
export const K13Guerra: Cena = ({ de, dur }) => {
  const g = useG(de), joa = w("e a abadessa");
  return (
    <AbsoluteFill>
      {g < w("em salvador ainda") ? (
        <MapaBR lon={-44} lat={-7} z={3} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="belem" em={w("no para")} nome="Pará" />
          <PinoL z={zz} g={g} l="saoLuis" em={w("no maranhao")} nome="Maranhão" />
          <PinoL z={zz} g={g} l="oeiras" em={w("no piaui")} nome="Piauí" lado={-1} />
          <PinoL z={zz} g={g} l="salvador" em={w("principalmente na bahia")} nome="Bahia" />
        </>} />
      ) : (
        <Palco {...mov(g, w("em salvador ainda"), dur, [960, 600, 1.05], [960, 640, 1.2])}>
          <Ceu id="conv" hora="cinza" /><rect x="-200" y="900" width={W + 400} height="400" fill="#a89a80" />
          <Igreja x={960} y={900} s={1.2} />
          <P id="joana" x={960} y={1040} s={0.9} gesto={0.8} piscar={pisca(g)} />
          {[0, 1, 2].map((i) => <P key={i} id="soldadoPT" x={1380 + i * 180} y={1040} s={0.9} virado anda={g * 0.6 + i} />)}
        </Palco>
      )}
      <Frase t={g} em={de + 0.2} ate={w("no para")} texto="A independência não foi só um grito." tam={58} />
      <Data t={g} em={w("em salvador ainda")} ate={de + dur + 1} linha1="Fevereiro de 1822" linha2="Convento da Lapa · Salvador" />
      <Rotulo t={g} em={joa} ate={de + dur + 1} nome="Joana Angélica" sub="Abadessa, morta tentando impedir a entrada" />
    </AbsoluteFill>
  );
};
export const K14Quiteria: Cena = ({ de, dur }) => {
  const g = useG(de), sold = w("e se alista como soldado");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.15], [960, 600, 1.35])}>
        <Ceu id="qui" hora="tarde" /><Mata t={g} base={760} densa={0.6} /><rect x="-200" y="900" width={W + 400} height="400" fill="#8a7a4a" />
        <g opacity={1 - entre(g, sold - 0.4, sold + 0.4)}><P id="escravizada" x={960} y={1040} s={1} pele="#d9a47e" chapeuBR={undefined} penteado="coque" cabelo="#1a1412" saiaBR="#6a5a8a" /></g>
        <g opacity={entre(g, sold - 0.4, sold + 0.4)}><P id="quiteria" x={960} y={1040} s={1} piscar={pisca(g)} /></g>
      </Palco>
      <Rotulo t={g} em={w("maria quiteria")} ate={sold} nome="Maria Quitéria" sub="Interior da Bahia" />
      <ListaG g={g} itens={[[w("corta o cabelo"), "Corta o cabelo"], [w("veste roupas de homem"), "Veste roupas de homem"], [sold, "Se alista como soldado"]]} ate={w("vira a primeira mulher")} x={110} y={150} tam={48} />
      <Grande g={g} em={w("vira a primeira mulher")} ate={de + dur + 1} texto="A primeira mulher a combater num exército brasileiro" y={140} tam={58} />
    </AbsoluteFill>
  );
};
export const K15Julho: Cena = ({ de, dur }) => {
  const g = useG(de), jul = w("em dois de julho");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.15])}>
        <Oceano t={g} y={760}>{[0, 1, 2].map((i) => <Nau key={i} x={500 + i * 420 + (g > jul ? (g - jul) * 120 : 0)} y={800 + i * 20} s={0.5} t={g} cruz={false} bandeira={i === 0 ? "#1e7a3a" : "#f4f0e6"} />)}</Oceano>
        <g opacity={1 - entre(g, jul - 0.4, jul + 0.4)}><P id="cochrane" x={300} y={1080} s={1} piscar={pisca(g)} /></g>
      </Palco>
      <Rotulo t={g} em={w("lorde cochrane")} ate={jul} nome="Lorde Cochrane" sub="Almirante contratado para a marinha" />
      <Data t={g} em={jul} ate={de + dur + 1} linha1="2 de julho de 1823" linha2="Os portugueses deixam Salvador" />
      <Grande g={g} em={w("ate hoje na bahia")} ate={de + dur + 1} texto="Dois de Julho" sub="a grande data da independência na Bahia" y={700} tam={86} />
    </AbsoluteFill>
  );
};
export const K16Divida: Cena = ({ de, dur }) => {
  const g = useG(de), cond = w("mas com uma condicao"), emp = w("o brasil pega dinheiro emprestado");
  return (
    <AbsoluteFill>
      <MapaBR lon={-20} lat={20} z={0.9} filhos={(zz) => <>
        <Rota pontos={[L("rio"), [-25, 0], [-18, 30], L("lisboa")]} z={zz} k={entre(g, cond + 1, cond + 3)} cor="#f0c840" larg={12} seta />
        <Rota pontos={[L("londres"), [-20, 40], [-30, 5], L("rio")]} z={zz} k={entre(g, emp, emp + 2.5)} cor={VERMELHO} larg={8} tracejada seta />
        <PinoL z={zz} g={g} l="londres" em={w("emprestado na inglaterra") + 0.8} nome="Inglaterra" />
        <PinoL z={zz} g={g} l="lisboa" em={cond + 1} nome="Portugal" lado={-1} />
      </>} />
      <Data t={g} em={de + 0.3} ate={cond} linha1="1825" linha2="Portugal reconhece o Brasil" />
      <Numero t={g} em={w("dois milhoes de libras")} ate={de + dur + 1} valor={2000000} prefixo="£ " rotulo="pagos a Portugal" y={700} tam={110} />
    </AbsoluteFill>
  );
};

// ───────────── EPÍLOGO ─────────────
export const L1Epilogo: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="EPÍLOGO" titulo="Independente para quem?" fundo={<Ipiranga t={g} hora="tarde" />} />; };
export const L2Nasce: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <MapaBR lon={-52} lat={-14} z={2.2 + 0.2 * entre(g, de, de + dur)} cor={pinta(g, { BRA: ["#1e7a3a", de + 0.3] })} filhos={(zz) => <NomeL z={zz} g={g} lon={-52} lat={-10} em={de + 0.8} texto="Império do Brasil" tam={40} cor={PAPEL} />} />
      <Data t={g} em={de + 0.2} ate={de + dur + 1} linha1="1822" linha2="O Brasil nasce como país" />
    </AbsoluteFill>
  );
};
export const L3Imperio: Cena = ({ de, dur }) => {
  const g = useG(de), esc = w("e mais de um milhao");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 640, 1.2])}>
        <Salao t={g} /><P id="pedro" x={960} y={1000} s={0.85} chapeuBR="coroa" capa="#1e7a3a" corForroCapa="#f0c430" />
        <P id="senhor" x={560} y={1040} s={0.95} /><P id="senhor" x={1360} y={1040} s={0.95} virado cor="#3a3a3a" />
      </Palco>
      <Escuro k={0.45 * entre(g, esc - 0.5, esc + 0.5)} />
      <ListaG g={g} itens={[[w("e um imperio"), "Um império"], [w("governado pelo filho"), "Governado pelo filho do rei de Portugal"], [w("o poder continua"), "O poder com os mesmos senhores"]]} ate={esc} x={110} y={140} tam={44} />
      <Numero t={g} em={esc} ate={w("a escravidao ainda vai durar")} valor={1000000} prefixo="+ de " rotulo="pessoas continuam escravizadas" y={300} tam={110} />
      <Grande g={g} em={w("a escravidao ainda vai durar")} ate={de + dur + 1} texto="Mais 66 anos de escravidão" sub="até 1888" y={320} tam={84} />
    </AbsoluteFill>
  );
};
export const L4Esquecidos: Cena = ({ de, dur }) => {
  const g = useG(de), reb = w("e os rebeldes pobres");
  return (
    <AbsoluteFill>
      {g < reb ? (
        <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 660, 1.2])}><Ceu id="esq" hora="tarde" /><Mata t={g} base={760} /><rect x="-200" y="900" width={W + 400} height="400" fill="#8a6a40" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={1100 + i * 120} y={880} width="40" height="30" rx="8" fill="#6a4a2a" />)}
          <P id="tupinamba" x={600} y={1040} s={0.95} piscar={pisca(g)} /><P id="tupiMulher" x={800} y={1030} s={0.85} piscar={pisca(g, 2)} /></Palco>
      ) : (
        <Palco {...mov(g, reb, dur, [960, 640, 1.1], [960, 640, 1.2])}><FundoEscuroSVG />{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.6 - entre(g, reb + 1, reb + 4) * 0.45}><P id="alfaiate" x={480 + i * 320} y={1000} s={0.9} /></g>)}</Palco>
      )}
      <Rotulo t={g} em={de + 0.3} ate={reb} nome="Os povos indígenas" sub="Aqui havia mais de 10 mil anos · continuam perdendo terras" />
      <Frase t={g} em={reb} ate={de + dur + 1} texto="Os rebeldes pobres de Salvador, que pediram liberdade para todos: quase ninguém lembra." tam={46} />
    </AbsoluteFill>
  );
};
const FundoEscuroSVG: React.FC = () => <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#1a1612" />;
export const L5Farsa: Cena = ({ de, dur }) => {
  const g = useG(de), nao = w("farsa tambem nao") + 0.4, part = w("enquanto a america espanhola");
  const HISP = ["ARG", "CHL", "BOL", "PER", "ECU", "COL", "VEN", "PRY", "URY", "MEX", "GTM", "HND", "SLV", "NIC", "CRI", "PAN", "CUB"];
  const cores = ["#c8a03a", "#c87a5a", "#8aa060", "#b88ab0", "#6a9aa0", "#c8604a", "#a8a060"];
  return (
    <AbsoluteFill>
      <MapaBR lon={-62} lat={-12} z={1.4} cor={(c) => c === "BRA" ? mistura("#dccba6", "#1e7a3a", entre(g, part, part + 1)) : HISP.includes(c) ? mistura("#dccba6", cores[HISP.indexOf(c) % 7], entre(g, part + 0.3 + (HISP.indexOf(c) % 6) * 0.15, part + 1.2 + (HISP.indexOf(c) % 6) * 0.15)) : undefined} />
      <Carimbo g={g} em={de + 0.3} ate={nao} texto="UMA FARSA?" x={760} y={420} tam={84} />
      <Rotulo t={g} em={part} ate={w("criou um estado")} nome="Um território unido" sub="Enquanto a América espanhola se dividia" />
      <ListaG g={g} itens={[[w("criou um estado"), "Um Estado"], [w("uma capital"), "Uma capital"], [w("uma capital uma bandeira") + 0.6, "Uma bandeira"]]} ate={de + dur + 1} x={1320} y={600} tam={50} />
    </AbsoluteFill>
  );
};
export const L6Pergunta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.05 + 0.08 * entre(g, de, de + dur)}><Ipiranga t={g} hora="tarde" /></Palco>
      <Escuro k={0.55} />
      <Frase t={g} em={w("mas a pergunta sobre para quem")} ate={de + dur + 1} texto="Para quem é este país? A pergunta ia continuar aberta." centro tam={66} />
    </AbsoluteFill>
  );
};
export const L7Escombros: Cena = ({ de, dur }) => {
  const g = useG(de), ach = w("encontraram os pedacos");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 760, 1.5])}>
        <Museu t={g} hora="cinza" ruina={1} />
        <rect x="-200" y="860" width={W + 400} height="400" fill="#4a4440" />
        {Array.from({ length: 26 }, (_, i) => <rect key={i} x={rnd(i) * 1900} y={880 + rnd(i + 4) * 180} width={30 + rnd(i + 8) * 60} height={14 + rnd(i + 9) * 20} fill="#2a2420" transform={`rotate(${rnd(i + 2) * 40 - 20})`} />)}
        <P id="pesquisadora" x={760} y={1040} s={0.8} cabeca={14} gesto={g > ach ? 0.5 : 0.2} />
        <P id="bombeiro" x={1200} y={1040} s={0.8} virado />
        <g opacity={entre(g, ach, ach + 1)}><Cranio x={960} y={1000} s={0.4} quebrado={0.5} /></g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={ach} linha1="Outubro de 2018" linha2="Escombros do Museu Nacional" />
      <Numero t={g} em={w("cerca de oitenta por cento")} ate={de + dur + 1} valor={80} sufixo="%" prefixo="~" rotulo="do crânio de Luzia recuperado" y={160} tam={120} />
    </AbsoluteFill>
  );
};
export const L8Sobreviveu: Cena = ({ de, dur }) => {
  const g = useG(de), sob = w("sobreviveu");
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 560, 1], [960, 560, 1.15])}>
        <g opacity={1 - entre(g, w("mas a mulher"), w("mas a mulher") + 1.2)}><Museu t={g} hora="cinza" ruina={1} /></g>
        <g opacity={entre(g, w("mas a mulher"), w("mas a mulher") + 1.2)}><Ceu id="luz" hora="aurora" /><Mata t={g} base={760} /><rect x="-200" y="940" width={W + 400} height="400" fill="#8a7a4a" /><P id="luzia" x={960} y={1040} s={1.05} piscar={pisca(g)} respira={g * 0.3} /></g>
      </Palco>
      <Grande g={g} em={sob} ate={de + dur + 1} texto="…sobreviveu." y={140} tam={110} />
    </AbsoluteFill>
  );
};
export const L9Parte2: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="Parte 2" sub="no próximo vídeo" y={120} tam={100} />
      <ListaG g={g} itens={[[w("o imperio um imperador"), "O Império"], [w("um imperador menino"), "Um imperador menino"], [w("a guerra mais sangrenta"), "A guerra mais sangrenta da América do Sul"], [w("sul o fim da escravidao") + 0.3, "O fim da escravidão"], [w("e o golpe"), "O golpe que derrubou a monarquia"]]} ate={de + dur + 1} x={460} y={420} tam={52} />
    </AbsoluteFill>
  );
};
export const L10Comenta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1.05 + 0.06 * entre(g, de, de + dur)}><PraiaBahia t={g} naus={3} /></Palco>
      <Escuro k={0.55} />
      <Frase t={g} em={de + 0.3} ate={de + dur + 1} texto="Qual parte dessa história a sua escola não contou?" fonte="Conta nos comentários" centro tam={66} />
    </AbsoluteFill>
  );
};
export const L11Inscreva: Cena = ({ de, dur }) => {
  const g = useG(de), k = entre(g, w("se inscreve no canal"), w("se inscreve no canal") + 0.6);
  return (
    <AbsoluteFill style={{ background: "#0e0c0a" }}>
      <FundoEscuro g={g} />
      <div style={{ position: "absolute", top: 380, width: W, textAlign: "center", fontFamily: SERIF }}>
        <div style={{ fontSize: 44, letterSpacing: 14, color: DOURADO, fontWeight: 700 }}>ECOS DA HISTÓRIA</div>
        <div style={{ fontSize: 90, fontWeight: 700, color: PAPEL, marginTop: 10 }}>História do começo ao fim</div>
        <div style={{ display: "inline-block", marginTop: 40, padding: "18px 60px", borderRadius: 12, background: VERMELHO, color: "#fff", fontSize: 50, fontWeight: 700, letterSpacing: 4, opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>INSCREVA-SE</div>
        <div style={{ fontSize: 36, color: "#e6d2a8", marginTop: 26, opacity: entre(g, w("para nao perder"), w("para nao perder") + 0.6) }}>para não perder a Parte 2</div>
      </div>
    </AbsoluteFill>
  );
};
