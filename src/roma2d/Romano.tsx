// Personagem romano configurável, no mesmo padrão do Cabral (marionete de recorte, estilo flat).
// Origem (0,0) = base do pescoço; rosto centrado em y = -150; corpo até y = +560 (escala 1).
// Todas as poses vêm por props calculadas a partir do frame.

export type Pose = {
  respira?: number; piscar?: number; olhos?: number; sobrancelha?: number; sorriso?: number;
  cabeca?: number; olhar?: number; vento?: number; boca?: number; // boca: 0 fechada .. 1 aberta (fala/grito)
};

export type Visual = {
  pele?: string;
  cabelo?: string;                       // cor
  penteado?: "curto" | "calvo" | "cacheado" | "desgrenhado" | "franja";
  barba?: "nenhuma" | "curta" | "cheia" | "pescoco";
  grisalho?: boolean;                    // rugas leves e sobrancelhas claras
  roupa?: "toga" | "armadura" | "tunica";
  corRoupa?: string;
  faixa?: string;                        // faixa da toga (púrpura dos senadores) ou undefined
  capa?: string;                         // capa (paludamento) atrás dos ombros
  louros?: boolean;
  coroaQueda?: number;                   // 0 = no lugar; 1 = caiu (desce e some)
  elmo?: string;                         // cor do elmo (soldados/Aníbal); usa crista se definido
  objeto?: "gladio" | "lira" | "pergaminho" | "punhal";
  sorrisoTorto?: boolean;
};

const BOCHECHA = "#e8937c";

function escurece(hex: string, k = 0.82) {
  const n = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.round(((n >> s) & 255) * k).toString(16).padStart(2, "0");
  return `#${c(16)}${c(8)}${c(0)}`;
}

export const Romano: React.FC<Visual & Pose> = (p) => {
  const {
    pele = "#efc49c", cabelo = "#4a3020", penteado = "curto", barba = "nenhuma", grisalho = false,
    roupa = "toga", corRoupa = "#f2ede1", faixa, capa, louros = false, coroaQueda = 0, elmo, objeto, sorrisoTorto = false,
    respira = 0, piscar = 0, olhos = 1, sobrancelha = 0, sorriso = 0, cabeca = 0, olhar = 0, vento = 0, boca = 0,
  } = p;
  const peleSombra = escurece(pele, 0.88);
  const cabeloSombra = escurece(cabelo, 0.75);
  const sobrancelhaCor = grisalho ? "#9a9590" : cabeloSombra;
  const peito = 1 + Math.sin(respira * Math.PI * 2) * 0.012;
  const balanco = Math.sin(vento) * 8;
  const abertura = Math.max(0.06, 1 - piscar);
  const roupaSombra = escurece(corRoupa, 0.85);

  return (
    <g>
      {/* ---------- corpo ---------- */}
      <g transform={`scale(${peito} ${peito})`}>
        {capa && <path d={`M-360 560 Q-350 200 -170 110 L170 110 Q350 200 ${360 + balanco} 560Z`} fill={capa} />}
        {roupa === "toga" && (
          <g>
            <path d="M-310 560 Q-300 220 -140 120 L140 120 Q300 220 310 560Z" fill={corRoupa} />
            {/* dobra diagonal da toga sobre o ombro esquerdo */}
            <path d="M-150 125 Q20 260 160 560 L60 560 Q-20 330 -190 170Z" fill={roupaSombra} />
            <path d="M-120 140 Q30 270 140 560" stroke={escurece(corRoupa, 0.75)} strokeWidth="6" fill="none" />
            {faixa && <path d="M-170 160 Q10 300 120 560 L80 560 Q-20 320 -200 190Z" fill={faixa} />}
          </g>
        )}
        {roupa === "armadura" && (
          <g>
            <path d="M-300 560 Q-290 220 -140 120 L140 120 Q290 220 300 560Z" fill={corRoupa} />
            {[200, 270, 340, 410, 480].map((y) => <path key={y} d={`M-230 ${y} Q0 ${y + 30} 230 ${y}`} stroke={roupaSombra} strokeWidth="14" fill="none" />)}
            <ellipse cx="-210" cy="190" rx="95" ry="55" fill={escurece(corRoupa, 0.9)} />
            <ellipse cx="210" cy="190" rx="95" ry="55" fill={escurece(corRoupa, 0.9)} />
          </g>
        )}
        {roupa === "tunica" && (
          <g>
            <path d="M-300 560 Q-290 230 -140 125 L140 125 Q290 230 300 560Z" fill={corRoupa} />
            <path d="M-140 125 L-40 330 L-60 560 M140 125 L60 300" stroke={roupaSombra} strokeWidth="8" fill="none" />
            <path d="M-250 360 L250 300 L250 340 L-250 400Z" fill="#6b4426" />
          </g>
        )}
        {/* pescoço: vai de dentro do queixo (y≈-10) até dentro da gola (y≈150), sem vão */}
        <path d="M-56 30 L56 30 L64 128 Q0 168 -64 128Z" fill={peleSombra} />
        <path d="M-64 128 Q0 168 64 128 L70 150 Q0 190 -70 150Z" fill={escurece(peleSombra, 0.92)} />

        {/* objetos na mão */}
        {objeto === "gladio" && (
          <g transform="translate(200 420) rotate(-12)">
            <rect x="-11" y="-330" width="22" height="300" rx="4" fill="#cfd6de" />
            <path d="M-11 -330 L0 -370 L11 -330Z" fill="#cfd6de" />
            <rect x="-45" y="-34" width="90" height="16" rx="6" fill="#8a6a3a" />
            <rect x="-10" y="-20" width="20" height="70" rx="6" fill="#5a3a22" />
            <circle cx="0" cy="58" r="15" fill="#8a6a3a" />
            <ellipse cx="0" cy="20" rx="42" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "lira" && (
          <g transform="translate(-190 380) rotate(10)">
            <path d="M-70 -120 Q-110 -60 -60 40 L60 40 Q110 -60 70 -120 L50 -110 Q80 -60 40 20 L-40 20 Q-80 -60 -50 -110Z" fill="#c9952e" />
            <rect x="-70" y="-130" width="140" height="16" rx="6" fill="#a6781f" />
            {[-30, -10, 10, 30].map((x) => <line key={x} x1={x} y1="-115" x2={x} y2="22" stroke="#fff3d0" strokeWidth="3" />)}
            <ellipse cx="60" cy="10" rx="40" ry="32" fill={pele} />
          </g>
        )}
        {objeto === "pergaminho" && (
          <g transform="translate(190 420) rotate(-20)">
            <rect x="-26" y="-150" width="52" height="210" rx="22" fill="#efe2c2" />
            <rect x="-26" y="-150" width="52" height="26" rx="12" fill="#d8c79e" />
            <ellipse cx="0" cy="10" rx="44" ry="34" fill={pele} />
          </g>
        )}
        {objeto === "punhal" && (
          <g transform="translate(190 420) rotate(-25)">
            <path d="M-12 -40 L0 -230 L12 -40Z" fill="#d7dde3" />
            <rect x="-40" y="-44" width="80" height="12" rx="5" fill="#8a6a3a" />
            <rect x="-9" y="-34" width="18" height="60" rx="5" fill="#3b2412" />
            <ellipse cx="0" cy="0" rx="42" ry="34" fill={pele} />
          </g>
        )}
      </g>

      {/* ---------- cabeça ---------- */}
      {/* cabeça descida 85 px: o queixo quase encosta na gola (pescoço só sugerido, como nas referências) */}
      <g transform={`translate(0 85) rotate(${cabeca} 0 60)`}>
        <ellipse cx="-142" cy="-150" rx="26" ry="38" fill={peleSombra} />
        <ellipse cx="142" cy="-150" rx="26" ry="38" fill={peleSombra} />
        <ellipse cx="0" cy="-150" rx="142" ry="170" fill={pele} />

        {/* cabelo */}
        {penteado === "curto" && <path d="M-142 -170 Q-150 -300 0 -322 Q150 -300 142 -170 Q120 -250 0 -262 Q-120 -250 -142 -170Z" fill={cabelo} />}
        {penteado === "franja" && <path d="M-142 -160 Q-150 -310 0 -326 Q150 -310 142 -160 Q130 -230 90 -236 L60 -214 L40 -240 L10 -212 L-20 -240 L-50 -212 L-80 -238 L-110 -214 Q-130 -220 -142 -160Z" fill={cabelo} />}
        {penteado === "calvo" && <path d="M-142 -130 Q-150 -230 -100 -262 Q-120 -200 -128 -130Z M142 -130 Q150 -230 100 -262 Q120 -200 128 -130Z" fill={cabelo} />}
        {penteado === "cacheado" && (
          <g fill={cabelo}>
            {[-120, -80, -40, 0, 40, 80, 120].map((x, i) => <circle key={x} cx={x} cy={-262 - Math.abs(x) * -0.25 + (i % 2) * 10} r="46" />)}
            <circle cx="-138" cy="-200" r="38" /><circle cx="138" cy="-200" r="38" />
          </g>
        )}
        {penteado === "desgrenhado" && <path d="M-150 -150 L-170 -230 L-130 -220 L-140 -300 L-80 -270 L-60 -330 L0 -290 L50 -340 L80 -280 L140 -310 L130 -230 L170 -240 L150 -150 Q120 -240 0 -258 Q-120 -240 -150 -150Z" fill={cabelo} />}

        {/* barba */}
        {barba === "cheia" && <path d="M-146 -150 Q-160 20 -60 80 Q0 112 60 80 Q160 20 146 -150 Q140 -60 92 -40 Q50 -20 0 -24 Q-50 -20 -92 -40 Q-140 -60 -146 -150Z" fill={cabelo} />}
        {barba === "curta" && <path d="M-140 -140 Q-140 -10 -60 34 Q0 58 60 34 Q140 -10 140 -140 Q130 -70 90 -50 Q50 -34 0 -36 Q-50 -34 -90 -50 Q-130 -70 -140 -140Z" fill={cabelo} opacity="0.92" />}
        {barba === "pescoco" && <path d="M-130 -90 Q-120 40 0 60 Q120 40 130 -90 Q110 10 0 22 Q-110 10 -130 -90Z" fill={cabelo} />}
        {barba !== "nenhuma" && barba !== "pescoco" && <path d="M-70 -42 Q-36 -70 0 -54 Q36 -70 70 -42 Q36 -46 0 -36 Q-36 -46 -70 -42Z" fill={cabeloSombra} />}

        {/* boca */}
        {boca > 0.05
          ? <ellipse cx="0" cy="-22" rx={22} ry={6 + boca * 18} fill="#6e2a20" />
          : <path d={sorrisoTorto ? "M-30 -26 Q5 -24 30 -40" : `M-28 -22 Q0 ${-22 + 14 * sorriso} 28 -22`} stroke="#7a3a2a" strokeWidth="6" fill="none" strokeLinecap="round" />}
        {/* nariz */}
        <path d="M2 -150 L-16 -84 Q0 -76 14 -84" stroke={peleSombra} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-88" cy="-92" rx="26" ry="14" fill={BOCHECHA} opacity="0.5" />
        <ellipse cx="88" cy="-92" rx="26" ry="14" fill={BOCHECHA} opacity="0.5" />
        {grisalho && <path d="M-100 -110 q12 8 24 0 M76 -110 q12 8 24 0 M-40 -232 q40 -10 80 0" stroke={peleSombra} strokeWidth="4" fill="none" strokeLinecap="round" />}

        {/* olhos */}
        {[-56, 56].map((x) => (
          <g key={x} transform={`translate(${x} -148) scale(${olhos} ${olhos * abertura})`}>
            <ellipse rx="17" ry="20" fill="#fbf7f0" />
            <ellipse cx={olhar * 6} cy="2" rx="11" ry="13" fill="#2a1d14" />
            <circle cx={olhar * 6 + 4} cy="-4" r="4" fill="#fff" />
          </g>
        ))}
        {piscar > 0.5 && [-56, 56].map((x) => <path key={x} d={`M${x - 20} -148 Q${x} -140 ${x + 20} -148`} stroke="#8a5a40" strokeWidth="5" fill="none" strokeLinecap="round" />)}
        <path d={`M-90 ${-188 - sobrancelha} Q-58 ${-206 - sobrancelha} -26 ${-190 - sobrancelha}`} stroke={sobrancelhaCor} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d={`M26 ${-190 - sobrancelha} Q58 ${-206 - sobrancelha} 90 ${-188 - sobrancelha}`} stroke={sobrancelhaCor} strokeWidth="13" fill="none" strokeLinecap="round" />

        {/* elmo com crista */}
        {elmo && (
          <g>
            <path d="M-160 -170 Q-160 -350 0 -356 Q160 -350 160 -170 L130 -180 Q120 -300 0 -306 Q-120 -300 -130 -180Z" fill={elmo} />
            <path d="M-160 -170 L-150 -60 L-112 -70 L-126 -176Z M160 -170 L150 -60 L112 -70 L126 -176Z" fill={escurece(elmo, 0.85)} />
            <path d="M-120 -350 Q0 -470 120 -350 Q0 -400 -120 -350Z" fill="#a3201c" />
          </g>
        )}
        {/* coroa de louros */}
        {louros && coroaQueda < 1 && (
          <g transform={`translate(${coroaQueda * 40} ${coroaQueda * 320}) rotate(${coroaQueda * 50})`} opacity={1 - coroaQueda}>
            {Array.from({ length: 14 }, (_, i) => {
              const a = Math.PI + (i / 13) * Math.PI;
              const x = Math.cos(a) * 150, y = -240 + Math.sin(a) * 60;
              return <ellipse key={i} cx={x} cy={y} rx="26" ry="11" fill={i % 2 ? "#4f7a3a" : "#3f6a2e"} transform={`rotate(${(a * 180) / Math.PI + 90 + (i < 7 ? 30 : -30)} ${x} ${y})`} />;
            })}
          </g>
        )}
      </g>
    </g>
  );
};

// Elenco do vídeo de Roma (aparência de cada personagem).
export const ELENCO: Record<string, { nome: string; visual: Visual }> = {
  senador: { nome: "Senador", visual: { penteado: "curto", cabelo: "#b9b2a8", grisalho: true, roupa: "toga", faixa: "#6a2a5a" } },
  anibal: { nome: "Aníbal", visual: { pele: "#c99772", cabelo: "#1f1712", penteado: "cacheado", barba: "cheia", roupa: "armadura", corRoupa: "#b98a3e", capa: "#5a2a5e" } },
  espartaco: { nome: "Espártaco", visual: { pele: "#e2b48a", cabelo: "#5a3a22", penteado: "desgrenhado", barba: "curta", roupa: "tunica", corRoupa: "#c9b28a", objeto: "gladio" } },
  cesar: { nome: "Júlio César", visual: { penteado: "calvo", cabelo: "#5a4030", louros: true, roupa: "toga", faixa: "#6a2a5a", capa: "#a3201c" } },
  augusto: { nome: "Augusto", visual: { pele: "#f2cca6", penteado: "franja", cabelo: "#6b4a2e", louros: true, roupa: "toga" } },
  caligula: { nome: "Calígula", visual: { penteado: "curto", cabelo: "#3a2a1a", roupa: "toga", corRoupa: "#6a2a5a", sorrisoTorto: true } },
  nero: { nome: "Nero", visual: { penteado: "cacheado", cabelo: "#8a4a22", barba: "pescoco", roupa: "toga", corRoupa: "#d9d0bd", faixa: "#6a2a5a", objeto: "lira" } },
  romuloAugustulo: { nome: "Rômulo Augústulo", visual: { pele: "#f4d2b0", penteado: "franja", cabelo: "#c9a25a", louros: true, roupa: "toga", corRoupa: "#6a2a5a" } },
  legionario: { nome: "Legionário", visual: { roupa: "armadura", corRoupa: "#9a9a96", elmo: "#8a8a86", capa: "#a3201c", barba: "nenhuma" } },
};
