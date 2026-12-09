// Capítulo 6 (Vinte anos), 7 (Onze dias de agosto), 8 (Um decreto de cada vez) e epílogo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { w } from "./tempo";
import {
  Cena, useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, NomeMapa, Linha, mistura,
  SERIF, PAPEL, TINTA, VERMELHO, DOURADO, entre, W, H, AF, MUNDO, LUGAR, AFG_VERDE, TALIBA, SOV, MapaAf, P, F, boca, Palco, foco, viagem, Sepia, FundoEscuro, Ficha,
  Radio, Proibido, Icone,
} from "./base";
import { Cap, PinoL, pinta, Meninas } from "./cenasA";
import { Cabul, Aldeia, Palacio, EscolaFora, SalaAula, Montes, CeuAf, Acampamento, Madraca, Aeroporto, AviaoCarga, Salao, Estudio, Mesquita, Carro } from "./cenarios";
import { Documento, Multidao, Helicoptero, Mesa, TV, Tanque } from "../urss/cenarios";
import { Retrato, Hospital } from "../urss/objetos";
import { ONU } from "../urss/objetos2";
import { Congresso } from "../urss/objetos3";
import { ELENCO_AFEG } from "./elenco";

const L = (id: string) => LUGAR[id];
const lento = (g: number, de: number, dur: number, a = 1.03, b = 1.1) => a + (b - a) * entre(g, de, de + dur);
const V = (id: string) => ELENCO_AFEG[id].visual;

// ───────────── CAPÍTULO 6: Vinte anos ─────────────
export const G1Cap6: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SEIS" titulo="Vinte anos" fundo={<Cabul t={g} epoca={2021} />} />; };

export const G2Karzai: Cena = ({ de, dur }) => {
  const g = useG(de), kar = w("liderado por hamid karzai"), trop = w("dezenas de paises mandam");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 580, 1.3], entre(g, kar, kar + 2))}>
        <Palacio t={g} />
        <P id="karzai" x={960} y={1040} s={1.15} piscar={pisca(g)} respira={g * 0.3} />
        {g > trop - 0.5 && [0, 1, 2].map((i) => <P key={i} id="soldadoEUA" x={-200 + i * 160 + 600 * entre(g, trop, trop + 3)} y={1030} s={0.8} anda={g * 0.8 + i * 0.4} />)}
      </Palco>
      <Data t={g} em={w("em dezembro de dois mil e um")} ate={kar} linha1="Dezembro de 2001" linha2="Conferência de Bonn, Alemanha" />
      <Rotulo t={g} em={kar} ate={trop} nome="Hamid Karzai" sub="Governo provisório · presidente, 2001–2014" />
      <Rotulo t={g} em={trop} ate={de + dur + 1} nome="Tropas, dinheiro e conselheiros" sub="De dezenas de países" lado="dir" />
    </AbsoluteFill>
  );
};

/** Barras simples (valores de 0 a 1). */
const Barras: React.FC<{ g: number; itens: [string, number, number, string][]; x?: number; base?: number; alt?: number }> = ({ g, itens, x = 1100, base = 880, alt = 560 }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {itens.map(([rot, v, em, val], i) => { const k = entre(g, em, em + 1.2), h = Math.max(6, alt * v * k); return (
      <g key={i} opacity={entre(g, em - 0.3, em)}>
        <rect x={x + i * 330} y={base - h} width={220} height={h} fill={i ? AFG_VERDE : "#9a8a7a"} />
        <text x={x + i * 330 + 110} y={base + 56} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="48" fill={PAPEL}>{rot}</text>
        <text x={x + i * 330 + 110} y={base - h - 20} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="46" fill={DOURADO} opacity={k}>{val}</text>
      </g>); })}
  </svg>
);

export const G3Escola: Cena = ({ de, dur }) => {
  const g = useG(de), graf = w("em dois mil e um quase nenhuma");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [640, 620, 1.2], entre(g, graf - 0.5, graf + 1))}>
        <EscolaFora t={g} placa="ESCOLA" />
        <Meninas g={g - de} n={6} x0={200} vel={50} esp={170} y={1000} s={0.62} />
      </Palco>
      <Escuro k={0.8 * entre(g, graf - 0.4, graf + 0.4)} />
      <Barras g={g} itens={[["2001", 0.02, graf, "quase zero"], ["2016", 0.85, w("quinze anos depois"), "milhões"]]} />
      <Rotulo t={g} em={graf} ate={de + dur + 1} nome="Meninas na escola" sub="Matrículas, 2001 × 2016" />
    </AbsoluteFill>
  );
};

export const G4Tendas: Cena = ({ de, dur }) => {
  const g = useG(de), uni = w("nas universidades o numero");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <CeuAf id="g4" hora="dia" /><Montes t={g} base={760} />
        <path d="M300 960 L960 560 L1620 960Z" fill="#e8e0cc" /><path d="M960 560 L960 960" stroke="#c8bca4" strokeWidth="6" />
        <rect x="820" y="700" width="280" height="160" fill="#2e3a34" />
        {Array.from({ length: 6 }, (_, i) => <F key={i} f="menina1920" cor="#1e1e22" veu="#f4f2ec" x={480 + i * 190} y={1040} s={0.7} piscar={pisca(g, i)} />)}
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={uni} nome="Escolas reconstruídas" sub="Em tendas, debaixo de árvores" />
      <Escuro k={0.6 * entre(g, uni - 0.3, uni + 0.4)} />
      <Grande g={g} em={uni} ate={de + dur + 1} texto="× 20" sub="mulheres nas universidades" y={340} tam={180} />
    </AbsoluteFill>
  );
};

/** Hemiciclo de 250 cadeiras, com `n` destacadas. */
const Hemiciclo: React.FC<{ g: number; em: number; n: number }> = ({ g, em, n }) => {
  const filas = [34, 40, 46, 52, 58, 20].slice(0, 5); // 230 + 20 = 250
  const pts: [number, number][] = [];
  [30, 38, 46, 54, 62, 20].forEach((q, f) => { const r = 200 + f * 62; for (let i = 0; i < q; i++) { const a = Math.PI * (1 - i / (q - 1)); pts.push([960 + r * Math.cos(a), 860 - r * Math.sin(a)]); } });
  void filas;
  const ordem = pts.map((p, i) => [p, i] as const).sort((a, b) => a[0][0] - b[0][0]);
  const sel = new Set(ordem.slice(0, n).map(([, i]) => i));
  return <svg width={W} height={H} style={{ position: "absolute" }}>{pts.slice(0, 250).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill={sel.has(i) ? mistura("#8a7e6a", "#c8786a", entre(g, em + (x / W) * 1.5, em + 0.5 + (x / W) * 1.5)) : "#8a7e6a"} />)}</svg>;
};

export const G5Cadeiras: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("pelo menos sessenta e oito");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Hemiciclo g={g} em={t0} n={68} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Constituição de 2004" linha2="Cadeiras reservadas no parlamento" lado="esq" />
      <Numero t={g} em={t0} ate={de + dur + 1} valor={68} rotulo="de 250 cadeiras para mulheres" y={900} tam={110} />
    </AbsoluteFill>
  );
};

export const G6Profissoes: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <Cabul t={g} epoca={2021} />
        {[["#2a2a34", "#2a2a30"], ["#3a4a6a", "#2a3a5a"], ["#5a6044", "#4a4e3a"], ["#5a3a5a", "#c8786a"], ["#2a2a34", "#6a3a3a"]].map(([c, v], i) => <F key={i} f="mulher" cor={c} veu={v} x={300 + i * 330} y={1000} s={0.82} piscar={pisca(g, i)} />)}
      </Palco>
      <ListaG g={g} itens={[[w("juizas"), "Juízas"], [w("policiais"), "Policiais"], [w("pilotas da forca aerea"), "Pilotas da força aérea"], [w("jornalistas apresentadoras"), "Jornalistas e apresentadoras"], [w("uma selecao feminina"), "Seleção feminina de futebol"], [w("meninas formam uma orquestra"), "Uma orquestra de meninas"], [w("constroi robos"), "Robôs premiados (Herat)"]]} ate={de + dur + 1} x={100} y={90} tam={44} />
    </AbsoluteFill>
  );
};

export const G7Nome: Cena = ({ de, dur }) => {
  const g = useG(de), pq = w("onde esta o meu nome"), trad = w("por tradicao"), conv = w("o nome dela nao aparece");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, conv - 0.3, conv + 0.3) }}>
        <Palco {...viagem([960, 600, 1.05], [900, 560, 1.4], entre(g, de, pq))}>
          <Cabul t={g} epoca={2021} />
          <P id="laleh" x={900} y={1040} s={1.1} piscar={pisca(g)} respira={g * 0.3} gesto={0.35} />
          <rect x="980" y="560" width="60" height="100" rx="8" fill="#1e1e22" transform="rotate(-10 1010 610)" />
        </Palco>
        <Rotulo t={g} em={w("laleh osmany")} ate={pq} nome="Laleh Osmany" sub="Herat, 2017" />
        <Grande g={g} em={pq} ate={trad} texto="#OndeEstáMeuNome" sub="#WhereIsMyName" y={200} tam={80} />
        <Frase t={g} em={trad} ate={conv} texto="“Mãe dos meus filhos.” “A casa.”" fonte="Como muitas mulheres são chamadas" tam={58} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, conv - 0.3, conv + 0.3), background: "#2e2822" }}>
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <Ficha x={560} y={500} s={0.95} rot={-4} titulo="Convite de casamento" campos={[["Noivo", "Ahmad"], ["Noiva", "— — —"]]} k={entre(g, conv, conv + 0.6)} destaque={1} />
          <g opacity={entre(g, w("nem na lapide"), w("nem na lapide") + 0.6)} transform="translate(1380 520)"><path d="M-200 300 L-200 -120 Q-200 -280 0 -280 Q200 -280 200 -120 L200 300Z" fill="#9a968e" /><text y="-120" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="44" fill="#3a3630">Aqui jaz</text><text y="-30" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="56" fill={VERMELHO}>— — —</text><text y="60" textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize="34" fill="#3a3630">esposa de …</text></g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const G8Identidade: Cena = ({ de, dur }) => {
  const g = useG(de), lei = w("o governo muda a lei");
  return (
    <AbsoluteFill style={{ background: "#2e2822" }}>
      <Palco z={lento(g, de, dur)}><Ficha x={960} y={500} s={1.2} rot={-2} titulo="Carteira de identidade" campos={[["Nome", "Ahmad"], ["Pai", "Karim"], ["Mãe", g > lei + 1.2 ? "Mariam" : "—"]]} k={entre(g, de + 0.2, de + 0.8)} destaque={2} /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={lei} nome="A campanha cresce" sub="Nas redes e nos jornais" />
      <Data t={g} em={lei} ate={de + dur + 1} linha1="2020" linha2="O nome da mãe na identidade dos filhos" />
    </AbsoluteFill>
  );
};

export const G9Outra: Cena = ({ de, dur }) => {
  const g = useG(de), int = w("no interior a guerra");
  const split = 960 * entre(g, int - 0.5, int + 0.8);
  return (
    <AbsoluteFill>
      <Palco z={1.06}><Cabul t={g} epoca={2021} /></Palco>
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${W - split}px)` }}><Palco z={1.06} tremor={2}><Aldeia t={g} hora="cinza" fumaca={1} /></Palco></AbsoluteFill>
      <div style={{ position: "absolute", left: W - split - 4, top: 0, width: 8, height: H, background: PAPEL, opacity: split > 2 ? 1 : 0 }} />
      <Rotulo t={g} em={w("nas cidades")} ate={de + dur + 1} nome="Nas cidades" sub="Onde acontecia boa parte da mudança" />
      <Rotulo t={g} em={int + 0.5} ate={de + dur + 1} nome="No interior" sub="A guerra nunca acabou" lado="dir" />
    </AbsoluteFill>
  );
};

export const G10Volta: Cena = ({ de, dur }) => {
  const g = useG(de), fr = w("do outro lado da fronteira"), cresc = w("a partir de dois mil e seis");
  const [x, y] = AF.proj(66, 32);
  return (
    <AbsoluteFill>
      <MapaAf lon={67} lat={32.5} z={2.6} cor={pinta(g, { AFG: ["#e6d8b6", de], PAK: ["#c8b08a", fr] })}
        filhos={(zz) => <>
          <PinoL z={zz} g={g} l="quetta" em={fr} nome="Quetta" sub="Paquistão" />
          <circle cx={x} cy={y} r={30 + 80 * entre(g, cresc, cresc + 3)} fill={TALIBA} opacity={0.35 * entre(g, cresc, cresc + 1)} />
          <Linha mapa={AF} pontos={[L("quetta"), [66.2, 31.4]]} z={zz} k={entre(g, cresc, cresc + 1.4)} seta larg={11} cor={TALIBA} />
        </>} />
      <Rotulo t={g} em={de + 0.3} ate={fr} nome="O Talibã não desapareceu" sub="Perdeu o governo em 2001" />
      <Data t={g} em={cresc} ate={de + dur + 1} linha1="A partir de 2006" linha2="O Talibã volta a crescer" />
    </AbsoluteFill>
  );
};

export const G11Corrupcao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><Palacio t={g} hora="cinza" /></Palco>
      <Escuro k={0.6} />
      <ListaG g={g} itens={[[w("era um dos mais corruptos"), "Um dos governos mais corruptos do mundo"], [w("muitos senhores da guerra"), "Senhores da guerra viram ministros"], [w("bilhoes de dolares de ajuda"), "Bilhões de ajuda somem no caminho"], [w("bombardeios que matavam civis"), "Bombardeios matam civis"]]} ate={de + dur + 1} x={140} y={220} tam={58} />
      <Rotulo t={g} em={w("empurravam familias inteiras")} ate={de + dur + 1} nome="Famílias empurradas" sub="Para o lado do Talibã" lado="dir" y={860} />
    </AbsoluteFill>
  );
};

export const G12Mortes: Cena = ({ de, dur }) => {
  const g = useG(de), om = w("mula omar morre"), cont = w("mas a guerra continua");
  return (
    <AbsoluteFill style={{ background: "#1a1714" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Retrato x={640} y={460} s={1} pessoa={V("binladen")} luto={entre(g, de + 0.8, de + 1.8)} nome="Osama bin Laden" anos="Morto no Paquistão, 2011" k={entre(g, de + 0.2, de + 0.8)} />
        <Retrato x={1280} y={460} s={1} pessoa={V("omar")} luto={entre(g, om + 0.6, om + 1.6)} nome="Mulá Omar" anos="Morre em 2013 · revelado em 2015" k={entre(g, om, om + 0.6)} />
      </svg>
      <Escuro k={0.55 * entre(g, cont, cont + 0.6)} />
      <Grande g={g} em={cont} ate={de + dur + 1} texto="Mas a guerra continua" y={440} tam={86} />
    </AbsoluteFill>
  );
};

export const G13Custo: Cena = ({ de, dur }) => {
  const g = useG(de), sold = w("mais de dois mil e quatrocentos"), af = w("e muitas dezenas de milhares");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Grande g={g} em={de + 0.3} ate={de + dur + 1} texto="US$ 2 trilhões" sub="gastos pelos Estados Unidos" y={140} tam={100} />
      <Numero t={g} em={sold} ate={de + dur + 1} valor={2400} prefixo="+" rotulo="soldados americanos mortos" y={520} tam={100} />
      <Grande g={g} em={af} ate={de + dur + 1} texto="Dezenas de milhares" sub="de soldados, policiais e civis afegãos" y={760} tam={70} />
    </AbsoluteFill>
  );
};

export const G14Doha: Cena = ({ de, dur }) => {
  const g = useG(de), nem = w("o governo afegao nem participa"), lin = w("nao ha uma unica linha");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 700, 1.3], entre(g, nem, lin))}>
        <rect width={W} height={H} fill="#5a4a3e" /><rect y={760} width={W} height={320} fill="#7a5a44" />
        <rect x="200" y="160" width="1520" height="380" fill="#6a584a" />
        <F f="homem60" gravata="#2a3a6a" x={620} y={900} s={0.95} piscar={pisca(g)} />
        <P id="taliba" fuzil={false} x={1300} y={900} s={0.95} virado piscar={pisca(g, 2)} />
        <Mesa x={960} y={820} larg={1100} />
      </Palco>
      <Data t={g} em={de + 0.3} ate={nem} linha1="29 de fevereiro de 2020" linha2="Doha, Catar" />
      <ListaG g={g} itens={[[w("prometem tirar todas"), "EUA: tirar todas as tropas"], [w("o taliba promete"), "Talibã: sem terroristas no país"]]} ate={nem} x={100} y={180} tam={50} />
      <Rotulo t={g} em={nem} ate={lin} nome="Sem o governo afegão" sub="Que nem participa da assinatura" />
      <Escuro k={0.6 * entre(g, lin - 0.2, lin + 0.5)} />
      <Frase t={g} em={lin} ate={de + dur + 1} texto="Nenhuma linha sobre os direitos das mulheres." tam={64} />
    </AbsoluteFill>
  );
};

export const G15Biden: Cena = ({ de, dur }) => {
  const g = useG(de), esp = w("o taliba nao espera");
  return (
    <AbsoluteFill>
      <Palco {...foco(960, 580, 1.1)}>
        <rect width={W} height={H} fill="#2a3446" /><rect x="700" y="160" width="520" height="340" fill="#3a4a66" />
        <P id="biden" x={960} y={1060} s={1.2} fala={boca(g, g < esp)} piscar={pisca(g)} gesto={0.15} />
        <path d="M800 820 L1120 820 L1080 1080 L840 1080Z" fill="#6a4a2a" /><circle cx="960" cy="900" r="44" fill="#c8b070" />
      </Palco>
      <Data t={g} em={de + 0.3} ate={esp} linha1="Abril de 2021" linha2="Washington" />
      <Rotulo t={g} em={w("joe biden")} ate={esp} nome="Joe Biden" sub="Todos os soldados saem até setembro" lado="dir" />
      <Escuro k={0.6 * entre(g, esp - 0.2, esp + 0.5)} />
      <Grande g={g} em={esp} ate={de + dur + 1} texto="O Talibã não espera" y={440} tam={86} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 7: Onze dias de agosto ─────────────
export const H1Cap7: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="SETE" titulo="Onze dias de agosto" fundo={<Cabul t={g} epoca={2021} hora="tarde" />} />; };

export const H2Avanco: Cena = ({ de, dur }) => {
  const g = useG(de), seis = w("em seis de agosto"), semana = w("em pouco mais de uma semana");
  const cidades: [string, string][] = [["kunduz", "Kunduz"], ["herat", "Herat"], ["kandahar", "Kandahar"], ["mazar", "Mazar"], ["jalalabad", "Jalalabad"], ["khost", "Khost"]];
  return (
    <AbsoluteFill>
      <MapaAf lon={66.5} lat={34} z={2.7} cor={(c) => (c === "AFG" ? mistura("#e6d8b6", "#9a9690", entre(g, w("muitas cidades caem"), semana + 3)) : undefined)}
        filhos={(zz) => <>
          <PinoL z={zz} g={g} l="zaranj" em={seis} nome="Zaranj" sub="6 de agosto" />
          {cidades.map(([l, n], i) => <PinoL key={l} z={zz} g={g} l={l} em={semana + i * 0.45} nome={n} lado={l === "herat" ? -1 : 1} />)}
          <PinoL z={zz} g={g} l="cabul" em={de + 0.3} nome="Cabul" />
        </>} />
      <Rotulo t={g} em={w("soldados afegaos sem salario")} ate={seis} nome="Soldados sem salário" sub="E sem apoio aéreo · se rendem ou trocam de lado" />
      <Grande g={g} em={semana} ate={de + dur + 1} texto="Quase todas caem" sub="em pouco mais de uma semana" y={940} tam={56} />
    </AbsoluteFill>
  );
};

export const H3Ghani: Cena = ({ de, dur }) => {
  const g = useG(de), gh = w("o presidente ashraf ghani"), voa = w("entra num helicoptero");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <Cabul t={g} epoca={2021} hora="tarde" />
        <g opacity={1 - entre(g, voa, voa + 0.6)}><P id="ghani" x={960} y={1030} s={1.1} piscar={pisca(g)} /></g>
        <Helicoptero x={900 + 900 * entre(g, voa + 0.5, voa + 4)} y={680 - 500 * entre(g, voa + 0.5, voa + 4)} s={1} t={g} />
        {g < gh && [0, 1, 2, 3].map((i) => <P key={i} id="taliba" x={-300 + i * 160 + 400 * entre(g, de, gh)} y={1010} s={0.72} anda={g * 0.8 + i * 0.3} />)}
      </Palco>
      <Data t={g} em={de + 0.3} ate={gh} linha1="15 de agosto de 2021" linha2="Os talibãs nas portas de Cabul" />
      <Rotulo t={g} em={gh} ate={de + dur + 1} nome="Ashraf Ghani" sub="Presidente · foge de helicóptero" />
    </AbsoluteFill>
  );
};

export const H4Mesa: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur, 1.05, 1.15)}>
        <rect width={W} height={H} fill="#3a3228" /><rect x="560" y="120" width="800" height="440" fill="#4a3e30" stroke="#8a6a3a" strokeWidth="10" />
        <rect x="860" y="160" width="200" height="300" fill="#1a1a1a" /><rect x="1060" y="160" width="0" height="0" />
        {[0, 1, 2].map((i) => <P key={i} id="taliba" x={700 + i * 260} y={1010} s={0.95} piscar={pisca(g, i)} />)}
        <Mesa x={960} y={820} larg={1100} />
      </Palco>
      <Rotulo t={g} em={de + 0.4} ate={de + dur + 1} nome="Na mesa do presidente" sub="Palácio presidencial, à noite" />
    </AbsoluteFill>
  );
};

export const H5Correm: Cena = ({ de, dur }) => {
  const g = useG(de), pin = w("pintam de branco"), dip = w("estudantes queimam diplomas");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, dip - 0.3, dip + 0.3) }}>
        <Palco z={lento(g, de, dur)}><Salao t={g} pinta={entre(g, pin, pin + 3)} /></Palco>
        <Rotulo t={g} em={de + 0.3} ate={pin} nome="As mulheres correm para casa" sub="Cabul, 15 de agosto" />
        <Rotulo t={g} em={pin} ate={dip} nome="Cartazes pintados de branco" sub="Salões de beleza escondem os rostos" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, dip - 0.3, dip + 0.3), background: "#1e1814" }}>
        <Palco z={1.1}>
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${760 + i * 120} ${700 - 40 * ((g * 0.5 + i * 0.3) % 1)}) rotate(${-20 + i * 14})`} opacity={1 - ((g * 0.5 + i * 0.3) % 1)}><rect x="-70" y="-50" width="140" height="100" fill="#efe6d2" /><text y="8" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="22" fill={TINTA}>DIPLOMA</text></g>)}
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${820 + i * 35} 880 Q${800 + i * 35 + Math.sin(g * 8 + i) * 30} ${760 - (i % 3) * 40} ${840 + i * 35} ${700 - (i % 4) * 30} Q${860 + i * 35} 790 ${850 + i * 35} 880Z`} fill={["#e8a040", "#c8582a", "#f0c860"][i % 3]} opacity="0.9" />)}
        </Palco>
        <Rotulo t={g} em={dip} ate={de + dur + 1} nome="Diplomas queimados" sub="Com medo de serem identificadas" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const H6Aeroporto: Cena = ({ de, dur }) => {
  const g = useG(de), pista = w("uma multidao invade a pista"), dec = w("que esta decolando"), sobe = entre(g, dec, de + dur);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur, 1.05, 1.15)}>
        <Aeroporto t={g} />
        <AviaoCarga x={1300 - 700 * sobe} y={700 - 380 * sobe} s={0.9} rot={10 * sobe} dir={-1} />
        <g opacity={entre(g, pista, pista + 1)}><Multidao t={g} y={1020} n={40} agita={0.5} /></g>
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={w("no dia seguinte o mundo")} nome="O aeroporto de Cabul" sub="A única saída que parecia restar" />
      <Data t={g} em={w("no dia seguinte o mundo")} ate={de + dur + 1} linha1="16 de agosto de 2021" linha2="Aeroporto de Cabul" />
      <Rotulo t={g} em={w("algumas se agarram")} ate={de + dur + 1} nome="Agarrados ao trem de pouso" sub="Caem, já no ar" />
    </AbsoluteFill>
  );
};

export const H7Zaki: Cena = ({ de, dur }) => {
  const g = useG(de);
  const ZAKI = { traje: "casaco" as const, cor: "#2a4a8a", calca: "#1e2a4a", cabelo: "#1e1a18", penteado: "curto" as const, pele: "#d9a47e", altura: 0.95, largura: 0.9 };
  return (
    <AbsoluteFill style={{ background: "#1a1714" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}><Retrato x={960} y={440} s={1.1} pessoa={ZAKI} luto={entre(g, de + 1, de + 2)} nome="Zaki Anwari, 17 anos" anos="Seleção juvenil de futebol" k={entre(g, de + 0.2, de + 0.8)} /></svg>
    </AbsoluteFill>
  );
};

export const H8Coletiva: Cena = ({ de, dur }) => {
  const g = useG(de), reg = w("dentro das regras do isla");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 560, 1.35], entre(g, de, reg))}>
        <rect width={W} height={H} fill="#3a4038" /><rect x="460" y="140" width="1000" height="420" fill="#4a5244" />
        <P id="mujahidPorta" x={960} y={1030} s={1.1} fala={boca(g)} piscar={pisca(g)} gesto={0.12} />
        <Mesa x={960} y={820} larg={900} microfones={6} />
      </Palco>
      <Rotulo t={g} em={w("zabihullah mujahid")} ate={w("promete perdao")} nome="Zabihullah Mujahid" sub="Porta-voz do Talibã · 17 de agosto de 2021" />
      <ListaG g={g} itens={[[w("promete perdao"), "Perdão para quem trabalhou com estrangeiros"], [w("e diz que as mulheres"), "Mulheres vão estudar e trabalhar"]]} ate={reg} x={100} y={140} tam={46} />
      <Frase t={g} em={reg} ate={de + dur + 1} texto="“Dentro das regras do Islã.”" fonte="A condição da promessa" tam={64} />
    </AbsoluteFill>
  );
};

export const H9Atentado: Cena = ({ de, dur }) => {
  const g = useG(de), mor = w("morrem cerca de cento e setenta");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)} tremor={g < de + 2 ? 8 : 0}>
        <Aeroporto t={g} hora="cinza" />
        {[0, 1, 2].map((j) => <circle key={j} cx={760 + Math.sin(g + j) * 30} cy={760 - j * 90 - ((g * 30) % 90)} r={80 + j * 30} fill="#4a4440" opacity="0.6" />)}
      </Palco>
      <Escuro k={0.4} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="26 de agosto de 2021" linha2="Atentado do Estado Islâmico no aeroporto" />
      <Numero t={g} em={mor} ate={de + dur + 1} valor={170} prefixo="~" rotulo="afegãos mortos" x={640} y={420} tam={130} />
      <Numero t={g} em={mor + 1.4} ate={de + dur + 1} valor={13} rotulo="soldados americanos" x={1300} y={420} tam={130} />
    </AbsoluteFill>
  );
};

export const H10Ultimo: Cena = ({ de, dur }) => {
  const g = useG(de), volta = w("vinte anos depois o taliba"), sobe = entre(g, de + 0.6, volta);
  return (
    <AbsoluteFill>
      <Palco z={1.05}><Aeroporto t={g} hora="noite" /><AviaoCarga x={1400 - 900 * sobe} y={720 - 560 * sobe} s={0.9 - 0.3 * sobe} rot={12 * sobe} dir={-1} /></Palco>
      <Data t={g} em={de + 0.3} ate={volta} linha1="30 de agosto de 2021" linha2="Pouco antes da meia-noite" />
      <Escuro k={0.55 * entre(g, volta - 0.2, volta + 0.5)} />
      <Grande g={g} em={volta} ate={de + dur + 1} texto="20 anos depois" sub="o Talibã está de volta ao poder" y={420} tam={96} />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 8: Um decreto de cada vez ─────────────
export const I1Cap8: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="OITO" titulo="Um decreto de cada vez" fundo={<Palacio t={g} hora="cinza" />} />; };

export const I2Aos: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Papel />
      {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: 220 + i * 210, top: 300 + (i % 2) * 40, width: 180, height: 240, background: "#f6f0e0", border: "3px solid #c8b88e", transform: `rotate(${-6 + i * 2}deg)`, opacity: entre(g, de + 0.6 + i * 0.5, de + 1 + i * 0.5) }} />)}
      <Grande g={g} em={w("faz aos poucos")} ate={de + dur + 1} texto="Aos poucos" y={720} cor={TINTA} tam={96} />
    </AbsoluteFill>
  );
};

/** Fachada de ministério com placa trocável. */
const Ministerio: React.FC<{ t: number; troca: number }> = ({ t, troca }) => (
  <g>
    <CeuAf id="min" hora="dia" /><Montes t={t} base={680} />
    <rect x="260" y="360" width="1400" height="620" fill="#e2dacb" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={330 + i * 190} y={560} width="110" height="180" fill="#6a7a84" />)}
    <rect x="860" y="800" width="200" height="180" fill="#5a4636" />
    <rect x="360" y="400" width="1200" height="110" fill="#2e4a3a" />
    <text x="960" y="472" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="46" fill="#f4ecda" opacity={1 - troca}>MINISTÉRIO DOS ASSUNTOS DA MULHER</text>
    <text x="960" y="452" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill="#f4ecda" opacity={troca}>MINISTÉRIO DA PROMOÇÃO DA VIRTUDE</text>
    <text x="960" y="494" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill="#f4ecda" opacity={troca}>E DA PREVENÇÃO DO VÍCIO</text>
    <rect x="360" y={400} width={1200 * (troca > 0 && troca < 1 ? 1 : 0)} height="110" fill="#efe6d2" opacity={Math.sin(troca * Math.PI) * 0.9} />
    <rect y="980" width={W} height="100" fill="#d8c8a8" />
  </g>
);

export const I3Ministerio: Cena = ({ de, dur }) => {
  const g = useG(de), tr = w("no predio dele");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><Ministerio t={g} troca={entre(g, tr, tr + 1.5)} /><P id="taliba" x={1700} y={1060} s={0.8} virado /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Setembro de 2021" linha2="Um ministério fecha, outro volta" />
      <Carimbo g={g} em={w("e fechado")} ate={tr} texto="FECHADO" x={760} y={160} tam={70} />
    </AbsoluteFill>
  );
};

export const I4Esperem: Cena = ({ de, dur }) => {
  const g = useG(de), esp = w("a resposta e esperem");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}>
        <EscolaFora t={g} placa="ESCOLA" />
        {Array.from({ length: 4 }, (_, i) => <F key={i} f="menino" x={700 + i * 130 + 200 * entre(g, de, de + 4)} y={1000} s={0.75} anda={g * 0.9 + i * 0.3} />)}
        {Array.from({ length: 3 }, (_, i) => <P key={i} id="menina" x={260 + i * 130} y={1010} s={0.66} virado piscar={pisca(g, i)} />)}
      </Palco>
      <Rotulo t={g} em={de + 0.3} ate={esp} nome="Ensino médio reabre" sub="Só para os meninos" />
      <Frase t={g} em={esp} ate={de + dur + 1} texto="Para as meninas: “Esperem.”" tam={66} />
    </AbsoluteFill>
  );
};

export const I5Km: Cena = ({ de, dur }) => {
  const g = useG(de);
  const [cx, cy] = AF.proj(...L("cabul")), [, cy2] = AF.proj(L("cabul")[0], L("cabul")[1] + 0.65);
  return (
    <AbsoluteFill>
      <MapaAf lon={69.2} lat={34.5} z={7} cor={(c) => (c === "AFG" ? "#e6d8b6" : undefined)}
        filhos={(zz) => <>
          <circle cx={cx} cy={cy} r={Math.abs(cy - cy2) * entre(g, de + 0.6, de + 2)} fill={VERMELHO} opacity="0.12" stroke={VERMELHO} strokeWidth={6 / zz} strokeDasharray={`${14 / zz} ${10 / zz}`} />
          <PinoL z={zz} g={g} l="cabul" em={de + 0.3} nome="Cabul" />
        </>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Dezembro de 2021" linha2="Viagens longas só com um parente homem" lado="esq" />
      <Numero t={g} em={w("setenta e dois quilometros")} ate={de + dur + 1} valor={72} sufixo=" km" rotulo="limite para viajar sozinha" x={1440} y={760} tam={120} />
    </AbsoluteFill>
  );
};

export const I6Volta: Cena = ({ de, dur }) => {
  const g = useG(de), fecha = w("e as escolas fecham na mesma");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, fecha - 0.3, fecha + 0.3) }}><Palco z={1.1}><Cabul t={g} epoca={2021} /><Meninas g={g - de} n={6} x0={100} /></Palco><Sepia k={0.2} /></AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, fecha - 0.3, fecha + 0.3) }}><Palco z={1.15}><EscolaFora t={g} fecha={entre(g, fecha, fecha + 2)} /></Palco></AbsoluteFill>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="23 de março de 2022" linha2="O dia do começo deste vídeo" />
    </AbsoluteFill>
  );
};

export const I7Akhundzada: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 560, 1.35], entre(g, de, de + dur))}><rect width={W} height={H} fill="#2a2620" /><circle cx="960" cy="520" r="420" fill="#4a4034" opacity="0.6" /><P id="akhundzada" x={960} y={1060} s={1.2} piscar={pisca(g)} respira={g * 0.3} /></Palco>
      <Rotulo t={g} em={w("hibatullah akhundzada")} ate={de + dur + 1} nome="Hibatullah Akhundzada" sub="Líder supremo do Talibã · quase nunca aparece" lado="dir" />
      <Frase t={g} em={w("manda que as mulheres cubram")} ate={de + dur + 1} texto="Rosto coberto em público." fonte="Maio de 2022" tam={58} />
    </AbsoluteFill>
  );
};

export const I8Apresentadora: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [760, 560, 1.4], entre(g, de, de + dur))}><Estudio t={g} /><P id="apresentadora" x={760} y={1180} s={1.3} piscar={pisca(g)} /></Palco>
      <Rotulo t={g} em={de + 0.4} ate={de + dur + 1} nome="Jornal de máscara" sub="As apresentadoras cobrem o rosto" lado="dir" />
    </AbsoluteFill>
  );
};

export const I9Parques: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("entrar em parques");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Novembro de 2022" linha2="Proibidas de entrar" lado="esq" />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Proibido x={520} y={560} r={130} k={entre(g, t0, t0 + 0.5)} rotulo="Parques"><Icone tipo="parque" /></Proibido>
        <Proibido x={960} y={560} r={130} k={entre(g, w("academias"), w("academias") + 0.5)} rotulo="Academias"><g fill={TINTA}><rect x="-70" y="-10" width="140" height="20" /><rect x="-80" y="-40" width="24" height="80" rx="6" /><rect x="56" y="-40" width="24" height="80" rx="6" /></g></Proibido>
        <Proibido x={1400} y={560} r={130} k={entre(g, w("e banhos publicos"), w("e banhos publicos") + 0.5)} rotulo="Banhos públicos"><g fill="none" stroke={TINTA} strokeWidth="8"><path d="M-60 10 L60 10 L50 50 L-50 50Z" /><path d="M-30 -10 Q-40 -40 -20 -60 M0 -10 Q-10 -40 10 -60 M30 -10 Q20 -40 40 -60" /></g></Proibido>
      </svg>
    </AbsoluteFill>
  );
};

export const I10Universidade: Cena = ({ de, dur }) => {
  const g = useG(de), rasga = w("um deles rasga"), r = entre(g, rasga + 1, rasga + 2.5);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, rasga - 0.3, rasga + 0.3) }}>
        <Palco z={lento(g, de, rasga - de)}><Cabul t={g} epoca={1965} hora="cinza" /></Palco>
        <Data t={g} em={de + 0.3} ate={rasga} linha1="20 de dezembro de 2022" linha2="Universidades fechadas para mulheres" />
        <Carimbo g={g} em={de + 1.2} ate={rasga} texto="FECHADAS" x={700} y={260} tam={80} />
        <Rotulo t={g} em={w("alguns professores pedem")} ate={rasga} nome="Professores pedem demissão" sub="Em protesto" lado="dir" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, rasga - 0.3, rasga + 0.3), background: "#1e1a16" }}>
        <Palco z={1.05}>
          <TV x={460} y={120} s={1} t={g}><rect width={1000} height={760} fill="#4a5a64" /><F f="homem" chapeuAf="karakul" barba="aparada" x={500} y={860} s={1.3} piscar={pisca(g)} />
            <g transform={`translate(${430 - 60 * r} 540) rotate(${-14 * r})`}><rect x="-80" y="-60" width="80" height="120" fill="#efe6d2" /></g>
            <g transform={`translate(${430 + 60 * r} 540) rotate(${14 * r})`}><rect x="0" y="-60" width="80" height="120" fill="#efe6d2" /></g>
          </TV>
        </Palco>
        <Rotulo t={g} em={rasga + 0.3} ate={de + dur + 1} nome="Diplomas rasgados" sub="Ao vivo, na televisão" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const I11ONGs: Cena = ({ de, dur }) => {
  const g = useG(de), onu = w("em abril do ano seguinte");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><ONU t={g} /></Palco>
      <Escuro k={0.55} />
      <svg width={W} height={H} style={{ position: "absolute" }}><Proibido x={640} y={520} r={140} k={entre(g, de + 0.4, de + 0.9)} rotulo="ONGs humanitárias"><Icone tipo="ong" /></Proibido><Proibido x={1280} y={520} r={140} k={entre(g, onu, onu + 0.5)} rotulo="ONU · abril de 2023"><Icone tipo="trabalho" /></Proibido></svg>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="24 de dezembro de 2022" linha2="Proibidas de trabalhar" lado="esq" />
    </AbsoluteFill>
  );
};

export const I12Saloes: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><Salao t={g} fechado /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Julho de 2023" linha2="Salões de beleza fechados" />
      <Numero t={g} em={w("cerca de sessenta mil")} ate={de + dur + 1} valor={60000} prefixo="~" rotulo="mulheres perdem o emprego" y={760} tam={120} />
    </AbsoluteFill>
  );
};

export const I13Lei: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#2e2822" }}>
      <Palco z={lento(g, de, dur)}><Documento x={100} y={120} titulo="Lei da Virtude e do Vício" t={g - de} linhas={12} larg={580} alt={820} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Agosto de 2024" linha2="Uma lei de 35 artigos" />
      <ListaG g={g} itens={[[w("a voz de uma mulher"), "A voz da mulher não deve ser ouvida em público"], [w("nao pode olhar para um homem"), "Não pode olhar para homens de fora da família"], [w("deve cobrir o corpo inteiro"), "Corpo inteiro e rosto cobertos"]]} ate={de + dur + 1} x={760} y={260} tam={46} />
    </AbsoluteFill>
  );
};

export const I14Enfermagem: Cena = ({ de, dur }) => {
  const g = useG(de), fut = w("nao vai haver quem cuide");
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><Hospital t={g} /><F f="medica60" veu="#e8e4dc" x={700} y={1040} s={1.0} piscar={pisca(g)} /><P id="burca" x={1100} y={1040} s={0.9} /></Palco>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Dezembro de 2024" linha2="Fim dos cursos de enfermagem e parteira" />
      <Carimbo g={g} em={de + 1.5} ate={fut} texto="ÚLTIMA PORTA FECHADA" x={420} y={240} tam={56} />
      <Rotulo t={g} em={w("so pode ser examinada por outra mulher")} ate={fut} nome="Só uma mulher examina outra" sub="Em muitas famílias" lado="dir" />
      <Escuro k={0.55 * entre(g, fut - 0.3, fut + 0.4)} />
      <Frase t={g} em={fut} ate={de + dur + 1} texto="No futuro, não vai haver quem cuide delas." tam={62} />
    </AbsoluteFill>
  );
};

export const I15Decretos: Cena = ({ de, dur }) => {
  const g = useG(de), cem = w("mais de cem deles");
  return (
    <AbsoluteFill>
      <Papel />
      {Array.from({ length: 24 }, (_, i) => { const k = entre(g, de + i * 0.25, de + 0.5 + i * 0.25); return <div key={i} style={{ position: "absolute", left: 80 + ((i * 271) % 1700), top: -260 + 900 * k * (0.6 + ((i * 37) % 40) / 100), width: 130, height: 170, background: "#f6f0e0", border: "3px solid #c8b88e", transform: `rotate(${(i * 23) % 40 - 20}deg)`, opacity: 0.85 * k }} />; })}
      <Numero t={g} em={w("mais de duzentos decretos")} ate={cem} valor={200} prefixo="+" rotulo="decretos e ordens" y={360} cor={TINTA} tam={150} />
      <Numero t={g} em={cem} ate={w("janelas que dao")} valor={100} prefixo="+" rotulo="sobre mulheres e meninas" y={360} cor={VERMELHO} tam={150} />
      <Escuro k={0.7 * entre(g, w("janelas que dao") - 0.3, w("janelas que dao") + 0.4)} />
      <ListaG g={g} itens={[[w("janelas que dao"), "Janelas tapadas"], [w("livros escritos por mulheres"), "Livros de mulheres fora das universidades"], [w("numa loja ou numa clinica"), "Loja ou clínica só com um homem da família"]]} ate={de + dur + 1} x={160} y={300} tam={56} />
    </AbsoluteFill>
  );
};

export const I16Haia: Cena = ({ de, dur }) => {
  const g = useG(de), rus = w("a russia se torna");
  const [lon, lat, z] = chave(g, [[de, 20, 50, 3.4], [rus, 20, 50, 3.4], [rus + 2, 55, 48, 1.8]]);
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={lon} lat={lat} z={z} cor={pinta(g, { NLD: ["#3a5a8a", de + 0.3], RUS: ["#b8584a", rus + 0.5], AFG: [TALIBA, rus + 1] })}
        filhos={(zz) => <>
          <PinoL m={MUNDO} z={zz} g={g} l="haia" em={de + 0.5} nome="Haia" sub="Tribunal Penal Internacional" />
          <PinoL m={MUNDO} z={zz} g={g} l="moscou" em={rus + 0.6} nome="Moscou" />
        </>} />
      <Data t={g} em={de + 0.3} ate={rus} linha1="Julho de 2025" linha2="Mandados de prisão" lado="esq" />
      <Rotulo t={g} em={w("pelo crime de perseguicao")} ate={rus} nome="Perseguição contra mulheres e meninas" sub="Contra o líder supremo e o chefe da justiça" lado="dir" />
      <Rotulo t={g} em={rus + 0.4} ate={de + dur + 1} nome="Rússia" sub="1º país a reconhecer oficialmente o Talibã" lado="dir" />
    </AbsoluteFill>
  );
};

export const I17Bibi: Cena = ({ de, dur }) => {
  const g = useG(de), inv = w("uma investigacao de jornalistas"), bibi = w("so a palavra bibi"), rel = w("ha relatos de funcionarios");
  return (
    <AbsoluteFill>
      <MapaAf lon={67} lat={36} z={4} cor={(c) => (c === "AFG" ? "#e6d8b6" : undefined)} filhos={(zz) => <PinoL z={zz} g={g} l="mazar" em={de + 0.6} nome="Balkh" sub="Norte do Afeganistão" />} />
      <Escuro k={0.45 * entre(g, inv + 2, inv + 3)} />
      <Data t={g} em={de + 0.3} ate={inv + 2} linha1="Esta semana" linha2="Dezembro de 2026" />
      <svg width={W} height={H} style={{ position: "absolute" }}><Ficha x={760} y={540} s={1.15} rot={-3} titulo="Hospital · Registro de pacientes" campos={[["Nome", g > bibi ? "Bibi" : "—"], ["Nome", g > bibi + 0.6 ? "Bibi" : "—"], ["Nome", g > bibi + 1.2 ? "Bibi" : "—"]]} k={entre(g, inv + 2, inv + 2.8)} destaque={0} /></svg>
      <Rotulo t={g} em={inv} ate={bibi} nome="Investigação jornalística" sub="Jornalistas afegãs e o jornal The Guardian" lado="dir" />
      <Conceito t={g} em={bibi + 0.3} ate={rel} rotulo="EM DARI" titulo="Bibi" texto="Quer dizer “senhora”" lado="dir" />
      <Rotulo t={g} em={rel} ate={de + dur + 1} nome="Relatos de humilhação" sub="Pacientes chamadas de “cabra” e “vaca”" lado="dir" />
    </AbsoluteFill>
  );
};

export const I18Nega: Cena = ({ de, dur }) => {
  const g = useG(de), chk = w("agencias de checagem"), mas = w("mas os relatos de mulheres");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Carimbo g={g} em={de + 0.2} ate={de + dur + 1} texto="TALIBÃ NEGA" x={180} y={180} tam={70} />
      <Conceito t={g} em={chk} ate={de + dur + 1} rotulo="CHECAGEM" titulo="Sem proibição nacional" texto="Nenhuma ordem para o país inteiro foi encontrada" lado="dir" />
      <Grande g={g} em={mas} ate={de + dur + 1} texto="Mas os relatos continuam chegando" sub="de mulheres de outras províncias" y={700} tam={62} />
    </AbsoluteFill>
  );
};

export const I19Laleh: Cena = ({ de, dur }) => {
  const g = useG(de), al = w("num hospital onde todas");
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 560, 1.35], entre(g, de, al))}><rect width={W} height={H} fill="#3a3430" /><circle cx="960" cy="500" r="420" fill="#5a4e44" opacity="0.5" /><P id="laleh" x={960} y={1050} s={1.15} piscar={pisca(g)} respira={g * 0.3} fala={boca(g, g > al)} /></Palco>
      <Grande g={g} em={de + 0.2} ate={w("laleh osmany a jovem")} texto="#OndeEstáMeuNome" y={160} tam={72} />
      <Rotulo t={g} em={w("laleh osmany a jovem")} ate={al} nome="Laleh Osmany" sub="Uma das primeiras a alertar" />
      <Frase t={g} em={al} ate={de + dur + 1} texto="“Se todas têm o mesmo nome, uma troca de remédio pode matar.”" fonte="Laleh Osmany (paráfrase)" tam={54} />
    </AbsoluteFill>
  );
};

export const I20Hoje: Cena = ({ de, dur }) => {
  const g = useG(de), quinze = w("ja tem quinze"), onu = w("segundo a onu metade");
  const idade = g < quinze ? 10 : Math.round(10 + 5 * entre(g, quinze, quinze + 1));
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [960, 620, 1.25], entre(g, de, de + dur))}>
        <rect width={W} height={H} fill="#4a3e34" /><rect x="1100" y="200" width="500" height="460" fill="#8aa0b0" /><path d="M1350 200 L1350 660 M1100 430 L1600 430" stroke="#5a4636" strokeWidth="16" /><rect x="1100" y="200" width="500" height="460" fill="none" stroke="#5a4636" strokeWidth="20" />
        <P id="menina" livros={false} x={1060} y={1060} s={1.0} altura={0.76 + 0.14 * entre(g, quinze, quinze + 1)} cabeca={-6} piscar={pisca(g)} />
      </Palco>
      <div style={{ position: "absolute", left: 140, top: 180, fontFamily: SERIF, color: PAPEL, opacity: vis(g, de + 0.3, onu, 0.5) }}>
        <div style={{ fontSize: 200, fontWeight: 700, lineHeight: 1 }}>{idade}</div>
        <div style={{ fontSize: 46, fontWeight: 600 }}>anos · {g < quinze ? "em 2021" : "hoje"}</div>
      </div>
      <Rotulo t={g} em={w("ela nunca pisou")} ate={onu} nome="Nunca pisou no ensino médio" sub="Nenhum dia de aula" />
      <Escuro k={0.55 * entre(g, onu - 0.3, onu + 0.4)} />
      <Grande g={g} em={onu} ate={de + dur + 1} texto="1 em cada 2" sub="sai de casa só uma ou duas vezes por mês (pesquisa da ONU)" y={400} tam={110} />
    </AbsoluteFill>
  );
};

// ───────────── EPÍLOGO ─────────────
export const J1Epilogo: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="EPÍLOGO" titulo="Como se chega a esse ponto" fundo={<Cabul t={g} epoca={2021} hora="tarde" />} />; };

export const J2Pergunta: Cena = ({ de, dur }) => {
  const g = useG(de), rel = w("e facil dizer");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Frase t={g} em={de + 0.2} ate={rel} texto="Como um país chega a esse ponto?" centro tam={70} />
      <Grande g={g} em={rel} ate={de + dur + 1} texto="“A culpa é da religião”?" y={440} tam={84} />
    </AbsoluteFill>
  );
};

const MUCULMANOS = ["MAR", "DZA", "TUN", "LBY", "EGY", "SDN", "MRT", "MLI", "NER", "TCD", "SEN", "GMB", "GIN", "SLE", "SOM", "DJI", "COM", "SAU", "YEM", "OMN", "ARE", "QAT", "BHR", "KWT", "IRQ", "SYR", "JOR", "LBN", "PSX", "TUR", "AZE", "IRN", "TKM", "UZB", "KAZ", "KGZ", "TJK", "PAK", "BGD", "MDV", "MYS", "IDN", "BRN", "ALB"];
export const J3Mapa: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("em quase todos os paises"), mais = w("ha mais mulheres do que homens");
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={62} lat={20} z={1.05} cor={(c) => (c === "AFG" ? VERMELHO : MUCULMANOS.includes(c) ? mistura("#dccba6", "#6a9a5a", entre(g, t0, t0 + 2)) : undefined)}
        filhos={(zz) => <>
          <NomeMapa mapa={MUNDO} lon={-7} lat={33} z={zz} g={g} em={w("do marrocos")} texto="Marrocos" tam={30} />
          <NomeMapa mapa={MUNDO} lon={117} lat={-3} z={zz} g={g} em={w("a indonesia")} texto="Indonésia" tam={30} />
          <NomeMapa mapa={MUNDO} lon={66} lat={34} z={zz} g={g} em={de + 0.5} texto="Afeganistão" tam={30} cor={VERMELHO} />
        </>} />
      <Grande g={g} em={de + 0.3} ate={t0} texto="O único país do mundo" sub="que proíbe meninas de estudar" y={820} tam={64} />
      <Rotulo t={g} em={t0 + 1} ate={mais} nome="Países de maioria muçulmana" sub="As meninas vão à escola" />
      <Rotulo t={g} em={mais} ate={de + dur + 1} nome="Mais mulheres que homens" sub="Nas universidades de vários deles" />
    </AbsoluteFill>
  );
};

export const J4AlAzhar: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur)}><CeuAf id="azhar" hora="tarde" /><rect y="860" width={W} height="220" fill="#d8c8a8" /><Mesquita x={960} y={880} s={1.6} cupula="#c8b89a" /></Palco>
      <Rotulo t={g} em={de + 0.3} ate={de + dur + 1} nome="Universidade de Al-Azhar" sub="Cairo, Egito · referência do Islã sunita" lado="dir" />
      <Frase t={g} em={w("disse que a proibicao")} ate={de + dur + 1} texto="A proibição contraria a própria lei islâmica." fonte="Al-Azhar" tam={56} />
    </AbsoluteFill>
  );
};

export const J5Condenam: Cena = ({ de, dur }) => {
  const g = useG(de), lid = w("e ate um dos lideres"), saiu = w("pouco depois ele deixou");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - entre(g, lid - 0.3, lid + 0.3) }}>
        <MapaAf mundo lon={48} lat={30} z={2.2} cor={pinta(g, { SAU: ["#6a9a5a", de + 0.3], QAT: ["#6a9a5a", de + 0.8], TUR: ["#6a9a5a", de + 1.3], AFG: [VERMELHO, de] })}
          filhos={(zz) => <><NomeMapa mapa={MUNDO} lon={45} lat={23} z={zz} g={g} em={de + 0.3} texto="Arábia Saudita" tam={32} /><NomeMapa mapa={MUNDO} lon={51.2} lat={26.8} z={zz} g={g} em={de + 0.8} texto="Catar" tam={28} /><NomeMapa mapa={MUNDO} lon={35} lat={39} z={zz} g={g} em={de + 1.3} texto="Turquia" tam={32} /></>} />
        <Rotulo t={g} em={de + 0.6} ate={lid} nome="Condenaram o fechamento" sub="Das universidades para mulheres" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: entre(g, lid - 0.3, lid + 0.3) }}>
        <Palco {...foco(960, 600, 1.2)}><rect width={W} height={H} fill="#3a342c" /><P id="taliba" fuzil={false} chapeuAf="turbante" corTurbante="#e8e4da" x={960} y={1050} s={1.15} fala={boca(g, g < saiu)} piscar={pisca(g)} gesto={0.2} /></Palco>
        <Rotulo t={g} em={lid + 0.3} ate={de + dur + 1} nome="Um líder do próprio Talibã" sub="Pede a reabertura das escolas, 2025" />
        <Grande g={g} em={saiu} ate={de + dur + 1} texto="Pouco depois, deixa o país" y={180} tam={66} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Uma das causas: fundo próprio + título. */
const Causa: React.FC<{ de: number; dur: number; n: string; titulo: string; sub: string; fundo: React.ReactNode; escuro?: number }> = ({ de, dur, n, titulo, sub, fundo, escuro = 0.55 }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <Palco z={lento(g, de, dur, 1.04, 1.12)}>{fundo}</Palco>
      <Escuro k={escuro} />
      <div style={{ position: "absolute", left: 120, top: 110, fontFamily: SERIF, color: PAPEL, opacity: entre(g, de + 0.2, de + 0.8), maxWidth: 1400 }}>
        <div style={{ fontSize: 40, letterSpacing: 10, color: DOURADO, fontWeight: 700 }}>{n}</div>
        <div style={{ fontSize: 86, fontWeight: 700, lineHeight: 1.05, marginTop: 10 }}>{titulo}</div>
        <div style={{ fontSize: 44, fontWeight: 600, marginTop: 18, opacity: entre(g, de + 1, de + 1.6) }}>{sub}</div>
      </div>
    </AbsoluteFill>
  );
};

export const J6Resposta: Cena = ({ de, dur }) => {
  const g = useG(de);
  return <AbsoluteFill><FundoEscuro g={g} /><Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="A resposta está nos últimos cem anos" y={440} tam={74} /></AbsoluteFill>;
};
export const J6Cima: Cena = (p) => { const g = useG(p.de); return <Causa {...p} n="1 · DE CIMA PARA BAIXO" titulo="Mudanças rápidas demais, às vezes à força" sub="Primeiro um rei, depois os comunistas" fundo={<g><Palacio t={g} /><P id="amanullah" x={700} y={1040} s={1.1} /><F f="oficialAfg" fuzil x={1200} y={1040} s={1.05} virado /></g>} />; };

export const J7Potencias: Cena = ({ de, dur }) => {
  const g = useG(de), sov = w("os sovieticos que invadiram"), eua = w("os americanos e os sauditas"), pak = w("o paquistao que ajudou");
  return (
    <AbsoluteFill>
      <MapaAf mundo lon={58} lat={34} z={2.1} cor={pinta(g, { AFG: [AFG_VERDE, de], RUS: [SOV, sov], SAU: ["#6a9a5a", eua], PAK: ["#3a7a4a", pak] })}
        filhos={(zz) => <>
          <Linha mapa={MUNDO} pontos={[[65, 45], [67, 36.5]]} z={zz} k={entre(g, sov, sov + 1.2)} seta larg={11} cor={SOV} />
          <Linha mapa={MUNDO} pontos={[[20, 33], [45, 31], [64, 33]]} z={zz} k={entre(g, eua, eua + 1.4)} seta larg={10} cor="#2a4a8a" />
          <Linha mapa={MUNDO} pontos={[L("riad"), [62, 30]]} z={zz} k={entre(g, eua + 0.5, eua + 1.8)} seta larg={10} cor="#3a6a2a" />
          <Linha mapa={MUNDO} pontos={[[71, 30.5], [67, 32]]} z={zz} k={entre(g, pak, pak + 1.2)} seta larg={11} cor="#3a7a4a" />
        </>} />
      <div style={{ position: "absolute", left: 100, top: 90, fontFamily: SERIF, color: PAPEL, textShadow: "0 3px 12px #000" }}>
        <div style={{ fontSize: 38, letterSpacing: 10, color: DOURADO, fontWeight: 700 }}>2 · DE FORA PARA DENTRO</div>
        <div style={{ fontSize: 70, fontWeight: 700 }}>Potências estrangeiras</div>
      </div>
      <ListaG g={g} itens={[[sov, "Soviéticos: invadiram"], [eua, "EUA e sauditas: armaram os radicais"], [pak, "Paquistão: criou e protegeu o Talibã"]]} ate={de + dur + 1} x={100} y={640} tam={46} />
    </AbsoluteFill>
  );
};

export const J8Guerra: Cena = (p) => { const g = useG(p.de); return <Causa {...p} n="3 · QUARENTA ANOS" titulo="Mais de 40 anos de guerra" sub="Cidades, escolas e qualquer ideia de futuro destruídas" fundo={<Cabul t={g} epoca={1994} hora="cinza" />} />; };
export const J9Meninos: Cena = (p) => { const g = useG(p.de); return <Causa {...p} n="4 · OS CAMPOS" titulo="Uma geração de meninos" sub="Longe das famílias, com a leitura mais dura da religião" fundo={<Madraca t={g} />} />; };
export const J10Acordo: Cena = (p) => { const g = useG(p.de); return <Causa {...p} n="5 · DOHA, 2020" titulo="Um acordo de paz" sub="Sem nenhuma linha sobre as mulheres" fundo={<g><rect width={W} height={H} fill="#5a4a3e" /><Documento x={660} y={120} titulo="Acordo de Doha" t={g - p.de} linhas={10} larg={600} alt={800} /></g>} />; };

export const J11Elas: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <Palco z={1}>{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={entre(g, de + 0.3 + i * 0.3, de + 0.9 + i * 0.3)}>{i === 2 ? <P id="burca" x={560 + i * 200} y={1000} s={0.7} /> : <F f={["menina1920", "mulher60", "", "mulher", "menina1920"][i] as "mulher"} cor={i === 4 ? "#1e1e22" : undefined} veu={i === 4 ? "#f4f2ec" : undefined} x={560 + i * 200} y={1000} s={0.7} />}</g>)}</Palco>
      <Grande g={g} em={de + 0.2} ate={de + dur + 1} texto="Em cada virada, quem pagou primeiro foram elas" y={180} tam={66} />
    </AbsoluteFill>
  );
};

export const J12Final: Cena = ({ de, dur }) => {
  const g = useG(de), rainha = w("quase cem anos antes"), med = w("a menina so queria");
  const fant = entre(g, rainha + 0.5, rainha + 2.5) * (1 - entre(g, med, med + 1.5));
  return (
    <AbsoluteFill>
      <Palco {...viagem([960, 600, 1.05], [1000, 620, 1.3], entre(g, de, de + dur))}>
        <Cabul t={g} epoca={2021} hora="tarde" />
        <P id="menina" x={300 + 60 * (g - de)} y={1000} s={0.85} anda={g * 0.7} piscar={pisca(g)} />
        <g opacity={0.55 * fant}><P id="soraya" x={1400} y={1000} s={0.95} /></g>
      </Palco>
      <Sepia k={0.3 * fant} />
      <Data t={g} em={de + 0.3} ate={rainha} linha1="23 de março de 2022" linha2="Cabul" />
      <Rotulo t={g} em={rainha + 0.5} ate={med} nome="Quase cem anos antes" sub="Na mesma cidade, uma rainha tirou o véu" lado="dir" />
      <Frase t={g} em={med} ate={de + dur + 1} texto="“Eu só queria estudar para ser médica.”" tam={60} />
    </AbsoluteFill>
  );
};

export const J13CTA: Cena = ({ de, dur }) => {
  const g = useG(de), insc = w("se inscreve no canal");
  return (
    <AbsoluteFill>
      <FundoEscuro g={g} />
      <div style={{ position: "absolute", top: 260, width: W, textAlign: "center", fontFamily: SERIF, color: PAPEL, opacity: vis(g, de + 0.3, insc, 0.6) }}>
        <div style={{ fontSize: 40, letterSpacing: 8, color: DOURADO, fontWeight: 700 }}>NOS COMENTÁRIOS</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 30, padding: "0 160px", lineHeight: 1.15 }}>O que o mundo ainda pode fazer pelas meninas do Afeganistão?</div>
      </div>
      <div style={{ position: "absolute", top: 420, width: W, textAlign: "center", fontFamily: SERIF, opacity: entre(g, insc, insc + 0.6) }}>
        <div style={{ display: "inline-block", background: VERMELHO, color: "#fff", fontSize: 64, fontWeight: 700, padding: "18px 60px", borderRadius: 14, transform: `scale(${1 + 0.04 * Math.sin(g * 4)})` }}>Inscreva-se</div>
        <div style={{ fontSize: 44, color: PAPEL, marginTop: 40, opacity: entre(g, w("o proximo video"), w("o proximo video") + 0.6) }}>O próximo vídeo já está sendo preparado.</div>
      </div>
    </AbsoluteFill>
  );
};
