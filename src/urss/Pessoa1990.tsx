// Pessoa do fim do século XX: usa o corpo realista do Pessoa1912 e acrescenta por cima
// os traços de 1917–1991 (marca de nascença, óculos, medalhas, platinas, cabelos e chapéus da época).
// Origem nos pés; altura ~540 unidades com s=1.
import React from "react";
import { Pessoa1912, type Corpo1912 } from "../titanic/Pessoa1912";

export type Cabelo90 = "volumoso" | "topete" | "penteadoTras" | "laque" | "cacheado" | "lateral" | "lenco";
export type Chapeu90 = "ushanka" | "quepeSov" | "quepeRDA" | "capacete" | "capaceteBombeiro" | "boneOperario";

export type Corpo1990 = Omit<Corpo1912, "penteado"> & {
  penteado?: Corpo1912["penteado"] | Cabelo90;
  chapeu90?: Chapeu90;
  mancha?: boolean;          // marca de nascença de Gorbachev
  oculos?: "aro" | "grosso";
  medalhas?: number;         // fileira de medalhas no peito
  estrelas?: number;         // estrelas de Herói (Brejnev usava várias)
  platinas?: string;         // cor das platinas (militar)
  sobrancelhas?: "grossas";
  cachimbo?: boolean;
  colar?: boolean;           // colar de pérolas
  cavanhaque?: boolean;      // Lênin
  corLenco?: string;
};

const DOURADO = "#d9b45a", VERMELHO = "#a82a22";

export const Pessoa1990: React.FC<Corpo1990 & { x: number; y: number; s?: number; virado?: boolean }> = (p) => {
  const { x, y, s = 1, virado = false, penteado = "repartido", chapeu90, mancha, oculos, medalhas = 0, estrelas = 0, platinas,
    sobrancelhas, cachimbo, colar, cavanhaque, corLenco = "#8a3a34", ...resto } = p;
  const base = ["calvo", "repartido", "curto", "coque", "ondulado", "entradas"].includes(penteado as string) ? (penteado as Corpo1912["penteado"]) : undefined;
  const { altura = 1, largura = 1, respira = 0, anda = 0, cabeca = 0, cabelo = "#4a3626", pele = "#e6b893", corBarba, traje } = resto;
  const mulher = traje === "vestido" || traje === "camareira";
  const peito = Math.sin(respira * Math.PI * 2) * 1.5;
  const passo = anda ? Math.sin(anda * Math.PI * 2) : 0, pulo = anda ? Math.abs(passo) * -6 : 0;
  const pelo = corBarba ?? cabelo;

  return (
    <g>
      <Pessoa1912 x={x} y={y} s={s} virado={virado} {...resto} penteado={base ?? ("nenhum" as any)} />
      <g transform={`translate(${x} ${y + pulo}) scale(${(virado ? -1 : 1) * s * largura} ${s * altura})`}>
        <g transform={`translate(0 ${-peito})`}>
          {/* platinas */}
          {platinas && [-1, 1].map((l) => <rect key={l} x={l === -1 ? -60 : 30} y="-446" width="30" height="12" rx="3" fill={platinas} stroke={DOURADO} strokeWidth="1.5" />)}
          {/* colar */}
          {colar && <path d="M-16 -446 Q0 -420 16 -446" stroke="#f4f0e6" strokeWidth="4" strokeDasharray="1 5" strokeLinecap="round" fill="none" />}
          {/* estrelas de Herói e medalhas */}
          {Array.from({ length: estrelas }, (_, i) => (
            <path key={"e" + i} transform={`translate(${-44 + i * 11} -410) scale(0.5)`} d="M0 -10 L3 -3 L10 -3 L4 2 L6 10 L0 5 L-6 10 L-4 2 L-10 -3 L-3 -3Z" fill={DOURADO} />
          ))}
          {Array.from({ length: medalhas }, (_, i) => (
            <g key={"m" + i} transform={`translate(${-46 + (i % 5) * 10} ${-388 + Math.floor(i / 5) * 12})`}>
              <rect x="-4" y="-5" width="8" height="5" fill={[VERMELHO, "#2a5a9a", "#e8c040", "#3a7a3a"][i % 4]} />
              <circle cy="3" r="3.2" fill={DOURADO} />
            </g>
          ))}
          {/* cabeça */}
          <g transform={`translate(0 -456) rotate(${cabeca} 0 10)`}>
            {penteado === "volumoso" && <path stroke="#00000026" strokeWidth="2" d="M-36 -40 Q-46 -92 0 -98 Q46 -94 36 -40 Q34 -70 14 -78 Q-6 -80 -22 -72 Q-32 -64 -36 -40Z" fill={cabelo} />}
            {penteado === "topete" && <path d="M-35 -42 Q-42 -88 -4 -96 Q30 -100 38 -78 Q42 -60 35 -42 Q30 -66 16 -74 Q-4 -84 -20 -72 Q-30 -64 -35 -42Z" fill={cabelo} />}
            {penteado === "penteadoTras" && <path d="M-35 -42 Q-40 -88 0 -90 Q40 -88 35 -42 Q32 -74 0 -78 Q-32 -74 -35 -42Z" fill={cabelo} />}
            {penteado === "laque" && <path d="M-40 -24 Q-54 -78 -20 -100 Q8 -112 32 -96 Q54 -78 40 -24 Q36 -60 20 -72 Q0 -60 -26 -66 Q-36 -52 -40 -24Z" fill={cabelo} />}
            {penteado === "cacheado" && <path d="M-36 -36 Q-46 -66 -34 -84 Q-24 -100 -4 -98 Q14 -104 30 -90 Q46 -74 36 -36 Q32 -62 18 -70 Q0 -74 -18 -70 Q-32 -62 -36 -36Z" fill={cabelo} stroke="#00000022" strokeWidth="2" strokeDasharray="3 4" />}
            {penteado === "lateral" && <path d="M-35 -42 Q-40 -86 0 -88 Q40 -86 35 -42 Q30 -72 14 -74 L-24 -66 Q-32 -60 -35 -42Z" fill={cabelo} />}
            {penteado === "lenco" && <g>
              <path fillRule="evenodd" d="M-42 -16 Q-50 -86 0 -94 Q50 -86 42 -16 Q36 4 22 8 L-22 8 Q-36 4 -42 -16Z M-30 -40 Q-30 -70 0 -72 Q30 -70 30 -40 Q30 -8 0 -4 Q-30 -8 -30 -40Z" fill={corLenco} />
              <path d="M-8 6 L-16 22 L0 14 L16 22 L8 6Z" fill={corLenco} />
            </g>}
            {/* marca de nascença: mancha no alto da testa, à esquerda de quem olha */}
            {mancha && <path d="M-6 -80 Q-18 -84 -22 -74 Q-28 -70 -20 -64 Q-12 -60 -8 -66 Q-2 -64 0 -70 Q2 -78 -6 -80Z" fill="#a8564a" opacity="0.8" />}
            {sobrancelhas === "grossas" && <path d="M-22 -57 Q-12 -63 -4 -56 M4 -56 Q12 -63 22 -57" stroke={pelo} strokeWidth="6" strokeLinecap="round" fill="none" />}
            {cavanhaque && <path d="M-12 -8 Q0 14 12 -8 Q0 -2 -12 -8Z M-19 -17 Q-12 -27 0 -23 Q12 -27 19 -17 Q10 -20 0 -18 Q-10 -20 -19 -17Z" fill={pelo} />}
            {oculos && <g fill="none" stroke={oculos === "grosso" ? "#1a1816" : "#4a4440"} strokeWidth={oculos === "grosso" ? 3.6 : 2}>
              <rect x="-22" y="-51" width="18" height="14" rx="4" /><rect x="4" y="-51" width="18" height="14" rx="4" /><path d="M-4 -46 L4 -46 M-22 -46 L-33 -48 M22 -46 L33 -48" />
            </g>}
            {cachimbo && <g><path d="M4 -14 Q20 -10 26 -2" stroke="#3a2618" strokeWidth="4" fill="none" /><rect x="22" y="-10" width="10" height="14" rx="3" fill="#4a3020" /></g>}
            {chapeu90 === "ushanka" && <g fill="#5a4a3a"><path d="M-44 -66 Q-46 -110 0 -112 Q46 -110 44 -66Z" /><path d="M-44 -70 Q-52 -40 -40 -22 L-32 -26 Q-38 -46 -34 -66Z M44 -70 Q52 -40 40 -22 L32 -26 Q38 -46 34 -66Z" /><rect x="-44" y="-78" width="88" height="14" rx="6" fill="#6a5846" /></g>}
            {(chapeu90 === "quepeSov" || chapeu90 === "quepeRDA") && <g>
              <path d="M-46 -74 Q-50 -104 0 -106 Q50 -104 46 -74Z" fill={chapeu90 === "quepeSov" ? "#56603e" : "#6a6e66"} />
              <rect x="-38" y="-80" width="76" height="11" fill={chapeu90 === "quepeSov" ? VERMELHO : "#2a3a2a"} />
              <path d="M-38 -70 Q0 -60 42 -70 L40 -64 Q0 -52 -36 -64Z" fill="#111" />
              <circle cx="0" cy="-75" r="5" fill={chapeu90 === "quepeSov" ? "#e0b040" : "#c8c8c0"} />
            </g>}
            {chapeu90 === "capacete" && <path d="M-42 -62 Q-44 -112 0 -112 Q44 -112 42 -62 Q0 -70 -42 -62Z" fill="#4e5838" stroke="#00000030" strokeWidth="2" />}
            {chapeu90 === "capaceteBombeiro" && <g><path d="M-44 -62 Q-46 -114 0 -114 Q46 -114 44 -62 Q0 -72 -44 -62Z" fill="#b8a040" /><path d="M0 -114 L0 -66" stroke="#8a7830" strokeWidth="5" /></g>}
            {chapeu90 === "boneOperario" && <g><path d="M-36 -70 Q-40 -98 0 -98 Q40 -98 36 -70Z" fill="#3e3a36" /><path d="M-36 -72 Q-10 -66 30 -64 L46 -60 Q10 -60 -36 -66Z" fill="#2a2724" /></g>}
          </g>
        </g>
      </g>
    </g>
  );
};
