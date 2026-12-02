p='rest.js';s=open(p,encoding='utf-8').read()
add='''
// ---------- ДВИЖЕНИЯ ИЗ ВТОРОГО ВИДЕО ----------
MV.cover=()=>({l:{e:[-170,330],w:[-25,195],h:'palm'}});
MV.guard=()=>({l:{e:[-190,300],w:[-95,135],h:'palm'},r:{e:[190,300],w:[95,135],h:'palm'}});
MV.chest=()=>({r:{e:[160,410],w:[20,380],h:'palm'}});
MV.pointL=()=>({l:{e:[-230,290],w:[-420,220],h:'point'}});
const jump=(t,t0)=>{const d=t-t0;return d>=0&&d<0.32?-Math.sin(d/0.32*Math.PI)*45:0;};
function sweat(x,y,t,s=1){const ph=(t*0.8)%1;ctx.save();ctx.translate(x,y+ph*60*s);ctx.globalAlpha=1-ph*0.6;ctx.beginPath();ctx.moveTo(0,-22*s);ctx.quadraticCurveTo(14*s,0,0,10*s);ctx.quadraticCurveTo(-14*s,0,0,-22*s);ctx.fillStyle='#9AD4FF';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#141018';ctx.stroke();ctx.restore();}
function povHands(t,k,tr){const j=Math.sin(t*30)*tr;[[-1,300],[1,780]].forEach(([s,x])=>{ctx.save();ctx.translate(x+j*s,lerp(2100,1600,k));ctx.rotate(-s*0.25);ctx.fillStyle='#3E5A3A';ctx.beginPath();ctx.roundRect(-70,40,140,400,40);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#141018';ctx.stroke();ctx.scale(2.6,2.6);palm(0,0,Math.PI,s,'#EEC6A4');ctx.restore();});}
'''
s=s.replace("// ---------- СЦЕНЫ ----------",add+"// ---------- СЦЕНЫ ----------",1)
R=[
("hero(800,2060,1450,Object.assign({},DANYA,{look:lt<1.2?[14,-2]:[-14,2],lid:lt<2.4?0.2:0,brow:lt<2.4?'calm':'up',mouth:lt<2.4?'flat':'o',turn:-0.4,tilt:lt<1.2?0.06:-0.04","hero(800,2060+jump(t,2.45)*1.5,1450,Object.assign({},DANYA,{look:lt<1.2?[14,-2]:(lt<2.4?[-14,2]:[Math.sin(t*9)*14,2]),lid:lt<2.4?0.2:0,brow:lt<2.4?'calm':'up',mouth:lt<2.4?'flat':'o',turn:-0.4,tilt:lt<1.2?0.06:-0.04,arms:(t>2.45&&t<3.3)?MV.guard():null"),
("hero(lerp(300,420,k),1820,800,Object.assign({},VIKA,{look:[14,6],lid:0.15,brow:'angry',mouth:'o',mouthOpen:lip('V',t),lean:lerp(0.22,0.05,k),arms:{r:{e:[230,lerp(400,330,k)],w:[400,lerp(440,240,k)],h:'palm'},l:{e:[-160,420],w:[-130,590]}}}","hero(lerp(300,420,k),1820,800,Object.assign({},VIKA,{look:[14,6],lid:0.15,brow:t>25.2?'sad':'angry',mouth:'o',mouthOpen:lip('V',t),lean:lerp(0.22,0.05,k),tilt:(t>25.2&&t<26.3)?Math.sin(t*14)*0.07:0,arms:t<25.2?{r:{e:[230,lerp(400,330,k)],w:[400,lerp(440,240,k)],h:'palm'},l:{e:[-160,420],w:[-130,590]}}:(t<26.4?MV.chest():MV.pointL())}"),
("heroRot(880,1820,820,Object.assign({},DANYA,{look:[-14,-6],lid:0.1,brow:'up',mouth:'o',arms:{l:{e:[-230,300],w:[-400,220],h:'palm'}}","heroRot(880,1820,820,Object.assign({},DANYA,{look:t>26.4?[-14,0]:[-14,-6],lid:0.1,brow:'up',mouth:'o',arms:t>26.6?MV.cover():{l:{e:[-230,300],w:[-400,220],h:'palm'}}"),
("hero(130,1810,720,Object.assign({},VIKA,{look:[16,0],lid:0.1,brow:'up',mouth:'o',arms:lt<1.3?MV.panic():null}),t);hero(300,1830,770,Object.assign({},DANYA,{look:[16,0],lid:0,brow:'up',mouth:'o',arms:lt<1.3?MV.panic():null",
 "hero(130,1810+jump(t,31.85),720,Object.assign({},VIKA,{look:[16,0],lid:0.1,brow:'up',mouth:'o',arms:lt<1.4?MV.guard():(lt>2.2?MV.chest():null)}),t);hero(300,1830+jump(t,31.8),770,Object.assign({},DANYA,{look:lt>2.2?[16,-2]:[16,0],lid:0,brow:'up',mouth:'o',arms:lt<1.4?MV.guard():null"),
("hero(540,2000,1400,Object.assign({},DANYA,{look:lt<1.6?[0,4]:[-6,-14],lid:0,brow:'up',mouth:lt<1.6?'o':'sad',tilt:Math.sin(t*2)*0.03","hero(540,2000+Math.sin(t*3.2)*6,1400,Object.assign({},DANYA,{look:lt<1.6?[Math.sin(t*7)*12,4]:[-6,-14],lid:0,brow:'up',mouth:lt<1.6?'o':'sad',tilt:Math.sin(t*2)*0.03"),
(" ctx.restore();\n // зеркало заднего вида с глазами папы"," sweat(700,760,t,1.4);sweat(380,820,t+0.5,1.1);\n ctx.restore();\n // зеркало заднего вида с глазами папы"),
(" folder(540,1120,1.2,-0.08);"," folder(540,1120,1.2,-0.08);povHands(t,easeOut(clamp((lt-0.6)/1.0,0,1)),6);"),
("hero(600,1800,1050,Object.assign({},DANYA,{look:lt%1.4<0.5?[-14,0]:[14,0]","hero(600,1800,1050,Object.assign({},DANYA,{look:lt%1.4<0.5?[-16,0]:[14,0],tilt:lt%1.4<0.5?-0.12:0.03"),
]
for a,b in R:
    assert a in s,a[:70];s=s.replace(a,b,1)
open(p,'w',encoding='utf-8').write(s);print('ok')
