// ===== НОВЕНЬКИЙ · СЕРИЯ 1 — продолжение (10–49 с) =====
// --- фоны: осенний лес / старый лагерь
function bgForest(t){cache2('forest',()=>{
 const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#AEB8BE');g.addColorStop(1,'#D8D2C2');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // дальние ели
 for(let i=0;i<14;i++){const x=i*84-20,hh=380+rnd(i+3)*220,y=1180;ctx.fillStyle='#7A8A80';P([[x,y],[x+60,y-hh],[x+120,y]]);ctx.fill();}
 ctx.fillStyle='rgba(216,210,194,0.45)';ctx.fillRect(0,700,W,520);
 // берёзы средний план
 [[90,'#F2EEE6'],[300,'#F2EEE6'],[820,'#F2EEE6'],[1010,'#F2EEE6']].forEach(([x,c],i)=>{rr(x-22,200,44,1100,10);F(c,6);for(let k=0;k<9;k++){rr(x-18+(k%2)*8,300+k*110,22,10,4);ctx.fillStyle='#2A2420';ctx.fill();}
  for(let k=0;k<5;k++)for(let j=0;j<5;j++){ell(x+(k%2?70:-70)+Math.cos(j*1.3)*40,300+k*130+Math.sin(j*2.1)*26,30,15,j);F(['#E8B030','#D87A2A','#F0C850'][(i+k+j)%3],3.5);}});
 // земля с листвой
 ctx.fillStyle='#8A6A3A';ctx.fillRect(0,1300,W,620);for(let i=0;i<260;i++){ell(rnd(i+70)*W,1300+rnd(i+71)*620,14,7,rnd(i)*3);ctx.fillStyle=['#D87A2A','#E8B030','#B8533A','#6A4A2A'][i%4];ctx.fill();}
 S([[0,1300],[W,1300]],8,'rgba(40,25,10,0.4)');
 paper();});}
function camGate(t,open){// ворота лагеря
 rr(140,560,60,880,6);F('#5A6A5A',6);rr(880,560,60,880,6);F('#5A6A5A',6);
 rr(120,500,840,110,10);F('#3E6B55',7);ctx.font='900 50px Montserrat';ctx.fillStyle='#F2E6C8';ctx.textAlign='center';ctx.fillText('ЛАГЕРЬ «ЗВЁЗДОЧКА»',540,574);
 for(let k=0;k<5;k++){circ(200+k*170,640,10);ctx.fillStyle='rgba(140,70,30,0.5)';ctx.fill();}
 [[-1,200],[1,880]].forEach(([s,x])=>{ctx.save();ctx.translate(x,700);ctx.scale(Math.cos(open*1.1)*1,1);const w=-s*340;for(let k=0;k<7;k++)S([[w*(k/6),0],[w*(k/6),720]],10,'#4A5A4A');S([[0,40],[w,40]],12,'#4A5A4A');S([[0,680],[w,680]],12,'#4A5A4A');S([[0,40],[w,680]],8,'#4A5A4A');ctx.restore();});
 // ржавчина
 for(let k=0;k<12;k++){circ(rnd(k+90)*900+90,700+rnd(k+91)*700,8+rnd(k)*10);ctx.fillStyle='rgba(150,70,30,0.35)';ctx.fill();}}
function ruins(){// обгоревший домик
 ctx.save();ctx.translate(540,1320);
 P([[-360,0],[-340,-260],[-200,-200],[-150,-380],[-60,-220],[40,-300],[120,-180],[230,-320],[300,-140],[360,0]]);F('#2A2220',7);
 for(let k=0;k<9;k++){ctx.save();ctx.translate(-300+k*75,-30-rnd(k)*60);ctx.rotate((rnd(k+5)-0.5)*0.8);rr(-90,-16,180,32,10);F('#1E1814',5);for(let j=0;j<3;j++){circ(-50+j*40,0,5);ctx.fillStyle='#4A3A30';ctx.fill();}ctx.restore();}
 rr(-120,-420,70,300,6);F('#3A3230',6);[[-300,-300],[280,-260],[60,-200]].forEach(([x,h])=>{rr(x-18,h,36,-h,6);F('#1E1814',6);});S([[-300,-300],[60,-200]],22,'#1E1814');
 ctx.restore();
 for(let i=0;i<30;i++){ell(200+rnd(i+20)*680,1300+rnd(i+21)*120,30,10);ctx.fillStyle='rgba(30,25,20,0.5)';ctx.fill();}}
function bgCampNight(t){cache2('campn',()=>{ctx.fillStyle='#14121E';ctx.fillRect(0,0,W,H);for(let i=0;i<60;i++){circ(rnd(i+3)*W,rnd(i+4)*900,2);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
 for(let i=0;i<14;i++){const x=i*84-20,hh=500+rnd(i+3)*260;ctx.fillStyle='#0E0C14';P([[x,1300],[x+60,1300-hh],[x+120,1300]]);ctx.fill();}
 ctx.fillStyle='#1A1410';ctx.fillRect(0,1300,W,620);});}

// --- 7. журнал: учительница вписывает фамилию
function J1(t,lt){ctx.save();cam(lerp(1.3,1.5,ease(lt/2.8)),420,1250);
 ctx.fillStyle='#8A5530';ctx.fillRect(0,0,W,H);for(let i=0;i<30;i++)S([[0,i*70],[W,i*70+20]],3,'rgba(60,30,10,0.25)');
 rr(60,260,960,1400,10);F('#F4EEDC',7);S([[540,260],[540,1660]],5,'rgba(0,0,0,0.25)');
 ctx.font='800 34px Montserrat';ctx.fillStyle='#2A1E1A';ctx.textAlign='left';ctx.fillText('5 «Б» · СПИСОК КЛАССА',100,330);
 const names=['Алексеева Н.','Борисов П.','Волков Д.','Гончарова А.','Ефимов К.','Зайцев М.','Иванова О.','Козлов С.','Лебедев А.','Морозова Е.','Никитин В.','Орлова Т.','Петров Г.','Смирнова Ю.'];
 names.forEach((n,i)=>{const y=400+i*72;S([[90,y+20],[1000,y+20]],2,'rgba(80,110,170,0.4)');ctx.font='700 40px Caveat';ctx.fillStyle='#2A3A7A';ctx.fillText((i+1)+'. '+n,110,y);for(let c=0;c<5;c++){S([[560+c*90,y-40],[560+c*90,y+20]],2,'rgba(80,110,170,0.3)');if(rnd(i*7+c)>0.85){ctx.fillText('н',585+c*90,y);}}});
 const y=400+14*72;S([[90,y+20],[1000,y+20]],2,'rgba(80,110,170,0.4)');
 const txt='15. Тихонов Г.';const k=clamp((lt-0.3)/1.8,0,1);const n=Math.floor(txt.length*k);ctx.font='700 46px Caveat';ctx.fillStyle='#C8302A';ctx.fillText(txt.slice(0,n),110,y);
 const pw=ctx.measureText(txt.slice(0,n)).width;
 // ручка в руке учительницы
 const px=110+pw+10,py=y-10+Math.sin(t*30)*(k<1?4:0);ctx.save();ctx.translate(px,py);ctx.rotate(-0.7);rr(-10,-260,20,260,8);F('#C8302A',5);P([[-10,0],[10,0],[0,24]]);F('#E8D8B0',3);ctx.restore();
 tube([[px+150,py+700],[px+70,py+90]],70,TEACH.top);mitt(px+40,py+40,-0.4,1.2,TEACH.skin);
 ctx.restore();vig(0.3);}
// --- 8. герой вспоминает (лицо, красноватый отсвет)
const S8=(t,lt)=>{faceShot(HERO,{look:[-8,-10],lid:0.15,mouth:'line',brow:0.6,noBlink:true},540,FY+70,3.1,3.6,2.4,`rgba(120,20,10,${0.08+0.12*clamp(lt/2.4,0,1)})`)(t,lt);};
// --- 9. флешбэк: ночь, горит домик
function F1(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/3.4)),540,1100);bgCampNight(t);
 // домик
 ctx.save();ctx.translate(540,1320);rr(-300,-360,600,360,6);F('#4A3020',7);for(let k=0;k<6;k++)S([[-300,-330+k*60],[300,-330+k*60]],4,'rgba(0,0,0,0.35)');P([[-340,-350],[0,-560],[340,-350]]);F('#3A2418',7);rr(-60,-200,120,200,4);F('#2A1A10',5);rr(-230,-280,110,90,4);F('#F2A030',5);rr(120,-280,110,90,4);F('#F2A030',5);ctx.restore();
 // дым
 for(let i=0;i<8;i++){const yy=700-((t*60+i*90)%700);ell(540+Math.sin(t*0.7+i)*80,yy,120+i*10,70);ctx.fillStyle='rgba(20,15,20,0.35)';ctx.fill();}
 // огонь — языки по крыше и из окон
 const fl=(x,y,w,h,c,ph)=>{const hh=h*(0.8+0.25*Math.sin(t*9+ph));const sw=Math.sin(t*6+ph)*w*0.4;P([[x-w,y],[x-w*0.8,y-hh*0.5,x+sw,y-hh],[x+w*0.8,y-hh*0.5,x+w,y]]);ctx.fillStyle=c;ctx.fill();};
 for(let i=0;i<9;i++){const x=260+i*70,y=760+Math.abs(i-4)*48;fl(x,y+30,60,300+rnd(i)*160,'#E8402A',i);}
 for(let i=0;i<9;i++){const x=270+i*70,y=760+Math.abs(i-4)*48;fl(x,y+30,42,210+rnd(i+3)*120,'#F2902A',i+2);}
 for(let i=0;i<9;i++){const x=275+i*70,y=760+Math.abs(i-4)*48;fl(x,y+30,24,120+rnd(i+6)*80,'#F2D23A',i+4);}
 [[365,1040],[715,1040]].forEach(([x,y],i)=>{fl(x,y,50,160,'#F2902A',i*3);fl(x,y,26,100,'#F2D23A',i*3+1);});
 ctx.save();ctx.globalCompositeOperation='lighter';glow(540,900,700,'255,120,40',0.45+0.1*Math.sin(t*13));ctx.restore();
 // искры
 for(let i=0;i<30;i++){const yy=1000-((t*200+rnd(i)*800)%800),xx=300+rnd(i+1)*480+Math.sin(t*3+i)*30;circ(xx,yy,3+rnd(i)*3);ctx.fillStyle='rgba(255,210,120,0.9)';ctx.fill();}
 // силуэт мальчика спиной на переднем плане
 ctx.save();person(200,1900,820,P_(HERO,{sil:true,top:'#141018',inner:'#141018',innerPat:null,straps:'#141018',bot:'#141018',hair:'#141018',skin:'#141018',shoe:'#141018',freckles:false,blush:false}),t);ctx.restore();
 ctx.restore();ctx.fillStyle='rgba(120,30,10,0.18)';ctx.fillRect(0,0,W,H);vig(0.55);}
// --- 10. звонок на стене
function B1(t,lt){ctx.save();cam(lerp(1.3,1.4,ease(lt/2)),540,900);bgClass();ctx.fillStyle='rgba(0,0,0,0.15)';ctx.fillRect(0,0,W,H);
 const sh=lt<1.6?Math.sin(t*90)*6:0;ctx.save();ctx.translate(540+sh,820);rr(-60,-160,120,60,10);F('#E8E0CC',6);circ(0,0,130);F('#C8302A',8);circ(0,0,80);F('#E84A3A',5);circ(-40,-40,24);ctx.fillStyle='rgba(255,255,255,0.4)';ctx.fill();circ(0,0,18);F('#3A3A3A',4);ctx.restore();
 if(lt<1.6)for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(540,820,170+i*40+((lt*200)%40),0,Math.PI*2);ctx.lineWidth=6-i*1.5;ctx.strokeStyle='rgba(200,50,40,0.5)';ctx.stroke();}
 ctx.restore();vig(0.3);}
// --- 11. POV: записка выпадает из тетради
function N1(t,lt){ctx.save();cam(lerp(1.05,1.15,ease(lt/3)),540,1000);
 ctx.fillStyle='#6A4A30';ctx.fillRect(0,0,W,H);rr(-40,300,1160,1500,10);F('#B0804A',8);for(let i=0;i<30;i++)S([[-40,320+i*50],[1120,322+i*50]],2.5,'rgba(80,40,10,0.2)');
 const op=ease(clamp(lt/0.5,0,1));ctx.save();ctx.translate(540,1000);rr(-420*1,-300,420,600,8);F('#F4EEDC',6);ctx.scale(lerp(-1,1,op),1);rr(0,-300,420,600,8);F(op>0.5?'#F4EEDC':'#3A6AA8',6);ctx.restore();
 const k=ease(clamp((lt-0.4)/0.6,0,1)),u=ease(clamp((lt-1.0)/0.6,0,1));ctx.save();ctx.translate(lerp(600,540,k),lerp(1000,900,k));ctx.rotate(lerp(0.4,-0.05,k));ctx.scale(lerp(0.6,1.15,k),lerp(0.6,1.15,k));
 rr(-230,-lerp(70,190,u),460,lerp(140,380,u),6);F('#FFFDF4',6);S([[-230,0],[230,0]],2,'rgba(0,0,0,0.15)');
 if(u>0.3){ctx.globalAlpha=clamp((u-0.3)/0.5,0,1);ctx.font='700 60px Caveat';ctx.fillStyle='#1E1E24';ctx.textAlign='center';ctx.fillText('Сегодня. 16:00.',0,-60);ctx.fillText('Старый лагерь.',0,20);ctx.font='700 46px Caveat';ctx.fillStyle='#C8302A';ctx.fillText('Приходи один.',0,110);}
 ctx.restore();
 tube([[180,1920],[230,1640]],70,HERO.top);mitt(234,1610,-0.1,1.1,HERO.skin);tube([[900,1920],[850,1640]],70,HERO.top);mitt(846,1610,0.1,1.1,HERO.skin);
 ctx.restore();vig(0.3);}
// --- 12. пустое место рядом
function E1(t,lt){ctx.save();cam(lerp(1.15,1.3,ease(lt/2.5)),600,1180);bgClass();winFx(t);
 person(330,1960,1050,P_(HERO,{sit:true,look:[16,2],turn:0.5,brow:0.8,arms:{l:[[-160,-600],[-80,-470]],r:[[160,-600],[80,-470]]}}),t);
 desk(-60,1440,1200);
 // пустой стул: спинка
 rr(700,1180,230,260,16);F('#8A5530',7);rr(724,1206,182,40,8);ctx.fillStyle='rgba(0,0,0,0.2)';ctx.fill();
 ctx.restore();vig(0.3);}
// --- 13. ворота лагеря, герой идёт
function G1(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/3)),540,1100);bgForest(t);camGate(t,ease(clamp((lt-0.3)/1.4,0,1)));
 const wk=clamp(lt/3,0,1);person(lerp(-60,420,wk),1620,820,P_(HERO,{walk:lt*7,look:[10,-2]}),t);
 leaves(t);ctx.restore();vig(0.35);tag(27.2,t,'15:55',540,150,'#C8302A');}
function leaves(t){for(let i=0;i<16;i++){const y=((rnd(i+3)*H+t*(70+rnd(i)*40))%(H+60))-30,x=(rnd(i+4)*W+Math.sin(t*1.5+i)*50)%W;ctx.save();ctx.translate(x,y);ctx.rotate(t*2+i);ell(0,0,13,7);ctx.fillStyle=['#E8902A','#D8642A','#F2B23A'][i%3];ctx.fill();ctx.restore();}}
// --- 14. угли
function R1(t,lt){ctx.save();cam(lerp(1.0,1.15,ease(lt/3.5)),540,1150);bgForest(t);ctx.fillStyle='rgba(60,60,70,0.25)';ctx.fillRect(0,0,W,H);ruins();
 person(250,1700,720,P_(HERO,{look:[14,-4],brow:0.8}),t);
 for(let i=0;i<5;i++){const yy=1100-((t*50+i*90)%400);ctx.fillStyle=`rgba(200,200,200,${0.15*(1-(1100-yy)/400)})`;ell(500+i*40+Math.sin(t+i)*20,yy,60,30);ctx.fill();}
 leaves(t);ctx.restore();vig(0.45);}
// --- 15. фото на земле
function PH(t,lt){ctx.save();cam(lerp(1.05,1.3,ease(lt/2.8)),560,980);
 ctx.fillStyle='#4A3A2A';ctx.fillRect(0,0,W,H);for(let i=0;i<300;i++){ell(rnd(i+5)*W,rnd(i+6)*H,16,8,rnd(i)*3);ctx.fillStyle=['#D87A2A','#E8B030','#6A4A2A','#2A2220'][i%4];ctx.fill();}
 ctx.save();ctx.translate(540,980);ctx.rotate(-0.08);rr(-330,-260,660,520,6);F('#F6F2E6',7);rr(-300,-230,600,400,2);ctx.fillStyle='#9AC0D8';ctx.fill();ctx.fillStyle='#7AAA5A';ctx.fillRect(-300,60,600,110);
 [-220,-110,0,110,220].forEach((x,i)=>{ctx.save();ctx.beginPath();ctx.rect(-300,-230,600,400);ctx.clip();person(x,170,330,P_(i===2?HERO:{skin:'#F0D2B4',hair:['#2A2420','#C89A5A','#5A3A22','#9A5530','#2A2420'][i],hairS:i%2?'neat':'bowl',top:['#E8402A','#2A4A86','#F2EEE6','#E0A830','#3E7A4A'][i],bot:'#2A4A86',ph:i},{look:[0,4],noBlink:true}),0);ctx.restore();});
 ctx.font='700 36px Caveat';ctx.fillStyle='#4A4A5A';ctx.textAlign='center';ctx.fillText('«Звёздочка», 3 отряд, июль',0,232);
 const k=clamp((lt-0.5)/0.9,0,1);ctx.beginPath();for(let a=0;a<=k*Math.PI*2.1;a+=0.1){const r=70+Math.sin(a*3)*4;ctx.lineTo(Math.cos(a-1.4)*r*0.85,40-150+Math.sin(a-1.4)*r);}ctx.lineWidth=9;ctx.strokeStyle='#D8201A';ctx.stroke();
 ctx.restore();ctx.restore();vig(0.45);}
// --- 16. лицо героя в лесу
const S16=(t,lt)=>{faceShot(HERO,{look:[lt>0.3?18:0,0],turn:lt>0.3?0.35:0,small:true,mouth:'o',brow:1.2,sweat:true,noBlink:true,tilt:Math.sin(t*40)*0.005},540,FY+70,3.2,3.8,2.5,'rgba(30,30,40,0.2)','forest')(t,lt);};
// --- 17. новенький среди деревьев
function NF(t,lt){ctx.save();cam(lerp(1.0,1.18,ease(lt/3.5)),560,1150);bgForest(t);ctx.fillStyle='rgba(40,40,55,0.3)';ctx.fillRect(0,0,W,H);
 person(560,1640,900,P_(NEWK,{look:[0,4],lid:0.45,mouth:lt>0.3&&lt<3?(Math.floor(t*8)%2?'whisper':'line'):'line'}),t);
 // туман
 for(let i=0;i<6;i++){ell(((i*260+t*30)%1500)-200,1450+i*30,300,60);ctx.fillStyle='rgba(230,230,235,0.18)';ctx.fill();}
 leaves(t);ctx.restore();vig(0.5);}
// --- 18. новенький очень крупно — признание
const NE=(t,lt)=>{faceShot(NEWK,{look:[0,0],lid:0.3,mouth:lt<2.6?(Math.floor(t*8)%2?'whisper':'smirk'):'smirk',brow:-1,noBlink:true,tilt:-0.05},545,FY+60,3.6,4.6,3.0,'rgba(60,0,10,0.3)','forest')(t,lt);if(lt>1.5)pulse2(t,0.5);};
// --- финальная карточка
function END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('НОВЕНЬКИЙ · СЕРИЯ 1',540,1220);ctx.restore();}

NSC=NSC.concat([[10.2,J1],[13.0,S8],[15.6,F1],[19.0,B1],[21.0,N1],[24.5,E1],[27.0,G1],[30.0,R1],[33.5,PH],[36.5,S16],[39.0,NF],[42.5,NE],[46.2,END]]);
NSY=NSY.concat([1700,1560,1700,1560,1660,1360,1700,1700,1660,1560,1700,1560,1180]);
