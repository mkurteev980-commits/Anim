/* ================= EPISODE 11 «Кабинет 214» ================= */
const TT11=54.0;
const MOMC={j:'#7c5cd6',jd:'#6a4bc0',hem:'#6a4bc0',h:'#5a3a26',hl:'#7a5236',p:'#3a3550',pd:'#2c2840'};
// крупный план женщины (по образцу drawWomanP, с параметрами: волосы, пучок, очки, одежда)
function womanCU(p){const tilt=p.tilt||0,bl=p.blink||0,talk=p.talk||0,sm=p.smile??0.6,lk=p.look||[0,6],hair=p.hair||'#6b3f2a',hd=p.hairD||'#4f2c1d',top=p.top||'#2f5d4a',sk=p.skin||'#f2c3a0',ang=p.angry||0;
  ctx.save();
  ctx.beginPath();ctx.moveTo(300,1180);ctx.lineTo(306,1100);ctx.quadraticCurveTo(320,1010,450,990);ctx.lineTo(680,990);ctx.quadraticCurveTo(810,1010,826,1100);ctx.lineTo(830,1180);ctx.closePath();shape(top,7);
  ctx.beginPath();ctx.moveTo(500,992);ctx.lineTo(566,1080);ctx.lineTo(630,992);ctx.closePath();shape(p.collar||'#f4f3ef',6);
  if(p.brooch){circ(ctx,566,1110,16);shape('#f2c744',4);}
  ctx.save();ctx.translate(566,975);ctx.rotate(tilt);ctx.translate(-566,-975);
  if(p.long){ctx.beginPath();ctx.moveTo(410,820);ctx.quadraticCurveTo(380,1000,430,1080);ctx.lineTo(700,1080);ctx.quadraticCurveTo(752,1000,722,820);ctx.closePath();shape(hair,7);}
  else circ(ctx,566,820,182),shape(hair,7);
  if(p.bun!==false){circ(ctx,566,606,74);shape(hair,7);ctx.strokeStyle=hd;ctx.lineWidth=6;ctx.beginPath();ctx.arc(566,606,44,3.6,5.4);ctx.stroke();}
  rr(ctx,530,930,72,70,20);shape(sk,6);
  for(const d of[-1,1]){circ(ctx,566+d*150,840,30);shape(sk,6);if(p.earring){ctx.fillStyle='#f2c744';circ(ctx,566+d*152,880,9);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.stroke();}}
  ctx.beginPath();ctx.ellipse(566,830,150,170,0,0,7);shape(sk,7);
  ctx.beginPath();ctx.moveTo(416,800);ctx.quadraticCurveTo(410,660,560,646);ctx.quadraticCurveTo(706,650,718,790);ctx.quadraticCurveTo(660,700,590,706);ctx.quadraticCurveTo(500,712,416,800);ctx.closePath();shape(hair,7);
  ctx.strokeStyle=hd;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(470,700);ctx.quadraticCurveTo(540,668,640,680);ctx.stroke();
  if(p.wrinkles){ctx.strokeStyle='rgba(120,70,50,.45)';ctx.lineWidth=4;for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(566+d*120,850);ctx.lineTo(566+d*108,866);ctx.stroke();}ctx.beginPath();ctx.moveTo(520,738);ctx.lineTo(612,738);ctx.stroke();}
  for(const d of[-1,1]){const ex=566+d*68,ey=826,ry=20*(1-bl*0.92)*(1-ang*0.42);
    ctx.beginPath();ctx.ellipse(ex,ey,26,Math.max(ry,2),0,0,7);shape('#fff',4);
    if(bl<0.5){ctx.save();ctx.beginPath();ctx.ellipse(ex,ey,26,Math.max(ry,2),0,0,7);ctx.clip();ctx.fillStyle=p.iris||'#5b3a24';circ(ctx,ex+lk[0],ey+lk[1],11);ctx.fill();ctx.fillStyle=OL;circ(ctx,ex+lk[0],ey+lk[1],6);ctx.fill();ctx.fillStyle='#fff';circ(ctx,ex+lk[0]-3,ey+lk[1]-4,3);ctx.fill();ctx.restore();}
    ctx.strokeStyle=hd;ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex+d*34,ey-46-ang*4);ctx.quadraticCurveTo(ex,ey-60+ang*8,ex-d*30,ey-48+ang*20);ctx.stroke();}
  if(p.glasses){ctx.strokeStyle='#2b2530';ctx.lineWidth=9;for(const d of[-1,1]){rr(ctx,566+d*68-50,790,100,74,14);ctx.fillStyle=p.tint||'rgba(200,230,255,.14)';ctx.fill();ctx.stroke();}
    ctx.beginPath();ctx.moveTo(548,822);ctx.quadraticCurveTo(566,810,584,822);ctx.stroke();ctx.beginPath();ctx.moveTo(518,816);ctx.lineTo(420,808);ctx.moveTo(614,816);ctx.lineTo(712,808);ctx.stroke();}
  ctx.strokeStyle='#c98c6c';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(570,846);ctx.quadraticCurveTo(586,880,560,886);ctx.stroke();
  ctx.fillStyle='rgba(235,110,110,.25)';circ(ctx,466,890,26);ctx.fill();circ(ctx,666,890,26);ctx.fill();
  ctx.save();ctx.translate(566,930);
  if(talk>0.05){const h=8+talk*30;ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(0,4,40,0);ctx.quadraticCurveTo(0,h+14,-40,0);ctx.closePath();ctx.fillStyle='#7a2630';ctx.fill();ctx.strokeStyle=p.lips||'#a8404a';ctx.lineWidth=8;ctx.stroke();}
  else{ctx.strokeStyle=p.lips||'#a8404a';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-40,-2);ctx.quadraticCurveTo(0,20*sm,40,-2);ctx.stroke();}
  ctx.restore();ctx.restore();ctx.restore();}
// --- полицейская машина: белая машина + синяя полоса + мигалка
function policeCar(x,y,s,wr,t){drawCar(x,y,s,wr,0,0,t);ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#2f6fd1';ctx.fillRect(-318,-130,646,22);ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.strokeRect(-318,-130,646,22);
  ctx.font='900 30px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('ПОЛИЦИЯ',0,-119);
  rr(ctx,-60,-336,120,30,8);shape('#e9e4dc',5);const on=Math.floor(t*6)%2;rr(ctx,-56,-332,54,22,6);ctx.fillStyle=on?'#ff3b3b':'#7a1a1a';ctx.fill();rr(ctx,2,-332,54,22,6);ctx.fillStyle=on?'#1a3a7a':'#3d7cff';ctx.fill();
  const gc=on?'255,59,59':'61,124,255';const g=ctx.createRadialGradient(on?-30:30,-320,4,on?-30:30,-320,220);g.addColorStop(0,`rgba(${gc},.45)`);g.addColorStop(1,`rgba(${gc},0)`);ctx.fillStyle=g;ctx.fillRect(-260,-540,520,440);ctx.restore();}
function sCarGo(t){const lt=t;ctx.save();const pz=1+0.03*lt/4.9;ctx.translate(540,1000);ctx.scale(pz,pz);ctx.translate(-540,-1000);
  bgWide(CAM_F,t);const k=ss(0.9,4.6,t),cx=lerp(560,1640,k*k);policeCar(cx,1100,CAR_S,cx/(52*CAR_S),t);fgWide(CAM_F);
  ctx.fillStyle='rgba(255,190,120,.10)';ctx.fillRect(-100,-100,W+200,H+200);ctx.restore();
  const pk=popk(t,1.7,0.35);if(pk>0)pill(lerp(560,900,k),640,'ЗАДЕРЖАН',{size:52,bg:'#ff3b3b',sc:pk,rot:-0.05});
  plaque('МАМИНА КОЛЛЕГА · ЧАСТЬ 11',0.1,3.2,t);}
function bubble(x,y,w,h,lines,cols,size,k,tail){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.rotate(-0.03);
  ctx.beginPath();ctx.moveTo(-w*0.2,h/2-10);ctx.lineTo(tail||-w*0.3,h/2+120);ctx.lineTo(-w*0.02,h/2-10);ctx.closePath();shape('#fff',8);
  rr(ctx,-w/2,-h/2,w,h,60);shape('#fff',8);ctx.fillStyle='#fff';ctx.fillRect(-w*0.2+4,h/2-24,w*0.18,30);
  ctx.font=`900 ${size}px InterBlack`;ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>{ctx.fillStyle=cols[i]||OL;ctx.fillText(l,0,(i-(lines.length-1)/2)*size*1.18);});ctx.restore();}
function sQuote(t){const lt=t-4.9;ctx.fillStyle='#1a1230';ctx.fillRect(0,0,W,H);rays(t);
  const k=popk(t,5.0,0.4);if(k>0)bubble(540,760,900,380,['«ПРИДУМАЛА ВСЁ','НЕ СВЕТА»'],[OL,'#e2483d'],74,k);
  const q=popk(t,6.1,0.35);if(q>0)pill(540,1170,'ТОГДА КТО?',{size:60,bg:'#ffd400',fg:OL,sc:q,rot:0.04});
  // силуэт Гены за решёткой — маленький портрет
  flashIn(lt);}
// --- кухня вечером: Дима и мама
function kitchenMom(t,o){const lt=o.lt??9,z=o.z||1,fx=o.fx||540,fy=o.fy||900;ctx.save();ctx.translate(o.tx??fx,o.ty??fy);ctx.scale(z,z);ctx.translate(-fx,-fy);
  const pz=1+0.06*(1-easeOut(lt/0.3))+0.02*Math.min(lt,6)/6;ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  kitchenBg(t);
  drawHero({x:300,y:1440,s:1.6,t,noBag:true,look:o.dLook||[1,0.1],wide:o.dWide||0,mouth:o.dMouth||'flat',talk:o.dTalk||0,brow:o.dBrow||0,armA:o.dArm||0.06});
  if(o.mom){ctx.save();ctx.translate(800,0);drawHero({x:0,y:1440,s:2.05,t:t+1,flip:true,girl:true,noBag:true,look:o.mLook||[1,0],talk:o.mTalk||0,mouth:o.mMouth||'flat',brow:o.mBrow||0,col:MOMC,tilt:o.mTilt||0});ctx.restore();}
  if(o.phoneUp){ctx.save();ctx.translate(430,1060);ctx.rotate(-0.25);rr(ctx,-34,-60,68,120,12);shape('#1b1724',6);rr(ctx,-26,-52,52,96,8);ctx.fillStyle='#9fd3ff';ctx.fill();ctx.restore();}
  kitchenTable();ctx.restore();
  const v=ctx.createRadialGradient(540,900,500,540,900,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);}
function buzz(t,x,y,t0){if(t<t0)return;for(let r=0;r<3;r++){const a=((t-t0)/0.7+r/3)%1;ctx.strokeStyle=`rgba(255,212,0,${1-a})`;ctx.lineWidth=7;circ(ctx,x,y,40+a*90);ctx.stroke();}}
function sEvening(t){const lt=t-7.3;kitchenMom(t,{lt,dLook:[0.3,0.9],dArm:-0.6,phoneUp:true});buzz(t,470,1010,7.6);
  const pk=popk(t,8.2,0.35);if(pk>0)pill(540,560,'КЛАССНЫЙ ЧАТ · 5 «Б»',{size:46,bg:'#3d7cff',sc:pk,rot:-0.03});flashIn(lt);}
// --- переписка в телефоне
function chatPhone(t,t0,msgs,o){const lt=t-t0;ctx.save();const pz=1+0.06*(1-easeOut(lt/0.3))+0.04*Math.min(lt,6)/6;ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  ctx.drawImage(CACHE.kitchen,0,0);ctx.fillStyle='rgba(20,16,30,.45)';ctx.fillRect(0,0,W,H);
  limb([[980,2000],[700,1420]],170,o.sleeve||'#e2483d',8);ctx.beginPath();ctx.ellipse(720,1230,110,150,-0.3,0,7);shape('#f2c3a0',7);
  ctx.save();ctx.translate(540,860);ctx.rotate(-0.04);rr(ctx,-250,-500,500,1000,64);shape('#1b1724',8);
  rr(ctx,-226,-476,452,952,46);ctx.fillStyle='#eef0f6';ctx.fill();rr(ctx,-60,-462,120,28,14);ctx.fillStyle='#000';ctx.fill();
  ctx.save();rr(ctx,-226,-476,452,952,46);ctx.clip();ctx.fillStyle='#3d7cff';ctx.fillRect(-226,-476,452,150);
  circ(ctx,-150,-386,40);shape(o.avaCol||'#ff9db8',4);ctx.fillStyle='#fff';ctx.font='900 40px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.ava||'И',-150,-382);
  ctx.textAlign='left';ctx.font='900 30px InterBlack';ctx.fillText(o.title,-96,-400);ctx.font='700 22px InterBlack';ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillText(o.sub,-96,-366);
  let y=-280;msgs.forEach(([txt,ts,red],i)=>{if(t<ts)return;const k=popk(t,ts,0.3);ctx.save();ctx.translate(-200,y);ctx.scale(k,k);ctx.font='800 30px InterBlack';const lines=txt.split('|');const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+44,h=lines.length*40+26;
    rr(ctx,0,0,w,h,22);ctx.fillStyle=red?'#ffe1e1':'#fff';ctx.fill();ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=red?'#d0202a':'#1b1724';ctx.textBaseline='top';lines.forEach((l,j)=>ctx.fillText(l,22,14+j*40));ctx.restore();y+=lines.length*40+46;});
  if(o.typing&&t>o.typing[0]&&t<o.typing[1]){rr(ctx,-200,y,120,60,22);ctx.fillStyle='#fff';ctx.fill();for(let j=0;j<3;j++){circ(ctx,-170+j*30,y+30,8);ctx.fillStyle=`rgba(80,80,100,${0.4+0.6*Math.abs(Math.sin(t*8+j))})`;ctx.fill();}}
  ctx.restore();ctx.restore();ctx.restore();flashIn(lt);}
function sChat(t){chatPhone(t,9.7,[['Дима, завтра после|уроков зайди|в кабинет 214.',10.0],['Один.',13.2,true],['Это сюрприз для мамы 🎁',14.0]],{title:'Ирина Петровна',sub:'классный руководитель',ava:'И',typing:[9.75,10.0]});}
// --- карточки правил на тёмном фоне с лучами
function ruleBg(t){ctx.fillStyle='#1a1230';ctx.fillRect(0,0,W,H);rays(t);}
function cross(t,t0,cx,cy,w,h){const xk=clamp((t-t0)/0.3);if(xk<=0)return;ctx.lineCap='round';for(const[a,b,c,d,o]of[[-w,-h,w,h,0],[w,-h,-w,h,0.12]]){const k2=clamp((t-t0-o)/0.2);if(k2<=0)continue;
  ctx.strokeStyle=OL;ctx.lineWidth=46;ctx.beginPath();ctx.moveTo(cx+a,cy+b);ctx.lineTo(cx+lerp(a,c,k2),cy+lerp(b,d,k2));ctx.stroke();ctx.strokeStyle='#ff3b3b';ctx.lineWidth=30;ctx.stroke();}}
function sRule1(t){const lt=t-15.3;ruleBg(t);const k=popk(t,15.5,0.4);if(k>0)bubble(540,700,880,340,['«ПРИХОДИ ОДИН.','ЭТО СЮРПРИЗ»'],[OL,'#e2483d'],72,k);
  cross(t,19.6,540,700,330,150);const p1=popk(t,19.9,0.35);if(p1>0)pill(540,1030,'НЕ СЮРПРИЗ',{size:54,bg:'#ff3b3b',sc:p1,rot:-0.04});
  const p2=popk(t,20.9,0.35);if(p2>0){pill(540,1180,'ПОКАЖИ МАМЕ',{size:60,bg:'#3ddc84',fg:OL,sc:p2,rot:0.03});}
  plaque('1 · «ПРИХОДИ ОДИН» — ПОКАЖИ МАМЕ',15.3,21.7,t);flashIn(lt);}
function sMom(t){const lt=t-21.7;if(t<23.3)kitchenMom(t,{lt,mom:true,dLook:[1,0],mLook:[-1,0.6],dArm:-0.5,phoneUp:true});
  else kitchenMom(t,{lt:t-23.3,mom:true,z:1.55,fx:820,fy:780,tx:620,ty:800,mLook:[-0.6,0.8],mTalk:(t>23.4&&t<25.6)?talkWave(t):0,mBrow:3});
  const pk=popk(t,24.6,0.35);if(pk>0)pill(540,1260,'НОМЕР НЕ ТОТ',{size:56,bg:'#ff3b3b',sc:pk,rot:-0.04});flashIn(t<23.3?lt:t-23.3);}
function contactCard(x,y,num,ok,k){ctx.save();ctx.translate(x,y);ctx.scale(k,k);rr(ctx,-380,-90,760,180,40);shape('#fff',7);circ(ctx,-280,0,58);shape('#ff9db8',5);ctx.fillStyle='#fff';ctx.font='900 56px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('И',-280,4);
  ctx.textAlign='left';ctx.fillStyle=OL;ctx.font='900 40px InterBlack';ctx.fillText('Ирина Петровна',-196,-26);ctx.font='800 34px InterBlack';ctx.fillStyle=ok?'#1f9d55':'#d0202a';ctx.fillText(num,-196,30);ctx.restore();}
function sRule2(t){const lt=t-26.0;ruleBg(t);const k1=popk(t,26.3,0.35),k2=popk(t,27.2,0.35);if(k1>0)contactCard(540,560,'+7 9•• •••-12-34',true,k1);if(k2>0)contactCard(540,800,'+7 9•• •••-77-01',false,k2);
  if(t>27.7){pill(540,410,'ОДНО ФОТО — ДВА НОМЕРА',{size:40,bg:'#ffd400',fg:OL,sc:popk(t,27.7,0.3)});}
  cross(t,28.6,540,800,380,90);const p=popk(t,29.9,0.35);if(p>0){ctx.save();ctx.translate(540,1120);ctx.scale(p,p);circ(ctx,-230,0,64);shape('#3ddc84',6);ctx.fillStyle=OL;ctx.font='900 64px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✆',-230,4);ctx.restore();pill(600,1120,'ПОЗВОНИ ГОЛОСОМ',{size:54,bg:'#3ddc84',fg:OL,sc:p,rot:0.02});}
  plaque('2 · ФОТО И ИМЯ — НЕ ДОКАЗАТЕЛЬСТВО',26.0,31.6,t);flashIn(lt);}
function sCallT(t){phone(t,{t0:31.6,bg:CACHE.kitchen,name:'Учительница',letter:'И',col:'#ff9db8',conn:31.65,incoming:false,sleeve:'#7c5cd6',chips:[['«Я НИЧЕГО НЕ ПИСАЛА»',32.6,1170,'#ffd400',-0.04]]});}
function door214(cx,cy,s,plate,open){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);rr(ctx,-170,-430,340,860,10);shape('#e9e4dc',8);rr(ctx,-140,-400,280,830,6);shape(open?'#2a2030':'#9a6a45',7);
  if(!open){for(const yy of[-320,40])rr(ctx,-110,yy,220,300,8),ctx.strokeStyle='rgba(60,30,10,.35)',ctx.lineWidth=6,ctx.stroke();circ(ctx,100,40,16);shape('#f2c744',5);}
  rr(ctx,-110,-520,220,70,12);shape('#3d7cff',6);ctx.fillStyle='#fff';ctx.font='900 44px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(plate,0,-484);ctx.restore();}
function sRule3(t){const lt=t-33.7;ruleBg(t);const k=popk(t,33.9,0.4);if(k>0){ctx.save();ctx.translate(540,760);ctx.scale(k*0.62,k*0.62);door214(0,0,1,'214',false);ctx.restore();}
  if(t>34.5){const a=popk(t,34.5,0.3);ctx.save();ctx.translate(250,1000);ctx.scale(a,a);circ(ctx,0,-70,40);shape('#f2c3a0',5);rr(ctx,-45,-30,90,140,30);shape('#e2483d',5);ctx.restore();cross(t,35.4,250,960,90,110);}
  if(t>36.0){const a=popk(t,36.0,0.3);ctx.save();ctx.translate(820,1000);ctx.scale(a,a);circ(ctx,40,-110,42);shape('#f2c3a0',5);rr(ctx,-5,-66,92,210,30);shape('#7c5cd6',5);circ(ctx,-60,-60,32);shape('#f2c3a0',5);rr(ctx,-96,-28,72,110,26);shape('#e2483d',5);ctx.restore();}
  const p=popk(t,36.6,0.35);if(p>0)pill(540,1260,'ТОЛЬКО СО ВЗРОСЛЫМ',{size:58,bg:'#3ddc84',fg:OL,sc:p,rot:-0.02});
  plaque('3 · В КАБИНЕТЫ — ТОЛЬКО СО ВЗРОСЛЫМ',33.7,38.5,t);flashIn(lt);}
// --- школьный коридор в перспективе
function corridor(t,focus){ctx.fillStyle='#efe8d6';ctx.fillRect(0,0,W,H);const vx=540,vy=880;
  ctx.fillStyle='#f5f0e2';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);ctx.lineTo(vx+170,vy-260);ctx.lineTo(vx-170,vy-260);ctx.closePath();ctx.fill();
  for(let i=0;i<4;i++){const y=60+i*90,ww=220-i*40;rr(ctx,vx-ww/2,y*(1-i*0.12)+i*40,ww,18,9);ctx.fillStyle='#fffbe8';ctx.fill();}
  ctx.fillStyle='#c9a880';ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(W,H);ctx.lineTo(vx+170,vy+260);ctx.lineTo(vx-170,vy+260);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(110,70,40,.2)';ctx.lineWidth=4;for(let i=-6;i<=6;i++){ctx.beginPath();ctx.moveTo(vx+i*30,vy+260);ctx.lineTo(vx+i*220,H);ctx.stroke();}
  for(const s of[-1,1]){ctx.fillStyle='#e2dccb';ctx.beginPath();ctx.moveTo(s<0?0:W,0);ctx.lineTo(vx+s*170,vy-260);ctx.lineTo(vx+s*170,vy+260);ctx.lineTo(s<0?0:W,H);ctx.closePath();ctx.fill();
    for(let i=0;i<7;i++){const f0=i/7,f1=(i+0.8)/7;const X=f=>lerp(s<0?0:W,vx+s*170,f),Yt=f=>lerp(380,vy-140,f),Yb=f=>lerp(1560,vy+200,f);
      ctx.beginPath();ctx.moveTo(X(f0),Yt(f0));ctx.lineTo(X(f1),Yt(f1));ctx.lineTo(X(f1),Yb(f1));ctx.lineTo(X(f0),Yb(f0));ctx.closePath();ctx.fillStyle=i%3===1?'#7f9fd0':'#9ab4dd';ctx.fill();ctx.strokeStyle='rgba(40,40,80,.35)';ctx.lineWidth=3;ctx.stroke();}}
  rr(ctx,vx-150,vy-250,300,500,6);ctx.fillStyle='#fffbe6';ctx.fill();
  // дверь 214 справа ближе к концу
  ctx.save();ctx.translate(780,820);ctx.scale(0.42,0.42);door214(0,0,1,'214',false);ctx.restore();
  if(focus){const g=ctx.createRadialGradient(780,820,10,780,820,300);g.addColorStop(0,'rgba(255,59,59,.25)');g.addColorStop(1,'rgba(255,59,59,0)');ctx.fillStyle=g;ctx.fillRect(480,520,600,600);}}
function sCorr(t){const lt=t-38.5;ctx.save();const pz=1+0.05*(1-easeOut(lt/0.3))+0.05*lt/3;ctx.translate(540,1000);ctx.scale(pz,pz);ctx.translate(-540,-1000);corridor(t,t>40);
  const k=clamp(lt/3,0,1),sc=lerp(1.25,0.75,k);drawHero({x:lerp(360,640,k),y:lerp(1650,1300,k),s:sc,t,girl:true,noBag:true,col:MOMC,amp:1,ph:t*9,look:[1,-0.2],mouth:'flat'});ctx.restore();
  const p=popk(t,39.0,0.35);if(p>0)pill(780,560,'КАБ. 214',{size:40,bg:'#ff3b3b',sc:p});flashIn(lt);}
function sDoor(t){const lt=t-41.5;ctx.save();const z=1+0.06*lt/2+0.05*(1-easeOut(lt/0.3));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);ctx.fillStyle='#e2dccb';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#9ab4dd';ctx.fillRect(0,0,180,H);ctx.fillRect(900,0,180,H);door214(540,1000,1.5,'214',lt>1.2);
  const pk=popk(t,42.2,0.35);if(pk>0){ctx.save();ctx.translate(540,240);ctx.scale(pk,pk);rr(ctx,-260,-60,520,120,16);shape('#14101e',6);ctx.fillStyle='#ffd400';ctx.font='900 64px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ЗАВУЧ',0,4);ctx.restore();}
  ctx.restore();flashIn(lt);}
// --- фото на столе: завуч, Света, дядя Гена — «Семья»
function miniHead(x,y,s,o){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(o.bun){circ(ctx,0,-130,40);shape(o.hair,5);}ctx.beginPath();ctx.ellipse(0,-30,92,104,0,0,7);shape(o.hair,6);
  rr(ctx,-60,40,120,140,40);shape(o.top,6);ctx.beginPath();ctx.ellipse(0,-20,80,92,0,0,7);shape('#f2c3a0',6);
  if(o.cap){ctx.beginPath();ctx.ellipse(0,-90,92,46,0,Math.PI,0);shape('#1f2a4a',6);rr(ctx,-100,-96,200,22,10);shape('#16203a',5);circ(ctx,0,-110,10);ctx.fillStyle='#f2c744';ctx.fill();}
  else{ctx.beginPath();ctx.moveTo(-80,-30);ctx.quadraticCurveTo(-78,-110,0,-112);ctx.quadraticCurveTo(78,-110,80,-30);ctx.quadraticCurveTo(40,-80,0,-80);ctx.quadraticCurveTo(-40,-80,-80,-30);ctx.closePath();shape(o.hair,5);}
  for(const d of[-1,1]){circ(ctx,d*30,-20,15);shape('#fff',4);circ(ctx,d*30,-18,6);ctx.fillStyle=OL;ctx.fill();if(o.glasses){ctx.strokeStyle=OL;ctx.lineWidth=5;rr(ctx,d*30-24,-40,48,40,8);ctx.stroke();}}
  if(o.mustache){ctx.beginPath();ctx.moveTo(-34,30);ctx.quadraticCurveTo(0,10,34,30);ctx.quadraticCurveTo(0,22,-34,30);shape('#4a3020',4);}
  ctx.strokeStyle='#a8404a';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-18,44);ctx.quadraticCurveTo(0,54,18,44);ctx.stroke();ctx.restore();}
function sPhoto(t){const lt=t-43.5;ctx.fillStyle='#5a3a26';ctx.fillRect(0,0,W,H);for(let y=0;y<H;y+=60){ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,y+rnd(y)*20);ctx.lineTo(W,y);ctx.stroke();}
  const z=lerp(0.9,1.15,easeOut(lt/5));ctx.save();ctx.translate(540,860);ctx.scale(z,z);ctx.rotate(-0.04);
  rr(ctx,-400,-330,800,660,16);shape('#c9a24a',10);rr(ctx,-360,-290,720,500,6);ctx.fillStyle='#bfe0f2';ctx.fill();ctx.save();rr(ctx,-360,-290,720,500,6);ctx.clip();ctx.fillStyle='#8ac06a';ctx.fillRect(-360,90,720,140);
  const hl=[[ -220,'#2f5d4a',{hair:'#8a8a90',bun:true,glasses:true,top:'#2f5d4a'},44.6],[0,'#d8b48a',{hair:'#6b3f2a',bun:true,glasses:true,top:'#d8b48a'},45.2],[220,'#1b1724',{hair:'#3a2a22',cap:true,mustache:true,top:'#1b1724'},45.7]];
  hl.forEach(([x,c,o,tt])=>{miniHead(x,40,1.05,o);});ctx.restore();
  ctx.fillStyle='#f4f3ef';rr(ctx,-360,224,720,90,6);ctx.fill();ctx.font='italic 900 64px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#2b2530';ctx.fillText(t>47.6?'«Семья»':'',0,270);
  // кружки по словам
  hl.forEach(([x,c,o,tt],i)=>{if(t<tt)return;const k=popk(t,tt,0.3);ctx.lineWidth=10;ctx.strokeStyle=i===0?'#ff3b3b':'#ffd400';circ(ctx,x,20,130*k);ctx.stroke();});
  ctx.restore();const names=[['ЗАВУЧ',44.6,'#ff3b3b'],['СВЕТА',45.2,'#ffd400'],['ГЕНА',45.7,'#ffd400']];
  names.forEach(([n,tt,c],i)=>{const k=popk(t,tt,0.3);if(k>0)pill(lerp(260,820,i/2),1300,n,{size:40,bg:c,fg:i?OL:'#fff',sc:k});});flashIn(lt);}
const ZAV={hair:'#8a8a90',hairD:'#5e5e66',top:'#2f5d4a',collar:'#f4f3ef',glasses:true,tint:'rgba(40,40,60,.25)',iris:'#3a3a44',wrinkles:true,brooch:true,lips:'#8a2a36'};
function sZav(t){const lt=t-48.9;ctx.save();const z=1+0.08*easeOut(lt/2.7)+0.05*(1-easeOut(lt/0.3));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
  ctx.fillStyle='#e2dccb';ctx.fillRect(0,0,W,H);ctx.fillStyle='#2e5e45';rr(ctx,80,240,520,300,10);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';ctx.font='900 52px InterBlack';ctx.textAlign='center';ctx.fillText('РАСПИСАНИЕ',340,330);for(let i=0;i<4;i++)ctx.fillRect(130,380+i*40,420,8);
  rr(ctx,760,220,200,260,10);shape('#c9a24a',7);rr(ctx,780,240,160,220,4);ctx.fillStyle='#bfe0f2';ctx.fill();
  ctx.save();ctx.translate(0,140);womanCU(Object.assign({},ZAV,{talk:(t>48.95&&t<51.1)?talkWave(t)*0.8:0,blink:(lt>2.3&&lt<2.42)?1:0,look:[0,4],smile:lt>1.9?1.0:0.4}));ctx.restore();
  ctx.fillStyle='#7a4c2d';ctx.fillRect(-100,1500,W+200,500);ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.strokeRect(-100,1500,W+200,40);ctx.fillStyle='#a0673f';ctx.fillRect(-100,1500,W+200,40);
  rr(ctx,160,1440,240,70,8);shape('#f4f3ef',5);ctx.restore();
  ctx.fillStyle=`rgba(80,0,10,${0.25*ss(50.0,51.4,t)})`;ctx.fillRect(0,0,W,H);flashIn(lt);}
function sEnd11(t){const lt=t-51.6;ctx.fillStyle='#0b0810';ctx.fillRect(0,0,W,H);const k=popk(t,51.7,0.4),j=lt<0.5?Math.sin(t*90)*6:0;
  ctx.save();ctx.translate(540+j,880);ctx.scale(k,k);ctx.font='900 170px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.lineWidth=20;ctx.strokeText('ЧАСТЬ 12',0,0);ctx.fillStyle='#ff3b3b';ctx.fillText('ЧАСТЬ 12',0,0);ctx.restore();
  ctx.globalAlpha=ss(52.0,52.3,t);ctx.font='900 46px InterBlack';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('МАМИНА КОЛЛЕГА',540,1020);ctx.font='900 34px InterBlack';ctx.fillStyle='#9a96a8';ctx.fillText('ПРОДОЛЖЕНИЕ СЛЕДУЕТ',540,1080);ctx.globalAlpha=1;}
function overlay(t){if(t<51.6){const ts=t<7.3?'08:40':(t<38.5?'19:30':'08:15');ctx.font='900 40px InterBlack';ctx.textAlign='left';ctx.textBaseline='middle';
    if(Math.floor(t*1.6)%2===0){ctx.fillStyle='#ff3b3b';circ(ctx,62,92,12);ctx.fill();}ctx.lineWidth=8;ctx.strokeStyle='rgba(0,0,0,.5)';ctx.strokeText(ts,86,94);ctx.fillStyle='#fff';ctx.fillText(ts,86,94);}
  const f=Math.max(0,1-t/0.3);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}const e=ss(TT11-0.4,TT11,t);if(e>0){ctx.fillStyle=`rgba(0,0,0,${e})`;ctx.fillRect(0,0,W,H);}}
function render(t){if(!CACHE)initCaches();if(!CACHE.kitchen){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);kitchenBg(0);kitchenTable();CACHE.kitchen=blurCopy(14);ctx.clearRect(0,0,W,H);}
  ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;ctx.setLineDash([]);ctx.clearRect(0,0,W,H);
  if(t<4.9)sCarGo(t);else if(t<7.3)sQuote(t);else if(t<9.7)sEvening(t);else if(t<15.3)sChat(t);else if(t<21.7)sRule1(t);else if(t<26.0)sMom(t);
  else if(t<31.6)sRule2(t);else if(t<33.7)sCallT(t);else if(t<38.5)sRule3(t);else if(t<41.5)sCorr(t);else if(t<43.5)sDoor(t);else if(t<48.9)sPhoto(t);else if(t<51.6)sZav(t);else sEnd11(t);
  ctx.setTransform(1,0,0,1,0,0);drawCaption(t);overlay(t);}
