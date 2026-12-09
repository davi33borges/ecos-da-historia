// Cenários do Titanic (tela cheia 1920x1080): cesto da gávea, ponte, sala do rádio, caldeiras, escadaria, convés dos botes, corte dos compartimentos e o naufrágio no fundo.
import React from "react";
import { random } from "remotion";
import { entre, W, H } from "../roma2d/kit16";
import { CeuNoite, MarNoite, Iceberg, CORT } from "./kitT";
import { SERIF, TINTA, PAPEL, VERMELHO } from "./textos";

/** Cesto da gávea à noite: mastro, cesto de metal, sino e telefone. Os vigias entram como filhos (atrás da borda). */
export const CestoGavea: React.FC<{ t: number; sino?: number; gelo?: number; children?: React.ReactNode }> = ({ t, sino = -9, gelo = 0, children }) => {
  const balanco = Math.sin((t - sino) * 22) * 14 * Math.max(0, 1 - (t - sino) / 1.6) * (t > sino ? 1 : 0);
  return (
    <g>
      <CeuNoite t={t} ate={H} />
      <MarNoite y={760} t={t} />
      {gelo > 0 && <g opacity={gelo}><Iceberg x={1460} y={762} s={0.22 + 0.2 * gelo} noite forma={1} /></g>}
      {/* estai e mastro */}
      <path d="M200 1080 L640 0 M1700 1080 L1240 0" stroke="#1a1a1c" strokeWidth="5" />
      <rect x="900" y="-40" width="120" height="1200" fill="#3e3428" />
      <rect x="900" y="-40" width="30" height="1200" fill="#00000030" />
      {/* cesto: anel de metal */}
      {children}
      <path d="M560 640 L1360 640 L1330 1080 L590 1080Z" fill="#4a4236" />
      <path d="M560 640 L1360 640 L1358 666 L562 666Z" fill="#6a5e4c" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={600 + i * 90} y="680" width="8" height="400" fill="#00000025" />)}
      {/* sino */}
      <g transform={`translate(1270 600) rotate(${balanco})`}>
        <path d="M0 0 L0 20" stroke="#2a2a2a" strokeWidth="4" />
        <path d="M-34 70 Q-30 20 0 18 Q30 20 34 70Z" fill="#b8913a" /><rect x="-38" y="66" width="76" height="8" rx="3" fill="#8a6a28" />
      </g>
      <path d="M1230 600 L1310 600" stroke="#2a2a2a" strokeWidth="6" />
      {/* telefone na lateral */}
      <rect x="640" y="560" width="70" height="90" rx="6" fill="#2a241c" /><rect x="652" y="572" width="46" height="30" fill="#1a1612" />
      {t > sino && balanco !== 0 && [1, 2, 3].map((i) => <path key={i} d={`M${1320 + i * 22} ${600 - i * 10} Q${1340 + i * 30} 640 ${1320 + i * 22} ${690 + i * 10}`} stroke="#e8d8a0" strokeWidth="3" fill="none" opacity={0.6 - i * 0.15} />)}
    </g>
  );
};

/** Ponte de comando: janelas para o mar escuro, timão, telégrafos das máquinas e bitácula. */
export const Ponte: React.FC<{ t: number; gelo?: number; telegrafo?: number; leme?: number; children?: React.ReactNode }> = ({ t, gelo = 0, telegrafo = 0, leme = 0, children }) => (
  <g>
    <rect x="0" y="0" width={W} height={H} fill="#2a2018" />
    {/* janelas */}
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i}>
        <defs><clipPath id={`jan${i}`}><rect x={90 + i * 300} y="120" width="250" height="330" /></clipPath></defs>
        <g clipPath={`url(#jan${i})`}>
          <rect x={90 + i * 300} y="120" width="250" height="330" fill="#050912" />
          {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={100 + i * 300 + random(`pj${i}${k}`) * 230} cy={130 + random(`pk${i}${k}`) * 200} r={1.2} fill="#eef" opacity={0.4 + 0.4 * Math.sin(t * 2 + k)} />)}
          <rect x={90 + i * 300} y="360" width="250" height="90" fill="#0b1520" />
          {gelo > 0 && i >= 2 && i <= 3 && <g opacity={gelo}><Iceberg x={1060 - (i - 2) * 300 + (i - 2) * 300} y={362} s={0.15 + 0.35 * gelo} noite forma={1} /></g>}
        </g>
      </g>
    ))}
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={60 + i * 300} y="100" width="30" height="380" fill="#5a4530" />)}
    <rect x="0" y="80" width={W} height="40" fill="#5a4530" /><rect x="0" y="450" width={W} height="40" fill="#5a4530" />
    <rect x="0" y="490" width={W} height="590" fill="#3a2c20" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 150} 490 L${i * 150 - 200} 1080`} stroke="#00000030" strokeWidth="4" />)}
    {children}
    {/* telégrafos das máquinas */}
    {[430, 1490].map((tx, k) => (
      <g key={tx} transform={`translate(${tx} 1080)`}>
        <rect x="-30" y="-330" width="60" height="330" fill="#9a8a5a" /><rect x="-40" y="-20" width="80" height="20" fill="#6a5a3a" />
        <circle cx="0" cy="-390" r="78" fill="#c8b070" stroke="#7a6a40" strokeWidth="10" /><circle cx="0" cy="-390" r="62" fill="#f2ead4" />
        <text x="0" y="-410" textAnchor="middle" fontFamily={SERIF} fontSize="18" fontWeight={700} fill={TINTA}>{k === 0 ? "AHEAD" : "ASTERN"}</text>
        <g transform={`rotate(${-60 + telegrafo * 150} 0 -390)`}><path d="M0 -390 L0 -450" stroke={VERMELHO} strokeWidth="8" strokeLinecap="round" /></g>
        <circle cx="0" cy="-390" r="9" fill="#5a4a2a" />
      </g>
    ))}
    {/* timão */}
    <g transform={`translate(${W / 2} 900) rotate(${leme * -160 + Math.sin(t * 0.6) * 2})`}>
      <circle r="150" fill="none" stroke="#7a5230" strokeWidth="22" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 0 L${Math.cos((i * Math.PI) / 4) * 190} ${Math.sin((i * Math.PI) / 4) * 190}`} stroke="#7a5230" strokeWidth="16" strokeLinecap="round" />)}
      <circle r="34" fill="#c8a060" />
    </g>
    <rect x={W / 2 - 40} y="900" width="80" height="200" fill="#5a3a20" />
  </g>
);

/** Sala do rádio Marconi: mesa, aparelhos, chave de telégrafo, fones e papéis. `faisca` acende o centelhador. */
export const SalaRadio: React.FC<{ t: number; faisca?: number; papeis?: number; children?: React.ReactNode }> = ({ t, faisca = 0, papeis = 10, children }) => (
  <g>
    <rect x="0" y="0" width={W} height={H} fill="#3a3a34" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 260} y="0" width="250" height="620" fill="#4a4840" stroke="#2e2c26" strokeWidth="6" />)}
    <rect x="0" y="600" width={W} height="20" fill="#2e2c26" />
    {/* painéis de equipamento */}
    <g transform="translate(1080 160)">
      <rect width="560" height="380" fill="#2a2620" stroke="#6a5a40" strokeWidth="6" />
      {[0, 1, 2].map((i) => <g key={i}><circle cx={90 + i * 190} cy="110" r="50" fill="#d8ccaa" stroke="#6a5a40" strokeWidth="6" /><path d={`M${90 + i * 190} 110 L${90 + i * 190 + Math.cos(t * (1 + i) + i) * 36} ${110 + Math.sin(t * (1 + i) + i) * 36}`} stroke={TINTA} strokeWidth="4" /></g>)}
      <rect x="40" y="220" width="480" height="120" fill="#1a1814" />
      {faisca > 0 && random(`fz${Math.floor(t * 12)}`) < faisca && <g><path d={`M230 280 L260 262 L250 290 L290 270`} stroke="#bfe0ff" strokeWidth="5" fill="none" /><circle cx="260" cy="278" r="60" fill="#9fd0ff" opacity="0.25" /></g>}
      <circle cx="200" cy="280" r="14" fill="#8a7a5a" /><circle cx="320" cy="280" r="14" fill="#8a7a5a" />
    </g>
    <rect x="0" y="700" width={W} height="380" fill="#4a3424" />
    <rect x="0" y="700" width={W} height="26" fill="#6a4a30" />
    {children}
    {/* mesa e papéis */}
    <rect x="200" y="780" width="1500" height="40" fill="#5a3a22" />
    <rect x="200" y="820" width="1500" height="260" fill="#3a2616" />
    {Array.from({ length: papeis }, (_, i) => <rect key={i} x={260 + (i % 6) * 34 + random(`pp${i}`) * 20} y={740 - Math.floor(i / 6) * 6} width="120" height="50" fill={PAPEL} transform={`rotate(${random(`pr${i}`) * 16 - 8} ${320 + (i % 6) * 34} 765)`} stroke="#bfb49a" strokeWidth="1" />)}
    <g transform="translate(1180 760)"><rect x="-60" y="0" width="160" height="22" fill="#2a2620" /><rect x="0" y="-12" width="70" height="12" fill="#8a7a5a" /><circle cx="70" cy="-14" r="10" fill="#1a1a1a" /></g>
  </g>
);

/** Sala de caldeiras: fornalhas acesas, carvão, porta estanque (`porta` 0 = aberta, 1 = fechada) e jato de água (`agua`). */
export const Caldeiras: React.FC<{ t: number; porta?: number; agua?: number; nivel?: number; children?: React.ReactNode }> = ({ t, porta = 0, agua = 0, nivel = 0, children }) => (
  <g>
    <rect x="0" y="0" width={W} height={H} fill="#1c1612" />
    {/* tubulação */}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x="0" y={60 + i * 34} width={W} height="16" fill="#3a3028" />)}
    {/* caldeiras */}
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${260 + i * 560} 260)`}>
        <rect x="-220" y="0" width="440" height="560" rx="30" fill="#3a3430" />
        <rect x="-220" y="0" width="440" height="40" fill="#4a4440" />
        {[-130, 0, 130].map((fx) => {
          const brilho = 0.75 + 0.25 * Math.sin(t * 7 + fx + i);
          return <g key={fx}><rect x={fx - 46} y="360" width="92" height="120" rx="8" fill="#1a1410" /><rect x={fx - 34} y="376" width="68" height="90" rx="6" fill="#ff7a1a" opacity={brilho} /><rect x={fx - 22} y="392" width="44" height="60" fill="#ffd07a" opacity={brilho} /></g>;
        })}
      </g>
    ))}
    <rect x="0" y="820" width={W} height="260" fill="#14100c" />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={random(`cv${i}`) * W} cy={860 + random(`cw${i}`) * 200} r={8 + random(`cx${i}`) * 14} fill="#0a0806" />)}
    <rect x="0" y="0" width={W} height={H} fill="#ff6a10" opacity={0.06 + 0.02 * Math.sin(t * 5)} />
    {children}
    {/* porta estanque descendo à direita */}
    <g transform="translate(1720 0)">
      <rect x="-40" y="260" width="240" height="560" fill="#0e0c0a" />
      <rect x="-40" y={260 - 560 * (1 - porta)} width="240" height="560" fill="#4a4a46" stroke="#2a2a28" strokeWidth="8" />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-20 + (i % 2) * 200} cy={300 + Math.floor(i / 2) * 200 - 560 * (1 - porta)} r="7" fill="#2a2a28" />)}
      <rect x="-60" y="240" width="20" height="600" fill="#2a2a28" />
    </g>
    {/* jato de água pela lateral */}
    {agua > 0 && <g opacity={agua}>
      {Array.from({ length: 18 }, (_, i) => { const f = (t * 1.8 + i / 18) % 1; return <path key={i} d={`M0 ${420 + i * 3} Q${300 * f + 120} ${360 + i * 4} ${520 * f + 80} ${560 + f * 300}`} stroke="#9ec4d8" strokeWidth={10 - f * 6} fill="none" opacity={0.7 * (1 - f)} />; })}
      <circle cx="0" cy="440" r="60" fill="#cfe6f0" opacity="0.5" />
    </g>}
    {nivel > 0 && <g><rect x="0" y={1080 - nivel * 500} width={W} height={nivel * 500} fill="#1d3a4a" opacity="0.8" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 260 + Math.sin(t + i) * 30} ${1080 - nivel * 500} q60 -10 120 0`} stroke="#9ec4d8" strokeWidth="4" fill="none" opacity="0.6" />)}</g>}
  </g>
);

/** Grande escadaria da primeira classe: carvalho entalhado, cúpula de vidro e o relógio. */
export const Escadaria: React.FC<{ t: number; luz?: number; children?: React.ReactNode }> = ({ t, luz = 1, children }) => (
  <g>
    <rect x="0" y="0" width={W} height={H} fill="#5a3e24" />
    {/* cúpula de vidro */}
    <g transform={`translate(${W / 2} 0)`}>
      <ellipse cx="0" cy="40" rx="760" ry="230" fill="#c8b890" />
      <ellipse cx="0" cy="40" rx="700" ry="200" fill="#efe4c2" opacity={0.7 + 0.2 * luz} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M0 40 L${Math.cos((i / 16) * Math.PI) * 700} ${40 + Math.sin((i / 16) * Math.PI) * 200}`} stroke="#8a7a50" strokeWidth="4" />)}
      {[0.35, 0.65].map((k) => <ellipse key={k} cx="0" cy="40" rx={700 * k} ry={200 * k} fill="none" stroke="#8a7a50" strokeWidth="4" />)}
      <circle cx="0" cy="40" r="60" fill="#fff6dc" opacity={0.6 * luz} />
    </g>
    {/* painéis de madeira */}
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 200 + 20} y="300" width="160" height="300" fill="#6a4a2c" stroke="#3e2a16" strokeWidth="6" />)}
    {/* relógio "Honra e Glória" */}
    <g transform={`translate(${W / 2} 400)`}>
      <rect x="-200" y="-90" width="400" height="200" fill="#7a5634" stroke="#3e2a16" strokeWidth="8" />
      <circle cx="0" cy="0" r="56" fill="#f2ead4" stroke="#b89040" strokeWidth="8" />
      <path d={`M0 0 L0 -40`} stroke={TINTA} strokeWidth="5" transform={`rotate(${t * 6})`} /><path d="M0 0 L28 0" stroke={TINTA} strokeWidth="6" transform="rotate(-70)" />
    </g>
    {/* degraus e balaustrada */}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={360 - i * 22} y={620 + i * 38} width={1200 + i * 44} height="38" fill={i % 2 ? "#8a6a48" : "#946f4a"} />)}
    <rect x="0" y="1076" width={W} height="10" fill="#3e2a16" />
    {children}
    {[-1, 1].map((l) => (
      <g key={l}>
        <path d={`M${W / 2 + l * 600} 600 L${W / 2 + l * 860} 1080`} stroke="#4a2e16" strokeWidth="34" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${W / 2 + l * (600 + i * 29)} ${600 + i * 54} L${W / 2 + l * (600 + i * 29)} ${520 + i * 54}`} stroke="#5a3a1e" strokeWidth="10" />)}
        <path d={`M${W / 2 + l * 600} 520 L${W / 2 + l * 860} 1000`} stroke="#6a4424" strokeWidth="22" />
      </g>
    ))}
    {/* poste com luminária no pé da escada */}
    <g transform={`translate(${W / 2 - 640} 600)`}><rect x="-14" y="0" width="28" height="200" fill="#4a2e16" /><circle cy="-20" r="26" fill="#fff0c0" opacity={luz} /><circle cy="-20" r="70" fill="#fff0c0" opacity={0.2 * luz} /></g>
    <rect x="0" y="0" width={W} height={H} fill="#000" opacity={1 - luz} />
  </g>
);

/** Convés dos botes à noite: amurada, turcos (guindastes dos botes), chaminé ao fundo. `inclina` em graus. */
export const ConvesBotes: React.FC<{ t: number; inclina?: number; luzes?: number; children?: React.ReactNode; frente?: React.ReactNode }> = ({ t, inclina = 0, luzes = 1, children, frente }) => (
  <g>
    <CeuNoite t={t} ate={H} />
    <g transform={`rotate(${inclina} ${W / 2} 800)`}>
      {/* chaminé e paredes */}
      <path d="M1300 -100 L1560 -100 L1600 620 L1260 620Z" fill="#7a5226" /><path d="M1300 -100 L1560 -100 L1556 0 L1304 0Z" fill="#111" />
      <rect x="-200" y="520" width={W + 400} height="200" fill="#c9c8c0" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-160 + i * 190} y="560" width="90" height="70" fill={CORT.luz} opacity={0.75 * luzes * (0.85 + 0.15 * Math.sin(t * 3 + i))} />)}
      <rect x="-200" y="700" width={W + 400} height="600" fill="#8a7458" />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M-200 ${720 + i * 14} L${W + 200} ${720 + i * 14}`} stroke="#00000018" strokeWidth="3" />)}
      {children}
      {/* amurada */}
      <rect x="-200" y="820" width={W + 400} height="12" fill="#e4e0d4" />
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-200 + i * 80} y="832" width="6" height="120" fill="#e4e0d4" />)}
      {frente}
    </g>
  </g>
);

/** Corte do casco com os 16 compartimentos. `agua` = nível (0..1) de cada compartimento a partir da proa. */
export const CorteCasco: React.FC<{ t: number; agua?: number[]; rasgo?: number; destaque?: number; rotulos?: boolean }> = ({ t, agua = [], rasgo = 0, destaque = -1, rotulos = true }) => {
  const x0 = 160, x1 = 1760, y0 = 380, y1 = 760, n = 16, w = (x1 - x0) / n;
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="#e9dfc6" />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${i * 60} 0 L${i * 60} ${H}`} stroke="#4a6a8a" strokeOpacity="0.07" />)}
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M0 ${i * 60} L${W} ${i * 60}`} stroke="#4a6a8a" strokeOpacity="0.07" />)}
      <path d={`M${x0} ${y0} L${x1} ${y0 - 20} L${x1 + 30} ${y1 + 110} Q${(x0 + x1) / 2} ${y1 + 130} ${x0 + 30} ${y1 + 100}Z`} fill="#f7f1e2" stroke={TINTA} strokeWidth="5" />
      {Array.from({ length: n }, (_, i) => {
        const ii = n - 1 - i; // 0 = proa (direita)
        const xa = x0 + i * w, nv = agua[ii] ?? 0, topo = y1 + 100 - (y1 + 100 - y0) * nv;
        return (
          <g key={i}>
            {nv > 0 && <rect x={xa + 3} y={topo + Math.sin(t * 2 + i) * 3} width={w - 6} height={y1 + 100 - topo} fill="#3a7ea0" opacity="0.75" />}
            {i > 0 && <path d={`M${xa} ${y0 - (i / n) * 20} L${xa} ${y1 + 100}`} stroke={destaque === ii || destaque === ii + 1 ? VERMELHO : TINTA} strokeWidth="4" />}
            {rotulos && <text x={xa + w / 2} y={y1 + 150} textAnchor="middle" fontFamily={SERIF} fontSize="24" fontWeight={700} fill="#5a4a38">{ii + 1}</text>}
          </g>
        );
      })}
      <path d={`M${x0 - 60} 600 L${x1 + 90} 600`} stroke="#2e6a8e" strokeWidth="4" strokeDasharray="16 10" />
      <text x={x0 - 60} y="588" fontFamily={SERIF} fontSize="28" fontWeight={700} fill="#2e6a8e">linha d'água</text>
      {rasgo > 0 && <path d={`M${x1 - 20} ${y1 + 40} L${x1 - 20 - 420 * rasgo} ${y1 + 52}`} stroke={VERMELHO} strokeWidth="10" strokeLinecap="round" strokeDasharray="22 14" />}
      <text x={x1} y={y0 - 50} textAnchor="end" fontFamily={SERIF} fontSize="30" fontWeight={700} fill={TINTA}>PROA →</text>
    </g>
  );
};

/** O naufrágio no fundo do mar: a proa coberta de ferrugem, à luz de um submarino. */
export const Naufragio: React.FC<{ t: number; luz?: number }> = ({ t, luz = 1 }) => (
  <g>
    <rect x="0" y="0" width={W} height={H} fill="#03080c" />
    <g opacity={0.35 + 0.65 * luz}>
      <path d="M0 880 Q600 840 1200 870 T1920 860 L1920 1080 L0 1080Z" fill="#2a2a22" />
      <path d="M260 880 L300 520 Q500 470 1500 520 L1720 430 L1640 880Z" fill="#3a2418" />
      <path d="M1500 520 L1720 430 L1640 880 L1560 880Z" fill="#4a2c1a" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${340 + i * 58} 540 q6 ${30 + random(`ru${i}`) * 60} 0 ${60 + random(`rv${i}`) * 80}`} stroke="#8a4a24" strokeWidth={6 + random(`rw${i}`) * 6} strokeLinecap="round" opacity="0.8" />)}
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={420 + i * 80} cy="640" r="9" fill="#1a0e08" />)}
      <path d="M1180 520 L1180 420 L1240 420 L1240 520" stroke="#4a2c1a" strokeWidth="12" fill="none" />
    </g>
    <defs><radialGradient id="facho" cx="1" cy="0" r="1.1"><stop offset="0" stopColor="#d8f0f8" stopOpacity="0.35" /><stop offset="1" stopColor="#d8f0f8" stopOpacity="0" /></radialGradient></defs>
    <path d={`M${1880 + Math.sin(t * 0.3) * 40} 80 L600 620 L1300 1080 L1920 1080 L1920 120Z`} fill="url(#facho)" opacity={luz} style={{ filter: "blur(18px)" }} />
    <circle cx={1880 + Math.sin(t * 0.3) * 40} cy="90" r="16" fill="#fff" opacity={luz} />
    {Array.from({ length: 40 }, (_, i) => { const y = (random(`pt${i}`) * H + t * 12) % H; return <circle key={i} cx={random(`px${i}`) * W} cy={y} r="2" fill="#cfe0e8" opacity="0.35" />; })}
  </g>
);
