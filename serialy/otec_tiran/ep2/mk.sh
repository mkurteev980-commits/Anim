python3 - <<'PY'
h=open('../ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Отец-тиран · Серия 2').replace('const DUR=53.0;','const DUR=39.5;')
r=open('rest.js',encoding='utf-8').read().replace('__LIPX__',open('lip.json').read())
open('index.html','w',encoding='utf-8').write(h+"\n"+open('../hero.js',encoding='utf-8').read()+"\n"+r)
PY
