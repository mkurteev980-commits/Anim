python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Няня · Серия 1').replace('const DUR=53.0;','const DUR=57.5;')
r=open('rest.js',encoding='utf-8').read().replace('__LIPX__',open('lip.json').read()).replace('__SUBS__',open('common.js',encoding='utf-8').read())
r=r.replace('__FX__',''.join(open(f,encoding='utf-8').read()+"\n" for f in ['fx.js','mv.js']))
r=r.replace('__PLUS__','').replace('const SC=[',open('../plus_bg.js',encoding='utf-8').read()+'\nconst SC=[',1)
open('index.html','w',encoding='utf-8').write(h+"\n"+open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()+"\n"+r)
PY
