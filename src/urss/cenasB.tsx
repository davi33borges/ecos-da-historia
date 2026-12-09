// Capítulo 3 (Consertar a máquina), 4 (Chernobyl) e 5 (A abertura).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, entre, W, H } from "../roma2d/kit16";
import { w } from "./tempo";
import { Cena, useG, vis, chave, pisca, Papel, Grande, ListaG, Escuro, Carimbo, Rotulo, Data, Conceito, Frase, Numero, MapaPaises, NomeMapa, Pino, Linha, URSS, EUROPA, REPUBLICAS, PACTO, VERM_SOV, LUGAR, mistura, SERIF, DOURADO, VERMELHO, TINTA, PAPEL } from "./base";
import { Kremlin, TV, Escritorio, Mesa, Loja, Muro, Usina, Tanque, Multidao, CeuU, Bandeira, Montanhas, Helicoptero, Aviao, SaoBasilio, Documento } from "./cenarios";
import { Fabrica, Espaco, Retrato, GraficoLinha, Politburo } from "./objetos";
import { Prego, Garrafa, Onibus, Predios, ONU, Missil, Jornal, Livros, Avoska } from "./objetos2";
import { Pessoa1990 } from "./Pessoa1990";
import { ELENCO_URSS as E } from "./elenco";
import { Cap } from "./cenasA";

const v = (id: keyof typeof E) => E[id].visual;
const boca = (g: number, ativo = true) => (ativo ? Math.max(0, Math.sin(g * 11) * 0.5 + Math.sin(g * 7.3) * 0.4) : 0);
const S: React.FC<{ z?: number; x?: number; y?: number; children: React.ReactNode }> = (p) => <Camera z={p.z} x={p.x} y={p.y}>{p.children}</Camera>;
const lento = (g: number, de: number, dur: number, a = 1.03, b = 1.1) => a + (b - a) * entre(g, de, de + dur);

// ───────────── CAPÍTULO 3 ─────────────
export const D1Cap3: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="TRÊS" titulo="Consertar a máquina" fundo={<Fabrica t={g} />} />; };

export const D2Plano: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#2e2620" }}>
      <S z={lento(g, de, dur)}><Documento x={160} y={130} titulo="ГОСПЛАН · PLANO" t={g - de} linhas={14} larg={640} alt={820} rot={-3} /></S>
      <Conceito t={g} em={w("decidido por um plano")} ate={de + dur + 1} titulo="Economia planejada" texto="Moscou decide o que cada fábrica produz e quanto custa" lado="dir" />
      <ListaG g={g} itens={[[w("quantos sapatos"), "Sapatos"], [w("quantas toneladas de aco"), "Toneladas de aço"], [w("quantos tratores"), "Tratores"]]} ate={de + dur + 1} x={1180} y={460} tam={56} />
      <Rotulo t={g} em={w("o gosplan")} ate={w("quantos sapatos")} nome="Gosplan" sub="O órgão que planejava tudo" />
      <Carimbo g={g} em={w("e nao mudam por decadas")} ate={de + dur + 1} texto="PREÇOS FIXOS" x={1220} y={800} />
    </AbsoluteFill>
  );
};

export const D3Pregos: Cena = ({ de, dur }) => {
  const g = useG(de), ton = w("medida em toneladas"), qtd = w("se a meta e em quantidade");
  const kG = entre(g, ton + 0.8, ton + 1.6), kP = entre(g, qtd + 0.6, qtd + 1.6);
  return (
    <AbsoluteFill><Papel />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g opacity={kG}><Prego x={560} y={180} s={2.2 * kG} rot={8} /></g>
        {kP > 0 && Array.from({ length: 40 }, (_, i) => <Prego key={i} x={1100 + (i % 8) * 80} y={300 + Math.floor(i / 8) * 110} s={0.22 * kP} rot={(i * 37) % 60 - 30} />)}
      </svg>
      <Rotulo t={g} em={ton} ate={de + dur + 1} nome="Meta em toneladas" sub="Pregos gigantes, que ninguém usa" />
      <Rotulo t={g} em={qtd} ate={de + dur + 1} nome="Meta em quantidade" sub="Pregos minúsculos" lado="dir" />
      <Grande g={g} em={w("na pratica o plano erra")} ate={ton} texto="O plano erra o tempo todo" y={440} cor={TINTA} />
      <Carimbo g={g} em={w("a meta e cumprida")} ate={de + dur + 1} texto="META CUMPRIDA" x={700} y={60} />
    </AbsoluteFill>
  );
};

export const D4Filas: Cena = ({ de, dur }) => {
  const g = useG(de), sac = w("guardam uma sacola");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)} x={-40 * entre(g, de, de + dur)}>
        <Loja t={g} />
        {Array.from({ length: 9 }, (_, i) => <Pessoa1990 key={i} x={260 + i * 135} y={910 + (i % 2) * 12} s={0.78} virado traje={i % 2 ? "vestido" : "casaco"} cor={["#4a4440", "#5a4a42", "#3e4450", "#6a5040"][i % 4]} penteado={i % 2 ? "lenco" : "curto"} corLenco={["#8a3a34", "#3a5a8a", "#5a7a3a"][i % 3]} cabelo="#4a3a2c" chapeu90={i % 2 ? undefined : "ushanka"} respira={g * 0.3 + i * 0.4} piscar={pisca(g, i)} />)}
        <g opacity={entre(g, sac, sac + 0.6)}><Avoska x={1640} y={640} s={1.6} /></g>
      </S>
      <ListaG g={g} itens={[[w("carne"), "Carne"], [w("sabao"), "Sabão"], [w("papel higienico"), "Papel higiênico"], [w("roupas decentes"), "Roupas decentes"]]} ate={w("as filas viram")} x={100} y={100} tam={56} />
      <Numero t={g} em={w("mais de dez anos por um carro")} ate={sac} valor={10} prefixo="+ de " sufixo=" anos" rotulo="de espera por um carro" y={130} tam={120} />
      <Conceito t={g} em={sac + 0.3} ate={de + dur + 1} rotulo="A VIDA REAL" titulo="Avoska" texto="A sacola de rede que todo mundo levava, “vai que…”" lado="dir" />
    </AbsoluteFill>
  );
};

export const D5Ditado: Cena = ({ de, dur }) => {
  const g = useG(de), sap = w("o pais que mandou o primeiro homem");
  return (
    <AbsoluteFill>
      {g < sap ? <S z={lento(g, de, sap - de)}><Fabrica t={g} />
        {Array.from({ length: 4 }, (_, i) => <Pessoa1990 key={i} x={400 + i * 360} y={960} s={0.85} traje="casaco" cor="#3a4a5a" calca="#2e3440" cabelo="#4a3a2c" penteado="curto" chapeu90="boneOperario" cabeca={-6 + i * 3} piscar={pisca(g, i)} respira={g * 0.25 + i} />)}</S>
        : <S z={lento(g, sap, de + dur - sap, 1, 1.08)}><Espaco t={g} /></S>}
      <Frase t={g} em={w("eles fingem que nos pagam")} ate={sap} texto="“Eles fingem que nos pagam, e a gente finge que trabalha.”" fonte="Ditado soviético" />
      <Grande g={g} em={sap} ate={de + dur + 1} texto="Foguetes, sim. Sapatos, não." y={180} tam={80} />
    </AbsoluteFill>
  );
};

export const D6Armas: Cena = ({ de, dur }) => {
  const g = useG(de), deb = w("as estimativas vao");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}>
        <CeuU id="desf" topo="#7a8ea4" base="#d8d4cc" />
        <SaoBasilio x={1500} y={430} s={0.8} />
        <rect x="-200" y="800" width="2400" height="400" fill="#6a5e56" />
        <Missil x={-500 + 1600 * entre(g, de, de + dur)} y={860} s={1} t={g} />
        <Tanque x={-1300 + 1600 * entre(g, de, de + dur)} y={960} s={0.8} t={g} />
      </S>
      <ListaG g={g} itens={[[w("tanques misseis"), "Tanques"], [w("misseis submarinos"), "Mísseis"], [w("submarinos"), "Submarinos"], [w("e foguetes"), "Foguetes"]]} ate={deb} x={100} y={100} tam={56} />
      <Numero t={g} em={deb} ate={de + dur + 1} valor={25} prefixo="15% a " sufixo="%" rotulo="de tudo o que o país produzia" y={140} tam={110} />
      <Carimbo g={g} em={deb + 1.2} ate={de + dur + 1} texto="EM DEBATE" x={1300} y={420} />
    </AbsoluteFill>
  );
};

export const D7Afeganistao: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)} x={-40 * entre(g, de, de + dur)}>
        <Montanhas t={g} />
        <Helicoptero x={-200 + 900 * entre(g, de, de + dur)} y={260} s={0.8} t={g} />
        <Tanque x={1300} y={920} s={0.7} t={g} />
        {[0, 1, 2].map((i) => <Pessoa1990 key={i} x={600 + i * 160} y={960} s={0.7} {...v("soldado")} anda={g * 0.6 + i * 0.3} />)}
      </S>
      <Data t={g} em={w("presa numa guerra no afeganistao")} ate={de + dur + 1} linha1="1979 – 1989" linha2="Guerra do Afeganistão" />
      <Rotulo t={g} em={w("deveria durar meses")} ate={w("ao todo quase")} nome="Deveria durar meses" sub="Durou quase dez anos" />
      <Numero t={g} em={w("quase quinze mil soldados")} ate={de + dur + 1} valor={15000} prefixo="~" rotulo="soldados soviéticos mortos" y={620} />
    </AbsoluteFill>
  );
};

export const D8Perestroika: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><Escritorio t={g} /><Pessoa1990 x={560} y={1060} s={1.35} {...v("gorbachev")} gesto={0.3 + 0.2 * Math.sin(g * 1.5)} fala={boca(g, false)} piscar={pisca(g)} respira={g * 0.3} /></S>
      <Conceito t={g} em={w("de perestroika")} ate={de + dur + 1} titulo="Perestroika" texto="“Reconstrução”: afrouxar o plano aos poucos" lado="dir" />
      <ListaG g={g} itens={[[w("deixar as fabricas"), "Fábricas decidem mais"], [w("permitir pequenos negocios"), "Pequenos negócios privados"], [w("como restaurantes"), "Restaurantes, oficinas"]]} ate={de + dur + 1} x={1040} y={560} tam={48} />
    </AbsoluteFill>
  );
};

export const D9Vodca: Cena = ({ de, dur }) => {
  const g = useG(de), camp = w("lanca uma campanha contra o alcool");
  return (
    <AbsoluteFill><Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}><Garrafa x={620} y={620} s={1.5 + 0.05 * entre(g, de, de + dur)} riscada={entre(g, camp, camp + 0.8)} /></svg>
      <Grande g={g} em={w("e da muito errado")} ate={camp - 0.3} texto="E dá muito errado." y={420} tam={92} />
      <Data t={g} em={camp - 0.4} ate={de + dur + 1} linha1="Maio de 1985" linha2="A campanha contra o álcool" />
      <ListaG g={g} itens={[[w("o preco da vodca sobe"), "Vodca mais cara"], [w("vendem menos"), "Menos horas de venda"], [w("vinhedos inteiros"), "Vinhedos arrancados"]]} ate={de + dur + 1} x={1050} y={420} tam={56} />
    </AbsoluteFill>
  );
};

export const D10Acucar: Cena = ({ de, dur }) => {
  const g = useG(de), ac = w("o acucar"), imp = w("e o governo perde");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.1, 1.3)} y={-60}><Loja t={g} vazia /></S>
      <Rotulo t={g} em={w("as pessoas nao param de beber")} ate={ac} nome="Bebida feita em casa" sub="As pessoas não param de beber" />
      <Grande g={g} em={ac} ate={imp} texto="Some o açúcar" y={200} tam={96} />
      <Numero t={g} em={imp + 0.3} ate={de + dur + 1} valor={0} prefixo="Impostos da vodca: " rotulo="uma das maiores fontes de dinheiro do governo" y={220} tam={70} cor="#f08a7a" />
    </AbsoluteFill>
  );
};

export const D11Petroleo: Cena = ({ de, dur }) => {
  const g = useG(de), cai = w("o preco do petroleo no mundo despenca");
  return (
    <AbsoluteFill><Papel escuro />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <GraficoLinha x={360} y={300} larg={1200} alt={440} valores={[0.95, 1, 0.92, 0.9, 0.82, 0.42, 0.36, 0.45]} rotX={["1980", "", "1982", "", "1984", "", "1986", ""]} k={entre(g, w("depende da venda de petroleo"), cai + 2.5)} titulo="Preço do petróleo" unidade="(ilustrativo)" />
      </svg>
      <Rotulo t={g} em={w("comprar comida e maquinas")} ate={cai} nome="Petróleo = comida" sub="Vendia petróleo para importar comida e máquinas" />
      <Carimbo g={g} em={w("cai mais da metade")} ate={de + dur + 1} texto="−50%" x={1380} y={560} tam={90} />
    </AbsoluteFill>
  );
};

export const D12Caixa: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.2, 1.4)} x={-240} y={260}><Kremlin t={g} /></S>
      <Escuro k={0.3} />
      <Grande g={g} em={de + 0.3} ate={w("e naquele mesmo ano")} texto="O caixa começa a secar" y={420} />
      <Data t={g} em={w("numa madrugada de abril")} ate={de + dur + 1} linha1="Abril de 1986" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 4 ─────────────
export const E1Cap4: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="QUATRO" titulo="Chernobyl" fundo={<Usina t={g} />} />; };

export const E2Mapa: Cena = ({ de, dur }) => {
  const g = useG(de);
  const [lon, lat, z] = chave(g, [[de, 50, 55, 1.2], [de + 3, 30.1, 51.4, 6]]);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={URSS} lon={lon} lat={lat} z={z} cor={(c) => (c === "UKR" ? "#c8584a" : REPUBLICAS.includes(c) ? VERM_SOV : undefined)}
        filhos={(zz) => <><Pino mapa={URSS} lon={30.1} lat={51.39} z={zz} g={g} em={de + 2.2} nome="Chernobyl" sub="Usina nuclear" /><NomeMapa mapa={URSS} lon={31.5} lat={49} z={zz} g={g} em={w("norte da ucrania")} texto="Ucrânia" cor="#f4ecda" /></>} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="26 de abril de 1986" linha2="1h23 da madrugada" />
    </AbsoluteFill>
  );
};

export const E3Explode: Cena = ({ de, dur }) => {
  const g = useG(de), bum = w("o reator numero quatro explode");
  const ex = entre(g, bum + 0.4, bum + 0.9), flash = Math.max(0, 1 - Math.abs(g - bum - 0.6) * 3);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)} x={0}><Usina t={g} explosao={ex} /></S>
      <AbsoluteFill style={{ background: "#fff2d0", opacity: flash * 0.8 }} />
      <Rotulo t={g} em={w("durante um teste")} ate={bum} nome="Teste de segurança" sub="Reator número 4" />
      <ListaG g={g} itens={[[w("o teto do predio voa"), "O teto voa"], [w("um incendio comeca"), "Incêndio"], [w("uma nuvem radioativa"), "Nuvem radioativa"]]} ate={de + dur + 1} x={100} y={100} tam={58} />
    </AbsoluteFill>
  );
};

export const E4Pripyat: Cena = ({ de, dur }) => {
  const g = useG(de), ev = w("a cidade so e evacuada"), nunca = w("eles nunca mais voltaram");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}>
        <Predios t={g} vazio={entre(g, nunca, nunca + 1)} />
        {g > ev && [0, 1].map((i) => <Onibus key={i} x={-400 + 2600 * entre(g, ev + i * 0.8, ev + 6 + i * 0.8)} y={930} s={0.9} t={g} />)}
        {g < ev && Array.from({ length: 4 }, (_, i) => <Pessoa1990 key={i} x={500 + i * 180} y={950} s={0.55 - (i % 2) * 0.08} traje={i % 2 ? "vestido" : "casaco"} cor={["#3a5a8a", "#8a3a34", "#5a7a3a"][i % 3]} cabelo="#5a4030" penteado="curto" anda={g * 0.8 + i * 0.3} />)}
      </S>
      <Rotulo t={g} em={w("a cidade mais proxima")} ate={ev} nome="Pripyat" sub="Quase 50 mil moradores" />
      <Rotulo t={g} em={w("as criancas vao para a escola")} ate={ev} nome="Dia normal" sub="As crianças vão para a escola" lado="dir" />
      <Numero t={g} em={ev} ate={w("disseram aos moradores")} valor={36} prefixo="+ de " sufixo=" horas" rotulo="até a evacuação" y={140} />
      <Frase t={g} em={w("disseram aos moradores")} ate={de + dur + 1} texto="“Só por três dias.”" carimbo="NUNCA VOLTARAM" />
    </AbsoluteFill>
  );
};

export const E5Bombeiros: Cena = ({ de, dur }) => {
  const g = useG(de), liq = w("depois deles centenas");
  return (
    <AbsoluteFill>
      {g < liq ? <S z={lento(g, de, liq - de)}><Usina t={g} explosao={1} />
        {[0, 1, 2].map((i) => <Pessoa1990 key={i} x={520 + i * 220} y={960} s={0.7} {...v("bombeiro")} gesto={0.5} anda={g * 0.4 + i * 0.4} />)}</S>
        : <MapaPaises mapa={URSS} lon={30.1} lat={51.39} z={22} cor={(c) => (c === "UKR" ? "#c8584a" : c === "BLR" ? VERM_SOV : undefined)}
          filhos={(z) => { const [x, y] = URSS.proj(30.1, 51.39), r = (URSS.proj(30.1 + 30 / 69.4, 51.39)[0] - x); return <><circle cx={x} cy={y} r={r * entre(g, w("zona de exclusao"), w("zona de exclusao") + 1.5)} fill="#e0c030" fillOpacity="0.25" stroke="#2a1a10" strokeWidth={4 / z} strokeDasharray={`${12 / z} ${8 / z}`} /><Pino mapa={URSS} lon={30.1} lat={51.39} z={z} g={g} em={liq} nome="Chernobyl" /></>; }} />}
      <Rotulo t={g} em={w("os primeiros a chegar")} ate={liq} nome="Os bombeiros" sub="No telhado do reator, sem proteção" />
      <Numero t={g} em={w("vinte e oito bombeiros")} ate={liq} valor={28} rotulo="morrem por causa da radiação" y={160} />
      <Conceito t={g} em={w("os liquidadores")} ate={de + dur + 1} rotulo="QUEM LIMPOU" titulo="Os liquidadores" texto="Centenas de milhares de soldados, mineiros e trabalhadores" />
      <Numero t={g} em={w("zona de exclusao")} ate={de + dur + 1} valor={30} sufixo=" km" rotulo="zona de exclusão, até hoje" x={1450} y={700} />
    </AbsoluteFill>
  );
};

export const E6Silencio: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.3, 1.45)} x={-240} y={260}><Kremlin t={g} /></S>
      <Escuro k={0.45} />
      <Grande g={g} em={de + 0.5} ate={de + dur + 1} texto="Silêncio." sub="A primeira reação de Moscou" tam={120} />
    </AbsoluteFill>
  );
};

export const E7Suecia: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("os alarmes disparam");
  const nuvem: [number, number][] = [[30.1, 51.4], [27, 54], [23, 57], [19.5, 59.6], [18.2, 60.4]];
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={24} lat={56} z={1.8} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : c === "SWE" ? "#e8d8a8" : undefined)}
        filhos={(z) => <><Linha mapa={EUROPA} pontos={nuvem} z={z} k={entre(g, de, t0)} cor="#e0c030" larg={34} />
          <Pino mapa={EUROPA} lon={30.1} lat={51.39} z={z} g={g} em={de} nome="Chernobyl" />
          <Pino mapa={EUROPA} lon={18.17} lat={60.4} z={z} g={g} em={t0} nome="Forsmark" sub="Usina nuclear, Suécia" lado={-1} /></>} />
      <Numero t={g} em={w("a mais de mil quilometros")} ate={w("os suecos acham")} valor={1000} prefixo="+ de " sufixo=" km" rotulo="de distância" y={760} />
      <Rotulo t={g} em={w("os suecos acham")} ate={w("a radiacao esta vindo")} nome="“O vazamento é nosso?”" sub="Procuram e não acham nada" />
      <Frase t={g} em={w("a radiacao esta vindo")} ate={de + dur + 1} texto="Vinha do outro lado do mar Báltico" />
    </AbsoluteFill>
  );
};

export const E8Noticia: Cena = ({ de, dur }) => {
  const g = useG(de), gb = w("gorbachev so fala");
  return (
    <AbsoluteFill style={{ background: "#241c16" }}>
      <S z={lento(g, de, dur)}>
        <TV x={480} y={180} s={1} t={g} chiado={0.05}>
          {g < gb ? <g><rect width="960" height="620" fill="#2a3a5a" /><Pessoa1990 x={480} y={1000} s={1.4} traje="terno" cor="#2e3036" cabelo="#4a3a2c" penteado="repartido" fala={boca(g)} piscar={pisca(g)} /><rect y="500" width="960" height="120" fill="#1a2440" /><text x="40" y="575" fontFamily={SERIF} fontWeight={700} fontSize="48" fill="#f0e6c8">ВРЕМЯ</text></g>
            : <g transform="scale(0.5)"><Escritorio t={g} /><Pessoa1990 x={960} y={1060} s={1.4} {...v("gorbachev")} fala={boca(g)} piscar={pisca(g)} /><Mesa x={960} y={840} larg={760} /></g>}
        </TV>
      </S>
      <Rotulo t={g} em={w("uma nota curta")} ate={gb} nome="Uma nota de segundos" sub="No meio do jornal da noite" />
      <Numero t={g} em={gb} ate={de + dur + 1} valor={18} sufixo=" dias" rotulo="até Gorbachev falar em rede nacional" x={1500} y={160} />
    </AbsoluteFill>
  );
};

export const E9Causa: Cena = ({ de, dur }) => {
  const g = useG(de), duas = w("mostrou duas coisas");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.15, 1.35)} y={160}><Escritorio t={g} /><Pessoa1990 x={960} y={1060} s={1.4} {...v("gorbachev")} oculos="aro" piscar={pisca(g)} respira={g * 0.3} /></S>
      <Frase t={g} em={w("talvez tenha sido")} ate={duas} texto="Chernobyl talvez tenha sido a verdadeira causa da queda da União Soviética." fonte="Gorbachev, 2006 (resumo)" tam={50} />
      <ListaG g={g} itens={[[w("que o sistema mentia"), "O sistema mentia até sobre o que matava"], [w("e que com a mentira"), "Com a mentira, nada ia mudar"]]} ate={w("glasnost")} x={100} y={120} tam={50} />
      <Conceito t={g} em={w("glasnost")} ate={de + dur + 1} titulo="Glasnost" texto="“Transparência”: deixar o povo falar dos problemas" lado="dir" />
    </AbsoluteFill>
  );
};

// ───────────── CAPÍTULO 5 ─────────────
export const F1Cap5: Cena = (p) => { const g = useG(p.de); return <Cap {...p} numero="CINCO" titulo="A abertura" fundo={<><Escritorio t={g} /><Livros x={960} y={900} s={2} k={1} /></>} />; };

export const F2Abertura: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill style={{ background: "#2a221c" }}>
      <S z={lento(g, de, dur)}>
        <Livros x={380} y={900} s={1.6} k={entre(g, w("livros proibidos"), w("livros proibidos") + 1.5)} />
        <Jornal x={760} y={160} s={0.9} nome="ПРАВДА" manchete="Filas, corrupção e acidentes" k={entre(g, w("os jornais passam"), w("os jornais passam") + 0.6)} />
        <Jornal x={1260} y={220} s={0.85} nome="ОГОНЁК" manchete="Os crimes de Stalin" rot={4} k={entre(g, w("dos crimes de stalin"), w("dos crimes de stalin") + 0.6)} />
      </S>
      <Grande g={g} em={w("e o povo fala")} ate={w("livros proibidos")} texto="E o povo fala." y={420} tam={100} />
      <ListaG g={g} itens={[[w("livros proibidos"), "Livros proibidos"], [w("filmes que estavam"), "Filmes engavetados"], [w("os jornais passam"), "Jornais livres"]]} ate={w("pela primeira vez")} x={80} y={100} tam={52} />
      <Rotulo t={g} em={w("milhares de presos politicos")} ate={de + dur + 1} nome="Milhares de presos políticos" sub="Libertados" />
    </AbsoluteFill>
  );
};

export const F3Mentira: Cena = ({ de, dur }) => {
  const g = useG(de), nao = w("elas nao querem um comunismo melhor");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><CeuU id="prot" topo="#7a8090" base="#c8c4bc" /><rect x="-200" y="300" width="2400" height="500" fill="#a89a84" /><Multidao t={g} y={720} n={40} agita={0.8} bandeiras={6} /></S>
      <Rotulo t={g} em={w("gorbachev nao tinha previsto")} ate={nao} nome="O que Gorbachev não previu" sub="O tamanho da mentira" />
      <Grande g={g} em={nao} ate={w("muitas passam")} texto="Um comunismo melhor?" y={300} tam={80} />
      <Grande g={g} em={w("muitas passam")} ate={de + dur + 1} texto="Comunismo nenhum." y={300} tam={100} />
    </AbsoluteFill>
  );
};

export const F4Rust: Cena = ({ de, dur }) => {
  const g = useG(de), t0 = w("decola da finlandia");
  const rota: [number, number][] = [[24.94, 60.17], [27.5, 59.4], [31, 58.3], [34.5, 56.9], [37.62, 55.75]];
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={31} lat={57.6} z={2.3} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : c === "FIN" ? "#e8dcb8" : undefined)}
        filhos={(z) => { const k = entre(g, t0, w("e pousa numa ponte")); return <><Linha mapa={EUROPA} pontos={rota} z={z} k={k} cor="#f4ecda" larg={8} tracejada />
          <Pino mapa={EUROPA} lon={24.94} lat={60.17} z={z} g={g} em={t0 - 0.5} nome="Helsinque" lado={-1} />
          <Pino mapa={EUROPA} lon={37.62} lat={55.75} z={z} g={g} em={w("e pousa numa ponte")} nome="Moscou" sub="Praça Vermelha" /></>; }} />
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="28 de maio de 1987" />
      <Rotulo t={g} em={w("chamado mathias rust")} ate={de + dur + 1} nome="Mathias Rust" sub="Alemão, 18 anos, num avião de passeio" />
      <Frase t={g} em={w("o mais vigiado do mundo")} ate={w("e pousa numa ponte")} texto="O espaço aéreo mais vigiado do mundo" />
    </AbsoluteFill>
  );
};

export const F5Pouso: Cena = ({ de, dur }) => {
  const g = useG(de), aut = w("comeca a dar autografos"), k = entre(g, de, aut - 0.5);
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}>
        <CeuU id="pv2" topo="#6a8ab0" base="#dce0e0" /><SaoBasilio x={1400} y={420} s={1} /><rect x="-200" y="880" width="2400" height="400" fill="#7a6e66" />
        <Aviao x={-200 + 1300 * k} y={820 - 300 * (1 - k)} s={1.3} rot={-8 * (1 - k)} t={g} />
        {g > aut - 0.5 && <><Pessoa1990 x={880} y={930} s={0.6} {...v("rust")} gesto={0.4} virado />{[0, 1, 2, 3].map((i) => <Pessoa1990 key={i} x={420 + i * 110} y={940} s={0.55} traje={i % 2 ? "vestido" : "casaco"} cor={["#3a5a8a", "#8a6a3a", "#5a3a4a"][i % 3]} penteado="curto" cabelo="#5a4030" />)}</>}
      </S>
      <Rotulo t={g} em={w("ao lado da praca vermelha")} ate={aut} nome="Ao lado da Praça Vermelha" sub="Moscou" />
      <Rotulo t={g} em={aut} ate={de + dur + 1} nome="Autógrafos" sub="Para os turistas" lado="dir" />
    </AbsoluteFill>
  );
};

export const F6Vexame: Cena = ({ de, dur }) => {
  const g = useG(de), op = w("para gorbachev e uma oportunidade"), dem = w("para demitir");
  return (
    <AbsoluteFill>
      {g < op ? <><Papel escuro /><Grande g={g} em={de + 0.2} ate={op} texto="Furado por um garoto" sub="Num avião de quatro lugares" tam={92} /></>
        : <S z={lento(g, op, de + dur - op)}><rect x="-200" y="-200" width="2400" height="1500" fill="#4a3a30" />
          {Array.from({ length: 6 }, (_, i) => <g key={i} opacity={1 - entre(g, dem + 0.5 + i * 0.3, dem + 1 + i * 0.3) * 0.75}><Pessoa1990 x={360 + i * 240} y={980} s={0.85} traje="telegrafista" cor="#56603e" calca="#4a5236" cabelo={["#c8c4bc", "#8a8680"][i % 2]} penteado="penteadoTras" chapeu90="quepeSov" platinas="#c9a040" medalhas={6 + i} idade={1} /></g>)}</S>}
      <Grande g={g} em={op} ate={dem} texto="Uma oportunidade" y={140} tam={80} />
      <Rotulo t={g} em={dem} ate={de + dur + 1} nome="Demitidos" sub="O ministro da Defesa e dezenas de generais" />
    </AbsoluteFill>
  );
};

export const F7Reykjavik: Cena = ({ de, dur }) => {
  const g = useG(de), trat = w("mas no ano seguinte");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}>
        <rect x="-200" y="-200" width="2400" height="1500" fill="#d8d0c0" /><rect x="1240" y="140" width="420" height="320" fill="#8aa4bc" stroke="#f4f0e6" strokeWidth="18" />
        <Pessoa1990 x={640} y={1040} s={1.15} {...v("gorbachev")} fala={boca(g, Math.sin(g * 0.8) > 0)} piscar={pisca(g)} gesto={0.2} />
        <Pessoa1990 x={1280} y={1040} s={1.15} {...v("reagan")} virado fala={boca(g + 1, Math.sin(g * 0.8) < 0)} piscar={pisca(g, 1)} gesto={0.2} />
        <Mesa x={960} y={820} larg={900} papeis />
      </S>
      <Data t={g} em={w("em outubro de mil novecentos e oitenta e seis")} ate={trat} linha1="Outubro de 1986" linha2="Reykjavik, Islândia" />
      <Rotulo t={g} em={w("ronald reagan se encontram")} ate={trat} nome="Ronald Reagan" sub="Presidente dos Estados Unidos" lado="dir" />
      <Frase t={g} em={w("a eliminacao de todas")} ate={w("o acordo nao sai")} texto="Eliminar todas as armas nucleares?" />
      <Carimbo g={g} em={w("o acordo nao sai")} ate={trat} texto="SEM ACORDO" x={720} y={360} />
      <Conceito t={g} em={trat} ate={de + dur + 1} rotulo="1987" titulo="Tratado INF" texto="Pela primeira vez, uma categoria inteira de mísseis nucleares é eliminada" />
    </AbsoluteFill>
  );
};

export const F8Derrube: Cena = ({ de, dur }) => {
  const g = useG(de), fr = w("senhor gorbachev derrube");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur, 1.02, 1.15)}><Muro t={g} noite={false} />
        <rect x="760" y="640" width="400" height="300" fill="#6a5a4e" /><Pessoa1990 x={960} y={660} s={0.9} {...v("reagan")} gesto={g > fr ? 0.7 : 0.2} fala={boca(g, g > fr - 3)} piscar={pisca(g)} /></S>
      <Data t={g} em={de + 0.3} ate={fr} linha1="12 de junho de 1987" linha2="Berlim Ocidental" />
      <Frase t={g} em={fr} ate={w("na epoca quase ninguem")} texto="“Senhor Gorbachev, derrube este muro!”" fonte="Ronald Reagan" />
      <Rotulo t={g} em={w("na epoca quase ninguem")} ate={de + dur + 1} nome="Quase ninguém leva a sério" sub="O muro parece eterno" />
    </AbsoluteFill>
  );
};

export const F9Custo: Cena = ({ de, dur }) => {
  const g = useG(de);
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={24} lat={51} z={1.7} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : PACTO.includes(c) ? "#d0685a" : undefined)}
        filhos={(z) => <>{PACTO.map((c, i) => { const p = EUROPA.CENTRO[c]; return p && <g key={c} transform={`translate(${p[0]} ${p[1]}) scale(${0.4 / z})`} opacity={entre(g, w("custa caro") + i * 0.15, w("custa caro") + 0.5 + i * 0.15)}><Tanque x={0} y={0} t={g} cor="#3e4630" /></g>; })}</>} />
      <ListaG g={g} itens={[[w("em dinheiro"), "Dinheiro"], [w("e em soldados"), "Soldados"]]} ate={de + dur + 1} x={100} y={140} tam={62} />
      <Grande g={g} em={w("ja nao tem nenhum dos dois")} ate={de + dur + 1} texto="Não sobra nenhum dos dois" y={800} tam={72} />
    </AbsoluteFill>
  );
};

export const F10ONU: Cena = ({ de, dur }) => {
  const g = useG(de), dir = w("cada povo tem o direito");
  return (
    <AbsoluteFill>
      <S z={lento(g, de, dur)}><ONU t={g} /><Pessoa1990 x={960} y={1080} s={1.2} {...v("gorbachev")} fala={boca(g)} gesto={0.25 + 0.15 * Math.sin(g * 1.3)} piscar={pisca(g)} /><Mesa x={960} y={860} larg={560} microfones={2} papeis={false} /></S>
      <Data t={g} em={de + 0.3} ate={de + dur + 1} linha1="Dezembro de 1988" linha2="ONU, Nova York" />
      <Numero t={g} em={w("quinhentos mil soldados")} ate={dir} valor={500000} prefixo="−" rotulo="soldados" x={1500} y={300} />
      <Frase t={g} em={dir} ate={de + dur + 1} texto="Cada povo tem o direito de escolher o seu caminho" />
    </AbsoluteFill>
  );
};

export const F11Tanques: Cena = ({ de, dur }) => {
  const g = useG(de), nv = w("os tanques nao vem mais");
  const cidades: [string, number, number][] = [["Varsóvia", ...LUGAR.varsovia], ["Budapeste", ...LUGAR.budapeste], ["Berlim Oriental", ...LUGAR.berlim]] as any;
  return (
    <AbsoluteFill>
      <MapaPaises mapa={EUROPA} lon={20} lat={51} z={2.2 + 0.2 * entre(g, de, de + dur)} cor={(c) => (REPUBLICAS.includes(c) ? VERM_SOV : PACTO.includes(c) ? mistura("#d0685a", "#e6c8a0", entre(g, nv, nv + 2)) : undefined)}
        filhos={(z) => <>{cidades.map(([n, lo, la], i) => <Pino key={n} mapa={EUROPA} lon={lo} lat={la} z={z} g={g} em={w(["em varsovia", "em budapeste", "ou em berlim oriental"][i], w("para quem estava"))} nome={n} lado={i === 2 ? -1 : 1} />)}</>} />
      <Grande g={g} em={nv} ate={de + dur + 1} texto="Os tanques não vêm mais." y={760} tam={84} />
    </AbsoluteFill>
  );
};
