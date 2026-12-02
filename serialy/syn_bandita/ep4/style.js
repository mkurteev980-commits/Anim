// ===== РЕТРО-СТИЛЬ: зерно, складки, жёсткие тени, линии движения, бытовой шум =====
const GRAIN=[];(function(){for(let n=0;n<4;n++){const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const id=g.createImageData(540,960);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255|0;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}g.putImageData(id,0,0);GRAIN.push(cv);}})();
function grain(t){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='overlay';ctx.globalAlpha=0.11;ctx.drawImage(GRAIN[Math.floor(t*24)%4],0,0,W,H);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=0.06;ctx.drawImage(GRAIN[(Math.floor(t*24)+2)%4],0,0,W,H);ctx.restore();}
function dust(t,n){ctx.save();ctx.setTransform(1,0,0,1,0,0);for(let i=0;i<(n||16);i++){const x=(rnd(i+501)*W+Math.sin(t*0.6+i)*40+t*8)%W,y=(rnd(i+502)*H-t*(10+rnd(i)*14)+H*4)%H;circ(x,y,1.6+rnd(i+3)*2.2);ctx.fillStyle=`rgba(255,246,220,${0.18+0.2*rnd(i+9)})`;ctx.fill();}ctx.restore();}
// бытовой шум на фонах
function bgNoise(key){let sd=0;for(const ch of key)sd+=ch.charCodeAt(0);
 ctx.save();for(let i=0;i<5;i++){let x=rnd(sd+i*7)*W,y=180+rnd(sd+i*7+1)*1050;const pts=[[x,y]];for(let k=0;k<4;k++){x+=(rnd(sd+i*13+k)-0.5)*60;y+=14+rnd(sd+i*17+k)*26;pts.push([x,y]);}S(pts,2.2,'rgba(40,25,20,0.28)');S([pts[2],[pts[2][0]+18,pts[2][1]+16]],1.6,'rgba(40,25,20,0.22)');}
 for(let i=0;i<14;i++){const x=rnd(sd+i*5+40)*W,y=1450+rnd(sd+i*5+41)*440;ctx.beginPath();ctx.ellipse(x,y,30+rnd(sd+i)*60,4+rnd(sd+i+2)*6,(rnd(sd+i+3)-0.5)*0.3,0,Math.PI*2);ctx.fillStyle='rgba(0,0,0,0.07)';ctx.fill();S([[x-20,y],[x+24,y-3]],1.6,'rgba(255,255,255,0.08)');}
 for(let i=0;i<10;i++){const x=rnd(sd+i*3+90)*W,y=rnd(sd+i*3+91)*1300;circ(x,y,1.5+rnd(sd+i)*2);ctx.fillStyle='rgba(60,40,30,0.18)';ctx.fill();}ctx.restore();}
const _cached0=cached;
cached=function(key,fn){return _cached0(key,()=>{ctx.save();ctx.shadowColor='rgba(0,0,0,0.12)';ctx.shadowOffsetX=10;ctx.shadowOffsetY=8;fn();ctx.restore();bgNoise(key);});};
// блик на стекле
function glint(x,y,w,h,t){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();const p=((t*0.25)%1.6-0.3)*w;ctx.fillStyle='rgba(255,255,255,0.22)';P([[x+p,y],[x+p+40,y],[x+p-60,y+h],[x+p-100,y+h]]);ctx.fill();ctx.fillStyle='rgba(255,255,255,0.12)';P([[x+p+60,y],[x+p+76,y],[x+p-24,y+h],[x+p-40,y+h]]);ctx.fill();ctx.restore();}
// линии движения
function motionArcs(x,y,vx,vy,s,a){const ang=Math.atan2(vy,vx)+Math.PI;ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha=a;ctx.lineCap='round';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(-10*s,0,(40+i*22)*s,-0.5,0.5);ctx.lineWidth=(5-i)*s;ctx.strokeStyle='#FFFFFF';ctx.stroke();}ctx.restore();}
function doorLines(x,y,h,dir,a){ctx.save();ctx.globalAlpha=a;for(let i=0;i<4;i++){S([[x+dir*(20+i*18),y+h*0.2+i*30],[x+dir*(60+i*26),y+h*0.25+i*34]],4,'#FFFFFF');}ctx.restore();}
const MEM={};
const _hero0=hero;
hero=function(x,y,Hh,o,t){const k=Hh/1100;
 ctx.save();ctx.shadowColor='rgba(0,0,0,0.12)';ctx.shadowOffsetX=14*k;ctx.shadowOffsetY=6*k;ctx.shadowBlur=0;_hero0(x,y,Hh,o,t);ctx.restore();
 // складки
 const WK=o.walk;const bob=WK!==undefined?-Math.abs(Math.sin(WK))*10*(o.stride||1):Math.sin((t||0)*2.2+(o.seed||0))*2;const wf=o.wf||1;
 ctx.save();ctx.translate(x,y);ctx.scale(k,k);if(o.lean)ctx.rotate(o.lean);ctx.translate(0,-1100+bob);
 const fold='rgba(20,16,18,0.75)';
 if(!o.back){S([[-58,292],[-38,318]],4,fold);S([[58,292],[38,318]],4,fold);S([[-22,330],[-10,346]],3,fold);}
 const pose=o.pose||'down';const ar={l:(o.arms&&o.arms.l)||{e:[-112,440],w:[-118,606]},r:(o.arms&&o.arms.r)||{e:[112,440],w:[118,606]}};
 if(WK===undefined&&o.botT!=='skirt'){[-1,1].forEach(s=>{const kx=s*48*wf;S([[kx-14,846],[kx+2,856],[kx+14,848]],3.2,fold);S([[kx-10,872],[kx+8,876]],2.8,fold);});}
 ctx.restore();
 // линии движения рук
 const id=(o.top||'')+(o.hair||'')+(o.hairS||'')+Math.round(Hh/50);const cur={};
 ['l','r'].forEach(sd=>{if(!o.arms||!o.arms[sd])return;const w=o.arms[sd].w;cur[sd]=[x+w[0]*k,y+(w[1]-1100)*k];});
 const m=MEM[id];if(m&&t>m.t&&t-m.t<0.1){['l','r'].forEach(sd=>{if(!cur[sd]||!m.p[sd])return;const dx=cur[sd][0]-m.p[sd][0],dy=cur[sd][1]-m.p[sd][1],v=Math.hypot(dx,dy)/(t-m.t);if(v>500)motionArcs(cur[sd][0],cur[sd][1],dx,dy,k*1.1,clamp((v-500)/900,0,0.9));});}
 MEM[id]={t,p:cur};
 // пот
 if(o.sweat||(o.brow==='up'&&o.mouth==='o')){sweat(x+(o.back?-120:125)*k,y+(-1100+120)*k,t,k*1.1);}
};
