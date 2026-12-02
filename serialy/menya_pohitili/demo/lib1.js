const DANYA={top:'#3E5A3A',topT:'jacket',inner:'#2A2A30',bot:'#2E3446',shoe:'#E8E4DA',sneaker:true,cap:'back',capC:'#C9473E',hair:'#2A1E18',hairS:'short',skin:'#EEC6A4',iris:'#3A2A1A',lid:0.3,brow:'sad',mouth:'flat',ears:true,chain:true,wf:0.95};
const SLAVA={top:'#2A2A30',topT:'blazer',inner:'#F4F2EE',tie:'#8A1E2E',bot:'#2A2A30',shoe:'#141414',hair:'#B8B4B0',hairS:'short',skin:'#EEC6A4',iris:'#4A6A8A',lid:0.45,brow:'calm',mouth:'smirk',ears:true,wf:1.1};
const OLEG={top:'#3E5470',topT:'blazer',inner:'#E8E4DA',bot:'#2A2E38',shoe:'#1E1A18',hair:'#2A2420',hairS:'short',skin:'#E2B48E',iris:'#3A4A5A',lid:0.4,brow:'sad',mouth:'sad',ears:true,wf:1.1};
const ANCH={top:'#7A1E2E',topT:'blazer',inner:'#F4F2EE',bot:'#2A2A30',botT:'skirt',tights:'#3A3036',shoe:'#141414',hair:'#2A1E18',hairS:'long',skin:'#F0C9A8',iris:'#4A3A2A',lid:0.3,brow:'calm',mouth:'flat',lashes:true,lips:'#B0303A',earrings:true,wf:0.95};
const GH='#100E14';
const GHOST={top:GH,topD:GH,topT:'hoodie',bot:GH,shoe:GH,hair:GH,hairS:'long',skin:'#1C1820',iris:'#1C1820',lid:0.2,brow:'calm',mouth:'flat',lashes:true,wf:0.92};
const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
// локальные координаты героя -> мир
function WP(x,y,Hh,lx,ly){const k=Hh/1100;return [x+lx*k,y-1100*k+ly*k];}

// ---------- ПОДВАЛ ----------
function bgBase(){cached('base',()=>{
 ctx.fillStyle='#4E5056';ctx.fillRect(0,0,W,H);
 for(let y=0,r=0;y<1500;y+=90,r++)for(let x=-(r%2)*90;x<W;x+=180){rr(x+4,y+4,172,82,6);const v=rnd(x*7+y*3);ctx.fillStyle=`rgb(${96+v*22|0},${98+v*22|0},${104+v*20|0})`;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(30,30,36,0.6)';ctx.stroke();}
 for(let i=0;i<7;i++){const x=rnd(i+3)*W;const g=ctx.createLinearGradient(0,220,0,1100);g.addColorStop(0,'rgba(40,52,40,0.4)');g.addColorStop(1,'rgba(40,52,40,0)');ctx.fillStyle=g;ctx.fillRect(x,220,30+rnd(i)*50,500+rnd(i+9)*400);}
 S([[0,120],[W,120]],40,OL);S([[0,120],[W,120]],30,'#7A5A44');S([[0,200],[W,200]],28,OL);S([[0,200],[W,200]],18,'#8A8E96');
 for(let x=90;x<W;x+=240){rr(x,96,26,48,4);F('#5A4234',3);}
 S([[990,120],[990,1500]],32,OL);S([[990,120],[990,1500]],22,'#7A5A44');circ(990,640,36);F('#C62828',4);S([[966,640],[1014,640]],8,'#8A1E1E');
 // полки с банками
 for(const y of [560,780]){ctx.fillStyle='#6A4A32';ctx.fillRect(40,y,440,18);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.strokeRect(40,y,440,18);S([[70,y+18],[90,y+60]],6,'#4A3222');S([[450,y+18],[430,y+60]],6,'#4A3222');}
 for(let i=0;i<6;i++){const x=60+i*68;rr(x,480,52,80,10);F(['#C98A3A','#9ACD6A','#D9544A','#E8C05A','#8A5AA8','#C98A3A'][i],3.5);rr(x+4,468,44,18,4);F('#B8B4AA',3);ctx.fillStyle='rgba(255,255,255,0.3)';ctx.fillRect(x+8,494,8,50);}
 for(let i=0;i<4;i++){rr(60+i*104,690,90,90,6);F(['#B08A5E','#A07A50','#C49A6A','#B08A5E'][i],3.5);S([[60+i*104,730],[150+i*104,730]],3,'rgba(0,0,0,0.3)');}
 // вентиляция
 rr(600,300,210,130,8);F('#3A3C42',5);for(let x=622;x<800;x+=26)S([[x,312],[x,418]],7,'#18181C');
 // зарубки на стене
 ctx.save();ctx.translate(640,1180);ctx.rotate(-0.05);for(let i=0;i<3;i++)S([[i*26,0],[i*26+6,90]],7,'rgba(230,226,215,0.75)');ctx.restore();
 // паутина
 [[0,0,1],[W,0,-1]].forEach(([x,y,s])=>{for(let r=60;r<260;r+=50){ctx.beginPath();ctx.arc(x,y,r,s>0?0:Math.PI/2,s>0?Math.PI/2:Math.PI);ctx.lineWidth=2;ctx.strokeStyle='rgba(230,230,230,0.35)';ctx.stroke();}for(let a=0;a<5;a++){const an=(s>0?0:Math.PI/2)+a*Math.PI/8;S([[x,y],[x+Math.cos(an)*280,y+Math.sin(an)*280]],2,'rgba(230,230,230,0.35)');}});
 // пол
 ctx.fillStyle='#3A3C42';ctx.fillRect(0,1500,W,H-1500);for(let i=0;i<40;i++){ell(rnd(i+70)*W,1530+rnd(i+90)*380,20+rnd(i)*40,6,0);ctx.fillStyle='rgba(0,0,0,0.22)';ctx.fill();}
 S([[0,1500],[W,1500]],6,OL);
 // коробки, ведро, матрас
 rr(30,1360,230,180,6);F('#B08A5E',4);S([[30,1420],[260,1420]],4,'rgba(0,0,0,0.25)');rr(60,1240,170,125,6);F('#C49A6A',4);ctx.font='800 26px Montserrat, Inter, sans-serif';ctx.fillStyle='rgba(40,30,20,0.7)';ctx.textAlign='center';ctx.fillText('НЕ КАНТОВАТЬ',145,1310);
 P([[860,1560],[970,1560],[955,1700],[875,1700]]);F('#6A7A8A',4);ell(915,1560,55,14);F('#4A5A6A',4);S([[862,1560],[915,1500,968,1560]],4,'#2A2A2A');
 rr(300,1580,560,110,26);F('#C9B89A',5);for(let x=330;x<840;x+=60){circ(x,1632,5);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();}ell(540,1640,90,26);ctx.fillStyle='rgba(120,90,60,0.25)';ctx.fill();
 rr(320,1540,180,60,24);F('#E8E0D0',4);
});}
function bulb(t,x,len,amp=0.08){const sw=Math.sin(t*1.3)*amp;const bx=x+Math.sin(sw)*(len+52),by=Math.cos(sw)*(len+52);S([[x,0],[x+Math.sin(sw)*len,Math.cos(sw)*len]],4,'#1A1A1A');
 ctx.save();ctx.translate(x+Math.sin(sw)*len,Math.cos(sw)*len);ctx.rotate(-sw);rr(-16,0,32,30,4);F('#3A3A3A',3);ctx.restore();
 const fl=0.85+0.15*Math.sin(t*37)*Math.sin(t*13);circ(bx,by,28);ctx.fillStyle=`rgba(255,241,184,${fl})`;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();return [bx,by,fl];}
function darkness(bx,by,fl,a=0.72,r=900){const g=ctx.createRadialGradient(bx,by,40,bx,by,r);g.addColorStop(0,`rgba(255,220,150,${0.22*fl})`);g.addColorStop(0.35,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(4,4,12,${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
// Даня сидит, обняв колени
function sitDanya(x,y,Hh,o,t){const k=Hh/1100,yy=y+0.44*Hh;ctx.save();ctx.beginPath();ctx.rect(0,0,W,y-6);ctx.clip();
 hero(x,yy,Hh,Object.assign({},DANYA,o,{arms:{l:{e:[-150,440],w:[-60,420]},r:{e:[150,440],w:[60,420]}}}),t);ctx.restore();
 [-1,1].forEach(s=>{const kx=x+s*55*k,ky=y-0.33*Hh;P([[kx-48*k,y],[kx-56*k,ky+40*k],[kx,ky-30*k,kx+56*k,ky+40*k],[kx+48*k,y]]);F(DANYA.bot,4);
  rr(kx-50*k,y-50*k,100*k,56*k,20*k);F(DANYA.shoe,4);});
 const [fx,fy]=WP(x,yy,Hh,-58,428),[gx,gy]=WP(x,yy,Hh,58,428);fist(fx,fy,Math.PI*0.2,-1,DANYA.skin);fist(gx,gy,Math.PI*0.8,1,DANYA.skin);}

// ---------- ШКОЛА ПОД ДОЖДЁМ ----------
function bgSchool(){cached('school',()=>{
 const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#5A6478');g.addColorStop(1,'#8A94A6');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<6;i++){ell(rnd(i)*W,120+rnd(i+5)*200,220,60);ctx.fillStyle='rgba(70,78,94,0.6)';ctx.fill();}
 // здание
 ctx.fillStyle='#B8664E';ctx.fillRect(-20,330,W+40,900);ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.strokeRect(-20,330,W+40,900);
 for(let y=340;y<1230;y+=28)for(let x=((y/28)%2)*30;x<W;x+=60){ctx.strokeStyle='rgba(80,30,20,0.25)';ctx.lineWidth=2;ctx.strokeRect(x,y,60,28);}
 rr(-20,300,W+40,40,4);F('#E8E0D0',5);
 for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=40+c*175,y=400+r*230;if(r===2&&c>=2&&c<=3)continue;rr(x,y,120,160,6);const lit=rnd(r*9+c)>0.55;ctx.fillStyle=lit?'#F2D58A':'#3A4A62';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#F2EEE6';ctx.stroke();S([[x+60,y],[x+60,y+160]],5,'#F2EEE6');S([[x,y+70],[x+120,y+70]],5,'#F2EEE6');}
 // вход и вывеска
 rr(380,820,320,410,8);F('#5A3A2A',6);rr(400,860,130,370,4);F('#7A5A44',4);rr(550,860,130,370,4);F('#7A5A44',4);rr(330,770,420,60,8);F('#2B3F86',5);ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ШКОЛА № 17',540,814);
 rr(340,800,400,10,3);F('#E8E0D0',3);S([[700,330],[700,180]],6);P([[700,180],[800,200],[700,230]]);F('#C62828',3);
 // деревья
 [[90,1000],[1000,980]].forEach(([x,y])=>{rr(x-18,y,36,260,8);F('#5A3A2A',4);for(let i=0;i<5;i++){circ(x+(rnd(i+x)-0.5)*170,y-40-rnd(i+y)*140,90);F('#3E6A4A',5);}});
 // забор и ворота
 ctx.fillStyle='#8A94A6';ctx.fillRect(0,1230,W,40);
 for(let x=0;x<W;x+=46){if(x>420&&x<660)continue;S([[x,1180],[x,1400]],10,OL);S([[x,1180],[x,1400]],6,'#2E7A5A');}S([[0,1200],[420,1200]],10,OL);S([[660,1200],[W,1200]],10,OL);S([[0,1200],[420,1200]],6,'#2E7A5A');S([[660,1200],[W,1200]],6,'#2E7A5A');
 rr(410,1120,24,290,6);F('#2E7A5A',4);rr(650,1120,24,290,6);F('#2E7A5A',4);
 // фонари
 [180,900].forEach(x=>{S([[x,1060],[x,1460]],10,OL);S([[x,1060],[x,1460]],6,'#3A3A44');rr(x-26,1020,52,48,8);F('#F2D58A',4);});
 // асфальт и лужи
 ctx.fillStyle='#4A4E58';ctx.fillRect(0,1400,W,H-1400);S([[0,1400],[W,1400]],6);ctx.fillStyle='#6A6E78';ctx.fillRect(0,1400,W,60);
 for(let i=0;i<9;i++){ell(rnd(i+31)*W,1520+rnd(i+41)*380,60+rnd(i)*90,14+rnd(i+2)*10);ctx.fillStyle='rgba(150,170,200,0.35)';ctx.fill();}
 for(let x=60;x<W;x+=200){ctx.fillStyle='#E8E0D0';ctx.fillRect(x,1760,110,14);}
});}
function rainFx(t,a=0.5,sp=1){ctx.save();ctx.strokeStyle=`rgba(210,225,245,${a})`;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<120;i++){const x=(rnd(i)*W*1.2+t*120*sp)%(W*1.2)-60,y=(rnd(i+300)*H+t*2200*sp)%H;ctx.moveTo(x,y);ctx.lineTo(x-14,y+60);}ctx.stroke();ctx.restore();
 for(let i=0;i<10;i++){const ph=(t*1.6+rnd(i+7))%1,x=rnd(i+50)*W,y=1450+rnd(i+60)*450;ell(x,y,8+ph*50,3+ph*12);ctx.lineWidth=2;ctx.strokeStyle=`rgba(220,230,250,${0.6*(1-ph)})`;ctx.stroke();}}
function car(x,y,s,wr){ // чёрный седан, вид сбоку; x — центр, y — земля
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ell(0,0,440,30);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();
 P([[-430,-60],[-440,-150],[-400,-190],[-250,-205],[-150,-320],[150,-320],[260,-210],[400,-195],[440,-150],[430,-60]]);F('#1E2028',6);
 P([[-130,-305],[-10,-305],[-10,-212],[-230,-212]]);F('#3A4A62',5);P([[10,-305],[140,-305],[235,-212],[10,-212]]);F('#3A4A62',5);
 ctx.fillStyle='rgba(255,255,255,0.18)';P([[-110,-300],[-60,-300],[-150,-216],[-200,-216]]);ctx.fill();
 S([[-420,-150],[420,-150]],4,'rgba(255,255,255,0.25)');S([[0,-205],[0,-70]],4,'#0E0E12');rr(-90,-160,50,10,4);F('#9AA0A8',2);rr(60,-160,50,10,4);F('#9AA0A8',2);
 rr(400,-180,40,26,6);F('#F2E6A8',3);rr(-440,-175,30,24,6);F('#C62828',3);
 [-270,280].forEach(wx=>{circ(wx,-50,74);F('#141414',6);circ(wx,-50,40);F('#9AA0A8',4);ctx.save();ctx.translate(wx,-50);ctx.rotate(wr);for(let i=0;i<5;i++){ctx.rotate(Math.PI*2/5);S([[0,0],[0,-36]],6,'#5A5E66');}ctx.restore();circ(wx,-50,10);F('#2A2A2A',2);});
 ctx.restore();}

// ---------- САЛОН ----------
function carInterior(t){ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);
 // лобовое стекло
 P([[60,240],[1020,240],[1080,900],[0,900]]);const g=ctx.createLinearGradient(0,240,0,900);g.addColorStop(0,'#3A4A66');g.addColorStop(1,'#6A7A96');ctx.fillStyle=g;ctx.fill();
 for(let i=0;i<14;i++){circ(100+rnd(i)*880,300+rnd(i+20)*560,6+rnd(i+3)*12);ctx.fillStyle='rgba(220,235,255,0.35)';ctx.fill();}
 for(let i=0;i<8;i++){const x=rnd(i+4)*W;S([[x,900],[x+20,700]],3,'rgba(255,220,150,0.5)');}
 ctx.save();ctx.beginPath();ctx.moveTo(60,240);ctx.lineTo(1020,240);ctx.lineTo(1080,900);ctx.lineTo(0,900);ctx.clip();rainFx(t,0.3,0.6);ctx.restore();
 const wa=Math.sin(t*3)*0.9;[[260,900],[700,900]].forEach(([x,y])=>{ctx.save();ctx.translate(x,y);ctx.rotate(-1.2+wa);S([[0,0],[0,-460]],10,'#101014');ctx.restore();});
 rr(0,170,W,80,0);ctx.fillStyle='#1E2028';ctx.fill();rr(470,250,140,46,8);F('#2A2C34',3);
 ctx.save();ctx.translate(540,260);ctx.rotate(Math.sin(t*2)*0.15);S([[0,0],[0,70]],3,'#888');P([[-18,70],[18,70],[0,110]]);F('#F2C14E',2.5);ctx.restore();}
function dash(){P([[0,1200],[W,1200],[W,H],[0,H]]);ctx.fillStyle='#22242C';ctx.fill();S([[0,1200],[W,1200]],8);rr(80,1230,300,70,16);F('#1A1C22',4);
 for(let i=0;i<3;i++){circ(150+i*90,1265,26);F('#0E0F14',3);S([[150+i*90,1265],[150+i*90+14,1250]],3,'#F23B2E');}
 rr(470,1240,150,180,12);F('#141418',4);rr(484,1254,122,90,8);ctx.fillStyle='#3A8AD0';ctx.fill();ctx.font='700 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('04:01',545,1310);
 for(let i=0;i<3;i++){circ(500+i*45,1380,12);F('#5A5E66',2);}
 rr(720,1250,260,50,12);F('#1A1C22',3);for(let x=740;x<960;x+=20)S([[x,1260],[x,1290]],3,'#0E0F14');}
function wheel(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.5)*0.08);circ(0,0,r);ctx.lineWidth=36;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=26;ctx.strokeStyle='#2A2A30';ctx.stroke();S([[-r,0],[r,0]],20,'#2A2A30');circ(0,0,50);F('#1A1A1E',5);ctx.restore();}
function bottle(x,y,ang,s=1){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);rr(-26,-130,52,150,14);ctx.fillStyle='rgba(170,215,240,0.85)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();rr(-14,-160,28,34,6);F('#2E8AD0',3);rr(-26,-80,52,40,4);F('#2E8AD0',3);ctx.font='800 18px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('AQUA',0,-54);ctx.restore();}

// ---------- ДВЕРЬ ----------
function door(t,open,strip){ctx.fillStyle='#4E5056';ctx.fillRect(0,0,W,H);
 for(let y=0,r=0;y<1600;y+=90,r++)for(let x=-(r%2)*90;x<W;x+=180){rr(x+4,y+4,172,82,6);const v=rnd(x*5+y);ctx.fillStyle=`rgb(${88+v*20|0},${90+v*20|0},${96+v*20|0})`;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(30,30,36,0.6)';ctx.stroke();}
 S([[0,130],[W,130]],34,OL);S([[0,130],[W,130]],26,'#7A5A44');
 ctx.fillStyle='#34363C';ctx.fillRect(0,1600,W,H-1600);S([[0,1600],[W,1600]],6);
 // проём
 rr(250,300,560,1300,6);F('#0A0A0E',8);
 if(open>0){const g=ctx.createLinearGradient(250,0,810,0);g.addColorStop(0,'rgba(255,214,150,1)');g.addColorStop(1,'rgba(255,180,110,0.9)');ctx.fillStyle=g;ctx.fillRect(254,304,552*open,1292);
  P([[254+552*open,1596],[254,1596],[100,H],[254+552*open+300*open,H]]);ctx.fillStyle='rgba(255,210,140,0.35)';ctx.fill();}
 // полотно (поворачивается)
 const dw=552*(1-open*0.82);ctx.save();ctx.translate(806,300);rr(-dw,4,dw,1292,4);F('#5E6A72',6);
 if(dw>200){rr(-dw+40,60,dw-80,520,6);F('#56626A',4);rr(-dw+40,660,dw-80,560,6);F('#56626A',4);
  rr(-dw/2-110,1060,220,70,6);F('#2A2E34',5);rr(-dw/2-96,1072,192,46,4);ctx.fillStyle='#14161A';ctx.fill();
  for(let i=0;i<9;i++){circ(-dw+20,40+i*150,7);F('#8A949C',2);circ(-20,40+i*150,7);F('#8A949C',2);}
  rr(-dw+30,640,60,30,6);F('#9AA0A8',3);rr(-dw+60,600,40,110,8);F('#7A828A',4);}
 ctx.restore();
 if(strip>0){ctx.fillStyle=`rgba(255,214,150,${strip})`;ctx.fillRect(254,1588,552,10);const g=ctx.createLinearGradient(0,1600,0,1800);g.addColorStop(0,`rgba(255,214,150,${0.45*strip})`);g.addColorStop(1,'rgba(255,214,150,0)');P([[254,1598],[806,1598],[900,1800],[160,1800]]);ctx.fillStyle=g;ctx.fill();}
 rr(820,700,40,90,6);F('#7A828A',4);circ(840,720,10);ctx.fillStyle='#1A1A1A';ctx.fill();}
function tray(x,y){rr(x-130,y-16,260,34,8);F('#8A949C',4);ell(x-60,y-30,52,22);F('#E8E0D0',4);ell(x-60,y-36,38,12);ctx.fillStyle='#C98A3A';ctx.fill();rr(x+10,y-70,40,56,6);F('#E8E0D0',3.5);P([[x+60,y-20],[x+120,y-40],[x+124,y-16]]);F('#D9A85A',3.5);}

// ---------- ТЕЛЕВИЗОР ----------
function tvFrame(inner,t){ctx.fillStyle='#2A2026';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=90){ctx.fillStyle=(x/90)%2?'#33282E':'#2E2429';ctx.fillRect(x,0,90,1580);}
 rr(70,40,180,230,6);F('#5A3A2A',5);rr(86,56,148,198,4);ctx.fillStyle='#8AB0D0';ctx.fill();circ(160,140,36);ctx.fillStyle='#F1CDAE';ctx.fill();
 rr(830,60,180,140,6);F('#5A3A2A',5);rr(846,76,148,108,4);ctx.fillStyle='#9ACD6A';ctx.fill();
 rr(40,300,1000,1180,40);F('#1A1A1E',8);rr(70,330,940,1040,18);ctx.fillStyle='#000';ctx.fill();
 ctx.save();rr(80,340,920,1020,14);ctx.clip();ctx.translate(80,340);inner();ctx.restore();
 ctx.save();rr(80,340,920,1020,14);ctx.clip();for(let y=340;y<1360;y+=6){ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(80,y,920,2);}const gl=ctx.createLinearGradient(80,340,700,900);gl.addColorStop(0,'rgba(255,255,255,0.10)');gl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gl;ctx.fillRect(80,340,920,1020);ctx.restore();
 circ(940,1420,14);ctx.fillStyle='#F23B2E';ctx.fill();ctx.font='800 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#8A8A92';ctx.textAlign='left';ctx.fillText('ЭЛЕКТРОН',100,1430);
 // тумба
 ctx.fillStyle='#5A3A2A';ctx.fillRect(0,1480,W,H-1480);S([[0,1480],[W,1480]],6);rr(60,1540,440,300,8);F('#6A4A34',5);rr(580,1540,440,300,8);F('#6A4A34',5);circ(470,1690,10);F('#C9A24A',3);circ(610,1690,10);F('#C9A24A',3);
 const bl=0.5+0.5*Math.sin(t*20);const g=ctx.createRadialGradient(540,850,100,540,850,1000);g.addColorStop(0,`rgba(120,160,255,${0.08+0.05*bl})`);g.addColorStop(1,'rgba(120,160,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function chyron(t,top,txt,col){ctx.fillStyle=col;ctx.fillRect(0,820,250,80);ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(top,125,875);
 ctx.fillStyle='#F4F2EE';ctx.fillRect(250,820,670,80);ctx.font='800 36px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText(txt,272,874);
 ctx.fillStyle='#141418';ctx.fillRect(0,900,920,120);ctx.font='700 32px Montserrat, Inter, sans-serif';ctx.fillStyle='#F2D58A';const s='ПОИСКИ ДАНИИЛА ПРОДОЛЖАЮТСЯ · ВОЛОНТЁРЫ ПРОЧЁСЫВАЮТ ЛЕС · ЗВОНИТЕ 112 · ';ctx.fillText(s+s,920-((t*160)%1700),970);
 ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='right';ctx.fillText('ПРЯМОЙ ЭФИР',900,60);circ(660,50,10);ctx.fillStyle=Math.sin(t*6)>0?'#F23B2E':'#7A1E1E';ctx.fill();}

