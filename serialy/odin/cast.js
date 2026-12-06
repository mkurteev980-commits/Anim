// «Один дома» — каст (стиль hero.js + детали через onHead/onBody, как в «40 дней снега»)
vig=function(){};grain=function(){};
const BOY={top:'#3A6AA8',topT:'jacket',inner:'#E8E2D2',bot:'#5A4A7A',shoe:'#C8C2B8',hair:'#3A2A1E',hairS:'curly',skin:'#F0C8A4',iris:'#5A8AC8',lid:0.15,brow:'up',mouth:'flat',ears:true,freckles:true,wf:0.88};
const GAZ={top:'#2A3440',topT:'jacket',inner:'#1A1A1E',bot:'#22262C',shoe:'#121214',hair:'#2A2420',hairS:'short',cap:true,capC:'#2A3440',skin:'#D2A27E',iris:'#3A3A3A',lid:0.5,brow:'angry',mouth:'smirk',ears:true,wf:1.3};
const DED={top:'#6A5A3A',topT:'jacket',inner:'#C8C0A8',bot:'#3A3A40',shoe:'#2A2018',hair:'#D8D8DC',hairS:'short',glasses:true,mustache:true,skin:'#E2B898',iris:'#5A6A7A',lid:0.35,brow:'calm',mouth:'flat',ears:true,wf:1.1};
function heroT(x,fy,Hh,o,t,head){const id=(o.top||'')+(o.hairS||'')+(o.skin||'');const m=(typeof SPR!=='undefined')?SPR[id]:null;let sq=0;if(m){const dt=t-m.start;if(dt>=0&&dt<0.9)sq=Math.sin(dt*16)*Math.exp(-dt*5.5)*0.035;}
 ctx.translate(x,fy);ctx.scale(1-sq*0.6,1+sq);const k=Hh/1100;ctx.scale(k,k);if(o.lean)ctx.rotate(o.lean);const WK=o.walk;const bob=WK!==undefined?-Math.abs(Math.sin(WK))*10*(o.stride||1):Math.sin((t||0)*2.2+(o.seed||0))*2;ctx.translate(0,-1100+bob);
 if(head){const hs=o.headS||1;ctx.translate(0,170);ctx.scale(hs,hs);if(o.tilt)ctx.rotate(o.tilt);ctx.translate(0,-170);}}
function onBody(x,fy,Hh,o,t,fn){ctx.save();heroT(x,fy,Hh,o,t,false);fn();ctx.restore();}
function onHead(x,fy,Hh,o,t,fn){ctx.save();heroT(x,fy,Hh,o,t,true);fn();ctx.restore();}
// пижама: полоски на куртке-рубашке, клетка на штанах
function pjStripes(){const w=BOY.wf;ctx.save();ctx.globalAlpha=0.3;for(let k=-72;k<=72;k+=24)S([[k*w,290],[k*w*1.04,560]],8,'#F2EEE6');ctx.restore();[320,400,480].forEach(y=>{circ(8,y,7);ctx.fillStyle='#F2EEE6';ctx.fill();});}
function gazPatch(){rr(20,300,90,34,6);ctx.fillStyle='#E8E8EC';ctx.fill();ctx.font='900 20px Montserrat';ctx.textAlign='center';ctx.fillStyle='#C8302A';ctx.fillText('ГОРГАЗ',65,324);[-1,1].forEach(s=>{rr(s>0?20:-100,430,80,16,4);ctx.fillStyle='#E8C030';ctx.fill();});}
function vestDed(){const w=DED.wf;[-1,1].forEach(s=>{P([[s*30,270],[s*80*w,280],[s*84*w,560],[s*24,560]]);ctx.fillStyle='#4A3A28';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#1A120C';ctx.stroke();});for(let y=300;y<540;y+=60){circ(-60,y,6);ctx.fillStyle='#C8A040';ctx.fill();}}
function flashlight(x,y,r,on){ctx.save();ctx.translate(x,y);ctx.rotate(r);rr(-16,-60,32,110,8);ctx.fillStyle='#2A2A30';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#0A0A0C';ctx.stroke();rr(-24,-86,48,32,8);ctx.fillStyle='#4A4A52';ctx.fill();ctx.stroke();if(on){circ(0,-86,16);ctx.fillStyle='#FFF6D0';ctx.fill();}ctx.restore();}
function beam(x,y,ang,len,w,a){ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,10,x,y,len);g.addColorStop(0,`rgba(255,240,190,${a})`);g.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,len,ang-w,ang+w);ctx.closePath();ctx.fill();ctx.restore();}
function glove(x,y,s,r){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);ctx.scale(s,s);rr(-60,0,120,240,40);ctx.fillStyle='#141416';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#050506';ctx.stroke();
 [[-48,-90],[-16,-110],[16,-108],[46,-86]].forEach(([fx,fy])=>{rr(fx-15,fy,30,110,15);ctx.fillStyle='#18181A';ctx.fill();ctx.stroke();S([[fx-8,fy+20],[fx+8,fy+20]],3,'rgba(255,255,255,0.12)');});ell(-70,40,22,50);ctx.fillStyle='#18181A';ctx.fill();ctx.stroke();S([[-40,60],[40,60]],4,'rgba(255,255,255,0.1)');ctx.restore();}
function drawBoy(x,fy,Hh,o,t){o=o||{};const p=P_(BOY,o);hero(x,fy,Hh,p,t);onBody(x,fy,Hh,p,t,pjStripes);}
function drawGaz(x,fy,Hh,o,t){o=o||{};const p=P_(GAZ,o);hero(x,fy,Hh,p,t);onBody(x,fy,Hh,p,t,()=>{gazPatch();if(!o.arms&&!o.pose){glove(-96,598,0.48,0.05);glove(96,598,0.48,-0.05);}});}
function drawDed(x,fy,Hh,o,t){o=o||{};const p=P_(DED,o);hero(x,fy,Hh,p,t);onBody(x,fy,Hh,p,t,vestDed);}
// ===== прихожая ночью
function wallpaperN(){ctx.fillStyle='#3A3A5A';ctx.fillRect(0,0,W,H);for(let y=0;y<1300;y+=110)for(let x=((y/110)%2)*55;x<W;x+=110){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(200,120,140,0.22)';for(let k=0;k<5;k++){ctx.rotate(Math.PI*2/5);ell(0,-14,8,14);ctx.fill();}circ(0,0,5);ctx.fillStyle='rgba(240,200,120,0.3)';ctx.fill();ctx.restore();}}
function hallway(t,o){o=o||{};wallpaperN();
 ctx.fillStyle='#4A3022';ctx.fillRect(0,1300,W,H-1300);for(let k=0;k<10;k++){const y=1310+k*k*6.5;S([[0,y],[W,y]],3,'rgba(0,0,0,0.35)');}rr(0,1280,W,26,0);ctx.fillStyle='#2A1A12';ctx.fill();
 // дверь: металл с дерматином, глазок, два замка, цепочка
 const sh=o.shake||0;ctx.save();ctx.translate(sh,0);rr(300,220,480,1090,10);ctx.fillStyle='#2A1E18';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle='#120C0A';ctx.stroke();
 rr(330,250,420,1030,8);ctx.fillStyle='#5A2A2E';ctx.fill();for(let r=0;r<8;r++)for(let c=0;c<4;c++){const x=370+c*110+(r%2)*55,y=300+r*125;if(x>720)continue;S([[x,y],[x+55,y+62]],3,'rgba(0,0,0,0.35)');S([[x+55,y+62],[x,y+125]],3,'rgba(0,0,0,0.35)');circ(x,y,6);ctx.fillStyle='#C8A040';ctx.fill();}
 circ(540,520,18);ctx.fillStyle='#B8B8C0';ctx.fill();circ(540,520,8);ctx.fillStyle='#050507';ctx.fill();
 rr(680,760,40,80,6);ctx.fillStyle='#C8B060';ctx.fill();rr(650,800,90,20,8);ctx.fillStyle='#D8C070';ctx.fill();rr(690,640,30,40,6);ctx.fillStyle='#B8B8C0';ctx.fill();rr(690,900,30,40,6);ctx.fill();
 if(o.chain){for(let k=0;k<7;k++){ell(700-k*22,700+k*6,12,8);ctx.lineWidth=5;ctx.strokeStyle='#C8C8D0';ctx.stroke();}}else{for(let k=0;k<6;k++){ell(718,700+k*20,8,12);ctx.lineWidth=5;ctx.strokeStyle='#A8A8B0';ctx.stroke();}}
 ctx.restore();
 // свет из-под двери
 if(o.under!==false){ctx.fillStyle='rgba(255,230,160,0.7)';ctx.fillRect(330,1300,420,10);}
 // вешалка с куртками, обувница, зеркало, часы 00:19, выключатель
 S([[40,420],[260,420]],12,'#5A3A22');[[80,'#8A3A2A'],[150,'#2E5A7A'],[220,'#5A6A3A']].forEach(([x,c])=>{circ(x,420,9);ctx.fillStyle='#C8A040';ctx.fill();P([[x-42,430],[x+42,430],[x+56,800],[x-56,800]]);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#0E0A0A';ctx.stroke();});
 rr(30,1180,260,120,8);ctx.fillStyle='#6A4A32';ctx.fill();ctx.stroke();[[60,'#C83A2A'],[140,'#E8E2D6'],[210,'#2A2A30']].forEach(([x,c])=>{rr(x,1140,60,40,14);ctx.fillStyle=c;ctx.fill();ctx.stroke();});
 rr(840,360,190,300,90);ctx.fillStyle='#8A6A3A';ctx.fill();rr(856,376,158,268,80);ctx.fillStyle='#4A5A7A';ctx.fill();S([[880,420],[930,380]],6,'rgba(255,255,255,0.3)');
 rr(860,760,170,80,10);ctx.fillStyle='#141418';ctx.fill();ctx.font='700 52px Montserrat';ctx.textAlign='center';ctx.fillStyle='#E83A2A';ctx.fillText(o.clock||'00:19',945,818);
 rr(820,920,50,70,6);ctx.fillStyle='#E8E2D2';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#3A3A40';ctx.stroke();
 // дальнее окно со снегом слева в проёме
 ctx.fillStyle=`rgba(4,6,18,${o.dim===undefined?0.35:o.dim})`;ctx.fillRect(0,0,W,H);}
function lineup(t){hallway(t,{dim:0.15});
 drawDed(200,1760,1000,{look:[4,0]},t);drawBoy(540,1800,900,{look:[0,0]},t);flashlight(612,1385,-0.25,true);beam(590,1300,-1.85,800,0.2,0.35);drawGaz(880,1780,1100,{look:[-4,0]},t);
 [[200,'ДЕД','позовём на помощь?'],[540,'ТЫ · 12 ЛЕТ','один дома, фонарик'],[880,'«ГАЗОВЩИК»','чёрные перчатки']].forEach(([x,n,d])=>{ctx.fillStyle='rgba(20,16,18,0.9)';rr(x-165,1800,330,96,14);ctx.fill();ctx.font='900 32px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,x,1842);ctx.font='700 21px Montserrat';ctx.fillStyle='#9AD4FF';ctx.fillText(d,x,1876);});
 ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.lineWidth=12;ctx.strokeStyle='#0A0A0E';ctx.strokeText('ОДИН ДОМА',540,120);ctx.fillStyle='#fff';ctx.fillText('ОДИН ДОМА',540,120);}
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);lineup(t);};
