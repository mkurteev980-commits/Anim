python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Отец-тиран · Серия 3').replace('const DUR=53.0;','const DUR=50.5;')
r=open('rest.js',encoding='utf-8').read()
for k,f in [('__LIPX__','lip.json'),('__T2__','t2.js'),('__SUBS__','common.js'),('__FX__','fx.js'),('__MV__','mv.js')]:r=r.replace(k,open(f,encoding='utf-8').read())
open('index.html','w',encoding='utf-8').write(h+"\n"+open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()+"\n"+r)
PY
