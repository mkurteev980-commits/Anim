python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Меня похитили · Серия 1').replace('const DUR=53.0;','const DUR=47.0;')
r=open('rest.js',encoding='utf-8').read().replace('__LIPX__',open('lip.json').read()).replace('__COMMON__\n','').replace('__SUBS__',open('common.js',encoding='utf-8').read())
open('index.html','w',encoding='utf-8').write(h+"\n"+open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()+"\n"+r)
PY
