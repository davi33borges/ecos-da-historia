"""Lista o início de cada plano do ROTEIRO (src/urss/URSS.tsx) e sugere tempos de conferência.
Uso: python urss/tempos.py [inicio_plano] [fim_plano]  -> imprime 'plano  inicio  meio'"""
import json, re, sys, unicodedata

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return [w for w in re.sub(r"[^a-z0-9 ]", " ", s).split() if w]

cap = json.load(open("public/urss/captions.json", encoding="utf-8"))
PAL = []
for c in cap:
    ws = norm(c["text"])
    for i, w in enumerate(ws):
        PAL.append((w, (c["startMs"] + (c["endMs"] - c["startMs"]) * i / len(ws)) / 1000))

def acha(frase, apos=0.0):
    alvo = norm(frase)
    for i in range(len(PAL) - len(alvo) + 1):
        if PAL[i][1] < apos: continue
        if all(PAL[i + k][0] == alvo[k] for k in range(len(alvo))): return PAL[i][1]
    return None

src = open("src/urss/URSS.tsx", encoding="utf-8").read()
itens = re.findall(r'\{ a: ("[^"]+"|\d+), el: (\w+)\.(\w+)([^}]*)\}', src)
planos = []
for a, mod, nome, resto in itens:
    antes = float(re.search(r"antes: ([\d.]+)", resto).group(1)) if "antes" in resto else 0
    t = 0.0 if a.isdigit() else acha(a.strip('"'))
    planos.append((nome, None if t is None else max(0, t - 0.25 - antes)))
fim = PAL[-1][1] + 1
i0 = int(sys.argv[1]) if len(sys.argv) > 1 else 0
i1 = int(sys.argv[2]) if len(sys.argv) > 2 else len(planos)
for i, (nome, t) in enumerate(planos[i0:i1], i0):
    prox = next((p[1] for p in planos[i + 1:] if p[1] is not None), fim)
    print(f"{i:3d} {nome:16s} {'FALTA' if t is None else f'{t:7.1f}'} {'' if t is None else f'{(t + prox) / 2:7.1f}'}")
