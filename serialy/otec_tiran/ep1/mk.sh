python3 - <<'PY'
import re,json
h=open('part_head.js',encoding='utf-8').read();r=open('part_rest.js',encoding='utf-8').read();hero=open('../hero.js',encoding='utf-8').read()
h=re.sub(r"let LIP_D=\[[^\]]*\];","let LIP_D="+json.dumps(json.load(open('lip.json')))+";",h)
r=r.replace('__LIP2__',open('lip2.json').read());open('index.html','w',encoding='utf-8').write(h+"\n"+hero+"\n"+r)
PY
