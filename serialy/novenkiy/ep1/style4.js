// ===== СТИЛЬ v4: поверх style3 — резкий фон x2, мягкие тени и свет, объём одежды, больше деталей =====
// Подключается после style3.js.
// --- фон в двойном разрешении: на крупных планах остаётся резким
function cacheHi(key,fn){if(!BGC[key]){const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const pc=ctx;ctx=cv.getContext('2d');ctx.scale(2,2);fn();ctx=pc;BGC[key]=cv;}ctx.drawImage(BGC[key],0,0,W,H);}
function shd(on,b,ox,oy,a){if(on){ctx.shadowColor=`rgba(55,28,10,${a||0.32})`;ctx.shadowBlur=b||22;ctx.shadowOffsetX=ox===undefined?10:ox;ctx.shadowOffsetY=oy===undefined?12:oy;}else{ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;}}
// --- руки/ноги: объём (блик слева, тень справа)
tube=function(pts,w,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';P(pts,false);ctx.lineWidth=w+9;ctx.strokeStyle=OL2;ctx.stroke();P(pts,false);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
 ctx.save();ctx.translate(w*0.2,0);P(pts,false);ctx.lineWidth=w*0.36;ctx.strokeStyle='rgba(40,15,5,0.13)';ctx.stroke();ctx.restore();
 ctx.save();ctx.translate(-w*0.24,-2);P(pts,false);ctx.lineWidth=w*0.16;ctx.strokeStyle='rgba(255,250,235,0.16)';ctx.stroke();ctx.restore();
 // складка на сгибе
 if(pts.length>1&&pts[1].length>=4){const [mx,my]=[pts[1][0],pts[1][1]];S([[mx-w*0.22,my-6],[mx+w*0.05,my+4],[mx+w*0.25,my-2]],3,'rgba(30,10,5,0.28)');}
 ctx.restore();};
// --- персонаж: та же фигура, но с объёмом, воротником, манжетами, стрелками, шнурками
const _person=person;
person=function(x,y,h,o,t){_person(x,y,h,o,t);const k=h/1000;ctx.save();ctx.translate(x,y);ctx.scale(k,k);
 const WK=o.walk;const bob=WK!==undefined?-Math.abs(Math.sin(WK))*14:Math.sin(t*2.4+(o.ph||0))*3;ctx.translate(0,bob);
 // свет из окна слева на торсе (мягкий градиент поверх)
 const torso=()=>P([[-150,-760],[-140,-812,-90,-818],[90,-818],[140,-812,150,-760],[118,-480],[-118,-480]]);
 ctx.save();torso();ctx.clip();const g=ctx.createLinearGradient(-150,0,150,0);g.addColorStop(0,'rgba(255,245,220,0.16)');g.addColorStop(0.45,'rgba(255,245,220,0)');g.addColorStop(1,'rgba(30,10,0,0.10)');ctx.fillStyle=g;ctx.fillRect(-160,-830,320,360);
  // складки ткани
  S([[-110,-700],[-86,-640],[-96,-560]],3.5,'rgba(30,10,5,0.22)');S([[104,-690],[88,-620]],3.5,'rgba(30,10,5,0.22)');S([[-40,-500],[0,-490],[40,-500]],3,'rgba(30,10,5,0.2)');
  if(!o.sit)ctx.fillRect(-120,-492,240,0);ctx.restore();
 // воротник рубашки у героя
 if(o===HERO||o.straps){P([[-40,-822],[0,-790],[-6,-826]]);F('#F4F0E6',4);P([[40,-822],[0,-790],[6,-826]]);F('#F4F0E6',4);}
 // тень от головы на шее/груди
 ell(0,-822,44,12);ctx.fillStyle='rgba(30,10,5,0.16)';ctx.fill();
 // ремень/нижний край
 if(!o.sit&&!o.skirt){rr(-118,-494,236,18,5);F(shade(o.bot,0.7),3.5);rr(-14,-496,28,22,4);F('#C8A040',3);}
 // стрелки на брюках и шнурки
 if(!o.sit&&!o.skirt&&WK===undefined){S([[-38,-470],[-40,-60]],3,'rgba(255,255,255,0.10)');S([[38,-470],[40,-60]],3,'rgba(255,255,255,0.10)');
  [[-44,-6],[44,-6]].forEach(([sx,sy])=>{S([[sx-14,sy-30],[sx+10,sy-38]],3,'rgba(255,255,255,0.5)');S([[sx-12,sy-22],[sx+12,sy-30]],3,'rgba(255,255,255,0.5)');});}
 ctx.restore();};
// --- блик на волосах и тень под причёской
const _hair=hair;hair=function(o){_hair(o);if(o.hairS==='bowl'||o.hairS==='neat'){P([[-60,-128],[-10,-150,40,-140]],false);ctx.lineWidth=10;ctx.strokeStyle='rgba(255,255,255,0.13)';ctx.stroke();}};
// --- класс v4
bgClass=function(){cacheHi('cls4',()=>{
 // потолок и бордюр
 ctx.fillStyle='#E9DDBE';ctx.fillRect(0,0,W,60);rr(0,52,W,12,0);F('#C2A06E',3);
 // обои: двухтонный цветочный узор + тонкие полосы
 ctx.fillStyle='#EEE1C1';ctx.fillRect(0,62,W,1190);
 for(let x=0;x<W;x+=96){ctx.fillStyle='rgba(185,140,80,0.07)';ctx.fillRect(x,62,30,1190);}
 for(let y=96;y<1250;y+=72)for(let x=((y/72|0)%2?48:0);x<W;x+=96){ctx.save();ctx.translate(x,y);
  ctx.fillStyle='rgba(190,92,66,0.40)';for(let k=0;k<5;k++){ctx.rotate(Math.PI*2/5);ell(0,-7,4,7);ctx.fill();}circ(0,0,3);ctx.fillStyle='rgba(230,180,70,0.8)';ctx.fill();
  ctx.fillStyle='rgba(84,128,88,0.45)';ell(-12,10,7,3,0.6);ctx.fill();ell(12,10,7,3,-0.6);ctx.fill();ctx.restore();}
 for(let i=0;i<9;i++){ell(rnd(i+300)*W,260+rnd(i+301)*900,40+rnd(i)*60,24+rnd(i+1)*30);ctx.fillStyle='rgba(130,95,45,0.06)';ctx.fill();}
 S([[640,70],[658,140],[648,200],[676,262]],2.5,'rgba(70,45,20,0.35)');S([[30,900],[48,960],[40,1010]],2,'rgba(70,45,20,0.3)');
 // пятно света из окна на стене
 ctx.fillStyle='rgba(255,240,200,0.16)';P([[300,300],[560,340],[620,1240],[330,1240]]);ctx.fill();
 // провода, выключатель, розетка
 S([[1010,62],[1010,140],[1080,140]],5,'#F2EDE2');rr(990,1120,44,64,6);F('#F4F0E6',3.5);rr(1004,1132,16,24,3);F('#DCD6C8',2);rr(940,1180,40,40,6);F('#F4F0E6',3);circ(952,1200,4);ctx.fillStyle=OL2;ctx.fill();circ(968,1200,4);ctx.fill();
 // панель
 ctx.fillStyle='#3B6B57';ctx.fillRect(0,1250,W,300);const pg=ctx.createLinearGradient(0,1250,0,1550);pg.addColorStop(0,'rgba(0,0,0,0.10)');pg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=pg;ctx.fillRect(0,1250,W,300);
 rr(0,1236,W,22,0);F('#E8DAB6',4);for(let i=0;i<24;i++){ell(rnd(i+500)*W,1290+rnd(i+501)*230,6+rnd(i)*14,4+rnd(i+2)*7,rnd(i)*3);ctx.fillStyle='rgba(232,222,192,0.55)';ctx.fill();}
 // огнетушитель
 shd(1,14,6,8);rr(600,1300,46,120,16);F('#C8402E',4);shd(0);rr(606,1290,34,16,5);F('#2A2420',3);S([[640,1296],[668,1320],[662,1380]],6,'#2A2420');rr(604,1340,38,30,4);F('#F4EEDC',2);
 // пол: плитка в шахматку с бликом
 for(let r=0;r<9;r++)for(let c=0;c<14;c++){ctx.fillStyle=(r+c)%2?'#CBA77C':'#8E6440';ctx.fillRect(c*84,1550+r*42,84,42);}
 for(let r=0;r<10;r++)S([[0,1550+r*42],[W,1550+r*42]],2,'rgba(50,30,15,0.35)');for(let c=0;c<14;c++)S([[c*84,1550],[c*84,1920]],2,'rgba(50,30,15,0.35)');
 ctx.fillStyle='rgba(255,240,200,0.14)';P([[260,1560],[700,1560],[1080,1920],[480,1920]]);ctx.fill();
 rr(0,1540,W,22,0);F('#5A3822',4);
 // окно
 shd(1,26,12,14);rr(-30,190,330,860,4);F('#F4F0E6',7);shd(0);ctx.save();rr(-10,214,286,812,2);ctx.clip();const sg=ctx.createLinearGradient(0,214,0,1026);sg.addColorStop(0,'#A9BFD2');sg.addColorStop(1,'#E8E2D2');ctx.fillStyle=sg;ctx.fillRect(-10,214,286,812);
  ctx.fillStyle='rgba(255,255,255,0.6)';ell(60,320,70,20);ctx.fill();ell(220,380,50,14);ctx.fill();
  ctx.fillStyle='#BFB6A6';ctx.fillRect(-10,720,286,306);for(let r=0;r<4;r++)for(let k=0;k<4;k++){rr(6+k*68,744+r*66,34,42,2);ctx.fillStyle=(r*3+k)%5===1?'#F2D27A':'#8E9AA6';ctx.fill();S([[23+k*68,744+r*66],[23+k*68,786+r*66]],2,'rgba(255,255,255,0.4)');}
  ctx.fillStyle='#A39888';P([[-10,720],[120,680],[276,700],[276,720]]);ctx.fill();rr(40,650,16,40,2);F('#8A7E70',2);
  S([[180,1026],[172,700],[196,420],[188,214]],22,'#EAE4D6');for(let k=0;k<10;k++)S([[176,1000-k*70],[176,986-k*70]],8,'#3A3430');for(let k=0;k<8;k++)S([[184,900-k*80],[184+((k%2)?62:-62),860-k*80]],6,'#4E3A2A');
  for(let k=0;k<40;k++){ell(110+rnd(k+80)*170,280+rnd(k+81)*620,13,7,rnd(k)*3);ctx.fillStyle=['#D9A23A','#C9702E','#E8C25A'][k%3];ctx.fill();}
 ctx.restore();S([[133,214],[133,1026]],14,'#F4F0E6');S([[-10,560],[276,560]],14,'#F4F0E6');S([[133,214],[133,1026]],2.5,OL2);S([[-10,560],[276,560]],2.5,OL2);rr(150,240,40,26,4);F('#C8C0B0',3);
 // шторы в горошек со складками
 const cur=(pts,x0)=>{shd(1,18,8,8,0.25);P(pts);F('#C9533E',5);shd(0);ctx.save();P(pts);ctx.clip();for(let y=140;y<1090;y+=38)for(let x=-60;x<360;x+=38){circ(x+((y/38|0)%2?19:0),y,6);ctx.fillStyle='rgba(250,238,215,0.85)';ctx.fill();}
  for(let k=0;k<4;k++){const g2_=ctx.createLinearGradient(x0+k*26,0,x0+k*26+26,0);g2_.addColorStop(0,'rgba(0,0,0,0.12)');g2_.addColorStop(0.5,'rgba(255,255,255,0.08)');g2_.addColorStop(1,'rgba(0,0,0,0.12)');ctx.fillStyle=g2_;ctx.fillRect(x0+k*26,140,26,960);}ctx.restore();};
 cur([[-40,150],[64,150],[44,600,96,1080],[-40,1080]],-40);cur([[248,150],[332,150],[332,1080],[236,1080],[298,600,248,150]],236);
 rr(-40,140,380,18,6);F('#6E4628',4);[0,60,120,180,240,300].forEach(x=>{circ(x,149,7);F('#C8A060',2);});
 // подоконник
 shd(1,10,4,6);rr(-40,1040,380,30,4);F('#F4F0E6',5);shd(0);
 [[30,'#B8533A'],[120,'#D9A23A'],[210,'#4E7AA0']].forEach(([x,c],i)=>{shd(1,8,4,4,0.25);P([[x-30,1040],[x+30,1040],[x+24,986],[x-24,986]]);F(c,4);shd(0);rr(x-34,980,68,12,3);F(shade(c,0.85),3);
  for(let k=0;k<7;k++){ell(x+Math.cos(k*1.1+i)*30,950+Math.sin(k*1.9)*22,16,9,k);F(i===1?'#5E8A4A':'#3E7048',3);}if(i!==1)[[x-10,930],[x+12,925],[x+2,914]].forEach(([fx,fy])=>{circ(fx,fy,9);F(i?'#F2EEE6':'#E2503E',2.5);});});
 rr(270,996,44,46,8);ctx.fillStyle='rgba(220,235,225,0.6)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL2;ctx.stroke();S([[282,1000],[282,1036]],3,'rgba(255,255,255,0.7)');
 // батарея с трубами
 shd(1,14,6,8,0.25);rr(10,1110,280,150,10);F('#E8E2D2',5);shd(0);for(let k=0;k<9;k++){rr(22+k*30,1120,22,130,8);F('#F2EEE4',2.5);S([[28+k*30,1126],[28+k*30,1240]],3,'rgba(255,255,255,0.7)');}S([[290,1180],[340,1180],[340,1260]],8,'#D8D2C2');S([[-10,1250],[10,1250]],8,'#D8D2C2');
 // лампы на шнурах
 [[310,'#3E6B57'],[830,'#3E6B57']].forEach(([lx,c])=>{S([[lx,0],[lx,92]],3,'#2A2220');P([[lx-46,132],[lx-30,96],[lx+30,96],[lx+46,132]]);F(c,4);ell(lx,132,46,8);F('#F2E6B8',3);ctx.fillStyle='rgba(255,240,190,0.18)';P([[lx-46,136],[lx+46,136],[lx+90,210],[lx-90,210]]);ctx.fill();});
 // транспарант, портреты, алфавит — с тенями
 shd(1,16,8,10);rr(360,170,690,74,6);F('#A63C30',5);shd(0);ctx.font='900 44px Montserrat';ctx.fillStyle='#F4EAD0';ctx.textAlign='center';ctx.fillText('УЧЕНЬЕ — СВЕТ!',705,224);
 [[440,330],[860,330]].forEach(([x,y])=>{shd(1,16,8,10);rr(x-60,y-74,120,148,4);F('#A8824A',5);shd(0);rr(x-46,y-60,92,120,2);ctx.fillStyle='#E6DAC0';ctx.fill();circ(x,y-16,24);ctx.fillStyle='#6A5A4A';ctx.fill();P([[x-38,y+58],[x-32,y+18],[x+32,y+18],[x+38,y+58]]);ctx.fill();S([[x-40,y-56],[x-20,y-56]],3,'rgba(255,255,255,0.5)');});
 shd(1,12,6,8);rr(560,270,180,124,4);F('#F4EEDC',4);shd(0);ctx.font='800 26px Montserrat';ctx.fillStyle='#A63C30';ctx.fillText('А Б В Г',650,316);ctx.fillStyle='#3E5070';ctx.fillText('Д Е Ё Ж',650,350);ctx.fillStyle='#3E6B57';ctx.fillText('З И Й К',650,384);
 // доска
 shd(1,26,12,16);rr(350,430,700,460,8);F('#6E4628',7);shd(0);rr(376,454,648,412,4);ctx.fillStyle='#2A4A3E';ctx.fill();
 for(let i=0;i<18;i++){ell(420+rnd(i+40)*560,500+rnd(i+41)*320,60,13,0.2);ctx.fillStyle='rgba(255,255,255,0.055)';ctx.fill();}
 ctx.font='700 54px Caveat';ctx.fillStyle='rgba(245,245,235,0.92)';ctx.textAlign='center';ctx.fillText('Двенадцатое октября',700,530);ctx.fillText('Классная работа',700,592);ctx.textAlign='left';ctx.font='700 44px Caveat';ctx.fillText('Упр. 41, стр. 72',420,690);ctx.fillText('7 × 8 = 56',760,780);ctx.fillText('Дежурный: —',420,840);
 rr(376,866,648,22,4);F('#5E3C24',3);rr(470,852,70,18,4);F('#F2EEE6',2.5);rr(560,856,30,12,4);F('#F2EEE6',2);rr(860,848,96,24,6);F('#C8A060',2.5);for(let k=0;k<4;k++)S([[866+k*22,852],[866+k*22,868]],2,'rgba(0,0,0,0.25)');
 // указка у доски и свёрнутая карта
 S([[1036,880],[980,1240]],9,'#B07A3E');S([[1036,880],[1030,904]],9,'#E8E2D2');shd(1,12,6,8,0.25);rr(318,440,26,440,12);F('#E8DAB0',4);shd(0);S([[331,450],[331,870]],3,'rgba(0,0,0,0.15)');
 // шкаф
 shd(1,22,10,12);rr(1060,380,60,860,4);F('#7A4E2E',6);shd(0);for(let r=0;r<4;r++){rr(1066,400+r*200,48,180,3);ctx.fillStyle='rgba(200,220,225,0.35)';ctx.fill();
  [['#C9533E',0],['#D9A23A',16],['#3E5070',32]].forEach(([c,dx])=>{rr(1070+dx,520+r*200-((dx/16)%2)*20,12,60+((dx/16)%2)*20,2);F(c,2);});}
 circ(1090,330,46);F('#5E8FB4',5);P([[1072,306],[1100,300],[1112,330],[1090,350]]);F('#8AAA5E',2.5);S([[1090,376],[1090,384]],8,'#7A4E2E');
 // ведро со шваброй в углу
 shd(1,12,6,8,0.3);P([[940,1560],[1020,1560],[1010,1480],[950,1480]]);F('#8A9AA6',4);shd(0);S([[946,1480],[980,1450],[1014,1480]],3,OL2);S([[1000,1500],[1060,1100]],8,'#B07A3E');
 // учительский стол
 shd(1,24,10,14);rr(-20,1300,560,40,6);F('#8A5530',5);rr(0,1340,520,230,4);F('#6E4224',5);shd(0);rr(30,1370,200,170,4);F('#7E4C2A',3);circ(130,1455,10);F('#D9A93A',2.5);rr(250,1370,240,80,4);F('#7E4C2A',3);circ(370,1410,8);F('#D9A93A',2.5);
 S([[-20,1342],[540,1342]],6,'rgba(0,0,0,0.25)');
 shd(1,16,8,10);circ(420,1170,90);F('#5E8FB4',5);shd(0);P([[380,1120],[430,1110],[460,1160],[420,1200],[380,1180]]);F('#8AAA5E',2.5);P([[400,1220],[440,1230],[430,1250]]);F('#8AAA5E',2.5);ctx.save();circ(420,1170,90);ctx.clip();ctx.fillStyle='rgba(0,0,0,0.12)';ell(470,1190,70,100);ctx.fill();ctx.fillStyle='rgba(255,255,255,0.18)';ell(380,1130,30,20);ctx.fill();ctx.restore();S([[420,1260],[420,1300]],10,'#8A5530');ell(420,1300,60,12);F('#5A3420',3);
 [['#A63C30',0],['#3E5070',1],['#D9A23A',2]].forEach(([c,i])=>{shd(1,6,3,4,0.25);rr(60+i*6,1268-i*30,170-i*20,30,4);F(c,3.5);shd(0);S([[70+i*6,1276-i*30],[200-i*14,1276-i*30]],2,'rgba(255,255,255,0.4)');});
 rr(270,1250,46,50,8);F('#F2EEE6',4);P([[316,1262],[338,1272,316,1288]],false);ctx.lineWidth=6;ctx.strokeStyle=OL2;ctx.stroke();circ(293,1272,8);ctx.fillStyle='#C9533E';ctx.fill();
 // кактус, чернильница, яблоко
 rr(222,1262,36,38,6);F('#B8533A',3.5);rr(230,1214,20,52,10);F('#5E8A4A',3.5);rr(214,1230,14,24,7);F('#5E8A4A',3);circ(240,1212,5);ctx.fillStyle='#E8708A';ctx.fill();
 rr(30,1280,26,22,5);F('#2A3050',3);circ(504,1286,14);F('#C9402E',3.5);S([[504,1272],[508,1262]],3,'#4E3A2A');ell(512,1266,7,4,0.5);F('#5E8A4A',2);
 });};
