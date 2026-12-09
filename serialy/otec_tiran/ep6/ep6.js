// ===== ОТЕЦ-ТИРАН · СЕРИЯ 6 «НЕ ВЕРЬ БАБУШКЕ» =====
// подключается поверх HTML серии 4 v2 + ep5.js (библиотека: cab, driver, passenger, bgDacha, momPhone…)
function title6(t){if(t>2.4)return;const k=easeOut(clamp((t-0.1)/0.3,0,1))*clamp((2.4-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 120px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('ОТЕЦ-ТИРАН',540,330);ctx.fillStyle='#fff';ctx.fillText('ОТЕЦ-ТИРАН',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 6',540,436);ctx.restore();}
// стекло машины поверх кадра (вид изнутри наружу)
function glassFrame(r){ctx.save();ctx.fillStyle='rgba(190,214,242,0.12)';ctx.fillRect(0,0,W,H);for(let i=0;i<3;i++){P([[120+i*320,0],[260+i*320,0],[-40+i*320,H],[-180+i*320,H]]);ctx.fillStyle='rgba(255,255,255,0.07)';ctx.fill();}
 ctx.lineWidth=r||40;ctx.strokeStyle='#1A161E';rr(10,10,W-20,H-20,60);ctx.stroke();ctx.restore();}
function drops(t){for(let i=0;i<22;i++){const x=rnd(i+300)*W,y=(rnd(i+301)*H+t*(i%3?4:30))%H;ell(x,y,6,9);ctx.fillStyle='rgba(255,255,255,0.32)';ctx.fill();}}
// ---------- 1. «Дай телефон» — папа тянет руку ----------
function G1(t,lt){ctx.save();const k=ease(clamp(lt/1.6,0,1));cam(lerp(1.1,1.25,k),540,1000);
 ctx.save();P([[0,0],[1080,0],[1080,900],[0,900]]);ctx.clip();blurBg('dacha',()=>bgDacha());ctx.restore();
 ctx.fillStyle='#2C2832';ctx.fillRect(0,0,W,200);ctx.fillRect(0,880,W,H);rr(-20,190,1120,720,40);ctx.lineWidth=24;ctx.strokeStyle='#1A161E';ctx.stroke();
 dad(540,2150,1500,{pose:'reach',reach:0.6+0.4*k,look:[0,6],lid:0.2,angry:1,squint:true},t);seatBack(540,2150,1.25);
 ctx.save();ctx.translate(500,1250);ctx.scale(3.2,3.2);palm(0,0,0.3,-1,DSK);ctx.restore();
 ctx.restore();vig(0.55);title6(t);tag(0.6,t,'08:36',540,150,'#F2C14E');}
// ---------- 2. ты прячешь телефон: «Он сел» ----------
function G2(t,lt){passenger(t,{look:[-14,0],lid:0.05,mouth:lipS('G',t)>0.1?'o':'sad',sp:0,arms:{l:{e:[-170,430],w:[-120,560],h:'fist'},r:{e:[170,430],w:[120,560],h:'fist'}}},lerp(2.5,2.8,ease(lt/3)),1000,0.6);
 // экран телефона светится из-за спины
 glow(820,1420,220,'150,200,255',0.35*(0.7+0.3*Math.sin(t*5)));sweat(700,780,t,1.3);vig(0.5);}
// ---------- 3. папа: «Не ври мне» ----------
function G3(t,lt){ctx.save();cam(lerp(2.3,2.6,ease(lt/2)),470,840);driver(t,{look:[-14,2],turn:-0.5,lid:0.32,angry:1,squint:true,mouthOpen:lipS('D',t)},430,2150,1500,0);ctx.restore();vig(0.6);pulse2(t,0.35);}
// ---------- 4. тянется через сиденье ----------
function G4(t,lt){ctx.save();const k=ease(clamp(lt/2.4,0,1));cam(lerp(1.0,1.35,k),540,1100);
 cab(t,0,true);seatBack(540,1660,1.0);
 girl(lerp(560,620,k),1860,1000,{pose:'clasp',look:[-16,0],lid:0,mouth:'o',shake:0.8},t);
 // огромная рука папы сбоку
 ctx.save();ctx.translate(lerp(-500,170,k),lerp(1100,1180,k));ctx.rotate(-0.2);rr(-700,-80,720,170,70);F(DSH,9);ctx.scale(3.6,3.6);palm(0,0,0,1,DSK);ctx.restore();
 if(lt>0.3&&lt<1.4)motionArcs(260,1150,1,0,1.4,0.7);
 ctx.restore();vig(0.55);pulse2(t,0.3);}
// ---------- 5. стук в стекло: бабушкин кулак ----------
function G5(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/1.3)),540,960);
 blurBg('dacha',()=>bgDacha());ctx.fillStyle='rgba(20,18,26,0.15)';ctx.fillRect(0,0,W,H);
 const kn=[0.0,0.32];let d=0;kn.forEach(k=>{const x=lt-k;if(x>0&&x<0.25)d=Math.max(d,1-x/0.25);});
 ctx.save();ctx.translate(720,820-d*20);ctx.scale(1+d*0.08,1+d*0.08);rr(60,40,420,180,70);F(BABA.top,9);ctx.scale(3.4,3.4);fist(0,0,Math.PI*0.9,1,BABA.skin);ctx.restore();
 if(d>0.4){ctx.strokeStyle=`rgba(255,255,255,${d})`;ctx.lineWidth=6;for(let i=0;i<6;i++){const a=i*1.05;S([[640+Math.cos(a)*60,800+Math.sin(a)*60],[640+Math.cos(a)*140,800+Math.sin(a)*140]],6,`rgba(255,255,255,${d*0.8})`);}}
 drops(t);glassFrame();ctx.restore();vig(0.4);}
// ---------- 6. бабушка у окна: «Выйди…» ----------
function G6(t,lt){ctx.save();cam(lerp(1.0,1.07,ease(lt/3.6)),540,960);
 blurBg('dacha',()=>bgDacha());ctx.fillStyle='rgba(20,18,26,0.1)';ctx.fillRect(0,0,W,H);
 hero(560,2100,1500,Object.assign({},BABA,{look:[-8,6],brow:'flat',mouth:'flat',mouthOpen:lipS('B',t),tilt:-0.05}),t);
 drops(t);glassFrame();
 // папа на переднем плане слева — плечо и затылок
 ctx.save();ctx.translate(-60,1500);ell(160,240,300,360);F(DSH,9);circ(150,-20,190);F('#2E2622',9);ctx.restore();
 ctx.restore();vig(0.45);}
// ---------- 7. папа выходит, ХЛОП ----------
function G7(t,lt){ctx.save();cam(lerp(1.0,1.05,ease(lt/2.4)),540,1150);bgDacha();smoke(t);
 hero(520,1560,520,Object.assign({},BABA,{look:[10,0],mouth:'flat'}),t);
 const k=ease(clamp(lt/1.3,0,1));dad(lerp(900,660,k),lerp(1720,1600,k),lerp(700,620,k),{pose:'down',walk:k<1?t*7:undefined,look:[-10,2],lid:0.25,angry:0.8,turn:-0.4},t);
 car(820,1780,1.15,0,t);
 ctx.restore();leaves(t);vig(0.35);if(lt>1.35&&lt<1.5){ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(0,0,W,H);}}
// ---------- 8. экран блокировки: новое сообщение ----------
function G8(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.08,ease(lt/2.6)),540,960);
 rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);const sg=ctx.createLinearGradient(0,330,0,1490);sg.addColorStop(0,'#3A2E6A');sg.addColorStop(1,'#1A1A3A');ctx.fillStyle=sg;ctx.fill();
 ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='800 130px Montserrat, Inter, sans-serif';ctx.fillText('08:37',540,560);ctx.font='600 34px Montserrat';ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fillText('среда, 10 октября',540,620);
 const k=backOut(clamp((lt-0.9)/0.45,0,1));if(lt>0.9){ctx.save();ctx.translate(540,lerp(560,800,k));ctx.globalAlpha=clamp(k,0,1);
 rr(-250,-90,500,180,34);ctx.fillStyle='rgba(250,248,255,0.96)';ctx.fill();circ(-180,0,46);F('#8A8A94',4);ctx.font='900 44px Montserrat';ctx.fillStyle='#fff';ctx.fillText('?',-180,15);
 ctx.textAlign='left';ctx.font='800 30px Montserrat';ctx.fillStyle='#141414';ctx.fillText('+7 9•• •••-••-17',-120,-16);ctx.font='600 28px Montserrat';ctx.fillStyle='#5A5A66';ctx.fillText('Новое сообщение',-120,28);
 circ(225,-68,24);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='800 28px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('2',225,-58);ctx.restore();}
 glint(274,330,532,1160,t);[[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F(SKIN,6);});rr(800,1100,80,200,36);F(SKIN,6);
 ctx.restore();glow(540,800,700,'120,140,255',0.12);vig(0.5);}
// ---------- 9. чат: «Синяя калитка через дорогу…» ----------
function chat6(lt,msgs,old){rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);ctx.fillStyle='#F4F2F6';ctx.fill();
 rr(274,330,532,150,46);ctx.fillStyle='#5A5A66';ctx.fill();ctx.fillRect(274,420,532,60);circ(360,410,40);F('#8A8A94',4);ctx.font='900 40px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('?',360,424);
 ctx.textAlign='left';ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillText('+7 9•• •••-••-17',412,404);ctx.font='600 24px Montserrat';ctx.fillStyle='rgba(255,255,255,0.75)';ctx.fillText('в сети',412,440);
 let y=520;old.forEach(m=>{ctx.font='700 34px Montserrat, Inter, sans-serif';const w=ctx.measureText(m).width+50;rr(300,y,w,70,26);ctx.fillStyle='#E4E6EC';ctx.fill();ctx.fillStyle='#8A8A94';ctx.textAlign='left';ctx.fillText(m,325,y+47);y+=90;});
 y+=20;msgs.forEach(([m,a,red],i)=>{if(lt<a)return;if(lt<a+0.45){rr(300,y,140,80,30);ctx.fillStyle='#E4E6EC';ctx.fill();for(let j=0;j<3;j++){circ(340+j*30,y+40,9);ctx.fillStyle=`rgba(90,90,102,${0.4+0.6*Math.abs(Math.sin(lt*8+j))})`;ctx.fill();}y+=110;return;}
  const k=backOut(clamp((lt-a-0.45)/0.3,0,1));ctx.save();ctx.translate(300,y);ctx.scale(clamp(k,0.01,1.2),clamp(k,0.01,1.2));ctx.font='800 42px Montserrat, Inter, sans-serif';const w=ctx.measureText(m).width+60;rr(0,0,w,90,30);ctx.fillStyle=red?'#FFD9D6':'#E4E6EC';ctx.fill();ctx.fillStyle=red?'#C8201A':'#141414';ctx.textAlign='left';ctx.fillText(m,30,60);ctx.restore();y+=110;});}
function G9(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lt<2.8?lerp(1.0,1.1,ease(lt/2.8)):lerp(1.1,1.45,ease(clamp((lt-2.8)/0.6,0,1))),540,lt<2.8?900:820);
 chat6(lt,[['Синяя калитка',0.1],['через дорогу.',0.9],['Выходи. Быстро.',1.9,true]],['Не говори ему.','Я рядом.','Мама.']);
 glint(274,330,532,1160,t);[[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F(SKIN,6);});rr(800,1100,80,200,36);F(SKIN,6);
 ctx.restore();vig(0.5);if(lt>2.6)pulse2(t,0.3);}
// ---------- улица через дорогу: синяя калитка, мамин шарф ----------
function bgAcross(){cached('across',()=>{
 const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#9FB4D2');g.addColorStop(1,'#E9D2B0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<5;i++){ell(rnd(i+70)*W,140+rnd(i+71)*200,170,40);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
 [[90,620,'#D8642A'],[980,600,'#E8902A'],[300,560,'#B8C24A'],[760,580,'#F2B23A']].forEach(([x,y,c])=>{rr(x-16,y,32,700,6);F('#6A4A30',4);circ(x,y,160);F(c,6);circ(x-90,y+60,95);F(shade(c,0.88),5);circ(x+100,y+70,100);F(shade(c,1.06),5);});
 // дом соседей
 rr(330,640,420,420,6);F('#E8D8B0',7);P([[300,650],[540,470],[780,650]]);F('#A8503A',7);rr(470,760,140,140,6);F('#F4F2EE',5);rr(484,774,112,112,3);ctx.fillStyle='#3A4A6A';ctx.fill();S([[540,774],[540,886]],6,'#F4F2EE');
 // зелёный забор из досок
 for(let x=-10;x<W;x+=46){if(x>380&&x<700)continue;rr(x,1000,42,420,4);F('#5A8A5A',4);P([[x,1000],[x+21,970],[x+42,1000]]);F('#5A8A5A',4);}
 S([[0,1080],[W,1080]],10,'#3E6A3E');S([[0,1340],[W,1340]],10,'#3E6A3E');
 // синяя калитка
 rr(400,960,280,480,8);F('#2E6AC8',8);for(let x=420;x<670;x+=52){rr(x,980,40,440,4);F('#3A7AD8',4);}S([[400,1080],[680,1080]],12,'#1E4A98');S([[400,1320],[680,1320]],12,'#1E4A98');S([[400,1420],[680,980]],10,'#1E4A98');
 circ(650,1200,14);F('#C9A24A',4);rr(390,940,20,520,4);F('#6A6A72',4);rr(670,940,20,520,4);F('#6A6A72',4);
 // тротуар и дорога
 ctx.fillStyle='#A8A49A';ctx.fillRect(0,1420,W,90);ctx.fillStyle='#4A4E58';ctx.fillRect(0,1510,W,420);for(let x=0;x<W;x+=220){rr(x+40,1700,120,14,4);ctx.fillStyle='#E8E4DA';ctx.fill();}
 for(let i=0;i<20;i++){circ(rnd(i+80)*W,1410+rnd(i+81)*20,10);F(['#E8902A','#D8642A','#F2B23A'][i%3],2);}});}
function scarf(t,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const w=Math.sin(t*3)*12;
 P([[-30,0],[30,0],[46+w,170],[20+w*1.4,300],[-20+w*1.4,300],[-10+w,160]]);F('#F2C83A',6);
 P([[20,0],[80,0],[110+w,120],[100+w*1.5,230],[60+w*1.5,230],[50+w,110]]);F('#E8B82A',6);
 for(let i=0;i<9;i++){circ(-10+(i%3)*28+w*(i/9),40+Math.floor(i/3)*80,9);ctx.fillStyle='#E8302A';ctx.fill();}
 for(let i=0;i<4;i++)S([[-18+w*1.4+i*12,300],[-18+w*1.4+i*12,330]],5,'#E8B82A');
 rr(-50,-20,150,36,14);F('#F2C83A',5);ctx.restore();}
function G10(t,lt){ctx.save();const z=lt<2.2?lerp(1.0,1.08,ease(lt/2.2)):lerp(1.6,1.75,ease((lt-2.2)/2));cam(z,540,lt<2.2?1100:1080);bgAcross();
 scarf(t,560,980,1.2);if(lt>2.2)glow(560,1120,260,'255,220,120',0.25);
 // машина проезжает в начале
 if(lt<1.2){const cx=lerp(-500,1600,lt/1.2);car(cx,1820,1.0,0,t);}
 ctx.restore();leaves(t);drops(t);glassFrame();vig(0.35);if(lt>2.2)tag(26.6,t,'МАМИН ШАРФ',540,300,'#F2C14E');}
// ---------- 11. дёргаешь ручку ----------
function G11(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/2.8)),540,1000);
 ctx.save();P([[0,0],[1080,0],[1080,780],[0,860]]);ctx.clip();blurBg('across',()=>bgAcross());ctx.restore();
 P([[-40,780],[1120,700],[1120,1960],[-40,1960]]);F('#3A3442',8);for(let i=0;i<9;i++)S([[0,920+i*110],[1080,860+i*110]],3,'rgba(0,0,0,0.18)');
 rr(160,1060,700,130,50);F('#2C2832',6);
 const pulls=[0.15,0.75,1.5];let d=0;pulls.forEach(p=>{const x=lt-p;if(x>0&&x<0.35)d=Math.max(d,Math.sin(x/0.35*Math.PI));});
 ctx.save();ctx.translate(500,1120);ctx.rotate(-d*0.12);rr(-160,-36,320,72,30);F('#8A8A94',6);S([[-130,-10],[130,-10]],5,'rgba(255,255,255,0.5)');ctx.restore();
 ctx.save();ctx.translate(430+d*-50,1150);ctx.rotate(-0.1);rr(-760,-60,660,150,60);F(SLEEVE,8);ctx.scale(2.6,2.6);fist(0,0,0,1,SKIN);ctx.restore();
 if(d>0.5)motionArcs(260,1120,-1,0,1.2,d);
 rr(720,840,170,50,18);F('#1A161E',6);rr(740,850,130,30,10);ctx.fillStyle='#E8302A';ctx.fill();glow(805,865,140,'240,60,50',0.45);
 ctx.restore();vig(0.5);pulse2(t,0.3);}
// ---------- 12. детский замок (утром, вспышка памяти) ----------
function G12(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/3.2)),540,960);
 ctx.fillStyle='#2A2630';ctx.fillRect(0,0,W,H);
 // торец двери
 rr(300,-40,480,2000,30);F('#3E3846',10);for(let y=80;y<H;y+=160)S([[320,y],[760,y]],4,'rgba(0,0,0,0.2)');
 rr(380,780,320,420,30);F('#C9CCD4',8);S([[400,800],[680,800]],6,'rgba(255,255,255,0.6)');
 // пиктограмма «ребёнок + замок»
 circ(470,880,26);F('#3A3A44',4);rr(445,910,50,70,16);F('#3A3A44',4);rr(560,880,80,70,10);F('#3A3A44',4);ctx.beginPath();ctx.arc(600,880,26,Math.PI,0);ctx.lineWidth=10;ctx.strokeStyle='#3A3A44';ctx.stroke();
 // рычажок: щёлк вниз
 const k=ease(clamp((lt-0.6)/0.15,0,1));rr(500,lerp(1010,1090,k),80,70,14);F(k>0.9?'#E8302A':'#5A5A66',6);S([[460,1010],[460,1160]],6,'#5A5A66');
 if(k>0.9)glow(540,1110,200,'240,60,50',0.4);
 // папин палец
 ctx.save();ctx.translate(lerp(900,640,ease(clamp(lt/0.6,0,1))),lerp(1300,1060+k*60,ease(clamp(lt/0.6,0,1))));ctx.rotate(-0.6);rr(0,-60,700,150,60);F(DSH,8);ctx.scale(2.4,2.4);palm(0,0,Math.PI*0.95,1,DSK);ctx.restore();
 ctx.restore();
 // флешбек: тёплый тон + тег
 ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(255,220,170,0.6)';ctx.fillRect(0,0,W,H);ctx.restore();
 tag(31.6,t,'УТРОМ · 07:55',540,150,'#F2C14E');vig(0.6);}
// ---------- 13. за стеклом: бабушка шепчет папе ----------
function G13(t,lt){ctx.save();cam(lerp(1.15,1.4,ease(lt/4.2)),560,1250);bgDacha();smoke(t);
 dad(640,1600,620,{pose:'down',look:[-10,4],lid:0.25,angry:0.3,turn:-0.5,lean:-0.04},t);
 hero(500,1570,520,Object.assign({},BABA,{look:[12,-2],lean:0.12,mouthOpen:Math.max(0,Math.sin(t*14))*0.35,tilt:0.08}),t);
 ctx.restore();leaves(t);drops(t);glassFrame();vig(0.4);}
// ---------- 14. губы бабушки крупно ----------
function G14(t,lt){ctx.save();cam(lerp(2.8,3.1,ease(lt/3.2)),540,1000);
 ctx.fillStyle='#9A6A42';ctx.fillRect(0,0,W,H);blurBg('dacha',()=>bgDacha());
 hero(540,1950,1000,Object.assign({},BABA,{look:[14,4],brow:'sad',lid:0.4,mouthOpen:lipS('B',t),tilt:0.1}),t);
 ctx.restore();drops(t);glassFrame(60);
 ctx.save();ctx.globalAlpha=0.35;ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.restore();vig(0.55);pulse2(t,0.35);}
// ---------- 15. ты — шок ----------
function G15(t,lt){passenger(t,{look:[14,-4],lid:0.0,mouth:'o',sp:0},lerp(2.8,3.3,ease(lt/1.6)),1000,1);sweat(720,800,t,1.6);vig(0.55);pulse2(t,0.4);}
// ---------- 16. телефон вибрирует ----------
function G16(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2)),540,1100);
 ctx.fillStyle=SLEEVE;ctx.fillRect(0,0,W,H);for(let i=0;i<10;i++)S([[0,200+i*180],[W,240+i*180]],4,'rgba(0,0,0,0.12)');
 const v=((lt%0.9)<0.5)?Math.sin(t*80)*9:0;glow(540+v,1000,560,'150,200,255',0.55);
 ctx.save();ctx.translate(540+v,1000);ctx.rotate(-0.08);rr(-150,-260,300,560,40);F('#141418',8);rr(-128,-238,256,516,26);const sg=ctx.createLinearGradient(0,-238,0,280);sg.addColorStop(0,'#9AC8FF');sg.addColorStop(1,'#4A6AC8');ctx.fillStyle=sg;ctx.fill();
 ctx.font='800 64px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('08:39',0,-130);rr(-110,-80,220,70,18);ctx.fillStyle='rgba(255,255,255,0.9)';ctx.fill();ctx.font='800 24px Montserrat';ctx.fillStyle='#141414';ctx.fillText('+7 9•• … -17',0,-36);ctx.restore();
 if(v!==0)[1,-1].forEach(s=>{for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(540,1050,300+i*40,s>0?-0.4:Math.PI-0.4,s>0?0.4:Math.PI+0.4);ctx.lineWidth=8-i*2;ctx.strokeStyle='rgba(180,215,255,0.8)';ctx.stroke();}});
 ctx.restore();vig(0.5);}
// ---------- 17. «Не верь бабушке» ----------
function G17(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.25,1.6,ease(clamp(lt/1.8,0,1))),540,900);
 chat6(lt+10,[['Синяя калитка',0],['через дорогу.',0],['Выходи. Быстро.',0,true]],['Не говори ему.','Я рядом.','Мама.']);
 // новое сообщение поверх
 const k=backOut(clamp((lt-0.15)/0.35,0,1));if(k>0){ctx.save();ctx.translate(300,1160);ctx.scale(k,k);ctx.font='900 46px Montserrat, Inter, sans-serif';const w=ctx.measureText('Не верь бабушке.').width+60;rr(0,0,w,100,30);ctx.fillStyle='#E8302A';ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('Не верь бабушке.',30,66);ctx.restore();}
 glint(274,330,532,1160,t);ctx.restore();vig(0.55);pulse2(t,0.45);}
// ---------- 18. бабушка поворачивается и смотрит на тебя ----------
function G18(t,lt){ctx.save();const turn=ease(clamp((lt-0.3)/0.8,0,1));{const q=ease(clamp(lt/3.4,0,1));cam(lerp(1.3,3.3,q),lerp(560,500,q),lerp(1240,1110,q));};bgDacha();smoke(t);
 dad(660,1600,620,{pose:'down',look:[-10,4],lid:0.25,angry:0.3,turn:-0.5},t);
 hero(500,1570,520,Object.assign({},BABA,{look:[lerp(12,0,turn),lerp(-2,2,turn)],lid:lerp(0.3,0.0,turn),brow:'flat',mouth:turn>0.9&&lt>2.2?'smile':'flat',mouthOpen:0}),t);
 ctx.restore();drops(t);glassFrame();
 ctx.fillStyle=`rgba(60,0,10,${0.3*ease(clamp((lt-2.0)/1.2,0,1))})`;ctx.fillRect(0,0,W,H);vig(0.6);pulse2(t,0.55);}
// ---------- финал ----------
function G19(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 7 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ОТЕЦ-ТИРАН · СЕРИЯ 6',540,1220);ctx.restore();}

const S6=[[0,G1],[2.3,G2],[5.2,G3],[7.1,G4],[9.9,G5],[11.2,G6],[14.9,G7],[17.3,G8],[20.2,G9],[24.1,G10],[28.5,G11],[31.4,G12],[34.7,G13],[38.9,G14],[41.9,G15],[43.6,G16],[45.6,G17],[47.5,G18],[51.2,G19]];
const S6Y=[1640,1600,1600,1680,1640,1700,1640,1700,1700,1640,1640,1640,1640,1600,1560,1640,1700,1700,1600];
render=function(t){CT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 let i=0;for(let k=0;k<S6.length;k++)if(t>=S6[k][0])i=k;const lt=t-S6[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=punchK(lt);ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}S6[i][1](t,lt);ctx.restore();
 grade();sfxWords(t);if(lt<0.07&&i>0){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=S6Y[i];drawSubs(t);};
