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
