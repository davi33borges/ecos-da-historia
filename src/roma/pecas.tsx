import { useMemo } from "react";
import { random } from "remotion";
import * as THREE from "three";
import { COR, entre, lerp, suave, useT, useTexturaCanvas } from "./base";

const Marmore: React.FC<{ cor?: string }> = ({ cor = COR.marmore }) => <meshStandardMaterial color={cor} roughness={0.55} metalness={0.05} />;

// ---------- Coluna e templo ----------
export const Coluna: React.FC<{ altura?: number }> = ({ altura = 4 }) => (
  <group>
    <mesh position={[0, 0.15, 0]}><boxGeometry args={[0.9, 0.3, 0.9]} /><Marmore /></mesh>
    <mesh position={[0, altura / 2 + 0.3, 0]}><cylinderGeometry args={[0.3, 0.36, altura, 20]} /><Marmore /></mesh>
    <mesh position={[0, altura + 0.45, 0]}><boxGeometry args={[0.85, 0.3, 0.85]} /><Marmore /></mesh>
  </group>
);

// Templo com fileira de colunas. "queda" = segundo em que as colunas começam a cair (ou undefined).
export const Templo: React.FC<{ queda?: number; colunas?: number; frontao?: boolean; estandarte?: string }> = ({ queda, colunas = 8, frontao = true, estandarte }) => {
  const t = useT();
  const largura = colunas * 1.4;
  const tex = useTexturaCanvas((ctx, w, h) => {
    ctx.fillStyle = "#7a1414"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = COR.ouro; ctx.lineWidth = 24; ctx.strokeRect(30, 30, w - 60, h - 60);
    ctx.fillStyle = COR.ouro; ctx.font = "bold 260px 'Times New Roman', serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(estandarte ?? "", w / 2, h / 2);
  }, `est-${estandarte}`, 1024, 1024);
  // O templo é erguido 0,9 para os degraus ficarem APOIADOS no chão (y=0), e não
  // dentro dele: superfícies no mesmo plano "piscam" (z-fighting).
  return (
    <group position={[0, 0.9, 0]}>
      {/* base em degraus */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, -0.15 - i * 0.3, i * 0.35]}>
          <boxGeometry args={[largura + 1.5 + i * 0.7, 0.3, 4 + i * 0.7]} /><Marmore cor="#d8d0bd" />
        </mesh>
      ))}
      {Array.from({ length: colunas }, (_, i) => {
        const x = -largura / 2 + 0.7 + i * 1.4;
        const atraso = queda !== undefined ? queda + random(`q${i}`) * 0.8 : 1e9;
        const k = Math.max(0, t - atraso);
        const giro = Math.min(Math.PI / 2, k * k * 2.2) * (random(`d${i}`) > 0.5 ? 1 : -1);
        return (
          <group key={i} position={[x, 0.006, 1.2]} rotation={[0, 0, giro]}>
            <Coluna />
          </group>
        );
      })}
      {frontao && (
        <group position={[0, 4.95 - (queda !== undefined ? Math.min(5, Math.max(0, t - queda - 0.6) ** 2 * 6) : 0), 1.2]}>
          <mesh><boxGeometry args={[largura + 0.6, 0.5, 2]} /><Marmore /></mesh>
          <mesh position={[0, 0.85, 0]} rotation={[0, 0, 0]} scale={[largura / 2 + 0.3, 1.2, 1]}>
            <cylinderGeometry args={[0, 1, 1, 3, 1]} />
            <Marmore />
          </mesh>
        </group>
      )}
      {estandarte && (
        <mesh position={[0, 2.5, -0.2]}><planeGeometry args={[3, 3]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
      )}
    </group>
  );
};

// ---------- Cabanas à beira do rio ----------
export const Cabanas: React.FC = () => {
  const t = useT();
  const agua = useTexturaCanvas((ctx, w, h) => {
    ctx.fillStyle = "#1c3550"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = `rgba(160,200,255,${0.08 + random(`a${i}`) * 0.15})`; ctx.lineWidth = 3;
      const y = random(`ay${i}`) * h, x = random(`ax${i}`) * w;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 120, y); ctx.stroke();
    }
  }, "agua", 512, 512);
  agua.wrapS = agua.wrapT = THREE.RepeatWrapping; agua.repeat.set(4, 1); agua.offset.x = t * 0.05;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 4]}><planeGeometry args={[60, 4]} /><meshStandardMaterial map={agua} roughness={0.3} metalness={0.2} /></mesh>
      {Array.from({ length: 9 }, (_, i) => {
        const x = -7 + i * 1.8 + random(`cx${i}`) * 0.6, z = -random(`cz${i}`) * 4;
        const fumaca = Math.sin(t * 2 + i) * 0.05;
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.6, 0.65, 1, 12]} /><meshStandardMaterial color="#6b4a2e" roughness={1} /></mesh>
            <mesh position={[0, 1.45, 0]}><coneGeometry args={[0.85, 1, 12]} /><meshStandardMaterial color="#a68a4a" roughness={1} /></mesh>
            <mesh position={[0.2 + fumaca, 2.3 + (t * 0.3 + i) % 1.5, 0]}><sphereGeometry args={[0.12, 8, 8]} /><meshStandardMaterial color="#888" transparent opacity={0.35} /></mesh>
          </group>
        );
      })}
      {/* sete colinas ao fundo */}
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[-14 + i * 4.6, -2, -14 - (i % 2) * 3]} scale={[3.5, 2.2, 3]}>
          <sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#26301e" roughness={1} />
        </mesh>
      ))}
    </group>
  );
};

// ---------- Exército (legionários estilizados) ----------
const Soldado: React.FC<{ cor: string; escudo: string }> = ({ cor, escudo }) => (
  <group>
    <mesh position={[0, 0.55, 0]}><boxGeometry args={[0.32, 0.7, 0.22]} /><meshStandardMaterial color={cor} roughness={0.8} /></mesh>
    <mesh position={[0, 1.05, 0]}><sphereGeometry args={[0.14, 10, 8]} /><meshStandardMaterial color="#9a8a6a" metalness={0.6} roughness={0.4} /></mesh>
    <mesh position={[0, 1.22, 0]}><boxGeometry args={[0.04, 0.14, 0.22]} /><meshStandardMaterial color="#a01818" /></mesh>
    <mesh position={[0, 0.6, 0.16]}><boxGeometry args={[0.42, 0.62, 0.05]} /><meshStandardMaterial color={escudo} roughness={0.6} metalness={0.2} /></mesh>
  </group>
);

// modo "marcha": colunas avançando. modo "cerco": centro romano envolvido pelos flancos de Aníbal.
export const Exercito: React.FC<{ modo?: "marcha" | "cerco"; linhas?: number; colunas?: number; inicioCerco?: number }> = ({ modo = "marcha", linhas = 6, colunas = 12, inicioCerco = 2 }) => {
  const t = useT();
  const soldados = [];
  if (modo === "marcha") {
    for (let r = 0; r < linhas; r++) for (let c = 0; c < colunas; c++) {
      const passo = Math.abs(Math.sin(t * 6 + c * 0.7 + r)) * 0.06;
      soldados.push(<group key={`${r}-${c}`} position={[(c - colunas / 2) * 0.8, passo, -r * 0.9 + t * 0.6]}><Soldado cor="#5a1010" escudo="#a3201c" /></group>);
    }
  } else {
    const k = entre(t, inicioCerco, inicioCerco + 6);
    // romanos (centro, muitos)
    for (let r = 0; r < 7; r++) for (let c = 0; c < 14; c++) {
      soldados.push(<group key={`r${r}-${c}`} position={[(c - 7) * 0.7, 0, -r * 0.8 + 1 - k * 1.2]}><Soldado cor="#5a1010" escudo="#a3201c" /></group>);
    }
    // cartagineses: linha em arco que se fecha ao redor
    const n = 46;
    for (let i = 0; i < n; i++) {
      const p = i / (n - 1);
      const linha: [number, number] = [(p - 0.5) * 14, 4];
      const ang = Math.PI * (1 - p) + Math.PI * 0.0;
      const arco: [number, number] = [Math.cos(ang) * 7.5, -2.5 - Math.sin(ang) * 6.5 + 4];
      const x = lerp(linha[0], arco[0], k), z = lerp(linha[1], -arco[1] + 1.5, k);
      soldados.push(
        <group key={`c${i}`} position={[x, 0, z]} rotation={[0, Math.atan2(-x, -z + 1), 0]}>
          <Soldado cor="#3a3a1a" escudo="#c9a227" />
        </group>,
      );
    }
  }
  return <group>{soldados}</group>;
};

// ---------- Montanhas (Alpes) com neve caindo ----------
export const Montanhas: React.FC = () => (
  <group>
    {Array.from({ length: 14 }, (_, i) => {
      const x = -26 + i * 4 + random(`mx${i}`) * 2, z = -10 - random(`mz${i}`) * 14, h = 7 + random(`mh${i}`) * 7;
      return (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, h / 2, 0]}><coneGeometry args={[h * 0.55, h, 7]} /><meshStandardMaterial color="#3d4250" roughness={1} flatShading /></mesh>
          <mesh position={[0, h * 0.8 + 0.06, 0]}><coneGeometry args={[h * 0.55 * 0.4 * 1.08, h * 0.4 * 1.02, 7]} /><meshStandardMaterial color="#e8eef5" roughness={0.9} flatShading /></mesh>
        </group>
      );
    })}
  </group>
);

// ---------- Moeda com rosto/legenda ----------
export const Moeda: React.FC<{ texto: string; sub?: string; cor?: string }> = ({ texto, sub = "", cor = COR.ouro }) => {
  const t = useT();
  const tex = useTexturaCanvas((ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, w / 2);
    g.addColorStop(0, "#f6dc8c"); g.addColorStop(1, "#9c7420");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#6e5114"; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 40, 0, Math.PI * 2); ctx.stroke();
    // perfil estilizado (cabeça com coroa de louros)
    ctx.fillStyle = "#7a5a18";
    ctx.beginPath(); ctx.ellipse(w / 2 + 10, h / 2 + 20, 150, 190, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w / 2 - 130, h / 2 + 10); ctx.lineTo(w / 2 - 175, h / 2 + 60); ctx.lineTo(w / 2 - 125, h / 2 + 70); ctx.fill();
    ctx.fillRect(w / 2 - 50, h / 2 + 170, 120, 130);
    ctx.fillStyle = "#3f6b2a";
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(w / 2 - 110 + i * 28, h / 2 - 150 + Math.abs(i - 4) * 8, 22, 10, -0.5 + i * 0.12, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#5a3f0e"; ctx.font = "bold 92px 'Times New Roman', serif"; ctx.textAlign = "center";
    const letras = texto.split("");
    letras.forEach((l, i) => {
      const a = Math.PI + 0.35 + (i / (letras.length - 1 || 1)) * (Math.PI - 0.7);
      ctx.save(); ctx.translate(w / 2 + Math.cos(a) * (w / 2 - 110), h / 2 + Math.sin(a) * (h / 2 - 110)); ctx.rotate(a + Math.PI / 2); ctx.fillText(l, 0, 30); ctx.restore();
    });
    ctx.font = "bold 70px 'Times New Roman', serif"; ctx.fillText(sub, w / 2, h - 110);
  }, `moeda-${texto}-${sub}`);
  const giro = lerp(Math.PI * 1.2, 0, suave(t / 3)) + Math.sin(t * 0.6) * 0.15;
  // Borda = cilindro deitado; faces = discos com a textura (UV normal, sem espelhar).
  return (
    <group rotation={[0, giro, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[2.2, 2.2, 0.22, 64, 1, true]} />
        <meshStandardMaterial color={cor} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.111]}>
        <circleGeometry args={[2.2, 64]} />
        <meshStandardMaterial map={tex} metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, -0.111]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[2.2, 64]} />
        <meshStandardMaterial map={tex} metalness={0.35} roughness={0.45} />
      </mesh>
    </group>
  );
};

// ---------- Gládios que se chocam ----------
const Gladio: React.FC = () => (
  <group>
    <mesh position={[0, 1.4, 0]}><boxGeometry args={[0.16, 2.4, 0.03]} /><meshStandardMaterial color="#cfd6de" metalness={0.55} roughness={0.25} /></mesh>
    <mesh position={[0, 2.7, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.115, 0.115, 0.03]} /><meshStandardMaterial color="#cfd6de" metalness={0.55} roughness={0.25} /></mesh>
    <mesh position={[0, 0.15, 0]}><boxGeometry args={[0.6, 0.1, 0.12]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.35} /></mesh>
    <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.06, 0.06, 0.8, 10]} /><meshStandardMaterial color="#4a2c16" /></mesh>
    <mesh position={[0, -0.75, 0]}><sphereGeometry args={[0.12, 12, 10]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.35} /></mesh>
  </group>
);

export const Espadas: React.FC<{ choques?: number[] }> = ({ choques = [1.2, 3.4, 5.6] }) => {
  const t = useT();
  let golpe = 0;
  for (const c of choques) golpe = Math.max(golpe, Math.exp(-Math.abs(t - c) * 6));
  const ab = 0.75 - golpe * 0.5;
  const faisca = choques.some((c) => t >= c && t < c + 0.5);
  return (
    <group>
      <group position={[-0.4, -1, 0]} rotation={[0, 0, -ab]}><Gladio /></group>
      <group position={[0.4, -1, 0]} rotation={[0, 0, ab]}><Gladio /></group>
      {faisca && <pointLight position={[0, 1.2, 0.5]} intensity={40} color="#ffb347" distance={6} />}
      {faisca && Array.from({ length: 24 }, (_, i) => {
        const c = choques.find((x) => t >= x && t < x + 0.5)!;
        const k = (t - c) * 6;
        const a = random(`f${i}`) * Math.PI * 2, v = 0.5 + random(`fv${i}`);
        return <mesh key={i} position={[Math.cos(a) * k * v, 1.2 + Math.sin(a) * k * v - k * k * 0.1, 0.2]}><sphereGeometry args={[0.03, 6, 6]} /><meshBasicMaterial color="#ffd27a" /></mesh>;
      })}
    </group>
  );
};

// ---------- Punhal (Idos de Março) ----------
export const Punhal: React.FC = () => {
  const t = useT();
  const pulso = 0.5 + 0.5 * Math.sin(t * 2.2);
  return (
    <group rotation={[0.2, t * 0.35, -0.5]}>
      <mesh position={[0, 1.1, 0]}><coneGeometry args={[0.16, 2.2, 4]} /><meshStandardMaterial color="#d7dde3" metalness={0.55} roughness={0.2} /></mesh>
      <mesh position={[0, 0, 0]}><boxGeometry args={[0.7, 0.1, 0.14]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.35} /></mesh>
      <mesh position={[0, -0.45, 0]}><cylinderGeometry args={[0.07, 0.07, 0.8, 10]} /><meshStandardMaterial color="#3b2412" /></mesh>
      <mesh position={[0, -0.9, 0]}><sphereGeometry args={[0.13, 12, 10]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.35} /></mesh>
      <pointLight position={[0, 0.5, 2]} intensity={8 + pulso * 18} color="#b01010" distance={8} />
    </group>
  );
};

// ---------- Rio (Rubicão) com estandarte atravessando ----------
export const Rio: React.FC = () => {
  const t = useT();
  const agua = useTexturaCanvas((ctx, w, h) => {
    ctx.fillStyle = "#16324a"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      ctx.strokeStyle = `rgba(170,210,255,${0.06 + random(`r${i}`) * 0.18})`; ctx.lineWidth = 2 + random(`rl${i}`) * 3;
      const y = random(`ry${i}`) * h, x = random(`rx${i}`) * w;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 80 + random(`rw${i}`) * 120, y); ctx.stroke();
    }
  }, "rio", 512, 512);
  agua.wrapS = agua.wrapT = THREE.RepeatWrapping; agua.repeat.set(1, 3); agua.offset.y = -t * 0.12;
  const avanco = lerp(-6, 6, suave(t / 12));
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.02, 0]}><planeGeometry args={[60, 6]} /><meshStandardMaterial map={agua} roughness={0.25} metalness={0.3} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]}><planeGeometry args={[60, 14]} /><meshStandardMaterial color="#2a3320" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 10]}><planeGeometry args={[60, 14]} /><meshStandardMaterial color="#2a3320" roughness={1} /></mesh>
      <group position={[0, 0, avanco]}>
        <mesh position={[0, 1.6, 0]}><cylinderGeometry args={[0.05, 0.05, 3.2, 8]} /><meshStandardMaterial color="#5a3a1a" /></mesh>
        <mesh position={[0, 3.3, 0]}><sphereGeometry args={[0.28, 16, 12]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.3} /></mesh>
        <mesh position={[0, 3.3, 0]} scale={[1.6, 0.3, 0.2]}><sphereGeometry args={[0.35, 12, 8]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.3} /></mesh>
        <mesh position={[0.45, 2.4, 0]}><planeGeometry args={[0.9, 1.1]} /><meshStandardMaterial color="#8b1a1a" side={THREE.DoubleSide} /></mesh>
      </group>
    </group>
  );
};

// ---------- Floresta (Teutoburgo) com águias caindo ----------
export const Floresta: React.FC<{ queda?: number }> = ({ queda = 4 }) => {
  const t = useT();
  return (
    <group>
      {Array.from({ length: 70 }, (_, i) => {
        const x = (random(`fx${i}`) - 0.5) * 30, z = -random(`fz${i}`) * 26 + 4, h = 4 + random(`fh${i}`) * 5;
        if (Math.abs(x) < 1.6 && z > -6) return null;
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 0.6, 0]}><cylinderGeometry args={[0.12, 0.18, 1.2, 6]} /><meshStandardMaterial color="#2a1d12" /></mesh>
            <mesh position={[0, 1.2 + h / 2, 0]}><coneGeometry args={[h * 0.28, h, 7]} /><meshStandardMaterial color="#132416" roughness={1} flatShading /></mesh>
          </group>
        );
      })}
      {[-1.2, 0, 1.2].map((x, i) => {
        const k = Math.max(0, t - queda - i * 0.5);
        const giro = Math.min(1.45, k * k * 1.5);
        return (
          <group key={i} position={[x, 0, 0]} rotation={[giro, 0, 0]}>
            <mesh position={[0, 1.6, 0]}><cylinderGeometry args={[0.04, 0.04, 3.2, 8]} /><meshStandardMaterial color="#4a2e14" /></mesh>
            <mesh position={[0, 3.3, 0]}><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.3} /></mesh>
            <mesh position={[0, 3.3, 0]} scale={[1.7, 0.3, 0.2]}><sphereGeometry args={[0.3, 12, 8]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.3} /></mesh>
          </group>
        );
      })}
    </group>
  );
};

// ---------- Cidade em chamas ----------
export const Cidade: React.FC<{ fogo?: boolean; n?: number }> = ({ fogo = true, n = 70 }) => {
  const t = useT();
  const predios = useMemo(() => Array.from({ length: n }, (_, i) => ({
    x: (random(`bx${i}`) - 0.5) * 22, z: -random(`bz${i}`) * 18 + 3, h: 0.8 + random(`bh${i}`) * 2.6, w: 0.8 + random(`bw${i}`) * 1.2,
  })), [n]);
  return (
    <group>
      {predios.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]}>
          <mesh position={[0, p.h / 2, 0]}><boxGeometry args={[p.w, p.h, p.w]} /><meshStandardMaterial color="#5d4c3a" roughness={1} /></mesh>
          <mesh position={[0, p.h + 0.25, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[p.w * 0.75, 0.5, 4]} /><meshStandardMaterial color="#7a3b22" roughness={1} /></mesh>
        </group>
      ))}
      {fogo && [-6, -1, 4, 8].map((x, i) => (
        <pointLight key={i} position={[x, 2.5, -4 - i * 2]} intensity={30 + Math.sin(t * 9 + i * 3) * 12 + Math.sin(t * 23 + i) * 6} color="#ff6a1a" distance={14} />
      ))}
      {fogo && (
        <Chamas />
      )}
    </group>
  );
};

export const Chamas: React.FC<{ n?: number; raio?: number; altura?: number; centro?: [number, number, number] }> = ({ n = 260, raio = 11, altura = 6, centro = [0, 0, -5] }) => {
  const t = useT();
  return (
    <group position={centro}>
      {Array.from({ length: n }, (_, i) => {
        const vida = 1.6 + random(`cv${i}`) * 1.4;
        const k = ((t + random(`co${i}`) * vida) % vida) / vida;
        const x = (random(`cx${i}`) - 0.5) * raio * 2, z = (random(`cz${i}`) - 0.5) * raio;
        const y = k * altura * (0.5 + random(`ch${i}`));
        const cor = k < 0.3 ? "#ffd27a" : k < 0.6 ? "#ff7a1a" : "#7a2a10";
        return <mesh key={i} position={[x + Math.sin(t * 3 + i) * 0.2 * k, y, z]} scale={(1 - k) * 0.35 + 0.05}><sphereGeometry args={[1, 6, 6]} /><meshBasicMaterial color={cor} transparent opacity={(1 - k) * 0.8} depthWrite={false} /></mesh>;
      })}
    </group>
  );
};

// ---------- Vulcão (Vesúvio) ----------
export const Vulcao: React.FC = () => {
  const t = useT();
  return (
    <group>
      <mesh position={[0, 4, -12]}><coneGeometry args={[11, 8, 24, 1, true]} /><meshStandardMaterial color="#2d2620" roughness={1} flatShading side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 8.05, -12]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.2, 24]} /><meshBasicMaterial color="#ff5a10" /></mesh>
      <pointLight position={[0, 9, -12]} intensity={120 + Math.sin(t * 13) * 40} color="#ff5a10" distance={40} />
      <Chamas n={180} raio={1.2} altura={10} centro={[0, 8, -12]} />
      {/* nuvem de cinzas */}
      {Array.from({ length: 40 }, (_, i) => {
        const k = Math.min(1, Math.max(0, t - random(`n${i}`) * 3) / 4);
        const a = random(`na${i}`) * Math.PI * 2, r = k * (2 + random(`nr${i}`) * 5);
        return <mesh key={i} position={[Math.cos(a) * r, 8 + k * (8 + random(`ny${i}`) * 6), -12 + Math.sin(a) * r * 0.5]} scale={0.6 + k * 2.4}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#3b3634" transparent opacity={0.75 * k} depthWrite={false} /></mesh>;
      })}
      <Cidade fogo={false} n={40} />
    </group>
  );
};

// ---------- Coliseu sendo erguido ----------
export const Coliseu: React.FC<{ construir?: number }> = ({ construir = 5 }) => {
  const t = useT();
  const andares = 3, arcos = 40;
  return (
    <group>
      {Array.from({ length: andares }, (_, a) =>
        Array.from({ length: arcos }, (_, i) => {
          const ordem = (a * arcos + i) / (andares * arcos);
          const k = suave((t / construir - ordem) * 6);
          if (k <= 0) return null;
          const ang = (i / arcos) * Math.PI * 2;
          const R = 6.2;
          return (
            <group key={`${a}-${i}`} position={[Math.cos(ang) * R * 1.25, a * 1.6 + 0.8 + (1 - k) * 3, Math.sin(ang) * R]} rotation={[0, -ang + Math.PI / 2, 0]} scale={[k, k, k]}>
              <mesh position={[-0.4, 0, 0]}><boxGeometry args={[0.22, 1.6, 0.5]} /><meshStandardMaterial color="#c9b28a" roughness={0.9} /></mesh>
              <mesh position={[0, 0.7, 0]}><boxGeometry args={[1.0, 0.22, 0.5]} /><meshStandardMaterial color="#c9b28a" roughness={0.9} /></mesh>
            </group>
          );
        }),
      )}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} scale={[1.25, 1, 1]}><circleGeometry args={[5.2, 48]} /><meshStandardMaterial color="#b89a6a" roughness={1} /></mesh>
    </group>
  );
};

// ---------- Globo que se divide (Ocidente / Oriente) ----------
export const Globo: React.FC<{ dividir?: number; brilhoLeste?: number; apagarOeste?: number }> = ({ dividir = 2, brilhoLeste, apagarOeste }) => {
  const t = useT();
  const k = entre(t, dividir, dividir + 2.5);
  const leste = brilhoLeste !== undefined ? entre(t, brilhoLeste, brilhoLeste + 2) : 0;
  const oeste = apagarOeste !== undefined ? 1 - entre(t, apagarOeste, apagarOeste + 2) * 0.85 : 1;
  const tex = useTexturaCanvas((ctx, w, h) => {
    ctx.fillStyle = "#14253d"; ctx.fillRect(0, 0, w, h);
    // "cidades" do império: pontos dourados em faixa de latitude (estilo mapa noturno)
    for (let i = 0; i < 420; i++) {
      const x = random(`gx${i}`) * w, y = h * (0.32 + random(`gy${i}`) * 0.22) + Math.sin(x / 90) * 18;
      ctx.fillStyle = `rgba(243,217,138,${0.35 + random(`g${i}`) * 0.6})`;
      ctx.beginPath(); ctx.arc(x, y, 1.5 + random(`gw${i}`) * 3.5, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 40; i++) { // estradas
      ctx.strokeStyle = "rgba(212,169,68,0.35)"; ctx.lineWidth = 1.5;
      const x = random(`ex${i}`) * w, y = h * (0.34 + random(`ey${i}`) * 0.18);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (random(`ew${i}`) - 0.5) * 160, y + (random(`eh${i}`) - 0.5) * 60); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(243,217,138,0.25)"; ctx.lineWidth = 2;
    for (let i = 1; i < 12; i++) { ctx.beginPath(); ctx.moveTo((i / 12) * w, 0); ctx.lineTo((i / 12) * w, h); ctx.stroke(); }
    for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, (i / 6) * h); ctx.lineTo(w, (i / 6) * h); ctx.stroke(); }
  }, "globo", 1024, 512);
  return (
    <group rotation={[0.25, t * 0.12, 0]}>
      <mesh position={[-k * 1.4, 0, 0]}>
        <sphereGeometry args={[2.5, 48, 32, Math.PI, Math.PI]} />
        <meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.6} metalness={0.2} transparent opacity={oeste} />
      </mesh>
      <mesh position={[k * 1.4, 0, 0]}>
        <sphereGeometry args={[2.5, 48, 32, 0, Math.PI]} />
        <meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.6} metalness={0.2} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={leste * 0.9} />
      </mesh>
    </group>
  );
};

// ---------- Moedas caindo (crise do século III) ----------
export const ChuvaDeMoedas: React.FC = () => {
  const t = useT();
  return (
    <group>
      {Array.from({ length: 90 }, (_, i) => {
        const vel = 1.5 + random(`mv${i}`) * 2;
        const y = 9 - ((t * vel + random(`my${i}`) * 14) % 14);
        return (
          <mesh key={i} position={[(random(`mx${i}`) - 0.5) * 16, y, -random(`mz${i}`) * 10]} rotation={[t * (1 + random(`mr${i}`) * 3), t * 2 + i, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.05, 20]} />
            <meshStandardMaterial color={random(`mc${i}`) > 0.6 ? "#8a8f96" : COR.ouro} metalness={0.5} roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
};

// ---------- Coroa de louros que cai (476) ----------
export const Coroa: React.FC<{ queda?: number }> = ({ queda = 3 }) => {
  const t = useT();
  const k = Math.max(0, t - queda);
  const y = 1.5 - Math.min(3.2, k * k * 2.5);
  const tomba = Math.min(1.3, k * 0.9);
  return (
    <group position={[0, y, 0]} rotation={[0.6 + tomba, t * 0.3, tomba * 0.4]}>
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        if (a > Math.PI * 1.85 && a < Math.PI * 1.98) return null;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.3, 0, Math.sin(a) * 1.3]} rotation={[0, -a, 0.6]} scale={[0.35, 0.12, 0.16]}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.3} />
          </mesh>
        );
      })}
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.3, 0.05, 8, 48]} /><meshStandardMaterial color={COR.ouro} metalness={0.5} roughness={0.3} /></mesh>
    </group>
  );
};

// ---------- Via Ápia: estrada com cruzes ao longe (silhuetas, sem detalhes) ----------
export const ViaApia: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, -20]}><planeGeometry args={[3, 60]} /><meshStandardMaterial color="#4a4038" roughness={1} /></mesh>
    {Array.from({ length: 40 }, (_, i) => {
      const lado = i % 2 === 0 ? -1 : 1, z = 4 - Math.floor(i / 2) * 2.6;
      return (
        <group key={i} position={[lado * 2.6, 0, z]}>
          <mesh position={[0, 1.5, 0]}><boxGeometry args={[0.12, 3, 0.12]} /><meshStandardMaterial color="#120c0a" /></mesh>
          <mesh position={[0, 2.4, 0]}><boxGeometry args={[1.2, 0.1, 0.1]} /><meshStandardMaterial color="#120c0a" /></mesh>
        </group>
      );
    })}
  </group>
);
