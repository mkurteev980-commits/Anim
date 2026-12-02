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
