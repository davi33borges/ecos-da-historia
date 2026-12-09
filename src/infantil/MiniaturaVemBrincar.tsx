// Capa do clipe "Vem Brincar!" (1920x1080, exportar em scale 2/3 = 1280x720).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Crianca, TURMA } from "./Crianca";
import { Borboleta, Estrela, Sol } from "./Bichos";
import { FONTE_INF, Raios, passo } from "./kitInfantil";

export const MiniaturaVemBrincar: React.FC = () => (
  <AbsoluteFill style={{ background: "#ff006e" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
      <Raios a="#ff006e" b="#ff4d94" ms={0} cy={700} />
      <Sol x={1720} y={190} s={0.8} t={0.4} />
      <Estrela x={170} y={170} s={0.9} t={0.2} />
      <Borboleta x={1450} y={560} s={1} t={0.12} cor="#ffd60a" />
      {(["Theo", "Lia", "Gui", "Nina"] as const).map((n, i) => (
        <Crianca key={n} v={TURMA[n]} x={300 + i * 330} y={1110} s={1.05}
          p={{ ...passo(i % 2 ? "bracosCima" : "aceno", 0.5 + i * 0.3), boca: 1, piscar: 0 }} />
      ))}
    </svg>
    <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontFamily: FONTE_INF, fontWeight: 700, lineHeight: 0.95 }}>
      {["VEM", "BRINCAR!"].map((w, k) => (
        <div key={w} style={{ fontSize: k ? 230 : 170, color: k ? "#ffd60a" : "#ffffff", WebkitTextStroke: "22px #2a1450", paintOrder: "stroke", textShadow: "0 14px 0 rgba(20,8,40,0.5)", transform: `rotate(${k ? -3 : 2}deg)` }}>{w}</div>
      ))}
    </div>
  </AbsoluteFill>
);
