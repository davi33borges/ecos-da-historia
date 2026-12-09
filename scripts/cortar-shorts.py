# Corta Shorts de vídeos longos prontos. Uso: python scripts/cortar-shorts.py config.json
# config: [{"id","video","captions","tag","titulo","ini","fim","fix":{errado:certo}}]
import json, subprocess, sys, re, os
cfg = json.load(open(sys.argv[1], encoding='utf8'))
os.makedirs('public/shorts', exist_ok=True)
norm = lambda s: re.sub(r'[^\wà-ú]', '', s.lower())
cache = {}
for s in cfg:
    C = cache.setdefault(s['captions'], [w for w in json.load(open(s['captions'], encoding='utf8')) if w['text'].strip()])
    tx = [norm(w['text']) for w in C]
    def acha(fr, de=0):
        ws = [norm(x) for x in fr.split() if norm(x)]
        for i in range(de, len(C) - len(ws) + 1):
            if tx[i:i+len(ws)] == ws: return i, i + len(ws) - 1
        sys.exit(f"{s['id']}: nao achei '{fr}'")
    a, _ = acha(s['ini']); _, b = acha(s['fim'], a)
    ini = max(0, C[a]['startMs'] - 200); fim = C[b]['endMs'] + 700
    caps = [dict(text=w['text'].strip(), startMs=w['startMs']-ini, endMs=w['endMs']-ini, timestampMs=w.get('timestampMs', w['startMs'])-ini, confidence=1) for w in C[a:b+1]]
    for k, v in s.get('fix', {}).items():  # troca de frase inteira (uma ou mais palavras)
        ks = k.split(); i = 0
        while i <= len(caps) - len(ks):
            if [c['text'] for c in caps[i:i+len(ks)]] == ks:
                caps[i]['text'] = v; caps[i]['endMs'] = caps[i+len(ks)-1]['endMs']; del caps[i+1:i+len(ks)]
            i += 1
    j = 1
    while j < len(caps):  # junta "condecorá -lo", "anti -aéreo"
        if caps[j]['text'].startswith('-'): caps[j-1]['text'] += caps[j]['text']; caps[j-1]['endMs'] = caps[j]['endMs']; del caps[j]
        else: j += 1
    if not os.path.exists(f"public/shorts/{s['id']}.mp4") or s.get('recortar'):
        subprocess.run(f'npx remotion ffmpeg -y -v error -ss {ini/1000} -i "{s["video"]}" -t {(fim-ini)/1000} -c:v libx264 -crf 16 -preset fast -c:a aac -b:a 256k public/shorts/{s["id"]}.mp4', check=True, shell=True)
    json.dump(dict(nome=s['id'], src=f"shorts/{s['id']}.mp4", titulo=s['titulo'], tag=s['tag'], durMs=fim-ini, captions=caps), open(f"public/shorts/{s['id']}.json", 'w', encoding='utf8'), ensure_ascii=False)
    print(f"\n## {s['id']} {round((fim-ini)/1000)}s\n" + ' '.join(c['text'] for c in caps))
