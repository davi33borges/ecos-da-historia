import json,re,unicodedata,sys
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if not unicodedata.combining(c))
    return [x for x in re.sub(r'[^a-z0-9 ]',' ',s).split() if x]
cap=json.load(open('public/titanic/captions.json',encoding='utf-8'))
P=[]
for c in cap:
    for x in norm(c['text']): P.append((x,c['startMs']/1000))
def w(f,apos=0):
    a=norm(f)
    for i in range(len(P)-len(a)+1):
        if P[i][1]>=apos and all(P[i+k][0]==a[k] for k in range(len(a))): return P[i][1]
    return None
src=open('src/titanic/Titanic.tsx',encoding='utf-8').read()
items=re.findall(r'\{ a: ("[^"]*"|[\d.]+), el: (\w+)\.(\w+)([^}]*)\}',src)
de=[]
for a,_,nome,resto in items:
    m=re.search(r'antes: ([\d.]+)',resto); an=float(m.group(1)) if m else 0
    t=float(a) if not a.startswith('"') else (w(a.strip('"')) or -1)-0.25-an
    de.append((max(0,t),nome))
tot=cap[-1]['endMs']/1000
k=float(sys.argv[1]) if len(sys.argv)>1 else 0.6
out=[]
for i,(t,n) in enumerate(de):
    fim=de[i+1][0] if i+1<len(de) else tot
    print(f"{n:22s} {t:7.1f} dur {fim-t:5.1f}", file=sys.stderr)
    out.append(f"{t+(fim-t)*k:.2f}")
print(' '.join(out))
