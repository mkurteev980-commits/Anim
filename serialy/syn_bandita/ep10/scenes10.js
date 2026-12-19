// ---------- СЕРИЯ 10 «Финал» ----------
function glow(x,y,r,rgb,a){const g=ctx.createRadialGradient(x,y,5,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
mo=function(who,t){const LK={grom:'G',liza:'L',boris:'B',koval:'K',mama:'M'};if(LK[who]&&LIPX[LK[who]])return lip(LK[who],t);for(const [a,b] of (TALK8[who]||[]))if(t>a&&t<b)return 0.25+0.55*Math.abs(Math.sin(t*13+(who.length)));return 0;};
const MAMA10=P_(MAMA7,{top:'#2A3A44',topT:'jacket',inner:'#C8506A'});
const MAX_P=P_(MAX,{});
const HUP={l:{e:[-210,110],w:[-150,-95],h:'palm'},r:{e:[210,110],w:[150,-95],h:'palm'}};
function title10(t){if(t>2.8)return;const k=easeOut(clamp((t-0.2)/0.3,0,1))*clamp((2.75-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);
 rr(300,370,480,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 58px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 10 · ФИНАЛ',540,434);ctx.restore();}
function vfx(t,a){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle=`rgba(200,160,110,${a})`;ctx.fillRect(0,0,W,H);ctx.restore();}
function flashTag(t){tag(0,99,'РАНЬШЕ',540,250,'#C8A070');}
// ---- кладбище: ночь / рассвет ----
function cemetery(t,dawn,plaque){const key=dawn?'cemD':'cemN';cached(key,()=>{const g=ctx.createLinearGradient(0,0,0,1200);
 if(dawn){g.addColorStop(0,'#5A6AA8');g.addColorStop(0.45,'#E89A8A');g.addColorStop(0.8,'#F8D49A');g.addColorStop(1,'#F8E6B8');}else{g.addColorStop(0,'#060818');g.addColorStop(0.6,'#1A2244');g.addColorStop(1,'#2A3050');}
 ctx.fillStyle=g;ctx.fillRect(0,0,W,1200);
 if(dawn){glow(760,1000,520,'255,230,170',0.7);circ(760,1000,110);ctx.fillStyle='#FFF2C8';ctx.fill();for(let i=0;i<6;i++){S([[0,300+i*90],[W,260+i*90]],30,'rgba(255,220,200,0.12)');}}
 else{for(let i=0;i<70;i++){circ(rnd(i+31)*W,rnd(i+32)*700,1+rnd(i+33)*1.8);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}circ(250,250,70);ctx.fillStyle='#F2EAD0';ctx.fill();circ(272,236,62);ctx.fillStyle='#141A38';ctx.fill();}
 // дальние деревья
 const tc=dawn?'#4A4060':'#0A0C18';for(let i=0;i<11;i++){const x=i*110-40+rnd(i+41)*30,h=240+rnd(i+40)*220;ctx.fillStyle=tc;for(let k=0;k<3;k++){const yy=1180-k*h*0.28,w=95-k*22;P([[x-w,yy],[x,yy-h*0.45],[x+w,yy]]);ctx.fill();}ctx.fillRect(x-8,1150,16,40);}
 // церковь вдали
 ctx.fillStyle=dawn?'#5A4A6A':'#0C0E1C';ctx.fillRect(820,900,140,280);P([[800,900],[890,800],[980,900]]);ctx.fill();ctx.fillRect(880,640,20,170);ctx.fillRect(862,680,56,14);
 // земля
 const gg=ctx.createLinearGradient(0,1150,0,H);gg.addColorStop(0,dawn?'#7A8A4A':'#1A2A1E');gg.addColorStop(1,dawn?'#3A4A26':'#0A120C');ctx.fillStyle=gg;ctx.fillRect(0,1150,W,H-1150);
 for(let i=0;i<220;i++){const x=rnd(i+300)*W,y=1160+rnd(i+301)*760;S([[x,y],[x+(rnd(i)-0.5)*14,y-12-rnd(i+2)*16]],3,dawn?'rgba(60,80,30,0.6)':'rgba(30,50,30,0.7)');}
 // ограда
 for(let x=0;x<W;x+=46){S([[x,1260],[x,1130]],7,dawn?'#2A2430':'#060608');P([[x-9,1130],[x,1108],[x+9,1130]]);ctx.fillStyle=dawn?'#2A2430':'#060608';ctx.fill();}S([[0,1160],[W,1160]],6,dawn?'#2A2430':'#060608');S([[0,1240],[W,1240]],6,dawn?'#2A2430':'#060608');
 // ряды надгробий
 [[90,1330,0.55],[300,1310,0.5],[760,1320,0.55],[980,1340,0.6],[40,1500,0.8],[1040,1520,0.85]].forEach(([x,y,s],i)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  if(i%2){S([[0,0],[0,-260]],26,'#3A3A44');S([[-80,-180],[80,-180]],26,'#3A3A44');}else{rr(-90,-240,180,240,60);F(dawn?'#8A8A96':'#3A3E4C',6);S([[-50,-150],[50,-150]],6,'rgba(0,0,0,0.3)');S([[-40,-110],[40,-110]],5,'rgba(0,0,0,0.3)');}
  ell(0,4,120,18);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fill();ctx.restore();});
 // главная могила: камень + холм
 ell(540,1700,330,70);F(dawn?'#5A4A30':'#2A2018',6);
 for(let i=0;i<30;i++){circ(240+rnd(i+500)*600,1680+rnd(i+501)*50,6+rnd(i+502)*8);ctx.fillStyle=dawn?'#6A5A3A':'#3A2E22';ctx.fill();}
 rr(360,1100,360,560,24);F(dawn?'#9A9AA6':'#4A4E5E',8);rr(380,1120,320,520,16);ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fill();
 S([[540,1170],[540,1280]],8,'#E8E4D8');S([[505,1205],[575,1205]],8,'#E8E4D8');
});
 // табличка с именем (снимается)
 if(plaque!==false){const pk=typeof plaque==='number'?plaque:0;ctx.save();ctx.translate(540+pk*40,1420+pk*260);ctx.rotate(pk*0.5);rr(-140,-90,280,180,10);F('#C8A860',6);ctx.font='900 34px Montserrat';ctx.fillStyle='#3A2A12';ctx.textAlign='center';ctx.fillText('ГРОМОВА',0,-34);ctx.font='800 26px Montserrat';ctx.fillText('ЕЛЕНА ВИКТОРОВНА',0,6);ctx.font='700 26px Montserrat';ctx.fillText('1984 — 2016',0,48);[[-120,-70],[120,-70],[-120,70],[120,70]].forEach(([a,b])=>{circ(a,b,7);ctx.fillStyle='#6A5A30';ctx.fill();});ctx.restore();}
 // цветы (гвоздики)
 for(let i=0;i<7;i++){const x=420+i*40,y=1700;S([[x,y],[x+(i-3)*12,y-170-rnd(i)*40]],5,'#2A6A2A');circ(x+(i-3)*12,y-175-rnd(i)*40,22);F(dawn?'#E83A3A':'#A8282A',4);}
 // свеча
 const fl=0.8+0.2*Math.sin(t*17)+0.1*Math.sin(t*31);rr(680,1600,40,90,6);F('#E8E0C8',4);P([[700,1600],[690,1575],[700,1545-fl*10],[710,1575]]);ctx.fillStyle='#FFC84A';ctx.fill();glow(700,1570,dawn?120:240,'255,190,90',dawn?0.25:0.5*fl);
 // туман / птицы
 for(let i=0;i<5;i++){const x=((t*20+i*300)%(W+600))-300;ell(x,1350+i*40,340,50);ctx.fillStyle=dawn?'rgba(255,240,220,0.12)':'rgba(170,180,220,0.09)';ctx.fill();}
 if(dawn)for(let i=0;i<4;i++){const bx=((t*60+i*200)%(W+300))-150,by=420+i*60+Math.sin(t*3+i)*12;ctx.strokeStyle='#3A2A3A';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(bx-24,by-8*Math.sin(t*12+i));ctx.quadraticCurveTo(bx-10,by-14,bx,by);ctx.quadraticCurveTo(bx+10,by-14,bx+24,by-8*Math.sin(t*12+i));ctx.stroke();}
}
// ---- салон джипа ночью (вид с заднего сиденья) ----
function carBg(t){ctx.fillStyle='#0A0C16';ctx.fillRect(0,0,W,H);
 ctx.save();rr(120,420,840,520,50);ctx.clip();ctx.translate(0,-520);roadNight(t,t*1.2);ctx.restore();
 rr(120,420,840,520,50);ctx.lineWidth=30;ctx.strokeStyle='#14141A';ctx.stroke();
 // проносящиеся фонари
 for(let i=0;i<2;i++){const ph=((t*0.9+i*0.5)%1);ctx.fillStyle=`rgba(255,200,120,${0.22*Math.max(0,1-Math.abs(ph-0.5)*3)})`;ctx.fillRect(0,0,W,H);}
 // потолок, стойки, зеркало
 ctx.fillStyle='#16161E';ctx.fillRect(0,0,W,420);P([[0,420],[120,420],[120,940],[0,1100]]);ctx.fill();P([[W,420],[960,420],[960,940],[W,1100]]);ctx.fill();
 rr(440,440,200,60,20);F('#1E1E26',5);rr(452,450,176,40,14);ctx.fillStyle='#2A3448';ctx.fill();
 // ёлочка
 const sw=Math.sin(t*2.2)*0.18;ctx.save();ctx.translate(540,500);ctx.rotate(sw);S([[0,0],[0,50]],3,'#ccc');P([[0,50],[-26,110],[-12,108],[-30,146],[30,146],[12,108],[26,110]]);F('#3E9A4A',4);ctx.restore();
 // спинки сидений
 rr(-60,1150,420,800,80);F('#24242C',6);rr(720,1150,420,800,80);F('#24242C',6);
 for(let i=0;i<4;i++){S([[-20,1260+i*150],[330,1260+i*150]],4,'rgba(0,0,0,0.35)');S([[750,1260+i*150],[1100,1260+i*150]],4,'rgba(0,0,0,0.35)');}}
// ---- ночная дорога с машиной Бориса поперёк ----
function borisCar(x,y,s,lights){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,10,420,40);ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fill();
 rr(-400,-230,800,200,40);F('#16161C',6);P([[-260,-230],[-180,-380],[200,-380],[290,-230]]);F('#16161C',6);P([[-230,-240],[-165,-360],[0,-360],[0,-240]]);F('#2A3448',4);P([[20,-240],[20,-360],[185,-360],[260,-240]]);F('#2A3448',4);
 [[-270,-20],[270,-20]].forEach(([a,b])=>{circ(a,b,62);F('#0A0A0C',6);circ(a,b,26);ctx.fillStyle='#4A4A50';ctx.fill();});
 rr(330,-190,70,50,10);ctx.fillStyle=lights?'#FFF6D0':'#6A6A60';ctx.fill();rr(-400,-190,60,50,10);ctx.fillStyle='#8A1A1A';ctx.fill();
 rr(-60,-110,140,40,6);F('#F4F2EE',3);ctx.font='900 24px Montserrat';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('Б 001 ОР',10,-82);ctx.restore();}
function roadBlock(t,lights,sir){roadNight(t,0);borisCar(540,1500,1.05,true);
 if(lights){glow(900,1330,700,'255,246,210',0.55*lights);glow(900,1330,240,'255,255,240',0.9*lights);P([[900,1330],[-200,1700],[-200,2100],[1300,2100]]);ctx.fillStyle=`rgba(255,246,210,${0.18*lights})`;ctx.fill();}
 siren(t,sir||0);}
function pistol(x,y,s,ang){ctx.save();ctx.translate(x,y);ctx.rotate(ang||0);ctx.scale(s,s);rr(-20,-40,190,62,10);F('#1E1E24',6);rr(-10,10,60,120,14);F('#2A2A30',6);S([[50,24],[70,60]],6,'#1E1E24');rr(150,-34,30,20,4);ctx.fillStyle='#4A4A54';ctx.fill();S([[0,-26],[140,-26]],4,'rgba(255,255,255,0.18)');ctx.restore();}
function mudGround(t){cached('mud10',()=>{ctx.fillStyle='#1E1810';ctx.fillRect(0,0,W,H);for(let i=0;i<200;i++){circ(rnd(i+700)*W,rnd(i+701)*H,8+rnd(i+702)*30);ctx.fillStyle=`rgba(${60+rnd(i)*40|0},${44+rnd(i)*30|0},${24},0.5)`;ctx.fill();}
 ell(540,1150,420,180);ctx.fillStyle='#2A2A34';ctx.fill();ell(540,1140,380,150);ctx.fillStyle='#3A3E50';ctx.fill();
 for(let i=0;i<14;i++){S([[180+i*55,1600],[200+i*55,1900]],18,'rgba(20,14,8,0.6)');}});
 siren(t,0.7);}
// ---- тренировка (флешбек) ----
function gymBg(t){cached('gym10',()=>{ctx.fillStyle='#8A5A3A';ctx.fillRect(0,0,W,H);for(let y=0;y<1300;y+=60)for(let x=(y/60)%2*60-60;x<W;x+=120){rr(x+4,y+4,112,52,4);ctx.fillStyle=((x+y)/60)%3?'#9A6444':'#7E5034';ctx.fill();}
 ctx.fillStyle='#4A3424';ctx.fillRect(0,1300,W,620);for(let i=0;i<12;i++)S([[i*100,1300],[i*100-200,1920]],5,'rgba(0,0,0,0.25)');
 rr(80,300,260,180,8);F('#E8E0C8',5);ctx.font='900 40px Montserrat';ctx.fillStyle='#A8282A';ctx.textAlign='center';ctx.fillText('БОКС',210,370);ctx.font='700 26px Montserrat';ctx.fillStyle='#2A2A2A';ctx.fillText('СЕКЦИЯ',210,420);
 S([[900,0],[900,420]],8,'#2A2A2A');rr(820,420,160,500,60);F('#A8282A',7);S([[820,560],[980,560]],5,'rgba(0,0,0,0.3)');S([[820,780],[980,780]],5,'rgba(0,0,0,0.3)');});
 const k=0.5+0.5*Math.sin(t*3);ctx.fillStyle=`rgba(255,230,180,${0.05+0.05*k})`;ctx.fillRect(0,0,W,H);}
// ---- три карточки «НАС / КОВАЛЬ / ПОРТ» ----
function miniCard(x,y,k,rot,lbl,fn){if(k<=0)return;const s=backOut(Math.min(1,k));ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);LS2();rr(-170,-210,340,420,10);ctx.fillStyle='#F4EEDC';ctx.fill();noSh();ctx.lineWidth=5;ctx.strokeStyle='#141012';ctx.stroke();
 ctx.save();rr(-145,-185,290,290,4);ctx.clip();fn();ctx.restore();ctx.font='900 46px Montserrat';ctx.fillStyle='#A8282A';ctx.textAlign='center';ctx.fillText(lbl,0,170);ctx.restore();}
// ---------- СЦЕНЫ ----------
function K1(t,lt){ctx.save();cam(lerp(1.05,1.25,ease(lt/3.1)),540,1150);cemetery(t,false);ctx.restore();dark(0.15);title10(t);}
function K2(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/3.5)),540,1000);carBg(t);hero(540,1900,1100,P_(MAMA10,{look:[0,3],lid:0.25,brow:'sad',mouth:'smile',mouthOpen:mo('mama',t),tilt:Math.sin(t*1.3)*0.03,arms:{l:DOWN_L,r:DOWN_R}}),t);ctx.restore();
 glow(540,900,420,'255,200,140',0.08);}
function K3(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.5)),540,1000);carBg(t);hero(540,1900,1100,P_(MAX_P,{look:[0,0],lid:0.1,brow:'up',mouth:'o',arms:{l:DOWN_L,r:DOWN_R}}),t);
 ctx.save();ctx.translate(540,1350);P([[-330,-120],[330,-120],[380,500],[-380,500]]);F('#8A2E2A',8);for(let x=-320;x<340;x+=80){ctx.fillStyle='rgba(30,40,60,0.4)';ctx.fillRect(x,-120,34,620);}ctx.restore();
 for(let i=0;i<5;i++){const y=(lt*300+rnd(i)*200)%200;circ(430+rnd(i+1)*220,820+y,5);ctx.fillStyle='rgba(180,210,255,0.6)';ctx.fill();}ctx.restore();}
function K4(t,lt){ctx.save();cam(lerp(1.9,2.05,ease(lt/2.3)),540,1050);carBg(t);hero(560,2050,1250,P_(GROM,{look:[-6,0],lid:0.35,brow:'angry',mouth:'flat',mouthOpen:mo('grom',t),arms:{l:{e:[-170,430],w:[-90,560],h:'fist'},r:{e:[170,430],w:[90,560],h:'fist'}}}),t);
 ctx.beginPath();ctx.ellipse(560,1640,330,230,0,Math.PI*1.05,Math.PI*1.95);ctx.lineWidth=46;ctx.strokeStyle='#141418';ctx.stroke();ctx.restore();}
function K5(t,lt){ctx.save();cam(1,540,960);carBg(t);dark(0.5);ctx.restore();folder(540,980,lerp(1.0,1.08,ease(lt/2.2)),t,false);
 const k=clamp((lt-1.2)/0.3,0,1.2);card6(700,1250,380,480,k,()=>{ctx.save();rr(-160,-210,320,330,6);ctx.clip();ctx.fillStyle='#3A4048';ctx.fillRect(-160,-210,320,330);hero(0,560,620,P_(BORIS,{look:[0,0],lid:0.4,brow:'angry',mouth:'flat'}),t);ctx.restore();
  ctx.font='900 50px Montserrat';ctx.fillStyle='#A8282A';ctx.textAlign='center';ctx.fillText('БОРИС',0,180);});
 if(lt>1.3){ctx.save();ctx.globalAlpha=clamp((lt-1.3)/0.2,0,1);ctx.lineWidth=12;ctx.strokeStyle='#E8302A';circ(700,1180,240);ctx.stroke();ctx.restore();}}
function K6(t,lt){ctx.save();cam(lerp(1.5,1.62,ease(lt/1.6)),540,1100);cached('office10',()=>{ctx.fillStyle='#3A3028';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=90){ctx.fillStyle=(x/90)%2?'#43382E':'#3A3028';ctx.fillRect(x,0,90,1300);}
  rr(120,280,300,380,10);F('#5A4A3A',6);rr(140,300,260,340,6);ctx.fillStyle='#1A2030';ctx.fill();S([[270,300],[270,640]],6,'#5A4A3A');S([[140,470],[400,470]],6,'#5A4A3A');
  ctx.fillStyle='#5A3A24';ctx.fillRect(0,1340,W,580);rr(-40,1300,1160,90,10);F('#6A4A30',6);circ(860,1200,60);F('#3A3A30',5);S([[860,1260],[860,1300]],10,'#2A2A2A');glow(860,1200,300,'255,210,120',0.35);});
 hero(540,1900,1150,P_(BORIS,{look:[0,6],lid:0.5,brow:'angry',mouth:'smirk',arms:{l:{e:[-200,400],w:[-120,540],h:'palm'},r:{e:[230,380],w:[180,540],h:'palm'}}}),t);
 ctx.restore();const fk=ease(clamp(lt/0.8,0,1));folder(lerp(700,600,fk),1560,0.55,t,false);ctx.save();ctx.translate(lerp(780,640,fk),lerp(1300,1500,fk));ctx.rotate(-0.15);rr(-90,-110,180,220,6);F('#F4EEDC',5);rr(-75,-95,150,150,4);ctx.fillStyle='#8A6A48';ctx.fill();ctx.restore();
 vfx(t,0.45);flashTag(t);}
function K7(t,lt){ctx.save();cam(lerp(1.15,1.25,ease(lt/1.8)),540,1150);gymBg(t);
 const pn=Math.max(0,Math.sin(lt*9));hero(330,1900,1050,P_(BORIS,{shades:false,look:[10,0],lid:0.3,brow:'calm',mouth:'smile',arms:{l:{e:[-120,380],w:[90,300],h:'palm'},r:{e:[160,380],w:[260,290],h:'palm'}}}),t);
 hero(770,1950,880,P_(MAX_P,{topT:'hoodie',top:'#4A6A8A',look:[-10,0],lid:0.1,brow:'angry',mouth:'flat',arms:{l:{e:[-160,330],w:[-200-pn*180,250],h:'fist'},r:{e:[140,330],w:[60,200],h:'fist'}}}),t);
 if(pn>0.8)motionArcs(560,1150,-1,0,1.2,0.8);ctx.restore();vfx(t,0.45);flashTag(t);}
function K8(t,lt){ctx.save();cam(lerp(2.3,2.42,ease(lt/1.4)),540,1000);carBg(t);hero(540,1900,1100,P_(MAMA10,{look:[0,2],lid:0.35,brow:'angry',mouth:'flat',mouthOpen:mo('mama',t),arms:{l:DOWN_L,r:DOWN_R}}),t);ctx.restore();}
function K9(t,lt){ctx.save();cam(1,540,960);carBg(t);dark(0.55);ctx.restore();
 miniCard(270,820,(lt-0.1)/0.3,-0.12,'НАС',()=>{ctx.fillStyle='#C8A878';ctx.fillRect(-145,-185,290,290);hero(-60,120,250,P_(GROM_Y,{}),t);hero(20,120,220,P_(MAMA7,{}),t);hero(90,120,150,P_(MAX_P,{}),t);});
 miniCard(810,900,(lt-0.65)/0.3,0.1,'КОВАЛЬ',()=>{ctx.fillStyle='#5A6470';ctx.fillRect(-145,-185,290,290);hero(0,420,500,P_(KOVAL,{mouth:'flat'}),t);});
 miniCard(540,1330,(lt-1.3)/0.3,-0.04,'ПОРТ',()=>{ctx.fillStyle='#1A2448';ctx.fillRect(-145,-185,290,290);const c='#0C0E18';S([[-40,105],[-40,-120]],12,c);S([[-130,-120],[120,-120]],12,c);S([[90,-120],[90,-40]],4,c);ctx.fillStyle='#E8C83A';ctx.fillRect(-60,40,40,40);ctx.fillStyle='#2A3A6A';ctx.fillRect(-145,80,290,30);});
 if(lt>1.4){const k=clamp((lt-1.4)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.fillStyle='#F23B2E';ctx.lineWidth=12;ctx.strokeStyle='#141012';ctx.strokeText('ВСЕХ СЛИЛ',540,1680);ctx.fillText('ВСЕХ СЛИЛ',540,1680);ctx.restore();}}
function K10(t,lt){ctx.save();cam(lerp(2.6,2.85,ease(lt/2)),540,1000);carBg(t);hero(540,1900,1100,P_(MAMA10,{look:[0,3],lid:0.3,brow:'sad',mouth:'flat',mouthOpen:mo('mama',t),arms:{l:DOWN_L,r:DOWN_R}}),t);
 const ty=(lt*60)%160;circ(500,880+ty,7);ctx.fillStyle='rgba(180,220,255,0.85)';ctx.fill();ctx.restore();}
function K11(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/1.8)),540,1000);carBg(t);hero(540,1900,1100,P_(MAX_P,{look:[0,0],lid:0,brow:'up',mouth:'o',sweat:true,arms:{l:DOWN_L,r:DOWN_R}}),t);
 ctx.save();ctx.translate(540,1350);P([[-330,-120],[330,-120],[380,500],[-380,500]]);F('#8A2E2A',8);ctx.restore();ctx.restore();pulse(t,0.3);}
function K12(t,lt){ctx.save();const sh=lt<0.5?Math.sin(lt*80)*14:0;ctx.translate(sh,0);ctx.save();rr(0,0,W,1350,0);ctx.clip();ctx.translate(0,-260);roadBlock(t,clamp((lt-0.1)/0.15,0,1));ctx.restore();
 // торпедо, руль, руки бати
 rr(-60,1250,1200,720,60);F('#1A1A22',6);ctx.beginPath();ctx.ellipse(300,1620,280,240,0,0,Math.PI*2);ctx.lineWidth=40;ctx.strokeStyle='#121216';ctx.stroke();
 [[110,1480],[490,1480]].forEach(([x,y],i)=>{ctx.save();ctx.translate(x,y);rr(-56,-50,112,110,40);F(GROM.skin,6);rr(-70,50,140,400,40);F('#1E1C20',6);ctx.restore();});
 rr(0,1250,W,40,0);ctx.fillStyle='#0A0A0E';ctx.fill();ctx.restore();
 if(lt>0.15&&lt<0.5){ctx.fillStyle=`rgba(255,250,230,${0.6*(1-(lt-0.15)/0.35)})`;ctx.fillRect(0,0,W,H);}}
function K13(t,lt){ctx.save();cam(lerp(1.6,1.75,ease(lt/1.1)),540,1150);roadBlock(t,1);
 hero(540,1900,1050,P_(BORIS,{look:[0,0],lid:0.4,brow:'angry',mouth:'flat',arms:{l:DOWN_L,r:DOWN_R}}),t);ctx.fillStyle='rgba(4,4,10,0.55)';ctx.fillRect(0,0,W,H);glow(540,1100,520,'255,246,210',0.25);ctx.restore();}
function K14(t,lt){ctx.save();cam(lerp(2.2,2.35,ease(lt/1.9)),540,1050);roadBlock(t,0.6);
 hero(540,1900,1100,P_(BORIS,{look:[0,2],lid:0.4,brow:'angry',mouth:'flat',mouthOpen:mo('boris',t),arms:{l:DOWN_L,r:{e:[200,330],w:[290,250],h:'fist'}}}),t);
 const k=easeOut(clamp(lt/0.3,0,1));pistol(lerp(820,650,k),lerp(1250,1130,k),1.1,0.1);ctx.restore();pulse(t,0.35);}
function K15(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/2.4)),540,1250);roadBlock(t,0.8);
 jeep(250,1820,0.75,ease(clamp(lt/0.3,0,1)));const wk=ease(clamp((lt-0.2)/1.4,0,1));
 hero(lerp(330,460,wk),1880,640,P_(GROM,{look:[8,0],brow:'angry',mouth:'flat',walk:wk<1?lt*7:undefined,arms:wk>0.6?HUP:{l:DOWN_L,r:DOWN_R}}),t);
 hero(800,1800,620,P_(BORIS,{look:[-10,0],brow:'angry',mouth:'smirk',arms:{l:DOWN_L,r:{e:[-120,300],w:[-260,250],h:'fist'}}}),t);pistol(560,1640,0.4,Math.PI);
 ctx.restore();pulse(t,0.3);}
function K16(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/3.2)),540,1000);roadBlock(t,0.6);
 hero(540,1900,1100,P_(BORIS,{shades:lt<1.4,look:[0,0],lid:0.45,brow:'angry',mouth:'smirk',mouthOpen:mo('boris',t),tilt:0.04,arms:{l:DOWN_L,r:{e:[200,330],w:[290,250],h:'fist'}}}),t);pistol(650,1130,1.1,0.1);
 if(lt>1.1&&lt<1.6){const k=(lt-1.1)/0.5;ctx.save();ctx.translate(540+k*200,900+k*400);ctx.rotate(k*3);rr(-90,-24,180,48,20);ctx.fillStyle='#0A0A0E';ctx.fill();ctx.restore();}
 ctx.restore();pulse(t,0.35);}
function K17(t,lt){ctx.save();cam(lerp(2.0,2.15,ease(lt/3)),540,950);roadBlock(t,0.8);
 hero(540,1900,1100,P_(GROM,{shades:false,look:[0,0],lid:0.35,brow:'calm',mouth:'flat',mouthOpen:mo('grom',t),arms:HUP}),t);ctx.restore();glow(540,900,500,'255,246,210',0.12);pulse(t,0.3);}
function K18(t,lt){ctx.save();cam(lerp(2.2,2.35,ease(lt/2.3)),540,1050);carBg(t);const k=ease(clamp((lt-0.3)/0.8,0,1));
 hero(540,1900,1100,P_(LIZA,{look:[4,4],lid:0.3,brow:'angry',mouth:'smirk',arms:{l:DOWN_L,r:{e:[lerp(150,230,k),lerp(440,330,k)],w:[lerp(130,260,k),lerp(600,180,k)],h:'fist'}}}),t);
 phoneAt(lerp(670,800,k),lerp(1500,1080,k),0.9,true);ctx.restore();}
function K19(t,lt){ctx.save();cam(1,540,960);carBg(t);dark(0.6);ctx.restore();ctx.save();const s=lerp(0.92,1,easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,920);ctx.scale(s,s);ctx.translate(-540,-920);
 bigPhone(()=>{ctx.fillStyle='#0E0E14';ctx.fillRect(276,360,528,1120);ctx.font='800 40px Montserrat';ctx.textAlign='center';ctx.fillStyle='#E8E4F0';ctx.fillText('Диктофон',540,470);
  const bl=(t*2)%1<0.5;circ(400,600,18);ctx.fillStyle=bl?'#F23B2E':'#5A1A1A';ctx.fill();ctx.font='900 44px Montserrat';ctx.textAlign='left';ctx.fillStyle='#F23B2E';ctx.fillText('ЗАПИСЬ',430,616);
  ctx.textAlign='center';ctx.font='800 92px Montserrat';ctx.fillStyle='#fff';const sec=12*60+47+Math.floor(lt);ctx.fillText(`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`,540,800);
  for(let i=0;i<40;i++){const h=20+Math.abs(Math.sin(t*9+i*0.7))*120*(0.4+rnd(i)*0.6);rr(300+i*12,980-h/2,7,h,3);ctx.fillStyle=i<28?'#F23B2E':'#5A5A66';ctx.fill();}
  ctx.font='700 32px Montserrat';ctx.fillStyle='#9A96A8';ctx.fillText('началась 01:12',540,1150);circ(540,1320,64);ctx.fillStyle='#F23B2E';ctx.fill();rr(510,1290,60,60,10);ctx.fillStyle='#fff';ctx.fill();});
 ctx.restore();}
function K20(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/2.2)),540,1000);carBg(t);hero(540,1900,1100,P_(LIZA,{look:[0,2],lid:0.25,brow:'angry',mouth:'smirk',mouthOpen:mo('liza',t),arms:{l:DOWN_L,r:{e:[230,330],w:[200,170],h:'fist'}}}),t);phoneAt(700,1010,0.9,true);ctx.restore();siren(t,clamp((lt-1.6)/0.4,0,1)*0.6);}
function K21(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/2.4)),540,1250);roadBlock(t,0.8,1);
 for(let i=0;i<3;i++){const x=[120,960,540][i],y=[1720,1700,1320][i],k=ease(clamp((lt-i*0.3)/0.6,0,1));ctx.save();ctx.globalAlpha=k;glow(x,y,260,'255,255,230',0.6);rr(x-80,y-120,160,50,12);ctx.fillStyle=((t*4+i)%2)<1?'#3A6AFF':'#FF3A3A';ctx.fill();ctx.restore();}
 hero(540,1880,560,P_(BORIS,{look:[(Math.sin(t*3))*14,0],brow:'up',mouth:'o',sweat:true,arms:{l:DOWN_L,r:{e:[160,340],w:[260,300],h:'fist'}}}),t);ctx.restore();}
function K22(t,lt){ctx.save();cam(lerp(2.3,2.45,ease(lt/2.5)),540,1000);roadNight(t,0);dark(0.3);
 hero(540,1900,1100,P_(KOVAL,{look:[0,2],lid:0.35,brow:'angry',mouth:'flat',mouthOpen:mo('koval',t),arms:{l:DOWN_L,r:{e:[230,290],w:[420,220],h:'point'}}}),t);ctx.restore();siren(t,0.85);}
function K23(t,lt){ctx.save();cam(lerp(2.3,2.42,ease(lt/2)),540,1000);roadBlock(t,0.6,0.9);const k=ease(clamp((lt-0.8)/0.8,0,1));
 hero(540,1900,1100,P_(BORIS,{shades:false,look:[0,6],lid:0.5,brow:'up',mouth:'flat',sweat:true,arms:{l:DOWN_L,r:{e:[lerp(200,140,k),lerp(330,430,k)],w:[lerp(290,160,k),lerp(250,590,k)],h:'palm'}}}),t);
 pistol(lerp(650,620,k),lerp(1130,1500,k),1.1,lerp(0.1,1.4,k));ctx.restore();}
function K24(t,lt){ctx.save();cam(1,540,960);mudGround(t);const f=clamp(lt/0.95,0,1);const y=lerp(300,1120,f*f);pistol(540,y,1.5,lerp(0.4,2.8,f));
 if(lt>0.95){const k=clamp((lt-0.95)/0.6,0,1);for(let i=0;i<14;i++){const a=i/14*Math.PI-Math.PI;const r=k*260;circ(540+Math.cos(a)*r,1140+Math.sin(a)*r*0.7+k*k*200,14*(1-k)+4);ctx.fillStyle='#4A3820';ctx.fill();}
  ctx.lineWidth=6;ctx.strokeStyle=`rgba(200,200,220,${1-k})`;ell(540,1140,120+k*300,40+k*100);ctx.stroke();}ctx.restore();}
function K25(t,lt){ctx.save();cam(lerp(1.25,1.4,ease(lt/3.3)),540,1160);const pk=ease(clamp((lt-2.0)/0.8,0,1));cemetery(t,true,pk);
 hero(860,1960,900,P_(GROM,{shades:false,look:[-12,6],lid:0.4,brow:'sad',mouth:'flat',arms:{l:{e:[-200,380],w:[-330+pk*40,300+pk*120],h:'palm'},r:{e:[-60,420],w:[-260+pk*60,380+pk*80],h:'palm'}}}),t);ctx.restore();
 ctx.fillStyle='rgba(255,210,170,0.08)';ctx.fillRect(0,0,W,H);}
function K26(t,lt){ctx.save();cam(lerp(1.55,1.7,ease(lt/3.6)),540,1250);cemetery(t,true,false);
 hero(680,1990,880,P_(MAX_P,{look:[-8,4],lid:0.5,brow:'sad',mouth:'smile',tilt:-0.06,arms:{l:{e:[-150,330],w:[-230,370],h:'palm'},r:DOWN_R}}),t);
 hero(400,1950,1000,P_(MAMA10,{look:[8,4],lid:0.55,brow:'sad',mouth:'smile',tilt:0.08,arms:{l:DOWN_L,r:{e:[190,300],w:[300,390],h:'palm'}}}),t);ctx.restore();glow(700,700,700,'255,220,170',0.18);}
function K27(t,lt){ctx.save();cam(lerp(1.02,1.12,ease(lt/5)),540,1060);cemetery(t,true,false);
 [[230,640,GROM,{shades:false,mouth:'smile',brow:'calm'}],[380,600,MAMA10,{mouth:'smile',brow:'calm'}],[600,560,MAX_P,{mouth:'smile',brow:'calm'}],[780,540,LIZA,{mouth:'smile',brow:'calm'}]].forEach(([x,h,o,e],i)=>hero(x,1960,h,P_(o,Object.assign({look:[0,2],lid:0.2,arms:{l:DOWN_L,r:DOWN_R}},e)),t));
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
