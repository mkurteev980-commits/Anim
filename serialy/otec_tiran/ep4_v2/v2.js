// ===== V2: режиссура как в референсе — короткие планы, предметы, POV, крупные лица, единая палитра =====
const SKIN='#F6D2B6',SLEEVE='#C9A0D8';
const punchK=lt=>1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));
function hands2(t,lift){// руки снизу (POV), как в T1b
 ctx.save();[[-1,300],[1,780]].forEach(([s,x])=>{ctx.save();ctx.translate(x,1650+(lift||0));ctx.rotate(-s*0.25);rr(-70,40,140,400,40);F(SLEEVE,6);ctx.scale(2.4,2.4);palm(0,0,Math.PI,s,SKIN);ctx.restore();});ctx.restore();}
let _BB=null;function blurRoom(t){if(!_BB){_BB=document.createElement('canvas');_BB.width=W;_BB.height=H;const pc=ctx;const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;ctx=tmp.getContext('2d');bgRoom(0,0);ctx=_BB.getContext('2d');ctx.filter='blur(12px)';ctx.drawImage(tmp,0,0);ctx.filter='none';ctx=pc;}ctx.drawImage(_BB,0,0);}
function vibOn(t){return (t%1.0)<0.55;}

// --- 1. крупно: телефон светится под подушкой
function N1(t,lt){
 ctx.fillStyle='#161A2C';ctx.fillRect(0,0,W,H);
 ctx.save();cam(lerp(1.0,1.18,ease(lt/2.2)),540,1200);
 // простыня со складками
 const g=ctx.createLinearGradient(0,600,0,H);g.addColorStop(0,'#232A44');g.addColorStop(1,'#151A2C');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<7;i++){S([[-50,1300+i*110],[300,1260+i*110+rnd(i)*40,700,1340+i*120],[1130,1290+i*110]],6,'rgba(0,0,0,0.25)');}
 // свечение экрана
 const v=vibOn(t)?Math.sin(t*80)*7:0;
 glow(560,1420,620,'120,170,255',0.55);
 // телефон
 ctx.save();ctx.translate(560+v,1430);ctx.rotate(-0.12);rr(-170,-60,340,300,34);F('#141418',7);rr(-150,-40,300,260,22);
 const sg=ctx.createLinearGradient(0,-40,0,220);sg.addColorStop(0,'#9AC8FF');sg.addColorStop(1,'#4A6AC8');ctx.fillStyle=sg;ctx.fill();
 ctx.font='800 54px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('23:51',0,40);ctx.restore();
 if(vibOn(t))[[-1],[1]].forEach(([s])=>{for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(560+v,1460,200+i*34,s>0?-0.5:Math.PI-0.5,s>0?0.5:Math.PI+0.5);ctx.lineWidth=7-i*2;ctx.strokeStyle='rgba(180,215,255,0.7)';ctx.stroke();}});
 // подушка поверх телефона
 P([[-120,640],[300,560,1200,620],[1220,900],[1230,1330,1100,1380],[560,1300,-120,1390],[-160,1000]]);F('#5A6488',8);
 P([[-60,700],[400,640,1100,700],[1140,1250,1000,1300],[500,1230,-60,1310]]);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fill();
 S([[200,780],[400,860,520,820]],6,'rgba(0,0,0,0.25)');S([[700,1000],[820,1080,960,1040]],6,'rgba(0,0,0,0.25)');
 // свет снизу на край подушки
 ctx.save();ctx.globalCompositeOperation='lighter';glow(560,1330,380,'110,160,255',0.35);ctx.restore();
 ctx.restore();vig(0.55);dust(t,8);
 if(t<2.15){const k=easeOut(clamp((t-0.15)/0.3,0,1))*clamp((2.15-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 120px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('ОТЕЦ-ТИРАН',540,330);ctx.fillStyle='#fff';ctx.fillText('ОТЕЦ-ТИРАН',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 4',540,436);ctx.restore();}
 tag(0.4,t,'23:51',540,150,'#5AA0E8');}

// --- лицо крупным планом в темноте, свет экрана снизу
function face(t,lt,o,z0,z1,dur){
 ctx.fillStyle='#0E1020';ctx.fillRect(0,0,W,H);
 ctx.save();cam(lerp(z0,z1,ease(lt/dur)),540,FACEY);
 blurRoom(t);ctx.fillStyle='rgba(8,10,34,0.62)';ctx.fillRect(0,0,W,H);
 girl(540,1860,1000,Object.assign({pose:'clasp',tilt:0},o),t);
 ctx.restore();
 // холодный свет экрана снизу
 ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,H,0,700);g.addColorStop(0,'rgba(90,140,255,0.45)');g.addColorStop(1,'rgba(90,140,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();
 vig(0.6);}
let FACEY=990;
function N2(t,lt){// просыпается
 face(t,lt,{look:lt>0.35?[0,12]:[0,0],lid:lt<0.35?1:(lt<0.5?0.5:0.05),mouth:'smile'},4.3,4.7,1.0);}
function N5(t,lt){// реакция: «Я заберу тебя»
 face(t,lt,{look:[0,10],lid:0,mouth:'o',shake:lt>0.3?0.6:0},4.0,5.0,1.1);
 }

// --- 3. POV: телефон в руках, уведомление
function N3(t,lt){
 ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);
 ctx.save();cam(lerp(1.0,1.08,ease(lt/1.1)),540,960);
 blurRoom(t);ctx.fillStyle='rgba(6,8,30,0.7)';ctx.fillRect(0,0,W,H);
 rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);
 const sg=ctx.createLinearGradient(0,330,0,1490);sg.addColorStop(0,'#3A2E6A');sg.addColorStop(1,'#1A1A3A');ctx.fillStyle=sg;ctx.fill();
 ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='800 130px Montserrat, Inter, sans-serif';ctx.fillText('23:51',540,560);ctx.font='600 34px Montserrat';ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fillText('вторник, 9 октября',540,620);
 const k=backOut(clamp((lt-0.12)/0.45,0,1));
 ctx.save();ctx.translate(540,lerp(560,780,k));ctx.globalAlpha=clamp(k,0,1);ctx.scale(lerp(0.6,1,clamp(k,0,1.2)),lerp(0.6,1,clamp(k,0,1.2)));
 rr(-250,-80,500,160,34);ctx.fillStyle='rgba(250,248,255,0.96)';ctx.fill();circ(-180,0,44);F('#E06A8A',4);ctx.font='900 38px Montserrat';ctx.fillStyle='#fff';ctx.fillText('✉',-180,13);
 ctx.textAlign='left';ctx.font='800 36px Montserrat';ctx.fillStyle='#141414';ctx.fillText('Мама ❤',-118,-10);ctx.font='600 28px Montserrat';ctx.fillStyle='#5A5A66';ctx.fillText('Новое сообщение',-118,32);
 circ(225,-58,24);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='800 28px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('1',225,-48);ctx.restore();
 glint(274,330,532,1160,t);
 [[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F(SKIN,6);});rr(800,1100,80,200,36);F(SKIN,6);
 ctx.restore();glow(540,800,700,'120,140,255',0.12);vig(0.5);}

// --- 4/6. переписка
function N4(t,lt){// очень крупно — текст набирается
 ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.75,1.95,ease(lt/1.9)),560,680);chat(t,t-4.3,false);ctx.restore();vig(0.5);dust(t,6);}
function N6(t,lt){// отъезд, большой палец набирает ответ
 ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.45,1.05,ease(lt/1.6)),540,860);
 blurRoom(t);ctx.fillStyle='rgba(6,8,30,0.75)';ctx.fillRect(0,0,W,H);
 chat(t,t-4.3,false);
 const rep='Хорошо, мам';const n=Math.floor(clamp((lt-0.5)/0.9,0,1)*rep.length);
 if(lt>0.4){rr(500,880,290,90,26);ctx.fillStyle='#9AD48A';ctx.fill();ctx.font='700 34px Montserrat';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText(rep.slice(0,Math.max(n,0))+(n<rep.length&&Math.floor(t*4)%2?'|':''),526,938);}
 [[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F(SKIN,6);});
 const tap=lt>0.5&&lt<1.4?Math.abs(Math.sin(lt*14))*30:0;ctx.save();ctx.translate(840,1300-tap);ctx.rotate(-0.5);rr(-40,-210,80,220,36);F(SKIN,6);ctx.restore();
 ctx.restore();vig(0.5);}

// --- 7. POV сверху: вещи летят в рюкзак
function N7(t,lt){
 ctx.save();cam(lerp(1.05,1.15,ease(lt/1.7)),540,1000);
 ctx.fillStyle='#3A3456';ctx.fillRect(0,0,W,H);
 for(let y=-40;y<H;y+=120)for(let x=-40;x<W;x+=120){circ(x+((y/120)%2?60:0),y,10);ctx.fillStyle='rgba(255,230,190,0.12)';ctx.fill();}
 for(let i=0;i<5;i++)S([[-40,300+i*360],[400,260+i*360,700,340+i*360],[1120,300+i*360]],8,'rgba(0,0,0,0.2)');
 // открытый рюкзак, вид сверху
 rr(170,560,740,940,120);F('#C8608A',8);rr(240,1180,600,280,60);F('#B05078',6);S([[300,1250],[780,1250]],5,'#7A3050');circ(540,1320,14);F('#F2C83A',3);
 ell(540,860,300,170);F('#2A1624',8);ell(540,880,260,130);ctx.fillStyle='#160A12';ctx.fill();
 S([[240,740],[540,690,840,740]],8,'#F2C83A');
 // уже лежащие вещи
 if(lt>0.5){rr(400,820,160,90,10);F('#2B6ABF',4);}if(lt>0.95){P([[560,820],[690,810],[700,900],[570,910]]);F('#E8C04A',4);}
 const ph=(lt*2.4)%1,item=Math.floor(lt*2.4);
 if(item<4){const sx=item%2?760:330,sy=1700,ix=lerp(sx,540,ease(ph)),iy=lerp(sy,880,ease(ph))-Math.sin(ph*Math.PI)*120,sc=lerp(1.5,0.8,ph);
  ctx.save();ctx.translate(ix,iy);ctx.rotate(ph*4*(item%2?-1:1));ctx.scale(sc,sc);
  if(item===0){rr(-80,-50,160,100,10);F('#2B6ABF',5);ctx.font='900 26px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ДНЕВНИК',0,10);}
  else if(item===1){P([[-90,-60],[90,-60],[80,60],[-80,60]]);F('#E8C04A',5);S([[-40,-60],[0,-20],[40,-60]],5);}
  else if(item===2){circ(0,0,54);F('#B07A4A',5);circ(-38,-42,20);F('#B07A4A',4);circ(38,-42,20);F('#B07A4A',4);circ(-18,-8,6);ctx.fillStyle='#141414';ctx.fill();circ(18,-8,6);ctx.fill();}
  else{rr(-80,-100,160,200,8);F('#F4EEDC',5);rr(-62,-82,124,130,4);ctx.fillStyle='#8AA4C8';ctx.fill();circ(-22,-30,20);F(SKIN,3);circ(24,-34,18);F(SKIN,3);ctx.font='700 22px Montserrat';ctx.fillStyle='#5A5A66';ctx.textAlign='center';ctx.fillText('мама и я',0,82);}
  ctx.restore();if(ph<0.6)motionArcs(ix,iy+60,0,-1,1,0.6*(1-ph));}
 // руки снизу
 
 ctx.restore();glow(860,300,700,'255,210,140',0.18);vig(0.45);dust(t,8);}

// --- 8. часы: время летит
function N8(t,lt){
 ctx.save();cam(lerp(1.0,1.1,ease(lt/1.3)),540,900);
 ctx.fillStyle='#232A44';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=90){ctx.fillStyle='rgba(255,255,255,0.03)';ctx.fillRect(x,0,40,H);}
 for(let i=0;i<40;i++){circ((i*137)%W,(i*271)%H,4);ctx.fillStyle='rgba(255,230,190,0.1)';ctx.fill();}
 circ(540,900,400);F('#7A5A3A',10);circ(540,900,350);F('#E8E0CC',6);
 for(let i=0;i<60;i++){const a=i/60*Math.PI*2,r1=i%5?330:305;S([[540+Math.cos(a)*r1,900+Math.sin(a)*r1],[540+Math.cos(a)*340,900+Math.sin(a)*340]],i%5?3:8,'#2A2230');}
 ctx.font='800 56px Montserrat';ctx.fillStyle='#2A2230';ctx.textAlign='center';ctx.textBaseline='middle';[[12,0],[3,1],[6,2],[9,3]].forEach(([n,q])=>{const a=q*Math.PI/2-Math.PI/2;ctx.fillText(n,540+Math.cos(a)*250,900+Math.sin(a)*250);});ctx.textBaseline='alphabetic';
 const m0=23*60+51,m1=27*60+40;const m=lerp(m0,m1,ease(clamp(lt/1.0,0,1)));
 const ma=(m%60)/60*Math.PI*2-Math.PI/2,ha=((m/60)%12)/12*Math.PI*2-Math.PI/2;
 S([[540,900],[540+Math.cos(ha)*190,900+Math.sin(ha)*190]],22,'#1A1420');S([[540,900],[540+Math.cos(ma)*290,900+Math.sin(ma)*290]],12,'#1A1420');
 if(lt<1.0){for(let i=1;i<5;i++){const a2=ma-i*0.18;ctx.globalAlpha=0.18;S([[540,900],[540+Math.cos(a2)*290,900+Math.sin(a2)*290]],12,'#1A1420');}ctx.globalAlpha=1;}
 circ(540,900,22);F('#C83A2A',4);glint(190,550,700,700,t);
 ctx.restore();vig(0.55);tag(10.9+0.95,t,'03:40',540,150,'#5AA0E8');}

// --- 9. окно: рассвет
function N9(t,lt){
 const k=ease(lt/1.0);
 ctx.save();cam(lerp(1.0,1.08,k),540,900);
 const g=ctx.createLinearGradient(0,300,0,1400);g.addColorStop(0,`rgb(${lerp(20,90,k)|0},${lerp(26,110,k)|0},${lerp(60,170,k)|0})`);g.addColorStop(1,`rgb(${lerp(40,240,k)|0},${lerp(40,170,k)|0},${lerp(80,130,k)|0})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<20;i++){circ(rnd(i+70)*W,300+rnd(i+71)*600,3);ctx.fillStyle=`rgba(255,255,255,${0.7*(1-k)})`;ctx.fill();}
 // дома напротив
 [[60,980,220],[300,900,260],[580,1020,200],[800,940,260]].forEach(([x,y,w],j)=>{rr(x,y,w,700,4);ctx.fillStyle='#2A2840';ctx.fill();for(let r=0;r<5;r++)for(let c=0;c<3;c++){const on=rnd(j*20+r*3+c)>0.6;rr(x+20+c*(w-40)/3,y+40+r*110,(w-80)/3,60,3);ctx.fillStyle=on?'rgba(255,210,120,0.85)':'rgba(255,255,255,0.08)';ctx.fill();}});
 // рама окна
 ctx.fillStyle='#1E1A28';ctx.fillRect(0,0,W,260);ctx.fillRect(0,1400,W,H);ctx.fillRect(0,0,120,H);ctx.fillRect(960,0,120,H);
 rr(120,260,840,1140,6);ctx.lineWidth=24;ctx.strokeStyle='#E8E0CC';ctx.stroke();S([[540,260],[540,1400]],20,'#E8E0CC');S([[120,760],[960,760]],20,'#E8E0CC');
 // подоконник и силуэт рюкзака
 rr(60,1390,960,60,10);F('#E8E0CC',6);
 ctx.save();ctx.translate(760,1390);rr(-110,-230,220,230,46);ctx.fillStyle='#1A1220';ctx.fill();P([[-70,-230],[-50,-290],[50,-290],[70,-230]],true);ctx.lineWidth=14;ctx.strokeStyle='#1A1220';ctx.stroke();ctx.restore();
 // занавеска
 P([[0,0],[260,0],[220,500,300,1000],[200,1500],[0,1500]]);F('#6A4A7A',6);for(let i=0;i<4;i++)S([[40+i*50,40],[30+i*50,1450]],5,'rgba(0,0,0,0.25)');
 ctx.restore();ctx.save();ctx.globalCompositeOperation='lighter';glow(540,1200,900,'255,170,110',0.25*k);ctx.restore();vig(0.4);dust(t,10);}

// --- монтаж
const NS=[[0,N1],[2.2,N2],[3.2,N3],[4.3,N4],[6.2,N5],[7.3,N6],[9.2,N7],[10.9,N8],[12.2,N9]];
const NSY=[1700,1560,1340,1700,1560,1380,1640,1560,1660];
const GC=document.createElement('canvas');GC.width=W;GC.height=H;const gctx=GC.getContext('2d');
function grade(){gctx.clearRect(0,0,W,H);gctx.drawImage(ctx.canvas,0,0);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.filter='brightness(1.03) sepia(0.26) saturate(1.4) contrast(1.0)';ctx.drawImage(GC,0,0);ctx.filter='none';ctx.globalCompositeOperation='screen';ctx.fillStyle='rgb(12,9,4)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgb(250,238,212)';ctx.fillRect(0,0,W,H);ctx.restore();}
let NEWEND=13.2;
render=function(t){CT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 const L=t<NEWEND?NS:SC;let i=0;for(let k=0;k<L.length;k++)if(t>=L[k][0])i=k;const lt=t-L[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(t<NEWEND&&i>0){const p=punchK(lt);ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}L[i][1](t,lt);ctx.restore();
 grade();sfxWords(t);
 if(t<NEWEND){if(lt<0.07&&i>0){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}SUB_Y=NSY[i];}
 else{if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];if(t>=30.4&&t<39.4)SUB_Y=1640;}
 drawSubs(t);};
