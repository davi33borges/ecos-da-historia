// Capítulo 5 (O fim da escravidão) e Capítulo 6 (A República de uma manhã).
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, pisca, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, TINTA, VERMELHO, entre, W,
  Palco, viagem, Sepia, MapaBR, pinta, PinoL, NomeL, Rota, P, Cap, Riscados, Cartaz, L, Digitado,
} from "./base";
import { Cafezal, Terreiro, Rua, Morro, Salao, Pergaminho, Mar, Ceu, Nuvens, Paco, CaisNoite, QuartoHotel, BandeiraRep, BandeiraImperio, NavioImigrantes, Predio } from "./cenarios";
import { Documento, Multidao } from "../urss/cenarios";
import { Montaria } from "../brasil1/cenasD";

const mov = (g: number, de: number, dur: number, a: number[], b: number[]) => viagem(a, b, entre(g, de, de + dur));

// ───────────── CAPÍTULO 5: O fim da escravidão ─────────────
export const F1Cap5: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="CINCO" titulo="O fim da escravidão" fundo={<Terreiro t={g} />} />; };
export const F2Devagar: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.0], [960, 660, 1.1])}><Terreiro t={g} hora="tarde" />{[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "escravizada" : "escravizado"} x={500 + i * 440} y={1040} s={0.9} gesto={0.4 + 0.2 * Math.sin(g + i)} cabeca={8} piscar={pisca(g, i)} />)}</Palco>
      <Grande g={g} em={de + 0.3} ate={w("tao devagar que parecia", de - 2)} texto="Não veio de uma vez." y={170} tam={84} />
      <Frase t={g} em={w("tao devagar que parecia", de - 2)} ate={de + dur + 1} texto="Tão devagar que parecia de propósito." tam={56} />
    </AbsoluteFill>
  );
};
export const F3Ventre: Cena = ({ de, dur }) => {
  const g = useG(de), mas = w("mas o senhor podia ficar com a crianca", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.2])}><Terreiro t={g} /><P id="libertaMae" x={820} y={1040} s={1.05} piscar={pisca(g)} cabeca={-6} /><P id="gamaMenino" x={1080} y={1040} s={0.72} altura={0.75} piscar={pisca(g, 2)} /><g opacity={entre(g, mas, mas + 0.6)}><P id="fazendeiro" x={1500} y={1040} s={1} virado charuto /></g></Palco>
      <Data t={g} em={de + 0.3} ate={mas} linha1="1871" linha2="Lei do Ventre Livre" />
      <Frase t={g} em={w("os filhos de mulheres escravizadas", de - 2)} ate={mas} texto="Os filhos de mulheres escravizadas nascem livres." tam={50} />
      <Grande g={g} em={mas} ate={de + dur + 1} texto="Trabalho até os 21 anos" sub="O senhor podia ficar com a criança" y={160} tam={72} />
    </AbsoluteFill>
  );
};
export const F4Sexagenarios: Cena = ({ de, dur }) => {
  const g = useG(de), pouc = w("pouquissimas pessoas escravizadas", de - 2), ind = w("e mesmo essas ainda tinham", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 660, 1.25])}><Terreiro t={g} hora="tarde" /><P id="idoso" x={960} y={1040} s={1.05} piscar={pisca(g)} cabeca={10} /></Palco>
      <Data t={g} em={de + 0.3} ate={pouc} linha1="1885" linha2="Lei dos Sexagenários" />
      <Frase t={g} em={w("liberta quem tem mais de sessenta", de - 2)} ate={pouc} texto="Liberta quem tem mais de 60 anos." tam={54} />
      <Grande g={g} em={pouc} ate={ind} texto="Quase ninguém chegava lá." y={160} tam={78} />
      <Frase t={g} em={ind} ate={de + dur + 1} texto="E ainda trabalhavam mais alguns anos, como “indenização”." tam={48} />
    </AbsoluteFill>
  );
};
export const F5Depressa: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.0], [1100, 640, 1.1])}><Rua t={g} ano={1880} />{[0, 1, 2, 3].map((i) => <P key={i} id={(["luizGama", "patrocinio", "reboucas", "nabuco"] as const)[i]} x={360 + i * 380} y={1040} s={0.95} anda={g * 0.9 + i} />)}</Palco>
      <Frase t={g} em={de + 0.3} ate={de + dur + 1} texto="Outros brasileiros andavam depressa." tam={56} />
    </AbsoluteFill>
  );
};
export const F6Gama: Cena = ({ de, dur }) => {
  const g = useG(de), vend = w("aos dez anos foi vendido", de - 2), sp = w("foi levado para sao paulo", de - 2);
  return (
    <AbsoluteFill>
      {g < vend ? (
        <MapaBR lon={-42} lat={-17} z={4.5} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="salvador" em={w("luiz gama nasceu livre", de - 2)} nome="Salvador" sub="Nasce livre, 1830" />
        </>} />
      ) : g < sp ? (
        <Palco {...mov(g, vend, sp - vend, [960, 640, 1.15], [960, 660, 1.25])}><CaisNoite t={g} /><P id="gamaMenino" x={900} y={1040} s={0.9} altura={0.8} piscar={pisca(g)} cabeca={12} /><P id="fazendeiro" x={1250} y={1040} s={1} virado /></Palco>
      ) : (
        <MapaBR lon={-42} lat={-19} z={4.5} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="salvador" em={de} nome="Salvador" />
          <PinoL z={zz} g={g} l="saoPaulo" em={sp + 1} nome="São Paulo" lado={-1} />
          <Rota pontos={[L("salvador"), [-38.5, -18], [-43, -23.5], L("saoPaulo")]} z={zz} k={entre(g, sp, sp + 2)} cor={VERMELHO} larg={7} tracejada seta />
        </>} />
      )}
      <Rotulo t={g} em={de + 0.5} ate={vend} nome="Luiz Gama" sub="Filho de uma africana liberta" lado="dir" />
      <Frase t={g} em={vend} ate={sp} texto="Aos dez anos, vendido como escravo pelo próprio pai." tam={50} />
    </AbsoluteFill>
  );
};
export const F7GamaAdv: Cena = ({ de, dur }) => {
  const g = useG(de), adv = w("e virou advogado", de - 2), cent = w("usando as proprias leis", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.1], [960, 640, 1.2])}>
        <Salao t={g} trono={false} cor="#d8c8a8" />
        <P id="luizGama" x={820} y={1050} s={1.1} piscar={pisca(g)} gesto={g > adv ? 0.6 + 0.2 * Math.sin(g * 3) : 0.2} objBR={g > adv ? undefined : "carta"} />
        <g opacity={entre(g, cent, cent + 1)}>{[0, 1, 2, 3].map((i) => <P key={i} id={i % 2 ? "libertaMae" : "liberto"} x={1240 + i * 150} y={1050} s={0.8} virado piscar={pisca(g, i)} />)}</g>
      </Palco>
      <ListaG g={g} itens={[[de + 0.2, "Aprende a ler já adolescente"], [w("conseguiu provar", de - 2), "Prova que nasceu livre"], [adv, "Vira advogado, sem diploma"]]} ate={cent} x={110} y={160} tam={44} claro={false} />
      <Numero t={g} em={cent} ate={de + dur + 1} valor={500} prefixo="+" sufixo="" rotulo="pessoas libertadas nos tribunais (estimativa)" x={1360} y={300} tam={120} />
    </AbsoluteFill>
  );
};
export const F8Outros: Cena = ({ de, dur }) => {
  const g = useG(de), pat = w("jose do patrocinio", de - 2), nab = w("joaquim nabuco", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 640, 1.12])}>
        <Rua t={g} ano={1880} hora="tarde" />
        <P id="reboucas" x={520} y={1040} s={1} piscar={pisca(g)} />
        <g opacity={entre(g, pat, pat + 0.6)}><P id="patrocinio" x={960} y={1040} s={1} piscar={pisca(g, 1)} objBR="carta" /></g>
        <g opacity={entre(g, nab, nab + 0.6)}><P id="nabuco" x={1400} y={1040} s={1} piscar={pisca(g, 2)} gesto={0.6} /></g>
      </Palco>
      <Rotulo t={g} em={w("andre reboucas", de - 2)} ate={pat} nome="André Rebouças" sub="Engenheiro negro, amigo do imperador" />
      <Rotulo t={g} em={pat} ate={nab} nome="José do Patrocínio" sub="Jornalista, filho de uma mulher escravizada" />
      <Rotulo t={g} em={nab} ate={de + dur + 1} nome="Joaquim Nabuco" sub="Discursos no Parlamento" lado="dir" />
    </AbsoluteFill>
  );
};
export const F9Jangadeiros: Cena = ({ de, dur }) => {
  const g = useG(de), drag = w("o lider deles", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.2])}>
        <Ceu id="jan" hora="dia" /><Nuvens t={g} n={3} />
        <rect x="-200" y="620" width={W + 400} height="600" fill="#3a7a9a" /><Mar y={640} t={g} cor="#3a7a9a" />
        <path d="M-200 900 Q900 860 2120 920 L2120 1200 L-200 1200Z" fill="#e8d8a8" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${300 + i * 500} ${880 - i * 20})`}><path d="M-120 0 L120 0 L100 18 L-100 18Z" fill="#8a6a40" /><path d="M0 0 L0 -210 L110 -30Z" fill="#f2ead8" stroke="#a89a7a" strokeWidth="3" /></g>)}
        <P id="dragao" x={960} y={1080} s={1.05} piscar={pisca(g)} gesto={g > drag ? 0.6 : 0} />
        {[0, 1].map((i) => <P key={i} id="jangadeiro" x={600 + i * 760} y={1080} s={0.95} virado={i === 1} piscar={pisca(g, i + 1)} />)}
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={drag} nome="Jangadeiros de Fortaleza" sub="Recusam-se a levar escravizados aos navios" />
      <Rotulo t={g} em={drag} ate={de + dur + 1} nome="Dragão do Mar" sub="Francisco José do Nascimento" lado="dir" />
    </AbsoluteFill>
  );
};
export const F10Ceara: Cena = ({ de, dur }) => {
  const g = useG(de), q = w("quatro anos antes", de - 2);
  return (
    <AbsoluteFill>
      <MapaBR lon={-40} lat={-6} z={5} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
        <g opacity={entre(g, de + 0.5, de + 1.3)}><circle cx={px2(-39.5, -5.2)[0]} cy={px2(-39.5, -5.2)[1]} r={70 / zz * 4} fill="#4a8a4a" opacity="0.45" /></g>
        <PinoL z={zz} g={g} l="fortaleza" em={de + 0.3} nome="Fortaleza" />
        <NomeL z={zz} g={g} lon={-39.5} lat={-5.4} em={de + 0.8} texto="CEARÁ" tam={44} cor="#2a5a2a" />
      </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="25 de março de 1884" linha2="O Ceará liberta todos os escravizados" />
      <Grande g={g} em={q} ate={de + dur + 1} texto="Quatro anos antes do resto do país" y={170} tam={64} />
    </AbsoluteFill>
  );
};
import { px as px2 } from "./base";
export const F11Fugas: Cena = ({ de, dur }) => {
  const g = useG(de), jab = w("no morro do jabaquara", de - 2);
  return (
    <AbsoluteFill>
      {g < jab ? (
        <Palco {...mov(g, de, jab - de, [960, 640, 1.05], [1100, 640, 1.15])}><Cafezal t={g} hora="noite" fazenda />{Array.from({ length: 6 }, (_, i) => <P key={i} id={i % 2 ? "escravizada" : "escravizado"} x={200 + i * 220 + (g - de) * 60} y={1040} s={0.85} anda={g * 1.3 + i} />)}</Palco>
      ) : (
        <MapaBR lon={-46.5} lat={-23.6} z={22} cor={pinta(g, { BRA: ["#d6c08e", de] })} filhos={(zz) => <>
          <PinoL z={zz} g={g} l="saoPaulo" em={jab} nome="São Paulo" lado={-1} />
          <PinoL z={zz} g={g} l="jabaquara" em={jab + 0.4} nome="Quilombo do Jabaquara" sub="Santos" />
          <Rota pontos={[L("saoPaulo"), [-46.45, -23.8], L("jabaquara")]} z={zz} k={entre(g, jab, jab + 2)} cor="#2a6a3a" larg={7} tracejada seta />
        </>} />
      )}
      <Grande g={g} em={de + 0.3} ate={w("nos anos de mil oitocentos e oitenta", de - 2)} texto="As próprias pessoas escravizadas" y={160} tam={66} />
      <Conceito t={g} em={w("os caifazes", de - 2)} ate={jab} rotulo="São Paulo" titulo="Os caifazes" texto="Abolicionistas que ajudam escravizados a fugir" lado="dir" />
      <Numero t={g} em={w("forma se um quilombo", de - 2)} ate={de + dur + 1} valor={10} sufixo=" mil" prefixo="~" rotulo="pessoas no Jabaquara" x={1400} y={760} tam={100} />
    </AbsoluteFill>
  );
};
export const F12Recusa: Cena = ({ de, dur }) => {
  const g = useG(de), rec = w("se recusam", de - 2), sem = w("sem forca para segurar", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 660, 1.2])}>
        <Cafezal t={g} fazenda />
        <P id="fazendeiro" x={600} y={1040} s={1} gesto={0.7} piscar={pisca(g)} />
        {[0, 1, 2].map((i) => <P key={i} id="voluntario" x={1150 + i * 220} y={1040} s={0.95} virado quepe="#2a3a6a" cabeca={g > rec ? -8 : 0} gesto={g > rec ? 0 : 0.1} />)}
      </Palco>
      <Frase t={g} em={de + 0.3} ate={rec} texto="“Cacem os fugitivos.”" tam={60} />
      <Grande g={g} em={rec} ate={sem} texto="O exército se recusa." sub="Muitos eram veteranos do Paraguai" y={160} tam={80} />
      <Frase t={g} em={sem} ate={de + dur + 1} texto="A escravidão desmorona por dentro." tam={56} />
    </AbsoluteFill>
  );
};
export const F13Isabel: Cena = ({ de, dur }) => {
  const g = useG(de), ass = w("naquele domingo ela assina", de - 2), ext = w("a escravidao no brasil esta extinta", de - 2);
  return (
    <AbsoluteFill>
      {g < ext ? (
        <Palco {...mov(g, de, ext - de, [960, 620, 1.05], [900, 600, 1.25])}><Salao t={g} cor="#e8dcc0" /><P id="isabel" x={860} y={1050} s={1.1} piscar={pisca(g)} objBR={g > ass ? "carta" : undefined} gesto={g > ass ? 0.4 : 0} /><g opacity={g > ass ? 1 : 0}><Documento x={1120} y={420} titulo="Lei nº 3.353" t={g - ass} linhas={3} larg={420} alt={420} rot={3} /></g></Palco>
      ) : (
        <Palco z={1}><Pergaminho /><Documento x={640} y={140} titulo="Lei Áurea" t={10} linhas={2} larg={640} alt={760} rot={-1} carimbo="13 DE MAIO DE 1888" /></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={ext} linha1="13 de maio de 1888" linha2="O imperador doente, na Europa" />
      <Rotulo t={g} em={w("a princesa isabel", de - 2)} ate={ass} nome="Princesa Isabel" sub="Regente no lugar do pai" lado="dir" />
      <Frase t={g} em={w("uma lei de apenas dois artigos", de - 2)} ate={ext} texto="Uma lei de apenas dois artigos." tam={52} />
      <Digitado g={g} em={ext} ate={de + dur + 1} texto="“É declarada extinta desde a data desta lei a escravidão no Brasil.”" y={900} tam={40} />
    </AbsoluteFill>
  );
};
export const F14Festa: Cena = ({ de, dur }) => {
  const g = useG(de), fes = w("nas ruas do rio a festa", de - 2), ult = w("o brasil foi o ultimo pais", de - 2);
  return (
    <AbsoluteFill>
      {g < fes ? (
        <Palco z={1}><Pergaminho escuro /></Palco>
      ) : (
        <Palco {...mov(g, fes, de + dur - fes, [960, 640, 1.0], [960, 640, 1.15])}><Rua t={g} ano={1880} hora="tarde" /><Multidao t={g} y={1080} n={60} agita={1} escala={1.1} bandeiras={6} /></Palco>
      )}
      <Numero t={g} em={de + 0.3} ate={fes} valor={700} prefixo="~" sufixo=" mil" rotulo="pessoas ainda escravizadas em 1888" x={960} y={480} tam={150} />
      <Grande g={g} em={ult} ate={de + dur + 1} texto="O último país das Américas" sub="Depois de mais de três séculos" y={170} tam={76} />
    </AbsoluteFill>
  );
};
export const F15Depois: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={1 + 0.06 * entre(g, de, de + dur)}><Pergaminho escuro /></Palco>
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="E depois?" sub={g > w("a lei nao dizia mais nada", de - 2) ? "A lei não dizia mais nada." : undefined} y={420} tam={120} />
    </AbsoluteFill>
  );
};
export const F16Nada: Cena = ({ de, dur }) => {
  const g = useG(de), lem = w("lembra da lei de terras", de - 2), mui = w("muitos ficam nas mesmas fazendas", de - 2), cid = w("outros vao para as cidades", de - 2), imi = w("enquanto isso o governo paga", de - 2);
  return (
    <AbsoluteFill>
      {g < mui ? (
        <Palco z={1}><Pergaminho escuro /></Palco>
      ) : g < cid ? (
        <Palco {...mov(g, mui, cid - mui, [960, 640, 1.1], [960, 660, 1.2])}><Cafezal t={g} fazenda /><P id="liberto" x={900} y={1040} s={1} cabeca={10} gesto={0.4} /></Palco>
      ) : g < imi ? (
        <Palco {...mov(g, cid, imi - cid, [960, 640, 1.05], [960, 640, 1.15])}><Morro t={g} /><P id="libertaMae" x={960} y={1060} s={1} piscar={pisca(g)} /></Palco>
      ) : (
        <Palco {...mov(g, imi, de + dur - imi, [960, 640, 1.05], [960, 660, 1.15])}><NavioImigrantes t={g} nome="" /></Palco>
      )}
      <Riscados g={g} itens={[[de + 0.2, "Terra"], [w("nao houve escola", de - 2), "Escola"], [w("indenizacao", de - 2), "Indenização"], [w("nem plano nenhum", de - 2), "Plano"]]} ate={lem} x={720} y={300} tam={80} />
      <Frase t={g} em={lem} ate={mui} texto="Lembra da Lei de Terras? Sem dinheiro, sem onde plantar." tam={48} />
      <Rotulo t={g} em={mui} ate={cid} nome="Nas mesmas fazendas" sub="Trabalhando por quase nada" />
      <Rotulo t={g} em={cid} ate={imi} nome="Morros e cortiços" sub="Nas cidades" />
      <Rotulo t={g} em={imi} ate={de + dur + 1} nome="Viagem paga pelo governo" sub="Para imigrantes europeus" lado="dir" />
    </AbsoluteFill>
  );
};
export const F17Treze: Cena = ({ de, dur }) => {
  const g = useG(de), ape = w("ganharam ate um apelido", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 640, 1.2])}><Salao t={g} trono={false} cor="#d8c8a8" />{[0, 1, 2].map((i) => <P key={i} id={i === 1 ? "coronel" : "fazendeiro"} x={560 + i * 400} y={1040} s={1} gesto={0.6 + 0.2 * Math.sin(g * 2 + i)} piscar={pisca(g, i)} charuto={i === 0} />)}</Palco>
      <Frase t={g} em={de + 0.3} ate={ape} texto="Queriam indenização pelas pessoas que “perderam”." tam={48} />
      <Grande g={g} em={ape} ate={de + dur + 1} texto="Republicanos de 13 de maio" y={160} tam={74} />
    </AbsoluteFill>
  );
};
export const F18Conta: Cena = ({ de, dur }) => {
  const g = useG(de), conta = w("a conta chega", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 600, 1.2])}><Paco t={g} hora="noite" luzes={0.5} /></Palco>
      <Frase t={g} em={de + 0.3} ate={conta} texto="O Império tinha inimigos dos dois lados." tam={54} />
      <Grande g={g} em={conta} ate={de + dur + 1} texto="Um ano e meio depois…" y={160} tam={76} />
      <Escuro k={entre(g, conta, de + dur) * 0.4} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 6: A República de uma manhã ─────────────
export const G1Cap6: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SEIS" titulo="A República de uma manhã" fundo={<Paco t={g} hora="tarde" />} />; };
export const G2Sozinha: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.0], [960, 600, 1.1])}><Paco t={g} hora="tarde" luzes={0.2} /></Palco>
      <Grande g={g} em={de + 0.3} ate={w("os fazendeiros estao com raiva", de - 2)} texto="A monarquia está sozinha" sub="1889" y={160} tam={76} />
      <ListaG g={g} itens={[[w("os fazendeiros estao com raiva", de - 2), "Fazendeiros: raiva pela abolição"], [w("a igreja tinha brigado", de - 2), "Igreja: brigada com o imperador"], [w("os republicanos de sao paulo", de - 2), "Republicanos paulistas: mais poder"], [w("e o exercito se sente", de - 2), "Exército: desprezado"]]} ate={de + dur + 1} x={110} y={180} tam={46} claro={false} />
    </AbsoluteFill>
  );
};
export const G3Velho: Cena = ({ de, dur }) => {
  const g = useG(de), her = w("a herdeira e a princesa isabel", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 640, 1.2])}>
        <Salao t={g} cor="#d8ccb0" />
        <g opacity={1 - entre(g, her, her + 0.6)}><P id="pedro2Velho" x={960} y={1050} s={1.1} piscar={pisca(g)} cabeca={8} objeto="bengala" /></g>
        <g opacity={entre(g, her, her + 0.6)}><P id="isabel" x={820} y={1050} s={1.05} piscar={pisca(g)} /><P id="condeEu" x={1130} y={1050} s={1.05} piscar={pisca(g, 2)} /></g>
      </Palco>
      <Frase t={g} em={de + 0.3} ate={her} texto="Velho, doente. E o medo do próximo reinado." tam={52} />
      <Rotulo t={g} em={her} ate={de + dur + 1} nome="Isabel e o conde d'Eu" sub="Um francês que não era popular" lado="dir" />
    </AbsoluteFill>
  );
};
export const G4Conspira: Cena = ({ de, dur }) => {
  const g = useG(de), dep = w("e escolhem o militar mais respeitado", de - 2), prob = w("o problema e que deodoro", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 640, 1.2])}>
        <Salao t={g} trono={false} cor="#5a4a3a" />
        <g opacity={1 - entre(g, dep, dep + 0.6)}><P id="benjamin" x={960} y={1050} s={1.05} piscar={pisca(g)} gesto={0.5} />{[0, 1].map((i) => <P key={i} id="tenente" x={600 + i * 720} y={1060} s={0.95} virado={i === 1} />)}</g>
        <g opacity={entre(g, dep, dep + 0.6)}><P id="deodoro" x={960} y={1050} s={1.1} piscar={pisca(g)} /></g>
      </Palco>
      <Escuro k={0.3} />
      <Rotulo t={g} em={w("benjamin constant", de - 2)} ate={dep} nome="Benjamin Constant" sub="Professor da Escola Militar" />
      <Rotulo t={g} em={dep} ate={de + dur + 1} nome="Marechal Deodoro da Fonseca" sub="O militar mais respeitado do país" lado="dir" />
      <Grande g={g} em={prob} ate={de + dur + 1} texto="Deodoro era monarquista." sub="E amigo do imperador" y={160} tam={72} />
    </AbsoluteFill>
  );
};
export const G5Boato: Cena = ({ de, dur }) => {
  const g = useG(de), mad = w("na madrugada doente", de - 2);
  return (
    <AbsoluteFill>
      {g < mad ? (
        <Palco {...mov(g, de, mad - de, [960, 640, 1.05], [960, 640, 1.15])}><Rua t={g} hora="noite" ano={1880} />{[0, 1].map((i) => <P key={i} id="tenente" x={760 + i * 400} y={1050} s={1} virado={i === 1} gesto={0.4} cabeca={i ? -8 : 8} />)}</Palco>
      ) : (
        <Palco {...mov(g, mad, de + dur - mad, [960, 660, 1.15], [1100, 640, 1.05])}><Rua t={g} hora="noite" ano={1880} /><g transform={`translate(${entre(g, mad, de + dur) * 500} 0)`}><Montaria x={700} y={1060} s={1.05} t={g} cor="#5a4030" /><P id="deodoro" x={700} y={864} s={0.77} piscar={pisca(g)} cabeca={6} /></g></Palco>
      )}
      <Data t={g} em={de + 0.3} ate={mad} linha1="14 de novembro de 1889" linha2="Um boato: Deodoro seria preso" />
      <Frase t={g} em={mad} ate={de + dur + 1} texto="Doente, com falta de ar, monta a cavalo até o quartel-general." tam={46} />
    </AbsoluteFill>
  );
};
export const G6Manha: Cena = ({ de, dur }) => {
  const g = useG(de), duv = w("e pelo que contam os relatos", de - 2), tarde = w("mas a tarde outros republicanos", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 620, 1.05], [960, 640, 1.2])}>
        <Paco t={g} hora={g < tarde ? "dia" : "tarde"} luzes={0} tropa={1} />
        <g opacity={g < tarde ? 1 : 0}><BandeiraImperio x={1500} y={430} larg={220} t={g} /></g>
        <g opacity={entre(g, tarde + 1, tarde + 2)}><BandeiraRep x={1500} y={430} larg={220} t={g} /></g>
      </Palco>
      <Data t={g} em={de + 0.3} ate={duv} linha1="15 de novembro de 1889" linha2="Deodoro derruba o gabinete de ministros" />
      <Frase t={g} em={duv} ate={tarde} texto="Acabar com a monarquia, ou só trocar o governo?" tam={52} />
      <Grande g={g} em={tarde} ate={de + dur + 1} texto="República proclamada" sub="À tarde, na Câmara do Rio" y={150} tam={76} />
    </AbsoluteFill>
  );
};
export const G7Bestializado: Cena = ({ de, dur }) => {
  const g = useG(de), des = w("muita gente achou que era um desfile", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.05], [960, 660, 1.15])}><Rua t={g} ano={1880} /><Multidao t={g} y={1090} n={46} agita={0.1} escala={1.05} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={des} nome="Aristides Lobo" sub="Jornalista republicano" />
      <Digitado g={g} em={w("escreveu que o povo", de - 2)} ate={de + dur + 1} texto="“O povo assistiu àquilo bestializado.”" y={180} tam={54} />
      <Frase t={g} em={des} ate={de + dur + 1} texto="Muita gente achou que era um desfile militar." tam={50} />
    </AbsoluteFill>
  );
};
export const G8Exilio: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 640, 1.1], [960, 620, 1.0])}><CaisNoite t={g} partida={entre(g, de + 1, de + dur)} /></Palco>
      <Sepia k={0.5} />
      <Frase t={g} em={de + 0.3} ate={de + dur + 1} texto="A madrugada do começo deste vídeo." tam={56} />
    </AbsoluteFill>
  );
};
export const G9Paris: Cena = ({ de, dur }) => {
  const g = useG(de), cai = w("segundo os relatos no caixao", de - 2);
  return (
    <AbsoluteFill>
      <Palco {...mov(g, de, dur, [960, 600, 1.05], [960, 620, 1.2])}><QuartoHotel t={g} /><g opacity={1 - entre(g, cai, cai + 1)}><P id="pedro2Velho" x={900} y={1050} s={1.05} piscar={pisca(g)} cabeca={10} objeto="bengala" /></g></Palco>
      <Data t={g} em={de + 0.3} ate={cai} linha1="Paris, 5 de dezembro de 1891" linha2="Morre num quarto de hotel" />
      <Frase t={g} em={cai} ate={de + dur + 1} texto="No caixão, um travesseiro cheio de terra do Brasil." tam={50} />
      <Escuro k={entre(g, cai, de + dur) * 0.3} />
    </AbsoluteFill>
  );
};
