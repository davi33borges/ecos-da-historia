"""Usa os tempos do Whisper com as palavras exatas do roteiro (grafia certa nas legendas e nas âncoras).
Uso: python scripts/alinhar-roteiro.py blocos.json N whisper.json captions.json
Mostra trechos que a voz falou e não estão no roteiro (e vice-versa)."""
import io, json, re, sys, unicodedata, difflib
d = json.load(io.open(sys.argv[1], encoding="utf-8"))
rot = re.sub(r"<[^>]+>", " ", d[sys.argv[2]]["text"]).split()
wh = json.load(io.open(sys.argv[3], encoding="utf-8"))
def n(s): return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
A, B = [n(x) for x in rot], [n(c["text"]) for c in wh]
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
tempo = [None] * len(rot)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1): tempo[i1 + k] = (wh[j1 + k]["startMs"], wh[j1 + k]["endMs"])
    elif tag == "replace" and i2 - i1 == j2 - j1:
        for k in range(i2 - i1): tempo[i1 + k] = (wh[j1 + k]["startMs"], wh[j1 + k]["endMs"])
    else:
        if j2 > j1: print(f"  [{tag}] voz: {' '.join(c['text'].strip() for c in wh[j1:j2])!r}  roteiro: {' '.join(rot[i1:i2])!r}")
        elif i2 > i1: print(f"  [{tag}] roteiro sem voz: {' '.join(rot[i1:i2])!r}")
        if j2 > j1 and i2 > i1:
            a, b = wh[j1]["startMs"], wh[j2 - 1]["endMs"]; m = i2 - i1
            for k in range(m): tempo[i1 + k] = (round(a + (b - a) * k / m), round(a + (b - a) * (k + 1) / m))
# preenche buracos interpolando
for i in range(len(tempo)):
    if tempo[i] is None:
        p = next((tempo[k][1] for k in range(i - 1, -1, -1) if tempo[k]), 0)
        q = next((tempo[k][0] for k in range(i + 1, len(tempo)) if tempo[k]), p + 400)
        tempo[i] = (p, max(p + 1, q))
out = [{"text": (" " if i else "") + w, "startMs": a, "endMs": b, "timestampMs": (a + b) // 2, "confidence": 1} for i, (w, (a, b)) in enumerate(zip(rot, tempo))]
io.open(sys.argv[4], "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False))
print(f"ok {sys.argv[4]}: {len(out)} palavras, fim {out[-1]['endMs']/1000:.1f}s; iguais {sum(1 for t in sm.get_opcodes() if t[0]=='equal')} blocos")
