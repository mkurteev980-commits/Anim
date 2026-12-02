let LIPX=__LIPX__;
const MAX={top:'#E8A93A',topT:'hoodie',inner:'#2A2A30',bot:'#22262E',shoe:'#F2F0EA',sneaker:true,hair:'#B98A4E',hairS:'messy',skin:'#F0C8A6',iris:'#4A7A5A',lid:0.25,brow:'calm',mouth:'flat',ears:true,freckles:true,wf:0.95};
const DRV={top:'#2A3446',topT:'jacket',inner:'#9AB4C8',bot:'#2A2E38',shoe:'#141414',hair:'#2A2420',hairS:'short',skin:'#E8BC98',iris:'#4A5A4A',lid:0.45,brow:'calm',mouth:'smile',ears:true,mustache:true,wf:1.1};
const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
function WP(x,y,Hh,lx,ly){const k=Hh/1100;return [x+lx*k,y-1100*k+ly*k];}
__LINES__
__SUBS__
function rainFx(t,a=0.5,sp=1){ctx.save();ctx.strokeStyle=`rgba(210,225,245,${a})`;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<120;i++){const x=(rnd(i)*W*1.2+t*120*sp)%(W*1.2)-60,y=(rnd(i+300)*H+t*2200*sp)%H;ctx.moveTo(x,y);ctx.lineTo(x-14,y+60);}ctx.stroke();ctx.restore();}
function headphones(x,y,Hh){const k=Hh/1100;ctx.save();ctx.translate(x,y-1100*k);ctx.scale(k,k);ctx.lineWidth=16;ctx.strokeStyle='#141018';ctx.beginPath();ctx.arc(0,250,95,0.15*Math.PI,0.85*Math.PI);ctx.stroke();ctx.lineWidth=10;ctx.strokeStyle='#F4F2EE';ctx.stroke();[-1,1].forEach(s=>{rr(s*92-22,240,44,64,18);F('#F4F2EE',5);});ctx.restore();}
function maxH(x,y,Hh,o,t){hero(x,y,Hh,Object.assign({},MAX,o),t);headphones(x+(o.lean?o.lean*-300*Hh/1100:0),y,Hh);}
function phoneIn(x,y,s,fn){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-60,-110,120,220,18);F('#141418',5);ctx.save();rr(-50,-96,100,186,10);ctx.clip();fn&&fn();ctx.restore();ctx.restore();}
// ---------- ГОРОД НОЧЬЮ ----------
function bgCity(t){cached('city',()=>{const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#0B0F22');g.addColorStop(1,'#1E2440');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<9;i++){const bx=i*130-40,bw=120+rnd(i)*60,bh=500+rnd(i+9)*500;rr(bx,1300-bh,bw,bh,4);F(i%2?'#151A2E':'#1A1F36',4);for(let wy=1300-bh+40;wy<1260;wy+=70)for(let wx=bx+18;wx<bx+bw-30;wx+=42){if(rnd(wx*3+wy)>0.55){rr(wx,wy,24,34,3);ctx.fillStyle=rnd(wx+wy)>0.5?'#F2C86A':'#8AB4E8';ctx.fill();}}}
 ctx.fillStyle='#1A1C24';ctx.fillRect(0,1300,W,H-1300);ctx.fillStyle='#2A2C36';ctx.fillRect(0,1300,W,120);S([[0,1420],[W,1420]],8,'#141418');
 for(let x=40;x<W;x+=220)rr(x,1640,120,16,4),ctx.fillStyle='#D8D4C8',ctx.fill();
 // остановка
 rr(560,880,460,24,6);F('#3A4A5E',5);[580,1000].forEach(x=>{rr(x-8,900,16,420,4);F('#5A6474',4);});rr(600,920,380,300,8);ctx.fillStyle='rgba(150,200,240,0.18)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#141418';ctx.stroke();
 rr(640,950,160,200,6);F('#E8E4DA',4);ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('РЕКЛАМА',720,1000);ctx.fillStyle='#2A2A30';ctx.font='700 22px Montserrat';ctx.fillText('такси «ЛУНА»',720,1050);ctx.fillText('24/7',720,1085);
 rr(820,1200,160,26,6);F('#7A5A3A',4);
 // фонарь
 rr(150,560,18,760,4);F('#3A3E48',4);P([[120,560],[260,540],[270,570],[130,590]]);F('#3A3E48',4);ell(240,580,30,12);ctx.fillStyle='#FFE6A0';ctx.fill();
 // лужи
 [[200,1560,160,26],[700,1720,220,30]].forEach(([x,y,a,b])=>{ell(x,y,a,b);ctx.fillStyle='rgba(120,150,210,0.35)';ctx.fill();});});
 const lg=ctx.createRadialGradient(240,600,10,240,900,700);lg.addColorStop(0,'rgba(255,220,150,0.35)');lg.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);}
function taxi(x,y,s,wr,lights){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ell(0,0,440,30);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();
 P([[-430,-60],[-440,-150],[-400,-190],[-250,-205],[-150,-320],[150,-320],[260,-210],[400,-195],[440,-150],[430,-60]]);F('#8A8E96',6);
 P([[-130,-305],[-10,-305],[-10,-212],[-230,-212]]);F('#2A3448',5);P([[10,-305],[140,-305],[235,-212],[10,-212]]);F('#2A3448',5);
 rr(-70,-372,140,52,8);F('#F2C83A',4);for(let i=0;i<4;i++){rr(-62+i*32,-366,16,16,1);ctx.fillStyle='#141418';ctx.fill();}ctx.font='900 22px Montserrat';ctx.fillStyle='#141418';ctx.textAlign='center';ctx.fillText('ТАКСИ',0,-332);
 S([[-420,-150],[420,-150]],4,'rgba(255,255,255,0.25)');S([[0,-205],[0,-70]],4,'#3A3E46');rr(-90,-160,50,10,4);F('#D0D4DA',2);rr(60,-160,50,10,4);F('#D0D4DA',2);
 rr(-200,-120,400,30,4);F('#F2C83A',3);
 rr(400,-180,40,26,6);F(lights?'#FFF6C8':'#6A6A60',3);rr(-440,-175,30,24,6);F('#C62828',3);
 if(lights){const g=ctx.createLinearGradient(440,0,900,0);g.addColorStop(0,'rgba(255,246,200,0.55)');g.addColorStop(1,'rgba(255,246,200,0)');ctx.fillStyle=g;P([[440,-180],[1000,-320],[1000,40],[440,-150]]);ctx.fill();}
 [-270,280].forEach(wx=>{circ(wx,-50,74);F('#141414',6);circ(wx,-50,40);F('#9AA0A8',4);ctx.save();ctx.translate(wx,-50);ctx.rotate(wr);for(let i=0;i<5;i++){ctx.rotate(Math.PI*2/5);S([[0,0],[0,-36]],6,'#5A5E66');}ctx.restore();circ(wx,-50,10);F('#2A2A2A',2);});
 ctx.restore();}
// ---------- САЛОН ----------
function carInterior(t,turn){ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.beginPath();ctx.moveTo(60,240);ctx.lineTo(1020,240);ctx.lineTo(1080,900);ctx.lineTo(0,900);ctx.closePath();ctx.clip();
 const g=ctx.createLinearGradient(0,240,0,900);g.addColorStop(0,'#141A2E');g.addColorStop(1,'#2A3048');ctx.fillStyle=g;ctx.fillRect(0,240,W,660);
 const off=(turn||0)*400+t*30;for(let i=0;i<9;i++){const x=((rnd(i)*1400+off*(0.6+rnd(i+2)))%1400)-160,h=200+rnd(i+5)*300;rr(x,900-h,120,h,4);ctx.fillStyle='#0E1222';ctx.fill();for(let j=0;j<5;j++)if(rnd(i*7+j)>0.4){rr(x+20+(j%2)*50,900-h+30+j*50,26,30,3);ctx.fillStyle='#E8C06A';ctx.fill();}}
 for(let i=0;i<5;i++){const x=((i*260+t*400+(turn||0)*900)%1400)-160;S([[x,900],[x+30,560]],6,'rgba(255,220,150,0.35)');}
 for(let i=0;i<14;i++){circ(100+rnd(i)*880,300+rnd(i+20)*560,6+rnd(i+3)*12);ctx.fillStyle='rgba(220,235,255,0.3)';ctx.fill();}
 rainFx(t,0.25,0.6);ctx.restore();
 const wa=Math.sin(t*3)*0.9;[[260,900],[700,900]].forEach(([x,y])=>{ctx.save();ctx.translate(x,y);ctx.rotate(-1.2+wa);S([[0,0],[0,-460]],10,'#101014');ctx.restore();});
 rr(0,170,W,80,0);ctx.fillStyle='#1E2028';ctx.fill();
 // зеркало заднего вида
 rr(400,250,280,90,16);F('#2A2C34',5);rr(414,262,252,66,10);ctx.fillStyle='#3A4258';ctx.fill();
 ctx.save();ctx.translate(540,340);ctx.rotate(Math.sin(t*2)*0.15);S([[0,0],[0,60]],3,'#888');P([[0,60],[30,130],[-30,130]]);F('#3A9A4A',3);ctx.restore();}
function dash(t,radio,nav){P([[0,1200],[W,1200],[W,H],[0,H]]);ctx.fillStyle='#22242C';ctx.fill();S([[0,1200],[W,1200]],8);
 rr(420,1240,240,120,12);F('#141418',4);rr(432,1252,216,60,6);ctx.fillStyle=radio?'#2A6A4A':'#0A0C0E';ctx.fill();if(radio){ctx.font='800 30px Montserrat';ctx.fillStyle='#9AF2B8';ctx.textAlign='center';ctx.fillText('FM 103.7',540,1294);}
 for(let i=0;i<4;i++){circ(456+i*44,1336,12);F('#5A5E66',2);}
 rr(720,1250,260,50,12);F('#1A1C22',3);for(let x=740;x<960;x+=20)S([[x,1260],[x,1290]],3,'#0E0F14');}
function seatBack(x,y){rr(x-200,y,400,700,80);F('#2A2C34',6);rr(x-110,y-170,220,170,50);F('#2A2C34',6);}
function wheel(x,y,r,t,a){ctx.save();ctx.translate(x,y);ctx.rotate(a!==undefined?a:Math.sin(t*1.5)*0.08);circ(0,0,r);ctx.lineWidth=36;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=26;ctx.strokeStyle='#2A2A30';ctx.stroke();S([[-r,0],[r,0]],20,'#2A2A30');circ(0,0,50);F('#1A1A1E',5);ctx.restore();}
function cabin(t,o){// водитель слева, Макс сзади справа
 carInterior(t,o.turn);
 hero(800,1900,1050,Object.assign({},MAX,{look:o.mlook||[-10,2],lid:o.mlid!==undefined?o.mlid:0.25,brow:o.mbrow||'calm',mouth:o.mmouth||'flat',mouthOpen:lip('M',t),lean:o.mlean||0,tilt:o.mtilt||0,arms:{l:{e:[-130,440],w:[-60,600]},r:{e:[130,440],w:[60,600]}}}),t);
 headphones(800,1900,1050);
 seatBack(780,1520);
 hero(300,2050,1500,Object.assign({},DRV,{look:o.dlook||[4,2],lid:0.45,mouth:o.dmouth||'smile',brow:'calm',turn:0.4,mouthOpen:lip('D',t),arms:o.darms||{l:{e:[-170,430],w:[-120,620]},r:{e:[160,420],w:[150,600]}}}),t);
 wheel(290,1260,230,t,o.wheel);dash(t,o.radio);}
__SCENES__
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
