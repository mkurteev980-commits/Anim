// ===== «ШТОРМОВОЕ ПРЕДУПРЕЖДЕНИЕ» · СЕРИЯ 1 — сцены (стиль «Сына бандита», hero.js) =====
vig=function(){};grain=function(){};
const YOU={top:'#C8302A',topT:'hoodie',bot:'#2E3E5A',shoe:'#F4F2EE',sneaker:true,hair:'#D8A848',hairS:'messy',skin:'#EEC6A4',iris:'#3A7AB8',lid:0.2,brow:'calm',mouth:'flat',ears:true,wf:1.0};
const DEN={top:'#EEEAE2',topT:'hoodie',bot:'#24242A',shoe:'#F4F2EE',sneaker:true,hair:'#141418',hairS:'short',skin:'#E8C4A4',iris:'#050506',lid:0.05,brow:'calm',mouth:'smirk',ears:true,wf:1.05};
const VIKA={top:'#4A7A3A',topT:'jacket',inner:'#E8B020',bot:'#3A3040',shoe:'#7A2A30',hair:'#E86AA0',hairS:'long',skin:'#C8946A',iris:'#4A3A2A',glasses:true,lashes:true,freckles:true,lid:0.12,brow:'up',mouth:'o',wf:0.92};
const STAS={top:'#E8702A',topT:'jacket',inner:'#3A3A44',bot:'#4A4A50',shoe:'#2A2A2E',hair:'#6A3A22',hairS:'curly',cap:'back',capC:'#2E5A7A',skin:'#F2D2B4',iris:'#5A4A3A',lid:0.2,brow:'up',mouth:'o',sweat:true,ears:true,wf:1.3};
function CUh(o,x,hy,Hh,t){hero(x,hy+0.82*Hh,Hh,o,t);}
function dk(a,c){ctx.fillStyle=`rgba(${c||'6,8,20'},${a})`;ctx.fillRect(0,0,W,H);}
function hXY(x,y,Hh,w){const k=Hh/1100;return [x+w[0]*k,y+(w[1]-1100)*k];}
function ph(px,py,s,scr){ctx.save();ctx.translate(px,py);ctx.scale(s,s);rr(-34,-64,68,118,10);F('#1C1C24',4);rr(-26,-54,52,94,6);ctx.fillStyle=scr||'#9FD3FF';ctx.fill();ctx.restore();glow(px,py,160*s,0.35,'150,200,255');}
const PH_ARM={e:[150,360],w:[70,260],h:'palm'};
function bigPh(x,y,w,h,shake,fn){ctx.save();ctx.translate(shake?Math.sin(RT*70)*shake:0,0);ctx.shadowColor='rgba(0,0,0,0.5)';ctx.shadowBlur=40;rr(x,y,w,h,64);ctx.fillStyle='#16161C';ctx.fill();ctx.shadowColor='transparent';ctx.lineWidth=8;ctx.strokeStyle='#050507';ctx.stroke();
 ctx.save();rr(x+24,y+26,w-48,h-52,46);ctx.clip();fn(x+24,y+26,w-48,h-52);ctx.restore();rr(x+w/2-70,y+40,140,24,12);ctx.fillStyle='#050507';ctx.fill();ctx.restore();}
function povHands2(lx,ly,rx,ry,col){[[lx,ly,-1],[rx,ry,1]].forEach(([x,y,s])=>{ctx.save();ctx.translate(x,y);ctx.rotate(-s*0.35);rr(-60,-40,120,150,50);F(YOU.skin,6);[0,1,2].forEach(k=>{rr(-50+k*32,-80,28,60,14);F(YOU.skin,4);});rr(-80,90,160,700,50);F(col||YOU.top,6);S([[-60,150],[60,170]],4,'rgba(0,0,0,0.25)');ctx.restore();});}
let RT=0;
// ---------- 1. сирена на телефоне
function S1(t,lt){bg2Attic(t);dk(0.6);const fl=Math.sin(t*12)>0?1:0;if(fl)dk(0.18,'200,20,20');
 bigPh(240,560,600,1100,lt<1.6?6:2,(x,y,w,h)=>{ctx.fillStyle=fl?'#C8201A':'#9A1812';ctx.fillRect(x,y,w,h);ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='300 120px Montserrat';ctx.fillText('02:00',x+w/2,y+190);
  card(x+w/2,y+430,w-40,330,(lt-0.15)/0.3,()=>{ctx.textAlign='left';ctx.fillStyle='#E8201A';ctx.font='900 30px Montserrat';ctx.fillText('⚠ ЭКСТРЕННОЕ ОПОВЕЩЕНИЕ',-240,-110);ctx.fillStyle='#141012';ctx.font='900 34px Montserrat';ctx.fillText('ШТОРМ. ПОДЪЁМ ВОДЫ',-240,-50);ctx.fillText('ДО 4 МЕТРОВ',-240,0);ctx.font='700 30px Montserrat';ctx.fillStyle='#3A3A44';ctx.fillText('Немедленно покиньте',-240,60);ctx.fillText('низины и побережье.',-240,100);});});
 povHands2(250,1500,830,1500);[0.3,1.1].forEach(k=>wavesC(540,520,k,lt));
 if(t<2.0){const k=easeOut(clamp(t/0.3,0,1))*clamp((1.95-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 82px Montserrat';ctx.lineWidth=16;ctx.strokeStyle='#141018';['ШТОРМОВОЕ','ПРЕДУПРЕЖДЕНИЕ'].forEach((s,i)=>{ctx.strokeText(s,540,170+i*92);ctx.fillStyle='#fff';ctx.fillText(s,540,170+i*92);});rr(330,300,420,84,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 58px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 1',540,362);ctx.restore();}}
function wavesC(x,y,t0,t){const d=t-t0;if(d<0||d>0.8)return;for(let k=0;k<3;k++){const r=50+k*36+d*120,a=Math.max(0,0.9-d-k*0.2);ctx.save();ctx.globalAlpha=a;[-1,1].forEach(sd=>{ctx.beginPath();ctx.arc(x,y,r,sd>0?-0.6:Math.PI-0.6,sd>0?0.6:Math.PI+0.6);ctx.lineWidth=8;ctx.strokeStyle='#F4EEDC';ctx.stroke();});ctx.restore();}}
function card(x,y,w,h,k,fn){if(k<=0)return;const s=backOutR(Math.min(1,k));ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-w/2,-h/2,w,h,28);ctx.fillStyle='rgba(250,248,244,0.97)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#141012';ctx.stroke();fn();ctx.restore();}
// ---------- 2. все четверо с телефонами
function S2(t,lt){ctx.save();cam(lerp(1.15,1.25,ease(lt/2.1)),540,1150);bg2Attic(t);dk(0.5);
 const C=[[YOU,240,1000,{look:[4,4],brow:'up',mouth:'o'}],[DEN,450,1060,{look:[2,4]}],[VIKA,660,950,{look:[-2,4],brow:'up'}],[STAS,880,1020,{look:[-4,4],sweat:true}]];
 C.forEach(([c,x,h,o],i)=>{const jit=Math.sin(t*40+i)*2;hero(x+jit,1900,h,P_(c,Object.assign({arms:{l:POSE.cross.l,r:PH_ARM}},o)),t);const [px,py]=hXY(x+jit,1900,h,PH_ARM.w);ph(px,py-20,h/1100,Math.sin(t*12+i)>0?'#E8302A':'#FF9A8A');});
 ctx.restore();}
// ---------- 3. вода +4 м
function S3(t,lt){bg2House(t);dk(0.55);const lv=ease(clamp((lt-0.6)/1.6,0,1));
 bigPh(200,420,680,1180,0,(x,y,w,h)=>{ctx.fillStyle='#0E1426';ctx.fillRect(x,y,w,h);ctx.fillStyle='#E8302A';ctx.fillRect(x,y,w,110);ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='900 40px Montserrat';ctx.fillText('⚠ МЧС · ШТОРМ',x+w/2,y+70);
  // схема: домик, человечек, шкала метров, вода поднимается
  const gx=x+70,gy=y+h-120;for(let m=0;m<=5;m++){S([[gx,gy-m*150],[gx+30,gy-m*150]],4,'#9AA8C8');ctx.font='800 30px Montserrat';ctx.textAlign='left';ctx.fillStyle='#9AA8C8';ctx.fillText(m+' м',gx+40,gy-m*150+10);}
  ctx.save();ctx.translate(x+w/2+90,gy);P([[-130,-260],[0,-380],[130,-260]]);F('#E8E0D0',5);rr(-110,-260,220,260,4);F('#C8A07A',5);rr(-30,-130,60,130,4);F('#5A3A2A',4);rr(-90,-220,60,60,4);F('#F2C86A',4);rr(30,-220,60,60,4);F('#F2C86A',4);ctx.restore();
  const wh=lv*600;ctx.fillStyle='rgba(60,130,220,0.75)';ctx.beginPath();ctx.moveTo(x,gy);for(let xx=x;xx<=x+w;xx+=20)ctx.lineTo(xx,gy-wh+Math.sin(xx*0.04+t*4)*10);ctx.lineTo(x+w,gy+200);ctx.lineTo(x,gy+200);ctx.fill();
  ctx.font='900 120px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.lineWidth=12;ctx.strokeStyle='#0E1426';const txt='+'+(lv*4).toFixed(1)+' м';ctx.strokeText(txt,x+w/2,y+260);ctx.fillText(txt,x+w/2,y+260);});}
// ---------- 4. машина заглохла
function S4(t,lt){ctx.save();cam(lerp(1.7,1.85,ease(lt/1.85)),780,1430);bg2House(t);
 const on=lt<0.6||(lt>0.75&&lt<0.85);if(!on){ctx.fillStyle='rgba(6,8,20,0.5)';ctx.beginPath();ctx.arc(670,1540,170,0,7);ctx.fill();}
 for(let i=0;i<4;i++){const ph2=((t*1.5+i*0.25)%1);if(lt>0.5&&lt<1.3){ctx.save();ctx.globalAlpha=0.4*(1-ph2);ell(980+ph2*60,1520-ph2*60,20+ph2*30,12+ph2*16);ctx.fillStyle='#8A8A9A';ctx.fill();ctx.restore();}}
 ctx.restore();}
// ---------- 5. нет сети
function S5(t,lt){bg2House(t);dk(0.6);bigPh(240,520,600,1100,0,(x,y,w,h)=>{ctx.fillStyle='#1A2440';ctx.fillRect(x,y,w,h);ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font='700 32px Montserrat';ctx.fillText('02:03',x+30,y+60);
  for(let k=0;k<4;k++){rr(x+w-150+k*22,y+60-k*10,16,10+k*10,3);ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fill();}S([[x+w-160,y+20],[x+w-60,y+70]],5,'#E8302A');
  ctx.textAlign='center';ctx.font='900 64px Montserrat';ctx.fillStyle='#E8302A';ctx.fillText('НЕТ СЕТИ',x+w/2,y+h/2-40);ctx.font='700 34px Montserrat';ctx.fillStyle='#C8D4F0';ctx.fillText('Только экстренные вызовы',x+w/2,y+h/2+20);
  const p=(t*1.2)%1;ctx.save();ctx.globalAlpha=1-p;circ(x+w/2,y+h/2+220,40+p*140);ctx.lineWidth=6;ctx.strokeStyle='#E8302A';ctx.stroke();ctx.restore();circ(x+w/2,y+h/2+220,40);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 30px Montserrat';ctx.fillStyle='#fff';ctx.fillText('SOS',x+w/2,y+h/2+231);});povHands2(250,1500,830,1500);}
// ---------- 6. лес, 20 минут
function S6(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/1.9)),540,1000);bg2Forest(t);ctx.restore();
 card(540,330,560,140,(lt-0.2)/0.3,()=>{ctx.textAlign='center';ctx.font='900 58px Montserrat';ctx.fillStyle='#141012';ctx.fillText('⏱ 20 МИНУТ',0,20);});}
// ---------- 7. Дэн: «остаёмся на чердаке»
function atticBG(t,z,fx,fy){ctx.save();cam(z,fx,fy);bg2Attic(t);ctx.restore();dk(0.25);}
function S7(t,lt){atticBG(t,1.3,700,900);CUh(P_(DEN,{look:[-6,2],mouthOpen:lip('D',t),arms:POSE.cross,tilt:Math.sin(t*1.2)*0.02}),540,lerp(880,860,ease(lt/2.5)),lerp(2500,2650,ease(lt/2.5)),t);}
function S7b(t,lt){ctx.save();cam(1.15,540,1000);bg2Forest(t);const a=ease(clamp((lt-0.35)/1.1,0,1))*1.35;ctx.save();ctx.translate(800,1500);ctx.rotate(-a);bark(-34,-900,68,900,'#3A2A1E',7);for(let k=0;k<4;k++){P([[-160+k*20,-700+k*120],[0,-900+k*120],[160-k*20,-700+k*120]]);F('#1E3424',4);}ctx.restore();
 if(lt>1.4){for(let k=0;k<10;k++){circ(300+k*50+rnd(k)*40,1520-rnd(k+1)*80,10+rnd(k+2)*14);ctx.fillStyle='rgba(120,90,60,0.6)';ctx.fill();}}ctx.restore();}
// ---------- 8. Стас паникует
function S8(t,lt){atticBG(t,1.3,300,1000);CUh(P_(STAS,{look:[Math.sin(t*5)*10,2],mouthOpen:lip('S',t),arms:MV.panic(),sweat:true,brow:'up'}),540+Math.sin(t*30)*4,880,2500,t);}
function S8b(t,lt){ctx.save();cam(1.1,540,1050);bg2Attic(t);dk(0.25);const b=ease(clamp(lt/0.6,0,1));
 hero(240,1900,960,P_(YOU,{look:[12,0],brow:'up',mouth:'flat',arms:MV.chest()}),t);hero(460,1900,900,P_(VIKA,{look:[12,0],brow:'up',mouth:'flat'}),t);
 hero(lerp(840,900,b),1900,1000,P_(STAS,{look:[-12,0],mouthOpen:lip('S',t),lean:0.06*b,arms:MV.panic(),sweat:true}),t);hero(680,1880,1020,P_(DEN,{look:[10,0],arms:POSE.cross}),t);ctx.restore();}
// ---------- 9–10. Вика, вода по колено
function S9(t,lt){atticBG(t,1.3,540,1300);CUh(P_(VIKA,{look:[10,2],mouthOpen:lip('V',t),brow:'up',arms:{l:{e:[-200,330],w:[-80,250],h:'palm'},r:{e:[230,290],w:[420,230],h:'point'}}}),540,880,2450,t);}
function S10(t,lt){ctx.save();cam(lerp(2.1,2.25,ease(lt/1.4)),540,1700);bg2Attic(t);ctx.restore();
 ctx.fillStyle='#14100C';ctx.fillRect(0,0,W,H);ctx.fillStyle='#4A3222';ctx.fillRect(0,0,W,1150);for(let k=0;k<6;k++){rr(180,140+k*170,720,40,6);F('#6A4A32',4);}
 const wl=lerp(1150,950,ease(lt/1.4));const st=ease(clamp((lt-0.05)/0.25,0,1));ctx.save();ctx.translate(560,lerp(700,1130,st));rr(-70,-600,140,620,40);F(STAS.bot,6);P([[-80,0],[90,0],[110,40],[-80,40]]);F('#2A2A2E',5);ctx.restore();
 ctx.fillStyle='rgba(50,90,140,0.8)';ctx.beginPath();ctx.moveTo(0,wl);for(let x=0;x<=W;x+=20)ctx.lineTo(x,wl+Math.sin(x*0.03+t*5)*10);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 if(lt>0.3&&lt<1.0){const p=(lt-0.3)/0.7;for(let k=0;k<12;k++){circ(560+Math.cos(k)*p*240,wl-Math.abs(Math.sin(k*1.7))*200*Math.sin(p*Math.PI),10);ctx.fillStyle='rgba(200,225,255,0.85)';ctx.fill();}}
 card(540,330,520,130,(lt-0.3)/0.3,()=>{ctx.textAlign='center';ctx.font='900 56px Montserrat';ctx.fillStyle='#2A5A9A';ctx.fillText('ВОДА: 50 см',0,20);});}
// ---------- 11. ПРАВИЛО 1
const R1=[23.0+(14.0-12.832),23.0+(15.12-12.832),23.0+(16.0-12.832),23.0+(17.04-12.832),23.0+(18.28-12.832),23.0+(19.6-12.832)];
function rules1(t){const a=t;rcard(70,240,330,290,(a-R1[0])/0.35,a>R1[1]?'no':'',icHouseFlood);badge(78,248,'1',(a-R1[0])/0.3);arrowR(450,385,(a-R1[1]-0.2)/0.3);rcard(510,240,330,290,(a-R1[2])/0.35,a>R1[3]?'ok':'',icHill);rcard(290,600,330,290,(a-R1[4])/0.35,a>R1[5]?'no':'',icTreeSlope);}
function S11(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/4.9)),540,1000);bg2House(t);ctx.restore();dk(0.3);rules1(t);}
function S11b(t,lt){ctx.save();cam(lerp(1.05,1.15,ease(lt/2.7)),540,1000);bg2Forest(t);ctx.restore();dk(0.25);rules1(t);}
// ---------- 13. руки пакуют пакет
function S13(t,lt){ctx.save();cam(1.6,540,1300);bg2Attic(t);ctx.restore();dk(0.3);
 const bx=540,by=1180;ctx.save();ctx.translate(bx,by);rr(-230,-200,460,420,24);F('rgba(200,230,255,0.55)',6);const zc=ease(clamp((lt-1.8)/0.3,0,1));S([[-230,-170],[lerp(-230,230,zc),-170]],10,'#3A7AD8');S([[lerp(-230,230,zc),-170],[230,-170]],10,'rgba(58,122,216,0.35)');
 const pin=ease(clamp((lt-0.2)/0.6,0,1)),fin=ease(clamp((lt-0.9)/0.6,0,1));
 ctx.save();ctx.translate(-80,lerp(-420,0,pin));ctx.rotate(lerp(-0.4,-0.05,pin));rr(-80,-110,160,220,10);F('#8A2A2A',5);ctx.font='900 24px Montserrat';ctx.fillStyle='#F2D040';ctx.textAlign='center';ctx.fillText('ПАСПОРТ',0,-20);circ(0,40,26);ctx.lineWidth=4;ctx.strokeStyle='#F2D040';ctx.stroke();ctx.restore();
 ctx.save();ctx.translate(100,lerp(-460,10,fin));ctx.rotate(lerp(0.4,0.08,fin));rr(-62,-120,124,240,16);F('#202024',5);rr(-50,-104,100,200,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.restore();
 ctx.fillStyle='rgba(255,255,255,0.18)';rr(-210,-180,80,380,30);ctx.fill();ctx.restore();
 const hx=lt<0.9?lerp(300,460,pin):lerp(460,640,fin),hy=lt<0.9?lerp(900,1180,pin):lerp(880,1190,fin);povHands2(lt<0.9?hx:230,lt<0.9?hy:1560,lt<0.9?850:hx,lt<0.9?1560:hy);}
// ---------- 14. ПРАВИЛО 2
const R2=[30.7+(23.2-20.592),30.7+(25.68-20.592),30.7+(26.2-20.592),30.7+(27.2-20.592),30.7+(27.7-20.592)];
function S14(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/4.9)),540,1000);bg2Attic(t);ctx.restore();dk(0.35);const a=t;
 const it=[[icBag,70,240],[icWater,390,240],[icLight,710,240],[icJacket,230,560]];it.forEach(([fn,x,y],i)=>rcard(x,y,300,270,(a-R2[i])/0.35,a>R2[i]+0.5?'ok':'',fn));rcard(560,560,300,270,(a-R2[4])/0.35,a>R2[4]+0.4?'no':'',icHeavy);badge(78,248,'2',(lt-0.05)/0.3);}
// ---------- 15–16. крыша, вода на лестнице
function S15(t,lt){ctx.save();cam(lerp(1.7,1.6,ease(lt/1.3)),740,650);bg2Attic(t);const f=ease(clamp((lt-0.25)/0.9,0,1));
 [[700,520,-1],[820,620,1],[760,700,0.4]].forEach(([x,y,s],i)=>{ctx.save();ctx.translate(x+s*f*500,y-f*700);ctx.rotate(f*4*s);rr(-14,-150,30,200,3);F('#7A5434',4);ctx.restore();});
 if(lt>0.25&&lt<0.45){ctx.fillStyle='rgba(230,235,255,0.6)';ctx.fillRect(0,0,W*3,H*3);}ctx.restore();
 for(let i=0;i<12;i++){const p=((lt*1.4+i/12)%1);circ(540+(rnd(i)-0.5)*700*p,500+p*900,6);ctx.fillStyle='rgba(200,220,255,0.7)';ctx.fill();}}
function S16(t,lt){ctx.save();cam(lerp(2.0,2.15,ease(lt/1.4)),540,1700);bg2Attic(t);ctx.restore();const wl=lerp(1300,900,ease(lt/1.4));
 ctx.fillStyle='rgba(30,60,100,0.85)';ctx.beginPath();ctx.moveTo(0,wl);for(let x=0;x<=W;x+=20)ctx.lineTo(x,wl+Math.sin(x*0.03+t*6)*14);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 for(let k=0;k<3;k++){rr(260,1000+k*200,560,40,6);ctx.fillStyle='rgba(106,74,50,0.6)';ctx.fill();}for(let i=0;i<10;i++){ell(rnd(i)*W,wl+20+rnd(i+1)*200,40,6);ctx.fillStyle='rgba(200,225,255,0.4)';ctx.fill();}}
// ---------- 17–20. Дэн знал
function S17(t,lt){ctx.save();cam(lerp(1.1,1.35,ease(lt/1.8)),lerp(540,660,ease(lt/1.8)),lerp(1050,950,ease(lt/1.8)));bg2Attic(t);dk(0.25);
 hero(220,1920,1000,P_(STAS,{look:[10,-4],arms:MV.panic(),sweat:true,mouth:'o'}),t+Math.sin(t*30)*0.01);hero(430,1920,900,P_(VIKA,{look:[8,-8],arms:{l:POSE.cross.l,r:{e:[220,180],w:[300,20],h:'point'}},brow:'up'}),t);
 hero(680,1860,960,P_(DEN,{look:[-8,0],arms:{l:POSE.cross.l,r:PH_ARM},mouth:'smirk'}),t);const [px,py]=hXY(680,1860,960,PH_ARM.w);ph(px,py-20,0.87,'#9FD3FF');
 hero(940,1960,1060,P_(YOU,{look:[-14,0],brow:'up',mouth:'flat',arms:MV.guard()}),t);ctx.restore();}
function S18(t,lt){atticBG(t,1.4,560,800);const z=lerp(2700,3100,ease(lt/2.3));CUh(P_(DEN,{look:[0,1],eyeR:34,lid:0,mouth:'smirk',arms:POSE.cross}),540,900,z,t);
 const k=z/1100;if(lt>0.5){[-1,1].forEach(s=>{const cx=540+s*30*k,cy=900-0.18*z+108*k;ctx.save();ctx.globalAlpha=Math.min(1,(lt-0.5)/0.3);ctx.lineWidth=8;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.arc(cx,cy,40*k,0,7);ctx.stroke();ctx.restore();});}
 dk(0.12);}
function S19(t,lt){atticBG(t,1.6,560,1300);dk(0.35);const vz=(lt>0.1&&lt<0.6)?Math.sin(t*80)*6:0;
 bigPh(230,430,620,1140,0,(x,y,w,h)=>{ctx.fillStyle='#0E1426';ctx.fillRect(x,y,w,h);ctx.save();ctx.translate(vz,0);ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font='800 34px Montserrat';ctx.fillText('‹  Неизвестный',x+30,y+80);S([[x,y+110],[x+w,y+110]],2,'rgba(255,255,255,0.15)');
  ctx.textAlign='center';ctx.font='700 26px Montserrat';ctx.fillStyle='#8A96B0';ctx.fillText('ВЧЕРА, 18:40',x+w/2,y+180);
  const msg=['Завтра ночью.','Держи их','в доме.'];const shown=(lt-0.5)*16;let acc=0;rr(x+30,y+210,w-140,250,30);ctx.fillStyle='#2A3448';ctx.fill();ctx.textAlign='left';ctx.font='800 46px Montserrat';ctx.fillStyle='#fff';
  msg.forEach((s,i)=>{const n=clamp(Math.floor(shown-acc),0,s.length);if(n>0)ctx.fillText(s.slice(0,n),x+60,y+280+i*62);acc+=s.length+1;});
  if(lt>2.0){ctx.save();ctx.globalAlpha=Math.min(1,(lt-2.0)/0.3);ctx.lineWidth=7;ctx.strokeStyle='#E8201A';ell(x+w/2,y+172,140,34);ctx.stroke();ctx.restore();}
  rr(x+30,y+h-110,w-60,70,35);ctx.fillStyle='#1E2638';ctx.fill();ctx.restore();});
 const hh=hXY(0,0,1100,[0,0]);rr(150,1360,240,340,90);F(DEN.skin,7);rr(690,1330,240,340,90);F(DEN.skin,7);rr(90,1620,320,500,60);F(DEN.top,7);rr(660,1590,320,500,60);F(DEN.top,7);}
function S20(t,lt){atticBG(t,1.4,560,800);dk(0.45);const z=lerp(2600,2850,ease(lt/1.9));CUh(P_(DEN,{look:[0,0],eyeR:31,lid:0.1,brow:'angry',mouth:'flat',mouthOpen:lip('D',t),arms:{l:POSE.cross.l,r:{e:[150,330],w:[60,300],h:'palm'}}}),540,900,z,t);
 {const [px,py]=hXY(540,900+0.82*z,z,[60,300]);ph(px,py-30*z/1100,z/1100,'#9FD3FF');}glow(540,1400,700,0.4,'150,200,255');if(lt>0.3)pulse(t,0.35);}
function S_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — СКОРО',540,1110);ctx.font='700 36px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ШТОРМОВОЕ ПРЕДУПРЕЖДЕНИЕ · СЕРИЯ 1',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
const SC=SCX.map(([a,n])=>[a,eval(n)]);const SUBY=SYX;
function render(t){RT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();ctx.shadowColor='transparent';sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
