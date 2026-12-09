// Marionete "criança cabeçuda" (chibi) do projeto de clipes infantis.
// Origem (0,0) = chão, entre os pés. Altura total ~ 560 px em escala 1.
// Tudo é função das props (que vêm do frame). Nada de random.
import React from "react";

export type Cabelo = "cacheado" | "espetado" | "rabo" | "coques" | "franja" | "careca";

export type Visual = {
  pele: string;
  cabelo: Cabelo;
  corCabelo: string;
  camisa: string;
  listra?: string; // listra horizontal na camisa
  bermuda: string;
  saia?: boolean;
  tenis: string;
};

export type Pose = {
  bracoE?: number; // graus abrindo para fora (0 = caído, 90 = horizontal, 170 = para cima)
  bracoD?: number;
  pernaE?: number; // graus abrindo para fora
  pernaD?: number;
  pulo?: number; // px para cima
  inclina?: number; // graus (corpo inteiro, pivô no quadril)
  cabeca?: number; // graus
  boca?: number; // 0 fechada ... 1 bem aberta
  piscar?: number; // 0 aberto, 1 fechado
  esmaga?: number; // squash: 0 normal, 1 = achatado
  giro?: number; // 0..1 = uma volta em torno de si (achata no eixo x)
};

const escurecer = (hex: string, k = 0.78) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
};

const CabeloAtras: React.FC<{ v: Visual }> = ({ v }) => {
  const c = v.corCabelo;
  if (v.cabelo === "cacheado") {
    const bolas: [number, number, number][] = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      bolas.push([Math.cos(a) * 165, -410 + Math.sin(a) * 150, 52]);
    }
    return <g fill={c}>{bolas.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}<ellipse cx={0} cy={-415} rx={175} ry={165} /></g>;
  }
  if (v.cabelo === "rabo") {
    return <g fill={c}><path d="M120 -470 Q260 -470 250 -330 Q245 -250 200 -230 Q215 -330 120 -400Z" /></g>;
  }
  if (v.cabelo === "coques") {
    return <g fill={c}><circle cx={-125} cy={-530} r={62} /><circle cx={125} cy={-530} r={62} /></g>;
  }
  return null;
};

const CabeloFrente: React.FC<{ v: Visual }> = ({ v }) => {
  const c = v.corCabelo;
  switch (v.cabelo) {
    case "cacheado":
      return <g fill={c}>{[-110, -55, 0, 55, 110].map((x, i) => <circle key={i} cx={x} cy={-515 + Math.abs(x) * 0.25} r={44} />)}</g>;
    case "espetado":
      return <path fill={c} d="M-150 -420 Q-160 -540 -60 -555 L-90 -630 L-20 -565 L0 -650 L35 -565 L95 -625 L75 -550 Q160 -530 152 -420 Q120 -500 0 -505 Q-110 -505 -150 -420Z" />;
    case "rabo":
    case "franja":
    case "coques":
      return <path fill={c} d="M-155 -400 Q-170 -555 0 -560 Q170 -555 155 -400 Q140 -470 60 -470 Q40 -440 0 -440 Q-30 -470 -60 -440 Q-110 -470 -155 -400Z" />;
    default:
      return null;
  }
};

export const Crianca: React.FC<{ v: Visual; p?: Pose; x?: number; y?: number; s?: number; virar?: boolean }> = ({ v, p = {}, x = 0, y = 0, s = 1, virar }) => {
  const { bracoE = 15, bracoD = 15, pernaE = 4, pernaD = 4, pulo = 0, inclina = 0, cabeca = 0, boca = 0.6, piscar = 0, esmaga = 0, giro = 0 } = p;
  const sy = 1 - esmaga * 0.08, sx = (1 + esmaga * 0.05) * (giro ? Math.sign(Math.cos(2 * Math.PI * giro) || 1) * Math.max(0.3, Math.abs(Math.cos(2 * Math.PI * giro))) : 1);
  const pele = v.pele, peleSombra = escurecer(pele, 0.88);
  const sombra = Math.max(0.5, 1 - pulo / 250);
  const braco = (lado: 1 | -1, ang: number) => (
    <g transform={`translate(${lado * 78} -265) rotate(${-lado * ang})`}>
      <rect x={-20} y={-6} width={40} height={78} rx={18} fill={v.camisa} />
      <rect x={-15} y={60} width={30} height={76} rx={14} fill={pele} />
      <circle cx={0} cy={140} r={23} fill={pele} />
    </g>
  );
  const perna = (lado: 1 | -1, ang: number) => (
    <g transform={`translate(${lado * 32} -120) rotate(${-lado * ang})`}>
      <rect x={-17} y={0} width={34} height={100} rx={14} fill={pele} />
      <rect x={-27 + lado * 8} y={88} width={56} height={40} rx={18} fill={v.tenis} />
      <rect x={-29 + lado * 8} y={120} width={60} height={11} rx={5} fill="#ffffff" />
    </g>
  );
  const abertura = 14 + boca * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${(virar ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={4} rx={150 * sombra} ry={24 * sombra} fill="rgba(0,0,0,0.28)" />
      <g transform={`translate(0 ${-pulo}) scale(${sx} ${sy})`}>
        <g transform={`rotate(${inclina} 0 -120)`}>
          <g transform={`rotate(${cabeca} 0 -280)`}><CabeloAtras v={v} /></g>
          {perna(-1, pernaE)}
          {perna(1, pernaD)}
          {braco(-1, bracoE)}
          {braco(1, bracoD)}
          {/* corpo */}
          <path d="M-72 -290 Q-80 -200 -66 -125 L66 -125 Q80 -200 72 -290 Q0 -305 -72 -290Z" fill={v.camisa} />
          {v.listra && <rect x={-76} y={-222} width={152} height={26} fill={v.listra} />}
          {v.saia
            ? <path d="M-70 -145 L70 -145 L98 -82 Q0 -66 -98 -82Z" fill={v.bermuda} />
            : <path d="M-68 -145 L68 -145 L72 -92 L8 -92 L0 -112 L-8 -92 L-72 -92Z" fill={v.bermuda} />}
          {/* cabeça */}
          <g transform={`rotate(${cabeca} 0 -280)`}>
            <circle cx={-150} cy={-395} r={28} fill={peleSombra} />
            <circle cx={150} cy={-395} r={28} fill={peleSombra} />
            <ellipse cx={0} cy={-405} rx={152} ry={148} fill={pele} />
            <ellipse cx={-90} cy={-350} rx={26} ry={15} fill="#ff7f8a" opacity={0.45} />
            <ellipse cx={90} cy={-350} rx={26} ry={15} fill="#ff7f8a" opacity={0.45} />
            {[-52, 52].map((ex) => (
              <g key={ex} transform={`translate(${ex} -400) scale(1 ${Math.max(0.08, 1 - piscar)})`}>
                <ellipse cx={0} cy={0} rx={19} ry={24} fill="#1a1a22" />
                <circle cx={6} cy={-8} r={7} fill="#fff" />
              </g>
            ))}
            {/* boca aberta sorrindo */}
            <path d={`M-48 -342 Q0 ${-342 + abertura * 2.1} 48 -342 Q0 -330 -48 -342Z`} fill="#3a1018" />
            <path d={`M-22 ${-342 + abertura * 1.25} Q0 ${-342 + abertura * 0.85} 22 ${-342 + abertura * 1.25} Q0 ${-342 + abertura * 1.65} -22 ${-342 + abertura * 1.25}Z`} fill="#ff6b7a" />
            <path d="M-38 -341 Q0 -334 38 -341 L36 -334 Q0 -328 -36 -334Z" fill="#fff" />
            <CabeloFrente v={v} />
          </g>
        </g>
      </g>
    </g>
  );
};

/** Elenco próprio do projeto (nada copiado da referência). */
export const TURMA: Record<string, Visual> = {
  Theo: { pele: "#8a5a3b", cabelo: "cacheado", corCabelo: "#2b1a12", camisa: "#2ec4b6", listra: "#ffffff", bermuda: "#1d3557", tenis: "#e63946" },
  Lia: { pele: "#f6c9a4", cabelo: "rabo", corCabelo: "#ff8a1f", camisa: "#ff4f9a", bermuda: "#7b2cbf", saia: true, tenis: "#ffd60a" },
  Gui: { pele: "#f1c39b", cabelo: "espetado", corCabelo: "#3a86ff", camisa: "#ffd60a", listra: "#ff7b00", bermuda: "#06d6a0", tenis: "#1d3557" },
  Nina: { pele: "#c68a5e", cabelo: "coques", corCabelo: "#1b1b1f", camisa: "#8338ec", listra: "#ffbe0b", bermuda: "#ff006e", saia: true, tenis: "#ffffff" },
};
