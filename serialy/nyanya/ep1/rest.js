let LIPX=__LIPX__;
const TIM={top:'#5A5E6A',topT:'jacket',inner:'#C83A3A',bot:'#2A3E62',shoe:'#F2F0EA',sneaker:true,hair:'#1A1416',hairS:'messy',skin:'#EEC6A4',iris:'#4A3A2A',lid:0.25,brow:'calm',mouth:'flat',ears:true,glasses:true,wf:0.95};
const SONYA={top:'#F28AB4',topT:'tshirt',inner:'#F4F2EE',bot:'#E85A8A',botT:'skirt',tights:'#F4F2EE',shoe:'#E85A8A',hair:'#8A5A3A',hairS:'pony',skin:'#F6D2B6',iris:'#4A7AB0',lid:0.1,brow:'up',mouth:'grin',lashes:true,blush:true,freckles:true,wf:0.9};
const VERA={top:'#D8C4A8',topT:'cardigan',inner:'#F4F2EE',bot:'#5A4A6A',botT:'longskirt',tights:'#E8C8B0',shoe:'#3A2A2A',hair:'#E8C87A',hairS:'pony',skin:'#F4D0B4',iris:'#5A9AC8',lid:0.3,brow:'calm',mouth:'smile',lashes:true,lips:'#C85A6A',earrings:true,wf:0.95};
const MOMN={top:'#E8E4DA',topT:'blazer',inner:'#2A2A34',bot:'#E8E4DA',shoe:'#C8A070',hair:'#1A1416',hairS:'long',skin:'#E8BC98',iris:'#3A2A1A',lid:0.4,brow:'calm',mouth:'smile',lashes:true,lips:'#9A2A3A',earrings:true,glasses:true,wf:0.95};
const DADN={top:'#4A6A9A',topT:'cardigan',inner:'#E8E4DA',tie:'#2A3446',bot:'#8A7A5A',shoe:'#5A3A20',hair:'#9A5A2A',hairS:'curly',beard:'#9A5A2A',skin:'#F0C9A8',iris:'#4A7A4A',lid:0.3,brow:'up',mouth:'grin',ears:true,freckles:true,wf:1.0};
let RT=0;const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(RT*30)])||0;
const H_=(o,b)=>Object.assign({},b,o);
const LINES=[
 [0.3,3.6,'РОДИТЕЛИ УЛЕТЕЛИ НА НЕДЕЛЮ.|С НАМИ ОСТАЛАСЬ|НЯНЯ *ВЕРА.'],[3.9,7.3,'«НЕ ВОЛНУЙТЕСЬ.|Я ПРИСМОТРЮ ЗА НИМИ,|КАК ЗА *РОДНЫМИ.»'],
 [7.8,11.35,'СОНЯ ВЛЮБИЛАСЬ В НЕЁ ЗА ЧАС.|А МНЕ ОНА СРАЗУ|*НЕ ПОНРАВИЛАСЬ.'],[11.6,13.8,'«ВЕРА, А МЫ БУДЕМ|ПЕЧЬ *БЛИНЫ?»'],
 [17.0,20.4,'НОЧЬЮ Я ВСТАЛ ПОПИТЬ ВОДЫ.|ИЗ КОМНАТЫ СОНИ — *ШЁПОТ.'],[20.8,24.7,'«ЗАВТРА МЫ С ТОБОЙ *УЕДЕМ.|ТОЛЬКО МАМЕ НЕ ГОВОРИ.|ЭТО НАШ СЕКРЕТ.»'],
 [25.0,25.7,'«А *ТИМУР?»'],[26.0,27.3,'«ТИМУР С НАМИ|*НЕ ПОЕДЕТ.»'],
 [28.4,30.4,'УТРОМ ОНА ВЕЛА СЕБЯ|КАК НИ В ЧЁМ *НЕ БЫВАЛО.'],[31.0,33.3,'ПОКА ОНА БЫЛА В ДУШЕ,|Я ЗАЛЕЗ В ЕЁ *СУМКУ.'],
 [34.0,37.25,'СВИДЕТЕЛЬСТВО О РОЖДЕНИИ *СОНИ.|И ДВА *БИЛЕТА НА ПОЕЗД.'],[42.8,46.2,'«ТИМОША…|А ЧТО ТЫ ДЕЛАЕШЬ|В МОЕЙ *КОМНАТЕ?»'],
 [47.1,51.05,'Я ПОЗВОНИЛ МАМЕ. ТЕЛЕФОН ВЫКЛЮЧЕН.|А ЧЕРЕЗ МИНУТУ|ПРИШЛО *СООБЩЕНИЕ.'],[51.5,53.85,'МАМА НИКОГДА ТАК|*НЕ ПОДПИСЫВАЕТСЯ.'],
[14.0,16.4,'ОНА ОТКУДА-ТО ЗНАЛА,|ГДЕ У НАС *ВСЁ ЛЕЖИТ.'],[37.4,42.2,'А ЕЩЁ — СТАРАЯ *ФОТОГРАФИЯ.|ВЕРА С МЛАДЕНЦЕМ.|В *НАШЕЙ КВАРТИРЕ.'],
];
__SUBS__
__FX__
__PLUS__
const HITS=[[6.6,8],[26.0,10],[42.8,16],[51.2,6],[54.5,16],[37.6,12]];
const WORDS=[[5.4,'ЧМОК!',300,560,'#F28AB4',-0.1],[6.6,'ХЛОП!',180,520,'#F2D23A',0.08],[9.0,'ТОП-ТОП',300,1440,'#F2D23A',-0.06],[17.2,'СКРИП…',760,1500,'#9AD4FF',0.08],[29.0,'ШКВАРК!',760,600,'#F2D23A',-0.08],[31.0,'ШШШШ…',300,480,'#9AD4FF',0.06],[34.2,'ШУРХ',820,520,'#F2D23A',0.1],[42.8,'!!!',540,480,'#F23B2E',0],[51.2,'ВЖЖ-ВЖЖ',540,420,'#9AD4FF',0.06],[14.6,'ХЛОП',380,300,'#F2D23A',-0.06]];
// ---------- ОБЩИЕ ПРЕДМЕТЫ ----------
function frame(x,y,w,h,c){rr(x,y,w,h,4);F('#F4F2EE',3);rr(x+8,y+8,w-16,h-16,2);ctx.fillStyle=c;ctx.fill();}
function plant(x,y,s){rr(x-40*s,y-70*s,80*s,70*s,10);F('#C86A3A',4);[[0,-120,50],[-34,-150,36],[34,-150,38],[0,-190,30]].forEach(([dx,dy,r])=>{circ(x+dx*s,y+dy*s,r*s);F('#3A8A4A',4);});}
function books(x,y,n,w){for(let i=0;i<n;i++){const h=60+((i*37)%30);rr(x+i*w,y-h,w-4,h,3);ctx.fillStyle=['#C83A3A','#2B7BE4','#F2C83A','#3A9A4A','#7A5AA8','#E8A93A','#E84A8A'][i%7];ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=OL;ctx.stroke();}}
function toy(x,y,k){if(k===0){circ(x,y-40,40);F('#C8903A',4);circ(x-28,y-74,16);F('#C8903A',3);circ(x+28,y-74,16);F('#C8903A',3);circ(x-12,y-46,5);ctx.fillStyle=OL;ctx.fill();circ(x+12,y-46,5);ctx.fill();ell(x,y+10,44,30);F('#C8903A',4);}
 else if(k===1){rr(x-40,y-50,80,50,6);F('#2B7BE4',4);rr(x-24,y-90,48,40,6);F('#F2C83A',4);rr(x+10,y-130,30,40,6);F('#E84A8A',4);}
 else{circ(x,y-30,30);F('#E84A8A',4);S([[x-30,y-30],[x+30,y-30]],3,'#F4F2EE');}}
function lampF(x,y){rr(x-6,y-380,12,380,3);F('#3A3A40',3);P([[x-60,y-380],[x+60,y-380],[x+40,y-450],[x-40,y-450]]);F('#F2C83A',4);const g=ctx.createRadialGradient(x,y-400,10,x,y-400,260);g.addColorStop(0,'rgba(255,220,140,0.35)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(x-260,y-660,520,520);}
function wallpaper(c1,c2){ctx.fillStyle=c1;ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=80)for(let y=0;y<1360;y+=80){circ(x+((y/80)%2)*40,y,6);ctx.fillStyle=c2;ctx.fill();}}
function floorWood(y,c){ctx.fillStyle=c||'#8A6A4A';ctx.fillRect(0,y,W,H-y);for(let yy=y+20;yy<H;yy+=70){S([[0,yy],[W,yy]],3,'rgba(0,0,0,0.15)');for(let x=((yy/70)%2)*120;x<W;x+=240)S([[x,yy],[x,yy+70]],2,'rgba(0,0,0,0.12)');}rr(0,y-20,W,24,0);ctx.fillStyle='#F4F2EE';ctx.fill();}
// ---------- ФОНЫ ----------
function bgHall(){cached('hall',()=>{wallpaper('#D8C8A8','rgba(150,110,70,0.25)');floorWood(1380,'#7A5A3A');
 // входная дверь
 rr(40,280,320,1100,8);F('#6A4A2A',6);rr(70,320,260,460,6);F('#7A5A3A',4);rr(70,820,260,500,6);F('#7A5A3A',4);rr(290,820,24,90,8);F('#D8B45A',3);circ(200,250,0);
 rr(160,340,80,30,4);F('#D8B45A',3);
 // вешалка с куртками и зонт
 rr(420,300,300,24,6);F('#5A3A2A',4);[[460,'#C83A3A'],[540,'#2B7BE4'],[620,'#3A3A40'],[690,'#F28AB4']].forEach(([x,c],i)=>{P([[x-30,330],[x+30,330],[x+40,560+i*10],[x-40,560+i*10]]);F(c,4);circ(x,320,8);F('#D8B45A',2);});
 rr(740,1100,40,280,10);F('#2A6A9A',4);P([[700,1100],[820,1100],[760,980]]);F('#2A6A9A',4);
 // зеркало и полка с ключами
 rr(820,300,200,360,100);F('#B8A07A',6);rr(840,320,160,320,80);ctx.fillStyle='#BCD4E4';ctx.fill();S([[860,360],[920,440]],6,'rgba(255,255,255,0.5)');
 rr(800,700,240,24,4);F('#5A3A2A',4);circ(860,740,10);F('#D8B45A',2);S([[860,730],[860,760]],3,'#D8B45A');plant(980,700,0.6);
 // обувница и обувь
 rr(420,1180,360,200,10);F('#8A6A4A',5);for(let i=0;i<5;i++){rr(440+i*66,1340,58,30,12);ctx.fillStyle=['#2A2A30','#E85A8A','#F2F0EA','#5A3A20','#2B7BE4'][i];ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();}
 frame(450,780,120,160,'#9AD48A');frame(600,800,110,140,'#7AB0D8');frame(450,960,90,110,'#E8A93A');
 // коврик
 rr(60,1420,320,70,20);ctx.fillStyle='#B04A4A';ctx.fill();for(let i=0;i<6;i++)S([[80+i*50,1430],[80+i*50,1480]],3,'rgba(255,255,255,0.25)');
 lampF(1040,1380);});}
function bgLiving(){cached('living',()=>{wallpaper('#E8D8C0','rgba(180,130,90,0.18)');floorWood(1360,'#8A6A4A');
 // окно со шторами
 rr(380,180,320,380,8);F('#F4F2EE',6);ctx.fillStyle='#8AC0E8';ctx.fillRect(394,194,292,352);circ(620,260,30);ctx.fillStyle='#FFF2B0';ctx.fill();for(let i=0;i<4;i++){rr(400+i*70,430-i*30,60,120+i*30,2);ctx.fillStyle='#A8C8D8';ctx.fill();}S([[540,194],[540,546]],6,'#F4F2EE');S([[394,370],[686,370]],6,'#F4F2EE');
 P([[350,160],[420,160],[400,600],[330,600]]);F('#C85A5A',4);P([[660,160],[730,160],[750,600],[680,600]]);F('#C85A5A',4);rr(330,150,420,20,6);F('#6A4A2A',3);
 // полки с книгами и рамками
 rr(30,320,280,18,4);F('#6A4A2A',3);books(40,320,7,38);rr(30,520,280,18,4);F('#6A4A2A',3);frame(50,420,70,100,'#7AB0D8');frame(140,430,60,90,'#E8A93A');plant(250,520,0.5);
 // часы, картина
 circ(880,260,56);F('#F4F2EE',5);S([[880,260],[880,226]],5);S([[880,260],[906,272]],5);frame(780,360,200,150,'#9AD48A');
 // ТВ-тумба и телевизор
 rr(760,900,280,180,10);F('#5A3A2A',5);rr(760,640,280,240,10);F('#141418',6);rr(776,656,248,208,4);ctx.fillStyle='#2A4A7A';ctx.fill();circ(900,760,40);ctx.fillStyle='#F2C83A';ctx.fill();
 for(let i=0;i<3;i++){rr(780+i*80,930,70,40,4);ctx.fillStyle=['#C83A3A','#3A9A4A','#2B7BE4'][i];ctx.fill();}
 // диван
 rr(20,980,520,140,40);F('#3A6A8A',6);rr(20,1100,520,180,30);F('#4A7A9A',6);rr(0,1060,70,240,30);F('#3A6A8A',6);rr(490,1060,70,240,30);F('#3A6A8A',6);rr(100,1040,120,90,30);F('#F2C83A',4);rr(320,1040,120,90,30);F('#E84A8A',4);
 // ковёр и игрушки на полу
 ell(560,1660,500,110);ctx.fillStyle='#B04A4A';ctx.fill();ell(560,1660,420,80);ctx.fillStyle='#D8A060';ctx.fill();
 toy(140,1560,0);toy(900,1520,1);toy(980,1740,2);rr(700,1760,140,40,6);F('#F2C83A',3);for(let i=0;i<5;i++){rr(300+i*30,1800,24,24,4);ctx.fillStyle=['#C83A3A','#2B7BE4','#3A9A4A','#F2C83A','#7A5AA8'][i];ctx.fill();}
 lampF(620,1360);plant(1010,1360,0.9);});}
function bgKitchen2(){cached('kitchen2',()=>{ctx.fillStyle='#F0E8D8';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=70)for(let y=640;y<1020;y+=70){rr(x,y,68,68,2);ctx.fillStyle=((x+y)/70)%2?'#DCEAF0':'#F4F8FA';ctx.fill();}
 floorWood(1380,'#B89A7A');
 // верхние шкафчики
 for(let i=0;i<4;i++){rr(20+i*260,150,240,320,8);F('#7AA88A',5);circ(20+i*260+200,420,10);F('#D8B45A',2);}
 // окно
 rr(380,500,320,120,6);F('#F4F2EE',4);ctx.fillStyle='#BCE0F4';ctx.fillRect(390,510,300,100);
 // холодильник с рисунками и магнитами
 rr(820,300,240,1080,20);F('#F4F2EE',6);S([[820,700],[1060,700]],5);rr(1030,420,14,140,6);F('#C8C4BC',3);rr(1030,760,14,200,6);F('#C8C4BC',3);
 rr(850,360,120,150,4);F('#FFF8E0',3);circ(890,420,24);ctx.fillStyle='#F2C83A';ctx.fill();P([[860,490],[900,450],[940,490]]);ctx.fillStyle='#3A9A4A';ctx.fill();
 rr(850,760,150,110,4);F('#FFF8E0',3);ctx.font='800 22px Montserrat';ctx.fillStyle='#E84A8A';ctx.textAlign='center';ctx.fillText('МАМА ♥ СОНЯ',925,820);
 [[990,380,'#C83A3A'],[880,560,'#2B7BE4'],[990,600,'#F2C83A'],[880,900,'#3A9A4A']].forEach(([x,y,c])=>{circ(x,y,16);F(c,3);});
 // плита, вытяжка, сковородки
 rr(20,1020,520,360,10);F('#DCDCD8',5);rr(40,1040,480,60,6);ctx.fillStyle='#141418';ctx.fill();for(let i=0;i<4;i++){circ(90+i*120,1070,22);ctx.lineWidth=4;ctx.strokeStyle='#5A5E66';ctx.stroke();}
 rr(60,1140,440,200,10);F('#2A2C34',4);rr(80,1160,400,120,6);ctx.fillStyle='rgba(255,140,60,0.25)';ctx.fill();
 P([[120,480],[440,480],[400,600],[160,600]]);F('#C8C4BC',5);
 rr(560,1020,240,360,10);F('#7AA88A',5);rr(580,1040,200,40,6);F('#C8C4BC',3);
 // полка со специями, часы
 rr(560,700,240,16,3);F('#5A3A2A',3);for(let i=0;i<6;i++){rr(570+i*38,640,30,60,6);ctx.fillStyle=['#C83A3A','#E8A93A','#3A9A4A','#F4F2EE','#7A5A3A','#F2C83A'][i];ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=OL;ctx.stroke();}
 circ(540,90,50);F('#F4F2EE',5);S([[540,90],[540,60]],5);S([[540,90],[566,100]],5);
 // стол со скатертью
 rr(100,1500,880,60,10);F('#E8E4DA',5);for(let x=110;x<970;x+=60){rr(x,1500,30,60,0);ctx.fillStyle='rgba(200,60,60,0.35)';ctx.fill();}rr(160,1560,30,360,6);F('#6A4A2A',4);rr(890,1560,30,360,6);F('#6A4A2A',4);});}
function bgSonyaRoom(){cached('sroom',()=>{ctx.fillStyle='#2A2440';ctx.fillRect(0,0,W,H);for(let i=0;i<40;i++){const x=rnd(i+900)*W,y=rnd(i+901)*1200;ctx.save();ctx.translate(x,y);ctx.rotate(rnd(i));P([[0,-14],[4,-4],[14,-4],[6,3],[9,14],[0,7],[-9,14],[-6,3],[-14,-4],[-4,-4]]);ctx.fillStyle='rgba(242,200,58,0.55)';ctx.fill();ctx.restore();}
 floorWood(1400,'#5A4A5A');
 // окно с луной
 rr(700,200,300,360,8);F('#E8E4DA',5);ctx.fillStyle='#0E1430';ctx.fillRect(712,212,276,336);circ(900,300,40);ctx.fillStyle='#F4EEC8';ctx.fill();P([[690,190],[760,190],[740,620],[670,620]]);F('#7A5AA8',4);P([[940,190],[1010,190],[1030,620],[960,620]]);F('#7A5AA8',4);
 // постеры, гирлянда
 rr(60,240,200,260,6);F('#F28AB4',4);circ(160,340,60);ctx.fillStyle='#F4F2EE';ctx.fill();ctx.font='900 30px Montserrat';ctx.fillStyle='#7A5AA8';ctx.textAlign='center';ctx.fillText('ЕДИНОРОГ',160,460);
 ctx.beginPath();ctx.moveTo(300,180);for(let x=300;x<=680;x+=20)ctx.lineTo(x,180+Math.sin((x-300)/380*Math.PI)*60);ctx.lineWidth=3;ctx.strokeStyle='#5A4A3A';ctx.stroke();for(let x=320;x<680;x+=40){circ(x,186+Math.sin((x-300)/380*Math.PI)*60,10);ctx.fillStyle=['#F2C83A','#F28AB4','#7AD4F4','#9AE88A'][(x/40)%4|0];ctx.fill();}
 // кровать
 rr(60,1080,700,90,20);F('#C8A0E8',5);rr(40,880,80,520,20);F('#E8E4DA',5);rr(700,980,70,420,20);F('#E8E4DA',5);rr(80,1160,660,160,20);F('#F4F2EE',5);rr(80,1120,240,120,40);F('#FFF8E0',5);
 for(let i=0;i<6;i++){circ(380+i*60,1230,14);ctx.fillStyle='#F28AB4';ctx.fill();}
 // тумбочка с ночником, игрушки, шкаф
 rr(800,1180,180,220,10);F('#E8E4DA',5);circ(890,1120,50);ctx.fillStyle='#F2C83A';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();
 toy(140,1600,0);toy(940,1640,1);toy(560,1760,2);rr(240,1500,280,120,30);ctx.fillStyle='#E84A8A';ctx.fill();
 rr(40,540,220,320,10);F('#F4F2EE',5);books(60,700,5,34);});}
function bgVeraRoom(){cached('vroom',()=>{wallpaper('#C8D4D8','rgba(80,100,110,0.2)');floorWood(1380,'#6A5A4A');
 rr(620,200,360,420,8);F('#F4F2EE',5);ctx.fillStyle='#BCD8E8';ctx.fillRect(634,214,332,392);P([[600,190],[680,190],[660,640],[580,640]]);F('#E8E4DA',4);P([[920,190],[1000,190],[1020,640],[940,640]]);F('#E8E4DA',4);
 // шкаф
 rr(30,220,300,1160,10);F('#8A6A4A',6);S([[180,220],[180,1380]],5);circ(160,800,10);F('#D8B45A',2);circ(200,800,10);F('#D8B45A',2);
 // кровать с покрывалом
 rr(360,1060,680,320,20);F('#E8E4DA',6);rr(360,1000,680,120,30);F('#5A7A9A',6);rr(380,980,200,90,30);F('#F4F2EE',5);
 // туалетный столик, зеркало, косметика, фото
 rr(780,700,240,300,10);F('#F4F2EE',5);rr(800,640,200,60,8);F('#C8A0A8',4);for(let i=0;i<4;i++){rr(810+i*44,600,24,40,6);ctx.fillStyle=['#C83A3A','#F2C83A','#E84A8A','#2A2A30'][i];ctx.fill();}
 frame(380,320,160,200,'#E8C8A8');ctx.font='700 20px Montserrat';ctx.fillStyle='#5A4A3A';ctx.textAlign='center';ctx.fillText('?',460,430);
 plant(560,1380,0.8);});}
function bgTimRoom(){cached('troom',()=>{ctx.fillStyle='#1E2234';ctx.fillRect(0,0,W,H);floorWood(1400,'#3A3440');
 rr(60,200,220,300,6);F('#C83A3A',4);ctx.font='900 40px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ROCK',170,370);rr(320,240,180,240,6);F('#2B7BE4',4);circ(410,340,50);ctx.fillStyle='#F2C83A';ctx.fill();
 rr(620,200,360,400,8);F('#D8D4CC',5);ctx.fillStyle='#0E1430';ctx.fillRect(632,212,336,376);for(let i=0;i<6;i++){rr(640+i*56,420-i*20,50,170+i*20,2);ctx.fillStyle='#141A30';ctx.fill();for(let j=0;j<4;j++)if(rnd(i*4+j)>0.4){rr(650+i*56,440-i*20+j*36,14,18,2);ctx.fillStyle='#F2C86A';ctx.fill();}}
 // стол, компьютер, лампа
 rr(40,1000,600,40,6);F('#5A4A3A',5);rr(60,1040,30,360,4);F('#5A4A3A',4);rr(590,1040,30,360,4);F('#5A4A3A',4);rr(160,720,320,220,10);F('#141418',6);rr(176,736,288,188,4);ctx.fillStyle='#2A6A4A';ctx.fill();rr(280,940,80,60,4);F('#2A2C34',4);rr(140,970,240,30,6);F('#2A2C34',4);
 books(480,1000,4,36);rr(680,1000,360,400,10);F('#3A4A6A',5);rr(680,960,360,70,20);F('#4A5A7A',5);
 for(let i=0;i<8;i++){rr(60+i*60,1500+((i*41)%80),40,20,6);ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fill();}});}
// ---------- СЦЕНЫ ----------
function N2b(t,lt){// Вера сама знает, где что лежит
 ctx.save();cam(lerp(1.0,1.06,lt/2.9),540,900);bgKitchen2();
 const open=ease(clamp((lt-0.3)/0.4,0,1));
 // дверца шкафчика открывается: внутри полки с кружками и банкой печенья
 rr(280,150,240,320,8);ctx.fillStyle='#F4EEE0';ctx.fill();S([[290,260],[510,260]],5,'#A88A6A');S([[290,370],[510,370]],5,'#A88A6A');
 [[320,'#F28AB4'],[380,'#4AC8E8'],[440,'#F2C83A']].forEach(([x,c])=>{rr(x-20,215,40,44,8);F(c,3);});rr(300,300,70,70,10);F('#C8E8F0',3);circ(335,320,10);ctx.fillStyle='#C8903A';ctx.fill();
 const took=lt>1.1;if(!took){rr(450,322,44,46,8);F('#F4F2EE',3);P([[466,322],[472,300],[478,322]]);ctx.fillStyle='#F2C83A';ctx.fill();}
 ctx.save();ctx.translate(520,150);ctx.scale(1-open*0.85,1);rr(-240,0,240,320,8);F('#7AA88A',5);ctx.restore();
 const up=lt<1.1?ease(clamp(lt/0.5,0,1)):1-ease(clamp((lt-1.1)/0.5,0,1));
 hero(430,1880,960,H_({look:[-14,4],lid:0.35,brow:'calm',mouth:'smile',tilt:0.04,arms:{r:mix2({e:[160,440],w:[90,600]},{e:[160,200],w:[80,-60],h:'palm'},up),l:{e:[-150,440],w:[-80,600]}}},VERA),t);
 if(took){const [hx,hy]=[430+lerp(80,90,up)*960/1100,1880-960+lerp(600,-60,up)*960/1100];rr(hx-22,hy-26,44,46,8);F('#F4F2EE',3);P([[hx-6,hy-26],[hx,hy-48],[hx+6,hy-26]]);ctx.fillStyle='#F2C83A';ctx.fill();}
 hero(760,1880,560,H_({look:[-12,-8],mouth:'grin',arms:MV.up(t)},SONYA),t);
 hero(990,1900,960,H_({look:[-14,-4],lid:0.1,brow:'sad',mouth:'o',tilt:-0.05},TIM),t);
 ctx.font='900 60px Montserrat';ctx.fillStyle='#F23B2E';ctx.textAlign='center';if(lt>1.2)ctx.fillText('?!',990,780);
 ctx.restore();vig(0.25,'40,20,10');}
function mix2(a,b,k){const L=(p,q)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)];return {e:L(a.e,b.e),w:L(a.w,b.w),h:k>0.5?(b.h||a.h):(a.h||b.h)};}
function oldPhoto(t){if(t<36.0)return;const k=easeOut(clamp((t-36.0)/0.5,0,1));ctx.save();ctx.translate(lerp(1300,560,k),900);ctx.rotate(lerp(0.5,0.08,k));
 rr(-260,-300,520,600,8);F('#FFFDF4',6);ctx.save();rr(-230,-270,460,440,4);ctx.clip();ctx.fillStyle='#E8D8C0';ctx.fillRect(-230,-270,460,440);
 // те же красные шторы и окно из нашей гостиной
 rr(-90,-240,180,200,6);F('#F4F2EE',4);ctx.fillStyle='#8AC0E8';ctx.fillRect(-82,-232,164,184);P([[-120,-250],[-80,-250],[-90,-10],[-130,-10]]);F('#C85A5A',3);P([[80,-250],[120,-250],[130,-10],[90,-10]]);F('#C85A5A',3);
 hero(0,640,820,H_({look:[0,6],lid:0.4,mouth:'smile',arms:{l:{e:[-130,330],w:[40,360],h:'palm'},r:{e:[130,330],w:[-30,330],h:'palm'}}},VERA),0);
 ell(10,100,80,44);F('#F4E8F0',4);circ(-40,88,28);F('#F6D2B6',3);
 ctx.fillStyle='rgba(200,150,80,0.18)';ctx.fillRect(-230,-270,460,440);ctx.restore();
 ctx.font='italic 700 34px Montserrat';ctx.fillStyle='#3A3A80';ctx.textAlign='center';ctx.fillText('Сонечка, 2 недели',0,240);ctx.restore();}

function N1(t,lt){// прощание в прихожей
 ctx.save();cam(lerp(1.0,1.06,lt/7.6),540,1000);bgHall();
 const leave=clamp((t-6.4)/1.2,0,1);
 hero(lerp(150,-250,ease(leave)),1880,960,H_({look:[14,2],mouth:t<6.4?'smile':'flat',walk:leave>0?t*10:undefined,arms:t>5.0&&t<6.4?{r:{e:[200,200],w:[260,40],h:'palm'}}:{r:{e:[150,440],w:[120,600],h:'fist'},l:{e:[-150,440],w:[-80,600],h:'fist'}}},DADN),t);
 rr(lerp(250,-150,ease(leave)),1700,120,180,14);F('#5A6A8A',5);rr(lerp(290,-110,ease(leave)),1660,40,40,8);F('#2A2A30',3);
 const hug=t>4.6&&t<6.0?Math.sin((t-4.6)/1.4*Math.PI):0;
 hero(lerp(390,-60,ease(leave)),1880,920,H_({look:[12,8],lean:hug*0.12,walk:leave>0?t*10:undefined,arms:hug>0.2?{r:{e:[200,380],w:[360,460],h:'palm'},l:{e:[-120,420],w:[60,500],h:'palm'}}:{l:{e:[-150,440],w:[-80,600]},r:{e:[150,440],w:[80,600]}}},MOMN),t);
 const jump=Math.abs(Math.sin(t*6))*(t<4.4?18:0);hero(580,1880-jump,560,H_({look:[-12,-6],mouth:'grin',arms:t<4.4?MV.up(t):{l:{e:[-150,440],w:[-80,600]},r:{e:[150,440],w:[80,600]}}},SONYA),t);
 hero(770,1880,940,H_({look:[-14,2],mouth:'smile',mouthOpen:lip('V',t),tilt:Math.sin(t*1.5)*0.02,arms:{l:{e:[-200,380],w:[-120,520],h:'palm'},r:{e:[150,440],w:[80,600]}}},VERA),t);
 hero(985,1900,960,H_({look:[-14,2],lid:0.35,brow:'angry',mouth:'flat',arms:{l:{e:[-170,440],w:[90,460],h:'fist'},r:{e:[170,440],w:[-90,470],h:'fist'}}},TIM),t);
 if(t>6.4){const k=clamp((t-6.4)/0.3,0,1);ctx.save();ctx.globalAlpha=k;rr(40,280,320,1100,8);F('#6A4A2A',6);rr(70,320,260,460,6);F('#7A5A3A',4);rr(70,820,260,500,6);F('#7A5A3A',4);rr(290,820,24,90,8);F('#D8B45A',3);ctx.restore();}
 ctx.restore();vig(0.35,'40,20,10');tag(0.2,t,'СУББОТА · 09:00',540,150,'#F2C83A');}
function N2(t,lt){// гостиная: Соня обожает Веру, Вера холодно смотрит на Тимура
 ctx.save();cam(lerp(1.0,1.08,lt/7.6),560,1100);bgLiving();
 const st=t>9.8&&t<11.4;// холодный взгляд
 hero(700,1840,960,H_({look:st?[-16,0]:[4,10],lid:st?0.55:0.3,brow:st?'angry':'calm',mouth:st?'flat':'smile',mouthOpen:0,tilt:st?-0.06:Math.sin(t*2)*0.03,arms:{l:{e:[-180,400],w:[-60,500],h:'palm'},r:{e:[180,400],w:[60,520],h:'palm'}}},VERA),t);
 const hop=Math.abs(Math.sin(t*7))*(t<9.8||t>11.6?24:0),hugk=t>10.0&&t<11.6?1:0;
 hero(hugk?640:560+Math.sin(t*3)*60,1860-hop,560,H_({look:[12,-8],mouth:t>11.6&&t<13.8?'o':'grin',mouthOpen:lip('S',t),arms:hugk?{l:{e:[-150,300],w:[60,280],h:'palm'},r:{e:[150,300],w:[260,280],h:'palm'}}:MV.up(t)},SONYA),t);
 // Тимур на диване: руки скрещены, телефон
 hero(170,1900,960,H_({look:st?[14,0]:[10,4],lid:0.35,brow:st?'sad':'angry',mouth:'flat',tilt:0.04,arms:{l:{e:[-170,440],w:[90,460],h:'fist'},r:{e:[170,440],w:[-90,470],h:'fist'}}},TIM),t);
 if(st){ctx.save();ctx.globalAlpha=0.5;S([[640,1020],[300,920]],4,'rgba(242,59,46,0.6)');ctx.restore();}
 ctx.restore();vig(0.3,'40,20,10');}
function N3(t,lt){// ночной коридор
 ctx.save();cam(lerp(1.15,1.3,lt/3.8),560,1100);bgHall();ctx.fillStyle='rgba(10,12,40,0.72)';ctx.fillRect(0,0,W,H);
 const dg=ctx.createLinearGradient(0,1360,0,1400);rr(820,560,200,820,6);F('#3A2A20',5);ctx.fillStyle='rgba(255,210,140,0.9)';ctx.fillRect(824,1366,192,14);const lg=ctx.createRadialGradient(920,1380,10,920,1380,260);lg.addColorStop(0,'rgba(255,210,140,0.45)');lg.addColorStop(1,'rgba(255,210,140,0)');ctx.fillStyle=lg;ctx.fillRect(600,1200,500,400);
 rr(870,640,100,60,6);F('#F28AB4',3);ctx.font='800 26px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('СОНЯ',920,680);
 const ph=lt*6,x=lerp(200,620,clamp(lt/3.2,0,1));hero(x,1900,1000,H_({look:[14,2],lid:0.5,brow:'sad',mouth:'flat',walk:lt<3.2?ph:undefined,stride:0.6,lean:0.04,arms:{r:{e:[150,400],w:[200,330],h:'fist'},l:{e:[-150,440],w:[-80,600]}}},TIM),t);
 const [cx,cy]=[x+200*1000/1100,1900-1000+330*1000/1100];rr(cx-26,cy-60,52,70,8);ctx.fillStyle='rgba(200,230,255,0.6)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();
 ctx.restore();vig(0.6,'0,0,20');tag(15.3,t,'НОЧЬ · 02:14',540,150,'#9AD4FF');}
function N4(t,lt){// в щёлку: Вера шепчет Соне
 ctx.fillStyle='#0A0810';ctx.fillRect(0,0,W,H);const gw=lerp(260,420,ease(clamp(lt/2,0,1)));
 ctx.save();ctx.beginPath();ctx.rect(540-gw/2,0,gw,H);ctx.clip();ctx.save();cam(1.25,560,1250);bgSonyaRoom();
 const g=ctx.createRadialGradient(890,1120,20,890,1120,600);g.addColorStop(0,'rgba(255,210,120,0.4)');g.addColorStop(1,'rgba(255,210,120,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 hero(470,1420,520,H_({lid:t<23.3?0.85:0.2,look:[12,-6],mouth:'flat',mouthOpen:lip('S',t),tilt:-0.25},SONYA),t);rr(300,1240,420,200,30);F('#F4F2EE',5);
 const turn=t>24.4?ease(clamp((t-24.4)/0.6,0,1)):0;
 hero(660,1700,960,H_({look:turn?[-4+turn*0,0]:[-14,6],lid:turn?0.15:0.45,brow:turn?'angry':'calm',mouth:turn?'smile':'smile',mouthOpen:lip('V',t),lean:-0.08*(1-turn),tilt:-0.1*(1-turn),arms:{l:{e:[-170,300],w:[-260,240+Math.sin(t*3)*20],h:'palm'},r:{e:[150,440],w:[80,600]}}},VERA),t);
 ctx.restore();ctx.fillStyle='rgba(255,190,110,0.1)';ctx.fillRect(0,0,W,H);ctx.restore();
 [[0,540-gw/2],[540+gw/2,W]].forEach(([a,b],i)=>{ctx.fillStyle='#2A1E18';ctx.fillRect(a,0,b-a,H);for(let y=140;y<H;y+=520){ctx.lineWidth=6;ctx.strokeStyle='rgba(255,255,255,0.05)';ctx.strokeRect(a+40,y,b-a-80,420);}
  const lg=ctx.createLinearGradient(i?a:b,0,i?a+120:b-120,0);lg.addColorStop(0,'rgba(255,190,110,0.35)');lg.addColorStop(1,'rgba(255,190,110,0)');ctx.fillStyle=lg;ctx.fillRect(Math.min(a,b),0,Math.abs(b-a),H);});
 rr(540-gw/2-50,500,30,70,10);F('#F28AB4',3);
 [0,1,2,3].forEach(i=>{rr(540-gw/2-64+Math.sin(t*20+i)*1.5,840+i*56,86,44,22);F(TIM.skin,4);});
 const back=t>24.6?ease(clamp((t-24.6)/0.8,0,1)):0;ctx.fillStyle=`rgba(0,0,0,${back*0.5})`;ctx.fillRect(0,0,W,H);
 vig(0.55,'0,0,0');if(t>24.4)pulse2(t,0.4);}
function N5(t,lt){// утро: блины
 ctx.save();cam(lerp(1.0,1.06,lt/2.6),560,1100);bgKitchen2();
 const flip=(t*1.4)%1,py=-Math.sin(flip*Math.PI)*260;
 hero(300,1880,960,H_({look:[6,-6],mouth:'smile',tilt:Math.sin(t*4)*0.04,arms:{r:{e:[200,360],w:[330,300+Math.sin(flip*Math.PI*2)*-40],h:'fist'},l:{e:[-150,440],w:[-80,600]}}},VERA),t);
 const [px,pyy]=[300+330*960/1100,1880-960+300*960/1100];S([[px,pyy],[px+120,pyy-10]],12,'#2A2A30');ell(px+190,pyy-10,80,20);F('#2A2A30',4);ell(px+190,pyy-14+py,64,14);F('#E8B860',3);
 for(let i=0;i<4;i++){const d=(t*0.7+i/4)%1;circ(px+150+i*20,pyy-60-d*200,10+d*18);ctx.fillStyle=`rgba(255,255,255,${0.35*(1-d)})`;ctx.fill();}
 rr(560,1440,300,40,20);F('#F4F2EE',4);for(let i=0;i<5;i++){ell(710,1440-i*12,120,16);F('#E8B860',3);}
 hero(800,1880,560,H_({look:[-10,4],mouth:'grin',tilt:Math.sin(t*5)*0.05,arms:{r:{e:[150,300],w:[100,160],h:'fist'},l:{e:[-150,440],w:[-80,600]}}},SONYA),t);
 hero(1000,1900,960,H_({look:[-14,2],lid:0.4,brow:'angry',mouth:'flat'},TIM),t);
 ctx.restore();vig(0.25,'40,20,10');tag(26.7,t,'УТРО · 08:10',540,150,'#F2C83A');}
function N6(t,lt){// душ шумит, Тимур крадётся
 ctx.save();cam(lerp(1.0,1.08,lt/2.8),560,1100);bgHall();ctx.fillStyle='rgba(20,30,60,0.25)';ctx.fillRect(0,0,W,H);
 rr(820,560,200,820,6);F('#E8E4DA',5);rr(860,620,120,80,6);F('#7AB0D8',3);ctx.font='800 22px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ВАННАЯ',920,670);
 for(let i=0;i<6;i++){const d=(t*0.5+i/6)%1;ell(840+rnd(i)*160,1370-d*300,40+d*60,18+d*20);ctx.fillStyle=`rgba(230,240,255,${0.35*(1-d)})`;ctx.fill();}
 ctx.fillStyle='rgba(200,230,255,0.6)';ctx.fillRect(824,1366,192,12);
 const ph=lt*4,x=lerp(150,560,clamp(lt/2.6,0,1));hero(x,1900,1000,H_({look:[14,0],lid:0.1,brow:'sad',mouth:'flat',walk:ph,stride:0.5,lean:0.1,tilt:0.04,arms:{r:{e:[200,380],w:[160,250],h:'point'},l:{e:[-200,380],w:[-260,470],h:'palm'}}},TIM),t);
 ctx.restore();vig(0.4,'0,0,20');}
function N7(t,lt){// сумка
 ctx.save();cam(lerp(1.0,1.1,ease(lt/4)),540,1000);bgVeraRoom();ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);
 // сумка на кровати
 rr(260,900,560,420,40);F('#7A3A2A',8);rr(300,860,480,100,30);ctx.fillStyle='#2A1410';ctx.fill();S([[300,900],[780,900]],8,'#D8B45A');P([[380,900],[540,700],[700,900]]);ctx.lineWidth=14;ctx.strokeStyle='#5A2A1A';ctx.stroke();
 // вещи вылетают
 const it=[[32.6,'#C83A3A',-0.4,160,560],[32.9,'#2A2A30',0.3,860,560]];it.forEach(([t0,c,a,x,y])=>{if(t>t0){const k=easeOut(clamp((t-t0)/0.4,0,1));ctx.save();ctx.translate(lerp(540,x,k),lerp(900,y,k));ctx.rotate(a*k*3);rr(-50,-24,100,48,8);F(c,4);ctx.restore();}});
 if(t>33.2){const k=easeOut(clamp((t-33.2)/0.5,0,1));ctx.save();ctx.translate(540,lerp(900,620,k));ctx.rotate(-0.06);ctx.scale(lerp(0.4,1,k),lerp(0.4,1,k));rr(-300,-180,600,360,10);F('#F0E8C8',6);rr(-280,-160,560,320,6);ctx.lineWidth=4;ctx.strokeStyle='#B8A060';ctx.stroke();ctx.font='900 32px Montserrat';ctx.fillStyle='#5A4A2A';ctx.textAlign='center';ctx.fillText('СВИДЕТЕЛЬСТВО',0,-100);ctx.fillText('О РОЖДЕНИИ',0,-60);ctx.font='900 50px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('Соня',0,20);ctx.font='700 28px Montserrat';ctx.fillText('2020 г.р.',0,70);circ(200,110,40);ctx.lineWidth=4;ctx.strokeStyle='rgba(43,95,168,0.6)';ctx.stroke();ctx.restore();}
 if(t>34.6){[0,1].forEach(i=>{const k=easeOut(clamp((t-34.6-i*0.2)/0.4,0,1));ctx.save();ctx.translate(lerp(540,300+i*480,k),lerp(900,1140,k));ctx.rotate((i?0.12:-0.12)*k);rr(-200,-90,400,180,10);F('#F4F2EE',5);rr(-200,-90,400,50,10);ctx.fillStyle='#C83A3A';ctx.fill();ctx.font='900 30px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ЖД БИЛЕТ',0,-55);ctx.font='800 26px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('МОСКВА → ???',0,0);ctx.fillText('ЗАВТРА · 06:40',0,40);ctx.fillText(i?'место 14':'место 13',0,76);ctx.restore();});}
 // руки
 const dig=Math.sin(t*10)*20;[[360+dig,1360],[720-dig,1360]].forEach(([x,y],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(i?-0.4:0.4);rr(-50,-90,100,140,40);F(TIM.skin,5);rr(-80,30,160,200,40);F(TIM.top,6);ctx.restore();});
 ctx.restore();oldPhoto(t);vig(0.45);if(t>34.6)pulse2(t,0.35);}
function N8(t,lt){// Вера в дверях
 ctx.save();cam(lerp(1.15,1.25,lt/4.4),560,1080);bgVeraRoom();
 const spin=ease(clamp(lt/0.25,0,1));
 // дверной проём
 rr(560,320,440,1100,6);F('#3A2A20',6);ctx.fillStyle='#1A1420';ctx.fillRect(576,336,408,1060);
 hero(780,1880,1000,H_({look:[-8,2],lid:0.25,brow:'calm',mouth:'smile',mouthOpen:lip('V',t),tilt:-0.08+Math.sin(t*1.5)*0.03,arms:{l:{e:[-170,380],w:[-140,250],h:'palm'},r:{e:[200,380],w:[260,240],h:'palm'}}},VERA),t);
 // полотенце на голове, капли
 ell(780,1880-1000+40,120,60);F('#F4F2EE',5);for(let i=0;i<3;i++){const d=(t*0.9+i/3)%1;ell(720+i*60,1880-1000+160+d*200,5,8);ctx.fillStyle=`rgba(150,200,255,${1-d})`;ctx.fill();}
 hero(300,1900,1000,H_({look:[14,0],lid:0,brow:'up',mouth:'o',lean:-0.08*spin,tilt:-0.06*spin,arms:{l:{e:[-180,300],w:[-250,160],h:'palm'},r:{e:[180,300],w:[300,170],h:'palm'}}},TIM),t);
 // билеты падают
 for(let i=0;i<2;i++){const d=clamp(lt/1.2,0,1);ctx.save();ctx.translate(380+i*140,1300+d*500);ctx.rotate(d*3+i);rr(-60,-30,120,60,6);F('#F4F2EE',3);rr(-60,-30,120,16,6);ctx.fillStyle='#C83A3A';ctx.fill();ctx.restore();}
 sweat(260,1080,t,0.8);ctx.restore();vig(0.45,'20,0,0');pulse2(t,0.4);}
function phoneMsg(t){// экран телефона
 rr(250,280,580,1240,70);F('#141418',8);ctx.save();rr(274,310,532,1180,46);ctx.clip();
 if(t<44.7){ctx.fillStyle='#1E2A44';ctx.fillRect(274,310,532,1180);circ(540,620,110);ctx.fillStyle='#E8E4DA';ctx.fill();ctx.font='900 110px Montserrat';ctx.fillStyle='#5A4A3A';ctx.textAlign='center';ctx.fillText('М',540,660);
  ctx.font='900 54px Montserrat';ctx.fillStyle='#fff';ctx.fillText('Мама ♥',540,820);ctx.font='700 32px Montserrat';ctx.fillStyle=t>42.4?'#F23B2E':'#9AB4D8';ctx.fillText(t>42.4?'Абонент недоступен':'Вызов'+'.'.repeat(1+Math.floor(t*3)%3),540,880);
  circ(540,1300,70);ctx.fillStyle='#F23B2E';ctx.fill();rr(500,1290,80,20,8);ctx.fillStyle='#fff';ctx.fill();}
 else{ctx.fillStyle='#EEF0F4';ctx.fillRect(274,310,532,1180);rr(274,310,532,150,0);ctx.fillStyle='#5A7AA8';ctx.fill();ctx.font='900 44px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('Мама ♥',380,410);circ(330,395,34);F('#E8E4DA',3);
  const k=easeOut(clamp((t-44.7)/0.4,0,1));ctx.save();ctx.globalAlpha=k;rr(300,520,460,170,30);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#D0D4DA';ctx.stroke();ctx.font='800 42px Montserrat';ctx.fillStyle='#141418';ctx.fillText('Слушайся Веру.',330,590);ctx.fillStyle=t>45.4?'#C62828':'#141418';ctx.fillText('Мама.',330,650);ctx.font='700 24px Montserrat';ctx.fillStyle='#8A8E96';ctx.fillText('02:47',680,670);ctx.restore();
  if(t>45.4){const kk=easeOut(clamp((t-45.4)/0.3,0,1));ctx.save();ctx.globalAlpha=kk;ctx.lineWidth=8;ctx.strokeStyle='#F23B2E';ctx.beginPath();ctx.ellipse(400,636,90,40,0,0,Math.PI*2);ctx.stroke();ctx.restore();}}
 ctx.restore();}
function N9(t,lt){ctx.save();bgTimRoom();ctx.fillStyle='rgba(0,0,10,0.45)';ctx.fillRect(0,0,W,H);
 const z=t>45.0?lerp(1.0,1.18,ease(clamp((t-45)/2.4,0,1))):1.0;cam(z,540,800);
 const sh=t>44.7&&t<45.5?Math.sin(t*60)*8:0;ctx.translate(sh,0);phoneMsg(t);
 // руки держат телефон
 [[250,1360],[830,1360]].forEach(([x,y],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(i?-0.3:0.3);rr(-50,-80,100,150,40);F(TIM.skin,5);rr(-90,40,180,240,40);F(TIM.top,6);ctx.restore();});
 ctx.restore();
 // тень Веры в дверях
 if(t>45.6){const k=clamp((t-45.6)/0.6,0,1);ctx.save();ctx.globalAlpha=k*0.9;ctx.fillStyle='#05040A';circ(960,560,60);ctx.fill();rr(900,620,120,900,40);ctx.fill();ell(960,520,90,40);ctx.fill();ctx.restore();}
 vig(0.6,'0,0,10');if(t>45)pulse2(t,0.45);tag(40.5,t,'НОЧЬ · 02:45',540,150,'#9AD4FF');}
function N10(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('НЯНЯ · СЕРИЯ 1',540,1220);ctx.restore();}
const SC=[[0,N1,0],[7.6,N2,0],[13.9,N2b,0],[16.8,N3,1.6],[20.6,N4,1.6],[28.2,N5,1.6],[30.8,N6,1.6],[33.6,N7,1.6],[42.5,N8,6.5],[46.9,N9,6.5],[54.5,N10,6.5]];
const SUBY=[1180,1180,1180,1180,1640,1180,1180,1640,1300,1700,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];
 RT=t;const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t-SC[i][2],lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
