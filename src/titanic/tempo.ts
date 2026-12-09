// Tempos tirados da narração: cada animação se prende à palavra que a voz diz.
import CAP from "../../public/titanic/captions.json";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
const PAL: { w: string; a: number; b: number }[] = [];
for (const c of CAP as { text: string; startMs: number; endMs: number }[]) for (const w of norm(c.text)) PAL.push({ w, a: c.startMs / 1000, b: c.endMs / 1000 });

const busca = (frase: string, apos: number) => {
  const alvo = norm(frase);
  for (let i = 0; i <= PAL.length - alvo.length; i++) {
    if (PAL[i].a < apos) continue;
    if (alvo.every((w, k) => PAL[i + k].w === w)) return i;
  }
  throw new Error(`Frase não encontrada na narração: "${frase}" (depois de ${apos}s)`);
};
/** Segundo (global) em que a frase começa. `apos` escolhe a ocorrência depois de um tempo. */
export const w = (frase: string, apos = 0) => PAL[busca(frase, apos)].a;
/** Segundo (global) em que a frase termina. */
export const wf = (frase: string, apos = 0) => { const i = busca(frase, apos); return PAL[i + norm(frase).length - 1].b; };
export const DURACAO = (CAP as { endMs: number }[])[CAP.length - 1].endMs / 1000;
