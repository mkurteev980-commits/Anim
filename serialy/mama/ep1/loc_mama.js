// ===== ЛОКАЦИИ «МАМА НЕ МАМА» (правила v2: узоры везде, тонкая коричневая обводка фона, мягкие тени, тёплая палитра) =====
// нужны хелперы из novyi/locations2.js (FO, SO, LT, LH, LS, LClip, wpFlower, wpStripes, tileWall, floorChk, LWood, LLi, LAo, floorShadow, LPlant)
function dotsCloth(path,base,dot,step){path();FO(base);ctx.save();path();ctx.clip();for(let y=-40;y<H+40;y+=step)for(let x=-40;x<W+40;x+=step){circ(x+((y/step|0)%2?step/2:0),y,step*0.16);ctx.fillStyle=dot;ctx.fill();}ctx.restore();}
function checkCloth(path,base,c,step){path();FO(base);ctx.save();path();ctx.clip();for(let y=-40;y<H+40;y+=step){ctx.fillStyle=c;ctx.fillRect(0,y,W,step*0.4);}for(let x=0;x<W;x+=step){ctx.fillStyle=c;ctx.fillRect(x,0,step*0.4,H);}ctx.restore();}
function parquet(y0,base){for(let r=0;y0+r*40<H;r++)for(let c=-1;c<14;c++){ctx.save();ctx.translate(c*90+(r%2)*45,y0+r*40);P([[0,0],[90,0],[80,40],[-10,40]]);ctx.fillStyle=shade(base,0.85+rnd(r*20+c)*0.3);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(60,30,10,0.45)';ctx.stroke();ctx.restore();}floorShadow(y0);}
function frameP(x,y,w,h,fc,fn){LS(1,12,4,8,0.35);rr(x,y,w,h,4);FO(fc,3);LS(0);rr(x+12,y+12,w-24,h-24,2);FO('#F4EEDC',2);LClip(x+12,y+12,w-24,h-24,fn);}
function jar(x,y,w,h,c,lid){rr(x,y,w,h,10);FO('rgba(230,240,240,0.85)',2.5);rr(x+5,y+h*0.35,w-10,h*0.6,8);ctx.fillStyle=c;ctx.fill();rr(x-3,y-12,w+6,16,4);FO(lid||'#C8302A',2.5);ctx.fillStyle='rgba(255,255,255,0.5)';ctx.fillRect(x+6,y+8,5,h-20);}
function clockW(x,y,r,hh,mm,face){LS(1,12);circ(x,y,r);FO(face||'#F4EEDC',5);LS(0);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;SO([[x+Math.cos(a)*r*0.78,y+Math.sin(a)*r*0.78],[x+Math.cos(a)*r*0.9,y+Math.sin(a)*r*0.9]],4);}
 const ha=Math.PI*1.5+Math.PI*2*((hh%12+mm/60)/12),ma=Math.PI*1.5+Math.PI*2*(mm/60);SO([[x,y],[x+Math.cos(ha)*r*0.5,y+Math.sin(ha)*r*0.5]],8,'#3A2418');SO([[x,y],[x+Math.cos(ma)*r*0.76,y+Math.sin(ma)*r*0.76]],5,'#3A2418');circ(x,y,7);FO('#B8302A',2);}
// ---------- ПРИХОЖАЯ (ночь): берём прихожую v2, часы 00:00, мамин плащ на вешалке
function L_hallM(){cacheHi('MH',()=>{L_hall();
 wpFlower(450,30,180,180,'#F0E0BC','rgba(200,90,70,0.45)','rgba(90,140,90,0.6)',110);clockW(540,120,74,0,0);
 LS(1,16);P([[26,346],[110,346],[132,840],[6,840]]);FO('#2E7A80');LS(0);SO([[68,356],[68,830]],3);[[52,480],[52,600],[52,720]].forEach(([x,y])=>{circ(x,y,8);FO('#D8A848',2);});
 rr(830,1240,200,240,18);FO('#C8302A',4);[[880,1240],[980,1240]].forEach(([x])=>SO([[x,1240],[x,1480]],4,'rgba(0,0,0,0.25)'));rr(870,1280,70,46,4);FO('#F2EAD6',2);LT('SU',905,1312,22,'#3A2418','center',900);circ(860,1490,16);FO('#2A2420');circ(1000,1490,16);FO('#2A2420');
 });}
// ---------- КУХНЯ (утро)
function L_kitchen(){cacheHi('MK',()=>{
 wpFlower(0,0,W,1120,'#DCEBDD','rgba(220,120,90,0.42)','rgba(90,150,110,0.5)',96);
 // окно с занавесками в горох, горшки
 rr(40,180,300,520,6);FO('#F4EEE0',4);const g=ctx.createLinearGradient(0,200,0,680);g.addColorStop(0,'#BFE0F2');g.addColorStop(1,'#F2E8C8');ctx.fillStyle=g;ctx.fillRect(58,198,264,484);
 for(let i=0;i<6;i++){circ(90+i*44,560+Math.sin(i)*30,50);ctx.fillStyle=i%2?'#8AB878':'#7AA868';ctx.fill();}SO([[190,700],[200,520],[150,430]],10,'#7A5034');SO([[200,520],[260,460]],8,'#7A5034');
 rr(58,198,264,484,2);ctx.lineWidth=3;ctx.strokeStyle=BO;ctx.stroke();SO([[190,198],[190,682]],8,'#F4EEE0');SO([[58,440],[322,440]],8,'#F4EEE0');
 const cur=s=>()=>P(s>0?[[350,150],[260,150],[280,420],[330,720],[372,720]]:[[30,150],[120,150],[100,420],[50,720],[8,720]]);[-1,1].forEach(s=>dotsCloth(cur(s),'#C8302A','rgba(255,240,220,0.85)',34));
 rr(10,140,370,22,8);FO('#7A5034');rr(20,700,350,30,6);FO('#F4EEE0');LPlant(110,700,'#C9643E',2);LPlant(270,700,'#3E7A8A',1);
 clockW(190,80,52,8,15);
 // верхние шкафы со стеклом и банками
 for(let i=0;i<3;i++){const x=392+i*224;LS(1,16,4,10,0.35);rr(x,60,212,410,6);FO('#C8925A',3.5);LS(0);LWood(x+6,66,200,398,'#C8925A',10,i*9);rr(x+24,90,164,250,4);FO('#CFE3E8',2.5);
  jar(x+36,140,40,70,['#E8B020','#8A5A30','#C8302A'][i]);jar(x+92,150,40,60,['#F2EAD6','#6A8A40','#E8862A'][i],'#3E7A8A');jar(x+140,130,34,80,['#7A3A2A','#F2D040','#F2EAD6'][i]);SO([[x+30,220],[x+180,220]],5,'#A87848');
  jar(x+40,250,46,76,['#B85A3A','#E8DCC0','#4A7A3A'][i],'#E8B020');jar(x+110,262,56,64,['#F2C040','#C84A3A','#8A6A4A'][i]);
  ctx.fillStyle='rgba(255,255,255,0.35)';P([[x+30,96],[x+70,96],[x+40,330],[x+28,330]]);ctx.fill();circ(x+(i===1?30:180),400,9);FO('#D8A848',2);}
 // кафель, крючки с половником, полка со специями
 tileWall(372,480,708,620,'#F4EEE0','#7AB0B8',62);ctx.fillStyle='rgba(0,0,0,0.08)';ctx.fillRect(372,480,708,14);
 rr(420,520,300,14,4);FO('#7A5034');[[450,'#3A2418'],[520,'#8A8A90'],[590,'#C8302A'],[660,'#3A2418']].forEach(([x,c],i)=>{circ(x,544,6);FO('#D8A848',1.5);SO([[x,544],[x,640+i*10]],6,c);if(i%2)ell(x,650+i*10,20,14);else rr(x-14,640+i*10,28,40,6);FO(c,2.5);});
 rr(760,620,280,16,4);FO('#7A5034');[0,1,2,3,4].forEach(k=>jar(780+k*52,560,34,54,['#C8302A','#E8B020','#4A7A3A','#8A5A30','#F2EAD6'][k],'#2A2420'));
 // столешница, ящики, плита, чайник в горох, хлебница, фрукты
 LS(1,18,0,8,0.3);rr(0,1100,1080,52,6);FO('#E8DCC4',3.5);LS(0);
 for(let c=0;c<3;c++)for(let r=0;r<2;r++){const x=14+c*262,y=1162+r*196;rr(x,y,250,184,6);FO('#E2A84E',3);LWood(x+6,y+6,238,172,'#E2A84E',6,c*5+r);rr(x+90,y+30,70,16,8);FO('#D8C8A8',2.5);}
 rr(800,1086,280,30,4);FO('#3A3A40',3);[[870,1100],[1010,1100]].forEach(([x,y])=>{ell(x,y,56,10);FO('#1E1E22',2);});
 rr(812,1160,256,400,8);FO('#F2ECE0',3.5);rr(840,1240,200,220,10);FO('#2A2A30',3);ctx.fillStyle='rgba(255,180,90,0.25)';rr(850,1250,180,200,8);ctx.fill();for(let k=0;k<4;k++){circ(850+k*60,1196,14);FO('#8A8A90',2);}
 LS(1,10,4,6,0.35);ell(1010,1076,80,22);FO('#3A3A40',3);rr(930,1040,160,40,8);FO('#3A3A40',3);rr(1080,1050,90,14,6);FO('#2A2420');LS(0);
 ctx.save();ctx.translate(560,1010);LS(1,12,4,8,0.35);P([[-70,90],[-80,10],[-40,-40],[40,-40],[80,10],[70,90]]);FO('#C8302A',3.5);LS(0);ctx.save();P([[-70,90],[-80,10],[-40,-40],[40,-40],[80,10],[70,90]]);ctx.clip();for(let y=-40;y<100;y+=26)for(let x=-90;x<90;x+=26){circ(x+((y/26|0)%2?13:0),y,5);ctx.fillStyle='rgba(255,255,255,0.85)';ctx.fill();}ctx.restore();P([[78,0],[130,-30],[120,-14],[80,30]]);FO('#C8302A',3);rr(-30,-62,60,24,8);FO('#2A2420');ctx.restore();
 LS(1,12);rr(110,980,220,120,30);FO('#7A5034',3.5);LS(0);rr(120,990,200,40,20);FO('#8A6040',2);LT('ХЛЕБ',220,1076,30,'#F2D040','center',900);
 ell(720,1086,80,22);FO('#F4EEE0',3);[[690,1056,'#C8302A'],[730,1050,'#8AB040'],[760,1064,'#F2C040'],[710,1070,'#E8862A']].forEach(([x,y,c])=>{circ(x,y,26);FO(c,3);SO([[x,y-24],[x+4,y-36]],4,'#5A3A28');});
 // пол, луч, края
 floorChk(1560,'#C8573E','#F0E2C4',96);floorShadow(1560);
 ctx.fillStyle='rgba(255,240,190,0.16)';P([[322,200],[322,690],[760,1920],[1080,1920],[1080,1560]]);ctx.fill();LLi(190,440,700,0.3,'255,240,190');LAo();});}
// ---------- ХОЛОДИЛЬНИК крупно (магниты, рисунок, список, фото-поляроид)
const PHOTO=[360,1010,360,400];
function L_fridge(){cacheHi('MF',()=>{
 wpFlower(0,0,W,H,'#DCEBDD','rgba(220,120,90,0.42)','rgba(90,150,110,0.5)',96);
 LS(1,30,8,14,0.4);rr(110,-60,860,2100,70);FO('#F4EEE2',5);LS(0);ctx.fillStyle='rgba(0,0,0,0.06)';ctx.fillRect(830,-60,140,2100);SO([[110,560],[970,560]],5);
 [[880,140,300],[880,700,520]].forEach(([x,y,h])=>{LS(1,10,4,6,0.35);rr(x,y,40,h,20);FO('#C8C8CC',3);LS(0);ctx.fillStyle='rgba(255,255,255,0.6)';rr(x+8,y+12,8,h-24,4);ctx.fill();});
 // буквы-магниты СОНЯ, фрукты
 [['С','#C8302A'],['О','#E8B020'],['Н','#3E7A8A'],['Я','#4A8A50']].forEach(([s,c],i)=>{ctx.save();ctx.translate(230+i*90,200+(i%2)*24);ctx.rotate((i-1.5)*0.12);LS(1,8,2,5,0.35);ctx.font='900 92px Montserrat';ctx.fillStyle=c;ctx.textAlign='center';ctx.fillText(s,0,0);LS(0);ctx.lineWidth=3;ctx.strokeStyle=BO;ctx.strokeText(s,0,0);ctx.restore();});
 [[640,170,'#C8302A'],[740,230,'#F2D040'],[690,320,'#8AB040']].forEach(([x,y,c],i)=>{LS(1,8,2,5,0.35);circ(x,y,34);FO(c,3);LS(0);SO([[x,y-32],[x+8,y-50]],5,'#4A7A3A');circ(x-10,y-10,7);ctx.fillStyle='rgba(255,255,255,0.5)';ctx.fill();});
 // детский рисунок: дом, мама, папа, кот
 ctx.save();ctx.translate(300,420);ctx.rotate(-0.06);LS(1,10,3,6,0.3);rr(-130,-100,260,200,2);FO('#FFF9E6',2.5);LS(0);P([[-90,60],[-90,0],[-50,-40],[-10,0],[-10,60]]);ctx.lineWidth=4;ctx.strokeStyle='#C8302A';ctx.stroke();circ(80,-60,22);ctx.strokeStyle='#E8B020';ctx.stroke();
 [[20,'#2E7A80'],[60,'#4A6A9A'],[100,'#D84A3A']].forEach(([x,c],i)=>{circ(x,10-i*0,12);ctx.strokeStyle=c;ctx.stroke();SO([[x,22],[x,60]],4,c);});circ(-40,80,8);ctx.fillStyle='#E8862A';ctx.fill();ctx.restore();circ(300,330,14);FO('#3E7A8A',2.5);
 // список покупок
 ctx.save();ctx.translate(720,880);ctx.rotate(0.05);LS(1,10,3,6,0.3);rr(-110,-150,220,300,2);FO('#FFF9E6',2.5);LS(0);for(let k=0;k<8;k++)SO([[-96,-100+k*32],[96,-100+k*32]],1.5,'rgba(60,90,160,0.35)');
 ['молоко','хлеб','яйца','корм Прянику','батарейки'].forEach((s,i)=>LH(s,0,-80+i*34,30,'#2A3A7A',0));ctx.restore();circ(720,740,14);FO('#E8B020',2.5);
 // расписание
 ctx.save();ctx.translate(250,760);ctx.rotate(0.04);LS(1,10,3,6,0.3);rr(-100,-110,200,220,2);FO('#F4E8D0',2.5);LS(0);LT('РАСПИСАНИЕ',0,-80,20,'#B8302A','center',900);for(let r=0;r<5;r++){SO([[-86,-60+r*34],[86,-60+r*34]],1.5,'rgba(90,58,40,0.5)');LH(['матем.','рус.','англ.','физра','музыка'][r],-30,-66+r*34+28,24,'#2A3A7A');}ctx.restore();circ(250,650,13);FO('#C8302A',2.5);
 // поляроид
 LS(1,16,6,10,0.4);rr(330,980,420,540,4);FO('#FBF7EE',3);LS(0);rr(PHOTO[0],PHOTO[1],PHOTO[2],PHOTO[3],2);ctx.lineWidth=3;ctx.strokeStyle=BO;ctx.stroke();LH('Мы! лето 2025 ♥',540,1480,40,'#2A3A7A',-0.02);
 circ(540,990,22);FO('#C8302A',3);circ(534,984,6);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();
 // магнит-открытка, записка «не забудь»
 ctx.save();ctx.translate(250,1620);ctx.rotate(-0.08);LS(1,10,3,6,0.3);rr(-110,-70,220,140,4);FO('#3E7A8A',2.5);LS(0);LT('СОЧИ',0,10,44,'#F2D040','center',900);ctx.restore();
 ctx.save();ctx.translate(800,1640);ctx.rotate(0.07);LS(1,10,3,6,0.3);rr(-90,-80,180,160,2);FO('#F2D040',2.5);LS(0);LH('Соня,',0,-30,34,'#2A3A7A');LH('суп в',0,4,34,'#2A3A7A');LH('кастрюле!',0,38,34,'#2A3A7A');ctx.restore();
 LLi(300,200,900,0.18);LAo();});}
// ---------- КОСЯК ДВЕРИ: отметки роста (15 лет)
function L_marks(){cacheHi('MM',()=>{
 wpFlower(0,0,W,H,'#F0E0BC','rgba(200,90,70,0.45)','rgba(90,140,90,0.6)',110);
 LS(1,24,8,0,0.35);rr(380,-20,320,1980,4);FO('#F4F0E4',4);LS(0);rr(400,-20,280,1980,2);ctx.lineWidth=2;ctx.strokeStyle='rgba(90,58,40,0.4)';ctx.stroke();
 ctx.fillStyle='#3A3040';ctx.fillRect(700,-20,380,1980);ctx.fillStyle='rgba(255,220,150,0.12)';ctx.fillRect(700,-20,380,1980);LWood(712,-20,368,1980,'#7A5432',30,77);
 const M=[[260,'МАМА · въехали!','2011','#B8302A'],[760,'Соня 12 л.','2025','#2A3A7A'],[880,'Соня 10 л.','2023','#2A3A7A'],[1010,'Соня 8 л.','2021','#2A3A7A'],[1150,'Соня 6 л.','2019','#2A3A7A'],[1300,'Соня 4 г.','2017','#2A3A7A'],[1460,'Соня 2 г.','2015','#2A3A7A']];
 M.forEach(([y,s,yr,c],i)=>{SO([[410,y],[640,y]],5,c);LH(s,525,y-16,i?38:40,c,-0.02);LH(yr,600,y+36,30,'rgba(60,40,30,0.7)',0.02);});
 rr(420,1560,240,70,4);FO('#E8DCC0',2);LT('←  15 ЛЕТ  →',540,1606,30,'#5A3A28','center',900);
 LPlant(200,1900,'#C9643E',2);parquet(1760,'#9A6A40');LLi(540,500,900,0.2);LAo();});}
// ---------- ГОСТИНАЯ (вечер): диван, торшер, тёмный проём слева
function L_living(){cacheHi('ML',()=>{
 wpStripes(0,0,W,1500,'#E9D2B0','rgba(170,110,60,0.22)',70);for(let y=80;y<1500;y+=150)for(let x=35;x<W;x+=140){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(160,70,60,0.28)';for(let k=0;k<4;k++){const a=k*Math.PI/2;circ(Math.cos(a)*8,Math.sin(a)*8,6);ctx.fill();}ctx.restore();}
 // проём в тёмный коридор
 rr(40,260,300,1260,4);FO('#7A5034',4);const g=ctx.createLinearGradient(60,0,320,0);g.addColorStop(0,'#14101A');g.addColorStop(1,'#2A2230');ctx.fillStyle=g;ctx.fillRect(62,282,256,1218);ctx.fillStyle='rgba(255,220,150,0.06)';P([[62,1500],[318,1500],[318,1360],[62,1440]]);ctx.fill();
 // картины, полка с книгами, бра
 frameP(420,180,240,300,'#B8873A',()=>{ctx.fillStyle='#BFE0F2';ctx.fillRect(420,180,240,300);ctx.fillStyle='#4A8A60';P([[420,400],[500,320],[580,380],[660,300],[660,480],[420,480]]);ctx.fill();circ(600,240,24);ctx.fillStyle='#F2D040';ctx.fill();});
 frameP(700,240,170,210,'#5A3A28',()=>{ctx.fillStyle='#F2E2C8';ctx.fillRect(700,240,170,210);circ(785,330,40);ctx.fillStyle='#E8862A';ctx.fill();P([[760,300],[770,270],[780,300]]);ctx.fill();P([[790,300],[800,270],[810,300]]);ctx.fill();});
 LS(1,16);rr(900,160,170,24,4);FO('#7A5034');rr(900,420,170,24,4);FO('#7A5034');LS(0);for(let s=0;s<2;s++)for(let k=0;k<6;k++){rr(910+k*26,160+s*260-110+((k*7)%3)*8,22,110-((k*7)%3)*8,3);FO(['#C8302A','#3E7A8A','#E8B020','#4A8A50','#8C4A5C','#F2EAD6'][(k+s*2)%6],2);}
 // диван горчичный в узор, подушки, плед в клетку
 LS(1,26,0,14,0.4);rr(360,1020,720,300,40);FO('#C89A30',4);LS(0);ctx.save();rr(360,1020,720,300,40);ctx.clip();for(let y=1020;y<1330;y+=44)for(let x=360;x<1090;x+=44){ctx.save();ctx.translate(x+((y/44|0)%2?22:0),y);ctx.fillStyle='rgba(120,70,20,0.25)';P([[0,-8],[8,0],[0,8],[-8,0]]);ctx.fill();ctx.restore();}ctx.restore();
 rr(340,1220,760,220,30);FO('#B8882A',4);rr(330,1100,70,340,30);FO('#A87820',4);rr(1040,1100,70,340,30);FO('#A87820',4);SO([[720,1230],[720,1430]],3);
 [[470,1150,'#C8302A'],[930,1150,'#3E7A8A']].forEach(([x,y,c],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(i?0.15:-0.15);rr(-80,-70,160,140,30);FO(c,3.5);ctx.save();rr(-80,-70,160,140,30);ctx.clip();for(let k=-3;k<4;k++)SO([[k*30,-80],[k*30+40,80]],6,'rgba(255,255,255,0.25)');ctx.restore();ctx.restore();});
 checkCloth(()=>P([[780,1210],[1060,1190],[1080,1460],[820,1470]]),'#8C4A5C','rgba(255,230,200,0.3)',36);
 rr(380,1440,30,70,6);FO('#5A3A28');rr(1030,1440,30,70,6);FO('#5A3A28');
 // торшер справа, журнальный столик, ковёр
 parquet(1500,'#9A6A40');
 LS(1,20,0,10,0.35);ell(560,1700,420,110);FO('#B8483A',4);LS(0);ell(560,1700,330,80);ctx.lineWidth=6;ctx.strokeStyle='#E8C890';ctx.stroke();ell(560,1700,220,50);ctx.strokeStyle='#3E7A8A';ctx.stroke();
 LS(1,14);rr(420,1560,300,30,8);FO('#7A5034');LS(0);rr(440,1590,20,110,4);FO('#5A3A28');rr(680,1590,20,110,4);FO('#5A3A28');rr(470,1520,90,40,6);FO('#E8DCC0',2.5);circ(640,1536,26);FO('#F4EEE0',2.5);SO([[620,1520],[600,1490]],6,'#C8C2B4');
 LPlant(1000,1560,'#3E7A8A',1);
 LLi(860,700,700,0.25);LAo();});}
// ---------- КОМНАТА СОНИ (ночь): окно со снегом, кровать, тумбочка
function L_room(){cacheHi('MR',()=>{
 ctx.fillStyle='#283252';ctx.fillRect(0,0,W,1400);for(let y=40;y<1400;y+=90)for(let x=30;x<W;x+=90){const xx=x+((y/90|0)%2?45:0);ctx.save();ctx.translate(xx,y);ctx.fillStyle='rgba(240,220,150,0.22)';P([[0,-10],[3,-3],[10,0],[3,3],[0,10],[-3,3],[-10,0],[-3,-3]]);ctx.fill();ctx.restore();}
 rr(60,160,420,560,6);FO('#C8BCA8',4);const g=ctx.createLinearGradient(0,180,0,700);g.addColorStop(0,'#0E1430');g.addColorStop(1,'#2A3460');ctx.fillStyle=g;ctx.fillRect(78,178,384,524);circ(370,280,46);ctx.fillStyle='#F4EED0';ctx.fill();circ(352,268,40);ctx.fillStyle='#1A2244';ctx.fill();
 for(let i=0;i<8;i++){ctx.fillStyle=`rgba(255,${200+i*5},120,0.9)`;rr(100+i*44,560+(i%3)*40,30,120,2);ctx.fill();}ctx.fillStyle='#141A34';ctx.fillRect(78,640,384,62);
 SO([[270,178],[270,702]],8,'#C8BCA8');SO([[78,440],[462,440]],8,'#C8BCA8');rr(40,700,460,30,6);FO('#C8BCA8');
 [-1,1].forEach(s=>dotsCloth(()=>P(s>0?[[510,140],[420,140],[440,420],[470,760],[530,760]]:[[30,140],[120,140],[100,420],[60,760],[10,760]]),'#5A4A8A','rgba(240,220,150,0.55)',32));rr(20,128,500,22,8);FO('#7A5034');
 for(let k=0;k<14;k++){const x=40+k*70,y=110+Math.sin(k*0.9)*18;SO([[x,y],[x+70,110+Math.sin((k+1)*0.9)*18]],2,'#1A1A1A');circ(x+35,y+16,9);ctx.fillStyle=['#F23B2E','#F2D040','#3EC8A0','#4A8AF2'][k%4];ctx.fill();LLi(x+35,y+16,40,0.35,['242,59,46','242,208,64','62,200,160','74,138,242'][k%4]);}
 // постеры, полка с игрушками
 ctx.save();ctx.translate(700,400);ctx.rotate(0.04);LS(1,10,3,6,0.4);rr(-130,-170,260,340,3);FO('#3E7A8A',2.5);LS(0);circ(0,-30,80);ctx.fillStyle='#F2D040';ctx.fill();LT('КОСМОС',0,130,40,'#F4EEDC','center',900);ctx.restore();
 ctx.save();ctx.translate(950,330);ctx.rotate(-0.05);LS(1,10,3,6,0.4);rr(-100,-130,200,260,3);FO('#C8302A',2.5);LS(0);circ(0,-20,50);ctx.fillStyle='#F4EEDC';ctx.fill();P([[-30,-60],[-20,-90],[-6,-62]]);ctx.fill();P([[6,-62],[20,-90],[30,-60]]);ctx.fill();ctx.restore();
 LS(1,14);rr(600,700,440,22,4);FO('#7A5034');LS(0);circ(660,650,44);FO('#A8703A',3);circ(630,615,16);FO('#A8703A',3);circ(690,615,16);FO('#A8703A',3);circ(660,660,16);FO('#E8C890',2);
 [[760,'#4A8A50'],[800,'#E8B020'],[840,'#8C4A5C'],[880,'#3E7A8A'],[920,'#F2EAD6']].forEach(([x,c],i)=>{rr(x,700-90-(i%2)*14,34,90+(i%2)*14,3);FO(c,2);});ctx.save();ctx.translate(990,660);ctx.rotate(-0.3);rr(-20,-40,40,80,3);FO('#C8302A',2);ctx.restore();
 // кровать, одеяло пэчворк, подушка, тумбочка с лампой
 LS(1,24,0,10,0.4);rr(40,980,720,120,30);FO('#8A5A34',4);LS(0);LWood(52,992,696,96,'#8A5A34',8,31);
 rr(20,1160,800,360,24);FO('#E8E0D0',4);
 const q=()=>P([[0,1250],[800,1230],[840,1600],[0,1640]]);q();FO('#C8302A',4);ctx.save();q();ctx.clip();for(let r=0;r<6;r++)for(let c=0;c<10;c++){const cols=['#C8302A','#E8B020','#3E7A8A','#F2EAD6','#4A8A50','#8C4A5C'];ctx.fillStyle=cols[(r*3+c*2)%6];ctx.fillRect(c*90,1230+r*70,90,70);ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.setLineDash([8,8]);ctx.lineWidth=3;ctx.strokeRect(c*90+6,1236+r*70,78,58);ctx.setLineDash([]);}ctx.restore();
 rr(80,1110,280,130,50);FO('#F4EEE0',4);SO([[120,1170],[300,1160]],3,'rgba(90,58,40,0.3)');
 LS(1,20);rr(820,1160,240,360,8);FO('#7A5432',4);LS(0);LWood(828,1168,224,344,'#7A5432',10,51);rr(840,1240,200,110,4);FO('#6A4628',2.5);circ(940,1295,9);FO('#D8A848',2);
 rr(890,1040,100,16,6);FO('#E8DCC0',2.5);SO([[940,1040],[940,980]],8,'#E8DCC0');P([[880,980],[1000,980],[970,900],[910,900]]);FO('#3E7A8A',3);
 ctx.fillStyle='#3A2A30';ctx.fillRect(0,1400,W,520);for(let k=0;k<8;k++)SO([[0,1430+k*60],[W,1420+k*62]],2,'rgba(0,0,0,0.3)');
 LS(1,14,0,8,0.4);ell(400,1780,320,80);FO('#5A4A8A',3);LS(0);ell(400,1780,220,52);ctx.lineWidth=5;ctx.strokeStyle='rgba(240,220,150,0.4)';ctx.stroke();
 [[150,1700,'#F2C0C8'],[260,1730,'#F2C0C8']].forEach(([x,y,c])=>{LS(1,6,2,4,0.3);ell(x,y,56,26);FO(c,3);LS(0);circ(x-20,y-14,10);ctx.fillStyle='#fff';ctx.fill();});
 LLi(370,280,420,0.25,'200,210,255');LAo();});}
// ---------- ДВЕРЬ КОМНАТЫ (ночь): стена+косяк в кэше, полотно рисуется в сцене
function L_roomDoor(){cacheHi('MD',()=>{
 ctx.fillStyle='#283252';ctx.fillRect(0,0,W,H);for(let y=40;y<1600;y+=90)for(let x=30;x<W;x+=90){const xx=x+((y/90|0)%2?45:0);ctx.save();ctx.translate(xx,y);ctx.fillStyle='rgba(240,220,150,0.18)';P([[0,-10],[3,-3],[10,0],[3,3],[0,10],[-3,3],[-10,0],[-3,-3]]);ctx.fill();ctx.restore();}
 rr(260,220,560,1420,4);FO('#B8A890',4);ctx.fillStyle='#0A0810';ctx.fillRect(284,244,512,1396);
 LS(1,14);rr(30,900,200,24,4);FO('#7A5034');LS(0);[[50,'#4A8A50'],[86,'#E8B020'],[122,'#C8302A'],[158,'#3E7A8A']].forEach(([x,c],i)=>{rr(x,900-100-(i%2)*12,30,100+(i%2)*12,3);FO(c,2);});
 ctx.save();ctx.translate(950,780);ctx.rotate(0.05);rr(-90,-120,180,240,3);FO('#8C4A5C',2.5);LT('★',0,10,90,'#F2D040','center',900);ctx.restore();
 LS(1,18);P([[860,1200],[1060,1200],[1060,1260],[860,1260]]);FO('#7A5034');LS(0);rr(870,1260,20,360,4);FO('#5A3A28');rr(1030,1260,20,360,4);FO('#5A3A28');P([[860,1200],[880,980],[1040,980],[1060,1200]]);FO('#4A8A50',3);ctx.save();P([[860,1200],[880,980],[1040,980],[1060,1200]]);ctx.clip();for(let k=0;k<10;k++)SO([[860,990+k*24],[1060,990+k*24]],5,'rgba(255,255,255,0.15)');ctx.restore();
 ctx.fillStyle='#3A2A30';ctx.fillRect(0,1640,W,280);for(let k=0;k<5;k++)SO([[0,1660+k*56],[W,1650+k*58]],2,'rgba(0,0,0,0.3)');
 LAo();});}
// ---------- ПОД ШКАФОМ (крупно): ножки, тёмная щель
function L_under(){cacheHi('MU',()=>{
 wpFlower(0,0,W,900,'#F0E0BC','rgba(200,90,70,0.45)','rgba(90,140,90,0.6)',110);
 LS(1,30,0,16,0.45);rr(-20,-40,1120,1160,6);FO('#7A5432',5);LS(0);LWood(-10,-30,1100,1140,'#7A5432',40,99);
 [[0,540],[540,1080]].forEach(([a,b])=>{rr(a+30,40,b-a-60,1040,6);ctx.lineWidth=4;ctx.strokeStyle=BO;ctx.stroke();});[500,580].forEach(x=>{rr(x-10,500,20,120,8);FO('#D8A848',3);});
 rr(-20,1100,1120,50,4);FO('#5A3A22',4);ctx.fillStyle='#08060A';ctx.fillRect(0,1150,W,260);[[60,1150],[960,1150]].forEach(([x,y])=>{P([[x,y],[x+60,y],[x+50,y+260],[x+10,y+260]]);FO('#5A3A22',3);});
 parquet(1410,'#9A6A40');ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fillRect(0,1410,W,40);
 [[300,1530],[720,1600]].forEach(([x,y])=>{for(let k=0;k<5;k++){ctx.save();ctx.translate(x+k*16,y-k*6);ctx.rotate(k*0.4);ell(0,0,12,3);ctx.fillStyle='#E8862A';ctx.fill();ctx.restore();}});
 LAo();});}
