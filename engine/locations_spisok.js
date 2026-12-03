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
