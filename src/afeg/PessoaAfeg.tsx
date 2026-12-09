// Pessoa do Afeganistão (1919–2026): usa o Pessoa1990 e acrescenta turbante, pakol, chapéu karakul,
// chapan, barba longa, lenço, burca, uniforme escolar, capacete americano etc. Origem nos pés; ~540 unidades com s=1.
import React from "react";
import { Pessoa1990, type Corpo1990 } from "../urss/Pessoa1990";

export type ChapeuAf = "turbante" | "pakol" | "karakul" | "capaceteEUA" | "kepiReal";
export type CorpoAfeg = Corpo1990 & {
  chapeuAf?: ChapeuAf; corTurbante?: string;
  barbaLonga?: boolean;            // barba até o peito (mulás, Bin Laden, Akhundzada)
  chapan?: string;                 // manto listrado de Karzai (cor base)
  colete?: string;                 // colete sobre o kameez
  burca?: string;                  // cobre a pessoa inteira (cor)
  veu?: string;                    // lenço/véu que cobre cabelo e pescoço (cor)
  rostoCoberto?: boolean;          // niqab / máscara (2022)
  olhoFechado?: boolean;           // Mulá Omar perdeu o olho direito
  livros?: boolean;                // meninas com livros no peito
  fuzil?: boolean;                 // fuzil a tiracolo
};

export const PessoaAfeg: React.FC<CorpoAfeg & { x: number; y: number; s?: number; virado?: boolean }> = (p) => {
  const { chapeuAf, corTurbante = "#efeae0", barbaLonga, chapan, colete, burca, veu, rostoCoberto, olhoFechado, livros, fuzil, ...resto } = p;
  const { x, y, s = 1, virado = false, largura = 1, altura = 1, cabeca = 0, cabelo = "#3a2c22", corBarba, pele = "#d9a47e" } = resto;
  const pelo = corBarba ?? cabelo;
  const T = `translate(${x} ${y}) scale(${(virado ? -1 : 1) * s * largura} ${s * altura})`;
  const H = `translate(0 -456) rotate(${cabeca} 0 10)`;

  if (burca) {
    // a burca cobre tudo: só se vê o tecido, as pregas e a tela na frente dos olhos
    return (
      <g transform={T}>
        <ellipse cx="0" cy="4" rx="74" ry="10" fill="#00000022" />
        <path d="M-6 -548 Q-44 -546 -46 -500 Q-50 -470 -60 -440 Q-82 -300 -96 -4 Q0 8 96 -4 Q82 -300 60 -440 Q50 -470 46 -500 Q44 -546 6 -548Z" fill={burca} />
        {[-60, -36, -12, 12, 36, 60].map((px) => <path key={px} d={`M${px * 0.5} -430 Q${px * 0.9} -220 ${px * 1.4} -6`} stroke="#00000026" strokeWidth="5" fill="none" />)}
        <path d="M-46 -470 Q0 -452 46 -470" stroke="#00000030" strokeWidth="4" fill="none" />
        <g transform={H}>
          <rect x="-22" y="-56" width="44" height="22" rx="4" fill="#00000040" />
          {Array.from({ length: 9 }, (_, i) => <path key={"v" + i} d={`M${-20 + i * 5} -55 L${-20 + i * 5} -35`} stroke={burca} strokeWidth="1.6" />)}
          {Array.from({ length: 4 }, (_, i) => <path key={"h" + i} d={`M-21 ${-52 + i * 5} L21 ${-52 + i * 5}`} stroke={burca} strokeWidth="1.6" />)}
        </g>
      </g>
    );
  }

  return (
    <g>
      {chapan && (
        // manto por trás do corpo (cai dos ombros até a canela)
        <g transform={T}><path d="M-70 -446 Q-96 -250 -84 -70 L84 -70 Q96 -250 70 -446 Q0 -470 -70 -446Z" fill={chapan} />
          {[-76, -64, 64, 76].map((sx) => <path key={sx} d={`M${sx} -440 Q${sx * 1.12} -250 ${sx * 1.06} -74`} stroke="#d8b86a" strokeWidth="3" fill="none" opacity="0.7" />)}</g>
      )}
      <Pessoa1990 {...resto} />
      <g transform={T}>
        {colete && <path d="M-50 -440 L-20 -444 L-12 -300 L-48 -290Z M50 -440 L20 -444 L12 -300 L48 -290Z" fill={colete} />}
        {chapan && <path d="M-60 -446 L-24 -450 L-34 -80 L-74 -80Z M60 -446 L24 -450 L34 -80 L74 -80Z" fill={chapan} stroke="#7a4a8a" strokeWidth="5" strokeDasharray="14 8" />}
        {fuzil && <g transform="rotate(-38 0 -360)"><rect x="-90" y="-372" width="170" height="10" rx="3" fill="#2a2622" /><rect x="40" y="-374" width="44" height="16" rx="3" fill="#6a4a2a" /><rect x="-20" y="-364" width="10" height="26" fill="#2a2622" /></g>}
        {livros && <g transform="rotate(-8 0 -370)">{["#2f5a8a", "#b8423a", "#d8a03a"].map((c, i) => <g key={c}><rect x={-34 + i * 3} y={-396 + i * 16} width="66" height="15" rx="2" fill={c} /><rect x={-30 + i * 3} y={-393 + i * 16} width="58" height="3" fill="#efe8d6" /></g>)}</g>}
        <g transform={H}>
          {olhoFechado && <g><ellipse cx="-12" cy="-44" rx="5" ry="5" fill={pele} /><path d="M-17 -44 Q-12 -41 -7 -44" stroke="#5a3a2a" strokeWidth="2" fill="none" /></g>}
          {barbaLonga && <path d="M-34 -40 Q-40 10 -26 46 Q-10 76 0 80 Q10 76 26 46 Q40 10 34 -40 Q30 -20 16 -14 Q0 -8 -16 -14 Q-30 -20 -34 -40Z" fill={pelo} stroke="#00000022" strokeWidth="1.5" />}
          {barbaLonga && <path d="M-19 -17 Q-12 -27 0 -23 Q12 -27 19 -17 Q10 -20 0 -18 Q-10 -20 -19 -17Z" fill={pelo} />}
          {rostoCoberto && <path d="M-34 -36 Q-36 6 0 14 Q36 6 34 -36 Z" fill={veu ?? "#1a1a1e"} />}
          {veu && <path fillRule="evenodd" d="M-44 -10 Q-52 -88 0 -96 Q52 -88 44 -10 Q50 20 58 40 L-58 40 Q-50 20 -44 -10Z M-29 -42 Q-29 -72 0 -74 Q29 -72 29 -42 Q29 -6 0 -2 Q-29 -6 -29 -42Z" fill={veu} />}
          {chapeuAf === "turbante" && <g fill={corTurbante}>
            <path d="M-42 -58 Q-50 -112 0 -116 Q50 -112 42 -58 Q0 -70 -42 -58Z" />
            <path d="M-40 -66 Q0 -84 40 -92 M-42 -80 Q0 -96 38 -106 M-30 -100 Q0 -110 26 -112" stroke="#00000022" strokeWidth="3" fill="none" />
            <path d="M34 -66 Q50 -40 46 10 L36 12 Q38 -30 26 -60Z" />
          </g>}
          {chapeuAf === "pakol" && <g><path d="M-38 -74 Q-40 -102 0 -104 Q40 -102 38 -74Z" fill="#8a7a62" /><rect x="-42" y="-82" width="84" height="18" rx="9" fill="#a0907a" /></g>}
          {chapeuAf === "karakul" && <g><path d="M-36 -72 L-32 -104 Q0 -112 32 -104 L36 -72 Q0 -80 -36 -72Z" fill="#5e5a56" /><path d="M-30 -96 Q-20 -92 -10 -98 Q0 -92 10 -98 Q20 -92 30 -96 M-32 -84 Q-20 -80 -8 -86 Q4 -80 16 -86 Q26 -80 34 -84" stroke="#3e3a38" strokeWidth="3" fill="none" /><path d="M0 -110 L0 -78" stroke="#3e3a38" strokeWidth="3" /></g>}
          {chapeuAf === "capaceteEUA" && <path d="M-44 -60 Q-46 -114 0 -114 Q46 -114 44 -60 Q0 -68 -44 -60Z" fill="#9a8a66" stroke="#6a5e46" strokeWidth="3" />}
          {chapeuAf === "kepiReal" && <g><path d="M-36 -74 L-32 -112 L32 -112 L36 -74Z" fill="#2a2e3a" /><path d="M-38 -72 Q0 -62 42 -72 L40 -64 Q0 -54 -36 -64Z" fill="#111" /><rect x="-34" y="-88" width="68" height="8" fill="#d9b45a" /></g>}
        </g>
      </g>
    </g>
  );
};
