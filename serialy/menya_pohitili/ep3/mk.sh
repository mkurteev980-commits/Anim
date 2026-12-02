python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Меня похитили · Серия 3').replace('const DUR=53.0;','const DUR=47.0;')
r=open('rest.js',encoding='utf-8').read().replace('__LIPX__',open('lip.json').read()).replace('__LIB__',open('lib1.js',encoding='utf-8').read()).replace('__PRE__',open('pre.js',encoding='utf-8').read()).replace('__EXTRA__',open('extra.js',encoding='utf-8').read()).replace('__SUBS__',open('common.js',encoding='utf-8').read())
open('index.html','w',encoding='utf-8').write(h+"\n"+open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()+"\n"+r)
PY
