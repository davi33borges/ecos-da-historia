import json,sys
d=json.load(open(sys.argv[1],encoding='utf-8'))
t=''.join(w['text'] if w['text'].startswith(' ') else ' '+w['text'] for w in d)
a=int(sys.argv[2]) if len(sys.argv)>2 else 0
print(t[a:a+int(sys.argv[3]) if len(sys.argv)>3 else None])
