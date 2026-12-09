// Gera um trecho no VoiceStudio com um perfil de voz. Uso: node scripts/falar.mjs <perfil> "<texto>" <saida.wav>
import { writeFile } from "node:fs/promises";
import { Agent, setGlobalDispatcher } from "undici";
setGlobalDispatcher(new Agent({ headersTimeout: 0, bodyTimeout: 0 }));
const [voz, texto, saida] = process.argv.slice(2);
const t0 = Date.now();
const r = await fetch(`${process.env.VOICESTUDIO_URL ?? "http://127.0.0.1:3900"}/v1/audio/speech`, { method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ model: process.env.MODELO ?? "omnivoice", input: texto, voice: voz, language: "pt", response_format: "wav", speed: 1.0, seed: 42 }) });
if (!r.ok) throw new Error(`speech ${r.status}: ${await r.text()}`);
await writeFile(saida, Buffer.from(await r.arrayBuffer()));
console.log(`ok ${saida} em ${((Date.now() - t0) / 1000).toFixed(0)} s`);
