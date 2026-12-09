// Gera imagens de conferência (um quadro por segundo indicado) sem renderizar o vídeo todo.
// Uso: node scripts/stills.mjs Roma 3 20 70 ...   (segundos)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const [id = "Roma", ...segs] = process.argv.slice(2);
await mkdir("out/stills", { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id, chromiumOptions: { gl: "angle" } });
for (const s of segs) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(Number(s) * composition.fps));
  const output = `out/stills/${id}-${Number(s).toFixed(1).padStart(6, "0")}s.jpg`;
  await renderStill({ serveUrl, composition, frame, output, imageFormat: "jpeg", jpegQuality: 70, scale: 0.5, chromiumOptions: { gl: "angle" } });
  console.log("ok", output);
}
