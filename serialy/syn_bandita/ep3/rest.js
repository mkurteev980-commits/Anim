let LIPX=__LIPX__;const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
__B1__
const LINES=[
 [0.3,1.79,'ТЫ ТАК И НЕ ОТВЕТИЛ *ЛИЗЕ.'],[2.29,4.01,'ВСЮ НОЧЬ СМОТРЕЛ|НА ЭТО *СООБЩЕНИЕ.'],
 [4.58,6.46,'УТРОМ БАТЯ УЕЗЖАЕТ|РАНЬШЕ ОБЫЧНОГО.'],[6.84,8.02,'*БОРИС ВСТАЁТ У ДВЕРИ.'],
 [8.4,9.75,'«СИДИ ДОМА, *МАЛОЙ.»'],[10.17,11.19,'«ПРИКАЗ *ГРОМА.»'],
 [11.75,13.13,'НО ТЫ ВЫЛЕЗАЕШЬ|ЧЕРЕЗ *ОКНО —'],[13.13,14.49,'И ЕДЕШЬ НА *ЗАВОДСКУЮ.'],
 [16.25,18.21,'СТАРЫЙ СКЛАД.|РЖАВЫЕ ВОРОТА.'],[18.65,19.91,'ВНУТРИ — *ГОЛОСА.'],
 [20.4,21.94,'«ТЫ ОБЕЩАЛ|ПРИЙТИ *ОДИН,'],[22.18,22.58,'КОВАЛЬ.»'],
 [23.0,24.96,'«Я И ПРИШЁЛ ОДИН, ГРОМОВ.»'],[25.44,25.9,'«*ПОЧТИ.»'],
 [26.44,27.84,'ТЫ ПРЯЧЕШЬСЯ ЗА *ЯЩИКАМИ.'],[28.16,30.0,'БАТЯ И МАЙОР —|ЛИЦОМ К *ЛИЦУ.'],
 [30.64,32.3,'И ТУТ ПОД НОГОЙ|ХРУСТИТ *СТЕКЛО.'],
 [33.04,33.68,'«КТО *ТАМ?!»'],[34.12,34.6,'«*ВЫХОДИ!»'],
 [35.32,36.78,'ФОНАРЬ БЬЁТ|ПРЯМО В *ГЛАЗА.'],[37.38,39.7,'А ИЗ-ЗА СПИНЫ МАЙОРА|ВЫХОДИТ… *ЛИЗА.'],
 [40.4,40.92,'«*МАКС?..»'],[41.32,42.66,'«ТЫ ЧТО ЗДЕСЬ ДЕЛАЕШЬ?»'],
];
__B2__
__FX__
__MV__
const HITS=[[6.3,14],[12.95,22],[16.3,8],[31.5,20],[33.0,14],[35.25,10],[38.7,10]];
const WORDS=[[6.3,'ХЛОП!',620,900,'#F2D23A',-0.1],[11.8,'СКРИП…',760,700,'#C9A24A',0.08],[12.95,'БУХ!',520,1500,'#F23B2E',-0.12],[13.4,'ПШШ!',780,1050,'#9AD4FF',0.1],[16.3,'СКРИИИП',540,900,'#C9A24A',-0.06],[31.5,'ХРУСТЬ!',560,1150,'#F23B2E',-0.1],[35.25,'ЩЁЛК!',760,700,'#F2D23A',0.12]];
// ---------- ФОНЫ СЕРИИ 3 ----------
function bedroom(t){cached('bedroom',()=>{ctx.fillStyle='#1E2440';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=80){ctx.fillStyle=(x/80)%2?'#222A48':'#20274A';ctx.fillRect(x,0,80,1400);}
 // окно с ночным городом
 rr(600,140,420,520,10);F('#3A3020',10);rr(620,160,380,480,4);ctx.fillStyle='#0E1430';ctx.fill();for(let i=0;i<12;i++){const x=630+i*32,h=120+rnd(i)*260;ctx.fillStyle='#161C3A';ctx.fillRect(x,640-h,28,h);for(let y=650-h;y<630;y+=24)if(rnd(x+y)>0.6){ctx.fillStyle='#F2D58A';ctx.fillRect(x+8,y,8,10);}}circ(940,230,34);ctx.fillStyle='#EEE8D0';ctx.fill();S([[810,160],[810,640]],8,'#3A3020');S([[620,400],[1000,400]],8,'#3A3020');
 // постеры, полка, гирлянда
 rr(80,180,220,300,6);F('#C62828',6);ctx.font='900 48px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('FC',190,300);ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillText('ZENIT',190,350);
 rr(340,220,200,260,6);F('#2E7A5A',6);circ(440,330,60);F('#F2D23A',5);
 ctx.fillStyle='#5A3A26';ctx.fillRect(60,560,480,20);for(let i=0;i<7;i++){rr(80+i*62,470,44,90,6);F(['#C62828','#2B3F86','#F2D23A','#3E6A4A','#8A5AA8','#C98A3A','#5AA0E8'][i],4);}
 for(let i=0;i<14;i++){const x=40+i*75,y=110+Math.sin(i*0.9)*20;circ(x,y,9);ctx.fillStyle=['#FF5A5A','#FFD25A','#5AD0FF','#7AFF8A'][i%4];ctx.fill();}
 ctx.beginPath();ctx.moveTo(40,110);for(let i=0;i<14;i++)ctx.lineTo(40+i*75,110+Math.sin(i*0.9)*20);ctx.lineWidth=3;ctx.strokeStyle='#141414';ctx.stroke();
 // стол с ноутбуком и лампой
 rr(620,860,420,30,6);F('#6A4A32',5);S([[650,890],[650,1250]],14,'#4A3222');S([[1010,890],[1010,1250]],14,'#4A3222');rr(700,760,220,100,8);F('#2A2A30',5);rr(712,770,196,80,4);ctx.fillStyle='#3A7AD0';ctx.fill();S([[960,860],[1000,760]],8,'#2A2A30');ell(1000,750,40,18);F('#F2D23A',4);
 // кровать
 ctx.fillStyle='#2A2638';ctx.fillRect(0,1400,W,H-1400);rr(-40,1180,760,420,30);F('#3A2E2A',8);rr(-20,1220,720,200,30);F('#C9D4E8',6);rr(20,1240,240,120,40);F('#F4F2EE',5);
 rr(-20,1330,720,240,30);F('#2B3F86',6);for(let i=0;i<5;i++)S([[40+i*140,1350],[20+i*140,1560]],5,'rgba(255,255,255,0.15)');
 ell(860,1560,140,26);F('#5A3A26',4);});}
function hallBig(t){cached('hallbig',()=>{ctx.fillStyle='#E8DCC4';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=180){ctx.strokeStyle='rgba(150,120,80,0.35)';ctx.lineWidth=4;ctx.strokeRect(x+20,240,140,1100);}
 ctx.fillStyle='#C9A24A';ctx.fillRect(0,200,W,24);ctx.fillRect(0,1330,W,20);
 // люстра
 S([[540,0],[540,120]],6,'#8A6A2A');ell(540,150,170,40);F('#E8C860',5);for(let i=-3;i<=3;i++){S([[540+i*50,150],[540+i*50,210]],4,'#E8C860');circ(540+i*50,220,12);ctx.fillStyle='#FFF2C0';ctx.fill();}
 // массивная дверь
 rr(330,420,420,920,10);F('#4A2A1A',10);rr(360,450,170,860,6);F('#5A3422',5);rr(550,450,170,860,6);F('#5A3422',5);circ(520,900,14);F('#E8C860',4);circ(560,900,14);F('#E8C860',4);
 // картины, растение, вешалка, зеркало
 rr(60,420,220,280,8);F('#C9A24A',8);rr(80,440,180,240,4);ctx.fillStyle='#3E6A8A';ctx.fill();P([[80,680],[160,540],[260,680]]);ctx.fillStyle='#2E4A3A';ctx.fill();
 rr(820,440,200,300,100);F('#C9A24A',8);rr(840,460,160,260,80);ctx.fillStyle='#9AB8D0';ctx.fill();
 rr(830,1120,140,200,20);F('#8A5A3A',6);for(let i=0;i<7;i++){ctx.save();ctx.translate(900,1120);ctx.rotate(-1+i*0.33);ell(0,-120,26,110);F('#3E7A44',5);ctx.restore();}
 // пол-мрамор
 ctx.fillStyle='#F2EEE6';ctx.fillRect(0,1350,W,H-1350);for(let x=-200;x<W+200;x+=160){S([[x,1350],[x-(x-540)*0.6,H]],4,'rgba(120,110,100,0.25)');}for(let y=1420;y<H;y+=110)S([[0,y],[W,y]],4,'rgba(120,110,100,0.25)');
 rr(260,1600,560,120,60);F('#8A1E2E',6);rr(290,1620,500,80,40);ctx.lineWidth=6;ctx.strokeStyle='#E8C860';ctx.stroke();});}
function houseOut(t){cached('houseout',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8AA4C8');g.addColorStop(1,'#E8C8A0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#D8C4A4';ctx.fillRect(0,0,W,1500);for(let y=0;y<1500;y+=60)for(let x=((y/60)%2)*60;x<W;x+=120){ctx.strokeStyle='rgba(140,110,80,0.35)';ctx.lineWidth=3;ctx.strokeRect(x,y,120,60);}
 rr(300,300,480,560,10);F('#F4F2EE',12);rr(330,330,420,500,4);ctx.fillStyle='#2A3040';ctx.fill();S([[540,330],[540,830]],10,'#F4F2EE');
 rr(270,860,540,40,8);F('#C9C4BA',6);for(let i=0;i<6;i++){circ(320+i*90,850,26);F(['#E84A5A','#F2D23A','#E84A5A','#F2A23A','#E84A5A','#F2D23A'][i],4);}
 S([[920,0],[920,1500]],22,OL);S([[920,0],[920,1500]],14,'#9AA0A8');for(let y=100;y<1500;y+=200)rr(905,y,30,16,4);
 ctx.fillStyle='#5A7A4A';ctx.fillRect(0,1500,W,H-1500);bush(150,1520,1.1,'#3E6A44','#4E7A54');bush(900,1540,1.0,'#3E6A44','#4E7A54');
 for(let i=0;i<40;i++){ctx.beginPath();const x=rnd(i)*W,y=1560+rnd(i+3)*340;ctx.moveTo(x,y);ctx.lineTo(x+6,y-30);ctx.lineWidth=5;ctx.strokeStyle='#4E8A44';ctx.stroke();}});}
function busScene(t,lt){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#9AB4D4');g.addColorStop(1,'#E8D8C0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 lay2(lt*500,1400,()=>{for(let i=0;i<6;i++){const x=i*240,h=500+rnd(i)*500;rr(x,1300-h,200,h,4);F(['#B8A890','#A89880','#C8B8A0'][i%3],5);for(let y=1300-h+40;y<1260;y+=80)for(let c=0;c<3;c++){rr(x+20+c*60,y,40,50,3);ctx.fillStyle=rnd(i+y+c)>0.5?'#5A7AA0':'#3A4A60';ctx.fill();}}});
 lay2(lt*900,1400,()=>{for(let i=0;i<5;i++){S([[i*300+80,1450],[i*300+80,900]],12,'#5A6070');}});
 ctx.fillStyle='#4A4E58';ctx.fillRect(0,1450,W,H-1450);
 // автобус
 const bx=lerp(-60,40,ease(clamp(lt/1,0,1)));ctx.save();ctx.translate(bx,0);rr(40,900,1000,560,40);F('#F2C23A',8);ctx.fillStyle='#E8A82A';ctx.fillRect(40,1300,1000,60);
 for(let i=0;i<4;i++){rr(90+i*230,960,200,200,14);F('#2A3448',6);}ctx.font='900 50px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('№ 12 · ЗАВОДСКАЯ',540,1250);
 circ(240,1460,70);F('#141414',6);circ(840,1460,70);F('#141414',6);
 ctx.save();rr(320,960,200,200,14);ctx.clip();ctx.fillStyle='#2A3448';ctx.fillRect(320,960,200,200);hero(420,1520,640,P_(MAX,{look:[12,2],lid:0.3,brow:'angry',mouth:'flat',tilt:Math.sin(t*6)*0.02}),t);ctx.restore();
 ctx.restore();}
function warehouseOut(t){cached('whout',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5A6478');g.addColorStop(1,'#A89A8A');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<5;i++){ell(rnd(i)*W,160+rnd(i+2)*200,260,60);ctx.fillStyle='rgba(70,76,94,0.5)';ctx.fill();}
 // трубы завода на фоне
 [[120,260],[260,320],[960,240]].forEach(([x,y])=>{rr(x-30,y,60,700,4);F('#7A6A5A',5);S([[x-30,y+60],[x+30,y+60]],6,'#C62828');S([[x-30,y+90],[x+30,y+90]],6,'#F4F2EE');for(let k=0;k<4;k++){circ(x+20+k*30,y-30-k*50,40+k*12);ctx.fillStyle=`rgba(200,200,210,${0.5-k*0.1})`;ctx.fill();}});
 // склад
 P([[60,700],[540,520],[1020,700],[1020,1450],[60,1450]]);F('#7A5A44',8);for(let x=80;x<1020;x+=46)S([[x,720-Math.abs(x-540)*0.37+20],[x,1450]],4,'rgba(0,0,0,0.25)');
 for(let i=0;i<10;i++){ell(rnd(i+5)*900+90,800+rnd(i+6)*600,40+rnd(i)*50,20);ctx.fillStyle='rgba(150,70,30,0.45)';ctx.fill();}
 rr(380,820,320,90,8);F('#2B3F86',6);ctx.font='900 54px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('СКЛАД № 3',540,884);
 // забор с колючкой и ворота
 for(let x=0;x<W;x+=60){if(x>300&&x<780)continue;S([[x,1250],[x,1500]],8,'#5A6070');}S([[0,1260],[W,1260]],6,'#5A6070');for(let x=0;x<W;x+=24){S([[x,1245],[x+12,1232]],3,'#8A8A92');S([[x+12,1232],[x+24,1245]],3,'#8A8A92');}
 ctx.fillStyle='#4A4440';ctx.fillRect(0,1500,W,H-1500);for(let i=0;i<8;i++){ell(rnd(i+20)*W,1600+rnd(i+21)*280,90,20);ctx.fillStyle='rgba(120,140,170,0.35)';ctx.fill();}
 rr(860,1540,120,40,6);F('#7A6A5A',4);for(let i=0;i<4;i++){circ(120+i*30,1580-i*4,14);F('#9A6A3A',3);}});}
function gateW(open){for(let k=0;k<2;k++){const s=k?-1:1,x0=k?780:300;ctx.save();ctx.translate(x0,1200);ctx.scale(s*(1-open*0.55),1);rr(0,0,240,300,4);F('#8A5A3A',6);for(let i=1;i<8;i++)S([[i*30,0],[i*30,300]],4,'#6A3A22');S([[0,150],[240,150]],6,'#6A3A22');ctx.restore();}}
function crow(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,0,26,16);F('#141418',3);circ(22,-10,10);F('#141418',3);P([[30,-10],[44,-6],[30,-4]]);ctx.fillStyle='#E8B030';ctx.fill();const f=Math.sin(t*6)*0.3;ctx.save();ctx.rotate(f);P([[-4,-6],[-40,-30],[-20,0]]);ctx.fillStyle='#141418';ctx.fill();ctx.restore();ctx.restore();}
function warehouseIn(t){cached('whin',()=>{ctx.fillStyle='#2A2624';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=120){ctx.fillStyle=(x/120)%2?'#34302C':'#302C28';ctx.fillRect(x,0,120,1400);}
 // балки
 for(let i=0;i<3;i++){S([[0,120+i*140],[W,60+i*140]],26,'#4A3A30');}S([[180,0],[180,1400]],30,'#4A3A30');S([[900,0],[900,1400]],30,'#4A3A30');
 // стеллажи с коробками
 [[40,600],[760,620]].forEach(([x,y])=>{for(let r=0;r<3;r++){ctx.fillStyle='#5A6070';ctx.fillRect(x,y+r*230,300,16);for(let c=0;c<3;c++){rr(x+10+c*96,y+r*230-120,86,120,4);F(['#B08A5E','#A07A50','#C49A6A'][(r+c)%3],4);}}S([[x,y-150],[x,y+500]],10,'#5A6070');S([[x+300,y-150],[x+300,y+500]],10,'#5A6070');});
 // погрузчик и бочки
 rr(380,1100,260,180,14);F('#F2B23A',7);rr(420,960,120,150,10);F('#2A2A30',5);S([[640,980],[640,1320]],14,'#3A3A44');S([[640,1300],[760,1300]],12,'#3A3A44');circ(430,1290,40);F('#141414',5);circ(590,1290,40);F('#141414',5);
 [[860,1300],[930,1310],[895,1210]].forEach(([x,y])=>{rr(x-34,y-90,68,96,10);F('#2E5A8A',5);S([[x-34,y-60],[x+34,y-60]],4,'#1E3A5A');});
 ctx.fillStyle='#3A3632';ctx.fillRect(0,1400,W,H-1400);for(let i=0;i<10;i++){ell(rnd(i+40)*W,1460+rnd(i+41)*400,70+rnd(i)*60,16);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();}
 // цепи
 for(let i=0;i<8;i++){ell(300,80+i*26,7,12);ctx.lineWidth=4;ctx.strokeStyle='#7A7A82';ctx.stroke();}rr(286,290,28,40,6);F('#5A5A62',4);});
 // качающаяся лампа и пыль в луче
 const sw=Math.sin(t*1.2)*0.1;const lx=540+Math.sin(sw)*380,ly=Math.cos(sw)*380;S([[540,0],[lx,ly]],5,'#1A1A1A');ctx.save();ctx.translate(lx,ly);ctx.rotate(-sw);P([[-70,0],[70,0],[40,-50],[-40,-50]]);F('#3A4A3A',5);circ(0,6,18);ctx.fillStyle='#FFF2C0';ctx.fill();ctx.restore();
 const g=ctx.createRadialGradient(lx,ly,10,lx,ly+700,900);g.addColorStop(0,'rgba(255,236,170,0.35)');g.addColorStop(1,'rgba(255,236,170,0)');ctx.fillStyle=g;P([[lx-60,ly],[lx+60,ly],[lx+520,1900],[lx-520,1900]]);ctx.fill();
 for(let i=0;i<24;i++){const x=lx+(rnd(i)-0.5)*600*(rnd(i+3)),y=((t*30*(0.5+rnd(i+5))+rnd(i+7)*1500)%1500)+ly;circ(x,y,2.5);ctx.fillStyle='rgba(255,240,200,0.6)';ctx.fill();}}
function cratesFront(){for(let i=0;i<3;i++){const x=-40+i*380,y=1380+(i%2)*40;rr(x,y,400,560,8);F('#A07A50',8);for(let k=1;k<4;k++)S([[x,y+k*140],[x+400,y+k*140]],6,'#7A5A36');S([[x,y],[x+400,y+560]],8,'#7A5A36');ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='rgba(40,20,10,0.6)';ctx.textAlign='center';ctx.fillText('ХРУПКОЕ',x+200,y+90);}}
// ---------- СЦЕНЫ ----------
function A1(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/4.4)),540,1200);bedroom(t);
 ctx.save();ctx.translate(780,1320);ctx.rotate(-Math.PI/2);hero(0,0,620,P_(MAX,{look:[10,-8],lid:Math.max(0.3,blink(t,3)>0?1:0.3),brow:'sad',mouth:'flat'}),t);ctx.restore();
 rr(-20,1380,720,200,30);F('#2B3F86',6);
 // телефон в руке, светится
 const ph=0.85+0.15*Math.sin(t*3);ctx.save();ctx.translate(470,1220);ctx.rotate(-0.25);rr(-60,-110,120,220,18);F('#141418',5);rr(-50,-96,100,190,10);ctx.fillStyle=`rgba(90,160,255,${ph})`;ctx.fill();rr(-42,-30,84,40,12);ctx.fillStyle='#fff';ctx.fill();ctx.font='800 18px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('🎤 Лиза 0:04',0,-4);ctx.restore();
 const lg=ctx.createRadialGradient(470,1200,10,470,1200,500);lg.addColorStop(0,`rgba(120,180,255,${0.35*ph})`);lg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 ctx.restore();ctx.fillStyle='rgba(0,0,20,0.35)';ctx.fillRect(0,0,W,H);vig(0.5);tag(0.2,t,'НОЧЬ · 03:12',540,150,'#5AA0E8');}
function A2(t,lt){ctx.save();cam(1.0,540,1050);hallBig(t);
 const out=clamp((lt-0.4)/1.4,0,1);if(out<1){ctx.save();ctx.globalAlpha=1-clamp((out-0.8)/0.2,0,1);hero(lerp(540,560,out),lerp(1750,1340,out),lerp(1050,640,out),P_(GROM,{look:[0,0],lid:0.4,walk:lt*7,back:out>0.1}),t);ctx.restore();}
 if(lt>1.9){const k=easeOut(clamp((lt-1.9)/0.8,0,1));hero(lerp(1200,560,k),1800,1080,P_(BORIS,{look:[-6,4],lid:0.4,walk:k<1?lt*7:undefined,arms:k>=1?POSE.cross:null}),t);}
 hero(130,1830,820,P_(MAX,{look:[12,0],lid:0.15,brow:'sad',mouth:'flat',arms:MV.chest()}),t);
 ctx.restore();vig(0.35);tag(4.6,t,'УТРО · 07:40',540,150,'#C9A24A');}
function A3(t,lt){ctx.save();cam(lerp(2.3,2.5,lt/3),560,1000);hallBig(t);hero(560,1900,1080,P_(BORIS,{look:[-4,6],lid:0.45,brow:'angry',mouth:'flat',mouthOpen:lip('B',t),tilt:Math.sin(t*1.5)*0.02,arms:t>10.1?{r:{e:[200,300],w:[360,240],h:'point'},l:POSE.cross.l}:POSE.cross}),t);ctx.restore();vig(0.4);tag(8.4,t,'БОРИС',540,150,'#141414');}
function A4(t,lt){ctx.save();cam(1.0,540,1000);houseOut(t);
 const k=clamp(lt/1.2,0,1);
 if(lt<1.3){ctx.save();rr(330,330,420,500,4);ctx.clip();ctx.fillStyle='#2A3040';ctx.fillRect(330,330,420,500);ctx.restore();ctx.save();ctx.translate(540,lerp(860,860,k));ctx.rotate(lerp(0,-0.3,k));hero(0,lerp(200,600,k),900,P_(MAX,{look:[0,10],lid:0.2,brow:'up',mouth:'o',arms:MV.up(t)}),t);ctx.restore();}
 else{const f=easeOut(clamp((lt-1.3)/0.25,0,1));hero(540,lerp(1250,1700,f),900,P_(MAX,{look:[-10,0],lid:0.1,brow:'up',mouth:'o',arms:f<1?MV.up(t):MV.guard()}),t);}
 ctx.restore();vig(0.3);}
function A5(t,lt){ctx.save();cam(1.0,540,1000);busScene(t,lt);ctx.restore();vig(0.3);tag(13.3,t,'ЗАВОДСКАЯ',540,150,'#F2C23A');}
function A6(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/4.2),540,1100);warehouseOut(t);gateW(clamp((lt-0.2)/1.2,0,1)*0.4);
 jeep(860,1640,0.55,0);crow(200,1220,1.2,t);crow(900,1220,1.0,t+1);
 const k=clamp(lt/4,0,1);hero(lerp(80,380,k),1820,820,P_(MAX,{look:[12,-2],lid:0.1,brow:'up',mouth:'flat',walk:lt*5,lean:0.12,arms:MV.chest()}),t);
 ctx.restore();ctx.fillStyle='rgba(20,20,40,0.2)';ctx.fillRect(0,0,W,H);vig(0.45);tag(16.2,t,'ПЯТНИЦА · 18:00',540,150,'#C9A24A');}
function A7(t,lt){ctx.save();cam(lerp(1.0,1.1,lt/5.9),540,1100);warehouseIn(t);
 const g1=t<23.0,ang=t>22.0;
 hero(300,1820,1100,P_(GROM,{look:[14,2],lid:0.4,brow:'angry',mouth:'flat',mouthOpen:lip('G',t),lean:0.04,arms:t>20.6&&t<23?{r:{e:[230,290],w:[420,230],h:'point'},l:POSE.knuck.l}:POSE.knuck}),t);
 hero(790,1820,1080,P_(KOVAL,{look:[-14,2],lid:0.45,brow:'calm',mouth:t>25.3?'smirk':'flat',mouthOpen:lip('K',t),tilt:t>25.3?-0.06:0,arms:POSE.cross}),t);
 ctx.restore();vig(0.5);pulse(t,0.12);tag(20.4,t,'ГРОМ И КОВАЛЬ',540,150,'#F23B2E');}
function A8(t,lt){ctx.save();cam(lerp(1.05,1.15,lt/4.3),540,1150);warehouseIn(t);
 hero(260,1560,560,P_(GROM,{look:[14,2],lid:0.4,arms:POSE.knuck}),t);hero(540,1560,550,P_(KOVAL,{look:[-14,2],lid:0.45,arms:POSE.cross}),t);
 const pk=Math.sin(t*1.5)*0.5+0.5;hero(820,2120+lerp(60,0,pk),1050,P_(MAX,{look:[Math.sin(t*4)*14,0],lid:0.05,brow:'up',mouth:'flat',arms:MV.cover()}),t);
 cratesFront();ctx.restore();vig(0.55);sweat(760,1020,t,1);}
function A9(t,lt){const z=lerp(1.0,1.3,ease(clamp(lt/1.0,0,1)));ctx.save();cam(z,540,1500);warehouseIn(t);
 ctx.fillStyle='#2E3036';ctx.fillRect(0,1400,W,520);
 const st=easeOut(clamp((lt-0.5)/0.4,0,1));ctx.save();ctx.translate(560,lerp(1300,1560,st));rr(-150,-60,300,120,50);F('#F4F2EE',7);rr(-150,30,300,30,12);F('#C8CCD4',5);for(let i=0;i<4;i++)S([[-80+i*40,-50],[-60+i*40,-10]],5,'#9AA0A8');ctx.fillStyle='#2E3240';rr(-70,-260,140,220,20);ctx.fill();ctx.restore();
 if(st>0.9){for(let i=0;i<9;i++){const a=i*0.7,d=(lt-0.9)*260;ctx.save();ctx.translate(560+Math.cos(a)*d*1.4,1600+Math.sin(a)*d*0.3-Math.abs(Math.sin(a))*d*0.5);ctx.rotate(a);P([[-14,-6],[16,0],[-6,10]]);ctx.fillStyle='rgba(200,230,255,0.9)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#141018';ctx.stroke();ctx.restore();}}
 ctx.restore();vig(0.5);}
function A10(t,lt){ctx.save();cam(lerp(1.0,1.15,lt/2.3),540,1050);warehouseIn(t);
 hero(420,1840,1150,P_(GROM,{look:[0,6],lid:0.25,brow:'angry',mouth:'o',mouthOpen:lip('G',t),lean:-0.04,arms:{r:{e:[220,290],w:[400,200],h:'point'},l:{e:[-200,380],w:[-300,300],h:'fist'}}}),t);
 const fl=clamp((lt-1.6)/0.4,0,1);hero(820,1820,1000,P_(KOVAL,{look:[-10,6],lid:0.4,brow:'angry',mouth:'flat',arms:{r:{e:[200,300],w:[360,240],h:'fist'},l:POSE.cross.l}}),t);
 ctx.restore();vig(0.5);pulse(t,0.25);}
function A11(t,lt){ctx.save();cam(1.0,540,1000);warehouseIn(t);hero(540,1880,1150,P_(MAX,{look:[0,0],lid:0.7,brow:'up',mouth:'o',arms:MV.guard()}),t);ctx.restore();
 const g=ctx.createRadialGradient(560,700,20,560,700,1000);g.addColorStop(0,'rgba(255,255,240,1)');g.addColorStop(0.3,'rgba(255,255,230,0.75)');g.addColorStop(1,'rgba(255,255,230,0.15)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<8;i++){ctx.save();ctx.translate(560,700);ctx.rotate(i*Math.PI/4+t*0.2);ctx.fillStyle='rgba(255,255,255,0.25)';P([[0,0],[1200,-40],[1200,40]]);ctx.fill();ctx.restore();}vig(0.3);}
function A12(t,lt){ctx.save();cam(lerp(1.0,1.12,lt/3),540,1050);warehouseIn(t);
 hero(700,1820,1060,P_(KOVAL,{look:[-12,2],lid:0.4,brow:'calm',mouth:'smirk',arms:{l:{e:[-200,300],w:[-380,260],h:'fist'},r:POSE.cross.r}}),t);
 const fx=700-380*1060/1100,fy=1820-1060+260*1060/1100;rr(fx-40,fy-20,70,40,10);F('#2A2A30',5);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(fx-40,fy,10,fx-300,fy+300,800);g.addColorStop(0,'rgba(255,245,200,0.6)');g.addColorStop(1,'rgba(255,245,200,0)');ctx.fillStyle=g;P([[fx-40,fy],[-200,fy-200],[-200,fy+700]]);ctx.fill();ctx.restore();
 const k=easeOut(clamp((lt-1.0)/1.2,0,1));if(k>0){hero(lerp(860,420,k),1840,960,P_(LIZA,{look:[-12,0],lid:0.1,brow:'up',mouth:'o',walk:k<1?lt*6:undefined,arms:k>=1?MV.chest():null}),t);}
 ctx.restore();vig(0.45);if(t>38.7)tag(38.7,t,'ЛИЗА',540,150,'#F23B2E');}
function A13(t,lt){ctx.save();cam(lerp(2.4,2.6,lt/2.6),540,980);warehouseIn(t);hero(540,1880,1080,P_(LIZA,{look:[0,4],lid:0.05,brow:'up',mouth:'o',mouthOpen:lip('L',t),tilt:Math.sin(t*1.5)*0.03,arms:MV.cover()}),t);ctx.restore();vig(0.45);}
function A14(t,lt){const sh=Math.sin(t*35)*3;ctx.save();cam(lerp(2.6,3.0,ease(lt/2.5)),540+sh,1000);warehouseIn(t);hero(540,1900,1080,P_(MAX,{look:[Math.sin(t*6)*12,0],lid:0,brow:'up',mouth:'o',tilt:Math.sin(t*2)*0.03}),t);ctx.restore();sweat(700,820,t,1.4);vig(0.5);pulse(t,0.35);}
function A15(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 4 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 3',540,1220);ctx.restore();}
const SC=[[0,A1],[4.4,A2],[8.3,A3],[11.4,A4],[13.1,A5],[16.0,A6],[20.2,A7],[26.2,A8],[30.4,A9],[32.8,A10],[35.1,A11],[37.2,A12],[40.2,A13],[43.0,A14],[45.5,A15]];
const SUBY=[900,1180,1660,1660,1700,1180,1180,1180,1720,1180,1660,1180,1660,1660,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
