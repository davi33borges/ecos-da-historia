// Tempos tirados da narração: cada animação se prende à palavra que a voz diz.
// Números escritos em algarismos pelo transcritor ("1985", "76%") viram palavras, para casar com o roteiro.
import CAP from "../../public/afeganistao/captions.json";

const UN = ["zero", "um", "dois", "tres", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
const DEZ = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
const CEN = ["", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];
const ate999 = (n: number): string[] => {
  if (n < 20) return [UN[n]];
  if (n < 100) return n % 10 ? [DEZ[Math.floor(n / 10)], "e", UN[n % 10]] : [DEZ[n / 10]];
  if (n === 100) return ["cem"];
  return n % 100 ? [CEN[Math.floor(n / 100)], "e", ...ate999(n % 100)] : [CEN[n / 100]];
};
export const extenso = (n: number): string[] => {
  if (n < 1000) return ate999(n);
  if (n < 1e6) {
    const m = Math.floor(n / 1000), r = n % 1000;
    const pre = m === 1 ? ["mil"] : [...ate999(m), "mil"];
    return r ? [...pre, ...(r < 100 || r % 100 === 0 ? ["e"] : []), ...ate999(r)] : pre;
  }
  const mi = Math.floor(n / 1e6), r = n % 1e6;
  return [...ate999(mi), mi === 1 ? "milhao" : "milhoes", ...(r ? ["e", ...extenso(r)] : [])];
};
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/(\d+)%/g, "$1 por cento").replace(/(\d)\.(\d{3})/g, "$1$2").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean)
  .flatMap((w) => (/^\d+$/.test(w) ? extenso(Number(w)) : [w]));

const PAL: { w: string; a: number; b: number }[] = [];
for (const c of CAP as { text: string; startMs: number; endMs: number }[]) {
  const ws = norm(c.text);
  ws.forEach((w, i) => PAL.push({ w, a: (c.startMs + ((c.endMs - c.startMs) * i) / ws.length) / 1000, b: (c.startMs + ((c.endMs - c.startMs) * (i + 1)) / ws.length) / 1000 }));
}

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
