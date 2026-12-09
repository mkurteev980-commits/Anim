/* ================= EPISODE 2 ================= */
const TT2=64.0,SONYA={j:'#ff7eb6',jd:'#e0609a',hem:'#e0609a',h:'#7a4a2a',hl:'#9a6440'};
function kitchenBg(t){const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#4a3f5c');g.addColorStop(1,'#2e2840');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,1700);
  rr(ctx,560,280,420,500,10);shape('#0e1430',8);ctx.save();rr(ctx,560,280,420,500,10);ctx.clip();
  for(let i=0;i<7;i++){const bx=560+i*64,bh=140+rnd(i+40)*220;ctx.fillStyle='#1b2348';ctx.fillRect(bx,780-bh,56,bh);for(let r=0;r<6;r++)if(rnd(i*13+r)>0.5){ctx.fillStyle='#ffd27a';ctx.fillRect(bx+10+(r%2)*22,790-bh+16+Math.floor(r/2)*40,12,16);}}
  ctx.fillStyle='#fdf6d0';circ(ctx,900,360,30);ctx.fill();ctx.restore();ctx.strokeStyle=OL;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(770,280);ctx.lineTo(770,780);ctx.moveTo(560,520);ctx.lineTo(980,520);ctx.stroke();
  ctx.strokeStyle=OL;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(300,-200);ctx.lineTo(300,250);ctx.stroke();ctx.beginPath();ctx.moveTo(230,330);ctx.lineTo(260,250);ctx.lineTo(340,250);ctx.lineTo(370,330);ctx.closePath();shape('#f3b62b',6);
  const lg=ctx.createRadialGradient(300,340,10,300,340,700);lg.addColorStop(0,'rgba(255,214,120,.35)');lg.addColorStop(1,'rgba(255,214,120,0)');ctx.fillStyle=lg;ctx.fillRect(-200,0,1300,1500);
  circ(ctx,140,460,62);shape('#f4f3ef',6);ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(140,460);ctx.lineTo(140,418);ctx.moveTo(140,460);ctx.lineTo(116,476);ctx.stroke();}
function kitchenTable(){ctx.fillStyle='#a0673f';ctx.fillRect(-200,1240,W+400,40);ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.strokeRect(-200,1240,W+400,40);ctx.fillStyle='#7a4c2d';ctx.fillRect(-200,1280,W+400,900);
  for(const[mx,col]of[[470,'#f4f3ef'],[640,'#2f6fd1']]){rr(ctx,mx-34,1176,68,66,10);shape(col,6);ctx.beginPath();ctx.arc(mx+40,1208,18,-1.4,1.4);ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.stroke();}}
function kitchenScene(t,o){const z=o.z||1,fx=o.fx||540,fy=o.fy||900,tx=o.tx??fx,ty=o.ty??fy,lt=o.lt??9;
  ctx.save();ctx.translate(tx,ty);ctx.scale(z,z);ctx.translate(-fx,-fy);const pz=1+0.06*(1-easeOut(lt/0.3))+0.02*Math.min(lt,6)/6;ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  kitchenBg(t);
  drawHero({x:300,y:1440,s:1.6,t,noBag:true,look:o.dLook||[1,0.1],wide:o.dWide||0,mouth:o.dMouth||'flat',talk:o.dTalk||0,blink:o.dBlink||0,brow:o.dBrow||0});
  ctx.save();ctx.translate(800,0);drawHero({x:0,y:1440,s:1.15,t:t+1,flip:true,girl:true,noBag:true,look:o.sLook||[1,0],talk:o.sTalk||0,mouth:o.sMouth||'smile',brow:o.sBrow||0,col:SONYA,blink:o.sBlink||0,tilt:o.sTilt||0});ctx.restore();
  kitchenTable();ctx.restore();
  if(o.tint){ctx.fillStyle=o.tint;ctx.fillRect(0,0,W,H);}
  const v=ctx.createRadialGradient(540,900,500,540,900,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);}
const DIMA_CU={z:2.5,fx:330,fx2:0,fy:830,tx:540,ty:820},SONYA_CU={z:2.7,fx:775,fy:1000,tx:540,ty:860};
function rays(t,col='rgba(255,255,255,.04)'){ctx.save();ctx.translate(540,820);ctx.rotate(t*0.15);for(let k=0;k<12;k++){ctx.rotate(Math.PI/6);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-140,-1500);ctx.lineTo(140,-1500);ctx.fill();}ctx.restore();}
function flashIn(lt){const f=0.3*(1-easeOut(lt/0.25));if(f>0){ctx.fillStyle=`rgba(255,255,255,${f})`;ctx.fillRect(0,0,W,H);}}
function sFlash(t){const lt=t-3.7,w=Math.sin((t-3.7)*13);
  closeScene(t,lt,()=>drawWomanP({lean:24,tilt:Math.sin(t*1.7)*0.03,smile:1,talk:0,look:[-7,6],arm:{el:[870,960],hd:[850+w*36,760],rot:w*0.35}}));
  ctx.fillStyle='rgba(120,20,30,.22)';ctx.fillRect(0,0,W,H);for(let i=0;i<6;i++){ctx.fillStyle='rgba(255,255,255,.05)';ctx.fillRect(0,(t*900+i*330)%H,W,3);}
  pill(540,250,'СЕГОДНЯ ДНЁМ',{size:42,bg:'#14101e',fg:'#ffd400'});}
function sFlash2(t){const lt=t-6.6;closeScene(t,lt+3,()=>drawWomanP({lean:30,smile:lerp(1,1.35,ss(6.7,7.0,t)),glint:(t-6.95)/0.4,look:[-7,6],arm:{el:[880,1080],hd:[800,1130],rot:0}}));
  ctx.fillStyle='rgba(120,20,30,.22)';ctx.fillRect(0,0,W,H);flashIn(lt);}
function sSecret(t){const lt=t-19.25;ctx.fillStyle='#1a1230';ctx.fillRect(0,0,W,H);rays(t);
  const k=popk(t,19.5,0.4),sh=(t>22.8&&t<25.1)?Math.sin(t*40)*5:0;
  if(k>0){ctx.save();ctx.translate(540+sh,760);ctx.rotate(-0.03);ctx.scale(k,k);
    ctx.beginPath();ctx.moveTo(-160,140);ctx.lineTo(-230,300);ctx.lineTo(-40,150);ctx.closePath();shape('#fff',8);
    rr(ctx,-390,-210,780,380,60);shape('#fff',8);ctx.fillStyle='#fff';ctx.fillRect(-150,120,120,40);
    ctx.fillStyle=OL;ctx.font='900 98px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('«ЭТО НАШ',0,-70);ctx.fillStyle='#e2483d';ctx.fillText('СЕКРЕТ»',0,50);
    ctx.save();ctx.translate(300,-190);rr(ctx,-40,-16,80,66,12);shape('#f3b62b',6);ctx.beginPath();ctx.arc(0,-16,27,Math.PI,0);ctx.strokeStyle=OL;ctx.lineWidth=11;ctx.stroke();ctx.restore();
    ctx.restore();}
  const xk=clamp((t-25.1)/0.3);if(xk>0){ctx.lineCap='round';for(const[a,b,c,d,o]of[[-340,-180,340,260,0],[340,-180,-340,260,0.12]]){const k2=clamp((t-25.1-o)/0.2);if(k2<=0)continue;
    ctx.strokeStyle=OL;ctx.lineWidth=52;ctx.beginPath();ctx.moveTo(540+a,760+b);ctx.lineTo(540+lerp(a,c,k2),760+lerp(b,d,k2));ctx.stroke();ctx.strokeStyle='#ff3b3b';ctx.lineWidth=36;ctx.stroke();}}
  const pk=popk(t,25.25,0.35);if(pk>0)pill(540,1170,'ОПАСНЫЙ СЕКРЕТ',{size:56,bg:'#ff3b3b',sc:pk,rot:-0.04});
  flashIn(lt);plaque('1 · СЕКРЕТОВ ОТ РОДИТЕЛЕЙ НЕТ',19.25,30.15,t);}
function sNewWord(t){const lt=t-30.15;ctx.fillStyle='#141a33';ctx.fillRect(0,0,W,H);rays(t);
  const k=popk(t,30.35,0.4);ctx.save();ctx.translate(540,740);ctx.rotate(-0.04);ctx.scale(k,k);
  rr(ctx,-380,-260,760,520,24);shape('#efe3c8',8);ctx.strokeStyle='rgba(120,90,50,.25)';ctx.lineWidth=3;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-340,-120+i*60);ctx.lineTo(340,-120+i*60);ctx.stroke();}
  ctx.fillStyle=OL;ctx.font='900 70px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('КОДОВОЕ СЛОВО',0,-170);
  rr(ctx,-290,-60,580,130,18);shape('#14101e',6);
  const fo=ss(33.9,34.5,t);if(fo<1){ctx.globalAlpha=1-fo;ctx.fillStyle='#ffd400';ctx.font='900 80px InterBlack';ctx.fillText('★ ★ ★ ★ ★',0,8);ctx.globalAlpha=1;}
  const st=clamp((t-33.5)/0.35);if(st>0&&fo<1){ctx.globalAlpha=1-fo;ctx.strokeStyle='#ff3b3b';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-260,10);ctx.lineTo(-260+520*st,0);ctx.stroke();ctx.globalAlpha=1;}
  for(let i=0;i<5;i++){const p=popk(t,35.7+i*0.12,0.3);if(p<=0)continue;ctx.save();ctx.translate(-200+i*100,8);ctx.scale(p,p);ctx.fillStyle='#3ddc84';ctx.font='900 80px InterBlack';ctx.fillText('★',0,0);ctx.restore();}
  const nk=popk(t,35.75,0.35);if(nk>0)pill(300,-250,'НОВОЕ',{size:40,bg:'#3ddc84',fg:OL,sc:nk,rot:0.08});
  ctx.save();ctx.translate(0,160);rr(ctx,-44,-20,88,74,12);shape('#f3b62b',6);ctx.beginPath();ctx.arc(0,-20,30,Math.PI,0);ctx.strokeStyle=OL;ctx.lineWidth=12;ctx.stroke();circ(ctx,0,18,10);ctx.fillStyle=OL;ctx.fill();ctx.restore();
  ctx.restore();
  const av=[['М','#7c5cd6','МАМА'],['Д','#e2483d','ДИМА'],['С','#ff7eb6','СОНЯ']];
  for(let i=0;i<3;i++){const a=popk(t,37.1+i*0.15,0.35);if(a<=0)continue;const x=[250,540,830][i];ctx.save();ctx.translate(x,1200);ctx.scale(a,a);circ(ctx,0,0,82);shape(av[i][1],7);
    ctx.fillStyle='#fff';ctx.font='900 84px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(av[i][0],0,6);ctx.restore();pill(x,1318,av[i][2],{size:32,sc:a});}
  flashIn(lt);plaque('2 · СЛОВО УЗНАЛИ — МЕНЯЙ',30.15,38.45,t);}
function phone(t,o){const lt=t-o.t0;ctx.save();const pz=1+0.06*(1-easeOut(lt/0.3))+0.03*Math.min(lt,6)/6;ctx.translate(540,900);ctx.scale(pz,pz);ctx.translate(-540,-900);
  ctx.drawImage(o.bg,o.bg===CACHE.phone?-120:0,o.bg===CACHE.phone?-120:0);ctx.fillStyle='rgba(20,16,30,.35)';ctx.fillRect(0,0,W,H);
  limb([[980,2000],[700,1420]],170,o.sleeve||'#7c5cd6',8);ctx.beginPath();ctx.ellipse(720,1230,110,150,-0.3,0,7);shape('#f2c3a0',7);
  ctx.save();ctx.translate(540,860);ctx.rotate(-0.05+(o.shake?Math.sin(t*50)*0.01:0));rr(ctx,-250,-500,500,1000,64);shape('#1b1724',8);
  const sg=ctx.createLinearGradient(0,-470,0,470);sg.addColorStop(0,'#26335a');sg.addColorStop(1,'#0f1424');ctx.fillStyle=sg;rr(ctx,-226,-476,452,952,46);ctx.fill();rr(ctx,-60,-462,120,28,14);ctx.fillStyle='#000';ctx.fill();
  const conn=t>=o.conn;
  if(!conn)for(let r=0;r<3;r++){const a=((t-o.t0)/0.9+r/3)%1;ctx.strokeStyle=`rgba(61,220,132,${1-a})`;ctx.lineWidth=8;circ(ctx,0,-250,110+a*120);ctx.stroke();}
  circ(ctx,0,-250,110);shape(o.col,7);ctx.fillStyle='#fff';ctx.font=`900 ${o.letter.length>1?84:110}px InterBlack`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.letter,0,-242);
  let ns=78;ctx.font=`900 ${ns}px InterBlack`;const nw=ctx.measureText(o.name).width;if(nw>400){ns*=400/nw;ctx.font=`900 ${ns}px InterBlack`;}ctx.fillText(o.name,0,-60);
  ctx.font='900 40px InterBlack';ctx.fillStyle=conn?'#3ddc84':'#aab3c8';const s=Math.max(0,Math.floor(t-o.conn));ctx.fillText(conn?'00:'+String(s).padStart(2,'0'):(o.incoming?'входящий':'вызов')+'.'.repeat(1+Math.floor(t*3)%3),0,10);
  if(conn){ctx.strokeStyle='#3ddc84';ctx.lineWidth=7;ctx.lineCap='round';for(let i=0;i<15;i++){const x=-196+i*28,h=o.silent&&t>o.silent?3:(6+Math.abs(Math.sin(t*9+i*1.7))*38*(0.4+0.6*Math.abs(Math.sin(t*3+i))));ctx.beginPath();ctx.moveTo(x,90-h);ctx.lineTo(x,90+h);ctx.stroke();}}
  for(const bx of[-130,0,130]){circ(ctx,bx,200,46);ctx.fillStyle='#3a4566';ctx.fill();}
  circ(ctx,0,340,62);shape('#ff3b3b',6);ctx.save();ctx.translate(0,344);ctx.rotate(2.36);rr(ctx,-30,-10,60,20,10);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
  ctx.restore();limb([[790,1150],[690,1040]],46,'#f2c3a0',7);
  for(const c of(o.chips||[])){const k=popk(t,c[1],0.35);if(k>0)pill(540,c[2],c[0],{size:44,bg:c[3]||'#ffd400',fg:OL,sc:k,rot:c[4]||0});}
  ctx.restore();flashIn(lt);}
function sCalls(t){if(t<44.55)phone(t,{t0:38.45,bg:CACHE.kitchen,name:'Учительница',letter:'У',col:'#3ddc84',conn:40.3,chips:[]});
  else phone(t,{t0:44.55,bg:CACHE.kitchen,name:'Полиция',letter:'112',col:'#2f6fd1',conn:45.2,chips:[['БЕЛАЯ МАШИНА',45.6,1060,'#ffffff',-0.05],['ЖЕНЩИНА В ОЧКАХ',46.5,1170,'#ffd400',0.04]]});
  plaque('3 · ШКОЛА ЗНАЕТ, КТО ЗАБИРАЕТ',38.45,47.6,t);}
function sMorning(t){const lt=t-47.6;ctx.save();const pz=1+0.05*(1-easeOut(lt/0.3))+0.03*lt/2.5;ctx.translate(540,1000);ctx.scale(pz,pz);ctx.translate(-540,-1000);
  bgWide(CAM_F,t);const k=easeOut((t-47.75)/2.2),cx=lerp(-480,640,k),v=(1-k);
  drawCar(cx,1100,CAR_S,cx/(52*CAR_S),0,(k>0.85&&k<0.99?0.02:0)+(t>49.95?Math.sin((t-49.95)*18)*0.012*Math.exp(-(t-49.95)*6):0),t);fgWide(CAM_F);
  ctx.fillStyle='rgba(255,180,110,.13)';ctx.fillRect(-100,-100,W+200,H+200);ctx.restore();flashIn(lt);}
function sCall2(t){phone(t,{t0:50.1,bg:CACHE.phone,name:'Учительница',letter:'У',col:'#3ddc84',conn:50.15,incoming:true,silent:57.0,sleeve:'#7c5cd6',shake:t>55.4&&t<55.8});
  if(t>57.0){ctx.fillStyle=`rgba(0,0,0,${0.35*ss(57.0,57.6,t)})`;ctx.fillRect(0,0,W,H);}}
function sWindow(t){const lt=t-58.2;ctx.save();const z=1+0.14*easeOut(lt/4.4)+0.05*(1-easeOut(lt/0.3));ctx.translate(540,860);ctx.scale(z,z);ctx.translate(-540,-860);
  ctx.fillStyle='#d9b48c';ctx.fillRect(-100,-100,W+200,H+200);ctx.strokeStyle='rgba(120,70,40,.25)';ctx.lineWidth=4;for(let r=0;r<40;r++){ctx.beginPath();ctx.moveTo(-100,r*52);ctx.lineTo(W+100,r*52);ctx.stroke();for(let c=0;c<12;c++){const x=c*110+(r%2)*55;ctx.beginPath();ctx.moveTo(x,r*52);ctx.lineTo(x,r*52+52);ctx.stroke();}}
  rr(ctx,100,300,880,1040,14);shape('#f4f3ef',10);
  ctx.save();rr(ctx,140,340,800,960,6);ctx.clip();
  ctx.fillStyle='#f1e7d0';ctx.fillRect(140,340,800,960);rr(ctx,560,420,340,210,8);shape('#2e5e45',7);ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='900 64px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('2 «Б»',730,525);
  const lg=ctx.createRadialGradient(540,380,10,540,380,700);lg.addColorStop(0,'rgba(255,240,190,.4)');lg.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=lg;ctx.fillRect(140,340,800,960);
  drawHero({x:430,y:1260,s:1.0,t,girl:true,noBag:true,col:SONYA,look:[1,-0.2],mouth:'flat',blink:(t>59.4&&t<59.52)?1:0});
  rr(ctx,300,1060,360,34,8);shape('#b9845a',6);rr(ctx,320,1094,320,220,6);shape('#9a6a45',6);rr(ctx,420,1040,90,22,4);shape('#ffffff',4);
  const ra=0.42*ss(59.8,61.0,t);if(ra>0){ctx.save();ctx.globalAlpha=ra;ctx.translate(200,60);drawWomanP({smile:1.25,glint:(t-61.3)/0.45,look:[4,2],coatBottom:1500});ctx.restore();}
  ctx.fillStyle='rgba(150,190,230,.16)';ctx.fillRect(140,340,800,960);ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.moveTo(620,340);ctx.lineTo(760,340);ctx.lineTo(440,1300);ctx.lineTo(300,1300);ctx.fill();
  ctx.restore();ctx.strokeStyle='#f4f3ef';ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(540,340);ctx.lineTo(540,1300);ctx.stroke();ctx.strokeStyle=OL;ctx.lineWidth=5;ctx.strokeRect(527,340,26,960);
  ctx.restore();const v=ctx.createRadialGradient(540,900,300,540,900,1100);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${0.5+0.35*ss(60,62.4,t)})`);ctx.fillStyle=v;ctx.fillRect(0,0,W,H);flashIn(lt);}
function sEnd2(t){const lt=t-62.6;ctx.fillStyle='#0b0810';ctx.fillRect(0,0,W,H);const k=popk(t,62.7,0.4),j=lt<0.5?Math.sin(t*90)*6:0;
  ctx.save();ctx.translate(540+j,880);ctx.scale(k,k);ctx.font='900 170px InterBlack';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.lineWidth=20;ctx.strokeText('ЧАСТЬ 3',0,0);ctx.fillStyle='#ff3b3b';ctx.fillText('ЧАСТЬ 3',0,0);ctx.restore();
  ctx.globalAlpha=ss(63.0,63.3,t);ctx.font='900 46px InterBlack';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('МАМИНА КОЛЛЕГА',540,1020);ctx.globalAlpha=1;}
CAPS=[[0.2,1.6,'«А КО МНЕ СЕГОДНЯ'],[1.6,2.4,'ПОДХОДИЛА *ТЁТЯ.'],[2.5,3.6,'С *МАМИНОЙ РАБОТЫ».'],
 [3.7,4.6,'ДНЁМ ЭТА ТЁТЯ'],[4.6,5.8,'ПЫТАЛАСЬ ПОСАДИТЬ'],[5.8,6.6,'В МАШИНУ *ТЕБЯ.'],[6.8,7.6,'А ТЕПЕРЬ ОНА НАШЛА'],[7.6,8.6,'ТВОЮ *СЕСТРУ.'],
 [8.8,10.0,'СОНЯ ГОВОРИТ ЭТО'],[10.0,10.6,'СПОКОЙНО,'],[10.6,11.6,'КАК БУДТО ПРО *ПОГОДУ.'],
 [11.8,13.0,'«ОНА СПРОСИЛА,'],[13.0,14.2,'КАКОЕ У НАС С МАМОЙ'],[14.2,15.3,'*КОДОВОЕ СЛОВО».'],
 [15.5,16.4,'ТЫ *ЗАМИРАЕШЬ.'],[16.5,17.6,'«И ЧТО ТЫ СКАЗАЛА?»'],[17.8,19.0,'СОНЯ *ОПУСКАЕТ ГЛАЗА.'],
 [19.3,20.4,'ПРАВИЛО ПЕРВОЕ:'],[20.5,21.6,'ВЗРОСЛЫМ НЕ НУЖНЫ'],[21.6,22.6,'*СЕКРЕТЫ ДЕТЕЙ.'],[22.8,23.8,'ЕСЛИ ВЗРОСЛЫЙ ПРОСИТ'],[23.8,25.0,'ЧТО-ТО СКРЫТЬ ОТ РОДИТЕЛЕЙ,'],[25.1,26.0,'ЭТО *ОПАСНОСТЬ,'],[26.0,26.9,'А НЕ ИГРА.'],
 [27.1,27.9,'СОНЯ ШЕПЧЕТ:'],[28.1,29.9,'«ОНА СКАЗАЛА, ЧТО ЭТО НАШ *СЕКРЕТ».'],
 [30.2,31.3,'ПРАВИЛО ВТОРОЕ:'],[31.4,32.4,'ЕСЛИ КОДОВОЕ СЛОВО'],[32.4,33.4,'КТО-ТО *УЗНАЛ,'],[33.5,34.5,'ЕГО МЕНЯЮТ *СРАЗУ.'],[34.6,35.5,'В ТОТ ЖЕ ВЕЧЕР.'],[35.7,37.0,'МАМА ПРИДУМЫВАЕТ *НОВОЕ СЛОВО.'],[37.1,38.3,'ЕГО ЗНАЮТ ТОЛЬКО *ТРОЕ.'],
 [38.5,39.6,'ПРАВИЛО ТРЕТЬЕ:'],[39.7,40.7,'ШКОЛА ДОЛЖНА ЗНАТЬ,'],[40.7,42.0,'КТО МОЖЕТ *ЗАБРАТЬ РЕБЁНКА.'],[42.1,43.2,'МАМА ЗВОНИТ УЧИТЕЛЬНИЦЕ:'],[43.2,44.5,'«СОНЮ ОТДАЁМ ТОЛЬКО *МНЕ».'],[44.6,45.6,'А ПОТОМ В *ПОЛИЦИЮ:'],[45.6,46.5,'*БЕЛАЯ МАШИНА,'],[46.5,47.5,'ЖЕНЩИНА В ОЧКАХ.'],
 [47.7,48.5,'УТРОМ'],[48.5,50.0,'УЧИТЕЛЬНИЦА ЗВОНИТ *МАМЕ:'],[50.2,51.3,'«ТУТ ЗА СОНЕЙ'],[51.3,52.3,'ПРИШЛА *ЖЕНЩИНА.'],[52.4,53.6,'ГОВОРИТ, ВЫ ЕЁ ПРИСЛАЛИ.'],[53.7,55.2,'И ЗНАЕТ ВАШЕ *КОДОВОЕ СЛОВО».'],
 [55.4,56.8,'«МЫ ЕГО ВЧЕРА *ПОМЕНЯЛИ».'],[57.0,58.0,'В ТРУБКЕ *ТИШИНА.'],[58.3,59.6,'«ОНА УЖЕ НЕ У *ВОРОТ.'],[59.7,61.0,'ОНА СТОИТ У ОКНА'],[61.0,62.4,'*СОНИНОГО КЛАССА».']];
BLOCKS=null;
function overlay(t){if(t<62.6){const ts=t<3.7?'21:40':(t<7.6?'15:40':(t<38.45?'21:41':(t<47.6?'21:50':'08:10')));ctx.font='900 40px InterBlack';ctx.textAlign='left';ctx.textBaseline='middle';
    if(Math.floor(t*1.6)%2===0){ctx.fillStyle='#ff3b3b';circ(ctx,62,92,12);ctx.fill();}ctx.lineWidth=8;ctx.strokeStyle='rgba(0,0,0,.5)';ctx.strokeText(ts,86,94);ctx.fillStyle='#fff';ctx.fillText(ts,86,94);}
  const f=Math.max(0,1-t/0.3);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}const e=ss(TT2-0.4,TT2,t);if(e>0){ctx.fillStyle=`rgba(0,0,0,${e})`;ctx.fillRect(0,0,W,H);}}
function render(t){if(!CACHE)initCaches();if(!CACHE.kitchen){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);kitchenBg(0);kitchenTable();CACHE.kitchen=blurCopy(14);ctx.clearRect(0,0,W,H);}
  ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;ctx.setLineDash([]);ctx.clearRect(0,0,W,H);
  const tw=talkWave(t);
  if(t<3.7){kitchenScene(t,{lt:t+5,sTalk:t>0.2&&t<3.6?tw:0,dWide:ss(2.4,2.8,t)*0.6,sLook:[1,0]});plaque('МАМИНА КОЛЛЕГА · ЧАСТЬ 2',0.1,3.65,t);}
  else if(t<6.6)sFlash(t);else if(t<7.6)sFlash2(t);
  else if(t<8.7)kitchenScene(t,Object.assign({lt:t-7.6,sMouth:'smile',sLook:[1,0]},SONYA_CU));
  else if(t<15.4)kitchenScene(t,{lt:t-8.7,sTalk:t>11.8&&t<15.3?tw:0,sLook:[1,0],dLook:[1,0.1],dWide:ss(14.0,14.4,t)*0.4});
  else if(t<17.7)kitchenScene(t,Object.assign({lt:t-15.4,dWide:0.8,dTalk:t>16.5&&t<17.6?tw:0,dMouth:'o',dBrow:3},DIMA_CU));
  else if(t<19.25)kitchenScene(t,Object.assign({lt:t-17.7,sLook:[0.2,1],sMouth:'flat',sBrow:4,sTilt:0.08},SONYA_CU));
  else if(t<27.0)sSecret(t);
  else if(t<30.15){kitchenScene(t,Object.assign({lt:t-27.0,sLook:[0.2,1],sMouth:'flat',sTalk:t>28.1&&t<29.9?tw*0.45:0,sTilt:0.08,tint:'rgba(90,10,30,.25)'},SONYA_CU));plaque('1 · СЕКРЕТОВ ОТ РОДИТЕЛЕЙ НЕТ',19.25,30.15,t);}
  else if(t<38.45)sNewWord(t);else if(t<47.6)sCalls(t);else if(t<50.1)sMorning(t);else if(t<58.2)sCall2(t);else if(t<62.6)sWindow(t);else sEnd2(t);
  ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;overlay(t);drawCaption(t);}
