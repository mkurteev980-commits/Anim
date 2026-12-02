// ===== ДЕТАЛЬНЫЕ ФОНЫ + ЭФФЕКТЫ (как в примерах) =====
function lay2(off,span,fn){const o=-(off%span);ctx.save();ctx.translate(o,0);fn();ctx.translate(span,0);fn();ctx.restore();}
function bush(x,y,s,c1,c2){[[-60,0,70],[0,-30,85],[65,0,70],[-20,10,60],[30,15,60]].forEach(([dx,dy,r])=>{circ(x+dx*s,y+dy*s,r*s);F(c1,5);});[[-40,-20,25],[10,-50,30],[60,-15,22]].forEach(([dx,dy,r])=>{circ(x+dx*s,y+dy*s,r*s);ctx.fillStyle=c2;ctx.fill();});}
function fern(x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=5*s;ctx.lineCap='round';for(let k=-2;k<=2;k++){const a=k*0.35;ctx.beginPath();ctx.moveTo(x,y);const ex=x+Math.sin(a)*120*s,ey=y-Math.cos(a)*110*s;ctx.quadraticCurveTo(x+Math.sin(a)*40*s,y-70*s,ex,ey);ctx.stroke();for(let i=1;i<6;i++){const px=x+(ex-x)*i/6,py=y+(ey-y)*i/6;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-18*s,py-6*s);ctx.moveTo(px,py);ctx.lineTo(px+18*s,py-6*s);ctx.stroke();}}}
function stump(x,y,s){rr(x-50*s,y-60*s,100*s,70*s,8);F('#6A4A30',5);ell(x,y-60*s,50*s,14*s);F('#C9A070',5);ctx.beginPath();ctx.ellipse(x,y-60*s,30*s,8*s,0,0,Math.PI*2);ctx.lineWidth=3;ctx.strokeStyle='#8A6040';ctx.stroke();}
function mush(x,y,s){rr(x-8*s,y-34*s,16*s,34*s,5);F('#F0E8D8',4);ctx.beginPath();ctx.ellipse(x,y-34*s,28*s,18*s,0,Math.PI,0);ctx.closePath();F('#D83A2A',4);[[-12,-40],[6,-46],[14,-38]].forEach(([dx,dy])=>{circ(x+dx*s,y+dy*s,4*s);ctx.fillStyle='#fff';ctx.fill();});}
function rock(x,y,s){P([[x-60*s,y],[x-45*s,y-40*s],[x+10*s,y-55*s],[x+60*s,y-20*s],[x+55*s,y]]);F('#5A6070',5);P([[x-40*s,y-36*s],[x+5*s,y-48*s],[x-10*s,y-25*s]]);ctx.fillStyle='#7A8090';ctx.fill();}
function log(x,y,s){rr(x-160*s,y-36*s,320*s,40*s,18*s);F('#5A3A24',5);ell(x+160*s,y-16*s,14*s,20*s);F('#B88A5A',4);for(let i=0;i<4;i++)S([[x-130*s+i*70*s,y-30*s],[x-100*s+i*70*s,y-26*s]],3,'rgba(0,0,0,0.3)');}
function pine2(x,y,s,c,c2){rr(x-12*s,y-30*s,24*s,80*s,4);F('#3A2A1E',4);for(let i=0;i<4;i++){const yy=y-30*s-i*68*s,w=(130-i*25)*s;P([[x-w,yy],[x,yy-150*s],[x+w,yy]]);F(c,6);P([[x,yy-150*s],[x+w,yy],[x+w*0.3,yy]]);ctx.fillStyle=c2;ctx.fill();}}
function roundT(x,y,r,c1,c2){rr(x-r*0.12,y,r*0.24,r*2.6,6);F('#3A2A22',5);circ(x,y,r);F(c1,6);circ(x-r*0.35,y-r*0.3,r*0.45);ctx.fillStyle=c2;ctx.fill();circ(x+r*0.4,y+r*0.25,r*0.3);ctx.fillStyle=c2;ctx.fill();}
function nightForest(t,run){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0B1230');g.addColorStop(0.55,'#1E2C46');g.addColorStop(1,'#16221C');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<70;i++){const tw=0.5+0.5*Math.sin(t*3+i);circ(rnd(i)*W,rnd(i+9)*620,1.5+rnd(i+3)*2);ctx.fillStyle=`rgba(255,255,255,${0.35+0.5*tw})`;ctx.fill();}
 circ(830,230,78);ctx.fillStyle='#EEE8D0';ctx.fill();[[800,210,14],[850,250,10],[815,260,7]].forEach(([x,y,r])=>{circ(x,y,r);ctx.fillStyle='rgba(180,175,150,0.6)';ctx.fill();});const mg=ctx.createRadialGradient(830,230,70,830,230,330);mg.addColorStop(0,'rgba(238,232,208,0.32)');mg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=mg;ctx.fillRect(400,0,680,700);
 for(let i=0;i<3;i++){const x=((t*12+i*500)%1500)-300;ell(x,180+i*90,220,26);ctx.fillStyle='rgba(120,130,170,0.18)';ctx.fill();}
 lay2(run*90,1400,()=>{for(let i=0;i<12;i++)pine2(i*120+30,900+rnd(i)*40,0.75,'#16263A','#1C3044');});
 ctx.fillStyle='rgba(150,170,210,0.12)';ctx.fillRect(0,820,W,120);
 lay2(run*220,1400,()=>{for(let i=0;i<6;i++)roundT(i*240+100,640+rnd(i+4)*110,150,'#1E3C36','#264A42');for(let i=0;i<5;i++)pine2(i*290+220,1130,1.15,'#1C3A30','#244638');});
 // земля
 ctx.fillStyle='#1E3424';ctx.fillRect(0,1260,W,H-1260);const gg=ctx.createLinearGradient(0,1260,0,1500);gg.addColorStop(0,'rgba(0,0,0,0.35)');gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.fillRect(0,1260,W,240);
 lay2(run*460,1400,()=>{ctx.fillStyle='#3A2E22';P([[0,1470],[1400,1450],[1400,1580],[0,1600]]);ctx.fill();
  bush(120,1320,0.9,'#24442E','#2E5638');bush(760,1300,1.0,'#24442E','#2E5638');bush(1220,1330,0.8,'#24442E','#2E5638');stump(420,1400,1);log(1000,1440,0.9);rock(620,1460,0.8);
  fern(260,1440,0.9,'#3E7A44');fern(880,1420,0.8,'#3E7A44');mush(470,1470,1);mush(500,1480,0.7);mush(1080,1470,0.8);
  for(let i=0;i<55;i++){const x=rnd(i)*1400,y=1300+rnd(i+9)*600;ctx.beginPath();for(let k=-2;k<=2;k++){ctx.moveTo(x+k*8,y);ctx.quadraticCurveTo(x+k*14,y-30,x+k*20,y-50-rnd(i+k)*22);}ctx.lineWidth=5;ctx.strokeStyle=i%3?'#3E7A40':'#5A9A4E';ctx.stroke();}
  for(let i=0;i<40;i++){ctx.save();ctx.translate(rnd(i+40)*1400,1320+rnd(i+70)*600);ctx.rotate(rnd(i)*3);ctx.beginPath();ctx.ellipse(0,0,11,5,0,0,Math.PI*2);ctx.fillStyle=['#C87A30','#A84A24','#D8A040'][i%3];ctx.fill();ctx.restore();}
  for(let i=0;i<8;i++){circ(rnd(i+90)*1400,1350+rnd(i+91)*500,6);ctx.fillStyle='#F4F0F8';ctx.fill();circ(rnd(i+90)*1400,1350+rnd(i+91)*500,2.5);ctx.fillStyle='#F2D23A';ctx.fill();}
  ell(300,1700,120,24);ctx.fillStyle='rgba(120,140,190,0.35)';ctx.fill();ell(320,1700,30,8);ctx.fillStyle='rgba(238,232,208,0.5)';ctx.fill();});
 // туман и светлячки
 for(let i=0;i<3;i++){const x=((t*30+i*600)%1800)-400;const fg=ctx.createRadialGradient(x,1240+i*40,10,x,1240+i*40,420);fg.addColorStop(0,'rgba(170,190,220,0.16)');fg.addColorStop(1,'rgba(170,190,220,0)');ctx.fillStyle=fg;ctx.fillRect(0,900,W,700);}
 for(let i=0;i<12;i++){const x=(rnd(i)*W+Math.sin(t*0.7+i)*60),y=1000+rnd(i+3)*600+Math.cos(t*0.9+i)*40,a=0.4+0.6*Math.abs(Math.sin(t*2+i));const fg=ctx.createRadialGradient(x,y,1,x,y,18);fg.addColorStop(0,`rgba(230,255,140,${a})`);fg.addColorStop(1,'rgba(230,255,140,0)');ctx.fillStyle=fg;ctx.fillRect(x-20,y-20,40,40);}}
function roadNight(t,scroll){nightForest(t,scroll);
 // огни города на горизонте
 const cg=ctx.createLinearGradient(0,1100,0,1420);cg.addColorStop(0,'rgba(255,170,90,0)');cg.addColorStop(1,'rgba(255,170,90,0.25)');ctx.fillStyle=cg;ctx.fillRect(0,1100,W,320);
 for(let i=0;i<22;i++){circ(rnd(i+200)*W,1390+rnd(i+201)*25,3);ctx.fillStyle=rnd(i)>0.5?'#FFD27A':'#FFF2C0';ctx.fill();}
 // столбы ЛЭП с проводами
 lay2(scroll*300,1400,()=>{for(let i=0;i<3;i++){const x=i*470+120;S([[x,1420],[x,760]],14,OL);S([[x,1420],[x,760]],8,'#6A5A4A');S([[x-60,790],[x+60,790]],10,'#6A5A4A');}
  ctx.strokeStyle='rgba(20,20,26,0.9)';ctx.lineWidth=3;for(let k=0;k<2;k++){ctx.beginPath();for(let i=0;i<3;i++){const x=i*470+120;i?ctx.quadraticCurveTo(x-235,820+k*14,x+(k?60:-60),790):ctx.moveTo(x+(k?60:-60),790);}ctx.stroke();}});
 ctx.fillStyle='#2A2C34';ctx.fillRect(0,1500,W,420);ctx.fillStyle='#3A3C44';ctx.fillRect(0,1500,W,30);S([[0,1500],[W,1500]],6);
 for(let x=-260;x<W+260;x+=260){ctx.fillStyle='#E8E4DA';ctx.fillRect(((x-scroll*500)%(W+260)+W+260)%(W+260)-130,1700,130,16);}
 ctx.fillStyle='#E8E4DA';ctx.fillRect(0,1880,W,10);
 lay2(scroll*500,1400,()=>{for(let x=20;x<1400;x+=160){rr(x,1430,12,80,3);F('#9AA0A8',4);circ(x+6,1445,5);ctx.fillStyle='#F23B2E';ctx.fill();}rr(-20,1420,1440,30,8);F('#C8CCD4',5);
  // остановка, урна, километровый столбик, знак
  rr(880,1200,300,26,6);F('#3A6A8A',5);S([[900,1226],[900,1430]],10,'#5A6070');S([[1160,1226],[1160,1430]],10,'#5A6070');rr(905,1250,250,150,4);ctx.fillStyle='rgba(160,200,230,0.25)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#5A6070';ctx.stroke();rr(980,1170,100,40,6);F('#F2D23A',4);ctx.font='900 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('А',1030,1200);
  rr(1190,1350,50,80,8);F('#3A5A3A',4);rr(700,1380,30,60,4);F('#F4F2EE',4);ctx.fillStyle='#141414';ctx.fillRect(700,1395,30,10);ctx.font='800 18px Montserrat, Inter, sans-serif';ctx.fillText('12',715,1430);
  rr(460,1150,180,110,10);F('#2E7A4A',5);ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ГОРОД',550,1198);ctx.fillText('12 КМ',550,1240);S([[550,1260],[550,1430]],10,'#9AA0A8');});
 // фонарь
 S([[150,1500],[150,800]],14,OL);S([[150,1500],[150,800]],8,'#5A6070');S([[150,800],[260,770]],10,'#5A6070');rr(230,755,70,22,8);F('#3A3E48',4);
 const lg=ctx.createRadialGradient(265,780,10,265,1300,700);lg.addColorStop(0,'rgba(255,236,170,0.38)');lg.addColorStop(1,'rgba(255,236,170,0)');ctx.fillStyle=lg;P([[240,775],[290,775],[600,1600],[-80,1600]]);ctx.fill();
 for(let i=0;i<6;i++){const y=((t*80+i*150)%700)+780;circ(265+(rnd(i)-0.5)*200,y,3);ctx.fillStyle='rgba(255,240,200,0.6)';ctx.fill();}}
function sawmillExtra(t){ // доп. объекты поверх кэша лесопилки
 // грузовик с брёвнами
 rr(-40,1260,320,150,16);F('#4A5A3A',6);rr(180,1190,120,110,12);F('#5A6A4A',6);rr(198,1205,84,50,6);ctx.fillStyle='#2A3448';ctx.fill();circ(40,1420,40);F('#141414',5);circ(220,1420,40);F('#141414',5);
 for(let i=0;i<3;i++){rr(-30,1220-i*26,200,28,12);F('#9A6A40',4);ell(170,1234-i*26,10,13);F('#C9A070',3);}
 // бочки, пила, фонарь на цепи, знак
 [[860,1340],[930,1350]].forEach(([x,y])=>{rr(x-32,y-80,64,90,10);F('#3A5A7A',5);S([[x-32,y-55],[x+32,y-55]],4,'#24384A');S([[x-32,y-15],[x+32,y-15]],4,'#24384A');});
 ctx.save();ctx.translate(860,880);ctx.rotate(t*0.3);circ(0,0,62);F('#B8BCC4',6);for(let i=0;i<16;i++){ctx.rotate(Math.PI/8);P([[62,0],[78,8],[62,16]]);ctx.fillStyle='#B8BCC4';ctx.fill();}circ(0,0,14);F('#5A6070',4);ctx.restore();
 rr(150,980,150,100,8);F('#F2D23A',5);ctx.font='900 24px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('ВХОД',225,1022);ctx.fillText('ЗАПРЕЩЁН',225,1054);
 const sw=Math.sin(t*1.5)*0.12;ctx.save();ctx.translate(540,430);ctx.rotate(sw);for(let i=0;i<6;i++){ell(0,i*24,6,10);ctx.lineWidth=4;ctx.strokeStyle='#8A8A92';ctx.stroke();}rr(-24,150,48,60,8);F('#3A3A44',4);rr(-16,160,32,40,6);ctx.fillStyle='rgba(255,210,120,0.95)';ctx.fill();ctx.restore();
 // пень с топором, опилки, лужи
 stump(640,1520,1.1);ctx.save();ctx.translate(660,1450);ctx.rotate(-0.5);rr(-8,-110,16,120,6);F('#8A5A30',4);P([[-6,-110],[40,-130],[44,-90],[-6,-90]]);F('#9AA0A8',4);ctx.restore();
 for(let i=0;i<5;i++){ell(rnd(i+30)*W,1600+rnd(i+31)*250,80,18);ctx.fillStyle='rgba(120,140,190,0.3)';ctx.fill();}
 ell(400,1560,140,30);ctx.fillStyle='#C9A070';ctx.fill();ell(400,1550,100,18);ctx.fillStyle='#D8B484';ctx.fill();}
function carExtra(t){ // ёлочка-ароматизатор, держатель телефона, наклейка
 const sw=Math.sin(t*2.2)*0.18;ctx.save();ctx.translate(540,300);ctx.rotate(sw);S([[0,0],[0,60]],3,'#ddd');P([[0,60],[-30,130],[-14,128],[-34,170],[34,170],[14,128],[30,130]]);F('#3E9A4A',4);ctx.restore();
 rr(860,1150,120,190,16);F('#141418',5);rr(872,1162,96,166,10);ctx.fillStyle='#22324A';ctx.fill();circ(920,1245,18);ctx.fillStyle='#5AA0FF';ctx.fill();
 rr(80,1150,150,60,10);F('#F2D23A',4);ctx.font='800 22px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('ПОЛИЦИЯ',155,1188);}
// ---------- ЭФФЕКТЫ ----------
const HITS=[[5.0,6],[5.4,6],[10.1,22],[11.6,26],[19.6,30],[31.8,10],[33.0,16],[37.3,8],[40.2,12]];
function camShake(t){let x=0,y=0;HITS.forEach(([t0,a])=>{const d=t-t0;if(d>=0&&d<0.45){const k=a*(1-d/0.45);x+=Math.sin(d*90)*k;y+=Math.cos(d*77)*k;}});return [x,y];}
const WORDS=[[5.0,'ЩЁЛК!',820,1250,'#F2D23A',-0.15],[5.5,'ЩЁЛК!',760,1150,'#F2D23A',0.12],[10.1,'БАМ!',700,980,'#F23B2E',-0.12],[11.6,'ШЛЁП!',300,1420,'#C98A3A',0.1],[19.6,'ШМЯК!',560,1450,'#F23B2E',-0.1],[23.0,'ХВАТЬ!',700,1150,'#F2D23A',0.12],[31.8,'ВЖЖЖ!',600,1250,'#F2D23A',-0.08],[33.0,'СКРИП!',780,1300,'#F23B2E',0.1]];
function sfxWords(t){WORDS.forEach(([t0,w,x,y,c,r])=>{const d=t-t0;if(d<0||d>1.0)return;const k=d<0.12?d/0.12*1.25:(d<0.22?lerp(1.25,1,(d-0.12)/0.1):1);const a=d>0.75?1-(d-0.75)/0.25:1;
 ctx.save();ctx.globalAlpha=a;ctx.translate(x+Math.sin(d*60)*4,y+Math.cos(d*50)*4);ctx.rotate(r);ctx.scale(k,k);ctx.font='900 110px Montserrat, Inter, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=22;ctx.strokeStyle='#141018';ctx.strokeText(w,0,0);ctx.fillStyle=c;ctx.fillText(w,0,0);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.globalAlpha=a*0.5;ctx.strokeText(w,0,-4);ctx.restore();});}
