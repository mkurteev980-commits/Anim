// ---------- библиотека из серии 6 ----------
function mo(who,t){const LK={grom:'G',liza:'L',boris:'B',koval:'K'};if(LK[who])return lip(LK[who],t);for(const [a,b] of (TALK7[who]||[]))if(t>a&&t<b)return 0.25+0.55*Math.abs(Math.sin(t*13+(who.length)));return 0;}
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
