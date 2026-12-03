// ===== ЛОКАЦИИ «СПИСОК» v2 — качество: крупные планы, узоры, тонкая коричневая обводка фона, мягкий свет, тёплая палитра =====
const BO='#5A3A28';
function FO(c,w){ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w||3.2;ctx.lineJoin='round';ctx.strokeStyle=BO;ctx.stroke();}
function SO(p,w,c){P(p,false);ctx.lineWidth=w||3;ctx.strokeStyle=c||BO;ctx.lineCap='round';ctx.stroke();}
function LT(s,x,y,sz,c,al,f){ctx.font=`${f||800} ${sz}px Montserrat`;ctx.fillStyle=c||'#3A2418';ctx.textAlign=al||'center';ctx.fillText(s,x,y);}
function LH(s,x,y,sz,c,a){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);ctx.font=`700 ${sz}px Caveat`;ctx.fillStyle=c;ctx.textAlign='center';ctx.fillText(s,0,0);ctx.restore();}
function LS(on,b,ox,oy,a){if(on){ctx.shadowColor=`rgba(60,30,10,${a||0.3})`;ctx.shadowBlur=b||18;ctx.shadowOffsetX=ox===undefined?6:ox;ctx.shadowOffsetY=oy===undefined?10:oy;}else{ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;}}
function LClip(x,y,w,h,f){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();f();ctx.restore();}
// --- узоры
function wpFlower(x,y,w,h,base,c1,c2,step){ctx.fillStyle=base;ctx.fillRect(x,y,w,h);LClip(x,y,w,h,()=>{for(let yy=y;yy<y+h+step;yy+=step)for(let xx=x+((((yy-y)/step)|0)%2?step/2:0);xx<x+w+step;xx+=step){ctx.save();ctx.translate(xx,yy);ctx.fillStyle=c1;for(let k=0;k<5;k++){ctx.rotate(Math.PI*2/5);ell(0,-step*0.11,step*0.06,step*0.1);ctx.fill();}circ(0,0,step*0.05);ctx.fillStyle=c2;ctx.fill();ctx.fillStyle=c2;ell(-step*0.18,step*0.14,step*0.08,step*0.035,0.6);ctx.fill();ell(step*0.18,step*0.14,step*0.08,step*0.035,-0.6);ctx.fill();ctx.restore();}});}
function wpStripes(x,y,w,h,base,c,step){ctx.fillStyle=base;ctx.fillRect(x,y,w,h);for(let xx=x;xx<x+w;xx+=step){ctx.fillStyle=c;ctx.fillRect(xx,y,step*0.35,h);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fillRect(xx+step*0.45,y,step*0.06,h);}}
function tufted(x,y,w,h,base,step){ctx.fillStyle=base;ctx.fillRect(x,y,w,h);LClip(x,y,w,h,()=>{for(let r=0;y+r*step*0.8<y+h+step;r++)for(let c=-1;x+c*step<x+w+step;c++){const cx=x+c*step+(r%2)*step/2,cy=y+r*step*0.8;const g=ctx.createRadialGradient(cx-step*0.15,cy-step*0.15,2,cx,cy,step*0.6);g.addColorStop(0,'rgba(255,255,255,0.16)');g.addColorStop(1,'rgba(0,0,0,0.16)');ctx.fillStyle=g;ell(cx,cy,step*0.5,step*0.42);ctx.fill();circ(cx,cy+step*0.4,4.5);ctx.fillStyle='#E8C060';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=BO;ctx.stroke();}});}
function tileWall(x,y,w,h,c1,c2,sz){for(let r=0;r*sz<h;r++)for(let c=0;c*sz<w;c++){ctx.fillStyle=(r*7+c*3)%5===0?c2:c1;ctx.fillRect(x+c*sz,y+r*sz,sz-3,sz-3);ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fillRect(x+c*sz+4,y+r*sz+4,sz*0.4,4);}}
function floorChk(y0,c1,c2,sz,persp){for(let r=0;y0+r*sz*0.6<H;r++)for(let c=-2;c*sz<W+sz;c++){ctx.fillStyle=(r+c)%2?c1:c2;ctx.fillRect(c*sz,y0+r*sz*0.6,sz,sz*0.6);}ctx.fillStyle='rgba(0,0,0,0.06)';for(let i=0;i<30;i++){ell(rnd(i+90)*W,y0+40+rnd(i+91)*(H-y0),20+rnd(i)*30,6);ctx.fill();}}
function LWood(x,y,w,h,base,n,seed){ctx.fillStyle=base;ctx.fillRect(x,y,w,h);LClip(x,y,w,h,()=>{for(let i=0;i<n;i++){const yy=y+rnd(seed+i)*h;P([[x,yy],[x+w*0.4,yy+(rnd(seed+i+7)-0.5)*16,x+w*0.7,yy+(rnd(seed+i+9)-0.5)*14],[x+w,yy]],false);ctx.lineWidth=1.5+rnd(i)*1.5;ctx.strokeStyle='rgba(60,30,10,0.18)';ctx.stroke();}});}
function LChips(x,y,w,h,n,c,seed){for(let i=0;i<n;i++){const px=x+rnd(seed+i)*w,py=y+rnd(seed+i+50)*h;P([[px,py],[px+8+rnd(i)*14,py-5],[px+16+rnd(i)*12,py+5],[px+6,py+11]]);ctx.fillStyle=c;ctx.fill();}}
function LLi(x,y,r,a,col){const g=ctx.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,`rgba(${col||'255,232,170'},${a})`);g.addColorStop(1,`rgba(${col||'255,232,170'},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);}
function LAo(){const g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(40,20,5,0.22)');g.addColorStop(0.12,'rgba(40,20,5,0)');g.addColorStop(0.88,'rgba(40,20,5,0)');g.addColorStop(1,'rgba(40,20,5,0.22)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function floorShadow(y){const g=ctx.createLinearGradient(0,y,0,y+80);g.addColorStop(0,'rgba(40,20,5,0.28)');g.addColorStop(1,'rgba(40,20,5,0)');ctx.fillStyle=g;ctx.fillRect(0,y,W,80);}
function LPlant(x,y,pc,kind){LS(1,10,4,6,0.3);P([[x-36,y],[x+36,y],[x+28,y-60],[x-28,y-60]]);FO(pc);LS(0);rr(x-40,y-70,80,14,4);FO(shade(pc,0.85));
 if(kind===1){for(let k=0;k<8;k++){ctx.save();ctx.translate(x,y-70);ctx.rotate(-1.25+k*0.36);P([[-7,0],[0,-100-rnd(k)*40],[7,0]]);FO(k%2?'#6E9A50':'#5E8A44',2.5);ctx.restore();}}
 else{for(let k=0;k<9;k++){ell(x+Math.cos(k*0.8)*36,y-100+Math.sin(k*1.7)*26,22,12,k);FO(k%2?'#4E8A54':'#3E7A4A',2.5);}[[x-14,y-128],[x+16,y-120],[x+2,y-140]].forEach(([fx,fy])=>{circ(fx,fy,9);FO('#E2603E',2);});}}
// ---------- 1. ДВЕРЬ КВ.37 НА ПЛОЩАДКЕ
function L_door(){cacheHi('M1',()=>{
 wpStripes(0,0,W,1060,'#E9DDBE','rgba(190,150,90,0.18)',64);for(let y=120;y<1060;y+=180){for(let x=20;x<W;x+=90){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(170,90,60,0.25)';P([[0,-14],[10,0],[0,14],[-10,0]]);ctx.fill();ctx.restore();}}
 ctx.fillStyle='#4E8478';ctx.fillRect(0,1060,W,560);LChips(0,1080,W,520,40,'rgba(233,224,198,0.6)',3);ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(0,1060,W,18);rr(0,1048,W,16,0);FO('#C8B890');
 // провода, щиток, звонок
 SO([[60,0],[60,300],[280,300]],5,'#F4EEE0');SO([[60,0],[60,300],[280,300]],1.5);LS(1,14);rr(40,320,200,250,8);FO('#8A9AA0');LS(0);rr(60,340,160,90,6);FO('#B8C4C8');for(let k=0;k<2;k++){rr(72+k*76,356,64,40,4);FO('#F4F0E6',2);LT(['5521','0907'][k],104+k*76,384,16,'#3A2418','center',900);}P([[140,470],[170,520],[110,520]]);FO('#F2C040',2.5);LT('!',140,514,26,'#3A2418','center',900);
 // дверь — бордовый дерматин с пуговицами, латунь
 LS(1,30,10,16,0.4);rr(300,180,560,1440,6);FO('#5A2A2E',4);LS(0);tufted(312,192,536,1416,'#6E3036',96);rr(300,180,560,1440,6);ctx.lineWidth=5;ctx.strokeStyle=BO;ctx.stroke();
 rr(280,160,600,24,4);FO('#7A5034');rr(280,160,24,1480,4);FO('#7A5034');rr(856,160,24,1480,4);FO('#7A5034');
 LS(1,8,2,4,0.35);ell(580,330,90,50);FO('#D8A848',3);LS(0);ell(580,330,76,38);ctx.lineWidth=3;ctx.strokeStyle='rgba(90,58,40,0.5)';ctx.stroke();LT('37',580,350,56,'#4A2A18','center',900);
 circ(580,560,22);FO('#D8A848',3);circ(580,560,10);ctx.fillStyle='#2A1A14';ctx.fill();circ(576,555,3.5);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();
 LS(1,8,2,5,0.35);rr(770,820,46,190,14);FO('#D8A848',3);rr(740,900,90,22,10);FO('#E8B858',3);rr(782,1060,22,60,6);FO('#D8A848',3);LS(0);ctx.fillStyle='rgba(255,255,255,0.35)';rr(776,830,10,160,5);ctx.fill();
 rr(780,1160,30,44,4);FO('#B88838',2.5);ctx.fillStyle='#2A1A14';ctx.fillRect(792,1172,6,20);
 rr(900,640,60,80,8);FO('#F2EEE4');circ(930,680,14);FO('#E8402A',2.5);SO([[930,640],[930,560],[1010,560]],3);
 // табличка, объявление, растение, коврик, обувь
 LS(1,10);rr(890,300,170,210,3);FO('#F4EEDC');LS(0);LT('ЖИЛЬЦЫ!',975,340,22,'#B8302A','center',900);for(let k=0;k<6;k++)SO([[904,370+k*22],[1046,370+k*22]],2,'rgba(90,58,40,0.5)');LH('Собрание в пятницу',975,494,24,'#2A3A7A',-0.02);
 LPlant(150,1060,'#C9643E',1);
 floorChk(1620,'#B8573E','#E9D8B8',96);floorShadow(1620);
 LS(1,12,0,8,0.35);rr(330,1640,500,120,14);FO('#7A4A3A');LS(0);for(let k=0;k<10;k++)SO([[350+k*48,1652],[350+k*48,1748]],2.5,'rgba(255,230,190,0.25)');LT('ВЫТИРАЙТЕ НОГИ',580,1712,26,'#F2DEC0','center',900);
 [[150,1700,'#3A5A80'],[230,1720,'#3A5A80'],[930,1740,'#2A2420']].forEach(([x,y,c])=>{LS(1,6,2,4,0.3);P([[x-44,y],[x+40,y],[x+56,y+28],[x-48,y+28]]);FO(c);LS(0);SO([[x-40,y+16],[x+50,y+16]],2.5,'rgba(255,255,255,0.4)');});
 LLi(560,-40,900,0.18);LAo();});}
// ---------- 2. СТЕНА ПОЧТОВЫХ ЯЩИКОВ
function L_mail(){cacheHi('M2',()=>{
 tileWall(0,0,W,1920,'#D8CDB0','#C8BC98',72);
 LS(1,30,10,16,0.4);rr(50,180,980,1320,10);FO('#7A5A34',4);LS(0);LWood(62,192,956,1296,'#86643C',60,10);rr(50,180,980,1320,10);ctx.lineWidth=5;ctx.strokeStyle=BO;ctx.stroke();
 for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=90+c*310,y=220+r*318,n=31+r*3+c,op=n===37;
  if(op){rr(x,y,280,290,6);ctx.fillStyle='#2A1A14';ctx.fill();ctx.save();ctx.translate(x+140,y+150);ctx.rotate(-0.1);LS(1,14,4,6,0.5);rr(-90,-110,180,220,2);FO('#FFF9E6');LS(0);for(let k=0;k<7;k++)SO([[-72,-74+k*26],[72,-74+k*26]],2,'rgba(40,60,120,0.45)');LH('Список',0,-82,34,'#B8302A');ctx.restore();LLi(x+140,y+150,220,0.35);
   ctx.save();ctx.translate(x,y);P([[0,0],[-100,40],[-100,330],[0,290]]);FO('#6E7A3A',3.5);ctx.restore();}
  else{LS(1,8,3,5,0.3);rr(x,y,280,290,6);FO(['#7E8A44','#748040','#86924A'][(r+c)%3],3.5);LS(0);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fillRect(x+8,y+8,264,10);
   rr(x+40,y+50,200,16,6);ctx.fillStyle='#2A1A14';ctx.fill();circ(x+140,y+150,20);FO('#D8C8A0',3);rr(x+135,y+138,10,24,3);ctx.fillStyle='#2A1A14';ctx.fill();
   for(let k=0;k<4;k++){ell(x+30+rnd(n+k)*220,y+200+rnd(n+k+3)*70,14,6);ctx.fillStyle='rgba(150,80,30,0.45)';ctx.fill();}}
  rr(x+80,y+222,120,46,4);FO('#F2E8D0',2.5);LT(String(n),x+140,y+258,30,'#3A2418','center',900);
  const nm=['Ивановы','','Петренко','Соколовы','','Рахимовы','','Кот М.','','Лаптевы','','Ш.'][r*3+c];if(nm)LH(nm,x+140,y+200,26,'rgba(30,30,80,0.75)');
  if(n===34){ctx.save();ctx.translate(x+140,y+110);ctx.rotate(-0.04);rr(-110,-22,220,40,2);FO('#FFF6E0',2);LT('РЕКЛАМУ НЕ КЛАСТЬ!',0,6,18,'#B8302A','center',900);ctx.restore();}
  if(n===32||n===40){ctx.save();ctx.translate(x+150,y+52);ctx.rotate(0.12);rr(-74,-26,148,40,2);FO('#ECE2CC',2);LT('ГАЗЕТА',0,2,18,'#3A2418','center',900);ctx.restore();}
  if(n===43){ctx.save();ctx.translate(x+168,y+150);ctx.rotate(0.5);rr(0,-6,70,12,3);FO('#D8B048',2);circ(-8,0,14);FO('#D8B048',2);circ(-8,0,5);ctx.fillStyle='#2A1A14';ctx.fill();ctx.restore();}}
 // наклейки и надписи
 ctx.save();ctx.translate(880,1560);ctx.rotate(0.05);LS(1,10);rr(-120,-50,240,100,3);FO('#F2E08A');LS(0);LT('ДОМОФОН',0,-6,24,'#3A2418','center',900);LT('8-800-...',0,26,20,'#3A2418','center',800);ctx.restore();
 LH('Тимур лох',260,1600,40,'rgba(40,40,120,0.6)',-0.08);
 floorChk(1720,'#9A6A44','#D8C098',96);floorShadow(1720);
 [[200,1800,0.3,'#F2D27A','ПИЦЦА'],[540,1840,-0.2,'#E8BEB8','ОКНА'],[860,1810,0.15,'#BED8E8','ИНТЕРНЕТ']].forEach(([x,y,a,c,t])=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);LS(1,8,2,5,0.3);rr(-100,-50,200,100,3);FO(c);LS(0);LT(t,0,10,30,'#3A2418','center',900);ctx.restore();});
 LLi(540,0,1000,0.2);LAo();});}
// ---------- 3. ЛАВКА У ПОДЪЕЗДА
function L_bench(){cacheHi('M3',()=>{
 const sky=ctx.createLinearGradient(0,0,0,700);sky.addColorStop(0,'#E8A060');sky.addColorStop(1,'#F6D8A0');ctx.fillStyle=sky;ctx.fillRect(0,0,W,700);circ(880,200,70);ctx.fillStyle='rgba(255,244,210,0.9)';ctx.fill();LLi(880,200,300,0.4,'255,240,200');
 // стена дома: плитка-«кабанчик», окна первого этажа, козырёк подъезда
 for(let r=0;r<40;r++)for(let c=-1;c<20;c++){const x=c*72+(r%2)*36,y=300+r*36;ctx.fillStyle=(r*3+c)%7===0?'#D8B898':'#E4C8A8';ctx.fillRect(x,y,68,32);}
 [[60,'#C8302A'],[760,'#3E7A6A']].forEach(([x,cc],i)=>{LS(1,16);rr(x,380,260,320,6);FO('#F2EEE4',5);LS(0);ctx.fillStyle='#F0D27A';ctx.fillRect(x+16,396,228,288);ctx.fillStyle=cc;P([[x+16,396],[x+80,396],[x+60,684],[x+16,684]]);ctx.fill();P([[x+244,396],[x+180,396],[x+200,684],[x+244,684]]);ctx.fill();SO([[x+130,396],[x+130,684]],6,'#F2EEE4');
  LPlant(x+70,700,'#C9643E',i);LPlant(x+190,700,'#4E7AA0',1-i);rr(x-10,700,280,18,4);FO('#F2EEE4');LLi(x+130,540,220,0.25);});
 LS(1,26,0,16,0.4);P([[340,330],[740,330],[780,420],[300,420]]);FO('#8A9AA0',4);LS(0);rr(380,420,320,500,6);FO('#5E3A2A',4);LWood(392,432,296,476,'#6A4430',30,40);SO([[540,432],[540,908]],5);rr(560,640,16,70,6);FO('#D8A848',2.5);
 rr(420,460,240,60,4);FO('#F4EEDC',2.5);LT('ПОДЪЕЗД 2',540,500,26,'#3A2418','center',900);rr(600,560,70,90,6);FO('#C8C0B0',2.5);for(let r=0;r<3;r++)for(let c=0;c<3;c++){circ(618+c*17,580+r*22,6);FO('#E8E2D2',1.5);}
 // клумба из шины, кусты
 ctx.fillStyle='#7A6A4A';ctx.fillRect(0,920,W,1000);
 [[160,1000],[920,1010]].forEach(([x,y],i)=>{LS(1,14,0,8,0.35);ell(x,y,150,46);FO(i?'#E8B020':'#4E9A8A',5);LS(0);ell(x,y-10,110,28);ctx.fillStyle='#5A3A22';ctx.fill();for(let k=0;k<7;k++){circ(x-80+k*27,y-34-Math.sin(k)*12,18);FO(['#E2503E','#F2C040','#F4EEDC'][k%3],2);}});
 // асфальт с трещинами, листья
 ctx.fillStyle='#8E8A82';ctx.fillRect(0,1100,W,820);for(let i=0;i<34;i++){ell(rnd(i+70)*W,1140+rnd(i+71)*760,20+rnd(i)*40,6);ctx.fillStyle='rgba(60,60,60,0.18)';ctx.fill();}SO([[100,1400],[180,1460],[160,1560],[260,1620]],3);SO([[860,1300],[820,1380],[880,1460]],3);
 for(let i=0;i<60;i++){ell(rnd(i+200)*W,1120+rnd(i+201)*780,14,7,rnd(i)*3);ctx.fillStyle=['#D9A23A','#C9702E','#B8533A'][i%3];ctx.fill();}
 // лавка
 ctx.save();ctx.translate(540,1440);LS(1,24,0,18,0.4);for(let k=0;k<3;k++){rr(-360,-260+k*56,720,42,6);FO(['#3E8070','#4E9080','#3E8070'][k],3.5);}LS(0);for(let k=0;k<3;k++)LWood(-356,-256+k*56,712,34,['#3E8070','#4E9080','#3E8070'][k],8,k*30);
 LS(1,20,0,14,0.4);rr(-380,-60,760,50,6);FO('#3E8070',3.5);LS(0);LWood(-376,-56,752,42,'#3E8070',10,90);[[-340],[320]].forEach(([dx])=>{rr(dx,-270,20,420,4);FO('#3A2E28',3);});
 for(let k=0;k<10;k++){P([[-340+k*72,-260],[-330+k*72,-252],[-344+k*72,-246]]);ctx.fillStyle='rgba(240,230,210,0.6)';ctx.fill();}LH('Тимур + ?',-120,-170,34,'rgba(30,30,80,0.65)',0.03);
 rr(160,-110,120,56,10);FO('#F4EEDC',2.5);LT('семечки',220,-74,20,'#3A2418','center',800);
 ctx.restore();
 // урна, голуби, кошка
 LS(1,12,4,8,0.35);P([[920,1500],[1000,1500],[990,1650],[930,1650]]);FO('#4E6A5A');LS(0);for(let k=0;k<3;k++)SO([[930,1530+k*40],[990,1530+k*40]],3,'rgba(0,0,0,0.25)');
 [[160,1760],[240,1790],[110,1810]].forEach(([x,y])=>{LS(1,6,2,4,0.3);ell(x,y,26,17);FO('#8A8A9A',2.5);LS(0);circ(x+20,y-14,11);FO('#9A9AAA',2);P([[x+29,y-14],[x+42,y-10],[x+29,y-7]]);FO('#E8A030',1.5);circ(x+23,y-17,2.5);ctx.fillStyle='#2A1A14';ctx.fill();});
 ctx.save();ctx.translate(840,1760);LS(1,8,2,4,0.3);ell(0,0,56,30);FO('#E89040',3);LS(0);circ(46,-28,26);FO('#E89040',3);P([[30,-46],[36,-70],[48,-48]]);FO('#E89040',2.5);P([[54,-48],[64,-70],[68,-44]]);FO('#E89040',2.5);circ(40,-30,3.5);ctx.fillStyle='#2A1A14';ctx.fill();circ(56,-30,3.5);ctx.fill();SO([[-56,0],[-90,-34]],10,'#E89040');ctx.restore();
 LLi(880,200,1200,0.15,'255,210,150');LAo();});}
// ---------- 4. ЛИФТ НА ПЛОЩАДКЕ
function L_lift(){cacheHi('M4',()=>{
 tileWall(0,0,W,1100,'#9AC0B0','#88B0A0',80);ctx.fillStyle='#E8DCC0';ctx.fillRect(0,1100,W,520);LChips(0,1120,W,480,30,'rgba(190,170,130,0.5)',9);rr(0,1092,W,14,0);FO('#C8B890');
 // табло этажей над дверью
 LS(1,14);rr(240,120,600,120,10);FO('#3A2E28');LS(0);for(let k=1;k<=9;k++){circ(240+k*60,180,22);FO(k===9?'#F2C040':'#5A4A40',2.5);LT(String(k),240+k*60,190,24,k===9?'#3A2418':'#B8A890','center',900);}LLi(780,180,120,0.5,'255,220,120');
 // двери лифта
 LS(1,30,10,18,0.45);rr(260,300,560,1320,6);FO('#8A6A48',4);LS(0);for(let s2=0;s2<2;s2++){const x=272+s2*274;LWood(x,312,262,1296,s2?'#94744E':'#8E6E4A',40,s2*50);rr(x,312,262,1296,3);ctx.lineWidth=3;ctx.strokeStyle=BO;ctx.stroke();rr(x+40,360,182,300,6);ctx.lineWidth=3;ctx.strokeStyle='rgba(60,30,10,0.35)';ctx.stroke();rr(x+40,720,182,820,6);ctx.stroke();}
 SO([[540,312],[540,1608]],6,'#2A1A14');LH('9 эт. — не звонить',400,1000,34,'rgba(240,240,240,0.75)',-0.05);LH('кв 37',690,1220,44,'rgba(190,40,30,0.85)',0.04);
 // кнопка вызова, табличка
 LS(1,10);rr(880,820,120,200,12);FO('#C8C2B4');LS(0);circ(940,890,30);FO('#E8E2D2',3);circ(940,890,18);FO('#F2C040',2.5);LLi(940,890,70,0.5,'255,210,90');LT('ВЫЗОВ',940,970,20,'#3A2418','center',900);
 LS(1,10);rr(870,380,170,240,4);FO('#F4EEDC');LS(0);LT('ПРАВИЛА',955,420,20,'#B8302A','center',900);for(let k=0;k<8;k++)SO([[886,446+k*20],[1024,446+k*20]],2,'rgba(90,58,40,0.5)');
 // плафон на потолке, батарея, мусоропровод-люк
 P([[40,40],[200,40],[180,80],[60,80]]);FO('#F4EEDC');LLi(120,80,320,0.35);
 LS(1,14);rr(30,1180,200,300,8);FO('#7A8A90');LS(0);rr(50,1220,160,120,6);FO('#8A9AA0',2.5);rr(110,1260,40,20,4);FO('#3A2E28',2);LT('МУСОР',130,1400,22,'#2A1A14','center',900);
 floorChk(1620,'#7A8A88','#D8D0BC',96);floorShadow(1620);
 LS(1,6,2,4,0.3);ctx.save();ctx.translate(820,1760);ctx.rotate(0.3);rr(-60,-16,120,32,4);FO('#F4EEDC');ctx.restore();LS(0);
 LLi(540,-100,1100,0.12);LAo();});}
// ---------- 5. ПРИХОЖАЯ ТИМУРА
function L_hall(){cacheHi('M5',()=>{
 wpFlower(0,0,W,1500,'#F0E0BC','rgba(200,90,70,0.45)','rgba(90,140,90,0.6)',110);
 // дверь изнутри: зелёный дерматин, глазок, цепочка, засов
 LS(1,30,10,16,0.4);rr(300,240,480,1260,6);FO('#3E6A50',4);LS(0);tufted(312,252,456,1236,'#456E52',92);rr(300,240,480,1260,6);ctx.lineWidth=5;ctx.strokeStyle=BO;ctx.stroke();
 rr(280,220,520,24,4);FO('#6A4A30');rr(280,220,24,1290,4);FO('#6A4A30');rr(776,220,24,1290,4);FO('#6A4A30');
 circ(540,560,26);FO('#D8A848',3);circ(540,560,12);ctx.fillStyle='#2A1A14';ctx.fill();circ(536,555,4);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();
 LS(1,8,2,4,0.35);rr(700,820,40,160,12);FO('#D8A848',3);rr(676,900,80,20,8);FO('#E8B858',3);rr(690,700,60,36,6);FO('#C8C2B4',3);LS(0);
 for(let k=0;k<7;k++){circ(700-k*16,740+Math.sin(k*0.9)*18,7);ctx.lineWidth=3.5;ctx.strokeStyle='#8A8278';ctx.stroke();}
 // часы 18:55
 LS(1,12);circ(540,120,74);FO('#F4EEDC',5);LS(0);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;SO([[540+Math.cos(a)*58,120+Math.sin(a)*58],[540+Math.cos(a)*66,120+Math.sin(a)*66]],4);}
 const ha=Math.PI*1.5+Math.PI*2*(6.92/12),ma=Math.PI*1.5+Math.PI*2*(55/60);SO([[540,120],[540+Math.cos(ha)*36,120+Math.sin(ha)*36]],8,'#3A2418');SO([[540,120],[540+Math.cos(ma)*56,120+Math.sin(ma)*56]],5,'#3A2418');circ(540,120,8);FO('#B8302A',2);
 // вешалка с одеждой, шапки, зонт
 LS(1,14);rr(20,300,250,26,6);FO('#7A5034');LS(0);for(let k=0;k<4;k++){circ(46+k*64,336,9);FO('#D8A848',2);}
 LS(1,16);P([[26,346],[110,346],[132,840],[6,840]]);FO('#E8B020');P([[110,346],[190,346],[220,900],[96,900]]);FO('#4A5A7A');P([[186,346],[250,346],[272,720],[178,720]]);FO('#8C4A5C');LS(0);
 SO([[68,356],[68,830]],3);SO([[150,356],[150,890]],3);ctx.fillStyle='rgba(0,0,0,0.1)';ctx.fillRect(110,346,30,550);
 rr(30,232,110,66,30);FO('#C8302A');rr(160,224,100,74,10);FO('#5A5A60');SO([[230,720],[236,990]],5);P([[206,990],[266,990],[236,1030]]);FO('#4E7AA0');
 // зеркало, тумба, телефон с проводом, календарь, выключатель
 LS(1,18);rr(830,300,220,380,110);FO('#C8A060',5);LS(0);rr(852,322,176,336,96);FO('#AEC6D4',3);SO([[890,380],[940,460]],6,'rgba(255,255,255,0.6)');SO([[905,430],[930,470]],4,'rgba(255,255,255,0.5)');
 LS(1,20);rr(820,920,240,280,6);FO('#7A5432');LS(0);LWood(826,926,228,268,'#7A5432',14,60);rr(840,980,200,70,4);FO('#6A4628',2.5);circ(940,1015,8);FO('#D8A848',2);rr(840,1080,200,90,4);ctx.lineWidth=2.5;ctx.strokeStyle=BO;ctx.stroke();circ(940,1125,8);FO('#D8A848',2);
 ctx.save();ctx.translate(930,880);LS(1,10,2,6,0.35);rr(-80,-34,160,68,10);FO('#C8302A');LS(0);P([[-92,-34],[-60,-64],[60,-64],[92,-34]]);FO('#A8302A');circ(0,0,22);FO('#F4EEDC',2.5);for(let k=0;k<8;k++){const a=k/8*Math.PI*2;circ(Math.cos(a)*13,Math.sin(a)*13,3);ctx.fillStyle='#3A2418';ctx.fill();}ctx.restore();
 P([[1010,880],[1040,920,1000,960],[1030,1000]],false);ctx.lineWidth=3.5;ctx.strokeStyle='#2A1A14';ctx.stroke();
 LS(1,10);rr(866,720,150,140,3);FO('#F4EEDC');LS(0);rr(866,720,150,36,3);FO('#B8302A',2.5);LT('НОЯБРЬ',941,746,20,'#fff','center',900);for(let r=0;r<3;r++)for(let c=0;c<5;c++)LT(String(r*5+c+11),886+c*28,782+r*24,16,'#3A2418','center',800);
 rr(230,880,50,70,6);FO('#F4F0E6');rr(246,894,18,24,3);FO('#DCD6C8',1.5);
 // пол: паркет ёлочкой, коврик, обувь, полоса света из кухни
 for(let r=0;r<12;r++)for(let c=-1;c<14;c++){ctx.save();ctx.translate(c*90+(r%2)*45,1500+r*40);P([[0,0],[90,0],[80,40],[-10,40]]);ctx.fillStyle=shade('#9A6A40',0.85+rnd(r*20+c)*0.3);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(60,30,10,0.45)';ctx.stroke();ctx.restore();}floorShadow(1500);
 LS(1,14,0,8,0.35);rr(340,1530,400,110,12);FO('#8C4A5C');LS(0);for(let k=0;k<8;k++)SO([[360+k*48,1540],[360+k*48,1630]],2.5,'rgba(255,230,190,0.25)');for(let k=0;k<12;k++){SO([[346+k*34,1640],[346+k*34,1660]],3,'#D8A848');}
 [[70,1640,'#C8302A'],[160,1660,'#C8302A'],[860,1660,'#2A2420'],[960,1650,'#2A2420'],[240,1730,'#E8B020']].forEach(([x,y,c])=>{LS(1,6,2,4,0.3);P([[x-46,y],[x+44,y],[x+60,y+30],[x-50,y+30]]);FO(c);LS(0);SO([[x-46,y+18],[x+56,y+18]],2.5,'rgba(255,255,255,0.45)');});
 ctx.fillStyle='rgba(255,226,150,0.22)';P([[0,1500],[130,1500],[340,1920],[0,1920]]);ctx.fill();LLi(60,1200,500,0.2);
 LLi(540,120,900,0.16);LAo();});}
const LOCS2=[['ДВЕРЬ КВ.37',L_door],['ПОЧТОВЫЕ ЯЩИКИ',L_mail],['ЛАВКА',L_bench],['ЛИФТ',L_lift],['ПРИХОЖАЯ',L_hall]];
render=function(t){ctx.setTransform(1,0,0,1,0,0);LOCS2[Math.min(4,Math.floor(t))][1]();};
// ===== ЛОКАЦИИ «СПИСОК» v2b — второй слой деталей поверх v2 =====
function web(x,y,s,fl){ctx.save();ctx.translate(x,y);ctx.scale(fl||1,1);ctx.strokeStyle='rgba(250,250,250,0.55)';ctx.lineWidth=1.5;for(let k=0;k<6;k++){const a=k/5*Math.PI/2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*s,Math.sin(a)*s);ctx.stroke();}for(let r=1;r<5;r++){ctx.beginPath();for(let k=0;k<6;k++){const a=k/5*Math.PI/2,rr2=s*r/5;k?ctx.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2):ctx.moveTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}ctx.stroke();}ctx.restore();}
function sticker(x,y,w,h,c,t,a,tc){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);LS(1,6,2,3,0.3);rr(-w/2,-h/2,w,h,4);FO(c,2);LS(0);if(t)LT(t,0,h*0.18,Math.min(h*0.5,22),tc||'#3A2418','center',900);ctx.restore();}
function sconce(x,y){LLi(x,y,260,0.35);LS(1,10,3,6,0.3);rr(x-14,y+20,28,20,4);FO('#C8A050');P([[x-40,y+20],[x-26,y-30],[x+26,y-30],[x+40,y+20]]);FO('#F4E6C0');LS(0);}
function shoe2(x,y,c,a){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);LS(1,6,2,4,0.3);P([[-44,0],[40,0],[56,26],[-48,26]]);FO(c);LS(0);SO([[-40,14],[50,14]],2.5,'rgba(255,255,255,0.45)');ctx.restore();}
function wrap(old,key,extra){return function(){cacheHi(key,()=>{old();extra();});};}
// 1. дверь
L_door=wrap(L_door,'M1b',()=>{
 web(0,0,150,1);web(W,0,120,-1);sconce(960,200);
 // бордюр-трафарет по линии панели
 for(let x=0;x<W;x+=60){ctx.save();ctx.translate(x+30,1030);ctx.fillStyle='rgba(78,132,120,0.6)';P([[0,-10],[10,0],[0,10],[-10,0]]);ctx.fill();ctx.restore();}
 // детский рисунок на двери, записка в щели, царапины
 ctx.save();ctx.translate(420,760);ctx.rotate(-0.06);LS(1,8,2,4,0.3);rr(-70,-60,140,120,2);FO('#FFFBEF',2);LS(0);P([[-40,30],[-40,-10],[0,-40],[40,-10],[40,30]]);ctx.lineWidth=4;ctx.strokeStyle='#C8302A';ctx.stroke();circ(36,-36,12);ctx.fillStyle='#F2C040';ctx.fill();LH('мама',0,52,22,'#2A3A7A');rr(-14,-66,28,12,2);ctx.fillStyle='rgba(240,230,200,0.8)';ctx.fill();ctx.restore();
 ctx.save();ctx.translate(856,700);ctx.rotate(0.2);rr(-6,-40,40,70,1);FO('#FFF9E6',2);for(let k=0;k<3;k++)SO([[2,-30+k*14],[28,-30+k*14]],1.5,'rgba(40,60,120,0.5)');ctx.restore();
 for(let k=0;k<6;k++)SO([[340+k*80,1560+rnd(k)*20],[360+k*80,1600]],2,'rgba(240,220,200,0.35)');
 // стопка газет, зонт, самокат детский, тапки-резинки
 for(let k=0;k<5;k++){ctx.save();ctx.translate(140,1640-k*12);ctx.rotate((rnd(k)-0.5)*0.15);rr(-80,-10,160,22,2);FO(k%2?'#E8E0C8':'#DCD2B8',2);ctx.restore();}LT('ВЕЧЕРКА',140,1588,16,'#3A2418','center',900);
 SO([[1010,1100],[990,1600]],6,'#2A2420');P([[960,1600],[1030,1600],[1000,1640]]);FO('#2A2420');P([[1010,1100],[980,1300],[1040,1300]]);FO('#4E7AA0');
 // перила лестницы справа внизу
 SO([[880,1500],[1080,1380]],16,'#7A4E2E');for(let k=0;k<4;k++)SO([[900+k*50,1490-k*30],[900+k*50,1620]],5,'#3A2E28');
 // моль у лампы, паук
 [[940,140],[990,170]].forEach(([x,y])=>{ell(x,y,8,5);ctx.fillStyle='#8A7A5A';ctx.fill();ell(x-6,y-4,6,3,-0.6);ctx.fill();ell(x+6,y-4,6,3,0.6);ctx.fill();});
 SO([[70,0],[70,90]],1.5,'rgba(250,250,250,0.7)');circ(70,96,7);ctx.fillStyle='#2A1A14';ctx.fill();
 // номер на стене и стрелка, розетка-звонок
 LH('35—38 ↑',200,980,34,'rgba(60,40,30,0.55)',0);});
// 2. ящики
L_mail=wrap(L_mail,'M2b',()=>{
 SO([[20,0],[20,1720]],22,'#C8C0B0');SO([[20,0],[20,1720]],2);for(let k=0;k<5;k++){rr(8,200+k*320,24,30,4);FO('#B0A898',2);}rr(0,900,60,40,6);FO('#C8302A',2);
 SO([[1060,0],[1060,1720]],8,'#F2EEE4');for(let k=0;k<8;k++)rr(1052,100+k*200,16,10,2),FO('#D8D2C2',1.5);
 // ручка на верёвочке, перчатка сверху, жвачка, черточки мелом
 SO([[980,180],[1000,420]],2,'#3A2418');ctx.save();ctx.translate(1000,440);ctx.rotate(0.4);rr(-5,-40,10,80,4);FO('#3E5070',2);ctx.restore();
 ctx.save();ctx.translate(300,166);LS(1,6,2,4,0.3);P([[-40,10],[-30,-20],[40,-20],[50,10]]);FO('#C8302A',2);LS(0);for(let k=0;k<4;k++)rr(-30+k*18,-40,12,24,5),FO('#C8302A',2);ctx.restore();
 circ(760,1110,10);ctx.fillStyle='#E88AA8';ctx.fill();circ(210,1430,8);ctx.fillStyle='#8AC8E8';ctx.fill();
 for(let k=0;k<4;k++)SO([[880+k*14,1580],[880+k*14,1630]],3,'rgba(255,255,255,0.8)');SO([[872,1630],[938,1580]],3,'rgba(255,255,255,0.8)');
 // объявление о ключах, наклейки
 sticker(560,1600,300,120,'#FFF6E0','',0.03);LT('ПОТЕРЯН КЛЮЧ',560,1584,22,'#B8302A','center',900);LT('от ящика №37',560,1612,20,'#3A2418','center',800);for(let k=0;k<6;k++){rr(430+k*44,1650,36,40,1);FO('#FFF6E0',1.5);}
 sticker(180,140,120,40,'#F2C040','ГАЗ',0.1);sticker(900,1530,90,90,'#8AC8E8','★',-0.2,'#B8302A');
 // паутина, тень человека справа (намёк)
 web(1080,1720,140,-1);ctx.save();ctx.globalAlpha=0.22;ctx.fillStyle='#1A0E08';ell(1110,560,70,90);ctx.fill();rr(1040,640,160,700,60);ctx.fill();P([[1040,500],[1180,500],[1150,450],[1070,450]]);ctx.fill();ctx.restore();
 // потёки ржавчины
 for(let k=0;k<10;k++){const x=120+rnd(k+40)*860,y=500+rnd(k+41)*900;SO([[x,y],[x+2,y+30+rnd(k)*40]],4,'rgba(150,80,30,0.35)');}});
// 3. лавка
L_bench=wrap(L_bench,'M3b',()=>{
 // водосточная труба, вентрешётка, табличка с адресом, фонарь над подъездом
 SO([[300,300],[300,1100]],16,'#8A9AA0');SO([[300,300],[300,1100]],2);P([[280,1100],[330,1100],[350,1130],[260,1130]]);FO('#8A9AA0');
 rr(760,760,80,60,4);FO('#B8B0A0');for(let k=0;k<5;k++)SO([[770,772+k*10],[830,772+k*10]],2);
 LS(1,8,2,4,0.3);rr(100,760,180,70,6);FO('#3E5A8A');LS(0);LT('САДОВАЯ',190,792,22,'#F4EEDC','center',900);LT('14',190,820,22,'#F4EEDC','center',900);
 SO([[540,300],[540,330]],4);circ(540,345,18);FO('#FFF2B8',3);LLi(540,345,160,0.5);
 // доска объявлений у двери
 LS(1,10);rr(720,560,0,0,0);LS(0);
 // граффити, мел на асфальте
 LH('Мирон+Лена',190,890,32,'rgba(40,40,120,0.6)',-0.04);
 ctx.save();ctx.strokeStyle='rgba(255,255,255,0.8)';ctx.lineWidth=5;circ(560,1840,40);ctx.stroke();for(let k=0;k<8;k++){const a=k/8*Math.PI*2;ctx.beginPath();ctx.moveTo(560+Math.cos(a)*50,1840+Math.sin(a)*50);ctx.lineTo(560+Math.cos(a)*70,1840+Math.sin(a)*70);ctx.stroke();}
 ctx.beginPath();ctx.moveTo(880,1900);ctx.lineTo(880,1830);ctx.lineTo(930,1790);ctx.lineTo(980,1830);ctx.lineTo(980,1900);ctx.closePath();ctx.stroke();ctx.restore();
 // лужа с отражением, самокат, спящая собака, воробей на лавке, мяч
 ell(380,1780,160,34);ctx.fillStyle='rgba(240,190,140,0.55)';ctx.fill();ell(380,1780,160,34);ctx.lineWidth=2;ctx.strokeStyle='rgba(90,58,40,0.5)';ctx.stroke();
 ctx.save();ctx.translate(980,1360);SO([[-60,0],[60,0]],10,'#C8302A');SO([[50,0],[30,-150]],8,'#8A8A90');SO([[10,-150],[50,-150]],8,'#2A2420');[[-60,10],[60,10]].forEach(([dx,dy])=>{circ(dx,dy,16);FO('#2A2420',2.5);});ctx.restore();
 ctx.save();ctx.translate(140,1560);LS(1,8,2,4,0.3);ell(0,0,90,36);FO('#C8A070',3);LS(0);circ(-80,-14,30);FO('#C8A070',3);P([[-100,-30],[-118,-6],[-96,-6]]);FO('#8A6A44',2);SO([[-92,-14],[-76,-12]],2.5);SO([[90,0],[130,10]],8,'#C8A070');for(let k=0;k<3;k++)LT('z',-40+k*20,-50-k*20,20+k*4,'#3A2418','center',900);ctx.restore();
 ctx.save();ctx.translate(820,1176);ell(0,0,16,11);FO('#A07A50',2);circ(12,-8,8);FO('#A07A50',1.5);P([[20,-8],[28,-6],[20,-4]]);FO('#E8A030',1);ctx.restore();
 circ(700,1700,30);FO('#E8402A',3);SO([[672,1700],[728,1700]],3,'#F4EEDC');
 // провода над двором, птицы
 SO([[0,120],[540,180],[1080,110]],3,'#3A2418');[[220,148],[260,152],[300,156]].forEach(([x,y])=>{ell(x,y-8,9,7);ctx.fillStyle='#3A2418';ctx.fill();});});
// 4. лифт
L_lift=wrap(L_lift,'M4b',()=>{
 web(0,0,170,1);web(W,1092,-1,1);
 // наклейки, теги, номера
 sticker(160,640,180,70,'#F2E08A','ГРУЗЧИКИ',-0.05);sticker(160,740,180,60,'#E8BEB8','ДОСТАВКА',0.04);sticker(900,1120,160,60,'#BED8E8','8-916-...',0.06);
 LH('Таня + Мирон',150,560,32,'rgba(40,40,120,0.6)',0.04);LH('VITYA',160,880,40,'rgba(30,30,30,0.6)',-0.1);
 // табличка про отключение, щиток, плитка отбитая
 LS(1,8);rr(870,660,170,110,4);FO('#F4EEDC');LS(0);LT('ЛИФТ НЕ',955,694,18,'#B8302A','center',900);LT('РАБОТАЕТ',955,716,18,'#B8302A','center',900);LT('с 23:00',955,746,18,'#3A2418','center',800);
 for(let k=0;k<3;k++){const x=80+k*360,y=980+k*30;P([[x,y],[x+60,y-10],[x+70,y+40],[x+10,y+50]]);ctx.fillStyle='#C8B898';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=BO;ctx.stroke();}
 // коляска у мусоропровода, лист бумаги на полу, окурок нет — фантик
 ctx.save();ctx.translate(140,1560);LS(1,10,3,6,0.35);rr(-80,-130,160,100,30);FO('#8C4A5C');LS(0);P([[-80,-80],[-60,-160],[30,-160]]);FO('#6E3A4A',2.5);[[-50,0],[50,0]].forEach(([dx])=>{circ(dx,0,26);FO('#2A2420',3);circ(dx,0,8);FO('#8A8278',2);});SO([[80,-100],[120,-170]],6);ctx.restore();
 ctx.save();ctx.translate(560,1760);ctx.rotate(-0.15);LS(1,8,2,4,0.35);rr(-80,-60,160,120,2);FO('#FFF9E6',2);LS(0);for(let k=0;k<5;k++)SO([[-60,-30+k*18],[60,-30+k*18]],2,'rgba(40,60,120,0.45)');LH('37 —',-20,-36,24,'#B8302A');ctx.restore();
 ctx.save();ctx.translate(980,1840);ctx.rotate(0.6);rr(-20,-8,40,16,3);FO('#E8402A',1.5);ctx.restore();});
// 5. прихожая
L_hall=wrap(L_hall,'M5b',()=>{
 sconce(160,180);
 // фото в рамках, полка с кошкой-копилкой
 [[880,180,'#8AA0B8'],[1000,200,'#C8A878']].forEach(([x,y,c],i)=>{LS(1,8,2,4,0.3);rr(x-50,y-60,100,120,4);FO('#7A5034',3);LS(0);rr(x-38,y-48,76,96,2);ctx.fillStyle=c;ctx.fill();circ(x,y-12,16);ctx.fillStyle='#F0D2B4';ctx.fill();rr(x-24,y+8,48,40,10);ctx.fillStyle=i?'#4A5A7A':'#C8302A';ctx.fill();});
 // ключница с ключами
 LS(1,8);rr(250,740,90,60,6);FO('#7A5034');LS(0);LT('КЛЮЧИ',295,766,14,'#F4EEDC','center',900);[[270,820],[300,826],[326,818]].forEach(([x,y],i)=>{SO([[x,800],[x,y]],2);circ(x,y+10,10);FO(['#D8B048','#C8C0B0','#D8B048'][i],2);});
 // обувница, тапки, сумка с продуктами, рюкзак Тимура
 LS(1,14);rr(30,1360,240,140,6);FO('#7A5034');LS(0);for(let k=0;k<2;k++)SO([[40,1400+k*46],[260,1400+k*46]],3);shoe2(90,1390,'#4E7AA0');shoe2(200,1390,'#8C4A5C');shoe2(100,1436,'#2A2420');shoe2(210,1436,'#C8302A');
 ctx.save();ctx.translate(820,1440);LS(1,10,3,6,0.35);P([[-60,0],[60,0],[70,-110],[-70,-110]]);FO('#3E8070',3);LS(0);SO([[-40,-110],[-20,-170],[20,-170],[40,-110]],5);circ(-20,-120,22);FO('#F09030',2);rr(10,-150,24,50,6);FO('#E8E0C8',2);P([[30,-130],[60,-170],[40,-120]]);FO('#5E8A44',2);ctx.restore();
 ctx.save();ctx.translate(990,1440);LS(1,12,3,6,0.35);rr(-60,-150,120,150,24);FO('#C2382E',3);LS(0);rr(-40,-90,80,50,10);FO('#A8302A',2.5);SO([[-40,-150],[-30,-200],[30,-200],[40,-150]],6);ctx.restore();
 // кошка спит на коврике
 ctx.save();ctx.translate(560,1580);LS(1,8,2,4,0.3);ell(0,0,70,32);FO('#8A8A90',3);LS(0);circ(-56,-10,26);FO('#8A8A90',3);P([[-72,-28],[-68,-50],[-58,-32]]);FO('#8A8A90',2);P([[-46,-30],[-40,-50],[-34,-30]]);FO('#8A8A90',2);SO([[-66,-10],[-58,-8]],2.5);SO([[-50,-10],[-42,-8]],2.5);SO([[70,0],[96,-20],[90,-40]],10,'#8A8A90');ctx.restore();
 // счётчик/звонок над дверью, детский рисунок у зеркала, термометр
 rr(820,700,0,0,0);LS(1,6,2,3,0.3);rr(250,620,50,90,8);FO('#F4EEDC',2);LS(0);SO([[275,630],[275,690]],4,'#E8402A');for(let k=0;k<6;k++)SO([[262,636+k*10],[270,636+k*10]],1.5);
 ctx.save();ctx.translate(950,1260);ctx.rotate(0.05);LS(1,8,2,4,0.3);rr(-60,-50,120,100,2);FO('#FFFBEF',2);LS(0);circ(-10,0,24);ctx.lineWidth=4;ctx.strokeStyle='#F2C040';ctx.stroke();P([[20,30],[40,-20],[60,30]]);ctx.lineWidth=4;ctx.strokeStyle='#3E8A54';ctx.stroke();ctx.restore();
 web(W,0,110,-1);});
