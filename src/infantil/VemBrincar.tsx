// Clipe "Vem Brincar!" — cenas de cada linha das estrofes. O refrão vem fixo do Clipe.
import React from "react";
import { interpolate } from "remotion";
import { Clipe, Kid, type Cena, type Cenas } from "./Clipe";
import { Abelha, ArcoIris, Borboleta, Brinquedo, Castelo, Coelho, Coracao, Estrela, Flor, Formiga, Foguete, GuardaChuva, Lagoa, Lua, NuvemChuva, Passarinho, Pato, Poca, Sapo, Sol, Tenis } from "./Bichos";
import { Casa, Dia, Mancha, Noite, Planeta } from "./Cenario";
import { Bolinhas, Confete, Enfeites, Raios, Xadrez, type Musica } from "./kitInfantil";
import musicaJson from "../../public/infantil/vem-brincar/musica.json";

const S = Math.sin;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pulos = (t: number, freq = 1.6, alt = 120) => alt * Math.abs(S(Math.PI * t * freq));

const verso1: Cena[] = [
  { desenho: (c) => <><Dia t={c.t} /><Sol x={1450} y={interpolate(c.tl, [0, 2], [700, 300], cl)} s={1} t={c.t} /><Kid nome="Theo" x={700} s={1.1} passo={c.tl < 1.2 ? "parado" : "bracosCima"} c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} /><Sol x={1650} y={220} s={0.6} t={c.t} />{[0, 1, 2].map((i) => <Passarinho key={i} x={((c.tl * 260 + i * 520) % 2200) - 150} y={260 + i * 110 + S(c.t * 3 + i) * 30} s={0.8} t={c.t + i} cor={["#4cc9f0", "#ff70a6", "#ffd60a"][i]} />)}<Kid nome="Lia" x={960} s={1.1} passo="aceno" c={c} /></> },
  { z: 1.05, desenho: (c) => <><Bolinhas a="#ff8fab" b="#ffb3c6" ms={c.ms} /><Tenis x={600} y={520 - pulos(c.tl)} s={1.4} t={c.t} /><Tenis x={1150} y={560 - pulos(c.tl + 0.3)} s={1.4} t={c.t} cor="#3a86ff" /><Enfeites ms={c.ms} /><Kid nome="Gui" x={1560} s={0.95} passo="pulinho" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} /><Sol x={1650} y={200} s={0.55} t={c.t} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={((300 + i * 330 + c.tl * 120) % 2300) - 150} y={1010} s={0.85} passo="balanco" c={c} d={i * 0.1} />)}</> },
  { desenho: (c) => <><Dia t={c.t} /><Sol x={1650} y={180} s={0.5} t={c.t} /><Casa x={760} y={980} s={1.05} porta={interpolate(c.tl, [0.2, 1.2], [0, 1], cl)} /><Kid nome="Nina" x={1350} s={1} passo="aceno" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} colinas={["#95d5b2", "#74c69d"]} />{[200, 480, 760, 1160, 1440, 1720].map((x, i) => <Flor key={x} x={x} y={interpolate(c.tl, [i * 0.12, i * 0.12 + 0.5], [1200, 820 + (i % 2) * 60], cl)} s={1.1} t={c.t} cor={["#ff4f9a", "#ffd60a", "#ff7b00", "#8338ec", "#ff4f9a", "#3a86ff"][i]} />)}<Kid nome="Lia" x={960} s={0.95} passo="balanco" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} colinas={["#95d5b2", "#74c69d"]} /><Flor x={300} y={850} s={1.2} t={c.t} /><Flor x={1650} y={860} s={1.2} t={c.t} cor="#ffd60a" /><Abelha x={960 + 380 * Math.cos(c.tl * 2)} y={380 + 120 * S(c.tl * 4)} s={1.1} t={c.t} virar={S(c.tl * 2) > 0} /><Kid nome="Lia" x={960} s={1.05} passo="parado" c={c} /></> },
  { z: 1.15, desenho: (c) => <><Raios a="#ffd60a" b="#ffe55c" ms={c.ms} /><Kid nome="Lia" x={960} s={1.15} passo="pulinho" c={c} /><Abelha x={960 + 260 + 30 * S(c.tl * 6)} y={560 + 20 * S(c.tl * 9)} s={0.9} t={c.t} virar /><Enfeites ms={c.ms} /></> },
];

const verso2: Cena[] = [
  { desenho: (c) => <><Noite t={c.t} /><Estrela x={1450} y={250} s={1.3} t={c.t} /><Estrela x={400} y={200} s={0.7} t={c.t + 1} cor="#ffe55c" /><Kid nome="Gui" x={800} s={1.05} passo="aceno" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} colinas={["#95d5b2", "#74c69d"]} /><Flor x={250} y={820} s={1} t={c.t} />{[0, 1, 2, 3].map((i) => <Formiga key={i} x={((c.tl * 180 + i * 260) % 2200) - 200} y={1000} s={0.9} t={c.t + i} />)}<Kid nome="Nina" x={1350} s={1} passo="balanco" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} /><Borboleta x={interpolate(c.tl, [0, 3], [-100, 700], cl)} y={350 + 80 * S(c.tl * 3)} s={1.2} t={c.t} /><Kid nome="Lia" x={1250} s={1.05} passo="aceno" c={c} virar /></> },
  { z: 1.08, desenho: (c) => <><Bolinhas a="#c77dff" b="#e0aaff" ms={c.ms} /><Borboleta x={960 + 300 * Math.cos(c.tl * 2.5)} y={420 + 100 * S(c.tl * 5)} s={1.1} t={c.t} cor="#ffd60a" /><Kid nome="Theo" x={960} s={1.05} passo="giro" c={c} /><Enfeites ms={c.ms} /></> },
  { desenho: (c) => <><Dia t={c.t} /><Coelho x={interpolate(c.tl, [0, 3], [300, 1500], cl)} y={1000} s={1.3} t={c.t} pulo={pulos(c.tl, 1.3, 220)} /></> },
  { desenho: (c) => <><Dia t={c.t} /><Lagoa x={960} y={960} t={c.t} w={1300} /><Pato x={900} y={950} s={1.6} t={c.t} quack={c.tl > 1 ? Math.abs(S(c.tl * 10)) : 0} /></> },
  { desenho: (c) => <><Dia t={c.t} colinas={["#95d5b2", "#74c69d"]} /><Lagoa x={960} y={960} t={c.t} w={1300} /><Sapo x={960} y={940} s={1.5} t={c.t} papo={0} /><Kid nome="Gui" x={300} s={0.85} passo="aceno" c={c} /></> },
  { z: 1.15, desenho: (c) => <><Raios a="#52b788" b="#74c69d" ms={c.ms} /><Sapo x={960} y={900} s={2.2} t={c.t} papo={Math.abs(S(c.tl * 5))} /><Enfeites ms={c.ms} /></> },
];

const verso3: Cena[] = [
  { desenho: (c) => <><Raios a="#ff006e" b="#ff3d8b" ms={c.ms} /><Enfeites ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.98} passo="aceno" c={c} d={i * 0.06} />)}</> },
  { desenho: (c) => <><Xadrez a="#06d6a0" b="#05c090" ms={c.ms} /><Estrela x={300} y={250} s={0.8} t={c.t} /><Estrela x={1620} y={230} s={0.8} t={c.t + 1} cor="#ff8fab" /><Kid nome="Theo" x={720} s={1.05} passo="pulinho" c={c} /><Kid nome="Nina" x={1200} s={1.05} passo="pulinho" c={c} d={0.1} /></> },
  { desenho: (c) => <><Bolinhas a="#ffd6ff" b="#e7c6ff" ms={c.ms} /><Castelo x={1250} y={1000} s={interpolate(c.tl, [0, 0.6], [0.3, 1.05], cl)} t={c.t} /><Brinquedo x={350} y={1000} s={1} t={c.t} /><Kid nome="Lia" x={650} s={0.95} passo="palmas" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} /><Foguete x={1250} y={interpolate(c.tl, [0.8, 3], [700, -400], { ...cl, easing: (x) => x * x })} s={1.3} t={c.t} fogo={c.tl > 0.6 ? 1 : 0.2} /><Kid nome="Gui" x={600} s={1.05} passo="bracosCima" c={c} /></> },
  { desenho: (c) => <><Noite t={c.t} espaco /><Lua x={interpolate(c.tl, [0, 3], [1700, 1400], cl)} y={300} s={1.1} t={c.t} /><g transform={`rotate(-35 ${interpolate(c.tl, [0, 3], [300, 900], cl)} 650)`}><Foguete x={interpolate(c.tl, [0, 3], [300, 900], cl)} y={650} s={0.9} t={c.t} /></g></> },
  { desenho: (c) => <><Noite t={c.t} espaco /><Planeta x={960} y={520} t={c.t} r={interpolate(c.tl, [0, 1], [150, 300], cl)} /></> },
  { desenho: (c) => <><Noite t={c.t} espaco />{[[300, 260], [1600, 230], [500, 600], [1450, 620]].map(([x, y], i) => <Estrela key={i} x={x} y={y} s={0.9} t={c.t + i} cor={["#ffd60a", "#ff8fab", "#70d6ff", "#ffd60a"][i]} />)}<Kid nome="Nina" x={960} y={1050} s={1.05} passo="bracosCima" c={c} /></> },
  { desenho: (c) => <><Noite t={c.t} espaco /><Lua x={1650} y={200} s={0.6} t={c.t} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} y={1000 - 40 * S(c.t * 1.5 + i)} s={0.9} passo="giro" c={c} d={i * 0.25} />)}</> },
];

const verso4: Cena[] = [
  { desenho: (c) => <><Dia t={c.t} chuva /><NuvemChuva x={960} y={220} s={1.2} t={c.t} /><NuvemChuva x={300} y={150} s={0.7} t={c.t + 2} /><Kid nome="Theo" x={960} s={1} passo="parado" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} chuva /><NuvemChuva x={960} y={160} s={1} t={c.t} /><g transform={`translate(0 ${interpolate(c.tl, [0, 0.5], [400, 0], cl)})`}><GuardaChuva x={1000} y={360} s={1.3} t={c.t} /></g><Kid nome="Lia" x={1000} s={1.05} passo="balanco" c={c} /></> },
  { desenho: (c) => { const k = (c.tl * 1.4) % 1; return <><Dia t={c.t} chuva /><NuvemChuva x={500} y={150} s={0.8} t={c.t} /><Poca x={960} y={1010} t={c.t} splash={k < 0.5 ? k * 2 : 0} w={700} /><Kid nome="Gui" x={960} s={1.05} passo="pulinho" c={c} /></>; } },
  { desenho: (c) => <><Dia t={c.t} chuva /><NuvemChuva x={960} y={140} s={1.3} t={c.t} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.95} passo="giro" c={c} d={i * 0.2} />)}</> },
  { desenho: (c) => <><Dia t={c.t} /><ArcoIris x={960} y={900} r={800} mostra={interpolate(c.tl, [0, 2], [0, 1], cl)} /><Sol x={1700} y={200} s={0.5} t={c.t} /><Kid nome="Nina" x={960} s={0.95} passo="bracosCima" c={c} /></> },
  { z: 1.05, desenho: (c) => <><Dia t={c.t} /><ArcoIris x={960} y={950} r={900} /><Kid nome="Theo" x={700} s={1} passo="aceno" c={c} /><Kid nome="Lia" x={1220} s={1} passo="aceno" c={c} virar /></> },
  { desenho: (c) => <><Bolinhas a="#fff1e6" b="#fde2e4" ms={c.ms} />{[["#ff595e", 420], ["#ffca3a", 960], ["#1982c4", 1500]].map(([cor, x], i) => <Mancha key={i} x={x as number} y={470} r={230} cor={cor as string} aparece={(c.tl - i * 0.55) * 2.5} />)}</> },
  { desenho: (c) => <><Bolinhas a="#fff1e6" b="#fde2e4" ms={c.ms} />{Array.from({ length: 9 }, (_, i) => <Mancha key={i} x={200 + (i * 211) % 1600} y={180 + (i * 137) % 500} r={90} cor={["#ff595e", "#ffca3a", "#1982c4", "#8ac926", "#6a4c93"][i % 5]} aparece={(c.tl - i * 0.2) * 3} />)}<Kid nome="Gui" x={960} s={0.95} passo="palmas" c={c} /></> },
];

const verso5: Cena[] = [
  { desenho: (c) => <><Dia t={c.t} tarde /><Sol x={1400} y={interpolate(c.tl, [0, 3], [300, 520], cl)} s={0.9} t={c.t} /><Kid nome="Theo" x={600} s={1} passo="balanco" c={c} /></> },
  { desenho: (c) => <><Dia t={c.t} tarde /><Sol x={960} y={interpolate(c.tl, [0, 3], [520, 820], cl)} s={1} t={c.t} /></> },
  { desenho: (c) => <><Dia t={c.t} /><Brinquedo x={400} y={1000} s={1.1} t={c.t} /><Kid nome="Nina" x={960} s={1} passo="pulinho" c={c} /><Kid nome="Gui" x={1450} s={1} passo="pulinho" c={c} d={0.1} /></> },
  { desenho: (c) => <><Noite t={c.t} /><Lua x={1500} y={250} s={0.8} t={c.t} /><Kid nome="Lia" x={700} s={1} passo="balanco" c={c} /><Kid nome="Theo" x={1150} s={1} passo="balanco" c={c} d={0.1} /></> },
  { desenho: (c) => <><Raios a="#ffafcc" b="#ffc8dd" ms={c.ms} />{[0, 1, 2, 3, 4].map((i) => <Coracao key={i} x={250 + i * 360} y={1100 - ((c.tl * 200 + i * 150) % 1300)} s={0.6} t={c.t + i} />)}<Kid nome="Nina" x={960} s={1} passo="aceno" c={c} /></> },
  { z: 1.05, desenho: (c) => <><Raios a="#ff8fab" b="#ffb3c6" ms={c.ms} /><Coracao x={960} y={480} s={interpolate(c.tl, [0, 0.6], [0.2, 2.2], cl)} t={c.t} /><Enfeites ms={c.ms} /></> },
  { desenho: (c) => <><Xadrez a="#ff7b00" b="#ff8c1a" ms={c.ms} /><Enfeites ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.98} passo="balanco" c={c} d={i * 0.06} />)}</> },
  { desenho: (c) => <><Raios a="#8338ec" b="#9d4edd" ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.98} passo="pulinho" c={c} d={i * 0.06} />)}<Confete ms={c.ms} /></> },
];

// Ponte: os passos que a letra pede
const ponte: Cena[] = [
  { desenho: (c) => <><Xadrez a="#ff006e" b="#e0005f" ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.98} passo="aceno" c={c} />)}</> },
  { desenho: (c) => <><Xadrez a="#3a86ff" b="#2f74e0" ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.98} passo="aceno" c={c} virar />)}</> },
  { desenho: (c) => <><Raios a="#06d6a0" b="#2ee6b8" ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.98} passo="giro" c={c} />)}</> },
  { z: 1.05, desenho: (c) => <><Raios a="#ff8fab" b="#ffb3c6" ms={c.ms} /><Coracao x={960} y={330} s={1.2} t={c.t} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.9} passo="balanco" c={c} d={i * 0.1} />)}</> },
  { desenho: (c) => <><Xadrez a="#ffb703" b="#f4a300" ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} y={1000 + 40 * Math.min(1, c.tl * 2)} s={0.98 * (1 + 0.15 * Math.min(1, c.tl * 2))} passo="pulinho" c={c} />)}</> },
  { desenho: (c) => <><Xadrez a="#8338ec" b="#7026d6" ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} y={1000 - 40 * Math.min(1, c.tl * 2)} s={0.98 * (1 - 0.15 * Math.min(1, c.tl * 2))} passo="pulinho" c={c} />)}</> },
  { z: 1.2, desenho: (c) => <><Raios a="#ffd60a" b="#ffe55c" ms={c.ms} /><Kid nome="Theo" x={720} s={1.1} passo="palmas" c={c} /><Kid nome="Nina" x={1200} s={1.1} passo="palmas" c={c} d={0.1} /><Enfeites ms={c.ms} /></> },
  { desenho: (c) => <><Raios a="#ff006e" b="#ff3d8b" ms={c.ms} />{(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => <Kid key={n} nome={n} x={420 + i * 360} s={0.98} passo="bracosCima" c={c} />)}<Confete ms={c.ms} /></> },
];

export const CENAS_VEM_BRINCAR: Cenas = { estrofes: { verso1, verso2, verso3, verso4, verso5 }, ponte, ritmoDanca: 0.5 };
export const MUSICA_VEM_BRINCAR = musicaJson as unknown as Musica;
export const DURACAO_VEM_BRINCAR = 242;
export const VemBrincar: React.FC = () => <Clipe musica={MUSICA_VEM_BRINCAR} cenas={CENAS_VEM_BRINCAR} />;
