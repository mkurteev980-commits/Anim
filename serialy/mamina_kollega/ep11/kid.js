const W=1080,H=1920,OL='#1b1724';
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x);};
const easeOut=x=>1-Math.pow(1-clamp(x),3);
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);};
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);}
function shape(fill,lw=6){ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();}
function limb(pts,w,col,lw=6){ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.strokeStyle=OL;ctx.lineWidth=w+lw*2;ctx.stroke();
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();}

/* ---------- timing ---------- */
const SPEED=210,CUT=4.9,TOTAL=10.3;
const heroSpeed=t=>SPEED*(1-ss(3.35,4.0,t));
function heroDist(t){let d=0,n=240;const dt=t/n;for(let i=0;i<n;i++)d+=heroSpeed((i+0.5)*dt)*dt;return d;}
const HERO_SX=380;
const D_END=heroDist(4.2);
const CAR_S=0.95,CAR_FINAL=D_END+300-66*CAR_S,CAR_T0=1.0,CAR_T1=3.9;
function carWorld(t){const start=heroDist(CAR_T0)-HERO_SX-760;
  if(t<CAR_T0)return start-(CAR_T0-t)*1900;return lerp(start,CAR_FINAL,easeOut((t-CAR_T0)/(CAR_T1-CAR_T0)));}

/* ---------- hero (side view, faces right) ---------- */
function drawHero(o){const {x,y,s}=o,ph=o.ph||0,amp=o.amp||0,t=o.t;
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(20,16,30,.22)';ctx.beginPath();ctx.ellipse(6,4,95,14,0,0,7);ctx.fill();
  const bob=-amp*9*(1-Math.abs(Math.sin(ph)))+(1-amp)*Math.sin(t*2.4)*1.5;
  const legPts=(p)=>{const a=amp*0.38*Math.sin(p),k=amp*(0.08+0.85*Math.pow(Math.max(0,Math.cos(p)),1.4));
    const hx=0,hy=-176+bob,kx=hx+88*Math.sin(a),ky=hy+88*Math.cos(a),b=a-k,ax=kx+88*Math.sin(b),ay=ky+88*Math.cos(b);
    return {pts:[[hx,hy],[kx,ky],[ax,ay]],ax,ay,toe:clamp(-b*0.6,-0.3,0.5)};};
  const shoe=(L,col)=>{ctx.save();ctx.translate(L.ax,L.ay);ctx.rotate(L.toe);rr(ctx,-20,-8,62,26,12);shape(col);ctx.fillStyle='#e9e4dc';ctx.fillRect(-18,8,58,5);ctx.restore();};
  const armPts=(p,back)=>{const a=-amp*0.5*Math.sin(p)+(o.armA||0.06),e=0.2+amp*0.45*Math.max(0,-Math.sin(p));
    const sx=4,sy=-318+bob,ex=sx+70*Math.sin(a),ey=sy+70*Math.cos(a),f=a+e,hx=ex+64*Math.sin(f),hy=ey+64*Math.cos(f);return [[sx,sy],[ex,ey],[hx,hy]];};
  // back arm + back leg
  const BA=armPts(ph+Math.PI);limb(BA,30,'#b8342b');ctx.fillStyle='#e8b48f';circ(ctx,BA[2][0],BA[2][1],14);shape('#e8b48f');
  const BL=legPts(ph+Math.PI);limb(BL.pts,36,'#26304a');shoe(BL,'#dcd7cf');
  // backpack
  rr(ctx,-96,-326+bob,62,150,20);shape('#f3b62b');rr(ctx,-100,-330+bob,66,50,18);shape('#e2a01d');
  rr(ctx,-90,-262+bob,48,26,6);shape('#ffffff',4);ctx.fillStyle=OL;ctx.font='900 15px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ДИМА',-66,-248+bob);
  // torso
  rr(ctx,-46,-336+bob,98,182,32);shape('#e2483d');ctx.fillStyle='#c93b31';ctx.fillRect(-40,-176+bob,86,14);
  ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(30,-330+bob);ctx.lineTo(30,-160+bob);ctx.stroke();
  // front leg
  const FL=legPts(ph);limb(FL.pts,38,'#33405e');shoe(FL,'#f6f3ee');
  // strap
  ctx.save();ctx.translate(0,bob);limb([[-38,-326],[2,-338],[24,-268]],12,'#c98f17',5);ctx.restore();
  // neck + head
  ctx.save();ctx.translate(10,-344+bob);ctx.rotate(o.tilt||0);
  rr(ctx,-14,-14,30,26,8);shape('#f6c9a4',5);
  ctx.translate(0,-62);
  const hc='#3a2a22';
  circ(ctx,0,0,64);shape('#f6c9a4');
  ctx.beginPath();ctx.arc(64,10,11,-1.6,1.9);shape('#f6c9a4',5);
  // hair
  ctx.beginPath();ctx.moveTo(-63,12);ctx.arc(0,0,68,Math.PI*0.94,Math.PI*1.92);
  for(const[a,b]of[[56,-28],[44,-24],[38,-40],[22,-26],[8,-42],[-6,-22],[-22,-18],[-40,-4],[-52,18]])ctx.lineTo(a,b);
  ctx.closePath();shape(hc);
  ctx.fillStyle='#5a4136';ctx.beginPath();ctx.ellipse(-14,-50,22,8,-0.3,0,7);ctx.fill();
  // ear
  circ(ctx,-14,6,14);shape('#f1bb93',5);ctx.fillStyle='#d99a74';circ(ctx,-12,6,6);ctx.fill();
  // eye
  const bl=o.blink||0,lk=o.look||[1,0];
  ctx.beginPath();ctx.ellipse(30,-6,15,Math.max(19*(1-bl*0.9),2),0,0,7);shape('#ffffff',4);
  if(bl<0.6){ctx.fillStyle=OL;circ(ctx,30+lk[0]*6,-6+lk[1]*7,8);ctx.fill();ctx.fillStyle='#fff';circ(ctx,28+lk[0]*6,-9+lk[1]*7,2.6);ctx.fill();}
  ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(16,-34+(o.brow||0));ctx.lineTo(44,-36-(o.brow||0)*0.5);ctx.stroke();
  ctx.fillStyle='rgba(240,120,110,.35)';circ(ctx,30,24,12);ctx.fill();
  const m=o.mouth||'flat';ctx.strokeStyle=OL;ctx.lineWidth=5;
  if(m==='o'){ctx.beginPath();ctx.ellipse(46,34,6,8,0,0,7);ctx.fillStyle='#5b2a2a';ctx.fill();ctx.stroke();}
  else{ctx.beginPath();ctx.moveTo(36,34);ctx.lineTo(54,32);ctx.stroke();}
  ctx.restore();
  // front arm
  const FA=armPts(ph);limb(FA,32,'#e2483d');circ(ctx,FA[2][0],FA[2][1],15);shape('#f6c9a4',5);
  ctx.restore();
}

/* ---------- car (side view, faces right) ---------- */
function drawWomanSmall(t,lean,smile){ctx.save();ctx.translate(46+lean,-246);
  circ(ctx,-8,-32,15);shape('#6b3f2a',4);
  ctx.beginPath();ctx.ellipse(0,0,28,32,0,0,7);shape('#f2c3a0',4);
  ctx.beginPath();ctx.moveTo(-28,-4);ctx.quadraticCurveTo(-26,-34,4,-34);ctx.quadraticCurveTo(26,-32,28,-12);ctx.lineTo(10,-20);ctx.lineTo(-16,-14);ctx.closePath();shape('#6b3f2a',4);
  ctx.strokeStyle=OL;ctx.lineWidth=3;circ(ctx,6,-2,9);ctx.stroke();circ(ctx,24,-2,8);ctx.stroke();
  ctx.fillStyle=OL;circ(ctx,6,0,2.6);ctx.fill();circ(ctx,24,0,2.4);ctx.fill();
  ctx.strokeStyle='#c0303c';ctx.lineWidth=4;ctx.beginPath();ctx.arc(14,12,8+smile*2,0.15*Math.PI,0.85*Math.PI);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-34,30);ctx.quadraticCurveTo(0,26,34,32);ctx.lineTo(40,70);ctx.lineTo(-40,70);ctx.closePath();shape('#d8b48a',4);
  ctx.restore();}
function drawCar(x,y,s,wheelRot,win,dip,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(20,16,30,.3)';ctx.beginPath();ctx.ellipse(0,4,330,20,0,0,7);ctx.fill();
  ctx.save();ctx.translate(0,-52);ctx.rotate(dip);ctx.translate(0,52);
  const body=()=>{ctx.beginPath();ctx.moveTo(-318,-62);ctx.lineTo(-322,-150);ctx.quadraticCurveTo(-322,-196,-280,-198);ctx.lineTo(-212,-202);
    ctx.lineTo(-150,-296);ctx.quadraticCurveTo(-140,-308,-118,-308);ctx.lineTo(68,-308);ctx.quadraticCurveTo(90,-308,102,-296);ctx.lineTo(172,-206);
    ctx.lineTo(290,-190);ctx.quadraticCurveTo(328,-184,330,-148);ctx.lineTo(328,-82);ctx.quadraticCurveTo(326,-62,300,-62);ctx.closePath();};
  body();shape('#f4f3ef',7);
  ctx.save();body();ctx.clip();ctx.fillStyle='#dcdde0';ctx.fillRect(-340,-118,700,60);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-330,-176,660,8);ctx.restore();
  // interior + windows
  const rearW=()=>{ctx.beginPath();ctx.moveTo(-194,-208);ctx.lineTo(-140,-290);ctx.lineTo(-30,-290);ctx.lineTo(-30,-208);ctx.closePath();};
  const frontW=()=>{ctx.beginPath();ctx.moveTo(-14,-208);ctx.lineTo(-14,-290);ctx.lineTo(84,-290);ctx.lineTo(148,-208);ctx.closePath();};
  rearW();shape('#7fa9c9',6);ctx.save();rearW();ctx.clip();ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.moveTo(-170,-208);ctx.lineTo(-120,-290);ctx.lineTo(-96,-290);ctx.lineTo(-146,-208);ctx.fill();ctx.restore();
  frontW();shape('#3b4150',6);ctx.save();frontW();ctx.clip();
  ctx.strokeStyle='#22242c';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(118,-232,10,26,0.3,0,7);ctx.stroke();
  drawWomanSmall(t,win*10,win);
  const gh=82*(1-win);if(gh>0){ctx.fillStyle='rgba(127,169,201,.82)';ctx.fillRect(-20,-208-gh,180,gh);ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.moveTo(10,-208);ctx.lineTo(10+gh*0.6,-208-gh);ctx.lineTo(34+gh*0.6,-208-gh);ctx.lineTo(34,-208);ctx.fill();}
  ctx.restore();frontW();ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.stroke();
  // doors, handles, lights, mirror
  ctx.strokeStyle='#9da1a8';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-22,-206);ctx.lineTo(-22,-74);ctx.moveTo(166,-200);ctx.lineTo(160,-74);ctx.stroke();
  for(const hx of[-80,46]){rr(ctx,hx,-186,38,12,6);shape('#b7bbc2',4);}
  rr(ctx,300,-176,30,24,8);shape('#ffe39a',5);rr(ctx,-326,-178,20,28,8);shape('#e2483d',5);
  ctx.beginPath();ctx.moveTo(150,-214);ctx.lineTo(186,-232);ctx.lineTo(196,-212);ctx.lineTo(168,-202);ctx.closePath();shape('#f4f3ef',5);
  // wheel wells
  for(const wx of[-196,200]){ctx.beginPath();ctx.arc(wx,-52,64,Math.PI,0);ctx.closePath();shape('#2a2630',6);}
  ctx.restore();
  for(const wx of[-196,200]){ctx.save();ctx.translate(wx,-52);circ(ctx,0,0,52);shape('#232028',6);circ(ctx,0,0,30);shape('#c7ccd3',5);
    ctx.rotate(wheelRot);ctx.strokeStyle='#8a9099';ctx.lineWidth=6;for(let k=0;k<5;k++){ctx.rotate(Math.PI*2/5);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-24);ctx.stroke();}
    circ(ctx,0,0,8);shape('#8a9099',4);ctx.restore();}
  ctx.restore();}

/* ---------- wide shot ---------- */
function bgWide(camX,t){
  const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#7cc3f2');g.addColorStop(1,'#dff2ff');ctx.fillStyle=g;ctx.fillRect(0,0,W,920);
  for(let i=0;i<5;i++){const x=((i*330-camX*0.08+rnd(i)*120)%1500+1500)%1500-200,y=150+rnd(i+5)*180;ctx.fillStyle='rgba(255,255,255,.9)';
    for(const[dx,dy,r]of[[0,0,46],[44,-14,56],[96,0,42],[48,14,44]]){circ(ctx,x+dx,y+dy,r);ctx.fill();}}
  // school
  ctx.save();ctx.translate(-camX*0.45,0);
  const sx=-260,sw=1900,sy=360,sh=520;
  ctx.beginPath();ctx.rect(sx,sy,sw,sh);shape('#f0c9a0',7);ctx.fillStyle='#e3b68a';ctx.fillRect(sx+4,sy+sh-70,sw-8,66);
  ctx.beginPath();ctx.rect(sx-10,sy-26,sw+20,30);shape('#b9775a',6);
  for(let r=0;r<3;r++)for(let c2=0;c2<14;c2++){const wx=sx+60+c2*132,wy=sy+40+r*140;rr(ctx,wx,wy,84,96,6);shape('#9fd0ef',5);
    ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(wx+42,wy);ctx.lineTo(wx+42,wy+96);ctx.moveTo(wx,wy+40);ctx.lineTo(wx+84,wy+40);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(wx+6,wy+90);ctx.lineTo(wx+30,wy+6);ctx.lineTo(wx+40,wy+6);ctx.lineTo(wx+16,wy+90);ctx.fill();}
  // entrance + sign
  const ex=sx+780;rr(ctx,ex-30,sy-90,300,74,14);shape('#2f6fd1',6);ctx.fillStyle='#fff';ctx.font='900 46px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ШКОЛА №7',ex+120,sy-52);
  ctx.restore();
  // fence + trees
  ctx.save();ctx.translate(-camX*0.7,0);
  for(let i=0;i<9;i++){const tx=i*300-200+rnd(i+30)*80,ty=820;rr(ctx,tx-14,ty-40,28,110,8);shape('#7a5236',5);
    for(const[dx,dy,r]of[[0,-110,90],[-60,-60,64],[62,-60,66]]){circ(ctx,tx+dx,ty+dy,r);shape('#4f9a4a',6);}
    ctx.fillStyle='#6cb862';circ(ctx,tx-20,ty-140,30);ctx.fill();}
  ctx.restore();
  ctx.save();ctx.translate(-((camX*0.82)%40),0);ctx.fillStyle='#2f5a3a';ctx.fillRect(-40,858,W+80,12);
  for(let i=0;i<30;i++){rr(ctx,-40+i*40,830,12,80,4);shape('#3f7a4c',4);}ctx.restore();
  // road
  ctx.fillStyle='#6d717c';ctx.fillRect(0,910,W,230);ctx.fillStyle='#5f636d';ctx.fillRect(0,910,W,18);
  ctx.save();ctx.translate(-((camX*0.92)%220),0);ctx.fillStyle='#f4f3ef';for(let i=0;i<8;i++)rr(ctx,i*220-40,1018,120,14,7),ctx.fill();ctx.restore();
}
function fgWide(camX){
  ctx.fillStyle='#b9b4ab';ctx.fillRect(0,1132,W,24);ctx.strokeStyle=OL;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,1132);ctx.lineTo(W,1132);ctx.stroke();
  ctx.fillStyle='#d9d3c7';ctx.fillRect(0,1156,W,280);
  ctx.save();ctx.translate(-(camX%160),0);ctx.strokeStyle='rgba(60,50,40,.18)';ctx.lineWidth=4;for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(i*160,1156);ctx.lineTo(i*160-60,1436);ctx.stroke();}ctx.restore();
  ctx.fillStyle='rgba(60,50,40,.18)';ctx.fillRect(0,1290,W,4);
  ctx.fillStyle='#4b7a3c';ctx.fillRect(0,1436,W,484);ctx.strokeStyle=OL;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,1436);ctx.lineTo(W,1436);ctx.stroke();
  const g=ctx.createLinearGradient(0,1440,0,H);g.addColorStop(0,'rgba(20,16,30,0)');g.addColorStop(1,'rgba(20,16,30,.65)');ctx.fillStyle=g;ctx.fillRect(0,1440,W,480);
}
function shotWide(t){
  const d=heroDist(t),camX=d-HERO_SX;const amp=heroSpeed(t)/SPEED,ph=d/120*Math.PI;
  ctx.save();const z=1+0.04*t/CUT;ctx.translate(540,1100);ctx.scale(z,z);ctx.translate(-540,-1100);
  bgWide(camX,t);
  const cw=carWorld(t),cdx=cw-camX*0.92;
  const v=(carWorld(t+0.01)-carWorld(t-0.01))/0.02;const acc=(carWorld(t+0.02)-2*cw+carWorld(t-0.02))/0.0004;
  const dip=t>CAR_T0?clamp(acc/9000,-0.035,0.02):0;const settle=t>CAR_T1?Math.sin((t-CAR_T1)*18)*0.012*Math.exp(-(t-CAR_T1)*6):0;
  const win=ss(4.05,4.55,t);
  drawCar(cdx+0,1100,CAR_S,cw/(52*CAR_S),win,dip+settle,t);
  fgWide(camX);
  let look=[1,0],tilt=0,mouth='flat',brow=0;
  if(t>2.25&&t<3.05){look=[-1,-0.1];brow=2;}
  if(t>4.0){look=[0.7,-0.9];tilt=-0.12*ss(4.0,4.3,t);brow=-2;}
  const blink=(t>0.9&&t<1.02)||(t>3.3&&t<3.42)?1:0;
  drawHero({x:HERO_SX,y:1360,s:1.05,t,ph,amp,look,tilt,mouth,brow,blink});
  ctx.restore();
}

/* ---------- close-up ---------- */
const talkOn=t=>(t>5.85&&t<6.7)||(t>6.8&&t<7.65)||(t>7.85&&t<8.65)||(t>8.85&&t<9.9);
function shotClose(t){const r=t-CUT;
  ctx.save();const z=(1+0.05*r/(TOTAL-CUT))*(1+0.05*(1-easeOut(r/0.3)));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
  ctx.translate(Math.sin(t*1.3)*4,Math.cos(t*1.1)*3);
  // outside behind car (blurred)
  ctx.save();ctx.filter='blur(10px)';const g=ctx.createLinearGradient(0,0,0,500);g.addColorStop(0,'#7cc3f2');g.addColorStop(1,'#e8d2b8');ctx.fillStyle=g;ctx.fillRect(-60,-60,W+120,620);
  ctx.fillStyle='#f0c9a0';ctx.fillRect(-60,150,W+120,400);for(let c2=0;c2<7;c2++){ctx.fillStyle='#9fd0ef';ctx.fillRect(c2*170-20,210,110,130);}
  ctx.fillStyle='#4f9a4a';circ(ctx,900,260,160);ctx.fill();ctx.restore();
  // interior inside opening
  const open=(nb)=>{if(!nb)ctx.beginPath();ctx.moveTo(60,1150);ctx.lineTo(60,560);ctx.quadraticCurveTo(64,500,130,496);ctx.lineTo(760,480);ctx.quadraticCurveTo(800,480,826,506);ctx.lineTo(1070,780);ctx.lineTo(1070,1150);ctx.closePath();};
  ctx.save();open();ctx.clip();
  const ig=ctx.createLinearGradient(0,480,0,1150);ig.addColorStop(0,'#454b5a');ig.addColorStop(1,'#272a33');ctx.fillStyle=ig;ctx.fillRect(0,460,W,700);
  ctx.save();ctx.filter='blur(8px)';ctx.fillStyle='#cfe6f5';ctx.beginPath();ctx.moveTo(150,540);ctx.lineTo(700,530);ctx.lineTo(760,700);ctx.lineTo(160,720);ctx.fill();ctx.restore();
  rr(ctx,160,560,250,420,60);shape('#33363f',6);
  drawWomanBig(t);
  ctx.restore();
  // car body with opening
  ctx.beginPath();ctx.rect(-80,420,W+160,1600);open(true);ctx.fillStyle='#f4f3ef';ctx.fill('evenodd');
  ctx.strokeStyle=OL;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-80,420);ctx.lineTo(W+80,420);ctx.stroke();
  open();ctx.strokeStyle='#26232c';ctx.lineWidth=22;ctx.stroke();open();ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.stroke();
  ctx.fillStyle='#8fb3cf';ctx.fillRect(66,1132,1000,14);
  ctx.fillStyle='#dcdde0';ctx.fillRect(-80,1560,W+160,400);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-80,1300,W+160,10);
  rr(ctx,230,1360,170,36,18);shape('#b7bbc2',6);
  ctx.save();ctx.translate(1020,1220);ctx.rotate(-0.08);ctx.beginPath();ctx.ellipse(0,0,120,78,0,0,7);shape('#f4f3ef',7);ctx.beginPath();ctx.ellipse(-8,4,90,52,0,0,7);shape('#9cc6e6',5);ctx.restore();
  ctx.restore();
  drawHeroBack(t);
  // flash on cut
  const fl=Math.max(0,1-r/0.12);if(fl>0){ctx.fillStyle=`rgba(255,255,255,${fl*0.5})`;ctx.fillRect(0,0,W,H);}
}
function drawWomanBig(t){
  const wave=t>5.2&&t<6.75,rest=t>=6.75;
  const tilt=Math.sin(t*1.7)*0.03+(t>7.8&&t<8.75?0.07:0);
  const lean=ss(4.9,5.4,t)*24;
  ctx.save();ctx.translate(lean,0);
  // coat + shoulders
  ctx.beginPath();ctx.moveTo(300,1180);ctx.quadraticCurveTo(320,1010,450,990);ctx.lineTo(680,990);ctx.quadraticCurveTo(810,1010,830,1180);ctx.closePath();shape('#d8b48a',7);
  ctx.beginPath();ctx.moveTo(500,992);ctx.lineTo(566,1100);ctx.lineTo(630,992);ctx.closePath();shape('#f2c3a0',6);
  ctx.beginPath();ctx.moveTo(470,994);ctx.lineTo(560,1120);ctx.lineTo(520,1180);ctx.moveTo(660,994);ctx.lineTo(572,1120);ctx.strokeStyle='#b88f63';ctx.lineWidth=10;ctx.stroke();
  ctx.save();ctx.translate(566,975);ctx.rotate(tilt);ctx.translate(-566,-975);
  // hair back + bun
  circ(ctx,566,820,182);shape('#6b3f2a',7);circ(ctx,566,606,74);shape('#6b3f2a',7);ctx.strokeStyle='#4f2c1d';ctx.lineWidth=6;ctx.beginPath();ctx.arc(566,606,44,3.6,5.4);ctx.stroke();
  rr(ctx,530,930,72,70,20);shape('#f2c3a0',6);
  // ears + earrings
  for(const d of[-1,1]){circ(ctx,566+d*150,840,30);shape('#efb995',6);ctx.fillStyle='#f2c744';circ(ctx,566+d*152,880,9);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.stroke();}
  ctx.beginPath();ctx.ellipse(566,830,150,170,0,0,7);shape('#f2c3a0',7);
  // fringe
  ctx.beginPath();ctx.moveTo(416,800);ctx.quadraticCurveTo(410,660,560,646);ctx.quadraticCurveTo(706,650,718,790);ctx.quadraticCurveTo(660,700,590,706);ctx.quadraticCurveTo(500,712,416,800);ctx.closePath();shape('#6b3f2a',7);
  ctx.strokeStyle='#4f2c1d';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(470,700);ctx.quadraticCurveTo(540,668,640,680);ctx.stroke();
  // eyes
  const worried=ss(7.8,8.0,t)*(1-ss(8.7,8.9,t));
  const blink=(t>7.1&&t<7.22)||(t>9.3&&t<9.4)?1:0;
  for(const d of[-1,1]){const ex=566+d*68,ey=826;
    ctx.beginPath();ctx.ellipse(ex,ey,26,Math.max(20*(1-blink*0.92),2),0,0,7);shape('#fff',4);
    if(!blink){ctx.fillStyle='#5b3a24';circ(ctx,ex-7,ey+6,11);ctx.fill();ctx.fillStyle=OL;circ(ctx,ex-7,ey+6,6);ctx.fill();ctx.fillStyle='#fff';circ(ctx,ex-10,ey+2,3);ctx.fill();}
    ctx.strokeStyle='#4f2c1d';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(ex+d*34,ey-46+worried*6);ctx.quadraticCurveTo(ex,ey-60,ex-d*30,ey-48-worried*14);ctx.stroke();}
  // glasses
  ctx.strokeStyle='#2b2530';ctx.lineWidth=9;for(const d of[-1,1]){circ(ctx,566+d*68,828,50);ctx.fillStyle='rgba(200,230,255,.14)';ctx.fill();ctx.stroke();}
  ctx.beginPath();ctx.moveTo(548,822);ctx.quadraticCurveTo(566,810,584,822);ctx.stroke();ctx.beginPath();ctx.moveTo(518,816);ctx.lineTo(420,808);ctx.moveTo(614,816);ctx.lineTo(712,808);ctx.stroke();
  const gl=(t-6.2)/0.5;if(gl>0&&gl<1){for(const d of[-1,1]){ctx.save();circ(ctx,566+d*68,828,46);ctx.clip();ctx.fillStyle='rgba(255,255,255,.75)';const gx=566+d*68-70+gl*140;ctx.beginPath();ctx.moveTo(gx-10,880);ctx.lineTo(gx+20,770);ctx.lineTo(gx+38,770);ctx.lineTo(gx+8,880);ctx.fill();ctx.restore();}}
  // nose, blush
  ctx.strokeStyle='#c98c6c';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(570,846);ctx.quadraticCurveTo(586,880,560,886);ctx.stroke();
  ctx.fillStyle='rgba(235,110,110,.3)';circ(ctx,466,890,26);ctx.fill();circ(ctx,666,890,26);ctx.fill();
  // mouth
  const talk=talkOn(t)?Math.max(0,Math.sin(t*23)*0.6+Math.sin(t*37)*0.4):0;
  const sm=1-worried*0.8;
  ctx.save();ctx.translate(566,930);
  if(talk>0.05){const h=8+talk*30;ctx.beginPath();ctx.moveTo(-46,-4*sm);ctx.quadraticCurveTo(0,4,46,-4*sm);ctx.quadraticCurveTo(0,h+14,-46,-4*sm);ctx.closePath();
    ctx.fillStyle='#7a2630';ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(-46,-6,92,12);ctx.restore();ctx.strokeStyle='#c0303c';ctx.lineWidth=8;ctx.stroke();}
  else{ctx.strokeStyle='#c0303c';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-44,-6*sm);ctx.quadraticCurveTo(0,26*sm,44,-6*sm);ctx.stroke();}
  ctx.restore();
  ctx.restore();
  // waving / resting arm
  let sh=[790,1060],el,hd,rot=0;
  if(t<5.2){const k=ss(4.9,5.2,t);el=[lerp(820,870,k),lerp(1160,960,k)];hd=[lerp(820,850,k),lerp(1160,760,k)];}
  else if(wave){const w=Math.sin((t-5.2)*13);el=[870,960];hd=[850+w*36,760];rot=w*0.35;}
  else{const k=ss(6.75,7.1,t);el=[lerp(870,880,k),lerp(960,1080,k)];hd=[lerp(850,800,k),lerp(760,1130,k)];
    if(t>8.85&&t<9.9){const b=Math.max(0,Math.sin((t-8.85)*12));hd=[800-b*30,1130-b*24];rot=-b*0.4;}}
  limb([sh,el,hd],70,'#d8b48a',7);
  ctx.save();ctx.translate(hd[0],hd[1]);ctx.rotate(rot);
  for(let f=0;f<4;f++){limb([[-30+f*20,-20],[-34+f*22,-78+Math.abs(f-1.5)*10]],18,'#f2c3a0',5);}
  limb([[30,0],[64,-34]],18,'#f2c3a0',5);circ(ctx,0,0,40);shape('#f2c3a0',6);ctx.restore();
  ctx.restore();
}
function drawHeroBack(t){ctx.save();ctx.filter='blur(4px)';const b=Math.sin(t*2.4)*4;ctx.translate(0,b);
  ctx.beginPath();ctx.moveTo(-40,1920);ctx.quadraticCurveTo(-30,1760,120,1740);ctx.lineTo(330,1740);ctx.quadraticCurveTo(470,1760,500,1920);ctx.closePath();shape('#e2483d',8);
  limb([[330,1760],[360,1840],[380,1930]],34,'#f3b62b',7);
  rr(ctx,150,1660,120,130,30);shape('#f6c9a4',7);
  circ(ctx,340,1590,40);shape('#f1bb93',7);
  circ(ctx,206,1560,190);shape('#3a2a22',8);ctx.fillStyle='#5a4136';ctx.beginPath();ctx.ellipse(200,1400,60,22,-0.3,0,7);ctx.fill();
  ctx.restore();}

/* ---------- captions + overlay ---------- */
const CAPS=[[0.15,1.15,'ТЫ ИДЁШЬ'],[1.15,2.05,'ИЗ ШКОЛЫ.'],[2.15,3.0,'РЯДОМ ТОРМОЗИТ'],[3.0,3.95,'*БЕЛАЯ МАШИНА.'],
 [4.05,4.75,'ЗА РУЛЁМ'],[4.75,5.7,'*ЖЕНЩИНА В ОЧКАХ.'],[5.85,6.75,'«ДИМА, ПРИВЕТ!'],[6.75,7.7,'Я С МАМИНОЙ РАБОТЫ.'],
 [7.8,8.7,'МАМА В *БОЛЬНИЦЕ,'],[8.8,10.1,'*САДИСЬ, ОТВЕЗУ».']];
function drawCaption(t){for(const[a,b,txt]of CAPS){if(t<a||t>=b)continue;
  const words=txt.split(' ').map(w=>w[0]==='*'?[w.slice(1),true]:[w,false]);
  let size=88;ctx.font=`900 ${size}px InterBlack`;let tw=ctx.measureText(words.map(w=>w[0]).join(' ')).width;if(tw>900){size*=900/tw;ctx.font=`900 ${size}px InterBlack`;tw=900;}
  const sp=ctx.measureText(' ').width,sc=lerp(0.86,1,easeOut((t-a)/0.09));
  ctx.save();ctx.translate(540,1640);ctx.scale(sc,sc);ctx.textBaseline='middle';ctx.textAlign='left';ctx.lineJoin='round';
  let x=-tw/2;for(const[w,red]of words){const ww=ctx.measureText(w).width;
    ctx.strokeStyle='#000';ctx.lineWidth=16;ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowOffsetY=6;ctx.strokeText(w,x,0);ctx.shadowColor='transparent';
    ctx.fillStyle=red?'#ff3b3b':'#fff';ctx.fillText(w,x,0);x+=ww+sp;}
  ctx.restore();}}
function overlay(t){ctx.font='900 40px InterBlack';ctx.textAlign='left';ctx.textBaseline='middle';
  if(Math.floor(t*1.6)%2===0){ctx.fillStyle='#ff3b3b';circ(ctx,62,92,12);ctx.fill();}
  ctx.lineWidth=8;ctx.strokeStyle='rgba(0,0,0,.5)';ctx.strokeText('15:40',86,94);ctx.fillStyle='#fff';ctx.fillText('15:40',86,94);
  const v=ctx.createRadialGradient(540,960,700,540,960,1250);v.addColorStop(0,'rgba(10,8,20,0)');v.addColorStop(1,'rgba(10,8,20,.4)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  const f=Math.max(0,1-t/0.35);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}
  const e=ss(TOTAL-0.35,TOTAL,t);if(e>0){ctx.fillStyle=`rgba(0,0,0,${e})`;ctx.fillRect(0,0,W,H);}}
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  if(t<CUT)shotWide(t);else shotClose(t);overlay(t);drawCaption(t);}
