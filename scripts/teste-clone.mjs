// Teste de voz clonada no VoiceStudio: cria um perfil a partir de voz/ref-charon.wav e gera um parágrafo.
import { readFile, writeFile } from "node:fs/promises";
import { Agent, setGlobalDispatcher } from "undici";
setGlobalDispatcher(new Agent({ headersTimeout: 0, bodyTimeout: 0 }));
const API = process.env.VOICESTUDIO_URL ?? "http://127.0.0.1:3900";
const REF_TEXT = "Os dois primeiros crescem lado a lado, debaixo de um pórtico de aço tão alto que vira a atração da cidade. O casco do Titanic leva mais de três milhões de rebites, muitos martelados à mão. Pelo menos oito operários morrem durante a construção.";
const TESTE = "Dez de abril de mil novecentos e doze. Porto de Southampton, na Inglaterra. Ao meio-dia, o Titanic solta as amarras para a sua primeira viagem, rumo a Nova York. Na saída do porto, a água deslocada pelo casco gigante puxa um navio menor, o New York, que arrebenta as cordas e passa a poucos metros do Titanic. A batida é evitada por pouco.";
const wav = await readFile("voz/ref-charon.wav");
const p = new FormData();
p.append("name", "Narrador BR (teste)");
p.append("ref_audio", new Blob([wav], { type: "audio/wav" }), "ref-charon.wav");
p.append("ref_text", REF_TEXT);
p.append("language", "pt");
const pr = await fetch(`${API}/profiles`, { method: "POST", body: p });
const txt = await pr.text();
if (!pr.ok) throw new Error(`profiles ${pr.status}: ${txt}`);
const perfil = JSON.parse(txt);
const id = perfil.id ?? perfil.profile_id ?? perfil.name;
console.log("perfil:", txt.slice(0, 200));
const t0 = Date.now();
const r = await fetch(`${API}/v1/audio/speech`, { method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ model: "omnivoice", input: TESTE, voice: id, language: "pt", response_format: "wav", speed: 1.0, seed: 42 }) });
if (!r.ok) throw new Error(`speech ${r.status}: ${await r.text()}`);
await writeFile("voz/teste-clone.wav", Buffer.from(await r.arrayBuffer()));
console.log(`ok voz/teste-clone.wav em ${((Date.now() - t0) / 1000).toFixed(0)} s`);
