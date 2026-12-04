// «Штормовое предупреждение» — проба в стиле «Сына бандита» (hero.js)
const YOU={top:'#C8302A',topT:'hoodie',bot:'#2E3E5A',shoe:'#F4F2EE',sneaker:true,hair:'#D8A848',hairS:'messy',skin:'#EEC6A4',iris:'#3A7AB8',lid:0.2,brow:'calm',mouth:'flat',ears:true,wf:1.0};
const DEN={top:'#EEEAE2',topT:'hoodie',bot:'#24242A',shoe:'#F4F2EE',sneaker:true,hair:'#141418',hairS:'short',skin:'#E8C4A4',iris:'#050506',lid:0.05,brow:'calm',mouth:'smirk',ears:true,wf:1.05};
const VIKA={top:'#4A7A3A',topT:'jacket',inner:'#E8B020',bot:'#3A3040',shoe:'#7A2A30',hair:'#E86AA0',hairS:'long',skin:'#C8946A',iris:'#4A3A2A',glasses:true,lashes:true,freckles:true,lid:0.12,brow:'up',mouth:'o',wf:0.92};
const STAS={top:'#E8702A',topT:'jacket',inner:'#3A3A44',bot:'#4A4A50',shoe:'#2A2A2E',hair:'#6A3A22',hairS:'curly',cap:'back',capC:'#2E5A7A',skin:'#F2D2B4',iris:'#5A4A3A',lid:0.2,brow:'up',mouth:'o',sweat:true,ears:true,wf:1.3};
function rain(t,a,n){ctx.save();ctx.strokeStyle=`rgba(200,220,255,${a||0.45})`;ctx.lineWidth=3;for(let i=0;i<(n||160);i++){const x=(rnd(i)*1300+t*300)%1300-110,y=(rnd(i+50)*2100+t*1900*(0.8+rnd(i+9)*0.4))%2100-100;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-14,y+44);ctx.stroke();}ctx.restore();}
function sky(g1,g2){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,g1);g.addColorStop(1,g2);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function clouds(y,c){for(let i=0;i<9;i++){ell(i*140-40,y+Math.sin(i*1.7)*40,170,70);ctx.fillStyle=c;ctx.fill();}}
function bolt(x,y,a){if(a<=0)return;ctx.save();ctx.globalAlpha=a;P([[x,y],[x-40,y+220],[x+10,y+220],[x-50,y+480],[x+60,y+180],[x+10,y+180],[x+50,y]]);ctx.fillStyle='#F4F2C8';ctx.fill();ctx.restore();}
// --- фон 1: домик у моря ночью
function bgHouse(t){sky('#0A1024','#24304E');clouds(160,'#18203A');clouds(300,'#1E2844');bolt(820,60,1);
 ctx.fillStyle='#1A2848';P([[0,980],[200,940],[420,1000],[700,930],[1080,990],[1080,1260],[0,1260]]);ctx.fill();for(let i=0;i<14;i++){const x=i*90;P([[x,1000+Math.sin(i+t)*20],[x+60,950],[x+120,1000]]);ctx.fillStyle='rgba(220,235,255,0.5)';ctx.fill();}
 ctx.fillStyle='#14201C';ctx.fillRect(0,1250,W,670);for(let i=0;i<10;i++){P([[i*120,1260],[i*120+60,1060-rnd(i)*120],[i*120+120,1260]]);ctx.fillStyle='#0E1814';ctx.fill();}
 // дом
 rr(240,880,600,560,4);F('#6A4A34',6);for(let k=0;k<14;k++)S([[244,900+k*38],[836,900+k*38]],3,'rgba(0,0,0,0.3)');P([[200,900],[540,660],[880,900]]);F('#3A2420',6);rr(640,680,60,160,4);F('#5A3A2A',4);
 [[320,980],[620,980]].forEach(([x,y])=>{rr(x,y,140,160,6);F('#F2C86A',5);S([[x+70,y],[x+70,y+160]],5,'#5A3A2A');S([[x,y+80],[x+140,y+80]],5,'#5A3A2A');const g=ctx.createRadialGradient(x+70,y+80,10,x+70,y+80,260);g.addColorStop(0,'rgba(255,210,120,0.35)');g.addColorStop(1,'rgba(255,210,120,0)');ctx.fillStyle=g;ctx.fillRect(x-200,y-200,540,560);});
 rr(470,1240,140,200,4);F('#4A2E22',5);rr(470,560,0,0,0);
 rr(420,770,240,90,4);F('#2A1A16',4);ctx.fillStyle='#F2C86A';ctx.fillRect(500,790,80,50);// чердачное окно
 // вода у порога
 ctx.fillStyle='rgba(40,70,110,0.75)';ctx.fillRect(0,1500,W,420);for(let i=0;i<20;i++){ell(rnd(i+3)*W,1540+rnd(i+4)*360,60+rnd(i)*60,8);ctx.fillStyle='rgba(200,220,255,0.3)';ctx.fill();}
 // машина в низине
 rr(760,1480,260,110,30);F('#3A5A7A',5);rr(800,1440,160,60,18);F('#2A3A50',4);circ(810,1590,30);F('#1A1A1E',4);circ(970,1590,30);F('#1A1A1E',4);
 rain(t,0.5,180);}
// --- фон 2: чердак
function bgAttic(t){ctx.fillStyle='#2A1E18';ctx.fillRect(0,0,W,H);P([[0,1500],[540,240],[1080,1500]]);F('#5A3E2C',6);ctx.save();P([[0,1500],[540,240],[1080,1500]]);ctx.clip();for(let k=0;k<30;k++)S([[0,260+k*48],[W,260+k*48]],3,'rgba(0,0,0,0.25)');
 for(let k=-4;k<5;k++)S([[540,240],[540+k*260,1600]],22,'#3A2618');ctx.restore();
 // дыра в крыше, сорванные доски, небо и дождь
 ctx.save();P([[640,520],[860,700],[820,900],[600,760]]);ctx.clip();sky('#0A1024','#24304E');bolt(760,500,(Math.sin(t*3)>0.6)?1:0.3);rain(t,0.7,80);ctx.restore();P([[640,520],[860,700],[820,900],[600,760]]);ctx.lineWidth=8;ctx.strokeStyle='#1A100A';ctx.stroke();
 [[600,760,-0.5],[860,690,0.4]].forEach(([x,y,a])=>{ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.sin(t*6)*0.05);rr(-10,-120,24,160,3);F('#7A5434',3);ctx.restore();});
 // хлам: сундук, коробки, старое кресло, лампа на проводе, фонарик
 rr(80,1300,260,180,10);F('#7A4A2A',5);rr(80,1300,260,50,10);F('#8A5A34',4);rr(190,1340,40,40,4);F('#D8A848',3);
 rr(720,1240,220,240,4);F('#C89A5A',5);S([[720,1300],[940,1300]],4,'rgba(0,0,0,0.3)');rr(780,1150,160,110,4);F('#B88A4A',5);
 const sw=Math.sin(t*1.6)*0.25;ctx.save();ctx.translate(540,240);ctx.rotate(sw);S([[0,0],[0,420]],4,'#141010');P([[-40,420],[40,420],[24,470],[-24,470]]);F('#3A3A40',4);circ(0,480,20);ctx.fillStyle='#FFE6A0';ctx.fill();const g=ctx.createRadialGradient(0,500,10,0,700,700);g.addColorStop(0,'rgba(255,220,140,0.4)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(-700,480,1400,1200);ctx.restore();
 // пол-доски и вода в люке
 ctx.fillStyle='#3A281C';ctx.fillRect(0,1480,W,440);for(let k=0;k<8;k++)S([[0,1500+k*56],[W,1500+k*56]],3,'rgba(0,0,0,0.35)');rr(380,1600,320,180,6);F('#1A2A3E',5);for(let i=0;i<6;i++){ell(420+rnd(i)*240,1640+rnd(i+1)*110,40,6);ctx.fillStyle='rgba(200,220,255,0.35)';ctx.fill();}
 for(let i=0;i<20;i++){const y=((t*600+i*97)%900)+700;circ(650+rnd(i)*170,y,3);ctx.fillStyle='rgba(200,220,255,0.7)';ctx.fill();}}
// --- фон 3: лес под ливнем
function bgForest(t){sky('#0C1420','#1E2C2A');for(let l=0;l<3;l++)for(let i=0;i<8;i++){const x=i*150+l*50-40,c=['#14201C','#1A2A22','#22362A'][l];rr(x,300+l*80,40+l*16,1700,8);ctx.fillStyle=c;ctx.fill();for(let k=0;k<4;k++){P([[x-80-l*20,500+k*180+l*80],[x+20,300+k*180+l*80],[x+120+l*20,500+k*180+l*80]]);ctx.fillStyle=c;ctx.fill();}}
 // поваленное дерево, тропа вверх, указатель
 ctx.save();ctx.translate(540,1360);ctx.rotate(-0.25);rr(-520,-50,1040,100,40);F('#4A3424',6);for(let k=0;k<8;k++)S([[-480+k*130,-40],[-440+k*130,40]],4,'rgba(0,0,0,0.3)');ctx.restore();
 P([[380,1920],[700,1920],[600,1100],[520,1100]]);ctx.fillStyle='#3A3024';ctx.fill();for(let i=0;i<12;i++){ell(440+rnd(i)*200,1500+rnd(i+1)*400,50,8);ctx.fillStyle='rgba(160,190,230,0.3)';ctx.fill();}
 rr(800,1050,20,400,4);F('#5A3E2A',3);P([[780,1060],[1010,1060],[1050,1110],[1010,1160],[780,1160]]);F('#E8B020',4);ctx.font='900 34px Montserrat';ctx.fillStyle='#141012';ctx.textAlign='center';ctx.fillText('ВЫСОТА 40 м',900,1124);
 // фонарик-луч
 ctx.fillStyle='rgba(255,240,190,0.18)';P([[540,1920],[300,1000],[760,1000]]);ctx.fill();rain(t,0.55,200);ctx.fillStyle='rgba(20,40,60,0.15)';ctx.fillRect(0,0,W,H);}
// --- фон 4: причал с лодкой
function bgPier(t){sky('#081020','#1A2440');clouds(200,'#141C34');bolt(240,80,0.8);ctx.fillStyle='#14243E';ctx.fillRect(0,1000,W,920);
 for(let r=0;r<10;r++)for(let i=0;i<10;i++){const x=i*120+((r%2)*60),y=1020+r*90+Math.sin(t*2+i+r)*12;P([[x,y],[x+60,y-30-r*3],[x+120,y]]);ctx.fillStyle=`rgba(200,220,255,${0.15+r*0.02})`;ctx.fill();}
 // причал
 ctx.save();ctx.translate(0,0);P([[-20,1500],[720,1250],[780,1300],[-20,1640]]);F('#6A4A30',6);for(let k=0;k<14;k++)S([[k*60,1490-k*20],[k*60+40,1610-k*24]],4,'rgba(0,0,0,0.35)');[[60,1600],[300,1520],[560,1430]].forEach(([x,y])=>{rr(x,y,30,300,4);F('#4A3020',4);});ctx.restore();
 // лодка, верёвка, фонарь
 const bb=Math.sin(t*2.2)*16;ctx.save();ctx.translate(760,1420+bb);ctx.rotate(Math.sin(t*1.7)*0.08);P([[-220,0],[220,0],[160,110],[-160,110]]);F('#E8E0D0',6);S([[-210,20],[210,20]],10,'#C8302A');rr(-60,-180,12,180,3);F('#5A3E2A',3);ctx.font='900 30px Montserrat';ctx.fillStyle='#2A3A5A';ctx.textAlign='center';ctx.fillText('ЧАЙКА',0,80);ctx.restore();S([[560,1440],[620,1460+bb*0.5],[700,1440+bb]],4,'#C8B890');
 rr(80,980,20,520,4);F('#2A2A32',3);circ(90,970,24);ctx.fillStyle='#FFE6A0';ctx.fill();const g=ctx.createRadialGradient(90,980,10,90,1300,600);g.addColorStop(0,'rgba(255,220,140,0.35)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(0,900,800,900);
 rain(t,0.5,180);}
// --- плашки правил: 3 варианта
function plateA(y){ctx.save();ctx.translate(540,y);ctx.rotate(-0.02);rr(-460,-150,920,300,24);F('#F2C230',8);ctx.save();rr(-460,-150,920,300,24);ctx.clip();for(let k=-10;k<12;k++){P([[k*90-460,-150],[k*90-420,-150],[k*90-480,150],[k*90-520,150]]);ctx.fillStyle='rgba(20,16,18,0.12)';ctx.fill();}ctx.restore();
 P([[-360,-70],[-290,60],[-430,60]]);F('#141012',6);ctx.font='900 90px Montserrat';ctx.fillStyle='#F2C230';ctx.textAlign='center';ctx.fillText('!',-360,50);
 ctx.textAlign='left';ctx.font='900 54px Montserrat';ctx.fillStyle='#141012';ctx.fillText('ПРАВИЛО 1',-250,-60);ctx.font='800 40px Montserrat';ctx.fillText('ВЫСОТА И ОТКРЫТОЕ МЕСТО.',-250,0);ctx.fillText('НЕ ПОД СТАРЫМИ ДЕРЕВЬЯМИ',-250,50);ctx.fillText('И НЕ У ПОДМЫТЫХ СКЛОНОВ',-250,100);ctx.restore();}
function plateB(y){ctx.save();ctx.translate(540,y);rr(-470,-170,940,340,40);ctx.fillStyle='rgba(30,30,36,0.94)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='rgba(255,255,255,0.2)';ctx.stroke();
 rr(-430,-130,70,70,16);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 50px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('!',-395,-78);
 ctx.textAlign='left';ctx.font='800 30px Montserrat';ctx.fillStyle='#E8302A';ctx.fillText('ЭКСТРЕННОЕ ОПОВЕЩЕНИЕ · сейчас',-340,-84);ctx.font='900 48px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ПРАВИЛО 2',-430,0);
 ctx.font='700 36px Montserrat';ctx.fillStyle='#D8D8E0';ctx.fillText('Бери минимум: документы и телефон',-430,56);ctx.fillText('в пакете, вода, фонарик, тёплая одежда.',-430,104);ctx.restore();}
function plateC(y){ctx.save();ctx.translate(540,y);ctx.rotate(0.015);P([[-520,-120],[500,-140],[520,110],[-500,130]]);F('#C8201A',8);ctx.save();P([[-520,-120],[500,-140],[520,110],[-500,130]]);ctx.clip();for(let i=0;i<30;i++){circ(rnd(i)*1040-520,rnd(i+3)*260-130,6+rnd(i+5)*10);ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fill();}ctx.restore();
 rr(-480,-100,170,200,14);F('#141012',5);ctx.font='900 140px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('1',-395,50);
 ctx.textAlign='left';ctx.font='900 58px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ИДИ ВВЕРХ.',-270,-30);ctx.font='800 38px Montserrat';ctx.fillStyle='#FFE0D8';ctx.fillText('высота + открытое место,',-270,24);ctx.fillText('подальше от старых деревьев',-270,70);ctx.restore();}

function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 if(t<1){sky('#0E1830','#2A3858');clouds(200,'#1A2440');bolt(900,40,1);ctx.fillStyle='#14201C';ctx.fillRect(0,1760,W,160);rain(t,0.3,120);
  ctx.font='900 50px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('«ШТОРМОВОЕ ПРЕДУПРЕЖДЕНИЕ»',540,90);ctx.font='800 40px Montserrat';ctx.fillStyle='#F2C230';ctx.fillText('ГЕРОИ',540,146);
  const L=[[YOU,140,{look:[6,0]}],[DEN,400,{look:[0,0]}],[VIKA,680,{look:[-4,0]}],[STAS,940,{look:[-6,0]}]];
  L.forEach(([c,x,o],i)=>{ctx.save();circ(x,330,118);ctx.fillStyle=i===1?'#2A1A22':'#E8E2D4';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle=i===1?'#D8302A':'#141012';ctx.stroke();ctx.clip();hero(x,330+1000*1.25,1375,P_(c,o),t);ctx.restore();});
  hero(140,1760,880,P_(YOU,{look:[6,0],arms:MV.chest()}),t);hero(400,1760,940,P_(DEN,{look:[0,0],arms:{l:POSE.cross.l,r:{e:[160,380],w:[150,300],h:'palm'}}}),t);hero(680,1760,840,P_(VIKA,{look:[-4,0]}),t);hero(950,1760,900,P_(STAS,{look:[-6,0],arms:MV.panic()}),t);
  [[140,'ТЫ','17 лет'],[400,'ДЭН','«останемся тут»'],[680,'ВИКА','умная, в очках'],[950,'СТАС','паникует']].forEach(([x,n,d],i)=>{ctx.fillStyle=i===1?'rgba(140,20,20,0.92)':'rgba(20,16,18,0.88)';rr(x-128,1790,256,104,14);ctx.fill();ctx.font='900 38px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,x,1834);ctx.font='700 25px Montserrat';ctx.fillStyle='#F2C040';ctx.fillText(d,x,1872);});
  ctx.font='800 26px Montserrat';ctx.fillStyle='#F2A0A0';ctx.fillText('у Дэна странно расширены зрачки — он знал о шторме',540,490);}
 else if(t<2){[[bgHouse,0,0,'1 · ДОМИК У МОРЯ'],[bgAttic,540,0,'2 · ЧЕРДАК'],[bgForest,0,960,'3 · ЛЕС, ПУТЬ НАВЕРХ'],[bgPier,540,960,'4 · ПРИЧАЛ С ЛОДКОЙ']].forEach(([fn,x,y,n])=>{ctx.save();ctx.beginPath();ctx.rect(x,y,540,960);ctx.clip();ctx.translate(x,y);ctx.scale(0.5,0.5);fn(t);ctx.restore();
   ctx.fillStyle='rgba(10,10,14,0.85)';rr(x+20,y+20,420,64,12);ctx.fill();ctx.font='900 34px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(n,x+40,y+64);});S([[540,0],[540,H]],8,'#0A0A0E');S([[0,960],[W,960]],8,'#0A0A0E');}
 else {bgHouse(t);ctx.fillStyle='rgba(6,8,16,0.55)';ctx.fillRect(0,0,W,H);
  [['А · ЖЁЛТЫЙ ЗНАК',260,plateA,430],['Б · ЭКСТРЕННОЕ ОПОВЕЩЕНИЕ',830,plateB,1010],['В · КРАСНАЯ ЛЕНТА',1430,plateC,1600]].forEach(([n,ly,fn,y])=>{ctx.font='900 40px Montserrat';ctx.textAlign='center';ctx.lineWidth=10;ctx.strokeStyle='#0A0A0E';ctx.strokeText(n,540,ly);ctx.fillStyle='#fff';ctx.fillText(n,540,ly);fn(y);});}}
