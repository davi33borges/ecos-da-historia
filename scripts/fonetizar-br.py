"""Reescreve um texto em português do jeito que se fala no Brasil, para vozes de IA que leem ao pé da letra.
Uso: python scripts/fonetizar-br.py "texto" [--tchi]
  sem --tchi: só vogais (de -> di, doze -> dozi, porto -> portu)
  com --tchi: também "te/de" finais -> "tchi/dji" (noite -> noitchi)"""
import re, sys

PALAVRAS = {  # palavras curtas e números com pronúncia própria
    "de": "di", "e": "i", "o": "u", "os": "us", "do": "du", "dos": "dus", "no": "nu", "nos": "nus",
    "que": "qui", "se": "si", "me": "mi", "te": "ti", "lhe": "lhi", "como": "comu", "sobre": "sobri",
    "novecentos": "novicentus", "setecentos": "seticentus", "seiscentos": "seiscentus", "oitocentos": "oitucentus",
    "dezenove": "dezinovi", "dezessete": "dezessetchi", "onze": "onzi", "doze": "dozi", "treze": "trezi",
    "quatorze": "catorzi", "catorze": "catorzi", "quinze": "quinzi", "vinte": "vintchi", "nove": "novi", "sete": "setchi",
}
TCHI = {"vintchi", "setchi", "dezessetchi"}


def palavra(w: str, tchi: bool) -> str:
    base = w.lower()
    if base in PALAVRAS:
        r = PALAVRAS[base]
        if not tchi and r in TCHI: r = r.replace("tchi", "ti")
        if tchi and r == "di": r = "dji"
    elif len(base) > 2 and not re.search(r"[áéíóúâêôãõà]", base) and re.search(r"[aeiou]", base[:-1]):
        r = base
        r = re.sub(r"es$", "is", r)
        r = re.sub(r"(?<=[^aeiou])e$", "i", r)
        r = re.sub(r"os$", "us", r)
        r = re.sub(r"(?<=[^aeiou])o$", "u", r)
        if tchi:
            r = re.sub(r"ti(s?)$", r"tchi\1", r)
            r = re.sub(r"(?<=[aeiouãõnr])di(s?)$", r"dji\1", r)
    else:
        r = base
    return r[0].upper() + r[1:] if w[:1].isupper() else r


def fonetizar(texto: str, tchi: bool = False) -> str:
    return re.sub(r"[A-Za-zÀ-ÿ]+", lambda m: palavra(m.group(0), tchi), texto)


if __name__ == "__main__":
    print(fonetizar(sys.argv[1], "--tchi" in sys.argv))
