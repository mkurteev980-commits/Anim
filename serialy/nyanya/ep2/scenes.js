// ---------- НОВЫЕ ФОНЫ ----------
function bgStair(){cached('stair',()=>{ctx.fillStyle='#D8D4C0';ctx.fillRect(0,0,W,H);ctx.fillStyle='#4A7A5A';ctx.fillRect(0,820,W,600);S([[0,820],[W,820]],8,'#3A5A44');
 // облупленная краска
 for(let i=0;i<14;i++){const x=rnd(i+300)*W,y=820+rnd(i+301)*560;P([[x,y],[x+30+rnd(i)*40,y+10],[x+20,y+30+rnd(i+2)*30],[x-10,y+20]]);ctx.fillStyle='#C8C4B0';ctx.fill();}
 for(let i=0;i<10;i++){const x=rnd(i+400)*W,y=rnd(i+401)*780;S([[x,y],[x+20,y+40],[x+10,y+70]],3,'rgba(80,70,50,0.35)');}
 ctx.fillStyle='#5A5A5A';ctx.fillRect(0,1420,W,H-1420);for(let x=0;x<W;x+=90)for(let y=1420;y<H;y+=90){rr(x+((y/90)%2)*45,y,88,88,2);ctx.fillStyle=((x+y)/90)%2?'#6A6460':'#5A5450';ctx.fill();}
 // дверь соседки (металлическая, коричневая)
 rr(500,300,420,1120,10);F('#6A3A2A',8);for(let i=0;i<6;i++){rr(530,340+i*170,360,140,8);ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.stroke();}
 rr(820,820,40,100,10);F('#C8C4BC',4);circ(710,460,14);F('#B8B4AC',4);rr(640,240,140,50,6);F('#3A5A9A',3);ctx.font='900 34px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('48',710,278);
 rr(500,1400,420,40,6);ctx.fillStyle='#8A3A3A';ctx.fill();ctx.font='800 22px Montserrat';ctx.fillStyle='#F2C83A';ctx.fillText('ДОБРО ПОЖАЛОВАТЬ',710,1428);
 // звонок, почтовые ящики, щиток
 circ(960,760,20);F('#F4F2EE',4);circ(960,760,8);ctx.fillStyle='#C83A3A';ctx.fill();
 rr(40,500,360,280,6);F('#3A5A9A',5);for(let r=0;r<3;r++)for(let c=0;c<4;c++){rr(56+c*86,520+r*86,74,74,4);F('#4A6AAA',3);rr(72+c*86,540+r*86,40,8,2);ctx.fillStyle='#141418';ctx.fill();}
 rr(40,200,220,240,6);F('#8A8A8A',5);S([[60,240],[240,240]],3);ctx.font='900 30px Montserrat';ctx.fillStyle='#F2C83A';ctx.fillText('ЩИТ',150,340);
 // батарея, окно, цветок
 rr(40,1000,340,220,10);F('#E8E4DA',5);for(let i=0;i<8;i++)S([[70+i*40,1020],[70+i*40,1200]],6,'#C8C4BC');
 rr(80,860,260,120,6);F('#F4F2EE',4);ctx.fillStyle='#0E1430';ctx.fillRect(90,870,240,100);circ(280,900,14);ctx.fillStyle='#F4EEC8';ctx.fill();rr(150,840,90,40,6);F('#C86A3A',3);circ(195,820,26);F('#3A8A4A',3);
 // граффити
 ctx.save();ctx.translate(980,1100);ctx.rotate(-0.2);ctx.font='900 40px Montserrat';ctx.fillStyle='rgba(60,60,160,0.6)';ctx.fillText('ЦОЙ',0,0);ctx.restore();
 // тапки и коврик, кабель
 rr(950,1360,60,26,10);F('#C83A3A',3);rr(1010,1370,60,26,10);F('#C83A3A',3);S([[0,120],[W,140]],8,'#2A2A30');});
 // лампочка
 const fl=Math.sin(Date.now?0:0)+1;}
function bulb(t){const on=Math.sin(t*23)>-0.85;S([[540,0],[540,110]],4,'#2A2A30');circ(540,130,26);ctx.fillStyle=on?'#FFF0A0':'#6A6040';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();if(on){const g=ctx.createRadialGradient(540,130,10,540,500,900);g.addColorStop(0,'rgba(255,240,160,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}else{ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);}}
function cat(x,y,t,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,-40,70,46);F('#E8A040',4);circ(60,-80,36);F('#E8A040',4);P([[40,-108],[48,-140],[64,-112]]);F('#E8A040',3);P([[66,-112],[82,-140],[88,-104]]);F('#E8A040',3);circ(52,-84,5);ctx.fillStyle=OL;ctx.fill();circ(74,-84,5);ctx.fill();
 ctx.save();ctx.translate(-66,-40);ctx.rotate(Math.sin(t*3)*0.4);S([[0,0],[-40,-50],[-30,-90]],12,'#E8A040');ctx.restore();for(let i=0;i<3;i++)S([[-30+i*20,-70],[-20+i*20,-50]],4,'#C87A20');ctx.restore();}
function curlers(x,y,Hh){const k=Hh/1100;ctx.save();ctx.translate(x,y-1100*k);ctx.scale(k,k);[[-60,-10],[-20,-30],[20,-30],[60,-10],[-80,30],[80,30]].forEach(([dx,dy],i)=>{rr(dx-16,dy-12,32,24,8);ctx.fillStyle=['#F28AB4','#7AD4F4','#F2C83A'][i%3];ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();});ctx.restore();}
// ---------- СЦЕНЫ СЕРИИ 2 ----------
function M1(t,lt){// Вера забирает телефон
 ctx.save();cam(lerp(1.05,1.15,lt/7.6),560,1050);bgTimRoom();ctx.fillStyle='rgba(0,0,20,0.5)';ctx.fillRect(0,0,W,H);
 rr(700,300,360,1100,6);F('#2A2020',6);ctx.fillStyle='#3A3040';ctx.fillRect(716,316,328,1070);const hl=ctx.createRadialGradient(880,600,10,880,600,500);hl.addColorStop(0,'rgba(255,220,160,0.4)');hl.addColorStop(1,'rgba(255,220,160,0)');ctx.fillStyle=hl;ctx.fillRect(700,300,360,1100);
 const reach=t>5.0?ease(clamp((t-5.0)/0.5,0,1)):0,give=t>6.1?ease(clamp((t-6.1)/0.5,0,1)):0;
 hero(880,1880,1000,H_({look:[-14,4],lid:0.35,brow:'calm',mouth:'smile',mouthOpen:lip('V',t),tilt:-0.05+Math.sin(t*1.4)*0.03,arms:{l:mix2({e:[-150,440],w:[-80,600]},{e:[-230,360],w:[-380,380],h:'palm'},reach),r:{e:[150,440],w:[80,600]}}},VERA),t);
 // Тимур сидит на кровати
 hero(300,1820,900,H_({look:[14,-4],lid:0.1,brow:'sad',mouth:t>5?'o':'flat',lean:0.04,arms:{r:mix2({e:[180,380],w:[230,300],h:'fist'},{e:[260,360],w:[430,360],h:'fist'},give),l:{e:[-150,440],w:[-80,600]}}},TIM),t);
 const px=lerp(300+230*900/1100,lerp(560,660,give),give),py=1820-900+300*900/1100;rr(px-30,py-56,60,100,10);F('#141418',4);rr(px-24,py-50,48,80,6);ctx.fillStyle=give<1?'#9AB4E8':'#2A3040';ctx.fill();
 rr(40,1500,640,200,30);F('#3A4A6A',5);
 ctx.restore();vig(0.55,'0,0,20');tag(0.2,t,'НОЧЬ · 02:48',540,150,'#9AD4FF');}
function M2(t,lt){// часы: обратный отсчёт до поезда
 ctx.fillStyle='#0C0E18';ctx.fillRect(0,0,W,H);ctx.save();bgTimRoom();ctx.fillStyle='rgba(0,0,10,0.7)';ctx.fillRect(0,0,W,H);
 const z=lerp(1.0,1.12,lt/4);cam(z,540,900);
 rr(200,560,680,360,40);F('#1A1A20',8);rr(230,590,620,300,20);ctx.fillStyle='#0A0A0A';ctx.fill();
 ctx.font='900 220px Montserrat';ctx.textAlign='center';ctx.fillStyle='#F23B2E';ctx.shadowColor='#F23B2E';ctx.shadowBlur=30;ctx.fillText(Math.floor(t*2)%2?'02:50':'02 50',540,820);ctx.shadowBlur=0;
 // билет
 ctx.save();ctx.translate(540,1160);ctx.rotate(-0.05);rr(-280,-110,560,220,12);F('#F4F2EE',5);rr(-280,-110,560,60,12);ctx.fillStyle='#C83A3A';ctx.fill();ctx.font='900 34px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЖД БИЛЕТ',0,-68);ctx.font='900 64px Montserrat';ctx.fillStyle='#141418';ctx.fillText('06:40',0,40);ctx.font='700 28px Montserrat';ctx.fillText('отправление',0,84);ctx.restore();
 ctx.restore();vig(0.6);pulse2(t,0.35);}
function M3(t,lt){// перерезанный провод
 ctx.save();cam(lerp(1.3,1.5,lt/3.4),620,1000);bgHall();ctx.fillStyle='rgba(0,0,30,0.55)';ctx.fillRect(0,0,W,H);
 // тумбочка с телефоном
 rr(560,1020,280,360,10);F('#6A4A2A',6);rr(580,940,240,100,20);F('#E8E4DA',5);for(let i=0;i<9;i++){rr(612+(i%3)*44,958+Math.floor(i/3)*24,34,18,4);ctx.fillStyle='#9AA0A8';ctx.fill();}
 const lift=ease(clamp(lt/0.8,0,1));ctx.save();ctx.translate(lerp(700,640,lift),lerp(930,760,lift));ctx.rotate(-0.4*lift);rr(-120,-26,240,52,26);F('#E8E4DA',5);ctx.restore();
 // провод: висит обрезанный
 ctx.beginPath();ctx.moveTo(820,980);ctx.bezierCurveTo(900,1060,880,1160,860,1220);ctx.lineWidth=8;ctx.strokeStyle='#2A2A30';ctx.stroke();S([[850,1214],[870,1226]],4,'#C8A040');S([[856,1222],[874,1210]],4,'#C83A3A');
 ctx.beginPath();ctx.moveTo(1040,1400);ctx.bezierCurveTo(1000,1340,960,1300,930,1260);ctx.lineWidth=8;ctx.strokeStyle='#2A2A30';ctx.stroke();
 // ножницы на полке
 ctx.save();ctx.translate(960,720);ctx.rotate(0.3);circ(-30,0,18);ctx.lineWidth=6;ctx.strokeStyle='#C83A3A';ctx.stroke();circ(-30,40,18);ctx.stroke();S([[-14,8],[60,-20]],8,'#B8B4AC');S([[-14,32],[60,-10]],8,'#B8B4AC');ctx.restore();
 hero(380,1900,1000,H_({look:[14,4],lid:0,brow:'up',mouth:'o',arms:{r:{e:[200,360],w:[300,280],h:'fist'},l:{e:[-150,440],w:[-80,600]}}},TIM),t);
 ctx.restore();vig(0.55,'0,0,20');if(t>13)pulse2(t,0.3);}
function M4(t,lt){// выходит в подъезд
 ctx.save();cam(1.0,540,1000);bgStair();bulb(t);
 const k=ease(clamp(lt/1.6,0,1));hero(lerp(120,400,k),1900,1000,H_({look:[14,0],lid:0.1,brow:'sad',mouth:'flat',walk:lt*6,stride:0.6,lean:0.06,arms:{r:{e:[200,380],w:[160,250],h:'point'},l:{e:[-150,440],w:[-80,600]}}},TIM),t);
 ctx.restore();vig(0.5,'10,10,0');tag(15.0,t,'ПОДЪЕЗД · 02:56',540,150,'#F2C83A');}
function M5(t,lt){// соседка баба Галя
 ctx.save();cam(lerp(1.0,1.1,lt/14),620,1050);bgStair();bulb(t);
 const open=t>18.2?ease(clamp((t-18.2)/0.6,0,1)):0;
 // проём открывается
 ctx.fillStyle='#2A2018';ctx.fillRect(520,320,380*open,1080);const ig=ctx.createRadialGradient(700,700,10,700,700,500);ig.addColorStop(0,`rgba(255,220,150,${0.5*open})`);ig.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=ig;ctx.fillRect(520,320,380,1080);
 if(open>0.3){const shock=t>24.9;hero(700,1880,920,H_({look:[-14,4],lid:shock?0.1:0.6,brow:shock?'sad':'up',mouth:shock?'o':'flat',mouthOpen:lip('G',t),tilt:shock?-0.05:Math.sin(t*1.3)*0.03,arms:t>26?{l:{e:[-180,360],w:[-260,260],h:'point'},r:{e:[150,440],w:[80,600]}}:{l:{e:[-150,300],w:[0,380],h:'palm'},r:{e:[150,300],w:[0,400],h:'palm'}}},GALYA),t);curlers(700,1880,920);cat(560,1880,t,0.9);}
 // цепочка на двери
 if(open>0&&t<20){S([[880,760],[700+open*180,770]],5,'#C8C4BC');}
 rr(520,300,40+(1-open)*380,1120,10);F('#6A3A2A',8);
 const knock=t>17.0&&t<18.2?Math.abs(Math.sin((t-17)*12)):0;
 hero(260,1900,1000,H_({look:t<21.4?[14,0]:[14,-2],lid:0.1,brow:t>24.9?'up':'sad',mouth:t>21.4&&t<24.7?'o':(t>27?'o':'flat'),mouthOpen:lip('T',t),lean:0.06,tilt:t>27?-0.04:0,arms:t<18.2?{r:{e:[220,300],w:[360+knock*30,240],h:'fist'},l:{e:[-150,440],w:[-80,600]}}:(t>21.4&&t<24.7?{r:{e:[200,360],w:[300,300],h:'palm'},l:{e:[-200,360],w:[-120,250],h:'palm'}}:{r:{e:[150,440],w:[80,600]},l:{e:[-150,440],w:[-80,600]}})},TIM),t);
 if(t>27)sweat(240,1050,t,0.8);
 ctx.restore();vig(0.45,'10,10,0');}
function M5c(t,lt){// звонок папе: разделённый экран
 ctx.fillStyle='#0A0A12';ctx.fillRect(0,0,W,H);
 // верх: отель, папа
 ctx.save();ctx.beginPath();ctx.rect(0,0,W,940);ctx.clip();ctx.save();cam(1.0,540,850);
 ctx.fillStyle='#2A2440';ctx.fillRect(0,0,W,1400);rr(620,120,380,420,8);F('#E8E4DA',5);ctx.fillStyle='#0E1A40';ctx.fillRect(632,132,356,396);
 for(let i=0;i<3;i++){const x=680+i*110;S([[x,528],[x+10,330]],10,'#3A2A20');for(let j=0;j<5;j++){ctx.save();ctx.translate(x+10,330);ctx.rotate(-1.2+j*0.6);ell(50,0,60,14);ctx.fillStyle='#2A6A4A';ctx.fill();ctx.restore();}}
 circ(940,180,24);ctx.fillStyle='#F4EEC8';ctx.fill();rr(60,640,520,200,20);F('#E8E4DA',5);rr(60,600,180,80,30);F('#F4F2EE',4);

 rr(80,520,140,180,10);F('#5A6A8A',4);ctx.font='900 30px Montserrat';ctx.fillStyle='#F2C83A';ctx.textAlign='center';ctx.fillText('ОТЕЛЬ',820,600);
 const guilt=lt>2.6;hero(560,1400,820,H_({look:guilt?[0,10]:[-8,0],lid:guilt?0.6:0.3,brow:'sad',mouth:guilt?'flat':'o',mouthOpen:lip('D',t),tilt:guilt?0.1:0,arms:{r:{e:[200,300],w:[110,160],h:'palm'},l:guilt?{e:[-170,300],w:[-40,180],h:'palm'}:{e:[-150,440],w:[-80,600]}}},DADN),t);
 ctx.restore();ctx.restore();
 // низ: подъезд, Тимур с кнопочным телефоном Гали
 ctx.save();ctx.beginPath();ctx.rect(0,980,W,940);ctx.clip();ctx.save();ctx.translate(0,330);cam(1.0,540,1000);bgStair();
 hero(820,1880,920,H_({look:[-10,6],lid:0.5,brow:'sad',mouth:'flat',arms:{l:{e:[-150,300],w:[0,380],h:'palm'},r:{e:[150,300],w:[0,400],h:'palm'}}},GALYA),t);curlers(820,1880,920);cat(820,1660,t,0.7);
 hero(380,1900,1000,H_({look:[14,-2],lid:0,brow:'up',mouth:lt<2.4?'o':'o',mouthOpen:lip('T',t),tilt:Math.sin(t*20)*0.01,arms:{r:{e:[200,300],w:[110,160],h:'palm'},l:{e:[-150,440],w:[-80,600]}}},TIM),t);
 const [hx,hy]=WPn(380,1900,1000,110,150);rr(hx-14,hy-60,50,110,10);F('#C83A3A',4);
 ctx.restore();ctx.restore();
 S([[0,960],[W,960]],40,'#141418');ctx.font='900 30px Montserrat';ctx.fillStyle='#F2C83A';ctx.textAlign='center';ctx.fillText('ПАПА · ОТЕЛЬ · 03:05',540,972);
 vig(0.4);}
function WPn(x,y,Hh,lx,ly){const k=Hh/1100;return [x+lx*k,y-1100*k+ly*k];}
function M5d(t,lt){// Тимур сползает по стене
 ctx.save();cam(lerp(1.15,1.35,lt/3.6),420,1250);bgStair();bulb(t);
 const sl=ease(clamp(lt/1.5,0,1));
 hero(820,1880,920,H_({look:[-14,6],lid:0.4,brow:'sad',mouth:'flat',arms:{l:{e:[-170,300],w:[-280,260],h:'palm'},r:{e:[150,300],w:[0,400],h:'palm'}}},GALYA),t);curlers(820,1880,920);cat(640,1880,t,0.8);
 hero(380,1900+sl*260,1000,H_({look:[0,12],lid:0.6,brow:'sad',mouth:'flat',lean:-0.05,tilt:0.06,arms:{r:{e:[170,420],w:[60,380],h:'palm'},l:{e:[-170,420],w:[-60,380],h:'palm'}}},TIM),t);
 for(let i=0;i<2;i++){const d=((t*0.7)+i*0.5)%1;ell(350+i*60,1900+sl*260-1000*1000/1100+150+d*120,5,8);ctx.fillStyle=`rgba(150,200,255,${0.8*(1-d)})`;ctx.fill();}
 ctx.restore();vig(0.55,'0,0,10');pulse2(t,0.4);}
function M6(t,lt){// под одеялом с фонариком
 ctx.fillStyle='#04040A';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.08,lt/4.5),540,1000);
 // одеяло-купол
 P([[0,1920],[0,700],[200,420],[540,300],[880,420],[1080,700],[1080,1920]]);ctx.fillStyle='#2A3A6A';ctx.fill();for(let i=0;i<8;i++){circ(100+i*130,600+((i*37)%200),30);ctx.fillStyle='rgba(242,200,58,0.25)';ctx.fill();}
 const g=ctx.createRadialGradient(540,1000,30,540,1000,520);g.addColorStop(0,'rgba(255,250,210,0.6)');g.addColorStop(1,'rgba(255,250,210,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 hero(540,2000,1150,H_({look:[0,14],lid:0.2,brow:'sad',mouth:'flat',tilt:Math.sin(t*1.2)*0.03,arms:{l:{e:[-200,420],w:[-80,560],h:'palm'},r:{e:[200,420],w:[200,560],h:'fist'}}},TIM),t);
 // фонарик
 rr(660,1280,60,140,14);F('#2A2A30',4);circ(690,1280,30);ctx.fillStyle='#FFF6C8';ctx.fill();
 ctx.save();ctx.translate(440,1330);ctx.rotate(0.1);rr(-160,-110,320,220,8);F('#F0E8C8',5);ctx.font='800 22px Montserrat';ctx.fillStyle='#5A4A2A';ctx.textAlign='center';ctx.fillText('СВИДЕТЕЛЬСТВО',0,-60);ctx.fillText('О РОЖДЕНИИ',0,-30);ctx.restore();
 ctx.restore();vig(0.55);tag(31.1,t,'03:10',540,150,'#9AD4FF');}
function M7(t,lt){// крупно: графа «Мать»
 ctx.fillStyle='#0A0A10';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.25,ease(lt/4.4)),540,1080);
 const g=ctx.createRadialGradient(540,1000,30,540,1000,700);g.addColorStop(0,'rgba(255,250,210,0.55)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 rr(120,420,840,1120,14);F('#F0E8C8',8);rr(150,450,780,1060,8);ctx.lineWidth=5;ctx.strokeStyle='#B8A060';ctx.stroke();
 ctx.textAlign='center';ctx.font='900 44px Montserrat';ctx.fillStyle='#5A4A2A';ctx.fillText('СВИДЕТЕЛЬСТВО',540,540);ctx.fillText('О РОЖДЕНИИ',540,596);
 ctx.textAlign='left';ctx.font='700 32px Montserrat';const rows=[['Ребёнок:','Соколова Софья Олеговна'],['Дата:','14.03.2020'],['Отец:','Соколов Олег Ильич'],['Мать:','Соколова ВЕРА Андреевна']];
 rows.forEach(([a,b],i)=>{const y=720+i*160;ctx.fillStyle='#8A7A5A';ctx.fillText(a,190,y);S([[190,y+20],[890,y+20]],2,'#C8B890');ctx.fillStyle='#2A2A30';ctx.font=i===3?'900 40px Montserrat':'700 34px Montserrat';ctx.fillText(b,190,y+70);ctx.font='700 32px Montserrat';});
 if(t>37.3){const k=easeOut(clamp((t-37.3)/0.4,0,1));ctx.save();ctx.globalAlpha=k;ctx.lineWidth=10;ctx.strokeStyle='#F23B2E';ctx.beginPath();ctx.ellipse(480,1258,330,62,-0.02,0,Math.PI*2*k);ctx.stroke();ctx.restore();}
 circ(800,1430,70);ctx.lineWidth=6;ctx.strokeStyle='rgba(43,95,168,0.6)';ctx.stroke();ctx.font='700 18px Montserrat';ctx.fillStyle='rgba(43,95,168,0.7)';ctx.textAlign='center';ctx.fillText('ЗАГС',800,1436);
 [[110,1200],[970,1200]].forEach(([x,y],i)=>{rr(x-50,y-50,100,100,40);F(TIM.skin,5);});
 ctx.restore();vig(0.55);if(t>37.3)pulse2(t,0.45);}
function M8(t,lt){// Вера над кроватью
 ctx.fillStyle='#040408';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.1,1.3,lt/7),540,1000);
 const lift=ease(clamp(lt/0.6,0,1));
 // одеяло откинуто, фонарь светит вверх на лицо Веры
 const g=ctx.createRadialGradient(540,1500,30,540,900,900);g.addColorStop(0,'rgba(255,250,210,0.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 hero(540,2050,1250,H_({look:[0,8],lid:0.2,brow:'angry',mouth:'smile',mouthOpen:lip('V',t),lean:0.1*lift,tilt:Math.sin(t*1.2)*0.03,arms:{l:{e:[-200,360],w:[-130,200],h:'palm'},r:{e:[150,440],w:[80,600]}}},VERA),t);
 if(t>44.8){const k=ease(clamp((t-44.8)/0.8,0,1));hero(lerp(1300,820,k),2050,820,H_({look:[-12,-4],lid:0.5,mouth:'flat',walk:k<1?t*8:undefined,arms:{l:{e:[-150,300],w:[-260,240],h:'palm'},r:{e:[150,440],w:[80,600]}}},Object.assign({},SONYA,{top:'#C83A6A',topT:'jacket'})),t);ctx.save();ctx.translate(lerp(1300,820,k)+86,2050-820*0.62);rr(-40,-60,80,110,16);F('#7AD46A',4);ctx.restore();circ(lerp(1300,820,k)+96,2050-820*0.42,30);F('#C8903A',4);}
 ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);
 // край одеяла и рука Тимура
 P([[0,1920],[0,1500],[300,1440],[700,1480],[1080,1420],[1080,1920]]);ctx.fillStyle='#2A3A6A';ctx.fill();rr(380,1440,80,140,30);F(TIM.skin,4);
 ctx.restore();vig(0.7);pulse2(t,0.45);}
function M9(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('НЯНЯ · СЕРИЯ 2',540,1220);ctx.restore();}
function mix2(a,b,k){const L=(p,q)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)];return {e:L(a.e,b.e),w:L(a.w,b.w),h:k>0.5?(b.h||a.h):(a.h||b.h)};}
__PLUS__
const SC=[[0,M1,0],[7.6,M2,0],[11.6,M3,0],[15.0,M4,0],[17.0,M5,0],[35.0,M5c,0],[42.0,M5d,0],[45.6,M7,10.1],[50.1,M8,10.1],[58.6,M9,10.1]];
const SUBY=[1180,1500,1180,1180,1180,1840,1180,1660,1700,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];
 RT=t;const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t-SC[i][2],lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
