python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Сын бандита · Серия 3').replace('const DUR=53.0;','const DUR=48.5;')
r=open('rest.js',encoding='utf-8').read()
for k,f in [('__LIPX__','lip.json'),('__B1__','b1.js'),('__B2__','b2.js'),('__FX__','fx.js'),('__MV__','mv.js')]:r=r.replace(k,open(f,encoding='utf-8').read())
open('index.html','w',encoding='utf-8').write(h+"\n"+open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()+"\n"+r)
PY
