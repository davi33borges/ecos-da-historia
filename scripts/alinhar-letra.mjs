// Monta musica.json a partir da letra (letra.txt com [seções] na ordem em que são cantadas)
// e das palavras transcritas (um ou mais palavras*.json). Voz cantada com música é mal transcrita,
// então usamos a GRADE da música: cada linha da letra ocupa ~1 compasso (LINHA_MS), e cada seção é um bloco
// contínuo de linhas. As palavras reconhecidas servem de "âncora" para achar onde cada seção começa.
// Uso: node scripts/alinhar-letra.mjs public/infantil/<slug> "<Título>" <bpm> <inicioMs> <duracaoMs> [linhaMs] [secoes-sem-ancora-a-pular]
import fs from "node:fs";
const [dir, titulo, bpm, inicioMs, duracaoMs, linhaArg, pularArg] = process.argv.slice(2);
const D = Number(linhaArg ?? (60000 / Number(bpm)) * 4);
const pular = new Set((pularArg ?? "").split(",").filter(Boolean));
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const sim = (a, b) => (!a || !b ? 0 : 1 - lev(a, b) / Math.max(a.length, b.length));

// letra
const secoes = []; let atual = null;
for (const l of fs.readFileSync(`${dir}/letra.txt`, "utf8").split(/\r?\n/)) {
  const m = l.match(/^\[(.+)\]$/);
  if (m) { atual = { nome: m[1], linhas: [] }; secoes.push(atual); continue; }
  if (l.trim()) atual.linhas.push(l.trim().split(/\s+/).map((w) => ({ w: w.replace(/[,.]+$/, ""), n: norm(w) })).filter((p) => p.n));
}
const L = [];
secoes.forEach((s, si) => s.linhas.forEach((ln, li) => ln.forEach((p, k) => L.push({ ...p, si, li, k, len: ln.length }))));

// palavras transcritas (junta todas as versões, sem duplicar o mesmo instante)
const arquivos = fs.readdirSync(dir).filter((f) => /^palavras.*\.json$/.test(f));
let T = arquivos.flatMap((f) => JSON.parse(fs.readFileSync(`${dir}/${f}`, "utf8"))).map((p) => ({ ...p, n: norm(p.t) })).filter((p) => p.n).sort((a, b) => a.ini - b.ini);
T = T.filter((p, i) => !T.slice(Math.max(0, i - 6), i).some((q) => q.n === p.n && Math.abs(q.ini - p.ini) < 400));

// alinhamento global (Needleman-Wunsch) letra × transcrição
const GAP = -0.3, n = L.length, m = T.length, W1 = m + 1;
const sc = new Float32Array((n + 1) * W1), tr = new Uint8Array((n + 1) * W1);
for (let i = 1; i <= n; i++) { sc[i * W1] = i * GAP; tr[i * W1] = 1; }
for (let j = 1; j <= m; j++) { sc[j] = j * GAP; tr[j] = 2; }
for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
  const s = sim(L[i - 1].n, T[j - 1].n), diag = sc[(i - 1) * W1 + j - 1] + (s >= 0.6 ? 1 + s : -1);
  const up = sc[(i - 1) * W1 + j] + GAP, left = sc[i * W1 + j - 1] + GAP;
  const k = i * W1 + j;
  if (diag >= up && diag >= left) { sc[k] = diag; tr[k] = 0; } else if (up >= left) { sc[k] = up; tr[k] = 1; } else { sc[k] = left; tr[k] = 2; }
}
for (let i = n, j = m; i > 0 || j > 0;) {
  const k = tr[i * W1 + j];
  if (i > 0 && j > 0 && k === 0) { if (sim(L[i - 1].n, T[j - 1].n) >= 0.6) { L[i - 1].ini = T[j - 1].ini; L[i - 1].fim = T[j - 1].fim; } i--; j--; }
  else if (i > 0 && (k === 1 || j === 0)) i--; else j--;
}

// início de cada seção (t0) pelas âncoras: t0 ≈ tempoDaPalavra − linha·D − posiçãoNaLinha·D
const med = (v) => { const s = [...v].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const t0 = secoes.map((s, si) => {
  const est = L.filter((p) => p.si === si && p.ini != null).map((p) => p.ini - p.li * D - (p.k / p.len) * D * 0.8);
  return est.length >= 2 ? med(est) : null;
});
// seções sem âncora: depois de uma seção cantada, emenda; depois de um interlúdio, encosta na próxima âncora
for (let si = 0; si < secoes.length; si++) {
  if (t0[si] != null || !secoes[si].linhas.length) continue;
  // prefere encostar na PRÓXIMA âncora (uma pausa instrumental antes dela é comum); sem próxima, emenda na anterior
  let nx = si + 1, acum = 0;
  while (nx < secoes.length && t0[nx] == null) { acum += secoes[nx].linhas.length; nx++; }
  if (nx < secoes.length) { t0[si] = t0[nx] - (secoes[si].linhas.length + acum) * D; continue; }
  const prev = si - 1;
  if (prev >= 0 && secoes[prev].linhas.length && t0[prev] != null) t0[si] = t0[prev] + secoes[prev].linhas.length * D;
}

// tempos.json (opcional): início conferido de cada [seção] da letra, em segundos, na ordem (null = deixa o calculado)
if (fs.existsSync(`${dir}/tempos.json`)) JSON.parse(fs.readFileSync(`${dir}/tempos.json`, "utf8")).forEach((v, i) => { if (v != null && secoes[i]) t0[i] = v * 1000; });

// linhas com o tempo de cada palavra (âncora quando há, senão distribuída no compasso)
const linhas = [];
const meta = [];
secoes.forEach((s, si) => {
  if (!s.linhas.length || t0[si] == null) return;
  const ancorada = L.some((p) => p.si === si && p.ini != null);
  if (!ancorada && pular.has(s.nome)) return;
  s.linhas.forEach((ln, li) => {
    const ini = t0[si] + li * D;
    const ps = ln.map((p, k) => {
      const a = L.find((q) => q.si === si && q.li === li && q.k === k);
      const gIni = ini + (k / ln.length) * D * 0.8, gFim = ini + ((k + 1) / ln.length) * D * 0.8;
      const ok = a?.ini != null && Math.abs(a.ini - gIni) < D * 0.6;
      return { t: p.w, ini: Math.round(ok ? a.ini : gIni), fim: Math.round(ok ? a.fim : gFim) };
    });
    for (let k = 1; k < ps.length; k++) if (ps[k].ini < ps[k - 1].ini) ps[k].ini = ps[k - 1].fim;
    linhas.push({ secao: s.nome, n: li, ini: ps[0].ini, fim: Math.max(ps[ps.length - 1].fim, ps[0].ini + 400), palavras: ps });
  });
  meta.push({ si, nome: s.nome, ancorada });
});

// seções do vídeo
const dur = Number(duracaoMs), sec = [];
const tipo = (nome) => nome.startsWith("verso") ? "estrofe" : nome.startsWith("refrao") ? "refrao" : nome.startsWith("ponte") ? "ponte" : nome === "final" ? "final" : nome === "intro" ? "intro" : "interludio";
secoes.forEach((s, si) => {
  if (!s.linhas.length) { sec.push({ tipo: "interludio", nome: s.nome, de: null, ate: null }); return; }
  if (t0[si] == null) return;
  sec.push({ tipo: tipo(s.nome), nome: s.nome, de: Math.round(t0[si] - 250), ate: Math.round(t0[si] + s.linhas.length * D - 250) });
});
for (let k = 0; k < sec.length; k++) {
  if (sec[k].de == null) { sec[k].de = k ? sec[k - 1].ate : 0; sec[k].ate = sec[k + 1]?.de ?? dur; }
}
// buracos sem canto entre seções viram interlúdio (menos logo depois da intro, que só se estende)
for (let k = 1; k < sec.length; k++) {
  const gap = sec[k].de - sec[k - 1].ate;
  if (gap > 3000 && sec[k - 1].tipo !== "intro" && sec[k - 1].tipo !== "interludio" && sec[k].tipo !== "interludio") { sec.splice(k, 0, { tipo: "interludio", nome: "interludio", de: sec[k - 1].ate, ate: sec[k].de }); k++; }
}
// final: depois da última linha cantada, o instrumental fica com a cena do final

if (sec[0].tipo !== "intro" && sec[0].de > 0) sec.unshift({ tipo: "intro", nome: "intro", de: 0, ate: sec[0].de });
sec[0].de = 0;
for (let k = 1; k < sec.length; k++) sec[k - 1].ate = sec[k].de;
sec[sec.length - 1].ate = dur;
const ok = sec.filter((s) => s.ate - s.de > 200);
fs.writeFileSync(`${dir}/musica.json`, JSON.stringify({ titulo, bpm: Number(bpm), inicioMs: Number(inicioMs), audio: dir.replace(/^public\//, "") + "/musica.mp3", secoes: ok, letra: linhas }, null, 1));
for (const s of ok) console.log(s.tipo.padEnd(10), (s.nome ?? "").padEnd(11), (s.de / 1000).toFixed(1).padStart(6), "→", (s.ate / 1000).toFixed(1).padStart(6), meta.find((x) => x.nome === s.nome && Math.abs(t0[x.si] - 250 - s.de) < 2) ?.ancorada === false ? "(estimada)" : "");
console.log("linha =", D.toFixed(0), "ms; linhas:", linhas.length);
