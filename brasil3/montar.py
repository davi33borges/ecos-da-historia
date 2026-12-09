"""Junta os blocos em public/brasil3/narracao.wav (0,5 s entre blocos) e monta public/brasil3/captions.json
com as palavras do roteiro nos tempos do Whisper. Bloco sem whisper-N.json usa tempos provisórios (pela duração do áudio);
bloco ainda sem áudio usa só a estimativa do texto (para montar as cenas antes da narração ficar pronta).
Uso: python -X utf8 brasil3/montar.py"""
import json, os, subprocess, sys, wave, io
B = "brasil3/audio"
blocos = json.load(io.open("brasil3/blocos.json", encoding="utf-8"))
N = len(blocos)
todos = all(os.path.exists(f"{B}/bloco-{n}.wav") for n in range(1, N + 1))
if todos:
    subprocess.run([sys.executable, "scripts/juntar-wav.py", B, "public/brasil3/narracao.wav"], check=True)
elif os.path.exists("public/brasil3/narracao.wav"):
    os.remove("public/brasil3/narracao.wav")
caps, ofs = [], 0.0
for n in range(1, N + 1):
    wav, tmp = f"{B}/bloco-{n}.wav", f"{B}/cap-{n}.json"
    dur = None
    if os.path.exists(wav):
        with wave.open(wav) as f: dur = f.getnframes() / f.getframerate()
    if dur and os.path.exists(f"{B}/whisper-{n}.json"):
        subprocess.run([sys.executable, "scripts/alinhar-roteiro.py", "brasil3/blocos.json", str(n), f"{B}/whisper-{n}.json", tmp], check=True, capture_output=True)
    else:
        subprocess.run([sys.executable, "scripts/captions-provisorias.py", "brasil3/blocos.json", str(n), tmp], check=True, capture_output=True)
        c = json.load(io.open(tmp, encoding="utf-8")); fim = c[-1]["endMs"] / 1000
        if dur:
            k = (dur - 0.5) / fim
            for w in c: w["startMs"], w["endMs"] = round(w["startMs"] * k), round(w["endMs"] * k)
            io.open(tmp, "w", encoding="utf-8").write(json.dumps(c, ensure_ascii=False))
        else:
            dur = fim + 1.0
        print(f"  bloco {n}: provisório")
    for w in json.load(io.open(tmp, encoding="utf-8")):
        a, b = w["startMs"] + ofs * 1000, w["endMs"] + ofs * 1000
        caps.append({"text": (" " if caps else "") + w["text"].strip(), "startMs": round(a), "endMs": round(b), "timestampMs": round((a + b) / 2), "confidence": 1})
    ofs += dur + 0.5
io.open("public/brasil3/captions.json", "w", encoding="utf-8").write(json.dumps(caps, ensure_ascii=False))
print(f"ok captions: {len(caps)} palavras, {ofs/60:.1f} min")
