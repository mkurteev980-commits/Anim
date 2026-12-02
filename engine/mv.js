// ---------- НОВЫЕ ДВИЖЕНИЯ ----------
const MV={
 hips:()=>({l:{e:[-320,420],w:[-150,560],h:'fist'},r:{e:[320,420],w:[150,560],h:'fist'}}),
 up:(t)=>{const w=Math.sin(t*12)*45;return {l:{e:[-210,110],w:[-150+w,-95],h:'palm'},r:{e:[210,110],w:[150-w,-95],h:'palm'}};},
 run:(ph)=>{const s=Math.sin(ph);return {l:{e:[-150-s*40,430+s*40],w:[-90-s*60,560-s*110],h:'fist'},r:{e:[150-s*40,430-s*40],w:[90-s*60,560+s*110],h:'fist'}};},
 grabR:(k)=>({r:{e:[lerp(130,240,k),lerp(440,330,k)],w:[lerp(110,420,k),lerp(600,300,k)],h:'palm'},l:{e:[lerp(-130,60,k),lerp(440,360,k)],w:[lerp(-110,330,k),lerp(600,330,k)],h:'palm'}}),
 point:()=>({r:{e:[230,290],w:[420,220],h:'point'}}),
 panic:()=>({l:{e:[-240,250],w:[-95,70],h:'palm'},r:{e:[240,250],w:[95,70],h:'palm'}}),
};
function heroRot(x,y,Hh,o,t,ang,px){ctx.save();ctx.translate(x,y);ctx.rotate(ang);hero(px||0,0,Hh,o,t);ctx.restore();}
// ---------- ДВИЖЕНИЯ ИЗ ВТОРОГО ВИДЕО ----------
MV.cover=()=>({l:{e:[-170,330],w:[-25,195],h:'palm'}});
MV.guard=()=>({l:{e:[-190,300],w:[-95,135],h:'palm'},r:{e:[190,300],w:[95,135],h:'palm'}});
MV.chest=()=>({r:{e:[160,410],w:[20,380],h:'palm'}});
MV.pointL=()=>({l:{e:[-230,290],w:[-420,220],h:'point'}});
const jump=(t,t0)=>{const d=t-t0;return d>=0&&d<0.32?-Math.sin(d/0.32*Math.PI)*45:0;};
function sweat(x,y,t,s=1){const ph=(t*0.8)%1;ctx.save();ctx.translate(x,y+ph*60*s);ctx.globalAlpha=1-ph*0.6;ctx.beginPath();ctx.moveTo(0,-22*s);ctx.quadraticCurveTo(14*s,0,0,10*s);ctx.quadraticCurveTo(-14*s,0,0,-22*s);ctx.fillStyle='#9AD4FF';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#141018';ctx.stroke();ctx.restore();}
function povHands(t,k,tr){const j=Math.sin(t*30)*tr;[[-1,300],[1,780]].forEach(([s,x])=>{ctx.save();ctx.translate(x+j*s,lerp(2100,1600,k));ctx.rotate(-s*0.25);ctx.fillStyle='#3E5A3A';ctx.beginPath();ctx.roundRect(-70,40,140,400,40);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#141018';ctx.stroke();ctx.scale(2.6,2.6);palm(0,0,Math.PI,s,'#EEC6A4');ctx.restore();});}
