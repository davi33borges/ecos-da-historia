// Banner do canal (2048x1152). Área segura de todos os aparelhos: 1235x338 no centro (y 407 a 745).
// No computador aparece só a faixa do meio (largura toda, y 407 a 745); na TV aparece a imagem inteira.
import { AbsoluteFill } from "remotion";
import { P } from "../brasil2/base";
import { Nau } from "../brasil1/cenarios";
import { Vapor } from "../brasil2/cenarios";
import { SERIF, VERMELHO } from "../titanic/textos";

const OURO = "#e8c870";
const PE = 742; // linha dos pés, dentro da faixa do computador

export const BannerCanal: React.FC = () => (
  <AbsoluteFill style={{ background: "#0c0a10" }}>
    <svg viewBox="0 0 2048 1152" width={2048} height={1152}>
      <defs>
        <linearGradient id="ceuBn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0e1c" /><stop offset="0.55" stopColor="#2a1e2a" /><stop offset="0.72" stopColor="#6a3a24" /><stop offset="1" stopColor="#1a120c" /></linearGradient>
        <radialGradient id="luzBn" cx="0.5" cy="0.55" r="0.5"><stop offset="0" stopColor="#ffcf80" stopOpacity="0.35" /><stop offset="1" stopColor="#ffcf80" stopOpacity="0" /></radialGradient>
        <linearGradient id="chaoBn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1e16" /><stop offset="1" stopColor="#0a0806" /></linearGradient>
      </defs>
      <rect width="2048" height="1152" fill="url(#ceuBn)" />
      {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={(i * 397) % 2048} cy={(i * 131) % 600} r={i % 7 === 0 ? 2.4 : 1.3} fill="#fff" opacity={0.25 + (i % 5) * 0.12} />)}
      {/* mar ao fundo com a caravela (esquerda) e o vapor (direita) */}
      <rect x="0" y="600" width="2048" height="160" fill="#1c2230" />
      <g opacity="0.75"><Nau x={250} y={640} s={0.32} t={2} noite /></g>
      <g opacity="0.75"><Vapor x={1800} y={650} s={0.36} t={2} noite /></g>
      <rect x="0" y={PE - 20} width="2048" height={1152 - PE + 20} fill="url(#chaoBn)" />
      <ellipse cx="1024" cy="580" rx="900" ry="420" fill="url(#luzBn)" />
      {/* personagens: à esquerda, do Brasil antigo a Napoleão; à direita, do Império a Vargas */}
      <P id="tupinamba" x={110} y={PE} s={0.55} />
      <P id="cabral" x={235} y={PE} s={0.55} />
      <P id="napoleao" x={355} y={PE} s={0.55} />
      <P id="pedro2Velho" x={1695} y={PE} s={0.55} virado />
      <P id="vargas" x={1815} y={PE} s={0.55} virado charuto />
      <P id="pracinha" x={1935} y={PE} s={0.55} virado />
      {/* molduras finas douradas na faixa do meio */}
      <path d={`M470 430 L1578 430 M470 722 L1578 722`} stroke={OURO} strokeWidth="2" opacity="0.6" />
    </svg>
    <div style={{ position: "absolute", left: 0, width: 2048, top: 462, textAlign: "center", fontFamily: SERIF }}>
      <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: 8, color: "#f4ecda", textShadow: "0 6px 30px #000", lineHeight: 1 }}>ECOS DA HISTÓRIA</div>
      <div style={{ marginTop: 26, fontSize: 40, fontWeight: 700, letterSpacing: 5, color: OURO, textShadow: "0 3px 14px #000" }}>A HISTÓRIA DO COMEÇO AO FIM</div>
      <div style={{ display: "inline-block", marginTop: 22, background: VERMELHO, color: "#fff", fontSize: 30, fontWeight: 700, padding: "6px 22px", letterSpacing: 4 }}>VÍDEOS LONGOS · SHORTS DE SEGUNDA A SÁBADO</div>
    </div>
  </AbsoluteFill>
);
