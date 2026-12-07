// ---------- СЕРИЯ 7 «Не всё» ----------
const MAMA7={top:'#C8506A',topT:'sweater',bot:'#3A3448',botT:'skirt',tights:'#2A2A34',shoe:'#3A2A22',hair:'#6A3A22',hairS:'long',skin:'#F2C8A8',iris:'#4A8A5A',lid:0.15,brow:'calm',mouth:'smile',lashes:true,wf:0.95};
const GROM_Y=P_(GROM,{shades:false,scar:false,chain:false,hairS:'short',hair:'#2A2220',mouth:'smile',leather:false,top:'#4A3A2A',topD:'#3A2C20'});
const KOVAL_Y=P_(KOVAL,{hair:'#3A3430',mustache:'#3A3430',mouth:'smile'});
function title7(t){if(t>2.2)return;const k=easeOut(clamp(t/0.3,0,1))*clamp((2.15-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 7',540,436);ctx.restore();}
// --- вид из лодки на причал: краны, фонари, батя под краном 3; away 0..1 — лодка отходит
function boatView(t,away,grom){cached('bview7',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060818');g.addColorStop(0.5,'#18203E');g.addColorStop(1,'#0A0C16');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<70;i++){circ(rnd(i+11)*W,rnd(i+12)*700,1+rnd(i+13)*1.8);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}circ(860,250,66);ctx.fillStyle='#F2EAD0';ctx.fill();circ(884,236,58);ctx.fillStyle='#1A2240';ctx.fill();});
 const s=lerp(1,0.42,ease(away)),cy=1060;ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.translate(-540,-cy);
 // склады на берегу
 for(let i=-2;i<8;i++){const x=i*190,h=200+rnd(i+50)*160;rr(x,900-h,180,h+20,4);F(['#1A1E30','#20243A','#161A2A'][(i+3)%3],3);for(let k=0;k<3;k++){ctx.fillStyle=rnd(i*5+k)>0.5?'#F2C86A':'#2A2E44';ctx.fillRect(x+30+k*50,930-h+30,26,30);}}
 // краны
 [[120,0.9,'2'],[600,1.25,'3'],[1000,0.8,'4']].forEach(([x,sc,n])=>{ctx.save();ctx.translate(x,960);ctx.scale(sc,sc);const c='#0C0E18';S([[-60,0],[-60,-640]],16,c);S([[60,0],[60,-640]],16,c);for(let k=0;k<6;k++)S([[-60,-k*100],[60,-k*100-100]],6,c);S([[-300,-640],[360,-640]],22,c);S([[0,-800],[-300,-640]],6,c);S([[0,-800],[360,-640]],6,c);
  rr(-50,-300,100,110,8);F('#E8C83A',5);ctx.font='900 90px Montserrat';ctx.textAlign='center';ctx.fillStyle='#141012';ctx.fillText(n,0,-212);circ(0,-800,10);ctx.fillStyle=Math.sin(t*4+x)>0?'#E83A3A':'#5A1A1A';ctx.fill();ctx.restore();});
 // причал сбоку
 rr(-200,960,1480,60,4);F('#4A3626',5);for(let x=-180;x<1280;x+=120){rr(x,1015,26,200,4);F('#2E2218',4);}
 // фонарь у крана
 const g2=ctx.createRadialGradient(720,560,5,720,900,420);g2.addColorStop(0,'rgba(255,220,150,0.5)');g2.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g2;ctx.fillRect(300,520,840,500);S([[720,960],[720,560]],8,'#0C0E18');circ(720,560,12);ctx.fillStyle='#FFE8B0';ctx.fill();
 if(grom)hero(640,962,300,P_(GROM,{look:[0,4],mouth:'flat',arms:MV.hips()}),t);
 ctx.restore();
 // вода
 const wg=ctx.createLinearGradient(0,cy+100*s,0,H);wg.addColorStop(0,'#1A2850');wg.addColorStop(1,'#060A18');ctx.fillStyle=wg;ctx.fillRect(0,cy+130*s,W,H);
 for(let i=0;i<26;i++){const y=cy+150*s+rnd(i+30)*(H-cy),x=((rnd(i+31)*W+t*30*(i%2?1:-1))%W+W)%W;S([[x,y],[x+40+rnd(i)*50,y]],3,`rgba(160,190,255,${0.15+0.15*Math.sin(t*3+i)})`);}
 // отражения фонарей
 for(let i=0;i<6;i++)S([[720*s+540*(1-s)-20+Math.sin(t*3+i)*10,cy+160*s+i*40],[720*s+540*(1-s)+20+Math.sin(t*3+i)*10,cy+160*s+i*40]],5,'rgba(255,220,150,0.35)');}
// --- палуба лодки (фон для крупных планов): тёмная вода, огни берега, борт
function boatDeck(t,shake){const by=Math.sin(t*1.6)*10;cached('deck7',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A0E22');g.addColorStop(0.55,'#1A2448');g.addColorStop(1,'#080A14');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<60;i++){circ(rnd(i+21)*W,rnd(i+22)*600,1+rnd(i+23)*1.6);ctx.fillStyle='rgba(255,255,255,0.55)';ctx.fill();}
 ctx.fillStyle='#0C1020';ctx.fillRect(0,760,W,70);for(let i=0;i<46;i++){ctx.fillStyle=['#F2C86A','#E8E0C8','#E87A4A'][i%3];ctx.fillRect(rnd(i+70)*W,770+rnd(i+71)*50,7,7);}
 [[200,0.7],[860,0.6]].forEach(([x,sc])=>{ctx.save();ctx.translate(x,800);ctx.scale(sc,sc);const c='#0C0E18';S([[-50,0],[-50,-520]],14,c);S([[50,0],[50,-520]],14,c);S([[-240,-520],[300,-520]],18,c);ctx.restore();});});
 for(let i=0;i<20;i++){const y=840+rnd(i+30)*500,x=((rnd(i+31)*W+t*25*(i%2?1:-1))%W+W)%W;S([[x,y],[x+40,y]],3,`rgba(160,190,255,${0.12+0.12*Math.sin(t*3+i)})`);}
 // борт лодки
 ctx.save();ctx.translate(0,by);P([[-40,1380],[1120,1320],[1120,1960],[-40,1960]]);F('#E8E4DA',7);S([[-40,1420],[1120,1360]],14,'#8A2E2A');for(let x=0;x<W;x+=140)S([[x,1440-x*0.05],[x,1960]],3,'rgba(0,0,0,0.1)');ctx.restore();}
function CB(o,t,lt,x,z){ctx.save();cam(lerp(z||2.3,(z||2.3)+0.2,ease(lt/2.6)),540,1000);boatDeck(t);hero(x||540,1900+Math.sin(t*1.6)*10,1100,o,t);ctx.restore();}
// --- старое фото: мама, молодой батя, Коваль
function oldPhoto(t,lt,marks){ctx.save();rr(-330,-420,660,760,8);F('#F4EEDC',6);ctx.save();rr(-290,-380,580,560,4);ctx.clip();
 const g=ctx.createLinearGradient(0,-380,0,180);g.addColorStop(0,'#C8A878');g.addColorStop(1,'#8A6A48');ctx.fillStyle=g;ctx.fillRect(-290,-380,580,560);
 // гараж и «Волга» на фоне
 rr(-290,-300,580,200,0);ctx.fillStyle='rgba(90,70,50,0.5)';ctx.fill();for(let i=0;i<7;i++)S([[-290+i*90,-300],[-290+i*90,-100]],4,'rgba(60,40,30,0.4)');
 rr(120,-40,200,90,26);F('#E8E0C8',4);circ(160,52,24);F('#2A2222',3);circ(290,52,24);F('#2A2222',3);
 ctx.translate(-540,-1000);
 hero(380,1210,560,P_(GROM_Y,{look:[8,0],arms:{l:DOWN_L,r:{e:[200,280],w:[320,200],h:'palm'}}}),t);
 hero(700,1210,560,P_(KOVAL_Y,{look:[-8,0],arms:POSE.cross}),t);
 hero(540,1220,520,P_(MAMA7,{look:[0,0],mouth:'smile',arms:MV.chest?MV.chest():POSE.cross}),t);
 ctx.restore();ctx.fillStyle='rgba(200,150,80,0.18)';ctx.fillRect(-290,-380,580,560);
 for(let i=0;i<5;i++){ctx.fillStyle='rgba(255,250,230,0.12)';ctx.fillRect(-290+rnd(i+5)*560,-380,3,560);}
 ctx.font='italic 700 34px Montserrat';ctx.textAlign='center';ctx.fillStyle='#4A3A2A';ctx.fillText('мы втроём · 2009',0,260);
 // кружки по словам
 (marks||[]).forEach(([x,y,r,k,col])=>{if(k<=0)return;ctx.lineWidth=8;ctx.strokeStyle=col||'#E8201A';ctx.beginPath();ctx.arc(x,y,r*backOut(clamp(k,0,1)),0,7);ctx.stroke();});
 ctx.restore();}
// --- оборот фото: дата и подпись
function photoBack(lt){ctx.save();rr(-330,-420,660,760,8);F('#EDE6D2',6);for(let i=0;i<14;i++)S([[-300,-360+i*50],[300,-360+i*50]],2,'rgba(120,100,80,0.18)');
 ctx.font='italic 800 64px Montserrat';ctx.textAlign='center';ctx.fillStyle='#2A3A6A';const k=clamp((lt-0.3)/0.6,0,1);
 ctx.save();ctx.beginPath();ctx.rect(-320,-300,640*k,500);ctx.clip();ctx.fillText('14.11 — 21.11',0,-160);ctx.font='italic 700 46px Montserrat';ctx.fillText('вернул всё.',0,-60);ctx.fillText('пусть молчит.',0,10);ctx.fillText('— К.',150,90);ctx.restore();
 if(lt>1.6){ctx.lineWidth=8;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.ellipse(0,-180,270*backOut(clamp((lt-1.6)/0.3,0,1)),70,0,0,7);ctx.stroke();}ctx.restore();}

// ===== СЦЕНЫ =====
function G1(t,lt){ctx.save();cam(lerp(1.05,1.15,ease(lt/2.2)),540,1000);pierNight(t,true,1);ctx.restore();siren(t,0.6);dark(0.1);title7(t);tag(0.4,t,'ПРИЧАЛ · 23:40',540,150,'#5A8AFF');}
function G2(t,lt){CB(P_(KOVAL,{look:[0,3],lid:0.45,mouth:'smirk',arms:POSE.cross,tilt:-0.02}),t,lt);siren(t,0.35);}
function G3(t,lt){const g=ease(clamp(lt/0.3,0,1));ctx.save();cam(lerp(2.0,2.2,ease(lt/1.8)),600,1000);boatDeck(t);
 hero(700,1900,1100,P_(LIZA,{look:[-14,0],brow:'up',mouth:'o',mouthOpen:mo('liza',t),sweat:true,lean:-0.06*g,arms:{l:{e:[-230,330],w:[lerp(-200,-420,g),lerp(330,420,g)],h:'fist'},r:MV.guard().r}}),t);ctx.restore();
 if(lt<0.4)motionArcs(260,900,-1,0,1.2,1-lt/0.4);siren(t,0.3);}
function G4(t,lt){const k=ease(clamp((lt-0.2)/0.7,0,1));ctx.save();cam(lerp(1.3,1.4,ease(lt/1.5)),540,1060);boatDeck(t);
 hero(560,1800,1000,P_(KOVAL,{look:[0,4],lid:0.4,mouth:'flat',arms:{l:POSE.cross.l,r:{e:[230,330],w:[lerp(140,420,k),lerp(450,330,k)],h:'palm'}}}),t);
 const [hx,hy]=handXY(560,1800,1000,[lerp(140,420,k),lerp(450,330,k)]);ctx.save();ctx.translate(hx+20,hy-40);ctx.rotate(-0.2);rr(-60,-75,120,150,6);F('#F4EEDC',4);rr(-50,-65,100,100,3);ctx.fillStyle='#A88A60';ctx.fill();ctx.restore();ctx.restore();siren(t,0.25);}
function G5(t,lt){boatDeck(t);ctx.save();ctx.filter='blur(6px)';ctx.restore();dark(0.35);const p=popIn(lt,0.4);ctx.save();ctx.translate(540,980);ctx.rotate(-0.04);ctx.scale(0.8*p,0.8*p);oldPhoto(t,lt,[]);ctx.restore();povArms(270,1620,820,1620,MAX.top);}
function G6(t,lt){boatDeck(t);dark(0.55);const z=lerp(1.15,1.3,ease(lt/3.6));ctx.save();ctx.translate(540,960);ctx.scale(z,z);ctx.rotate(-0.02);
oldPhoto(t,lt,[[0,-250,62,(t-8.9)/0.3,'#F2D23A'],[-160,-262,66,(t-10.0)/0.3,'#F2D23A'],[160,-262,66,(t-11.1)/0.3,'#E8201A']]);ctx.restore();
 tag(8.9,t,'МАМА',540,250,'#F2D23A');}
function G7(t,lt){CB(P_(KOVAL,{look:[0,3],lid:0.4,brow:'calm',mouth:'flat',mouthOpen:mo('koval',t),arms:POSE.cross}),t,lt);siren(t,0.2);}
function G8(t,lt){CB(P_(KOVAL,{look:[-4,5],lid:0.5,brow:'sad',mouth:'flat',mouthOpen:mo('koval',t),arms:POSE.knuck,tilt:-0.04}),t,lt,540,2.6);dark(0.15);}
// флешбек: пустой шкаф, чемодан, папка «ГРОМ»
function G9(t,lt){ctx.save();cam(lerp(1.05,1.15,ease(lt/2.1)),540,1000);ctx.fillStyle='#C9A88A';ctx.fillRect(0,0,W,H);for(let y=0;y<1400;y+=70)for(let x=(y/70%2)*35;x<W;x+=70){circ(x,y,7);ctx.fillStyle='rgba(120,70,40,0.25)';ctx.fill();}
 ctx.fillStyle='#8A5A3A';ctx.fillRect(0,1400,W,520);for(let y=1420;y<H;y+=60)S([[0,y],[W,y]],3,'rgba(0,0,0,0.2)');
 // шкаф: дверца распахнута
 rr(80,300,520,1120,8);F('#7A4E34',7);rr(110,330,460,1060,4);ctx.fillStyle='#2A1C14';ctx.fill();S([[110,420],[570,420]],10,'#C9A24A');
 for(let i=0;i<5;i++){const sw=Math.sin(t*2+i)*0.15*(1-clamp(lt/2,0,1)*0.5);ctx.save();ctx.translate(170+i*90,420);ctx.rotate(sw);S([[0,0],[0,30]],5,'#C9C9D0');S([[-40,60],[0,30],[40,60]],5,'#C9C9D0');ctx.restore();}
 const dk=backOut(clamp(lt/0.35,0,1));ctx.save();ctx.translate(600,300);ctx.transform(lerp(1,0.35,dk),lerp(0,0.15,dk),0,1,0,0);rr(0,0,280,1120,8);F('#8A5A3A',7);rr(40,60,200,460,6);ctx.lineWidth=5;ctx.strokeStyle='#5A3A22';ctx.stroke();rr(40,600,200,460,6);ctx.stroke();ctx.restore();
 // чемодан у двери
 rr(700,1240,300,220,20);F('#3A5A8A',7);rr(800,1200,100,50,12);ctx.lineWidth=10;ctx.strokeStyle=OL;ctx.stroke();S([[700,1340],[1000,1340]],6,'#2A3A5A');
 // папка на стуле
 rr(640,1500,360,40,6);F('#6A4428',5);ctx.save();ctx.translate(820,1480);ctx.rotate(-0.08);rr(-160,-120,320,120,6);F('#C8A060',5);rr(-100,-100,200,50,4);ctx.fillStyle='#F4EEDC';ctx.fill();ctx.font='900 36px Montserrat';ctx.textAlign='center';ctx.fillStyle='#E8201A';ctx.fillText('ГРОМ',0,-62);ctx.restore();
 ctx.restore();ctx.save();ctx.globalCompositeOperation='color';ctx.fillStyle='rgba(180,140,90,0.55)';ctx.fillRect(0,0,W,H);ctx.restore();
 for(let i=0;i<4;i++){ctx.fillStyle='rgba(255,250,230,0.08)';ctx.fillRect((rnd(i)*W+lt*300)%W,0,4,H);}tag(16.7,t,'НЕДЕЛЮ СПУСТЯ',540,250,'#E8302A');}
function G10(t,lt){CB(P_(MAX,{look:[0,2],lid:0,brow:'up',mouth:'o',sweat:true,arms:MV.guard(),tilt:Math.sin(t*20)*0.006}),t,lt,540,2.5);dark(0.12);pulse(t,0.25);}
function G11(t,lt){const w=ease(clamp(lt/0.35,0,1));ctx.save();cam(lerp(1.5,1.2,w),lerp(200,600,w),1000);boatView(t,0,true);ctx.restore();if(lt<0.35){ctx.fillStyle=`rgba(10,12,30,${0.6*(1-w)})`;ctx.fillRect(0,0,W,H);motionArcs(540,960,1,0,2,1-w);}siren(t,0.3);}
function G12(t,lt){ctx.save();cam(lerp(2.2,2.5,ease(lt/2.6)),640,820);boatView(t,0,true);ctx.restore();dark(0.1);siren(t,0.25);
 if(lt>1.6)card6(540,330,560,110,(lt-1.6)/0.3,()=>{ctx.textAlign='center';ctx.font='900 58px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText('НЕ БЕЖИТ',0,20);});}
function G13(t,lt){boatDeck(t);dark(0.4);const f=ease(clamp((lt-0.25)/0.5,0,1));ctx.save();ctx.translate(540,980);ctx.scale(Math.cos(f*Math.PI)*0.8||0.001,0.8);ctx.rotate(0.03);
 if(f<0.5){rr(-300,-380,600,560,6);F('#F8F6F0',5);rr(-270,-350,540,440,4);ctx.fillStyle='#2A3040';ctx.fill();ctx.font='700 30px Montserrat';ctx.textAlign='center';ctx.fillStyle='#2A2A34';ctx.fillText('14.11 · 23:10 · ПРИЧАЛ',0,150);}
 else{ctx.scale(-1,1);rr(-300,-380,600,560,6);F('#EDE6D2',5);}ctx.restore();
 [[-1,330,1600],[1,760,1600]].forEach(([s,x,y])=>{ctx.save();ctx.translate(x,y);ctx.rotate(s*-0.25);rr(-60,40,120,700,60);F(LIZA.top,7);rr(-55,-50,110,120,46);F(LIZA.skin,7);ctx.restore();});}
function G14(t,lt){boatDeck(t);dark(0.5);const z=lerp(1.0,1.2,ease(lt/2.9));ctx.save();ctx.translate(540,960);ctx.scale(z,z);ctx.rotate(0.02);photoBack(lt);ctx.restore();if(t>29.9)pulse(t,0.3);}
function G15(t,lt){CB(P_(LIZA,{look:[4,2],lid:0.1,brow:'sad',mouth:'o',mouthOpen:mo('liza',t),sweat:true,arms:MV.chest?MV.chest():MV.guard()}),t,lt);}
// снова фото с деньгами — теперь видно, кто кому отдаёт
function G16(t,lt){boatDeck(t);dark(0.55);const z=lerp(1.05,1.2,ease(lt/2.4));ctx.save();ctx.translate(540,960);ctx.scale(z,z);ctx.rotate(-0.03);
 rr(-360,-420,720,720,6);F('#F8F6F0',5);ctx.save();rr(-330,-390,660,560,4);ctx.clip();ctx.fillStyle='#2A3040';ctx.fillRect(-330,-390,660,560);ctx.translate(-540,-1000);
 hero(400,1600,900,P_(KOVAL,{look:[10,0],mouth:'flat',arms:{l:POSE.cross.l,r:{e:[230,320],w:[330,330],h:'palm'}}}),t);
 rr(800,1270,300,90,30);F(GROM.skin,5);circ(820,1300,14);F('#E6B422',3);ctx.restore();
 const k=clamp((lt-0.4)/0.6,0,1);rr(lerp(-40,120,k),-110,120,74,6);F('#E8DCC0',4);
 ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fillRect(-330,-390,660,560);
 if(k>0){S([[-60,-200],[lerp(-60,240,k),-200]],12,'#E8201A');if(k>0.95)P([[240,-235],[300,-200],[240,-165]]),ctx.fillStyle='#E8201A',ctx.fill();}
 ctx.font='700 30px Montserrat';ctx.textAlign='center';ctx.fillStyle='#2A2A34';ctx.fillText('14.11 · 23:10 · ПРИЧАЛ',0,240);ctx.restore();
 tag(33.7,t,'КОВАЛЬ → БАТЕ',540,250,'#E8302A');}
// мотор
function G17(t,lt){ctx.save();const pull=ease(clamp((lt-0.2)/0.25,0,1))*(1-ease(clamp((lt-0.5)/0.3,0,1)));cam(lerp(1.0,1.1,ease(lt/1.6)),540,1100);boatDeck(t);
 const vib=lt>0.45?Math.sin(t*90)*5:0;ctx.save();ctx.translate(620+vib,1150);rr(-120,-260,240,300,40);F('#2A2A32',8);rr(-100,-240,200,60,20);F('#E8302A',5);ctx.font='900 34px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('MERC',0,-200);rr(-30,40,60,420,10);F('#1A1A22',6);ctx.restore();
 const hx=lerp(560,260,pull),hy=lerp(980,900,pull);S([[620,1000],[hx,hy]],5,'#C9C9D0');ctx.save();ctx.translate(hx,hy);ctx.rotate(-0.4);rr(-280,-60,300,120,50);F(KOVAL.top,7);ctx.scale(2.2,2.2);fist(0,0,Math.PI,1,KOVAL.skin);ctx.restore();
 if(lt>0.45){for(let i=0;i<24;i++){const a=rnd(i+3)*Math.PI-Math.PI,r=(lt*900*(0.5+rnd(i)))%420;circ(640+Math.cos(a)*r*0.7,1560+Math.sin(a)*r*0.5,6+rnd(i)*8);ctx.fillStyle='rgba(200,225,255,0.7)';ctx.fill();}
  for(let i=0;i<4;i++){circ(700+i*40+((lt*200)%80),1020-i*40-((lt*300)%120),20+i*8);ctx.fillStyle=`rgba(120,120,130,${0.35-i*0.07})`;ctx.fill();}}
 ctx.restore();}
function G18(t,lt){ctx.save();cam(1.0,540,1000);boatView(t,clamp(lt/1.8,0,1),true);ctx.restore();
 ctx.save();ctx.translate(0,Math.sin(t*1.6)*8);P([[-40,1700],[1120,1660],[1120,1960],[-40,1960]]);F('#E8E4DA',7);S([[-40,1730],[1120,1690]],14,'#8A2E2A');ctx.restore();
 for(let i=0;i<14;i++){const y=1500+rnd(i)*200,x=((i*90-lt*500)%W+W)%W;S([[x,y],[x+80,y+10]],5,'rgba(220,235,255,0.5)');}siren(t,0.2);}
function G19(t,lt){CB(P_(KOVAL,{look:[0,4],lid:0.5,brow:'angry',mouth:'flat',mouthOpen:mo('koval',t),arms:POSE.cross,tilt:0.02}),t,lt,540,2.5);dark(0.12);}
function G20(t,lt){ctx.save();cam(lerp(1.9,2.1,ease(lt/2.5)),560,1000);boatDeck(t);
 hero(760,1800,900,P_(LIZA,{look:[-12,0],brow:'up',mouth:'o',arms:MV.guard()}),t);
 hero(430,1950,1100,P_(MAX,{look:[8,2],lid:0,brow:'up',mouth:'o',sweat:true,arms:MV.guard(),tilt:Math.sin(t*22)*0.008}),t);ctx.restore();dark(0.1);pulse(t,0.3);}
function G21(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.4)),540,1100);ctx.fillStyle=MAX.top;ctx.fillRect(0,0,W,H);for(let i=0;i<10;i++)S([[0,200+i*180],[W,240+i*180]],4,'rgba(0,0,0,0.15)');
 const v=(lt>0.25&&(lt%0.9)<0.5)?Math.sin(t*80)*8:0;
 const gl=ctx.createRadialGradient(540+v,1000,20,540+v,1000,560);gl.addColorStop(0,'rgba(150,200,255,0.55)');gl.addColorStop(1,'rgba(150,200,255,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(540+v,1000);ctx.rotate(-0.06);rr(-150,-260,300,560,40);F('#141418',8);rr(-128,-238,256,516,26);ctx.fillStyle='#9AC8FF';ctx.fill();ctx.font='900 50px Montserrat';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('БАТЯ',0,-120);ctx.restore();
 P([[100,1020],[980,1000],[1020,1500],[60,1520]]);F(shade(MAX.top,0.85),8);S([[100,1040],[980,1020]],6,shade(MAX.top,0.7));for(let x=130;x<960;x+=40)S([[x,1046],[x+20,1046]],3,'#E8E4DA');
 if(v!==0)for(let i=0;i<3;i++){[-1,1].forEach(s=>{ctx.beginPath();ctx.arc(540,1050,300+i*40,s>0?-0.4:Math.PI-0.4,s>0?0.4:Math.PI+0.4);ctx.lineWidth=8-i*2;ctx.strokeStyle='rgba(180,215,255,0.8)';ctx.stroke();});}
 const hk=ease(clamp((lt-1.2)/0.8,0,1));if(lt>1.2){ctx.save();ctx.translate(lerp(1300,760,hk),lerp(1900,1400,hk));ctx.rotate(-0.7);rr(-60,0,140,600,60);F(MAX.top,8);ctx.scale(2.6,2.6);palm(0,0,Math.PI,1,MAX.skin);ctx.restore();}
 ctx.restore();}
function G22(t,lt){ctx.fillStyle='#0A0C18';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.1,ease(lt/2.5)),540,930);
 bigPhone(()=>{const g=ctx.createLinearGradient(0,360,0,1480);g.addColorStop(0,'#2A3A2A');g.addColorStop(1,'#0E140E');ctx.fillStyle=g;ctx.fillRect(276,360,528,1120);
  ctx.textAlign='center';ctx.fillStyle='rgba(255,255,255,0.7)';ctx.font='600 34px Montserrat';ctx.fillText('входящий вызов',540,520);
  const p=1+0.06*Math.sin(t*8);circ(540,720,110*p);ctx.fillStyle='rgba(120,220,120,0.15)';ctx.fill();circ(540,720,95);F('#3A3A44',5);ctx.font='900 90px Montserrat';ctx.fillStyle='#fff';ctx.fillText('Б',540,752);
  ctx.font='900 92px Montserrat';ctx.fillText('БАТЯ',540,940);ctx.font='600 30px Montserrat';ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fillText('мобильный',540,990);
  circ(400,1300,64);ctx.fillStyle='#E8302A';ctx.fill();circ(680,1300+Math.sin(t*10)*8,64);ctx.fillStyle='#3AC85A';ctx.fill();ctx.font='900 50px Montserrat';ctx.fillStyle='#fff';ctx.fillText('✕',400,1318);ctx.fillText('✆',680,1318+Math.sin(t*10)*8);});
 ctx.restore();dark(0.05);}
function G23(t,lt){ctx.fillStyle='#0A0C18';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(2.3,2.65,ease(lt/3.2)),540,1000);boatDeck(t);
 hero(540,1900,1100,P_(KOVAL,{look:[0,3],lid:0.45,brow:'calm',mouth:'smirk',mouthOpen:mo('koval',t),tilt:lerp(0,-0.04,ease(lt/2)),arms:{l:POSE.cross.l,r:{e:[230,330],w:[300,330],h:'palm'}}}),t);ctx.restore();
 ctx.fillStyle='rgba(10,10,30,0.3)';ctx.fillRect(0,0,W,H);if(lt>0.4)pulse(t,0.35);}
function G_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 8 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 7',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
const SC=SC7.map(([a,n])=>[a,eval(n)]);const SUBY=SY7;
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();noSh();sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
