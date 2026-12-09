// Personagem da 2ª Guerra (marionete de recorte, mesmo molde do Romano/Cabral).
// Origem (0,0) = base do pescoço; rosto centrado em y = -150 (dentro do grupo da cabeça, que desce 85 px);
// corpo até y = +560 (escala 1). Poses vêm por props calculadas a partir do frame.
import type { Pose } from "../roma2d/Romano";

export type Medalha = "cruzFerro" | "ferido" | "cruzCavaleiro" | "pourLeMerite" | "estrelaHeroi" | "bandeiraVermelha";

export type VisualMilitar = {
  pele?: string;
  cabelo?: string;
  penteado?: "hitler" | "paraTras" | "lisoTras" | "entradas" | "volumoso" | "raspado" | "calvo";
  bigode?: "nenhum" | "escovinha" | "grosso" | "fino";
  oculos?: boolean;              // óculos redondos
  oculosQuepe?: boolean;         // óculos de proteção presos no quepe (Rommel)
  estrelasOmbro?: number;        // estrelas de general americano no ombro
  boinaCor?: string; boinaInsignias?: number;
  estrelasCapacete?: number;     // estrelas na frente do capacete (Patton)
  corBigode?: string;
  grisalho?: boolean;            // rugas e sobrancelhas claras
  largura?: number;              // 1 = normal; 0.9 rosto fino; 1.12 rosto largo
  papada?: boolean;
  nariz?: number;                // escala do nariz (1 normal)
  corOlhos?: string;
  dentesOuro?: boolean;
  sorrisoAberto?: boolean;       // sorriso largo mostrando os dentes (Eisenhower)          // aparecem quando sorri (Tchuikov)
  cobertura?: "nenhuma" | "quepe" | "stahlhelm" | "ssh40" | "pilotka" | "ushanka" | "capaceteRomeno" | "m1" | "brodie" | "boina";
  quepeCor?: string; quepeFaixa?: string; quepeCordao?: string; insignia?: "aguia" | "estrela";
  farda?: "alemao" | "sovietico" | "stalin" | "goring" | "romeno" | "americano" | "britanico" | "terno";
  corFarda?: string;
  gola?: "aberta" | "fechada";
  golaCor?: string;              // patches da gola (Kragenspiegel / petlitsy)
  golaDetalhe?: string;          // bordado (ouro dos generais alemães, prata das praças)
  estrelasGola?: number;         // generais soviéticos (1942)
  ombreira?: string;             // cor da ombreira; undefined = sem (soviéticos até jan/1943)
  listrado?: boolean;            // camiseta listrada de marinheiro (telnyashka) na gola
  medalhas?: Medalha[];
  objeto?: "cachimbo" | "bastao" | "mosin" | "ppsh" | "binoculo" | "mapa" | "fuzil" | "gaita" | "bengala" | "bilhete";
};

function escurece(hex: string, k = 0.82) {
  const n = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.min(255, Math.round(((n >> s) & 255) * k)).toString(16).padStart(2, "0");
  return `#${c(16)}${c(8)}${c(0)}`;
}
const OURO = "#d9a43a";
const BOCHECHA = "#e8937c";

const Estrela: React.FC<{ x: number; y: number; r: number; cor: string }> = ({ x, y, r, cor }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  }).join(" ");
  return <polygon points={pts} fill={cor} />;
};
const Aguia: React.FC<{ x: number; y: number; s: number; cor: string }> = ({ x, y, s, cor }) => (
  // águia estilizada de asas abertas (sem suástica)
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={cor}>
    <path d="M0 -6 L-46 -14 L-40 -6 L-34 -2 L-40 2 L-14 4 L0 14 L14 4 L40 2 L34 -2 L40 -6 L46 -14Z" />
    <circle cx="0" cy="-10" r="6" />
  </g>
);
const CruzPatee: React.FC<{ x: number; y: number; r: number; cor: string; borda: string }> = ({ x, y, r, cor, borda }) => {
  const d = (k: number) => `M${-k * 0.32} ${-k} L${k * 0.32} ${-k} L${k * 0.12} ${-k * 0.12} L${k} ${-k * 0.32} L${k} ${k * 0.32} L${k * 0.12} ${k * 0.12} L${k * 0.32} ${k} L${-k * 0.32} ${k} L${-k * 0.12} ${k * 0.12} L${-k} ${k * 0.32} L${-k} ${-k * 0.32} L${-k * 0.12} ${-k * 0.12}Z`;
  return <g transform={`translate(${x} ${y})`}><path d={d(r)} fill={borda} /><path d={d(r * 0.8)} fill={cor} /></g>;
};

export const Militar: React.FC<VisualMilitar & Pose> = (p) => {
  const {
    pele = "#efc49c", cabelo = "#3a2a1c", penteado = "lisoTras", bigode = "nenhum", corBigode, grisalho = false,
    largura = 1, papada = false, nariz = 1, corOlhos = "#2a1d14", dentesOuro = false, sorrisoAberto = false,
    cobertura = "nenhuma", quepeCor, quepeFaixa, quepeCordao, insignia,
    farda = "alemao", corFarda, gola = "fechada", golaCor, golaDetalhe, estrelasGola = 0, ombreira, listrado = false,
    medalhas = [], objeto, oculos = false, oculosQuepe = false, estrelasOmbro = 0, boinaCor = "#1d1b20", boinaInsignias = 0, estrelasCapacete = 0,
    respira = 0, piscar = 0, olhos = 1, sobrancelha = 0, sorriso = 0, cabeca = 0, olhar = 0, boca = 0,
  } = p;
  const cor = corFarda ?? { alemao: "#6d7363", sovietico: "#7d7650", stalin: "#bdb59a", goring: "#dcd9ce", romeno: "#7b6a45", americano: "#6b6a45", britanico: "#8a7a52", terno: "#4a4c52" }[farda];
  const corSomb = escurece(cor, 0.84);
  const peleSombra = escurece(pele, 0.88);
  const cabeloSombra = escurece(cabelo, 0.72);
  const sobrancelhaCor = grisalho ? "#8e8984" : cabeloSombra;
  const bigodeCor = corBigode ?? escurece(cabelo, 0.85);
  const peito = 1 + Math.sin(respira * Math.PI * 2) * 0.012;
  const abertura = Math.max(0.06, 1 - piscar);
  const camisa = farda === "goring" || farda === "terno" ? "#f4f2ea" : farda === "americano" ? "#9a9670" : farda === "britanico" ? "#a8986c" : "#cfcabb";
  const tem = (m: Medalha) => medalhas.includes(m);

  return (
    <g>
      {/* ---------- corpo ---------- */}
      <g transform={`scale(${peito} ${peito})`}>
        <path d="M-310 560 Q-300 220 -140 120 L140 120 Q300 220 310 560Z" fill={cor} />
        {/* bolsos do peito com lapela */}
        {[-1, 1].map((s) => (
          <g key={s}>
            <rect x={s * 140 - 62} y="270" width="124" height="120" rx="10" fill={corSomb} opacity="0.55" />
            <path d={`M${s * 140 - 68} 262 L${s * 140 + 68} 262 L${s * 140 + 62} 300 Q${s * 140} 318 ${s * 140 - 62} 300Z`} fill={corSomb} />
            <circle cx={s * 140} cy="296" r="7" fill={farda === "sovietico" || farda === "stalin" ? escurece(cor, 0.7) : "#a7a9a2"} />
          </g>
        ))}
        {/* ombreiras */}
        {ombreira && [-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 205} 160) rotate(${s * 24})`}>
            <rect x="-62" y="-17" width="124" height="34" rx="16" fill={ombreira} />
            {[-36, -12, 12, 36].map((x) => <path key={x} d={`M${x - 8} -12 Q${x} 0 ${x - 8} 12`} stroke={escurece(ombreira, 0.75)} strokeWidth="4" fill="none" />)}
          </g>
        ))}

        {estrelasOmbro > 0 && [-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 205} 160) rotate(${s * 24})`}>
            {Array.from({ length: estrelasOmbro }, (_, i) => <Estrela key={i} x={(i - (estrelasOmbro - 1) / 2) * 30} y={0} r={13} cor="#d7dbe0" />)}
          </g>
        ))}
        {gola === "aberta" ? (
          <g>
            {/* camisa e gravata no V da gola */}
            <path d="M-96 118 L96 118 L0 318Z" fill={camisa} />
            <path d="M-13 150 L13 150 L19 290 L0 314 L-19 290Z" fill="#26241f" />
            <path d="M-17 126 L17 126 L13 152 L-13 152Z" fill="#33302a" />
            {[-1, 1].map((s) => (
              <g key={s}>
                <path d={`M${s * 150} 116 L${s * 96} 116 L0 318 L${s * 34} 340 L${s * 168} 176Z`} fill={corSomb} />
                {golaCor && (
                  <g transform={`translate(${s * 108} 168) rotate(${s * -62})`}>
                    <rect x="-34" y="-15" width="68" height="30" rx="5" fill={golaCor} />
                    {golaDetalhe && <path d="M-22 -6 Q-8 -14 0 -2 Q8 -14 22 -6 M-22 6 Q-8 -2 0 10 Q8 -2 22 6" stroke={golaDetalhe} strokeWidth="4" fill="none" />}
                  </g>
                )}
              </g>
            ))}
            {[370, 450, 530].map((y) => <circle key={y} cx="0" cy={y} r="9" fill="#a7a9a2" />)}
          </g>
        ) : farda === "stalin" ? (
          <g>
            {/* túnica de Stálin: gola virada, sem insígnias */}
            <path d="M-6 150 L-6 560 L6 560 L6 150Z" fill={corSomb} />
            {[-1, 1].map((s) => <path key={s} d={`M0 150 L${s * 112} 112 L${s * 150} 140 L${s * 100} 214Z`} fill={escurece(cor, 0.9)} />)}
            {[250, 330, 410, 490].map((y) => <circle key={y} cx="0" cy={y} r="8" fill={escurece(cor, 0.68)} />)}
          </g>
        ) : (
          <g>
            {/* gola alta fechada */}
            {listrado && <g>{[0, 1, 2].map((i) => <rect key={i} x="-60" y={136 + i * 14} width="120" height="7" fill={i % 2 ? "#f4f4f0" : "#1f3a7a"} />)}</g>}
            <path d={`M-102 118 L102 118 L112 168 Q0 ${listrado ? 150 : 190} -112 168Z`} fill={farda === "alemao" && golaCor ? "#3e4a3c" : corSomb} />
            {listrado && <path d="M-60 130 L60 130 L0 210Z" fill="#f4f4f0" />}
            {listrado && [0, 1, 2, 3].map((i) => <path key={i} d={`M${-50 + i * 12} ${140 + i * 18} L${50 - i * 12} ${140 + i * 18}`} stroke="#1f3a7a" strokeWidth="7" />)}
            {golaCor && [-1, 1].map((s) => (
              <g key={s}>
                <rect x={s > 0 ? 38 : -96} y="128" width="58" height="32" rx="5" fill={golaCor} />
                {golaDetalhe && <path d={`M${s > 0 ? 44 : -90} 138 L${s > 0 ? 90 : -44} 138 M${s > 0 ? 44 : -90} 150 L${s > 0 ? 90 : -44} 150`} stroke={golaDetalhe} strokeWidth="4" />}
                {Array.from({ length: estrelasGola }, (_, i) => <Estrela key={i} x={s * (52 + i * 14)} y={144} r={8} cor={OURO} />)}
              </g>
            ))}
            {!listrado && <path d="M-4 175 L-4 560 L4 560 L4 175Z" fill={corSomb} />}
            {[230, 330, 430, 530].map((y) => <circle key={y} cx="0" cy={y} r="9" fill={farda === "alemao" ? "#a7a9a2" : escurece(cor, 0.7)} />)}
          </g>
        )}

        {/* medalhas */}
        {tem("cruzCavaleiro") && <g><path d="M-8 150 L8 150 L6 196 L-6 196Z" fill="#b8202a" /><CruzPatee x={0} y={212} r={24} cor="#1b1b1b" borda="#d7dbe0" /></g>}
        {tem("pourLeMerite") && <g><path d="M-8 150 L8 150 L6 180 L-6 180Z" fill="#26262a" /><g transform="translate(0 196) rotate(45)"><CruzPatee x={0} y={0} r={22} cor="#2f57b8" borda={OURO} /></g></g>}
        {tem("cruzFerro") && <CruzPatee x={140} y={tem("ferido") ? 330 : 345} r={28} cor="#1b1b1b" borda="#d7dbe0" />}
        {tem("ferido") && <ellipse cx="140" cy="405" rx="24" ry="28" fill="#2a2a2a" stroke="#666" strokeWidth="4" />}
        {tem("estrelaHeroi") && <g><rect x="114" y="200" width="52" height="22" rx="3" fill="#b8202a" /><Estrela x={140} y={252} r={28} cor="#e9b843" /></g>}
        {tem("bandeiraVermelha") && <g><path d="M160 270 L196 270 L190 300 L166 300Z" fill="#b8202a" /><circle cx="178" cy="322" r="22" fill="#e9b843" /><Estrela x={178} y={322} r={13} cor="#b8202a" /></g>}

        {/* pescoço */}
        <path d="M-56 30 L56 30 L64 128 Q0 168 -64 128Z" fill={peleSombra} />
        {papada && <ellipse cx="0" cy="104" rx="104" ry="40" fill={peleSombra} />}

        {/* objetos */}
        {objeto === "cachimbo" && (
          <g transform="translate(185 410) rotate(-15)">
            <path d="M-80 -40 L20 -18" stroke="#2a1a10" strokeWidth="12" strokeLinecap="round" />
            <path d="M10 -50 L50 -50 L46 0 Q30 14 14 0Z" fill="#4a2a18" />
            <ellipse cx="30" cy="-50" rx="20" ry="6" fill="#1c120b" />
            <ellipse cx="34" cy="10" rx="42" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "bastao" && (
          <g transform="translate(190 420) rotate(-30)">
            <rect x="-20" y="-170" width="40" height="200" rx="10" fill="#e9e4d6" />
            <rect x="-22" y="-176" width="44" height="22" rx="6" fill={OURO} />
            <rect x="-22" y="14" width="44" height="22" rx="6" fill={OURO} />
            {[-120, -80, -40].map((y) => <circle key={y} cx="0" cy={y} r="7" fill={OURO} />)}
            <ellipse cx="0" cy="10" rx="44" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "mapa" && (
          <g transform="translate(-190 420) rotate(18)">
            <rect x="-26" y="-150" width="52" height="210" rx="22" fill="#e6dcc0" />
            <path d="M-20 -110 L20 -100 M-20 -60 L20 -70" stroke="#a3201c" strokeWidth="5" />
            <ellipse cx="0" cy="10" rx="44" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "binoculo" && (
          <g transform="translate(0 380)">
            <path d="M-80 -220 Q0 -60 80 -220" stroke="#3b2a1a" strokeWidth="6" fill="none" />
            <rect x="-62" y="-90" width="54" height="90" rx="14" fill="#2b2b28" />
            <rect x="8" y="-90" width="54" height="90" rx="14" fill="#2b2b28" />
            <rect x="-14" y="-64" width="28" height="22" fill="#45453f" />
          </g>
        )}
        {(objeto === "mosin" || objeto === "fuzil") && (
          <g transform="translate(40 330) rotate(-38)">
            <rect x="-300" y="-9" width="560" height="18" rx="5" fill="#2e2e2c" />
            <path d="M-120 -14 L190 -14 L260 6 L300 40 L240 40 L170 14 L-120 14Z" fill="#6b4426" />
            {objeto === "mosin" && <g><rect x="-30" y="-40" width="150" height="20" rx="8" fill="#1f1f1d" /><rect x="-40" y="-44" width="20" height="28" rx="4" fill="#1f1f1d" /></g>}
            <ellipse cx="150" cy="14" rx="44" ry="32" fill={pele} />
            <ellipse cx="-60" cy="10" rx="40" ry="30" fill={pele} />
          </g>
        )}
        {objeto === "gaita" && (
          <g transform="translate(150 380)">
            {[-30, 0, 30].map((dx, i) => <line key={i} x1={20 + dx * 0.3} y1={-20} x2={90 + dx} y2={-420 + i * 50} stroke="#1d1b20" strokeWidth="14" strokeLinecap="round" />)}
            {[-30, 0, 30].map((dx, i) => <rect key={i} x={84 + dx} y={-432 + i * 50} width="16" height="20" rx="4" fill="#e6e0d0" />)}
            <ellipse cx="0" cy="40" rx="110" ry="80" fill="#a3201c" />
            {[-60, -20, 20, 60].map((x) => <line key={x} x1={x} y1={-30} x2={x} y2={110} stroke="#1f3a2a" strokeWidth="10" opacity="0.7" />)}
            {[0, 40, 80].map((y) => <line key={y} x1={-100} y1={y} x2={100} y2={y} stroke="#1f3a2a" strokeWidth="8" opacity="0.6" />)}
            <line x1="-60" y1="60" x2="-150" y2="160" stroke="#1d1b20" strokeWidth="12" />
            <ellipse cx="-40" cy="10" rx="44" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "bengala" && (
          <g transform="translate(200 400)">
            <path d="M0 0 L20 260 M0 0 Q-10 -40 -40 -30" stroke="#5a3a22" strokeWidth="14" fill="none" strokeLinecap="round" />
            <ellipse cx="0" cy="0" rx="44" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "bilhete" && (
          <g transform="translate(180 410) rotate(-12)">
            <rect x="-60" y="-110" width="120" height="150" fill="#f2ecd8" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x="-44" y={-90 + i * 24} width={i === 3 ? 50 : 88} height="8" rx="4" fill="#9a8f78" />)}
            <ellipse cx="0" cy="30" rx="44" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "ppsh" && (
          <g transform="translate(30 400) rotate(-22)">
            <rect x="-230" y="-14" width="200" height="22" rx="6" fill="#2e2e2c" />
            <rect x="-250" y="-20" width="70" height="34" rx="6" fill="#3a3a36" />
            <path d="M-40 -20 L160 -20 L220 30 L150 40 L80 10 L-40 10Z" fill="#6b4426" />
            <circle cx="-70" cy="40" r="44" fill="#2e2e2c" /><circle cx="-70" cy="40" r="20" fill="#454540" />
            <ellipse cx="110" cy="12" rx="42" ry="32" fill={pele} />
          </g>
        )}
      </g>

      {/* ---------- cabeça ---------- */}
      <g transform={`translate(0 85) rotate(${cabeca} 0 60) scale(${largura} 1)`}>
        <ellipse cx="-142" cy="-150" rx="26" ry="38" fill={peleSombra} />
        <ellipse cx="142" cy="-150" rx="26" ry="38" fill={peleSombra} />
        <ellipse cx="0" cy="-150" rx="142" ry="170" fill={pele} />

        {/* cabelo */}
        {penteado === "hitler" && (
          <g fill={cabelo}>
            {/* risca do lado direito dele (esquerda de quem vê); franja cai em diagonal sobre a testa */}
            <path d="M-142 -170 Q-150 -300 0 -324 Q150 -300 142 -170 Q138 -196 104 -200 Q60 -214 -40 -262 Q-84 -266 -112 -250 Q-134 -226 -142 -170Z" />
            <path d="M104 -200 Q120 -188 128 -160 Q140 -180 142 -200Z" />
            <path d="M-96 -262 Q-60 -300 -20 -316" stroke={escurece(cabelo, 1.5)} strokeWidth="5" fill="none" />
          </g>
        )}
        {penteado === "paraTras" && (
          <g>
            <path d="M-148 -178 Q-156 -318 0 -336 Q156 -318 148 -178 Q134 -250 70 -262 Q0 -276 -70 -262 Q-134 -250 -148 -178Z" fill={cabelo} />
            {[-70, -20, 30, 80].map((x) => <path key={x} d={`M${x} -270 Q${x * 1.05} -292 ${x * 1.1} -310`} stroke={grisalho ? "#7d776f" : cabeloSombra} strokeWidth="5" fill="none" strokeLinecap="round" />)}
          </g>
        )}
        {penteado === "lisoTras" && <path d="M-142 -168 Q-150 -304 0 -324 Q150 -304 142 -168 Q128 -252 0 -276 Q-128 -252 -142 -168Z" fill={cabelo} />}
        {penteado === "entradas" && <path d="M-142 -160 Q-150 -300 0 -322 Q150 -300 142 -160 Q132 -220 108 -246 Q80 -268 50 -258 Q20 -280 0 -282 Q-20 -280 -50 -258 Q-80 -268 -108 -246 Q-132 -220 -142 -160Z" fill={cabelo} />}
        {penteado === "volumoso" && (
          <g fill={cabelo}>
            <path d="M-152 -150 Q-170 -320 0 -346 Q170 -320 152 -150 Q140 -240 0 -262 Q-140 -240 -152 -150Z" />
            {[-130, -90, -45, 0, 45, 90, 130].map((x, i) => <circle key={x} cx={x} cy={-300 + Math.abs(x) * 0.5 + (i % 2) * 14} r="44" />)}
            <circle cx="-70" cy="-252" r="30" /><circle cx="20" cy="-258" r="28" />
          </g>
        )}
        {penteado === "calvo" && <path d="M-142 -110 Q-154 -220 -112 -256 Q-130 -190 -128 -110Z M142 -110 Q154 -220 112 -256 Q130 -190 128 -110Z" fill={cabelo} />}
        {penteado === "raspado" && <path d="M-140 -175 Q-146 -300 0 -318 Q146 -300 140 -175 Q126 -264 0 -282 Q-126 -264 -140 -175Z" fill={cabelo} opacity="0.85" />}

        {/* boca */}
        {boca > 0.05
          ? <ellipse cx="0" cy="-22" rx={22} ry={6 + boca * 18} fill="#6e2a20" />
          : sorrisoAberto && sorriso > 0.3
            ? <g><path d="M-52 -36 Q0 18 52 -36Z" fill="#6e2a20" /><path d="M-46 -34 L46 -34 Q40 -20 0 -18 Q-40 -20 -46 -34Z" fill="#f6f2ea" /><path d="M-60 -40 Q-56 -30 -50 -34 M60 -40 Q56 -30 50 -34" stroke={peleSombra} strokeWidth="5" fill="none" strokeLinecap="round" /></g>
          : dentesOuro && sorriso > 0.3
            ? <g><path d="M-34 -30 Q0 6 34 -30Z" fill="#6e2a20" /><path d="M-26 -28 L26 -28 L20 -16 L-20 -16Z" fill="#f3efe4" /><rect x="6" y="-28" width="12" height="11" fill={OURO} /><rect x="-18" y="-28" width="11" height="11" fill={OURO} /></g>
            : <path d={`M-28 -22 Q0 ${-22 + 14 * sorriso} 28 -22`} stroke="#7a3a2a" strokeWidth="6" fill="none" strokeLinecap="round" />}

        {/* nariz */}
        <g transform={`translate(0 -84) scale(${nariz}) translate(0 84)`}>
          <path d="M2 -150 L-16 -84 Q0 -76 14 -84" stroke={peleSombra} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* bigode */}
        {bigode === "escovinha" && <rect x="-21" y={-80 + (nariz - 1) * 6} width="42" height="26" rx="4" fill={bigodeCor} />}
        {bigode === "fino" && <path d="M-36 -66 Q0 -80 36 -66 Q18 -58 0 -63 Q-18 -58 -36 -66Z" fill={bigodeCor} />}
        {bigode === "grosso" && <path d="M-6 -78 Q-50 -86 -84 -54 Q-96 -30 -78 -18 Q-60 -38 -30 -34 Q-10 -32 0 -40 Q10 -32 30 -34 Q60 -38 78 -18 Q96 -30 84 -54 Q50 -86 6 -78Z" fill={bigodeCor} />}

        <ellipse cx="-88" cy="-92" rx="26" ry="14" fill={BOCHECHA} opacity="0.45" />
        <ellipse cx="88" cy="-92" rx="26" ry="14" fill={BOCHECHA} opacity="0.45" />
        {grisalho && <path d="M-104 -112 q12 8 24 0 M80 -112 q12 8 24 0 M-44 -236 q44 -10 88 0 M-110 -60 q8 16 4 32 M110 -60 q-8 16 -4 32" stroke={peleSombra} strokeWidth="4" fill="none" strokeLinecap="round" />}

        {/* olhos */}
        {[-56, 56].map((x) => (
          <g key={x} transform={`translate(${x} -148) scale(${olhos} ${olhos * abertura})`}>
            <ellipse rx="17" ry="20" fill="#fbf7f0" />
            <ellipse cx={olhar * 6} cy="2" rx="11" ry="13" fill={corOlhos} />
            <ellipse cx={olhar * 6} cy="3" rx="5" ry="6" fill="#151010" />
            <circle cx={olhar * 6 + 4} cy="-4" r="4" fill="#fff" />
          </g>
        ))}
        {piscar > 0.5 && [-56, 56].map((x) => <path key={x} d={`M${x - 20} -148 Q${x} -140 ${x + 20} -148`} stroke="#8a5a40" strokeWidth="5" fill="none" strokeLinecap="round" />)}
        <path d={`M-90 ${-188 - sobrancelha} Q-58 ${-206 - sobrancelha} -26 ${-190 - sobrancelha}`} stroke={sobrancelhaCor} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d={`M26 ${-190 - sobrancelha} Q58 ${-206 - sobrancelha} 90 ${-188 - sobrancelha}`} stroke={sobrancelhaCor} strokeWidth="13" fill="none" strokeLinecap="round" />

        {oculos && <g fill="none" stroke="#2b2622" strokeWidth="6"><circle cx="-56" cy="-148" r="32" /><circle cx="56" cy="-148" r="32" /><path d="M-24 -150 Q0 -160 24 -150 M-88 -152 L-138 -164 M88 -152 L138 -164" /></g>}
        {/* coberturas */}
        {cobertura === "quepe" && (() => {
          const c = quepeCor ?? cor, f = quepeFaixa ?? escurece(c, 0.7);
          return (
            <g>
              <path d="M-176 -262 Q-200 -350 -60 -392 Q0 -410 60 -392 Q200 -350 176 -262Z" fill={c} />
              <path d="M-150 -296 Q0 -312 150 -296 L156 -246 Q0 -262 -156 -246Z" fill={f} />
              <path d="M-156 -246 Q0 -262 156 -246 Q120 -196 0 -192 Q-120 -196 -156 -246Z" fill="#141414" />
              <path d="M-120 -232 Q0 -244 110 -232" stroke="#3a3a3a" strokeWidth="5" fill="none" />
              {quepeCordao && <path d="M-150 -258 Q0 -272 150 -258" stroke={quepeCordao} strokeWidth="9" fill="none" />}
              {insignia === "aguia" && <g><Aguia x={0} y={-334} s={1.1} cor={quepeCordao ?? "#c9cdd2"} /><circle cx="0" cy="-276" r="13" fill="#f2f2ee" /><circle cx="0" cy="-276" r="8" fill="#a3201c" /></g>}
              {insignia === "estrela" && <Estrela x={0} y={-280} r={22} cor="#c8242a" />}
            </g>
          );
        })()}
        {cobertura === "stahlhelm" && (
          <g>
            <path d="M-168 -178 Q-176 -352 0 -362 Q176 -352 168 -178 L196 -128 L150 -140 L124 -192 Q0 -206 -124 -192 L-150 -140 L-196 -128Z" fill="#5a614f" />
            <path d="M-124 -192 Q0 -206 124 -192 L132 -178 Q0 -192 -132 -178Z" fill="#454b3d" />
            <circle cx="-120" cy="-240" r="7" fill="#454b3d" />
          </g>
        )}
        {cobertura === "ssh40" && (
          <g>
            <path d="M-170 -184 Q-176 -360 0 -368 Q176 -360 170 -184 Q0 -206 -170 -184Z" fill="#4f5a35" />
            <path d="M-174 -184 Q0 -208 174 -184 L178 -168 Q0 -192 -178 -168Z" fill="#3e4729" />
            <Estrela x={0} y={-262} r={22} cor="#c8242a" />
          </g>
        )}
        {cobertura === "pilotka" && (
          <g transform="rotate(8 0 -260)">
            <path d="M-130 -240 L-136 -300 Q0 -340 136 -300 L130 -240 Q0 -262 -130 -240Z" fill={escurece(cor, 0.95)} />
            <path d="M-130 -240 Q0 -262 130 -240 L130 -270 Q0 -292 -130 -270Z" fill={corSomb} />
            <Estrela x={-70} y={-262} r={15} cor="#c8242a" />
          </g>
        )}
        {cobertura === "ushanka" && (
          <g>
            <path d="M-160 -200 Q-176 -370 0 -380 Q176 -370 160 -200Z" fill="#6a6f58" />
            <path d="M-172 -236 Q0 -262 172 -236 L176 -180 Q0 -206 -176 -180Z" fill="#8a7a62" />
            <Estrela x={0} y={-222} r={18} cor="#c8242a" />
          </g>
        )}
        {cobertura === "quepe" && oculosQuepe && (
          <g>
            <rect x="-120" y="-352" width="240" height="14" rx="6" fill="#3a2a1c" />
            {[-52, 52].map((x) => <ellipse key={x} cx={x} cy={-345} rx="42" ry="27" fill="#3d4448" stroke="#a7a9a2" strokeWidth="7" />)}
          </g>
        )}
        {cobertura === "m1" && (
          <g>
            <path d="M-170 -172 Q-176 -362 0 -368 Q176 -362 170 -172 Q0 -198 -170 -172Z" fill="#5a5a3a" />
            <path d="M-178 -172 Q0 -200 178 -172 L182 -158 Q0 -186 -182 -158Z" fill="#48482e" />
            <path d="M-150 -170 L-130 -20 M150 -170 L130 -20" stroke="#6b5a3a" strokeWidth="6" />
            {estrelasCapacete > 0 && <path d="M-120 -300 Q-60 -340 0 -342" stroke="#fff" strokeWidth="10" opacity="0.18" fill="none" />}
            {Array.from({ length: estrelasCapacete }, (_, i) => <Estrela key={i} x={(i - (estrelasCapacete - 1) / 2) * 52} y={-256} r={20} cor="#e9e6dc" />)}
          </g>
        )}
        {cobertura === "brodie" && (
          <g>
            <path d="M-122 -226 Q-112 -334 0 -338 Q112 -334 122 -226Z" fill="#5a5c42" />
            <path d="M-236 -222 Q0 -262 236 -222 Q0 -200 -236 -222Z" fill="#4e503a" />
          </g>
        )}
        {cobertura === "boina" && (
          <g transform="rotate(-8 0 -300)">
            <ellipse cx="30" cy="-302" rx="180" ry="64" fill={boinaCor} />
            <path d="M-150 -280 Q0 -254 150 -280 L150 -264 Q0 -238 -150 -264Z" fill={escurece(boinaCor, 0.8)} />
            {Array.from({ length: boinaInsignias }, (_, i) => <g key={i}><circle cx={-96 + i * 50} cy={-298} r="17" fill={i ? "#c9cdd2" : OURO} /><circle cx={-96 + i * 50} cy={-298} r="8" fill={escurece(boinaCor, 1.6)} /></g>)}
          </g>
        )}
        {cobertura === "capaceteRomeno" && (
          <g>
            <path d="M-150 -200 Q-160 -370 0 -378 Q160 -370 150 -200Z" fill="#6f6243" />
            <path d="M-210 -196 Q0 -236 210 -196 Q200 -176 0 -186 Q-200 -176 -210 -196Z" fill="#5c5037" />
          </g>
        )}
      </g>
    </g>
  );
};

// Elenco do vídeo de Stalingrado. Traços reais conferidos em fotos de 1942 (ver "ficha").
export const ELENCO_STALINGRADO: Record<string, { nome: string; papel: string; ficha: string[]; visual: VisualMilitar; pose?: Partial<Pose> }> = {
  hitler: {
    nome: "Adolf Hitler", papel: "Führer, 53 anos",
    ficha: ["Bigode escovinha, só embaixo do nariz", "Franja repartida caindo na testa", "Cabelo castanho-escuro, olhos azuis", "Paletó cinza-campo, camisa e gravata", "Cruz de Ferro 1ª classe e insígnia de ferido"],
    visual: { penteado: "hitler", cabelo: "#3b2a1e", bigode: "escovinha", corOlhos: "#4d6f9c", farda: "alemao", corFarda: "#77786a", gola: "aberta", medalhas: ["cruzFerro", "ferido"] },
  },
  stalin: {
    nome: "Josef Stálin", papel: "líder soviético, 63 anos",
    ficha: ["Bigodão grosso e grisalho", "Cabelo para trás, escuro com grisalho", "Rosto largo, olhos castanhos", "Túnica cáqui-clara simples, gola virada", "Sem patente nem medalha (1942) e cachimbo"],
    visual: { penteado: "paraTras", cabelo: "#45403a", grisalho: true, bigode: "grosso", corBigode: "#4a4540", largura: 1.06, corOlhos: "#6b4a24", farda: "stalin", objeto: "cachimbo" },
  },
  paulus: {
    nome: "Friedrich Paulus", papel: "6º Exército alemão, 52 anos",
    ficha: ["Rosto fino e comprido, sem barba", "Cabelo escuro penteado para trás", "Quepe de general com cordão dourado", "Gola vermelha com bordado dourado", "Cruz de Cavaleiro no pescoço"],
    visual: { penteado: "lisoTras", cabelo: "#3a2c22", largura: 0.88, cobertura: "quepe", quepeCor: "#6d7363", quepeFaixa: "#3e4a3c", quepeCordao: OURO, insignia: "aguia", farda: "alemao", gola: "aberta", golaCor: "#b3202a", golaDetalhe: OURO, ombreira: "#c9a24a", medalhas: ["cruzCavaleiro", "cruzFerro"] },
  },
  goring: {
    nome: "Hermann Göring", papel: "chefe da Luftwaffe, 49 anos",
    ficha: ["Rosto redondo e papada, sem barba", "Cabelo castanho penteado para trás", "Farda branco-acinzentada de Reichsmarschall", "Pour le Mérite no pescoço", "Bastão de marechal"],
    visual: { penteado: "lisoTras", cabelo: "#5a4230", largura: 1.16, papada: true, cobertura: "quepe", quepeCor: "#dcd9ce", quepeFaixa: "#2a2a2e", quepeCordao: OURO, insignia: "aguia", farda: "goring", gola: "aberta", golaCor: "#f2f0e8", golaDetalhe: OURO, ombreira: "#d9b85a", medalhas: ["pourLeMerite", "cruzFerro"], objeto: "bastao" },
    pose: { sorriso: 0.6 },
  },
  manstein: {
    nome: "Erich von Manstein", papel: "marechal alemão, 55 anos",
    ficha: ["Cabelo grisalho com entradas", "Nariz grande e reto, rosto magro", "Quepe de marechal, cordão dourado", "Gola vermelha bordada a ouro", "Cruz de Cavaleiro"],
    visual: { penteado: "entradas", cabelo: "#9c9690", grisalho: true, largura: 0.92, nariz: 1.25, cobertura: "quepe", quepeCor: "#6d7363", quepeFaixa: "#3e4a3c", quepeCordao: OURO, insignia: "aguia", farda: "alemao", gola: "aberta", golaCor: "#b3202a", golaDetalhe: OURO, ombreira: "#c9a24a", medalhas: ["cruzCavaleiro"] },
  },
  tchuikov: {
    nome: "Vassili Tchuikov", papel: "62º Exército soviético, 42 anos",
    ficha: ["Cabelo preto, cheio e desgrenhado", "Rosto largo, nariz largo, sem barba", "Dentes de ouro no sorriso", "Túnica cáqui, gola vermelha com 3 estrelas", "Binóculo no peito"],
    visual: { pele: "#e6b48c", penteado: "volumoso", cabelo: "#1e1814", largura: 1.1, nariz: 1.15, dentesOuro: true, farda: "sovietico", golaCor: "#b3202a", estrelasGola: 3, medalhas: ["bandeiraVermelha"], objeto: "binoculo" },
    pose: { sorriso: 0.8 },
  },
  jukov: {
    nome: "Gueórgui Júkov", papel: "general soviético, 46 anos",
    ficha: ["Rosto quadrado e queixo forte", "Cabelo curto com entradas", "Sem barba, testa alta", "Quepe cáqui com faixa vermelha", "Estrela de Herói da União Soviética (1939)"],
    visual: { penteado: "entradas", cabelo: "#4a3a2c", largura: 1.12, cobertura: "quepe", quepeCor: "#7d7650", quepeFaixa: "#b3202a", insignia: "estrela", farda: "sovietico", golaCor: "#b3202a", estrelasGola: 4, medalhas: ["estrelaHeroi", "bandeiraVermelha"], objeto: "mapa" },
  },
  pavlov: {
    nome: "Iakov Pavlov", papel: "sargento, 25 anos",
    ficha: ["Jovem, rosto redondo", "Cabelo bem curto", "Pilotka (bibico) com estrela vermelha", "Túnica de soldado cáqui", "Submetralhadora PPSh"],
    visual: { pele: "#f0c6a0", penteado: "raspado", cabelo: "#6a4a30", cobertura: "pilotka", farda: "sovietico", golaCor: "#8a2a2a", objeto: "ppsh" },
  },
  zaitsev: {
    nome: "Vassili Zaitsev", papel: "atirador de elite, 27 anos",
    ficha: ["Jovem, rosto redondo, sem barba", "Veio da Marinha: camiseta listrada", "Pilotka com estrela vermelha", "Fuzil Mosin com luneta", "Olhar atento"],
    visual: { pele: "#ecc09a", penteado: "raspado", cabelo: "#5a4030", cobertura: "pilotka", farda: "sovietico", listrado: true, objeto: "mosin" },
    pose: { olhar: -0.6 },
  },
  soldadoAlemao: {
    nome: "Soldado alemão", papel: "figurante",
    ficha: ["Capacete Stahlhelm cinza", "Farda cinza-campo", "Gola verde-escura com prata", "Fuzil Mauser"],
    visual: { penteado: "raspado", cabelo: "#7a5a3a", cobertura: "stahlhelm", farda: "alemao", golaCor: "#3e4a3c", golaDetalhe: "#c9cdd2", ombreira: "#5e6455", objeto: "fuzil" },
  },
  soldadoSovietico: {
    nome: "Soldado soviético", papel: "figurante",
    ficha: ["Capacete SSh-40 verde, estrela", "Túnica cáqui (gimnastiorka)", "Gola sem ombreiras (1942)", "Submetralhadora PPSh"],
    visual: { penteado: "raspado", cabelo: "#5a4030", cobertura: "ssh40", farda: "sovietico", golaCor: "#8a2a2a", objeto: "ppsh" },
  },
  soldadoRomeno: {
    nome: "Soldado romeno", papel: "figurante",
    ficha: ["Capacete de aba larga cáqui", "Farda marrom-cáqui", "Pouca arma antitanque", "Fuzil"],
    visual: { penteado: "raspado", cabelo: "#3a2a1e", pele: "#e8bc94", cobertura: "capaceteRomeno", farda: "romeno", objeto: "fuzil" },
  },
};
