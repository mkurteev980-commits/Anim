# Собирает первую половину мультфильма (28 с) в один самодостаточный HTML:
# каждая PRO-сцена встраивается как iframe (srcdoc), общий таймер переключает планы.
# python3 build_polovina1.py → odin_polovina1.html
import json,re
SC={'s0':'scena0.html','noch':'scena_noch.html','s1':'scena1_v2.html','knock':'scena_ruchka.html','s2':'scena2.html','s3':'scena3.html','jerk':'scena_ruchka.html','s4':'scena4.html'}
MODE={'knock':'knock','jerk':'jerk'}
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
TL=[[0,4,'s0',0,4],[4,7,'noch',0,3],[7,11,'s1',0.7,4.5],[11,13,'knock',0,2],
    [13,16.4,'s2',0,3.4],[16.4,19.2,'s3',0,2.79],[19.2,21,'s2',3.4,4.5],
    [21,22.8,'s3',2.81,4.5],[22.8,25,'jerk',0,2.2],[25,28,'s4',0,2.79]]
js=json.dumps(docs,ensure_ascii=False).replace('</','<\\/')
html='''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><title>Один дома · Часть 1 — первая половина (28 с)</title>
<style>
html,body{margin:0;height:100%;background:#111;overflow:hidden}
body{display:flex;align-items:center;justify-content:center}
#stage{position:relative;height:100vh;aspect-ratio:9/16;max-width:100vw;overflow:hidden;background:#000}
#stage iframe{position:absolute;inset:0;width:100%;height:100%;border:0;visibility:hidden;transform-origin:50% 50%}
#flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#bar{position:absolute;left:0;top:0;height:5px;background:#E8302A;width:0}
#again{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);font:700 14px/1 Arial,sans-serif;padding:8px 18px;border:3px solid #111;border-radius:20px;background:#FFD23A;color:#111;cursor:pointer;z-index:5}
</style></head><body>
<div id="stage"><div id="flash"></div><div id="bar"></div></div>
<button id="again">Заново</button>
<script>
const DOCS=__DOCS__;
const TL=__TL__;const DUR=28;
const stage=document.getElementById('stage'),flash=document.getElementById('flash'),bar=document.getElementById('bar');
const FR={};let ready=0;const keys=Object.keys(DOCS);
keys.forEach(k=>{const f=document.createElement('iframe');f.srcdoc=DOCS[k];f.onload=()=>{ready++;};stage.insertBefore(f,flash);FR[k]=f;});
const QT=new URLSearchParams(location.search).get('t');let t0=performance.now(),cur=null;
document.getElementById('again').onclick=()=>{t0=performance.now();};
function tick(now){const T=QT!==null?parseFloat(QT):Math.min(DUR-0.001,(now-t0)/1000);
 let seg=TL[TL.length-1];for(const s of TL)if(T>=s[0]&&T<s[1]){seg=s;break;}
 const [a,b,k,ta,tb]=seg,u=T-a,st=ta+(tb-ta)*Math.min(1,u/(b-a));
 const fr=FR[k];if(cur!==fr){if(cur)cur.style.visibility='hidden';fr.style.visibility='visible';cur=fr;}
 try{const w=fr.contentWindow;if(w&&w.frame){w.EXT_T=st;w.frame(0);}}catch(e){}
 // склейка: рывок 1.05→1 и белая вспышка 0.07 с
 const p=a>0?1+0.05*Math.max(0,1-u/0.3):1;fr.style.transform=`scale(${p})`;
 flash.style.opacity=(a>0&&u<0.07)?(0.7*(1-u/0.07)).toFixed(2):0;
 bar.style.width=(T/DUR*100).toFixed(2)+'%';
 if(QT===null)requestAnimationFrame(tick);}
(function wait(){if(ready<keys.length){setTimeout(wait,50);return;}t0=performance.now();requestAnimationFrame(tick);})();
</script></body></html>'''
html=html.replace('__DOCS__',js).replace('__TL__',json.dumps(TL))
open('odin_polovina1.html','w',encoding='utf-8').write(html);print(len(html))
