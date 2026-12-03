// ===== ФОНЫ v5 для серии 2: плотнее, детальнее, с тенями (подключать после scenes2.js) =====
// Копия из serialy/novenkiy/ep2/bg5.js: grainWood (древесина), комната ночью со шкафом, стол с ящиком, дверь домика, стол с клеёнкой, лес со слоями. Требует cacheHi/shd из style4.js.
function grainWood(x,y,w,h,base,n,seed){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle=base;ctx.fillRect(x,y,w,h);
 for(let i=0;i<n;i++){const yy=y+rnd(seed+i)*h,a=0.10+rnd(seed+i+50)*0.12;P([[x,yy],[x+w*0.3,yy+(rnd(seed+i+7)-0.5)*14,x+w*0.6,yy+(rnd(seed+i+9)-0.5)*14],[x+w,yy+(rnd(seed+i+3)-0.5)*10]],false);ctx.lineWidth=1.5+rnd(i)*2;ctx.strokeStyle=`rgba(40,20,5,${a})`;ctx.stroke();}
 for(let i=0;i<Math.max(1,n/12|0);i++){ell(x+rnd(seed+i+90)*w,y+rnd(seed+i+91)*h,10,5);ctx.fillStyle='rgba(50,25,8,0.25)';ctx.fill();}ctx.restore();}
// ---------- комната ночью
bgRoom2=function(){cacheHi('room5',()=>{
 // обои: полосы + ромбики
 ctx.fillStyle='#2E3A5A';ctx.fillRect(0,0,W,1350);for(let x=0;x<W;x+=60){ctx.fillStyle='rgba(255,255,255,0.035)';ctx.fillRect(x,0,22,1350);}
 for(let y=40;y<1350;y+=80)for(let x=((y/80|0)%2?30:0);x<W;x+=60){ctx.save();ctx.translate(x+11,y);ctx.rotate(Math.PI/4);ctx.fillStyle='rgba(170,185,220,0.16)';ctx.fillRect(-5,-5,10,10);ctx.restore();}
 for(let i=0;i<6;i++){ell(rnd(i+70)*W,300+rnd(i+71)*900,60,30);ctx.fillStyle='rgba(0,0,0,0.06)';ctx.fill();}
 // потолочный плафон и шнур
 S([[620,0],[620,60]],3,'#141018');P([[560,100],[580,60],[660,60],[680,100]]);F('#E8DCC0',3.5);ell(620,100,60,10);F('#C8B890',3);
 // плинтус
 rr(0,1330,W,22,0);F('#5A3E2A',3.5);
 // окно: рама, подоконник, шторы, батарея
 shd(1,22,8,12,0.45);rr(30,160,260,520,6);F('#E8E2D6',6);shd(0);ctx.save();rr(48,178,224,484,2);ctx.clip();const sky=ctx.createLinearGradient(0,178,0,662);sky.addColorStop(0,'#0E1428');sky.addColorStop(1,'#1E2844');ctx.fillStyle=sky;ctx.fillRect(48,178,224,484);
  circ(210,250,40);ctx.fillStyle='#F2E8C0';ctx.fill();ctx.fillStyle='rgba(242,232,192,0.15)';circ(210,250,70);ctx.fill();for(let i=0;i<24;i++){circ(60+rnd(i+7)*200,190+rnd(i+8)*300,1.8);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}
  ctx.fillStyle='#1A2038';ctx.fillRect(48,560,224,102);for(let r=0;r<2;r++)for(let k=0;k<4;k++){rr(56+k*54,575+r*40,34,24,2);ctx.fillStyle=(r*2+k)%5===1?'#F2D27A':'#2A3048';ctx.fill();}
  S([[40,560],[160,470],[290,430]],12,'#0A0C16');S([[160,470],[200,380]],7,'#0A0C16');for(let k=0;k<9;k++){ell(100+k*24,470-k*8+Math.sin(k)*20,14,8,k);ctx.fillStyle='#0A0C16';ctx.fill();}
 ctx.restore();S([[160,178],[160,662]],10,'#E8E2D6');S([[48,420],[272,420]],10,'#E8E2D6');S([[160,178],[160,662]],2,OL2);rr(10,672,300,24,4);F('#E8E2D6',4);
 [[0,[[0,150],[48,150],[30,500,60,720],[0,720]]],[1,[[272,150],[320,150],[320,720],[262,720],[300,500,272,150]]]].forEach(([i,pts])=>{shd(1,16,6,8,0.4);P(pts);F('#3A4E7A',4.5);shd(0);ctx.save();P(pts);ctx.clip();for(let k=0;k<6;k++){ctx.fillStyle=k%2?'rgba(0,0,0,0.14)':'rgba(255,255,255,0.05)';ctx.fillRect(i?262+k*10:k*10,150,10,580);}ctx.restore();});
 rr(-10,140,340,14,5);F('#6E4628',3.5);
 shd(1,12,6,8,0.4);rr(40,720,240,120,10);F('#D8D2C2',4);shd(0);for(let k=0;k<7;k++){rr(50+k*32,728,24,104,8);F('#E6E0D2',2);}
 // часы над окном
 shd(1,10,4,6,0.4);circ(160,90,40);F('#E8DCC0',4.5);shd(0);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;S([[160+Math.cos(a)*30,90+Math.sin(a)*30],[160+Math.cos(a)*35,90+Math.sin(a)*35]],2.5);}S([[160,90],[160+Math.cos(-1.2)*18,90+Math.sin(-1.2)*18]],4);S([[160,90],[160+Math.cos(0.4)*26,90+Math.sin(0.4)*26]],3);
 // ковёр на стене (уже), с бахромой
 shd(1,26,10,14,0.45);rr(340,180,600,540,10);F('#7A2A2E',6);shd(0);rr(368,208,544,484,6);ctx.lineWidth=10;ctx.strokeStyle='#C8963A';ctx.stroke();
 ctx.save();rr(368,208,544,484,6);ctx.clip();for(let y=230;y<700;y+=44)for(let x=390;x<900;x+=44){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.strokeStyle='rgba(232,220,192,0.18)';ctx.lineWidth=3;ctx.strokeRect(-9,-9,18,18);ctx.restore();}ctx.restore();
 for(let k=0;k<3;k++){ctx.save();ctx.translate(640,450);ctx.rotate(Math.PI/4);rr(-140+k*46,-140+k*46,280-k*92,280-k*92,4);ctx.lineWidth=12;ctx.strokeStyle=['#C8963A','#2E4A6A','#E8DCC0'][k];ctx.stroke();ctx.restore();}
 for(let k=0;k<30;k++){S([[350+k*20,720],[350+k*20,740]],3,'#C8963A');S([[350+k*20,160],[350+k*20,180]],3,'#C8963A');}
 // шкаф справа: дверцы, зеркало, ручки, наклейки, коробки сверху
 shd(1,30,-12,14,0.5);rr(960,240,160,1110,6);F('#6E4A30',6);shd(0);grainWood(966,246,148,1098,'#6E4A30',40,300);rr(960,240,160,1110,6);ctx.lineWidth=6;ctx.strokeStyle=OL2;ctx.stroke();
 rr(976,270,104,600,4);ctx.fillStyle='#8EA0B8';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL2;ctx.stroke();const mg=ctx.createLinearGradient(976,270,1080,870);mg.addColorStop(0,'rgba(255,255,255,0.35)');mg.addColorStop(0.4,'rgba(255,255,255,0.05)');mg.addColorStop(1,'rgba(255,255,255,0.2)');ctx.fillStyle=mg;rr(976,270,104,600,4);ctx.fill();S([[990,300],[1050,420]],4,'rgba(255,255,255,0.5)');
 rr(976,900,104,420,4);ctx.lineWidth=4;ctx.strokeStyle='rgba(30,15,5,0.6)';ctx.stroke();rr(970,860,14,60,6);F('#C8A040',3);rr(970,1100,14,60,6);F('#C8A040',3);
 rr(990,940,70,90,4);F('#E8DCC0',3);ctx.font='800 16px Montserrat';ctx.fillStyle='#A63C30';ctx.textAlign='center';ctx.fillText('КОСМОС',1025,960);P([[1025,970],[1040,1010],[1010,1010]]);F('#C8302A',2);circ(1010,985,3);ctx.fillStyle='#F2D27A';ctx.fill();
 shd(1,12,4,6,0.4);rr(980,150,120,90,4);F('#B88A50',4);rr(1000,96,90,56,4);F('#C8A060',4);shd(0);S([[980,195],[1100,195]],3,'rgba(0,0,0,0.25)');
 // полка с книгами и игрушками
 shd(1,14,6,8,0.45);rr(340,780,420,22,4);F('#6E4628',4);shd(0);[['#A63C30',40],['#3E5070',34],['#D9A23A',46],['#3E6B57',38],['#8C4A5C',42],['#E8DCC0',30]].forEach(([c,h],i)=>{rr(360+i*34,780-h*2,28,h*2,3);F(c,3);S([[366+i*34,790-h*2],[376+i*34,790-h*2]],2,'rgba(255,255,255,0.4)');});
 circ(620,730,40);F('#5E8FB4',4);P([[600,710],[630,704],[644,730],[620,750]]);F('#8AAA5E',2);S([[620,770],[620,780]],6,'#6E4628');
 rr(680,740,60,40,6);F('#C8302A',3);circ(692,782,8);F('#2A2420',2);circ(728,782,8);F('#2A2420',2);rr(690,730,30,16,3);F('#8EA0B8',2);
 // грамота и календарь
 shd(1,10,4,6,0.4);rr(790,780,150,110,4);F('#E8DCC0',4);shd(0);ctx.font='800 20px Montserrat';ctx.fillStyle='#A63C30';ctx.fillText('ГРАМОТА',865,824);S([[810,850],[920,850]],2,'rgba(0,0,0,0.3)');
 // розетка и провод к лампе
 rr(700,1240,40,40,6);F('#E8E2D6',3);S([[720,1260],[720,1300],[760,1320]],3,'#141018');
 // пол: доски с волокнами, гвоздики
 for(let k=0;k<9;k++)grainWood(0,1350+k*64,W,64,k%2?'#4A3424':'#523A28',10,500+k*20);for(let k=0;k<10;k++)S([[0,1350+k*64],[W,1350+k*64]],3,'rgba(0,0,0,0.35)');
 for(let k=0;k<9;k++)for(let c=0;c<5;c++){circ(120+c*220+(k%2)*110,1382+k*64,2.5);ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fill();}
 // коврик с узором
 shd(1,16,0,8,0.4);ell(540,1700,420,90);F('#8C4A5C',5);shd(0);ell(540,1700,330,66);ctx.lineWidth=8;ctx.strokeStyle='#D9A23A';ctx.stroke();ell(540,1700,220,40);ctx.lineWidth=6;ctx.strokeStyle='#E8DCC0';ctx.stroke();for(let k=0;k<16;k++){const a=k/16*Math.PI*2;circ(540+Math.cos(a)*275,1700+Math.sin(a)*55,6);ctx.fillStyle='#E8DCC0';ctx.fill();}
 // кровать с деревянной спинкой
 shd(1,30,10,16,0.5);rr(-40,1050,700,330,20);F('#5A3E2A',6);shd(0);grainWood(-34,1056,688,318,'#5A3E2A',14,600);rr(-40,1050,700,330,20);ctx.lineWidth=6;ctx.strokeStyle=OL2;ctx.stroke();
 rr(-20,1000,660,140,30);F('#E8E0D0',5);rr(-40,930,96,450,16);F('#6E4A30',5);grainWood(-34,936,84,438,'#6E4A30',8,700);for(let k=0;k<3;k++){rr(-24,980+k*90,64,60,8);ctx.lineWidth=3;ctx.strokeStyle='rgba(30,15,5,0.4)';ctx.stroke();}
 rr(40,980,240,110,40);F('#F4F0E6',5);S([[70,1010],[250,1010]],3,'rgba(0,0,0,0.08)');
 ctx.save();rr(160,1060,500,200,30);ctx.clip();ctx.fillStyle='#3E6B57';ctx.fillRect(160,1060,500,200);for(let x=160;x<660;x+=50){ctx.fillStyle='rgba(230,200,120,0.25)';ctx.fillRect(x,1060,14,200);}for(let y=1060;y<1260;y+=50){ctx.fillStyle='rgba(230,200,120,0.25)';ctx.fillRect(160,y,500,14);}
  for(let k=0;k<4;k++)S([[200+k*110,1080],[230+k*110,1240]],3,'rgba(0,0,0,0.15)');ctx.restore();rr(160,1060,500,200,30);ctx.lineWidth=5;ctx.strokeStyle=OL2;ctx.stroke();
 // тапочки
 [[330,1450,-0.1],[430,1470,0.15]].forEach(([x,y,a])=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);shd(1,8,2,4,0.4);ell(0,0,50,22);F('#A63C30',4);shd(0);ell(-10,-4,26,12);F('#E8DCC0',3);ctx.restore();});
 // рюкзак на полу
 shd(1,16,6,10,0.45);rr(860,1440,150,180,30);F('#C2382E',5);shd(0);rr(880,1500,110,70,14);F('#A8302A',3.5);S([[900,1440],[920,1400],[960,1400],[980,1440]],8,'#2A2420');rr(915,1520,40,10,4);F('#C8A040',2);
 // тумбочка с лампой и будильником
 shd(1,22,8,12,0.45);rr(720,1100,260,280,8);F('#7A5432',5);shd(0);grainWood(726,1106,248,268,'#7A5432',10,800);rr(720,1100,260,280,8);ctx.lineWidth=5;ctx.strokeStyle=OL2;ctx.stroke();rr(740,1170,220,80,4);F('#6A4628',3);circ(850,1210,8);F('#C8A040',2);rr(740,1270,220,90,4);ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,0.3)';ctx.stroke();circ(850,1315,8);F('#C8A040',2);
 P([[800,1100],[790,960],[900,960],[890,1100]]);F('#3E6B57',4);P([[760,960],[820,860],[870,860],[930,960]]);F('#D9A23A',4);S([[790,950],[900,950]],3,'rgba(0,0,0,0.2)');
 circ(940,1060,34);F('#C9533E',4);circ(940,1060,24);F('#F4F0E6',3);S([[940,1060],[940,1044]],3);S([[940,1060],[952,1066]],3);circ(918,1028,9);F('#C9533E',3);circ(962,1028,9);F('#C9533E',3);
 rr(740,1072,40,30,4);F('#E8E0C8',2.5);// книжка
 // лунный свет
 ctx.fillStyle='rgba(180,200,255,0.08)';P([[48,662],[272,662],[700,1700],[200,1800]]);ctx.fill();});};
// ---------- стол с ящиком (от первого лица)
bgDesk=function(){cacheHi('desk5',()=>{
 ctx.fillStyle='#2A3450';ctx.fillRect(0,0,W,220);for(let x=0;x<W;x+=60){ctx.fillStyle='rgba(255,255,255,0.03)';ctx.fillRect(x,0,22,220);}
 rr(700,20,260,170,4);F('#E8DCC0',4);ctx.font='800 22px Montserrat';ctx.fillStyle='#2A1E1A';ctx.textAlign='center';ctx.fillText('РАСПИСАНИЕ',830,52);for(let r=0;r<5;r++)S([[720,74+r*22],[940,74+r*22]],2,'rgba(80,110,170,0.5)');
 shd(1,22,0,14,0.5);rr(-40,200,1160,700,10);F('#7A5432',6);shd(0);grainWood(-34,206,1148,688,'#7A5432',50,900);rr(-40,200,1160,700,10);ctx.lineWidth=6;ctx.strokeStyle=OL2;ctx.stroke();
 // свет настольной лампы
 const lg=ctx.createRadialGradient(780,420,20,780,420,520);lg.addColorStop(0,'rgba(255,220,140,0.45)');lg.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=lg;ctx.fillRect(-40,200,1160,700);
 // лампа
 shd(1,14,4,8,0.45);ell(920,700,80,22);F('#3E6B57',4);shd(0);S([[920,690],[880,420],[980,300]],12,'#3E6B57');P([[940,250],[1060,280],[1020,380],[920,350]]);F('#3E6B57',4);
 // дневник, учебники стопкой, пенал, стакан с карандашами, ластик, клякса, вырезанные буквы
 shd(1,12,4,8,0.4);rr(120,320,300,200,6);F('#E8E0C8',4);shd(0);ctx.font='700 32px Caveat';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';ctx.fillText('Дневник',150,380);ctx.font='700 24px Caveat';ctx.fillText('ученика 5 «Б»',150,416);
 [['#A63C30',0],['#3E5070',1],['#D9A23A',2]].forEach(([c,i])=>{shd(1,8,3,5,0.4);rr(460-i*6,640-i*34,240,34,4);F(c,3.5);shd(0);});
 shd(1,10,3,6,0.4);rr(540,280,80,120,10);F('#8EA0B8',4);shd(0);[['#C8302A',-20],['#3E5070',0],['#D9A23A',18]].forEach(([c,dx])=>{S([[580+dx,290],[580+dx*1.6,220]],8,c);});
 rr(150,620,200,60,26);F('#3A6AA8',4);rr(170,616,60,68,10);F('#D9A93A',3);rr(380,560,50,30,6);F('#E88090',3);
 ell(700,520,30,16);ctx.fillStyle='rgba(30,40,90,0.55)';ctx.fill();circ(740,530,6);ctx.fill();
 ctx.font='700 30px Caveat';ctx.fillStyle='rgba(40,20,5,0.45)';ctx.fillText('К+Т',260,820);
 // передняя стенка с двумя ящиками
 rr(-40,900,1160,1020,6);F('#6A4628',6);grainWood(-34,906,1148,1008,'#6A4628',40,950);rr(-40,900,1160,1020,6);ctx.lineWidth=6;ctx.strokeStyle=OL2;ctx.stroke();
 rr(140,1560,800,300,6);ctx.lineWidth=5;ctx.strokeStyle='rgba(30,15,5,0.6)';ctx.stroke();rr(470,1690,140,30,14);F('#C8A040',4);circ(540,1640,10);ctx.fillStyle='#2A2420';ctx.fill();
 S([[-40,905],[1120,905]],10,'rgba(0,0,0,0.3)');});};
// ---------- дверь домика ночью
bgDoorNight=function(){cacheHi('door5',()=>{ctx.fillStyle='#1A1620';ctx.fillRect(0,0,W,H);
 for(let i=0;i<13;i++){grainWood(i*86-10,0,84,H,shade('#4A3424',0.8+rnd(i)*0.35),18,i*40);ctx.lineWidth=3;ctx.strokeStyle=OL2;ctx.strokeRect(i*86-10,0,84,H);for(let k=0;k<6;k++){circ(i*86+32,120+k*330,4);ctx.fillStyle='#2A2420';ctx.fill();}}
 // окно домика, заколоченное
 rr(900,300,200,260,4);F('#141018',5);S([[890,340],[1100,420]],22,'#5A4030');S([[890,480],[1100,380]],22,'#5A4030');
 // дверь
 shd(1,30,10,16,0.6);rr(200,140,680,1660,6);F('#5A3E28',7);shd(0);for(let k=0;k<7;k++){grainWood(204+k*97,146,93,1648,shade('#5A3E28',0.9+rnd(k+30)*0.2),22,k*70+1000);S([[200+k*97,150],[200+k*97,1790]],4,'rgba(0,0,0,0.45)');}
 S([[210,520],[870,520]],18,'#3A2818');S([[210,1300],[870,1300]],18,'#3A2818');S([[220,540],[860,1280]],14,'#3A2818');[[230,520],[850,520],[230,1300],[850,1300]].forEach(([x,y])=>{circ(x,y,6);ctx.fillStyle='#8A8278';ctx.fill();});
 // петли ржавые
 [[300],[1500]].forEach(([y])=>{rr(160,y,180,40,8);F('#5A5A60',4);for(let k=0;k<3;k++){circ(200+k*50,y+20,5);ctx.fillStyle='#2A2420';ctx.fill();}ell(260,y+30,40,10);ctx.fillStyle='rgba(150,70,30,0.5)';ctx.fill();});
 // замок
 shd(1,10,4,6,0.5);rr(760,860,120,200,10);F('#8A8278',5);shd(0);circ(820,930,22);F('#2A2420',4);rr(810,950,20,50,4);F('#2A2420',3);S([[770,870],[870,870]],3,'rgba(255,255,255,0.3)');
 // табличка
 shd(1,10,4,6,0.5);rr(430,260,220,90,6);F('#E8DCC0',4);shd(0);ctx.font='800 50px Montserrat';ctx.fillStyle='#3A2818';ctx.textAlign='center';ctx.fillText('ДОМИК 3',540,322);circ(440,272,4);ctx.fillStyle='#2A2420';ctx.fill();circ(640,272,4);ctx.fill();
 // мох и трава внизу, ступенька
 rr(150,1800,780,60,6);F('#4A3424',5);for(let i=0;i<80;i++){const x=rnd(i+200)*W,h=20+rnd(i+201)*60;S([[x,1920],[x+(rnd(i)-0.5)*20,1920-h]],4,i%3?'#2E4A2A':'#3E5A34');}
 for(let i=0;i<14;i++){ell(220+rnd(i+300)*640,1790+rnd(i+301)*20,30,8);ctx.fillStyle='rgba(60,90,40,0.6)';ctx.fill();}});};
// ---------- стол с клеёнкой (вставки)
bgTable=function(key,col){cacheHi(key+'5',()=>{const base=col==='#8A6A3A'?'#E8D8B0':'#F0E6CC';ctx.fillStyle=base;ctx.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=60)for(let x=0;x<W;x+=60){if(((x+y)/60)%2===0){ctx.fillStyle='rgba(200,80,60,0.22)';ctx.fillRect(x,y,60,60);}}
 for(let y=30;y<H;y+=120)for(let x=30;x<W;x+=120){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(200,70,55,0.5)';for(let k=0;k<5;k++){ctx.rotate(Math.PI*2/5);ell(0,-8,4,8);ctx.fill();}circ(0,0,3.5);ctx.fillStyle='#E8B040';ctx.fill();ctx.restore();}
 // предметы по краям: стакан в подстаканнике, сахар, очки, карандаш, конверт, листья
 const tg=(x,y)=>{shd(1,16,6,10,0.4);ell(x,y,70,26);F('#B8A070',4);shd(0);rr(x-46,y-150,92,150,10);ctx.fillStyle='rgba(200,120,50,0.75)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL2;ctx.stroke();rr(x-52,y-90,104,90,8);F('#C8A040',4);for(let k=0;k<4;k++)S([[x-40+k*26,y-84],[x-40+k*26,y-8]],3,'rgba(90,60,10,0.5)');ell(x,y-150,46,10);ctx.fillStyle='rgba(150,80,30,0.9)';ctx.fill();S([[x+20,y-200],[x+6,y-150]],5,'#B8B8C0');};
 tg(110,140);[[220,120],[250,90],[200,80]].forEach(([x,y])=>{shd(1,6,2,4,0.3);rr(x-14,y-14,28,28,4);F('#F8F6F0',3);shd(0);});
 ctx.save();ctx.translate(960,1840);ctx.rotate(-0.2);[-1,1].forEach(s=>{circ(s*44,0,34);ctx.lineWidth=7;ctx.strokeStyle='#2A2220';ctx.stroke();ctx.fillStyle='rgba(200,215,220,0.3)';ctx.fill();});S([[-10,0],[10,0]],6,'#2A2220');S([[78,-6],[150,-30]],6,'#2A2220');ctx.restore();
 ctx.save();ctx.translate(140,1830);ctx.rotate(0.4);rr(-110,-10,220,20,6);F('#D9A23A',3.5);P([[110,-10],[140,0],[110,10]]);F('#E8D8B0',3);ctx.restore();
 ctx.save();ctx.translate(980,110);ctx.rotate(0.15);shd(1,10,4,6,0.35);rr(-90,-60,180,120,4);F('#F4EEDC',4);shd(0);S([[-90,-60],[0,10],[90,-60]],3,'rgba(0,0,0,0.3)');rr(40,-50,36,40,3);F('#C8302A',2);ctx.restore();
 for(let i=0;i<40;i++){const x=rnd(i+5)*W,y=rnd(i+6)*H;if(x>80&&x<1000&&y>150&&y<1780)continue;ell(x,y,16,8,rnd(i)*3);ctx.fillStyle=['#D9A23A','#C9702E','#B8533A'][i%3];ctx.fill();}});};
// ---------- лес: слои, папоротник, грибы, пень, туман, лучи
bgForest=function(t){cacheHi('forest5',()=>{
 const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#A8B6BE');g.addColorStop(1,'#D8D0BC');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<16;i++){const x=i*74-30,hh=360+rnd(i+3)*240;ctx.fillStyle='#8A9A90';P([[x,1180],[x+54,1180-hh],[x+108,1180]]);ctx.fill();}
 for(let i=0;i<14;i++){const x=i*84-20,hh=420+rnd(i+13)*260;ctx.fillStyle='#6E8076';P([[x+30,1200],[x+84,1200-hh],[x+138,1200]]);ctx.fill();for(let k=1;k<5;k++){ctx.fillStyle='rgba(40,60,50,0.25)';P([[x+50+k*4,1200-hh*k/5],[x+84,1200-hh*(k-0.6)/5],[x+118-k*4,1200-hh*k/5]]);ctx.fill();}}
 ctx.fillStyle='rgba(216,208,188,0.5)';ctx.fillRect(0,700,W,520);
 // берёзы средний план с корой
 [[90,1.0],[300,0.9],[820,1.0],[1010,0.85]].forEach(([x,s],i)=>{shd(1,18,10,0,0.25);rr(x-22*s,160,44*s,1160,10);F('#F2EEE6',5);shd(0);for(let k=0;k<12;k++){rr(x-18*s+(k%2)*8,240+k*86+rnd(i*9+k)*20,(18+rnd(k)*10)*s,8,4);ctx.fillStyle='#2A2420';ctx.fill();}
  ctx.save();rr(x-22*s,160,44*s,1160,10);ctx.clip();ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(x+4*s,160,20*s,1160);ctx.restore();
  for(let k=0;k<6;k++)for(let j=0;j<6;j++){ell(x+(k%2?74:-74)+Math.cos(j*1.3)*44,260+k*120+Math.sin(j*2.1)*28,30,15,j);F(['#E8B030','#D87A2A','#F0C850','#C9602A'][(i+k+j)%4],3);}});
 // земля, тропинка, листва
 ctx.fillStyle='#8A6A3A';ctx.fillRect(0,1300,W,620);P([[420,1300],[640,1300],[900,1920],[200,1920]]);ctx.fillStyle='#A08050';ctx.fill();
 for(let i=0;i<320;i++){ell(rnd(i+70)*W,1300+rnd(i+71)*620,14,7,rnd(i)*3);ctx.fillStyle=['#D87A2A','#E8B030','#B8533A','#6A4A2A'][i%4];ctx.fill();}
 // пень, бревно, грибы, папоротник
 shd(1,14,6,8,0.4);rr(60,1360,140,110,10);F('#6A4A2A',5);shd(0);ell(130,1360,70,20);F('#C8A070',4);for(let k=1;k<4;k++){ell(130,1360,70-k*16,20-k*4);ctx.lineWidth=2;ctx.strokeStyle='rgba(80,50,20,0.5)';ctx.stroke();}
 shd(1,14,6,8,0.4);rr(760,1480,300,70,30);F('#5A3E2A',5);shd(0);ell(770,1515,22,34);F('#C8A070',4);for(let k=0;k<5;k++)S([[800+k*50,1490],[830+k*50,1540]],3,'rgba(0,0,0,0.25)');
 [[240,1450,'#C8302A'],[280,1470,'#C8302A'],[700,1600,'#B8783A']].forEach(([x,y,c])=>{rr(x-6,y-24,12,26,4);F('#F2EEE6',3);P([[x-24,y-20],[x,y-46,x+24,y-20]]);F(c,3.5);[[x-8,y-30],[x+8,y-34]].forEach(([dx,dy])=>{circ(dx,dy,3);ctx.fillStyle='#fff';ctx.fill();});});
 [[40,1580],[980,1380],[560,1340]].forEach(([x,y],i)=>{for(let k=0;k<7;k++){ctx.save();ctx.translate(x,y);ctx.rotate(-1.4+k*0.45);P([[0,0],[60,-90,20,-160]],false);ctx.lineWidth=6;ctx.strokeStyle='#4E6E3A';ctx.stroke();for(let j=0;j<6;j++){ell(30+j*2,-30-j*22,12,4,0.8);ctx.fillStyle='#5E7E44';ctx.fill();}ctx.restore();}});
 // лучи и туман
 ctx.fillStyle='rgba(255,240,200,0.10)';P([[620,0],[760,0],[1000,1300],[700,1300]]);ctx.fill();P([[200,0],[280,0],[420,1300],[260,1300]]);ctx.fill();
 for(let i=0;i<5;i++){ell(rnd(i+800)*W,1240+i*20,320,50);ctx.fillStyle='rgba(235,232,225,0.25)';ctx.fill();}
 S([[0,1300],[W,1300]],6,'rgba(40,25,10,0.35)');});};
// крупный план: резкий фон и для леса; парта — только в классе
faceShot=function(who,o,fx,fy,z0,z1,dur,bgTint,bgKey){return (t,lt)=>{ctx.save();const z=lerp(z0,z1,ease(lt/dur))*0.8;cam(Math.max(1.6,z),fx,fy+50);
 if(bgKey==='forest')bgForest(t);else if(bgKey&&bgKey!=='cls')blurB(bgKey);else{bgClass();winFx(t);}
 if(bgTint){ctx.fillStyle=bgTint;ctx.fillRect(0,0,W,H);}
 person(540,1960,1100,P_(who,o),t);if(!bgKey||bgKey==='cls')desk(-60,1700,1200);ctx.restore();};};
