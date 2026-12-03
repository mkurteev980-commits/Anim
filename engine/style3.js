// ===== СТИЛЬ v3 (проба по референсу): спокойные лица, приглушённое ретро, плотный интерьер =====
// Копия из serialy/novenkiy/ep1/style3.js. Требует chars.js стиля v2 (person/head/hair/tube/mitt, HERO/NEWK/TEACH) и scenes.js «Новенького» (bgClass, faceShot, S2, NSC/NSY).
// Для нового сериала: взять отсюда head/hair/tube/grade2/faceShot/waves/writingHand, а bgClass и вставки (POVL) переписать под свои сцены.
// Подключается последним, поверх chars.js / scenes.js / ep.js. Ничего в них не меняет.
vig=function(){};                                   // без виньетки (правило)
// --- палитра: приглушённое ретро
Object.assign(HERO,{skin:'#F3D5B8',hair:'#8A4A2A',top:'#3E6B4E',inner:'#D6A13C',innerPatC:'rgba(90,50,10,0.16)',straps:'#A8462F',bot:'#3C5078',shoe:'#EDE8DE',iris:'#7A5434'});
Object.assign(NEWK,{skin:'#ECE4DA',hair:'#1D1B21',top:'#33323A',inner:'#46444D',bot:'#3A3940',shoe:'#18171C'});
Object.assign(TEACH,{skin:'#F1D6C2',hair:'#E4E0D9',top:'#8C4A5C',inner:'#3E5070',innerPatC:'rgba(250,240,220,0.85)',skirt:'#3E5070',skirtPatC:'rgba(250,240,220,0.85)',shoe:'#4A2E22'});
// --- обводка тоньше и ровнее
tube=function(pts,w,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';P(pts,false);ctx.lineWidth=w+9;ctx.strokeStyle=OL2;ctx.stroke();P(pts,false);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
 P(pts,false);ctx.lineWidth=w*0.32;ctx.strokeStyle='rgba(0,0,0,0.07)';ctx.stroke();ctx.restore();};
// --- голова: вытянутый овал, глаза-точки, тонкие брови, маленький рот, румянец
head=function(o,t,sk){const tn=o.turn||0,dk=shade(sk,0.78);
 const FACE=()=>P([[-74,-96],[74,-96],[86,26,60,100],[0,128,-60,100],[-86,26,-74,-96]]);
 if(o.hairS==='bun'){circ(0,-170,62);F(o.hair,6);for(let k=0;k<4;k++)S([[-40+k*14,-214+k*4],[30-k*10,-128-k*2]],3,'rgba(120,110,100,0.35)');}
 if(o.hairS==='neat'||o.hairS==='bowl'){P([[-92,-10],[-96,-92],[-58,-150],[0,-160],[58,-150],[96,-92],[92,-10]]);F(o.hair,6);}
 [-1,1].forEach(s=>{const ex=s*82+tn*10;ell(ex,16,17,25);F(sk,5);ell(ex+s*2,18,8,13);ctx.fillStyle='rgba(215,130,115,0.40)';ctx.fill();});
 FACE();F(sk,6);
 if(o.sil){hair(o);return;}
 ctx.save();FACE();ctx.clip();ctx.fillStyle='rgba(130,70,45,0.10)';ell(70+tn*20,24,34,130);ctx.fill();ctx.fillStyle='rgba(90,40,30,0.15)';ell(0,-92,100,26);ctx.fill();ctx.restore();
 if(o.dark)[-1,1].forEach(s=>{const ex=s*28+tn*16;P([[ex-18,36],[ex,44,ex+18,36]],false);ctx.lineWidth=5;ctx.strokeStyle='rgba(105,80,120,0.55)';ctx.stroke();ell(ex,40,16,6);ctx.fillStyle='rgba(105,80,120,0.16)';ctx.fill();});
 if(o.blush||o===HERO)[-1,1].forEach(s=>{ell(s*48+tn*12,54,17,9);ctx.fillStyle='rgba(232,118,104,0.26)';ctx.fill();});
 if(o.freckles)[-1,1].forEach(s=>{[[0,0],[10,-5],[18,4],[6,9],[24,-1]].forEach(([fx,fy])=>{circ(s*(38+fx)+tn*12,48+fy,2.6);ctx.fillStyle='#B8724E';ctx.fill();});});
 // глаза — как в v2: крупные круглые, толстая обводка, цветная радужка, блик
 const lk=o.look||[0,0],lid=Math.max(o.lid||0,o.noBlink?0:blinkK(o._t||0,o.ph||0)),er=o.eyeR||25;
 [-1,1].forEach(s=>{const ex=s*29+tn*16,ey=4;circ(ex,ey,er);F('#FBF8F2',6.5);
  const ix=ex+lk[0]*0.55,iy=ey+lk[1]*0.5;circ(ix,iy,o.small?9:13);ctx.fillStyle=o.iris||'#6A4A30';ctx.fill();circ(ix,iy,o.small?5:7);ctx.fillStyle='#141010';ctx.fill();circ(ix+4,iy-4,3);ctx.fillStyle='#fff';ctx.fill();
  if(lid>0){ctx.save();circ(ex,ey,er);ctx.clip();ctx.fillStyle=sk;ctx.fillRect(ex-er-3,ey-er-3,2*er+6,(2*er+6)*lid);ctx.restore();S([[ex-er+2,ey-er+lid*2*er],[ex+er-2,ey-er+lid*2*er]],5.5,OL2);}
  circ(ex,ey,er);ctx.lineWidth=6.5;ctx.strokeStyle=OL2;ctx.stroke();});
 // брови — тонкие дуги (над крупными глазами)
 const b=o.brow||0;[-1,1].forEach(s=>{const bx=s*29+tn*16;P([[bx-s*17,-32-b*7],[bx,-40-b*3,bx+s*17,-34+b*2]],false);ctx.lineWidth=5;ctx.lineCap='round';ctx.strokeStyle=o.browC||shade(o.hair==='#E4E0D9'?'#8A8070':o.hair,0.8);ctx.stroke();});
 // нос — короткий штрих с тенью
 P([[6+tn*20,30],[14+tn*22,52],[0+tn*20,56]],false);ctx.lineWidth=4;ctx.lineCap='round';ctx.strokeStyle=dk;ctx.stroke();
 const m=o.mouth||'line',mx=tn*16,my=82;
 if(m==='o'){ell(mx,my+2,7,9);F('#7A2E2E',4);}
 else if(m==='smirk'){P([[mx-12,my],[mx+2,my+3,mx+14,my-6]],false);ctx.lineWidth=4.5;ctx.strokeStyle=OL2;ctx.stroke();}
 else if(m==='whisper'){ell(mx+2,my,6,4);F('#7A2E2E',3.5);}
 else if(m==='lips'){P([[mx-14,my],[mx-4,my-5],[mx,my-3],[mx+4,my-5],[mx+14,my],[mx,my+7]]);F('#A4443E',3);}
 else if(m==='sad'){P([[mx-12,my+3],[mx,my-3,mx+12,my+3]],false);ctx.lineWidth=4.5;ctx.strokeStyle=OL2;ctx.stroke();}
 else S([[mx-11,my],[mx+11,my]],4.5,OL2);
 if(o.sweat){P([[90,-40],[100,-14],[90,-4],[80,-14]]);F('#CFE6F6',3.5);}
 hair(o);
 if(o.glasses){[-1,1].forEach(s=>{const ex=s*28+tn*16;circ(ex,4,27);ctx.fillStyle='rgba(205,215,220,0.22)';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#2A2220';ctx.stroke();S([[ex+8,-6],[ex+15,2]],3,'rgba(255,255,255,0.8)');});S([[-4,4],[4,4]],5,'#2A2220');S([[-53,4],[-76,0]],5,'#2A2220');S([[53,4],[76,0]],5,'#2A2220');}
 if(o.earring)[-1,1].forEach(s=>{circ(s*82+tn*10,48,8);ctx.lineWidth=4;ctx.strokeStyle='#D9A632';ctx.stroke();});};
// --- причёски с прядями
hair=function(o){const c=o.hair,d=shade(c,0.72),l='rgba(255,255,255,0.16)';
 if(o.hairS==='bowl'){P([[-94,-4],[-98,-90],[-62,-148],[0,-162],[62,-148],[98,-90],[94,-4],[82,-24],[74,-50],[56,-36],[44,-66],[24,-44],[8,-72],[-10,-46],[-28,-72],[-44,-42],[-62,-66],[-76,-36],[-84,-16]]);F(c,6);
  [[-70,-120,-58,-52],[-40,-145,-30,-60],[-8,-156,-4,-62],[24,-150,22,-56],[56,-132,50,-48],[80,-100,74,-40]].forEach(([a,b2,x2,y2])=>S([[a,b2],[x2,y2]],3.5,d));
  P([[-50,-136],[0,-152,40,-140]],false);ctx.lineWidth=7;ctx.strokeStyle=l;ctx.stroke();}
 else if(o.hairS==='neat'){P([[-94,-8],[-98,-94],[-54,-150],[30,-158],[90,-126],[98,-70],[94,-8],[82,-26],[76,-68],[30,-78],[-22,-72],[-48,-92],[-66,-58],[-82,-26]]);F(c,6);
  for(let k=0;k<5;k++)S([[-30+k*24,-80+k*2],[-10+k*26,-150+k*6]],3,'rgba(255,255,255,0.13)');S([[-22,-72],[-38,-148]],4,'rgba(255,255,255,0.22)');}
 else if(o.hairS==='bun'){P([[-92,20],[-96,-72],[-50,-126],[50,-126],[96,-72],[92,20],[80,6],[76,-56],[0,-86],[-76,-56],[-80,6]]);F(c,6);for(let k=0;k<4;k++){S([[-70+k*10,-96+k*8],[-14,-84]],3,'rgba(120,110,100,0.32)');S([[70-k*10,-96+k*8],[14,-84]],3,'rgba(120,110,100,0.32)');}}};
// --- цвет: мягче и теплее
grade2=function(){g2.clearRect(0,0,W,H);g2.drawImage(ctx.canvas,0,0);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.filter='saturate(0.9) contrast(1.02) brightness(1.02)';ctx.drawImage(GC2,0,0);ctx.filter='none';ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgb(252,243,228)';ctx.fillRect(0,0,W,H);ctx.restore();};
// --- класс: плотный тёплый интерьер (те же места для доски/окна/стола, но всё забито деталями)
bgClass=function(){cache2('cls3',()=>{
 // обои с мелким цветочным узором
 ctx.fillStyle='#EDE0C0';ctx.fillRect(0,0,W,1250);
 for(let y=26;y<1250;y+=64)for(let x=((y/64|0)%2?32:0);x<W;x+=64){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(196,96,70,0.38)';for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ell(0,-6,3.5,6);ctx.fill();}circ(0,0,2.6);ctx.fillStyle='rgba(90,130,90,0.5)';ctx.fill();ctx.restore();}
 for(let x=0;x<W;x+=128){ctx.fillStyle='rgba(150,110,60,0.06)';ctx.fillRect(x,0,3,1250);}
 for(let i=0;i<8;i++){ell(rnd(i+300)*W,240+rnd(i+301)*900,40+rnd(i)*60,24+rnd(i+1)*30);ctx.fillStyle='rgba(130,95,45,0.07)';ctx.fill();}
 S([[640,60],[658,140],[648,200],[676,262]],2.5,'rgba(70,45,20,0.35)');
 // карниз-бордюр
 rr(0,40,W,14,0);F('#C8A878',3);
 // провода по стене, выключатель, розетка
 S([[1010,0],[1010,140],[1080,140]],5,'#F2EDE2');S([[1010,0],[1010,140],[1080,140]],1.5,'rgba(0,0,0,0.25)');rr(990,1120,44,64,6);F('#F4F0E6',4);rr(1004,1132,16,24,3);F('#DCD6C8',2);
 // панель — бутылочно-зелёная краска со сколами
 ctx.fillStyle='#3B6B57';ctx.fillRect(0,1250,W,300);rr(0,1236,W,22,0);F('#E8DAB6',4);
 for(let i=0;i<22;i++){ell(rnd(i+500)*W,1290+rnd(i+501)*230,6+rnd(i)*14,4+rnd(i+2)*7,rnd(i)*3);ctx.fillStyle='rgba(232,222,192,0.55)';ctx.fill();}
 ctx.fillStyle='rgba(0,0,0,0.08)';ctx.fillRect(0,1258,W,12);
 // пол — плитка в шахматку, как в референсе
 for(let r=0;r<9;r++)for(let c=0;c<14;c++){const x=c*84-((r%2)*0),y=1550+r*42;ctx.fillStyle=(r+c)%2?'#C9A57A':'#8E6440';ctx.fillRect(x,y,84,42);}
 for(let r=0;r<10;r++)S([[0,1550+r*42],[W,1550+r*42]],2,'rgba(50,30,15,0.35)');for(let c=0;c<14;c++)S([[c*84,1550],[c*84,1920]],2,'rgba(50,30,15,0.35)');
 rr(0,1540,W,22,0);F('#5A3822',4);
 // окно слева
 rr(-30,190,330,860,4);F('#F4F0E6',7);ctx.save();rr(-10,214,286,812,2);ctx.clip();const sg=ctx.createLinearGradient(0,214,0,1026);sg.addColorStop(0,'#A9BFD2');sg.addColorStop(1,'#E2DED2');ctx.fillStyle=sg;ctx.fillRect(-10,214,286,812);
  ctx.fillStyle='#BFB6A6';ctx.fillRect(-10,720,286,306);for(let r=0;r<4;r++)for(let k=0;k<4;k++){rr(6+k*68,744+r*66,34,42,2);ctx.fillStyle=(r*3+k)%5===1?'#F2D27A':'#8E9AA6';ctx.fill();}
  ctx.fillStyle='#A39888';P([[-10,720],[120,680],[276,700],[276,720]]);ctx.fill();
  S([[180,1026],[172,700],[196,420],[188,214]],22,'#EAE4D6');S([[180,1026],[172,700],[196,420],[188,214]],2,'#3A3430');for(let k=0;k<8;k++)S([[184,900-k*80],[184+((k%2)?62:-62),860-k*80]],6,'#4E3A2A');
  for(let k=0;k<34;k++){ell(110+rnd(k+80)*170,280+rnd(k+81)*620,13,7,rnd(k)*3);ctx.fillStyle=['#D9A23A','#C9702E','#E8C25A'][k%3];ctx.fill();}
 ctx.restore();S([[133,214],[133,1026]],14,'#F4F0E6');S([[-10,560],[276,560]],14,'#F4F0E6');S([[133,214],[133,1026]],2.5,OL2);rr(150,240,40,26,4);F('#C8C0B0',3);// форточка-шпингалет
 // шторы в горошек
 const cur=(pts)=>{P(pts);F('#C9533E',5);ctx.save();P(pts);ctx.clip();for(let y=140;y<1090;y+=38)for(let x=-60;x<360;x+=38){circ(x+((y/38|0)%2?19:0),y,6);ctx.fillStyle='rgba(250,238,215,0.85)';ctx.fill();}ctx.restore();};
 cur([[-40,150],[64,150],[44,600,96,1080],[-40,1080]]);cur([[248,150],[332,150],[332,1080],[236,1080],[298,600,248,150]]);
 for(let k=0;k<3;k++){S([[-6+k*22,170],[4+k*22,1060]],4,'rgba(0,0,0,0.16)');S([[268+k*20,170],[278+k*20,1060]],4,'rgba(0,0,0,0.16)');}
 rr(-40,140,380,18,6);F('#6E4628',4);[0,60,120,180,240,300].forEach(x=>{circ(x,149,7);F('#C8A060',2);});
 // подоконник: три горшка, банка, лейка
 rr(-40,1040,380,30,4);F('#F4F0E6',5);
 [[30,'#B8533A'],[120,'#D9A23A'],[210,'#4E7AA0']].forEach(([x,c],i)=>{P([[x-30,1040],[x+30,1040],[x+24,986],[x-24,986]]);F(c,4);rr(x-34,980,68,12,3);F(shade(c,0.85),3);
  for(let k=0;k<6;k++){ell(x+Math.cos(k*1.1+i)*28,950+Math.sin(k*1.9)*20,16,9,k);F(i===1?'#5E8A4A':'#3E7048',3);}if(i!==1)[[x-10,930],[x+12,925]].forEach(([fx,fy])=>{circ(fx,fy,9);F(i?'#F2EEE6':'#E2503E',2.5);});});
 rr(270,996,44,46,8);ctx.fillStyle='rgba(220,235,225,0.6)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL2;ctx.stroke();
 // батарея
 rr(10,1110,280,150,10);F('#E8E2D2',5);for(let k=0;k<9;k++){rr(22+k*30,1120,22,130,8);F('#F2EEE4',2.5);}S([[290,1180],[340,1180],[340,1260]],8,'#D8D2C2');
 // транспарант, портреты
 rr(360,170,690,74,6);F('#A63C30',5);ctx.font='900 44px Montserrat';ctx.fillStyle='#F4EAD0';ctx.textAlign='center';ctx.fillText('УЧЕНЬЕ — СВЕТ!',705,224);
 [[440,330],[860,330]].forEach(([x,y])=>{rr(x-60,y-74,120,148,4);F('#A8824A',5);rr(x-46,y-60,92,120,2);ctx.fillStyle='#E6DAC0';ctx.fill();circ(x,y-16,24);ctx.fillStyle='#6A5A4A';ctx.fill();P([[x-38,y+58],[x-32,y+18],[x+32,y+18],[x+38,y+58]]);ctx.fill();});
 // плакат-алфавит между портретами
 rr(560,270,180,124,4);F('#F4EEDC',4);ctx.font='800 26px Montserrat';ctx.fillStyle='#A63C30';ctx.fillText('А Б В Г',650,316);ctx.fillStyle='#3E5070';ctx.fillText('Д Е Ё Ж',650,350);ctx.fillStyle='#3E6B57';ctx.fillText('З И Й К',650,384);
 // доска
 rr(350,430,700,460,8);F('#6E4628',7);rr(376,454,648,412,4);ctx.fillStyle='#2A4A3E';ctx.fill();
 for(let i=0;i<16;i++){ell(420+rnd(i+40)*560,500+rnd(i+41)*320,60,13,0.2);ctx.fillStyle='rgba(255,255,255,0.055)';ctx.fill();}
 ctx.font='700 54px Caveat';ctx.fillStyle='rgba(245,245,235,0.92)';ctx.textAlign='center';ctx.fillText('Двенадцатое октября',700,530);ctx.fillText('Классная работа',700,592);ctx.textAlign='left';ctx.font='700 44px Caveat';ctx.fillText('Упр. 41, стр. 72',420,690);ctx.fillText('7 × 8 = 56',760,780);ctx.fillText('Дежурный: —',420,840);
 rr(376,866,648,22,4);F('#5E3C24',3);rr(470,852,70,18,4);F('#F2EEE6',2.5);rr(860,852,96,20,6);F('#C8A060',2.5);
 // шкаф справа: стеклянные дверцы, банки, книги, глобус наверху
 rr(1060,380,60,860,4);F('#7A4E2E',6);for(let r=0;r<4;r++){rr(1066,400+r*200,48,180,3);ctx.fillStyle='rgba(200,220,225,0.35)';ctx.fill();
  [['#C9533E',0],['#D9A23A',16],['#3E5070',32]].forEach(([c,dx])=>{rr(1070+dx,520+r*200-((dx/16)%2)*20,12,60+((dx/16)%2)*20,2);F(c,2);});}
 circ(1090,330,46);F('#5E8FB4',5);P([[1072,306],[1100,300],[1112,330],[1090,350]]);F('#8AAA5E',2.5);S([[1090,376],[1090,384]],8,'#7A4E2E');
 // вешалка с куртками и шарфом
 rr(1040,940,30,12,4);F('#5A3420',3);
 // учительский стол: глобус, книги, чайник-кружка, журнал
 rr(-20,1300,560,40,6);F('#8A5530',5);rr(0,1340,520,230,4);F('#6E4224',5);rr(30,1370,200,170,4);F('#7E4C2A',3);circ(130,1455,10);F('#D9A93A',2.5);
 circ(420,1170,90);F('#5E8FB4',5);P([[380,1120],[430,1110],[460,1160],[420,1200],[380,1180]]);F('#8AAA5E',2.5);P([[400,1220],[440,1230],[430,1250]]);F('#8AAA5E',2.5);S([[420,1260],[420,1300]],10,'#8A5530');ell(420,1300,60,12);F('#5A3420',3);
 [['#A63C30',0],['#3E5070',1],['#D9A23A',2]].forEach(([c,i])=>{rr(60+i*6,1268-i*30,170-i*20,30,4);F(c,3.5);});
 rr(270,1250,46,50,8);F('#F2EEE6',4);P([[316,1262],[338,1272,316,1288]],false);ctx.lineWidth=6;ctx.strokeStyle=OL2;ctx.stroke();circ(293,1272,8);ctx.fillStyle='#C9533E';ctx.fill();
 // мягкий луч из окна (запечён)
 ctx.save();ctx.fillStyle='rgba(255,236,190,0.10)';P([[0,240],[280,240],[1000,1560],[300,1560]]);ctx.fill();ctx.restore();
 });};
// --- крупный план = голова и плечи на резком фоне класса (как в референсе), без размытия
faceShot=function(who,o,fx,fy,z0,z1,dur,bgTint,bgKey){return (t,lt)=>{ctx.save();const z=lerp(z0,z1,ease(lt/dur))*0.8;cam(Math.max(1.6,z),fx,fy+50);
 if(bgKey&&bgKey!=='cls')blurB(bgKey);else{bgClass();winFx(t);}
 if(bgTint){ctx.fillStyle=bgTint;ctx.fillRect(0,0,W,H);}
 person(540,1960,1100,P_(who,o),t);desk(-60,1700,1200);ctx.restore();};};
// ===== движение как в референсе: руки от первого лица, вставки, чаще склейки =====
// звуковые волны «((» у источника
function waves(x,y,t0,t,s){const d=t-t0;if(d<0||d>0.9)return;for(let k=0;k<3;k++){const r=(18+k*16+d*40)*(s||1),a=Math.max(0,0.85-d*0.9-k*0.18);ctx.save();ctx.globalAlpha=a;[-1,1].forEach(sd=>{ctx.beginPath();ctx.arc(x,y,r,sd>0?-0.6:Math.PI-0.6,sd>0?0.6:Math.PI+0.6);ctx.lineWidth=5;ctx.strokeStyle='#F4EEDC';ctx.stroke();});ctx.restore();}}
// рука с ручкой, пишет: возвращает кончик ручки
function writingHand(x,y,t,col,sk){const wx=x+Math.sin(t*9)*16+((t*40)%60),wy=y+Math.sin(t*14)*6;
 tube([[x-60,1990],[wx-20,wy+170]],74,col);ctx.save();ctx.translate(wx,wy);ctx.rotate(-0.5);rr(-7,-150,14,150,6);F('#3E5070',4);P([[-7,0],[7,0],[0,18]]);F('#E8D8B0',3);ctx.restore();mitt(wx-6,wy+40,-0.3,1.15,sk);return [wx-8,wy+14];}
// вставка от первого лица: ты пишешь, сбоку новенький не сводит глаз
function POVL(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/1.6)),540,1000);bgClass();winFx(t);
 person(850,2330,1750,P_(NEWK,{sit:true,turn:-0.55,look:[-20,6],lid:0.42,noBlink:true,mouth:'line'}),t);
 // столешница в перспективе
 P([[-60,1180],[1140,1180],[1240,1920],[-160,1920]]);F('#B5864E',6);for(let i=0;i<9;i++)S([[-60,1230+i*80],[1180,1236+i*82]],2.5,'rgba(90,50,15,0.22)');
 // твоя тетрадь
 ctx.save();ctx.translate(400,1500);ctx.rotate(-0.08);rr(-300,-240,600,420,8);F('#F4EEDC',5);S([[0,-240],[0,180]],3,'rgba(0,0,0,0.18)');for(let i=0;i<11;i++){S([[-280,-200+i*36],[-20,-200+i*36]],2,'rgba(80,110,170,0.35)');S([[20,-200+i*36],[280,-200+i*36]],2,'rgba(80,110,170,0.35)');}
  ctx.font='700 38px Caveat';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';ctx.fillText('Упр. 41',-250,-150);ctx.fillText('Мама мыла',-250,-80);const n=Math.floor(clamp(lt/1.4,0,1)*10);ctx.fillText('раму…'.slice(0,n),-250,-10);ctx.restore();
 // руки: левая придерживает тетрадь, правая пишет — и замирает
 tube([[60,1990],[150,1620]],74,HERO.top);mitt(160,1590,0.3,1.15,HERO.skin);
 const tt=lt<1.1?t:t-(lt-1.1);writingHand(470,1440,tt,HERO.top,HERO.skin);
 ctx.restore();}
// ШЛЁП: волны над упавшей тетрадью
const _S2=S2;function S2b(t,lt){_S2(t,lt);waves(790,640,0.62,lt,1.4);}
// вставить POV после «Ни с кем не говорит.» (старое время ≈4.65) и подменить S2
(function(){for(const e of NSC)if(e[1]===_S2)e[1]=S2b;let i=NSC.findIndex(e=>e[0]>4.65);NSC.splice(i,0,[4.65,POVL]);NSY.splice(i,0,1700);})();
