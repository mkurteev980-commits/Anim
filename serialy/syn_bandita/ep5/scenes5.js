// ---------- СЕРИЯ 5 «Порт» ----------
function backOut(k){const c=1.70158;k=clamp(k,0,1)-1;return 1+(c+1)*k*k*k+c*k*k;}
vig=function(){};grain=function(){};             // без виньетки и зерна (просьба пользователя)
function dark(a,col){ctx.fillStyle=`rgba(${col||'8,10,26'},${a})`;ctx.fillRect(0,0,W,H);}
function handXY(x,y,Hh,w){const k=Hh/1100;return [x+w[0]*k,y+(w[1]-1100)*k];}
function phoneAt(px,py,s,glow){ctx.save();ctx.translate(px,py);ctx.scale(s,s);rr(-34,-64,68,118,10);F('#1C1C24',4);rr(-26,-54,52,94,6);ctx.fillStyle=glow||'#9FD3FF';ctx.fill();ctx.restore();}
function bigPhone(fn,crack){LS2();rr(250,330,580,1180,70);F('#16161C',8);noSh();rr(276,360,528,1120,52);ctx.save();rr(276,360,528,1120,52);ctx.clip();fn();
 if(crack){ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.lineWidth=3;[[640,700,520,560],[640,700,780,620],[640,700,700,900],[640,700,560,820],[700,900,760,1040],[520,560,420,520]].forEach(([a,b,c,d])=>S([[a,b],[c,d]],3,'rgba(255,255,255,0.75)'));}
 ctx.restore();rr(470,380,140,26,13);ctx.fillStyle='#050507';ctx.fill();}
function LS2(){ctx.shadowColor='rgba(0,0,0,0.5)';ctx.shadowBlur=40;ctx.shadowOffsetY=16;}
function noSh(){ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;}
function popIn(lt,d){return backOut(clamp(lt/(d||0.35),0,1));}
// --- порт ночью
function portNight(t,gate){cached('port5',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070A1C');g.addColorStop(0.6,'#1A2240');g.addColorStop(1,'#10121C');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<50;i++){circ(rnd(i+40)*W,rnd(i+41)*560,1.2+rnd(i+3)*1.6);ctx.fillStyle='rgba(255,255,255,0.65)';ctx.fill();}
 // краны
 [[120,1.0],[880,0.8]].forEach(([x,s])=>{ctx.save();ctx.translate(x,1000);ctx.scale(s,s);ctx.strokeStyle='#0C0E18';ctx.lineWidth=14;S([[-60,0],[-60,-700]],16,'#0C0E18');S([[60,0],[60,-700]],16,'#0C0E18');for(let k=0;k<7;k++)S([[-60,-k*100],[60,-k*100-100]],6,'#0C0E18');S([[-300,-700],[420,-700]],22,'#0C0E18');S([[0,-860],[-300,-700]],6,'#0C0E18');S([[0,-860],[420,-700]],6,'#0C0E18');S([[300,-700],[300,-480]],4,'#0C0E18');rr(280,-480,40,40,4);ctx.fillStyle='#0C0E18';ctx.fill();circ(0,-860,10);ctx.fillStyle='#E83A3A';ctx.fill();ctx.restore();});
 // контейнеры стопками
 const C=['#8A2E2A','#2E5A7A','#C88A2A','#3A6A3A','#6A3A6A','#A8502A'];
 for(let r=0;r<3;r++)for(let c=0;c<6;c++){if(rnd(r*9+c)>0.8&&r>0)continue;const x=c*190-40+(r%2)*40,y=1180-r*120;rr(x,y,180,116,4);F(C[(r*2+c)%6],4);for(let k=1;k<9;k++)S([[x+k*20,y+8],[x+k*20,y+108]],3,'rgba(0,0,0,0.3)');ctx.fillStyle='rgba(8,10,26,0.45)';ctx.fillRect(x,y,180,116);}
 // склад №7
 rr(170,860,740,560,6);F('#3A3A46',6);for(let k=0;k<18;k++)S([[180+k*41,870],[180+k*41,1410]],3,'rgba(0,0,0,0.35)');P([[150,880],[540,740],[930,880]]);F('#2A2A34',6);
 rr(330,1000,420,420,4);F('#4A4A56',5);rr(470,900,140,80,6);F('#E8E0C8',4);ctx.font='900 64px Montserrat';ctx.fillStyle='#8A2E2A';ctx.textAlign='center';ctx.fillText('7',540,962);
 // асфальт, лужи
 ctx.fillStyle='#14161E';ctx.fillRect(0,1420,W,500);for(let i=0;i<9;i++){ell(rnd(i+90)*W,1520+rnd(i+91)*360,90+rnd(i)*80,14);ctx.fillStyle='rgba(120,140,190,0.2)';ctx.fill();}
 ctx.fillStyle='rgba(8,10,26,0.35)';ctx.fillRect(0,0,W,H);});
 // ворота (открываются) + свет изнутри
 const o=gate||0;if(o>0){ctx.fillStyle='#FFF2C8';ctx.fillRect(540-210*o,1000,420*o,420);const lg=ctx.createRadialGradient(540,1200,40,540,1300,800);lg.addColorStop(0,`rgba(255,236,180,${0.7*o})`);lg.addColorStop(1,'rgba(255,236,180,0)');ctx.fillStyle=lg;ctx.fillRect(0,600,W,1320);
  ctx.fillStyle=`rgba(255,236,180,${0.3*o})`;P([[540-210*o,1420],[540+210*o,1420],[540+520*o,1920],[540-520*o,1920]]);ctx.fill();}
 [[-1],[1]].forEach(([s])=>{rr(540+s*210*o-(s<0?210:0),1000,210,420,2);F('#4A4A56',4);for(let k=0;k<6;k++)S([[540+s*210*o-(s<0?210:0)+10,1020+k*66],[540+s*210*o-(s<0?210:0)+200,1020+k*66]],3,'rgba(0,0,0,0.3)');});
 if(o===0){ctx.fillStyle='rgba(255,230,160,0.8)';ctx.fillRect(338,1414,404,6);}
 // фонарь над воротами
 const fl=Math.sin(t*23)>0.9?0.15:0.5;rr(520,980,40,14,4);F('#2A2A32',3);const g2=ctx.createRadialGradient(540,990,10,540,1250,520);g2.addColorStop(0,`rgba(255,220,140,${fl})`);g2.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g2;P([[520,994],[560,994],[860,1600],[220,1600]]);ctx.fill();
 for(let i=0;i<6;i++){const x=((t*25+i*240)%(W+600))-300;ell(x,1440+Math.sin(i)*50,320,50);ctx.fillStyle='rgba(170,180,220,0.07)';ctx.fill();}}
// --- салон машины ночью
function carIn(t){const sc=t*900;ctx.save();ctx.beginPath();ctx.rect(560,260,520,700);ctx.clip();ctx.translate(0,-300);roadNight(t,sc);ctx.restore();
 ctx.fillStyle='#14141A';ctx.fillRect(0,0,W,260);ctx.fillRect(0,960,W,H-960);ctx.fillRect(0,260,560,700);
 rr(560,260,520,700,30);ctx.lineWidth=18;ctx.strokeStyle='#0A0A10';ctx.stroke();
 for(let i=0;i<3;i++){const ph=((t*1.3+i*0.33)%1);ctx.fillStyle=`rgba(255,210,140,${0.18*(1-Math.abs(ph-0.5)*2)})`;ctx.fillRect(0,0,W,H);}
 // торпедо и руль
 rr(-40,1380,1160,600,60);F('#1E1E26',6);rr(60,1420,300,90,14);ctx.fillStyle='#0C0C10';ctx.fill();ctx.font='700 40px Montserrat';ctx.fillStyle='#6AE0FF';ctx.textAlign='left';ctx.fillText('01:12',90,1480);
 carExtra(t);}
// ===== СЦЕНЫ =====
function E1(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/2)),540,960);bridgeNight(t);
 hero(260,1880,880,P_(MAX,{look:[14,0],lid:0,brow:'up',mouth:'o',arms:MV.guard()}),t);
 const bw={l:POSE.cross.l,r:{e:[160,380],w:[150,300],h:'palm'}};hero(760,1880,1100,P_(BORIS,{look:[-12,2],arms:bw}),t);const [px,py]=handXY(760,1880,1100,bw.r.w);phoneAt(px,py-40,1.2,'#F2B8C8');
 ctx.restore();dark(0.15);
 if(t<2.0){const k=easeOut(clamp(t/0.3,0,1))*clamp((1.95-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 5',540,436);ctx.restore();}}
function lizaLock(t){const g=ctx.createLinearGradient(0,360,0,1480);g.addColorStop(0,'#F2A8B8');g.addColorStop(1,'#8A5AA8');ctx.fillStyle=g;ctx.fillRect(276,360,528,1120);
 for(let i=0;i<14;i++){circ(300+rnd(i+5)*480,400+rnd(i+6)*1000,6+rnd(i)*10);ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fill();}
 hero(560,2150,1500,P_(LIZA,{look:[0,0],mouth:'smile',lid:0.1,arms:{l:{e:[-200,420],w:[-120,600],h:'palm'},r:{e:[260,200],w:[300,-40],h:'palm'}}}),0);
 ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='300 150px Montserrat';ctx.fillText('23:04',540,560);ctx.font='700 34px Montserrat';ctx.fillText('пятница, 4 декабря',540,620);}
function E2(t,lt){ctx.fillStyle='#0A0E22';ctx.fillRect(0,0,W,H);const g=ctx.createRadialGradient(540,900,50,540,900,900);g.addColorStop(0,'rgba(120,150,220,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const s=lerp(1.0,1.06,ease(lt/2.3));ctx.save();ctx.translate(540,920);ctx.scale(s,s);ctx.rotate(-0.04);ctx.translate(-540,-920);bigPhone(()=>{lizaLock(t);
  card5(540,1180,470,130,(lt-0.5)/0.3,()=>{ctx.textAlign='left';ctx.font='800 28px Montserrat';ctx.fillStyle='#8A8A9A';ctx.fillText('Макс · 3 пропущенных',-210,-14);ctx.font='700 30px Montserrat';ctx.fillStyle='#2A2A34';ctx.fillText('я на мосту. ты где?',-210,30);});},true);noSh();
 // рука Бориса
 rr(160,1300,220,330,90);F(BORIS.skin,7);rr(700,1250,220,330,90);F(BORIS.skin,7);rr(100,1560,320,500,60);F(BORIS.top,7);rr(660,1520,320,500,60);F(BORIS.top,7);ctx.restore();}
function card5(x,y,w,h,k,fn){if(k<=0)return;const s=backOut(Math.min(1,k));ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-w/2,-h/2,w,h,24);ctx.fillStyle='rgba(250,248,244,0.96)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#141012';ctx.stroke();fn();ctx.restore();}
function borisCU(t,lt,o,bg){ctx.save();cam(lerp(2.3,2.5,ease(lt/2.6)),540,1000);(bg||bridgeNight)(t);hero(540,1900,1100,P_(BORIS,Object.assign({look:[0,4],mouthOpen:lip('B',t),arms:POSE.cross},o)),t);ctx.restore();dark(0.18);}
function E3(t,lt){borisCU(t,lt,{lean:t>6.4?0.03:0});}
function E4(t,lt){ctx.save();cam(1.05,540,1000);bridgeNight(t);const st=ease(clamp((lt-0.3)/0.4,0,1)),up=backOut(clamp((lt-1.4)/0.5,0,1));
 hero(lerp(330,190,st),1880,880,P_(MAX,{look:[14,0],brow:'up',mouth:'o',sweat:true,lean:-0.06*st,arms:MV.guard()}),t);
 const ar={l:sw({e:POSE.cross.l.e,w:POSE.cross.l.w,h:'fist'},{e:[-230,250],w:[-220,110],h:'palm'},up),r:sw({e:POSE.cross.r.e,w:POSE.cross.r.w,h:'fist'},{e:[230,250],w:[220,110],h:'palm'},up)};
 hero(760,1880,1100,P_(BORIS,{look:[-12,2],brow:'calm',arms:ar}),t);if(up>0.2)motionArcs(760,1100,0,-1,1,0.6*(1-clamp((lt-1.6)/0.4,0,1)));ctx.restore();dark(0.15);}
function E5(t,lt){borisCU(t,lt,{brow:'calm',arms:{l:{e:[-230,250],w:[-220,110],h:'palm'},r:{e:[230,250],w:[220,110],h:'palm'}}});}
function E6(t,lt){ctx.fillStyle='#1A1010';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.6,1.75,ease(lt/2)),540,1050);warehouseIn(t);
 hero(380,1880,1100,P_(GROM,{look:[14,2],mouth:'smirk',arms:{l:POSE.knuck.l,r:{e:[230,420],w:[400,470],h:'palm'}}}),t);hero(720,1880,1080,P_(KOVAL,{look:[-14,2],mouth:'smile',arms:{l:{e:[-230,420],w:[-360,470],h:'palm'},r:POSE.cross.r}}),t);ctx.restore();
 ctx.fillStyle='rgba(160,40,30,0.38)';ctx.fillRect(0,0,W,H);for(let i=0;i<6;i++){ctx.fillStyle='rgba(255,255,255,0.05)';ctx.fillRect(0,(i*330+lt*400)%H,W,6);}
 card5(540,330,620,120,(lt-0.2)/0.3,()=>{ctx.textAlign='center';ctx.font='900 64px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText('ДОГОВОРИЛИСЬ',0,22);});}
function E7(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/2)),540,1020);bridgeNight(t);hero(540,1900,1050,P_(MAX,{look:[6,0],lid:0,brow:'up',mouth:'o',sweat:true,arms:MV.guard()}),t+Math.sin(t*40)*0.01);ctx.restore();dark(0.18);}
function jeepPhoto(t,k){const g=ctx.createLinearGradient(0,360,0,1480);g.addColorStop(0,'#1A2038');g.addColorStop(1,'#3A3A46');ctx.fillStyle=g;ctx.fillRect(276,360,528,1120);
 ctx.fillStyle='#22222A';ctx.fillRect(276,1150,528,330);for(let i=0;i<5;i++){circ(300+i*120,500+(i%2)*80,30);ctx.fillStyle='rgba(255,220,140,0.3)';ctx.fill();}
 const zk=(k-1)/1.1;ctx.save();ctx.translate(540,lerp(920,900,zk));ctx.scale(k,k);ctx.translate(-lerp(540,403,zk),-lerp(920,877,zk));jeep(560,1200,0.85);
 ctx.save();ctx.beginPath();rr(560-0.85*280,1200-0.85*450,0.85*190,0.85*140,8);ctx.clip();ctx.fillStyle='#2A3448';ctx.fillRect(300,700,300,300);hero(403,1290,500,P_(LIZA,{look:[-6,0],brow:'sad',mouth:'o',lid:0.2,sweat:true,arms:MV.guard()}),t);ctx.fillStyle='rgba(90,110,150,0.3)';ctx.fill();ctx.restore();ctx.restore();
 ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fillRect(276,360,528,1120);}
function E8(t,lt){ctx.fillStyle='#0A0E22';ctx.fillRect(0,0,W,H);const k=lerp(1,2.1,ease(clamp((lt-1.8)/1.4,0,1)));
 ctx.save();ctx.translate(540,960);const s=popIn(lt,0.4);ctx.scale(s,s);ctx.translate(-540,-960);bigPhone(()=>{jeepPhoto(t,k);
  ctx.textAlign='center';ctx.font='700 30px Montserrat';ctx.fillStyle='rgba(255,255,255,0.8)';ctx.fillText('Фото · сегодня 22:41',540,420);
  if(lt>2.9){ctx.save();ctx.lineWidth=7;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.arc(540,900,150*backOut(clamp((lt-2.9)/0.3,0,1)),0,7);ctx.stroke();ctx.restore();}},false);noSh();ctx.restore();
 tag(16.25,t,'ЛИЗА В БАТИНОМ ДЖИПЕ',540,250,'#E8302A');}
function E9(t,lt){ctx.save();cam(1.05,540,1000);bridgeNight(t);const d=ease(clamp((lt-0.3)/0.6,0,1))*(1-ease(clamp((lt-2.4)/0.2,0,1)));jeep(800,1880,1.1,d);
 hero(lerp(560,640,ease(clamp((lt-0.2)/0.6,0,1))),1880,1100,P_(BORIS,{look:[-12,2],mouthOpen:lip('B',t),walk:lt<0.8?t*5:undefined,arms:{l:{e:[-230,300],w:[-330,240],h:'point'},r:{e:[150,430],w:[260,480],h:'palm'}}}),t);
 hero(lerp(200,330,ease(clamp((lt-1.4)/1.0,0,1))),1880,880,P_(MAX,{look:[14,0],brow:'sad',mouth:'flat',walk:lt>1.4&&lt<2.4?t*6:undefined,arms:lt>1.4&&lt<2.4?MV.run(t*6):MV.chest()}),t);ctx.restore();dark(0.15);}
function E10(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/2)),540,960);carIn(t);const bb=Math.sin(t*14)*3;
 hero(300,2050+bb,1250,P_(BORIS,{look:[10,0],tilt:0,arms:{l:{e:[-200,430],w:[-80,560],h:'fist'},r:{e:[200,430],w:[120,560],h:'fist'}}}),t);
 ctx.save();ctx.translate(250,1440);ctx.rotate(Math.sin(t*1.7)*0.06);circ(0,0,230);ctx.lineWidth=40;ctx.strokeStyle='#0C0C10';ctx.stroke();S([[-220,0],[220,0]],30,'#0C0C10');circ(0,0,60);ctx.fillStyle='#22222A';ctx.fill();ctx.restore();
 ctx.restore();dark(0.12);}
function E11(t,lt){ctx.fillStyle='#0C0C12';ctx.fillRect(0,0,W,H);ctx.save();ctx.translate(540,820);ctx.scale(lerp(1,1.06,ease(lt/1.7)),lerp(1,1.06,ease(lt/1.7)));
 rr(-470,-180,940,360,60);F('#1C1C22',10);ctx.save();rr(-440,-150,880,300,44);ctx.clip();ctx.fillStyle='#2A2A38';ctx.fillRect(-440,-150,880,300);ctx.translate(-540,-820);
 hero(540,2880,2400,P_(BORIS,{look:[14,2],arms:POSE.cross}),t);const gl=((t*0.8)%1.5);ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(200+gl*500,600,40,400);ctx.restore();
 S([[0,-180],[0,-500]],22,'#0C0C10');ctx.restore();
 for(let i=0;i<4;i++){const y=1200+i*160;ctx.fillStyle=`rgba(255,210,140,${0.06+0.04*Math.sin(t*3+i)})`;ctx.fillRect(0,y,W,60);}
 tag(25.35,t,'ОН СЛЕДИТ ЗА ДОРОГОЙ СЗАДИ',540,1500,'#C9A24A');}
function E12(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.3)),540,960);portNight(t,0);ctx.restore();tag(27.05,t,'ПОРТ · 01:30',540,150,'#5AA0E8');}
function E13(t,lt){ctx.save();cam(lerp(2.0,2.15,ease(lt/1.3)),540,1250);portNight(t,0);ctx.restore();[29.4,30.0].forEach(a=>wavesB(540,1220,a,t));}
function wavesB(x,y,t0,t){const d=t-t0;if(d<0||d>0.8)return;for(let k=0;k<3;k++){const r=60+k*40+d*120,a=Math.max(0,0.9-d-k*0.2);ctx.save();ctx.globalAlpha=a;[-1,1].forEach(sd=>{ctx.beginPath();ctx.arc(x,y,r,sd>0?-0.6:Math.PI-0.6,sd>0?0.6:Math.PI+0.6);ctx.lineWidth=8;ctx.strokeStyle='#F4EEDC';ctx.stroke();});ctx.restore();}}
function E14(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/1.7)),540,1020);portNight(t,0);hero(540,1900,1050,P_(MAX,{look:[-10,0],lid:0,brow:'up',mouth:'o',sweat:true,lean:-0.03,arms:MV.guard()}),t);ctx.restore();dark(0.15);}
function E15(t,lt){ctx.fillStyle='#08080C';ctx.fillRect(0,0,W,H);const o=lerp(150,180,Math.sin(t*2)*0.5+0.5);ctx.save();ctx.beginPath();ctx.rect(540-o,0,o*2,H);ctx.clip();
 ctx.fillStyle='#E8D8B0';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(2.4,2.55,ease(lt/1.9)),540,1000);hero(540+Math.sin(t*30)*3,1900,1050,P_(LIZA,{look:[0,0],lid:0,brow:'up',mouth:'o',mouthOpen:lip('L',t),sweat:true,arms:MV.panic()}),t);ctx.restore();
 ctx.fillStyle='rgba(60,30,10,0.25)';ctx.fillRect(0,0,W,H);ctx.restore();ctx.fillStyle='#3A3A46';ctx.fillRect(0,0,540-o,H);ctx.fillRect(540+o,0,540-o,H);for(let k=0;k<12;k++){S([[0,k*170],[540-o,k*170]],4,'rgba(0,0,0,0.35)');S([[540+o,k*170],[W,k*170]],4,'rgba(0,0,0,0.35)');}}
function E16(t,lt){ctx.save();cam(1.1,540,1040);portNight(t,0);jeep(860,1700,0.7);
 const bw={l:POSE.cross.l,r:{e:[200,300],w:[120,90],h:'palm'}};hero(700,1700,700,P_(BORIS,{look:[-6,0],mouthOpen:lip('B',t),arms:bw}),t);const [px,py]=handXY(700,1700,700,bw.r.w);phoneAt(px+6,py+4,0.7);
 const tw=ease(clamp(lt/0.35,0,1));hero(260,2050,1250,P_(MAX,{look:[lerp(-12,14,tw),0],brow:'up',mouth:'o',sweat:true,lean:lerp(-0.05,0.04,tw),arms:MV.guard()}),t);if(lt<0.4)motionArcs(260,1300,1,0,1.2,1-lt/0.4);ctx.restore();dark(0.12);}
function E17(t,lt){const bw={l:POSE.cross.l,r:{e:[200,300],w:[120,90],h:'palm'}};borisCU(t,lt,{look:[4,2],arms:bw},t=>portNight(t,0));
 const k=lerp(2.3,2.5,ease(lt/2.6));const [hx,hy]=handXY(540,1900,1100,bw.r.w);phoneAt(540+(hx+6-540)*k,1000*0+960+(hy+4-1000)*k,k*1.0);}
function E18(t,lt){const o=ease(clamp((lt-0.2)/1.8,0,1));ctx.save();cam(lerp(1.4,1.55,ease(lt/3.2)),540,1200);portNight(t,o);
 if(lt>1.4){const a=clamp((lt-1.4)/0.6,0,1);ctx.save();ctx.globalAlpha=a;hero(540,1420,560,P_(GROM,{arms:POSE.knuck}),t);ctx.fillStyle='rgba(10,8,14,0.9)';ctx.beginPath();ctx.rect(330,1000,420,420);ctx.globalCompositeOperation='source-atop';ctx.fill();ctx.restore();}
 ctx.restore();}
function E19(t,lt){ctx.save();cam(lerp(1.5,1.7,ease(lt/2.3)),540,1260);portNight(t,1);const wk=ease(clamp(lt/2.0,0,1));
 hero(540,lerp(1440,1640,wk),lerp(600,760,wk),P_(GROM,{look:[0,2],mouth:'smirk',walk:wk<1?t*4:undefined,arms:wk<1?MV.run(t*4):POSE.knuck}),t);ctx.restore();
 dark(0.25,'10,6,4');}
function E20(t,lt){ctx.fillStyle='#F2E2B8';ctx.fillRect(0,0,W,H);const g=ctx.createRadialGradient(540,700,50,540,700,1100);g.addColorStop(0,'rgba(255,250,230,1)');g.addColorStop(1,'rgba(150,110,60,1)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.save();cam(lerp(2.3,2.6,ease(lt/2.6)),540,1000);hero(540,1900,1100,P_(GROM,{look:[0,3],mouth:'smirk',mouthOpen:lip('G',t),arms:POSE.knuck,tilt:lerp(0,-0.04,ease(lt/2))}),t);ctx.restore();
 ctx.fillStyle='rgba(20,12,8,0.38)';ctx.fillRect(0,0,W,H);if(lt>0.4)pulse(t,0.35);}
function E_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 6 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 5',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
const SC=SC5.map(([a,n])=>[a,eval(n)]);const SUBY=SY5;
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();noSh();sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
