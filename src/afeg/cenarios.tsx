// Cenários do vídeo do Afeganistão (1919–2026). Tela 1920x1080; o chão fica perto de y=960.
import React from "react";
import { W, H } from "../roma2d/kit16";

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const BARRO = "#c9a77c", BARRO2 = "#b8946a", BARRO3 = "#a98458", POEIRA = "#e8d6b4";

type Hora = "dia" | "tarde" | "noite" | "cinza";
const CEUS: Record<Hora, [string, string]> = { dia: ["#9cc3dc", "#f0e2c4"], tarde: ["#d99a6a", "#f2d6a4"], noite: ["#0e1626", "#2a3450"], cinza: ["#8a8e92", "#c8c2b6"] };
export const CeuAf: React.FC<{ id: string; hora?: Hora }> = ({ id, hora = "dia" }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={CEUS[hora][0]} /><stop offset="1" stopColor={CEUS[hora][1]} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {hora === "noite" && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 99) * 520} r={rnd(i + 7) * 2 + 0.6} fill="#fff" opacity={0.3 + rnd(i + 3) * 0.6} />)}
  </g>
);

/** Cordilheira do Hindu Kush em três camadas, com neve nos picos. */
export const Montes: React.FC<{ t?: number; neve?: boolean; noite?: boolean; base?: number }> = ({ t = 0, neve = true, noite = false, base = 760 }) => {
  const camadas = [
    { y: base - 330, alt: 300, cor: noite ? "#1e2638" : "#9aa2ae", s: 1 },
    { y: base - 200, alt: 240, cor: noite ? "#182030" : "#8a7e70", s: 2 },
    { y: base - 70, alt: 170, cor: noite ? "#141a26" : "#a48c6c", s: 3 },
  ];
  return (
    <g transform={`translate(${Math.sin(t * 0.05) * 60} 0)`}>
      {camadas.map((c, k) => {
        const pts = Array.from({ length: 13 }, (_, i) => [i * 180 - 100, c.y - rnd(i * 3 + c.s) * c.alt] as [number, number]);
        const d = `M-200 ${base + 400} ` + pts.map(([x, y], i) => `L${x} ${y} L${x + 90} ${c.y - c.alt * 0.25 + rnd(i + 40 * c.s) * 60}`).join(" ") + ` L${W + 300} ${base + 400}Z`;
        return (
          <g key={k}>
            <path d={d} fill={c.cor} />
            {neve && k < 2 && pts.map(([x, y], i) => (c.y - y > c.alt * 0.55 ? <path key={i} d={`M${x - 34} ${y + 46} L${x} ${y} L${x + 34} ${y + 46} L${x + 14} ${y + 36} L${x} ${y + 50} L${x - 14} ${y + 36}Z`} fill={noite ? "#5a6478" : "#f4f2ee"} opacity="0.92" /> : null))}
          </g>
        );
      })}
    </g>
  );
};

/** Casa de barro de teto plano. */
export const CasaBarro: React.FC<{ x: number; y: number; l?: number; a?: number; cor?: string; ruina?: number; janela?: boolean; luz?: boolean }> = ({ x, y, l = 160, a = 110, cor = BARRO, ruina = 0, janela = true, luz = false }) => (
  <g>
    <path d={ruina > 0 ? `M${x} ${y} L${x} ${y - a} L${x + l * 0.3} ${y - a} L${x + l * 0.42} ${y - a + 40 * ruina} L${x + l * 0.6} ${y - a + 10} L${x + l} ${y - a + 30 * ruina} L${x + l} ${y}Z` : `M${x} ${y} L${x} ${y - a} L${x + l} ${y - a} L${x + l} ${y}Z`} fill={cor} />
    <rect x={x - 4} y={y - a - 8} width={l + 8} height="10" fill="#00000022" opacity={ruina > 0 ? 0 : 1} />
    {janela && <rect x={x + l * 0.2} y={y - a * 0.62} width={l * 0.16} height={a * 0.26} fill={luz ? "#f2c86a" : "#3a2c22"} />}
    {janela && l > 120 && <rect x={x + l * 0.62} y={y - a * 0.62} width={l * 0.16} height={a * 0.26} fill={luz ? "#f2c86a" : "#3a2c22"} />}
    <rect x={x + l * 0.42} y={y - a * 0.42} width={l * 0.16} height={a * 0.42} fill="#5a3e2a" />
    {ruina > 0 && <circle cx={x + l * 0.75} cy={y - a * 0.5} r={a * 0.14 * ruina} fill="#2a2018" />}
  </g>
);

/** Mesquita com cúpula e minarete. */
export const Mesquita: React.FC<{ x: number; y: number; s?: number; cor?: string; cupula?: string }> = ({ x, y, s = 1, cor = "#e4d6bc", cupula = "#3a8a8a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-120" y="-120" width="240" height="120" fill={cor} />
    <path d="M-80 -120 Q-80 -230 0 -240 Q80 -230 80 -120Z" fill={cupula} />
    <path d="M0 -240 L0 -270" stroke="#c9a45a" strokeWidth="5" />
    <rect x="150" y="-320" width="34" height="320" fill={cor} /><path d="M146 -320 L188 -320 L167 -370Z" fill={cupula} /><rect x="146" y="-250" width="42" height="10" fill="#00000022" />
    {[-80, -40, 0, 40].map((ax) => <path key={ax} d={`M${ax + 8} 0 L${ax + 8} -60 Q${ax + 20} -80 ${ax + 32} -60 L${ax + 32} 0Z`} fill="#6a5440" />)}
  </g>
);

/** Prédio moderno dos anos 60 (concreto e janelas em grade). */
const Predio: React.FC<{ x: number; y: number; l: number; a: number; cor?: string; ruina?: number; luz?: number }> = ({ x, y, l, a, cor = "#d8d2c4", ruina = 0, luz = 0 }) => (
  <g>
    <rect x={x} y={y - a} width={l} height={a} fill={cor} />
    {Array.from({ length: Math.floor(a / 50) }, (_, r) => Array.from({ length: Math.floor(l / 40) }, (_, c) => (
      <rect key={`${r}-${c}`} x={x + 12 + c * 40} y={y - a + 16 + r * 50} width="22" height="28" fill={rnd(r * 9 + c + x) < luz ? "#f2c86a" : "#5a6a78"} opacity={ruina && rnd(r + c * 7 + x) < ruina ? 0.1 : 0.85} />
    )))}
    {ruina > 0 && <path d={`M${x + l * 0.5} ${y - a} L${x + l * 0.62} ${y - a + 70} L${x + l * 0.78} ${y - a + 30} L${x + l} ${y - a + 90} L${x + l} ${y - a}Z`} fill="#000" opacity="0.0" />}
    {ruina > 0 && <path d={`M${x + l * 0.4} ${y - a - 2} L${x + l * 0.55} ${y - a + 60} L${x + l * 0.7} ${y - a + 20} L${x + l + 2} ${y - a + 80} L${x + l + 2} ${y - a - 2}Z`} fill="#c8bca8" />}
  </g>
);

/** Carro dos anos 60/70. */
export const Carro: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#3a6a8a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 -18 L-84 -44 L-50 -48 L-30 -76 L40 -76 L62 -48 L92 -42 L94 -18Z" fill={cor} />
    <path d="M-24 -70 L34 -70 L50 -50 L-40 -50Z" fill="#b8d4e4" />
    {[-56, 60].map((wx) => <g key={wx}><circle cx={wx} cy="-14" r="17" fill="#1e1e20" /><circle cx={wx} cy="-14" r="7" fill="#aaa" /></g>)}
  </g>
);

/**
 * Cabul em diferentes épocas. 1920: casas de barro e o palácio. 1965: prédios modernos, carros, universidade.
 * 1994: ruínas da guerra civil. 2021: cidade grande, antenas e outdoors.
 */
export const Cabul: React.FC<{ t: number; epoca: 1920 | 1965 | 1994 | 2021; hora?: Hora; chao?: number }> = ({ t, epoca, hora = "dia", chao = 960 }) => {
  const noite = hora === "noite";
  return (
    <g>
      <CeuAf id={`cab${epoca}${hora}`} hora={hora} />
      <Montes t={t * 0.2} noite={noite} base={720} />
      {/* fileira de trás: casas de barro subindo a encosta */}
      {Array.from({ length: 22 }, (_, i) => <CasaBarro key={"f" + i} x={i * 92 - 40} y={760 - (i % 3) * 22 - Math.abs(11 - i) * 6} l={86} a={56 + rnd(i) * 30} cor={noite ? "#4a3e34" : BARRO2} janela={false} ruina={epoca === 1994 && rnd(i + 3) < 0.4 ? 0.6 : 0} />)}
      {epoca === 1965 && <>
        <Predio x={160} y={840} l={300} a={250} luz={noite ? 0.7 : 0} /><Predio x={1240} y={840} l={420} a={210} cor="#e4dccc" luz={noite ? 0.6 : 0} />
        <g transform="translate(700 840)"><rect x="0" y="-170" width="460" height="170" fill="#ece4d2" /><rect x="170" y="-230" width="120" height="60" fill="#ece4d2" />{[0, 1, 2, 3, 4, 5].map((c) => <rect key={c} x={24 + c * 72} y="-140" width="20" height="140" fill="#d0c6b2" />)}<rect x="120" y="-200" width="220" height="20" fill="#9c2a22" opacity="0.8" /></g>
      </>}
      {epoca === 2021 && <>
        <Predio x={100} y={840} l={260} a={300} cor="#dcd6cc" luz={noite ? 0.6 : 0.1} /><Predio x={1500} y={840} l={300} a={340} cor="#c8d0d4" luz={noite ? 0.6 : 0.1} />
        <Predio x={820} y={840} l={240} a={260} cor="#e6dcc8" luz={noite ? 0.5 : 0} />
        <g transform="translate(420 700)"><rect width="240" height="120" fill="#f4f0e6" /><rect x="10" y="10" width="220" height="100" fill="#c8786a" /><circle cx="70" cy="60" r="34" fill="#e2b28c" /><rect x="114" y="40" width="100" height="12" fill="#fff" /><rect x="114" y="62" width="80" height="10" fill="#fff" /><rect x="116" y="120" width="8" height="140" fill="#555" /></g>
        <path d="M1390 560 L1400 840 M1384 600 L1416 600 M1386 640 L1414 640" stroke="#6a6a6a" strokeWidth="5" />
      </>}
      {epoca === 1994 && <>
        <Predio x={160} y={840} l={300} a={250} ruina={0.6} cor="#bfb6a6" /><Predio x={1240} y={840} l={420} a={210} ruina={0.7} cor="#c4baa8" />
        {hora === "cinza" && [300, 980, 1500].map((fx, i) => <g key={i} opacity="0.5">{[0, 1, 2].map((j) => <circle key={j} cx={fx + Math.sin(t + j) * 20} cy={620 - j * 60 - ((t * 30 + j * 40) % 120)} r={40 + j * 16} fill="#5a524a" />)}</g>)}
      </>}
      {epoca === 1920 && <Mesquita x={1480} y={850} s={0.9} />}
      {epoca !== 1920 && epoca !== 1994 && <Mesquita x={1080} y={850} s={0.6} />}
      {/* fileira da frente */}
      {Array.from({ length: 9 }, (_, i) => <CasaBarro key={"c" + i} x={i * 230 - 60} y={900} l={190} a={130 + rnd(i + 20) * 40} cor={noite ? "#5a4a3c" : i % 2 ? BARRO : BARRO3} ruina={epoca === 1994 && i % 2 ? 1 : 0} luz={noite} />)}
      <rect y={chao - 70} width={W} height={H - chao + 70} fill={noite ? "#3a3028" : POEIRA} />
      <rect y={chao - 70} width={W} height="8" fill="#00000018" />
      {epoca === 1965 && <><Carro x={500} y={chao - 40} cor="#c8a03a" /><Carro x={1300} y={chao - 30} cor="#3a6a8a" s={1.1} /></>}
      {epoca === 2021 && <><Carro x={300} y={chao - 40} cor="#e8e4da" /><Carro x={1600} y={chao - 34} cor="#2a2a2e" s={1.1} /></>}
    </g>
  );
};

/** Aldeia de barro num vale (qala com muro alto), campos e choupos. */
export const Aldeia: React.FC<{ t: number; hora?: Hora; fumaca?: number }> = ({ t, hora = "dia", fumaca = 0 }) => (
  <g>
    <CeuAf id={`ald${hora}`} hora={hora} />
    <Montes t={t * 0.2} base={700} noite={hora === "noite"} />
    <rect y={700} width={W} height={380} fill={hora === "noite" ? "#2a2a22" : "#b8a26a"} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-100 + i * 280} 1080 L${60 + i * 260} 720 L${120 + i * 260} 720 L${80 + i * 280} 1080Z`} fill={i % 2 ? "#9aa060" : "#c2b072"} opacity="0.6" />)}
    {[180, 520, 1380, 1760].map((px, i) => <g key={i}><rect x={px - 6} y={560} width="12" height="200" fill="#6a5a40" /><ellipse cx={px} cy={540} rx="34" ry="110" fill={hora === "noite" ? "#2a3226" : "#6a8a4a"} /></g>)}
    <g transform="translate(640 860)">
      <rect x="0" y="-200" width="640" height="200" fill={BARRO2} />
      {[0, 600].map((tx) => <rect key={tx} x={tx - 10} y="-250" width="60" height="250" fill={BARRO3} />)}
      <rect x="280" y="-110" width="80" height="110" fill="#5a3e2a" />
      <CasaBarro x={60} y={-200} l={200} a={70} janela={false} /><CasaBarro x={380} y={-200} l={180} a={60} janela={false} />
    </g>
    <CasaBarro x={120} y={900} l={240} a={150} cor={BARRO3} /><CasaBarro x={1460} y={920} l={260} a={160} />
    {fumaca > 0 && [760, 1100, 1540].map((fx, i) => <g key={i} opacity={0.45 * fumaca}>{Array.from({ length: 7 }, (_, j) => { const c = ((t * 0.25 + j / 7 + i * 0.3) % 1); return <circle key={j} cx={fx + Math.sin(t * 0.6 + j) * 14 + c * 90} cy={700 - c * 420} r={16 + c * 60} fill="#8a8078" opacity={1 - c} />; })}</g>)}
  </g>
);

/** Palácio de Darul Aman, construído por Amanullah nos anos 20 (fachada neoclássica). */
export const Palacio: React.FC<{ t: number; ruina?: number; hora?: Hora }> = ({ t, ruina = 0, hora = "dia" }) => (
  <g>
    <CeuAf id={`pal${hora}`} hora={hora} />
    <Montes t={t * 0.2} base={720} noite={hora === "noite"} />
    <rect y={820} width={W} height={260} fill="#b0a070" />
    <g transform="translate(960 840)">
      <rect x="-560" y="-300" width="1120" height="300" fill={ruina ? "#c8bca4" : "#efe6cf"} />
      <rect x="-200" y="-420" width="400" height="120" fill={ruina ? "#c0b49c" : "#e8dec4"} />
      <path d="M-140 -420 Q0 -540 140 -420Z" fill={ruina ? "#8a8270" : "#c9b48a"} />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-520 + i * 76} y="-250" width="34" height="90" rx="14" fill={ruina && rnd(i) < 0.6 ? "#2a2420" : "#5a6a78"} />)}
      {Array.from({ length: 14 }, (_, i) => <rect key={"b" + i} x={-520 + i * 76} y="-130" width="34" height="90" rx="14" fill={ruina && rnd(i + 5) < 0.6 ? "#2a2420" : "#5a6a78"} />)}
      {[-90, -30, 30, 90].map((cx) => <rect key={cx} x={cx - 12} y="-400" width="24" height="100" fill="#f6f0e0" />)}
      <rect x="-600" y="-6" width="1200" height="12" fill="#00000020" />
      {ruina > 0 && <path d="M-560 -300 L-480 -240 L-400 -300 L-300 -220 L-200 -300Z M200 -420 L260 -350 L320 -420Z M300 -300 L380 -250 L460 -300 L560 -230 L560 -300Z" fill={CEUS[hora][1]} />}
    </g>
  </g>
);

/** Fachada de escola com portão; o portão fecha conforme `fecha` (0..1). */
export const EscolaFora: React.FC<{ t: number; fecha?: number; hora?: Hora; placa?: string }> = ({ t, fecha = 0, hora = "dia", placa = "ESCOLA DE MENINAS" }) => (
  <g>
    <CeuAf id={`esc${hora}`} hora={hora} />
    <Montes t={t * 0.2} base={600} />
    <rect y={600} width={W} height={480} fill="#d8c8a4" />
    <rect x="0" y="420" width={W} height="300" fill="#e6dcc4" />
    <rect x="0" y="420" width={W} height="18" fill="#c8b890" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={120 + i * 250} y="470" width="120" height="90" fill="#6a8aa0" opacity="0.8" />)}
    <rect x="760" y="430" width="400" height="290" fill="#5a4a38" />
    <g>{[0, 1].map((l) => <rect key={l} x={l ? 960 + 200 * (1 - fecha) : 760 + 200 * fecha - 200 * fecha} y="440" width={200 * fecha + 4} height="280" fill="#3a6a5a" />)}
      {[0, 1].map((l) => <g key={"g" + l}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={l ? 1160 - 200 * fecha + i * 25 * fecha : 760 + i * 25 * fecha} y="440" width="6" height="280" fill="#2a4a3e" opacity={fecha > 0.05 ? 1 : 0} />)}</g>)}</g>
    <rect x="820" y="370" width="280" height="56" rx="6" fill="#2a5a4a" /><text x="960" y="408" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill="#f4ecda" letterSpacing="3">{placa}</text>
    <rect y="720" width={W} height="10" fill="#00000018" />
  </g>
);

/** Sala de aula (quadro, carteiras e janela). */
export const SalaAula: React.FC<{ t: number; vazia?: boolean; luz?: number }> = ({ t, luz = 1 }) => (
  <g>
    <rect width={W} height={H} fill="#e4d8bc" />
    <rect y="760" width={W} height="320" fill="#a88a62" />
    <rect x="300" y="160" width="900" height="420" fill="#2e4a3e" stroke="#6a4a2a" strokeWidth="18" />
    {[0, 1, 2].map((r) => <path key={r} d={`M360 ${250 + r * 90} Q${600 + r * 40} ${236 + r * 90} ${840 + r * 50} ${252 + r * 90}`} stroke="#e8e8e0" strokeWidth="5" fill="none" opacity="0.6" />)}
    <path d="M370 520 L560 520 M640 520 L700 470 L760 520" stroke="#e8e8e0" strokeWidth="5" fill="none" opacity="0.5" />
    <rect x="1420" y="160" width="360" height="380" fill={`rgba(200,224,240,${0.6 * luz + 0.2})`} stroke="#8a6a4a" strokeWidth="14" /><path d="M1600 160 L1600 540 M1420 350 L1780 350" stroke="#8a6a4a" strokeWidth="10" />
    {[0, 1, 2].map((c) => <g key={c} transform={`translate(${380 + c * 480} 900)`}><rect x="-150" y="-80" width="300" height="20" fill="#8a6440" /><rect x="-140" y="-60" width="12" height="80" fill="#6a4a30" /><rect x="128" y="-60" width="12" height="80" fill="#6a4a30" /></g>)}
  </g>
);

/** Campo de refugiados no Paquistão: fileiras de barracas. */
export const Acampamento: React.FC<{ t: number; hora?: Hora }> = ({ t, hora = "tarde" }) => (
  <g>
    <CeuAf id={`acp${hora}`} hora={hora} />
    <Montes t={t * 0.2} base={640} neve={false} />
    <rect y={640} width={W} height={440} fill="#d4bc90" />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 - r }, (_, c) => {
      const s = 0.4 + r * 0.17, x = c * (170 + r * 40) - 40 + (r % 2) * 60, y = 680 + r * 80;
      return <g key={`${r}-${c}`} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 0 L0 -110 L120 0Z" fill={rnd(r * 13 + c) < 0.5 ? "#ece6d8" : "#d6ccb6"} /><path d="M0 -110 L0 0 L30 0Z" fill="#00000022" /><path d="M-20 0 L0 -60 L20 0Z" fill="#4a3e30" /></g>;
    }))}
  </g>
);

/** Interior de madraça: arcos, meninos sentados no chão lendo. */
export const Madraca: React.FC<{ t: number; meninos?: number }> = ({ t, meninos = 10 }) => (
  <g>
    <rect width={W} height={H} fill="#d8c4a0" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 380} 760 L${60 + i * 380} 300 Q${230 + i * 380} 120 ${400 + i * 380} 300 L${400 + i * 380} 760Z`} fill="#c0a47a" stroke="#a8885e" strokeWidth="14" />)}
    <rect y="760" width={W} height="320" fill="#8a5a3a" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i % 10) * 200} y={780 + Math.floor(i / 10) * 100} width="190" height="90" fill={["#9a3a2a", "#7a2a2a", "#a8542e"][i % 3]} opacity="0.6" />)}
    {Array.from({ length: meninos }, (_, i) => {
      const x = 170 + (i % 5) * 380 + (Math.floor(i / 5) % 2) * 190, y = 900 + Math.floor(i / 5) * 110, bal = Math.sin(t * 3 + i) * 4;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(0.9)`}>
          <path d={`M-50 0 Q-56 -70 ${-30 + bal} -110 L${30 + bal} -110 Q56 -70 50 0Z`} fill={["#e8e2d4", "#d4ccbc", "#c8c0ae"][i % 3]} />
          <circle cx={bal} cy="-142" r="30" fill="#c8926c" /><path d={`M${-30 + bal} -150 Q${bal} -186 ${30 + bal} -150Z`} fill="#f2eee6" />
          <path d="M-40 -60 L0 -40 L40 -60 L40 -50 L0 -30 L-40 -50Z" fill="#6a4a2a" /><path d="M-34 -64 L0 -46 L34 -64" stroke="#f4ecda" strokeWidth="10" fill="none" />
        </g>
      );
    })}
  </g>
);

/** Penhasco de Bamiyan com os dois Budas; `explosao` (0..1) troca as estátuas por nichos vazios e poeira. */
export const Bamiyan: React.FC<{ t: number; explosao?: number }> = ({ t, explosao = 0 }) => (
  <g>
    <CeuAf id="bam" hora="dia" />
    <rect y="140" width={W} height="800" fill="#c8a478" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${rnd(i) * W} ${180 + rnd(i + 9) * 700} l${40 + rnd(i + 4) * 80} ${6 + rnd(i + 2) * 10}`} stroke="#a8845a" strokeWidth="4" />)}
    {[[560, 620], [1380, 420]].map(([x, alt], i) => (
      <g key={i}>
        <path d={`M${x - alt * 0.22} 900 L${x - alt * 0.22} ${900 - alt + alt * 0.12} Q${x} ${900 - alt - alt * 0.1} ${x + alt * 0.22} ${900 - alt + alt * 0.12} L${x + alt * 0.22} 900Z`} fill="#6a4a30" />
        <g opacity={1 - explosao}>
          <ellipse cx={x} cy={900 - alt * 0.86} rx={alt * 0.07} ry={alt * 0.09} fill="#b8946a" />
          <path d={`M${x - alt * 0.16} 900 L${x - alt * 0.14} ${900 - alt * 0.74} Q${x} ${900 - alt * 0.82} ${x + alt * 0.14} ${900 - alt * 0.74} L${x + alt * 0.16} 900Z`} fill="#b08c62" />
          {[0.2, 0.35, 0.5, 0.65].map((f) => <path key={f} d={`M${x - alt * 0.13} ${900 - alt * f} Q${x} ${900 - alt * f + 20} ${x + alt * 0.13} ${900 - alt * f}`} stroke="#8a6a46" strokeWidth="4" fill="none" />)}
        </g>
      </g>
    ))}
    <rect y="900" width={W} height="180" fill="#9a8a5a" />
    {explosao > 0 && explosao < 1 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={560 + (i % 2) * 820 + (rnd(i) - 0.5) * 300 * explosao} cy={700 - rnd(i + 3) * 300 * explosao} r={60 + 120 * explosao * rnd(i + 8)} fill="#d8c4a0" opacity={0.8 * (1 - explosao * 0.6)} />)}
  </g>
);

/** Nova York, setembro de 2001: silhueta com as Torres Gêmeas; `fumaca` acende a fumaça. */
export const NovaYork: React.FC<{ t: number; fumaca?: number }> = ({ t, fumaca = 0 }) => (
  <g>
    <CeuAf id="ny" hora="dia" />
    <rect y="860" width={W} height="220" fill="#4a6a80" />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={i * 76 - 20} y={860 - 120 - rnd(i) * 260} width="70" height={140 + rnd(i) * 260} fill={i % 2 ? "#7a8a98" : "#8a98a4"} />)}
    {[880, 990].map((x, i) => <g key={x}><rect x={x} y={180 + i * 10} width="80" height={680 - i * 10} fill="#9aa8b4" />{Array.from({ length: 30 }, (_, k) => <rect key={k} x={x + 6} y={200 + i * 10 + k * 22} width="68" height="4" fill="#7a8894" />)}</g>)}
    {fumaca > 0 && <g opacity={fumaca}>{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={940 + k * 70 + Math.sin(t + k) * 20} cy={300 - k * 14 - ((t * 10 + k * 13) % 30)} r={40 + k * 9} fill="#4a4a4e" opacity="0.75" />)}</g>}
  </g>
);

/** Avião de carga americano (C-17), visto de lado. */
/** Avião de carga. O nariz aponta para onde ele voa: dir=1 voa para a direita, dir=-1 para a esquerda. */
export const AviaoCarga: React.FC<{ x: number; y: number; s?: number; rot?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, rot = 0, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * dir} ${s})`}>
    <path d="M-420 -10 Q-430 -60 -360 -70 L300 -70 Q380 -70 420 -40 L440 -20 Q420 10 360 10 L-360 10 Q-410 10 -420 -10Z" fill="#7a828a" />
    <path d="M-380 -70 L-440 -230 L-380 -230 L-300 -70Z" fill="#6a727a" /><path d="M-460 -230 L-340 -230 L-350 -210 L-450 -210Z" fill="#6a727a" />
    <path d="M-60 -60 L120 -60 L-60 -200 L-120 -200Z" fill="#5e666e" />
    {[-20, 60].map((ex) => <rect key={ex} x={ex - 30} y="-150" width="60" height="22" rx="10" fill="#4a5058" />)}
    <path d="M360 -60 L410 -60 L430 -36 L360 -36Z" fill="#2a3440" />
    <rect x="-80" y="10" width="160" height="26" rx="8" fill="#4a5058" />
  </g>
);

/** Pista e terminal do aeroporto de Cabul. */
export const Aeroporto: React.FC<{ t: number; hora?: Hora }> = ({ t, hora = "dia" }) => (
  <g>
    <CeuAf id={`aer${hora}`} hora={hora} />
    <Montes t={t * 0.2} base={640} />
    <rect y="640" width={W} height="440" fill="#b4a888" />
    <path d={`M-200 1080 L700 640 L1220 640 L2120 1080Z`} fill="#6a6a6a" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={950 - 6 - i * 0} y={660 + i * 52} width={12 + i * 4} height={22 + i * 6} fill="#efeae0" transform={`translate(${-i * 2} 0)`} />)}
    <g transform="translate(120 640)"><rect y="-140" width="460" height="140" fill="#e4dccc" /><rect y="-140" width="460" height="40" fill="#5a7a8a" /><rect x="380" y="-230" width="40" height="90" fill="#d8d0c0" /><rect x="360" y="-260" width="80" height="34" fill="#4a6a7a" /></g>
  </g>
);

/** Arquibancadas de estádio vistas de longe (sem cena de violência). */
export const Estadio: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <CeuAf id="est" hora="cinza" />
    {[0, 1, 2].map((r) => <path key={r} d={`M-50 ${560 + r * 90} Q960 ${430 + r * 90} 1970 ${560 + r * 90} L1970 ${650 + r * 90} Q960 ${520 + r * 90} -50 ${650 + r * 90}Z`} fill={["#7a7066", "#8a8076", "#9a9086"][r]} />)}
    {Array.from({ length: 160 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={540 + rnd(i + 50) * 260 - Math.abs(rnd(i) * W - 960) * -0.0} r="9" fill={rnd(i + 3) < 0.25 ? "#4f7fb8" : "#3a3430"} opacity="0.75" />)}
    <rect y="820" width={W} height="260" fill="#8a9a5a" />
    <path d="M0 860 L1920 860" stroke="#f0f0e8" strokeWidth="6" opacity="0.6" />
  </g>
);

/** Vitrine de salão de beleza; `pinta` (0..1) cobre de branco o cartaz com o rosto da mulher. */
export const Salao: React.FC<{ t: number; pinta?: number; fechado?: boolean }> = ({ t, pinta = 0, fechado = false }) => (
  <g>
    <rect width={W} height={H} fill="#d8ccb4" />
    <rect x="260" y="140" width="1400" height="760" fill="#c4b49a" />
    <rect x="300" y="180" width="1320" height="110" fill="#8a3a5a" /><text x="960" y="256" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="64" fill="#f8e8f0" letterSpacing="6">SALÃO DE BELEZA</text>
    <g transform="translate(420 330)"><rect width="520" height="520" fill="#f4e4ea" /><circle cx="260" cy="230" r="120" fill="#e2b28c" /><path d="M140 220 Q130 60 260 70 Q390 60 380 220 Q360 120 260 130 Q160 120 140 220Z" fill="#2a1a16" /><path d="M140 220 Q120 420 160 470 L190 330Z M380 220 Q400 420 360 470 L330 330Z" fill="#2a1a16" /><ellipse cx="220" cy="230" rx="10" ry="12" fill="#2a1a16" /><ellipse cx="300" cy="230" rx="10" ry="12" fill="#2a1a16" /><path d="M230 300 Q260 320 290 300" stroke="#a83a4a" strokeWidth="10" fill="none" /><rect y={520 - 520 * pinta} width="520" height={520 * pinta} fill="#f6f4ee" />{pinta > 0 && pinta < 1 && <rect x="-20" y={500 - 520 * pinta} width="560" height="40" rx="18" fill="#e8e6e0" />}</g>
    <rect x="1040" y="330" width="460" height="570" fill={fechado ? "#6a6058" : "#9ab4c4"} />
    {fechado && <path d="M1040 330 L1500 900 M1500 330 L1040 900" stroke="#3a3430" strokeWidth="14" />}
    <rect y="900" width={W} height="180" fill="#a89a80" />
  </g>
);

/** Estúdio de telejornal (bancada e tela). */
export const Estudio: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#1e2a3a" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170} y="0" width="80" height={H} fill="#24344a" />)}
    <rect x="1180" y="160" width="620" height="360" fill="#2e5a8a" /><circle cx="1490" cy="340" r="120" fill="#4a7aa8" /><path d="M1370 340 L1610 340 M1490 220 L1490 460" stroke="#6a9ac8" strokeWidth="4" />
    <path d="M300 760 L1500 760 L1580 1080 L220 1080Z" fill="#c8ccd4" /><rect x="300" y="740" width="1200" height="30" fill="#e8ecf0" />
  </g>
);
