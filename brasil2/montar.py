"""Junta os 14 blocos em public/brasil2/narracao.wav (0,5 s entre blocos) e monta public/brasil2/captions.json
com as palavras do roteiro nos tempos do Whisper. Bloco sem whisper-N.json usa tempos provisórios (pela duração do áudio).
Uso: python -X utf8 brasil2/montar.py"""
import json, os, re, subprocess, sys, wave, io
B = "brasil2/audio"
blocos = json.load(io.open("brasil2/blocos.json", encoding="utf-8"))
subprocess.run([sys.executable, "scripts/juntar-wav.py", B, "public/brasil2/narracao.wav"], check=True)
caps, ofs = [], 0.0
for n in range(1, 15):
    with wave.open(f"{B}/bloco-{n}.wav") as f: dur = f.getnframes() / f.getframerate()
    tmp = f"{B}/cap-{n}.json"
    if os.path.exists(f"{B}/whisper-{n}.json"):
        subprocess.run([sys.executable, "scripts/alinhar-roteiro.py", "brasil2/blocos.json", str(n), f"{B}/whisper-{n}.json", tmp], check=True, capture_output=True)
    else:
        subprocess.run([sys.executable, "scripts/captions-provisorias.py", "brasil2/blocos.json", str(n), tmp], check=True, capture_output=True)
        c = json.load(io.open(tmp, encoding="utf-8")); fim = c[-1]["endMs"] / 1000; k = (dur - 0.5) / fim
        for w in c: w["startMs"], w["endMs"] = round(w["startMs"] * k), round(w["endMs"] * k)
        io.open(tmp, "w", encoding="utf-8").write(json.dumps(c, ensure_ascii=False)); print(f"  bloco {n}: provisório")
    for w in json.load(io.open(tmp, encoding="utf-8")):
        a, b = w["startMs"] + ofs * 1000, w["endMs"] + ofs * 1000
        caps.append({"text": (" " if caps else "") + w["text"].strip(), "startMs": round(a), "endMs": round(b), "timestampMs": round((a + b) / 2), "confidence": 1})
    ofs += dur + 0.5
io.open("public/brasil2/captions.json", "w", encoding="utf-8").write(json.dumps(caps, ensure_ascii=False))
print(f"ok captions: {len(caps)} palavras, {ofs/60:.1f} min")
