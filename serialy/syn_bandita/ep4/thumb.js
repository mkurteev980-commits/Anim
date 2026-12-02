function splat(x,y,r,seed){ctx.fillStyle='#B0141A';circ(x,y,r);ctx.fill();for(let i=0;i<26;i++){const a=rnd(seed+i)*6.28,d=r*(0.7+rnd(seed+i+1)*0.7);circ(x+Math.cos(a)*d,y+Math.sin(a)*d*0.6,r*(0.12+rnd(seed+i+2)*0.25));ctx.fill();}
 for(let i=0;i<14;i++){const x2=x-r+rnd(seed+i+50)*2*r,l=60+rnd(seed+i+51)*260;rr(x2-8,y,16,l,8);ctx.fill();circ(x2,y+l,13);ctx.fill();}
 for(let i=0;i<40;i++){circ(x+(rnd(seed+i+90)-0.5)*r*3,y+(rnd(seed+i+91)-0.5)*r*1.6,2+rnd(seed+i)*7);ctx.fill();}}
function brushText(txt,x,y,size,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.font=`900 ${size}px Montserrat`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=size*0.16;ctx.strokeStyle='#0A0808';ctx.strokeText(txt,0,0);ctx.fillStyle='#F6F4EE';ctx.fillText(txt,0,0);
 ctx.globalCompositeOperation='source-atop';for(let i=0;i<260;i++){ctx.fillStyle=`rgba(40,30,30,${0.25+rnd(i)*0.4})`;const w=ctx.measureText(txt).width;rr(-w/2+rnd(i+3)*w,-size/2+rnd(i+4)*size,4+rnd(i+5)*18,2+rnd(i+6)*5,2);ctx.fill();}ctx.restore();}
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);t=40.2;
 ctx.save();bridgeNight(t);
 hero(790,2230,1320,P_(BORIS,{look:[-10,6],lid:0.35,brow:'angry',mouth:'flat',arms:POSE.cross}),t);
 ctx.fillStyle='rgba(10,14,40,0.35)';ctx.fillRect(0,0,W,H);ctx.restore();
 // красный свет сбоку
 const rg=ctx.createRadialGradient(0,1300,50,0,1300,900);rg.addColorStop(0,'rgba(230,30,40,0.45)');rg.addColorStop(1,'rgba(230,30,40,0)');ctx.fillStyle=rg;ctx.fillRect(0,0,W,H);
 ctx.save();cam(1.0,540,960);hero(300,2560,1560,P_(MAX,{look:[14,-6],lid:0,brow:'up',mouth:'o',sweat:true,arms:{r:{e:[200,420],w:[120,330],h:'fist'}}}),t);ctx.restore();
 // записка
 ctx.save();ctx.translate(640,1700);ctx.rotate(-0.18);rr(-150,-100,300,200,6);F('#F4F2EE',6);ctx.font='700 52px Caveat';ctx.fillStyle='#2A3A7A';ctx.textAlign='center';ctx.fillText('Мост. 23:00',0,-10);ctx.save();ctx.translate(60,50);ctx.beginPath();ctx.moveTo(0,8);ctx.bezierCurveTo(-24,-16,-48,8,0,40);ctx.bezierCurveTo(48,8,24,-16,0,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.restore();ctx.restore();
 // тёмный верх под заголовок
 const tg=ctx.createLinearGradient(0,0,0,820);tg.addColorStop(0,'rgba(8,6,10,0.95)');tg.addColorStop(1,'rgba(8,6,10,0)');ctx.fillStyle=tg;ctx.fillRect(0,0,W,820);
 splat(540,300,260,7);
 brushText('СЫН',540,190,210,-0.03);brushText('БАНДИТА',540,400,190,-0.03);
 // красная плашка
 ctx.save();ctx.translate(640,590);ctx.rotate(-0.05);rr(-200,-60,400,120,6);ctx.fillStyle='#D8181E';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#0A0808';ctx.stroke();ctx.font='900 88px Montserrat';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=12;ctx.strokeStyle='#0A0808';ctx.strokeText('ЧАСТЬ 4',0,4);ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 4',0,4);ctx.restore();
 // рваная полоска
 ctx.save();ctx.translate(560,760);ctx.rotate(-0.06);ctx.beginPath();ctx.moveTo(-430,-62);for(let x=-430;x<=430;x+=20)ctx.lineTo(x,-62+(rnd(x)*14-7));for(let x=430;x>=-430;x-=20)ctx.lineTo(x,62+(rnd(x+999)*14-7));ctx.closePath();ctx.fillStyle='#F4F2EE';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,0.3)';ctx.stroke();
 ctx.font='900 76px Montserrat';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#0A0808';ctx.fillText('«ОНА НЕ ПРИДЁТ»',0,6);ctx.restore();
 // низ тёмный
 const bg=ctx.createLinearGradient(0,1700,0,H);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,0.92)');ctx.fillStyle=bg;ctx.fillRect(0,1700,W,220);
 vignette15();_grain0(t);}
