let LIPX=__LIPX__;
__COMMON__
const DANYA={top:'#3E5A3A',topT:'jacket',inner:'#2A2A30',bot:'#2E3446',shoe:'#E8E4DA',sneaker:true,cap:'back',capC:'#C9473E',hair:'#2A1E18',hairS:'short',skin:'#EEC6A4',iris:'#3A2A1A',lid:0.3,brow:'sad',mouth:'flat',ears:true,chain:true,wf:0.95};
const SLAVA={top:'#2A2A30',topT:'blazer',inner:'#F4F2EE',tie:'#8A1E2E',bot:'#2A2A30',shoe:'#141414',hair:'#B8B4B0',hairS:'short',skin:'#EEC6A4',iris:'#4A6A8A',lid:0.45,brow:'calm',mouth:'smirk',ears:true,wf:1.1};
const OLEG={top:'#3E5470',topT:'blazer',inner:'#E8E4DA',bot:'#2A2E38',shoe:'#1E1A18',hair:'#2A2420',hairS:'short',skin:'#E2B48E',iris:'#3A4A5A',lid:0.4,brow:'sad',mouth:'sad',ears:true,wf:1.1};
const ANCH={top:'#7A1E2E',topT:'blazer',inner:'#F4F2EE',bot:'#2A2A30',botT:'skirt',tights:'#3A3036',shoe:'#141414',hair:'#2A1E18',hairS:'long',skin:'#F0C9A8',iris:'#4A3A2A',lid:0.3,brow:'calm',mouth:'flat',lashes:true,lips:'#B0303A',earrings:true,wf:0.95};
const GH='#100E14';
const GHOST={top:GH,topD:GH,topT:'hoodie',bot:GH,shoe:GH,hair:GH,hairS:'long',skin:'#1C1820',iris:'#1C1820',lid:0.2,brow:'calm',mouth:'flat',lashes:true,wf:0.92};
const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
// локальные координаты героя -> мир
function WP(x,y,Hh,lx,ly){const k=Hh/1100;return [x+lx*k,y-1100*k+ly*k];}

// ---------- ТЕКСТ ----------
const LINES=[
 [0.25,1.29,'МЕНЯ ЗОВУТ ДАНЯ.'],[1.69,2.33,'МНЕ ШЕСТНАДЦАТЬ.'],[2.95,4.71,'И ТРЕТИЙ ДЕНЬ|Я СИЖУ В *ПОДВАЛЕ.'],
 [5.34,7.74,'В ПЯТНИЦУ У ШКОЛЫ|ОСТАНОВИЛАСЬ ЗНАКОМАЯ МАШИНА.'],[8.16,8.92,'ДЯДЯ *СЛАВА.'],[9.3,10.14,'ЛУЧШИЙ ДРУГ ОТЦА.'],
 [10.55,13.36,'«САДИСЬ, ДАНЁК.|ПАПА ПОПРОСИЛ|ТЕБЯ *ЗАБРАТЬ.»'],
 [13.74,14.78,'ОН ПРОТЯНУЛ МНЕ *ВОДУ.'],[15.38,16.64,'ДАЛЬШЕ — *ТЕМНОТА.'],
 [17.34,18.1,'ОЧНУЛСЯ ЗДЕСЬ.'],[18.7,19.2,'ОКОН НЕТ.'],[19.7,20.72,'В УГЛУ МИГАЕТ *КАМЕРА.'],
 [21.34,23.46,'РАЗ В ДЕНЬ КТО-ТО|ПРОСОВЫВАЕТ ЕДУ ПОД ДВЕРЬ.'],[23.82,25.1,'ЛИЦА Я НИ РАЗУ|НЕ *ВИДЕЛ.'],
 [25.54,27.58,'А СЕГОДНЯ СВЕРХУ|ВКЛЮЧИЛИ *ТЕЛЕВИЗОР.'],
 [27.75,31.86,'«ПОИСКИ ПРОПАВШЕГО ПОДРОСТКА|ВОЗГЛАВИЛ ДРУГ СЕМЬИ —|*ВЯЧЕСЛАВ ОРЛОВ.»'],
 [32.24,33.24,'ДЯДЯ *СЛАВА.'],[33.66,34.92,'ОН ОБНИМАЛ МОЕГО ОТЦА.'],[34.95,36.04,'И *ПЛАКАЛ.'],
 [36.64,38.06,'НОЧЬЮ ЗАМОК *ЩЁЛКНУЛ.'],[38.38,40.3,'«ДАНЯ… ТИХО.|*ЭТО Я.»'],
 [40.84,42.04,'Я УЗНАЛ ЭТОТ *ГОЛОС.'],[42.5,43.92,'И ЛУЧШЕ БЫ|НЕ *УЗНАВАЛ.'],
];
__SUBS__

// ---------- ПОДВАЛ ----------
function bgBase(){cached('base',()=>{
 ctx.fillStyle='#4E5056';ctx.fillRect(0,0,W,H);
 for(let y=0,r=0;y<1500;y+=90,r++)for(let x=-(r%2)*90;x<W;x+=180){rr(x+4,y+4,172,82,6);const v=rnd(x*7+y*3);ctx.fillStyle=`rgb(${96+v*22|0},${98+v*22|0},${104+v*20|0})`;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(30,30,36,0.6)';ctx.stroke();}
 for(let i=0;i<7;i++){const x=rnd(i+3)*W;const g=ctx.createLinearGradient(0,220,0,1100);g.addColorStop(0,'rgba(40,52,40,0.4)');g.addColorStop(1,'rgba(40,52,40,0)');ctx.fillStyle=g;ctx.fillRect(x,220,30+rnd(i)*50,500+rnd(i+9)*400);}
 S([[0,120],[W,120]],40,OL);S([[0,120],[W,120]],30,'#7A5A44');S([[0,200],[W,200]],28,OL);S([[0,200],[W,200]],18,'#8A8E96');
 for(let x=90;x<W;x+=240){rr(x,96,26,48,4);F('#5A4234',3);}
 S([[990,120],[990,1500]],32,OL);S([[990,120],[990,1500]],22,'#7A5A44');circ(990,640,36);F('#C62828',4);S([[966,640],[1014,640]],8,'#8A1E1E');
 // полки с банками
 for(const y of [560,780]){ctx.fillStyle='#6A4A32';ctx.fillRect(40,y,440,18);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.strokeRect(40,y,440,18);S([[70,y+18],[90,y+60]],6,'#4A3222');S([[450,y+18],[430,y+60]],6,'#4A3222');}
 for(let i=0;i<6;i++){const x=60+i*68;rr(x,480,52,80,10);F(['#C98A3A','#9ACD6A','#D9544A','#E8C05A','#8A5AA8','#C98A3A'][i],3.5);rr(x+4,468,44,18,4);F('#B8B4AA',3);ctx.fillStyle='rgba(255,255,255,0.3)';ctx.fillRect(x+8,494,8,50);}
 for(let i=0;i<4;i++){rr(60+i*104,690,90,90,6);F(['#B08A5E','#A07A50','#C49A6A','#B08A5E'][i],3.5);S([[60+i*104,730],[150+i*104,730]],3,'rgba(0,0,0,0.3)');}
 // вентиляция
 rr(600,300,210,130,8);F('#3A3C42',5);for(let x=622;x<800;x+=26)S([[x,312],[x,418]],7,'#18181C');
 // зарубки на стене
 ctx.save();ctx.translate(640,1180);ctx.rotate(-0.05);for(let i=0;i<3;i++)S([[i*26,0],[i*26+6,90]],7,'rgba(230,226,215,0.75)');ctx.restore();
 // паутина
 [[0,0,1],[W,0,-1]].forEach(([x,y,s])=>{for(let r=60;r<260;r+=50){ctx.beginPath();ctx.arc(x,y,r,s>0?0:Math.PI/2,s>0?Math.PI/2:Math.PI);ctx.lineWidth=2;ctx.strokeStyle='rgba(230,230,230,0.35)';ctx.stroke();}for(let a=0;a<5;a++){const an=(s>0?0:Math.PI/2)+a*Math.PI/8;S([[x,y],[x+Math.cos(an)*280,y+Math.sin(an)*280]],2,'rgba(230,230,230,0.35)');}});
 // пол
 ctx.fillStyle='#3A3C42';ctx.fillRect(0,1500,W,H-1500);for(let i=0;i<40;i++){ell(rnd(i+70)*W,1530+rnd(i+90)*380,20+rnd(i)*40,6,0);ctx.fillStyle='rgba(0,0,0,0.22)';ctx.fill();}
 S([[0,1500],[W,1500]],6,OL);
 // коробки, ведро, матрас
 rr(30,1360,230,180,6);F('#B08A5E',4);S([[30,1420],[260,1420]],4,'rgba(0,0,0,0.25)');rr(60,1240,170,125,6);F('#C49A6A',4);ctx.font='800 26px Montserrat, Inter, sans-serif';ctx.fillStyle='rgba(40,30,20,0.7)';ctx.textAlign='center';ctx.fillText('НЕ КАНТОВАТЬ',145,1310);
 P([[860,1560],[970,1560],[955,1700],[875,1700]]);F('#6A7A8A',4);ell(915,1560,55,14);F('#4A5A6A',4);S([[862,1560],[915,1500,968,1560]],4,'#2A2A2A');
 rr(300,1580,560,110,26);F('#C9B89A',5);for(let x=330;x<840;x+=60){circ(x,1632,5);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();}ell(540,1640,90,26);ctx.fillStyle='rgba(120,90,60,0.25)';ctx.fill();
 rr(320,1540,180,60,24);F('#E8E0D0',4);
});}
function bulb(t,x,len,amp=0.08){const sw=Math.sin(t*1.3)*amp;const bx=x+Math.sin(sw)*(len+52),by=Math.cos(sw)*(len+52);S([[x,0],[x+Math.sin(sw)*len,Math.cos(sw)*len]],4,'#1A1A1A');
 ctx.save();ctx.translate(x+Math.sin(sw)*len,Math.cos(sw)*len);ctx.rotate(-sw);rr(-16,0,32,30,4);F('#3A3A3A',3);ctx.restore();
 const fl=0.85+0.15*Math.sin(t*37)*Math.sin(t*13);circ(bx,by,28);ctx.fillStyle=`rgba(255,241,184,${fl})`;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();return [bx,by,fl];}
function darkness(bx,by,fl,a=0.72,r=900){const g=ctx.createRadialGradient(bx,by,40,bx,by,r);g.addColorStop(0,`rgba(255,220,150,${0.22*fl})`);g.addColorStop(0.35,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(4,4,12,${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
// Даня сидит, обняв колени
function sitDanya(x,y,Hh,o,t){const k=Hh/1100,yy=y+0.44*Hh;ctx.save();ctx.beginPath();ctx.rect(0,0,W,y-6);ctx.clip();
 hero(x,yy,Hh,Object.assign({},DANYA,o,{arms:{l:{e:[-150,440],w:[-60,420]},r:{e:[150,440],w:[60,420]}}}),t);ctx.restore();
 [-1,1].forEach(s=>{const kx=x+s*55*k,ky=y-0.33*Hh;P([[kx-48*k,y],[kx-56*k,ky+40*k],[kx,ky-30*k,kx+56*k,ky+40*k],[kx+48*k,y]]);F(DANYA.bot,4);
  rr(kx-50*k,y-50*k,100*k,56*k,20*k);F(DANYA.shoe,4);});
 const [fx,fy]=WP(x,yy,Hh,-58,428),[gx,gy]=WP(x,yy,Hh,58,428);fist(fx,fy,Math.PI*0.2,-1,DANYA.skin);fist(gx,gy,Math.PI*0.8,1,DANYA.skin);}

// ---------- ШКОЛА ПОД ДОЖДЁМ ----------
function bgSchool(){cached('school',()=>{
 const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#5A6478');g.addColorStop(1,'#8A94A6');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<6;i++){ell(rnd(i)*W,120+rnd(i+5)*200,220,60);ctx.fillStyle='rgba(70,78,94,0.6)';ctx.fill();}
 // здание
 ctx.fillStyle='#B8664E';ctx.fillRect(-20,330,W+40,900);ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.strokeRect(-20,330,W+40,900);
 for(let y=340;y<1230;y+=28)for(let x=((y/28)%2)*30;x<W;x+=60){ctx.strokeStyle='rgba(80,30,20,0.25)';ctx.lineWidth=2;ctx.strokeRect(x,y,60,28);}
 rr(-20,300,W+40,40,4);F('#E8E0D0',5);
 for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=40+c*175,y=400+r*230;if(r===2&&c>=2&&c<=3)continue;rr(x,y,120,160,6);const lit=rnd(r*9+c)>0.55;ctx.fillStyle=lit?'#F2D58A':'#3A4A62';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#F2EEE6';ctx.stroke();S([[x+60,y],[x+60,y+160]],5,'#F2EEE6');S([[x,y+70],[x+120,y+70]],5,'#F2EEE6');}
 // вход и вывеска
 rr(380,820,320,410,8);F('#5A3A2A',6);rr(400,860,130,370,4);F('#7A5A44',4);rr(550,860,130,370,4);F('#7A5A44',4);rr(330,770,420,60,8);F('#2B3F86',5);ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ШКОЛА № 17',540,814);
 rr(340,800,400,10,3);F('#E8E0D0',3);S([[700,330],[700,180]],6);P([[700,180],[800,200],[700,230]]);F('#C62828',3);
 // деревья
 [[90,1000],[1000,980]].forEach(([x,y])=>{rr(x-18,y,36,260,8);F('#5A3A2A',4);for(let i=0;i<5;i++){circ(x+(rnd(i+x)-0.5)*170,y-40-rnd(i+y)*140,90);F('#3E6A4A',5);}});
 // забор и ворота
 ctx.fillStyle='#8A94A6';ctx.fillRect(0,1230,W,40);
 for(let x=0;x<W;x+=46){if(x>420&&x<660)continue;S([[x,1180],[x,1400]],10,OL);S([[x,1180],[x,1400]],6,'#2E7A5A');}S([[0,1200],[420,1200]],10,OL);S([[660,1200],[W,1200]],10,OL);S([[0,1200],[420,1200]],6,'#2E7A5A');S([[660,1200],[W,1200]],6,'#2E7A5A');
 rr(410,1120,24,290,6);F('#2E7A5A',4);rr(650,1120,24,290,6);F('#2E7A5A',4);
 // фонари
 [180,900].forEach(x=>{S([[x,1060],[x,1460]],10,OL);S([[x,1060],[x,1460]],6,'#3A3A44');rr(x-26,1020,52,48,8);F('#F2D58A',4);});
 // асфальт и лужи
 ctx.fillStyle='#4A4E58';ctx.fillRect(0,1400,W,H-1400);S([[0,1400],[W,1400]],6);ctx.fillStyle='#6A6E78';ctx.fillRect(0,1400,W,60);
 for(let i=0;i<9;i++){ell(rnd(i+31)*W,1520+rnd(i+41)*380,60+rnd(i)*90,14+rnd(i+2)*10);ctx.fillStyle='rgba(150,170,200,0.35)';ctx.fill();}
 for(let x=60;x<W;x+=200){ctx.fillStyle='#E8E0D0';ctx.fillRect(x,1760,110,14);}
});}
function rainFx(t,a=0.5,sp=1){ctx.save();ctx.strokeStyle=`rgba(210,225,245,${a})`;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<120;i++){const x=(rnd(i)*W*1.2+t*120*sp)%(W*1.2)-60,y=(rnd(i+300)*H+t*2200*sp)%H;ctx.moveTo(x,y);ctx.lineTo(x-14,y+60);}ctx.stroke();ctx.restore();
 for(let i=0;i<10;i++){const ph=(t*1.6+rnd(i+7))%1,x=rnd(i+50)*W,y=1450+rnd(i+60)*450;ell(x,y,8+ph*50,3+ph*12);ctx.lineWidth=2;ctx.strokeStyle=`rgba(220,230,250,${0.6*(1-ph)})`;ctx.stroke();}}
function car(x,y,s,wr){ // чёрный седан, вид сбоку; x — центр, y — земля
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ell(0,0,440,30);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();
 P([[-430,-60],[-440,-150],[-400,-190],[-250,-205],[-150,-320],[150,-320],[260,-210],[400,-195],[440,-150],[430,-60]]);F('#1E2028',6);
 P([[-130,-305],[-10,-305],[-10,-212],[-230,-212]]);F('#3A4A62',5);P([[10,-305],[140,-305],[235,-212],[10,-212]]);F('#3A4A62',5);
 ctx.fillStyle='rgba(255,255,255,0.18)';P([[-110,-300],[-60,-300],[-150,-216],[-200,-216]]);ctx.fill();
 S([[-420,-150],[420,-150]],4,'rgba(255,255,255,0.25)');S([[0,-205],[0,-70]],4,'#0E0E12');rr(-90,-160,50,10,4);F('#9AA0A8',2);rr(60,-160,50,10,4);F('#9AA0A8',2);
 rr(400,-180,40,26,6);F('#F2E6A8',3);rr(-440,-175,30,24,6);F('#C62828',3);
 [-270,280].forEach(wx=>{circ(wx,-50,74);F('#141414',6);circ(wx,-50,40);F('#9AA0A8',4);ctx.save();ctx.translate(wx,-50);ctx.rotate(wr);for(let i=0;i<5;i++){ctx.rotate(Math.PI*2/5);S([[0,0],[0,-36]],6,'#5A5E66');}ctx.restore();circ(wx,-50,10);F('#2A2A2A',2);});
 ctx.restore();}

// ---------- САЛОН ----------
function carInterior(t){ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);
 // лобовое стекло
 P([[60,240],[1020,240],[1080,900],[0,900]]);const g=ctx.createLinearGradient(0,240,0,900);g.addColorStop(0,'#3A4A66');g.addColorStop(1,'#6A7A96');ctx.fillStyle=g;ctx.fill();
 for(let i=0;i<14;i++){circ(100+rnd(i)*880,300+rnd(i+20)*560,6+rnd(i+3)*12);ctx.fillStyle='rgba(220,235,255,0.35)';ctx.fill();}
 for(let i=0;i<8;i++){const x=rnd(i+4)*W;S([[x,900],[x+20,700]],3,'rgba(255,220,150,0.5)');}
 ctx.save();ctx.beginPath();ctx.moveTo(60,240);ctx.lineTo(1020,240);ctx.lineTo(1080,900);ctx.lineTo(0,900);ctx.clip();rainFx(t,0.3,0.6);ctx.restore();
 const wa=Math.sin(t*3)*0.9;[[260,900],[700,900]].forEach(([x,y])=>{ctx.save();ctx.translate(x,y);ctx.rotate(-1.2+wa);S([[0,0],[0,-460]],10,'#101014');ctx.restore();});
 rr(0,170,W,80,0);ctx.fillStyle='#1E2028';ctx.fill();rr(470,250,140,46,8);F('#2A2C34',3);
 ctx.save();ctx.translate(540,260);ctx.rotate(Math.sin(t*2)*0.15);S([[0,0],[0,70]],3,'#888');P([[-18,70],[18,70],[0,110]]);F('#F2C14E',2.5);ctx.restore();}
function dash(){P([[0,1200],[W,1200],[W,H],[0,H]]);ctx.fillStyle='#22242C';ctx.fill();S([[0,1200],[W,1200]],8);rr(80,1230,300,70,16);F('#1A1C22',4);
 for(let i=0;i<3;i++){circ(150+i*90,1265,26);F('#0E0F14',3);S([[150+i*90,1265],[150+i*90+14,1250]],3,'#F23B2E');}
 rr(470,1240,150,180,12);F('#141418',4);rr(484,1254,122,90,8);ctx.fillStyle='#3A8AD0';ctx.fill();ctx.font='700 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('17:42',545,1310);
 for(let i=0;i<3;i++){circ(500+i*45,1380,12);F('#5A5E66',2);}
 rr(720,1250,260,50,12);F('#1A1C22',3);for(let x=740;x<960;x+=20)S([[x,1260],[x,1290]],3,'#0E0F14');}
function wheel(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.5)*0.08);circ(0,0,r);ctx.lineWidth=36;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=26;ctx.strokeStyle='#2A2A30';ctx.stroke();S([[-r,0],[r,0]],20,'#2A2A30');circ(0,0,50);F('#1A1A1E',5);ctx.restore();}
function bottle(x,y,ang,s=1){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);rr(-26,-130,52,150,14);ctx.fillStyle='rgba(170,215,240,0.85)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();rr(-14,-160,28,34,6);F('#2E8AD0',3);rr(-26,-80,52,40,4);F('#2E8AD0',3);ctx.font='800 18px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('AQUA',0,-54);ctx.restore();}

// ---------- ДВЕРЬ ----------
function door(t,open,strip){ctx.fillStyle='#4E5056';ctx.fillRect(0,0,W,H);
 for(let y=0,r=0;y<1600;y+=90,r++)for(let x=-(r%2)*90;x<W;x+=180){rr(x+4,y+4,172,82,6);const v=rnd(x*5+y);ctx.fillStyle=`rgb(${88+v*20|0},${90+v*20|0},${96+v*20|0})`;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(30,30,36,0.6)';ctx.stroke();}
 S([[0,130],[W,130]],34,OL);S([[0,130],[W,130]],26,'#7A5A44');
 ctx.fillStyle='#34363C';ctx.fillRect(0,1600,W,H-1600);S([[0,1600],[W,1600]],6);
 // проём
 rr(250,300,560,1300,6);F('#0A0A0E',8);
 if(open>0){const g=ctx.createLinearGradient(250,0,810,0);g.addColorStop(0,'rgba(255,214,150,1)');g.addColorStop(1,'rgba(255,180,110,0.9)');ctx.fillStyle=g;ctx.fillRect(254,304,552*open,1292);
  P([[254+552*open,1596],[254,1596],[100,H],[254+552*open+300*open,H]]);ctx.fillStyle='rgba(255,210,140,0.35)';ctx.fill();}
 // полотно (поворачивается)
 const dw=552*(1-open*0.82);ctx.save();ctx.translate(806,300);rr(-dw,4,dw,1292,4);F('#5E6A72',6);
 if(dw>200){rr(-dw+40,60,dw-80,520,6);F('#56626A',4);rr(-dw+40,660,dw-80,560,6);F('#56626A',4);
  rr(-dw/2-110,1060,220,70,6);F('#2A2E34',5);rr(-dw/2-96,1072,192,46,4);ctx.fillStyle='#14161A';ctx.fill();
  for(let i=0;i<9;i++){circ(-dw+20,40+i*150,7);F('#8A949C',2);circ(-20,40+i*150,7);F('#8A949C',2);}
  rr(-dw+30,640,60,30,6);F('#9AA0A8',3);rr(-dw+60,600,40,110,8);F('#7A828A',4);}
 ctx.restore();
 if(strip>0){ctx.fillStyle=`rgba(255,214,150,${strip})`;ctx.fillRect(254,1588,552,10);const g=ctx.createLinearGradient(0,1600,0,1800);g.addColorStop(0,`rgba(255,214,150,${0.45*strip})`);g.addColorStop(1,'rgba(255,214,150,0)');P([[254,1598],[806,1598],[900,1800],[160,1800]]);ctx.fillStyle=g;ctx.fill();}
 rr(820,700,40,90,6);F('#7A828A',4);circ(840,720,10);ctx.fillStyle='#1A1A1A';ctx.fill();}
function tray(x,y){rr(x-130,y-16,260,34,8);F('#8A949C',4);ell(x-60,y-30,52,22);F('#E8E0D0',4);ell(x-60,y-36,38,12);ctx.fillStyle='#C98A3A';ctx.fill();rr(x+10,y-70,40,56,6);F('#E8E0D0',3.5);P([[x+60,y-20],[x+120,y-40],[x+124,y-16]]);F('#D9A85A',3.5);}

// ---------- ТЕЛЕВИЗОР ----------
function tvFrame(inner,t){ctx.fillStyle='#2A2026';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=90){ctx.fillStyle=(x/90)%2?'#33282E':'#2E2429';ctx.fillRect(x,0,90,1580);}
 rr(70,40,180,230,6);F('#5A3A2A',5);rr(86,56,148,198,4);ctx.fillStyle='#8AB0D0';ctx.fill();circ(160,140,36);ctx.fillStyle='#F1CDAE';ctx.fill();
 rr(830,60,180,140,6);F('#5A3A2A',5);rr(846,76,148,108,4);ctx.fillStyle='#9ACD6A';ctx.fill();
 rr(40,300,1000,1180,40);F('#1A1A1E',8);rr(70,330,940,1040,18);ctx.fillStyle='#000';ctx.fill();
 ctx.save();rr(80,340,920,1020,14);ctx.clip();ctx.translate(80,340);inner();ctx.restore();
 ctx.save();rr(80,340,920,1020,14);ctx.clip();for(let y=340;y<1360;y+=6){ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(80,y,920,2);}const gl=ctx.createLinearGradient(80,340,700,900);gl.addColorStop(0,'rgba(255,255,255,0.10)');gl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gl;ctx.fillRect(80,340,920,1020);ctx.restore();
 circ(940,1420,14);ctx.fillStyle='#F23B2E';ctx.fill();ctx.font='800 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#8A8A92';ctx.textAlign='left';ctx.fillText('ЭЛЕКТРОН',100,1430);
 // тумба
 ctx.fillStyle='#5A3A2A';ctx.fillRect(0,1480,W,H-1480);S([[0,1480],[W,1480]],6);rr(60,1540,440,300,8);F('#6A4A34',5);rr(580,1540,440,300,8);F('#6A4A34',5);circ(470,1690,10);F('#C9A24A',3);circ(610,1690,10);F('#C9A24A',3);
 const bl=0.5+0.5*Math.sin(t*20);const g=ctx.createRadialGradient(540,850,100,540,850,1000);g.addColorStop(0,`rgba(120,160,255,${0.08+0.05*bl})`);g.addColorStop(1,'rgba(120,160,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function chyron(t,top,txt,col){ctx.fillStyle=col;ctx.fillRect(0,820,250,80);ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(top,125,875);
 ctx.fillStyle='#F4F2EE';ctx.fillRect(250,820,670,80);ctx.font='800 36px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText(txt,272,874);
 ctx.fillStyle='#141418';ctx.fillRect(0,900,920,120);ctx.font='700 32px Montserrat, Inter, sans-serif';ctx.fillStyle='#F2D58A';const s='ПОИСКИ ДАНИИЛА ПРОДОЛЖАЮТСЯ · ВОЛОНТЁРЫ ПРОЧЁСЫВАЮТ ЛЕС · ЗВОНИТЕ 112 · ';ctx.fillText(s+s,920-((t*160)%1700),970);
 ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='right';ctx.fillText('ПРЯМОЙ ЭФИР',900,60);circ(660,50,10);ctx.fillStyle=Math.sin(t*6)>0?'#F23B2E':'#7A1E1E';ctx.fill();}

// ---------- СЦЕНЫ ----------
function S1(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/5)),540,1150);bgBase();const [bx,by,fl]=bulb(t,540,440);
 sitDanya(540,1610,1150,{look:[Math.sin(lt*0.9)*14,6],lid:0.35,brow:'sad',mouth:'flat',tilt:Math.sin(lt*0.7)*0.05},t);
 ctx.restore();darkness(540,520,fl,0.7);vig(0.4);tag(0.1,t,'СЕРИЯ 1',540,150,'#F23B2E');tag(3.3,t,'ДЕНЬ 3',540,250,'#9AA0A8');}
function S2(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/5),540,1100);bgSchool();
 const k=easeOut(clamp(lt/1.6,0,1)),cx=lerp(1500,620,k);
 hero(170,1560,620,Object.assign({},DANYA,{look:[lerp(4,14,k),2],lid:0.15,brow:'calm',mouth:lt>3.0?'smile':'flat',tilt:0.05,walk:lt<1.0?lt*7:undefined,arms:lt>3.4?{r:{e:[170,240],w:[230,80],h:'palm'}}:null}),t);
 rr(40,1110,110,140,16);ctx.globalAlpha=0;ctx.fill();ctx.globalAlpha=1;
 car(cx,1720,1.15,-(lerp(1500,620,k))/60);
 if(lt>3.0){const ww=easeOut(clamp((lt-3.0)/0.5,0,1));ctx.save();ctx.translate(cx,1720);ctx.scale(1.15,1.15);ctx.beginPath();ctx.rect(-230,-305,220,93*1);ctx.clip();ctx.fillStyle='#0E1018';ctx.fillRect(-230,-305,220,93);
  hero(-110,170,470,Object.assign({},SLAVA,{look:[-16,4],lid:0.3,mouth:'smile',brow:'up'}),t);ctx.restore();
  ctx.save();ctx.translate(cx,1720);ctx.scale(1.15,1.15);P([[-130,-305],[-10,-305],[-10,-212],[-230,-212]]);ctx.globalAlpha=0.55*(1-ww);ctx.fillStyle='#3A4A62';ctx.fill();ctx.restore();}
 ctx.restore();rainFx(t,0.45);vig(0.35,'0,0,20');tag(5.1,t,'ПЯТНИЦА · 15:40',540,150,'#5AA0E8');if(t>8.3)tag(8.3,t,'ДЯДЯ СЛАВА',540,250,'#F23B2E');}
function S3(t,lt){ctx.fillStyle='#4A4E58';ctx.fillRect(0,0,W,H);ctx.save();cam(1.0,540,960);
 // борт машины крупно
 ctx.fillStyle='#1E2028';ctx.fillRect(0,0,W,H);ctx.fillStyle='#262832';ctx.fillRect(0,1300,W,H-1300);S([[0,1300],[W,1300]],8,'#0E0E12');S([[0,1360],[W,1360]],4,'rgba(255,255,255,0.2)');
 rr(60,180,960,1080,60);ctx.fillStyle='#0E1018';ctx.fill();ctx.lineWidth=14;ctx.strokeStyle='#0A0A0E';ctx.stroke();
 // салон за окном
 ctx.save();rr(60,180,960,1080,60);ctx.clip();ctx.fillStyle='#2A2C34';ctx.fillRect(60,180,960,1080);rr(560,500,520,900,60);F('#3A2A26',5);rr(600,440,300,180,40);F('#3A2A26',5);
 const g=ctx.createLinearGradient(0,180,0,1260);g.addColorStop(0,'rgba(255,220,160,0.15)');g.addColorStop(1,'rgba(0,0,0,0.3)');
 const m=lip('S',t),wave=clamp((t-10.7)/0.3,0,1)*(t<12.6?1:0);
 hero(500,2350,2100,Object.assign({},SLAVA,{look:[-4,6],lid:0.35,brow:'up',mouth:'smile',mouthOpen:m,tilt:-0.04+Math.sin(t*1.8)*0.03,lean:0.04,arms:{l:{e:[-200,420],w:[-150+Math.sin(t*9)*30*wave,250],h:'palm'}}}),t);
 ctx.fillStyle=g;ctx.fillRect(60,180,960,1080);ctx.restore();
 ctx.save();rr(60,180,960,1080,60);ctx.clip();for(let i=0;i<22;i++){const y=(rnd(i+9)*1080+t*90*(0.5+rnd(i)))%1080+180;circ(80+rnd(i+1)*920,y,5+rnd(i+2)*8);ctx.fillStyle='rgba(220,235,255,0.35)';ctx.fill();S([[80+rnd(i+1)*920,y],[80+rnd(i+1)*920,y-40]],3,'rgba(220,235,255,0.2)');}ctx.restore();
 rr(80,1400,240,46,16);F('#9AA0A8',4);
 ctx.restore();rainFx(t,0.25);vig(0.35);}
function S4(t,lt){ctx.save();cam(lerp(1.0,1.1,lt/3.4),540,980);carInterior(t);
 const give=easeOut(clamp((lt-0.1)/0.5,0,1)),take=clamp((lt-0.7)/0.3,0,1),drink=clamp((lt-1.1)/0.4,0,1);
 // Слава за рулём слева
 const sa={l:{e:[-170,430],w:[-120,620]}};sa.r=take<1?mix2({e:[160,420],w:[150,560]},{e:[260,360],w:[420,330],h:'palm'},give):mix2({e:[260,360],w:[420,330],h:'palm'},{e:[160,420],w:[150,560]},clamp((lt-0.9)/0.4,0,1));
 hero(270,2050,1500,Object.assign({},SLAVA,{look:[10,2],lid:0.4,mouth:'smirk',brow:'calm',turn:0.5,arms:sa}),t);
 // Даня справа
 const da={r:{e:[160,440],w:[120,600]}};da.l=drink>0?mix2({e:[-220,380],w:[-300,320],h:'palm'},{e:[-160,330],w:[-30,170],h:'palm'},drink):mix2({e:[-150,440],w:[-110,600]},{e:[-220,380],w:[-300,320],h:'palm'},take);
 const D=Object.assign({},DANYA,{look:[-12,4],lid:0.2+clamp((lt-1.8)/0.9,0,1)*0.6,brow:'calm',mouth:drink>0.5?'o':'flat',turn:-0.4,tilt:drink*0.18,arms:da});
 hero(800,2060,1450,D,t);
 if(take<1){const [bx,by]=WP(270,2050,1500,sa.r.w[0],sa.r.w[1]);bottle(bx+14,by-10,0.15,1.1);}else{const [bx,by]=WP(800,2060,1450,da.l.w[0],da.l.w[1]);bottle(bx+10,by-20,drink*-2.2+0.2,1.05);}
 wheel(270,1260,230,t);dash();ctx.restore();
 // глаза закрываются
 const c=clamp((t-15.6)/1.3,0,1);if(c>0){ctx.save();ctx.filter=`blur(${c*10}px)`;ctx.restore();const h=c*H/2;ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);ctx.lineTo(W,h-60);ctx.quadraticCurveTo(540,h+80,0,h-60);ctx.fill();ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(W,H);ctx.lineTo(W,H-h+60);ctx.quadraticCurveTo(540,H-h-80,0,H-h+60);ctx.fill();ctx.fillStyle=`rgba(0,0,0,${c*0.6})`;ctx.fillRect(0,0,W,H);}
 vig(0.4);}
function S5(t,lt){ctx.save();const sh=lt<0.4?Math.sin(lt*80)*10*(1-lt/0.4):0;cam(lerp(1.15,1.02,ease(lt/2)),540+sh,1150);bgBase();const [bx,by,fl]=bulb(t,540,440,0.12);
 const up=ease(clamp((lt-0.9)/0.8,0,1));const look=lt<1.8?[0,-4]:(lt<2.3?[-16,0]:(lt<2.8?[16,0]:[0,-12]));
 ctx.save();ctx.translate(560,1620);ctx.rotate(-Math.PI/2*(1-up));hero(0,0,980,Object.assign({},DANYA,{cap:null,look,lid:lt<0.6?0.9-lt:0.1,brow:'up',mouth:'o',tilt:lt>1.8?Math.sin(lt*3)*0.06:0}),t);ctx.restore();
 if(up<0.3){ctx.save();ctx.translate(300,1650);ctx.rotate(0.3);ctx.scale(1,0.6);circ(0,0,60);ctx.restore();}
 ctx.restore();darkness(540,520,fl,0.72);vig(0.45);if(lt<0.5){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.5})`;ctx.fillRect(0,0,W,H);}tag(17.4,t,'ПОДВАЛ',540,150,'#9AA0A8');}
function S5b(t,lt){ctx.save();cam(lerp(1.0,1.15,lt/1.4),540,900);ctx.fillStyle='#3A3C42';ctx.fillRect(0,0,W,H);
 for(let y=0,r=0;y<H;y+=110,r++)for(let x=-(r%2)*110;x<W;x+=220){rr(x+4,y+4,212,102,6);const v=rnd(x*3+y);ctx.fillStyle=`rgb(${80+v*18|0},${82+v*18|0},${88+v*18|0})`;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(20,20,26,0.6)';ctx.stroke();}
 for(let r=80;r<420;r+=70){ctx.beginPath();ctx.arc(1080,0,r,Math.PI/2,Math.PI);ctx.lineWidth=3;ctx.strokeStyle='rgba(230,230,230,0.3)';ctx.stroke();}
 const pan=Math.sin(lt*1.5)*0.18;rr(700,300,200,60,8);F('#5A5E66',5);S([[800,360],[720,560]],26,OL);S([[800,360],[720,560]],18,'#7A7E86');
 ctx.save();ctx.translate(640,700);ctx.rotate(-0.4+pan);rr(-200,-110,400,220,30);F('#E8E4DC',6);rr(-200,-110,400,60,30);F('#D0CCC4',4);circ(-200,0,96);F('#2A2A30',6);circ(-200,0,60);F('#0E0E14',4);circ(-222,-20,18);ctx.fillStyle='rgba(160,200,255,0.6)';ctx.fill();
 const on=Math.floor(lt*2)%2===0;circ(120,-40,18);ctx.fillStyle=on?'#FF2A2A':'#5A1414';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();if(on){const g=ctx.createRadialGradient(120,-40,4,120,-40,120);g.addColorStop(0,'rgba(255,40,40,0.7)');g.addColorStop(1,'rgba(255,40,40,0)');ctx.fillStyle=g;ctx.fillRect(-20,-180,280,280);}ctx.restore();
 ctx.restore();vig(0.55);
 ctx.strokeStyle='rgba(255,255,255,0.8)';ctx.lineWidth=6;[[60,300,1],[1020,300,-1]].forEach(([x,y,s])=>{S([[x,y+80],[x,y],[x+s*80,y]],6,'rgba(255,255,255,0.8)');S([[x,1500-80],[x,1500],[x+s*80,1500]],6,'rgba(255,255,255,0.8)');});
 if(Math.floor(lt*2)%2===0){circ(120,380,14);ctx.fillStyle='#FF2A2A';ctx.fill();}ctx.font='800 44px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('REC',148,396);ctx.textAlign='right';ctx.fillText('CAM 02',1000,396);}
function S6(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/4.3),540,1100);door(t,0,0.25);
 const tk=easeOut(clamp((lt-0.8)/0.6,0,1));if(tk>0){ctx.save();ctx.translate(lerp(530,560,tk),lerp(1600,1730,tk));ctx.scale(lerp(0.8,1.25,tk),lerp(0.8,1.25,tk));tray(0,0);ctx.restore();
  const hx=lerp(470,380,clamp((lt-1.4)/0.4,0,1));if(lt<1.9){ctx.save();ctx.beginPath();ctx.rect(250,1500,560,160);ctx.clip();palm(hx+lerp(0,140,tk),1585,Math.PI*0.5,1,'#D9A882');ctx.restore();}}
 // тень ног под дверью
 if(lt>2.8){const k=clamp((lt-2.8)/1.2,0,1);for(const dx of [-40,40]){ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(480+dx+k*300,1586,50,12);}}
 const wk=clamp((lt-1.6)/1.0,0,1);hero(lerp(980,880,wk),1880,980,Object.assign({},DANYA,{look:[-16,8],lid:0.15,brow:'up',mouth:'o',turn:-0.4,walk:wk>0&&wk<1?lt*7:undefined,arms:lt>2.6?{l:{e:[-200,420],w:[-290,380],h:'palm'}}:null}),t);
 ctx.restore();const [bx,by,fl]=[700,0,0.95];darkness(800,100,fl,0.6,1300);vig(0.45);tag(21.3,t,'РАЗ В ДЕНЬ',540,150,'#C98A3A');}
function S7(t,lt){ctx.save();cam(lerp(1.4,1.7,ease(lt/2.2)),560,1000);bgBase();const fl=0.6+0.4*Math.abs(Math.sin(t*23)*Math.sin(t*7));const [bx,by]=bulb(t,540,440,0.03);
 hero(560,1900,1000,Object.assign({},DANYA,{look:[0,-14],lid:0.05,brow:'up',mouth:'o',tilt:-0.06,arms:{r:{e:[160,420],w:[120,560]},l:{e:[-180,380],w:[-200,240],h:'palm'}}}),t);
 ctx.restore();
 // свет телевизора сквозь щели потолка
 for(let i=0;i<5;i++){const x=120+i*200;const a=(0.2+0.25*Math.abs(Math.sin(t*9+i)))*clamp(lt/0.4,0,1);ctx.fillStyle=`rgba(140,180,255,${a})`;P([[x,0],[x+14,0],[x+120,900],[x+40,900]]);ctx.fill();}
 for(let i=0;i<30;i++){const y=((rnd(i)*900+lt*220*(0.5+rnd(i+5))))%1500,x=rnd(i+40)*W+Math.sin(t+i)*20;circ(x,y,2+rnd(i+3)*3);ctx.fillStyle='rgba(220,210,190,0.7)';ctx.fill();}
 darkness(540,520,fl,0.55);vig(0.45);tag(25.5,t,'СВЕРХУ — ТЕЛЕВИЗОР',540,150,'#5AA0E8');}
function newsStudio(t){const g=ctx.createLinearGradient(0,0,920,1020);g.addColorStop(0,'#1E3A7A');g.addColorStop(1,'#0E1A3A');ctx.fillStyle=g;ctx.fillRect(0,0,920,1020);
 ctx.strokeStyle='rgba(120,170,255,0.25)';ctx.lineWidth=2;for(let i=0;i<10;i++){ctx.beginPath();ctx.ellipse(250,420,80+i*40,200,0,0,Math.PI*2);ctx.stroke();}
 for(let x=0;x<920;x+=60)S([[x,0],[x,1020]],1,'rgba(120,170,255,0.12)');
 hero(230,1500,1250,Object.assign({},ANCH,{look:[4,4],lid:0.3,mouth:'flat',mouthOpen:lip('A',t),tilt:Math.sin(t*1.4)*0.03}),t);
 rr(-20,700,560,330,10);F('#C9D4E8',5);ctx.fillStyle='#2B3F86';ctx.fillRect(-20,700,560,40);
 // фото Дани
 rr(500,120,380,520,16);F('#F4F2EE',6);ctx.save();rr(520,140,340,400,10);ctx.clip();ctx.fillStyle='#9AB8D0';ctx.fillRect(520,140,340,400);hero(690,1330,1150,Object.assign({},DANYA,{look:[0,4],lid:0.2,mouth:'smile',brow:'calm'}),0);ctx.restore();
 ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('ПРОПАЛ',690,585);ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.fillText('ДАНИИЛ, 16 ЛЕТ',690,622);}
function S8(t,lt){ctx.save();cam(lerp(1.0,1.06,lt/4.5),540,900);tvFrame(()=>{newsStudio(t);chyron(t,'СРОЧНО','ПРОПАЛ ПОДРОСТОК · ДЕНЬ 3','#C62828');},t);ctx.restore();vig(0.4);if(lt<0.25){ctx.fillStyle=`rgba(255,255,255,${0.6*(1-lt/0.25)})`;ctx.fillRect(0,0,W,H);}}
function report(t,lt){ctx.fillStyle='#141A2A';ctx.fillRect(0,0,920,1020);
 for(let i=0;i<14;i++){const x=rnd(i)*920;rr(x,300+rnd(i+3)*60,30+rnd(i+4)*40,400,4);ctx.fillStyle='#0A0E18';ctx.fill();}
 for(let i=0;i<6;i++){circ(rnd(i+20)*920,240+rnd(i+30)*80,70+rnd(i)*60);ctx.fillStyle='#10161E';ctx.fill();}
 const ph=Math.sin(t*9)>0;const g=ctx.createRadialGradient(ph?120:800,300,10,ph?120:800,300,600);g.addColorStop(0,ph?'rgba(255,40,40,0.45)':'rgba(40,90,255,0.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,920,1020);
 for(let i=0;i<5;i++){const x=60+i*190;hero(x,760,360,{top:'#F2A33A',topT:'jacket',bot:'#2A2A30',shoe:'#141414',hair:'#2A2A2A',hairS:'short',skin:'#C99A72',lid:0.4,mouth:'flat',back:true,wf:1},t);const fl=0.6+0.4*Math.sin(t*5+i);P([[x+20,560],[x+300,620],[x+300,520]]);ctx.fillStyle=`rgba(255,250,200,${0.12*fl})`;ctx.fill();}
 S([[0,780],[920,740]],10,'#F2D23A');for(let x=0;x<920;x+=80)S([[x,780-x*0.043],[x+40,778-x*0.043]],10,'#141414');
 const k=clamp((t-35.4)/0.4,0,1);
 hero(330,1500,1150,Object.assign({},OLEG,{look:[10,10],lid:0.55,brow:'sad',mouth:'sad',tilt:0.08+Math.sin(t*6)*0.015,arms:{r:{e:[150,400],w:[90,300],h:'palm'}}}),t);
 const tear=(lt*0.8)%1;circ(330-10+lt,1500-1150*1.0+1150/1100*150+tear*40,6);
 hero(620,1500,1180,Object.assign({},SLAVA,{look:k>0?[-2,4]:[-14,6],lid:k>0?0.55:0.35,brow:k>0?'angry':'sad',mouth:k>0?'smirk':'sad',tilt:-0.08,lean:-0.04,arms:{l:{e:[-170,330],w:[-330,280],h:'palm'},r:k>0?{e:[160,420],w:[140,560]}:{e:[150,380],w:[40,140],h:'palm'}}}),t);
 const [ex,ey]=WP(620,1500,1180,-40,150);ctx.fillStyle='rgba(160,210,255,0.9)';circ(ex,ey+((lt*0.6)%1)*50,7);ctx.fill();}
function S8b(t,lt){const k=ease(clamp((t-35.4)/0.6,0,1));ctx.save();cam(lerp(1.0,2.4,k),lerp(540,700,k),lerp(900,790,k));tvFrame(()=>{report(t,lt);chyron(t,'ЭФИР','ВЯЧЕСЛАВ ОРЛОВ · ДРУГ СЕМЬИ','#2B3F86');},t);ctx.restore();vig(0.4+k*0.2);if(k>0.5)pulse2(t,0.35);}
function S9(t,lt){ctx.save();const z=lerp(1.0,1.1,lt/1.8);cam(z,540,1000);const strip=t>37.9?clamp((t-37.9)/0.2,0,1):0.08;door(t,0,strip);
 if(t>37.9){const k=clamp((t-37.9)/0.15,0,1);ctx.save();ctx.translate(840,745);rr(-20-k*40,-15,40,30,6);F('#9AA0A8',3);ctx.restore();}
 ctx.restore();ctx.fillStyle='rgba(0,0,10,0.68)';ctx.fillRect(0,0,W,H);if(t>37.9){const g=ctx.createRadialGradient(540,1600,10,540,1600,500);g.addColorStop(0,'rgba(255,200,130,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
 vig(0.5);tag(36.6,t,'НОЧЬ · 03:17',540,150,'#B48AD9');}
function S10(t,lt){ctx.save();cam(lerp(1.0,1.12,lt/2.4),540,1000);const op=easeOut(clamp(lt/0.8,0,1))*0.22;
 // силуэт в проёме
 door(t,op,0);ctx.save();ctx.beginPath();ctx.rect(254,304,552*op+10,1292);ctx.clip();hero(330+552*op*0.2,1600,1150,Object.assign({},GHOST,{look:[10,4],lid:0.2,tilt:0.1,arms:{l:{e:[-150,420],w:[-40,320],h:'palm'}}}),t);ctx.restore();
 ctx.restore();ctx.fillStyle='rgba(0,0,10,0.35)';ctx.fillRect(0,0,W,H);vig(0.5);tag(38.3,t,'ШЁПОТ ЗА ДВЕРЬЮ',540,150,'#F23B2E');}
function S11(t,lt){const sh=Math.sin(t*40)*4*clamp(lt/0.3,0,1);ctx.save();cam(lerp(3.0,3.6,ease(lt/3.4)),560+sh,1010);bgBase();
 const fl=0.8;hero(560,1900,1000,Object.assign({},DANYA,{look:[-6,2],lid:0,brow:'up',mouth:lt>1.6?'sad':'o',tilt:Math.sin(t*2)*0.03}),t);
 ctx.restore();const g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(255,200,130,0.25)');g.addColorStop(0.5,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(0,0,12,0.3)';ctx.fillRect(0,0,W,H);vig(0.55);pulse2(t,0.35);}
function S12(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('МЕНЯ ПОХИТИЛИ · СЕРИЯ 1',540,1220);ctx.restore();}
const SC=[[0,S1],[5.1,S2],[10.4,S3],[13.6,S4],[17.1,S5],[19.7,S5b],[21.1,S6],[25.4,S7],[27.6,S8],[32.1,S8b],[36.4,S9],[38.2,S10],[40.6,S11],[44.2,S12]];
const SUBY=[1150,1640,1700,1640,1180,1640,1180,1640,1700,1700,1180,1720,1660,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];SC[i][1](t,lt);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
