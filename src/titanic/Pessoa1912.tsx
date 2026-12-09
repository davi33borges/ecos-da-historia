// Pessoa de proporção realista (padrão "CenaReal", pescoço curto) com roupas e traços de 1912.
// Origem nos pés; altura ~540 unidades com s=1.
import React from "react";

const TINTA = "#2a2118";
export type Traje = "oficial" | "telegrafista" | "terno" | "marinheiro" | "vestido" | "camareira" | "padeiro" | "foguista" | "casaco" | "nu" | "gibao";
export type Chapeu = "nenhum" | "oficial" | "marinheiro" | "coco" | "cartola" | "feminino" | "touca" | "boina" | "padeiro";
export type Penteado = "calvo" | "repartido" | "curto" | "coque" | "ondulado" | "entradas";

export type Corpo1912 = {
  traje: Traje; cor?: string; calca?: string; gravata?: string; colete?: string;
  pele?: string; cabelo?: string; penteado?: Penteado; barba?: "cheia" | "aparada"; bigode?: "grosso" | "fino" | "escovinha";
  corBarba?: string; chapeu?: Chapeu; corChapeu?: string; pluma?: string; galoes?: number; idade?: number;
  altura?: number; largura?: number; gesto?: number; fala?: number; olhar?: number; piscar?: number; respira?: number; anda?: number; cabeca?: number;
  bracoEsq?: number; objeto?: "bengala" | "papel" | "binoculo" | "lanterna" | "nenhum";
  descalco?: boolean;
};

const DOURADO = "#d9b45a";

export const Pessoa1912: React.FC<Corpo1912 & { x: number; y: number; s?: number; virado?: boolean }> = (p) => {
  const {
    x, y, s = 1, virado = false, traje, cor = "#1e2433", calca, gravata = "#1d1b20", colete,
    pele = "#e6b893", cabelo = "#4a3626", penteado = "repartido", barba, bigode, corBarba, chapeu = "nenhum", corChapeu,
    pluma = "#7a2a3a", galoes = 0, idade = 0, altura = 1, largura = 1, gesto = 0, fala = 0, olhar = 0, piscar = 0,
    respira = 0, anda = 0, cabeca = 0, bracoEsq = 0, objeto = "nenhum", descalco = false,
  } = p;
  const nu = traje === "nu";
  const sapato = descalco || nu ? pele : "#1d1a16";
  const mulher = traje === "vestido" || traje === "camareira";
  const calcaCor = calca ?? (nu ? pele : traje === "padeiro" ? "#7a766c" : traje === "foguista" ? "#2c2a28" : cor);
  const peito = Math.sin(respira * Math.PI * 2) * 1.5;
  const braco = -gesto * 95;
  const passo = anda ? Math.sin(anda * Math.PI * 2) : 0, pulo = anda ? Math.abs(passo) * -6 : 0;
  const pelo = corBarba ?? cabelo;
  const manga = traje === "foguista" || nu ? pele : traje === "padeiro" ? "#efeae0" : cor;
  const casacoLongo = traje === "oficial" || traje === "telegrafista" || traje === "casaco";
  const fimCasaco = traje === "casaco" ? -120 : casacoLongo ? -214 : -236;

  const Braco: React.FC<{ lado: -1 | 1; rot: number }> = ({ lado, rot }) => (
    <g transform={`rotate(${rot} ${58 * lado} -430)`}>
      <path d={`M${58 * lado} -432 Q${74 * lado} -360 ${68 * lado} -280`} stroke={manga} strokeWidth="26" fill="none" strokeLinecap="round" />
      {traje === "foguista" && <path d={`M${58 * lado} -436 L${66 * lado} -400`} stroke="#3a3632" strokeWidth="28" strokeLinecap="round" />}
      {Array.from({ length: galoes }, (_, i) => (
        <path key={i} d={`M${57 * lado} ${-300 - i * 7} L${80 * lado} ${-302 - i * 7}`} stroke={DOURADO} strokeWidth="3.2" />
      ))}
      {!mulher && traje !== "foguista" && !nu && <path d={`M${56 * lado} -286 L${80 * lado} -288`} stroke="#ece6d8" strokeWidth="4" />}
      <circle cx={68 * lado} cy="-272" r="13" fill={pele} />
    </g>
  );

  return (
    <g transform={`translate(${x} ${y + pulo}) scale(${(virado ? -1 : 1) * s * largura} ${s * altura})`}>
      <ellipse cx="0" cy="4" rx="74" ry="10" fill="#00000022" />
      {/* pernas ou saia */}
      {mulher ? (
        <g>
          <path d="M-20 -12 L-4 -12 L-2 0 L-30 0Z M4 -12 L20 -12 L30 0 L2 0Z" fill={sapato} transform={`translate(${passo * 6} 0)`} />
          <path d={`M-50 -262 L50 -262 Q70 -120 ${92 + passo * 4} -6 Q0 6 ${-92 + passo * 4} -6 Q-70 -120 -50 -262Z`} fill={cor} />
          <path d="M-30 -250 Q-40 -120 -54 -8 M20 -250 Q28 -120 40 -6" stroke="#00000018" strokeWidth="6" fill="none" />
          {traje === "camareira" && <path d="M-36 -258 L36 -258 L44 -60 Q0 -50 -44 -60Z" fill="#f4f0e6" />}
        </g>
      ) : (
        <g>
          <g transform={`rotate(${passo * 14} -20 -250)`}><path d="M-34 -250 L-6 -250 L-10 -12 L-34 -12Z" fill={calcaCor} /><path d="M-38 -14 L-6 -14 L-4 0 L-48 0 Q-48 -10 -38 -14Z" fill={sapato} /></g>
          <g transform={`rotate(${-passo * 14} 20 -250)`}><path d="M6 -250 L34 -250 L34 -12 L10 -12Z" fill={calcaCor} /><path d="M6 -14 L38 -14 Q48 -10 48 0 L4 0Z" fill={sapato} /></g>
        </g>
      )}
      {/* tronco */}
      <g transform={`translate(0 ${-peito})`}>
        {objeto === "bengala" && <path d="M-70 -272 L-78 0" stroke="#3a2a1a" strokeWidth="7" strokeLinecap="round" />}
        <Braco lado={-1} rot={-passo * 10 - bracoEsq * 70} />
        {mulher ? (
          <path d="M-50 -440 Q-58 -340 -44 -256 L44 -256 Q58 -340 50 -440 Q0 -458 -50 -440Z" fill={cor} />
        ) : (
          <path d={`M-58 -440 Q-66 -330 ${traje === "casaco" ? -62 : -50} ${fimCasaco} L${traje === "casaco" ? 62 : 50} ${fimCasaco} Q66 -330 58 -440 Q0 -462 -58 -440Z`} fill={nu ? pele : traje === "foguista" ? "#3a3632" : traje === "padeiro" ? "#ebe5d6" : cor} stroke={traje === "padeiro" ? "#a89e88" : "none"} strokeWidth="3" />
        )}
        {/* frente do traje */}
        {traje === "terno" && <>
          <path d="M-22 -444 L22 -444 L14 -300 L-14 -300Z" fill={colete ?? "#3a3530"} />
          <path d="M-14 -444 L0 -414 L14 -444Z" fill="#efeadc" />
          <path d="M-5 -430 L5 -430 L8 -370 L0 -360 L-8 -370Z" fill={gravata} />
          <path d="M-58 -440 L-20 -446 L-10 -380 L-30 -330Z M58 -440 L20 -446 L10 -380 L30 -330Z" fill="#00000026" />
          <path d="M14 -330 Q30 -324 40 -330" stroke={DOURADO} strokeWidth="2" fill="none" />
        </>}
        {(traje === "oficial" || traje === "telegrafista") && <>
          <path d="M-14 -446 L0 -420 L14 -446Z" fill="#efeadc" />
          <path d="M-5 -434 L5 -434 L4 -418 L-4 -418Z" fill="#111" />
          <path d="M-58 -440 L-14 -446 L-26 -400Z M58 -440 L14 -446 L26 -400Z" fill="#00000030" />
          {(traje === "oficial" ? [-16, 16] : [0]).flatMap((bx) => [-396, -356, -316, -276].map((by) => <circle key={`${bx}${by}`} cx={bx} cy={by} r="4" fill={DOURADO} />))}
          <path d="M-50 -232 L50 -232" stroke="#00000030" strokeWidth="3" />
        </>}
        {traje === "casaco" && <>
          <path d="M-20 -446 L0 -410 L20 -446Z" fill="#efeadc" />
          <path d="M-58 -440 L-22 -448 L-6 -330 L-40 -300Z M58 -440 L22 -448 L6 -330 L40 -300Z" fill="#00000026" />
          <path d="M0 -330 L0 -130" stroke="#00000026" strokeWidth="3" />
        </>}
        {traje === "gibao" && <>
          <path d="M0 -446 L0 -250" stroke="#00000030" strokeWidth="3" />
          {[-420, -390, -360, -330, -300, -270].map((by) => <circle key={by} cx="4" cy={by} r="3.5" fill={DOURADO} />)}
          <path d="M-58 -440 L58 -440 L54 -424 L-54 -424Z" fill="#00000022" />
        </>}
        {traje === "marinheiro" && <>
          <path d="M-22 -446 Q0 -430 22 -446" stroke="#2a3044" strokeWidth="8" fill="none" />
          <path d="M-56 -300 L56 -300" stroke="#2a3044" strokeWidth="6" />
        </>}
        {traje === "padeiro" && <>
          {[-12, 12].flatMap((bx) => [-400, -360, -320].map((by) => <circle key={`${bx}${by}`} cx={bx} cy={by} r="3.5" fill="#cfc8b8" />))}
          <path d="M-16 -446 L16 -446 L12 -436 L-12 -436Z" fill="#dcd5c4" />
        </>}
        {traje === "foguista" && <path d="M-30 -440 Q0 -400 30 -440" fill={pele} />}
        {mulher && <>
          <path d="M-14 -450 L14 -450 L12 -424 L-12 -424Z" fill={traje === "camareira" ? "#f4f0e6" : "#00000020"} />
          <path d="M-46 -262 L46 -262" stroke="#00000030" strokeWidth="5" />
          {traje === "camareira" && <path d="M-26 -420 L26 -420 L30 -262 L-30 -262Z" fill="#f4f0e6" />}
        </>}
        {!mulher && traje !== "foguista" && !nu && !casacoLongo && traje !== "padeiro" && <rect x="-48" y="-262" width="96" height="12" fill="#00000030" />}
        <Braco lado={1} rot={braco} />
        {objeto === "papel" && <g transform={`rotate(${braco} 56 -430)`}><rect x="60" y="-300" width="34" height="44" fill="#f2ecdc" transform="rotate(-12 77 -278)" /><path d="M66 -290 L86 -294 M67 -282 L87 -286 M68 -274 L82 -277" stroke="#8a7a60" strokeWidth="2" transform="rotate(-12 77 -278)" /></g>}
        {objeto === "binoculo" && <g transform={`rotate(${braco} 56 -430)`}><rect x="54" y="-296" width="16" height="30" rx="4" fill="#1a1a18" /><rect x="72" y="-296" width="16" height="30" rx="4" fill="#1a1a18" /></g>}
        {objeto === "lanterna" && <g transform={`rotate(${braco} 56 -430)`}><path d="M68 -262 L68 -246" stroke="#2a2a26" strokeWidth="3" /><rect x="56" y="-246" width="24" height="34" rx="4" fill="#3a3a34" /><rect x="60" y="-240" width="16" height="22" fill="#f6d27a" /></g>}

        {/* cabeça */}
        <g transform={`translate(0 -456) rotate(${cabeca} 0 10)`}>
          <rect x="-12" y="-6" width="24" height="12" fill={pele} />
          <ellipse cx="-34" cy="-36" rx="7" ry="10" fill={pele} /><ellipse cx="34" cy="-36" rx="7" ry="10" fill={pele} />
          {/* coque atrás */}
          {penteado === "coque" && <ellipse cx="0" cy="-86" rx="18" ry="12" fill={cabelo} />}
          <ellipse cx="0" cy="-40" rx={mulher ? 31 : 34} ry={mulher ? 40 : 42} fill={pele} />
          {/* cabelo */}
          {penteado === "calvo" && <path d="M-35 -40 Q-38 -72 -24 -78 Q-30 -60 -30 -40Z M35 -40 Q38 -72 24 -78 Q30 -60 30 -40Z" fill={cabelo} />}
          {penteado === "entradas" && <path d="M-35 -40 Q-40 -84 -10 -84 Q-18 -76 -22 -66 Q-30 -60 -31 -40Z M35 -40 Q40 -84 10 -84 Q18 -76 22 -66 Q30 -60 31 -40Z M-10 -84 Q0 -78 10 -84 L6 -76 Q0 -74 -6 -76Z" fill={cabelo} />}
          {penteado === "repartido" && <path d="M-35 -42 Q-40 -86 0 -86 Q40 -86 35 -42 Q30 -70 10 -72 L-6 -66 Q-30 -70 -35 -42Z" fill={cabelo} />}
          {penteado === "curto" && <path d="M-34 -46 Q-38 -84 0 -84 Q38 -84 34 -46 Q30 -72 0 -74 Q-30 -72 -34 -46Z" fill={cabelo} />}
          {(penteado === "coque" || penteado === "ondulado") && (
            <path d={penteado === "ondulado"
              ? "M-34 -30 Q-46 -70 -26 -92 Q0 -106 26 -92 Q46 -70 34 -30 Q30 -62 16 -70 Q0 -76 -16 -70 Q-30 -62 -34 -30Z"
              : "M-32 -34 Q-40 -82 0 -86 Q40 -82 32 -34 Q28 -66 0 -70 Q-28 -66 -32 -34Z"} fill={cabelo} />
          )}
          {/* rugas */}
          {idade > 0 && <path d="M-16 -66 Q0 -69 16 -66 M-14 -60 Q0 -62 14 -60 M-24 -34 Q-22 -26 -18 -22 M24 -34 Q22 -26 18 -22" stroke="#b07c5a" strokeWidth="1.6" fill="none" opacity={Math.min(1, idade)} />}
          {/* olhos e sobrancelhas */}
          {[-12, 12].map((ex) => <g key={ex} transform={`translate(${ex + olhar * 2} -44) scale(1 ${Math.max(0.1, 1 - piscar)})`}><ellipse rx="3.4" ry="4" fill={TINTA} /></g>)}
          <path d="M-18 -55 Q-12 -58 -6 -55 M6 -55 Q12 -58 18 -55" stroke={mulher ? "#6a4a32" : pelo} strokeWidth={mulher ? 2 : 3} fill="none" />
          <path d="M0 -42 L-4 -26 L2 -25" stroke="#b98a68" strokeWidth="2.5" fill="none" />
          {/* barba */}
          {barba && <path d={barba === "cheia"
            ? "M-34 -38 Q-38 0 -14 12 Q0 18 14 12 Q38 0 34 -38 Q30 -20 16 -14 Q0 -8 -16 -14 Q-30 -20 -34 -38Z"
            : "M-34 -40 Q-36 0 -14 12 Q0 17 14 12 Q36 0 34 -40 Q30 -22 16 -16 Q0 -11 -16 -16 Q-30 -22 -34 -40Z"} fill={pelo} stroke="#00000022" strokeWidth="1.5" />}
          {/* boca */}
          {fala > 0.1 ? <ellipse cx="0" cy="-14" rx="7" ry={2 + fala * 5} fill="#6e2a20" /> : <path d="M-9 -15 Q0 -11 9 -15" stroke={mulher ? "#a0504a" : "#7a3a2a"} strokeWidth="2.5" fill="none" />}
          {/* bigode */}
          {(bigode || barba) && <path d={bigode === "fino" ? "M-14 -20 Q0 -25 14 -20 Q0 -21 -14 -20Z" : bigode === "escovinha" ? "M-7 -24 L7 -24 L7 -18 L-7 -18Z" : "M-19 -17 Q-12 -27 0 -23 Q12 -27 19 -17 Q10 -20 0 -18 Q-10 -20 -19 -17Z"} fill={pelo} />}
          {/* chapéu */}
          {chapeu === "oficial" && <g>
            <path d="M-42 -72 Q-46 -100 0 -102 Q46 -100 42 -72Z" fill={corChapeu ?? "#1b2030"} />
            <rect x="-38" y="-80" width="76" height="12" fill="#0e0e10" />
            <path d="M-38 -70 Q0 -60 42 -70 L40 -64 Q0 -52 -36 -64Z" fill="#0e0e10" />
            <circle cx="0" cy="-86" r="7" fill={DOURADO} /><path d="M-14 -86 L-7 -86 M7 -86 L14 -86" stroke={DOURADO} strokeWidth="3" />
          </g>}
          {chapeu === "marinheiro" && <g><ellipse cx="0" cy="-78" rx="40" ry="12" fill={corChapeu ?? "#1b2030"} /><rect x="-34" y="-80" width="68" height="10" fill="#111" /></g>}
          {chapeu === "boina" && <path d="M-36 -70 Q-40 -96 4 -96 Q46 -92 38 -70 Q0 -78 -36 -70Z" fill={corChapeu ?? "#4a4236"} />}
          {chapeu === "coco" && <g><ellipse cx="0" cy="-74" rx="46" ry="8" fill={corChapeu ?? "#1a1816"} /><path d="M-32 -74 Q-34 -112 0 -112 Q34 -112 32 -74Z" fill={corChapeu ?? "#1a1816"} /></g>}
          {chapeu === "cartola" && <g><ellipse cx="0" cy="-74" rx="48" ry="8" fill="#141312" /><path d="M-30 -74 L-32 -140 L32 -140 L30 -74Z" fill="#141312" /><rect x="-31" y="-88" width="62" height="10" fill="#2a2622" /></g>}
          {chapeu === "padeiro" && <path d="M-34 -72 Q-44 -122 0 -118 Q44 -122 34 -72Z" fill="#f2eee4" stroke="#a89e88" strokeWidth="3" />}
          {chapeu === "touca" && <path d="M-30 -78 Q-20 -96 0 -94 Q20 -96 30 -78 Q0 -84 -30 -78Z" fill="#f4f0e6" stroke="#d8d0c0" strokeWidth="2" />}
          {chapeu === "feminino" && <g>
            <ellipse cx="0" cy="-80" rx="78" ry="14" fill={corChapeu ?? "#3a2a36"} />
            <path d="M-34 -80 Q-36 -112 0 -114 Q36 -112 34 -80Z" fill={corChapeu ?? "#3a2a36"} />
            <path d="M-6 -104 Q30 -128 70 -112 Q90 -102 86 -86 Q70 -104 40 -104 Q16 -102 -6 -98Z" fill={pluma} />
            <path d="M-30 -86 L30 -86" stroke="#00000040" strokeWidth="6" />
          </g>}
        </g>
      </g>
    </g>
  );
};
