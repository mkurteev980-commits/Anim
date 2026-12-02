python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Демо движений').replace('const DUR=53.0;','const DUR=10.0;')
r=open('head.js',encoding='utf-8').read().replace('__LIPX__','{}').replace('__SUBS__',open('common.js',encoding='utf-8').read())
r=r.replace('__PLUS__','').replace('__FX__',''.join(open(f,encoding='utf-8').read()+"\n" for f in ['fx.js','mv.js']))
r=r+"\n"+open('../plus_bg.js',encoding='utf-8').read()+"\n"+open('scene.js',encoding='utf-8').read()
open('index.html','w',encoding='utf-8').write(h+"\n"+open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()+"\n"+r)
PY
