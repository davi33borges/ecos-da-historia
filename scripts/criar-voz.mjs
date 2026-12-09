// Cria um perfil de voz fixo no VoiceStudio a partir de um design (sem clonar ninguém).
// Uso: node scripts/criar-voz.mjs "Narrador História" "male, middle-aged, low pitch" 42
import { writeFile, mkdir } from "node:fs/promises";

const API = process.env.VOICESTUDIO_URL ?? "http://127.0.0.1:3900";
const nome = process.argv[2] ?? "Narrador História";
const instruct = process.argv[3] ?? "male, middle-aged, low pitch";
const seed = process.argv[4] ?? "42";
const amostra =
  "Há dois mil anos, uma cidade às margens de um rio começou a mudar o mundo. Esta é a história de Roma.";

// 1) Gera a amostra com a voz desenhada
const f = new FormData();
f.append("text", amostra);
f.append("language", "pt");
f.append("instruct", instruct);
f.append("seed", seed);
console.log(`[1/2] Gerando amostra da voz (${instruct})...`);
const r = await fetch(`${API}/generate`, { method: "POST", body: f });
if (!r.ok) throw new Error(`generate ${r.status}: ${await r.text()}`);
const ct = r.headers.get("content-type") ?? "";
let wav;
if (ct.includes("audio")) {
  wav = Buffer.from(await r.arrayBuffer());
} else {
  const j = await r.json();
  console.log("      resposta:", JSON.stringify(j).slice(0, 300));
  const id = j.audio_id ?? j.id;
  const a = await fetch(`${API}/audio/${id}.wav`).then((x) => (x.ok ? x : fetch(`${API}/audio/${id}.mp3`)));
  wav = Buffer.from(await a.arrayBuffer());
}
await mkdir("voz", { recursive: true });
await writeFile("voz/amostra-narrador.wav", wav);
console.log(`      ok: voz/amostra-narrador.wav (${(wav.length / 1024).toFixed(0)} KB)`);

// 2) Salva como perfil
const p = new FormData();
p.append("name", nome);
p.append("ref_audio", new Blob([wav], { type: "audio/wav" }), "amostra-narrador.wav");
p.append("ref_text", amostra);
p.append("instruct", instruct);
p.append("language", "pt");
p.append("seed", seed);
const pr = await fetch(`${API}/profiles`, { method: "POST", body: p });
const txt = await pr.text();
if (!pr.ok) throw new Error(`profiles ${pr.status}: ${txt}`);
console.log(`[2/2] Perfil criado: ${txt.slice(0, 300)}`);
