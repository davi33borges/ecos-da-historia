// Pedro Álvares Cabral em estilo "flat" 2D, montado como marionete de recorte.
// Origem (0,0) = base do pescoço. Unidades em px de um quadro 1080 de largura.
// Todos os movimentos vêm por props (calculadas a partir do frame), nunca por relógio.

export type PoseCabral = {
  respira?: number;   // 0..1 (ciclo da respiração)
  piscar?: number;    // 0 = aberto, 1 = fechado
  olhos?: number;     // escala dos olhos (1 normal, 1.3 arregalados)
  sobrancelha?: number; // deslocamento para cima em px
  sorriso?: number;   // 0..1
  cabeca?: number;    // inclinação da cabeça em graus
  olhar?: number;     // pupilas para os lados (-1..1)
  vento?: number;     // fase do vento (barba, capa, chapéu)
};

const PELE = "#f1c7a0", PELE_SOMBRA = "#dfa985", BOCHECHA = "#e8937c";
const BARBA = "#5a3823", BARBA_SOMBRA = "#43281a";
const PRETO = "#1d1b22", PRETO2 = "#2b2832", OURO = "#d9a43a", BRANCO = "#f3eee2";

export const Cabral: React.FC<PoseCabral> = ({ respira = 0, piscar = 0, olhos = 1, sobrancelha = 0, sorriso = 0, cabeca = 0, olhar = 0, vento = 0 }) => {
  const peito = 1 + Math.sin(respira * Math.PI * 2) * 0.012;
  const balanco = Math.sin(vento) * 6;
  const abertura = Math.max(0.06, 1 - piscar);
  return (
    <g>
      {/* ---------- corpo ---------- */}
      <g transform={`scale(${peito} ${peito})`}>
        {/* capa */}
        <path d={`M-330 560 Q-320 210 -150 120 L150 120 Q320 210 ${330 + balanco} 560Z`} fill={PRETO} />
        <path d="M-150 120 Q-60 170 0 175 Q60 170 150 120 L130 200 Q0 250 -130 200Z" fill={PRETO2} />
        {/* gibão com debrum dourado */}
        <path d="M-120 150 Q0 200 120 150 L110 560 L-110 560Z" fill="#3a2a2a" />
        <path d="M-6 175 L-6 560 M6 175 L6 560" stroke={OURO} strokeWidth="5" />
        {[230, 290, 350, 410, 470].map((y) => <circle key={y} cx="0" cy={y} r="8" fill={OURO} />)}
        {/* corrente com a Cruz da Ordem de Cristo */}
        <path d="M-110 150 Q0 330 110 150" stroke={OURO} strokeWidth="9" fill="none" strokeDasharray="14 6" />
        <g transform="translate(0 318)">
          <circle r="34" fill={BRANCO} stroke={OURO} strokeWidth="6" />
          <path d="M-9 -26h18l-4 17 17-4v18l-17-4 4 17h-18l4-17-17 4v-18l17 4z" fill="#b3261e" />
        </g>
        {/* gola branca */}
        <path d="M-78 92 Q0 150 78 92 L70 128 Q0 175 -70 128Z" fill={BRANCO} />
        <path d="M-70 128 Q0 175 70 128" stroke="#d8d0bf" strokeWidth="5" fill="none" />
      </g>

      {/* ---------- cabeça (gira em torno do pescoço) ---------- */}
      <g transform={`rotate(${cabeca} 0 60)`}>
        <rect x="-48" y="20" width="96" height="90" rx="20" fill={PELE_SOMBRA} />
        {/* orelhas */}
        <ellipse cx="-142" cy="-150" rx="26" ry="38" fill={PELE_SOMBRA} />
        <ellipse cx="142" cy="-150" rx="26" ry="38" fill={PELE_SOMBRA} />
        {/* rosto */}
        <ellipse cx="0" cy="-150" rx="142" ry="170" fill={PELE} />
        {/* barba cheia */}
        <path d={`M-146 -150 Q-160 20 -60 80 Q0 ${112 + balanco * 0.5} 60 80 Q160 20 146 -150 Q140 -60 92 -40 Q50 -20 0 -24 Q-50 -20 -92 -40 Q-140 -60 -146 -150Z`} fill={BARBA} />
        <path d={`M-60 80 Q0 ${112 + balanco * 0.5} 60 80 Q30 70 0 74 Q-30 70 -60 80Z`} fill={BARBA_SOMBRA} />
        {/* bigode */}
        <path d="M-70 -42 Q-36 -70 0 -54 Q36 -70 70 -42 Q36 -46 0 -36 Q-36 -46 -70 -42Z" fill={BARBA_SOMBRA} />
        {/* boca (sorriso) */}
        <path d={`M-28 -22 Q0 ${-22 + 14 * sorriso} 28 -22`} stroke="#7a3a2a" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* nariz */}
        <path d="M2 -150 L-16 -84 Q0 -76 14 -84" stroke={PELE_SOMBRA} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* bochechas */}
        <ellipse cx="-88" cy="-92" rx="26" ry="14" fill={BOCHECHA} opacity="0.5" />
        <ellipse cx="88" cy="-92" rx="26" ry="14" fill={BOCHECHA} opacity="0.5" />
        {/* olhos */}
        {[-56, 56].map((x) => (
          <g key={x} transform={`translate(${x} -148) scale(${olhos} ${olhos * abertura})`}>
            <ellipse rx="17" ry="20" fill="#fbf7f0" />
            <ellipse cx={olhar * 6} cy="2" rx="11" ry="13" fill="#2a1d14" />
            <circle cx={olhar * 6 + 4} cy="-4" r="4" fill="#fff" />
          </g>
        ))}
        {/* pálpebras ao piscar */}
        {piscar > 0.5 && [-56, 56].map((x) => <path key={x} d={`M${x - 20} -148 Q${x} -140 ${x + 20} -148`} stroke="#8a5a40" strokeWidth="5" fill="none" strokeLinecap="round" />)}
        {/* sobrancelhas */}
        <path d={`M-90 ${-188 - sobrancelha} Q-58 ${-206 - sobrancelha} -26 ${-190 - sobrancelha}`} stroke={BARBA_SOMBRA} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d={`M26 ${-190 - sobrancelha} Q58 ${-206 - sobrancelha} 90 ${-188 - sobrancelha}`} stroke={BARBA_SOMBRA} strokeWidth="13" fill="none" strokeLinecap="round" />
        {/* cabelo nas laterais */}
        <path d="M-142 -200 Q-160 -130 -146 -100 L-128 -170Z M142 -200 Q160 -130 146 -100 L128 -170Z" fill={BARBA} />
        {/* gorro (barrete) negro, levemente inclinado e mexendo com o vento */}
        <g transform={`rotate(${-6 + Math.sin(vento * 1.3) * 1.2} 0 -260)`}>
          <path d="M-170 -246 Q-150 -380 10 -392 Q170 -380 176 -250 Q0 -218 -170 -246Z" fill={PRETO} />
          <path d="M-182 -248 Q0 -206 186 -252 Q190 -226 170 -220 Q0 -186 -172 -222 Q-190 -228 -182 -248Z" fill={PRETO2} />
          <path d="M-60 -372 Q10 -400 90 -368" stroke="#3a3640" strokeWidth="10" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

// Cabral de costas (silhueta para o plano por cima do ombro).
export const CabralCostas: React.FC<{ vento?: number }> = ({ vento = 0 }) => (
  <g>
    <path d={`M-340 600 Q-320 230 -140 150 L140 150 Q320 230 ${340 + Math.sin(vento) * 8} 600Z`} fill={PRETO} />
    <ellipse cx="0" cy="-120" rx="138" ry="160" fill={BARBA} />
    <path d="M-142 -150 Q-150 -40 -100 0 L100 0 Q150 -40 142 -150Z" fill={BARBA_SOMBRA} />
    <ellipse cx="-140" cy="-120" rx="22" ry="34" fill={PELE_SOMBRA} />
    <ellipse cx="140" cy="-120" rx="22" ry="34" fill={PELE_SOMBRA} />
    <g transform={`rotate(${-4 + Math.sin(vento * 1.3)} 0 -230)`}>
      <path d="M-170 -216 Q-150 -350 10 -362 Q170 -350 176 -220 Q0 -188 -170 -216Z" fill={PRETO} />
      <path d="M-182 -218 Q0 -176 186 -222 Q190 -196 170 -190 Q0 -156 -172 -192 Q-190 -198 -182 -218Z" fill={PRETO2} />
    </g>
  </g>
);
