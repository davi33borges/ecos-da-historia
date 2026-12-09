"""Legenda provisória (sem áudio) a partir do texto do roteiro, ~155 palavras/min.
Uso: python scripts/captions-provisorias.py blocos.json N saida.json"""
import io, json, re, sys
d = json.load(io.open(sys.argv[1], encoding="utf-8"))
txt = re.sub(r"<[^>]+>", " ", d[sys.argv[2]]["text"])
t, out = 0.3, []
for p in txt.split():
    dur = 0.25 + 0.035 * len(p)
    out.append({"text": " " + p, "startMs": round(t * 1000), "endMs": round((t + dur) * 1000), "timestampMs": None, "confidence": 1})
    t += dur + 0.04
    if re.search(r"[.!?…:]$", p): t += 0.45
    elif p.endswith(","): t += 0.2
io.open(sys.argv[3], "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False))
print(sys.argv[3], f"{t:.1f}s")
