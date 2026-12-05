// ---------- СЕРИЯ 6 «Причал» ----------
function mo(who,t){const LK={grom:'G',liza:'L',boris:'B',koval:'K'};if(LK[who])return lip(LK[who],t);for(const [a,b] of (TALK6[who]||[]))if(t>a&&t<b)return 0.25+0.55*Math.abs(Math.sin(t*13+(who.length)));return 0;}
function card6(x,y,w,h,k,fn){if(k<=0)return;const s=backOut(Math.min(1,k));ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-w/2,-h/2,w,h,24);ctx.fillStyle='rgba(250,248,244,0.96)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#141012';ctx.stroke();fn();ctx.restore();}
function CU(o,t,lt,bg,x){ctx.save();cam(lerp(2.3,2.5,ease(lt/2.6)),540,1000);bg(t);hero(x||540,1900,1100,o,t);ctx.restore();}
// мигалки: синий/красный свет волнами
function siren(t,a){if(a<=0)return;const ph=(t*2.4)%1,b=ph<0.5;const g=ctx.createRadialGradient(b?120:960,500,40,b?120:960,700,1300);g.addColorStop(0,`rgba(${b?'40,90,255':'255,40,40'},${0.45*a})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle=`rgba(${b?'30,60,200':'200,30,30'},${0.12*a*(0.6+0.4*Math.sin(t*30))})`;ctx.fillRect(0,0,W,H);}
// руки от первого лица
function povArms(lx,ly,rx,ry,col){[[lx,ly,-1],[rx,ry,1]].forEach(([x,y,s])=>{ctx.save();ctx.translate(x,y);ctx.rotate(s*-0.25);rr(-70,40,140,700,60);F(col||MAX.top,7);rr(-60,-60,120,140,50);F(MAX.skin,7);S([[-30,-40],[-30,0]],4,'rgba(0,0,0,0.25)');S([[0,-50],[0,-5]],4,'rgba(0,0,0,0.25)');S([[30,-40],[30,0]],4,'rgba(0,0,0,0.25)');ctx.restore();});}
// --- причал ночью: перспектива досок, краны, вода, лодка у крана 3
function pierNight(t,boat,stern){cached('pier6',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060818');g.addColorStop(0.5,'#18203E');g.addColorStop(1,'#0A0C16');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<60;i++){circ(rnd(i+11)*W,rnd(i+12)*620,1+rnd(i+13)*1.8);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
 circ(820,260,70);ctx.fillStyle='#F2EAD0';ctx.fill();circ(845,245,60);ctx.fillStyle='#1A2240';ctx.fill();
 // дальний берег с огнями
 ctx.fillStyle='#0C1020';ctx.fillRect(0,700,W,60);for(let i=0;i<40;i++){ctx.fillStyle=['#F2C86A','#E8E0C8','#E87A4A'][i%3];ctx.fillRect(rnd(i+70)*W,705+rnd(i+71)*40,6,6);}
 // краны с номерами
 [[150,1.05,'1'],[560,0.7,'2'],[930,0.85,'3']].forEach(([x,s,n])=>{ctx.save();ctx.translate(x,880);ctx.scale(s,s);const c='#0C0E18';S([[-60,0],[-60,-640]],16,c);S([[60,0],[60,-640]],16,c);for(let k=0;k<6;k++)S([[-60,-k*100],[60,-k*100-100]],6,c);S([[-280,-640],[360,-640]],22,c);S([[0,-800],[-280,-640]],6,c);S([[0,-800],[360,-640]],6,c);S([[260,-640],[260,-420]],4,c);rr(240,-420,40,40,4);ctx.fillStyle=c;ctx.fill();
  rr(-50,-300,100,110,8);F('#E8C83A',5);ctx.font='900 90px Montserrat';ctx.textAlign='center';ctx.fillStyle='#141012';ctx.fillText(n,0,-212);circ(0,-800,10);ctx.fillStyle='#E83A3A';ctx.fill();ctx.restore();});
 // вода
 const wg=ctx.createLinearGradient(0,760,0,H);wg.addColorStop(0,'#1A2850');wg.addColorStop(1,'#060A18');ctx.fillStyle=wg;ctx.fillRect(0,760,W,H-760);
 // причал (перспектива)
 P([[470,800],[610,800],[1180,1920],[-100,1920]]);F('#4A3626',5);for(let k=0;k<26;k++){const y=800+Math.pow(k/26,1.7)*1120,hw=70+((y-800)/1120)*570;S([[540-hw,y],[540+hw,y]],2+k*0.25,'rgba(20,12,8,0.6)');}
 for(let k=0;k<16;k++){const f=k/16;S([[470+140*f,800],[-100+1280*f,1920]],2,'rgba(20,12,8,0.35)');}
 // кнехты, бочки, сеть, канат
 [[0.35,-1],[0.62,1],[0.85,-1]].forEach(([f,s])=>{const y=800+f*f*1120,hw=70+f*f*570,x=540+s*(hw-30*f),r=12+f*40;rr(x-r,y-r*2.2,r*2,r*2.2,r*0.4);F('#2A2A32',3+f*3);ell(x,y-r*2.2,r*1.2,r*0.4);F('#3A3A44',3);});
 rr(40,1500,170,230,20);F('#7A3A2A',6);S([[40,1560],[210,1560]],6,'#3A1A10');S([[40,1670],[210,1670]],6,'#3A1A10');rr(820,1420,190,140,12);F('#3A5A6A',6);for(let k=0;k<6;k++)S([[830+k*30,1430],[850+k*30,1550]],2,'rgba(0,0,0,0.4)');
 ctx.fillStyle='rgba(6,8,24,0.3)';ctx.fillRect(0,0,W,H);});
 // блики воды
 for(let i=0;i<22;i++){const y=780+rnd(i+30)*1100,x=((rnd(i+31)*W+t*20*(i%2?1:-1))%W+W)%W;if(Math.abs(x-540)<70+((y-800)/1120)*570)continue;S([[x,y],[x+30+rnd(i)*40,y]],3,`rgba(160,190,255,${0.15+0.15*Math.sin(t*3+i)})`);}
 // фонари на столбах (мигает один)
 [[300,0.6],[780,0.5]].forEach(([x,s],i)=>{const fl=i===1&&Math.sin(t*19)>0.85?0.1:0.55;const g2=ctx.createRadialGradient(x,880-500*s,5,x,1100,500);g2.addColorStop(0,`rgba(255,220,150,${fl})`);g2.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g2;ctx.fillRect(x-500,880-520*s,1000,1000);S([[x,880],[x,880-500*s]],8,'#0C0E18');circ(x,880-500*s,10);ctx.fillStyle='#FFE8B0';ctx.fill();});
 if(boat){const by=1010+Math.sin(t*1.6)*8;ctx.save();ctx.translate(860,by);ctx.rotate(Math.sin(t*1.3)*0.02);P([[-170,0],[170,0],[130,70],[-150,70]]);F('#E8E4DA',6);S([[-170,14],[170,14]],8,'#8A2E2A');rr(110,-50,40,60,6);F('#2A2A32',4);
  if(stern){const a=clamp(stern,0,1);ctx.globalAlpha=a;ell(120,-90,34,40);ctx.fillStyle='#0A0A10';ctx.fill();rr(80,-60,80,70,20);ctx.fill();circ(110,-96,4);ctx.fillStyle='#F2E8C8';ctx.fill();ctx.globalAlpha=1;}ctx.restore();ell(860,by+72,190,14);ctx.fillStyle='rgba(160,190,255,0.25)';ctx.fill();}
 for(let i=0;i<6;i++){const x=((t*30+i*240)%(W+600))-300;ell(x,1000+Math.sin(i)*60,320,50);ctx.fillStyle='rgba(170,180,220,0.07)';ctx.fill();}}
// --- склад изнутри с пятном света
function whLight(t){warehouseIn(t);const sw2=Math.sin(t*1.4)*60;const g=ctx.createRadialGradient(540+sw2,600,20,540+sw2,1500,900);g.addColorStop(0,'rgba(255,230,170,0.5)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);S([[540,0],[540+sw2*0.6,420]],5,'#141012');rr(500+sw2*0.6,420,80,40,10);F('#2A2A32',3);}
// ===== СЦЕНЫ =====
function title6(t){if(t>2.4)return;const k=easeOut(clamp(t/0.3,0,1))*clamp((2.35-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 6',540,436);ctx.restore();}
function F1(t,lt){ctx.save();cam(lerp(1.5,1.65,ease(lt/2.6)),540,1260);portNight(t,1);const wk=ease(clamp(lt/2.4,0,1));hero(540,lerp(1520,1680,wk),lerp(680,800,wk),P_(GROM,{look:[0,2],mouth:'flat',walk:t*4,arms:MV.run(t*4)}),t);ctx.restore();dark(0.2,'10,6,4');title6(t);}
function F2(t,lt){const c=ease(clamp((lt-0.3)/0.5,0,1));ctx.save();cam(1.1,540,1040);portNight(t,1-c);
 hero(lerp(200,330,c),1720,760,P_(BORIS,{look:[10,0],brow:'angry',lean:0.1*(1-c),arms:{l:{e:[-200,300],w:[-120,200],h:'palm'},r:{e:[200,300],w:[260,220],h:'palm'}}}),t);
 hero(700,2050,1250,P_(MAX,{look:[-14,0],brow:'up',mouth:'o',sweat:true,arms:MV.guard()}),t);ctx.restore();dark(0.15);}
function F3(t,lt){const tw=ease(clamp(lt/0.35,0,1));CU(P_(MAX,{look:[lerp(-14,10,tw),0],lid:0,brow:'up',mouth:'o',sweat:true,arms:MV.guard()}),t,lt,t=>whLight(t));if(lt<0.4)motionArcs(540,1000,1,0,1.2,1-lt/0.4);dark(0.12);}
function F4(t,lt){CU(P_(GROM,{look:[0,3],mouth:'smirk',mouthOpen:mo('grom',t),arms:POSE.knuck}),t,lt,whLight);dark(0.1,'20,10,4');}
function F5(t,lt){ctx.save();cam(lerp(1.05,1.12,ease(lt/2)),540,1000);whLight(t);rr(700,1500,260,200,10);F('#8A6A3A',6);S([[700,1600],[960,1600]],4,'rgba(0,0,0,0.3)');
 hero(830,1560,760,P_(LIZA,{look:[-10,2],brow:'sad',mouth:'flat',sweat:true,arms:MV.chest()}),t);hero(520,1800,1000,P_(GROM,{look:[-12,0],mouthOpen:mo('grom',t),arms:{l:{e:[-230,300],w:[-200,200],h:'palm'},r:POSE.knuck.r}}),t);
 hero(170,2050,1150,P_(MAX,{look:[14,0],brow:'angry',mouth:'flat',arms:MV.guard()}),t);ctx.restore();dark(0.1);}
function F6(t,lt){ctx.save();cam(1.08,540,1000);whLight(t);const th=clamp((lt-0.3)/0.8,0,1);
 hero(720,1820,1050,P_(GROM,{look:[-12,0],arms:th<0.2?POSE.knuck:{l:POSE.knuck.l,r:{e:[230,250],w:[-200,250],h:'palm'}}}),t);hero(220,1950,1100,P_(MAX,{look:[12,-2],brow:'up',mouth:'o',arms:th>0.95?{l:{e:[-200,320],w:[20,330],h:'palm'},r:{e:[200,320],w:[60,330],h:'palm'}}:MV.guard()}),t);
 if(th>0&&th<1){const x=lerp(560,280,th),y=lerp(1250,1300,th)-Math.sin(th*Math.PI)*260;ctx.save();ctx.translate(x,y);ctx.rotate(th*6);rr(-80,-60,160,120,6);F('#C8A060',5);ctx.restore();motionArcs(x+60,y,1,0,0.8,0.8);}
 ctx.restore();dark(0.1);}
function F7(t,lt){whLight(t);dark(0.5);const o=ease(clamp(lt/0.5,0,1));ctx.save();ctx.translate(540,1000);ctx.rotate(-0.05);ctx.scale(lerp(0.9,1.05,ease(lt/3)),lerp(0.9,1.05,ease(lt/3)));
 rr(-400,-560,800,1000,14);F('#C8A060',7);rr(-360,-520,720,920,8);ctx.fillStyle='#F2ECDC';ctx.fill();
 // фото: Коваль берёт конверт
 const p=popIn(lt-0.4,0.35);if(p>0){ctx.save();ctx.scale(p,p);ctx.rotate(0.04);rr(-300,-460,600,560,6);F('#F8F6F0',5);ctx.save();rr(-270,-430,540,440,4);ctx.clip();ctx.fillStyle='#2A3040';ctx.fillRect(-270,-430,540,440);ctx.translate(-540,-1000);
  hero(400,1600,900,P_(KOVAL,{look:[10,0],mouth:'smirk',arms:{l:POSE.cross.l,r:{e:[230,320],w:[300,330],h:'palm'}}}),t);rr(800,1290,60,240,20);F('#4A4A56',5);rr(820,1310,90,40,6);ctx.restore();
  ctx.save();ctx.translate(-540,-1000);rr(780,1300,110,70,6);F('#E8DCC0',4);ctx.restore();ctx.restore();
  ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fillRect(-270,-430,540,440);ctx.restore();
  ctx.font='700 30px Montserrat';ctx.textAlign='center';ctx.fillStyle='#2A2A34';ctx.fillText('14.11 · 23:10 · ПРИЧАЛ',0,180);}
 if(lt>2.2){ctx.lineWidth=7;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.arc(0,-130,150*backOut(clamp((lt-2.2)/0.3,0,1)),0,7);ctx.stroke();}ctx.restore();
 povArms(250,1650,830,1650);tag(12.5,t,'КОВАЛЬ БЕРЁТ ДЕНЬГИ',540,250,'#E8302A');}
function F8(t,lt){CU(P_(GROM,{look:[2,3],brow:'angry',mouth:'flat',mouthOpen:mo('grom',t),arms:{l:{e:[-230,300],w:[-120,230],h:'point'},r:POSE.knuck.r}}),t,lt,whLight);dark(0.1,'20,10,4');}
function F9(t,lt){ctx.fillStyle='#1A1010';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.3,1.4,ease(lt/2)),540,1050);pierNight(t,false);
 hero(380,1500,800,P_(KOVAL,{look:[10,0],mouth:'smirk',arms:{l:POSE.cross.l,r:{e:[230,320],w:[330,330],h:'palm'}}}),t);hero(680,1500,820,P_(BORIS,{look:[-10,0],arms:POSE.cross}),t);
 rr(820,1200,240,320,6);F('#8A2E2A',5);hero(900,1480,600,P_(LIZA,{look:[-12,0],lid:0,brow:'up',mouth:'o',arms:MV.guard()}),t);rr(960,1180,140,360,6);F('#8A2E2A',5);ctx.restore();
 ctx.fillStyle='rgba(160,40,30,0.38)';ctx.fillRect(0,0,W,H);for(let i=0;i<6;i++){ctx.fillStyle='rgba(255,255,255,0.05)';ctx.fillRect(0,(i*330+lt*400)%H,W,6);}
 card6(540,330,560,120,(lt-0.2)/0.3,()=>{ctx.textAlign='center';ctx.font='900 64px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText('ОНА ВИДЕЛА',0,22);});}
function F10(t,lt){CU(P_(GROM,{look:[0,4],brow:'angry',mouth:'flat',mouthOpen:mo('grom',t),arms:POSE.knuck,tilt:-0.03}),t,lt,whLight);dark(0.12,'20,10,4');}
function F11(t,lt){CU(P_(LIZA,{look:[-6,2],brow:'sad',mouth:'flat',mouthOpen:mo('liza',t),lid:0.15,sweat:true,arms:MV.chest()}),t,lt,whLight);dark(0.08);}
function F12(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/2.3)),540,960);portNight(t,0.15);const k=clamp((lt-0.3)/0.5,0,1);
 for(let i=0;i<3;i++){const x=lerp(-200,140+i*150,ease(clamp((lt-0.4-i*0.3)/1.2,0,1)));ellipseCar(x,1560-i*30,0.6,t);}ctx.restore();siren(t,k);}
function ellipseCar(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-160,-90,320,90,24);F('#E8E8EE',6);rr(-100,-150,200,70,20);F('#E8E8EE',6);S([[-160,-40],[160,-40]],14,'#2A4A9A');rr(-50,-172,100,22,8);ctx.fillStyle=(t*2.4)%1<0.5?'#3A6AFF':'#FF3A3A';ctx.fill();
 [[-100],[100]].forEach(([wx])=>{circ(wx,0,36);F('#141016',5);});circ(150,-50,16);ctx.fillStyle='#FFF4C0';ctx.fill();ctx.restore();}
function F13(t,lt){CU(P_(MAX,{look:[-10,0],lid:0,brow:'up',mouth:'o',sweat:true,arms:MV.guard()}),t,lt,t=>portNight(t,1));dark(0.15);siren(t,1);}
function F14(t,lt){ctx.save();cam(1.1,540,1040);portNight(t,1);const r=ease(clamp(lt/0.9,0,1));hero(lerp(980,700,r),1780,1000,P_(BORIS,{look:[-12,0],brow:'up',mouth:'o',mouthOpen:mo('boris',t),sweat:true,walk:r<1?t*7:undefined,arms:r<1?MV.run(t*7):{l:{e:[-230,250],w:[-330,180],h:'point'},r:POSE.cross.r}}),t);
 hero(260,1900,1100,P_(GROM,{look:[12,0],brow:'angry',arms:POSE.knuck}),t);ctx.restore();siren(t,1);}
function F15(t,lt){const th=clamp((lt-0.6)/0.4,0,1);CU(P_(GROM,{look:[0,3],brow:'angry',mouthOpen:mo('grom',t),arms:th<0.3?{l:POSE.knuck.l,r:{e:[230,300],w:[200,200],h:'fist'}}:{l:POSE.knuck.l,r:{e:[230,250],w:[420,150],h:'palm'}}}),t,lt,whLight);siren(t,0.6);
 if(th>0){const x=lerp(760,1000,th),y=lerp(850,700,th);ctx.save();ctx.translate(x,y);ctx.rotate(th*8);circ(0,0,26);ctx.lineWidth=8;ctx.strokeStyle='#C8C8D0';ctx.stroke();rr(18,-8,70,16,4);F('#C8C8D0',3);ctx.restore();}}
function F16(t,lt){portNight(t,1);dark(0.55);siren(t,0.7);const c=ease(clamp((lt-0.3)/0.3,0,1));const ky=lerp(300,900,c);
 ctx.save();ctx.translate(560,ky);ctx.rotate((1-c)*6);circ(0,0,70);ctx.lineWidth=18;ctx.strokeStyle='#D8D8E0';ctx.stroke();rr(50,-22,220,44,10);F('#C8C8D0',5);for(let k=0;k<4;k++)S([[150+k*30,22],[150+k*30,40]],8,'#C8C8D0');rr(-60,40,90,120,18);F('#8A2E2A',5);ctx.restore();
 povArms(lerp(320,480,c),lerp(1500,1100,c),900,1700);}
function F17(t,lt){ctx.save();cam(1.08,540,1000);whLight(t);const g=ease(clamp((lt-0.5)/0.6,0,1));
 hero(820,1820,1050,P_(GROM,{look:[-12,0],brow:'angry',mouthOpen:mo('grom',t),arms:{l:{e:[-230,250],w:[-360,180],h:'point'},r:POSE.knuck.r}}),t);
 hero(lerp(250,180,g),1900,1080,P_(MAX,{look:[12,0],brow:'angry',arms:{l:MV.guard().l,r:{e:[230,330],w:[lerp(260,360,g),360],h:'fist'}}}),t);hero(lerp(520,400,g),1840,820,P_(LIZA,{look:[-12,0],brow:'up',mouth:'o',lean:-0.08*g,arms:MV.guard()}),t);ctx.restore();siren(t,0.8);}
function F18(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/2.2)),540,960);pierNight(t,true);const r=ease(clamp(lt/2.2,0,1));
 hero(lerp(470,420,r),lerp(1100,1800,r),lerp(380,1050,r),P_(LIZA,{look:[0,0],brow:'up',mouth:'o',walk:t*7,arms:MV.run(t*7)}),t);hero(lerp(620,700,r),lerp(1060,1900,r),lerp(360,1150,r),P_(MAX,{look:[0,0],brow:'angry',walk:t*7+1,arms:MV.run(t*7+1)}),t);ctx.restore();siren(t,0.35);}
function F19(t,lt){ctx.save();cam(lerp(1.3,1.4,ease(lt/3)),540,1150);portNight(t,1);ctx.restore();siren(t,1);for(let i=0;i<5;i++){const a=Math.max(0,Math.sin(t*9+i*2));circ(200+i*170,1180+Math.sin(i)*60,30*a);ctx.fillStyle=`rgba(255,240,200,${0.8*a})`;ctx.fill();}
 const sh=clamp((lt-1.0)/0.5,0,1);if(sh>0)for(let k=0;k<14;k++){const a=k*0.45;ctx.save();ctx.translate(760+Math.cos(a)*sh*240,1100+Math.sin(a)*sh*240+sh*sh*200);ctx.rotate(a+sh*4);P([[0,-14],[10,10],[-12,6]]);ctx.fillStyle=`rgba(200,230,255,${1-sh})`;ctx.fill();ctx.restore();}}
function F20(t,lt){ctx.save();cam(lerp(1.4,1.55,ease(lt/1.8)),690,1000);pierNight(t,true);hero(lerp(620,700,ease(lt/1.8)),1180,480,P_(MAX,{look:[10,0],walk:t*7,arms:MV.run(t*7)}),t);hero(lerp(520,610,ease(lt/1.8)),1170,400,P_(LIZA,{look:[10,0],walk:t*7+1,arms:MV.run(t*7+1)}),t);ctx.restore();}
function F21(t,lt){const j=clamp(lt/0.5,0,1);ctx.save();cam(lerp(2.0,2.15,ease(lt/2.4)),800,960);pierNight(t,true,0);ctx.restore();
 if(j<1){const x=lerp(560,640,j),y=lerp(900,1150,j)-Math.sin(j*Math.PI)*120;ctx.save();hero(x,y+360,1000,P_(MAX,{look:[10,0],brow:'up',arms:MV.panic()}),t);ctx.restore();}
 else{CU(P_(MAX,{look:[12,-2],lid:0,brow:'up',mouth:'o',sweat:true,arms:MV.guard()}),t,lt-0.5,t=>pierNight(t,true,0));}dark(0.1);}
function F22(t,lt){ctx.save();cam(lerp(3.2,3.6,ease(lt/2.5)),900,960);pierNight(t,true,clamp(lt/1.4,0,1));ctx.restore();dark(0.15);
 if(lt>1.0){const a=clamp((lt-1.0)/0.8,0,1);const g=ctx.createRadialGradient(700,900,20,700,900,500);g.addColorStop(0,`rgba(255,220,150,${0.35*a})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
 wavesSnd(540,1250,t,lt);}
function wavesSnd(x,y,t,lt){}
function F23(t,lt){ctx.fillStyle='#0A0C18';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(2.3,2.6,ease(lt/3.5)),540,1000);pierNight(t,false);
 const g=ctx.createRadialGradient(540,700,30,540,800,800);g.addColorStop(0,'rgba(255,220,150,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 hero(540,1900,1100,P_(KOVAL,{look:[0,3],lid:0.45,brow:'calm',mouth:'smirk',mouthOpen:mo('koval',t),tilt:lerp(0,-0.04,ease(lt/2)),arms:POSE.cross}),t);ctx.restore();
 ctx.fillStyle='rgba(10,10,30,0.3)';ctx.fillRect(0,0,W,H);if(lt>0.4)pulse(t,0.35);}
function F_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 7 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 6',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
const SC=SC6.map(([a,n])=>[a,eval(n)]);const SUBY=SY6;
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();noSh();sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
