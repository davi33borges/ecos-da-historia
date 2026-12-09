"""Monta o painel de narração (artifact) com os blocos de cada vídeo.
Uso: python scripts/painel-narracao.py urss:"A queda da União Soviética" [outra-pasta:"Título"] ...
Cada pasta precisa de um blocos.json ({"1": {"style", "text"}, ...}). Saída: painel/narracao.html"""
import io, json, re, sys, os

videos = []
for arg in sys.argv[1:]:
    pasta, _, titulo = arg.partition(":")
    d = json.load(io.open(os.path.join(pasta, "blocos.json"), encoding="utf-8"))
    blocos = []
    for k in sorted(d, key=int):
        txt = d[k]["text"]
        m = re.match(r"(Capítulo [^.]+\. [^<\n]+|Epílogo)\.", txt)
        blocos.append({"n": int(k), "style": d[k]["style"], "text": txt,
                       "cap": m.group(1) if m else None,
                       "palavras": len(re.sub(r"<[^>]+>", "", txt).split())})
    videos.append({"slug": re.sub(r"[^a-z0-9-]", "-", pasta.lower()), "titulo": titulo or pasta, "blocos": blocos})

dados = json.dumps(videos, ensure_ascii=False).replace("<", "\\u003c")
modelo = io.open(os.path.join(os.path.dirname(__file__), "painel-narracao.modelo.html"), encoding="utf-8").read()
os.makedirs("painel", exist_ok=True)
io.open("painel/narracao.html", "w", encoding="utf-8").write(modelo.replace("/*DADOS*/[]", dados))
print("painel/narracao.html:", ", ".join(f"{v['titulo']} ({len(v['blocos'])} blocos)" for v in videos))
