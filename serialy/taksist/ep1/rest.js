let LIPX=__LIPX__;
const MAX={top:'#E8A93A',topT:'hoodie',inner:'#2A2A30',bot:'#22262E',shoe:'#F2F0EA',sneaker:true,hair:'#B98A4E',hairS:'messy',skin:'#F0C8A6',iris:'#4A7A5A',lid:0.25,brow:'calm',mouth:'flat',ears:true,freckles:true,wf:0.95};
const DRV={top:'#2A3446',topT:'jacket',inner:'#9AB4C8',bot:'#2A2E38',shoe:'#141414',hair:'#2A2420',hairS:'short',skin:'#E8BC98',iris:'#4A5A4A',lid:0.45,brow:'calm',mouth:'smile',ears:true,mustache:true,wf:1.1};
const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
function WP(x,y,Hh,lx,ly){const k=Hh/1100;return [x+lx*k,y-1100*k+ly*k];}
const LINES=[
 [0.3,4.15,'23:40. ДОЖДЬ.|ТЕЛЕФОН — *3%.'],[4.5,6.3,'Я ВЫЗВАЛ ТАКСИ|С *МАМИНОГО АККАУНТА.'],[6.8,9.65,'МАШИНА ПРИЕХАЛА|ЧЕРЕЗ МИНУТУ.|СЛИШКОМ *БЫСТРО.'],
 [10.0,13.4,'«САДИСЬ. ПРИСТЕГНИСЬ —|НОЧЬЮ НА ДОРОГАХ|*ОПАСНО.»'],[14.3,15.4,'ПО РАДИО ШЛИ *НОВОСТИ.'],
 [15.6,17.95,'«В ГОРОДЕ ПРОПАЛ УЖЕ|*ТРЕТИЙ ПОДРОСТОК.»'],[18.35,20.7,'«ПОСЛЕДНИЙ РАЗ ЕГО ВИДЕЛИ|САДЯЩИМСЯ В *ТАКСИ.»'],
 [21.0,22.15,'«НЕ ЛЮБЛЮ *НОВОСТИ.»'],[22.5,25.6,'НАВИГАТОР ПОКАЗЫВАЛ НАПРАВО.|А ОН ПОВЕРНУЛ *НАЛЕВО.'],
 [25.8,28.2,'«ЭМ… НАМ ЖЕ *НАПРАВО?»'],[28.4,30.9,'«ТАМ РЕМОНТ.|Я ЗНАЮ ДОРОГУ *КОРОЧЕ.»'],
 [31.2,33.8,'ТЕЛЕФОН *СЕЛ.|Я ПОЛЕЗ ЗА НИМ|ПОД СИДЕНЬЕ…'],[34.0,37.6,'…И НАШЁЛ ТАМ *ПРОПУСК.|С ФОТОГРАФИЕЙ|ТОГО САМОГО ПАЦАНА.'],[37.9,41.3,'А РЯДОМ — ЕГО УДОСТОВЕРЕНИЕ.|ОН ИЗ *ПОЛИЦИИ.'],
 [41.5,42.4,'ЩЁЛКНУЛИ *ЗАМКИ.'],[42.8,45.05,'«ЧТО-ТО ПОТЕРЯЛ…|*МАКСИМ?»'],
 [45.8,47.3,'ЗАКАЗ БЫЛ НА *МАМУ.'],[47.7,49.2,'СВОЁ ИМЯ Я ЕМУ|НЕ *ГОВОРИЛ.'],
];
__SUBS__
const HITS=[[9.6,8],[23.6,14],[37.9,10],[41.5,18],[50.4,8],[51.2,16]];
const WORDS=[[7.9,'ПЛЮХ!',300,1500,'#9AD4FF',-0.1],[9.6,'ХЛОП!',780,700,'#F2D23A',0.08],[21.0,'ЩЁЛК',560,620,'#F2D23A',-0.06],[23.6,'ВЖЖЖ!',540,420,'#F23B2E',0.08],[34.1,'ШУРХ',300,600,'#F2D23A',-0.1],[41.5,'ЩЁЛК-ЩЁЛК',540,560,'#F23B2E',-0.05],[50.4,'ЩЁЛК',540,700,'#9AD4FF',0.06]];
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
function A1(t,lt){ctx.save();cam(lerp(1.25,1.4,ease(lt/4.4)),760,1250);bgCity(t);
 maxH(780,1560,640,{look:[0,8],lid:0.35,brow:'sad',mouth:'flat',tilt:Math.sin(t*1.5)*0.02,arms:{r:{e:[130,420],w:[40,330],h:'palm'},l:{e:[-130,440],w:[-60,600]}}},t);
 const [px,py]=WP(780,1560,640,40,300);phoneIn(px,py,0.42,()=>{ctx.fillStyle='#1E2A44';ctx.fillRect(-60,-110,120,220);rr(-30,-30,60,30,4);F('#141418',3);rr(-28,-28,8,26,2);ctx.fillStyle='#F23B2E';ctx.fill();});
 const gl=ctx.createRadialGradient(px,py-30,5,px,py-30,160);gl.addColorStop(0,'rgba(140,180,255,0.35)');gl.addColorStop(1,'rgba(140,180,255,0)');ctx.fillStyle=gl;ctx.fillRect(px-200,py-230,400,400);
 if(lt>1.6){const k=easeOut(clamp((lt-1.6)/0.3,0,1));ctx.save();ctx.translate(px+120,py-230);ctx.scale(k,k);rr(-80,-44,160,88,20);F('#C62828',5);ctx.font='900 54px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('3%',0,18);ctx.restore();}
 ctx.restore();rainFx(t,0.4);vig(0.5,'0,0,20');tag(0.2,t,'ПЯТНИЦА · 23:40',540,150,'#9AD4FF');}
function appScr(t,lt){ctx.fillStyle='#EEF0F4';ctx.fillRect(-60,-110,120,220);}
function A2(t,lt){bgCity(t);ctx.fillStyle='rgba(0,0,20,0.6)';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.06,lt/2.2),540,960);
 rr(250,260,580,1240,70);F('#141418',8);ctx.save();rr(274,290,532,1180,46);ctx.clip();ctx.fillStyle='#E8EAF0';ctx.fillRect(274,290,532,1180);
 // карта
 ctx.fillStyle='#D6DCE6';ctx.fillRect(274,290,532,640);for(let i=0;i<8;i++){S([[274,330+i*80],[806,360+i*70]],10,'#F4F6FA');S([[300+i*70,290],[280+i*80,930]],10,'#F4F6FA');}
 S([[420,820],[460,640],[640,560],[700,420]],10,'#2B7BE4');circ(420,820,18);F('#2B7BE4',4);circ(700,420,18);F('#C62828',4);
 const cx=lerp(760,700,ease(clamp(lt/1.5,0,1))),cy=lerp(330,420,ease(clamp(lt/1.5,0,1)));rr(cx-26,cy-16,52,32,8);F('#F2C83A',4);
 // карточка
 rr(274,900,532,570,30);ctx.fillStyle='#fff';ctx.fill();ctx.textAlign='left';ctx.font='900 46px Montserrat';ctx.fillStyle='#141418';ctx.fillText('Такси «Луна»',310,980);
 ctx.font='700 32px Montserrat';ctx.fillStyle='#5A5E68';ctx.fillText('Аккаунт: Ольга (мама)',310,1040);
 rr(300,1080,480,110,20);ctx.fillStyle='#F2C83A';ctx.fill();ctx.font='900 40px Montserrat';ctx.fillStyle='#141418';ctx.fillText('Машина едет',330,1132);ctx.font='700 30px Montserrat';ctx.fillText('прибытие: 1 мин',330,1172);
 ctx.font='700 30px Montserrat';ctx.fillStyle='#5A5E68';ctx.fillText('Серая «Лада» · А 666 ВК',310,1250);ctx.fillText('Водитель: Андрей ★ 5.0',310,1300);
 ctx.restore();rr(290,1400,80,40,6);F('#141418',3);rr(294,1404,8,32,2);ctx.fillStyle='#F23B2E';ctx.fill();
 ctx.restore();vig(0.4);}
function A3(t,lt){ctx.save();cam(1.0,540,1100);bgCity(t);
 const k=easeOut(clamp(lt/1.4,0,1)),x=lerp(1500,420,k);
 maxH(840,1500,560,{look:[-12,2],lid:0.2,brow:'up',mouth:'o',walk:lt>2.4?(lt-2.4)*8:undefined,arms:{r:{e:[130,440],w:[90,600]},l:{e:[-130,440],w:[-60,600]}}},t);
 taxi(x,1640,0.95,-lt*12*(1-k),true);
 if(lt>1.2&&lt<2.2){const d=lt-1.2;for(let i=0;i<10;i++){circ(240+i*30+d*200*(rnd(i)-0.3),1600-d*300*rnd(i+3)+d*d*500,10+rnd(i)*10);ctx.fillStyle='rgba(150,190,240,0.7)';ctx.fill();}}
 ctx.restore();rainFx(t,0.4);vig(0.5,'0,0,20');}
function A4(t,lt){ctx.fillStyle='#8A8E96';ctx.fillRect(0,0,W,H);ctx.save();cam(1.0,540,960);
 ctx.fillStyle='#7A7E86';ctx.fillRect(0,1300,W,H-1300);S([[0,1300],[W,1300]],8,'#3A3E46');
 rr(60,180,960,1080,60);ctx.fillStyle='#0E1018';ctx.fill();ctx.lineWidth=14;ctx.strokeStyle='#3A3E46';ctx.stroke();
 ctx.save();rr(60,180,960,1080,60);ctx.clip();ctx.fillStyle='#22242C';ctx.fillRect(60,180,960,1080);rr(600,480,480,900,60);F('#3A2E2A',5);
 const m=lip('D',t),wave=clamp((t-10.1)/0.3,0,1)*(t<11.4?1:0);
 hero(480,2350,2100,Object.assign({},DRV,{look:[6,4],lid:0.4,brow:'up',mouth:'smile',mouthOpen:m,tilt:-0.04+Math.sin(t*1.6)*0.02,lean:0.03,arms:{l:{e:[-200,420],w:[-150+Math.sin(t*9)*30*wave,250],h:'palm'}}}),t);
 const g=ctx.createLinearGradient(0,180,0,1260);g.addColorStop(0,'rgba(120,200,140,0.12)');g.addColorStop(1,'rgba(0,0,0,0.3)');ctx.fillStyle=g;ctx.fillRect(60,180,960,1080);
 ctx.font='700 40px Montserrat';ctx.fillStyle='rgba(255,255,255,0.0)';
 for(let i=0;i<22;i++){const y=(rnd(i+9)*1080+t*90*(0.5+rnd(i)))%1080+180;circ(80+rnd(i+1)*920,y,5+rnd(i+2)*8);ctx.fillStyle='rgba(220,235,255,0.35)';ctx.fill();}ctx.restore();
 // иконка-ёлочка-освежитель и игрушка
 ctx.save();ctx.translate(820,330+Math.sin(t*2)*6);ctx.rotate(Math.sin(t*2)*0.12);S([[0,-60],[0,0]],3,'#888');P([[0,0],[40,90],[-40,90]]);F('#3A9A4A',4);ctx.restore();
 rr(80,1400,240,46,16);F('#D0D4DA',4);ctx.restore();rainFx(t,0.25);vig(0.4);}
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
function A5(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/6.9),560,1050);
 cabin(t,{radio:true,mlook:[-6,6],mbrow:t>16?'sad':'calm',mmouth:t>18.5?'o':'flat',mlid:t>18.5?0.05:0.25,dlook:[6,4]});
 if(t>15.6&&t<20.8){const a=0.4+0.3*Math.abs(Math.sin(t*12));for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(540,1280,60+i*40+(t*80)%40,-Math.PI*0.8,-Math.PI*0.2);ctx.lineWidth=6;ctx.strokeStyle=`rgba(154,242,184,${a/(i+1)})`;ctx.stroke();}}
 ctx.restore();vig(0.5,'0,0,10');tag(14.1,t,'ТАКСИ · 23:47',540,150,'#F2C83A');}
function A6(t,lt){ctx.save();cam(2.2,540,1300);carInterior(t);dash(t,t<21.0);
 const k=ease(clamp(lt/0.25,0,1)),bk=t>21.0?ease(clamp((t-21.0)/0.4,0,1)):0;
 ctx.save();ctx.translate(lerp(380,470,k)-bk*80,lerp(1460,1345,k)+bk*60);ctx.rotate(-0.5);rr(-40,-30,180,70,30);F(DRV.skin,5);rr(100,-24,70,30,14);F(DRV.skin,4);rr(-200,-50,170,110,30);F(DRV.top,5);ctx.restore();
 ctx.restore();vig(0.55,'0,0,10');}
function A7(t,lt){// навигатор и поворот
 const tr=ease(clamp((t-23.4)/0.8,0,1));ctx.save();cam(1.0,540,960);ctx.translate(540,960);ctx.rotate(-0.06*Math.sin(tr*Math.PI));ctx.translate(-540,-960);
 carInterior(t,-tr*1.5);ctx.restore();
 ctx.save();ctx.translate(Math.sin(t*30)*tr*(1-tr)*12,0);
 rr(290,560,500,860,50);F('#141418',8);ctx.save();rr(310,580,460,820,34);ctx.clip();ctx.fillStyle='#E8EAF0';ctx.fillRect(310,580,460,820);
 ctx.fillStyle='#D6DCE6';ctx.fillRect(310,580,460,600);S([[540,1180],[540,880],[760,880]],22,'#2B7BE4');P([[520,1120],[560,1120],[540,1060]]);F('#F2C83A',4);
 if(tr>0){S([[540,880],[320,880]],22,`rgba(198,40,40,${tr})`);}
 rr(310,1180,460,220,0);ctx.fillStyle='#2B7BE4';ctx.fill();ctx.font='900 120px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('➜',430,1320);ctx.font='900 46px Montserrat';ctx.textAlign='left';ctx.fillText('НАПРАВО',500,1270);ctx.font='700 34px Montserrat';ctx.fillText('через 200 м',500,1320);
 if(tr>0.5){ctx.fillStyle=`rgba(198,40,40,${(tr-0.5)*1.6})`;ctx.fillRect(310,580,460,90);ctx.font='900 38px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('МАРШРУТ ИЗМЕНЁН',540,640);}
 ctx.restore();ctx.restore();vig(0.5,'0,0,10');}
function A7b(t,lt){ctx.save();cam(lerp(1.05,1.12,lt/5.3),600,1000);
 const lean=t<28.3?ease(clamp((t-25.7)/0.5,0,1))*0.08:0.08;
 cabin(t,{turn:-1.5,wheel:-0.25,mlook:t<28.3?[-14,2]:[-14,4],mbrow:'sad',mmouth:'o',mlean:-lean,mtilt:-0.04,dlook:t>28.3?[10,0]:[2,2],dmouth:'smile'});
 ctx.restore();vig(0.5,'0,0,10');}
function A8(t,lt){// телефон садится, потом под сиденьем
 if(t<32.5){ctx.fillStyle='#0A0A10';ctx.fillRect(0,0,W,H);ctx.save();cam(1.0,540,960);rr(290,420,500,1000,60);F('#141418',8);const off=t>31.8;rr(310,440,460,960,40);ctx.fillStyle=off?'#050507':'#1E2A44';ctx.fill();
  if(!off){rr(440,820,200,100,12);F('#E8E4DA',6);rr(640,850,16,40,4);F('#E8E4DA',3);rr(452,832,18,76,3);ctx.fillStyle='#F23B2E';ctx.fill();ctx.font='900 70px Montserrat';ctx.fillStyle='#F23B2E';ctx.textAlign='center';ctx.fillText('1%',540,1020);}
  else{const k=clamp((t-31.8)/0.15,0,1);ctx.fillStyle=`rgba(255,255,255,${0.6*(1-k)})`;ctx.fillRect(310,880-4,460,8);}
  rr(160,1250,280,320,130);F(MAX.skin,5);rr(100,1450,340,400,80);F(MAX.top,5);ctx.restore();vig(0.5);return;}
 ctx.fillStyle='#08080C';ctx.fillRect(0,0,W,H);ctx.save();cam(1.0,540,960);
 // днище салона
 ctx.fillStyle='#16171C';ctx.fillRect(0,900,W,1020);for(let x=0;x<W;x+=40)S([[x,900],[x+60,1920]],2,'rgba(255,255,255,0.04)');
 rr(-40,200,1160,700,40);F('#22242C',6);for(let i=0;i<6;i++)S([[60+i*180,240],[60+i*180,860]],4,'#1A1B22');underSeat(t);
 const pass=lerp(-0.3,1.3,((t*0.5)%1));const sg=ctx.createLinearGradient(pass*W-200,0,pass*W+200,0);sg.addColorStop(0,'rgba(255,220,150,0)');sg.addColorStop(0.5,'rgba(255,220,150,0.18)');sg.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=sg;ctx.fillRect(0,0,W,H);
 const k=ease(clamp((t-32.6)/1.0,0,1));ctx.save();ctx.translate(lerp(300,560,k),lerp(1900,1250,k));ctx.rotate(-0.4);rr(-70,0,140,500,50);F(MAX.top,6);rr(-60,-80,120,110,40);F(MAX.skin,5);for(let i=0;i<4;i++){rr(-56+i*30,-140,24,80,12);F(MAX.skin,4);}ctx.restore();
 rr(700,1500,90,180,14);F('#141418',5);ctx.restore();vig(0.6);}
function boyFace(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-90,-110,180,220,10);ctx.fillStyle='#9AB4D8';ctx.fill();hero(0,330,420,{top:'#2E4A7A',topT:'tshirt',inner:'#2A2A30',bot:'#22262E',shoe:'#F2F0EA',hair:'#3A2A1A',hairS:'short',skin:'#EEC6A4',iris:'#3A2A1A',lid:0.2,brow:'calm',mouth:'flat',ears:true,wf:0.95},0);ctx.restore();}
function A9(t,lt){ctx.fillStyle='#0C0C12';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.12,ease(lt/3.9)),540,960);
 const k=easeOut(clamp(lt/0.5,0,1));ctx.translate(0,(1-k)*500);ctx.rotate(-0.06);
 rr(170,620,740,500,30);F('#F4F2EE',8);rr(170,620,740,110,30);ctx.fillStyle='#2B5FA8';ctx.fill();ctx.fillRect(170,690,740,40);ctx.font='900 50px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ШКОЛА № 14 · ПРОПУСК',540,700);
 ctx.save();rr(210,770,230,300,14);ctx.clip();boyFace(325,920,1.3);ctx.restore();rr(210,770,230,300,14);ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.stroke();
 ctx.textAlign='left';ctx.fillStyle='#141418';ctx.font='900 48px Montserrat';ctx.fillText('Кирилл',480,840);ctx.fillText('Соколов',480,900);ctx.font='700 34px Montserrat';ctx.fillStyle='#5A5E68';ctx.fillText('9 «Б» класс',480,960);ctx.fillText('2011 г.р.',480,1010);
 ctx.fillStyle='rgba(120,60,40,0.35)';ell(820,1080,70,30);ctx.fill();ell(860,1050,30,14);ctx.fill();
 ctx.font='900 40px Montserrat';ctx.fillStyle='#C62828';if(lt>2.2){ctx.save();ctx.translate(560,1240);ctx.rotate(-0.08);ctx.globalAlpha=easeOut(clamp((lt-2.2)/0.3,0,1));rr(-300,-50,600,100,12);ctx.fillStyle='#C62828';ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ПРОПАЛ 3 ДНЯ НАЗАД',0,14);ctx.restore();}
 // пальцы держат
 [[160,860],[920,900]].forEach(([x,y],i)=>{rr(x-50,y-40,100,80,36);F(MAX.skin,5);});
 ctx.restore();
 if(t>37.8){const k=easeOut(clamp((t-37.8)/0.45,0,1));ctx.save();cam(lerp(1.0,1.1,clamp((t-37.8)/3.6,0,1)),540,1000);ctx.translate((1-k)*900,0);ctx.rotate(0.05);
  rr(150,820,780,480,26);F('#7A1E2E',8);rr(170,840,740,440,18);ctx.fillStyle='#F4F2EE';ctx.fill();
  rr(170,840,740,90,18);ctx.fillStyle='#2A3446';ctx.fill();ctx.fillRect(170,900,740,30);ctx.font='900 46px Montserrat';ctx.fillStyle='#F2C83A';ctx.textAlign='center';ctx.fillText('УДОСТОВЕРЕНИЕ · ПОЛИЦИЯ',540,905);
  ctx.save();rr(200,960,220,290,12);ctx.clip();ctx.fillStyle='#9AB4D8';ctx.fillRect(200,960,220,290);hero(310,1560,560,Object.assign({},DRV,{cap:'police',look:[0,0],mouth:'flat'}),0);ctx.restore();rr(200,960,220,290,12);ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.stroke();
  ctx.textAlign='left';ctx.fillStyle='#141418';ctx.font='900 44px Montserrat';ctx.fillText('Громов',450,1020);ctx.fillText('Андрей В.',450,1072);ctx.font='700 30px Montserrat';ctx.fillStyle='#5A5E68';ctx.fillText('старший сержант',450,1126);ctx.fillText('отдел розыска',450,1170);ctx.fillText('пропавших',450,1208);
  circ(820,1210,46);ctx.lineWidth=5;ctx.strokeStyle='rgba(43,95,168,0.7)';ctx.stroke();
  ctx.restore();}
 vig(0.55);if(lt>2.2)pulse2(t,0.35);}
function A10(t,lt){ctx.fillStyle='#2A2C34';ctx.fillRect(0,0,W,H);ctx.save();cam(1.0,540,960);
 for(let y=0;y<H;y+=60)S([[0,y],[W,y+20]],2,'rgba(255,255,255,0.03)');rr(140,500,800,900,60);F('#22242C',6);rr(200,700,680,60,20);F('#1A1B22',4);doorPanel();
 const k=ease(clamp((t-41.5)/0.12,0,1));rr(500,560-k*0+0,80,lerp(160,40,k),14);F('#9AA0A8',5);rr(400,1000,280,120,40);F('#3A3E48',5);
 circ(760,620,22);ctx.fillStyle=k>0.5?'#F23B2E':'#2A2A30';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();
 if(k>0.5){const g=ctx.createRadialGradient(760,620,5,760,620,160);g.addColorStop(0,'rgba(242,59,46,0.5)');g.addColorStop(1,'rgba(242,59,46,0)');ctx.fillStyle=g;ctx.fillRect(560,420,400,400);}
 ctx.restore();vig(0.6);}
function A11(t,lt){// глаза в зеркале
 ctx.fillStyle='#0C0D12';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.15,ease(lt/3)),540,900);
 rr(60,620,960,420,60);F('#2A2C34',10);ctx.save();rr(90,650,900,360,40);ctx.clip();ctx.fillStyle='#1A2030';ctx.fillRect(90,650,900,360);for(let i=0;i<14;i++){const x=((rnd(i+700)*1000-t*120)%1000+1000)%1000+90;circ(x,700+rnd(i+701)*80,6+rnd(i)*6);ctx.fillStyle=['rgba(255,220,150,0.5)','rgba(255,90,138,0.5)','rgba(90,180,255,0.5)'][i%3];ctx.fill();}
 ctx.save();ctx.translate(540,830);ctx.scale(-1,1);ctx.translate(-540,-830);hero(540,3062,2420,Object.assign({},DRV,{cap:'police',look:[0,0],lid:lerp(0.45,0.2,clamp(lt/1.5,0,1)),brow:'angry',mouth:'smile',mouthOpen:lip('D',t)}),t);ctx.restore();
 const g=ctx.createLinearGradient(90,650,990,1010);g.addColorStop(0,'rgba(255,255,255,0.14)');g.addColorStop(0.5,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(90,650,990,360);ctx.restore();
 S([[540,620],[540,420]],16,'#1A1B22');ctx.restore();vig(0.6);pulse2(t,0.4);}
function A12(t,lt){ctx.save();cam(lerp(2.0,2.3,lt/3.8),780,1230);
 cabin(t,{turn:-1.5,mlook:[0,0],mlid:0,mbrow:'up',mmouth:'o',mtilt:Math.sin(t*25)*0.01,dlook:[8,0]});
 sweat(860,880,t,0.9);sweat(745,900,t+0.4,0.7);ctx.restore();vig(0.55,'0,0,10');pulse2(t,0.45);}
function A13(t,lt){ctx.save();cam(1.0,540,1000);roadNight(t,lt*500);
 const off=t>50.4;taxi(lerp(300,760,ease(lt/1.8)),1500,0.55,-lt*10,!off);
 if(off){ctx.fillStyle=`rgba(0,0,0,${clamp((t-50.4)/0.6,0,0.85)})`;ctx.fillRect(0,0,W,H);}
 ctx.restore();vig(0.6,'0,0,10');}
function A14(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ТАКСИСТ · СЕРИЯ 1',540,1220);ctx.restore();}
const SC=[[0,A1],[4.4,A2],[6.6,A3],[9.9,A4],[14.0,A5],[20.9,A6],[22.4,A7],[25.7,A7b],[31.0,A8],[33.9,A9],[41.4,A10],[42.6,A11],[45.6,A12],[49.4,A13],[51.2,A14]];
const SUBY=[1180,1640,1180,1640,1660,1640,1640,1660,1700,1520,1500,1300,1500,1180,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];
 const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
