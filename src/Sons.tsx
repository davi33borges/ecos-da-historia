import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";

// Efeitos sonoros do vídeo: [segundo em que entra, arquivo, volume, duração máx. em s].
// Os tempos vêm de public/captions.json (momento exato da frase na narração).
// Volume baixo para ficar por baixo da voz. Arquivos gerados por scripts/gerar-sfx.mjs.
export type Efeito = { em: number; som: string; vol: number; dur?: number };

export const EFEITOS_ROMA: Efeito[] = [
  { em: 0.0, som: "vento", vol: 0.35, dur: 8 },          // abertura
  { em: 8.0, som: "riser", vol: 0.25 },                    // sobe até "desabou"
  { em: 10.6, som: "impacto", vol: 0.55 },                 // "desabou"
  { em: 55.6, som: "impacto", vol: 0.3 },                  // "assombrar Roma"
  { em: 56.6, som: "whoosh", vol: 0.3 },                   // → Aníbal
  { em: 57.2, som: "tambores", vol: 0.3 },                 // "Ano 218 a.C."
  { em: 83.4, som: "tambores", vol: 0.28 },                // Canas
  { em: 98.3, som: "impacto", vol: 0.35 },                 // "Roma, não."
  { em: 112.8, som: "whoosh", vol: 0.28 },                 // → Espártaco
  { em: 122.4, som: "tambores", vol: 0.22 },               // gladiador
  { em: 145.0, som: "impacto", vol: 0.35 },                // crucificados
  { em: 151.3, som: "whoosh", vol: 0.28 },                 // → César
  { em: 175.0, som: "riser", vol: 0.22 },                  // sobe até…
  { em: 178.1, som: "impacto", vol: 0.45 },                // "a sorte está lançada"
  { em: 186.6, som: "vento", vol: 0.2, dur: 7 },           // Idos de Março
  { em: 194.4, som: "impacto", vol: 0.5 },                 // "23 facadas"
  { em: 222.2, som: "whoosh", vol: 0.28 },                 // → Augusto
  { em: 254.6, som: "tambores", vol: 0.28 },               // Teutoburgo
  { em: 265.6, som: "impacto", vol: 0.4 },                 // "devolve minhas legiões!"
  { em: 268.2, som: "whoosh", vol: 0.28 },                 // → Calígula
  { em: 294.3, som: "fogo", vol: 0.35, dur: 7 },           // Roma pega fogo
  { em: 319.0, som: "estrondo", vol: 0.5 },                // Vesúvio
  { em: 342.4, som: "impacto", vol: 0.3 },                 // "começa a descida"
  { em: 345.0, som: "whoosh", vol: 0.28 },                 // → crise do século III
  { em: 367.0, som: "tambores", vol: 0.28 },               // visigodos
  { em: 373.5, som: "impacto", vol: 0.4 },                 // 476
  { em: 394.6, som: "vento", vol: 0.25, dur: 8 },          // "não houve batalha final"
  { em: 413.8, som: "whoosh", vol: 0.25 },                 // "Então, Roma caiu?"
  { em: 439.5, som: "riser", vol: 0.25 },                  // sobe até…
  { em: 442.6, som: "impacto", vol: 0.45 },                // "vive dentro dela"
];

export const Sons: React.FC<{ efeitos: Efeito[] }> = ({ efeitos }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {efeitos.map((e, i) => {
        const dur = e.dur ? Math.round(e.dur * fps) : undefined;
        return (
          <Sequence key={i} from={Math.round(e.em * fps)} durationInFrames={dur} layout="none">
            <Audio
              src={staticFile(`sons/sfx-${e.som}.wav`)}
              volume={(f) =>
                dur ? e.vol * interpolate(f, [0, dur - fps, dur], [1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : e.vol
              }
            />
          </Sequence>
        );
      })}
    </>
  );
};

// ---------------- trilha de fundo com "ducking" (baixa sob a voz, sobe nas pausas) ----------------
// Preferência do usuário: nada de ruído de "vento" nos silêncios; uma trilha musical contínua.
// Gere com: node scripts/gerar-trilha.mjs public/trilhas/<humor>.wav <epico|tenso|reflexivo>
export type Palavra = { startMs: number; endMs: number };
export const Trilha: React.FC<{ src: string; captions: Palavra[]; fala?: number; pausa?: number; entrada?: number; total?: number }> = ({ src, captions, fala = 0.1, pausa = 0.32, entrada = 2, total }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const fim = total ?? durationInFrames / fps;
  // para cada frame: 1 se há voz por perto (com folga), 0 se é pausa; depois suaviza
  const alvo = new Float32Array(durationInFrames);
  for (const w of captions) {
    const a = Math.max(0, Math.floor((w.startMs / 1000 - 0.25) * fps)), b = Math.min(durationInFrames - 1, Math.ceil((w.endMs / 1000 + 0.45) * fps));
    for (let f = a; f <= b; f++) alvo[f] = 1;
  }
  const suave = new Float32Array(durationInFrames);
  let v = 1;
  for (let f = 0; f < durationInFrames; f++) { v += (alvo[f] - v) * (alvo[f] > v ? 0.35 : 0.06); suave[f] = v; }
  return (
    <Audio
      src={staticFile(src)}
      loop
      volume={(f) => {
        const k = suave[Math.min(durationInFrames - 1, f)] ?? 1;
        const fade = interpolate(f / fps, [0, entrada, fim - 3, fim], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (pausa + (fala - pausa) * k) * fade;
      }}
    />
  );
};
