// Pessoa do Brasil de 1500 a 1822: usa o Pessoa1990 (corpo realista) e acrescenta por cima
// o que é da época: cocar, pintura de urucum e jenipapo, tanga, corte em cuia, gola de rufo, boina com pluma,
// chapéu de abas largas, bicorne, coroa, capa, batina de jesuíta, meias com calção, botas, faixa, dragonas,
// correntes, turbante africano, e objetos na mão (arco, lança, espada, mosquete, pena, cruz, carta).
// Origem nos pés; altura ~540 unidades com s=1.
import React from "react";
import { Pessoa1990, type Corpo1990 } from "../urss/Pessoa1990";

export type ChapeuBR = "cocar" | "boinaRen" | "abas" | "bicorne" | "tricornio" | "coroa" | "elmo" | "turbante" | "capuz";
export type ObjetoBR = "arco" | "lanca" | "espada" | "mosquete" | "pena" | "cruz" | "carta" | "machado" | "bateia" | "foice" | "chicote";

export type CorpoBR = Corpo1990 & {
  chapeuBR?: ChapeuBR; corChapeuBR?: string; plumaBR?: string;
  cabeloBR?: "cuia" | "longo" | "rabo" | "crespo" | "comprido";   // cuia = corte indígena; comprido = cabelo até o ombro
  gola?: "rufo" | "babado" | "larga";
  capa?: string; corForroCapa?: string;
  batina?: string;                 // túnica longa até os pés (jesuíta)
  tanga?: string;                  // tanga de fibra
  pintura?: "urucum" | "jenipapo" | "ambas";
  colarContas?: string;
  meias?: string;                  // calção até o joelho com meias
  botas?: string;
  faixa?: string;                  // faixa atravessada no peito
  dragonas?: boolean;              // ombreiras douradas (fardas de 1808–1822)
  correntes?: boolean;
  saiaBR?: string;                 // saia rodada longa por cima (mulheres escravizadas, vendedoras)
  turbanteCor?: string;
  objBR?: ObjetoBR;
  barbaLongaBR?: boolean;
  suicas?: boolean;                // costeletas grossas (Dom Pedro I)
  cruzCristo?: boolean;            // Cruz da Ordem de Cristo no peito (Cabral)
};

const DOURADO = "#d9b45a";

export const PessoaBR: React.FC<CorpoBR & { x: number; y: number; s?: number; virado?: boolean }> = (p) => {
  const { chapeuBR, corChapeuBR, plumaBR = "#f4efe4", cabeloBR, gola, capa, corForroCapa = "#8a2a2a", batina, tanga, pintura, colarContas, meias, botas, faixa, dragonas,
    correntes, saiaBR, turbanteCor = "#d8a040", objBR, barbaLongaBR, suicas, cruzCristo, ...resto } = p;
  const { x, y, s = 1, virado = false, largura = 1, altura = 1, cabeca = 0, cabelo = "#2a2018", corBarba, pele = "#d9a47e", gesto = 0, respira = 0, anda = 0 } = resto;
  const pelo = corBarba ?? cabelo;
  const peito = Math.sin(respira * Math.PI * 2) * 1.5;
  const passo = anda ? Math.sin(anda * Math.PI * 2) : 0, pulo = anda ? Math.abs(passo) * -6 : 0;
  const T = `translate(${x} ${y + pulo}) scale(${(virado ? -1 : 1) * s * largura} ${s * altura})`;
  const H = `translate(0 -456) rotate(${cabeca} 0 10)`;
  const braco = `rotate(${-gesto * 95} 58 -430)`;

  return (
    <g>
      {/* capa e cabelo comprido ficam por trás do corpo */}
      <g transform={T}>
        {capa && <path d="M-62 -446 Q-104 -240 -96 -20 L96 -20 Q104 -240 62 -446 Q0 -470 -62 -446Z" fill={capa} />}
        {capa && <path d="M-96 -20 L96 -20 L92 -34 L-92 -34Z" fill={corForroCapa} />}
        {(cabeloBR === "longo" || cabeloBR === "comprido") && <g transform={`translate(0 ${-peito}) ${H}`}>
          <path d={cabeloBR === "longo" ? "M-40 -50 Q-50 40 -44 70 L44 70 Q50 40 40 -50Z" : "M-40 -50 Q-46 0 -40 22 L40 22 Q46 0 40 -50Z"} fill={cabelo} />
        </g>}
      </g>
      <Pessoa1990 {...resto} penteado={cabeloBR ? ("nenhum" as never) : resto.penteado} />
      <g transform={T}>
        {/* pernas: meias e botas */}
        {(meias || botas) && <g>
          <g transform={`rotate(${passo * 14} -20 -250)`}>
            {meias && <path d="M-33 -130 L-7 -130 L-10 -14 L-33 -14Z" fill={meias} />}
            {botas && <path d="M-36 -150 L-4 -150 L-6 -14 L-36 -14Z" fill={botas} />}
          </g>
          <g transform={`rotate(${-passo * 14} 20 -250)`}>
            {meias && <path d="M7 -130 L33 -130 L33 -14 L10 -14Z" fill={meias} />}
            {botas && <path d="M4 -150 L36 -150 L36 -14 L6 -14Z" fill={botas} />}
          </g>
        </g>}
        {saiaBR && <path d={`M-52 -270 L52 -270 Q74 -120 ${96 + passo * 4} -8 Q0 4 ${-96 + passo * 4} -8 Q-74 -120 -52 -270Z`} fill={saiaBR} />}
        {batina && <path d={`M-58 -440 Q-66 -300 -70 -8 Q0 2 70 -8 Q66 -300 58 -440 Q0 -462 -58 -440Z`} fill={batina} />}
        {tanga && <path d="M-36 -262 L36 -262 L34 -236 L8 -228 L0 -206 L-8 -228 L-34 -236Z" fill={tanga} />}
        <g transform={`translate(0 ${-peito})`}>
          {pintura && (pintura === "jenipapo" || pintura === "ambas") && <g stroke="#1e1a22" strokeWidth="4" fill="none" opacity="0.75">
            <path d="M-40 -420 L-20 -400 L0 -420 L20 -400 L40 -420 M-40 -400 L-20 -380 L0 -400 L20 -380 L40 -400" />
            <path d="M-36 -340 L36 -340 M-36 -326 L36 -326" />
          </g>}
          {pintura && (pintura === "urucum" || pintura === "ambas") && <path d="M-44 -300 L44 -300 L42 -278 L-42 -278Z" fill="#b8402a" opacity="0.6" />}
          {colarContas && <path d="M-26 -446 Q0 -408 26 -446" stroke={colarContas} strokeWidth="7" strokeDasharray="2 6" strokeLinecap="round" fill="none" />}
          {cruzCristo && <g transform="translate(0 -380)"><circle r="18" fill="#f3eee2" stroke={DOURADO} strokeWidth="3" /><path d="M-5 -14h10l-2 9 9-2v10l-9-2 2 9h-10l2-9-9 2v-10l9 2z" fill="#b3261e" /></g>}
          {faixa && <path d="M-54 -436 L58 -262 L40 -252 L-58 -414Z" fill={faixa} opacity="0.92" />}
          {dragonas && [-1, 1].map((l) => <g key={l}><ellipse cx={l * 56} cy="-440" rx="20" ry="9" fill={DOURADO} />{[-14, -7, 0, 7, 14].map((f) => <path key={f} d={`M${l * 56 + f} -434 L${l * 56 + f} -418`} stroke={DOURADO} strokeWidth="3" />)}</g>)}
          {gola === "rufo" && <g transform="translate(0 -448)"><ellipse rx="44" ry="13" fill="#f6f2e8" stroke="#cfc6b2" strokeWidth="2" />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-40 + i * 8} -10 Q${-36 + i * 8} 0 ${-40 + i * 8} 10`} stroke="#cfc6b2" strokeWidth="1.6" fill="none" />)}</g>}
          {gola === "larga" && <path d="M-50 -450 L50 -450 L44 -418 Q0 -410 -44 -418Z" fill="#f6f2e8" stroke="#d8d0c0" strokeWidth="2" />}
          {gola === "babado" && <path d="M-12 -448 L12 -448 L16 -410 Q0 -398 -16 -410Z" fill="#f6f2e8" stroke="#d8d0c0" strokeWidth="2" />}
          {correntes && [-1, 1].map((l) => <g key={l} transform={l === 1 ? braco : undefined}><rect x={l * 68 - 15} y="-296" width="30" height="12" rx="4" fill="#5a5a5e" /><path d={`M${l * 68} -284 Q${l * 40} -240 0 -250`} stroke="#5a5a5e" strokeWidth="4" strokeDasharray="6 4" fill="none" /></g>)}
          {/* objeto na mão direita (acompanha o gesto) */}
          {objBR && <g transform={braco}>
            {objBR === "arco" && <g><path d="M88 -400 Q40 -272 88 -140" stroke="#6a4a2a" strokeWidth="7" fill="none" /><path d="M88 -400 L88 -140" stroke="#e8e0cc" strokeWidth="2" /></g>}
            {objBR === "lanca" && <g><path d="M70 -480 L66 -60" stroke="#6a4a2a" strokeWidth="7" /><path d="M70 -520 L80 -478 L60 -478Z" fill="#8a8a8e" /></g>}
            {objBR === "espada" && <g><path d="M68 -272 L70 -440" stroke="#c8ccd0" strokeWidth="7" strokeLinecap="round" /><path d="M52 -280 L86 -280" stroke={DOURADO} strokeWidth="7" strokeLinecap="round" /></g>}
            {objBR === "mosquete" && <g transform="rotate(-20 68 -272)"><rect x="60" y="-470" width="10" height="230" fill="#3a2e24" /><rect x="56" y="-280" width="20" height="70" rx="5" fill="#6a4a2a" /></g>}
            {objBR === "pena" && <g><path d="M70 -276 Q96 -330 110 -350 Q92 -320 74 -274Z" fill="#f4efe4" stroke="#a8a090" strokeWidth="2" /></g>}
            {objBR === "cruz" && <g><path d="M70 -272 L70 -360 M52 -336 L88 -336" stroke="#2a2018" strokeWidth="8" strokeLinecap="round" /></g>}
            {objBR === "carta" && <g transform="rotate(-10 80 -290)"><rect x="62" y="-318" width="46" height="58" fill="#f2ecdc" stroke="#c8b88e" strokeWidth="2" /><path d="M68 -304 L102 -304 M68 -294 L102 -294 M68 -284 L96 -284" stroke="#8a7a60" strokeWidth="2" /><circle cx="85" cy="-268" r="6" fill="#9c2a22" /></g>}
            {objBR === "machado" && <g><path d="M68 -272 L72 -380" stroke="#6a4a2a" strokeWidth="7" /><path d="M72 -380 L104 -392 L100 -352 L72 -360Z" fill="#8a8a8e" /></g>}
            {objBR === "bateia" && <g><ellipse cx="70" cy="-268" rx="58" ry="14" fill="#6a4a2a" /><ellipse cx="70" cy="-272" rx="40" ry="8" fill="#d8b04a" opacity="0.7" /></g>}
            {objBR === "foice" && <g><path d="M68 -272 L70 -340" stroke="#6a4a2a" strokeWidth="6" /><path d="M70 -340 Q110 -360 120 -320 Q100 -340 74 -328Z" fill="#8a8a8e" /></g>}
            {objBR === "chicote" && <g><path d="M68 -272 L80 -330" stroke="#3a2a1a" strokeWidth="6" /><path d="M80 -330 Q140 -360 160 -300 Q170 -260 150 -230" stroke="#3a2a1a" strokeWidth="3" fill="none" /></g>}
          </g>}
          <g transform={H}>
            {suicas && <path d="M-35 -48 Q-38 -20 -28 -6 L-22 -10 Q-28 -26 -30 -48Z M35 -48 Q38 -20 28 -6 L22 -10 Q28 -26 30 -48Z" fill={pelo} />}
            {barbaLongaBR && <path d="M-34 -40 Q-40 10 -26 40 Q-10 64 0 66 Q10 64 26 40 Q40 10 34 -40 Q30 -20 16 -14 Q0 -8 -16 -14 Q-30 -20 -34 -40Z" fill={pelo} stroke="#00000022" strokeWidth="1.5" />}
            {barbaLongaBR && <path d="M-19 -17 Q-12 -27 0 -23 Q12 -27 19 -17 Q10 -20 0 -18 Q-10 -20 -19 -17Z" fill={pelo} />}
            {pintura && (pintura === "urucum" || pintura === "ambas") && <path d="M-33 -50 L33 -50 L32 -38 L-32 -38Z" fill="#b8402a" opacity="0.55" />}
            {cabeloBR === "cuia" && <path d="M-38 -30 Q-44 -88 0 -90 Q44 -88 38 -30 L34 -30 L33 -58 L-33 -58 L-34 -30Z" fill={cabelo} />}
            {(cabeloBR === "longo" || cabeloBR === "comprido") && <path d="M-40 -20 Q-46 -90 0 -90 Q46 -90 40 -20 L34 -24 Q32 -66 10 -70 Q-12 -62 -32 -66 L-34 -24Z" fill={cabelo} />}
            {cabeloBR === "rabo" && <g><path d="M-35 -42 Q-40 -86 0 -86 Q40 -86 35 -42 Q30 -72 0 -74 Q-30 -72 -35 -42Z" fill={cabelo} /><path d="M-36 -40 Q-40 -30 -36 -24" stroke={cabelo} strokeWidth="8" fill="none" /></g>}
            {cabeloBR === "crespo" && <path d="M-36 -40 Q-44 -92 0 -94 Q44 -92 36 -40 Q34 -70 0 -74 Q-34 -70 -36 -40Z" fill={cabelo} stroke="#00000030" strokeWidth="3" strokeDasharray="2 3" />}
            {chapeuBR === "cocar" && <g>{Array.from({ length: 13 }, (_, i) => {
              const a = (-75 + i * 12.5) * (Math.PI / 180), cores = [plumaBR, "#c8302a", "#e8b830", "#2a6ab0"];
              return <path key={i} d={`M${Math.sin(a) * 30} ${-62 - Math.cos(a) * 14} L${Math.sin(a) * 86 - 7} ${-62 - Math.cos(a) * 80} Q${Math.sin(a) * 92} ${-62 - Math.cos(a) * 92} ${Math.sin(a) * 86 + 7} ${-62 - Math.cos(a) * 80}Z`} fill={cores[i % 4]} stroke="#00000030" strokeWidth="1.5" />;
            })}<path d="M-38 -60 Q0 -76 38 -60 L38 -50 Q0 -64 -38 -50Z" fill="#c8302a" /></g>}
            {chapeuBR === "boinaRen" && <g><path d="M-44 -66 Q-52 -104 4 -106 Q56 -102 46 -66 Q0 -76 -44 -66Z" fill={corChapeuBR ?? "#1c1a20"} /><path d="M30 -100 Q70 -130 90 -96 Q70 -110 40 -92Z" fill={plumaBR} /></g>}
            {chapeuBR === "abas" && <g><ellipse cx="0" cy="-72" rx="78" ry="13" fill={corChapeuBR ?? "#3a2e24"} /><path d="M-36 -72 Q-38 -116 0 -118 Q38 -116 36 -72Z" fill={corChapeuBR ?? "#3a2e24"} /><path d="M-36 -82 L36 -82" stroke="#00000040" strokeWidth="6" />{plumaBR !== "#f4efe4" && <path d="M20 -110 Q60 -130 80 -100 Q60 -112 30 -98Z" fill={plumaBR} />}</g>}
            {chapeuBR === "bicorne" && <g><path d="M-80 -66 Q-60 -120 0 -112 Q60 -120 80 -66 Q0 -84 -80 -66Z" fill={corChapeuBR ?? "#141418"} /><path d="M-60 -78 Q0 -94 60 -78" stroke={DOURADO} strokeWidth="4" fill="none" /><circle cx="-6" cy="-96" r="9" fill={plumaBR === "#f4efe4" ? "#2a6a3a" : plumaBR} stroke={DOURADO} strokeWidth="2" /></g>}
            {chapeuBR === "tricornio" && <g><path d="M-62 -70 L-40 -112 L40 -112 L62 -70 L0 -82Z" fill={corChapeuBR ?? "#1c1a1c"} /><path d="M-62 -70 L0 -82 L62 -70" stroke={DOURADO} strokeWidth="3" fill="none" /></g>}
            {chapeuBR === "coroa" && <g><path d="M-34 -70 L-38 -112 L-20 -96 L0 -122 L20 -96 L38 -112 L34 -70Z" fill={DOURADO} stroke="#9a7a2a" strokeWidth="2" /><circle cx="0" cy="-122" r="6" fill="#c8302a" /><rect x="-34" y="-80" width="68" height="10" fill="#9a2a2a" /></g>}
            {chapeuBR === "elmo" && <g><path d="M-44 -64 Q-46 -112 0 -116 Q46 -112 44 -64Z" fill="#9a9aa0" /><path d="M-70 -62 Q0 -50 70 -62 L64 -54 Q0 -42 -64 -54Z" fill="#8a8a90" /><path d="M0 -118 L0 -136" stroke="#8a8a90" strokeWidth="6" /></g>}
            {chapeuBR === "turbante" && <g><path d="M-40 -54 Q-50 -118 0 -116 Q50 -118 40 -54 Q0 -70 -40 -54Z" fill={turbanteCor} /><path d="M-34 -70 Q0 -100 36 -96 M-30 -92 Q0 -108 26 -110" stroke="#00000025" strokeWidth="3" fill="none" /><path d="M24 -110 Q46 -126 40 -100Z" fill={turbanteCor} /></g>}
            {chapeuBR === "capuz" && <path fillRule="evenodd" d="M-46 -4 Q-56 -96 0 -104 Q56 -96 46 -4 L-46 -4Z M-32 -40 Q-32 -76 0 -78 Q32 -76 32 -40 Q32 -6 0 -2 Q-32 -6 -32 -40Z" fill={corChapeuBR ?? "#3a2e24"} />}
          </g>
        </g>
      </g>
    </g>
  );
};
