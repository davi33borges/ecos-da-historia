"""Acha o fim de cada frase-chave no captions.json e imprime TEMPO:DURAÇÃO para inserir-pausas.py.
Uso: python scripts/pausas-por-frase.py public/captions.json lista.txt   (lista: "trecho final da frase|segundos" por linha)
Linha começando com "<" = pausa ANTES do trecho (use quando o fim da frase anterior sai com tempo errado)."""
import json, re, sys, unicodedata
caps = json.load(open(sys.argv[1], encoding="utf-8"))
norm = lambda s: re.sub(r"[^a-z0-9 ]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
palavras = [norm(w["text"]) .strip() for w in caps]
saida = []
for linha in open(sys.argv[2], encoding="utf-8"):
    if "|" not in linha: continue
    trecho, dur = linha.rsplit("|", 1)
    antes = trecho.strip().startswith("<")
    alvo = norm(trecho.strip().lstrip("<")).split()
    for i in range(len(palavras) - len(alvo) + 1):
        if palavras[i:i + len(alvo)] == alvo:
            if antes: saida.append(f"{caps[i]['startMs'] / 1000 - 0.35:.2f}:{dur.strip()}")
            else: saida.append(f"{caps[i + len(alvo) - 1]['endMs'] / 1000 + 0.12:.2f}:{dur.strip()}")
            break
    else: print("NÃO ACHEI:", trecho, file=sys.stderr)
print(" ".join(saida))
