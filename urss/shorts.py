# Define os 6 Shorts (trecho por frase inicial/final), corta os clipes e grava public/urss/shorts/shorts.json
import json, subprocess, sys
C = json.load(open('public/urss/captions.json', encoding='utf8'))
SHORTS = [
  ("muro", "O Muro de Berlim caiu por um ERRO", "E então chega a noite de nove", "Por um erro numa entrevista coletiva."),
  ("chernobyl", "Chernobyl: o mundo descobriu pela SUÉCIA", "Em Moscou, a primeira reação é o silêncio.", "E que, com a mentira, nada ia mudar."),
  ("rust", "Um garoto de 18 anos pousou na Praça Vermelha", "Em vinte e oito de maio de mil novecentos e oitenta e sete, um jovem", "e dezenas de generais que eram contra as reformas."),
  ("ceausescu", "O ditador vaiado AO VIVO", "Em vinte e um de dezembro, ele convoca", "Eles são fuzilados no mesmo dia."),
  ("cisnes", "O golpe que passou balé na TV", "Na manhã seguinte, dezenove de agosto", "A foto de Yeltsin em cima do tanque roda o mundo."),
  ("cabana", "3 homens numa cabana acabaram com a URSS", "Sete dias depois, em oito de dezembro", "Gorbachev é um presidente sem país."),
]
txt = [w['text'] for w in C]
def acha(frase, de=0):
    ws = frase.split()
    for i in range(de, len(C)):
        if all(i+k < len(C) and txt[i+k].strip('.,!?:;…').lower() == ws[k].strip('.,!?:;…').lower() for k in range(len(ws))):
            return i, i + len(ws) - 1
    sys.exit('nao achei: ' + frase)
out = []
for nome, titulo, ini, fim in SHORTS:
    a, _ = acha(ini); _, b = acha(fim, a)
    s = max(0, C[a]['startMs'] - 200); e = C[b]['endMs'] + 700
    caps = [dict(w, startMs=w['startMs']-s, endMs=w['endMs']-s, timestampMs=w['timestampMs']-s) for w in C[a:b+1]]
    subprocess.run(['npx','remotion','ffmpeg','-y','-v','error','-ss',str(s/1000),'-i',sys.argv[1],'-t',str((e-s)/1000),'-c:v','libx264','-crf','16','-preset','fast','-c:a','aac','-b:a','256k',f'public/urss/shorts/{nome}.mp4'], check=True, shell=True)
    out.append(dict(nome=nome, titulo=titulo, durMs=e-s, captions=caps))
    print(nome, round((e-s)/1000,1), 's')
json.dump(out, open('public/urss/shorts/shorts.json','w',encoding='utf8'), ensure_ascii=False)
