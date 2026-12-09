// Cenários de "Da volta de Vargas à Constituição" (1945–1988). Tela 1920x1080; o chão fica perto de y=960.
import React from "react";
import { W, H, Chamas, Fumaca } from "../roma2d/kit16";
import { Ceu, Nuvens, Arvore, rnd } from "../brasil1/cenarios";
export { Ceu, Nuvens, Arvore, Mata, Oceano, Salao, Pergaminho, Igreja, rnd } from "../brasil1/cenarios";
/** Urna eleitoral de lona/madeira com a fenda no alto (modelo usado até 1996). */
export const Urna: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k}>
    <rect x="-110" y="-150" width="220" height="150" fill="#3a3a40" /><rect x="-118" y="-160" width="236" height="22" fill="#2a2a30" />
    <rect x="-50" y="-154" width="100" height="10" fill="#0e0e10" /><rect x="-60" y="-110" width="120" height="50" fill="#e8e2d4" />
    <text x="0" y="-78" textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize="22" fill="#2a2a30">URNA</text>
    <rect x="-150" y="0" width="300" height="160" fill="#6a4a2a" /><rect x="-140" y="0" width="16" height="200" fill="#5a3a20" /><rect x="124" y="0" width="16" height="200" fill="#5a3a20" />
  </g>
);
export { BandeiraRep, Flamula, Rua, Morro, FabricaSP, Predio, Catedral, Copacabana, Encouracado, Trem, Trilhos, Vapor, Caatinga } from "../brasil2/cenarios";
export { Chamas, Fumaca };
export { Documento, Multidao, Aviao, Tanque, Helicoptero, Mesa, Escritorio, TV } from "../urss/cenarios";

type Hora = "dia" | "tarde" | "noite" | "cinza" | "aurora";
const SERIF = "Cormorant Garamond, serif";

// ───────── peças ─────────
/** Carro dos anos 50–70 (sedã arredondado ou fusca). */
export const Carro: React.FC<{ x: number; y: number; s?: number; cor?: string; t?: number; virado?: boolean; fusca?: boolean; anda?: number }> = ({ x, y, s = 1, cor = "#3a5a8a", t = 0, virado, fusca, anda = 0 }) => {
  const r = anda * t * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${(virado ? -1 : 1) * s} ${s})`}>
      <ellipse cx="0" cy="4" rx="190" ry="14" fill="#00000030" />
      {fusca ? (
        <path d="M-170 -30 Q-170 -80 -110 -96 Q-60 -170 20 -170 Q100 -168 140 -96 Q176 -80 172 -30Z" fill={cor} />
      ) : (
        <path d="M-200 -30 L-200 -78 Q-196 -96 -150 -100 L-96 -104 Q-60 -156 10 -158 Q80 -156 110 -104 L180 -98 Q204 -92 204 -60 L204 -30Z" fill={cor} />
      )}
      <path d={fusca ? "M-84 -100 Q-46 -152 18 -152 Q70 -150 104 -100Z" : "M-80 -104 Q-50 -146 8 -148 Q62 -146 92 -104Z"} fill="#b8d0dc" stroke="#00000030" strokeWidth="3" />
      <path d={fusca ? "M8 -152 L8 -100" : "M6 -148 L6 -104"} stroke={cor} strokeWidth="8" />
      <rect x={fusca ? -172 : -206} y="-40" width={fusca ? 346 : 414} height="10" rx="4" fill="#d8d8d8" />
      {[-110, 112].map((cx) => <g key={cx} transform={`translate(${cx} -24) rotate(${r * 57})`}><circle r="34" fill="#1a1a1a" /><circle r="16" fill="#b8b8b8" /><path d="M-16 0 L16 0" stroke="#6a6a6a" strokeWidth="4" /></g>)}
      <circle cx={fusca ? 160 : 194} cy="-66" r="10" fill="#f4e8b0" />
    </g>
  );
};
/** Caminhão "pau de arara": carroceria com tábuas e gente sentada. */
export const PauDeArara: React.FC<{ x: number; y: number; s?: number; t: number; anda?: number }> = ({ x, y, s = 1, t, anda = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 14) * 2 * anda}) scale(${s})`}>
    <ellipse cx="0" cy="6" rx="330" ry="18" fill="#00000030" />
    <path d="M150 -40 L150 -190 L260 -190 L310 -110 L320 -40Z" fill="#3a6a4a" /><path d="M176 -176 L252 -176 L290 -116 L176 -116Z" fill="#b8d0dc" />
    <rect x="-320" y="-130" width="460" height="90" fill="#7a5a3a" />
    {/* lona/arcos */}
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-300 + i * 105} -130 L${-300 + i * 105} -260`} stroke="#5a4028" strokeWidth="8" />)}
    <path d="M-306 -256 L130 -256" stroke="#5a4028" strokeWidth="8" />
    {/* passageiros: cabeças e chapéus */}
    {Array.from({ length: 8 }, (_, i) => {
      const px = -280 + i * 54, py = -150 + (i % 2) * 8 + Math.sin(t * 9 + i) * 2 * anda;
      return <g key={i}><path d={`M${px - 20} -130 Q${px - 22} ${py + 30} ${px} ${py + 26} Q${px + 22} ${py + 30} ${px + 20} -130Z`} fill={["#c8b896", "#7a5a8a", "#d8ccb0", "#5a6a8a"][i % 4]} />
        <circle cx={px} cy={py} r="18" fill={["#a87048", "#8a5a3a", "#b07a50"][i % 3]} />{i % 2 === 0 && <ellipse cx={px} cy={py - 14} rx="30" ry="8" fill="#c8a868" />}</g>;
    })}
    {[-230, 60, 250].map((cx) => <g key={cx} transform={`translate(${cx} -24) rotate(${t * 400 * anda})`}><circle r="40" fill="#1a1a1a" /><circle r="18" fill="#8a8a8a" /><path d="M-18 0 L18 0" stroke="#4a4a4a" strokeWidth="5" /></g>)}
  </g>
);
/** Jornal de época dobrado, com manchete. */
export const Jornal: React.FC<{ x: number; y: number; w?: number; manchete: string; sub?: string; nome?: string; k?: number; rot?: number }> = ({ x, y, w = 620, manchete, sub, nome = "O JORNAL", k = 1, rot = -3 }) => {
  const h = w * 1.2;
  return (
    <g opacity={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.85 + 0.15 * k})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} fill="#00000035" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#efe9da" />
      <text x="0" y={-h / 2 + 70} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={w * 0.09} fill="#1a1a1a" letterSpacing="3">{nome}</text>
      <path d={`M${-w / 2 + 24} ${-h / 2 + 92} L${w / 2 - 24} ${-h / 2 + 92} M${-w / 2 + 24} ${-h / 2 + 100} L${w / 2 - 24} ${-h / 2 + 100}`} stroke="#1a1a1a" strokeWidth="2" />
      {manchete.split("\n").map((l, i) => <text key={i} x="0" y={-h / 2 + 170 + i * w * 0.105} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={w * 0.095} fill="#111">{l}</text>)}
      {sub && <text x="0" y={-h / 2 + 190 + manchete.split("\n").length * w * 0.105} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={w * 0.045} fill="#5a2a22">{sub}</text>}
      {Array.from({ length: 3 }, (_, c) => Array.from({ length: 12 }, (_, l) => <rect key={`${c}${l}`} x={-w / 2 + 30 + c * ((w - 60) / 3)} y={-h / 2 + 300 + l * 26 + (manchete.includes("\n") ? 60 : 0)} width={(w - 60) / 3 - 20} height="9" fill="#b8b0a0" />))}
    </g>
  );
};
/** O livro da Constituição (capa verde com letras douradas). */
export const Livro: React.FC<{ x: number; y: number; s?: number; k?: number; titulo?: string; sub?: string; rot?: number }> = ({ x, y, s = 1, k = 1, titulo = "CONSTITUIÇÃO", sub = "1988", rot = 0 }) => (
  <g opacity={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x="-150" y="-200" width="310" height="410" rx="8" fill="#00000035" />
    <rect x="-160" y="-210" width="300" height="400" rx="8" fill="#1e5a32" />
    <rect x="-160" y="-210" width="26" height="400" fill="#164a28" />
    <rect x="-120" y="-180" width="236" height="340" fill="none" stroke="#d9b45a" strokeWidth="3" />
    <text x="0" y="-20" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="34" fill="#d9b45a" letterSpacing="2">{titulo}</text>
    <text x="0" y="40" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="54" fill="#d9b45a">{sub}</text>
  </g>
);
/** Rádio de mesa antigo. */
export const Radio: React.FC<{ x: number; y: number; s?: number; t: number; on?: number }> = ({ x, y, s = 1, t, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-160 0 L-160 -170 Q-160 -250 0 -250 Q160 -250 160 -170 L160 0Z" fill="#7a4a2a" stroke="#4a2a14" strokeWidth="6" />
    <path d="M-120 -40 L-120 -160 Q-120 -210 0 -210 Q120 -210 120 -160 L120 -40Z" fill="#c8b48a" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-90 + i * 30} -190 L${-90 + i * 30} -60`} stroke="#8a6a44" strokeWidth="6" />)}
    <circle cx="-60" cy="-22" r="12" fill="#2a1a10" /><circle cx="60" cy="-22" r="12" fill="#2a1a10" />
    {on > 0 && [1, 2, 3].map((i) => <path key={i} d={`M${170 + i * 26} ${-180 + Math.sin(t * 6 + i) * 4} Q${190 + i * 30} -130 ${170 + i * 26} -80`} stroke="#f4e0a0" strokeWidth="5" fill="none" opacity={on * (0.8 - i * 0.2)} />)}
  </g>
);
/** Televisão de móvel (anos 60–70) com o que estiver passando dentro. */
export const TVMovel: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; id?: string }> = ({ x, y, s = 1, children, id = "tvm" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={id}><rect x="-200" y="-330" width="340" height="250" rx="34" /></clipPath></defs>
    <rect x="-250" y="-370" width="500" height="320" rx="20" fill="#6a4a2e" />
    <rect x="-212" y="-342" width="364" height="274" rx="40" fill="#141414" />
    <g clipPath={`url(#${id})`}><rect x="-200" y="-330" width="340" height="250" fill="#5a6a6a" /><g transform="translate(-30 -205) scale(0.18) translate(-960 -540)">{children}</g></g>
    <rect x="-200" y="-330" width="340" height="250" rx="34" fill="none" stroke="#ffffff22" strokeWidth="6" />
    <circle cx="200" cy="-280" r="14" fill="#2a2a2a" /><circle cx="200" cy="-230" r="14" fill="#2a2a2a" />
    {[-180, 180].map((lx) => <path key={lx} d={`M${lx} -50 L${lx * 1.1} 0`} stroke="#3a2a1a" strokeWidth="10" />)}
    <path d="M-40 -370 L-110 -470 M40 -370 L110 -470" stroke="#9a9a9a" strokeWidth="4" />
  </g>
);

// ───────── cenários ─────────
/** Quarto do presidente no Palácio do Catete, de manhã. */
export const QuartoCatete: React.FC<{ t: number; carta?: number; escuro?: number }> = ({ t, carta = 1, escuro = 0 }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#6a5a48" />
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-200 + i * 130} -200 L${-200 + i * 130} 840`} stroke="#5e4e3e" strokeWidth="40" opacity="0.5" />)}
    <rect x="-200" y="820" width={W + 400} height="30" fill="#4a3a2a" />
    {/* janela com luz da manhã */}
    <g transform="translate(1500 200)"><rect x="-150" y="0" width="300" height="460" fill="#e8dcb8" /><path d="M0 0 L0 460 M-150 230 L150 230" stroke="#7a6a4a" strokeWidth="10" />
      <path d={`M-200 -30 Q-130 ${240 + Math.sin(t) * 5} -170 500 L-150 500 L-150 0Z M200 -30 Q130 ${240 + Math.sin(t) * 5} 170 500 L150 500 L150 0Z`} fill="#8a6a3a" /></g>
    <path d="M1360 660 L1050 1080 L1900 1080 L1640 660Z" fill="#fff4d0" opacity="0.12" />
    <rect x="-200" y="850" width={W + 400} height="400" fill="#5a4030" />
    {/* cama */}
    <g transform="translate(560 880)"><rect x="-380" y="-260" width="40" height="260" fill="#4a2a18" /><rect x="-360" y="-120" width="760" height="90" fill="#e8e2d4" /><rect x="-360" y="-40" width="760" height="40" fill="#4a2a18" />
      <rect x="-330" y="-160" width="160" height="50" rx="20" fill="#f4f0e6" /><path d="M-160 -130 Q100 -150 390 -120 L390 -40 L-160 -40Z" fill="#a8b8c8" /></g>
    {/* mesa de cabeceira com a carta */}
    <g transform="translate(1100 880)"><rect x="-120" y="-200" width="240" height="20" fill="#4a2a18" /><rect x="-100" y="-180" width="20" height="180" fill="#4a2a18" /><rect x="80" y="-180" width="20" height="180" fill="#4a2a18" />
      <g opacity={carta}><rect x="-60" y="-222" width="110" height="22" fill="#f4efe2" transform="rotate(-6)" /><path d="M-50 -214 L40 -224" stroke="#8a8478" strokeWidth="2" /></g></g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#000" opacity={escuro} />
  </g>
);
/** Cerrado de Goiás; `obra` (0–1) levanta guindastes e esqueletos de prédios. */
export const Cerrado: React.FC<{ t: number; hora?: Hora; obra?: number }> = ({ t, hora = "dia", obra = 0 }) => (
  <g>
    <Ceu id={"cer" + hora} hora={hora} /><Nuvens t={t} n={4} />
    <path d="M-200 700 Q600 660 1100 690 Q1600 710 2120 680 L2120 1100 L-200 1100Z" fill="#b8a46a" />
    <rect x="-200" y="860" width={W + 400} height="400" fill="#b4583a" />
    {Array.from({ length: 14 }, (_, i) => {
      const x = rnd(i + 300) * W, y = 760 + rnd(i + 310) * 120, s = 0.5 + rnd(i + 320) * 0.5;
      return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 Q-10 -60 10 -100 Q-30 -130 -50 -150 M10 -100 Q40 -130 60 -170" stroke="#5a3a24" strokeWidth="12" fill="none" /><ellipse cx="-50" cy="-160" rx="60" ry="26" fill="#6a7a3a" /><ellipse cx="60" cy="-180" rx="56" ry="24" fill="#7a8a44" /></g>;
    })}
    {obra > 0 && <g opacity={Math.min(1, obra * 2)}>
      {[400, 900, 1450].map((cx, i) => <g key={i} transform={`translate(${cx} 860)`}>
        <path d={`M-10 0 L-10 ${-520 * obra} M10 0 L10 ${-520 * obra}`} stroke="#c8a040" strokeWidth="8" />
        {Array.from({ length: Math.floor(10 * obra) }, (_, k) => <path key={k} d={`M-10 ${-k * 52} L10 ${-k * 52 - 52}`} stroke="#c8a040" strokeWidth="4" />)}
        <path d={`M-160 ${-520 * obra} L220 ${-520 * obra}`} stroke="#c8a040" strokeWidth="10" /><path d={`M${150 + Math.sin(t + i) * 30} ${-520 * obra} L${150 + Math.sin(t + i) * 30} ${-380 * obra}`} stroke="#3a3a3a" strokeWidth="3" />
      </g>)}
      {[650, 1180].map((cx, i) => <g key={i}>{Array.from({ length: Math.floor(6 * obra) }, (_, k) => <g key={k}><rect x={cx - 90} y={850 - k * 60} width="180" height="10" fill="#9a9488" /><rect x={cx - 90} y={850 - k * 60} width="10" height="60" fill="#9a9488" /><rect x={cx + 80} y={850 - k * 60} width="10" height="60" fill="#9a9488" /></g>)}</g>)}
    </g>}
  </g>
);
/** Brasília: o Congresso Nacional (duas torres e as duas cúpulas) na Esplanada. */
export const Brasilia: React.FC<{ t: number; hora?: Hora; povo?: number; tropas?: number }> = ({ t, hora = "dia", povo = 0, tropas = 0 }) => (
  <g>
    <Ceu id={"bsb" + hora} hora={hora} />{hora !== "noite" && <Nuvens t={t} n={3} y={120} />}
    <rect x="-200" y="760" width={W + 400} height="400" fill={hora === "noite" ? "#2a3a2a" : "#7a9a4a"} />
    <path d="M-200 760 L2120 760 L2120 800 L-200 800Z" fill="#a8a294" />
    {/* ministérios ao fundo */}
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-100 + i * 90} y="660" width="60" height="100" fill="#d8d4cc" /><rect x={1660 + i * 90} y="660" width="60" height="100" fill="#d8d4cc" /></g>)}
    {/* plataforma */}
    <rect x="420" y="700" width="1080" height="60" fill="#e8e6e0" />
    {/* cúpula (Senado) e bacia (Câmara) */}
    <path d="M560 700 Q660 620 760 700Z" fill="#f2f0ea" stroke="#c8c4bc" strokeWidth="3" />
    <path d="M1100 640 L1400 640 Q1340 700 1250 700 Q1160 700 1100 640Z" fill="#f2f0ea" stroke="#c8c4bc" strokeWidth="3" />
    {/* torres gêmeas */}
    <rect x="900" y="260" width="50" height="440" fill="#e4e2da" /><rect x="970" y="260" width="50" height="440" fill="#d8d6ce" /><rect x="900" y="400" width="120" height="16" fill="#c8c6be" />
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M904 ${280 + i * 23} L946 ${280 + i * 23} M974 ${280 + i * 23} L1016 ${280 + i * 23}`} stroke={hora === "noite" ? "#f2d68a" : "#8aa0b0"} strokeWidth="6" />)}
    {tropas > 0 && <g opacity={tropas}>{Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${200 + i * 110} 860)`}><rect x="-12" y="-80" width="24" height="70" fill="#4e5236" /><circle cy="-92" r="13" fill="#4e5236" /></g>)}</g>}
  </g>
);
/** Estádio de futebol com torcida. */
export const Estadio: React.FC<{ t: number; cor?: string[]; agita?: number; noite?: boolean }> = ({ t, cor = ["#f2d02a", "#2a8a3a", "#f4f0e6", "#2a4aa8"], agita = 0.5, noite }) => (
  <g>
    <Ceu id={noite ? "estN" : "estD"} hora={noite ? "noite" : "dia"} />
    <path d="M-200 520 L2120 520 L2120 760 L-200 760Z" fill="#6a6a6a" />
    {Array.from({ length: 240 }, (_, i) => {
      const x = -180 + (i % 60) * 38 + (Math.floor(i / 60) % 2) * 19, y = 545 + Math.floor(i / 60) * 50 - Math.max(0, Math.sin(t * 5 + i)) * 8 * agita;
      return <circle key={i} cx={x} cy={y} r="15" fill={cor[(i * 7) % cor.length]} />;
    })}
    <rect x="-200" y="760" width={W + 400} height="400" fill="#3a8a3a" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-200 + i * 300} y="760" width="150" height="400" fill="#358035" />)}
    <path d="M-200 900 L2120 900" stroke="#f4f0e6" strokeWidth="6" opacity="0.8" />
    <g transform="translate(1600 900)"><path d="M-160 0 L-160 -170 L160 -170 L160 0" stroke="#f4f0e6" strokeWidth="10" fill="none" /><path d="M-160 -170 L-120 -130 L120 -130 L160 -170 M-120 -130 L-120 0 M120 -130 L120 0" stroke="#f4f0e6" strokeWidth="3" opacity="0.6" fill="none" /></g>
  </g>
);
/** Linha de montagem de automóveis. */
export const Fabrica: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#8a8a84" />
    {Array.from({ length: 8 }, (_, i) => <g key={i}><path d={`M${-200 + i * 300} 100 L${-50 + i * 300} 20 L${100 + i * 300} 100Z`} fill="#a8b8c0" /><path d={`M${-200 + i * 300} 100 L${100 + i * 300} 100`} stroke="#5a5a5a" strokeWidth="10" /></g>)}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-100 + i * 380} y="100" width="24" height="760" fill="#6a6a66" />)}
    <rect x="-200" y="860" width={W + 400} height="400" fill="#5a5a56" />
    <rect x="-200" y="830" width={W + 400} height="30" fill="#3a3a38" />
    {Array.from({ length: 5 }, (_, i) => <Carro key={i} x={((i * 520 + t * 60) % 2600) - 300} y={830} s={0.95} cor={["#c8c4b8", "#3a5a8a", "#9a2a22", "#2a6a4a", "#d8c890"][i]} fusca={i % 2 === 0} />)}
  </g>
);
/** Palanque de comício com faixa. */
/** Palanque. `orador` é desenhado ATRÁS da tribuna (só o tronco aparece); use P com y≈900. */
export const Palanque: React.FC<{ t: number; faixa?: string; hora?: Hora; cor?: string; fundo?: React.ReactNode; orador?: React.ReactNode }> = ({ t, faixa, hora = "tarde", cor = "#9a2a22", fundo, orador }) => (
  <g>
    <Ceu id={"pal" + hora} hora={hora} />{fundo}
    <rect x="-200" y="900" width={W + 400} height="300" fill="#7a7068" />
    {orador}
    <g transform="translate(960 620)">
      <rect x="-520" y="0" width="1040" height="300" fill="#5a3a24" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-520 + i * 95} 0 L${-520 + i * 95} 300`} stroke="#4a2e1a" strokeWidth="6" />)}
      <path d="M-560 0 L560 0" stroke="#3a2414" strokeWidth="18" />
      {faixa && <g transform={`translate(0 ${-330})`}><path d={`M-600 0 Q0 ${10 + Math.sin(t * 2) * 6} 600 0 L600 110 Q0 ${120 + Math.sin(t * 2) * 6} -600 110Z`} fill={cor} /><text x="0" y="74" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="64" fill="#f4f0e6">{faixa}</text>
        <path d="M-600 -60 L-600 360 M600 -60 L600 360" stroke="#5a4a3a" strokeWidth="12" /></g>}
      {[-60, 60].map((mx) => <g key={mx}><path d={`M${mx} 0 L${mx} -140`} stroke="#2a2a2a" strokeWidth="6" /><ellipse cx={mx} cy="-150" rx="14" ry="20" fill="#3a3a3a" /></g>)}
    </g>
  </g>
);
/** Plenário do Congresso (semicírculo de bancadas). */
export const Plenario: React.FC<{ t: number; vazio?: boolean; cor?: string; deputados?: number }> = ({ t, vazio, cor = "#2a5a3a", deputados = 1 }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#3a3430" />
    <path d="M-200 300 L2120 300" stroke="#5a4e44" strokeWidth="200" />
    <rect x="660" y="200" width="600" height="300" fill="#6a5a48" /><rect x="700" y="420" width="520" height="80" fill="#4a3a2a" />
    <g transform="translate(1160 300)"><rect x="0" y="0" width="80" height="56" fill="#1e7a3a" /><path d="M6 28 L40 4 L74 28 L40 52Z" fill="#f2c830" /><circle cx="40" cy="28" r="12" fill="#1e3a8a" /></g>
    {Array.from({ length: 5 }, (_, r) => <path key={r} d={`M${-100 - r * 60} ${640 + r * 110} Q960 ${520 + r * 110} ${2020 + r * 60} ${640 + r * 110}`} stroke={cor} strokeWidth="60" fill="none" />)}
    {!vazio && Array.from({ length: 5 }, (_, r) => Array.from({ length: 16 }, (_, i) => {
      if (rnd(r * 31 + i) > deputados) return null;
      const u = (i + 0.5) / 16, x = -100 - r * 60 + u * (2120 + r * 120), y = 620 + r * 110 - Math.sin(u * Math.PI) * 120 - 34 + Math.sin(t * 2 + i + r) * 2;
      return <g key={`${r}${i}`}><circle cx={x} cy={y} r="18" fill={["#3a2a20", "#6a5040", "#8a847c", "#2a2018"][(r + i) % 4]} /><path d={`M${x - 26} ${y + 48} Q${x - 26} ${y + 18} ${x} ${y + 16} Q${x + 26} ${y + 18} ${x + 26} ${y + 48}Z`} fill={["#2a2a30", "#3e4048", "#4a3a3a"][i % 3]} /></g>;
    }))}
  </g>
);
/** Cela/porão escuro com lâmpada pendurada. */
export const Porao: React.FC<{ t: number; luz?: number; grade?: boolean }> = ({ t, luz = 1, grade = true }) => {
  const bal = Math.sin(t * 1.3) * 8;
  return (
    <g>
      <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#1e1c1a" />
      <rect x="-200" y="820" width={W + 400} height="400" fill="#2a2724" />
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i % 10) * 210 - 100} y={Math.floor(i / 10) * 260 + 60} width="200" height="250" fill="none" stroke="#2a2826" strokeWidth="4" />)}
      <g transform={`rotate(${bal} 960 -100)`}><path d="M960 -100 L960 300" stroke="#111" strokeWidth="4" /><circle cx="960" cy="318" r="22" fill={luz > 0 ? "#fff2c0" : "#444"} /></g>
      <ellipse cx={960 + bal * 6} cy="880" rx={620 * luz} ry="120" fill="#fff2c0" opacity={0.12 * luz} />
      <path d={`M${940 + bal * 2} 340 L${400 + bal * 8} 1080 L${1520 + bal * 8} 1080 L${980 + bal * 2} 340Z`} fill="#fff2c0" opacity={0.07 * luz} />
      {grade && Array.from({ length: 9 }, (_, i) => <rect key={i} x={1460 + i * 52} y="-200" width="16" height="1300" fill="#0e0d0c" />)}
      {grade && <rect x="1440" y="480" width="480" height="18" fill="#0e0d0c" />}
    </g>
  );
};
/** Redação de jornal dos anos 70 (mesas e máquinas de escrever). */
export const Redacao: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#b8b0a0" />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={60 + i * 480} y="120" width="320" height="300" fill="#d8e0e4" stroke="#7a7468" strokeWidth="10" />)}
    <rect x="-200" y="760" width={W + 400} height="400" fill="#6a5e50" />
    {[320, 960, 1600].map((cx, i) => <g key={i} transform={`translate(${cx} 760)`}>
      <rect x="-220" y="-30" width="440" height="30" fill="#5a4030" /><rect x="-200" y="0" width="20" height="200" fill="#4a3424" /><rect x="180" y="0" width="20" height="200" fill="#4a3424" />
      <path d="M-80 -30 L-70 -100 L70 -100 L80 -30Z" fill="#2a2a2e" /><rect x="-60" y="-150" width="120" height="60" fill="#f4f0e6" transform={`translate(0 ${-((t * 10 + i * 13) % 30)})`} />
      <rect x="120" y="-60" width="70" height="30" fill="#efe9da" /><rect x="-190" y="-50" width="60" height="20" fill="#efe9da" />
    </g>)}
  </g>
);
/** Estrada de terra no meio da floresta (Transamazônica). */
export const Estrada: React.FC<{ t: number; hora?: Hora; trator?: boolean; lama?: boolean }> = ({ t, hora = "dia", trator = true, lama }) => (
  <g>
    <Ceu id={"est" + hora} hora={hora} /><Nuvens t={t} n={5} />
    <path d="M-200 640 L2120 640 L2120 1100 L-200 1100Z" fill="#2e5a2a" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={-200 + i * 62} cy={620 - rnd(i + 900) * 60} rx="70" ry={60 + rnd(i + 910) * 40} fill={["#2e6a2a", "#3a7a34", "#25551f"][i % 3]} />)}
    <path d="M880 640 L1040 640 L1700 1100 L220 1100Z" fill={lama ? "#8a4a2a" : "#b4583a"} />
    <path d="M960 640 L960 1100" stroke="#c87a52" strokeWidth="8" strokeDasharray="30 40" opacity="0.4" />
    {lama && Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={700 + rnd(i + 40) * 520} cy={800 + rnd(i + 41) * 260} rx="60" ry="14" fill="#6a3a22" />)}
    {trator && <g transform={`translate(${1180 + Math.sin(t) * 10} 900) scale(0.9)`}><rect x="-120" y="-120" width="200" height="90" fill="#e8b020" /><rect x="-40" y="-200" width="90" height="80" fill="#e8b020" /><rect x="-30" y="-190" width="70" height="50" fill="#b8d0dc" /><path d="M-170 -80 L-120 -60 L-170 -20Z" fill="#8a8a8a" /><circle cx="-70" cy="-20" r="40" fill="#1a1a1a" /><circle cx="50" cy="-30" r="54" fill="#1a1a1a" /></g>}
  </g>
);
/** Ponte Rio-Niterói sobre a baía, com o Pão de Açúcar. */
export const Ponte: React.FC<{ t: number; hora?: Hora; obra?: number }> = ({ t, hora = "dia", obra = 1 }) => (
  <g>
    <Ceu id={"pon" + hora} hora={hora} /><Nuvens t={t} n={3} />
    <path d="M60 640 Q140 420 220 400 Q290 420 330 640Z" fill="#4a6a4a" /><path d="M300 640 Q360 540 420 530 Q470 560 500 640Z" fill="#5a7a54" />
    <rect x="-200" y="620" width={W + 400} height="500" fill="#3a6a8a" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-200 + ((i * 197 + t * 20) % (W + 400))} ${680 + i * 34} l60 0`} stroke="#8ab0c8" strokeWidth="3" opacity="0.5" />)}
    <path d={`M560 600 L${560 + 1500 * obra} ${600 - 80 * obra}`} stroke="#d8d4cc" strokeWidth="26" />
    {Array.from({ length: Math.floor(16 * obra) + 1 }, (_, i) => <rect key={i} x={572 + i * 94} y={600 - i * 5} width="18" height={60 + i * 5} fill="#c8c4bc" />)}
    {obra >= 1 && Array.from({ length: 6 }, (_, i) => <rect key={i} x={((t * 120 + i * 300) % 1500) + 560} y={580 - (((t * 120 + i * 300) % 1500) / 1500) * 80} width="30" height="14" rx="5" fill={["#9a2a22", "#3a5a8a", "#d8c890"][i % 3]} />)}
  </g>
);
/** Sala de estar dos anos 70 com a TV ligada. */
export const SalaTV: React.FC<{ t: number; children?: React.ReactNode; luz?: number }> = ({ t, children, luz = 1 }) => (
  <g>
    <rect x="-200" y="-200" width={W + 400} height={H + 400} fill="#8a6a4a" />
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(i % 8) * 270 + 60} cy={Math.floor(i / 8) * 260 + 120} r="60" fill="#9a7a54" opacity="0.5" />)}
    <rect x="-200" y="860" width={W + 400} height="400" fill="#6a4a30" />
    <rect x="-200" y="840" width={W + 400} height="24" fill="#4a3220" />
    <TVMovel x={1300} y={900} s={1.25} id="tvsala">{children}</TVMovel>
    <path d="M1300 520 L700 1080 L1900 1080Z" fill="#c8e0ff" opacity={0.06 * luz * (0.8 + 0.2 * Math.sin(t * 9))} />
    <g transform="translate(420 900)"><rect x="-300" y="-200" width="600" height="160" rx="30" fill="#a83a2a" /><rect x="-330" y="-60" width="660" height="80" rx="20" fill="#8a2a1e" /><rect x="-330" y="-260" width="80" height="260" rx="30" fill="#8a2a1e" /><rect x="250" y="-260" width="80" height="260" rx="30" fill="#8a2a1e" /></g>
  </g>
);
/** Igreja da Candelária (Rio) ao fundo, para o comício. */
export const Candelaria: React.FC<{ t: number; hora?: Hora }> = ({ t, hora = "tarde" }) => (
  <g>
    <Ceu id={"can" + hora} hora={hora} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-150 + i * 230} y={300 + rnd(i + 70) * 120} width="180" height="600" fill="#8a8a90" opacity="0.6" />)}
    <g transform="translate(960 860)">
      <rect x="-260" y="-420" width="520" height="420" fill="#e8e0cc" />
      <path d="M-120 -420 Q-120 -620 0 -650 Q120 -620 120 -420Z" fill="#d8d0bc" /><path d="M0 -650 L0 -720 M-16 -700 L16 -700" stroke="#8a8478" strokeWidth="8" />
      {[-210, 210].map((tx) => <g key={tx}><rect x={tx - 50} y="-560" width="100" height="560" fill="#ece4d0" /><path d={`M${tx - 50} -560 Q${tx} -640 ${tx + 50} -560Z`} fill="#d8d0bc" /><rect x={tx - 20} y="-500" width="40" height="80" fill="#5a5048" /></g>)}
      <rect x="-60" y="-200" width="120" height="200" fill="#4a3a2a" />
    </g>
    <rect x="-200" y="860" width={W + 400} height="400" fill="#7a7470" />
  </g>
);
/** Vale do Anhangabaú (São Paulo): prédios altos e o viaduto. */
export const Anhangabau: React.FC<{ t: number; hora?: Hora }> = ({ t, hora = "tarde" }) => (
  <g>
    <Ceu id={"anh" + hora} hora={hora} />
    {Array.from({ length: 14 }, (_, i) => {
      const x = -180 + i * 160, h = 380 + rnd(i + 500) * 340;
      return <g key={i}><rect x={x} y={860 - h} width="140" height={h} fill={["#9a968e", "#b4ada0", "#8a8880", "#a8a090"][i % 4]} />
        {Array.from({ length: Math.floor(h / 50) }, (_, k) => <rect key={k} x={x + 16} y={880 - h + k * 50} width="108" height="18" fill={hora === "noite" ? "#f2d68a" : "#6a7a84"} opacity="0.7" />)}</g>;
    })}
    <path d="M-200 520 L2120 520" stroke="#c8c0b0" strokeWidth="30" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${100 + i * 250} 535 L${100 + i * 250} 860`} stroke="#b8b0a0" strokeWidth="22" />)}
    <rect x="-200" y="860" width={W + 400} height="400" fill="#6a6a62" />
  </g>
);
/** Torre de petróleo. */
export const Petroleo: React.FC<{ t: number; jorro?: number }> = ({ t, jorro = 0 }) => (
  <g>
    <Ceu id="petro" hora="tarde" /><Nuvens t={t} n={3} />
    <rect x="-200" y="820" width={W + 400} height="400" fill="#8a7a5a" />
    <g transform="translate(960 840)">
      <path d="M-200 0 L-30 -620 L30 -620 L200 0" stroke="#3a3a3a" strokeWidth="16" fill="none" />
      {Array.from({ length: 8 }, (_, i) => { const y = -i * 76, l = 200 - i * 21; return <path key={i} d={`M${-l} ${y} L${l - 21} ${y - 76} M${l} ${y} L${-l + 21} ${y - 76} M${-l} ${y} L${l} ${y}`} stroke="#4a4a4a" strokeWidth="6" />; })}
      {jorro > 0 && <g opacity={jorro}><path d={`M0 -620 Q${-20 + Math.sin(t * 8) * 10} -760 0 -820 Q${20} -760 0 -620`} fill="#141414" />{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={Math.sin(i * 2 + t * 3) * 120} cy={-760 + ((t * 300 + i * 70) % 700)} r="10" fill="#141414" />)}</g>}
    </g>
  </g>
);
/** Estacionamento à noite (Riocentro): carro e explosão. */
export const Estacionamento: React.FC<{ t: number; boom?: number }> = ({ t, boom = 0 }) => (
  <g>
    <Ceu id="rioc" hora="noite" />
    <rect x="-100" y="360" width="1300" height="400" fill="#4a4a52" /><text x="550" y="440" textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize="60" fill="#f2d68a" letterSpacing="8">RIOCENTRO</text>
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-60 + i * 104} y="500" width="60" height="30" fill="#f2d68a" opacity="0.7" />)}
    <rect x="-200" y="760" width={W + 400} height="400" fill="#2a2a2e" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-100 + i * 300} 960 L${0 + i * 300} 800`} stroke="#d8d8d8" strokeWidth="6" opacity="0.4" />)}
    <Carro x={1350} y={940} s={1.1} cor="#8a8a6a" fusca />
    {boom > 0 && <g opacity={Math.max(0, 1 - (boom - 0.3) * 0.6)}><circle cx="1350" cy="840" r={80 + boom * 260} fill="#ffcf60" opacity="0.6" /><circle cx="1350" cy="840" r={40 + boom * 140} fill="#fff4c0" /><Fumaca x={1350} y={760} escala={1.3} cor="#6a6460" semente="rio" n={6} /></g>}
  </g>
);
/** Pista de aeroporto: avião chegando, famílias esperando (volta dos exilados). */
export const Aeroporto: React.FC<{ t: number; hora?: Hora }> = ({ t, hora = "dia" }) => (
  <g>
    <Ceu id={"aer" + hora} hora={hora} /><Nuvens t={t} n={4} />
    <rect x="-200" y="700" width={W + 400} height="500" fill="#7a7a74" />
    <rect x="1100" y="520" width="900" height="180" fill="#d8d4cc" /><rect x="1100" y="520" width="900" height="40" fill="#b8b4ac" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={1130 + i * 96} y="580" width="70" height="90" fill="#6a8aa0" />)}
    <path d="M-200 820 L2120 820" stroke="#f4f0e6" strokeWidth="8" strokeDasharray="60 50" opacity="0.6" />
  </g>
);
