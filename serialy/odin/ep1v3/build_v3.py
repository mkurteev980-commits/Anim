# «Один дома» · серия 1 · v3 (стиль референса). Звук и тайминги — из ../ep1 (tl_o1.py, zvuk_o1.py).
# python3 build_v3.py [--nosound]  → odin_seriya1_v3.html
import json,base64,sys,re
E='../ep1/'
P=json.load(open(E+'place.json'));DUR=P['DUR']
hits=json.dumps(P['hits'])
W=[[7.3,'БУМ!',400,560,-0.08],[8.3,'БУМ!',680,820,0.07],[9.9,'ТУК-ТУК',540,420,-0.05],[28.0,'ДЁРГ-ДЁРГ',540,480,0.04],[35.3,'СКРЕЖЕТ',540,520,-0.05],
   [39.0,'БУМ!',540,470,-0.06],[40.8,'ТРЕСК',400,640,0.06],[41.7,'БУМ!',640,1180,-0.05],[47.1,'ЩЁЛК',380,560,-0.06],[48.05,'БАХ!',540,470,0.05],
   [59.7,'ДЗЫНЬ',380,560,-0.06],[63.4,'ДЗЫНЬ',700,1180,0.05],[65.6,'ХРУСТ',540,470,-0.05]]
lines=open(E+'lines.js',encoding='utf-8').read()
js=('const DUR=%s;\nlet LIPX=%s;\n'%(DUR,open(E+'lip.json').read())+lines+'\nconst HITS=%s;\nconst WORDS=%s;\n'%(hits,json.dumps(W,ensure_ascii=False))
    +open('lib3.js',encoding='utf-8').read()+'\n'+open('base.js',encoding='utf-8').read()+'\n'+open('shots.js',encoding='utf-8').read())
snd='' if '--nosound' in sys.argv else 'data:audio/mpeg;base64,'+base64.b64encode(open(E+'mix.mp3','rb').read()).decode()
html='''<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Один дома · Часть 1</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Caveat:wght@700&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:#111;height:100%}body{display:flex;align-items:center;justify-content:center}#play{white-space:nowrap;position:fixed;left:50%;bottom:24px;transform:translateX(-50%);font:800 18px Montserrat,sans-serif;padding:12px 28px;border:0;border-radius:30px;background:#F23B2E;color:#fff;cursor:pointer;z-index:2}canvas{height:100vh;width:auto;max-width:100vw;aspect-ratio:9/16;display:block}</style></head><body>
<canvas id="stage" width="1080" height="1920"></canvas><button id="play">▶ Смотреть со звуком</button><audio id="snd" src="SND"></audio>
<script>
const cv=document.getElementById('stage');let ctx=cv.getContext('2d');const W=1080,H=1920;let T=1.2,playing=false;const Q=new URLSearchParams(location.search);
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const lerp=(a,b,k)=>a+(b-a)*k;
JS
const SND=document.getElementById('snd'),BTN=document.getElementById('play');
BTN.onclick=()=>{SND.currentTime=0;SND.play();playing=true;BTN.style.display='none';};
SND.onended=()=>{playing=false;T=1.2;BTN.style.display='block';BTN.textContent='↻ Смотреть ещё раз';};
if(Q.get('ui')==='0')BTN.style.display='none';if(Q.has('t')){T=parseFloat(Q.get('t'));}
function loop(){if(playing)T=SND.currentTime;render(Math.min(T,DUR-0.01));requestAnimationFrame(loop);}
(document.fonts?Promise.all(['900 80px Montserrat','800 40px Montserrat','700 50px Caveat'].map(f=>document.fonts.load(f,'АБВ').catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>'''
html=html.replace('JS',js,1).replace('SND',snd,1)
open('odin_seriya1_v3.html','w',encoding='utf-8').write(html);print(len(html),DUR)
