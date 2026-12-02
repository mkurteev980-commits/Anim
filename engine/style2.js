// ===== ПРОФ-2D: пластика, крупные кисти, толщина обводки, тряска, пружина, виньетка =====
let BGDRAW=false;
const _F0=F;F=function(col,lw){if(lw===0)return _F0(col,0);const b=lw===undefined?4.5:lw;return _F0(col,b*(BGDRAW?0.78:1.18));};
const _cached1=cached;cached=function(key,fn){return _cached1(key,()=>{BGDRAW=true;try{fn();}finally{BGDRAW=false;}});};
// руки: покатые плечи, согнутые локти, крупные кисти
const _arm0=arm;
arm=function(pts,w,col,cuff,hand,s,hcol){pts=pts.map(p=>p.slice());const [sx,sy]=pts[0],[wx,wy]=pts[2];let [ex,ey]=pts[1];
 const dx=wx-sx,dy=wy-sy,L=Math.hypot(dx,dy)||1;const d=((ex-sx)*dy-(ey-sy)*dx)/L;if(Math.abs(d)<22){const nx=dy/L,ny=-dx/L;const sg=(nx*s>0)?1:-1;ex+=nx*sg*(26-Math.abs(d));ey+=ny*sg*(26-Math.abs(d));pts[1]=[ex,ey];}
 // покатое плечо
 ctx.save();circ(sx-s*2,sy+14,w*0.56);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();ctx.restore();
 // рукав — плавной дугой через локоть
 const c1=[ex,ey];P([pts[0],[c1[0],c1[1],lerp(ex,wx,0.35),lerp(ey,wy,0.35)],[wx,wy]],false);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=w+9;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
 ctx.save();circ(sx-s*2,sy+14,w*0.56-3);ctx.fillStyle=col;ctx.fill();ctx.restore();
 // тень под рукавом и блик
 S([[lerp(sx,ex,0.3)-s*w*0.3,lerp(sy,ey,0.3)+8],[ex-s*w*0.32,ey+6]],7,'rgba(0,0,0,0.12)');
 ctx.beginPath();ctx.moveTo(lerp(sx,ex,0.25)+s*w*0.18,lerp(sy,ey,0.25));ctx.lineTo(lerp(ex,wx,0.7)+s*w*0.18,lerp(ey,wy,0.7));ctx.lineWidth=5;ctx.strokeStyle='rgba(255,255,255,0.2)';ctx.stroke();
 // складки на локте
 for(let i=-1;i<=1;i++)S([[ex+i*10-s*w*0.32,ey-6+i*4],[ex+i*10-s*w*0.05,ey+4+i*4]],3.4,'rgba(20,16,18,0.7)');
 if(cuff){const cx0=lerp(ex,wx,0.86),cy0=lerp(ey,wy,0.86);ctx.beginPath();ctx.moveTo(cx0,cy0);ctx.lineTo(wx,wy);ctx.lineCap='butt';ctx.lineWidth=w+9;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=w+1;ctx.strokeStyle=cuff;ctx.stroke();ctx.lineCap='round';}
 const ang=Math.atan2(wy-ey,wx-ex);
 if(hand==='fist')fist(wx+Math.cos(ang)*30,wy+Math.sin(ang)*30,ang,s,hcol);
 else if(hand==='palm')palm(wx+Math.cos(ang)*24,wy+Math.sin(ang)*24,ang,s,hcol);};
const _fist0=fist,_palm0=palm;
fist=function(x,y,ang,s,col){ctx.save();ctx.translate(x,y);ctx.scale(1.32,1.32);_fist0(0,0,ang,s,col);ctx.rotate(ang-Math.PI/2);[-16,0,16].forEach(fx=>S([[fx,30],[fx+2,42]],3,'rgba(30,20,20,0.75)'));S([[-22,-10],[20,-12]],2.5,'rgba(0,0,0,0.18)');ctx.restore();};
palm=function(x,y,ang,s,col){ctx.save();ctx.translate(x,y);ctx.scale(1.3,1.3);_palm0(0,0,ang,s,col);ctx.rotate(ang-Math.PI/2);[-16,0,16].forEach(fx=>S([[fx,40],[fx,52]],2.5,'rgba(30,20,20,0.45)'));ctx.restore();};
const _point0=pointer;pointer=function(pts,s,col){const [ex,ey]=pts[1],[wx,wy]=pts[2];const an=Math.atan2(wy-ey,wx-ex);ctx.save();ctx.translate(wx+Math.cos(an)*50,wy+Math.sin(an)*50);ctx.rotate(an);rr(8,-12,78,24,12);F(col,3.5);S([[40,-12],[42,12]],2.5,'rgba(0,0,0,0.3)');S([[64,-12],[66,12]],2.5,'rgba(0,0,0,0.3)');ctx.restore();};
// по умолчанию руки чуть согнуты
const _hero1=hero;const SPR={};
hero=function(x,y,Hh,o,t){o=Object.assign({},o);
 if(!o.arms&&(!o.pose||o.pose==='down'))o.arms={l:{e:[-128,440],w:[-100,598],h:'fist'},r:{e:[128,440],w:[100,598],h:'fist'}};
 // пружина при начале реплики
 const id=(o.top||'')+(o.hairS||'')+(o.skin||'');const m=SPR[id]||(SPR[id]={last:-9,start:-9});const talk=(o.mouthOpen||0)>0.06;
 if(talk){if(t-m.last>0.45)m.start=t;m.last=t;}
 const dt=t-m.start;let sq=0;if(dt>=0&&dt<0.9)sq=Math.sin(dt*16)*Math.exp(-dt*5.5)*0.035;
 ctx.save();ctx.translate(x,y);ctx.scale(1-sq*0.6,1+sq);ctx.translate(-x,-y);
 _hero1(x,y,Hh,o,t);
 // тень под подбородком
 if(!o.back){const k=Hh/1100;ctx.save();ctx.translate(x,y);ctx.scale(k,k);if(o.lean)ctx.rotate(o.lean);ctx.translate(0,-1100);ell(0,296,62,15);ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fill();ctx.restore();}
 ctx.restore();};
// тряска на звуковых словах
WORDS.forEach(([t0,w])=>{if(!HITS.some(h=>Math.abs(h[0]-t0)<0.05))HITS.push([t0,/ХРУСТ|ЦАП|СКРИП|ХВАТЬ|ТОП|ШУРХ/.test(w)?7:4]);});
// мягкая виньетка 15% по краям
function vignette15(){ctx.save();ctx.setTransform(1,0,0,1,0,0);const g=ctx.createRadialGradient(540,960,620,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.15)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();}
const _grain0=grain;grain=function(t){vignette15();_grain0(t);};

// Зерно и виньетка отключены по просьбе пользователя
grain=function(t){};
