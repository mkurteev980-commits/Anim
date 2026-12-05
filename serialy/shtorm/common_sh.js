// общие хелперы сцен «Шторма» (из серии 1)
vig=function(){};grain=function(){};
const YOU={top:'#C8302A',topT:'hoodie',bot:'#2E3E5A',shoe:'#F4F2EE',sneaker:true,hair:'#D8A848',hairS:'messy',skin:'#EEC6A4',iris:'#3A7AB8',lid:0.2,brow:'calm',mouth:'flat',ears:true,wf:1.0};
const DEN={top:'#EEEAE2',topT:'hoodie',bot:'#24242A',shoe:'#F4F2EE',sneaker:true,hair:'#141418',hairS:'short',skin:'#E8C4A4',iris:'#050506',lid:0.05,brow:'calm',mouth:'smirk',ears:true,wf:1.05};
const VIKA={top:'#4A7A3A',topT:'jacket',inner:'#E8B020',bot:'#3A3040',shoe:'#7A2A30',hair:'#E86AA0',hairS:'long',skin:'#C8946A',iris:'#4A3A2A',glasses:true,lashes:true,freckles:true,lid:0.12,brow:'up',mouth:'o',wf:0.92};
const STAS={top:'#E8702A',topT:'jacket',inner:'#3A3A44',bot:'#4A4A50',shoe:'#2A2A2E',hair:'#6A3A22',hairS:'curly',cap:'back',capC:'#2E5A7A',skin:'#F2D2B4',iris:'#5A4A3A',lid:0.2,brow:'up',mouth:'o',sweat:true,ears:true,wf:1.3};
function CUh(o,x,hy,Hh,t){hero(x,hy+0.82*Hh,Hh,o,t);}
function dk(a,c){ctx.fillStyle=`rgba(${c||'6,8,20'},${a})`;ctx.fillRect(0,0,W,H);}
function hXY(x,y,Hh,w){const k=Hh/1100;return [x+w[0]*k,y+(w[1]-1100)*k];}
function ph(px,py,s,scr){ctx.save();ctx.translate(px,py);ctx.scale(s,s);rr(-34,-64,68,118,10);F('#1C1C24',4);rr(-26,-54,52,94,6);ctx.fillStyle=scr||'#9FD3FF';ctx.fill();ctx.restore();glow(px,py,160*s,0.35,'150,200,255');}
const PH_ARM={e:[150,360],w:[70,260],h:'palm'};
function bigPh(x,y,w,h,shake,fn){ctx.save();ctx.translate(shake?Math.sin(RT*70)*shake:0,0);ctx.shadowColor='rgba(0,0,0,0.5)';ctx.shadowBlur=40;rr(x,y,w,h,64);ctx.fillStyle='#16161C';ctx.fill();ctx.shadowColor='transparent';ctx.lineWidth=8;ctx.strokeStyle='#050507';ctx.stroke();
 ctx.save();rr(x+24,y+26,w-48,h-52,46);ctx.clip();fn(x+24,y+26,w-48,h-52);ctx.restore();rr(x+w/2-70,y+40,140,24,12);ctx.fillStyle='#050507';ctx.fill();ctx.restore();}
function povHands2(lx,ly,rx,ry,col){[[lx,ly,-1],[rx,ry,1]].forEach(([x,y,s])=>{ctx.save();ctx.translate(x,y);ctx.rotate(-s*0.35);rr(-60,-40,120,150,50);F(YOU.skin,6);[0,1,2].forEach(k=>{rr(-50+k*32,-80,28,60,14);F(YOU.skin,4);});rr(-80,90,160,700,50);F(col||YOU.top,6);S([[-60,150],[60,170]],4,'rgba(0,0,0,0.25)');ctx.restore();});}
let RT=0;
function wavesC(x,y,t0,t){const d=t-t0;if(d<0||d>0.8)return;for(let k=0;k<3;k++){const r=50+k*36+d*120,a=Math.max(0,0.9-d-k*0.2);ctx.save();ctx.globalAlpha=a;[-1,1].forEach(sd=>{ctx.beginPath();ctx.arc(x,y,r,sd>0?-0.6:Math.PI-0.6,sd>0?0.6:Math.PI+0.6);ctx.lineWidth=8;ctx.strokeStyle='#F4EEDC';ctx.stroke();});ctx.restore();}}
function card(x,y,w,h,k,fn){if(k<=0)return;const s=backOutR(Math.min(1,k));ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-w/2,-h/2,w,h,28);ctx.fillStyle='rgba(250,248,244,0.97)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#141012';ctx.stroke();fn();ctx.restore();}
// ---------- 2. все четверо с телефонами
function atticBG(t,z,fx,fy){ctx.save();cam(z,fx,fy);bg2Attic(t);ctx.restore();dk(0.25);}
