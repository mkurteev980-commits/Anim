let LIPX=__LIPX__;
const MAX={top:'#E8A93A',topT:'hoodie',inner:'#2A2A30',bot:'#22262E',shoe:'#F2F0EA',sneaker:true,hair:'#B98A4E',hairS:'messy',skin:'#F0C8A6',iris:'#4A7A5A',lid:0.25,brow:'calm',mouth:'flat',ears:true,freckles:true,wf:0.95};
const DRV={top:'#2A3446',topT:'jacket',inner:'#9AB4C8',bot:'#2A2E38',shoe:'#141414',hair:'#2A2420',hairS:'short',skin:'#E8BC98',iris:'#4A5A4A',lid:0.45,brow:'calm',mouth:'smile',ears:true,mustache:true,wf:1.1};
const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
function WP(x,y,Hh,lx,ly){const k=Hh/1100;return [x+lx*k,y-1100*k+ly*k];}
const LINES=[
 [0.3,2.85,'ФАРЫ ПОГАСЛИ.|ОН ВЁЗ МЕНЯ В *ЛЕС.'],[3.4,6.55,'НА ПЕРЕЕЗДЕ МАШИНА ВСТАЛА.|ШЛАГБАУМ. *ПОЕЗД.'],[6.8,8.8,'«СИДИ ТИХО.|ЭТО *НЕДОЛГО.»'],
 [9.8,12.75,'ДВЕРИ НЕ ОТКРЫВАЛИСЬ.|ТОГДА Я УДАРИЛ НОГОЙ|В *СТЕКЛО.'],[15.3,16.5,'«МАКСИМ! *СТОЙ!»'],
 [17.2,20.25,'Я БЕЖАЛ НА СВЕТ.|ЗАПРАВКА. *КРУГЛОСУТОЧНАЯ.'],[21.6,23.55,'«ДАЙТЕ ПОЗВОНИТЬ!|*ПОЖАЛУЙСТА!»'],[23.7,24.95,'«ЗВОНИ, *СЫНОК.»'],
 [25.4,26.65,'Я НАБРАЛ *112.'],[27.4,29.7,'«АЛЛО! МЕНЯ *ПОХИТИЛИ!|ТАКСИСТ…»'],[30.2,32.3,'«ДЕЖУРНАЯ ЧАСТЬ.|СЕРЖАНТ *ГРОМОВ СЛУШАЕТ.»'],
 [33.2,34.55,'Я ЗНАЛ ЭТОТ *ГОЛОС.'],[34.8,37.25,'«СТОЙ ТАМ, МАКСИМ.|Я УЖЕ *ЕДУ.»'],[38.8,40.4,'«АНДРЮША…|ОН *ЗДЕСЬ.»'],[42.2,44.45,'КАССИРША ЗАПЕРЛА ДВЕРЬ|*ИЗНУТРИ.'],
];
__SUBS__
function rainFx(t,a=0.5,sp=1){ctx.save();ctx.strokeStyle=`rgba(210,225,245,${a})`;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<120;i++){const x=(rnd(i)*W*1.2+t*120*sp)%(W*1.2)-60,y=(rnd(i+300)*H+t*2200*sp)%H;ctx.moveTo(x,y);ctx.lineTo(x-14,y+60);}ctx.stroke();ctx.restore();}
function headphones(x,y,Hh){const k=Hh/1100;ctx.save();ctx.translate(x,y-1100*k);ctx.scale(k,k);ctx.lineWidth=16;ctx.strokeStyle='#141018';ctx.beginPath();ctx.arc(0,250,95,0.15*Math.PI,0.85*Math.PI);ctx.stroke();ctx.lineWidth=10;ctx.strokeStyle='#F4F2EE';ctx.stroke();[-1,1].forEach(s=>{rr(s*92-22,240,44,64,18);F('#F4F2EE',5);});ctx.restore();}
function maxH(x,y,Hh,o,t){hero(x,y,Hh,Object.assign({},MAX,o),t);headphones(x+(o.lean?o.lean*-300*Hh/1100:0),y,Hh);}
function phoneIn(x,y,s,fn){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-60,-110,120,220,18);F('#141418',5);ctx.save();rr(-50,-96,100,186,10);ctx.clip();fn&&fn();ctx.restore();ctx.restore();}
// ---------- ГОРОД НОЧЬЮ ----------
function bgCity(t){cached('city',()=>{const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#0B0F22');g.addColorStop(1,'#1E2440');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<9;i++){const bx=i*130-40,bw=120+rnd(i)*60,bh=500+rnd(i+9)*500;rr(bx,1300-bh,bw,bh,4);F(i%2?'#151A2E':'#1A1F36',4);for(let wy=1300-bh+40;wy<1260;wy+=70)for(let wx=bx+18;wx<bx+bw-30;wx+=42){if(rnd(wx*3+wy)>0.55){rr(wx,wy,24,34,3);ctx.fillStyle=rnd(wx+wy)>0.5?'#F2C86A':'#8AB4E8';ctx.fill();}}}
 ctx.fillStyle='#1A1C24';ctx.fillRect(0,1300,W,H-1300);ctx.fillStyle='#2A2C36';ctx.fillRect(0,1300,W,120);S([[0,1420],[W,1420]],8,'#141418');
 for(let x=40;x<W;x+=220)rr(x,1640,120,16,4),ctx.fillStyle='#D8D4C8',ctx.fill();
 // остановка
 rr(560,880,460,24,6);F('#3A4A5E',5);[580,1000].forEach(x=>{rr(x-8,900,16,420,4);F('#5A6474',4);});rr(600,920,380,300,8);ctx.fillStyle='rgba(150,200,240,0.18)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#141418';ctx.stroke();
 rr(640,950,160,200,6);F('#E8E4DA',4);ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('РЕКЛАМА',720,1000);ctx.fillStyle='#2A2A30';ctx.font='700 22px Montserrat';ctx.fillText('такси «ЛУНА»',720,1050);ctx.fillText('24/7',720,1085);
 rr(820,1200,160,26,6);F('#7A5A3A',4);
 // фонарь
 rr(150,560,18,760,4);F('#3A3E48',4);P([[120,560],[260,540],[270,570],[130,590]]);F('#3A3E48',4);ell(240,580,30,12);ctx.fillStyle='#FFE6A0';ctx.fill();
 // лужи
 [[200,1560,160,26],[700,1720,220,30]].forEach(([x,y,a,b])=>{ell(x,y,a,b);ctx.fillStyle='rgba(120,150,210,0.35)';ctx.fill();});});
 const lg=ctx.createRadialGradient(240,600,10,240,900,700);lg.addColorStop(0,'rgba(255,220,150,0.35)');lg.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);}
function taxi(x,y,s,wr,lights){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ell(0,0,440,30);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();
 P([[-430,-60],[-440,-150],[-400,-190],[-250,-205],[-150,-320],[150,-320],[260,-210],[400,-195],[440,-150],[430,-60]]);F('#8A8E96',6);
 P([[-130,-305],[-10,-305],[-10,-212],[-230,-212]]);F('#2A3448',5);P([[10,-305],[140,-305],[235,-212],[10,-212]]);F('#2A3448',5);
 rr(-70,-372,140,52,8);F('#F2C83A',4);for(let i=0;i<4;i++){rr(-62+i*32,-366,16,16,1);ctx.fillStyle='#141418';ctx.fill();}ctx.font='900 22px Montserrat';ctx.fillStyle='#141418';ctx.textAlign='center';ctx.fillText('ТАКСИ',0,-332);
 S([[-420,-150],[420,-150]],4,'rgba(255,255,255,0.25)');S([[0,-205],[0,-70]],4,'#3A3E46');rr(-90,-160,50,10,4);F('#D0D4DA',2);rr(60,-160,50,10,4);F('#D0D4DA',2);
 rr(-200,-120,400,30,4);F('#F2C83A',3);
 rr(400,-180,40,26,6);F(lights?'#FFF6C8':'#6A6A60',3);rr(-440,-175,30,24,6);F('#C62828',3);
 if(lights){const g=ctx.createLinearGradient(440,0,900,0);g.addColorStop(0,'rgba(255,246,200,0.55)');g.addColorStop(1,'rgba(255,246,200,0)');ctx.fillStyle=g;P([[440,-180],[1000,-320],[1000,40],[440,-150]]);ctx.fill();}
 [-270,280].forEach(wx=>{circ(wx,-50,74);F('#141414',6);circ(wx,-50,40);F('#9AA0A8',4);ctx.save();ctx.translate(wx,-50);ctx.rotate(wr);for(let i=0;i<5;i++){ctx.rotate(Math.PI*2/5);S([[0,0],[0,-36]],6,'#5A5E66');}ctx.restore();circ(wx,-50,10);F('#2A2A2A',2);});
 ctx.restore();}
// ---------- САЛОН ----------
function carInterior(t,turn){ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.beginPath();ctx.moveTo(60,240);ctx.lineTo(1020,240);ctx.lineTo(1080,900);ctx.lineTo(0,900);ctx.closePath();ctx.clip();
 const g=ctx.createLinearGradient(0,240,0,900);g.addColorStop(0,'#141A2E');g.addColorStop(1,'#2A3048');ctx.fillStyle=g;ctx.fillRect(0,240,W,660);
 const off=(turn||0)*400+t*30;for(let i=0;i<9;i++){const x=((rnd(i)*1400+off*(0.6+rnd(i+2)))%1400)-160,h=200+rnd(i+5)*300;rr(x,900-h,120,h,4);ctx.fillStyle='#0E1222';ctx.fill();for(let j=0;j<5;j++)if(rnd(i*7+j)>0.4){rr(x+20+(j%2)*50,900-h+30+j*50,26,30,3);ctx.fillStyle='#E8C06A';ctx.fill();}}
 for(let i=0;i<5;i++){const x=((i*260+t*400+(turn||0)*900)%1400)-160;S([[x,900],[x+30,560]],6,'rgba(255,220,150,0.35)');}
 for(let i=0;i<14;i++){circ(100+rnd(i)*880,300+rnd(i+20)*560,6+rnd(i+3)*12);ctx.fillStyle='rgba(220,235,255,0.3)';ctx.fill();}
 rainFx(t,0.25,0.6);ctx.restore();
 const wa=Math.sin(t*3)*0.9;[[260,900],[700,900]].forEach(([x,y])=>{ctx.save();ctx.translate(x,y);ctx.rotate(-1.2+wa);S([[0,0],[0,-460]],10,'#101014');ctx.restore();});
 rr(0,170,W,80,0);ctx.fillStyle='#1E2028';ctx.fill();
 // зеркало заднего вида
 rr(400,250,280,90,16);F('#2A2C34',5);rr(414,262,252,66,10);ctx.fillStyle='#3A4258';ctx.fill();
 ctx.save();ctx.translate(540,340);ctx.rotate(Math.sin(t*2)*0.15);S([[0,0],[0,60]],3,'#888');P([[0,60],[30,130],[-30,130]]);F('#3A9A4A',3);ctx.restore();}
function dash(t,radio,nav){P([[0,1200],[W,1200],[W,H],[0,H]]);ctx.fillStyle='#22242C';ctx.fill();S([[0,1200],[W,1200]],8);
 rr(420,1240,240,120,12);F('#141418',4);rr(432,1252,216,60,6);ctx.fillStyle=radio?'#2A6A4A':'#0A0C0E';ctx.fill();if(radio){ctx.font='800 30px Montserrat';ctx.fillStyle='#9AF2B8';ctx.textAlign='center';ctx.fillText('FM 103.7',540,1294);}
 for(let i=0;i<4;i++){circ(456+i*44,1336,12);F('#5A5E66',2);}
 rr(720,1250,260,50,12);F('#1A1C22',3);for(let x=740;x<960;x+=20)S([[x,1260],[x,1290]],3,'#0E0F14');}
function seatBack(x,y){rr(x-200,y,400,700,80);F('#2A2C34',6);rr(x-110,y-170,220,170,50);F('#2A2C34',6);}
function wheel(x,y,r,t,a){ctx.save();ctx.translate(x,y);ctx.rotate(a!==undefined?a:Math.sin(t*1.5)*0.08);circ(0,0,r);ctx.lineWidth=36;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=26;ctx.strokeStyle='#2A2A30';ctx.stroke();S([[-r,0],[r,0]],20,'#2A2A30');circ(0,0,50);F('#1A1A1E',5);ctx.restore();}
function cabin(t,o){// водитель слева, Макс сзади справа
 carInterior(t,o.turn);
 hero(800,1900,1050,Object.assign({},MAX,{look:o.mlook||[-10,2],lid:o.mlid!==undefined?o.mlid:0.25,brow:o.mbrow||'calm',mouth:o.mmouth||'flat',mouthOpen:lip('M',t),lean:o.mlean||0,tilt:o.mtilt||0,arms:{l:{e:[-130,440],w:[-60,600]},r:{e:[130,440],w:[60,600]}}}),t);
 headphones(800,1900,1050);
 seatBack(780,1520);
 hero(300,2050,1500,Object.assign({},DRV,{look:o.dlook||[4,2],lid:0.45,mouth:o.dmouth||'smile',brow:'calm',turn:0.4,mouthOpen:lip('D',t),arms:o.darms||{l:{e:[-170,430],w:[-120,620]},r:{e:[160,420],w:[150,600]}}}),t);
 wheel(290,1260,230,t,o.wheel);dash(t,o.radio);}
__FX__
const KAS={top:'#2E7A6A',topT:'cardigan',inner:'#E8E4DA',bot:'#3A3440',botT:'skirt',tights:'#C8A88A',shoe:'#2A1E1A',hair:'#A8482E',hairS:'bun',skin:'#F0C4A0',iris:'#5A6A3A',lid:0.5,brow:'calm',mouth:'smile',lashes:true,lips:'#B0303A',earrings:true,wrinkles:true,badgeName:true,wf:1.15};
const HITS=[[12.45,10],[12.9,22],[13.0,10],[14.2,8],[15.2,10],[21.4,8],[41.7,16],[45.9,16]];
const WORDS=[[12.9,'БАХ!',540,560,'#F23B2E',-0.1],[13.05,'ДЗЫНЬ!',560,1320,'#9AD4FF',0.1],[14.2,'ТУ-ТУУУ!',540,420,'#F2D23A',0.06],[15.2,'ШЛЁП!',380,1660,'#C89A5A',-0.1],[18.2,'ТОП-ТОП',760,1640,'#F2D23A',-0.08],[21.4,'ДЗИНЬ!',820,520,'#F2D23A',0.1],[41.7,'ЩЁЛК',300,1220,'#F23B2E',-0.06]];
let MUD=0;
// лобовое: ночной лес + переезд
function carInterior(t,turn){ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.beginPath();ctx.moveTo(60,240);ctx.lineTo(1020,240);ctx.lineTo(1080,900);ctx.lineTo(0,900);ctx.closePath();ctx.clip();
 ctx.fillStyle='#070A14';ctx.fillRect(0,240,W,660);
 for(let i=0;i<14;i++){const x=i*90-20,h=260+rnd(i)*200;P([[x,900],[x+45,900-h],[x+90,900]]);ctx.fillStyle='#0C1420';ctx.fill();}
 if(window.CROSS){const on=Math.floor(t*2.4)%2;[[330,on],[750,1-on]].forEach(([x,o])=>{rr(x-8,560,16,340,3);F('#3A3E48',3);circ(x-30,560,30);ctx.fillStyle=o?'#FF3B2E':'#3A1010';ctx.fill();circ(x+30,560,30);ctx.fillStyle=o?'#3A1010':'#FF3B2E';ctx.fill();});
  ctx.save();ctx.translate(180,780);ctx.rotate(0.02);rr(0,0,720,34,8);ctx.fillStyle='#F4F2EE';ctx.fill();for(let i=0;i<6;i++){rr(i*120+10,0,60,34,0);ctx.fillStyle='#C62828';ctx.fill();}ctx.restore();
  const g=ctx.createRadialGradient(540,600,40,540,600,700);g.addColorStop(0,`rgba(255,40,30,${0.18+0.12*Math.floor(t*2.4)%2})`);g.addColorStop(1,'rgba(255,40,30,0)');ctx.fillStyle=g;ctx.fillRect(0,240,W,660);
  if(t>8.6){const x=((t-8.6)*2600)%2600-1200;for(let i=0;i<4;i++){rr(x+i*420,600,400,240,10);F('#2A3446',5);for(let j=0;j<4;j++){rr(x+i*420+30+j*90,640,60,60,6);ctx.fillStyle='#E8C06A';ctx.fill();}}}}
 for(let i=0;i<14;i++){circ(100+rnd(i)*880,300+rnd(i+20)*560,6+rnd(i+3)*12);ctx.fillStyle='rgba(220,235,255,0.18)';ctx.fill();}
 ctx.restore();rr(0,170,W,80,0);ctx.fillStyle='#1E2028';ctx.fill();
 rr(400,250,280,90,16);F('#2A2C34',5);rr(414,262,252,66,10);ctx.fillStyle='#3A4258';ctx.fill();}
function cabin(t,o){carInterior(t,o.turn);
 if(!o.noMax){hero(800,1900,1050,Object.assign({},MAX,{mud:o.mud||0,look:o.mlook||[-10,2],lid:o.mlid!==undefined?o.mlid:0.25,brow:o.mbrow||'calm',mouth:o.mmouth||'flat',lean:o.mlean||0,tilt:o.mtilt||0,arms:{l:{e:[-130,440],w:[-60,600]},r:{e:[130,440],w:[60,600]}}}),t);headphones(800,1900,1050);}
 seatBack(780,1520);
 if(o.glassOut){ctx.save();ctx.beginPath();ctx.rect(900,400,180,560);ctx.clip();for(let i=0;i<10;i++){S([[900+rnd(i)*180,400+rnd(i+3)*560],[900+rnd(i+5)*180,400+rnd(i+7)*560]],3,'rgba(200,230,255,0.5)');}ctx.restore();}
 hero(300,2050,1500,Object.assign({},DRV,{cap:o.cap?'police':undefined,look:o.dlook||[4,2],lid:0.45,mouth:o.dmouth||'smile',brow:o.dbrow||'calm',turn:0.4+(o.dturn||0)*0.5,tilt:(o.dturn||0)*0.08,mouthOpen:lip('D',t),arms:o.darms||{l:{e:[-170,430],w:[-120,620]},r:{e:[160,420],w:[150,600]}}}),t);
 wheel(290,1260,230,t,o.wheel);dash(t,false);}
// ---------- СЦЕНЫ ----------
function B1(t,lt){ctx.save();cam(1.0,540,1000);roadNight(t,lt*400);taxi(lerp(250,620,ease(lt/3.2)),1500,0.6,-lt*10,false);ctx.fillStyle='rgba(0,0,10,0.55)';ctx.fillRect(0,0,W,H);ctx.restore();vig(0.6,'0,0,10');tag(0.2,t,'НОЧЬ · 00:12',540,150,'#9AD4FF');}
function B2(t,lt){window.CROSS=true;ctx.save();cam(lerp(1.0,1.08,lt/6.4),560,1050);
 const lk=Math.sin(t*1.7)>0?[-12,-2]:[12,0];cabin(t,{mlook:t>6.8?[-10,2]:lk,mbrow:'sad',mmouth:t>6.8?'o':'flat',mlid:t>6.8?0.05:0.25,mtilt:Math.sin(t*1.7)*0.05,mlean:t>6.8?0.05:0,dlook:t>6.8?[16,0]:[2,-2],dmouth:'flat',dturn:t>6.8?ease(clamp((t-6.8)/0.4,0,1)):0});
 const on=Math.floor(t*2.4)%2;ctx.fillStyle=`rgba(255,30,20,${on?0.10:0.03})`;ctx.fillRect(0,0,W,H);
 ctx.restore();vig(0.55,'0,0,10');window.CROSS=false;}
function B3(t,lt){// дёргает ручку → ложится и бьёт ногой
 if(t<11.6){window.CROSS=true;ctx.save();cam(lerp(1.1,1.2,lt/2),640,1080);
  carInterior(t);const pull=Math.sin(t*14);
  hero(800,1900,1050,Object.assign({},MAX,{look:[14,4],lid:0,brow:'sad',mouth:'o',lean:0.06+pull*0.02,tilt:0.04,arms:{r:{e:[220,400],w:[360+pull*25,380],h:'fist'},l:{e:[-130,440],w:[-60,600]}}}),t);headphones(800,1900,1050);
  seatBack(780,1520);rr(1000,1000,80,500,10);F('#22242C',5);rr(1000,1180,70,60,12);F('#9AA0A8',4);
  hero(300,2050,1500,Object.assign({},DRV,{look:[4,-2],lid:0.45,mouth:'flat',brow:'calm',turn:0.4,arms:{l:{e:[-170,430],w:[-120,620]},r:{e:[160,420],w:[150,600]}}}),t);
  wheel(290,1260,230,t);dash(t,false);
  const on=Math.floor(t*2.4)%2;ctx.fillStyle=`rgba(255,30,20,${on?0.1:0.03})`;ctx.fillRect(0,0,W,H);
  ctx.restore();window.CROSS=false;vig(0.55,'0,0,10');return;}
 if(t<12.35){// крупно: Макс вцепился в подголовник, отклоняется назад, замахивается ногой
  window.CROSS=true;const k=ease(clamp((t-11.6)/0.5,0,1));ctx.save();cam(lerp(1.7,1.9,k),760,1180);carInterior(t);
  hero(800,1900,1050,Object.assign({},MAX,{look:[16,2],lid:0.1,brow:'angry',mouth:'flat',lean:lerp(0,-0.14,k),tilt:-0.06*k+Math.sin(t*30)*0.01,arms:{l:{e:[-230,430],w:[-330,590],h:'fist'},r:{e:[230,430],w:[330,590],h:'fist'}}}),t);headphones(800,1900,1050);
  seatBack(780,1520);const on=Math.floor(t*2.4)%2;ctx.fillStyle=`rgba(255,30,20,${on?0.1:0.03})`;ctx.fillRect(0,0,W,H);ctx.restore();window.CROSS=false;vig(0.55,'0,0,10');return;}
 // крупно окно изнутри: кроссовок бьёт 2 раза, на втором — стекло вдребезги
 ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);const kicks=[12.45,12.9];let ext=0;kicks.forEach(k0=>{const d=t-k0;if(d>-0.22&&d<0.18)ext=Math.max(ext,d<0?1+d/0.22:1-d/0.18);});if(t>12.9)ext=Math.max(ext,t<13.1?1:0);
 const shake=t>12.45&&t<12.6?Math.sin(t*120)*8:0;ctx.save();cam(1.0,540,960);ctx.translate(shake,0);
 rr(100,280,880,940,40);F('#22242C',8);ctx.save();rr(140,320,800,860,24);ctx.clip();ctx.fillStyle='#0A0E1A';ctx.fillRect(140,320,800,860);
 for(let i=0;i<9;i++){const x=150+i*95,h=300+rnd(i)*300;P([[x,1180],[x+48,1180-h],[x+95,1180]]);ctx.fillStyle='#101A28';ctx.fill();}
 const on=Math.floor(t*2.4)%2;circ(780,560,34);ctx.fillStyle=on?'#FF3B2E':'#3A1010';ctx.fill();ctx.fillStyle=`rgba(255,40,30,${on?0.2:0.05})`;ctx.fillRect(140,320,800,860);
 if(t>12.45&&t<=12.9){ctx.lineWidth=4;ctx.strokeStyle='rgba(230,245,255,0.8)';for(let i=0;i<6;i++){const a=i/6*Math.PI*2+0.3;S([[560,760],[560+Math.cos(a)*70,760+Math.sin(a)*70]],4,'rgba(230,245,255,0.8)');}}
 if(t>12.9&&t<13.02){ctx.lineWidth=5;ctx.strokeStyle='rgba(230,245,255,0.95)';for(let i=0;i<14;i++){const a=i/14*Math.PI*2;ctx.beginPath();ctx.moveTo(560,760);let x=560,y=760;for(let j=0;j<4;j++){x+=Math.cos(a+rnd(i*4+j)*0.6)*110;y+=Math.sin(a+rnd(i*4+j)*0.6)*110;ctx.lineTo(x,y);}ctx.stroke();}}
 if(t<=12.9){ctx.fillStyle='rgba(200,230,255,0.08)';ctx.fillRect(140,320,800,860);S([[180,360],[420,600]],6,'rgba(255,255,255,0.15)');}
 ctx.restore();
 if(t>13.0){for(let i=0;i<14;i++){const sx=140+rnd(i+30)*800,top=rnd(i+31)>0.5,y=top?320:1180;P([[sx,y],[sx+34,y],[sx+17,y+(top?60:-60)]]);ctx.fillStyle='rgba(210,235,255,0.85)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();}
  for(let i=0;i<26;i++){const d=t-13.0,a=rnd(i+50)*Math.PI*2,v=300+rnd(i+51)*800;ctx.save();ctx.translate(560+Math.cos(a)*v*d,760+Math.sin(a)*v*d+d*d*900);ctx.rotate(a+d*6);P([[0,0],[30,8],[10,30]]);ctx.fillStyle='rgba(210,235,255,0.85)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();ctx.restore();}}
 // нога в джинсах и кроссовке входит снизу слева
 const bx=lerp(60,500,ease(ext)),by=lerp(1650,840,ease(ext));ctx.save();ctx.translate(bx,by);ctx.rotate(-0.75);rr(-460,-70,440,140,50);F(MAX.bot,6);S([[-300,-60],[-300,60]],3,'rgba(0,0,0,0.25)');rr(-40,-90,260,170,64);F('#F2F0EA',6);rr(-40,40,270,44,18);F('#C8C4BC',4);S([[30,-70],[60,40]],4,'#C8C4BC');S([[90,-70],[120,40]],4,'#C8C4BC');ctx.restore();
 ctx.restore();vig(0.55);}
function B4(t,lt){// снаружи: протискивается в окно, падает, бежит
 if(lt<0.8){// крупно: протискивается в разбитое окно
  const k=ease(lt/0.8),on=Math.floor(t*2.4)%2;ctx.save();cam(1.0,540,960);ctx.fillStyle='#070A16';ctx.fillRect(0,0,W,H);
  for(let i=0;i<10;i++){const x=i*120-40,h=500+rnd(i)*300;P([[x,1300],[x+60,1300-h],[x+120,1300]]);ctx.fillStyle='#0E1826';ctx.fill();}
  ctx.fillStyle='#8A8E96';ctx.fillRect(180,0,W-180,H);S([[180,0],[180,H]],10,OL);ctx.fillStyle='#F2C83A';ctx.fillRect(180,1450,W-180,60);rr(860,1200,120,34,8);F('#D0D4DA',4);
  rr(260,280,760,760,40);ctx.fillStyle='#0A0C12';ctx.fill();ctx.lineWidth=12;ctx.strokeStyle='#3A3E46';ctx.stroke();
  for(let i=0;i<18;i++){const sx=260+rnd(i+30)*760,top=rnd(i+31)>0.5;const y=top?280:1040;P([[sx,y],[sx+30,y],[sx+15,y+(top?50:-50)]]);ctx.fillStyle='rgba(210,235,255,0.85)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();}
  ctx.save();ctx.beginPath();ctx.rect(0,0,180,H);rr(260,280,760,760,40);ctx.clip();
  heroRot(lerp(1500,1060,k),lerp(820,760,k),1000,Object.assign({},MAX,{mudLegs:0.1,look:[-14,4],lid:0,brow:'sad',mouth:'o',arms:{l:{e:[-120,180],w:[-90,0],h:'palm'},r:{e:[120,180],w:[90,-10],h:'palm'}}}),t,-1.68);ctx.restore();
  ctx.fillStyle=`rgba(255,40,30,${on?0.14:0.04})`;ctx.fillRect(0,0,W,H);ctx.restore();vig(0.55,'0,0,10');return;}
 ctx.save();cam(1.0,540,1000);ctx.fillStyle='#070A16';ctx.fillRect(0,0,W,H);
 for(let i=0;i<12;i++){const x=i*100-20,h=380+rnd(i)*240;P([[x,1180],[x+50,1180-h],[x+100,1180]]);ctx.fillStyle='#0E1826';ctx.fill();}
 const tx=((t-14.0)*2400)%3000-1600;for(let i=0;i<5;i++){rr(tx+i*520,860,500,300,14);F('#2A3446',6);for(let j=0;j<5;j++){rr(tx+i*520+30+j*92,900,64,70,6);ctx.fillStyle='#E8C06A';ctx.fill();}circ(tx+i*520+90,1170,30);F('#141414',4);circ(tx+i*520+410,1170,30);F('#141414',4);}
 ctx.fillStyle='#1A1C24';ctx.fillRect(0,1180,W,H-1180);S([[0,1240],[W,1240]],10,'#5A5E66');crossingDetail(t);for(let i=0;i<12;i++){ell(100+rnd(i+70)*900,1780+rnd(i+71)*120,30+rnd(i)*40,8);ctx.fillStyle='rgba(60,44,30,0.6)';ctx.fill();}
 const on=Math.floor(t*2.4)%2;[[150,on],[960,1-on]].forEach(([x,o])=>{rr(x-8,1000,16,400,3);F('#3A3E48',3);circ(x,990,26);ctx.fillStyle=o?'#FF3B2E':'#3A1010';ctx.fill();});
 // стёкла на асфальте
 for(let i=0;i<16;i++){const x=380+rnd(i+90)*260,y=1780+rnd(i+91)*80;P([[x,y],[x+16,y+4],[x+6,y+14]]);ctx.fillStyle='rgba(210,235,255,0.8)';ctx.fill();}
 const CX=560,CY=1700,SC=0.95;
 // фаза 1: торс из заднего окна (рисуем ДО машины ноги, после — торс поверх)
 taxi(CX,CY,SC,0,false);
 // разбитое заднее окно
 ctx.save();ctx.translate(CX,CY);ctx.scale(SC,SC);P([[-130,-305],[-10,-305],[-10,-212],[-230,-212]]);ctx.fillStyle='#0A0C12';ctx.fill();ctx.restore();
 const wx=CX-110*SC,wy=CY-215*SC;
 if(lt<0.8){}
 else if(lt<1.25){const k=ease((lt-0.8)/0.45);heroRot(lerp(wx+40,640,k),lerp(wy+40,1840,k*k),560,Object.assign({},MAX,{mudLegs:0.2,look:[0,0],lid:0.3,brow:'sad',mouth:'o',arms:MV.panic()}),t,lerp(-2.25,-1.55,k));}
 else if(lt<1.7){const k=ease((lt-1.25)/0.45);heroRot(640,1840,620,Object.assign({},MAX,{mudLegs:0.3,look:[-14,0],lid:0,brow:'sad',mouth:'o',arms:{l:{e:[-150,440],w:[-120,620],h:'palm'},r:{e:[150,440],w:[120,620],h:'palm'}}}),t,lerp(-1.5,-0.2,k));}
 else{const ph=(lt-1.7)*16;maxH(lerp(560,-180,(lt-1.7)/1.3),1840,700,{mudLegs:0.35,walk:ph,stride:1.2,lean:-0.12,look:[-14,0],lid:0,mouth:'o',arms:MV.run(ph)},t);}
 // голова водителя в переднем окне
 ctx.save();ctx.translate(CX,CY);ctx.scale(SC,SC);P([[10,-305],[140,-305],[235,-212],[10,-212]]);ctx.restore();ctx.save();ctx.clip();hero(CX+90,CY+480,1100,Object.assign({},DRV,{look:[-14,0],lid:0.1,brow:'angry',mouth:'o',mouthOpen:lip('D',t)}),t);ctx.restore();
 const g=ctx.createRadialGradient(540,1000,50,540,1000,900);g.addColorStop(0,`rgba(255,40,30,${on?0.16:0.05})`);g.addColorStop(1,'rgba(255,40,30,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.restore();vig(0.55,'0,0,10');}
function B5(t,lt){// бег по лесу к заправке
 const run=lt*1.4;nightForest(t,run);
 const gx=lerp(1200,820,ease(lt/4.4));const sg=ctx.createRadialGradient(gx,900,20,gx,900,420);sg.addColorStop(0,'rgba(255,230,150,0.6)');sg.addColorStop(1,'rgba(255,230,150,0)');ctx.fillStyle=sg;ctx.fillRect(0,400,W,1000);
 rr(gx-90,700,180,90,10);F('#2B7BE4',5);ctx.font='900 50px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('АЗС 24',gx,764);rr(gx-8,790,16,200,3);F('#3A3E48',3);
 MUD=clamp(0.4+lt*0.15,0,1);const ph=lt*17;const back=lt>2.6&&lt<3.3,trip=lt>1.9&&lt<2.3?Math.sin((lt-1.9)/0.4*Math.PI):0;maxH(470,1860+trip*30,1000,{mudLegs:MUD,mud:lt>2?0.12:0,scratch:lt>2,walk:ph,stride:1.3,lean:0.12+trip*0.25,tilt:back?-0.12:0.05,look:back?[-16,0]:[14,-2],lid:0,brow:'sad',mouth:'o',arms:trip>0.3?MV.panic():MV.run(ph)},t);
 forestFG(t,run);sweat(560,1060,t,0.9);for(let i=0;i<3;i++){const d=(lt*1.6+i/3)%1;circ(420-d*90,1080-d*40,14+d*26);ctx.fillStyle=`rgba(220,230,255,${0.3*(1-d)})`;ctx.fill();}
 vig(0.55,'0,0,10');}
function bgShop(t){cached('shop',()=>{ctx.fillStyle='#E8E4D6';ctx.fillRect(0,0,W,H);ctx.fillStyle='#D0CCBE';ctx.fillRect(0,1300,W,H-1300);for(let x=0;x<W;x+=90)S([[x,1300],[x-60,H]],3,'rgba(0,0,0,0.06)');
 // окно
 rr(560,260,480,620,10);F('#2A3040',6);ctx.fillStyle='#0A0E1A';ctx.fillRect(574,274,452,592);
 // полки
 [[40,300],[40,560],[40,820]].forEach(([x,y])=>{rr(x,y,460,20,4);F('#8A6A4A',4);for(let i=0;i<8;i++){rr(x+10+i*56,y-100+((i*37)%30),46,100-((i*37)%30),6);const c=['#E06A5A','#F2C83A','#2B7BE4','#3A9A4A','#E8A93A','#7A5AA8'][i%6];ctx.fillStyle=c;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();}});
 rr(60,1000,380,120,10);F('#F4F2EE',4);ctx.font='900 40px Montserrat';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('КОФЕ 24/7',250,1075);
 rr(560,940,480,60,8);F('#B8B4A8',4);
 // холодильник
 rr(60,1140,240,500,10);F('#D8E8F0',5);for(let i=0;i<3;i++){rr(80,1170+i*150,200,120,6);ctx.fillStyle='rgba(120,180,220,0.4)';ctx.fill();}});
 // часы
 ctx.font='900 44px Montserrat';ctx.fillStyle='#C62828';ctx.textAlign='center';rr(640,120,240,90,10);F('#141418',4);ctx.fillText('00:31',760,182);}
function counter(){rr(420,1400,700,600,10);F('#5A4A3A',6);rr(420,1400,700,50,8);F('#7A6A5A',5);rr(560,1330,160,80,10);F('#2A2C34',5);rr(580,1340,120,50,4);ctx.fillStyle='#3A9A4A';ctx.fill();}
function landline(x,y,up){rr(x-90,y-40,180,90,20);F('#E8E4DA',5);for(let i=0;i<9;i++){circ(x-40+(i%3)*40,y-10+Math.floor(i/3)*0,0);}if(!up){rr(x-110,y-90,220,56,28);F('#E8E4DA',5);}}
function B6(t,lt){ctx.save();cam(1.0,540,1000);bgShop(t);
 const wake=t>21.6,give=t>23.6?ease(clamp((t-23.6)/0.4,0,1)):0;const ka=t>21.8&&t<22.6?{l:{e:[-200,150],w:[-130,-40],h:'palm'},r:{e:[200,150],w:[130,-40],h:'palm'}}:{l:{e:[-150,440],w:[-80,560]},r:mix2({e:[150,440],w:[80,560]},{e:[230,380],w:[330,470],h:'palm'},give)};hero(800,1900,1150,Object.assign({},KAS,{lid:wake?0.3:0.95,mouth:t>21.8&&t<22.6?'o':(wake?'smile':'flat'),brow:wake?'up':'calm',look:wake?[-14,2]:[0,8],tilt:wake?0:0.12,mouthOpen:lip('K',t),arms:ka}),t);
 counter();landline(900,1360,false);
 const k=easeOut(clamp(lt/0.5,0,1)),br=Math.abs(Math.sin(t*7));maxH(lerp(-100,300,k),1900+br*10,1100,{mudLegs:1,mud:0.15,scratch:true,look:[14,0],lid:0,brow:'sad',mouth:'o',mouthOpen:lip('M',t),lean:0.06+br*0.03,walk:lt<0.5?lt*14:undefined,arms:lt<0.6?MV.run(lt*14):(t<23.6?{r:{e:[200,360],w:[330,320],h:'palm'},l:{e:[-200,380],w:[-60,560],h:'fist'}}:{r:{e:[150,420],w:[140,560],h:'palm'},l:{e:[-130,440],w:[-60,600]}})},t);
 sweat(380,980,t,0.9);
 ctx.restore();vig(0.4,'20,20,20');tag(21.5,t,'АЗС · 00:31',540,150,'#2B7BE4');}
function B7(t,lt){ctx.save();cam(lerp(1.2,1.35,lt/4.8),420,1150);bgShop(t);
 hero(820,1900,1150,Object.assign({},KAS,{lid:0.35,mouth:'smile',look:[-14,2],arms:{l:{e:[-150,440],w:[-80,560]},r:{e:[150,440],w:[80,560]}}}),t);
 counter();landline(900,1360,true);S([[900,1360],[780,1300],[560,1150]],5,'#E8E4DA');
 const dial=t>25.5&&t<26.9,tap=dial?Math.abs(Math.sin((t-25.5)*7.8))*30:0;maxH(380,1900,1100,{mudLegs:1,mud:0.15,scratch:true,look:dial?[12,10]:[10,-2],lid:0.05,brow:'sad',mouth:t>27.4?'o':'flat',mouthOpen:lip('M',t),tilt:-0.05+(t>27.4?Math.sin(t*6)*0.03:0),arms:{r:{e:[190,330],w:[110,170],h:'palm'},l:dial?{e:[150,470],w:[420,520+tap],h:'point'}:{e:[-130,440],w:[-60,600]}}},t);
 const [hx,hy]=WP(380,1900,1100,110,150);ctx.save();ctx.translate(hx+30,hy-20);ctx.rotate(-0.4);rr(-30,-90,60,180,24);F('#E8E4DA',5);ctx.restore();

 ctx.restore();
 if(t>25.6&&t<27.3){const digs=['1','1','2'];ctx.font='900 170px Montserrat';ctx.textAlign='center';digs.forEach((d,i)=>{const d0=25.7+i*0.4;if(t>d0){const kk=easeOut(clamp((t-d0)/0.2,0,1));ctx.save();ctx.translate(620+i*150,330);ctx.scale(kk,kk);ctx.lineWidth=18;ctx.strokeStyle=OL;ctx.strokeText(d,0,0);ctx.fillStyle='#F2C83A';ctx.fillText(d,0,0);ctx.restore();}});}
 vig(0.45,'20,20,20');}
function B8(t,lt){// он сам: в машине, в фуражке, с телефоном
 window.NOCAP=true;ctx.save();cam(lerp(1.0,1.1,lt/3),420,1000);
 cabin(t,{noMax:true,glassOut:true,cap:true,dlook:[6,2],dmouth:'smile',darms:{l:{e:[-170,430],w:[-120,620]},r:{e:[200,300],w:[90,140],h:'palm'}}});
 const [hx,hy]=WP(300,2050,1500,90,140);ctx.save();ctx.translate(hx+20,hy-10);ctx.rotate(-0.3);rr(-36,-90,72,180,14);F('#141418',5);ctx.restore();
 ctx.restore();
 rr(60,120,960,140,20);ctx.fillStyle='rgba(20,30,60,0.85)';ctx.fill();ctx.font='900 54px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('112 · ДЕЖУРНАЯ ЧАСТЬ',540,210);
 vig(0.55,'0,0,10');window.NOCAP=false;}
function B9(t,lt){ctx.save();cam(lerp(2.0,2.3,lt/5),420,1160);bgShop(t);const rec=t>35.0?ease(clamp((t-35.0)/0.5,0,1)):0;ctx.translate(-rec*30,0);
 maxH(380,1900,1100,{mudLegs:1,mud:0.15,scratch:true,look:t>35.6?[14,0]:[0,0],lid:0,brow:'up',mouth:'o',lean:-rec*0.06,tilt:Math.sin(t*25)*0.015,arms:{r:{e:[190,330],w:[110,170],h:'palm'},l:{e:[-130,440],w:[-60,600]}}},t);
 const [hx,hy]=WP(380,1900,1100,110,150);ctx.save();ctx.translate(hx+30,hy-20);ctx.rotate(-0.4);rr(-30,-90,60,180,24);F('#E8E4DA',5);ctx.restore();
 sweat(330,1000,t,0.8);sweat(440,990,t+0.5,0.6);ctx.restore();
 if(t>34.8&&t<37.3){const a=0.5+0.3*Math.abs(Math.sin(t*10));for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(820,700,60+i*45,-0.9,0.9);ctx.lineWidth=8;ctx.strokeStyle=`rgba(242,59,46,${a/(i+1)})`;ctx.stroke();}}
 vig(0.55,'0,0,10');pulse2(t,0.45);}
function B10(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/3.5),640,900);bgShop(t);
 // фары за окном
 const k=ease(clamp(lt/1.6,0,1));ctx.save();rr(574,274,452,592,0);ctx.clip();const fx=lerp(1200,820,k);const g=ctx.createRadialGradient(fx,620,10,fx,620,380);g.addColorStop(0,'rgba(255,246,200,0.95)');g.addColorStop(1,'rgba(255,246,200,0)');ctx.fillStyle=g;ctx.fillRect(574,274,452,592);taxi(fx+120,800,0.4,0,true);ctx.restore();
 const cov=t>38.7&&t<40.5?ease(clamp((t-38.7)/0.3,0,1)):0;hero(380,1900,1200,Object.assign({},KAS,{lid:0.5,brow:'calm',mouth:'smile',look:t<38.6?[14,0]:[-12,2],tilt:cov*0.08,mouthOpen:lip('K',t),arms:{r:{e:[190,330],w:[110,170],h:'palm'},l:mix2({e:[-150,440],w:[-80,560]},{e:[-170,300],w:[-20,190],h:'palm'},cov)}}),t);
 const [hx,hy]=WP(380,1900,1200,110,150);ctx.save();ctx.translate(hx+30,hy-20);ctx.rotate(-0.4);rr(-34,-80,68,160,12);F('#141418',5);ctx.restore();
 ctx.restore();ctx.fillStyle=`rgba(255,246,200,${0.15*k})`;ctx.fillRect(0,0,W,H);vig(0.45,'20,20,20');}
function B11(t,lt){ctx.fillStyle='#2A3040';ctx.fillRect(0,0,W,H);ctx.save();cam(1.0,540,960);
 rr(160,120,760,1680,20);F('#4A5468',8);doorView(t);
 // табличка
 const flip=t>42.0?ease(clamp((t-42.0)/0.4,0,1)):0;ctx.save();ctx.translate(540,520);ctx.scale(1,Math.abs(Math.cos(flip*Math.PI)));rr(-200,-70,400,140,12);F(flip>0.5?'#C62828':'#3A9A4A',5);ctx.font='900 64px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(flip>0.5?'ЗАКРЫТО':'ОТКРЫТО',0,22);ctx.restore();S([[540,450],[540,160]],4,'#888');
 // замок и рука
 rr(700,1320,100,180,20);F('#B8A05A',5);circ(750,1380,18);ctx.fillStyle='#141418';ctx.fill();
 const rot=t>41.7?ease(clamp((t-41.7)/0.15,0,1))*1.5:0;ctx.save();ctx.translate(750,1380);ctx.rotate(rot);rr(-8,-50,16,60,4);F('#C8C4BC',3);rr(-30,-90,60,44,12);F('#C8C4BC',4);ctx.restore();
 ctx.save();ctx.translate(800,1360);rr(-20,-60,220,120,50);F(KAS.skin,5);rr(150,-80,300,170,50);F(KAS.top,6);ctx.restore();
 ctx.restore();vig(0.55);pulse2(t,0.4);}
function B12(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ТАКСИСТ · СЕРИЯ 2',540,1220);ctx.restore();}
const SC=[[0,B1],[3.2,B2],[9.6,B3],[14.0,B4],[17.0,B5],[21.4,B6],[25.2,B7],[30.0,B8],[33.0,B9],[38.0,B10],[41.4,B11],[46.0,B12]];
const SUBY=[1180,1660,1640,1640,1300,1640,1640,1660,1500,1640,1640,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];
 const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}

function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
