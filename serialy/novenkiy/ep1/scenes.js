// ===== НОВЕНЬКИЙ · СЕРИЯ 1 (пробник 10 с) =====
cam=function(z,fx,fy){z=Math.max(z,1);const hx=W/2/z,hy=H/2/z;fx=clamp(fx,hx,W-hx);fy=clamp(fy,hy,H-hy);ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-fx,-fy);};
function cache2(key,fn){if(!BGC[key]){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const pc=ctx;ctx=cv.getContext('2d');fn();ctx=pc;BGC[key]=cv;}ctx.drawImage(BGC[key],0,0);}
function paper(){cache2('paper',()=>{for(let i=0;i<9000;i++){const x=rnd(i*3+1)*W,y=rnd(i*3+2)*H;ctx.fillStyle=rnd(i*3+3)>0.5?'rgba(255,250,235,0.05)':'rgba(40,20,10,0.05)';ctx.fillRect(x,y,2+rnd(i)*3,2+rnd(i+9)*3);}
 for(let i=0;i<40;i++){ell(rnd(i+900)*W,rnd(i+901)*H,40+rnd(i+902)*120,20+rnd(i+903)*60,rnd(i)*3);ctx.fillStyle='rgba(120,90,50,0.035)';ctx.fill();}});}
function wallpaper(x0,y0,w,h,base,dot){ctx.fillStyle=base;ctx.fillRect(x0,y0,w,h);for(let y=y0+30;y<y0+h;y+=80)for(let x=x0+((y/80|0)%2?40:0);x<x0+w;x+=80){ctx.save();ctx.translate(x,y);ctx.fillStyle=dot;for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ell(0,-9,4,8);ctx.fill();}ctx.restore();}}
function bgClass(){cache2('cls2',()=>{
 // обои в мелкую полоску + пятна
 ctx.fillStyle='#EFE2C2';ctx.fillRect(0,0,W,1250);for(let x=0;x<W;x+=34){ctx.fillStyle='rgba(170,120,60,0.10)';ctx.fillRect(x,0,10,1250);}
 for(let y=40;y<1250;y+=110)for(let x=17;x<W;x+=68){ctx.fillStyle='rgba(180,70,50,0.25)';circ(x+((y/110|0)%2?34:0),y,4);ctx.fill();}
 for(let i=0;i<10;i++){ell(rnd(i+300)*W,200+rnd(i+301)*900,30+rnd(i)*70,20+rnd(i+1)*40);ctx.fillStyle='rgba(120,90,40,0.07)';ctx.fill();}
 S([[640,60],[660,140],[650,200],[680,260]],2.5,'rgba(60,40,20,0.35)');S([[60,980],[90,1030],[80,1090]],2.5,'rgba(60,40,20,0.35)');
 // панель снизу — зелёная краска со сколами
 ctx.fillStyle='#2E6A52';ctx.fillRect(0,1250,W,300);rr(0,1236,W,22,0);F('#E9DCB8',5);
 for(let i=0;i<16;i++){ell(rnd(i+500)*W,1290+rnd(i+501)*230,8+rnd(i)*16,5+rnd(i+2)*8);ctx.fillStyle='rgba(230,220,190,0.5)';ctx.fill();}
 // паркет
 ctx.fillStyle='#9A6438';ctx.fillRect(0,1550,W,370);for(let r=0;r<10;r++)for(let c=-1;c<14;c++){ctx.save();ctx.translate(c*90+(r%2)*45,1550+r*44);P([[0,0],[90,0],[80,40],[-10,40]]);ctx.fillStyle=shade('#9A6438',0.8+rnd(r*20+c)*0.4);ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle='rgba(40,20,10,0.55)';ctx.stroke();ctx.restore();}
 rr(0,1540,W,24,0);F('#5A3420',5);
 // окно слева
 rr(-30,190,330,860,4);F('#F4F0E6',8);ctx.save();rr(-10,214,286,812,2);ctx.clip();const sg=ctx.createLinearGradient(0,214,0,1026);sg.addColorStop(0,'#9FB8D0');sg.addColorStop(1,'#D8DDD8');ctx.fillStyle=sg;ctx.fillRect(-10,214,286,812);
  ctx.fillStyle='#B8C0C8';ctx.fillRect(-10,760,286,266);for(let k=0;k<4;k++){rr(10+k*70,800,40,60,2);ctx.fillStyle='#E8D8A0';ctx.fill();}
  S([[180,1026],[170,700],[200,400],[190,214]],22,'#EDE8DC');S([[180,1026],[170,700],[200,400],[190,214]],2,'#3A3A3A');for(let k=0;k<8;k++)S([[184,900-k*80],[184+((k%2)?60:-60),860-k*80]],6,'#4A3A2A');
  for(let k=0;k<26;k++){ell(120+rnd(k+80)*160,300+rnd(k+81)*600,14,8,rnd(k)*3);ctx.fillStyle=['#E8B030','#D87A2A','#F0C850'][k%3];ctx.fill();}
 ctx.restore();S([[133,214],[133,1026]],14,'#F4F0E6');S([[-10,560],[276,560]],14,'#F4F0E6');S([[133,214],[133,1026]],3,OL2);
 // шторы
 P([[-40,150],[60,150],[40,600,90,1080],[-40,1080]]);F('#D9A23A',6);P([[250,150],[330,150],[330,1080],[240,1080],[300,600,250,150]]);F('#D9A23A',6);for(let k=0;k<3;k++){S([[-10+k*20,170],[0+k*20,1060]],4,'rgba(0,0,0,0.2)');S([[270+k*20,170],[280+k*20,1060]],4,'rgba(0,0,0,0.2)');}
 rr(-40,140,380,20,6);F('#7A4E2E',4);
 // подоконник, герань, батарея
 rr(-40,1040,380,30,4);F('#F4F0E6',6);rr(60,980,80,64,8);F('#B8533A',5);for(let k=0;k<7;k++){ell(100+Math.cos(k)*50,950+Math.sin(k*1.7)*24,22,12,k);F('#3E7A4A',4);}[[80,930],[120,920],[105,900]].forEach(([fx,fy])=>{circ(fx,fy,14);F('#E8403A',3);});
 rr(200,1000,90,44,6);F('#E8E0CC',5);
 rr(10,1110,280,160,10);F('#ECE6D8',6);for(let k=0;k<9;k++){rr(22+k*30,1120,22,140,8);F('#F4F0E6',3);}
 // транспарант + портреты
 rr(360,170,690,74,6);F('#B8332E',6);ctx.font='900 44px Montserrat';ctx.fillStyle='#F4EAD0';ctx.textAlign='center';ctx.fillText('УЧЕНЬЕ — СВЕТ!',705,224);
 [[440,330],[860,330]].forEach(([x,y])=>{rr(x-60,y-74,120,148,4);F('#B08A4A',6);rr(x-46,y-60,92,120,2);ctx.fillStyle='#E8DCC0';ctx.fill();circ(x,y-16,24);ctx.fillStyle='#6A5A4A';ctx.fill();P([[x-38,y+58],[x-32,y+18],[x+32,y+18],[x+38,y+58]]);ctx.fill();});
 // доска
 rr(350,430,700,460,8);F('#7A4E2E',8);rr(376,454,648,412,4);ctx.fillStyle='#24453A';ctx.fill();
 for(let i=0;i<14;i++){ell(420+rnd(i+40)*560,500+rnd(i+41)*320,60,14,0.2);ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fill();}
 ctx.font='700 54px Caveat';ctx.fillStyle='rgba(245,245,235,0.92)';ctx.textAlign='center';ctx.fillText('Двенадцатое октября',700,530);ctx.fillText('Классная работа',700,592);ctx.textAlign='left';ctx.font='700 44px Caveat';ctx.fillText('Упр. 41, стр. 72',420,690);ctx.fillText('7 × 8 = 56',760,780);ctx.fillText('Дежурный: —',420,840);
 rr(376,866,648,22,4);F('#6A4228',4);rr(470,852,70,18,4);F('#F2EEE6',3);rr(860,852,96,20,6);F('#C8A060',3);
 // вешалка справа с куртками
 rr(1046,600,40,14,4);F('#5A3420',4);[[1060,'#B8433A'],[1080,'#2A4A86']].forEach(([cx,c],i)=>{P([[cx-50,620+i*20],[cx+30,620+i*20],[cx+50,1020],[cx-70,1020]]);F(c,6);S([[cx-10,640],[cx-10,1000]],4,'rgba(0,0,0,0.3)');});
 // доска объявлений
 rr(1050,1060,60,160,4);F('#B88A50',5);
 // учительский стол с глобусом и книгами
 rr(-20,1300,560,40,6);F('#8A5530',6);rr(0,1340,520,230,4);F('#6E4224',6);rr(30,1370,200,170,4);F('#7E4C2A',4);circ(130,1455,10);F('#D9A93A',3);
 circ(420,1170,90);F('#4A86B8',6);P([[380,1120],[430,1110],[460,1160],[420,1200],[380,1180]]);F('#7AAA5A',3);P([[400,1220],[440,1230],[430,1250]]);F('#7AAA5A',3);S([[420,1260],[420,1300]],10,'#8A5530');ell(420,1300,60,12);F('#5A3420',4);
 [['#B8433A',40],['#2A4A86',30],['#E0A830',36]].forEach(([c,h],i)=>{rr(60,1300-40-i*34-(i?0:0),180-i*20,30,4);F(c,4);});
 rr(260,1270,110,30,4);F('#F2EEE6',4);
 paper();});}
function blurB(key){const fn={cls:bgClass,forest:()=>bgForest(0),camp:()=>bgCampNight(0)}[key];const k='_bl'+key;if(!BGC[k]){const c=document.createElement('canvas');c.width=W;c.height=H;const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const pc=ctx;ctx=tmp.getContext('2d');fn();ctx=c.getContext('2d');ctx.filter='blur(10px)';ctx.drawImage(tmp,0,0);ctx.filter='none';ctx=pc;BGC[k]=c;}ctx.drawImage(BGC[k],0,0);}
function wallClock(t,x,y,r){circ(x,y,r);F('#F2EEE6',6);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;S([[x+Math.cos(a)*r*0.78,y+Math.sin(a)*r*0.78],[x+Math.cos(a)*r*0.9,y+Math.sin(a)*r*0.9]],3);}
 const m=(8*60+30+t/6),ma=(m%60)/60*Math.PI*2-Math.PI/2,ha=(m/720)*Math.PI*2-Math.PI/2;S([[x,y],[x+Math.cos(ha)*r*0.5,y+Math.sin(ha)*r*0.5]],6);S([[x,y],[x+Math.cos(ma)*r*0.75,y+Math.sin(ma)*r*0.75]],4);
 const sa=t*Math.PI*2/60*6-Math.PI/2;S([[x,y],[x+Math.cos(sa)*r*0.8,y+Math.sin(sa)*r*0.8]],2,'#B8433A');}
function desk(x,y,w){rr(x,y,w,34,6);F('#B0804A',6);rr(x+20,y+34,w-40,200,4);F('#8A5A34',6);S([[x+30,y+120],[x+w-30,y+120]],3,'rgba(0,0,0,0.25)');}
function deskRow(t){desk(-60,1600,560);desk(580,1600,560);}

// --- 1. класс: учительница вводит новенького + титр
function winFx(t){ctx.save();rr(-10,214,286,812,2);ctx.clip();for(let i=0;i<10;i++){const y=214+((rnd(i+5)*812+t*(60+rnd(i)*40))%812),x=-10+((rnd(i+6)*286+Math.sin(t*1.4+i)*30)%286);ctx.save();ctx.translate(x,y);ctx.rotate(t*2+i);ell(0,0,12,6);ctx.fillStyle=['#E8B030','#D87A2A','#F0C850'][i%3];ctx.fill();ctx.restore();}ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,230,170,0.10)';P([[0,220],[280,220],[980,1560],[260,1560]]);ctx.fill();ctx.restore();
 for(let i=0;i<24;i++){const y=(rnd(i+31)*1300+220+t*(10+i%5*3))%1340+220,x=60+rnd(i+33)*400+(y-220)*0.45+Math.sin(t+i)*12;circ(x,y,2.2+rnd(i)*2);ctx.fillStyle=`rgba(255,245,210,${0.35+0.3*Math.sin(t*2+i)})`;ctx.fill();}}
function backHead(x,y,s,hc,top){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-170,40,340,200,80);F(top,7);rr(-24,-10,48,60,10);F('#E8C8A8',5);ell(-70,-80,20,28);F('#E8C8A8',5);ell(70,-80,20,28);F('#E8C8A8',5);
 P([[-74,-40],[-80,-130],[-40,-170],[40,-170],[80,-130],[74,-40],[40,-20],[-40,-20]]);F(hc,7);S([[-30,-150],[-20,-60]],4,'rgba(0,0,0,0.2)');S([[20,-150],[16,-70]],4,'rgba(0,0,0,0.2)');ctx.restore();}
function S1(t,lt){ctx.save();cam(lerp(1.0,1.18,ease(lt/2.6)),700,1100);bgClass();winFx(t);wallClock(t,540,110,60);
 const nk=clamp((lt-0.1)/1.4,0,1);const walking=nk<1;
 const present=lt>1.4;
 person(560,1600,900,P_(TEACH,{look:present?[12,0]:[8,0],arms:{l:[[-200,-560],[-60,-600]],r:present?[[240,-720],[310,-660]]:[[200,-600],[150,-420]]},sway:1}),t);
 person(lerp(1240,850,nk),1610,960,P_(NEWK,{walk:walking?lt*7:undefined,look:lt>1.6?[-4,4]:[-10,0],lid:0.4}),t);
 // передний план — затылки одноклассников
 backHead(130,1830,1.0,'#5A3A22','#2A4A86');backHead(560,1880,1.1,'#C89A5A','#B8433A');backHead(980,1830,1.0,'#2A2420','#2F7050');
 ctx.restore();vig(0.25);
 if(t<2.5){const k=easeOut(clamp((t-0.15)/0.3,0,1))*clamp((2.5-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 124px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('НОВЕНЬКИЙ',540,330);ctx.fillStyle='#fff';ctx.fillText('НОВЕНЬКИЙ',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 1',540,436);ctx.restore();}}
// --- 2. POV сверху: парта, на свободную половину падает чёрная тетрадь
function S2(t,lt){ctx.save();cam(lerp(1.05,1.12,ease(lt/1.3)),540,1000);
 ctx.fillStyle='#6A4A30';ctx.fillRect(0,0,W,H);rr(-40,300,1160,1500,10);F('#B0804A',8);
 for(let i=0;i<30;i++){S([[-40,320+i*50],[300,330+i*50+rnd(i)*10,800,310+i*50],[1120,322+i*50]],2.5,'rgba(80,40,10,0.22)');}
 S([[540,300],[540,1800]],5,'rgba(60,30,10,0.35)');
 // твоя тетрадь
 ctx.save();ctx.translate(290,980);ctx.rotate(-0.06);rr(-210,-300,420,600,8);F('#F4EEDC',6);for(let i=0;i<16;i++)S([[-190,-250+i*34],[190,-250+i*34]],2,'rgba(80,110,170,0.35)');S([[-150,-300],[-150,300]],2.5,'rgba(200,70,70,0.5)');
 ctx.font='700 40px Caveat';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';ctx.fillText('Классная работа',-130,-190);ctx.fillText('Упр. 41',-130,-120);ctx.fillText('Мама мыла раму…',-130,-50);ctx.restore();
 rr(80,1400,380,70,30);F('#3A6AA8',5);rr(110,1395,80,80,10);F('#D9A93A',4);// пенал
 // ручки-варежки героя снизу
 tube([[180,1920],[230,1640]],70,HERO.top);mitt(234,1610,-0.1,1.1,HERO.skin);
 // чёрная тетрадь
 const d=clamp((lt-0.35)/0.25,0,1);if(lt>0.3){const sy=lerp(-500,980,easeOut(d)),sc=lerp(1.6,1,d);ctx.save();ctx.translate(790,sy);ctx.rotate(0.08);ctx.scale(sc,sc);rr(-200,-290,400,580,8);F('#1E1E24',6);rr(-200,-290,400,90,8);ctx.fillStyle='#2E2E36';ctx.fill();
  ctx.font='700 46px Caveat';ctx.fillStyle='#D8D2C2';ctx.textAlign='center';ctx.fillText('Тетрадь',0,-40);rr(-120,10,240,60,6);ctx.fillStyle='#E8E2D2';ctx.fill();ctx.fillStyle='#1E1E24';ctx.font='700 40px Caveat';ctx.fillText('5 «Б»',0,52);ctx.restore();
  if(d<1)motionArcs(790,sy-320,0,-1,1.3,0.7);
  // рука новенького
  const hk=clamp((lt-0.5)/0.5,0,1);tube([[1180,lerp(400,560,hk)],[930,lerp(820,880,hk)]],70,'#26262E');mitt(900,lerp(860,920,hk),0.6,1.1,NEWK.skin);}
 ctx.restore();vig(0.3);}
// --- 3. двое за партой
function S3(t,lt){ctx.save();cam(lerp(1.15,1.3,ease(lt/1.6)),540,1180);bgClass();winFx(t);
 const tk=ease(clamp((lt-0.5)/0.4,0,1));
 person(330,1960,1050,P_(HERO,{sit:true,look:[6,2],arms:{l:[[-160,-600],[-80,-470]],r:[[160,-600],[80,-470]]}}),t);
 person(770,1960,1080,P_(NEWK,{sit:true,look:[lerp(0,-14,tk),2],turn:lerp(0,-0.6,tk),lid:0.45,arms:{l:[[-160,-600],[-80,-470]],r:[[160,-600],[80,-470]]}}),t);
 desk(-60,1440,1200);
 ctx.restore();vig(0.3);}
// --- лицо крупно
function faceShot(who,o,fx,fy,z0,z1,dur,bgTint,bgKey){return (t,lt)=>{ctx.save();cam(lerp(z0,z1,ease(lt/dur)),fx,fy);
 blurB(bgKey||'cls');if(bgTint){ctx.fillStyle=bgTint;ctx.fillRect(0,0,W,H);}
 person(540,1960+0,1100,P_(who,o),t);ctx.restore();vig(0.4);};}
const FY=1960-1100*0.90;
function S4(t,lt){faceShot(NEWK,{turn:-0.9,look:[-16,2],lid:0.5,mouth:nkM('whisper','line'),tilt:-0.08},560,FY+30,3.0,3.3,2.2)(t,lt);}
function S5(t,lt){faceShot(HERO,{look:[0,0],small:true,mouth:'o',brow:1,sweat:lt>0.4,tilt:Math.sin(t*40)*0.006},540,FY+70,3.1,3.5,1.4)(t,lt);}
function S6(t,lt){faceShot(NEWK,{turn:-0.5,look:[-12,0],lid:0.55,mouth:'smirk',brow:-1},545,FY+50,3.5,3.9,1.2,'rgba(60,0,10,0.25)')(t,lt);pulse2(t,0.45);}
let NSC=[[0,S1],[2.6,S2],[3.9,S3],[5.5,S4],[7.7,S5],[9.0,S6]];
let NSY=[1660,1560,1360,1560,1560,1560];
const GC2=document.createElement('canvas');GC2.width=W;GC2.height=H;const g2=GC2.getContext('2d');
function grade2(){g2.clearRect(0,0,W,H);g2.drawImage(ctx.canvas,0,0);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.filter='saturate(1.05) contrast(1.04)';ctx.drawImage(GC2,0,0);ctx.filter='none';ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgb(255,248,236)';ctx.fillRect(0,0,W,H);ctx.restore();}
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 if(Q.get('lineup')){lineup(t);return;}
 let i=0;for(let k=0;k<NSC.length;k++)if(t>=NSC[k][0])i=k;const lt=t-NSC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}NSC[i][1](t,lt);ctx.restore();
 grade2();sfxWords(t);if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=NSY[i];drawSubs(t);};
function lineup(t){bgClass();ctx.fillStyle='rgba(230,217,188,0.6)';ctx.fillRect(0,0,W,H);
 person(210,1700,1050,P_(HERO,{look:[4,0]}),t);person(540,1700,1080,P_(NEWK,{look:[0,2]}),t);person(870,1700,960,P_(TEACH,{}),t);
 ctx.font='900 34px Montserrat';ctx.textAlign='center';ctx.fillStyle='#231C1C';[['ТЫ',210],['НОВЕНЬКИЙ',540],['УЧИТЕЛЬНИЦА',870]].forEach(([n,x])=>ctx.fillText(n,x,1800));
 ctx.font='900 90px Montserrat';ctx.fillText('НОВЕНЬКИЙ',540,200);grade2();}
