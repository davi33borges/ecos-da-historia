"""Remove um trecho da narração (ex.: frase que a voz de IA inventou) e corrige o captions.json.
Uso: python scripts/cortar-trecho.py public/narracao.wav public/captions.json INICIO FIM
INICIO/FIM em segundos; cada corte é ajustado para o ponto mais silencioso a ±0,25 s.
Guarda o original como narracao-original.wav / captions-original.json (só na primeira vez)."""
import json, os, shutil, sys, wave
import numpy as np

wav, cap, a, b = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
for p in (wav, cap):
    base, ext = os.path.splitext(p)
    orig = f"{base}-original{ext}"
    if not os.path.exists(orig): shutil.copy(p, orig)
with wave.open(wav) as f:
    prm = f.getparams(); x = np.frombuffer(f.readframes(f.getnframes()), np.int16).reshape(-1, prm.nchannels)
sr = prm.framerate
def silencio(t):
    j = int(0.02 * sr); melhor, emin = t, 1e18
    for k in np.arange(t - 0.25, t + 0.25, 0.01):
        i = int(k * sr); e = float((x[i:i + j].astype(np.float64) ** 2).sum())
        if e < emin: emin, melhor = e, k
    return melhor
a, b = silencio(a), silencio(b)
y = np.concatenate([x[: int(a * sr)], x[int(b * sr):]])
with wave.open(wav, "wb") as f:
    f.setparams(prm); f.writeframes(y.astype(np.int16).tobytes())
d = (b - a) * 1000
caps = json.load(open(cap, encoding="utf-8"))
novo = []
for w in caps:
    if w["startMs"] >= a * 1000 and w["endMs"] <= b * 1000 + 50: continue
    if w["startMs"] >= b * 1000 - 300:
        w = {**w, "startMs": round(w["startMs"] - d), "endMs": round(w["endMs"] - d), "timestampMs": round(w["timestampMs"] - d)}
    novo.append(w)
json.dump(novo, open(cap, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(f"cortado {a:.2f}s -> {b:.2f}s ({d/1000:.2f}s); {len(caps) - len(novo)} palavras removidas; duração nova {len(y)/sr:.1f}s")
