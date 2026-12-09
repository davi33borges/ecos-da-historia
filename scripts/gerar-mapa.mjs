// Converte o contorno de terras (Natural Earth) num caminho SVG para mapas 16:9.
// Uso: node scripts/gerar-mapa.mjs  ->  src/roma2d/mapaBase.ts (Mediterrâneo)
// Outra região: node scripts/gerar-mapa.mjs LON0 LON1 LAT1 LATREF saida.ts [10m|110m]
//   ex.: 6 62 61 51 src/stalingrado/mapaLeste.ts        (frente leste, contorno simples)
//   ex.: -6.5 5.5 53.2 50 src/diad/mapaCanal.ts 10m     (Normandia, contorno detalhado)
// Com 10m o contorno é recortado na janela (com folga) e simplificado (pontos a < 1,2 px saem).
import { readFile, writeFile } from "node:fs/promises";

const [A0, A1, A2, A3, SAIDA = "src/roma2d/mapaBase.ts", RES = "110m", TOL = "1.2"] = process.argv.slice(2);
const LON0 = Number(A0 ?? -18), LON1 = Number(A1 ?? 56), LAT1 = Number(A2 ?? 56); // padrão: Atlântico ao Golfo Pérsico
const COS = Math.cos((Number(A3 ?? 41) * Math.PI) / 180);
const K = 1920 / ((LON1 - LON0) * COS);
const LAT0 = LAT1 - 1080 / K;
const proj = ([lon, lat]) => [(lon - LON0) * COS * K, (LAT1 - lat) * K];

// folga de uma tela inteira para cada lado (a câmera pode afastar até 0,5x)
const FX = (LON1 - LON0), FY = (LAT1 - LAT0);
const R = { x0: LON0 - FX, x1: LON1 + FX, y0: LAT0 - FY, y1: LAT1 + FY };

/** Recorte Sutherland–Hodgman de um anel contra o retângulo R. */
function recorta(anel) {
  const lados = [
    [(p) => p[0] >= R.x0, (a, b) => [R.x0, a[1] + ((b[1] - a[1]) * (R.x0 - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= R.x1, (a, b) => [R.x1, a[1] + ((b[1] - a[1]) * (R.x1 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= R.y0, (a, b) => [a[0] + ((b[0] - a[0]) * (R.y0 - a[1])) / (b[1] - a[1]), R.y0]],
    [(p) => p[1] <= R.y1, (a, b) => [a[0] + ((b[0] - a[0]) * (R.y1 - a[1])) / (b[1] - a[1]), R.y1]],
  ];
  let pts = anel;
  for (const [dentro, corta] of lados) {
    if (!pts.length) break;
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if (dentro(a)) { out.push(a); if (!dentro(b)) out.push(corta(a, b)); }
      else if (dentro(b)) out.push(corta(a, b));
    }
    pts = out;
  }
  return pts;
}

const geo = JSON.parse(await readFile(`public/geo/ne_${RES}_land.geojson`, "utf8"));
let d = "", n = 0;
for (const f of geo.features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    for (const ring of poly) {
      const r = recorta(ring);
      if (r.length < 3) continue;
      let ult = null, s = "";
      for (const pt of r) {
        const [x, y] = proj(pt);
        if (ult && Math.hypot(x - ult[0], y - ult[1]) < Number(TOL)) continue;
        s += `${ult ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; ult = [x, y]; n++;
      }
      if (s) d += s + "Z";
    }
  }
}
const ts = `// Gerado por scripts/gerar-mapa.mjs a partir do Natural Earth ${RES} (domínio público). Não editar à mão.
export const MAPA = { LON0: ${LON0}, LAT1: ${LAT1}, COS: ${COS}, K: ${K} };
export const proj = (lon: number, lat: number): [number, number] => [(lon - MAPA.LON0) * MAPA.COS * MAPA.K, (MAPA.LAT1 - lat) * MAPA.K];
export const TERRA = "${d}";
`;
await writeFile(SAIDA, ts);
console.log("ok:", SAIDA, (ts.length / 1024).toFixed(0), "KB,", n, "pontos");
