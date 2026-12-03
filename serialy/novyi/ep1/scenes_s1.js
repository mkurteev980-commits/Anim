// ===== «СПИСОК» · СЕРИЯ 1 — сцены (локации v2b + герои «грубый 2D») =====
// --- список на листе
const KIDS_L=[['Лена, кв. 12','гуляет до 9'],['Саша, кв. 21','бабушка глухая'],['Мирон, кв. 30','один дома после школы'],['Катя, кв. 15','мама в ночную'],['Дима, кв. 8','ключ под ковриком'],['Вова, кв. 27','бабушка на даче'],['Аня, кв. 40','отец в рейсе']];
function paper(nShow,hl,newK){// лист в локальных координатах 0..760 x 0..1000
 LS(1,26,10,16,0.45);rr(0,0,760,1000,6);FO('#FFF9E6',4);LS(0);
 for(let k=0;k<17;k++)SO([[30,140+k*50],[730,140+k*50]],2,'rgba(60,90,160,0.35)');SO([[90,0],[90,1000]],2.5,'rgba(200,60,60,0.5)');
 LH('Список',380,90,72,'#B8302A',-0.02);
 KIDS_L.forEach(([n,d],i)=>{if(i>=nShow)return;const y=180+i*100;ctx.font='700 46px Caveat';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';ctx.fillText((i+1)+'. '+n,110,y);ctx.font='700 40px Caveat';ctx.fillStyle='#4A4A6A';ctx.fillText('— '+d,150,y+44);
  if(hl===i){ctx.save();ctx.globalAlpha=0.35;ctx.fillStyle='#F2D040';ctx.fillRect(100,y-40,620,96);ctx.restore();}});
 if(newK>0){const s='8. Тимур, кв. 37 — один до 19:00';const n=Math.floor(s.length*newK);ctx.save();ctx.translate(110,900);ctx.rotate(0.02);ctx.font='700 50px Caveat';ctx.fillStyle='#B8201A';ctx.textAlign='left';ctx.fillText(s.slice(0,n),0,0);
  if(newK<1){const w=ctx.measureText(s.slice(0,n)).width;ctx.translate(w+6,-6);ctx.rotate(-0.6);rr(-6,-120,12,120,5);FO('#B8201A',2);P([[-6,0],[6,0],[0,16]]);FO('#E8D8B0',1.5);}ctx.restore();}}
function handsPaper(x,y,a,sc,nShow,hl,newK){const bt=RTS||0;y+=Math.sin(bt*2.2)*6;a+=Math.sin(bt*1.7)*0.008;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(sc,sc);ctx.translate(-380,-500);paper(nShow,hl,newK);ctx.restore();
 tube([[60,1990],[x-400*sc,y+540*sc]],96,TIMUR.top);mitt(x-392*sc,y+500*sc,0.9,1.4,TIMUR.skin);tube([[1020,1990],[x+400*sc,y+540*sc]],96,TIMUR.top);mitt(x+392*sc,y+500*sc,-0.9,1.4,TIMUR.skin);}
function dim(a){ctx.fillStyle=`rgba(20,12,8,${a})`;ctx.fillRect(0,0,W,H);}
// ---------- 1. стена ящиков: 42 квартиры, 8 детей
function S_MAIL0(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/3.5)),540,900);L_mail();ctx.restore();
 if(lt>1.6){const k=clamp((lt-1.6)/1.4,0,1);for(let i=0;i<8;i++){const p=backOut(clamp(k*8-i,0,1));if(p<=0)continue;ctx.save();ctx.translate(140+i*114,1500);ctx.scale(p,p);circ(0,0,44);FO('#F4EEDC',4);circ(0,-8,16);ctx.fillStyle='#3A2418';ctx.fill();rr(-18,8,36,24,10);ctx.fill();ctx.restore();}}}
// ---------- 2. POV: ящик 37, рука достаёт лист
function S_BOX(t,lt){ctx.save();cam(lerp(2.0,2.15,ease(lt/2.5)),235,870);L_mail();ctx.restore();
 const k=ease(clamp((lt-0.4)/1.2,0,1));const hx=lerp(700,560,k),hy=lerp(1900,1050,k);tube([[880,1990],[hx+60,hy+180]],110,TIMUR.top);mitt(hx,hy,-0.3,1.9,TIMUR.skin);
 if(k>0.7){ctx.save();ctx.translate(hx-40,hy-150+(k-0.7)*300);ctx.rotate(-0.2);LS(1,12,4,6,0.4);rr(-110,-140,220,280,3);FO('#FFF9E6');LS(0);LH('Список',0,-100,40,'#B8302A');ctx.restore();}}
// ---------- 3–6. лист: строки появляются, подсветка
function listShot(hlFrom,zoomY){return (t,lt)=>{ctx.save();L_mail();dim(0.55);ctx.restore();ctx.save();cam(zoomY?lerp(1.25,1.32,ease(lt/2.5)):lerp(1.0,1.05,ease(lt/2.5)),540,zoomY||960);
 const n=hlFrom<0?Math.min(7,Math.floor(lt/0.22)+1):7;handsPaper(540,960,-0.03,1.0,n,hlFrom<0?-1:hlFrom,0);ctx.restore();};}
const S_L0=listShot(-1),S_L1=listShot(0,660),S_L2=listShot(1,760),S_L3=listShot(2,860);
function S_L7(t,lt){ctx.save();L_mail();dim(0.55);ctx.restore();ctx.save();cam(lerp(1.35,1.45,ease(lt/2)),540,1300);handsPaper(540,960,-0.03,1.0,7,-1,0);
 // пустая строка внизу, палец ведёт
 ctx.restore();}
// ---------- 8. Тимур выдыхает (у двери 37)
function S_SIGH(t,lt){ctx.save();cam(lerp(1.5,1.62,ease(lt/2)),540,820);L_door();ctx.restore();
 const k=clamp(lt/0.6,0,1);const ch=ease(clamp(lt/0.5,0,1));person(560,2050+18*k,1280,P_(TIMUR,{look:[0,4],lid:0.45*k,mouth:'line',brow:-0.4*k,tilt:-0.05*k,arms:{l:[[-150,-640],[lerp(-150,-30,ch),lerp(-430,-640,ch)]],r:[[150,-640],[lerp(150,40,ch),lerp(-430,-620,ch)]]}}),t);
 ctx.save();ctx.translate(560,2050+18*k-1280*0.66);ctx.rotate(-0.08);if(ch>0.5){rr(-80,-100,160,200,3);ctx.fillStyle='#FFF9E6';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle=OLR;ctx.stroke();}ctx.restore();
 for(let i=0;i<3;i++){const d=lt-0.4-i*0.12;if(d>0&&d<0.8){ctx.save();ctx.globalAlpha=0.6*(1-d/0.8);ell(640+d*120,1010+i*20,30+d*40,14);ctx.fillStyle='#fff';ctx.fill();ctx.restore();}}}
// ---------- 9. баба Зина на лавке смотрит
function S_ZINA(t,lt){ctx.save();cam(lerp(1.15,1.3,ease(lt/2.6)),540,1150);L_bench();
 const k=h=>h;person(520,1390+480*0.74,740,P_(ZINA,{sit:true,look:lt>0.6?[16,2]:[0,2],turn:lt>0.6?0.3:0,lid:lt>0.6?0.3:0,arms:{l:[[-160,-600],[-80,-470]],r:lt>0.8?[[200,-700],[lerp(90,40,ease(clamp((lt-0.8)/0.5,0,1))),lerp(-470,-800,ease(clamp((lt-0.8)/0.5,0,1)))]]:[[160,-600],[90,-470]]}}),t);ctx.restore();}
// ---------- 10. дядя Гоша метёт у ящиков
function S_GOSHA(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/2.5)),540,1100);L_mail();ctx.restore();
 const sw=Math.sin(lt*5.5),px=lerp(780,600,ease(clamp(lt/2.8,0,1))),h=1150,k=h/1000,by=1900;
 const h1=[-30+sw*40,-640],h2=[10+sw*90,-470];// хваты на черенке (координаты фигуры)
 person(px,by,h,P_(GOSHA,{broom:false,look:[sw>0?-14:-6,4],tilt:sw*0.05,walk:lt*4.2,mouth:'line',arms:{l:[[-150,-640],h1],r:[[150,-600],h2]}}),t);
 // метла: черенок через обе руки, щётка у пола ходит влево-вправо
 const W1=[px+h1[0]*k,by+h1[1]*k-40*k],W2=[px+h2[0]*k,by+h2[1]*k-40*k];const dx=W2[0]-W1[0],dy=W2[1]-W1[1];const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
 const top=[W1[0]-ux*260*k,W1[1]-uy*260*k];const bot=[W1[0]+ux*(by-60-W1[1])/uy,by-60];
 ctx.save();ctx.lineCap='round';P([top,bot],false);ctx.lineWidth=34;ctx.strokeStyle=OLR;ctx.stroke();P([top,bot],false);ctx.lineWidth=18;ctx.strokeStyle='#B07A3E';ctx.stroke();
 ctx.translate(bot[0],bot[1]);ctx.rotate(Math.atan2(uy,ux)-Math.PI/2);P([[-70,-10],[70,-10],[110,110],[-110,110]]);ctx.fillStyle='#C8A050';ctx.fill();ctx.lineWidth=12;ctx.strokeStyle=OLR;ctx.stroke();for(let q=0;q<8;q++){P([[-90+q*26,10],[-104+q*30,104]],false);ctx.lineWidth=4;ctx.strokeStyle='rgba(80,50,10,0.55)';ctx.stroke();}ctx.restore();
 mitt(W1[0],W1[1]+20*k,0.2,1.0*k*1.0,GOSHA.skin);mitt(W2[0],W2[1]+20*k,-0.2,1.0*k,GOSHA.skin);
 for(let i=0;i<5;i++){const ph=((t*1.6+i*0.2)%1);ctx.save();ctx.globalAlpha=0.5*(1-ph);ell(400+i*30-ph*60,1860-ph*80,30+ph*30,14);ctx.fillStyle='#D8C8A8';ctx.fill();ctx.restore();}}
// ---------- 11. лифт уезжает на 9-й
function S_LIFT(t,lt){ctx.save();cam(lerp(1.1,1.25,ease(lt/2.6)),540,700);L_lift();
 const fl=Math.min(9,1+Math.floor(lt/0.26));for(let k=1;k<=9;k++){circ(240+k*60,180,22);FO(k===fl?'#F2C040':'#5A4A40',2.5);LT(String(k),240+k*60,190,24,k===fl?'#3A2418':'#B8A890','center',900);}
 LLi(240+fl*60,180,90,0.6,'255,220,120');ctx.restore();}
// ---------- 12. утро, снова ящик (ЩЁЛК)
function S_BOX2(t,lt){ctx.save();cam(lerp(1.9,2.05,ease(lt/2.2)),235,870);L_mail();ctx.fillStyle='rgba(255,240,200,0.12)';ctx.fillRect(0,0,W,H);ctx.restore();
 const k=ease(clamp(lt/0.6,0,1));tube([[880,1990],[640,1250]],110,TIMUR.top);mitt(lerp(700,600,k),lerp(1300,1080,k),-0.3,1.9,TIMUR.skin);}
// ---------- 13–14. новая строчка чужим почерком
function S_NEW(t,lt){ctx.save();L_mail();dim(0.6);ctx.restore();ctx.save();cam(lerp(1.35,1.5,ease(lt/3)),560,1340);handsPaper(540,960,-0.03,1.0,7,-1,clamp((lt-0.3)/2.6,0,1));ctx.restore();}
function S_NEW2(t,lt){ctx.save();L_mail();dim(0.6);ctx.restore();ctx.save();cam(lerp(1.6,1.75,ease(lt/2.5)),560,1360);handsPaper(540,960,-0.03+Math.sin(t*30)*0.004,1.0,7,-1,1);
 if(lt>0.4){ctx.save();ctx.globalAlpha=clamp((lt-0.4)/0.3,0,1)*0.9;ctx.lineWidth=8;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.ellipse(560,1360,380,62,-0.01,0,Math.PI*2);ctx.stroke();ctx.restore();}ctx.restore();}
// ---------- 15. прихожая: 18:55, звонок
function S_HALL(t,lt){ctx.save();cam(lerp(1.0,1.15,ease(lt/3)),540,700);L_hall();
 const fl=0.5+0.5*Math.sin(t*14);if(lt>1.0){LLi(540,560,140,0.25+0.25*fl,'255,240,200');}
 ctx.restore();[1.8,2.3,2.8].forEach(k=>waves(860,560,k,lt,1.5));if(lt>2.8)pulse2(t,0.5);}
// ---------- ХУК: строчка пишется сама, звонок, карточка «за два дня до этого»
function H_NEW(t,lt){ctx.save();L_mail();dim(0.62);ctx.restore();ctx.save();cam(lerp(1.75,1.6,ease(lt/3)),560,1360);handsPaper(540,960,-0.03+Math.sin(t*30)*0.004,1.0,7,-1,clamp((lt-0.2)/1.5,0,1));
 if(lt>1.6){ctx.save();ctx.globalAlpha=clamp((lt-1.6)/0.2,0,1)*0.9;ctx.lineWidth=8;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.ellipse(560,1360,380,62,-0.01,0,Math.PI*2);ctx.stroke();ctx.restore();}ctx.restore();}
function H_DOOR(t,lt){ctx.save();cam(lerp(1.35,1.5,ease(lt/1.3)),540,620);L_hall();LLi(540,560,160,0.3+0.3*(0.5+0.5*Math.sin(t*16)),'255,240,200');ctx.restore();[0.15,0.6].forEach(k=>waves(860,560,k,lt,1.5));pulse2(t,0.45);}
function H_CARD(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=backOut(clamp(lt/0.35,0,1));ctx.save();ctx.translate(540,940);ctx.scale(k,k);ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 112px Montserrat';ctx.fillStyle='#F2C040';ctx.fillText('ЗА ДВА ДНЯ',0,-70);ctx.fillText('ДО ЭТОГО',0,70);ctx.restore();
 for(let i=0;i<5;i++){const x=((i*260+lt*900)%1400)-160;ctx.fillStyle='rgba(242,192,64,0.08)';ctx.fillRect(x,0,40,H);}}
function END_S(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СПИСОК · СЕРИЯ 1',540,1220);ctx.restore();}
function titleS(t){if(t>3.2)return;const k=easeOut(clamp((t-0.1)/0.3,0,1))*clamp((2.8-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 150px Montserrat';ctx.lineWidth=20;ctx.strokeStyle='#141012';ctx.strokeText('СПИСОК',540,250);ctx.fillStyle='#fff';ctx.fillText('СПИСОК',540,250);rr(330,290,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 1',540,356);ctx.restore();}
let RTS=0;render=function(t){RTS=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 let i=0;for(let k=0;k<SC1.length;k++)if(t>=SC1[k][0])i=k;const lt=t-SC1[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC1[i][1](t,lt);ctx.restore();
 titleS(t);sfxWords(t);if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=SY1[i];drawSubs(t);};
// волны «((» и пульс — свои, без зависимостей
function waves(x,y,t0,t,s){const d=t-t0;if(d<0||d>0.9)return;for(let k=0;k<3;k++){const r=(18+k*16+d*40)*(s||1),a=Math.max(0,0.85-d*0.9-k*0.18);ctx.save();ctx.globalAlpha=a;[-1,1].forEach(sd=>{ctx.beginPath();ctx.arc(x,y,r,sd>0?-0.6:Math.PI-0.6,sd>0?0.6:Math.PI+0.6);ctx.lineWidth=6;ctx.strokeStyle='#F4EEDC';ctx.stroke();});ctx.restore();}}
