function mix2(a,b,k){return {e:[lerp(a.e[0],b.e[0],k),lerp(a.e[1],b.e[1],k)],w:[lerp(a.w[0],b.w[0],k),lerp(a.w[1],b.w[1],k)],h:k>0.5?b.h:a.h};}
function mug(x,y,col){rr(x,y,40,44,6);F(col,3.5);ctx.beginPath();ctx.arc(x+44,y+22,12,-1.2,1.2);ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();}
function bgKitchen(t){cached('kitchen',()=>{
 ctx.fillStyle='#EBCB9E';ctx.fillRect(0,0,W,1400);
 for(let y=60;y<700;y+=80)for(let x=(y/80%2)*40;x<W;x+=80){circ(x,y,4);ctx.fillStyle='rgba(200,140,90,0.35)';ctx.fill();}
 // плитка
 ctx.fillStyle='#8FD0C4';ctx.fillRect(0,640,W,370);ctx.strokeStyle='rgba(255,255,255,0.55)';ctx.lineWidth=3;for(let y=640;y<1010;y+=46){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}for(let x=0;x<W;x+=46){ctx.beginPath();ctx.moveTo(x,640);ctx.lineTo(x,1010);ctx.stroke();}
 // верхние шкафы
 for(let i=0;i<4;i++){rr(20+i*150,150,140,430,8);F('#F3E7D2',5);rr(36+i*150,170,108,390,6);ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();circ(130+i*150-((i%2)*84),540,8);F('#C9A24A',3);}
 // полка с кружками
 ctx.fillStyle='#A8714E';ctx.fillRect(40,760,360,16);ctx.strokeRect(40,760,360,16);mug(60,716,'#F28FA8');mug(130,716,'#F2C14E');mug(200,716,'#5AA0E8');mug(270,716,'#7BC67E');
 // окно
 rr(660,170,360,420,10);ctx.fillStyle='#1E2448';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle='#F7F1E6';ctx.stroke();S([[840,170],[840,590]],10,'#F7F1E6');S([[660,380],[1020,380]],10,'#F7F1E6');
 for(let i=0;i<20;i++){circ(680+rnd(i+40)*320,190+rnd(i+60)*380,2.5);ctx.fillStyle='#fff';ctx.fill();}circ(960,250,30);ctx.fillStyle='#F4EFD6';ctx.fill();
 [[630,0],[1000,1]].forEach(([x,s])=>{P([[x,150],[x+60,150],[x+50+(s?-8:20),640],[x-10+(s?30:0),640]]);F('#F28F8F',4);for(let k=1;k<3;k++)S([[x+k*20,160],[x+k*20+(s?-6:6),630]],3,'rgba(0,0,0,0.15)');});
 ctx.fillStyle='#C9A24A';ctx.fillRect(610,140,440,12);rr(650,600,380,22,5);F('#F7F1E6',4);plant(720,600,0.55);plant(960,600,0.45);
 // столешница и нижние шкафы
 rr(0,1000,W,40,4);F('#B8875E',5);
 for(let i=0;i<7;i++){rr(i*156,1040,150,340,6);F('#F3E7D2',5);rr(18+i*156,1100,114,20,8);F('#C9A24A',3);}
 // плита, кастрюля, чайник
 rr(470,960,200,44,6);F('#3A3A44',4);circ(520,982,16);ctx.strokeStyle='#888';ctx.stroke();circ(620,982,16);ctx.stroke();
 rr(480,880,110,84,10);F('#C9CDD3',4);rr(470,870,130,18,6);F('#9AA0A8',3.5);S([[600,900],[630,900]],8);
 for(let k=0;k<3;k++)S([[510+k*30,860],[500+k*30,820,515+k*30,790]],4,'rgba(255,255,255,0.6)');
 ell(330,960,56,44);F('#E06A5A',4);S([[290,940],[260,920]],10,OL);S([[290,940],[262,922]],6,'#E06A5A');rr(310,900,40,14,6);F('#E06A5A',3);
 rr(770,900,70,100,8);F('#F7F1E6',4);ctx.font='800 22px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.textAlign='center';ctx.fillText('МУКА',805,958);
 rr(860,920,40,80,6);F('#5A8AD0',3.5);rr(910,940,34,60,6);F('#F2C14E',3.5);
 // часы, календарь
 circ(560,330,64);F('#F7F1E6',6);S([[560,330],[560,285]],6);S([[560,330],[530,330]],7);circ(560,330,6);ctx.fillStyle=OL;ctx.fill();
 rr(440,430,96,120,6);F('#fff',4);rr(440,430,96,30,6);F('#E06A5A',4);ctx.font='900 44px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.fillText('26',488,520);
 // пол
 for(let y=1380;y<H;y+=90)for(let x=0;x<W;x+=90){ctx.fillStyle=((x+y)/90)%2?'#E7DCC8':'#C9B8A0';ctx.fillRect(x,y,90,90);}
});
 const lg=ctx.createRadialGradient(540,700,10,540,700,800);lg.addColorStop(0,'rgba(255,220,150,0.25)');lg.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 const sA=t*6.28/60*60;S([[560,330],[560+Math.sin(sA)*50,330-Math.cos(sA)*50]],2.5,'#C62828');}
function table(y){rr(40,y,1000,60,10);F('#F7F1E6',5);ctx.save();rr(40,y,1000,60,10);ctx.clip();for(let x=40;x<1040;x+=50){ctx.fillStyle='rgba(220,80,80,0.35)';ctx.fillRect(x,y,25,60);}ctx.restore();
 P([[40,y+56],[1040,y+56],[1060,H+20],[20,H+20]]);ctx.fillStyle='#F2ECE2';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();
 ctx.save();P([[40,y+56],[1040,y+56],[1060,H+20],[20,H+20]]);ctx.clip();for(let yy=y+56;yy<H;yy+=50)for(let x=0;x<W+60;x+=50){if(((x+yy)/50|0)%2){ctx.fillStyle='rgba(220,80,80,0.30)';ctx.fillRect(x,yy,50,50);}}ctx.restore();}
function plate(x,y,food){ell(x,y,80,22);F('#FFFFFF',4);ell(x,y,56,14);ctx.lineWidth=2.5;ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.stroke();if(food){ell(x-10,y-4,30,9);ctx.fillStyle='#E8B04A';ctx.fill();ell(x+18,y-2,16,7);ctx.fillStyle='#7BC67E';ctx.fill();}
 S([[x+96,y-30],[x+96,y+10]],5,'#9AA0A8');}
function lampTop(t){S([[540,0],[540,180]],5);P([[440,260],[640,260],[600,180],[480,180]]);F('#E06A5A',4);const g=ctx.createRadialGradient(540,300,10,540,300,600);g.addColorStop(0,'rgba(255,220,150,0.35)');g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,1200);}

function tag(t0,t,txt,x,y,col){if(t<t0)return;const k=easeOut((t-t0)/0.25);ctx.save();ctx.globalAlpha=k;ctx.translate((1-k)*60,0);ctx.font='800 44px Montserrat, Inter, sans-serif';const w=ctx.measureText(txt).width+48;rr(x-w/2,y-36,w,70,16);ctx.fillStyle='#141212';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=col;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y+2);ctx.restore();}
function burst(t,x,y,txt){if(t<0||t>0.9)return;const k=easeOut(t/0.15),sh=Math.sin(t*90)*6;ctx.save();ctx.translate(x+sh,y);ctx.scale(k,k);ctx.rotate(-0.08);ctx.beginPath();for(let i=0;i<22;i++){const a=i/22*Math.PI*2,r=i%2?150:110;ctx.lineTo(Math.cos(a)*r*1.4,Math.sin(a)*r*0.8);}ctx.closePath();ctx.fillStyle='#FFF4C2';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle='#221A1A';ctx.stroke();ctx.font='900 64px Montserrat, Inter, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#E53935';ctx.fillText(txt,0,4);ctx.restore();}
function bubble(t,t1,lines,x,y,tail,name,col){if(t<0||t>t1)return;const k=Math.min(easeOut(t/0.2),clamp((t1-t)/0.2,0,1));ctx.save();ctx.globalAlpha=k;ctx.font='900 62px Montserrat, Inter, sans-serif';const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+80,h=lines.length*76+50;
 ctx.translate(x,y);ctx.scale(0.85+0.15*k,0.85+0.15*k);rr(-w/2,-h/2,w,h,34);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle='#221A1A';ctx.stroke();
 P([[tail[0]-x-26,h/2-4],[tail[0]-x+26,h/2-4],[tail[0]-x+(tail[0]>x?40:-40),tail[1]-y]]);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.fillRect(tail[0]-x-22,h/2-12,44,12);
 ctx.fillStyle='#221A1A';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>ctx.fillText(l,0,-h/2+25+38+i*76));
 if(name){ctx.font='800 34px Montserrat, Inter, sans-serif';const nw=ctx.measureText(name).width+36;rr(-w/2+20,-h/2-30,nw,52,12);ctx.fillStyle='#141212';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=col;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(name,-w/2+38,-h/2-3);}
 ctx.restore();}
function vig(a=0.35,col='20,10,10'){const vg=ctx.createRadialGradient(540,1000,500,540,1000,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(${col},${a})`);ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);}
function cam(z,fx,fy){ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-fx,-fy);}
function pulse2(t,a){const ph=(t%0.62),b=Math.max(Math.exp(-ph*12),ph>0.18?Math.exp(-(ph-0.18)*12)*0.7:0);const g=ctx.createRadialGradient(540,960,350,540,960,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(200,20,20,${a*b})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
const MOM={top:'#C9A88A',topT:'cardigan',inner:'#D98A9A',bot:'#5A4A5E',botT:'longskirt',tights:'#E3BC9A',shoe:'#3A2A2A',hair:'#5A3A2A',hairS:'bun',skin:'#EBC3A0',iris:'#4A78A8',lid:0.38,brow:'sad',mouth:'sad',lashes:true,earrings:true,wf:0.95};
const TEMA={top:'#7BC67E',topT:'tshirt',dino:true,bot:'#4A6A9A',botT:'shorts',shoe:'#E06A5A',sneaker:true,hair:'#8A5A3A',hairS:'messy',headS:1.18,look:[6,0],lid:0.05,brow:'up',mouth:'grin',freckles:true,blush:true,wf:0.9};