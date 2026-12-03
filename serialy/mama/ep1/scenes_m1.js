// ===== «МАМА НЕ МАМА» · СЕРИЯ 1 — сцены =====
function CU(o,x,headY,size,t){person(x,headY+0.912*size,size,o,t);}
function night(a){ctx.fillStyle=`rgba(10,14,40,${a})`;ctx.fillRect(0,0,W,H);}
function talkM(who,t,base){for(const [a,b] of TALK[who])if(t>a&&t<b)return Math.sin(t*23)>-0.2?'o':base;return base;}
function eyeGlow(x,hy,size,a){const k=size/1000*0.6;[-1,1].forEach(s=>LLi(x+s*31*k,hy+6*k,70*k,a,'225,235,255'));}
function ringAt(x,y,r,k,lbl){if(k<=0)return;ctx.save();ctx.globalAlpha=Math.min(1,k);ctx.lineWidth=9;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.arc(x,y,r*backOut(Math.min(1,k)),0,Math.PI*2*Math.min(1,k*1.4));ctx.stroke();
 if(lbl){ctx.font='900 46px Montserrat';ctx.textAlign='center';ctx.lineWidth=10;ctx.strokeStyle='#141012';ctx.strokeText(lbl,x,y-r-26);ctx.fillStyle='#F23B2E';ctx.fillText(lbl,x,y-r-26);}ctx.restore();}
function card(x,y,w,h,k,fn){if(k<=0)return;const s=backOut(Math.min(1,k));ctx.save();ctx.translate(x,y);ctx.scale(s,s);LS(1,20,0,10,0.45);rr(-w/2,-h/2,w,h,26);ctx.fillStyle='#FBF7EE';ctx.fill();LS(0);ctx.lineWidth=6;ctx.strokeStyle='#141012';ctx.stroke();fn();ctx.restore();}
const MOMF=P_(FAKE,{phone:false});
// ---------- ХУК: лицо, которое не моргает
function H_FACE(t,lt){ctx.save();cam(1.3,540,700);L_hallM();ctx.restore();night(0.42);LLi(540,500,800,0.22);
 const sz=lerp(2450,2650,ease(lt/2.9));CU(P_(MOMF,{look:[0,1]}),540,920,sz,t);eyeGlow(540,920,sz,0.25);}
function H_EYES(t,lt){ctx.save();cam(1.5,540,620);L_hallM();ctx.restore();night(0.5);LLi(540,600,700,0.2);
 const sz=lerp(3200,3500,ease(lt/2.7));CU(P_(MOMF,{look:[0,0]}),540,980,sz,t);eyeGlow(540,980,sz,0.35+0.15*Math.sin(t*3));
 card(540,330,640,190,(lt-0.25)/0.3,()=>{ctx.textAlign='center';ctx.font='900 64px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText('МОРГНУЛА: 0',0,0);
  const s=Math.floor(3*3600+lt*977);const f=n=>String(n).padStart(2,'0');ctx.font='800 40px Montserrat';ctx.fillStyle='#3A2418';ctx.fillText('⏱ '+f(Math.floor(s/3600))+':'+f(Math.floor(s/60)%60)+':'+f(s%60),0,60);});}
// ---------- полночь: звонок, папа обнимает
function S_DOOR(t,lt){ctx.save();cam(lerp(1.35,1.5,ease(lt/2.1)),540,640);L_hallM();ctx.restore();night(0.48);
 const on=lt>0.15;if(on)LLi(540,560,220,0.35+0.3*(0.5+0.5*Math.sin(t*16)),'255,240,200');[0.15,0.6].forEach(k=>waves(860,560,k,lt,1.5));
 card(540,1240,360,130,(lt-0.4)/0.3,()=>{ctx.textAlign='center';ctx.font='900 84px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText('00:00',0,30);});}
function S_HUG(t,lt){ctx.save();cam(1.15,540,880);L_hallM();ctx.restore();night(0.3);LLi(560,700,700,0.25);
 const k=ease(clamp(lt/0.5,0,1));
 person(720,2160,1620,P_(FAKE,{phone:false,look:[-12,2],suitcase:'#C8302A',arms:{l:[[-200,-640],[-150,-460]],r:[[180,-620],[150,-440]]}}),t);
 person(lerp(330,400,k),2160,1720,P_(PAPA,{sweat:false,mouth:'grin',lid:0.25,look:[12,0],tilt:0.06*k,arms:{l:[[-60,-560],[lerp(-150,170,k),lerp(-420,-660,k)]],r:[[230,-700],[lerp(150,250,k),lerp(-420,-780,k)]]}}),t);}
function S_MAMA1(t,lt){ctx.save();cam(1.5,520,620);L_hallM();ctx.restore();night(0.38);LLi(540,560,600,0.25);
 const sz=lerp(2550,2700,ease(lt/1.7));CU(P_(MOMF,{mouth:talkM('mama',t,'grin'),look:[0,1],tilt:-0.05}),540,900,sz,t);eyeGlow(540,900,sz,0.2);}
// ---------- Пряник шипит, прячется под шкаф
function S_CAT(t,lt){ctx.save();cam(1.7,560,1620);L_hallM();ctx.restore();night(0.35);
 const hs=lt>0.72;const jx=hs?Math.sin(t*60)*4:0;cat(540+jx,1700,2.6,t,{hiss:hs});
 if(hs)for(let k=0;k<3;k++){const d=(lt-0.72-k*0.12);if(d>0&&d<0.6){ctx.save();ctx.globalAlpha=1-d/0.6;ctx.lineWidth=7;ctx.strokeStyle='#F4EEDC';ctx.beginPath();ctx.arc(540,880,120+d*260,-2.4,-0.7);ctx.stroke();ctx.restore();}}}
function S_CAT2(t,lt){ctx.save();cam(lerp(1.0,1.15,ease(lt/3.4)),540,1250);L_under();
 const bl=((t*0.9)%2.6)<0.12?0.15:1;[[470,1275],[610,1275]].forEach(([x,y])=>{LLi(x,y,90,0.5,'170,230,80');ell(x,y,30,24*bl);ctx.fillStyle='#B8F040';ctx.fill();ell(x,y,6,22*bl);ctx.fillStyle='#08060A';ctx.fill();});ctx.restore();}
// ---------- утро: кухня, «где ложки?»
function steam(x,y,t){for(let i=0;i<5;i++){const ph=((t*0.6+i*0.2)%1);ctx.save();ctx.globalAlpha=0.45*(1-ph);ell(x+Math.sin(ph*6+i)*20,y-ph*220,24+ph*30,18+ph*14);ctx.fillStyle='#fff';ctx.fill();ctx.restore();}}
function S_KITCH(t,lt){ctx.save();cam(lerp(1.05,1.13,ease(lt/2.1)),560,1060);L_kitchen();steam(1010,1040,t);
 const o=ease(clamp((lt-0.55)/0.2,0,1)),x=276,y=1162;if(o>0){rr(x+6,y-4,238,60*o,4);FO('#3A2A20',2.5);for(let k=0;k<5;k++)SO([[x+30+k*42,y+8],[x+44+k*40,y+44*o]],5,'#C8C8CC');rr(x-12*o,y+46*o,250+24*o,184,6);FO('#E2A84E',3);rr(x+90,y+76*o,70,16,8);FO('#D8C8A8',2.5);}
 const r=ease(clamp(lt/0.6,0,1));person(700,1990,1300,P_(MOMF,{look:[-14,8],turn:-0.3,mouth:'line',arms:{l:[[-260,-560],[lerp(-160,-300,r),lerp(-430,-380,r)]],r:[[180,-620],[150,-440]]}}),t);ctx.restore();}
function S_MAMA2(t,lt){ctx.save();cam(1.55,700,800);L_kitchen();steam(1010,1040,t);ctx.restore();
 const sz=lerp(2550,2700,ease(lt/2.2));CU(P_(MOMF,{mouth:talkM('mama',t,'grin'),look:[0,1],tilt:lerp(0,-0.12,ease(lt/1.5))}),540,900,sz,t);}
// ---------- 15 лет: отметки роста на косяке
function S_MARKS(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/2.2)),540,lerp(1100,700,ease(lt/2.2)));L_marks();
 const k=ease(clamp(lt/1.4,0,1)),hx=lerp(620,600,k),hy=lerp(1500,320,k);tube([[1000,2100],[hx+80,hy+150]],96,SONYA.top);mitt(hx,hy,-0.5,1.5,SONYA.skin);ctx.restore();}
// ---------- холодильник, фото, родинка
function photoPeople(t){ctx.save();ctx.beginPath();ctx.rect(PHOTO[0],PHOTO[1],PHOTO[2],PHOTO[3]);ctx.clip();
 const g=ctx.createLinearGradient(0,PHOTO[1],0,PHOTO[1]+PHOTO[3]);g.addColorStop(0,'#9FD4F0');g.addColorStop(0.55,'#4AA0C8');g.addColorStop(0.56,'#F2DCA8');g.addColorStop(1,'#E8C888');ctx.fillStyle=g;ctx.fillRect(PHOTO[0],PHOTO[1],PHOTO[2],PHOTO[3]);
 circ(680,1060,30);ctx.fillStyle='#F8E070';ctx.fill();CU(P_(MAMA,{suitcase:false,mouth:'grin',look:[2,0],noBlink:true}),470,1140,1100,0);CU(P_(SONYA,{mouth:'grin',noBlink:true,backpack:false}),645,1232,760,0);
 ctx.fillStyle='rgba(255,220,160,0.12)';ctx.fillRect(PHOTO[0],PHOTO[1],PHOTO[2],PHOTO[3]);ctx.restore();}
function S_FRIDGE(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.2)),540,1050);L_fridge();photoPeople(t);
 const k=ease(clamp(lt/1.2,0,1));tube([[960,2100],[lerp(900,690,k)+60,lerp(1900,1440,k)+150]],96,SONYA.top);mitt(lerp(900,690,k),lerp(1900,1440,k),-0.6,1.5,SONYA.skin);ctx.restore();}
function S_PHOTO(t,lt){ctx.save();cam(lerp(2.3,2.55,ease(lt/1.6)),520,1200);L_fridge();photoPeople(t);const k=0.66;ringAt(470+52*k,1140+66*k,24,(lt-0.35)/0.3);ctx.restore();
 if(lt>0.4){ctx.save();ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.lineWidth=12;ctx.strokeStyle='#141012';ctx.strokeText('СПРАВА',540,520);ctx.fillStyle='#F2D040';ctx.fillText('СПРАВА',540,520);ctx.restore();}}
function S_MOLE(t,lt){ctx.save();cam(1.6,300,780);L_kitchen();ctx.restore();ctx.fillStyle='rgba(20,10,10,0.15)';ctx.fillRect(0,0,W,H);
 const sz=lerp(2800,2950,ease(lt/1.7)),hy=900;CU(P_(MOMF,{look:[0,0]}),540,hy,sz,t);const k=sz/1000*0.6;ringAt(540-52*k,hy+66*k,30*k,(lt-0.95)/0.25,'СЛЕВА');
 const pk=(lt-0.1)/0.3;if(pk>0){const s=backOut(Math.min(1,pk));ctx.save();ctx.translate(850,330);ctx.rotate(0.08);ctx.scale(s,s);LS(1,16,4,8,0.45);rr(-150,-170,300,350,4);ctx.fillStyle='#FBF7EE';ctx.fill();LS(0);ctx.lineWidth=5;ctx.strokeStyle='#141012';ctx.stroke();
  ctx.save();ctx.beginPath();ctx.rect(-130,-150,260,270);ctx.clip();ctx.fillStyle='#9FD4F0';ctx.fillRect(-130,-150,260,270);CU(P_(MAMA,{suitcase:false,mouth:'grin',noBlink:true}),0,-40,1500,0);const kk=0.9;ctx.lineWidth=6;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.arc(52*kk,-40+66*kk,20,0,7);ctx.stroke();ctx.restore();
  LH('мама',0,160,40,'#2A3A7A');ctx.restore();}}
// ---------- папа не верит; она в проёме
function sofaPapa(x,t,o){const h=1120,k=h/1000,y=1330+480*k;const hy=y-480*k;tube([[x-50*k,hy],[x-150*k,hy+30],[x-140*k,1500]],70*k,PAPA.bot);tube([[x+50*k,hy],[x+150*k,hy+30],[x+140*k,1500]],70*k,PAPA.bot);
 [-1,1].forEach(s=>{ell(x+s*150*k,hy+30,46*k,30*k);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fill();});shoe(x-150*k,1540,PAPA.shoe,-1);shoe(x+150*k,1540,PAPA.shoe,1);person(x,y,h,P_(PAPA,Object.assign({sit:true,sweat:false},o)),t);}
function tvLight(t){ctx.fillStyle=`rgba(120,160,255,${0.06+0.05*Math.sin(t*9)*Math.sin(t*3.1)})`;ctx.fillRect(0,0,W,H);}
function S_PAPA(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/1.3)),560,1100);L_living();
 sofaPapa(760,t,{look:[-14,0],mouth:'line',arms:{l:[[-170,-600],[-110,-470]],r:[[170,-600],[120,-470]]}});
 person(230,2000,1350,P_(SONYA,{backpack:false,look:[16,0],turn:0.35,mouth:t>27.9&&t<29.2&&Math.sin(t*22)>0?'o':'line',brow:0.6,arms:{l:[[-160,-620],[-110,-440]],r:[[220,-700],[260,-560]]}}),t);ctx.restore();tvLight(t);}
function S_PAPA2(t,lt){ctx.save();cam(1.6,820,820);L_living();ctx.restore();tvLight(t);
 const lg=Math.sin(t*14)*0.03;CU(P_(PAPA,{sweat:false,mouth:talkM('papa',t,'grin'),lid:0.45,brow:-0.2,tilt:lg,look:[-4,0]}),560,900,2550,t);}
function S_PAPA3(t,lt){ctx.save();cam(lerp(1.0,1.3,ease(lt/2.3)),lerp(560,320,ease(lt/2.3)),lerp(1050,900,ease(lt/2.3)));L_living();
 ctx.save();ctx.beginPath();ctx.rect(62,282,256,1218);ctx.clip();person(190,1560,1250,P_(MOMF,{look:[10,0],mouth:'grin'}),t);ctx.fillStyle='rgba(8,6,14,0.55)';ctx.fillRect(62,282,256,1218);eyeGlow(190,1560-0.912*1250,1250,0.6);ctx.restore();
 sofaPapa(760,t,{look:[-6,0],mouth:Math.sin(t*14)>0?'grin':'o',lid:0.45,tilt:Math.sin(t*14)*0.03,arms:{l:[[-170,-600],[-110,-470]],r:[[170,-600],[120,-470]]}});ctx.restore();tvLight(t);}
// ---------- ночь: телефон, звонок «настоящей» мамы
function snow(x0,y0,w,h,t){ctx.save();ctx.beginPath();ctx.rect(x0,y0,w,h);ctx.clip();for(let i=0;i<40;i++){const x=x0+((rnd(i)*w+t*20*(0.5+rnd(i+3)))%w),y=y0+((rnd(i+7)*h+t*90*(0.6+rnd(i+5)))%h);circ(x+Math.sin(t*2+i)*6,y,2.5+rnd(i+9)*3);ctx.fillStyle='rgba(255,255,255,0.85)';ctx.fill();}ctx.restore();}
function phoneBuzz(t){return [34.05,34.75,35.45,36.15,36.85].some(a=>t>a&&t<a+0.45);}
function S_NIGHT(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/2.2)),600,1150);L_room();snow(78,178,384,462,t);
 ctx.save();ctx.translate(220,1150);ctx.rotate(-0.35);ctx.scale(0.75,0.75);head(P_(SONYA,{lid:1,mouth:'line'}),t,SONYA.skin);ctx.restore();
 const q=()=>P([[0,1250],[800,1230],[840,1600],[0,1640]]);ctx.save();ctx.globalAlpha=0.0;q();ctx.restore();
 const bz=phoneBuzz(t),jx=bz?Math.sin(t*90)*5:0;ctx.save();ctx.translate(900+jx,1148);rr(-50,-14,100,22,6);FO('#141418',2.5);rr(-44,-12,88,14,4);ctx.fillStyle=bz?'#9AD0FF':'#203040';ctx.fill();ctx.restore();
 if(bz){LLi(900,1130,260,0.45,'150,200,255');waves(900,1120,0,((t-34.05)%0.7),1.2);}night(0.2);ctx.restore();}
function phoneScreen(t,mode,lt){const bz=mode==='ring'&&phoneBuzz(t),jx=bz?Math.sin(t*90)*6:0;ctx.save();ctx.translate(jx,0);LLi(540,960,700,0.35,'140,190,255');
 LS(1,30,0,16,0.5);rr(290,420,500,1040,60);ctx.fillStyle='#141418';ctx.fill();LS(0);ctx.lineWidth=8;ctx.strokeStyle='#050507';ctx.stroke();
 const g=ctx.createLinearGradient(0,450,0,1430);g.addColorStop(0,'#1E2A4A');g.addColorStop(1,'#0E1426');rr(312,446,456,988,44);ctx.fillStyle=g;ctx.fill();rr(480,462,120,22,11);ctx.fillStyle='#050507';ctx.fill();
 ctx.textAlign='center';ctx.fillStyle='#C8D4F0';ctx.font='700 30px Montserrat';ctx.fillText(mode==='ring'?'Входящий вызов':'Вызов идёт',540,560);
 circ(540,700,90);ctx.fillStyle='#3A4A6A';ctx.fill();ctx.font='900 110px Montserrat';ctx.fillStyle='#C8D4F0';ctx.fillText('?',540,740);
 ctx.font='900 52px Montserrat';ctx.fillStyle='#fff';ctx.fillText('НЕИЗВЕСТНЫЙ',540,870);ctx.fillText('НОМЕР',540,930);ctx.font='700 32px Montserrat';ctx.fillStyle='#9AA8C8';ctx.fillText('+7 9•• ••• •• 13',540,990);
 if(mode==='ring'){[[420,'#E83A3A'],[660,'#3AC86A']].forEach(([x,c],i)=>{const p=1+0.08*Math.sin(t*10+i);circ(x,1300,62*p);ctx.fillStyle=c;ctx.fill();});}
 else{const s=Math.floor(lt+3);ctx.font='800 48px Montserrat';ctx.fillStyle='#3AC86A';ctx.fillText('00:'+String(s).padStart(2,'0'),540,1080);circ(540,1300,62);ctx.fillStyle='#E83A3A';ctx.fill();}
 ctx.restore();}
function povH2(col,sk){tube([[80,2100],[300,1250]],100,col);mitt(300,1210,0.6,1.6,sk);tube([[1000,2100],[780,1250]],100,col);mitt(780,1210,-0.6,1.6,sk);}
const PJ_C='#6A5A9A';const SONYA_PJ=P_(SONYA,{top:PJ_C,topPat:'dots',topPatC:'rgba(255,255,255,0.35)',straps:false,skirt:false,backpack:false});
function S_PHONE(t,lt){ctx.save();cam(1.4,600,1250);L_room();ctx.restore();night(0.55);phoneScreen(t,'ring',lt);povH2(PJ_C,SONYA.skin);}
function sonyaCall(t,lt,o){ctx.save();cam(1.5,420,1050);L_room();snow(78,178,384,462,t);ctx.restore();night(0.45);
 const tr=Math.sin(t*40)*2,sz=lerp(2550,2700,ease(lt/2));CU(P_(SONYA_PJ,Object.assign({arms:{l:[[-160,-600],[-110,-440]],r:[[230,-760],[150,-900]]}},o)),540+tr,900,sz,t);
 const k=sz/1000;ctx.save();ctx.translate(540+tr+150*k,900+0.912*sz-900*k-900*k*0.0-0*k);ctx.restore();
 const px=540+tr+130*k,py=900+40*k;ctx.save();ctx.translate(px,py);ctx.rotate(0.15);rr(-40*k,-80*k,80*k,160*k,12*k);ctx.fillStyle='#141418';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#050507';ctx.stroke();ctx.restore();
 LLi(px,py,520,0.38,'140,190,255');}
function S_CALL(t,lt){sonyaCall(t,lt,{look:[10,0],mouth:'o',brow:0.8});}
function S_CALL2(t,lt){ctx.save();cam(1.4,600,1250);L_room();ctx.restore();night(0.6);phoneScreen(t,'call',lt);povH2(PJ_C,SONYA.skin);
 card(540,300,860,190,(lt-0.5)/0.3,()=>{ctx.textAlign='left';ctx.font='800 30px Montserrat';ctx.fillStyle='#8A8A9A';ctx.fillText('✈ АЭРОПОРТ · сейчас',-390,-36);ctx.font='900 40px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText('Рейс SU 1432 ЗАДЕРЖАН',-390,14);ctx.font='700 32px Montserrat';ctx.fillStyle='#3A2418';ctx.fillText('вылет перенесён на завтра, 10:40',-390,58);});}
function S_CALL3(t,lt){sonyaCall(t,lt,{look:[-14,0],mouth:'o',brow:1.2,eyeR:33,sweat:true});}
// ---------- скрип: дверь открывается, она в проёме
function S_DOORN(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.9)),540,1000);L_roomDoor();
 const a=ease(clamp((lt-0.15)/1.8,0,1))*0.72,x0=284,x1=796,y0=244,y1=1640;
 const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#C89A60');g.addColorStop(1,'#8A6038');if(a>0){ctx.fillStyle=g;ctx.fillRect(x0,y0,x1-x0,y1-y0);LLi(560,500,500,0.4,'255,220,160');
  if(lt>1.2){ctx.save();ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();const sk=clamp((lt-1.2)/0.5,0,1);ctx.globalAlpha=sk;person(600,1700,1300,P_(MOMF,{phone:true,look:[-6,2],mouth:'grin'}),t);ctx.fillStyle='rgba(6,4,10,0.86)';ctx.fillRect(x0,y0,x1-x0,y1-y0);eyeGlow(600,1700-0.912*1300,1300,0.9);ctx.restore();}
  ctx.fillStyle='rgba(255,210,140,0.22)';P([[x0+(x1-x0)*0.2,1640],[x1,1640],[x1+260*a,1920],[x0-60,1920]]);ctx.fill();}
 const w=(x1-x0)*Math.cos(a*1.9),sk=60*Math.sin(a*1.9);P([[x0,y0],[x0+w,y0-sk*0.5],[x0+w,y1+sk*0.5],[x0,y1]]);FO('#E8DCC4',4);
 ctx.save();P([[x0,y0],[x0+w,y0-sk*0.5],[x0+w,y1+sk*0.5],[x0,y1]]);ctx.clip();ctx.translate(x0,0);ctx.scale(Math.max(0.05,w/(x1-x0)),1);
 rr(60,120,392,520,6);ctx.lineWidth=5;ctx.strokeStyle=BO;ctx.stroke();rr(60,720,392,820,6);ctx.stroke();ctx.save();ctx.translate(256,420);ctx.rotate(-0.05);rr(-150,-100,300,200,4);ctx.fillStyle='#F2D040';ctx.fill();ctx.lineWidth=4;ctx.stroke();LH('СОНЯ',0,-10,64,'#C8302A');LH('стучать!',0,50,44,'#2A3A7A');ctx.restore();
 circ(440,920,22);FO('#D8A848',3);ctx.restore();
 if(a<=0){ctx.fillStyle='rgba(255,210,140,0.5)';ctx.fillRect(x0,1630,x1-x0,10);}
 night(0.35);ctx.restore();}
function S_FAKE(t,lt){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#C89A60');g.addColorStop(1,'#6A4428');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);LLi(540,500,900,0.5,'255,220,160');
 ctx.fillStyle='#B8A890';ctx.fillRect(0,0,90,H);ctx.fillRect(990,0,90,H);ctx.fillStyle='#0A0810';ctx.fillRect(0,0,60,H);ctx.fillRect(1020,0,60,H);
 const sz=lerp(2700,2980,ease(lt/2.4));CU(P_(MOMF,{phone:true,mouth:talkM('mama',t,'grin'),look:[0,0],tilt:lerp(0,-0.1,ease(lt/2))}),540,900,sz,t);
 ctx.fillStyle='rgba(8,6,16,0.55)';ctx.fillRect(0,0,W,H);eyeGlow(540,900,sz,0.8);if(lt>0.3)pulse2(t,0.35);}
// ---------- финал, титр
function END_S(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('МАМА НЕ МАМА · СЕРИЯ 1',540,1220);ctx.restore();}
function titleS(t){if(t>3.2)return;const k=easeOut(clamp((t-0.1)/0.3,0,1))*clamp((2.9-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 140px Montserrat';ctx.lineWidth=20;ctx.strokeStyle='#141012';
 [['МАМА',200],['НЕ МАМА',340]].forEach(([s,y])=>{ctx.strokeText(s,540,y);ctx.fillStyle='#fff';ctx.fillText(s,540,y);});rr(330,380,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 1',540,446);ctx.restore();}
let RTS=0;render=function(t){RTS=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 let i=0;for(let k=0;k<SC1.length;k++)if(t>=SC1[k][0])i=k;const lt=t-SC1[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC1[i][1](t,lt);ctx.restore();
 titleS(t);sfxWords(t);if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=SY1[i];drawSubs(t);};
function waves(x,y,t0,t,s){const d=t-t0;if(d<0||d>0.9)return;for(let k=0;k<3;k++){const r=(18+k*16+d*40)*(s||1),a=Math.max(0,0.85-d*0.9-k*0.18);ctx.save();ctx.globalAlpha=a;[-1,1].forEach(sd=>{ctx.beginPath();ctx.arc(x,y,r,sd>0?-0.6:Math.PI-0.6,sd>0?0.6:Math.PI+0.6);ctx.lineWidth=6;ctx.strokeStyle='#F4EEDC';ctx.stroke();});ctx.restore();}}
