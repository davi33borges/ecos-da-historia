"""Junta imagens de conferência numa prancha com o tempo em cada quadro.
Uso: python scripts/prancha.py saida.jpg colunas img1.jpg img2.jpg ..."""
import sys, re
from PIL import Image, ImageDraw
saida, cols, imgs = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
ims = [Image.open(p) for p in imgs]
w, h = ims[0].size
lin = (len(ims) + cols - 1) // cols
pr = Image.new("RGB", (cols * w, lin * h), "black")
d = ImageDraw.Draw(pr)
for i, (im, p) in enumerate(zip(ims, imgs)):
    x, y = (i % cols) * w, (i // cols) * h
    pr.paste(im, (x, y))
    m = re.search(r"(\d+\.\d)s", p)
    d.rectangle([x, y, x + 90, y + 28], fill="black"); d.text((x + 6, y + 6), (m.group(1) + "s") if m else p, fill="yellow")
pr.save(saida, quality=80)
print(saida, pr.size)
