// ---------- СЕРИЯ 9 «Мама» ----------
function glow(x,y,r,rgb,a){const g=ctx.createRadialGradient(x,y,5,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
mo=function(who,t){const LK={grom:'G',liza:'L',boris:'B',koval:'K',mama:'M'};if(LK[who]&&LIPX[LK[who]])return lip(LK[who],t);for(const [a,b] of (TALK8[who]||[]))if(t>a&&t<b)return 0.25+0.55*Math.abs(Math.sin(t*13+(who.length)));return 0;};
function title9(t){if(t>2.6)return;const k=easeOut(clamp((t-0.2)/0.3,0,1))*clamp((2.55-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 9',540,436);ctx.restore();}
const MAMA9=P_(MAMA7,{top:'#2A3A44',topT:'jacket',inner:'#C8506A'});const MAMA9H=P_(MAMA9,{hairS:'short'});
// ---- подводный мир ----
function underwater(t,lightX,lightA){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1E3E66');g.addColorStop(0.5,'#0C1E3A');g.addColorStop(1,'#02060E');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // поверхность воды сверху: рябь
 for(let i=0;i<14;i++){const y=60+i*18;S([[0,y+Math.sin(t*2+i)*10],[W,y+Math.sin(t*2+i+2)*10]],3,`rgba(160,200,255,${0.12-i*0.008})`);}
 // лучи света сквозь воду
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=(lightX||540)+(i-2)*110+Math.sin(t*0.7+i)*30;const gg=ctx.createLinearGradient(0,0,0,H);gg.addColorStop(0,`rgba(200,230,255,${0.16*(lightA??1)})`);gg.addColorStop(1,'rgba(200,230,255,0)');ctx.fillStyle=gg;P([[x-30,0],[x+30,0],[x+200+i*30,H],[x-160-i*30,H]]);ctx.fill();}ctx.restore();
 // сваи вдали, водоросли
 for(let i=0;i<5;i++){const x=80+i*230;rr(x,0,50+i%2*20,H,6);ctx.fillStyle=`rgba(10,20,34,${0.5+0.1*(i%3)})`;ctx.fill();for(let k=0;k<6;k++)S([[x+10,900+k*160],[x+10+Math.sin(t*1.2+k+i)*40,820+k*160]],6,'rgba(30,70,60,0.5)');}
 // частицы
 for(let i=0;i<50;i++){const x=(rnd(i+5)*W+Math.sin(t*0.5+i)*20)%W,y=(rnd(i+6)*H-t*20*(0.3+rnd(i)))%H;circ(x,(y+H)%H,1.5+rnd(i+7)*2.5);ctx.fillStyle='rgba(200,225,255,0.25)';ctx.fill();}}
function bubbles(t,x,y,n,sp){for(let i=0;i<n;i++){const ph=((t*sp+rnd(i+90))%1);const bx=x+Math.sin(t*4+i)*30+(rnd(i+91)-0.5)*140,by=y-ph*900;circ(bx,by,5+rnd(i+92)*16);ctx.lineWidth=3;ctx.strokeStyle=`rgba(220,240,255,${0.8*(1-ph)})`;ctx.stroke();}}
function uwTint(a){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle=`rgba(90,150,220,${a})`;ctx.fillRect(0,0,W,H);ctx.restore();}
// ---- под причалом ----
function underPier(t,beamX,steps){ctx.fillStyle='#04060E';ctx.fillRect(0,0,W,H);
 // доски сверху с щелями света
 for(let i=0;i<9;i++){const x=i*125;rr(x,-20,118,560,4);F('#2A1E16',4);}
 for(let i=1;i<9;i++){const x=i*125-4;const a=0.35+0.25*Math.sin(t*0.8+i);ctx.fillStyle=`rgba(255,220,160,${a})`;ctx.fillRect(x,-20,6,560);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,540,0,1500);g.addColorStop(0,`rgba(255,220,160,${a*0.25})`);g.addColorStop(1,'rgba(255,220,160,0)');ctx.fillStyle=g;P([[x,540],[x+6,540],[x+60,1500],[x-50,1500]]);ctx.fill();ctx.restore();}
 S([[0,540],[W,540]],26,'#1A120C');
 // тени ног в щелях
 if(steps)steps.forEach(([x,a])=>{ctx.fillStyle=`rgba(0,0,0,${a})`;rr(x-60,-20,120,560,10);ctx.fill();});
 // сваи
 [[90,120],[380,90],[700,90],[980,120]].forEach(([x,w])=>{rr(x-w/2,520,w,1500,10);F('#1E1610',5);for(let k=0;k<5;k++)S([[x-w/2+8,700+k*160],[x+w/2-8,720+k*160]],4,'rgba(60,90,60,0.5)');});
 // вода
 const wg=ctx.createLinearGradient(0,1150,0,H);wg.addColorStop(0,'#14284A');wg.addColorStop(1,'#030610');ctx.fillStyle=wg;ctx.fillRect(0,1150+Math.sin(t*1.5)*6,W,H);
 for(let i=0;i<26;i++){const y=1170+rnd(i+30)*700,x=((rnd(i+31)*W+t*25*(i%2?1:-1))%W+W)%W;S([[x,y],[x+40+rnd(i)*50,y]],3,`rgba(160,190,255,${0.12+0.12*Math.sin(t*3+i)})`);}
 if(beamX!==undefined){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(beamX,1300,10,beamX,1300,320);g.addColorStop(0,'rgba(255,255,235,0.6)');g.addColorStop(1,'rgba(255,255,235,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(beamX,1300,320,90,0,0,7);ctx.fill();ctx.restore();}}
// голова над водой: рисуем героя, обрезаем по линии воды
function headInWater(x,wy,Hh,o,t){ctx.save();ctx.beginPath();ctx.rect(0,0,W,wy);ctx.clip();hero(x,wy+Hh*0.78,Hh,o,t);ctx.restore();
 ctx.save();ctx.globalAlpha=0.35;ctx.beginPath();ctx.rect(0,wy,W,Hh*0.3);ctx.clip();ctx.translate(0,wy*2);ctx.scale(1,-1);hero(x,wy+Hh*0.78,Hh,o,t);ctx.restore();
 ctx.fillStyle='rgba(10,24,50,0.55)';ctx.fillRect(x-Hh*0.4,wy,Hh*0.8,Hh*0.3);for(let i=0;i<3;i++){ell(x,wy+4+i*8,Hh*(0.18+i*0.06),8+i*3);ctx.lineWidth=3;ctx.strokeStyle=`rgba(180,210,255,${0.5-i*0.12})`;ctx.stroke();}}
// капюшон поверх головы героя (Hh=1100, y=1900 → голова ≈ 540,1010)
function hoodBack(cx,cy,s,col){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,-235);ctx.quadraticCurveTo(175,-200,170,10);ctx.quadraticCurveTo(160,190,0,215);ctx.quadraticCurveTo(-160,190,-170,10);ctx.quadraticCurveTo(-175,-200,0,-235);F(col,8);ctx.restore();}
function hoodFront(cx,cy,s,col,shade){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,-235);ctx.quadraticCurveTo(175,-200,170,10);ctx.quadraticCurveTo(160,190,0,215);ctx.quadraticCurveTo(-160,190,-170,10);ctx.quadraticCurveTo(-175,-200,0,-235);ctx.closePath();ctx.ellipse(0,40,132,150,0,0,Math.PI*2,true);ctx.fillStyle=col;ctx.fill('evenodd');ctx.lineWidth=8;ctx.strokeStyle='#141012';ctx.stroke();
 if(shade>0){ctx.save();ctx.beginPath();ctx.ellipse(0,40,132,150,0,0,Math.PI*2);ctx.clip();const g=ctx.createLinearGradient(0,-150,0,120);g.addColorStop(0,`rgba(4,6,14,${0.95*shade})`);g.addColorStop(1,`rgba(4,6,14,${0.15*shade})`);ctx.fillStyle=g;ctx.fillRect(-200,-200,400,400);ctx.restore();}ctx.restore();}
// ---- сцены ----
function J1(t,lt){underwater(t,540,0.6);const k=ease(clamp(lt/1.2,0,1));
 // Макс падает в воду: силуэт сверху вниз, крутит
 ctx.save();ctx.translate(540,lerp(200,1000,k));ctx.rotate(lerp(-0.6,0.15,k)+Math.sin(t*2)*0.05);hero(0,550,1100,P_(MAX,{look:[0,-6],lid:0.6,brow:'up',mouth:'o',arms:MV.up(t*0.5)}),t);ctx.restore();uwTint(0.35);
 bubbles(t,540,lerp(400,1300,k),26,0.9);if(lt<0.25){ctx.fillStyle=`rgba(255,255,255,${0.7*(1-lt/0.25)})`;ctx.fillRect(0,0,W,H);}dark(0.15);title9(t);}
function J2(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/3.6)),540,900);underwater(t,700,1);
 // белое пятно прожектора на поверхности
 const sx=lerp(500,760,ease(lt/3.6));ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(sx,120,10,sx,160,420);g.addColorStop(0,'rgba(255,255,240,0.95)');g.addColorStop(0.4,'rgba(220,235,255,0.4)');g.addColorStop(1,'rgba(200,220,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,700);ctx.restore();
 // днище лодки и тень катера
 ell(260,90,300,60);ctx.fillStyle='rgba(4,8,16,0.85)';ctx.fill();
 // руки Макса от первого лица
 povArms(260,1700,820,1700,MAX.top);uwTint(0.25);bubbles(t,540,1500,10,0.6);ctx.restore();}
function J3(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.7)),540,1000);underwater(t,540,0.6);
 // куртка Макса крупно
 rr(80,600,920,1500,120);F(MAX.top,10);S([[540,640],[540,2000]],8,'rgba(0,0,0,0.3)');for(let i=0;i<6;i++)S([[540,700+i*120],[560,720+i*120]],10,'#C8C8C8');rr(150,640,300,120,40);F(shade(MAX.top,0.85),6);
 // рука Лизы хватает
 const k=ease(clamp((lt-0.3)/0.5,0,1));ctx.save();ctx.translate(lerp(1400,720,k),lerp(500,860,k));ctx.rotate(-0.8);rr(-80,-40,160,800,70);F(LIZA.top,8);ctx.scale(3.0,3.0);(k>0.9?fist:palm)(0,0,Math.PI*0.9,1,LIZA.skin);ctx.restore();
 if(k>0.9&&lt<1.4)for(let i=0;i<6;i++){const a=i*1.05;S([[720+Math.cos(a)*120,860+Math.sin(a)*120],[720+Math.cos(a)*200,860+Math.sin(a)*200]],6,'rgba(220,240,255,0.7)');}
 ctx.restore();uwTint(0.3);bubbles(t,720,1100,14,0.8);}
function J4(t,lt){ctx.save();cam(lerp(1.4,1.55,ease(lt/3.1)),560,1000);underwater(t,400,0.8);
 const dx=Math.sin(t*2.2)*20;
 // Лиза тянет, волосы плывут
 ctx.save();ctx.translate(380+dx,980);ctx.rotate(-0.35);hero(0,700,1000,P_(LIZA,{look:[10,-4],lid:0.1,brow:'angry',mouth:'flat',arms:{l:{e:[-200,250],w:[-330,80],h:'palm'},r:{e:[220,300],w:[420,260],h:'fist'}}}),t);ctx.restore();
 ctx.save();ctx.translate(820+dx,1180);ctx.rotate(-0.5);hero(0,700,900,P_(MAX,{look:[-10,-4],lid:0.3,brow:'up',mouth:'flat',arms:MV.up(t*0.6)}),t);ctx.restore();
 ctx.restore();uwTint(0.35);bubbles(t,500,1100,18,0.7);ctx.fillStyle='rgba(0,0,0,0.15)';ctx.fillRect(0,0,W,H);}
function J5(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/2.3)),540,1100);underPier(t);
 const up=easeOut(clamp(lt/0.5,0,1));headInWater(380,1250,1500,P_(MAX,{look:[6,-4],lid:0,brow:'up',mouth:'o',sweat:true}),t);
 headInWater(740,1250,1380,P_(LIZA,{look:[-8,-4],lid:0.1,brow:'up',mouth:'o'}),t);
 if(lt<0.6)for(let i=0;i<14;i++){const a=i/14*Math.PI,r=lt*500;circ(560+Math.cos(a)*r*1.4,1160-Math.sin(a)*r*0.6,10);ctx.fillStyle='rgba(200,225,255,0.7)';ctx.fill();}
 ctx.restore();dark(0.15);}
function J6(t,lt){ctx.save();cam(lerp(2.2,2.35,ease(lt/2.2)),600,1000);underPier(t);headInWater(600,1240,1100,P_(LIZA,{look:[-6,-2],lid:0.25,brow:'up',mouth:'flat',mouthOpen:mo('liza',t)}),t);ctx.restore();
dark(0.2);}
function J7(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/3.6)),540,900);const s1=clamp((lt-0.9)/2.4,0,1);
 underPier(t,lerp(100,900,ease(clamp((lt-1.8)/1.8,0,1))),[[lerp(-100,600,s1),0.85],[lerp(-260,440,s1),0.7]]);
 headInWater(380,1250,1300,P_(MAX,{look:[0,-10],lid:0,brow:'up',mouth:'flat',sweat:true}),t);headInWater(720,1250,1200,P_(LIZA,{look:[-4,-10],lid:0.1,brow:'up',mouth:'flat'}),t);
 ctx.restore();dark(0.15);}
function J8(t,lt){ctx.save();cam(lerp(1.4,1.55,ease(lt/3.2)),540,1150);pierNight(t,false);
 hero(540,1700,820,P_(BORIS,{look:[0,8],brow:'angry',mouth:'o',mouthOpen:mo('boris',t),arms:{l:{e:[-230,250],w:[-160,420],h:'fist'},r:{e:[220,330],w:[300,500],h:'fist'}}}),t);
 // фонарь в руке
 ctx.save();ctx.globalCompositeOperation='lighter';const sw=Math.sin(t*1.7)*200;const g=ctx.createRadialGradient(780,1500,10,700+sw,1900,600);g.addColorStop(0,'rgba(255,255,230,0.6)');g.addColorStop(1,'rgba(255,255,230,0)');ctx.fillStyle=g;P([[770,1480],[800,1500],[900+sw,2100],[400+sw,2100]]);ctx.fill();ctx.restore();
 rr(750,1470,70,40,8);F('#2A2A32',4);ctx.restore();dark(0.15);}
function J9(t,lt){CB(P_(KOVAL,{look:[0,6],lid:0.35,brow:'angry',mouth:'flat',mouthOpen:mo('koval',t),arms:POSE.cross}),t,lt,540,2.4);siren(t,0.15);}
function J10(t,lt){ctx.save();cam(lerp(1.1,1.0,ease(lt/1.7)),540,900);const s1=clamp(lt/1.7,0,1);underPier(t,undefined,[[lerp(600,1300,s1),0.8*(1-s1)],[lerp(440,1150,s1),0.6*(1-s1)]]);
 headInWater(380,1250,1300,P_(MAX,{look:[8,-6],lid:0.1,brow:'up',mouth:'flat'}),t);headInWater(720,1250,1200,P_(LIZA,{look:[-8,-2],lid:0.1,brow:'flat',mouth:'flat'}),t);ctx.restore();dark(0.15);}
// ржавая лестница: руки от первого лица
function J11(t,lt){ctx.save();const cl=lt*0.55;cam(1.0,540,960);ctx.fillStyle='#0A0C18';ctx.fillRect(0,0,W,H);
 // стенка причала (бетон) и лестница
 ctx.fillStyle='#2A2E36';ctx.fillRect(0,0,W,H);for(let i=0;i<30;i++){ell(rnd(i+3)*W,((rnd(i+4)*H+cl*400)%H),20+rnd(i)*40,10);ctx.fillStyle='rgba(90,60,40,0.35)';ctx.fill();}
 const off=(cl*400)%240;S([[300,0],[300,H]],34,'#6A3A22');S([[780,0],[780,H]],34,'#6A3A22');S([[300,0],[300,H]],10,'rgba(255,180,120,0.25)');
 for(let y=-240+off;y<H+240;y+=240){S([[300,y],[780,y]],30,'#7A4428');S([[300,y-6],[780,y-6]],6,'rgba(255,190,130,0.3)');for(let k=0;k<5;k++){circ(330+rnd(k+y)*420,y+4,6);ctx.fillStyle='#A8582A';ctx.fill();}}
 // руки хватаются по очереди
 const ph=(lt*1.3)%2,a=ph<1?ease(ph):1,b=ph>=1?ease(ph-1):1;
 [[400,lerp(900,720,a),-1,ph<1],[680,lerp(900,720,b),1,ph>=1]].forEach(([x,y,s,mv])=>{ctx.save();ctx.translate(x,y+(mv?0:30));rr(-70,40,140,1200,60);F(MAX.top,8);ctx.scale(2.6,2.6);fist(0,0,s<0?Math.PI*0.5:Math.PI*0.5,s,MAX.skin);ctx.restore();});
 // капли
 for(let i=0;i<10;i++){const y=(lt*900+rnd(i)*H)%H;circ(380+rnd(i+1)*320,y,5);ctx.fillStyle='rgba(180,210,255,0.6)';ctx.fill();}
 ctx.restore();dark(0.3);glow(540,0,600,'255,220,160',0.18);}
function J12(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.8)),540,1250);portNight(t,0);
 // джип без фар у берега
 jeep(560,1640,1.25,0);ctx.fillStyle='rgba(4,6,14,0.35)';ctx.fillRect(0,1300,W,700);
 // туман
 for(let i=0;i<6;i++){const x=((t*25+i*260)%(W+600))-300;ell(x,1660+Math.sin(i)*40,320,50);ctx.fillStyle='rgba(170,180,220,0.08)';ctx.fill();}
 // Макс и Лиза со спины, мокрые
 hero(220,2000,820,P_(MAX,{look:[10,-2],lid:0.2,brow:'up',mouth:'flat',arms:MV.hips()}),t);hero(880,2020,760,P_(LIZA,{look:[-10,-2],lid:0.2,brow:'up',mouth:'flat',arms:MV.panic()}),t);
 for(let i=0;i<12;i++){const y=(lt*600+rnd(i)*500)%500;circ(160+rnd(i+1)*900,1300+y,4);ctx.fillStyle='rgba(180,210,255,0.5)';ctx.fill();}
 ctx.restore();dark(0.2);}
function J13(t,lt){ctx.save();cam(lerp(1.5,1.65,ease(lt/3.2)),560,1150);portNight(t,0);
 const dk=ease(clamp((lt-0.6)/0.6,0,1));jeep(560,1640,1.25,dk);
 // женщина выходит из машины
 const wk=ease(clamp((lt-1.0)/1.2,0,1));const mx=lerp(700,600,wk);
 hoodBack(mx,913,0.54,'#1E2A32');hero(mx,1640,820,P_(MAMA9H,{look:[-6,2],lid:0.3,brow:'calm',mouth:'flat',arms:{l:DOWN_L,r:DOWN_R}}),t);hoodFront(mx,913,0.54,'#1E2A32',1);
 ctx.restore();dark(0.25);}
function J14(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/2.3)),540,1000);portNight(t,0);dark(0.4);
 // плед в клетку тянут к камере
 const k=ease(clamp(lt/0.9,0,1));ctx.save();ctx.translate(540,lerp(1500,1150,k));ctx.scale(lerp(0.8,1.15,k),lerp(0.8,1.15,k));ctx.rotate(-0.04);
 rr(-360,-260,720,520,30);F('#8A2E2A',8);ctx.save();rr(-360,-260,720,520,30);ctx.clip();for(let x=-360;x<360;x+=80){ctx.fillStyle='rgba(30,40,60,0.45)';ctx.fillRect(x,-260,36,520);}for(let y=-260;y<260;y+=80){ctx.fillStyle='rgba(30,40,60,0.45)';ctx.fillRect(-360,y,720,36);}for(let x=-340;x<360;x+=80)S([[x,-260],[x,260]],3,'rgba(240,210,120,0.6)');ctx.restore();
 for(let i=0;i<10;i++)S([[-340+i*76,260],[-340+i*76,300]],6,'#8A2E2A');
 [[-1,-300],[1,300]].forEach(([s,x])=>{ctx.save();ctx.translate(x,40);ctx.rotate(s*0.2);rr(-70,60,140,700,60);F('#1E2A32',7);ctx.scale(2.2,2.2);palm(0,0,s<0?-0.3:0.3,s,MAMA7.skin);ctx.restore();});
 ctx.restore();ctx.restore();}
function J15(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/1.7)),540,1000);portNight(t,0);dark(0.3);
 hoodBack(540,915,0.72,'#1E2A32');hero(540,1900,1100,P_(MAMA9H,{look:[0,3],lid:0.3,brow:'calm',mouth:'smile',mouthOpen:mo('mama',t),arms:{l:DOWN_L,r:DOWN_R}}),t);hoodFront(540,915,0.72,'#1E2A32',1);
 ctx.restore();}
function J16(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/2)),540,1000);portNight(t,0);dark(0.3);
 const f=ease(clamp((lt-0.2)/0.5,0,1));
 // капюшон соскальзывает назад: сзади — складки на плечах
 ctx.save();ctx.translate(540,lerp(915,1160,f));ctx.scale(lerp(0.72,0.95,f),lerp(0.72,0.4,f));ctx.beginPath();ctx.ellipse(0,0,190,215,0,0,7);F('#1E2A32',8);ctx.restore();
 hero(540,1900,1100,P_(f<0.5?MAMA9H:MAMA9,{look:[0,3],lid:0.2,brow:'calm',mouth:'smile',arms:{l:DOWN_L,r:DOWN_R}}),t);
 if(f<1){ctx.save();ctx.globalAlpha=1-f;hoodFront(540,915+f*120,0.72,'#1E2A32',1-f);ctx.restore();}
 glow(540,980,360,'255,220,170',0.14*f);ctx.restore();}
function J17(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/1.6)),540,1000);portNight(t,0);dark(0.3);
 hero(540,1900,1100,P_(MAX,{look:[0,0],lid:0,brow:'up',mouth:'o',sweat:true,arms:{l:DOWN_L,r:DOWN_R}}),t);
 // плед на плечах
 ctx.save();ctx.translate(540,1350);P([[-330,-120],[330,-120],[380,500],[-380,500]]);F('#8A2E2A',8);for(let x=-320;x<340;x+=80){ctx.fillStyle='rgba(30,40,60,0.4)';ctx.fillRect(x,-120,34,620);}ctx.restore();
 for(let i=0;i<8;i++){const y=(lt*500+rnd(i)*300)%300;circ(400+rnd(i+1)*280,800+y,5);ctx.fillStyle='rgba(180,210,255,0.6)';ctx.fill();}
 ctx.restore();pulse(t,0.3);}
function J18(t,lt){ctx.save();cam(lerp(2.4,2.6,ease(lt/2.6)),540,1000);portNight(t,0);dark(0.3);
 hero(540,1900,1100,P_(MAMA9,{look:[0,2],lid:0.25,brow:'sad',mouth:'smile',mouthOpen:mo('mama',t),tilt:Math.sin(t*1.1)*0.03,arms:{l:DOWN_L,r:{e:[230,330],w:[330,220],h:'palm'}}}),t);
 ctx.save();ctx.translate(540,1900);ctx.scale(1,1);const ty=lt*60%180;circ(-62,-900+ty,8);ctx.fillStyle='rgba(180,220,255,0.85)';ctx.fill();ctx.restore();
 glow(540,980,380,'255,220,170',0.1);ctx.restore();}
// батя за рулём
function J19(t,lt){ctx.save();cam(lerp(1.15,1.45,ease(clamp(lt/3,0,1))),540,900);ctx.fillStyle='#04060E';ctx.fillRect(0,0,W,H);
 // окно двери джипа
 ctx.save();rr(110,420,860,820,60);ctx.clip();ctx.fillStyle='#0A0E1A';ctx.fillRect(0,0,W,H);
 const g=ctx.createRadialGradient(560,1300,20,560,1100,700);g.addColorStop(0,'rgba(140,220,160,0.55)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 hero(560,2350,1700,P_(GROM,{look:[-8,0],lid:0.35,brow:'angry',mouth:'flat',arms:{l:{e:[-150,430],w:[-60,560],h:'fist'},r:{e:[150,430],w:[60,560],h:'fist'}}}),t);
 ctx.beginPath();ctx.ellipse(560,1300,330,250,0,Math.PI*1.05,Math.PI*1.95);ctx.lineWidth=46;ctx.strokeStyle='#141418';ctx.stroke();
 ctx.fillStyle='rgba(160,200,255,0.06)';ctx.fillRect(0,0,W,H);P([[110,420],[400,420],[180,1240],[110,1240]]);ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fill();ctx.restore();
 rr(110,420,860,820,60);ctx.lineWidth=40;ctx.strokeStyle='#1A1C22';ctx.stroke();rr(60,370,960,1600,80);ctx.lineWidth=20;ctx.strokeStyle='#2A2E36';ctx.stroke();
 ctx.restore();ctx.fillStyle=`rgba(60,0,10,${0.25*ease(clamp((lt-1.5)/1.5,0,1))})`;ctx.fillRect(0,0,W,H);pulse(t,0.5);}
function G_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 10 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 9',540,1220);ctx.restore();}
const SC=SC8.map(([a,n])=>[a,eval(n)]);const SUBY=SY8;
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();noSh();sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
