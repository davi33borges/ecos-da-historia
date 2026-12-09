"""Junta bloco-1.wav, bloco-2.wav... (mesmo formato) com 0,5 s de silêncio. Uso: python scripts/juntar-wav.py pasta saida.wav"""
import sys, wave, glob, re
pasta, saida = sys.argv[1], sys.argv[2]
arqs = sorted(glob.glob(f"{pasta}/bloco-*.wav"), key=lambda p: int(re.search(r"(\d+)\.wav$", p).group(1)))
dados, prm = [], None
for a in arqs:
    with wave.open(a) as f:
        prm = prm or f.getparams(); dados.append(f.readframes(f.getnframes()))
sil = b"\0" * int(prm.framerate * 0.5) * prm.sampwidth * prm.nchannels
with wave.open(saida, "wb") as f:
    f.setparams(prm); f.writeframes(sil.join(dados))
tot = sum(len(d) for d in dados) / (prm.framerate * prm.sampwidth * prm.nchannels)
print(f"ok {saida}: {len(arqs)} blocos, {tot/60:.0f} min {tot%60:.0f} s")
