/* ================= full episode ================= */
const TT=64.2,OFF=3.6,popk=(t,t0,d=0.3)=>{if(t<t0)return 0;const x=clamp((t-t0)/d),c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};
function pill(x,y,txt,o={}){const size=o.size||44;ctx.save();ctx.translate(x,y);if(o.sc!==undefined)ctx.scale(o.sc,o.sc);if(o.rot)ctx.rotate(o.rot);
  ctx.font=`900 ${size}px InterBlack`;ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(txt).width+size*1.1,h=size*1.7;
  rr(ctx,-w/2,-h/2,w,h,h/2);shape(o.bg||'#14101e',o.lw||6);ctx.fillStyle=o.fg||'#fff';ctx.fillText(txt,0,size*0.06);ctx.restore();}
function plaque(txt,t0,t1,t,y=250){if(t<t0||t>t1)return;const k=popk(t,t0,0.35);ctx.save();ctx.translate(540,y);ctx.scale(k,k);
  let size=50;ctx.font=`900 ${size}px InterBlack`;let w=ctx.measureText(txt).width;if(w>860){size*=860/w;ctx.font=`900 ${size}px InterBlack`;w=860;}
  ctx.textAlign='center';ctx.textBaseline='middle';rr(ctx,-w/2-40,-size,w+80,size*2,18);ctx.fillStyle='rgba(20,16,30,.92)';ctx.fill();ctx.strokeStyle='#ff7a1a';ctx.lineWidth=7;ctx.stroke();
  ctx.fillStyle='#fff';ctx.fillText(txt,0,size*0.06);ctx.restore();}

/* ---- hero with options (overrides) ---- */
function drawHero(o){const {x,y,s}=o,ph=o.ph||0,amp=o.amp||0,t=o.t,wide=o.wide||0;
  const C=Object.assign({j:'#e2483d',jd:'#b8342b',hem:'#c93b31',p:'#33405e',pd:'#26304a',h:'#3a2a22',hl:'#5a4136'},o.col||{});
  ctx.save();ctx.translate(x,y);ctx.scale(o.flip?-s:s,s);
  ctx.fillStyle='rgba(20,16,30,.22)';ctx.beginPath();ctx.ellipse(6,4,95,14,0,0,7);ctx.fill();
  const bob=-amp*9*(1-Math.abs(Math.sin(ph)))+(1-amp)*Math.sin(t*2.4)*1.5;
  const legPts=(p)=>{const a=amp*0.38*Math.sin(p),k=amp*(0.08+0.85*Math.pow(Math.max(0,Math.cos(p)),1.4));
    const hx=0,hy=-176+bob,kx=hx+88*Math.sin(a),ky=hy+88*Math.cos(a),b=a-k,ax=kx+88*Math.sin(b),ay=ky+88*Math.cos(b);
    return {pts:[[hx,hy],[kx,ky],[ax,ay]],ax,ay,toe:clamp(-b*0.6,-0.3,0.5)};};
  const shoe=(L,col)=>{ctx.save();ctx.translate(L.ax,L.ay);ctx.rotate(L.toe);rr(ctx,-20,-8,62,26,12);shape(col);ctx.fillStyle='#e9e4dc';ctx.fillRect(-18,8,58,5);ctx.restore();};
  const armPts=(p)=>{const a=-amp*0.5*Math.sin(p)+(o.armA||0.06),e=0.2+amp*0.45*Math.max(0,-Math.sin(p));
    const sx=4,sy=-318+bob,ex=sx+70*Math.sin(a),ey=sy+70*Math.cos(a),f=a+e,hx=ex+64*Math.sin(f),hy=ey+64*Math.cos(f);return [[sx,sy],[ex,ey],[hx,hy]];};
  const BA=armPts(ph+Math.PI);limb(BA,30,C.jd);circ(ctx,BA[2][0],BA[2][1],14);shape('#e8b48f');
  const BL=legPts(ph+Math.PI);limb(BL.pts,36,C.pd);shoe(BL,'#dcd7cf');
  if(!o.noBag){rr(ctx,-96,-326+bob,62,150,20);shape('#f3b62b');rr(ctx,-100,-330+bob,66,50,18);shape('#e2a01d');
    rr(ctx,-93,-262+bob,42,26,6);shape('#ffffff',4);ctx.fillStyle=OL;ctx.font='900 12.5px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ДИМА',-72,-248+bob);}
  rr(ctx,-46,-336+bob,98,182,32);shape(C.j);ctx.fillStyle=C.hem;ctx.fillRect(-40,-176+bob,86,14);
  ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(30,-330+bob);ctx.lineTo(30,-160+bob);ctx.stroke();
  const FL=legPts(ph);limb(FL.pts,38,C.p);shoe(FL,'#f6f3ee');
  if(!o.noBag){ctx.save();ctx.translate(0,bob);limb([[-38,-326],[2,-338],[24,-268]],12,'#c98f17',5);ctx.restore();}
  ctx.save();ctx.translate(10,-344+bob);ctx.rotate(o.tilt||0);
  rr(ctx,-14,-14,30,26,8);shape('#f6c9a4',5);ctx.translate(0,-62);
  if(o.girl){circ(ctx,-60,6,26);shape(C.h);circ(ctx,-40,0,9);shape('#ff5fa2',4);}
  circ(ctx,0,0,64);shape('#f6c9a4');ctx.beginPath();ctx.arc(64,10,11,-1.6,1.9);shape('#f6c9a4',5);
  ctx.beginPath();ctx.moveTo(-63,12);ctx.arc(0,0,68,Math.PI*0.94,Math.PI*1.92);
  for(const[a,b]of[[56,-28],[44,-24],[38,-40],[22,-26],[8,-42],[-6,-22],[-22,-18],[-40,-4],[-52,18]])ctx.lineTo(a,b);
  ctx.closePath();shape(C.h);ctx.fillStyle=C.hl;ctx.beginPath();ctx.ellipse(-14,-50,22,8,-0.3,0,7);ctx.fill();
  circ(ctx,-14,6,14);shape('#f1bb93',5);ctx.fillStyle='#d99a74';circ(ctx,-12,6,6);ctx.fill();
  const bl=o.blink||0,lk=o.look||[1,0],erx=15*(1+wide*0.25),ery=19*(1+wide*0.3);
  ctx.beginPath();ctx.ellipse(30,-6,erx,Math.max(ery*(1-bl*0.9),2),0,0,7);shape('#ffffff',4);
  if(bl<0.6){const pr=8*(1-wide*0.3);ctx.fillStyle=OL;circ(ctx,30+lk[0]*6,-6+lk[1]*7,pr);ctx.fill();ctx.fillStyle='#fff';circ(ctx,28+lk[0]*6,-9+lk[1]*7,2.6);ctx.fill();}
  ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(16,-34+(o.brow||0)-wide*8);ctx.lineTo(44,-36-(o.brow||0)*0.5-wide*10);ctx.stroke();
  ctx.fillStyle='rgba(240,120,110,.35)';circ(ctx,30,24,12);ctx.fill();
  ctx.strokeStyle=OL;ctx.lineWidth=5;
  if((o.talk||0)>0.05||o.mouth==='o'){const h=o.mouth==='o'?8:4+o.talk*10;ctx.beginPath();ctx.ellipse(46,34,7,h,0,0,7);ctx.fillStyle='#5b2a2a';ctx.fill();ctx.stroke();}
  else if(o.mouth==='smile'){ctx.beginPath();ctx.arc(44,26,10,0.3,2.4);ctx.stroke();}
  else{ctx.beginPath();ctx.moveTo(36,34);ctx.lineTo(54,32);ctx.stroke();}
  ctx.restore();
  const FA=armPts(ph);limb(FA,32,C.j);circ(ctx,FA[2][0],FA[2][1],15);shape('#f6c9a4',5);
  ctx.restore();}

/* ---- woman, parametric ---- */
function drawWomanP(p){const lean=p.lean||0,tilt=p.tilt||0,wor=p.worried||0,ang=p.angry||0,bl=p.blink||0,talk=p.talk||0,sm=p.smile??1,cb=p.coatBottom||1180,lk=p.look||[-7,6];
  ctx.save();ctx.translate(lean,0);
  ctx.beginPath();ctx.moveTo(300,cb);ctx.lineTo(306,1100);ctx.quadraticCurveTo(320,1010,450,990);ctx.lineTo(680,990);ctx.quadraticCurveTo(810,1010,826,1100);ctx.lineTo(830,cb);ctx.closePath();shape('#d8b48a',7);
  ctx.beginPath();ctx.moveTo(500,992);ctx.lineTo(566,1100);ctx.lineTo(630,992);ctx.closePath();shape('#f2c3a0',6);
  ctx.beginPath();ctx.moveTo(470,994);ctx.lineTo(560,1120);ctx.lineTo(520,1180);ctx.moveTo(660,994);ctx.lineTo(572,1120);ctx.strokeStyle='#b88f63';ctx.lineWidth=10;ctx.stroke();
  ctx.save();ctx.translate(566,975);ctx.rotate(tilt);ctx.translate(-566,-975);
  circ(ctx,566,820,182);shape('#6b3f2a',7);circ(ctx,566,606,74);shape('#6b3f2a',7);ctx.strokeStyle='#4f2c1d';ctx.lineWidth=6;ctx.beginPath();ctx.arc(566,606,44,3.6,5.4);ctx.stroke();
  rr(ctx,530,930,72,70,20);shape('#f2c3a0',6);
  for(const d of[-1,1]){circ(ctx,566+d*150,840,30);shape('#efb995',6);ctx.fillStyle='#f2c744';circ(ctx,566+d*152,880,9);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.stroke();}
  ctx.beginPath();ctx.ellipse(566,830,150,170,0,0,7);shape('#f2c3a0',7);
  ctx.beginPath();ctx.moveTo(416,800);ctx.quadraticCurveTo(410,660,560,646);ctx.quadraticCurveTo(706,650,718,790);ctx.quadraticCurveTo(660,700,590,706);ctx.quadraticCurveTo(500,712,416,800);ctx.closePath();shape('#6b3f2a',7);
  ctx.strokeStyle='#4f2c1d';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(470,700);ctx.quadraticCurveTo(540,668,640,680);ctx.stroke();
  for(const d of[-1,1]){const ex=566+d*68,ey=826,ry=20*(1-bl*0.92)*(1-ang*0.42);
    ctx.beginPath();ctx.ellipse(ex,ey,26,Math.max(ry,2),0,0,7);shape('#fff',4);
    if(bl<0.5){ctx.save();ctx.beginPath();ctx.ellipse(ex,ey,26,Math.max(ry,2),0,0,7);ctx.clip();ctx.fillStyle='#5b3a24';circ(ctx,ex+lk[0],ey+lk[1],11);ctx.fill();ctx.fillStyle=OL;circ(ctx,ex+lk[0],ey+lk[1],6);ctx.fill();ctx.fillStyle='#fff';circ(ctx,ex+lk[0]-3,ey+lk[1]-4,3);ctx.fill();ctx.restore();}
    ctx.strokeStyle='#4f2c1d';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(ex+d*34,ey-46+wor*6-ang*4);ctx.quadraticCurveTo(ex,ey-60+ang*8,ex-d*30,ey-48-wor*14+ang*20);ctx.stroke();}
  ctx.strokeStyle='#2b2530';ctx.lineWidth=9;for(const d of[-1,1]){circ(ctx,566+d*68,828,50);ctx.fillStyle='rgba(200,230,255,.14)';ctx.fill();ctx.stroke();}
  ctx.beginPath();ctx.moveTo(548,822);ctx.quadraticCurveTo(566,810,584,822);ctx.stroke();ctx.beginPath();ctx.moveTo(518,816);ctx.lineTo(420,808);ctx.moveTo(614,816);ctx.lineTo(712,808);ctx.stroke();
  const gl=p.glint??-1;if(gl>0&&gl<1){for(const d of[-1,1]){ctx.save();circ(ctx,566+d*68,828,46);ctx.clip();ctx.fillStyle='rgba(255,255,255,.8)';const gx=566+d*68-70+gl*140;ctx.beginPath();ctx.moveTo(gx-10,880);ctx.lineTo(gx+20,770);ctx.lineTo(gx+38,770);ctx.lineTo(gx+8,880);ctx.fill();ctx.restore();}}
  ctx.strokeStyle='#c98c6c';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(570,846);ctx.quadraticCurveTo(586,880,560,886);ctx.stroke();
  ctx.fillStyle=`rgba(235,110,110,${0.3*(1-ang*0.7)})`;circ(ctx,466,890,26);ctx.fill();circ(ctx,666,890,26);ctx.fill();
  ctx.save();ctx.translate(566,930);
  if(talk>0.05){const h=8+talk*30;ctx.beginPath();ctx.moveTo(-46,-4*sm);ctx.quadraticCurveTo(0,4,46,-4*sm);ctx.quadraticCurveTo(0,h+14,-46,-4*sm);ctx.closePath();
    ctx.fillStyle='#7a2630';ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(-46,-6,92,12);ctx.restore();ctx.strokeStyle='#c0303c';ctx.lineWidth=8;ctx.stroke();}
  else{ctx.strokeStyle='#c0303c';ctx.lineWidth=10;ctx.lineCap='round';const w=44+Math.max(0,sm-1)*30;ctx.beginPath();ctx.moveTo(-w,-6*sm);ctx.quadraticCurveTo(0,26*sm,w,-6*sm);ctx.stroke();
    if(sm>1.05){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-w*0.8,-2);ctx.quadraticCurveTo(0,18*sm,w*0.8,-2);ctx.closePath();ctx.fill();}}
  ctx.restore();ctx.restore();
  if(p.arm){limb([[790,1060],p.arm.el,p.arm.hd],70,'#d8b48a',7);ctx.save();ctx.translate(p.arm.hd[0],p.arm.hd[1]);ctx.rotate(p.arm.rot||0);
    for(let f=0;f<4;f++)limb([[-30+f*20,-20],[-34+f*22,-78+Math.abs(f-1.5)*10]],18,'#f2c3a0',5);
    limb([[30,0],[64,-34]],18,'#f2c3a0',5);circ(ctx,0,0,40);shape('#f2c3a0',6);ctx.restore();}
  ctx.restore();}
function closeScene(t,lt,p){
  ctx.save();const z=(1+0.05*lt/8)*(1+0.05*(1-easeOut(lt/0.3)));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
  ctx.translate(Math.sin(t*1.3)*4,Math.cos(t*1.1)*3);
  ctx.save();ctx.filter='blur(10px)';const g=ctx.createLinearGradient(0,0,0,500);g.addColorStop(0,'#7cc3f2');g.addColorStop(1,'#e8d2b8');ctx.fillStyle=g;ctx.fillRect(-60,-60,W+120,620);
  ctx.fillStyle='#f0c9a0';ctx.fillRect(-60,150,W+120,400);for(let c2=0;c2<7;c2++){ctx.fillStyle='#9fd0ef';ctx.fillRect(c2*170-20,210,110,130);}
  ctx.fillStyle='#4f9a4a';circ(ctx,900,260,160);ctx.fill();ctx.restore();
  const open=(nb)=>{if(!nb)ctx.beginPath();ctx.moveTo(60,1150);ctx.lineTo(60,560);ctx.quadraticCurveTo(64,500,130,496);ctx.lineTo(760,480);ctx.quadraticCurveTo(800,480,826,506);ctx.lineTo(1070,780);ctx.lineTo(1070,1150);ctx.closePath();};
  ctx.save();open();ctx.clip();const ig=ctx.createLinearGradient(0,480,0,1150);ig.addColorStop(0,'#454b5a');ig.addColorStop(1,'#272a33');ctx.fillStyle=ig;ctx.fillRect(0,460,W,700);
  ctx.save();ctx.filter='blur(8px)';ctx.fillStyle='#cfe6f5';ctx.beginPath();ctx.moveTo(150,540);ctx.lineTo(700,530);ctx.lineTo(760,700);ctx.lineTo(160,720);ctx.fill();ctx.restore();
  rr(ctx,160,560,250,420,60);shape('#33363f',6);drawWomanP(p);ctx.restore();
  ctx.beginPath();ctx.rect(-80,420,W+160,1600);open(true);ctx.fillStyle='#f4f3ef';ctx.fill('evenodd');
  ctx.strokeStyle=OL;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-80,420);ctx.lineTo(W+80,420);ctx.stroke();
  open();ctx.strokeStyle='#26232c';ctx.lineWidth=22;ctx.stroke();open();ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.stroke();
  ctx.fillStyle='#8fb3cf';ctx.fillRect(66,1132,1000,14);ctx.fillStyle='#dcdde0';ctx.fillRect(-80,1560,W+160,400);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-80,1300,W+160,10);
  rr(ctx,230,1360,170,36,18);shape('#b7bbc2',6);
  ctx.save();ctx.translate(1020,1220);ctx.rotate(-0.08);ctx.beginPath();ctx.ellipse(0,0,120,78,0,0,7);shape('#f4f3ef',7);ctx.beginPath();ctx.ellipse(-8,4,90,52,0,0,7);shape('#9cc6e6',5);ctx.restore();
  ctx.restore();drawHeroBack(t);
  const fl=Math.max(0,1-lt/0.12);if(fl>0){ctx.fillStyle=`rgba(255,255,255,${fl*0.5})`;ctx.fillRect(0,0,W,H);}}
const CAM_F=heroDist(4.2)-HERO_SX;
function blurStreet(t,dark=0.25){ctx.save();ctx.filter='blur(12px)';bgWide(CAM_F,t);fgWide(CAM_F);ctx.restore();ctx.fillStyle=`rgba(20,16,30,${dark})`;ctx.fillRect(0,0,W,H);}
function talkWave(t){return Math.max(0,Math.sin(t*23)*0.6+Math.sin(t*37)*0.4);}

/* ---- shots ---- */
function sHook(t){ctx.fillStyle='#0b0810';ctx.fillRect(0,0,W,H);
  const g=ctx.createRadialGradient(540,860,60,540,860,900);g.addColorStop(0,'rgba(150,30,40,.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const k=easeOut((t-0.15)/3.3),z=lerp(3.4,1.5,k),cx=lerp(566,566,k),cy=lerp(930,860,k);
  ctx.save();ctx.translate(540,880);ctx.scale(z,z);ctx.translate(-cx,-cy);
  drawWomanP({smile:lerp(0.7,1.35,ss(2.3,2.75,t)),look:[0,5],glint:(t-2.8)/0.45,coatBottom:1700,blink:(t>1.4&&t<1.52)?1:0});ctx.restore();
  const v=ctx.createRadialGradient(540,900,350,540,900,1100);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.85)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);}
function sKnows(t){const lt=t-13.9;ctx.save();const z=1+0.03*lt/6+0.06*(1-easeOut(lt/0.3));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
  blurStreet(t,0.3);
  drawHero({x:300,y:1975,s:3.0,t,noBag:false,look:[1,-0.3],blink:(t>15.3&&t<15.42)||(t>17.9&&t<18.0)?1:0,brow:t>18.3?4:0,wide:ss(18.3,18.6,t)*0.6});
  const items=['ЗНАЕТ ИМЯ','ЗНАЕТ ПРО МАМУ','ВЫГЛЯДИТ ДОБРОЙ'],ts=[14.6,16.3,18.3],flip=ss(19.15,19.4,t);
  for(let i=0;i<3;i++){const k=popk(t,ts[i],0.35);if(k<=0)continue;ctx.save();ctx.translate(830,560+i*230);ctx.rotate([-0.04,0.03,-0.02][i]);ctx.scale(k,k);
    rr(ctx,-220,-82,440,164,26);shape(flip>0.5?'#ffe3e3':'#ffffff',7);
    const ok=flip<0.5;circ(ctx,-150,0,46);shape(ok?'#3ddc84':'#ff3b3b',6);ctx.fillStyle='#fff';ctx.font='900 58px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';
    if(ok){ctx.strokeStyle='#fff';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-170,0);ctx.lineTo(-156,16);ctx.lineTo(-128,-16);ctx.stroke();}else ctx.fillText('?',-150,4);
    let size=40;ctx.font=`900 ${size}px InterBlack`;let w=ctx.measureText(items[i]).width;if(w>290){size*=290/w;ctx.font=`900 ${size}px InterBlack`;}
    ctx.fillStyle=OL;ctx.textAlign='left';ctx.fillText(items[i],-88,3);ctx.restore();}
  ctx.restore();}
function sRule1(t){const lt=t-19.8;
  const tag=[640-72*2.3,1900-249*2.3];const k=ss(21.0,23.0,t),z=lerp(1,2.4,k);
  ctx.save();ctx.translate(lerp(tag[0],540,k),lerp(tag[1],900,k));ctx.scale(z,z);ctx.translate(-tag[0],-tag[1]);
  const pz=1+0.06*(1-easeOut(lt/0.3));ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  blurStreet(t,0.2);drawHero({x:640,y:1900,s:2.3,t,look:[1,0],blink:(t>20.6&&t<20.72)?1:0});
  const ck=clamp((t-24.3)/0.5);if(ck>0){ctx.strokeStyle='#ff3b3b';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(tag[0],tag[1],70,44,-0.1,-1.2,-1.2+ck*Math.PI*2.1);ctx.stroke();}
  ctx.restore();plaque('1 · ИМЯ — НЕ ДОКАЗАТЕЛЬСТВО',19.85,26.0,t);}
function sWord(t){const lt=t-26.0;ctx.fillStyle='#141a33';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(540,820);ctx.rotate(t*0.15);for(let k2=0;k2<12;k2++){ctx.rotate(Math.PI/6);ctx.fillStyle='rgba(255,255,255,.04)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-140,-1500);ctx.lineTo(140,-1500);ctx.fill();}ctx.restore();
  const k=popk(t,26.2,0.4);ctx.save();ctx.translate(540,760);ctx.rotate(-0.04);ctx.scale(k,k);
  rr(ctx,-380,-260,760,520,24);shape('#efe3c8',8);ctx.strokeStyle='rgba(120,90,50,.25)';ctx.lineWidth=3;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-340,-120+i*60);ctx.lineTo(340,-120+i*60);ctx.stroke();}
  ctx.fillStyle=OL;ctx.font='900 70px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('КОДОВОЕ СЛОВО',0,-170);
  const sh=0.5+0.5*Math.sin(t*6);rr(ctx,-290,-60,580,130,18);shape('#14101e',6);ctx.fillStyle=`rgba(255,212,0,${0.75+0.25*sh})`;ctx.font='900 80px InterBlack';ctx.fillText('★ ★ ★ ★ ★',0,8);
  ctx.save();ctx.translate(0,160);rr(ctx,-44,-20,88,74,12);shape('#f3b62b',6);ctx.beginPath();ctx.arc(0,-20,30,Math.PI,0);ctx.strokeStyle=OL;ctx.lineWidth=12;ctx.stroke();circ(ctx,0,18,10);ctx.fillStyle=OL;ctx.fill();ctx.restore();
  ctx.restore();
  for(let i=0;i<2;i++){const a=popk(t,28.5+i*0.25,0.35);if(a<=0)continue;ctx.save();ctx.translate(i?780:300,1210);ctx.scale(a,a);circ(ctx,0,0,92);shape(i?'#e2483d':'#7c5cd6',7);
    ctx.fillStyle='#fff';ctx.font='900 92px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(i?'Д':'М',0,6);ctx.restore();
    pill(i?780:300,1340,i?'ДИМА':'МАМА',{size:36,sc:a});}
  const hk=popk(t,29.1,0.35);if(hk>0){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=8;ctx.setLineDash([18,14]);ctx.beginPath();ctx.moveTo(400,1210);ctx.lineTo(680,1210);ctx.stroke();ctx.setLineDash([]);
    ctx.save();ctx.translate(540,1205);ctx.scale(hk*(1+0.08*Math.sin(t*8)),hk*(1+0.08*Math.sin(t*8)));ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(-70,-10,-40,-60,0,-24);ctx.bezierCurveTo(40,-60,70,-10,0,40);shape('#ff3b3b',6);ctx.restore();}
  plaque('2 · КОДОВОЕ СЛОВО',26.05,39.5,t);
  const pz=0.06*(1-easeOut(lt/0.3));if(pz>0){ctx.fillStyle=`rgba(255,255,255,${pz*5})`;ctx.fillRect(0,0,W,H);}}
function sClose2(t){const lt=t-31.6,drop=ss(34.6,35.4,t),ang=ss(34.7,35.4,t)*0.65+ss(35.9,36.2,t)*0.35;
  const talk=(t>36.0&&t<38.6)?talkWave(t):0;const b=(t>37.0&&t<38.1)?Math.abs(Math.sin((t-37.0)*10)):0;
  closeScene(t,lt,{lean:24+ss(35.8,36.4,t)*36,tilt:Math.sin(t*1.7)*0.03*(1-drop),angry:ang,smile:lerp(1,-0.35,drop),talk,glint:(t-35.1)/0.4,
    blink:(t>32.9&&t<33.02)?1:0,look:[-7,6],arm:{el:[880,1080],hd:[800,1130-b*40],rot:-b*0.2}});
  plaque('2 · КОДОВОЕ СЛОВО',26.05,39.5,t);}
function topCar(x,y,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(20,16,30,.3)';rr(ctx,-116,-50,250,118,30);ctx.fill();
  rr(ctx,-124,-60,248,120,32);shape('#f4f3ef',7);
  ctx.beginPath();ctx.moveTo(40,-48);ctx.lineTo(72,-40);ctx.lineTo(72,40);ctx.lineTo(40,48);ctx.closePath();shape('#3b4150',5);
  ctx.beginPath();ctx.moveTo(-70,-46);ctx.lineTo(-94,-38);ctx.lineTo(-94,38);ctx.lineTo(-70,46);ctx.closePath();shape('#3b4150',5);
  rr(ctx,-64,-46,100,92,14);shape('#e4e5e8',5);rr(ctx,26,-74,18,16,5);shape('#f4f3ef',4);rr(ctx,26,58,18,16,5);shape('#f4f3ef',4);
  ctx.fillStyle='#ffe39a';rr(ctx,110,-48,10,22,4);ctx.fill();rr(ctx,110,26,10,22,4);ctx.fill();ctx.fillStyle='#e2483d';rr(ctx,-122,-48,8,22,4);ctx.fill();rr(ctx,-122,26,8,22,4);ctx.fill();ctx.restore();}
function topHero(x,y,a,t,walk){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1.5,1.5);const st=walk?Math.sin(t*11)*12:0;
  ctx.fillStyle='#f6f3ee';for(const[d,s2]of[[-1,st],[1,-st]]){ctx.beginPath();ctx.ellipse(6+s2,d*12,12,7,0,0,7);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.stroke();}
  rr(ctx,-40,-24,24,48,8);shape('#f3b62b',4);ctx.beginPath();ctx.ellipse(0,0,20,34,0,0,7);shape('#e2483d',4);circ(ctx,4,0,20);shape('#3a2a22',4);ctx.fillStyle='#f6c9a4';circ(ctx,18,0,6);ctx.fill();ctx.restore();}
function arrow(x1,y1,x2,y2,col,k){if(k<=0)return;const xe=lerp(x1,x2,k),ye=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1);ctx.lineCap='round';
  ctx.strokeStyle=OL;ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(xe,ye);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(xe,ye);ctx.stroke();
  ctx.save();ctx.translate(xe,ye);ctx.rotate(a);ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-20,-30);ctx.lineTo(-20,30);ctx.closePath();shape(col,6);ctx.restore();}
function sMap(t){const lt=t-39.5;ctx.save();const pz=1+0.06*(1-easeOut(lt/0.3));ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  ctx.fillStyle='#5d8f45';ctx.fillRect(0,0,W,H);
  for(const[tx,ty,r]of[[90,1460,80],[260,1520,64],[860,1470,90],[1010,1540,70],[560,1500,56]]){circ(ctx,tx,ty,r);shape('#4f9a4a',6);}
  rr(ctx,40,330,520,270,10);shape('#e7c7a0',7);for(let i=0;i<5;i++){ctx.strokeStyle='rgba(120,80,40,.25)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(40,380+i*48);ctx.lineTo(560,380+i*48);ctx.stroke();}
  pill(300,560,'ШКОЛА №7',{size:38,bg:'#2f6fd1'});
  rr(ctx,640,330,400,270,10);shape('#c86b4f',7);for(let i=0;i<5;i++){ctx.strokeStyle='rgba(60,20,10,.25)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(640,380+i*48);ctx.lineTo(1040,380+i*48);ctx.stroke();}
  pill(840,470,'ПРОДУКТЫ',{size:44,bg:'#3ddc84',fg:OL});rr(ctx,800,586,80,24,6);shape('#2a2630',5);
  ctx.fillStyle='#d9d3c7';ctx.fillRect(0,600,W,160);ctx.strokeStyle='rgba(60,50,40,.18)';ctx.lineWidth=4;for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(i*120,600);ctx.lineTo(i*120,760);ctx.stroke();}
  ctx.fillStyle='#6d717c';ctx.fillRect(0,760,W,460);ctx.fillStyle='#f4f3ef';for(let i=0;i<7;i++){rr(ctx,i*170-30,982,100,16,8);ctx.fill();}
  ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,600);ctx.lineTo(W,600);ctx.moveTo(0,760);ctx.lineTo(W,760);ctx.moveTo(0,1220);ctx.lineTo(W,1220);ctx.moveTo(0,1360);ctx.lineTo(W,1360);ctx.stroke();
  ctx.fillStyle='#d9d3c7';ctx.fillRect(0,1223,W,134);
  // car path
  let cx=560,cy=880,ca=Math.PI;
  if(t>=43.0&&t<44.4){const k=(t-43.0)/1.4;cx=lerp(560,300,k*k);}
  else if(t>=44.4&&t<46.0){const th=-Math.PI/2-Math.PI*ss(44.4,46.0,t);cx=300+110*Math.cos(th);cy=990+110*Math.sin(th);ca=Math.atan2(-Math.cos(th),Math.sin(th));}
  else if(t>=46.0){cx=lerp(300,440,easeOut((t-46.0)/1.0));cy=1100;ca=0;}
  // hero path
  let hx=520,hy=690,ha=0,walk=false;
  if(t>=41.0&&t<45.3){hx=lerp(520,840,ss(41.0,45.3,t));walk=true;}else if(t>=45.3){hx=840;hy=lerp(690,640,ss(45.3,45.8,t));ha=lerp(0,-Math.PI/2,ss(45.3,45.5,t));walk=t<45.8;}
  const gk=ss(42.9,43.3,t)*(1-ss(45.8,46.4,t));if(gk>0){ctx.globalAlpha=gk;ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.setLineDash([20,16]);ctx.beginPath();ctx.moveTo(560,880);ctx.lineTo(300,880);ctx.arc(300,990,110,-Math.PI/2,-Math.PI*1.5,true);ctx.lineTo(460,1100);ctx.stroke();ctx.setLineDash([]);
    pill(170,1150,'РАЗВОРОТ',{size:34,bg:'#ffd400',fg:OL});ctx.globalAlpha=1;}
  topCar(cx,cy,ca);topHero(hx,hy,ha,t,walk);
  const ak=ss(40.7,41.1,t)*(1-ss(42.9,43.2,t));if(ak>0){ctx.globalAlpha=ak;arrow(400,880,170,880,'#ff3b3b',1);pill(290,820,'МАШИНА',{size:30,bg:'#ff3b3b'});arrow(600,690,780,690,'#3ddc84',ss(40.8,41.3,t));pill(690,650,'ТЫ',{size:30,bg:'#3ddc84',fg:OL});ctx.globalAlpha=1;}
  const ok=popk(t,45.75,0.35);if(ok>0){ctx.save();ctx.translate(960,560);ctx.scale(ok,ok);circ(ctx,0,0,54);shape('#3ddc84',7);ctx.strokeStyle='#fff';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-22,0);ctx.lineTo(-6,18);ctx.lineTo(24,-18);ctx.stroke();ctx.restore();}
  ctx.restore();const g=ctx.createLinearGradient(0,1440,0,H);g.addColorStop(0,'rgba(20,16,30,0)');g.addColorStop(1,'rgba(20,16,30,.7)');ctx.fillStyle=g;ctx.fillRect(0,1440,W,480);
  plaque('3 · УХОДИ ПРОТИВ ДВИЖЕНИЯ',39.55,47.0,t,190);}
function sPhone(t){const lt=t-47.0;ctx.save();const pz=1+0.06*(1-easeOut(lt/0.3))+0.03*lt/6.6;ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  ctx.drawImage(CACHE.phone,-120,-120);
  ctx.fillStyle='rgba(20,16,30,.35)';ctx.fillRect(0,0,W,H);
  limb([[980,2000],[700,1420]],170,'#e2483d',8);ctx.beginPath();ctx.ellipse(720,1230,110,150,-0.3,0,7);shape('#f6c9a4',7);
  ctx.save();ctx.translate(540,860);ctx.rotate(-0.05);rr(ctx,-250,-500,500,1000,64);shape('#1b1724',8);
  const sg=ctx.createLinearGradient(0,-470,0,470);sg.addColorStop(0,'#26335a');sg.addColorStop(1,'#0f1424');ctx.fillStyle=sg;rr(ctx,-226,-476,452,952,46);ctx.fill();
  rr(ctx,-60,-462,120,28,14);ctx.fillStyle='#000';ctx.fill();
  const conn=t>=50.5;
  for(const r0 of[47.4,48.6,49.5])if(!conn&&t>r0&&t<r0+0.9){const a=(t-r0)/0.9;ctx.strokeStyle=`rgba(61,220,132,${1-a})`;ctx.lineWidth=8;circ(ctx,0,-250,110+a*120);ctx.stroke();}
  circ(ctx,0,-250,110);shape('#7c5cd6',7);ctx.fillStyle='#fff';ctx.font='900 110px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('М',0,-242);
  ctx.font='900 78px InterBlack';ctx.fillText('Мама',0,-60);
  ctx.font='900 40px InterBlack';ctx.fillStyle=conn?'#3ddc84':'#aab3c8';const dots='.'.repeat(1+Math.floor(t*3)%3);ctx.fillText(conn?'00:0'+Math.min(9,Math.floor(t-50.5)):'вызов'+dots,0,10);
  for(const[bx,col]of[[-130,'#3a4566'],[0,'#3a4566'],[130,'#3a4566']]){circ(ctx,bx,180,46);ctx.fillStyle=col;ctx.fill();}
  circ(ctx,0,340,62);shape('#ff3b3b',6);ctx.save();ctx.translate(0,344);ctx.rotate(2.36);rr(ctx,-30,-10,60,20,10);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
  ctx.restore();limb([[790,1150],[690,1040]],46,'#f6c9a4',7);
  ctx.restore();}
function sLeave(t){const lt=t-53.6;ctx.save();const pz=1+0.05*(1-easeOut(lt/0.3));ctx.translate(540,1000);ctx.scale(pz,pz);ctx.translate(-540,-1000);
  bgWide(CAM_F,t);const dt=Math.max(0,t-53.85),cw=CAR_FINAL+0.5*950*dt*dt;
  if(dt>0)for(let i=0;i<5;i++){const a=((t*3+i*0.2)%1);ctx.fillStyle=`rgba(200,200,205,${0.6*(1-a)})`;circ(ctx,cw-CAM_F*0.92-330*CAR_S-a*120,1040-a*40,16+a*30);ctx.fill();}
  drawCar(cw-CAM_F*0.92,1100,CAR_S,cw/(52*CAR_S),0,dt>0&&dt<0.6?0.02:0,t);fgWide(CAM_F);ctx.restore();}
function sKitchen(t){const lt=t-56.2;const zk=ss(61.9,62.75,t),z=lerp(1,2.6,zk),fx=316,fy=790;
  ctx.save();ctx.translate(lerp(fx,540,zk),lerp(fy,880,zk));ctx.scale(z,z);ctx.translate(-fx,-fy);const pz=1+0.06*(1-easeOut(lt/0.3))+0.03*lt/6;ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#4a3f5c');g.addColorStop(1,'#2e2840');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,1500);
  rr(ctx,560,280,420,500,10);shape('#0e1430',8);ctx.save();rr(ctx,560,280,420,500,10);ctx.clip();
  for(let i=0;i<7;i++){const bx=560+i*64,bh=140+rnd(i+40)*220;ctx.fillStyle='#1b2348';ctx.fillRect(bx,780-bh,56,bh);for(let r=0;r<6;r++)if(rnd(i*13+r)>0.5){ctx.fillStyle='#ffd27a';ctx.fillRect(bx+10+(r%2)*22,790-bh+16+Math.floor(r/2)*40,12,16);}}
  ctx.fillStyle='#fdf6d0';circ(ctx,900,360,30);ctx.fill();ctx.restore();ctx.strokeStyle=OL;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(770,280);ctx.lineTo(770,780);ctx.moveTo(560,520);ctx.lineTo(980,520);ctx.stroke();
  ctx.strokeStyle=OL;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(300,-100);ctx.lineTo(300,250);ctx.stroke();ctx.beginPath();ctx.moveTo(230,330);ctx.lineTo(260,250);ctx.lineTo(340,250);ctx.lineTo(370,330);ctx.closePath();shape('#f3b62b',6);
  const lg=ctx.createRadialGradient(300,340,10,300,340,700);lg.addColorStop(0,'rgba(255,214,120,.35)');lg.addColorStop(1,'rgba(255,214,120,0)');ctx.fillStyle=lg;ctx.fillRect(-100,0,1100,1400);
  circ(ctx,140,460,62);shape('#f4f3ef',6);ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(140,460);ctx.lineTo(140,418);ctx.moveTo(140,460);ctx.lineTo(116,476);ctx.stroke();
  const talk=(t>58.9&&t<62.6)?talkWave(t):0;
  drawHero({x:300,y:1440,s:1.6,t,noBag:true,look:[1,0.1],wide:ss(60.0,60.4,t)*0.5+ss(61.2,61.5,t)*0.5,mouth:t>61.3?'o':'flat',tilt:ss(61.2,61.6,t)*0.06,blink:(t>57.4&&t<57.52)?1:0});
  ctx.save();ctx.translate(800,0);drawHero({x:0,y:1440,s:1.15,t:t+1,flip:true,girl:true,noBag:true,look:[1,0],talk,mouth:'smile',col:{j:'#ff7eb6',jd:'#e0609a',hem:'#e0609a',h:'#7a4a2a',hl:'#9a6440'},blink:(t>58.2&&t<58.32)?1:0});ctx.restore();
  ctx.fillStyle='#a0673f';ctx.fillRect(-100,1240,W+200,40);ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.strokeRect(-100,1240,W+200,40);ctx.fillStyle='#7a4c2d';ctx.fillRect(-100,1280,W+200,700);
  for(const[mx,col]of[[470,'#f4f3ef'],[640,'#2f6fd1']]){rr(ctx,mx-34,1176,68,66,10);shape(col,6);ctx.beginPath();ctx.arc(mx+40,1208,18,-1.4,1.4);ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.stroke();}
  ctx.restore();const v=ctx.createRadialGradient(540,900,500,540,900,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);}
function sEnd(t){const lt=t-62.8;ctx.fillStyle='#0b0810';ctx.fillRect(0,0,W,H);const k=popk(t,62.9,0.4);const j=lt<0.5?Math.sin(t*90)*6:0;
  ctx.save();ctx.translate(540+j,880);ctx.scale(k,k);ctx.font='900 170px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.lineWidth=20;ctx.strokeText('ЧАСТЬ 2',0,0);ctx.fillStyle='#ff3b3b';ctx.fillText('ЧАСТЬ 2',0,0);ctx.restore();
  const k2=ss(63.2,63.5,t);ctx.globalAlpha=k2;ctx.font='900 46px InterBlack';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ СЛЕДУЕТ',540,1020);ctx.globalAlpha=1;}

CAPS=[[0.2,1.0,'ТЕБЯ НЕ БУДУТ'],[1.0,1.75,'*ХВАТАТЬ.'],[1.95,2.35,'ТЕБЕ'],[2.35,3.5,'*УЛЫБНУТСЯ.'],
 [3.75,4.75,'ТЫ ИДЁШЬ'],[4.75,5.65,'ИЗ ШКОЛЫ.'],[5.75,6.6,'РЯДОМ ТОРМОЗИТ'],[6.6,7.55,'*БЕЛАЯ МАШИНА.'],[7.65,8.35,'ЗА РУЛЁМ'],[8.35,9.3,'*ЖЕНЩИНА В ОЧКАХ.'],
 [9.45,10.35,'«ДИМА, ПРИВЕТ!'],[10.35,11.3,'Я С МАМИНОЙ РАБОТЫ.'],[11.4,12.3,'МАМА В *БОЛЬНИЦЕ,'],[12.4,13.7,'*САДИСЬ, ОТВЕЗУ».'],
 [13.95,15.3,'ОНА ЗНАЕТ ТВОЁ *ИМЯ.'],[15.45,16.9,'ОНА ЗНАЕТ ПРО *МАМУ.'],[17.05,18.2,'ОНА НЕ ПОХОЖА'],[18.2,19.6,'НА *ПРЕСТУПНИКА.'],
 [19.9,21.0,'ПРАВИЛО ПЕРВОЕ:'],[21.1,22.0,'ИМЯ НИЧЕГО'],[22.0,23.2,'НЕ *ДОКАЗЫВАЕТ.'],[23.3,24.3,'ОНО НАПИСАНО'],[24.3,25.8,'НА ТВОЁМ *РЮКЗАКЕ.'],
 [26.1,27.1,'ПРАВИЛО ВТОРОЕ:'],[27.2,28.4,'*КОДОВОЕ СЛОВО.'],[28.5,29.3,'У ВАС С МАМОЙ'],[29.3,30.0,'ЕСТЬ СЛОВО,'],[30.0,30.8,'КОТОРОЕ ЗНАЕТЕ'],[30.8,31.55,'ТОЛЬКО *ВЫ.'],
 [31.7,32.5,'ТЫ СПРАШИВАЕШЬ:'],[32.5,33.3,'«КАКОЕ СЛОВО'],[33.3,34.4,'СКАЗАЛА МАМА?»'],[34.5,35.8,'УЛЫБКА *ПРОПАДАЕТ.'],[36.0,37.0,'«КАКОЕ СЛОВО?'],[37.0,38.6,'САДИСЬ *БЫСТРЕЕ».'],
 [39.6,40.6,'ПРАВИЛО ТРЕТЬЕ:'],[40.7,41.6,'УХОДИ *ПРОТИВ'],[41.6,42.8,'ДВИЖЕНИЯ МАШИНЫ.'],[42.9,43.7,'ЕЙ ПРИДЁТСЯ'],[43.7,44.9,'*РАЗВОРАЧИВАТЬСЯ,'],[45.0,45.7,'А ТЫ УЖЕ'],[45.7,46.9,'У *МАГАЗИНА.'],
 [47.1,48.4,'ТЫ НАБИРАЕШЬ *МАМУ.'],[48.6,49.3,'ГУДОК.'],[49.5,50.4,'ЕЩЁ ГУДОК.'],[50.6,51.1,'«АЛЛО?'],[51.1,52.2,'КАКАЯ *БОЛЬНИЦА?'],[52.3,53.5,'Я НА *РАБОТЕ».'],
 [53.7,54.6,'БЕЛАЯ МАШИНА'],[54.6,55.9,'*УЕЗЖАЕТ.'],
 [56.3,56.9,'ВЕЧЕРОМ'],[56.9,58.1,'ТВОЯ МЛАДШАЯ СЕСТРА'],[58.1,58.7,'ГОВОРИТ:'],[58.9,59.9,'«А КО МНЕ СЕГОДНЯ'],[59.9,61.0,'ПОДХОДИЛА *ТЁТЯ.'],[61.1,62.6,'С *МАМИНОЙ РАБОТЫ».']];
function overlay(t){if(t>=3.6&&t<62.8){const ts=t<47?'15:40':(t<56.2?'15:42':'21:40');ctx.font='900 40px InterBlack';ctx.textAlign='left';ctx.textBaseline='middle';
    if(Math.floor(t*1.6)%2===0){ctx.fillStyle='#ff3b3b';circ(ctx,62,92,12);ctx.fill();}ctx.lineWidth=8;ctx.strokeStyle='rgba(0,0,0,.5)';ctx.strokeText(ts,86,94);ctx.fillStyle='#fff';ctx.fillText(ts,86,94);}
  const f=Math.max(0,1-t/0.35);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}
  const e=ss(TT-0.4,TT,t);if(e>0){ctx.fillStyle=`rgba(0,0,0,${e})`;ctx.fillRect(0,0,W,H);}}
function render(t){if(!CACHE)initCaches();ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;ctx.setLineDash([]);ctx.clearRect(0,0,W,H);
  if(t<3.6)sHook(t);else if(t<8.5)shotWide(t-OFF);else if(t<13.9)shotClose(t-OFF);else if(t<19.8)sKnows(t);else if(t<26.0)sRule1(t);
  else if(t<31.6)sWord(t);else if(t<39.5)sClose2(t);else if(t<47.0)sMap(t);else if(t<53.6)sPhone(t);else if(t<56.2)sLeave(t);else if(t<62.8)sKitchen(t);else sEnd(t);
  ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;overlay(t);drawCaption(t);}

/* ---- speed: cache all blurred layers ---- */
let CACHE=null;
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function blurCopy(px){const c=mk(W,H),x=c.getContext('2d');x.filter=`blur(${px}px)`;x.drawImage(cv,0,0);return c;}
function heroBackRaw(){ctx.beginPath();ctx.moveTo(-40,1960);ctx.quadraticCurveTo(-30,1760,120,1740);ctx.lineTo(330,1740);ctx.quadraticCurveTo(470,1760,500,1960);ctx.closePath();shape('#e2483d',8);
  limb([[330,1760],[360,1840],[380,1960]],34,'#f3b62b',7);rr(ctx,150,1660,120,130,30);shape('#f6c9a4',7);circ(ctx,340,1590,40);shape('#f1bb93',7);
  circ(ctx,206,1560,190);shape('#3a2a22',8);ctx.fillStyle='#5a4136';ctx.beginPath();ctx.ellipse(200,1400,60,22,-0.3,0,7);ctx.fill();}
function initCaches(){CACHE={};ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';
  ctx.clearRect(0,0,W,H);bgWide(CAM_F,0);fgWide(CAM_F);CACHE.street=blurCopy(12);
  ctx.clearRect(0,0,W,H);heroBackRaw();CACHE.heroBack=blurCopy(4);ctx.clearRect(0,0,W,H);
  let o=mk(W+240,860),c=o.getContext('2d');c.translate(120,120);c.filter='blur(10px)';
  let g=c.createLinearGradient(0,0,0,500);g.addColorStop(0,'#7cc3f2');g.addColorStop(1,'#e8d2b8');c.fillStyle=g;c.fillRect(-100,-100,W+200,680);
  c.fillStyle='#f0c9a0';c.fillRect(-100,150,W+200,400);for(let k=0;k<7;k++){c.fillStyle='#9fd0ef';c.fillRect(k*170-20,210,110,130);}
  c.fillStyle='#4f9a4a';circ(c,900,260,160);c.fill();CACHE.out=o;
  o=mk(W,820);c=o.getContext('2d');c.filter='blur(8px)';c.fillStyle='#cfe6f5';c.beginPath();c.moveTo(150,540);c.lineTo(700,530);c.lineTo(760,700);c.lineTo(160,720);c.fill();CACHE.inlight=o;
  o=mk(W+240,H+240);c=o.getContext('2d');c.translate(120,120);c.filter='blur(14px)';c.fillStyle='#e9e2d4';c.fillRect(-100,-100,W+200,H+200);
  for(let i=0;i<6;i++){c.fillStyle=['#e2483d','#f3b62b','#3ddc84','#2f6fd1','#ff8a3d','#7c5cd6'][i];c.fillRect(60+i*170,300,120,600);}c.fillStyle='#d1c7b6';c.fillRect(-100,1000,W+200,1100);CACHE.phone=o;}
function blurStreet(t,dark=0.25){ctx.drawImage(CACHE.street,0,0);ctx.fillStyle=`rgba(20,16,30,${dark})`;ctx.fillRect(0,0,W,H);}
function closeScene(t,lt,womanFn){
  ctx.save();const z=(1+0.05*lt/8)*(1+0.05*(1-easeOut(lt/0.3)));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
  ctx.translate(Math.sin(t*1.3)*4,Math.cos(t*1.1)*3);ctx.drawImage(CACHE.out,-120,-120);
  const open=(nb)=>{if(!nb)ctx.beginPath();ctx.moveTo(60,1150);ctx.lineTo(60,560);ctx.quadraticCurveTo(64,500,130,496);ctx.lineTo(760,480);ctx.quadraticCurveTo(800,480,826,506);ctx.lineTo(1070,780);ctx.lineTo(1070,1150);ctx.closePath();};
  ctx.save();open();ctx.clip();const ig=ctx.createLinearGradient(0,480,0,1150);ig.addColorStop(0,'#454b5a');ig.addColorStop(1,'#272a33');ctx.fillStyle=ig;ctx.fillRect(0,460,W,700);
  ctx.drawImage(CACHE.inlight,0,0);rr(ctx,160,560,250,420,60);shape('#33363f',6);womanFn();ctx.restore();
  ctx.beginPath();ctx.rect(-80,420,W+160,1600);open(true);ctx.fillStyle='#f4f3ef';ctx.fill('evenodd');
  ctx.strokeStyle=OL;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-80,420);ctx.lineTo(W+80,420);ctx.stroke();
  open();ctx.strokeStyle='#26232c';ctx.lineWidth=22;ctx.stroke();open();ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.stroke();
  ctx.fillStyle='#8fb3cf';ctx.fillRect(66,1132,1000,14);ctx.fillStyle='#dcdde0';ctx.fillRect(-80,1560,W+160,400);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-80,1300,W+160,10);
  rr(ctx,230,1360,170,36,18);shape('#b7bbc2',6);
  ctx.save();ctx.translate(1020,1220);ctx.rotate(-0.08);ctx.beginPath();ctx.ellipse(0,0,120,78,0,0,7);shape('#f4f3ef',7);ctx.beginPath();ctx.ellipse(-8,4,90,52,0,0,7);shape('#9cc6e6',5);ctx.restore();
  ctx.restore();ctx.drawImage(CACHE.heroBack,0,4+Math.sin(t*2.4)*4);
  const fl=Math.max(0,1-lt/0.12);if(fl>0){ctx.fillStyle=`rgba(255,255,255,${fl*0.5})`;ctx.fillRect(0,0,W,H);}}
function shotClose(lt){closeScene(lt+OFF,lt-CUT,()=>drawWomanBig(lt));}
function sClose2(t){const lt=t-31.6,drop=ss(34.6,35.4,t),ang=ss(34.7,35.4,t)*0.65+ss(35.9,36.2,t)*0.35;
  const talk=(t>36.0&&t<38.6)?talkWave(t):0;const b=(t>37.0&&t<38.1)?Math.abs(Math.sin((t-37.0)*10)):0;
  closeScene(t,lt,()=>drawWomanP({lean:24+ss(35.8,36.4,t)*36,tilt:Math.sin(t*1.7)*0.03*(1-drop),angry:ang,smile:lerp(1,-0.35,drop),talk,glint:(t-35.1)/0.4,
    blink:(t>32.9&&t<33.02)?1:0,look:[-7,6],arm:{el:[880,1080],hd:[800,1130-b*40],rot:-b*0.2}}));
  plaque('2 · КОДОВОЕ СЛОВО',26.05,39.5,t);}

/* ---- captions in the reference style: stacked lines, karaoke grey->white, red key words ---- */
let BLOCKS=null;
function buildBlocks(){BLOCKS=[];let cur=null;
  for(const[a,b,txt]of CAPS){const words=txt.split(' ');const lens=words.map(w=>w.replace('*','').length+1),tot=lens.reduce((x,y)=>x+y,0);
    let acc=0;const ws=words.map((w,i)=>{const st=a+(b-a)*acc/tot;acc+=lens[i];return {w:w.replace('*',''),red:w[0]==='*',st};});
    const prevEnd=cur?/[.!?:»,—]$/.test(cur.ws[cur.ws.length-1].w)&&/[.!?:»]$/.test(cur.ws[cur.ws.length-1].w):true;
    if(cur&&!prevEnd&&a-cur.b<0.2&&cur.ws.length+ws.length<=4){cur.ws.push(...ws);cur.b=b;}
    else{cur={a,b,ws};BLOCKS.push(cur);}}
  for(let i=0;i<BLOCKS.length;i++){const nx=BLOCKS[i+1];BLOCKS[i].end=nx?Math.min(nx.a,BLOCKS[i].b+0.35):BLOCKS[i].b+0.35;}}
function drawCaption(t){if(!BLOCKS)buildBlocks();
  const B=BLOCKS.find(k=>t>=k.a-0.02&&t<k.end);if(!B)return;
  const size=94,lh=106,maxW=880;ctx.save();ctx.font=`900 ${size}px CapFont`;ctx.letterSpacing='1px';ctx.textBaseline='middle';ctx.textAlign='left';
  const sp=ctx.measureText(' ').width;const lines=[];let line=[],lw=0;
  for(const w of B.ws){const ww=ctx.measureText(w.w).width;if(line.length&&lw+sp+ww>maxW){lines.push([line,lw]);line=[];lw=0;}lw+=(line.length?sp:0)+ww;line.push(Object.assign({ww},w));}
  lines.push([line,lw]);
  const cy=1500,top=cy-(lines.length-1)*lh/2;
  const g=ctx.createLinearGradient(0,cy-420,0,cy+420);g.addColorStop(0,'rgba(10,8,20,0)');g.addColorStop(0.5,'rgba(10,8,20,.42)');g.addColorStop(1,'rgba(10,8,20,0)');ctx.fillStyle=g;ctx.fillRect(0,cy-420,W,840);
  lines.forEach(([ln,w],i)=>{let x=540-w/2;const y=top+i*lh;
    for(const wd of ln){const on=t>=wd.st;
      ctx.shadowColor='rgba(0,0,0,.75)';ctx.shadowBlur=22;ctx.shadowOffsetY=5;ctx.fillStyle=on?(wd.red?'#ff3b3b':'#ffffff'):'#8c90a6';ctx.fillText(wd.w,x,y);
      ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=4;ctx.shadowOffsetY=3;ctx.fillText(wd.w,x,y);x+=wd.ww+sp;}});
  ctx.restore();}
