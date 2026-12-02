// ---------- СЕРИЯ 3 ----------
function jbox(x,y,s,open,empty){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-90,-50,180,70,8);F('#7A3A1A',5);for(let i=0;i<3;i++){circ(-50+i*50,-15,8);ctx.fillStyle='#D8B45A';ctx.fill();}
 if(open){P([[-90,-50],[90,-50],[80,-140],[-80,-140]]);F('#8A4A2A',5);P([[-80,-56],[80,-56],[72,-130],[-72,-130]]);ctx.fillStyle='#B02A3A';ctx.fill();if(!empty){circ(-30,-30,14);circ(30,-30,14);ctx.lineWidth=6;ctx.strokeStyle='#F2C83A';ctx.stroke();}}
 else{rr(-94,-70,188,26,8);F('#8A4A2A',5);rr(-14,-56,28,18,3);F('#D8B45A',3);}ctx.restore();}
function earring(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(Math.sin(t*4)*0.2);S([[0,-40],[0,-10]],4,'#D8B45A');circ(0,10,22);ctx.lineWidth=8;ctx.strokeStyle='#F2C83A';ctx.stroke();circ(0,34,10);ctx.fillStyle='#C83A3A';ctx.fill();circ(-6,4,4);ctx.fillStyle='#FFF6D0';ctx.fill();ctx.restore();}
function tears(x,y,t,n){for(let i=0;i<(n||2);i++){const d=((t*1.4+i*0.5)%1);ell(x+(i%2?24:-24),y+d*90,7,11);ctx.fillStyle=`rgba(140,200,255,${1-d})`;ctx.fill();}}
function coat(x,y,c,t,ph){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.3+ph)*0.03);P([[-150,0],[150,0],[230,1500],[-230,1500]]);F(c,8);for(let i=0;i<5;i++)S([[-120+i*60,40],[-180+i*90,1450]],4,'rgba(0,0,0,0.25)');rr(-40,0,80,60,10);F(shade(c,0.7),5);ctx.restore();}
function W1(t,lt){const op=1;ctx.save();cam(lerp(1.06,1.16,ease(lt/7.5)),540,1000);bgHall(t,op);
 const ot=ease(clamp((t-5.2)/0.8,0,1));
 if(ot>0){ctx.save();ctx.globalAlpha=ot;hero(lerp(760,680,ot),1380,900,H_({look:[-10,4],brow:'angry',mouth:'flat',arms:armsAt([[0,'cross']],lt)},OTCHIM),t);ctx.restore();}
 hero(500,1450,900,H_({look:[-6,4],lid:0,brow:'up',mouth:t<2.8?'o':'flat',mouthOpen:lip('K'),arms:armsAt([[0,'down'],[0.6,'shoveL',0.25],[2.4,'down',0.4]],lt)},KIRZA_N),t);
 const [fx,fy]=HP(500,1450,900,[80,600]);const g=ctx.createRadialGradient(fx,fy,10,fx,fy,320);g.addColorStop(0,'rgba(255,250,220,0.9)');g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.restore();
 const pushed=ease(clamp((t-0.8)/0.5,0,1));hero(lerp(200,40,pushed),2300,1300,H_({back:true,arms:armsAt([[0,'guard']],lt)},LESHA),t);
 vig(0.6,'0,0,20');if(t>5.7)pulse2(t,0.4);
 if(t<2.4){const k=easeOut(clamp(t/0.3,0,1))*clamp((2.4-t)/0.3,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 120px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('УЛИЦА',540,330);ctx.fillStyle='#fff';ctx.fillText('УЛИЦА',540,330);rr(300,370,480,90,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 3',540,438);ctx.restore();}
 tag(2.5,t,'ТА ЖЕ НОЧЬ · 02:03',540,150,'#9AD4FF');}
function W2(t,lt){// из-за шуб
 ctx.save();cam(lerp(1.0,1.08,lt/7),540,1000);bgHall(t,t<14.4?1:clamp(1-(t-14.4)/0.25,0,1));
 const kw=ease(clamp((t-12.0)/0.8,0,1)),leave=ease(clamp((t-13.4)/0.9,0,1));
 const kx=lerp(lerp(520,860,kw),560,leave);
 hero(lerp(700,560,leave),1430,900,H_({look:t<12?[10,4]:[-4,2],brow:'angry',mouth:'flat',mouthOpen:lip('O'),walk:leave>0&&leave<1?(t-13.4)*6:undefined,arms:armsAt([[0,'cross'],[10.9-7.6,'point',0.3],[12.4-7.6,'cross',0.4]],lt)},OTCHIM),t);
 hero(kx,1440,820,H_({look:kw>0?[12,6]:[0,4],walk:(kw>0&&kw<1)||(leave>0&&leave<1)?t*6:undefined,brow:'sad',mouth:'flat',arms:armsAt([[0,'down'],[12.8-7.6,'money',0.3]],lt)},KIRZA_N),t);
 if(t<12.9)jbox(960,1092,0.9,false);else{const [bx,by]=HP(kx,1440,820,[10,470]);jbox(bx,by,0.8,false);}
 const lg=ctx.createRadialGradient(540,700,20,540,700,700);lg.addColorStop(0,'rgba(255,240,190,0.25)');lg.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 ctx.restore();
 coat(-30,-60,'#3A2A22',t,0);coat(1110,-60,'#2E3A4A',t,1.5);coat(-140,200,'#5A4A3A',t,2.2);
 // глаз Лёши в щели
 ctx.fillStyle='rgba(0,0,0,0.2)';ctx.fillRect(0,0,W,H);ctx.save();ctx.globalCompositeOperation='destination-out';ell(540,980,360,760);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();ctx.restore();
 vig(0.6,'0,0,20');tag(7.8,t,'ИЗ-ЗА ШУБ',540,150,'#F2C83A');}
function W3(t,lt){ctx.save();const z=t<24.6?lerp(1.0,1.06,lt/9.1):lerp(1.1,1.25,ease(clamp((t-24.6)/3.2,0,1)));cam(z,t<20.4?420:(t<24.6?560:680),1150);bgKitchen(t);
 // мама плачет за столом
 hero(330,2040,900,H_({look:[4,8],lid:0.55,brow:'sad',mouth:'o',mouthOpen:lip('M'),tilt:Math.sin(t*5)*0.03,arms:{l:{e:[-170,430],w:[-40,330],h:'palm'},r:{e:[170,430],w:[40,330],h:'palm'}}},MAMA),t);
 const [mx,my]=HP(330,2040,900,[0,150]);tears(mx,my,t,2);
 // отчим пишет протокол
 const wr=t>20.6&&t<24.4;hero(780,1880,1000,H_({look:t>24.6?[-14,2]:[-4,10],lid:t>24.6?0.15:0.4,brow:'angry',mouth:t>26?'smirk':'flat',mouthOpen:lip('O'),arms:{l:{e:[-150,430],w:[-30,480],h:'palm'},r:{e:[160,430],w:[wr?30+Math.sin(t*14)*20:60,wr?470:500],h:'fist'}}},OTCHIM),t);
 const [nx,ny]=HP(780,1880,1000,[0,480]);rr(nx-80,ny-50,140,100,4);F('#E8E4DA',3);for(let i=0;i<4;i++)S([[nx-66,ny-30+i*20],[nx+(wr?lerp(-60,50,((t*2+i*0.3)%1)):40),ny-30+i*20]],2,'#2A3A7A');
 kitchenTable(1330);jbox(520,1330,1.1,true,true);rr(260,1300,90,30,6);F('#C8A060',3);
 // Лёша в дверях
 hero(110,1920,760,H_({hat:undefined,glasses:true,look:t>24.6?[12,0]:[14,-2],brow:t>26?'up':'sad',mouth:'flat',arms:armsAt([[0,'cross']],lt)},LESHA),t);
 ctx.restore();vig(0.35,'40,20,10');tag(15.4,t,'УТРО · 08:10',540,150,'#F2C83A');}
function W4(t,lt){ctx.save();cam(lerp(1.05,1.16,ease(lt/9.2)),540,1200);bgGarage(t,false);barrelFire(980,1560,t);
 const give=t>=32.4;
 hero(330,1890,860,H_({glasses:true,look:[12,0],brow:t>33.2?'angry':'sad',mouth:'flat',tilt:t>35?0.03:0,arms:armsAt([[0,'down'],[32.4-28.3,'money',0.3],[36.2-28.3,'fistUp',0.3]],lt)},LESHA),t);
 hero(740,1890,840,H_({look:t<32?[-6,8]:[-14,2],lid:t<32?0.5:0.1,brow:t<33?'sad':'up',mouth:'flat',mouthOpen:lip('K'),tilt:t<32?0.05:0,arms:armsAt([[0,'pockets'],[31.8-28.3,'reachL',0.4],[33.0-28.3,'pockets',0.4],[34.6-28.3,'pointL',0.3],[36.2-28.3,'cross',0.4]],lt)},KIRZA),t);
 if(t>31.8){const [ex,ey]=give?HP(330,1890,860,[10,460]):HP(740,1890,840,[-430,500]);earring(ex,ey-20,1.4,t);if(t>32.6&&t<33.4)lampLight(ex,ey,160,0.5);}
 snowFall(t,70,110,false);ctx.restore();vig(0.4,'10,10,40');tag(28.4,t,'ГАРАЖИ · 15:00',540,150,'#F2C83A');}
function W5(t,lt){if(t>=41.5)return W5b(t,lt);
 ctx.save();cam(lerp(1.0,1.08,lt/3.9),540,1000);ctx.fillStyle='#2A1E18';ctx.fillRect(0,0,W,H);lampLight(540,500,900,0.55);
 rr(140,300,800,1100,10);F('#F4F2EE',6);for(let i=0;i<14;i++)S([[170,380+i*72],[910,380+i*72]],3,'#9AB4D8');S([[240,300],[240,1400]],3,'#E8A0A0');
 const txt=['Прокурору района','от ...','Мой отчим, капитан милиции,','в ночь на пятницу','вместе с бандой','ограбил нашу квартиру.','Он в доле с «дядей Жорой»','из видеосалона.','Помогите.'];
 const shown=(t-37.7)*17;let acc=0;ctx.font='700 52px Caveat, cursive';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';let px=270,py=370;
 txt.forEach((s,i)=>{const n=clamp(Math.floor(shown-acc),0,s.length);if(n>0){ctx.fillText(s.slice(0,n),270,370+i*72);if(n<s.length){px=270+ctx.measureText(s.slice(0,n)).width;py=370+i*72;}}acc+=s.length;});
 // ручка
 ctx.save();ctx.translate(px+10,py-10);ctx.rotate(-0.6);rr(-10,-260,20,250,6);F('#3A6AB0',4);P([[-10,-10],[10,-10],[0,20]]);F('#2A2A30',3);ctx.restore();
 ctx.save();ctx.translate(px+80,py+140);ctx.rotate(-0.6);rr(-60,-60,120,150,50);F(LESHA.skin,5);rr(-80,80,160,600,40);F('#E8E4DA',6);ctx.restore();
 // лампа
 S([[1000,0],[1000,200]],6,'#2A2A30');P([[900,260],[940,180],[1060,180],[1100,260]]);F('#3A8A4A',5);
 ctx.restore();vig(0.5,'20,10,0');tag(37.7,t,'НОЧЬ · 03:30',540,150,'#9AD4FF');}
function W5b(t,lt){ctx.save();cam(1.05,540,1000);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A0E22');g.addColorStop(1,'#2A3050');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 khrush(-80,200,500,'#3A3A48',31);ctx.fillStyle='rgba(10,14,34,0.4)';ctx.fillRect(0,0,W,H);lampLight(860,500,500,0.5);
 // почтовый ящик
 rr(300,700,480,620,40);F('#2B5BB4',8);rr(360,800,360,50,10);F('#141418',4);ctx.font='900 64px Montserrat';ctx.fillStyle='#F2C83A';ctx.textAlign='center';ctx.fillText('ПОЧТА',540,1000);ctx.font='800 34px Montserrat';ctx.fillText('СССР',540,1060);rr(500,1320,80,500,6);F('#1A3A8A',5);
 ell(540,720,250,30);ctx.fillStyle='#F4F6FA';ctx.fill();
 const k=ease(clamp((t-41.6)/0.7,0,1));ctx.save();ctx.beginPath();ctx.rect(0,0,W,826);ctx.clip();envelope(540,lerp(600,900,k),0,1.2,false);ctx.font='800 22px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('ПРОКУРАТУРА',540,lerp(600,900,k)-20);ctx.restore();
 if(k<1){ctx.save();ctx.translate(560,lerp(560,780,k));rr(-60,-200,120,150,50);F(LESHA.skin,5);rr(-80,-700,160,520,40);F('#3A3A48',6);ctx.restore();}
 snowFall(t,70,100,false);ctx.restore();vig(0.55);}
function W6(t,lt){ctx.save();const z=t<45.9?lerp(1.6,1.3,ease(lt/2.6)):lerp(1.05,1.22,ease(clamp((t-46.6)/1.8,0,1)));cam(z,540,t<45.9?1400:1100);bgKitchen(t);
 hero(540,1860,1050,H_({look:t>46.6?[0,0]:[0,12],lid:t>46.6?0:0.4,brow:'angry',mouth:'flat',mouthOpen:lip('O'),arms:t<45.0?{l:{e:[-150,430],w:[-30,520],h:'palm'},r:{e:[150,430],w:[60,560],h:'palm'}}:armsAt([[0,'cross'],[45.0-43.0,'slam',0.15],[45.4-43.0,'cross',0.3]],lt)},OTCHIM),t);
 kitchenTable(1330);
 // конверт на столе
 ctx.save();ctx.translate(540,1420);ctx.rotate(-0.05);rr(-200,-100,400,200,8);F('#F4F2EE',5);ctx.font='700 40px Caveat, cursive';ctx.fillStyle='#2A3A7A';ctx.textAlign='center';ctx.fillText('Прокурору района',0,-20);ctx.fillText('лично в руки',0,30);rr(110,-86,70,80,4);F('#C83A3A',3);P([[-200,-100],[0,-10],[200,-100]],false);ctx.lineWidth=3;ctx.strokeStyle='#B8B4AC';ctx.stroke();
 ctx.font='900 26px Montserrat';ctx.fillStyle='rgba(200,40,40,0.8)';ctx.save();ctx.rotate(-0.25);ctx.fillText('ВСКРЫТО',-90,80);ctx.restore();ctx.restore();
 if(t>45.0&&t<45.9){const tap=Math.abs(Math.sin((t-45)*12));ctx.save();ctx.translate(620,1380-tap*30);rr(-40,-60,80,100,30);F(OTCHIM.skin,5);rr(-60,-400,120,360,40);F(OTCHIM.top,6);ctx.restore();}
 ctx.restore();vig(0.45,'40,10,10');if(t>48.4)pulse2(t,0.5);tag(43.2,t,'УТРО',540,150,'#F2C83A');}
function W7(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 4 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('УЛИЦА · 1989 · СЕРИЯ 3',540,1220);ctx.restore();}
const SC=[[0,W1],[7.6,W2],[15.0,W3],[28.3,W4],[37.6,W5],[43.0,W6],[49.0,W7]];
const SUBY=[1560,1560,1580,1320,1480,1600,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];
 RT=t;const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
