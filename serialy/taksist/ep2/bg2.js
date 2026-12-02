// ===== ДЕТАЛЬНЫЕ ФОНЫ (переопределяют простые) =====
function carInterior(t,turn){ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.beginPath();ctx.moveTo(60,240);ctx.lineTo(1020,240);ctx.lineTo(1080,900);ctx.lineTo(0,900);ctx.closePath();ctx.clip();
 const g=ctx.createLinearGradient(0,240,0,900);g.addColorStop(0,'#060914');g.addColorStop(1,'#141A2C');ctx.fillStyle=g;ctx.fillRect(0,240,W,660);
 for(let i=0;i<40;i++){circ(rnd(i+200)*W,260+rnd(i+201)*200,1.5+rnd(i)*1.5);ctx.fillStyle=`rgba(255,255,255,${0.3+0.4*Math.abs(Math.sin(t*2+i))})`;ctx.fill();}
 circ(880,320,40);ctx.fillStyle='#E8E2C8';ctx.fill();const mg=ctx.createRadialGradient(880,320,30,880,320,180);mg.addColorStop(0,'rgba(232,226,200,0.25)');mg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=mg;ctx.fillRect(600,240,480,300);
 // огни далёкого города
 for(let i=0;i<30;i++){circ(rnd(i+300)*W,700+rnd(i+301)*20,2+rnd(i)*2);ctx.fillStyle='rgba(255,210,140,0.6)';ctx.fill();}
 // три слоя ёлок
 [[0.5,'#0A1220',560,240],[0.75,'#0C1628',680,200],[1.0,'#101C2E',820,170]].forEach(([s,c,base,h],L)=>{for(let i=0;i<16;i++){const x=i*80*s*1.6-40+L*30,hh=h+rnd(i+L*20)*h*0.7;P([[x,base+60],[x+40*s*1.6,base+60-hh],[x+80*s*1.6,base+60]]);ctx.fillStyle=c;ctx.fill();}});
 // дорога и разметка
 P([[300,900],[480,700],[600,700],[780,900]]);ctx.fillStyle='#1A1C24';ctx.fill();S([[540,900],[540,720]],6,'rgba(255,255,255,0.35)');
 // туман
 for(let i=0;i<3;i++){const x=((t*20+i*400)%1400)-300;ell(x,780+i*30,320,40);ctx.fillStyle='rgba(150,170,210,0.08)';ctx.fill();}
 if(window.CROSS){const on=Math.floor(t*2.4)%2;
  // знак «ж/д переезд» (андреевский крест)
  ctx.save();ctx.translate(180,600);[0.7,-0.7].forEach(a=>{ctx.save();ctx.rotate(a);rr(-90,-14,180,28,4);F('#F4F2EE',4);for(let i=0;i<3;i++){rr(-80+i*60,-14,30,28,0);ctx.fillStyle='#C62828';ctx.fill();}ctx.restore();});ctx.restore();rr(176,620,8,280,2);F('#3A3E48',2);
  [[330,on],[750,1-on]].forEach(([x,o])=>{rr(x-8,560,16,340,3);F('#3A3E48',3);rr(x-60,530,120,60,30);F('#141418',3);circ(x-30,560,24);ctx.fillStyle=o?'#FF3B2E':'#3A1010';ctx.fill();circ(x+30,560,24);ctx.fillStyle=o?'#3A1010':'#FF3B2E';ctx.fill();});
  ctx.save();ctx.translate(180,780);ctx.rotate(0.02);rr(0,0,720,34,8);ctx.fillStyle='#F4F2EE';ctx.fill();for(let i=0;i<6;i++){rr(i*120+10,0,60,34,0);ctx.fillStyle='#C62828';ctx.fill();}ctx.restore();
  // рельсы
  S([[0,860],[W,850]],6,'#5A5E66');S([[0,880],[W,872]],6,'#5A5E66');
  const rg=ctx.createRadialGradient(540,600,40,540,600,700);rg.addColorStop(0,`rgba(255,40,30,${on?0.22:0.08})`);rg.addColorStop(1,'rgba(255,40,30,0)');ctx.fillStyle=rg;ctx.fillRect(0,240,W,660);
  if(t>8.6){const x=((t-8.6)*2600)%2600-1200;for(let i=0;i<4;i++){rr(x+i*420,600,400,240,10);F('#2A3446',5);for(let j=0;j<4;j++){rr(x+i*420+30+j*90,640,60,60,6);ctx.fillStyle='#E8C06A';ctx.fill();}}}}
 for(let i=0;i<16;i++){circ(100+rnd(i)*880,300+rnd(i+20)*560,6+rnd(i+3)*12);ctx.fillStyle='rgba(220,235,255,0.16)';ctx.fill();}
 S([[120,280],[300,460]],10,'rgba(255,255,255,0.05)');
 ctx.restore();
 // стойки, козырьки, потолок
 P([[0,170],[60,240],[0,900]]);ctx.fillStyle='#1A1C24';ctx.fill();P([[W,170],[1020,240],[W,900]]);ctx.fillStyle='#1A1C24';ctx.fill();
 rr(0,170,W,80,0);ctx.fillStyle='#1E2028';ctx.fill();rr(80,230,300,60,12);F('#2A2C34',4);rr(700,230,300,60,12);F('#2A2C34',4);
 rr(130,245,110,36,4);ctx.fillStyle='#E8E4DA';ctx.fill();ctx.font='700 18px Montserrat';ctx.fillStyle='#2A2A30';ctx.textAlign='center';ctx.fillText('ЛИЦЕНЗИЯ',185,270);
 // зеркало + ёлочка + чётки
 rr(400,250,280,90,16);F('#2A2C34',5);rr(414,262,252,66,10);ctx.fillStyle='#3A4258';ctx.fill();
 ctx.save();ctx.translate(500,340);ctx.rotate(Math.sin(t*2)*0.15);S([[0,0],[0,60]],3,'#888');P([[0,60],[26,120],[-26,120]]);F('#3A9A4A',3);ctx.restore();
 ctx.save();ctx.translate(590,340);ctx.rotate(Math.sin(t*2+1)*0.12);for(let i=0;i<9;i++){circ(Math.sin(i*0.7)*14,i*12,6);ctx.fillStyle='#8A5A3A';ctx.fill();}circ(0,120,14);F('#C8A040',3);ctx.restore();}
function dash(t,radio){P([[0,1200],[W,1200],[W,H],[0,H]]);ctx.fillStyle='#22242C';ctx.fill();S([[0,1200],[W,1200]],8);
 // держатель с навигатором
 rr(800,1215,170,100,12);F('#141418',4);rr(810,1224,150,80,6);ctx.fillStyle='#2B7BE4';ctx.fill();ctx.font='800 26px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('00:12',885,1274);
 rr(420,1240,240,120,12);F('#141418',4);rr(432,1252,216,60,6);ctx.fillStyle=radio?'#2A6A4A':'#0A0C0E';ctx.fill();if(radio){ctx.font='800 30px Montserrat';ctx.fillStyle='#9AF2B8';ctx.fillText('FM 103.7',540,1294);}
 for(let i=0;i<4;i++){circ(456+i*44,1336,12);F('#5A5E66',2);}
 rr(720,1250,260,50,12);F('#1A1C22',3);for(let x=740;x<960;x+=20)S([[x,1260],[x,1290]],3,'#0E0F14');
 // фуражка на пассажирском сиденье — улика
 if(!window.NOCAP){ctx.save();ctx.translate(650,1480);ell(0,30,150,40);F('#2A3446',5);P([[-110,20],[-90,-60],[90,-60],[110,20]]);F('#2A3446',5);rr(-110,0,220,22,6);ctx.fillStyle='#C62828';ctx.fill();circ(0,-20,16);F('#F2C83A',3);ctx.restore();}
 // рация
 rr(60,1420,110,170,16);F('#141418',5);rr(78,1440,74,50,6);ctx.fillStyle='#3A9A4A';ctx.fill();S([[90,1420],[90,1340]],6,'#141418');}
function bgShop(t){cached('shop2',()=>{
 // стены и пол
 ctx.fillStyle='#ECE6D6';ctx.fillRect(0,0,W,H);ctx.fillStyle='#2B7BE4';ctx.fillRect(0,0,W,90);ctx.font='900 50px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('АЗС 24 · МАГАЗИН',40,64);
 for(let x=0;x<W;x+=120)for(let y=1300;y<H;y+=90){rr(x+((y/90)%2)*60,y,118,88,2);ctx.fillStyle=((x/120+y/90)%2)?'#D4CEC0':'#CCC6B6';ctx.fill();}
 // лампы дневного света
 [180,540,900].forEach(x=>{rr(x-120,100,240,26,8);F('#F8F8F2',4);const lg=ctx.createLinearGradient(0,126,0,500);lg.addColorStop(0,'rgba(255,255,240,0.35)');lg.addColorStop(1,'rgba(255,255,240,0)');ctx.fillStyle=lg;P([[x-120,126],[x+120,126],[x+220,500],[x-220,500]]);ctx.fill();});
 // окно на колонки
 rr(560,240,480,640,10);F('#2A3040',6);ctx.fillStyle='#070A14';ctx.fillRect(574,254,452,612);
 ctx.save();ctx.beginPath();ctx.rect(574,254,452,612);ctx.clip();
 for(let i=0;i<5;i++){const x=574+i*100,h=200+rnd(i+60)*150;P([[x,720],[x+50,720-h],[x+100,720]]);ctx.fillStyle='#0E1826';ctx.fill();}
 rr(560,380,500,40,4);F('#E8E4DA',4);rr(560,380,500,16,0);ctx.fillStyle='#2B7BE4';ctx.fill();const cg=ctx.createLinearGradient(0,420,0,760);cg.addColorStop(0,'rgba(255,255,230,0.45)');cg.addColorStop(1,'rgba(255,255,230,0)');ctx.fillStyle=cg;ctx.fillRect(574,420,452,340);
 [700,900].forEach(x=>{rr(x-40,560,80,200,8);F('#D8D4CC',4);rr(x-28,580,56,40,4);ctx.fillStyle='#3A9A4A';ctx.fill();rr(x-30,640,60,14,3);ctx.fillStyle='#C62828';ctx.fill();S([[x+40,620],[x+60,700]],5,'#141418');});
 ctx.fillStyle='#2A2C34';ctx.fillRect(574,760,452,106);ctx.restore();
 rr(590,820,180,40,6);F('#F2C83A',3);ctx.font='900 22px Montserrat';ctx.fillStyle='#141418';ctx.textAlign='center';ctx.fillText('ОТКРЫТО 24/7',680,848);
 // полки с товаром слева
 [[30,330],[30,560],[30,790]].forEach(([x,y],r)=>{rr(x,y,480,22,4);F('#8A6A4A',4);for(let i=0;i<9;i++){const hh=70+((i*37+r*11)%40);rr(x+8+i*52,y-hh,44,hh,6);const c=['#E06A5A','#F2C83A','#2B7BE4','#3A9A4A','#E8A93A','#7A5AA8','#E84A8A','#4AC8C8'][(i+r)%8];ctx.fillStyle=c;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();rr(x+14+i*52,y-hh+14,32,14,3);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
  rr(x+10,y+26,70,24,3);ctx.fillStyle='#F2C83A';ctx.fill();ctx.font='800 18px Montserrat';ctx.fillStyle='#C62828';ctx.fillText(['89₽','149₽','59₽'][r],x+45,y+44);});
 // кофемашина и хот-доги
 rr(60,900,170,220,14);F('#2A2C34',5);rr(80,920,130,70,6);ctx.fillStyle='#C62828';ctx.fill();ctx.font='900 30px Montserrat';ctx.fillStyle='#fff';ctx.fillText('КОФЕ',145,966);rr(110,1040,70,60,8);F('#F4F2EE',4);
 rr(250,960,250,160,14);F('#C8C4BC',5);rr(262,980,226,90,8);ctx.fillStyle='rgba(255,180,80,0.35)';ctx.fill();for(let i=0;i<4;i++){rr(275+i*52,1010,44,18,9);ctx.fillStyle='#B8502A';ctx.fill();}ctx.font='900 24px Montserrat';ctx.fillStyle='#C62828';ctx.fillText('ХОТ-ДОГ 99₽',375,1100);
 // холодильник с напитками
 rr(30,1140,300,520,12);F('#D8E8F0',5);for(let r=0;r<3;r++){rr(46,1160+r*160,268,140,6);ctx.fillStyle='rgba(120,180,220,0.35)';ctx.fill();for(let i=0;i<6;i++){rr(56+i*42,1180+r*160,30,100,8);ctx.fillStyle=['#E06A5A','#3A9A4A','#2B7BE4','#F2C83A','#E8A93A','#7A5AA8'][(i+r)%6];ctx.fill();}}
 // стенд с журналами и лотерея
 rr(560,920,240,200,8);F('#7A6A5A',4);for(let i=0;i<3;i++){rr(575+i*75,935,64,90,4);ctx.fillStyle=['#E84A8A','#2B7BE4','#F2C83A'][i];ctx.fill();}rr(820,920,220,90,8);F('#F2C83A',4);ctx.font='900 26px Montserrat';ctx.fillStyle='#C62828';ctx.fillText('ЛОТО',930,975);
 // камера наблюдения
 rr(980,120,60,40,8);F('#2A2C34',4);circ(985,150,12);ctx.fillStyle='#C62828';ctx.fill();
 // плакат
 rr(360,140,170,120,6);F('#F4F2EE',4);ctx.font='900 24px Montserrat';ctx.fillStyle='#2B7BE4';ctx.fillText('АИ-95',445,190);ctx.fillStyle='#C62828';ctx.fillText('54.90',445,230);});
 // часы мигают
 ctx.font='900 44px Montserrat';ctx.textAlign='center';rr(640,120,240,90,10);F('#141418',4);ctx.fillStyle='#F23B2E';ctx.fillText(Math.floor(t*2)%2?'00:31':'00 31',760,182);
 // мерцание ламп
 if(Math.sin(t*37)>0.97){ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(0,0,W,H);}}
function counter(){rr(420,1400,700,600,10);F('#5A4A3A',6);rr(420,1400,700,50,8);F('#7A6A5A',5);for(let i=0;i<4;i++){rr(460+i*160,1480,130,220,8);ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fill();}
 rr(560,1330,160,80,10);F('#2A2C34',5);rr(580,1340,120,50,4);ctx.fillStyle='#3A9A4A';ctx.fill();
 rr(740,1350,90,60,8);F('#E8E4DA',4);for(let i=0;i<6;i++){rr(752+(i%3)*24,1360+Math.floor(i/3)*22,18,16,3);ctx.fillStyle='#9AA0A8';ctx.fill();}
 for(let i=0;i<5;i++){rr(440+i*22,1320,18,80,4);ctx.fillStyle=['#E06A5A','#F2C83A','#2B7BE4','#3A9A4A','#E84A8A'][i];ctx.fill();}}
function forestFG(t,run){// передний план леса для бега
 lay2(run*420,1500,()=>{for(let i=0;i<5;i++){const x=i*300+60;if(i%2)bush(x,1900,1.0,'#14281E','#1C3426');else fern(x,1900,1.6,'#1E3A2A');if(i===2)stump(x+120,1900,1.2);if(i===4)log(x,1900,0.9);if(i===1)mush(x+90,1890,1.2);}});
 for(let i=0;i<4;i++){const x=((t*40+i*330)%1500)-200;ell(x,1500+i*40,380,50);ctx.fillStyle='rgba(160,180,220,0.07)';ctx.fill();}}
function crossingDetail(t){// ж/д переезд снаружи: опоры ЛЭП, знак, гравий
 for(let i=0;i<3;i++){const x=100+i*440;rr(x,560,14,640,2);F('#2A2E38',3);S([[x-60,600],[x+74,600]],6,'#2A2E38');}
 ctx.lineWidth=2;ctx.strokeStyle='rgba(120,130,150,0.5)';[600,630].forEach(y=>{ctx.beginPath();ctx.moveTo(0,y+20);for(let i=0;i<4;i++)ctx.quadraticCurveTo(i*440-120,y+60,i*440+107,y);ctx.stroke();});
 for(let i=0;i<60;i++){circ(rnd(i+400)*W,1250+rnd(i+401)*80,3+rnd(i)*4);ctx.fillStyle='#4A4E58';ctx.fill();}
 for(let x=-40;x<W;x+=70){rr(x,1236,50,14,2);ctx.fillStyle='#3A2A20';ctx.fill();}
 ctx.save();ctx.translate(1000,1080);[0.7,-0.7].forEach(a=>{ctx.save();ctx.rotate(a);rr(-80,-12,160,24,4);F('#F4F2EE',4);for(let i=0;i<3;i++){rr(-70+i*52,-12,26,24,0);ctx.fillStyle='#C62828';ctx.fill();}ctx.restore();});ctx.restore();
 const on=Math.floor(t*2.4)%2;for(let i=0;i<3;i++){ell(260+i*300,1880-i*20,120,16);ctx.fillStyle=`rgba(255,60,40,${on?0.25:0.1})`;ctx.fill();}}

function doorView(t){// вид через стеклянную дверь заправки
 ctx.save();rr(200,160,680,1100,10);ctx.clip();ctx.fillStyle='#070A14';ctx.fillRect(200,160,680,1100);
 for(let i=0;i<7;i++){const x=200+i*100,h=250+rnd(i+80)*200;P([[x,760],[x+50,760-h],[x+100,760]]);ctx.fillStyle='#0E1826';ctx.fill();}
 rr(150,420,800,50,4);F('#E8E4DA',4);rr(150,420,800,18,0);ctx.fillStyle='#2B7BE4';ctx.fill();const cg=ctx.createLinearGradient(0,470,0,900);cg.addColorStop(0,'rgba(255,255,230,0.5)');cg.addColorStop(1,'rgba(255,255,230,0)');ctx.fillStyle=cg;ctx.fillRect(200,470,680,430);
 [360,720].forEach(x=>{rr(x-50,640,100,260,8);F('#D8D4CC',4);rr(x-36,665,72,50,4);ctx.fillStyle='#3A9A4A';ctx.fill();});
 ctx.fillStyle='#22242C';ctx.fillRect(200,900,680,360);
 const k=clamp((t-41.4)/2,0,1),hx=lerp(820,600,k);taxi(hx,1000,0.42,0,true);const hg=ctx.createRadialGradient(hx+180,930,10,hx+180,930,300);hg.addColorStop(0,'rgba(255,246,200,0.7)');hg.addColorStop(1,'rgba(255,246,200,0)');ctx.fillStyle=hg;ctx.fillRect(200,600,680,600);
 silhouette2(hx-60,1010,t);
 ctx.restore();
 // наклейки на стекле
 rr(240,1120,170,60,8);F('#F2C83A',3);ctx.font='900 22px Montserrat';ctx.fillStyle='#141418';ctx.textAlign='center';ctx.fillText('24 ЧАСА',325,1158);
 rr(680,1120,170,60,8);F('#F4F2EE',3);ctx.fillStyle='#2B7BE4';ctx.fillText('VISA · МИР',765,1158);
 rr(220,780,640,30,6);F('#B8B4AC',4);
 S([[210,170],[420,500]],8,'rgba(255,255,255,0.06)');}
function silhouette2(x,y,t){if(t<43.0)return;const k=clamp((t-43.0)/1.5,0,1);ctx.save();ctx.globalAlpha=k;ctx.fillStyle='#05060A';circ(x,y-150,24);ctx.fill();rr(x-26,y-130,52,130,14);ctx.fill();rr(x-34,y-184,68,16,4);ctx.fill();ctx.restore();}
