"""Insere silêncios na narração (para momentos só de animação) e corrige o captions.json.
Uso: python scripts/inserir-pausas.py public/narracao.wav public/captions.json 31.2:3 120.5:4 ...
Cada item é TEMPO:DURAÇÃO (s, no áudio ORIGINAL). O corte vai para o ponto mais silencioso
entre TEMPO-0,3 e TEMPO+0,6. Guarda o original como *-sem-pausas.* (só na primeira vez)."""
import json, os, shutil, sys, wave
import numpy as np

wav, cap, itens = sys.argv[1], sys.argv[2], sys.argv[3:]
for p in (wav, cap):
    b, e = os.path.splitext(p)
    if not os.path.exists(f"{b}-sem-pausas{e}"): shutil.copy(p, f"{b}-sem-pausas{e}")
    else: shutil.copy(f"{b}-sem-pausas{e}", p)  # sempre parte do original: pode rodar de novo com outra lista
with wave.open(wav) as f:
    prm = f.getparams(); x = np.frombuffer(f.readframes(f.getnframes()), np.int16).reshape(-1, prm.nchannels)
sr = prm.framerate
def silencio(t):
    j = int(0.03 * sr); melhor, emin = t, 1e30
    for k in np.arange(max(0, t - 0.3), t + 0.6, 0.01):
        i = int(k * sr); e = float((x[i:i + j].astype(np.float64) ** 2).sum())
        if e < emin: emin, melhor = e, k
    return melhor
pausas = sorted((silencio(float(a)), float(b)) for a, b in (i.split(":") for i in itens))
partes, ini = [], 0
for t, d in pausas:
    i = int(t * sr); partes += [x[ini:i], np.zeros((int(d * sr), prm.nchannels), np.int16)]; ini = i
partes.append(x[ini:])
y = np.concatenate(partes)
with wave.open(wav, "wb") as f:
    f.setparams(prm); f.writeframes(y.tobytes())
caps = json.load(open(cap, encoding="utf-8"))
for w in caps:
    d = sum(dd for t, dd in pausas if w["startMs"] >= t * 1000 - 20) * 1000
    for k in ("startMs", "endMs", "timestampMs"): w[k] = round(w[k] + d)
json.dump(caps, open(cap, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(f"{len(pausas)} pausas, +{sum(d for _, d in pausas):.1f}s; duração nova {len(y)/sr/60:.0f} min {len(y)/sr%60:.0f} s")
for t, d in pausas: print(f"  pausa de {d:.1f}s em {t:.2f}s (original)")
