// Narração com as vozes neurais do Azure + legendas com o tempo de cada palavra.
// Uso:  node scripts/narrar-azure.mjs <roteiro> [voz]
//   ex: node scripts/narrar-azure.mjs roteiro-roma.txt pt-BR-ThalitaMultilingualNeural
// Precisa de AZURE_SPEECH_KEY e AZURE_SPEECH_REGION (setx ... no Windows).
// Saída: public/narracao.wav e public/captions.json (lidos pelo Remotion).
//
// Marcações aceitas no roteiro (viram SSML):
//   [pausa]  [pausa 1.5s]  [pausa 800ms]
//   [lento]…[/lento]  [rápido]…[/rápido]  [grave]…[/grave]  [agudo]…[/agudo]
//   [forte]…[/forte]  [baixo]…[/baixo]  [ênfase]…[/ênfase]
// Variáveis opcionais: VELOCIDADE (ex. "-5%"), TOM (ex. "-2%").

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import sdk from "microsoft-cognitiveservices-speech-sdk";

const chave = process.env.AZURE_SPEECH_KEY;
const regiao = process.env.AZURE_SPEECH_REGION ?? "brazilsouth";
if (!chave && !process.env.SECO) throw new Error("Falta AZURE_SPEECH_KEY. Rode: setx AZURE_SPEECH_KEY \"sua-chave\" e abra um terminal novo.");

const roteiroPath = process.argv[2] ?? "roteiro.txt";
const voz = process.argv[3] ?? process.env.VOZ_AZURE ?? "pt-BR-ThalitaMultilingualNeural";
const velocidade = process.env.VELOCIDADE ?? "0%";
const tom = process.env.TOM ?? "0%";
const SR = 24000; // pcm 24 kHz, 16 bits, mono
const PAUSA_PARAGRAFO = 0.45; // segundos entre parágrafos

const texto = (await readFile(roteiroPath, "utf8")).trim();
if (!texto) throw new Error(`Roteiro vazio: ${roteiroPath}`);
const paragrafos = texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

const TAGS = {
  lento: '<prosody rate="-18%">',
  "rápido": '<prosody rate="+12%">',
  grave: '<prosody pitch="-8%">',
  agudo: '<prosody pitch="+8%">',
  forte: '<prosody volume="+25%">',
  baixo: '<prosody volume="-30%">',
  "ênfase": '<prosody rate="-8%" pitch="+6%" volume="+20%">',
};

function paraSsml(par) {
  let s = par.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  s = s.replace(/\[pausa(?:\s+([\d.,]+)\s*(ms|s))?\]/gi, (_, n, u) =>
    `<break time="${n ? n.replace(",", ".") + u : "700ms"}"/>`);
  s = s.replace(/\[(\/?)([a-zçáéíóúâêôãõ]+)\]/gi, (m, fecha, nome) => {
    const abre = TAGS[nome.toLowerCase()];
    if (!abre) throw new Error(`Marcação desconhecida: ${m}`);
    return fecha ? "</prosody>" : abre;
  });
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="pt-BR">` +
    `<voice name="${voz}"><lang xml:lang="pt-BR"><prosody rate="${velocidade}" pitch="${tom}">${s}</prosody></lang></voice></speak>`;
}

function sintetizar(ssml) {
  const cfg = sdk.SpeechConfig.fromSubscription(chave, regiao);
  cfg.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Raw24Khz16BitMonoPcm;
  const synth = new sdk.SpeechSynthesizer(cfg, null);
  const palavras = [];
  synth.wordBoundary = (_, e) => {
    if (e.boundaryType !== sdk.SpeechSynthesisBoundaryType.Word) return;
    palavras.push({ text: e.text, startMs: e.audioOffset / 10000, durMs: e.duration / 10000 });
  };
  return new Promise((ok, falha) => {
    synth.speakSsmlAsync(ssml, (r) => {
      synth.close();
      if (r.reason === sdk.ResultReason.SynthesizingAudioCompleted) ok({ pcm: Buffer.from(r.audioData), palavras });
      else falha(new Error(`Azure: ${r.errorDetails ?? r.reason}`));
    }, (e) => { synth.close(); falha(new Error(String(e))); });
  });
}

if (process.env.SECO) { // teste: só converte as marcações e confere o SSML
  for (const p of paragrafos) {
    const x = paraSsml(p);
    const abre = (x.match(/<prosody/g) ?? []).length, fecha = (x.match(/<\/prosody>/g) ?? []).length;
    if (abre !== fecha) throw new Error(`Marcação sem fechar em: ${p.slice(0, 60)}…`);
  }
  console.log(`SSML ok (${paragrafos.length} parágrafos).`);
  process.exit(0);
}

console.log(`Gerando voz "${voz}" no Azure (${paragrafos.length} parágrafos)...`);
await mkdir("cache", { recursive: true });
await mkdir("public", { recursive: true });
const silencio = Buffer.alloc(Math.round(SR * PAUSA_PARAGRAFO) * 2);
const pcms = [];
const captions = [];
let bytes = 0;
for (const [i, par] of paragrafos.entries()) {
  const ssml = paraSsml(par);
  const id = createHash("sha1").update(ssml).digest("hex").slice(0, 12);
  const arqPcm = `cache/azure-${id}.pcm`, arqJson = `cache/azure-${id}.json`;
  let pcm, palavras;
  if (existsSync(arqPcm) && existsSync(arqJson)) {
    pcm = await readFile(arqPcm);
    palavras = JSON.parse(await readFile(arqJson, "utf8"));
  } else {
    ({ pcm, palavras } = await sintetizar(ssml));
    await writeFile(arqPcm, pcm);
    await writeFile(arqJson, JSON.stringify(palavras));
  }
  const deslocMs = (bytes / 2 / SR) * 1000;
  for (const w of palavras) {
    const startMs = Math.round(deslocMs + w.startMs);
    const endMs = Math.round(deslocMs + w.startMs + w.durMs);
    captions.push({
      text: (captions.length ? " " : "") + w.text.trim(),
      startMs, endMs, timestampMs: Math.round((startMs + endMs) / 2), confidence: null,
    });
  }
  pcms.push(pcm); bytes += pcm.length;
  if (i < paragrafos.length - 1) { pcms.push(silencio); bytes += silencio.length; }
  process.stdout.write(`\r      ${i + 1}/${paragrafos.length} parágrafos`);
}
console.log();

const pcm = Buffer.concat(pcms);
const h = Buffer.alloc(44);
h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8);
h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
await writeFile("public/narracao.wav", Buffer.concat([h, pcm]));
await writeFile("public/captions.json", JSON.stringify(captions, null, 2));
const seg = pcm.length / 2 / SR;
console.log(`ok: public/narracao.wav (${Math.floor(seg / 60)}min ${Math.round(seg % 60)}s) e public/captions.json (${captions.length} palavras)`);
console.log("Pronto. Rode: npm run dev (prévia) ou npm run render (MP4)");
