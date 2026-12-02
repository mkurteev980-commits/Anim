// ===== ОЖИВЛЕНИЕ ПЕРСОНАЖЕЙ: моргание + дыхание =====
const _heroBase=hero;
hero=function(x,y,Hh,o,t){o=Object.assign({},o);const ph=((t||0)+x*0.0037)%3.3;if(ph<0.12&&(o.lid===undefined||o.lid<0.8))o.lid=1;o.tilt=(o.tilt||0)+Math.sin((t||0)*2.2+x*0.01)*0.012;return _heroBase(x,y+Math.sin((t||0)*2.2+x*0.01)*3*Hh/1100,Hh,o,t);};
// ===== ЯРКИЕ ДЕТАЛИ =====
function sunRays(x,y,a){ctx.save();ctx.globalAlpha=a;for(let i=0;i<5;i++){P([[x-20+i*30,y],[x+40+i*30,y],[x+260+i*90,1500],[x+140+i*90,1500]]);ctx.fillStyle='rgba(255,236,160,0.18)';ctx.fill();}ctx.restore();}
function bunting(x1,x2,y,n){ctx.beginPath();ctx.moveTo(x1,y);ctx.quadraticCurveTo((x1+x2)/2,y+50,x2,y);ctx.lineWidth=3;ctx.strokeStyle='#5A4A3A';ctx.stroke();for(let i=0;i<n;i++){const k=(i+0.5)/n,xx=x1+(x2-x1)*k,yy=y+Math.sin(k*Math.PI)*42;P([[xx-18,yy],[xx+18,yy],[xx,yy+40]]);ctx.fillStyle=['#F23B6A','#F2C83A','#4AC8E8','#7AD46A','#B07AE8'][i%5];ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=OL;ctx.stroke();}}
function kidDrawing(x,y,a,k){ctx.save();ctx.translate(x,y);ctx.rotate(a);rr(-60,-70,120,140,3);F('#FFFDF4',3);rr(-10,-80,20,16,2);ctx.fillStyle='rgba(240,220,120,0.8)';ctx.fill();
 if(k===0){circ(-20,-30,18);ctx.fillStyle='#F2C83A';ctx.fill();S([[-50,40],[50,40]],4,'#3A9A4A');P([[10,40],[30,0],[50,40]]);ctx.fillStyle='#E84A4A';ctx.fill();}
 else if(k===1){circ(-20,0,14);circ(20,0,14);ctx.lineWidth=4;ctx.strokeStyle='#2B7BE4';ctx.stroke();S([[-20,14],[-20,50]],4,'#2B7BE4');S([[20,14],[20,50]],4,'#F23B6A');ctx.font='900 18px Montserrat';ctx.fillStyle='#F23B6A';ctx.textAlign='center';ctx.fillText('Я+МАМА',0,-36);}
 else{for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(0,40,60-i*10,Math.PI,0);ctx.lineWidth=8;ctx.strokeStyle=['#F23B3B','#F2A23A','#F2E23A','#4AD46A','#4A8AF2'][i];ctx.stroke();}}ctx.restore();}
function hatShelf(x,y){rr(x,y,260,16,4);F('#6A4A2A',3);[[x+40,'#C83A3A'],[x+120,'#F2C83A'],[x+200,'#4A7AC8']].forEach(([hx,c],i)=>{ell(hx,y-6,40,10);F(c,3);P([[hx-26,y-6],[hx-20,y-46],[hx+20,y-46],[hx+26,y-6]]);F(c,3);});}
function clockW(x,y,r,t){circ(x,y,r);F('#F4F2EE',5);const m=(t*0.5)%(Math.PI*2);S([[x,y],[x+Math.sin(m)*r*0.7,y-Math.cos(m)*r*0.7]],5);S([[x,y],[x+Math.sin(m/12)*r*0.45,y-Math.cos(m/12)*r*0.45]],6);circ(x,y,5);ctx.fillStyle=OL;ctx.fill();}
function dust(t,x,y,w,h){for(let i=0;i<14;i++){const px=x+((rnd(i+70)*w+t*12*(0.5+rnd(i)))%w),py=y+((rnd(i+71)*h-t*8)%h+h)%h;circ(px,py,2+rnd(i+2)*2);ctx.fillStyle='rgba(255,246,200,0.55)';ctx.fill();}}
function calendar(x,y,circled){rr(x,y,150,170,6);F('#FFFDF4',3);rr(x,y,150,40,6);ctx.fillStyle='#E84A4A';ctx.fill();ctx.font='900 20px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('НОЯБРЬ',x+75,y+28);ctx.font='700 15px Montserrat';ctx.fillStyle='#3A3A40';for(let i=0;i<30;i++){const cx=x+16+(i%7)*20,cy=y+60+Math.floor(i/7)*22;ctx.fillText(String(i+1),cx,cy);}if(circled){ctx.lineWidth=4;ctx.strokeStyle='#E84A4A';ctx.beginPath();ctx.ellipse(x+16+(26%7)*20,y+55+Math.floor(26/7)*22,14,12,0,0,Math.PI*2);ctx.stroke();}}
const _bgHall=bgHall;bgHall=function(){cached('hallP',()=>{_bgHall();
 // яркая дорожка, детские рисунки, полка со шляпами, часы, семейное фото, миска кота
 rr(380,1500,700,90,30);ctx.fillStyle='#E8505A';ctx.fill();for(let i=0;i<7;i++){rr(400+i*96,1510,60,70,10);ctx.fillStyle=['#F2C83A','#4AC8E8','#7AD46A'][i%3];ctx.fill();}
 kidDrawing(600,1060,-0.08,0);kidDrawing(730,1080,0.1,2);hatShelf(430,240);bunting(380,780,260,7);
 frame(820,760,180,120,'#F2D8B0');[[860,'#E8C87A'],[900,'#1A1416'],[940,'#9A5A2A'],[975,'#8A5A3A']].forEach(([hx,c],i)=>{circ(hx,810+(i===3?12:0),i===3?9:14);ctx.fillStyle=c;ctx.fill();});
 ell(1000,1560,40,14);F('#4AC8E8',3);});}
const _bgLiving=bgLiving;bgLiving=function(){cached('livingP',()=>{_bgLiving();
 sunRays(400,200,1);bunting(60,320,160,6);
 // вигвам с гирляндой и плед
 P([[760,1440],[880,1080],[1000,1440]]);F('#F2D8B0',5);P([[840,1440],[880,1250],[920,1440]]);ctx.fillStyle='#3A2A20';ctx.fill();for(let i=0;i<6;i++){circ(800+i*30,1150+i*50,8);ctx.fillStyle=['#F2C83A','#F23B6A','#4AC8E8'][i%3];ctx.fill();}
 // яркие подушки, плед на диване, картина-радуга
 rr(180,1160,240,60,14);ctx.fillStyle='#7AD46A';ctx.fill();kidDrawing(450,700,0.05,2);
 // подвесная лампа
 S([[540,0],[540,90]],4,'#3A3A40');P([[490,90],[590,90],[620,150],[460,150]]);F('#4AC8E8',4);});}
const _bgKitchen2=bgKitchen2;bgKitchen2=function(){cached('kitchenP',()=>{_bgKitchen2();
 // ваза с фруктами, кружки на крючках, грифельная доска, КАЛЕНДАРЬ с обведённой датой
 ell(540,1490,120,30);F('#4AC8E8',4);[[490,'#F23B3B'],[540,'#F2C83A'],[590,'#7AD46A'],[515,'#F2A23A'],[565,'#B07AE8']].forEach(([x,c],i)=>{circ(x,1460-(i>2?30:0),26);F(c,3);});
 S([[560,760],[800,760]],4,'#5A3A2A');[[590,'#F23B6A'],[650,'#4AC8E8'],[710,'#F2C83A'],[770,'#7AD46A']].forEach(([x,c])=>{rr(x-18,770,36,40,8);F(c,3);});
 rr(860,1020,180,140,6);F('#2A3A30',5);ctx.font='800 22px Montserrat';ctx.fillStyle='#F4F2EE';ctx.textAlign='center';ctx.fillText('СОНЯ',950,1070);ctx.fillText('♥ БЛИНЫ',950,1110);
 calendar(640,820,true);});}
const _bgSonyaRoom=bgSonyaRoom;bgSonyaRoom=function(){cached('sroomP',()=>{_bgSonyaRoom();
 // радуга-мурал, балдахин, кукольный домик, единорог
 for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(400,1080,330-i*28,Math.PI,0);ctx.lineWidth=26;ctx.strokeStyle=['rgba(242,59,59,0.35)','rgba(242,162,58,0.35)','rgba(242,226,58,0.35)','rgba(74,212,106,0.35)','rgba(74,138,242,0.35)'][i];ctx.stroke();}
 P([[60,880],[400,700],[760,980],[700,990],[400,760],[120,890]]);ctx.fillStyle='rgba(242,138,180,0.45)';ctx.fill();
 rr(820,1400,200,180,6);F('#F28AB4',4);P([[800,1400],[920,1300],[1040,1400]]);F('#B07AE8',4);rr(860,1450,40,50,3);ctx.fillStyle='#F2E8A0';ctx.fill();rr(940,1450,40,50,3);ctx.fill();
 ell(300,1720,80,50);F('#F4F2EE',4);circ(370,1660,40);F('#F4F2EE',4);P([[380,1620],[400,1560],[396,1626]]);F('#F2C83A',3);});}
const _bgVeraRoom=bgVeraRoom;bgVeraRoom=function(){cached('vroomP',()=>{_bgVeraRoom();
 // открытый чемодан с детскими вещами, карта с маршрутом
 rr(60,1480,420,220,16);F('#3A6A9A',6);rr(80,1500,380,180,10);ctx.fillStyle='#2A4A6A';ctx.fill();[[120,'#F28AB4'],[200,'#F2C83A'],[280,'#F4F2EE'],[360,'#7AD46A']].forEach(([x,c])=>{rr(x,1520,70,140,10);F(c,3);});circ(400,1560,30);F('#C8903A',3);
 rr(360,560,220,160,4);F('#E8E0C8',4);S([[380,700],[440,640],[500,660],[560,580]],5,'#E84A4A');circ(560,580,10);ctx.fillStyle='#E84A4A';ctx.fill();ctx.font='800 18px Montserrat';ctx.fillStyle='#3A3A40';ctx.textAlign='center';ctx.fillText('КАРТА',470,600);});}
const _bgTimRoom=bgTimRoom;bgTimRoom=function(){cached('troomP',()=>{_bgTimRoom();
 // LED-лента, гитара, скейт, игровое кресло, куча одежды
 const lg=ctx.createLinearGradient(0,150,0,260);lg.addColorStop(0,'rgba(176,122,232,0.7)');lg.addColorStop(1,'rgba(176,122,232,0)');ctx.fillStyle=lg;ctx.fillRect(0,150,W,110);S([[0,150],[W,150]],6,'#D8A0FF');
 ell(560,1250,40,90);F('#C86A3A',4);rr(548,1000,24,170,4);F('#5A3A2A',3);circ(560,1250,14);ctx.fillStyle=OL;ctx.fill();
 rr(700,1720,300,40,20);F('#F23B6A',4);circ(740,1770,14);F('#F2C83A',3);circ(960,1770,14);F('#F2C83A',3);
 rr(300,1100,160,260,40);F('#2A2A30',5);rr(320,1120,120,200,30);ctx.fillStyle='#F23B3B';ctx.fill();
 ell(180,1560,140,40);ctx.fillStyle='#4A7AC8';ctx.fill();ell(220,1540,80,26);ctx.fillStyle='#7AD46A';ctx.fill();});}
if(typeof bgStair!=='undefined'){const _bgStair=bgStair;bgStair=function(){cached('stairP',()=>{_bgStair();
 // детские рисунки мелом, пожарный ящик, велосипед, КОЛЯСКА (старая) у двери Гали
 ctx.font='800 30px Montserrat';ctx.fillStyle='rgba(255,255,255,0.7)';ctx.textAlign='left';ctx.fillText('ДАША+ЛЁША',60,1350);
 for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(260,1360,50-i*10,Math.PI,0);ctx.lineWidth=6;ctx.strokeStyle=['#F23B3B','#F2E23A','#4AD46A','#4A8AF2'][i];ctx.stroke();}
 rr(960,900,100,140,6);F('#E84A4A',5);ctx.font='900 20px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('01',1010,980);
 circ(980,1360,50);ctx.lineWidth=8;ctx.strokeStyle='#2A2A30';ctx.stroke();P([[930,1300],[1050,1300],[1040,1200],[940,1220]]);F('#B07AE8',5);P([[940,1220],[1040,1200],[1060,1150],[960,1150]]);ctx.fillStyle='#8A5AB8';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();S([[1050,1240],[1080,1160]],6,'#2A2A30');});};}
