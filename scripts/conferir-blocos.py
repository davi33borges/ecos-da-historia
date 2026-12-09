"""Descobre qual bloco do roteiro cada áudio contém e aponta trechos faltando, sobrando ou duplicados.
Uso: python scripts/conferir-blocos.py pasta/blocos.json pasta/audio-gemini/arquivo*.json"""
import json, re, sys, difflib, unicodedata

def norm(t):
    t = unicodedata.normalize("NFD", re.sub(r"<[^>]+>", " ", t).lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-z0-9]+", t)

blocos = json.load(open(sys.argv[1], encoding="utf-8"))
ref = {k: norm(v["text"]) for k, v in blocos.items()}
achados = {}
for arq in sys.argv[2:]:
    ouv = norm(" ".join(w["text"] for w in json.load(open(arq, encoding="utf-8"))))
    nota = {k: difflib.SequenceMatcher(None, r, ouv, autojunk=False).ratio() for k, r in ref.items()}
    k = max(nota, key=nota.get)
    achados.setdefault(k, []).append(arq)
    sm = difflib.SequenceMatcher(None, ref[k], ouv, autojunk=False)
    falta, sobra = [], []
    for op, a1, a2, b1, b2 in sm.get_opcodes():
        if op in ("delete", "replace") and a2 - a1 >= 4: falta.append(" ".join(ref[k][a1:a2]))
        if op in ("insert", "replace") and b2 - b1 >= 4: sobra.append(" ".join(ouv[b1:b2]))
    print(f"\n{arq} -> BLOCO {k}  (semelhança {nota[k]:.0%}; roteiro {len(ref[k])} palavras, áudio {len(ouv)})")
    for f in falta: print("   FALTOU:", f[:160])
    for s in sobra: print("   SOBROU:", s[:160])
print("\nResumo:")
for k in ref:
    print(f"  bloco {k}: {', '.join(achados.get(k, [])) or 'FALTANDO'}" + ("   <- DUPLICADO" if len(achados.get(k, [])) > 1 else ""))
