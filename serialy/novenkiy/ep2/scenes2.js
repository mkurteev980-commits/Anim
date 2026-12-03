// ===== НОВЕНЬКИЙ · СЕРИЯ 2 — сцены (стиль v4). Подключается после chars/scenes/ep/style3/style4 серии 1 =====
let RT=0;
function nkM(open,closed){if(typeof LIPN==='string'){return LIPN[Math.floor(RT*30)]==='1'?open:closed;}return closed;}
const PJ_HERO=()=>P_(HERO,{top:'#4E6E9A',topPat:'stripes',topPatC:'rgba(240,235,220,0.35)',inner:null,straps:null,bot:'#4E6E9A'});
// мини-человечек для фото отряда
function kid(x,y,s,c,hairC,hs,glow){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 if(glow){ctx.save();ctx.globalAlpha=glow;circ(0,-40,78);ctx.fillStyle='rgba(255,236,150,0.75)';ctx.fill();ctx.restore();}
 rr(-46,10,92,90,30);F(c,4);rr(-8,-6,16,20,5);F('#E8C8A8',3);ell(0,-40,36,40);F('#F0D2B4',4);
 if(hs===0)P([[-38,-44],[-36,-78],[0,-88],[36,-78],[38,-44],[24,-58],[8,-50],[-8,-60],[-24,-50]]);else if(hs===1)P([[-38,-36],[-38,-80],[0,-90],[38,-80],[38,-36],[30,-60],[-30,-60]]);else P([[-40,-30],[-42,-76],[0,-90],[42,-76],[40,-30],[34,-10],[30,-60],[-30,-60],[-34,-10]]);
 F(hairC,4);circ(-12,-38,4);ctx.fillStyle=OL2;ctx.fill();circ(12,-38,4);ctx.fill();S([[-8,-20],[8,-20]],3,OL2);ctx.restore();}
const KIDS=[['#E8402A','#2A2420',0],['#2A4A86','#C89A5A',1],['#F2EEE6','#5A3A22',2],['#E0A830','#9A5530',0],['#3E7A4A','#2A2420',1],
 ['#8C4A5C','#C89A5A',2],['#3E6B4E','#8A4A2A',0],['#2A4A86','#2A2420',1],['#C9533E','#5A3A22',2],['#D6A13C','#C89A5A',0],
 ['#3E5070','#2A2420',1],['#E8402A','#9A5530',2],['#F2EEE6','#2A2420',0],['#3E7A4A','#C89A5A',1],['#33323A','#1D1B21',1]];
// стол с осенними листьями (фон для вставок)
function bgTable(key,col){cacheHi(key,()=>{ctx.fillStyle=col||'#7A5432';ctx.fillRect(0,0,W,H);for(let i=0;i<40;i++)S([[0,i*52+rnd(i)*10],[W,i*52+20]],3,'rgba(60,30,10,0.18)');
 for(let i=0;i<120;i++){ell(rnd(i+5)*W,rnd(i+6)*H,16,8,rnd(i)*3);ctx.fillStyle=['#D9A23A','#C9702E','#B8533A','#6A4A2A'][i%4];ctx.fill();}});}
// ---------- 1. отрядное фото: лица загораются по одному (счёт до 15)
function PHOTO15(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/3.4)),540,960);bgTable('tbl1');
 ctx.save();ctx.translate(540,900);ctx.rotate(-0.04);shd(1,30,14,18,0.4);rr(-470,-380,940,760,8);F('#F6F2E6',6);shd(0);
 rr(-430,-340,860,600,3);const sk=ctx.createLinearGradient(0,-340,0,260);sk.addColorStop(0,'#9AC0D8');sk.addColorStop(1,'#CFE0E8');ctx.fillStyle=sk;ctx.fill();
 ctx.fillStyle='#6E9A50';ctx.fillRect(-430,60,860,200);for(let k=0;k<6;k++){ctx.fillStyle='#5A7A48';P([[-430+k*160,60],[-370+k*160,-160],[-310+k*160,60]]);ctx.fill();}
 // домик на заднем плане
 rr(160,-120,220,170,4);F('#7A5432',4);P([[140,-110],[270,-210],[400,-110]]);F('#5A3A22',4);rr(240,-40,50,90,3);F('#3A2418',3);
 const n=Math.min(15,Math.floor((lt-0.1)/0.24)+1);
 KIDS.forEach(([c,h,s],i)=>{const r=Math.floor(i/5),cl=i%5;const x=-330+cl*165+(r%2)*30,y=-60+r*120;kid(x,y,0.95,c,h,s,i<n?Math.max(0.15,0.8-(lt-0.1-i*0.24)*0.9):0);
  if(i<n){ctx.font='800 26px Montserrat';ctx.fillStyle='#F23B2E';ctx.textAlign='center';ctx.fillText(String(i+1),x+44,y-70);}});
 ctx.font='700 40px Caveat';ctx.fillStyle='#4A4A5A';ctx.textAlign='center';ctx.fillText('«Звёздочка», 3 отряд, июль',0,320);ctx.restore();
 // крупный счётчик
 if(n>0&&lt>0.1){const pk=1+0.25*Math.max(0,1-((lt-0.1)%0.24)/0.12);ctx.save();ctx.translate(540,1420);ctx.scale(pk,pk);ctx.font='900 170px Montserrat';ctx.textAlign='center';ctx.lineWidth=16;ctx.strokeStyle='#141018';ctx.strokeText(String(n),0,0);ctx.fillStyle=n===15?'#F23B2E':'#fff';ctx.fillText(String(n),0,0);ctx.restore();}
 ctx.restore();}
// ---------- 2. список: рука ставит галочки, 14 из 15
const NAMES=['Алексеев Н.','Борисова П.','Волков Д.','Гончаров А.','Ефимова К.','Зайцев М.','Иванова О.','Козлов С.','Лебедев А.','Морозова Е.','Никитин В.','Орлова Т.','Петров Г.','Смирнова Ю.','Тихонов Г.'];
function listPaper(hl){rr(70,150,940,1620,8);F('#F4EEDC',6);ctx.font='800 34px Montserrat';ctx.fillStyle='#2A1E1A';ctx.textAlign='left';ctx.fillText('3 ОТРЯД · ПЕРЕКЛИЧКА 14.07',110,225);S([[110,245],[970,245]],3,'rgba(42,30,26,0.5)');
 NAMES.forEach((nm,i)=>{const y=320+i*96;S([[100,y+26],[980,y+26]],2,'rgba(80,110,170,0.35)');ctx.font='700 50px Caveat';ctx.fillStyle=i===14&&hl?'#C8302A':'#2A3A7A';ctx.fillText((i+1)+'. '+nm,120,y);rr(860,y-44,62,62,6);ctx.lineWidth=4;ctx.strokeStyle='#2A3A7A';ctx.stroke();});}
function tick(x,y,k){if(k<=0)return;const a=[x-20,y-10],b=[x-4,y+10],c=[x+26,y-30];ctx.beginPath();ctx.moveTo(a[0],a[1]);if(k<0.4){const q=k/0.4;ctx.lineTo(lerp(a[0],b[0],q),lerp(a[1],b[1],q));}else{ctx.lineTo(b[0],b[1]);const q=(k-0.4)/0.6;ctx.lineTo(lerp(b[0],c[0],q),lerp(b[1],c[1],q));}ctx.lineWidth=9;ctx.lineCap='round';ctx.strokeStyle='#C8302A';ctx.stroke();}
function LIST(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/2.5)),540,960);bgTable('tbl2','#6E4A2C');listPaper(false);
 const per=0.2;let px=890,py=320;for(let i=0;i<14;i++){const k=clamp((lt-0.2-i*per)/per,0,1);tick(891,320+i*96-14,k);if(k>0&&k<1){px=891;py=320+i*96-14;}if(k>=1){px=891;py=320+(i+1)*96-14;}}
 // рука с красной ручкой
 const hx=px+30,hy=py+20;tube([[1200,1990],[hx+160,hy+260]],78,'#5A5A66');ctx.save();ctx.translate(hx,hy);ctx.rotate(-0.5);rr(-8,-160,16,160,6);F('#C8302A',4);P([[-8,0],[8,0],[0,20]]);F('#E8D8B0',3);ctx.restore();mitt(hx+18,hy+50,-0.4,1.15,'#E8C8A8');
 const n=Math.min(14,Math.max(0,Math.floor((lt-0.2)/per)+0));if(lt>0.3){ctx.font='900 170px Montserrat';ctx.textAlign='center';ctx.lineWidth=14;ctx.strokeStyle='#141018';ctx.strokeText(String(Math.min(14,n)),900,140+70);ctx.fillStyle='#fff';ctx.fillText(String(Math.min(14,n)),900,210);}
 ctx.restore();}
// ---------- 3. строка 15: пустая клетка, ручка дрожит
function LIST15(t,lt){ctx.save();cam(lerp(1.75,1.9,ease(lt/2.2)),300,1600);bgTable('tbl2','#6E4A2C');listPaper(true);for(let i=0;i<14;i++)tick(891,320+i*96-14,1);
 const y=320+14*96;const jit=Math.sin(t*38)*3;ctx.save();ctx.translate(990+jit,y-60);ctx.rotate(-0.5);rr(-8,-160,16,160,6);F('#C8302A',4);P([[-8,0],[8,0],[0,20]]);F('#E8D8B0',3);ctx.restore();
 if(lt>0.6){const k=clamp((lt-0.6)/0.8,0,1);ctx.beginPath();for(let a=0;a<=k*Math.PI*2.1;a+=0.1)ctx.lineTo(330+Math.cos(a-1.4)*270,y-16+Math.sin(a-1.4)*58);ctx.lineWidth=7;ctx.strokeStyle='rgba(200,40,30,0.9)';ctx.stroke();}
 ctx.font='900 60px Caveat';ctx.fillStyle='#C8302A';ctx.textAlign='center';if(lt>1.0)ctx.fillText('?',891,y+4);
 ctx.restore();}
// ---------- 4. новенький у сгоревшего домика — крупно
function NKF(t,lt){faceShot(NEWK,{look:[0,2],lid:0.38,mouth:nkM('whisper','line'),brow:-0.6,noBlink:true,dark:true},545,FY+50,3.0,3.4,2.6,'rgba(40,40,55,0.25)','forest')(t,lt);leaves(t);}
// ---------- 5. флешбэк: ночь, дверь домика, рука поворачивает ключ, в дверь стучат
function bgDoorNight(){cacheHi('doorn',()=>{ctx.fillStyle='#1A1620';ctx.fillRect(0,0,W,H);
 for(let i=0;i<13;i++){rr(i*86-10,0,84,H,2);F(shade('#4A3424',0.8+rnd(i)*0.35),3);for(let k=0;k<5;k++){ell(i*86+30,200+rnd(i*5+k)*1500,8,14);ctx.fillStyle='rgba(20,10,5,0.4)';ctx.fill();}}
 rr(200,140,680,1660,6);F('#5A3E28',7);for(let k=0;k<7;k++)S([[200+k*97,150],[200+k*97,1790]],4,'rgba(0,0,0,0.35)');S([[210,520],[870,520]],16,'#3A2818');S([[210,1300],[870,1300]],16,'#3A2818');S([[220,540],[860,1280]],12,'#3A2818');
 rr(760,860,120,200,10);F('#8A8278',5);circ(820,930,22);F('#2A2420',4);rr(810,950,20,50,4);F('#2A2420',3);rr(186,300,30,90,6);F('#6A6A70',4);rr(186,1500,30,90,6);F('#6A6A70',4);
 ctx.font='800 50px Montserrat';ctx.fillStyle='rgba(240,230,210,0.85)';ctx.textAlign='center';rr(430,260,220,90,6);F('#E8DCC0',4);ctx.fillStyle='#3A2818';ctx.fillText('ДОМИК 3',540,322);});}
function DOOR(t,lt){const kn=[0.5,0.85,1.2,1.7,2.0];let sh=0;kn.forEach(k=>{const d=lt-k;if(d>0&&d<0.2)sh+=(1-d/0.2)*10;});
 ctx.save();cam(lerp(1.0,1.1,ease(lt/2.4)),540,1000);ctx.translate(Math.sin(t*90)*sh,0);bgDoorNight();
 // свет огня из щелей
 ctx.save();ctx.globalCompositeOperation='lighter';const fl=0.5+0.5*Math.sin(t*23)*Math.sin(t*7);ctx.fillStyle=`rgba(255,${120+fl*60},40,${0.35+fl*0.25})`;ctx.fillRect(200,1790,680,26);for(let k=0;k<6;k++){ctx.fillRect(200+k*97+96,150,4,1640);}
 ctx.fillStyle=`rgba(255,140,40,${0.10+fl*0.08})`;P([[200,1816],[880,1816],[1080,1920],[0,1920]]);ctx.fill();ctx.restore();
 ctx.restore();kn.forEach(k=>waves(540,800,k,lt,1.6));
 // рука с ключом: поворот
 const rk=clamp(lt/0.5,0,1);ctx.save();tube([[1180,1990],[900,1150]],86,HERO.top);ctx.translate(820,975);ctx.rotate(-Math.PI/2*ease(rk));rr(-12,-10,24,90,6);F('#C8A040',4);circ(0,90,26);F('#C8A040',4);circ(0,90,9);ctx.fillStyle='#5A3E28';ctx.fill();ctx.restore();mitt(860,1080,-0.6,1.25,HERO.skin);}
// ---------- 6. бег через лес, ветки хлещут
function RUN(t,lt){ctx.save();cam(1.15,540,1100);bgForest(t);ctx.fillStyle='rgba(30,30,45,0.25)';ctx.fillRect(0,0,W,H);
 const sc=lerp(700,1150,ease(lt/2.2));person(540,1500+sc*0.45,sc,P_(HERO,{walk:t*13,look:[0,-2],small:true,mouth:'o',brow:1.2,sweat:true,noBlink:true,tilt:Math.sin(t*13)*0.05,arms:{l:[[-210,-640+Math.sin(t*13)*50],[-120+Math.sin(t*13)*90,-470]],r:[[210,-640-Math.sin(t*13)*50],[120-Math.sin(t*13)*90,-470]]}}),t);
 for(let i=0;i<5;i++){const ph=((t*1.6+i*0.37)%1);const x=i%2?lerp(1300,-300,ph):lerp(-300,1300,ph);const y=300+i*330;ctx.save();ctx.translate(x,y);ctx.rotate(i%2?0.5:-0.5);S([[-500,0],[500,30]],38,'#2A2018');for(let k=0;k<6;k++)ell(-380+k*150,10+(k%2?30:-30),46,20,k);ctx.fillStyle='#3A2A1A';ctx.fill();ctx.restore();}
 for(let k=0;k<10;k++){const y=(k*190+t*900)%1920;S([[80+k*20,y],[100+k*20,y+180]],4,'rgba(255,255,255,0.25)');S([[960-k*18,y],[940-k*18,y+180]],4,'rgba(255,255,255,0.25)');}
 leaves(t);ctx.restore();}
// ---------- 7. комната ночью: телефон вибрирует
function bgRoom2(){cacheHi('room',()=>{
 ctx.fillStyle='#2E3A5A';ctx.fillRect(0,0,W,1350);for(let y=30;y<1350;y+=70)for(let x=((y/70|0)%2?35:0);x<W;x+=70){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(150,170,210,0.18)';for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ell(0,-7,3.5,7);ctx.fill();}ctx.restore();}
 // ковёр на стене
 shd(1,24,10,12,0.4);rr(330,180,700,560,10);F('#7A2A2E',6);shd(0);rr(360,210,640,500,6);ctx.lineWidth=10;ctx.strokeStyle='#C8963A';ctx.stroke();
 for(let k=0;k<3;k++){ctx.save();ctx.translate(680,460);ctx.rotate(Math.PI/4);rr(-150+k*50,-150+k*50,300-k*100,300-k*100,4);ctx.lineWidth=12;ctx.strokeStyle=['#C8963A','#2E4A6A','#E8DCC0'][k];ctx.stroke();ctx.restore();}
 for(let k=0;k<20;k++){circ(380+(k%10)*68,240+Math.floor(k/10)*440,8);ctx.fillStyle='#E8DCC0';ctx.fill();}
 // окно с луной и веткой
 shd(1,20,8,10,0.4);rr(30,160,260,520,6);F('#E8E2D6',6);shd(0);ctx.save();rr(48,178,224,484,2);ctx.clip();ctx.fillStyle='#141A30';ctx.fillRect(48,178,224,484);circ(210,250,40);ctx.fillStyle='#F2E8C0';ctx.fill();for(let i=0;i<20;i++){circ(60+rnd(i+7)*200,190+rnd(i+8)*300,2);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}
  S([[40,560],[160,470],[290,430]],12,'#0A0C16');S([[160,470],[200,380]],7,'#0A0C16');for(let k=0;k<8;k++)ell(110+k*24,470-k*8+Math.sin(k)*20,14,8,k);ctx.fillStyle='#0A0C16';ctx.fill();
  for(let r=0;r<2;r++)for(let k=0;k<3;k++){rr(60+k*70,580+r*40,40,26,2);ctx.fillStyle=(r+k)%3===1?'#F2D27A':'#2A3048';ctx.fill();}
 ctx.restore();S([[160,178],[160,662]],10,'#E8E2D6');S([[48,420],[272,420]],10,'#E8E2D6');
 // полка с книгами, глобус, грамота
 shd(1,14,6,8,0.4);rr(330,780,420,22,4);F('#6E4628',4);shd(0);[['#A63C30',40],['#3E5070',34],['#D9A23A',46],['#3E6B57',38],['#8C4A5C',42],['#E8DCC0',30]].forEach(([c,h],i)=>{rr(350+i*36,780-h*2,30,h*2,3);F(c,3);});circ(640,720,44);F('#5E8FB4',4);
 rr(800,780,180,130,4);F('#E8DCC0',4);ctx.font='800 22px Montserrat';ctx.fillStyle='#A63C30';ctx.textAlign='center';ctx.fillText('ГРАМОТА',890,830);
 // пол — доски, коврик
 ctx.fillStyle='#4A3424';ctx.fillRect(0,1350,W,570);for(let k=0;k<9;k++)S([[0,1350+k*64],[W,1350+k*64]],3,'rgba(0,0,0,0.3)');ell(540,1700,420,90);F('#8C4A5C',5);ell(540,1700,330,66);ctx.lineWidth=8;ctx.strokeStyle='#D9A23A';ctx.stroke();
 // кровать
 shd(1,26,10,14,0.45);rr(-40,1050,700,330,20);F('#5A3E2A',6);shd(0);rr(-20,1000,660,140,30);F('#E8E0D0',5);rr(-40,960,90,420,16);F('#6E4A30',5);
 rr(40,980,240,110,40);F('#F4F0E6',5);
 // одеяло в клетку
 ctx.save();rr(160,1060,500,200,30);ctx.clip();ctx.fillStyle='#3E6B57';ctx.fillRect(160,1060,500,200);for(let x=160;x<660;x+=50){ctx.fillStyle='rgba(230,200,120,0.25)';ctx.fillRect(x,1060,14,200);}for(let y=1060;y<1260;y+=50){ctx.fillStyle='rgba(230,200,120,0.25)';ctx.fillRect(160,y,500,14);}ctx.restore();rr(160,1060,500,200,30);ctx.lineWidth=5;ctx.strokeStyle=OL2;ctx.stroke();
 // тумбочка с лампой и будильником
 shd(1,20,8,12,0.4);rr(720,1100,260,280,8);F('#7A5432',5);shd(0);rr(740,1170,220,80,4);F('#6A4628',3);circ(850,1210,8);F('#C8A040',2);
 P([[800,1100],[790,960],[900,960],[890,1100]]);F('#3E6B57',4);P([[760,960],[820,860],[870,860],[930,960]]);F('#D9A23A',4);
 circ(940,1060,34);F('#C9533E',4);circ(940,1060,24);F('#F4F0E6',3);S([[940,1060],[940,1044]],3);S([[940,1060],[952,1066]],3);
 // лунный свет на полу
 ctx.fillStyle='rgba(180,200,255,0.08)';P([[48,662],[272,662],[700,1700],[200,1800]]);ctx.fill();});}
function ROOM(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.2)),600,1100);bgRoom2();
 // ты спишь
 ctx.save();ctx.translate(160,1030);ctx.rotate(-1.35);ctx.scale(0.62,0.62);head(P_(HERO,{lid:lt>1.2?0.2:1,noBlink:true,mouth:lt>1.2?'o':'line',look:[18,0]}),t,HERO.skin);ctx.restore();
 // телефон на тумбочке
 const vib=lt>0.25?Math.sin(t*80)*4:0;ctx.save();ctx.translate(760+vib,1090);rr(-70,-14,140,26,8);F('#1A1A20',4);if(lt>0.25){ctx.fillStyle='rgba(180,220,255,0.9)';rr(-60,-10,120,16,4);ctx.fill();}ctx.restore();
 if(lt>0.25){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(760,1080,10,760,1080,300);g.addColorStop(0,'rgba(140,190,255,0.35)');g.addColorStop(1,'rgba(140,190,255,0)');ctx.fillStyle=g;ctx.fillRect(400,780,720,600);ctx.restore();}
 [0.3,0.9,1.5].forEach(k=>waves(760,1040,k,lt,1.2));
 ctx.fillStyle='rgba(10,15,40,0.28)';ctx.fillRect(0,0,W,H);ctx.restore();}
// ---------- 8. телефон в руках: фото окна снаружи
function phoneFrame(draw){ctx.save();ctx.translate(540,920);shd(1,40,0,20,0.5);rr(-330,-640,660,1280,70);F('#16161C',8);shd(0);rr(-300,-600,600,1200,46);ctx.fillStyle='#0E1220';ctx.fill();ctx.save();rr(-300,-600,600,1200,46);ctx.clip();draw();ctx.restore();rr(-90,-620,180,30,14);ctx.fillStyle='#16161C';ctx.fill();ctx.restore();}
function houseNight(x,y,w,h){ctx.save();rr(x,y,w,h,14);ctx.clip();ctx.fillStyle='#141A30';ctx.fillRect(x,y,w,h);circ(x+w*0.82,y+h*0.16,30);ctx.fillStyle='#F2E8C0';ctx.fill();
 rr(x+w*0.12,y+h*0.34,w*0.76,h*0.66,4);F('#5A5C66',4);for(let r=0;r<3;r++)for(let k=0;k<4;k++){const lit=r===1&&k===2;rr(x+w*0.18+k*w*0.17,y+h*0.42+r*h*0.17,w*0.1,h*0.11,3);ctx.fillStyle=lit?'#F2D27A':'#2A3048';ctx.fill();if(lit){ctx.lineWidth=5;ctx.strokeStyle='#C8302A';ctx.beginPath();ctx.arc(x+w*0.18+k*w*0.17+w*0.05,y+h*0.42+r*h*0.17+h*0.055,w*0.09,0,Math.PI*2);ctx.stroke();}}
 S([[x,y+h*0.98],[x+w,y+h*0.98]],10,'#0A0C16');ctx.restore();}
function PHONE(t,lt){ctx.save();bgRoom2();ctx.fillStyle='rgba(10,15,40,0.55)';ctx.fillRect(0,0,W,H);
 const k=backOut(clamp(lt/0.45,0,1));ctx.translate(0,(1-k)*500);
 phoneFrame(()=>{ctx.fillStyle='#1C2236';ctx.fillRect(-300,-600,600,1200);ctx.font='700 30px Montserrat';ctx.fillStyle='#E8ECF4';ctx.textAlign='center';ctx.fillText('+7 9•• •••-••-••',0,-520);ctx.font='600 22px Montserrat';ctx.fillStyle='#8A90A8';ctx.fillText('неизвестный номер · 03:12',0,-484);
  const pk=backOut(clamp((lt-0.35)/0.4,0,1));ctx.save();ctx.translate(-30,-120);ctx.scale(pk,pk);rr(-230,-300,470,560,28);ctx.fillStyle='#2E3550';ctx.fill();houseNight(-210,-280,430,500);ctx.restore();});
 // руки
 tube([[80,1990],[230,1460]],86,HERO.top);mitt(240,1420,0.4,1.3,HERO.skin);tube([[1000,1990],[850,1460]],86,HERO.top);mitt(840,1420,-0.4,1.3,HERO.skin);
 ctx.restore();}
// ---------- 9–10. правила: карточки собираются по шагам
function ruleCard(y,k,num,txt,icon){if(k<=0)return;ctx.save();ctx.translate(540,y);ctx.scale(backOut(k),backOut(k));shd(1,30,0,16,0.45);rr(-430,-150,860,300,26);F('#F4EEDC',7);shd(0);
 rr(-430,-150,860,70,26);ctx.fillStyle='#C8302A';ctx.fill();rr(-430,-110,860,30,0);ctx.fill();ctx.font='900 40px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ПРАВИЛО '+num,0,-98);
 ctx.save();ctx.translate(-300,40);icon();ctx.restore();ctx.font='800 50px Montserrat';ctx.fillStyle='#2A1E1A';ctx.textAlign='left';const ls=txt.split('|');ls.forEach((l,i)=>ctx.fillText(l,-170,30+i*60-(ls.length-1)*30));ctx.restore();}
function icLips(){ell(0,0,80,40);F('#C9533E',6);S([[-70,0],[70,0]],5,OL2);S([[-90,-70],[90,70]],14,'#C8302A');}
function icKey(){circ(-40,0,40);F('#C8A040',6);circ(-40,0,14);ctx.fillStyle='#F4EEDC';ctx.fill();rr(-4,-10,110,20,4);F('#C8A040',5);rr(70,8,14,26,3);F('#C8A040',4);rr(92,8,14,20,3);F('#C8A040',4);}
function RULES(t,lt){ctx.save();bgRoom2();ctx.fillStyle='rgba(10,15,40,0.6)';ctx.fillRect(0,0,W,H);ctx.restore();
 ruleCard(620,clamp(lt/0.35,0,1),'1','НИКОМУ|НИ СЛОВА',icLips);}
function RULES2(t,lt){ctx.save();bgRoom2();ctx.fillStyle='rgba(10,15,40,0.6)';ctx.fillRect(0,0,W,H);ctx.restore();
 ruleCard(620,1,'1','НИКОМУ|НИ СЛОВА',icLips);ruleCard(1000,clamp(lt/0.35,0,1),'2','ПРИНЕСИ|КЛЮЧ',icKey);}
// ---------- 11–12. ящик стола от первого лица
function bgDesk(){cacheHi('desk2',()=>{ctx.fillStyle='#1E2234';ctx.fillRect(0,0,W,H);rr(-40,200,1160,700,10);F('#7A5432',6);for(let i=0;i<14;i++)S([[-40,230+i*48],[1120,236+i*48]],2.5,'rgba(50,25,8,0.25)');
 rr(120,320,300,200,6);F('#E8E0C8',4);ctx.font='700 32px Caveat';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';ctx.fillText('Дневник',150,380);rr(520,300,90,240,8);F('#3E6B57',4);circ(860,420,70);F('#2E3A5A',4);
 rr(-40,900,1160,1020,6);F('#6A4628',6);});}
function keyAt(x,y,a,s,tag){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);shd(1,14,4,8,0.5);circ(-70,0,46);F('#C8A040',6);shd(0);circ(-70,0,16);ctx.fillStyle='#4A3220';ctx.fill();rr(-30,-12,170,24,5);F('#C8A040',5);rr(110,10,16,30,3);F('#C8A040',4);rr(80,10,16,22,3);F('#C8A040',4);S([[-30,-4],[130,-4]],3,'rgba(255,255,255,0.45)');
 if(tag){S([[-110,0],[-150,40]],4,'#8A7A5A');ctx.save();ctx.translate(-190,70);ctx.rotate(0.3);rr(-60,-34,120,68,8);F('#E8DCC0',4);ctx.font='800 24px Montserrat';ctx.fillStyle='#3A2818';ctx.textAlign='center';ctx.fillText('ДОМИК 3',0,10);ctx.restore();}ctx.restore();}
function drawerOpen(k){const dy=lerp(0,520,easeOut(k));ctx.save();ctx.beginPath();ctx.rect(0,900,W,1020);ctx.clip();
 rr(140,860+dy-520,800,560,8);F('#5A3A22',6);rr(170,880+dy-520,740,500,4);ctx.fillStyle='#3A2616';ctx.fill();
 const by=880+dy-520;rr(210,by+40,260,360,4);F('#E8E0C8',4);for(let i=0;i<6;i++)S([[230,by+90+i*50],[450,by+90+i*50]],2,'rgba(80,110,170,0.35)');rr(500,by+300,300,22,8);F('#D9A23A',3);rr(500,by+340,260,22,8);F('#3E5070',3);
 circ(820,by+90,40);F('#C8302A',4);P([[820,by+60],[830,by+84],[856,by+86],[836,by+102],[842,by+128],[820,by+114],[798,by+128],[804,by+102],[784,by+86],[810,by+84]]);ctx.fillStyle='#F2D27A';ctx.fill();
 ctx.restore();rr(140,900+dy,800,120,6);F('#6E4A30',6);rr(470,940+dy,140,30,14);F('#C8A040',4);return by;}
function DRAW1(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/3.0)),540,1100);bgDesk();const k=clamp((lt-DRAWOPEN)/0.5,0,1);const by=drawerOpen(k);
 if(k>=1)keyAt(640,by+200,-0.25,1.0,true);
 const reach=ease(clamp(lt/Math.max(0.3,DRAWOPEN),0,1));const hy=k>0?1000+lerp(0,520,easeOut(k)):lerp(1700,1000,reach);tube([[600,1990],[560,hy+80]],86,PJ_HERO().top);mitt(540,hy+40,0.1,1.3,HERO.skin);
 ctx.fillStyle='rgba(10,15,40,0.25)';ctx.fillRect(0,0,W,H);ctx.restore();}
function DRAW2(t,lt){ctx.save();cam(lerp(1.6,1.75,ease(lt/2.0)),560,1500);bgDesk();const by=drawerOpen(1);
 keyAt(640,by+200,-0.25,1.0,true);const k=clamp((lt-0.2)/0.6,0,1);const nx=lerp(260,260,k),ny=lerp(by+120,by-200,easeOut(k));
 keyAt(lerp(360,420,k),by+330,0.15,1.0,false);// второй ключ — из-под тетради
 ctx.save();ctx.translate(0,lerp(0,-240,easeOut(k)));rr(210,by+40,260,360,4);F('#E8E0C8',4);for(let i=0;i<6;i++)S([[230,by+90+i*50],[450,by+90+i*50]],2,'rgba(80,110,170,0.35)');ctx.restore();
 if(lt>0.9){ctx.save();ctx.globalAlpha=clamp((lt-0.9)/0.2,0,1);ctx.lineWidth=8;ctx.strokeStyle='#F23B2E';ctx.beginPath();ctx.arc(420,by+330,150,0,Math.PI*2);ctx.stroke();ctx.restore();}
 ctx.fillStyle='rgba(10,15,40,0.22)';ctx.fillRect(0,0,W,H);ctx.restore();}
// ---------- 11a. воспоминание: ключ в ладони, летний свет
function KEYMEM(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/2.3)),540,960);bgTable('tbl3','#8A6A3A');ctx.fillStyle='rgba(255,210,120,0.22)';ctx.fillRect(0,0,W,H);
 for(let i=0;i<18;i++){const y=(rnd(i+3)*1900+t*20)%1920,x=rnd(i+4)*W+Math.sin(t+i)*20;circ(x,y,3+rnd(i)*3);ctx.fillStyle='rgba(255,245,200,0.6)';ctx.fill();}
 tube([[300,1990],[460,1260]],110,HERO.top);ctx.save();ctx.translate(540,1080);ctx.scale(2.6,2.6);P([[-60,-40],[60,-44],[80,0,70,40],[20,70,-50,60],[-80,20,-60,-40]]);F(HERO.skin,4);ctx.restore();
 keyAt(560,950,-0.35+Math.sin(t*1.5)*0.03,1.7,true);ctx.restore();}
// ---------- 14. окно ночью: силуэт за стеклом
function FINAL(t,lt){ctx.save();cam(lerp(1.5,1.9,ease(lt/2.6)),170,520);bgRoom2();
 ctx.save();rr(48,178,224,484,2);ctx.clip();const a=clamp((lt-0.6)/0.8,0,1);ctx.globalAlpha=a;ctx.fillStyle='#05060C';circ(170,400,46);ctx.fill();P([[90,662],[110,470],[230,470],[250,662]]);ctx.fill();
 ctx.fillStyle='rgba(230,230,240,0.9)';circ(155,396,5);ctx.fill();circ(185,396,5);ctx.fill();ctx.restore();
 ctx.fillStyle='rgba(10,15,40,0.35)';ctx.fillRect(0,0,W,H);ctx.restore();if(lt>1.2)pulse2(t,0.5);}
function END2(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('НОВЕНЬКИЙ · СЕРИЯ 2',540,1220);ctx.restore();}
function title2(t){if(t>2.6)return;const k=easeOut(clamp((t-0.1)/0.3,0,1))*clamp((2.6-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 124px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('НОВЕНЬКИЙ',540,250);ctx.fillStyle='#fff';ctx.fillText('НОВЕНЬКИЙ',540,250);rr(330,290,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 2',540,356);ctx.restore();}
// ---------- рендер: SC2/SY2 задаются в timeline2.js
render=function(t){RT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 let i=0;for(let k=0;k<SC2.length;k++)if(t>=SC2[k][0])i=k;const lt=t-SC2[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC2[i][1](t,lt);ctx.restore();
 grade2();title2(t);sfxWords(t);if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=SY2[i];drawSubs(t);};
