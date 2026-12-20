// ---------- СЕРИЯ 13 «Финал» (продолжение серии 12) ----------
mo=function(who,t){const LK={grom:'G',liza:'L',koval:'K',mama:'M',ofic:'O'};if(LK[who]&&LIPX[LK[who]])return lip(LK[who],t);return 0;};
const GROM13=P_(GROM,{shades:false});
const THUG=P_(BORIS,{top:'#22262E'});
function title13(t){if(t>2.7)return;const k=easeOut(clamp((t-0.15)/0.3,0,1))*clamp((2.65-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);
 rr(290,370,500,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 58px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 13 · ФИНАЛ',540,434);ctx.restore();}
function rain(t,a){ctx.save();ctx.strokeStyle=`rgba(200,215,240,${0.35*a})`;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<140;i++){const x=(rnd(i+900)*W*1.3+t*260)%(W*1.3)-100,y=(rnd(i+901)*H+t*2200*(0.8+rnd(i+902)*0.4))%(H+200)-100;ctx.moveTo(x,y);ctx.lineTo(x-14,y+60);}ctx.stroke();ctx.restore();}
// шрам у бати (поверх лица; координаты для hero(540,1900,1100) и масштабируемо)
function scar(x,y,h){const k=h/1100;ctx.save();ctx.translate(x,y-h);ctx.scale(k,k);ctx.strokeStyle='#B0282A';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(12,26);ctx.quadraticCurveTo(36,62,26,116);ctx.stroke();ctx.lineWidth=4;[[20,48],[27,72],[28,96]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a-9,b-2);ctx.lineTo(a+9,b+3);ctx.stroke();});ctx.restore();}
// салон джипа как в серии 12: боковое окно с лесом под дождём
function jeepRear(t){cached('jr13',()=>{ctx.fillStyle='#1C1C22';ctx.fillRect(0,0,W,H);rr(60,520,960,640,46);ctx.fillStyle='#0E1220';ctx.fill();});
 ctx.save();rr(80,540,920,600,40);ctx.clip();const g=ctx.createLinearGradient(0,540,0,1140);g.addColorStop(0,'#10182A');g.addColorStop(1,'#0C2018');ctx.fillStyle=g;ctx.fillRect(80,540,920,600);
 const off=(t*30)%220;for(let i=-1;i<7;i++){const x=i*170-off*0.5+60;circ(x,900,120);ctx.fillStyle='#14301E';ctx.fill();circ(x+80,960,100);ctx.fillStyle='#1A3A24';ctx.fill();}
 for(let i=0;i<60;i++){const x=80+rnd(i+50)*920,y=540+((rnd(i+51)*600+t*900*(0.6+rnd(i+52)*0.6))%600);S([[x,y],[x-4,y+26]],2,'rgba(190,210,240,0.5)');}
 for(let i=0;i<14;i++){const x=100+rnd(i+70)*880,y=560+((rnd(i+71)*560+t*40*(0.5+rnd(i)))%560);ctx.beginPath();ctx.ellipse(x,y,6,9,0,0,7);ctx.fillStyle='rgba(200,220,255,0.35)';ctx.fill();}
 ctx.restore();rr(80,540,920,600,40);ctx.lineWidth=22;ctx.strokeStyle='#2A2A30';ctx.stroke();rr(470,500,140,26,10);ctx.fillStyle='#3A3A42';ctx.fill();
 rr(900,700,40,90,10);ctx.fillStyle='#4A4A52';ctx.fill();
 ctx.fillStyle='#2A2420';ctx.fillRect(0,1160,W,760);for(let x=0;x<W;x+=60){S([[x,1160],[x,1920]],3,'rgba(0,0,0,0.25)');}}
function plaid(x,y,w,h){ctx.save();rr(x,y,w,h,20);ctx.clip();ctx.fillStyle='#8A1E22';ctx.fillRect(x,y,w,h);for(let i=0;i<w;i+=70){ctx.fillStyle='rgba(20,20,30,0.45)';ctx.fillRect(x+i,y,26,h);}for(let j=0;j<h;j+=70){ctx.fillStyle='rgba(20,20,30,0.35)';ctx.fillRect(x,y+j,w,22);}for(let i=0;i<w;i+=70){ctx.fillStyle='rgba(255,220,200,0.25)';ctx.fillRect(x+i+40,y,5,h);}ctx.restore();}
function megaphone(x,y,s,ang){ctx.save();ctx.translate(x,y);ctx.rotate(ang||0);ctx.scale(s,s);P([[0,-30],[130,-70],[130,70],[0,30]]);F('#E8E4DC',5);rr(-50,-26,56,52,8);F('#D8D4CC',5);rr(10,20,24,60,6);F('#2A2A2E',4);ctx.fillStyle='#E8302A';ctx.fillRect(60,-50,20,100);ctx.restore();}
function lightsBg(t,on,sir){ctx.fillStyle='#0A0E14';ctx.fillRect(0,0,W,H);
 cached('rd13',()=>{const g=ctx.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#04060C');g.addColorStop(1,'#10202A');ctx.fillStyle=g;ctx.fillRect(0,0,W,1100);
  for(let i=0;i<12;i++){const x=i*100-20+rnd(i)*40,h=380+rnd(i+1)*300;ctx.fillStyle='#08140E';for(let k=0;k<4;k++){P([[x-110+k*18,1100-k*h*0.22],[x,1100-h*(0.3+k*0.2)],[x+110-k*18,1100-k*h*0.22]]);ctx.fill();}}
  ctx.fillStyle='#2A2C30';ctx.fillRect(0,1100,W,820);for(let i=0;i<60;i++){ell(rnd(i+5)*W,1150+rnd(i+6)*760,30+rnd(i+7)*80,8+rnd(i+8)*14);ctx.fillStyle='rgba(60,70,90,0.5)';ctx.fill();}});
 const L=[[110,1000],[330,980],[750,980],[970,1000]];L.forEach(([x,y],i)=>{const a=typeof on==='function'?on(i):on;if(a<=0)return;glow(x,y,330,'255,246,215',0.55*a);circ(x,y,46);ctx.fillStyle=`rgba(255,250,225,${a})`;ctx.fill();P([[x,y],[540-260,1920],[540+260,1920]]);ctx.fillStyle=`rgba(255,246,210,${0.07*a})`;ctx.fill();});
 if(sir)siren(t,sir);}
// ---------- СЦЕНЫ ----------
function L1(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.9)),540,1000);lightsBg(t,1);const k=ease(clamp(lt/2.9,0,1));
 hero(540,lerp(1900,1560,k),lerp(900,560,k),P_(GROM13,{look:[0,0],walk:lt*6,arms:{l:DOWN_L,r:DOWN_R}}),t);ctx.fillStyle='rgba(6,6,12,0.45)';ctx.fillRect(0,0,W,H);
 // рамка лобового стекла
 ctx.restore();ctx.lineWidth=70;ctx.strokeStyle='#121216';rr(20,220,1040,1180,60);ctx.stroke();ctx.fillStyle='#121216';ctx.fillRect(0,1400,W,520);rain(t,1);title13(t);}
function L2(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.1)),540,1000);jeepRear(t);hero(540,1900,1100,P_(MAX,{look:[0,-2],lid:0,brow:'up',mouth:'o',sweat:true,arms:{l:DOWN_L,r:DOWN_R}}),t);plaid(160,1330,760,400);ctx.restore();pulse(t,0.3);}
function L3(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/2.7)),540,960);lightsBg(t,1);const d=ease(clamp((lt-0.5)/0.3,0,1));
 hero(300,1900,700,P_(THUG,{look:[10,0],brow:'angry',mouth:'flat',arms:{l:DOWN_L,r:{e:[160,300],w:[300,280],h:'fist'}}}),t);hero(780,1900,700,P_(THUG,{look:[-10,0],brow:'angry',mouth:'flat',arms:{l:{e:[-160,300],w:[-300,280],h:'fist'},r:DOWN_R}}),t);
 ctx.save();ctx.translate(0,d*170);hero(540,1880,lerp(640,560,d),P_(GROM13,{look:[0,4],lid:0.4,brow:'sad',mouth:'flat',arms:{l:{e:[-120,330],w:[-60,500],h:'fist'},r:{e:[120,330],w:[60,500],h:'fist'}}}),t);ctx.restore();
 if(lt>0.75&&lt<1.3){const k=(lt-0.75)/0.55;for(let i=0;i<10;i++){circ(540+(i-4.5)*40*(1+k*2),1880-k*120*Math.sin(i),9*(1-k)+2);ctx.fillStyle='#3A2E20';ctx.fill();}}ctx.restore();rain(t,0.9);}
function L4(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.4)),540,1000);lightsBg(t,1);dark(0.35);
 hero(540,1900,1100,P_(KOVAL,{look:[-4,3],lid:0.45,brow:'angry',mouth:'smirk',mouthOpen:mo('koval',t),arms:{l:DOWN_L,r:{e:[220,380],w:[300,540],h:'fist'}}}),t);megaphone(870,1500,1.0,1.3);ctx.restore();rain(t,0.8);}
function L5(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.2)),540,1000);jeepRear(t);hero(540,1900,1100,P_(MAMA10,{look:[0,0],lid:0.1,brow:'sad',mouth:'o',mouthOpen:mo('mama',t),arms:{l:{e:[-200,240],w:[-60,40],h:'palm'},r:{e:[200,240],w:[60,40],h:'palm'}}}),t);
 const ty=(lt*80)%160;circ(490,880+ty,7);circ(600,900+(ty+70)%160,7);ctx.fillStyle='rgba(180,220,255,0.85)';ctx.fill();ctx.restore();}
function L6(t,lt){ctx.save();cam(lerp(2.2,2.35,ease(lt/2.2)),540,1050);jeepRear(t);const k=ease(clamp((lt-0.2)/0.6,0,1));
 hero(540,1900,1100,P_(LIZA,{look:[4,4],lid:0.35,brow:'angry',mouth:'flat',mouthOpen:mo('liza',t)*0.6,arms:{l:DOWN_L,r:{e:[lerp(150,230,k),lerp(440,330,k)],w:[lerp(130,260,k),lerp(600,180,k)],h:'fist'}}}),t);
 phoneAt(lerp(670,800,k),lerp(1500,1080,k),0.9,true);ctx.restore();}
function liveUI(lt,n,comm){ctx.save();rr(300,400,150,54,10);ctx.fillStyle='#F23B2E';ctx.fill();ctx.font='900 34px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ЭФИР',375,439);
 rr(470,400,240,54,10);ctx.fillStyle='rgba(0,0,0,0.55)';ctx.fill();ctx.font='800 32px Montserrat';ctx.fillStyle='#fff';ctx.fillText('👁 '+n.toLocaleString('ru-RU'),590,438);
 (comm||[]).forEach(([a,txt],i)=>{if(lt<a)return;const k=easeOut(clamp((lt-a)/0.25,0,1));const y=1300-(comm.filter(c=>lt>=c[0]).length-1-i)*74;ctx.globalAlpha=k;rr(300,y-40,480,60,30);ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fill();ctx.font='700 28px Montserrat';ctx.textAlign='left';ctx.fillStyle='#fff';ctx.fillText(txt,322,y);ctx.textAlign='center';ctx.globalAlpha=1;});ctx.restore();}
function L7(t,lt){ctx.save();cam(1,540,960);jeepRear(t);dark(0.6);ctx.restore();ctx.save();const s=lerp(0.92,1,easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,920);ctx.scale(s,s);ctx.translate(-540,-920);
 bigPhone(()=>{ctx.save();rr(276,360,528,1120,30);ctx.clip();ctx.fillStyle='#0A0E14';ctx.fillRect(276,360,528,1120);glow(540,1000,300,'255,246,215',0.5);hero(540,1300,360,P_(GROM13,{arms:{l:DOWN_L,r:DOWN_R}}),t);hero(420,1300,330,P_(THUG,{}),t);hero(660,1300,330,P_(THUG,{}),t);rain(t,0.6);
  liveUI(lt,Math.floor(12+lt*90),[[0.6,'Лена_77: это реально?'],[1.2,'max_007: где это??'],[1.8,'ЗВОНИТЕ В 112']]);ctx.restore();});ctx.restore();}
function L8(t,lt){const k=ease(clamp((lt-0.25)/0.9,0,1));lightsBg(t,1);rain(t,1);ctx.save();ctx.translate(-k*900,0);ctx.fillStyle='#1C1C22';ctx.fillRect(-40,0,W+80,H);rr(60,260,900,720,40);ctx.fillStyle='#0E1220';ctx.fill();rr(60,260,900,720,40);ctx.lineWidth=20;ctx.strokeStyle='#2A2A30';ctx.stroke();
 ctx.fillStyle='#24242A';ctx.fillRect(-40,1060,W+80,860);rr(780,1240,200,56,24);F('#5A5A62',5);
 // рука на ручке
 ctx.save();ctx.translate(860,1290);rr(-70,-50,150,110,46);F(MAX.skin,6);for(let f=0;f<3;f++)S([[-40+f*34,-46],[-40+f*34,-10]],4,'rgba(0,0,0,0.35)');P([[-90,40],[90,40],[130,700],[-60,700]]);F('#3E6A44',6);ctx.restore();ctx.restore();
 ctx.fillStyle=`rgba(255,246,215,${0.25*k})`;ctx.fillRect(0,0,W,H);}
function L9(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/1.5)),540,1000);lightsBg(t,1);dark(0.25);
 hero(540,1900,1100,P_(GROM13,{look:[6,-2],lid:0,brow:'up',mouth:'o',mouthOpen:mo('grom',t),sweat:true,arms:{l:DOWN_L,r:DOWN_R}}),t);scar(540,1900,1100);ctx.restore();rain(t,0.9);}
function L10(t,lt){ctx.save();cam(lerp(2.4,2.6,ease(lt/2.1)),540,1000);lightsBg(t,1);dark(0.4);
 hero(540,1900,1100,P_(KOVAL,{look:[0,4],lid:0.5,brow:'angry',mouth:'smirk',mouthOpen:mo('koval',t),tilt:0.05,arms:{l:DOWN_L,r:DOWN_R}}),t);ctx.restore();rain(t,0.8);}
function L10b(t,lt){ctx.save();cam(lerp(1.7,1.85,ease(lt/1.9)),540,1150);lightsBg(t,1);dark(0.3);
 hero(560,1900,1000,P_(KOVAL,{look:[-6,2],lid:0.5,brow:'angry',mouth:'smirk',mouthOpen:mo('koval',t),arms:{l:DOWN_L,r:{e:[220,330],w:[380,230],h:'point'}}}),t);
 hero(180,1950,700,P_(GROM13,{look:[10,0],brow:'angry',mouth:'flat'}),t);ctx.restore();rain(t,0.8);pulse(t,0.3);}
function L11(t,lt){ctx.save();cam(lerp(1.05,1.15,ease(lt/2.4)),540,1000);lightsBg(t,1);const k=easeOut(clamp((lt-0.2)/0.5,0,1));
 hero(540,1900,760,P_(MAX,{look:[0,0],lid:0.3,brow:'angry',mouth:'flat',arms:{l:DOWN_L,r:{e:[lerp(130,200,k),lerp(420,250,k)],w:[lerp(120,240,k),lerp(600,70,k)],h:'fist'}}}),t);
 phoneAt(lerp(640,720,k),lerp(1680,1180,k),0.65,true);ctx.restore();rain(t,1);}
function L12(t,lt){ctx.save();cam(1,540,960);lightsBg(t,1);dark(0.6);ctx.restore();
 bigPhone(()=>{ctx.save();rr(276,360,528,1120,30);ctx.clip();ctx.fillStyle='#0A0E14';ctx.fillRect(276,360,528,1120);glow(540,1000,300,'255,246,215',0.4);hero(540,1500,700,P_(KOVAL,{look:[0,0],brow:lt>2?'up':'angry',mouth:lt>2?'o':'smirk',sweat:lt>2}),t);rain(t,0.5);
  const v=lt<1.5?Math.floor(1200+lt*800):lt<2.1?40000:lt<2.7?100000:lt<3.3?140000+Math.floor((lt-2.7)*80000):200000+Math.floor((lt-3.3)*3000);
  liveUI(lt,v,[[0.3,'ЭТО ЖЕ МАЙОР КОВАЛЬ'],[0.8,'он сказал «Елена»??'],[1.3,'записала, отправила в СК'],[1.8,'#КовальВЭфире'],[2.4,'держись пацан 🙏'],[3.0,'УЖЕ ЕДУТ']]);ctx.restore();});
 if(lt>1.5&&lt<3.6){const k=(lt-1.5);ctx.save();ctx.font='900 92px Montserrat';ctx.textAlign='center';ctx.lineWidth=14;ctx.strokeStyle='#141012';const tx=lt<2.1?'40 000':lt<2.7?'100 000':'200 000';const s=backOut(clamp((k%0.6)/0.25,0,1));ctx.translate(540,1620);ctx.scale(s,s);ctx.strokeText(tx,0,0);ctx.fillStyle='#F23B2E';ctx.fillText(tx,0,0);ctx.restore();}}
function L13(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.6)),540,1000);lightsBg(t,1);dark(0.35);const sh=Math.sin(t*40)*6;ctx.translate(sh,0);
 hero(540,1900,1100,P_(KOVAL,{look:[0,0],lid:0,brow:'up',mouth:'o',mouthOpen:mo('koval',t),sweat:true,arms:{l:DOWN_L,r:{e:[220,290],w:[420,200],h:'point'}}}),t);ctx.restore();rain(t,0.8);}
function L14(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/4.4)),540,960);const tm=[2.0,2.7,3.5];lightsBg(t,i=>1);
 [[250,0],[540,1],[830,2]].forEach(([x,g])=>{const k=ease(clamp((lt-tm[g])/0.4,0,1));for(let j=-1;j<=1;j+=2){const xx=x+j*70;hero(xx,1880,560,P_(THUG,{look:[0,4*k],brow:k>0.5?'sad':'angry',mouth:'flat',arms:{l:DOWN_L,r:{e:[lerp(160,120,k),lerp(290,380,k)],w:[lerp(330,120,k),lerp(250,560,k)],h:'fist'}}}),t);
  pistol(xx+lerp(150,70,k)*0.51,1880-560+lerp(250,560,k)*0.51,0.35,lerp(0,1.5,k));}});ctx.restore();rain(t,0.9);}
function L15(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.5)),540,1000);lightsBg(t,1,0.9);
 hero(540,1900,1100,P_(KOVAL,{look:[(Math.sin(t*3))*10,0],lid:0,brow:'up',mouth:'flat',sweat:true,arms:HUP}),t);ctx.restore();siren(t,0.9);rain(t,0.7);}
function L16(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/3.4)),540,1000);lightsBg(t,1,0.7);
 hero(540,1880,600,P_(KOVAL,{look:[0,4],lid:0.5,brow:'sad',mouth:'flat',arms:HUP}),t);megaphone(470,1890,0.5,0.4);ctx.restore();glow(540,1500,500,'255,246,215',0.25);rain(t,0.8);siren(t,0.5);}
function dawnRoad(t){cached('dawn13',()=>{const g=ctx.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#5A6AA8');g.addColorStop(0.5,'#E89A8A');g.addColorStop(1,'#F8D49A');ctx.fillStyle=g;ctx.fillRect(0,0,W,1150);
 glow(760,1050,520,'255,230,170',0.7);circ(760,1060,110);ctx.fillStyle='#FFF2C8';ctx.fill();
 for(let i=0;i<12;i++){const x=i*100-20+rnd(i)*40,h=380+rnd(i+1)*300;ctx.fillStyle='#3A3A5A';for(let k=0;k<4;k++){P([[x-110+k*18,1150-k*h*0.22],[x,1150-h*(0.3+k*0.2)],[x+110-k*18,1150-k*h*0.22]]);ctx.fill();}}
 ctx.fillStyle='#3A3A5A';ctx.fillRect(0,960,W,200);ctx.fillStyle='#6A6A70';ctx.fillRect(0,1150,W,770);for(let i=0;i<40;i++){ell(rnd(i+5)*W,1200+rnd(i+6)*700,40+rnd(i+7)*80,8+rnd(i+8)*14);ctx.fillStyle='rgba(255,220,180,0.35)';ctx.fill();}
 for(let i=0;i<5;i++){ctx.fillStyle='#E8E4D8';ctx.fillRect(500,1200+i*150,80,70);}});
 for(let i=0;i<4;i++){const bx=((t*60+i*200)%(W+300))-150,by=420+i*60+Math.sin(t*3+i)*12;ctx.strokeStyle='#3A2A3A';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(bx-24,by-8*Math.sin(t*12+i));ctx.quadraticCurveTo(bx-10,by-14,bx,by);ctx.quadraticCurveTo(bx+10,by-14,bx+24,by-8*Math.sin(t*12+i));ctx.stroke();}}
function L17(t,lt){ctx.save();cam(lerp(1.15,1.3,ease(lt/3)),540,1150);dawnRoad(t);jeep(250,1840,0.8,1);
 hero(640,1940,820,P_(GROM13,{look:[-6,2],lid:0.3,brow:'calm',mouth:'flat',arms:{l:DOWN_L,r:{e:[200,360],w:[250,520],h:'fist'}}}),t);scar(640,1940,820);
 ctx.save();ctx.translate(640+250*0.745,1940-820+520*0.745);ctx.fillStyle='#0A0A0E';ell(-16,8,22,14);ctx.fill();ell(24,8,22,14);ctx.fill();ctx.restore();ctx.restore();ctx.fillStyle='rgba(255,210,170,0.08)';ctx.fillRect(0,0,W,H);}
function L18(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.1)),540,1000);dawnRoad(t);hero(540,1900,1100,P_(GROM13,{look:[0,3],lid:0.45,brow:'sad',mouth:'smile',mouthOpen:mo('grom',t),arms:{l:DOWN_L,r:DOWN_R}}),t);scar(540,1900,1100);ctx.restore();glow(700,700,700,'255,220,170',0.15);}
function L19(t,lt){ctx.save();cam(lerp(1.25,1.4,ease(lt/6)),540,1250);dawnRoad(t);jeep(170,1800,0.7,1);
 hero(820,1970,700,P_(LIZA,{look:[-8,2],lid:0.3,brow:'calm',mouth:'smile',arms:{l:DOWN_L,r:DOWN_R}}),t);
 hero(520,1990,720,P_(MAX,{look:[0,2],lid:0.4,brow:'sad',mouth:'smile',arms:{l:{e:[-180,330],w:[-240,380],h:'palm'},r:{e:[180,330],w:[240,380],h:'palm'}}}),t);
 hero(340,1960,920,P_(GROM13,{look:[8,4],lid:0.5,brow:'sad',mouth:'smile',tilt:0.06,arms:{l:DOWN_L,r:{e:[200,300],w:[330,420],h:'palm'}}}),t);scar(340,1960,920);
 hero(700,1965,880,P_(MAMA10,{look:[-8,4],lid:0.5,brow:'sad',mouth:'smile',tilt:-0.06,arms:{l:{e:[-200,300],w:[-280,420],h:'palm'},r:DOWN_R}}),t);
 ctx.restore();ctx.fillStyle='rgba(255,220,180,0.1)';ctx.fillRect(0,0,W,H);}
function G_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1)),k2=easeOut(clamp((lt-1.0)/0.5,0,1));ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.globalAlpha=k;ctx.font='900 170px Montserrat, Inter, sans-serif';ctx.lineWidth=16;ctx.strokeStyle='#E8302A';ctx.strokeText('КОНЕЦ',540,760);ctx.fillStyle='#fff';ctx.fillText('КОНЕЦ',540,760);
 ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · ФИНАЛ',540,880);
 ctx.globalAlpha=k2;rr(110,1010,860,280,30);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 62px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ХОТИТЕ',540,1085);ctx.fillText('ВТОРОЙ СЕЗОН?',540,1160);
 ctx.font='800 44px Montserrat, Inter, sans-serif';ctx.fillText('ПИШИТЕ В КОММЕНТАРИЯХ 👇',540,1240);ctx.restore();}
const SC=SC8.map(([a,n])=>[a,eval(n)]);const SUBY=SY8;
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();noSh();sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
