"""Tempos de cada palavra de uma narração, sem depender do VoiceStudio.
Uso:  python scripts/legendas-whisper.py public/narracao.wav public/captions.json [modelo] [dica]
Modelo padrão "small" (roda bem na CPU). "dica" = nomes difíceis, ajuda o Whisper a escrever certo.
Saída no mesmo formato de scripts/juntar-audios.mjs (lido pelo Remotion)."""
import json, sys, time
from faster_whisper import WhisperModel

wav, saida = sys.argv[1], sys.argv[2]
modelo = sys.argv[3] if len(sys.argv) > 3 else "small"
dica = sys.argv[4] if len(sys.argv) > 4 else None
t0 = time.time()
m = WhisperModel(modelo, device="cpu", compute_type="int8")
import wave, numpy as np  # lê o WAV direto (evita o PyAV) e converte para 16 kHz mono
with wave.open(wav) as f:
    sr, ch = f.getframerate(), f.getnchannels()
    x = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float32) / 32768
x = x.reshape(-1, ch).mean(1)
if sr != 16000:
    x = np.interp(np.arange(0, len(x), sr / 16000), np.arange(len(x)), x).astype(np.float32)
segs, info = m.transcribe(x,language="pt", word_timestamps=True, initial_prompt=dica, vad_filter=False)
caps = []
for s in segs:
    for w in s.words:
        a, b = round(w.start * 1000), round(w.end * 1000)
        caps.append({"text": (" " if caps else "") + w.word.strip(), "startMs": a, "endMs": b,
                     "timestampMs": (a + b) // 2, "confidence": round(w.probability, 3)})
    print(f"  {s.end/60:5.1f} min  {s.text.strip()[:70]}", flush=True)
json.dump(caps, open(saida, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(f"ok: {saida} ({len(caps)} palavras, {time.time()-t0:.0f}s)")
