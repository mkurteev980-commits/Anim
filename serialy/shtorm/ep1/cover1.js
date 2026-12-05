// обложка серии 1 — тем же движком, что и видео
function splash(cx,cy,w,h,seed){ctx.fillStyle='#C8201A';for(let i=0;i<60;i++){const a=rnd(seed+i)*Math.PI*2,r=Math.sqrt(rnd(seed+i+100));circ(cx+Math.cos(a)*r*w,cy+Math.sin(a)*r*h,30+rnd(seed+i+200)*70);ctx.fill();}
 for(let i=0;i<30;i++){circ(cx+(rnd(seed+i+300)-0.5)*w*2.6,cy+(rnd(seed+i+400)-0.5)*h*2.6,4+rnd(seed+i+500)*14);ctx.fill();}
 for(let i=0;i<14;i++){const x=cx+(rnd(seed+i+600)-0.5)*w*1.8,l=60+rnd(seed+i+700)*220,y=cy+h*0.5;rr(x-7,y,14,l,7);ctx.fill();circ(x,y+l,12);ctx.fill();}}
function grungeText(s,x,y,size){ctx.save();ctx.font=`900 ${size}px Montserrat`;ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=size*0.16;ctx.strokeStyle='#120C0E';ctx.strokeText(s,x,y);ctx.fillStyle='#FBF7F0';ctx.fillText(s,x,y);
 ctx.globalCompositeOperation='source-atop';for(let i=0;i<260;i++){const px=x+(rnd(i+s.length*7)-0.5)*size*s.length*0.7,py=y-size*0.8+rnd(i+911)*size*0.9;ctx.fillStyle=i%3?'rgba(120,20,20,0.35)':'rgba(20,10,10,0.35)';circ(px,py,1.5+rnd(i+77)*5);ctx.fill();}ctx.restore();
 ctx.save();ctx.fillStyle='#B81812';for(let i=0;i<9;i++){const px=x+(rnd(i+s.length*3)-0.5)*size*s.length*0.6,l=20+rnd(i+55)*70;rr(px-5,y-4,10,l,5);ctx.fill();circ(px,y-4+l,8);ctx.fill();}ctx.restore();}
render=function(t){ctx.setTransform(1,0,0,1,0,0);RT=t;
 ctx.save();cam(1.15,560,900);bg2Attic(t);ctx.restore();ctx.fillStyle='rgba(6,8,20,0.3)';ctx.fillRect(0,0,W,H);
 // фон: Стас и Вика
 ctx.save();cam(1,540,960);hero(170,1500,760,P_(STAS,{look:[10,-2],arms:MV.panic(),sweat:true,mouth:'o'}),t);hero(330,1460,700,P_(VIKA,{look:[8,-10],brow:'up',mouth:'o',arms:{l:POSE.cross.l,r:{e:[220,180],w:[300,20],h:'point'}}}),t);ctx.restore();
 ctx.fillStyle='rgba(6,8,20,0.25)';ctx.fillRect(0,0,W,H);
 // Дэн крупно, зрачки во весь глаз, телефон светит снизу
 const z=2350;CUh(P_(DEN,{look:[-4,1],eyeR:34,lid:0,mouth:'smirk',brow:'calm',arms:{l:POSE.cross.l,r:{e:[150,330],w:[40,290],h:'palm'}}}),660,860,z,t);
 {const [px,py]=hXY(660,860+0.82*z,z,[40,290]);ph(px,py-30*z/1100,z/1100,'#9FD3FF');glow(px,py-200,520,0.35,'150,200,255');}
 // герой на переднем плане слева снизу, в шоке
 hero(210,2380,1500,P_(YOU,{look:[14,-2],brow:'up',mouth:'o',sweat:true,arms:MV.guard()}),t);
 // молния-вспышка
 ctx.fillStyle='rgba(190,210,255,0.10)';ctx.fillRect(0,0,W,H);
 // нижние 10% тёмные
 const g=ctx.createLinearGradient(0,1640,0,1920);g.addColorStop(0,'rgba(8,6,10,0)');g.addColorStop(0.4,'rgba(8,6,10,0.92)');g.addColorStop(1,'#08060A');ctx.fillStyle=g;ctx.fillRect(0,1640,W,280);
 // название на красном пятне с потёками
 splash(540,230,430,120,3);grungeText('ШТОРМОВОЕ',540,215,118);grungeText('ПРЕДУПРЕЖДЕНИЕ',540,330,92);
 ctx.save();ctx.translate(540,420);ctx.rotate(-0.02);rr(-170,-48,340,96,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#120C0E';ctx.stroke();ctx.font='900 64px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ЧАСТЬ 1',0,22);ctx.restore();
 // рваная белая полоска с подписью
 ctx.save();ctx.translate(560,1470);ctx.rotate(-0.04);ctx.beginPath();ctx.moveTo(-420,-60);for(let x=-420;x<=420;x+=24)ctx.lineTo(x,-60+(rnd(x)-0.5)*16);for(let x=420;x>=-420;x-=24)ctx.lineTo(x,60+(rnd(x+999)-0.5)*16);ctx.closePath();
 ctx.shadowColor='rgba(0,0,0,0.5)';ctx.shadowBlur=20;ctx.fillStyle='#F6F1E6';ctx.fill();ctx.shadowColor='transparent';ctx.font='700 70px Caveat';ctx.fillStyle='#141012';ctx.textAlign='center';ctx.fillText('«ОН ЗНАЛ О ШТОРМЕ»',0,22);ctx.restore();};
