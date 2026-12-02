python3 - <<'PY'
h=open('/home/claude/work/tiran/ep1/part_head.js',encoding='utf-8').read().replace('Отец-тиран · Серия 1','Улица · 1989 · Серия 1').replace('const DUR=53.0;','const DUR=56.8;')
r=open('rest.js',encoding='utf-8').read().replace('__LIPX__',open('lip.json').read()).replace('__SUBS__',open('common.js',encoding='utf-8').read())
r=r.replace('__FX__',''.join(open(f,encoding='utf-8').read()+"\n" for f in ['fx.js','mv.js']))
open('index.html','w',encoding='utf-8').write(h+"\n"+open('/home/claude/work/tiran/hero.js',encoding='utf-8').read()+"\n"+r+"""
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>""")
PY
