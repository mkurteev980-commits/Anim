<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Отец-тиран · Серия 1</title>
<style>@font-face{font-family:Caveat;font-weight:700;src:url(caveat-cyrillic-700-normal.woff2) format('woff2');unicode-range:U+0400-045F,U+2116}@font-face{font-family:Caveat;font-weight:700;src:url(caveat-latin-700-normal.woff2) format('woff2')}html,body{margin:0;background:#111;height:100%}body{display:flex;align-items:center;justify-content:center}canvas{height:100vh;width:auto;max-width:100vw;aspect-ratio:9/16;display:block}</style></head><body>
<canvas id="stage" width="1080" height="1920"></canvas>
<script>
const c=document.getElementById('stage');let ctx=c.getContext('2d');const W=1080,H=1920,OL='#2A2222';const DUR=53.0;
let T=0,playing=true;const Q=new URLSearchParams(location.search);
// ---------- helpers ----------
function P(pts,close=true){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)ctx.quadraticCurveTo(p[0],p[1],p[2],p[3]);else if(p.length===6)ctx.bezierCurveTo(p[0],p[1],p[2],p[3],p[4],p[5]);else ctx.lineTo(p[0],p[1]);}if(close)ctx.closePath();}
function F(col,lw=4.5){ctx.fillStyle=col;ctx.fill();if(lw){ctx.lineWidth=lw;ctx.strokeStyle=OL;ctx.lineJoin='round';ctx.stroke();}}
function S(pts,lw=4,col=OL){P(pts,false);ctx.lineWidth=lw;ctx.strokeStyle=col;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
function circ(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);}
function ell(x,y,rx,ry,a=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,a,0,Math.PI*2);}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function inside(fn){ctx.save();ctx.clip();fn();ctx.restore();}
function clipCirc(cx,cy,r,fn){ctx.save();circ(cx,cy,r+2);ctx.clip();fn();ctx.restore();}
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=k=>{k=clamp(k,0,1);return k*k*(3-2*k);},easeOut=k=>{k=clamp(k,0,1);return 1-Math.pow(1-k,3);};
function blink(t,seed){const p=(t+seed*1.7)%3.6;return p<0.12?1-Math.abs(p-0.06)/0.06:0;}
// липсинк: огибающая голоса папы (30 к/с), заполняется скриптом
let LIP_D=[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.1, 0.4, 0.95, 0.81, 0.99, 1, 0.31, 0.07, 0.6, 1, 1, 0.86, 0.34, 0.26, 0.12, 0.02, 0.01, 0.0, 0.0];function lipD(t){const i=Math.floor(t*30);return LIP_D[i]||0;}

// ---------- руки ----------
function arm(pts,w,col,cuff,hand,s,hcol){P(pts,false);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=w+9;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
 const [ex,ey]=pts[1],[wx,wy]=pts[2];
 ctx.beginPath();ctx.moveTo(lerp(pts[0][0],ex,0.25)+s*w*0.18,lerp(pts[0][1],ey,0.25));ctx.lineTo(lerp(ex,wx,0.75)+s*w*0.18,lerp(ey,wy,0.75));ctx.lineWidth=5;ctx.strokeStyle='rgba(255,255,255,0.22)';ctx.stroke();
 if(cuff){const cx0=lerp(ex,wx,0.86),cy0=lerp(ey,wy,0.86);ctx.beginPath();ctx.moveTo(cx0,cy0);ctx.lineTo(wx,wy);ctx.lineCap='butt';ctx.lineWidth=w+9;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=w+1;ctx.strokeStyle=cuff;ctx.stroke();ctx.lineCap='round';}
 const ang=Math.atan2(wy-ey,wx-ex);
 if(hand==='fist')fist(wx+Math.cos(ang)*26,wy+Math.sin(ang)*26,ang,s,hcol);
 else if(hand==='palm')palm(wx+Math.cos(ang)*20,wy+Math.sin(ang)*20,ang,s,hcol);}
function pointer(pts,s,col){const [ex,ey]=pts[1],[wx,wy]=pts[2];const an=Math.atan2(wy-ey,wx-ex);ctx.save();ctx.translate(wx+Math.cos(an)*44,wy+Math.sin(an)*44);ctx.rotate(an);rr(8,-9,62,18,9);F(col,3.5);ctx.restore();}
function fist(x,y,ang,s,col){ctx.save();ctx.translate(x,y);ctx.rotate(ang-Math.PI/2);
 P([[-30,-30],[30,-34],[38,6,28,36],[-2,48,-28,36],[-38,6,-30,-30]]);F(col);
 S([[-s*30,4],[-s*6,0,s*6,18]],3.5);S([[-s*32,26],[-s*14,32]],3);S([[s*6,18],[-s*4,28]],3);ctx.restore();}
function palm(x,y,ang,s,col){ctx.save();ctx.translate(x,y);ctx.rotate(ang-Math.PI/2);
 // ладонь вверх, пальцы вперёд
 P([[-34,-24],[34,-24],[40,30,30,44],[0,52,-30,44],[-40,30,-34,-24]]);F(col);
 [-24,-8,8,24].forEach((fx,i)=>{rr(fx-8,40,16,36+(i===1||i===2?8:0),8);F(col,3.5);});
 P([[s*34,-8],[s*62,10],[s*58,26],[s*30,18]]);F(col,3.5);
 S([[-20,10],[0,22,20,8]],2.5,'rgba(0,0,0,0.3)');ctx.restore();}

// ---------- ДОЧЬ ----------
function girl(x,y,Hh,o,t){const k=Hh/1100;ctx.save();ctx.translate(x+(o.shake?Math.sin(t*47)*o.shake*4:0),y);ctx.scale(k,k);if(o.lean)ctx.rotate(o.lean);const WK=o.walk;ctx.translate(0,-1100+(WK!==undefined?-Math.abs(Math.sin(WK))*10:0));const gL=WK!==undefined?Math.sin(WK)*44:0;
 const br=Math.sin(t*2.1)*3;const skin='#F1CDAE',hair='#6A4329',hoodie='#A98BD9',hoodieD='#8E70C2',pants='#4E4E58';
 ell(0,1100,190,26);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fill();
 ctx.translate(0,br*0.3);
 P([[-70,80],[-92,250,-84,470],[84,470],[92,250,70,80]]);F(hair);
 P([[-82,540],[-6,540],[-10+gL,1050],[-62+gL,1050],[-86+gL*0.4,760]]);F(pants);P([[6,540],[82,540],[86-gL*0.4,760],[62-gL,1050],[10-gL,1050]]);F(pants);
 [-1,1].forEach(s=>{P([[s*8,1040],[s*66,1040],[s*80,1062],[s*100,1074,s*96,1092],[s*6,1092]]);F(hoodie,4.5);P([[s*4,1080],[s*98,1080],[s*96,1098],[s*6,1098]]);F('#F4F2EE',4);S([[s*28,1052],[s*48,1060]],3);S([[s*36,1046],[s*56,1054]],3);});
 P([[-34,222],[-92,240],[-100,300],[-96,470],[-92,560],[92,560],[96,470],[100,300],[92,240],[34,222]]);F(hoodie);
 inside(()=>{ctx.fillStyle='rgba(60,30,90,0.14)';ctx.fillRect(30,200,120,400);});
 P([[-92,530],[92,530],[92,562],[-92,562]]);F(hoodieD,4);
 P([[-50,418],[50,418],[66,520],[-66,520]]);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();
 P([[-48,214],[-78,232,-56,262],[0,280,56,262],[78,232,48,214]]);F(hoodieD,4);
 [-1,1].forEach(s=>{S([[s*16,270],[s*17,375]],4,'#F4F2EE');circ(s*17,382,6);ctx.fillStyle='#F4F2EE';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();});
 const pose=o.pose||'down';
 [-1,1].forEach(s=>{let pts;
  if(pose==='clasp')pts=[[s*96,262],[s*116,390],[s*30,450]];
  else if(pose==='phone')pts=[[s*96,262],[s*116,400],[s*36,452]];
  else pts=[[s*96,262],[s*112,440],[s*118,606]];
  let hnd=(pose==='clasp'||pose==='phone')?null:'fist';const cu=o.arms&&o.arms[s<0?'l':'r'];if(cu){pts=[[s*96,262],cu.e,cu.w];hnd=cu.h||'fist';}
  arm(pts,50,hoodie,hoodieD,hnd==='point'?'fist':hnd,s,skin);if(hnd==='point')pointer(pts,s,skin);});
 if(pose==='phone'){rr(-40,370,80,140,12);F('#2A2A34',4);rr(-32,380,64,116,6);ctx.fillStyle='#9FD3FF';ctx.fill();fist(-40,470,Math.PI*0.5,-1,skin);fist(40,470,Math.PI*0.5,1,skin);const g=ctx.createRadialGradient(0,250,10,0,250,240);g.addColorStop(0,'rgba(160,210,255,0.3)');g.addColorStop(1,'rgba(160,210,255,0)');ctx.fillStyle=g;ctx.fillRect(-240,20,480,480);}
 if(pose==='clasp'){ctx.translate(0,-70);P([[-40,500],[40,500],[46,540,30,566],[0,576,-30,566],[-46,540,-40,500]]);F(skin);S([[-24,520],[-6,530]],3);S([[24,520],[6,530]],3);S([[0,504],[0,560]],3);ctx.translate(0,70);}
 P([[-20,170],[20,170],[22,228],[0,240],[-22,228]]);F(skin);
 ctx.save();ctx.translate(0,190);ctx.rotate(o.tilt||0);ctx.translate(0,-190);
 ell(0,108,66,88);F(skin);
 const ex=30,ey=108,er=27,look=o.look||[2,3],lid=Math.max(o.lid||0.18,blink(t,1));
 [-1,1].forEach(s=>{const cx=s*ex;circ(cx,ey,er);ctx.fillStyle='#fff';ctx.fill();
  inside(()=>{circ(cx+look[0],ey+look[1],18);ctx.fillStyle='#7A4A2A';ctx.fill();circ(cx+look[0],ey+look[1],10);ctx.fillStyle='#1A1212';ctx.fill();circ(cx+look[0]-6,ey+look[1]-7,5);ctx.fillStyle='#fff';ctx.fill();ctx.fillStyle=skin;ctx.fillRect(cx-er-2,ey-er-2,er*2+4,lid*2*er+2);});
  circ(cx,ey,er);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();
  clipCirc(cx,ey,er,()=>S([[cx-er,ey-er+lid*2*er],[cx,ey-er+lid*2*er-3,cx+er,ey-er+lid*2*er]],4));
  S([[cx-s*12,ey-47],[cx+s*20,ey-34]],4);});
 S([[6,138],[12,150,2,154]],3.5);if(o.mouth==='o'){ell(0,176,10,13);F('#5A2424',3.5);}else S([[-14,176],[0,168,14,176]],4);
 P([[0,16],[-60,18,-74,80],[-80,150,-80,220],[-84,320,-86,470],[-56,470],[-54,320,-58,200],[-66,140,-62,90],[-50,52,-14,44],[-4,40,0,34],[4,40,14,44],[50,52,62,90],[66,140,58,200],[54,320,56,470],[86,470],[84,320,80,220],[80,150,74,80],[60,18,0,16]]);F(hair);
 S([[0,18],[0,40]],3);S([[-60,200],[-62,420]],2.5,'rgba(0,0,0,0.25)');S([[60,200],[62,420]],2.5,'rgba(0,0,0,0.25)');
 ctx.restore();
 ctx.restore();}

// ---------- ПАПА ----------
function dad(x,y,Hh,o,t){const k=Hh/1250;ctx.save();ctx.translate(x,y);ctx.scale(k,k);if(o.lean)ctx.rotate(o.lean);const WK=o.walk;ctx.translate(0,-1250+(WK!==undefined?-Math.abs(Math.sin(WK))*12:0));const dL=WK!==undefined?Math.sin(WK)*50:0;
 const skin='#E6B894',hair='#2E2622',shirt='#7F97B8',shirtD='#6A82A3',pants='#3B3C44';const br=Math.sin(t*1.8)*3;
 ell(0,1250,220,28);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fill();ctx.translate(0,br*0.3);
 // ноги
 P([[-104,640],[-8,640],[-14+dL,1190],[-78+dL,1190],[-108+dL*0.4,860]]);F(pants);P([[8,640],[104,640],[108-dL*0.4,860],[78-dL,1190],[14-dL,1190]]);F(pants);
 S([[-50,800],[-48,880]],2.5,'rgba(0,0,0,0.25)');S([[50,800],[48,880]],2.5,'rgba(0,0,0,0.25)');
 [-1,1].forEach(s=>{const d=s<0?dL:-dL;ctx.save();ctx.translate(d,WK!==undefined?Math.max(0,Math.sin(WK*(s<0?1:-1)))*-16:0);P([[s*10,1182],[s*80,1182],[s*112,1204,s*108,1232],[s*6,1232]]);F('#1C1A1A');ctx.restore();});
 // рубашка
 P([[-40,232],[-118,252],[-128,320],[-122,520],[-120,650],[120,650],[122,520],[128,320],[118,252],[40,232]]);F(shirt);
 inside(()=>{ctx.fillStyle='rgba(20,30,60,0.15)';ctx.fillRect(34,200,140,500);});
 S([[0,300],[0,640]],4);[0,1,2,3].forEach(i=>{circ(-10,330+i*80,6);ctx.fillStyle='#EEF2F6';ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=OL;ctx.stroke();});
 rr(30,330,64,62,6);ctx.lineWidth=3.5;ctx.strokeStyle=OL;ctx.stroke();
 P([[-40,226],[-76,250],[-6,296]]);F('#E8EDF3',4);P([[40,226],[76,250],[6,296]]);F('#E8EDF3',4);
 // ремень
 P([[-122,616],[122,616],[124,652],[-124,652]]);F('#3A2620',4);rr(-22,610,44,46,5);ctx.lineWidth=5;ctx.strokeStyle='#C9A24A';ctx.stroke();
 // руки
 const pose=o.pose||'down';
 [-1,1].forEach(s=>{let pts,hand='fist';
  if(pose==='reach'&&s===-1){const r=o.reach||0;pts=[[-120,268],[lerp(-138,-120,r),lerp(470,420,r)],[lerp(-144,-250,r),lerp(660,470,r)]];hand=r>0.4?'palm':'fist';}
  else if(pose==='phone'){pts=[[s*120,268],[s*134,450],[s*40,520]];hand='fist';}
  else pts=[[s*120,268],[s*136,470],[s*142,660]];
  if(WK!==undefined&&pose==='down'){const sw=Math.sin(WK)*(s<0?-1:1);pts=[[s*120,268],[s*136+sw*30,470],[s*142+sw*70,650]];}
  const cu=o.arms&&o.arms[s<0?'l':'r'];if(cu){pts=[[s*120,268],cu.e,cu.w];hand=cu.h||'fist';}
  arm(pts,58,shirt,null,hand==='point'?'fist':hand,s,skin);if(hand==='point')pointer(pts,s,skin);
  if(s===1&&pose!=='phone'){const [ex,ey]=pts[1],[wx,wy]=pts[2];const cx0=lerp(ex,wx,0.9),cy0=lerp(ey,wy,0.9);rr(cx0-34,cy0-10,68,20,5);F('#2A2A2A',3);circ(cx0,cy0,13);F('#D9DDE2',3);}
 });
 if(pose==='phone'){ctx.save();ctx.translate(0,478);ctx.rotate(-0.08);rr(-44,-80,88,150,12);F('#1E1E24',4);rr(-36,-70,72,128,6);ctx.fillStyle='#9FD3FF';ctx.fill();
  const sc=(t*60)%40;ctx.fillStyle='rgba(255,255,255,0.8)';for(let i=0;i<5;i++){ctx.fillRect(-28,-60+i*26-sc*0.5+((i*26-sc*0.5)<-10?130:0),48,10);}
  ctx.restore();fist(-32,524,Math.PI*0.5,-1,skin);fist(36,520,Math.PI*0.5,1,skin);
  const g=ctx.createRadialGradient(0,300,10,0,300,260);g.addColorStop(0,'rgba(160,210,255,0.25)');g.addColorStop(1,'rgba(160,210,255,0)');ctx.fillStyle=g;ctx.fillRect(-260,40,520,520);}
 // шея, уши, голова
 P([[-28,176],[28,176],[32,244],[0,258],[-32,244]]);F(skin);
 const hr=o.turn||0;ctx.save();ctx.translate(hr*10,0);ctx.translate(0,200);ctx.rotate(o.tilt||0);ctx.translate(0,-200);
 [-1,1].forEach(s=>{ell(s*72,118,13,22);F(skin,4);});
 P([[-72,96],[-76,30,0,18],[76,30,72,96],[74,170,50,196],[0,214,-50,196],[-74,170,-72,96]]);F(skin);
 inside(()=>{ctx.fillStyle='rgba(60,40,40,0.10)';ctx.beginPath();ctx.ellipse(0,190,70,40,0,0,Math.PI*2);ctx.fill();});
 // глаза: маленькие радужки, тяжёлые веки
 const ex=30,ey=112,er=24,look=o.look||[-6,2],lid=Math.max(o.lid||0.42,blink(t,0.4));
 [-1,1].forEach(s=>{const cx=s*ex+hr*6;circ(cx,ey,er);ctx.fillStyle='#fff';ctx.fill();
  inside(()=>{circ(cx+look[0],ey+look[1],13);ctx.fillStyle='#5A6A72';ctx.fill();circ(cx+look[0],ey+look[1],7);ctx.fillStyle='#141010';ctx.fill();circ(cx+look[0]-4,ey+look[1]-5,3.5);ctx.fillStyle='#fff';ctx.fill();ctx.fillStyle=skin;ctx.fillRect(cx-er-2,ey-er-2,er*2+4,lid*2*er+2);});
  circ(cx,ey,er);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();
  clipCirc(cx,ey,er,()=>S([[cx-er,ey-er+lid*2*er],[cx+er,ey-er+lid*2*er+s*(o.squint?-4:0)]],4.5));
  const ang=o.angry||0.6;S([[cx-s*6,ey-er-6+ang*8],[cx+s*30,ey-er-14-ang*6]],9,hair);
  S([[cx-er*0.6,ey+er+6],[cx+er*0.6,ey+er+6]],2,'rgba(80,50,40,0.35)');});
 // нос, усы, рот
 S([[hr*6+4,128],[hr*6+14,154,hr*6+2,160]],4);
 const m=o.mouthOpen||0;
 if(m>0.05){ell(hr*6,182,18,4+m*14);ctx.fillStyle='#5A2424';ctx.fill();ctx.lineWidth=3.5;ctx.strokeStyle=OL;ctx.stroke();}else S([[hr*6-18,182],[hr*6+18,182]],4.5);
 P([[hr*6-40,170],[hr*6-30,158,hr*6,162],[hr*6+30,158,hr*6+40,170],[hr*6+20,174,hr*6,170],[hr*6-20,174,hr*6-40,170]]);F(hair,3.5);
 // волосы: короткие, залысины, седина на висках
 P([[-72,96],[-80,28,-20,16],[0,12],[20,16],[80,28,72,96],[66,70],[50,46,30,56],[14,40,0,44],[-14,40,-30,56],[-50,46,-66,70]]);F(hair);
 [-1,1].forEach(s=>{P([[s*72,96],[s*66,70],[s*60,90],[s*66,112]]);F('#8A8480',3);});
 ctx.restore();
 ctx.restore();}

// ---------- ФОНЫ (плотные) ----------
let BGC={};function cached(key,fn){if(!BGC[key]){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const pc=ctx;ctx=cv.getContext('2d');fn();ctx=pc;BGC[key]=cv;}ctx.drawImage(BGC[key],0,0);}
function frameBox(x,y,w,h,inner){rr(x,y,w,h,6);ctx.fillStyle='#7A4E34';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();rr(x+12,y+12,w-24,h-24,3);ctx.fillStyle=inner||'#F4EBDD';ctx.fill();ctx.lineWidth=3;ctx.stroke();}
function face(x,y,r,col){circ(x,y,r);ctx.fillStyle='#F1CDAE';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();ctx.beginPath();ctx.arc(x,y-r*0.2,r,Math.PI,0);ctx.fillStyle=col;ctx.fill();ctx.stroke();circ(x-r*0.3,y+r*0.1,2.5);ctx.fillStyle=OL;ctx.fill();circ(x+r*0.3,y+r*0.1,2.5);ctx.fill();S([[x-r*0.3,y+r*0.45],[x,y+r*0.6,x+r*0.3,y+r*0.45]],2.5);}
function coat(x,y,col,len){P([[x-14,y],[x+14,y],[x+64,y+60],[x+70,y+len],[x-70,y+len],[x-64,y+60]]);F(col,4);S([[x,y+20],[x,y+len]],3);S([[x-56,y+80],[x-60,y+len-20]],3,'rgba(0,0,0,0.2)');circ(x,y-6,8);ctx.fillStyle='#C9A24A';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();}
function shoe(x,y,col,s=1){P([[x,y],[x+60*s,y],[x+76*s,y+14,x+70*s,y+26],[x,y+26]]);F(col,3.5);P([[x,y+20],[x+72*s,y+20],[x+70*s,y+30],[x,y+30]]);F('#EEE',3);}
function plant(x,y,s=1){rr(x-34*s,y-60*s,68*s,64*s,8);F('#C96A4A',4);[[-30,-110,-0.7],[0,-140,0],[30,-115,0.6],[-14,-170,-0.2],[18,-160,0.3]].forEach(([dx,dy,a])=>{ctx.save();ctx.translate(x+dx*s,y+dy*s);ctx.rotate(a);ell(0,0,18*s,44*s);F('#4E9A5A',3.5);S([[0,-40*s],[0,40*s]],2,'#2E6A3A');ctx.restore();});}
function books(x,y,n,seed){let xx=x;for(let i=0;i<n;i++){const w=18+rnd(seed+i)*14,h=70+rnd(seed+i*3)*40;rr(xx,y-h,w,h,2);F(['#E06A5A','#5A8AD0','#F2C14E','#6FB8A8','#B48AD9','#E8A0B4'][Math.floor(rnd(seed+i*7)*6)],3);xx+=w+3;}}
function bgHall(t){cached('hall',()=>{
 // стены — обои с ромбиками
 let g=ctx.createLinearGradient(0,0,0,1400);g.addColorStop(0,'#D8AE88');g.addColorStop(1,'#C99C78');ctx.fillStyle=g;ctx.fillRect(0,0,W,1400);
 for(let y=150;y<1250;y+=90)for(let x=(y/90%2)*45;x<W;x+=90){P([[x,y-9],[x+7,y],[x,y+9],[x-7,y]]);ctx.fillStyle='rgba(190,120,80,0.35)';ctx.fill();}
 // карниз и потолочный свет
 ctx.fillStyle='#EADCC8';ctx.fillRect(0,0,W,120);ctx.fillStyle='#BFA58A';ctx.fillRect(0,118,W,14);
 // панели снизу
 ctx.fillStyle='#A8714E';ctx.fillRect(0,1150,W,250);ctx.strokeStyle='rgba(60,30,20,0.35)';ctx.lineWidth=4;for(let x=0;x<W;x+=120){rr(x+14,1172,92,200,6);ctx.stroke();}ctx.fillStyle='#8A5A3C';ctx.fillRect(0,1140,W,16);
 // пол
 g=ctx.createLinearGradient(0,1400,0,H);g.addColorStop(0,'#A0683F');g.addColorStop(1,'#7E4F30');ctx.fillStyle=g;ctx.fillRect(0,1400,W,H-1400);
 ctx.strokeStyle='rgba(60,30,15,0.35)';ctx.lineWidth=3;for(let y=1440;y<H;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();for(let x=((y/64)%2)*120;x<W;x+=240){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+64);ctx.stroke();}}
 ctx.fillStyle='#6A3E28';ctx.fillRect(0,1394,W,14);
 // ковёр
 rr(110,1660,860,250,30);ctx.fillStyle='#B8473E';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();rr(140,1686,800,200,20);ctx.lineWidth=6;ctx.strokeStyle='#F2D6A8';ctx.stroke();
 for(let x=190;x<920;x+=70){P([[x,1760],[x+18,1786],[x,1812],[x-18,1786]]);ctx.fillStyle='#F2C14E';ctx.fill();}
 // дверь в твою комнату
 rr(-30,470,250,930,8);ctx.fillStyle='#EFE6D8';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();rr(6,510,180,880,4);ctx.fillStyle='#F7F1E6';ctx.fill();ctx.stroke();
 rr(26,540,140,330,4);ctx.lineWidth=3;ctx.stroke();rr(26,900,140,450,4);ctx.stroke();circ(160,960,11);ctx.fillStyle='#C9A24A';ctx.fill();ctx.stroke();
 rr(36,600,120,90,10);ctx.fillStyle='#F28FA8';ctx.fill();ctx.lineWidth=3;ctx.stroke();ctx.font='900 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('НЕ',96,640);ctx.fillText('ВХОДИТЬ',96,672);
 circ(70,760,20);ctx.fillStyle='#FACC15';ctx.fill();ctx.stroke();circ(130,790,16);ctx.fillStyle='#6FB8A8';ctx.fill();ctx.stroke();
 // выключатель и розетка
 rr(250,880,44,70,6);F('#F7F1E6',3);rr(262,895,20,40,3);F('#E9E1D2',2.5);rr(250,1080,44,44,6);F('#F7F1E6',3);
 // фото семьи
 frameBox(300,250,150,180,'#BFD8E8');face(350,350,24,'#2E2622');face(400,355,20,'#6A4329');ctx.fillStyle='#7F97B8';ctx.fillRect(326,378,48,40);ctx.fillStyle='#A98BD9';ctx.fillRect(382,382,38,36);
 frameBox(470,300,120,120,'#F2D6A8');face(530,352,22,'#3B2A24');
 frameBox(330,450,110,90,'#CDE6C8');plant(385,532,0.35);
 frameBox(460,440,150,110,'#F7F1E6');ctx.font='900 18px Montserrat, Inter, sans-serif';ctx.fillStyle='#B8473E';ctx.fillText('ГРАМОТА',535,490);S([[490,510],[580,510]],3,'#C9A24A');
 // часы
 circ(800,300,100);ctx.fillStyle='#F7F1E6';ctx.fill();ctx.lineWidth=9;ctx.strokeStyle='#5A3A26';ctx.stroke();
 ctx.lineWidth=5;ctx.strokeStyle=OL;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ctx.beginPath();ctx.moveTo(800+Math.sin(a)*74,300-Math.cos(a)*74);ctx.lineTo(800+Math.sin(a)*86,300-Math.cos(a)*86);ctx.stroke();}
 ctx.font='800 28px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.textAlign='center';ctx.fillText('XII',800,250);
 // зеркало
 ell(930,640,100,150);ctx.fillStyle='#C9A24A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();ell(930,640,82,132);ctx.fillStyle='#BCD7E0';ctx.fill();ctx.lineWidth=3;ctx.stroke();S([[880,560],[940,500]],7,'rgba(255,255,255,0.6)');S([[890,610],[960,540]],4,'rgba(255,255,255,0.5)');
 // вешалка с одеждой справа
 ctx.fillStyle='#6A3E28';ctx.fillRect(700,820,380,26);ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.strokeRect(700,820,380,26);
 coat(760,850,'#2E3A4A',420);coat(890,850,'#C9473E',360);coat(1030,850,'#6E8A5A',300);
 ell(890,800,56,20);F('#3A3A44',3.5);rr(858,770,64,36,12);F('#3A3A44',3.5);
 rr(1030,1060,18,330,8);F('#5A8AD0',3);
 // обувная полка
 rr(-10,1440,250,120,6);ctx.fillStyle='#8A5A3C';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();ctx.fillStyle='#6A3E28';ctx.fillRect(-10,1495,250,10);
 shoe(10,1460,'#2A2A2A');shoe(90,1462,'#2A2A2A');shoe(160,1466,'#A98BD9',0.8);shoe(20,1515,'#C9473E',0.9);shoe(110,1515,'#5A8AD0',0.9);
 plant(290,1400,0.9);
 // комод с лампой, ключами, вазой
 rr(520,1150,330,250,8);ctx.fillStyle='#7A4E34';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();[0,1].forEach(i=>{rr(540,1176+i*104,290,84,6);ctx.stroke();circ(685,1218+i*104,9);ctx.fillStyle='#C9A24A';ctx.fill();ctx.stroke();});
 ctx.fillStyle=OL;ctx.fillRect(560,1010,12,140);P([[510,1010],[622,1010],[600,930],[532,930]]);F('#F2D48A',4);
 ell(660,1140,40,12);F('#5A8AD0',3);S([[650,1130],[662,1122],[674,1132]],3,'#C9A24A');
 rr(740,1060,50,90,14);F('#F28FA8',3.5);[[752,1040,'#FACC15'],[770,1028,'#F2F2F2'],[786,1042,'#E06A5A']].forEach(([x,y,c])=>{S([[765,1062],[x,y+8]],3,'#3E7A34');circ(x,y,13);F(c,3);});
});
 // живой свет: лампа + часы
 const lg=ctx.createRadialGradient(566,980,10,566,980,560);lg.addColorStop(0,'rgba(255,214,140,0.38)');lg.addColorStop(1,'rgba(255,214,140,0)');ctx.fillStyle=lg;ctx.fillRect(0,400,1140,1200);
 const mA=Math.PI*2*(0+t*0.004),hA=Math.PI*2*(21/12);S([[800,300],[800+Math.sin(hA)*48,300-Math.cos(hA)*48]],9);S([[800,300],[800+Math.sin(mA)*70,300-Math.cos(mA)*70]],6);S([[800,300],[800+Math.sin(t*6.28)*76,300-Math.cos(t*6.28)*76]],2.5,'#C62828');circ(800,300,9);ctx.fillStyle=OL;ctx.fill();
 const vg=ctx.createLinearGradient(0,0,0,H);vg.addColorStop(0,'rgba(40,20,30,0.18)');vg.addColorStop(1,'rgba(40,20,30,0.08)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);}
function bgRoom(t,pulse){cached('room',()=>{
 let g=ctx.createLinearGradient(0,0,0,1380);g.addColorStop(0,'#5E6496');g.addColorStop(1,'#4C5182');ctx.fillStyle=g;ctx.fillRect(0,0,W,1380);
 for(let y=120;y<1300;y+=110)for(let x=(y/110%2)*55;x<W;x+=110){circ(x,y,5);ctx.fillStyle='rgba(255,255,255,0.10)';ctx.fill();}
 // окно со шторами
 rr(600,220,380,470,10);ctx.fillStyle='#1E2448';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle='#EFE6D8';ctx.stroke();
 for(let i=0;i<26;i++){circ(620+rnd(i)*340,240+rnd(i+5)*430,2+rnd(i+9)*2.5);ctx.fillStyle='#fff';ctx.fill();}
 circ(880,330,46);ctx.fillStyle='#F4EFD6';ctx.fill();circ(898,318,40);ctx.fillStyle='#1E2448';ctx.fill();
 S([[790,220],[790,690]],10,'#EFE6D8');S([[600,455],[980,455]],10,'#EFE6D8');
 rr(560,690,460,26,6);F('#EFE6D8',4);plant(660,690,0.6);rr(860,640,60,50,6);F('#F28FA8',3);
 [[540,0],[1000,1]].forEach(([x,s])=>{P([[x,190],[x+80,190],[x+70+(s?-10:30),760],[x-10+(s?40:0),760]]);F('#F28FA8',4);for(let k=1;k<4;k++)S([[x+k*20,200],[x+k*20+(s?-8:8),750]],3,'rgba(0,0,0,0.15)');});
 ctx.fillStyle='#C9A24A';ctx.fillRect(520,180,540,12);
 // гирлянда
 ctx.beginPath();ctx.moveTo(0,140);for(let x=0;x<=W;x+=20)ctx.lineTo(x,140+Math.sin(x/W*Math.PI*3)*30+30);ctx.lineWidth=3;ctx.strokeStyle='#2A2A3A';ctx.stroke();
 // постеры
 rr(60,240,200,270,6);F('#F2C14E',4);circ(160,350,60);F('#E06A5A',4);ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.textAlign='center';ctx.fillText('K-POP',160,470);
 rr(290,300,160,200,6);F('#6FB8A8',4);P([[330,460],[370,360],[410,460]]);F('#F7F1E6',3);circ(410,350,18);F('#FACC15',3);
 // полка с книгами и игрушками
 ctx.fillStyle='#8A5A3C';ctx.fillRect(40,620,420,20);ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.strokeRect(40,620,420,20);books(60,620,8,3);
 circ(370,590,28);F('#E8D4B8',3.5);circ(352,560,12);F('#E8D4B8',3);circ(388,560,12);F('#E8D4B8',3);circ(362,588,3);ctx.fillStyle=OL;ctx.fill();circ(378,588,3);ctx.fill();
 rr(410,560,40,60,6);F('#F28FA8',3);
 // стол с лампой и рюкзаком
 rr(620,960,420,24,4);F('#B8875E',4);ctx.fillStyle='#8A5A3C';ctx.fillRect(640,984,22,400);ctx.fillRect(1000,984,22,400);
 rr(860,880,140,82,8);F('#3A3A44',3.5);rr(870,890,120,62,4);ctx.fillStyle='#5A8AD0';ctx.fill();
 S([[700,960],[690,860],[740,830]],8,'#2A2A3A');P([[720,840],[790,810],[800,850],[740,870]]);F('#FACC15',3.5);
 books(640,960,4,11);rr(780,930,60,30,4);F('#F7F1E6',3);
 rr(880,1250,150,170,30);F('#E06A5A',4);rr(910,1300,90,60,10);F('#C9473E',3);S([[900,1260],[930,1200],[980,1200],[1010,1260]],8,'#2A2A3A');
 ctx.fillStyle='#3A3E66';ctx.fillRect(0,1380,W,H-1380);
 rr(160,1560,760,320,40);ctx.fillStyle='#B48AD9';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();for(let x=200;x<900;x+=60){circ(x,1720,10);ctx.fillStyle='rgba(255,255,255,0.4)';ctx.fill();}
 // кровать
 rr(20,1040,120,420,10);F('#8A5A3C',5);
 rr(60,1110,820,140,16);F('#6FB8A8',5);for(let x=90;x<860;x+=70){P([[x,1130],[x+30,1160],[x,1190],[x-30,1160]]);ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fill();}
 rr(60,1240,820,70,10);F('#F2ECE2',5);
 rr(40,1300,860,140,10);F('#8A5A3C',5);ctx.fillStyle='#6A3E28';ctx.fillRect(70,1440,24,120);ctx.fillRect(840,1440,24,120);
 rr(90,1050,230,100,40);F('#F7F1E6',5);
 // зайка на кровати
 ell(420,1100,40,46);F('#F7F1E6',4);ell(400,1040,12,34,-0.2);F('#F7F1E6',3.5);ell(440,1040,12,34,0.2);F('#F7F1E6',3.5);circ(408,1094,3.5);ctx.fillStyle=OL;ctx.fill();circ(432,1094,3.5);ctx.fill();ell(420,1108,6,4);ctx.fillStyle='#F28FA8';ctx.fill();
 shoe(260,1600,'#F28FA8',0.9);shoe(340,1606,'#F28FA8',0.9);
});
 // гирлянда мигает
 for(let x=20;x<=W;x+=60){const y=140+Math.sin(x/W*Math.PI*3)*30+30;const on=0.6+0.4*Math.sin(t*3+x);circ(x,y+10,9);ctx.fillStyle=['#FACC15','#F28FA8','#6FB8A8','#F2C14E'][(x/60|0)%4];ctx.globalAlpha=on;ctx.fill();ctx.globalAlpha=1;const g=ctx.createRadialGradient(x,y+10,2,x,y+10,40);g.addColorStop(0,`rgba(255,220,150,${0.35*on})`);g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;ctx.fillRect(x-40,y-30,80,80);}
 const mg=ctx.createLinearGradient(600,690,300,1500);mg.addColorStop(0,'rgba(190,210,255,0.22)');mg.addColorStop(1,'rgba(190,210,255,0)');ctx.fillStyle=mg;P([[600,700],[980,700],[760,1600],[120,1600]]);ctx.fill();
 const gl=ctx.createRadialGradient(470,1305,10,470,1305,260+pulse*160);gl.addColorStop(0,`rgba(150,210,255,${0.3+pulse*0.6})`);gl.addColorStop(1,'rgba(150,210,255,0)');ctx.fillStyle=gl;ctx.fillRect(100,1000,760,600);
 ctx.fillStyle=`rgba(200,235,255,${0.4+pulse*0.6})`;ctx.fillRect(380,1296,180,10);}
