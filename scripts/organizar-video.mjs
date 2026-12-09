// Organiza um vídeo pronto numa pasta "videos/AAAA-MM-DD - Título" com vídeo, capa e texto de publicação.
// Uso:
//   node scripts/organizar-video.mjs --titulo "A História de Roma em 8 Minutos" \
//     --video out/roma-2d.mp4 --capa out/miniatura-roma.jpg --texto roma2d/publicacao.md [--data 2026-11-18] [--copiar] [--base videos-infantil]
// Por padrão MOVE o vídeo e a capa (o render pode ser refeito); --copiar mantém os originais.
import { mkdir, rename, copyFile, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, arr) => (a.startsWith("--") ? [...acc, [a.slice(2), arr[i + 1]?.startsWith("--") || arr[i + 1] === undefined ? true : arr[i + 1]]] : acc), []),
);
for (const k of ["titulo", "video", "capa", "texto"]) if (!args[k] || args[k] === true) throw new Error(`Falta --${k}`);

const hoje = new Date();
const data = args.data && args.data !== true ? args.data : `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
// Windows não aceita : / \ * ? " < > | em nomes de pasta
const tituloPasta = String(args.titulo).replace(/:/g, " -").replace(/[\\/*?"<>|]/g, "").replace(/\s+/g, " ").trim();
const pasta = path.join(typeof args.base === "string" ? args.base : "videos", `${data} - ${tituloPasta}`);
await mkdir(pasta, { recursive: true });

const existe = async (p) => access(p).then(() => true, () => false);
const leva = async (orig, nome) => {
  const destino = path.join(pasta, nome + path.extname(orig));
  if (await existe(destino)) throw new Error(`Já existe: ${destino}`);
  if (args.copiar) await copyFile(orig, destino); else await rename(orig, destino);
  return destino;
};
const v = await leva(args.video, tituloPasta);
const c = await leva(args.capa, "capa");

// Texto: o .md de publicação vira .txt simples (sem marcação), fácil de copiar para o YouTube.
const md = await readFile(args.texto, "utf8");
const txt = md
  .replace(/^#+\s*/gm, "")
  .replace(/\*\*(.+?)\*\*/g, "$1")
  .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, "$1$2")
  .replace(/`([^`]+)`/g, "$1");
const t = path.join(pasta, "titulo-e-descricao.txt");
await writeFile(t, "﻿" + txt.replace(/\n/g, "\r\n"));

console.log(`ok: ${pasta}`);
for (const f of [v, c, t]) console.log("   ", path.basename(f));
