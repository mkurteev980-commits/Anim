let LIPX=__LIPX__;
const TIM={top:'#5A5E6A',topT:'jacket',inner:'#C83A3A',bot:'#2A3E62',shoe:'#F2F0EA',sneaker:true,hair:'#1A1416',hairS:'messy',skin:'#EEC6A4',iris:'#4A3A2A',lid:0.25,brow:'calm',mouth:'flat',ears:true,glasses:true,wf:0.95};
const SONYA={top:'#F28AB4',topT:'tshirt',inner:'#F4F2EE',bot:'#E85A8A',botT:'skirt',tights:'#F4F2EE',shoe:'#E85A8A',hair:'#8A5A3A',hairS:'pony',skin:'#F6D2B6',iris:'#4A7AB0',lid:0.1,brow:'up',mouth:'grin',lashes:true,blush:true,freckles:true,wf:0.9};
const VERA={top:'#D8C4A8',topT:'cardigan',inner:'#F4F2EE',bot:'#5A4A6A',botT:'longskirt',tights:'#E8C8B0',shoe:'#3A2A2A',hair:'#E8C87A',hairS:'pony',skin:'#F4D0B4',iris:'#5A9AC8',lid:0.3,brow:'calm',mouth:'smile',lashes:true,lips:'#C85A6A',earrings:true,wf:0.95};
const MOMN={top:'#E8E4DA',topT:'blazer',inner:'#2A2A34',bot:'#E8E4DA',shoe:'#C8A070',hair:'#1A1416',hairS:'long',skin:'#E8BC98',iris:'#3A2A1A',lid:0.4,brow:'calm',mouth:'smile',lashes:true,lips:'#9A2A3A',earrings:true,glasses:true,wf:0.95};
const GALYA={top:'#7AA8C8',topT:'cardigan',inner:'#F4E8E8',bot:'#8A6A9A',botT:'longskirt',tights:'#E8C8B0',shoe:'#C83A3A',hair:'#C8C4BC',hairS:'bun',skin:'#EAC0A0',iris:'#5A6A7A',lid:0.45,brow:'up',mouth:'flat',glasses:true,wrinkles:true,earrings:true,wf:1.15};
const DADN={top:'#4A6A9A',topT:'cardigan',inner:'#E8E4DA',tie:'#2A3446',bot:'#8A7A5A',shoe:'#5A3A20',hair:'#9A5A2A',hairS:'curly',beard:'#9A5A2A',skin:'#F0C9A8',iris:'#4A7A4A',lid:0.3,brow:'up',mouth:'grin',ears:true,freckles:true,wf:1.0};
let RT=0;const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(RT*30)])||0;
const H_=(o,b)=>Object.assign({},b,o);
const LINES=[
 [0.5,4.5,'«НЕ СПИТСЯ, ТИМОША?|МАМА ЖЕ НАПИСАЛА —|*СЛУШАЙСЯ МЕНЯ.»'],[5.0,6.1,'«ТЕЛЕФОН. *СЮДА.»'],
 [7.8,11.3,'ОНА ЗАБРАЛА МОЙ ТЕЛЕФОН.|А ПОЕЗД — В *6:40.'],[11.8,14.35,'Я ПОШЁЛ К ДОМАШНЕМУ.|ПРОВОД БЫЛ *ПЕРЕРЕЗАН.'],
 [15.1,16.5,'ОСТАВАЛАСЬ ТОЛЬКО *СОСЕДКА.'],[18.4,21.15,'«ТИМУРКА? ТЫ ЧЕГО|В *ТРИ ЧАСА НОЧИ?»'],
 [21.4,24.65,'«БАБА ГАЛЯ, МОЖНО ПОЗВОНИТЬ?|НЯНЯ ХОЧЕТ *УКРАСТЬ СОНЮ!»'],[24.9,30.7,'«ВЕРА? ТАК ОНА *НЕ НЯНЯ, МИЛОК.|ОНА ТУТ ШЕСТЬ ЛЕТ НАЗАД ЖИЛА.|С *ЖИВОТИКОМ.»'],
 [30.9,34.8,'«А ПОТОМ МАЛЫШКУ У НЕЁ *ЗАБРАЛИ.|ТВОИ МАМА С ПАПОЙ.»'],[35.2,37.3,'«ПАП! ВЕРА ХОЧЕТ|*УВЕЗТИ СОНЮ!»'],
 [37.6,41.8,'«ТИМУР… НЕ МЕШАЙ ЕЙ.|ТАК НАДО.|ОНА *ИМЕЕТ ПРАВО.»'],[42.1,45.3,'ПАПА *ЗНАЛ. ВСЕ ЗНАЛИ.|КРОМЕ МЕНЯ.'],
 [45.8,48.9,'В ГРАФЕ «МАТЬ»|БЫЛО НАПИСАНО… *ВЕРА.'],[51.1,54.85,'«ТЕПЕРЬ ТЫ ЗНАЕШЬ, ТИМОША.|СОНЯ — *МОЯ ДОЧЬ.»'],[55.1,58.0,'«СОНЕЧКА, ОБУВАЙСЯ.|МЫ *УЕЗЖАЕМ.»'],
];
__SUBS__
__FX__
const HITS=[[5.0,8],[13.0,12],[17.2,6],[17.7,6],[18.2,8],[31.5,10],[37.6,8],[47.4,14],[50.7,18],[55.1,10],[58.6,16]];
const WORDS=[[6.3,'ВЖУХ',700,600,'#9AD4FF',0.08],[13.0,'ЧИК!',780,700,'#F23B2E',-0.1],[15.3,'СКРИП…',300,600,'#9AD4FF',-0.06],[17.2,'ТУК-ТУК',760,560,'#F2D23A',0.08],[18.4,'МЯУ',260,1500,'#F2D23A',-0.1],[35.0,'ПИК-ПИК',820,1120,'#9AD4FF',0.06],[50.7,'СКРИИИП',540,520,'#F23B2E',0.04],[55.4,'ТОП-ТОП',820,1500,'#F28AB4',-0.06]];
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
