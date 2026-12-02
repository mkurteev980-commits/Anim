python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read()
h=h.replace('Отец-тиран · Серия 1','Сын бандита · Серия 1').replace('const DUR=53.0;','const DUR=52.0;')
r=open('rest.js',encoding='utf-8').read().replace('__LIPS__',open('lips.json').read())
hero=open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()
open('index.html','w',encoding='utf-8').write(h+"\n"+hero+"\n"+r)
PY
