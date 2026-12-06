# Собирает вторую половину мультфильма (32 с) в один самодостаточный HTML:
# каждая PRO-сцена встраивается как iframe (srcdoc), общий таймер переключает планы.
# python3 build_polovina2.py → odin_polovina2.html
import json,re
SC={'s4':'scena4.html','stena':'scena_stena.html','shchel':'scena_shchel.html','s5':'scena5.html','bita':'scena_bita.html','ded':'scena_ded_tel.html','s1':'scena1_v2.html','s6':'scena6.html'}
MODE={}
def embed(key,fn):
    s=open(fn,encoding='utf-8').read()
    s=s.replace('const t=QT!==null?parseFloat(QT):((now-t0)/1000)%DUR;','const t=(window.EXT_T!==undefined)?window.EXT_T:(QT!==null?parseFloat(QT):((now-t0)/1000)%DUR);')
    s=s.replace('if(QT===null)requestAnimationFrame(frame);','if(QT===null&&window.EXT_T===undefined)requestAnimationFrame(frame);')
    pre='window.EXT_T=0;'+(f"window.MODE='{MODE[key]}';" if key in MODE else '')
    s=s.replace('<script>','<script>'+pre,1)
    s=s.replace('</head>','<style>#again{display:none!important}html,body{background:transparent}</style></head>',1)
    assert 'window.EXT_T!==undefined' in s,fn
    return s
docs={k:embed(k,v) for k,v in SC.items()}
# таймлайн: [начало, конец, сцена, t сцены в начале, t сцены в конце]
TL=[[0,4.4,'s4',2.8,5.0],[4.4,6.2,'stena',0,1.8],[6.2,8,'shchel',0,1.8],
    [8,10.2,'s5',0,2.2],[10.2,16,'s5',2.2,4.25],
    [16,18,'bita',0,2],[18,20,'ded',0,2],[20,22,'s5',3.3,4.25],[22,24,'s1',3.5,4.5,'q'],
    [24,32,'s6',0,8]]
js=json.dumps(docs,ensure_ascii=False).replace('</','<\\/')
html='''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><title>Один дома · Часть 1 — вторая половина (32 с)</title>
<style>
html,body{margin:0;height:100%;background:#111;overflow:hidden}
body{display:flex;align-items:center;justify-content:center}
#stage{position:relative;height:100vh;aspect-ratio:9/16;max-width:100vw;overflow:hidden;background:#000}
#stage iframe{position:absolute;inset:0;width:100%;height:100%;border:0;visibility:hidden;transform-origin:50% 50%}
#flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.q{position:absolute;top:44%;font:900 4.2vh Arial Black,Arial,sans-serif;color:#fff;background:#16121A;border:0.5vh solid;border-radius:1.6vh;padding:0.6vh 1.6vh;transform:scale(0);transition:none}
#bar{position:absolute;left:0;top:0;height:5px;background:#E8302A;width:0}
#again{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);font:700 14px/1 Arial,sans-serif;padding:8px 18px;border:3px solid #111;border-radius:20px;background:#FFD23A;color:#111;cursor:pointer;z-index:5}
</style></head><body>
<div id="stage"><div id="flash"></div><div class="q" id="qBat" style="left:6%;border-color:#E8302A">БИТА?</div><div class="q" id="qDed" style="right:6%;border-color:#3A7AE8">ДЕД?</div><div id="bar"></div></div>
<button id="again">Заново</button>
<script>
const DOCS=__DOCS__;
const TL=__TL__;const DUR=32;
const stage=document.getElementById('stage'),flash=document.getElementById('flash'),bar=document.getElementById('bar');
const FR={};let ready=0;const keys=Object.keys(DOCS);
keys.forEach(k=>{const f=document.createElement('iframe');f.srcdoc=DOCS[k];f.onload=()=>{ready++;};stage.insertBefore(f,flash);FR[k]=f;});
const QT=new URLSearchParams(location.search).get('t');let t0=performance.now(),cur=null;
document.getElementById('again').onclick=()=>{t0=performance.now();};
function tick(now){const T=QT!==null?parseFloat(QT):Math.min(DUR-0.001,(now-t0)/1000);
 let seg=TL[TL.length-1];for(const s of TL)if(T>=s[0]&&T<s[1]){seg=s;break;}
 const [a,b,k,ta,tb,ov]=seg,u=T-a,st=ta+(tb-ta)*Math.min(1,u/(b-a));
 const fr=FR[k];if(cur!==fr){if(cur)cur.style.visibility='hidden';fr.style.visibility='visible';cur=fr;}
 try{const w=fr.contentWindow;if(w&&w.frame){w.EXT_T=st;w.frame(0);}}catch(e){}
 // склейка: рывок 1.05→1 и белая вспышка 0.07 с
 const p=a>0?1+0.05*Math.max(0,1-u/0.3):1;fr.style.transform=`scale(${p})`;
 flash.style.opacity=(a>0&&u<0.07)?(0.7*(1-u/0.07)).toFixed(2):0;
 const qb=document.getElementById('qBat'),qd=document.getElementById('qDed');if(ov==='q'){const bk=Math.min(1,u/0.25),dk=Math.max(0,Math.min(1,(u-0.9)/0.25));const B=x=>{x=Math.max(0,Math.min(1,x));return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);};qb.style.transform=`scale(${B(bk)}) rotate(-5deg)`;qd.style.transform=`scale(${B(dk)}) rotate(5deg)`;}else{qb.style.transform='scale(0)';qd.style.transform='scale(0)';}
 bar.style.width=(T/DUR*100).toFixed(2)+'%';
 if(QT===null)requestAnimationFrame(tick);}
(function wait(){if(ready<keys.length){setTimeout(wait,50);return;}t0=performance.now();requestAnimationFrame(tick);})();
</script></body></html>'''
html=html.replace('__DOCS__',js).replace('__TL__',json.dumps(TL))
open('odin_polovina2.html','w',encoding='utf-8').write(html);print(len(html))
