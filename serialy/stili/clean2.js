// ===== «Чистый вектор» v2: силуэты, формы голов, 10 эмоций, позы, вид сбоку, поворот 3/4 =====
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hex(c){if(c.startsWith('rgb'))return c.match(/[\d.]+/g).slice(0,3).map(Number);c=c.replace('#','');return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16));}
function sh(c,k){return 'rgb('+hex(c).map(v=>Math.round(clamp(v*k,0,255))).join(',')+')';}
function lt(c,k){return 'rgb('+hex(c).map(v=>Math.round(v+(255-v)*k)).join(',')+')';}
function ell(x,y,rx,ry,r){ctx.beginPath();ctx.ellipse(x,y,Math.abs(rx),Math.abs(ry),r||0,0,Math.PI*2);}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function poly(p){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();}
let OLW=7;const OL='#1E1A24';let RIM='rgba(150,195,255,0.75)';
function F(c,w){ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w===undefined?OLW:w;ctx.strokeStyle=OL;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();}
function L(p,w,c){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=w;ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
function seg(p,len,a){return [p[0]+Math.sin(a)*len,p[1]+Math.cos(a)*len];}
function off(p,d){return p.map(([x,y])=>[x+d,y]);}
// труба с тенью справа, бликом и цветным контур-светом слева
function tube(p,w,col,o){L(p,w+OLW*2,OL);L(p,w,col);L(off(p,w*0.27),w*0.3,sh(col,0.8));ctx.save();ctx.globalAlpha=0.4;L(off(p,-w*0.2),w*0.12,lt(col,0.5));ctx.restore();L(off(p,-w*0.41),w*0.07,RIM);if(o&&o.puffer){for(let k=1;k<4;k++){const a=p[0],b=p[p.length-1],m=[a[0]+(b[0]-a[0])*k/4,a[1]+(b[1]-a[1])*k/4];const dx=b[1]-a[1],dy=-(b[0]-a[0]),l=Math.hypot(dx,dy)||1;L([[m[0]-dx/l*w*0.45,m[1]-dy/l*w*0.45],[m[0]+dx/l*w*0.45,m[1]+dy/l*w*0.45]],3,sh(col,0.7));}}}
// кисть: open / fist / point / hold
function hand(x,y,u,a,skin,g){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);const s=u*0.3;
 if(g==='point'){rr(-s*0.75,-s*0.4,s*1.5,s*1.4,s*0.5);F(skin);rr(-s*0.2,s*0.8,s*0.4,s*1.3,s*0.2);F(skin);L([[-s*0.6,s*0.35],[s*0.5,s*0.35]],3,'rgba(90,40,40,0.5)');}
 else if(g==='fist'||g==='hold'){rr(-s*0.8,-s*0.4,s*1.6,s*1.45,s*0.55);F(skin);[-0.35,0.05,0.45].forEach(k=>L([[k*s,s*0.55],[k*s,s*1.0]],3,'rgba(90,40,40,0.5)'));ell(-s*0.75,s*0.2,s*0.3,s*0.42,0.4);F(skin);}
 else {rr(-s*0.75,-s*0.35,s*1.5,s*1.9,s*0.6);F(skin);[-0.35,0.05,0.45].forEach(k=>L([[k*s,s*0.85],[k*s,s*1.45]],3,'rgba(90,40,40,0.5)'));ell(-s*0.8,s*0.35,s*0.28,s*0.48,0.55);F(skin);}
 ctx.restore();}
// ---------- эмоции ----------
const EMO={
 calm:{b:[0,0],eye:1,mouth:'line'},laugh:{b:[0,-0.04],eye:'happy',mouth:'grin',blush:1},surprise:{b:[0,-0.1],eye:1.2,pup:0.2,mouth:'o'},
 horror:{b:[-0.35,-0.08],eye:1.25,pup:0.16,mouth:'scream',sweat:1,lines:1},angry:{b:[0.4,0.03],eye:0.75,mouth:'teeth',vein:1},
 sly:{b:[0.15,0,'raise'],eye:0.6,lid:0.45,mouth:'smirk'},cry:{b:[-0.35,-0.04],eye:0.9,mouth:'wail',tears:1},
 disgust:{b:[0.3,0.02],eye:0.7,squint:1,mouth:'wavy',green:1},suspicious:{b:[0.2,0.0],eye:0.8,lid:0.4,look:0.6,mouth:'side'},
 relief:{b:[-0.15,-0.02],eye:'closed',mouth:'smile',sweat:1}};
const EMO_RU={calm:'спокойствие',laugh:'смех',surprise:'удивление',horror:'ужас',angry:'злость',sly:'хитрость',cry:'слёзы',disgust:'отвращение',suspicious:'подозрение',relief:'облегчение'};
// ---------- голова ----------
const HEADS={square:{jaw:0.37,jy:0.3,chin:0.2,len:1.0,cheek:0.39},long:{jaw:0.3,jy:0.32,chin:0.06,len:1.1,cheek:0.36},round:{jaw:0.4,jy:0.22,chin:0.24,len:0.95,cheek:0.42},heart:{jaw:0.28,jy:0.28,chin:0.04,len:1.0,cheek:0.41}};
function facePath(cx,cy,u,hs,turn){const k=HEADS[hs],sl=1-Math.max(0,turn)*0.3,sr=1-Math.max(0,-turn)*0.3,cb=cy+k.len*u*0.5;
 ctx.beginPath();ctx.moveTo(cx-k.cheek*u*sl,cy-u*0.08);ctx.quadraticCurveTo(cx-k.cheek*u*sl,cy-u*0.6,cx+turn*u*0.04,cy-u*0.6);ctx.quadraticCurveTo(cx+k.cheek*u*sr,cy-u*0.6,cx+k.cheek*u*sr,cy-u*0.08);
 ctx.quadraticCurveTo(cx+k.cheek*u*sr*1.02,cy+k.jy*u,cx+k.jaw*u*sr,cy+k.jy*u+u*0.05);ctx.quadraticCurveTo(cx+(k.chin*u+u*0.04)*sr+turn*u*0.08,cb,cx+turn*u*0.1,cb);ctx.quadraticCurveTo(cx-(k.chin*u+u*0.04)*sl+turn*u*0.08,cb,cx-k.jaw*u*sl,cy+k.jy*u+u*0.05);ctx.quadraticCurveTo(cx-k.cheek*u*sl*1.02,cy+k.jy*u,cx-k.cheek*u*sl,cy-u*0.08);ctx.closePath();}
function hairBack(cx,cy,u,o,turn){const c=o.hair;if(o.hairS==='long'){[-1,1].forEach(sd=>{ctx.beginPath();ctx.moveTo(cx+sd*u*0.3,cy-u*0.5);ctx.quadraticCurveTo(cx+sd*u*0.62,cy-u*0.2,cx+sd*u*0.58,cy+u*0.6);ctx.quadraticCurveTo(cx+sd*u*0.55,cy+u*1.05,cx+sd*u*0.38,cy+u*1.0);ctx.quadraticCurveTo(cx+sd*u*0.3,cy+u*0.4,cx+sd*u*0.3,cy-u*0.5);F(c);L([[cx+sd*u*0.46,cy],[cx+sd*u*0.46,cy+u*0.8]],3,sh(c,0.8));});}}
function hairFront(cx,cy,u,o,turn,t){const c=o.hair,tx=turn*u*0.08;
 if(o.hairS==='spiky'){const P=[[-0.46,-0.05],[-0.56,-0.48],[-0.38,-0.5],[-0.46,-0.82],[-0.18,-0.66],[-0.12,-0.98],[0.06,-0.7],[0.26,-0.94],[0.3,-0.62],[0.56,-0.66],[0.46,-0.05],[0.34,-0.36],[0.1,-0.3],[-0.1,-0.42],[-0.3,-0.3]];poly(P.map(([a,b],i)=>[cx+a*u+tx+(i>2&&i<10?Math.sin(t*3+i)*u*0.01:0),cy+b*u]));F(c);L([[cx-u*0.12+tx,cy-u*0.6],[cx+u*0.02+tx,cy-u*0.45]],3,lt(c,0.45));L([[cx+u*0.2+tx,cy-u*0.7],[cx+u*0.26+tx,cy-u*0.5]],3,lt(c,0.45));}
 else if(o.hairS==='side'){ctx.beginPath();ctx.moveTo(cx-u*0.42+tx,cy-u*0.02);ctx.quadraticCurveTo(cx-u*0.5+tx,cy-u*0.78,cx+tx,cy-u*0.74);ctx.quadraticCurveTo(cx+u*0.52+tx,cy-u*0.74,cx+u*0.43+tx,cy-u*0.06);ctx.quadraticCurveTo(cx+u*0.3+tx,cy-u*0.48,cx-u*0.12+tx,cy-u*0.46);ctx.quadraticCurveTo(cx-u*0.3+tx,cy-u*0.42,cx-u*0.42+tx,cy-u*0.02);F(c);L([[cx-u*0.14+tx,cy-u*0.72],[cx+u*0.05+tx,cy-u*0.5]],3,lt(c,0.3));L([[cx+u*0.18+tx,cy-u*0.68],[cx+u*0.3+tx,cy-u*0.45]],3,lt(c,0.3));}
 else if(o.hairS==='long'){ctx.beginPath();ctx.moveTo(cx-u*0.48+tx,cy+u*0.15);ctx.quadraticCurveTo(cx-u*0.56+tx,cy-u*0.78,cx+u*0.05+tx,cy-u*0.74);ctx.quadraticCurveTo(cx+u*0.58+tx,cy-u*0.72,cx+u*0.48+tx,cy+u*0.15);ctx.quadraticCurveTo(cx+u*0.42+tx,cy-u*0.3,cx+u*0.2+tx,cy-u*0.36);ctx.lineTo(cx+u*0.05+tx,cy-u*0.26);ctx.lineTo(cx-u*0.08+tx,cy-u*0.38);ctx.quadraticCurveTo(cx-u*0.4+tx,cy-u*0.38,cx-u*0.48+tx,cy+u*0.15);F(c);L([[cx-u*0.25+tx,cy-u*0.66],[cx-u*0.36+tx,cy-u*0.2]],3,lt(c,0.4));
  rr(cx+u*0.38+tx,cy-u*0.5,u*0.2,u*0.13,u*0.06);F(o.scrunch||'#F2C24A',4);}
 else if(o.hairS==='curly'){for(let i=0;i<12;i++){const a=Math.PI*(1.0+i/11),r=u*0.48;ell(cx+Math.cos(a)*r+tx,cy-u*0.18+Math.sin(a)*r*0.9,u*0.15,u*0.13);F(c,5);}
  if(o.cap){ctx.beginPath();ctx.arc(cx+tx,cy-u*0.3,u*0.46,Math.PI,0);ctx.closePath();F(o.cap);rr(cx-u*0.62+tx,cy-u*0.38,u*0.32,u*0.11,u*0.05);F(sh(o.cap,0.8));ell(cx+tx,cy-u*0.76,u*0.05,u*0.03);F(sh(o.cap,0.8),3);L([[cx+tx,cy-u*0.74],[cx+tx,cy-u*0.32]],3,'rgba(0,0,0,0.25)');}}}
function headF(cx,cy,u,o,emo,t,turn){turn=turn||0;const e=EMO[emo||'calm'],s=o.skin,k=HEADS[o.headS||'square'];const blink=((t*0.6+(o.ph||0))%3.4)<0.08&&typeof e.eye==='number';
 hairBack(cx,cy,u,o,turn);
 // уши
 [-1,1].forEach(sd=>{if(sd*turn>0.4)return;const ex=cx+sd*k.cheek*u*(1-Math.max(0,sd*-turn)*0)+turn*u*0.05;ell(ex,cy+u*0.04,u*0.11,u*0.15);F(s);ctx.beginPath();ctx.arc(ex,cy+u*0.04,u*0.06,sd>0?-1.2:1.9,sd>0?1.2:4.4);ctx.lineWidth=3;ctx.strokeStyle='rgba(200,110,110,0.8)';ctx.stroke();
  if(o.earbud&&sd>0){ell(ex+u*0.02,cy+u*0.06,u*0.05,u*0.06);F('#fff',3);}if(o.earring){ctx.beginPath();ctx.arc(ex,cy+u*0.24,u*0.06,0,7);ctx.lineWidth=5;ctx.strokeStyle='#E8B020';ctx.stroke();}});
 facePath(cx,cy,u,o.headS||'square',turn);F(s);
 ctx.save();facePath(cx,cy,u,o.headS||'square',turn);ctx.clip();poly([[cx+u*0.18,cy-u],[cx+u,cy-u],[cx+u,cy+u],[cx+u*0.08,cy+u]]);ctx.fillStyle='rgba(120,60,50,0.12)';ctx.fill();L([[cx-k.cheek*u+u*0.02,cy-u*0.4],[cx-k.cheek*u+u*0.02,cy+u*0.2]],u*0.05,RIM);if(e.green){ctx.fillStyle='rgba(120,200,90,0.25)';ctx.fillRect(cx-u,cy+u*0.1,u*2,u);}ctx.restore();
 if(o.freckles)for(let i=0;i<14;i++){const sd=i<7?-1:1;ctx.beginPath();ctx.arc(cx+sd*(u*0.17+rnd(i)*u*0.12)+turn*u*0.1,cy+u*0.14+rnd(i+20)*u*0.08,2.4,0,7);ctx.fillStyle='rgba(170,90,60,0.7)';ctx.fill();}
 if(e.blush)[-1,1].forEach(sd=>{ell(cx+sd*u*0.25+turn*u*0.1,cy+u*0.2,u*0.09,u*0.04);ctx.fillStyle='rgba(255,110,130,0.45)';ctx.fill();});
 // глаза
 const ey=cy-u*0.02,eo=u*0.17,typ=o.eyeT||'normal';let er=u*(typ==='big'?0.115:typ==='small'?0.075:0.095);
 [-1,1].forEach(sd=>{const far=sd*turn>0,x=cx+sd*eo*(far?0.8:1)+turn*u*0.12,sx=far?0.78:1;
  if(e.eye==='happy'){ctx.beginPath();ctx.arc(x,ey+er*0.3,er*0.9,Math.PI*1.15,Math.PI*1.85);ctx.lineWidth=OLW*0.8;ctx.strokeStyle=OL;ctx.stroke();}
  else if(e.eye==='closed'||blink){ctx.beginPath();ctx.arc(x,ey-er*0.2,er*0.9,0.2,Math.PI-0.2);ctx.lineWidth=OLW*0.8;ctx.strokeStyle=OL;ctx.stroke();}
  else{const op=e.eye*(typ==='narrow'?0.72:1)*((e.squint&&sd<0)?0.5:1),ry=er*op;ell(x,ey,er*sx,ry);ctx.fillStyle='#fff';ctx.fill();ctx.save();ell(x,ey,er*sx,ry);ctx.clip();const lx=((e.look||0)+(o.look||0))*er*0.4,pr=e.pup||(o.pupil||0.3);
   ell(x+lx,ey+er*0.05,er*0.62*sx,er*0.62);ctx.fillStyle=o.iris;ctx.fill();ell(x+lx,ey+er*0.05,er*pr*sx,er*pr);ctx.fillStyle='#0E0A10';ctx.fill();ell(x+lx-er*0.22,ey-er*0.18,er*0.17,er*0.17);ctx.fillStyle='#fff';ctx.fill();
   const lid=(e.lid||0)+(typ==='narrow'?0.3:0);if(lid>0){ctx.fillStyle=s;ctx.fillRect(x-er,ey-er*1.1,er*2,er*2*lid);}ctx.restore();ell(x,ey,er*sx,ry);ctx.lineWidth=OLW*0.72;ctx.strokeStyle=OL;ctx.stroke();
   if(lid>0)L([[x-er*sx,ey-ry+er*2*lid*0.9],[x+er*sx,ey-ry+er*2*lid*0.9]],OLW*0.8,OL);
   if(typ==='big')[0,1,2].forEach(j=>L([[x+sd*er*(0.3+j*0.3),ey-ry*0.9],[x+sd*er*(0.5+j*0.35),ey-ry*1.35]],3,OL));}
  // брови
  let [ba,bd,raise]=e.b;const by=ey-er*1.15-u*0.05+bd*u;let a=sd*ba;if(raise==='raise'&&sd<0){a=0.25;}
  ctx.save();ctx.translate(x,by-(raise==='raise'&&sd<0?u*0.06:0));ctx.rotate(a);rr(-er*1.05*sx,-u*0.022,er*2.1*sx,u*(o.browW||0.042),u*0.02);ctx.fillStyle=sh(o.hair,0.55);ctx.fill();ctx.restore();});
 if(o.glasses){[-1,1].forEach(sd=>{const far=sd*turn>0,x=cx+sd*eo*(far?0.8:1)+turn*u*0.12;rr(x-er*1.45,ey-er*1.3,er*2.9,er*2.5,er*0.7);ctx.lineWidth=OLW*0.85;ctx.strokeStyle='#3A2A50';ctx.stroke();});L([[cx-eo+er*1.45+turn*u*0.12,ey],[cx+eo-er*1.45+turn*u*0.12,ey]],OLW*0.8,'#3A2A50');}
 // нос
 const nx=cx+turn*u*0.2;ell(nx+u*0.02,cy+u*0.19,u*0.05,u*0.09);ctx.fillStyle='rgba(150,80,60,0.22)';ctx.fill();L([[nx+u*0.03,cy+u*0.11],[nx+u*0.06+turn*u*0.04,cy+u*0.25],[nx-u*0.01,cy+u*0.27]],3,'rgba(120,60,50,0.5)');
 // рот
 const mx=cx+turn*u*0.14,my=cy+u*0.37,mw=u*0.1,talk=o.talk?Math.abs(Math.sin(t*14)):0;ctx.lineWidth=OLW*0.7;ctx.strokeStyle=OL;
 const m=talk>0.35&&e.mouth==='line'?'o':e.mouth;
 if(m==='line'){L([[mx-mw*0.8,my],[mx+mw*0.8,my]],OLW*0.7,OL);}
 else if(m==='smile'){ctx.beginPath();ctx.arc(mx,my-u*0.04,mw,0.3,Math.PI-0.3);ctx.stroke();}
 else if(m==='grin'){ctx.beginPath();ctx.moveTo(mx-mw*1.3,my-u*0.02);ctx.quadraticCurveTo(mx,my+u*0.16,mx+mw*1.3,my-u*0.02);ctx.closePath();F('#5A2028',4);ctx.save();ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(mx-mw*1.3,my-u*0.03,mw*2.6,u*0.04);ell(mx,my+u*0.1,mw*0.6,u*0.04);ctx.fillStyle='#E07080';ctx.fill();ctx.restore();}
 else if(m==='o'){ell(mx,my,mw*0.5,u*0.05);F('#5A2028',4);}
 else if(m==='scream'){ell(mx,my+u*0.04,mw*0.75,u*0.11);F('#5A2028',4);ctx.save();ell(mx,my+u*0.04,mw*0.75,u*0.11);ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(mx-mw,my-u*0.08,mw*2,u*0.04);ell(mx,my+u*0.13,mw*0.5,u*0.04);ctx.fillStyle='#E07080';ctx.fill();ctx.restore();}
 else if(m==='teeth'){rr(mx-mw*1.1,my-u*0.03,mw*2.2,u*0.07,u*0.02);F('#fff',4);for(let j=-2;j<=2;j++)L([[mx+j*mw*0.42,my-u*0.03],[mx+j*mw*0.42,my+u*0.04]],2,OL);}
 else if(m==='smirk'){ctx.beginPath();ctx.moveTo(mx-mw,my+u*0.01);ctx.quadraticCurveTo(mx+mw*0.2,my+u*0.03,mx+mw*1.3,my-u*0.05);ctx.stroke();}
 else if(m==='wail'){ctx.beginPath();ctx.moveTo(mx-mw,my+u*0.05);ctx.quadraticCurveTo(mx-mw*0.5,my-u*0.03,mx,my);ctx.quadraticCurveTo(mx+mw*0.5,my-u*0.03,mx+mw,my+u*0.05);ctx.quadraticCurveTo(mx,my+u*0.13,mx-mw,my+u*0.05);F('#5A2028',4);}
 else if(m==='wavy'){ctx.beginPath();ctx.moveTo(mx-mw,my);for(let j=1;j<=4;j++)ctx.quadraticCurveTo(mx-mw+(j-0.5)*mw*0.5,my+(j%2?-1:1)*u*0.03,mx-mw+j*mw*0.5,my);ctx.stroke();}
 else if(m==='side'){L([[mx-mw*0.3,my+u*0.01],[mx+mw*0.9,my-u*0.01]],OLW*0.7,OL);}
 // капли, слёзы, линии
 if(e.sweat){const sx=cx+k.cheek*u*0.95,sy=cy-u*0.2+((t*0.5)%1)*u*0.25;ctx.beginPath();ctx.moveTo(sx,sy-u*0.06);ctx.quadraticCurveTo(sx+u*0.05,sy+u*0.03,sx,sy+u*0.05);ctx.quadraticCurveTo(sx-u*0.05,sy+u*0.03,sx,sy-u*0.06);F('#A8DCFF',3);}
 if(e.tears)[-1,1].forEach(sd=>{const x=cx+sd*eo+turn*u*0.12;rr(x-u*0.03,ey+er*0.6,u*0.06,u*0.32+Math.sin(t*4+sd)*u*0.03,u*0.03);ctx.fillStyle='rgba(120,190,255,0.9)';ctx.fill();});
 if(e.vein){const vx=cx+u*0.28,vy=cy-u*0.42;[[0,0,0.08,-0.06],[0,0,-0.06,-0.08],[0,0,0.06,0.07],[0,0,-0.07,0.06]].forEach(([a,b,c2,d])=>L([[vx+c2*u*0.3,vy+d*u*0.3],[vx+c2*u,vy+d*u]],4,'#E8302A'));}
 if(e.lines){[-1,1].forEach(sd=>{for(let j=0;j<3;j++)L([[cx+sd*u*(0.62+j*0.05),cy-u*(0.3-j*0.2)],[cx+sd*u*(0.78+j*0.05),cy-u*(0.36-j*0.2)]],4,OL);});}
 hairFront(cx,cy,u,o,turn,t);}
// ---------- фигура ----------
const POSES={
 stand:{la:[-0.1,0.12],ra:[0.1,-0.12],ll:[-0.04,0],rl:[0.04,0],lh:'open',rh:'open'},
 walk:(t)=>{const s=Math.sin(t*5);return {la:[-0.1+s*0.35,0.25],ra:[0.1+s*0.35,-0.25],ll:[s*0.28,Math.max(0,-s)*0.4],rl:[-s*0.28,Math.max(0,s)*0.4],lh:'open',rh:'open',bob:Math.abs(s)*0.04};},
 run:(t)=>{const s=Math.sin(t*8);return {la:[-0.25+s*0.18,1.7],ra:[0.25+s*0.18,-1.7],ll:[s*0.6,0.4+Math.max(0,-s)*0.9],rl:[-s*0.6,0.4+Math.max(0,s)*0.9],lh:'fist',rh:'fist',lean:0.12,bob:Math.abs(s)*0.08};},
 look:{la:[-0.12,0.15],ra:[0.12,-0.15],ll:[-0.04,0],rl:[0.06,0],lh:'open',rh:'open',turn:-0.8},
 pockets:{la:[-0.32,0.95],ra:[0.32,-0.95],ll:[-0.06,0],rl:[0.08,0],lh:'none',rh:'none',shrug:0.04},
 phone:{la:[-0.1,0.12],ra:[0.25,-2.4],ll:[-0.04,0],rl:[0.04,0],lh:'open',rh:'hold',phone:1,headDown:1},
 point:{la:[-0.1,0.12],ra:[2.3,0.1],ll:[-0.06,0],rl:[0.08,0],lh:'open',rh:'point'},
 head:{la:[-2.4,-1.9],ra:[2.4,1.9],ll:[-0.06,0],rl:[0.06,0],lh:'open',rh:'open'}};
function person(x,y,size,o,t,poseName,emo,turnOverride){const P0=POSES[poseName||'stand'];const P=typeof P0==='function'?P0(t):P0;const u=size/6.2,b=o.build||1,br=Math.sin(t*2+(o.ph||0))*u*0.015;
 const hipY=y-u*3.05+(P.bob||0)*u*-1+br*0,ty=hipY-u*2.0+br,ny=ty-u*0.1-(P.shrug||0)*u*-1,hy=ny-u*0.55;const sw=u*0.9*b,ww=u*0.72*b,hw=u*0.82*b,aw=u*0.4*Math.min(b,1.2),lw=u*0.46*Math.sqrt(b);
 ell(x,y+u*0.04,u*1.1*b,u*0.12);ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fill();
 // ноги
 [[-1,P.ll],[1,P.rl]].forEach(([sd,[a1,a2]])=>{const hp=[x+sd*u*0.36*b,hipY];const kn=seg(hp,u*1.5,a1),an2=seg(kn,u*1.4*(1-a2*0.22),a1*0.35);tube([hp,kn,an2],lw,o.bot);L([[kn[0]-lw*0.25,kn[1]-u*0.05],[kn[0]+lw*0.2,kn[1]+u*0.02]],3,sh(o.bot,0.65));
  ctx.save();ctx.translate(an2[0],an2[1]);rr(-u*0.36+sd*u*0.06,-u*0.12,u*0.72,u*0.3,u*0.13);F(o.shoe);L([[-u*0.3+sd*u*0.06,u*0.1],[u*0.36+sd*u*0.06,u*0.1]],5,sh(o.shoe,0.7));L([[-u*0.1+sd*u*0.06,-u*0.06],[u*0.08+sd*u*0.06,-u*0.02]],3,o.lace||'#E8302A');ctx.restore();});
 ctx.save();if(P.lean){ctx.translate(x,hipY);ctx.rotate(P.lean);ctx.translate(-x,-hipY);}
 // рюкзак сзади
 if(o.backpack){rr(x-sw*0.95,ty+u*0.2,sw*1.9,u*1.6,u*0.3);F(o.backpack);}
 // туловище-трапеция
 const torso=()=>{ctx.beginPath();ctx.moveTo(x-sw+u*0.15,ty);ctx.quadraticCurveTo(x-sw-u*0.05,ty+u*0.05,x-sw,ty+u*0.45);ctx.quadraticCurveTo(x-ww,ty+u*1.2,x-hw,hipY+u*0.12);ctx.lineTo(x+hw,hipY+u*0.12);ctx.quadraticCurveTo(x+ww,ty+u*1.2,x+sw,ty+u*0.45);ctx.quadraticCurveTo(x+sw+u*0.05,ty+u*0.05,x+sw-u*0.15,ty);ctx.closePath();};
 torso();F(o.top);ctx.save();torso();ctx.clip();poly([[x+sw*0.45,ty-u],[x+sw*2,ty-u],[x+sw*2,hipY+u],[x+hw*0.35,hipY+u]]);ctx.fillStyle=sh(o.top,0.84);ctx.fill();L([[x-sw+u*0.06,ty+u*0.4],[x-ww+u*0.04,ty+u*1.2],[x-hw+u*0.06,hipY]],u*0.06,RIM);
 if(o.puffer){for(let k=1;k<6;k++)L([[x-sw*1.2,ty+k*u*0.36],[x+sw*1.2,ty+k*u*0.36+u*0.04]],4,sh(o.top,0.7));}
 L([[x-ww*0.6,hipY-u*0.5],[x-ww*0.2,hipY-u*0.38]],3,sh(o.top,0.7));L([[x+ww*0.3,hipY-u*0.6],[x+ww*0.6,hipY-u*0.45]],3,sh(o.top,0.7));ctx.restore();
 if(o.topT==='jacket'){poly([[x-u*0.26,ty+u*0.02],[x+u*0.26,ty+u*0.02],[x+u*0.3,hipY+u*0.12],[x-u*0.3,hipY+u*0.12]]);F(o.inner||'#F4EEE2');poly([[x-u*0.26,ty],[x-u*0.5,ty+u*0.05],[x-u*0.3,ty+u*0.6]]);F(sh(o.top,0.9));poly([[x+u*0.26,ty],[x+u*0.5,ty+u*0.05],[x+u*0.3,ty+u*0.6]]);F(sh(o.top,0.9));
  (o.badges||[]).forEach(([dx,dy,c],i)=>{ell(x+dx*u,ty+dy*u,u*0.08,u*0.08);F(c,4);ell(x+dx*u-u*0.02,ty+dy*u-u*0.02,u*0.025,u*0.025);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();});}
 else{rr(x-sw*0.5,hipY-u*0.72,sw*1.0,u*0.6,u*0.2);F(sh(o.top,0.86));ctx.beginPath();ctx.moveTo(x-u*0.36,ty+u*0.03);ctx.quadraticCurveTo(x,ty+u*0.38,x+u*0.36,ty+u*0.03);ctx.lineWidth=OLW;ctx.strokeStyle=OL;ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-sw*0.7,ty+u*0.04);ctx.quadraticCurveTo(x,ty-u*0.24,x+sw*0.7,ty+u*0.04);ctx.lineWidth=OLW;ctx.strokeStyle=OL;ctx.stroke();[-1,1].forEach(sd=>{L([[x+sd*u*0.14,ty+u*0.2],[x+sd*u*0.16,ty+u*0.72]],u*0.045,'#fff');ell(x+sd*u*0.16,ty+u*0.76,u*0.045,u*0.045);F('#fff',3);});}
 rr(x-hw,hipY-u*0.02,hw*2,u*0.18,u*0.08);F(sh(o.top,0.8));
 if(o.backpack){[-1,1].forEach(sd=>{L([[x+sd*sw*0.55,ty+u*0.02],[x+sd*sw*0.62,ty+u*1.3]],u*0.16+OLW*2,OL);L([[x+sd*sw*0.55,ty+u*0.02],[x+sd*sw*0.62,ty+u*1.3]],u*0.16,o.backpack);});const kx=x+sw*0.62,ky=ty+u*1.3,sws=Math.sin(t*4)*0.3;ctx.save();ctx.translate(kx,ky);ctx.rotate(sws);L([[0,0],[0,u*0.2]],3,OL);ctx.translate(0,u*0.28);poly([...Array(10)].map((_,i)=>{const a=i/10*Math.PI*2-Math.PI/2,r=i%2?u*0.05:u*0.11;return [Math.cos(a)*r,Math.sin(a)*r];}));F('#F2C24A',3);ctx.restore();}
 // шея, голова
 rr(x-u*0.15,ny-u*0.12,u*0.3,u*0.28,u*0.08);F(sh(o.skin,0.88));
 const turn=turnOverride!==undefined?turnOverride:(P.turn||0);
 ctx.save();if(P.headDown){ctx.translate(x,ny);ctx.rotate(0.08);ctx.translate(-x,-ny);}headF(x,hy,u,Object.assign({},o,P.headDown?{look:0.1}:{}),emo,t,turn);ctx.restore();
 // руки
 [[-1,P.la,P.lh],[1,P.ra,P.rh]].forEach(([sd,[a1,a2],g])=>{const sp=[x+sd*sw*0.86,ty+u*0.32];const el=seg(sp,u*1.2,a1),wr=seg(el,u*1.1,a1+a2);tube([sp,el,wr],aw,o.top,o);
  const cuff=seg(el,u*0.95,a1+a2);L([cuff,seg(cuff,u*0.15,a1+a2)],aw*1.08+OLW*2,OL);L([cuff,seg(cuff,u*0.15,a1+a2)],aw*1.08,sh(o.top,0.85));
  L([seg(sp,u*1.05,a1),seg(sp,u*1.3,a1)].map(([px,py])=>[px+sd*aw*0.1,py]),3,sh(o.top,0.65));
  if(g!=='none'){const hp=seg(wr,u*0.12,a1+a2);hand(hp[0],hp[1],u,-(a1+a2),o.skin,g);if(o.watch&&sd<0){const wp=seg(el,u*0.92,a1+a2);ell(wp[0],wp[1],aw*0.62,aw*0.35);F('#2A2A32',4);ell(wp[0],wp[1],aw*0.25,aw*0.25);F('#8AD0FF',3);}if(o.bandaid&&sd>0){const bp=seg(wr,u*0.28,a1+a2);rr(bp[0]-u*0.08,bp[1]-u*0.03,u*0.16,u*0.06,u*0.02);F('#F2C8A0',3);}
   if(g==='hold'&&P.phone){ctx.save();ctx.translate(hp[0],hp[1]+u*0.05);ctx.rotate(-0.2);rr(-u*0.15,-u*0.32,u*0.3,u*0.56,u*0.06);F('#1E1E26');rr(-u*0.11,-u*0.27,u*0.22,u*0.44,u*0.03);ctx.fillStyle='#8AD0FF';ctx.fill();ctx.restore();}}});
 ctx.restore();}
// ---------- вид сбоку ----------
function personSide(x,y,size,o,t){const u=size/6.2,b=o.build||1,hipY=y-u*3.05,ty=hipY-u*2.0,hy=ty-u*0.65,dep=u*0.55*b,lw=u*0.46*Math.sqrt(b),aw=u*0.4*Math.min(b,1.2);
 ell(x,y+u*0.04,u*0.8*b,u*0.1);ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fill();
 [-1,1].forEach(sd=>{const hp=[x+sd*u*0.05,hipY],kn=seg(hp,u*1.5,sd*0.05),an=seg(kn,u*1.4,0);tube([hp,kn,an],lw,sd<0?sh(o.bot,0.85):o.bot);rr(an[0]-u*0.2,an[1]-u*0.12,u*0.62,u*0.28,u*0.12);F(o.shoe);});
 if(o.backpack){rr(x-dep-u*0.45,ty+u*0.2,u*0.5,u*1.5,u*0.2);F(o.backpack);}
 ctx.beginPath();ctx.moveTo(x-dep*0.8,ty);ctx.quadraticCurveTo(x-dep*1.1,ty+u,x-dep*0.9,hipY+u*0.12);ctx.lineTo(x+dep*(o.puffer?1.1:0.9),hipY+u*0.12);ctx.quadraticCurveTo(x+dep*(o.build>1.2?1.4:1.0),ty+u,x+dep*0.8,ty);ctx.closePath();F(o.top);
 if(o.topT!=='jacket'){ctx.beginPath();ctx.moveTo(x-dep*0.8,ty+u*0.05);ctx.quadraticCurveTo(x-dep*1.25,ty-u*0.1,x-dep*0.6,ty-u*0.3);ctx.lineWidth=OLW;ctx.strokeStyle=OL;ctx.stroke();}
 rr(x-u*0.12,ty-u*0.18,u*0.26,u*0.3,u*0.08);F(sh(o.skin,0.88));
 // профиль головы
 const cx=x+u*0.05,cy=hy;if(o.hairS==='long'){rr(cx-u*0.5,cy-u*0.5,u*0.6,u*1.45,u*0.3);F(o.hair);}
 ctx.beginPath();ctx.moveTo(cx-u*0.38,cy-u*0.1);ctx.quadraticCurveTo(cx-u*0.42,cy-u*0.62,cx+u*0.05,cy-u*0.6);ctx.quadraticCurveTo(cx+u*0.36,cy-u*0.55,cx+u*0.38,cy-u*0.15);ctx.lineTo(cx+u*0.48,cy+u*0.12);ctx.lineTo(cx+u*0.38,cy+u*0.18);ctx.quadraticCurveTo(cx+u*0.4,cy+u*0.3,cx+u*0.34,cy+u*0.36);ctx.quadraticCurveTo(cx+u*0.32,cy+u*0.5,cx+u*0.1,cy+u*0.5);ctx.quadraticCurveTo(cx-u*0.15,cy+u*0.48,cx-u*0.25,cy+u*0.3);ctx.quadraticCurveTo(cx-u*0.4,cy+u*0.15,cx-u*0.38,cy-u*0.1);F(o.skin);
 ell(cx-u*0.06,cy+u*0.05,u*0.1,u*0.14);F(o.skin);ell(cx+u*0.22,cy-u*0.02,u*0.045,u*0.075);ctx.fillStyle='#fff';ctx.fill();ell(cx+u*0.24,cy-u*0.01,u*0.03,u*0.05);ctx.fillStyle=o.iris;ctx.fill();ctx.lineWidth=OLW*0.6;ctx.strokeStyle=OL;ell(cx+u*0.22,cy-u*0.02,u*0.045,u*0.075);ctx.stroke();
 rr(cx+u*0.12,cy-u*0.16,u*0.16,u*0.035,u*0.015);ctx.fillStyle=sh(o.hair,0.55);ctx.fill();L([[cx+u*0.3,cy+u*0.3],[cx+u*0.37,cy+u*0.3]],OLW*0.6,OL);
 if(o.glasses){rr(cx+u*0.12,cy-u*0.12,u*0.24,u*0.2,u*0.06);ctx.lineWidth=OLW*0.8;ctx.strokeStyle='#3A2A50';ctx.stroke();L([[cx+u*0.12,cy-u*0.04],[cx-u*0.05,cy-u*0.02]],OLW*0.7,'#3A2A50');}
 if(o.hairS==='spiky'){poly([[cx-u*0.4,cy+u*0.05],[cx-u*0.55,cy-u*0.35],[cx-u*0.35,cy-u*0.45],[cx-u*0.42,cy-u*0.75],[cx-u*0.12,cy-u*0.62],[cx,cy-u*0.92],[cx+u*0.12,cy-u*0.62],[cx+u*0.38,cy-u*0.75],[cx+u*0.3,cy-u*0.42],[cx+u*0.1,cy-u*0.36],[cx-u*0.15,cy-u*0.2]]);F(o.hair);}
 else if(o.hairS==='side'){ctx.beginPath();ctx.moveTo(cx-u*0.4,cy+u*0.05);ctx.quadraticCurveTo(cx-u*0.45,cy-u*0.72,cx+u*0.1,cy-u*0.7);ctx.quadraticCurveTo(cx+u*0.42,cy-u*0.62,cx+u*0.36,cy-u*0.32);ctx.quadraticCurveTo(cx,cy-u*0.4,cx-u*0.15,cy-u*0.15);ctx.closePath();F(o.hair);}
 else if(o.hairS==='long'){ctx.beginPath();ctx.moveTo(cx-u*0.45,cy+u*0.2);ctx.quadraticCurveTo(cx-u*0.5,cy-u*0.72,cx+u*0.1,cy-u*0.7);ctx.quadraticCurveTo(cx+u*0.42,cy-u*0.62,cx+u*0.34,cy-u*0.3);ctx.quadraticCurveTo(cx-u*0.05,cy-u*0.38,cx-u*0.15,cy+u*0.2);ctx.closePath();F(o.hair);rr(cx-u*0.42,cy-u*0.3,u*0.16,u*0.12,u*0.05);F(o.scrunch||'#F2C24A',4);}
 else if(o.hairS==='curly'){for(let i=0;i<7;i++){const a=Math.PI*(0.95+i/7*0.9);ell(cx+Math.cos(a)*u*0.42,cy-u*0.15+Math.sin(a)*u*0.42,u*0.14,u*0.12);F(o.hair,5);}if(o.cap){ctx.beginPath();ctx.arc(cx,cy-u*0.28,u*0.42,Math.PI,0);ctx.closePath();F(o.cap);rr(cx-u*0.7,cy-u*0.34,u*0.32,u*0.1,u*0.05);F(sh(o.cap,0.8));}}
 // рука сбоку
 const sp=[x,ty+u*0.32],el=seg(sp,u*1.2,0.12),wr=seg(el,u*1.1,-0.05);tube([sp,el,wr],aw,o.top,o);hand(wr[0],wr[1]+u*0.1,u,0.1,o.skin,'open');}
