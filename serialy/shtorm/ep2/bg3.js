// ===== Шторм · фоны серии 2: крыша, затопленный двор с проводом, вершина холма =====
function bgRoof(t){
 cached('roof3',()=>{ctx.fillStyle=grad(0,1100,[[0,'#060A1A'],[1,'#26324E']]);ctx.fillRect(0,0,W,H);
  // дальний лес и затопленная долина
  ctx.fillStyle='#0E1A1C';for(let i=0;i<14;i++){P([[i*85-40,760],[i*85,560-rnd(i+3)*120],[i*85+50,760]]);ctx.fill();}
  ctx.fillStyle='#1C2E4E';ctx.fillRect(0,740,W,500);
  // соседний сарай, торчащий из воды, забор
  rr(720,780,240,150,4);Fo('#5A3A2A',4);P([[700,790],[840,700],[980,790]]);Fo('#3A2A22',4);rr(800,820,60,60,3);Fo('#F2C86A',3);
  for(let i=0;i<7;i++){rr(40+i*50,850,16,70,3);Fo('#7A6650',3);}
  // скат крыши крупно (снизу кадра)
  shingles([[-40,1180],[1120,980],[1120,1960],[-40,1960]],'#5A2E28',62,13);
  S([[-40,1180],[1120,980]],16,'#3A1E18');
  // чердачное окно, откуда вылезли
  ctx.save();ctx.translate(250,1260);ctx.rotate(-0.17);rr(-120,-150,240,190,8);Fo('#E8E0D0',6);rr(-100,-130,200,150,4);ctx.fillStyle='#2A1A12';ctx.fill();rr(-100,-130,200,150,4);ctx.fillStyle='rgba(255,210,120,0.35)';ctx.fill();ctx.restore();
  // антенна
  S([[880,1000],[880,760]],8,'#3A3A40');S([[830,800],[930,800]],6,'#3A3A40');S([[845,830],[915,830]],6,'#3A3A40');});
 cloudBank(140,'#121A30',21,1.1,t);cloudBank(300,'#1A2440',22,0.9,t*1.4);const la=lightning(t,700,40,0.21);if(la){ctx.fillStyle=`rgba(200,215,255,${0.2*la})`;ctx.fillRect(0,0,W,H);}
 // течение воды в долине
 for(let r=0;r<6;r++){ctx.strokeStyle=`rgba(200,225,255,${0.18+r*0.03})`;ctx.lineWidth=3;for(let i=0;i<6;i++){const x=((i*220+t*(80+r*20))%(W+300))-150,y=780+r*70;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+40,y-10,x+90,y);ctx.stroke();}}
 // плывущий мусор
 [[0,'#8A6A3A'],[1,'#C8302A'],[2,'#6A8AAA']].forEach(([i,c])=>{const x=((t*90+i*400)%(W+200))-100;ctx.save();ctx.translate(x,860+i*90+Math.sin(t*2+i)*8);ctx.rotate(Math.sin(t+i)*0.2);rr(-40,-12,80,24,4);Fo(c,3);ctx.restore();});
 // потоки воды по черепице, дождь, ветер
 for(let i=0;i<10;i++){const x=80+i*100,ph2=((t*1.2+i*0.1)%1);ctx.fillStyle='rgba(180,210,255,0.5)';ell(x,1200+ph2*600-x*0.18,4,14);ctx.fill();}
 windLines(t,10);rainFx(t,0.55,220,-30);}
function powerPole(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-18,-700,36,760,6);Fo('#5A3E2A',4);S([[-120,-640],[120,-640]],14,'#4A3020');[[-100],[0],[100]].forEach(([d])=>{rr(d-8,-670,16,30,4);Fo('#E8E0D0',2);});ctx.restore();}
function bgFlood(t,wire){
 cached('flood3',()=>{ctx.fillStyle=grad(0,900,[[0,'#060A1A'],[1,'#22304C']]);ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#0E1A1C';for(let i=0;i<10;i++){const x=i*120-40;rr(x,420-rnd(i)*100,60,600,10);ctx.fill();P([[x-80,620],[x+30,330-rnd(i)*100],[x+140,620]]);ctx.fill();}
  // дом позади, наполовину в воде
  rr(60,560,420,360,4);Fo('#6A4A34',5);woodPlanks(64,564,412,352,'#7A5638',30,true,31);shingles([[30,580],[270,400],[510,580]],'#5A2E28',40,17);
  rr(220,470,90,70,4);Fo('#F2C86A',4);[[110,660],[360,660]].forEach(([x,y])=>{rr(x,y,90,110,4);Fo('#F2C86A',4);});
  // заборы, торчащие из воды
  for(let i=0;i<12;i++){rr(520+i*44,860-((i*7)%3)*6,14,70,3);Fo('#7A6650',3);}S([[510,880],[1080,870]],8,'#6A5640');
  powerPole(880,960,1.0);});
 cloudBank(120,'#121A30',31,1.1,t);const la=lightning(t,300,30,0.63);if(la){ctx.fillStyle=`rgba(200,215,255,${0.2*la})`;ctx.fillRect(0,0,W,H);}
 // вода: поверхность с течением
 ctx.fillStyle='rgba(30,58,96,0.92)';ctx.fillRect(0,900,W,1020);
 for(let r=0;r<14;r++){const y=920+r*72,sp=60+r*25;for(let i=0;i<8;i++){const x=((i*170+t*sp)%(W+300))-150;ctx.strokeStyle=`rgba(200,225,255,${0.15+r*0.015})`;ctx.lineWidth=3+r*0.2;ctx.beginPath();ctx.moveTo(x,y+Math.sin(t*2+i)*5);ctx.quadraticCurveTo(x+40+r*3,y-8,x+90+r*6,y);ctx.stroke();}}
 [[0,'#8A6A3A',60],[1,'#3A7AC8',40],[2,'#E8E0D0',30]].forEach(([i,c,w])=>{const x=((t*120+i*380)%(W+200))-100;ctx.save();ctx.translate(x,980+i*160+Math.sin(t*2+i)*8);ctx.rotate(Math.sin(t*1.5+i)*0.3);rr(-w,-14,w*2,28,6);Fo(c,3);ctx.restore();});
 // оборванный провод с искрами
 if(wire){S([[778,320],[700,620],[640,940]],5,'#141018');const sp=(Math.sin(t*37)>0.2)||(Math.sin(t*23)>0.6);if(sp){glow(640,940,220,0.7,'150,200,255');for(let k=0;k<10;k++){const a=rnd(k+Math.floor(t*20))*Math.PI*2,r=20+rnd(k+3+Math.floor(t*20))*90;S([[640,940],[640+Math.cos(a)*r,940+Math.sin(a)*r*0.6]],3,'#E8F4FF');}}
  for(let k=0;k<4;k++){const ph2=((t*2+k*0.25)%1);ctx.save();ctx.globalAlpha=1-ph2;ell(640,950,30+ph2*180,8+ph2*40);ctx.strokeStyle='rgba(170,215,255,0.8)';ctx.lineWidth=3;ctx.stroke();ctx.restore();}}
 splashes(t,920,1900,30,7);rainFx(t,0.5,220,-24);}
function bgHill(t,beam){
 cached('hill3',()=>{ctx.fillStyle=grad(0,1000,[[0,'#050A18'],[1,'#1E2A48']]);ctx.fillRect(0,0,W,H);
  // долина внизу: затопленная, дом с огоньком
  ctx.fillStyle='#14243E';ctx.fillRect(0,900,W,300);ctx.fillStyle='#0C1418';for(let i=0;i<16;i++){P([[i*72-30,980],[i*72,860-rnd(i+8)*80],[i*72+40,980]]);ctx.fill();}
  rr(560,960,60,40,3);ctx.fillStyle='#1A1410';ctx.fill();P([[550,965],[590,935],[630,965]]);ctx.fill();
  // склон холма, камни, трава
  P([[0,1150],[300,1080],[620,1120],[1080,1050],[1080,1920],[0,1920]]);Fo('#22362A',5);
  for(let i=0;i<260;i++){const x=rnd(i+400)*W,y=1100+rnd(i+401)*820;S([[x,y],[x-5,y-20]],2.5,rnd(i)>0.5?'#2E4A32':'#36563A');}
  stones(40,1180,1000,16,41,'#4A4A54');
  // одинокое дерево, гнущееся
  ctx.save();ctx.translate(900,1140);P([[-24,0],[-10,-260],[30,-420],[46,-420],[16,-260],[24,0]]);Fo('#3A2A20',4);ctx.restore();
  // знак вершины
  rr(160,1000,18,180,4);Fo('#5A3E2A',3);P([[120,1000],[300,1000],[330,1040],[300,1080],[120,1080]]);Fo('#E8B020',4);ctx.font='900 30px Montserrat';ctx.fillStyle='#141018';ctx.textAlign='center';ctx.fillText('ВЕРШИНА 40 м',225,1052);});
 cloudBank(150,'#121A30',51,1.2,t);cloudBank(320,'#1A2440',52,0.9,t*1.3);const la=lightning(t,800,30,0.41);if(la){ctx.fillStyle=`rgba(200,215,255,${0.22*la})`;ctx.fillRect(0,0,W,H);}
 // огонёк на чердаке далеко внизу мигает
 const bl=Math.sin(t*6)>0;if(bl){glow(590,950,40,0.9,'255,240,180');ctx.fillStyle='#FFF2B0';circ(590,950,4);ctx.fill();}
 // крона дерева качается
 ctx.save();ctx.translate(930,720);const bw=Math.sin(t*3)*20;for(let i=0;i<12;i++){ell((rnd(i+500)-0.6)*200+bw,(rnd(i+501)-0.5)*150,50+rnd(i+502)*30,34+rnd(i+503)*20);Fo(['#1E3A28','#24462E','#2A5234'][i%3],3);}ctx.restore();
 // луч фонаря снизу по тропе
 if(beam>0){const y=lerp(1920,1400,beam);glow(540,y,260,0.55,'255,240,190');ctx.save();ctx.globalAlpha=0.25;ctx.fillStyle='#FFF2C0';P([[540,y],[300,y-500],[700,y-520]]);ctx.fill();ctx.restore();circ(540,y,10);ctx.fillStyle='#FFF6D0';ctx.fill();}
 windLines(t,8);rainFx(t,0.5,200,-22);}
// ===== пиктограммы правил серии 2 =====
function icRapids(){ctx.fillStyle='#4A8ADA';rr(-110,10,220,90,10);ctx.fill();for(let k=0;k<3;k++){S([[-90+k*20,30+k*22],[60+k*20,30+k*22]],5,'#fff');S([[50+k*20,20+k*22],[70+k*20,30+k*22],[50+k*20,40+k*22]],5,'#fff');}
 rr(-30,-90,40,130,16);F('#2E3E5A',5);rr(-44,30,60,24,10);F('#F4F2EE',4);ctx.font='900 26px Montserrat';ctx.fillStyle=IL;ctx.textAlign='center';ctx.fillText('15 см',60,-50);}
function icStick(){ctx.fillStyle='#8AC0E8';rr(-110,20,220,80,10);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=IL;rr(-110,20,220,80,10);ctx.stroke();for(let k=0;k<3;k++)S([[-80+k*60,50],[-50+k*60,50]],4,'rgba(255,255,255,0.7)');
 ctx.save();ctx.rotate(0.35);rr(-10,-110,20,200,6);F('#9A6A3A',4);ctx.restore();[[-40,70],[40,70]].forEach(([x,y])=>{ell(x,y,14,6);ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();});}
function manIc(x,y,s,c){ctx.save();ctx.translate(x,y);ctx.scale(s,s);circ(0,-70,16);F('#F2C88A',4);rr(-16,-52,32,50,10);F(c||'#C8302A',4);ctx.restore();}
function icWireNear(){S([[40,-90],[10,0],[-10,40]],5,IL);ctx.fillStyle='#4A8ADA';rr(-110,40,220,60,10);ctx.fill();for(let k=0;k<6;k++){const a=k/6*Math.PI*2;S([[-10,40],[-10+Math.cos(a)*30,40+Math.sin(a)*18]],4,'#F2D040');}manIc(-60,60,1,'#C8302A');}
function icWireAround(){S([[60,-90],[40,0],[30,40]],5,IL);ctx.fillStyle='#8AC0E8';rr(-110,40,220,60,10);ctx.fill();ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(30,40,90,Math.PI*0.95,Math.PI*1.9);ctx.lineWidth=5;ctx.strokeStyle='#3AB04A';ctx.stroke();ctx.setLineDash([]);manIc(-70,50,0.9,'#C8302A');ctx.font='900 24px Montserrat';ctx.fillStyle=IL;ctx.textAlign='center';ctx.fillText('20 шагов',-10,-60);}
