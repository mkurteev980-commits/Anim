let LIPX=__LIPX__;
__LIB__
const VIKA={top:'#1E1E24',topT:'hoodie',bot:'#2A2630',shoe:'#E8E4DA',sneaker:true,hair:'#7A2E22',hairS:'long',skin:'#F0C9A8',iris:'#4A6A5A',lid:0.3,brow:'calm',mouth:'flat',lashes:true,lips:'#A8505A',wf:0.92};
const LEBED={top:'#2E2E34',topT:'jacket',leather:true,inner:'#E8E4DA',bot:'#24242A',shoe:'#141414',hair:'#C9A060',hairS:'pony',skin:'#EEC6A4',iris:'#4A6A8A',lid:0.45,brow:'angry',mouth:'flat',lashes:true,wf:0.95};
const MOM={top:'#6E4A6A',topT:'sweater',bot:'#2A2630',botT:'skirt',tights:'#3A3036',shoe:'#1E1A1E',hair:'#4A2E22',hairS:'bun',skin:'#F0C9A8',iris:'#3A5A4A',lid:0.35,brow:'calm',mouth:'smile',lashes:true,lips:'#A8505A',wf:0.92};
const LINES=[
 [0.3,1.18,'ЭТО БЫЛА *ВИКА.'],[1.68,2.74,'МОЯ СТАРШАЯ СЕСТРА.'],[3.28,5.32,'ПОЛГОДА НАЗАД ОНА УЕХАЛА|УЧИТЬСЯ В *ПИТЕР.'],[5.84,6.58,'ТАК ДУМАЛИ *ВСЕ.'],
 [7.03,7.7,'«ВИКА…»'],[7.96,9.2,'«ЧТО *ПРОИСХОДИТ?»'],
 [9.5,10.82,'«НЕ ЗАДАВАЙ ВОПРОСОВ.»'],[11.08,12.02,'«У НАС *ПЯТЬ МИНУТ.»'],
 [12.54,13.74,'МЫ ПОДНЯЛИСЬ ПО ЛЕСТНИЦЕ.'],[14.16,15.56,'НА СТЕНЕ ВИСЕЛИ *ФОТОГРАФИИ.'],[15.9,17.92,'ВИКА И ДЯДЯ СЛАВА.|*ВМЕСТЕ.'],
 [18.44,20.62,'А НА СТОЛЕ ЛЕЖАЛИ ДОКУМЕНТЫ|НА ПАПИНУ *ФИРМУ.'],[20.62,21.82,'С ПОДПИСЬЮ *ОТЦА.'],
 [22.2,23.84,'ПАПА НИКОГДА БЫ|НЕ ПРОДАЛ ФИРМУ.'],[24.39,25.6,'ЗНАЧИТ, ЕГО *ЗАСТАВИЛИ.'],
 [26.04,26.94,'«БЕГИ К ДОРОГЕ.»'],[26.94,28.0,'«И НЕ *ОГЛЯДЫВАЙСЯ.»'],
 [28.54,30.38,'Я БЕЖАЛ ПО ЛЕСУ,|ПОКА НЕ УВИДЕЛ *ФАРЫ.'],
 [30.8,32.11,'Я ДУМАЛ — ЭТО *СЛАВА.'],[32.5,33.74,'СЕРДЦЕ УШЛО В ПЯТКИ.'],
 [34.1,35.04,'«САДИСЬ, ДАНИИЛ.»'],[35.48,36.4,'«ТЕБЯ ВСЕ *ИЩУТ.»'],
 [36.94,38.0,'КАПИТАН *ЛЕБЕДЕВА.'],[38.58,40.56,'ТОЛЬКО ОТКУДА ОНА ЗНАЛА,|ГДЕ МЕНЯ *ИСКАТЬ?'],
 [41.0,41.76,'«ПРИСТЕГНИСЬ.»'],[41.96,42.7,'«ЕДЕМ *ДОМОЙ.»'],
 [43.1,44.93,'А ПОТОМ МАШИНА *СВЕРНУЛА.'],[45.43,46.52,'НЕ В СТОРОНУ *ГОРОДА.'],
];
__SUBS__

// ---------- ФОНЫ СЕРИИ 2 ----------
function bgStation(){cached('station',()=>{const g=ctx.createLinearGradient(0,0,0,700);g.addColorStop(0,'#C9D8E8');g.addColorStop(1,'#E8E0D0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // навес
 P([[0,0],[W,0],[W,180],[0,240]]);F('#5A6A7A',6);for(let x=60;x<W;x+=200){S([[x,220],[x,1400]],18,OL);S([[x,220],[x,1400]],12,'#6A7A8A');}
 // вывеска и часы
 rr(230,280,620,110,10);F('#2B3F86',6);ctx.font='900 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('САНКТ-ПЕТЕРБУРГ',540,352);
 circ(940,330,70);F('#F4F2EE',6);S([[940,330],[940,280]],6);S([[940,330],[975,345]],6);
 // поезд
 rr(-40,460,W+80,560,30);F('#C62828',7);ctx.fillStyle='#8A1E1E';ctx.fillRect(-40,880,W+80,60);ctx.fillStyle='#F4F2EE';ctx.fillRect(-40,560,W+80,30);
 for(let x=10;x<W;x+=220){rr(x,620,170,170,14);F('#3A4A62',5);ctx.fillStyle='rgba(255,255,255,0.25)';P([[x+20,630],[x+70,630],[x+20,700]]);ctx.fill();}
 for(let x=0;x<W;x+=220){circ(x+40,1030,44);F('#2A2A2A',5);circ(x+180,1030,44);F('#2A2A2A',5);}
 rr(430,600,220,420,10);F('#8A1E1E',6);S([[540,600],[540,1020]],5);
 // перрон
 ctx.fillStyle='#9A948A';ctx.fillRect(0,1060,W,H-1060);ctx.fillStyle='#F2D23A';ctx.fillRect(0,1060,W,26);S([[0,1060],[W,1060]],6);
 for(let x=0;x<W;x+=120)S([[x,1086],[x-200,H]],3,'rgba(0,0,0,0.15)');
 // скамейка, урна, чемоданы
 rr(40,1340,330,30,8);F('#8A5A3A',4);rr(40,1290,330,30,8);F('#8A5A3A',4);S([[70,1370],[70,1450]],10);S([[340,1370],[340,1450]],10);
 rr(900,1330,90,140,10);F('#4A5A4A',5);
 [180,700,900].forEach((x,i)=>{S([[x,1060],[x,600]],0);});
});}
function sepia(a){ctx.fillStyle=`rgba(140,100,50,${a})`;ctx.fillRect(0,0,W,H);ctx.save();ctx.globalCompositeOperation='saturation';ctx.fillStyle=`rgba(128,128,128,${a})`;ctx.fillRect(0,0,W,H);ctx.restore();}
function bgStairs(){cached('stairs',()=>{ctx.fillStyle='#3A2E2A';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=60){ctx.fillStyle=(x/60)%2?'#46362F':'#40312B';ctx.fillRect(x,0,60,H);for(let y=30;y<H;y+=120){circ(x+30,y,8);ctx.fillStyle='rgba(200,160,100,0.18)';ctx.fill();}}
 // ступени по диагонали
 for(let i=0;i<12;i++){const x=-80+i*95,y=1880-i*120;rr(x,y,260,40,6);F('#8A5A3A',5);ctx.fillStyle='#5A3A26';ctx.fillRect(x,y+40,260,80);ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.strokeRect(x,y+40,260,80);}
 // перила
 S([[0,1700],[1080,380]],22,OL);S([[0,1700],[1080,380]],14,'#6A4A32');for(let i=0;i<12;i++){const x=40+i*90;S([[x,1700-x*1.222+20],[x,1700-x*1.222+200]],10,'#6A4A32');}
 // картины в коридоре
 rr(720,1200,220,170,8);F('#C9A24A',6);rr(736,1216,188,138,4);ctx.fillStyle='#5A7A9A';ctx.fill();P([[736,1354],[800,1260],[860,1320],[924,1240],[924,1354]]);ctx.fillStyle='#3E6A4A';ctx.fill();
 rr(80,300,200,240,8);F('#C9A24A',6);rr(96,316,168,208,4);ctx.fillStyle='#8A6A9A';ctx.fill();
});}
function photoWall(t){cached('pwall',()=>{ctx.fillStyle='#D8C8B0';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=90)for(let y=0;y<H;y+=90){ctx.save();ctx.translate(x+45,y+45);ctx.rotate(Math.PI/4);ctx.strokeStyle='rgba(150,110,80,0.25)';ctx.lineWidth=3;ctx.strokeRect(-18,-18,36,36);ctx.restore();}
 ctx.fillStyle='#8A5A3A';ctx.fillRect(0,1620,W,40);S([[0,1620],[W,1620]],5);ctx.fillStyle='#6A4A32';ctx.fillRect(0,1660,W,H-1660);
 rr(60,1480,200,140,10);F('#8A5A3A',5);plant(160,1480,1.0);});
 const frames=[[80,180,360,300,-0.05,0],[520,140,480,380,0.03,1],[120,620,300,380,0.04,2],[470,640,520,600,-0.02,3],[90,1120,330,300,0.03,4]];
 frames.forEach(([x,y,w,h,r,i])=>{ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(r);rr(-w/2,-h/2,w,h,6);F(i===3?'#C9A24A':'#2A2A2E',7);rr(-w/2+16,-h/2+16,w-32,h-32,4);ctx.fillStyle=['#9AC8E8','#F2C68A','#A8D8A0','#E8A8B8','#B8C8E8'][i];ctx.fill();
  ctx.save();rr(-w/2+16,-h/2+16,w-32,h-32,4);ctx.clip();const sc=h/380;
  if(i===0){circ(-w/2+60,-h/2+60,30);ctx.fillStyle='#FFE08A';ctx.fill();ctx.fillStyle='#3A7AB0';ctx.fillRect(-w/2,h/2-70,w,70);}
  hero(-48*sc*(i===2?0:1),h/2+620*sc,820*sc,Object.assign({},VIKA,{mouth:'smile',lid:0.25,look:[6,0],tilt:0.12}),0);
  if(i!==2)hero(60*sc,h/2+640*sc,860*sc,Object.assign({},SLAVA,{mouth:'grin',brow:'up',lid:0.3,look:[-6,0],tilt:-0.1}),0);
  ctx.restore();
  if(i===3){ctx.font='700 46px Caveat, cursive';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('Мы ♥',0,h/2-40);}
  ctx.restore();});
}
function kitchenTable(t){cached('ktab',()=>{ctx.fillStyle='#8A5A3A';ctx.fillRect(0,0,W,H);for(let y=0;y<H;y+=140){S([[0,y],[W,y]],5,'#5A3A26');for(let i=0;i<4;i++)S([[rnd(y+i)*W,y+30+i*25],[rnd(y+i)*W+200,y+32+i*25]],2,'rgba(60,30,15,0.35)');}
 // деньги
 for(let i=0;i<4;i++){ctx.save();ctx.translate(820+i*30,300+i*40);ctx.rotate(0.3-i*0.1);rr(-120,-60,240,120,6);F('#8ABF7A',4);circ(0,0,36);F('#6A9F5A',3);ctx.restore();}
 // кружка
 circ(170,330,90);F('#F4F2EE',6);circ(170,330,66);ctx.fillStyle='#4A2A1A';ctx.fill();P([[255,300],[310,300,310,360],[255,360]],false);ctx.lineWidth=18;ctx.strokeStyle=OL;ctx.stroke();
 // ключи
 circ(150,1640,36);ctx.lineWidth=10;ctx.strokeStyle='#C9A24A';ctx.stroke();rr(170,1630,140,22,6);F('#C9A24A',3);rr(300,1600,70,90,14);F('#1E1E24',4);
 // телефон
 ctx.save();ctx.translate(900,1600);ctx.rotate(-0.25);rr(-80,-150,160,300,24);F('#141418',5);rr(-66,-132,132,264,14);ctx.fillStyle='#22324A';ctx.fill();ctx.restore();
 // документ
 ctx.save();ctx.translate(540,1000);ctx.rotate(-0.06);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fillRect(-330,-440,680,920);rr(-340,-460,680,920,4);F('#F8F6F0',5);rr(-320,-440,680,920,4);ctx.fillStyle='rgba(0,0,0,0.0)';
 ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('ДОГОВОР',0,-370);ctx.font='800 28px Montserrat, Inter, sans-serif';ctx.fillText('КУПЛИ-ПРОДАЖИ ДОЛИ',0,-325);ctx.fillText('ООО «ЗОРИН-СТРОЙ»',0,-285);
 for(let i=0;i<14;i++){ctx.fillStyle='rgba(30,30,30,0.35)';ctx.fillRect(-280,-230+i*36,500+rnd(i)*60,10);}
 ctx.font='700 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText('Продавец: Зорин О. А.',-280,320);ctx.fillText('Покупатель: Орлов В. С.',-280,362);
 S([[-280,420],[40,420]],3,'#141414');ctx.restore();});}
function signature(k){ctx.save();ctx.translate(540,1000);ctx.rotate(-0.06);ctx.beginPath();const n=Math.floor(40*k);for(let i=0;i<=n;i++){const u=i/40;const x=-270+u*300,y=405-Math.sin(u*18)*22-u*10;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.lineWidth=5;ctx.strokeStyle='#1E3A9A';ctx.stroke();ctx.restore();}
function bgHallway(){cached('hall2',()=>{ctx.fillStyle='#4A3E38';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=70){ctx.fillStyle=(x/70)%2?'#52443D':'#4C3F39';ctx.fillRect(x,0,70,1500);}
 ctx.fillStyle='#6A4A32';ctx.fillRect(0,1500,W,H-1500);for(let x=0;x<W;x+=160)S([[x,1500],[x-80,H]],4,'rgba(0,0,0,0.25)');S([[0,1500],[W,1500]],6);
 // вешалка с куртками
 S([[60,520],[340,520]],14,OL);S([[60,520],[340,520]],8,'#8A5A3A');for(let i=0;i<3;i++){P([[90+i*90,540],[70+i*90,900],[150+i*90,900],[130+i*90,540]]);F(['#2A2A30','#6A2E2A','#3A4A5A'][i],4);}
 // обувь
 for(let i=0;i<4;i++){rr(60+i*80,1540,70,34,12);F(['#141414','#E8E4DA','#5A3A26','#141414'][i],4);}
 // зеркало, полка
 ell(900,700,110,170);F('#C9A24A',7);ell(900,700,92,152);ctx.fillStyle='#8AA8C0';ctx.fill();rr(800,920,200,30,6);F('#8A5A3A',4);
});}
function nightForest(t,run){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A1026');g.addColorStop(1,'#3A4A6E');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 circ(820,260,90);ctx.fillStyle='#E8E4D0';ctx.fill();const mg=ctx.createRadialGradient(820,260,80,820,260,300);mg.addColorStop(0,'rgba(232,228,208,0.35)');mg.addColorStop(1,'rgba(232,228,208,0)');ctx.fillStyle=mg;ctx.fillRect(400,0,680,700);
 for(let i=0;i<60;i++){circ(rnd(i)*W,rnd(i+9)*600,2);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
 [[0.25,'#26304E',1150,55],[0.55,'#151C32',1350,85],[1.0,'#06080F',1650,125]].forEach(([sp,col,gy,w],L)=>{for(let i=-1;i<8;i++){const x=((i*260+rnd(i+L*10)*120-run*sp*600)%(W+520)+W+520)%(W+520)-260;const th=700+L*250+rnd(i+L*7)*200;ctx.fillStyle=col;ctx.fillRect(x-w*0.15,gy-th*0.4,w*0.3,H);for(let j=0;j<4;j++){const yb=gy-th*0.25-j*th*0.2,hw=w*(1.7-j*0.32);P([[x-hw,yb],[x,yb-th*0.38],[x+hw,yb]]);ctx.fill();}}});
 ctx.fillStyle='rgba(180,190,220,0.12)';ctx.fillRect(0,1350,W,250);ctx.fillStyle='#0A0E18';ctx.fillRect(0,1600,W,H-1600);}
function policeWindow(t){ctx.fillStyle='#E8E8EC';ctx.fillRect(0,0,W,H);ctx.fillStyle='#2B3F86';ctx.fillRect(0,1320,W,90);ctx.font='900 64px Montserrat, Inter, sans-serif';ctx.fillStyle='#F4F2EE';ctx.textAlign='center';ctx.fillText('ПОЛИЦИЯ',540,1390);
 S([[0,1300],[W,1300]],8,'#9AA0A8');rr(60,160,960,1100,60);ctx.fillStyle='#0E1018';ctx.fill();ctx.lineWidth=14;ctx.strokeStyle='#2A2C34';ctx.stroke();}

// ---------- СЦЕНЫ ----------
function E1(t,lt){ctx.save();cam(lerp(1.05,1.18,ease(lt/3)),540,1100);door(t,0.22,0);
 const w=easeOut(clamp(lt/1.4,0,1));hero(lerp(380,540,w),1640,1100,Object.assign({},VIKA,{look:[10,4],lid:0.3,brow:'sad',mouth:'flat',walk:w<1?lt*6:undefined,tilt:0.05}),t);
 ctx.restore();const g=ctx.createLinearGradient(250,0,700,0);g.addColorStop(0,'rgba(255,200,130,0.18)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(0,0,12,0.3)';ctx.fillRect(0,0,W,H);vig(0.5);tag(0.3,t,'ВИКА · СЕСТРА',540,150,'#F23B2E');}
function E2(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/2.6),540,1100);bgStation();
 const wv=Math.sin(t*10);
 hero(220,1700,820,Object.assign({},MOM,{look:[10,0],lid:0.3,mouth:'smile',arms:{r:{e:[170,230],w:[230+wv*30,70],h:'palm'}}}),t);
 hero(400,1720,880,Object.assign({},OLEG,{brow:'calm',mouth:'smile',look:[10,0],lid:0.3}),t);
 hero(560,1740,800,Object.assign({},DANYA,{brow:'calm',mouth:'smile',look:[10,0],lid:0.2,arms:{l:{e:[-170,230],w:[-230-wv*30,70],h:'palm'}}}),t);
 const x=lerp(790,860,lt/2.6);rr(x+90,1500,150,220,20);F('#3A7AB0',6);S([[x+165,1500],[x+165,1420]],10,OL);
 hero(x,1720,960,Object.assign({},VIKA,{look:[-12,0],lid:0.25,mouth:'smile',brow:'calm',top:'#C9473E',topT:'jacket',inner:'#F4F2EE',arms:{l:{e:[-170,230],w:[-230+wv*30,70],h:'palm'},r:{e:[150,420],w:[170,560]}}}),t);
 ctx.restore();sepia(0.35);vig(0.5);tag(3.0,t,'ПОЛГОДА НАЗАД',540,470,'#C9A24A');}
function E3(t,lt){ctx.save();cam(lerp(2.6,2.9,ease(lt/2.8)),540,1060);door(t,0.22,0);
 const sh=lt>2.2&&lt<3.6?1:0;
 hero(540,1900,1100,Object.assign({},VIKA,{look:t<6.4?[0,2]:[4,6],lid:t<6.4?0.55:0.3,brow:t<6.4?'calm':'sad',mouth:t<6.4?'smirk':'flat',mouthOpen:lip('V',t),tilt:Math.sin(t*1.6)*0.04,arms:t<6.9?{r:{e:[150,420],w:[20,170],h:'point'}}:(t>11.0?{r:{e:[200,380],w:[300+Math.sin(t*9)*25,250],h:'palm'}}:null)}),t);
 ctx.restore();const g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(255,200,130,0.25)');g.addColorStop(0.6,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);vig(0.5);if(t<6.4)pulse2(t,0.25);}
function E4(t,lt){ctx.save();cam(1.05,540,1000);bgStairs();const k=clamp(lt/3,0,1);
 hero(lerp(360,700,k),lerp(1600,1180,k),980,Object.assign({},VIKA,{look:[14,-4],lid:0.3,brow:'sad',walk:lt*6,turn:0.4,arms:{r:{e:[190,380],w:[320,300],h:'fist'}}}),t);
 const [fx,fy]=WP(lerp(360,700,k),lerp(1600,1180,k),980,320,300);
 hero(lerp(140,480,k),lerp(1840,1440,k),940,Object.assign({},DANYA,{look:[12,-4],lid:0.2,brow:'up',mouth:'o',walk:lt*6+1,turn:0.4}),t);
 ctx.restore();ctx.fillStyle='rgba(0,0,10,0.6)';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.globalCompositeOperation='lighter';const bx=fx*1.05+540*(1-1.05),by=fy*1.05+1000*(1-1.05);const g=ctx.createRadialGradient(bx,by,10,bx+300,by-300,700);g.addColorStop(0,'rgba(255,240,190,0.5)');g.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=g;P([[bx,by],[bx+900,by-900],[bx+300,by-1300]]);ctx.fill();ctx.restore();
 vig(0.5);}
function E5(t,lt){const z=t>17.2?ease(clamp((t-17.2)/0.5,0,1)):0;ctx.save();cam(lerp(1.0,2.0,z),lerp(540,730,z),lerp(960,940,z));photoWall(t);ctx.restore();
 ctx.fillStyle='rgba(0,0,10,0.45)';ctx.fillRect(0,0,W,H);ctx.save();ctx.globalCompositeOperation='lighter';const cx=lerp(300,760,ease(clamp(lt/2.4,0,1))),cy=lerp(400,900,ease(clamp(lt/2.4,0,1)));const g=ctx.createRadialGradient(cx,cy,20,cx,cy,520);g.addColorStop(0,'rgba(255,240,190,0.35)');g.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();
 vig(0.45);if(z>0.5)pulse2(t,0.35);}
function E6(t,lt){ctx.save();cam(lerp(1.0,1.5,ease(clamp((t-20.6)/0.6,0,1))),540,lerp(1000,1380,ease(clamp((t-20.6)/0.6,0,1))));kitchenTable(t);signature(1);
 if(t>20.9){ctx.save();ctx.translate(540,1000);ctx.rotate(-0.06);ctx.beginPath();ctx.ellipse(-120,400,200,50,0,0,Math.PI*2*clamp((t-20.9)/0.4,0,1));ctx.lineWidth=7;ctx.strokeStyle='#E8302A';ctx.stroke();ctx.restore();}
 // рука Дани берёт лист
 const k=easeOut(clamp((lt-0.6)/0.8,0,1));ctx.save();ctx.translate(lerp(1250,880,k),lerp(1350,1200,k));ctx.scale(2.6,2.6);palm(0,0,Math.PI*1.1,1,'#EEC6A4');ctx.restore();
 ctx.restore();ctx.fillStyle='rgba(0,0,10,0.25)';ctx.fillRect(0,0,W,H);const g=ctx.createRadialGradient(540,1000,100,540,1000,900);g.addColorStop(0,'rgba(255,230,170,0.15)');g.addColorStop(1,'rgba(0,0,0,0.5)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);vig(0.4);tag(18.4,t,'КУХНЯ СЛАВЫ',540,150,'#C9A24A');}
function E7(t,lt){ctx.save();cam(lerp(1.0,1.1,lt/2.5),540,1100);bgHallway();
 // открытая дверь в ночь
 rr(560,380,420,1120,6);F('#0A0E1E',8);ctx.save();rr(560,380,420,1120,6);ctx.clip();nightForest(t,0);ctx.restore();P([[560,380],[470,340],[470,1540],[560,1500]]);F('#5A3A26',6);
 hero(360,1760,1080,Object.assign({},VIKA,{look:[14,4],lid:0.3,brow:'sad',mouth:'flat',mouthOpen:lip('V',t),turn:0.4,arms:{r:{e:[200,380],w:[330+Math.sin(t*6)*20,330],h:'point'}}}),t);
 const go=clamp((lt-1.4)/0.9,0,1);hero(lerp(700,860,go),lerp(1820,1600,go),lerp(1050,760,go),Object.assign({},DANYA,{look:[-12,2],lid:0.15,brow:'up',mouth:'o',walk:go>0&&go<1?lt*8:undefined}),t);
 ctx.restore();ctx.fillStyle='rgba(0,0,10,0.3)';ctx.fillRect(0,0,W,H);vig(0.45);}
function E8(t,lt){const run=lt*2.2;ctx.save();cam(1.05,540,1000);nightForest(t,run);
 hero(520,1760+Math.abs(Math.sin(lt*10))*-20,1000,Object.assign({},DANYA,{look:[14,0],lid:0.1,brow:'up',mouth:'o',walk:lt*12,lean:0.1,turn:0.5}),t);
 ctx.restore();const hl=clamp((t-29.9)/0.4,0,1);if(hl>0){const g=ctx.createRadialGradient(1000,1450,20,1000,1450,900*hl+200);g.addColorStop(0,`rgba(255,250,220,${0.9*hl})`);g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);circ(980,1430,40*hl);circ(1060,1440,40*hl);ctx.fillStyle='#fff';ctx.fill();}
 vig(0.5);}
function E9(t,lt){ctx.save();cam(1.0,540,960);policeWindow(t);ctx.save();rr(60,160,960,1100,60);ctx.clip();ctx.fillStyle='#1A1C24';ctx.fillRect(60,160,960,1100);rr(560,480,520,900,60);F('#2A2A30',5);
 hero(500,2350,2100,Object.assign({},LEBED,{look:[-6,6],lid:0.45,brow:'calm',mouth:'flat',mouthOpen:lip('L',t),tilt:0.04,lean:0.03,arms:lt>1.4?{l:{e:[-200,420],w:[-260,280],h:'palm'}}:null}),t);
 const ph=Math.sin(t*9)>0;ctx.fillStyle=ph?'rgba(255,40,40,0.18)':'rgba(40,90,255,0.18)';ctx.fillRect(60,160,960,1100);ctx.restore();
 ctx.restore();const g=ctx.createRadialGradient(ph?0:W,0,10,ph?0:W,0,900);g.addColorStop(0,ph?'rgba(255,40,40,0.5)':'rgba(40,90,255,0.5)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);vig(0.4);tag(34.1,t,'КАПИТАН ЛЕБЕДЕВА',540,1500,'#2B3F86');}
function E10(t,lt){const sh=Math.sin(t*30)*3;ctx.save();cam(lerp(2.8,3.2,ease(lt/1.9)),540+sh,1000);nightForest(t,0);
 hero(540,1900,1000,Object.assign({},DANYA,{look:lt<1?[12,2]:[-10,2],lid:0.4,brow:'angry',mouth:'flat',tilt:Math.sin(t*2)*0.03}),t);
 ctx.restore();const ph=Math.sin(t*9)>0;ctx.fillStyle=ph?'rgba(255,40,40,0.14)':'rgba(40,90,255,0.14)';ctx.fillRect(0,0,W,H);vig(0.5);}
function E11(t,lt){ctx.fillStyle='#0A0C14';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.15,ease(lt/2.4)),540,960);
 // руль и рука с телефоном
 wheel(540,1700,360,t);ctx.save();ctx.translate(560,900);ctx.rotate(-0.05);rr(-250,-480,500,960,60);F('#141418',8);rr(-222,-440,444,880,36);ctx.fillStyle='#F2F2F6';ctx.fill();
 ctx.fillStyle='#2B3F86';ctx.fillRect(-222,-440,444,110);ctx.font='800 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('В.',0,-370);
 if(lt>0.2){rr(-200,-280,380,140,26);ctx.fillStyle='#E4E6EC';ctx.fill();ctx.font='700 36px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText('Он вышел.',-176,-232);ctx.fillText('Едет к трассе.',-176,-180);}
 if(lt>0.6){rr(-200,-110,380,140,26);ctx.fillStyle='#E4E6EC';ctx.fill();ctx.font='700 36px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText('Забирай.',-176,-62);ctx.fillText('Слава ждёт.',-176,-10);}
 if(lt>0.9){ctx.font='700 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#8A8A92';ctx.textAlign='right';ctx.fillText('03:41 ✓✓',180,60);}
 ctx.restore();[[300,1330,-Math.PI*0.35,-1],[820,1340,-Math.PI*0.65,1]].forEach(([x,y,a,sd])=>{ctx.save();ctx.translate(x,y);ctx.scale(2.6,2.6);palm(0,0,a,sd,'#EEC6A4');ctx.restore();});
 ctx.restore();const ph=Math.sin(t*9)>0;ctx.fillStyle=ph?'rgba(255,40,40,0.1)':'rgba(40,90,255,0.1)';ctx.fillRect(0,0,W,H);vig(0.45);if(lt>1.0)pulse2(t,0.35);tag(38.5,t,'ТЕЛЕФОН ЛЕБЕДЕВОЙ',540,150,'#F23B2E');}
function E3b(t,lt){const sh=Math.sin(t*40)*3;ctx.save();cam(lerp(2.9,3.2,ease(lt/2.4)),560+sh,1010);bgBase();
 hero(560,1900,1000,Object.assign({},DANYA,{look:[-8,2],lid:0.05,brow:'up',mouth:'o',mouthOpen:lip('D',t),tilt:Math.sin(t*2)*0.04,arms:lt>0.9?{r:{e:[170,400],w:[230,250],h:'palm'}}:null}),t);
 ctx.restore();const g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(255,200,130,0.28)');g.addColorStop(0.5,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(0,0,12,0.3)';ctx.fillRect(0,0,W,H);vig(0.55);}
function office(){cached('office',()=>{ctx.fillStyle='#3A3A44';ctx.fillRect(0,0,W,H);
 rr(620,180,400,560,8);F('#141A2E',7);for(let i=0;i<14;i++){const x=640+rnd(i)*340,h=100+rnd(i+3)*360;ctx.fillStyle='#22283E';ctx.fillRect(x,740-h,40,h);for(let y=740-h+14;y<730;y+=30){if(rnd(x+y)>0.5){ctx.fillStyle='#F2D58A';ctx.fillRect(x+8,y,8,12);}}}S([[820,180],[820,740]],8,OL);S([[620,460],[1020,460]],8,OL);
 rr(40,160,480,900,6);F('#6A4A32',6);for(let r=0;r<5;r++){ctx.fillStyle='#5A3A26';ctx.fillRect(56,330+r*170,448,14);for(let i=0;i<9;i++){rr(70+i*48,200+r*170,38,128,4);F(['#8A2E2A','#2E4A7A','#C9A24A','#3E6A4A','#5A3A6A'][(i+r)%5],3);}}
 rr(560,880,120,160,10);F('#C9A24A',5);ctx.font='800 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#3A2A1A';ctx.textAlign='center';ctx.fillText('ЗОРИН',620,970);
 ctx.fillStyle='#4A3A34';ctx.fillRect(0,1500,W,H-1500);});}
function E6b(t,lt){ctx.save();cam(lerp(1.0,1.1,lt/3.8),540,1100);office();
 const wr=Math.sin(t*14)*8*clamp((lt-1.0)/0.3,0,1);
 hero(760,1840,1180,Object.assign({},SLAVA,{look:[-12,8],lid:0.5,brow:'angry',mouth:'smirk',tilt:-0.05,arms:{r:{e:[200,420],w:[160,560]},l:{e:[-200,330],w:[-360,300],h:'palm'}}}),t);
 hero(420,1950,1200,Object.assign({},OLEG,{look:[0,12],lid:0.55,brow:'sad',mouth:'sad',tilt:0.06,arms:{r:{e:[150,480],w:[60+wr,600],h:'fist'}}}),t);
 rr(-40,1380,1160,560,10);F('#6A4A32',7);ctx.fillStyle='#5A3A26';ctx.fillRect(-40,1380,1160,30);
 ctx.save();ctx.translate(420,1500);ctx.rotate(-0.08);rr(-200,-60,400,240,4);F('#F8F6F0',4);for(let i=0;i<6;i++){ctx.fillStyle='rgba(30,30,30,0.3)';ctx.fillRect(-170,-30+i*28,300,8);}const k=clamp((lt-1.0)/2.0,0,1);ctx.beginPath();for(let i=0;i<=Math.floor(30*k);i++){const u=i/30,x=-150+u*220,y=150-Math.sin(u*16)*14;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.lineWidth=4;ctx.strokeStyle='#1E3A9A';ctx.stroke();
 const px=-150+k*220,py=150-Math.sin(k*16)*14;ctx.save();ctx.translate(px,py);ctx.rotate(-0.7);rr(-6,-110,12,110,4);F('#141414',3);ctx.restore();ctx.restore();
 ctx.restore();sepia(0.45);vig(0.55);tag(22.1,t,'КАК ЭТО БЫЛО?',540,150,'#C9A24A');if(lt>2.2)pulse2(t,0.3);}
function E8b(t,lt){const k=clamp(lt/3.3,0,1);ctx.save();cam(lerp(1.05,1.25,ease(k)),540,1000);nightForest(t,6.6);
 hero(540,1800,1050,Object.assign({},DANYA,{look:[6,2],lid:0.6,brow:'up',mouth:'o',tilt:-0.05,lean:-0.05,arms:{r:{e:[190,330],w:[60,120],h:'palm'},l:{e:[-170,420],w:[-150,560]}}}),t);
 ctx.restore();const hl=0.75+0.25*Math.sin(t*3);const g=ctx.createRadialGradient(540,1500,40,540,1500,1300);g.addColorStop(0,`rgba(255,250,225,${0.85*hl})`);g.addColorStop(0.5,`rgba(255,250,225,${0.35*hl})`);g.addColorStop(1,'rgba(255,250,225,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 [[380,1560],[700,1560]].forEach(([x,y])=>{circ(x,y,60+k*30);ctx.fillStyle='#fff';ctx.fill();});
 vig(0.5);pulse2(t,0.4);}
function E9b(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/2.1),540,980);carInterior(t);
 hero(270,2050,1500,Object.assign({},LEBED,{look:[10,2],lid:0.5,brow:'calm',mouth:'flat',mouthOpen:lip('L',t),turn:0.5,arms:{l:{e:[-170,430],w:[-120,620]},r:{e:[170,430],w:[120,620]}}}),t);
 const bk=easeOut(clamp((lt-0.6)/0.8,0,1));hero(800,2060,1450,Object.assign({},DANYA,{look:[-12,4],lid:0.35,brow:'angry',mouth:'flat',turn:-0.4,arms:{l:mix2({e:[-150,440],w:[-110,600]},{e:[-180,300],w:[-120,250],h:'fist'},bk)}}),t);
 S([[lerp(700,680,bk),1320],[930,lerp(820,760,bk)]],26,OL);S([[lerp(700,680,bk),1320],[930,lerp(820,760,bk)]],18,'#3A3A40');
 wheel(270,1260,230,t);dash();ctx.restore();const ph=Math.sin(t*9)>0;ctx.fillStyle=ph?'rgba(255,40,40,0.08)':'rgba(40,90,255,0.08)';ctx.fillRect(0,0,W,H);vig(0.45);}
function policeRear(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,30,300,40);ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fill();
 rr(-260,-260,520,280,40);F('#F0F0F4',6);rr(-200,-380,400,140,40);F('#E0E0E6',6);rr(-170,-360,340,100,20);ctx.fillStyle='#22283E';ctx.fill();
 ctx.fillStyle='#2B3F86';ctx.fillRect(-260,-150,520,50);rr(-110,-420,220,40,14);F('#2A2A30',4);const ph=Math.sin(t*9)>0;rr(-100,-414,95,28,8);ctx.fillStyle=ph?'#FF3030':'#5A1414';ctx.fill();rr(5,-414,95,28,8);ctx.fillStyle=ph?'#1A2A5A':'#3A7AFF';ctx.fill();
 rr(-250,-220,90,50,10);F('#E23A2A',4);rr(160,-220,90,50,10);F('#E23A2A',4);rr(-70,-80,140,40,6);F('#F4F2EE',3);ctx.font='800 24px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('А 017 77',0,-52);
 circ(-200,20,46);F('#141414',5);circ(200,20,46);F('#141414',5);
 const g=ctx.createRadialGradient(0,-200,10,0,-200,500);g.addColorStop(0,ph?'rgba(255,40,40,0.35)':'rgba(40,90,255,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-600,-800,1200,1000);ctx.restore();}
function E13(t,lt){const k=ease(clamp((lt-0.6)/3.0,0,1));ctx.save();cam(1.0,540,960);nightForest(t,k*2);
 // дорога с развилкой
 ctx.fillStyle='#2A2C34';P([[300,1920],[780,1920],[600,1150],[480,1150]]);ctx.fill();P([[520,1200],[560,1200],[0,1350],[0,1250]]);ctx.fill();P([[520,1200],[560,1200],[1080,1350],[1080,1250]]);ctx.fill();
 for(let i=0;i<6;i++){const y=1250+i*120+((lt*300)%120);ctx.fillStyle='#E8E4DA';ctx.fillRect(538-i*4,y,6+i*2,40+i*8);}
 // указатель
 S([[200,1350],[200,900]],14,OL);S([[200,1350],[200,900]],8,'#9AA0A8');P([[60,820],[330,820],[380,880],[330,940],[60,940]]);F('#2B3F86',5);ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ГОРОД ←',200,895);
 S([[880,1350],[880,900]],14,OL);S([[880,1350],[880,900]],8,'#9AA0A8');P([[1040,820],[760,820],[710,880],[760,940],[1040,940]]);F('#3A3A44',5);ctx.font='800 34px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ЛЕСОПИЛКА →',880,893);
 const cx=lerp(540,900,k),cy=lerp(1750,1300,k),sc=lerp(1.0,0.45,k);policeRear(cx,cy,sc,t);
 ctx.restore();if(t>45.4){ctx.fillStyle=`rgba(200,20,20,${0.25*clamp((t-45.4)/0.4,0,1)})`;ctx.fillRect(0,0,W,H);}vig(0.5);tag(43.1,t,'04:02 · ТРАССА',540,150,'#9AA0A8');}
function E12(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('МЕНЯ ПОХИТИЛИ · СЕРИЯ 2',540,1220);ctx.restore();}
const SC=[[0,E1],[3.0,E2],[5.6,E3],[7.0,E3b],[9.4,E3],[12.4,E4],[14.1,E5],[18.3,E6],[22.1,E6b],[25.9,E7],[28.3,E8],[30.7,E8b],[34.0,E9],[36.6,E10],[38.5,E11],[40.9,E9b],[43.0,E13],[46.9,E12]];
const SUBY=[1150,1740,1660,1660,1660,1700,1720,1720,1180,1180,1180,1660,1660,1660,1720,1640,1100,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];SC[i][1](t,lt);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ'],['700 46px Caveat','Мы абв']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
