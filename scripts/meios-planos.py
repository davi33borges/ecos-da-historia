import json,re,sys,unicodedata
cap=json.load(open(sys.argv[1],encoding="utf-8")); src=open(sys.argv[2],encoding="utf-8").read()
n=lambda s:[x for x in re.sub(r"[^a-z0-9 ]"," ",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode()).split() if x]
P=[];[P.append((x,c["startMs"]/1000)) for c in cap for x in n(c["text"])]
def w(f,apos=0):
  a=n(f)
  for i in range(len(P)-len(a)+1):
    if P[i][1]>=apos and all(P[i+k][0]==a[k] for k in range(len(a))): return P[i][1]
ps=re.findall(r'\{ a: "([^"]+)"(?:, apos: w\("([^"]+)"\))?',src)
des=[0 if i==0 else w(a, w(b) if b else 0)-0.12 for i,(a,b) in enumerate(ps)]
fim=cap[-1]["endMs"]/1000+1.2; des.append(fim)
out=[]
for i in range(len(ps)): d=des[i+1]-des[i]; out+= [round(des[i]+d*0.3,1), round(des[i]+d*0.8,1)]
print(" ".join(map(str,out)))
