// ===== Карточки правил в стиле референса: пиктограммы, красный номер, ✓ / ✗, сборка по шагам =====
function rcard(x,y,w,h,k,kind,fn){if(k<=0)return;const s=backOutR(Math.min(1,k));ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(s,s);ctx.translate(-w/2,-h/2);
 ctx.shadowColor='rgba(0,0,0,0.35)';ctx.shadowBlur=24;ctx.shadowOffsetY=10;rr(0,0,w,h,22);ctx.fillStyle=kind==='ok'?'#F2FBF2':(kind==='no'?'#FFF4F2':'#FBF7EE');ctx.fill();ctx.shadowColor='transparent';
 ctx.lineWidth=kind?10:7;ctx.strokeStyle=kind==='ok'?'#3AB04A':(kind==='no'?'#D8302A':'#2A2420');ctx.stroke();ctx.save();ctx.translate(w/2,h/2);fn();ctx.restore();
 if(kind==='ok'){circ(w-28,h-28,30);ctx.fillStyle='#3AB04A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();S([[w-42,h-28],[w-31,h-16],[w-12,h-40]],7,'#fff');}
 if(kind==='no'){ctx.save();ctx.globalAlpha=0.85;S([[24,24],[w-24,h-24]],9,'#D8302A');S([[w-24,24],[24,h-24]],9,'#D8302A');ctx.restore();circ(w-28,h-28,30);ctx.fillStyle='#D8302A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();S([[w-40,h-40],[w-16,h-16]],7,'#fff');S([[w-16,h-40],[w-40,h-16]],7,'#fff');}
 ctx.restore();}
function backOutR(k){const c=1.70158;k=Math.min(1,Math.max(0,k))-1;return 1+(c+1)*k*k*k+c*k*k;}
function badge(x,y,n,k){if(k<=0)return;const s=backOutR(k);ctx.save();ctx.translate(x,y);ctx.scale(s,s);circ(0,0,30);ctx.fillStyle='#E8302A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 36px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,0,13);ctx.restore();}
function arrowR(x,y,k){if(k<=0)return;ctx.save();ctx.globalAlpha=Math.min(1,k);S([[x-30,y],[x+24,y]],8,'#2A2420');S([[x+8,y-16],[x+28,y],[x+8,y+16]],8,'#2A2420');ctx.restore();}
const IL='#2A2420';
function icHouseFlood(){P([[-80,10],[0,-60],[80,10]]);F('#E8E0D0',6);rr(-60,10,120,70,4);F('#E8E0D0',6);rr(-16,36,32,44,3);F('#7A4A2A',4);ctx.fillStyle='#4A8ADA';ctx.beginPath();ctx.moveTo(-100,60);for(let x=-100;x<=100;x+=25)ctx.quadraticCurveTo(x+12,46,x+25,60);ctx.lineTo(100,100);ctx.lineTo(-100,100);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=IL;ctx.stroke();}
function icHill(){P([[-110,90],[-20,-50],[20,-20],[60,-70],[110,90]]);F('#7AB868',6);circ(60,-96,12);F('#F2C88A',4);S([[60,-84],[60,-60]],6,IL);S([[48,-76],[72,-76]],5,IL);S([[90,-74],[90,-120]],4,IL);P([[90,-120],[116,-110],[90,-100]]);F('#E8302A',3);ctx.font='900 26px Montserrat';ctx.fillStyle=IL;ctx.textAlign='center';ctx.fillText('40 м',-40,60);
 ctx.fillStyle='#4A8ADA';ctx.fillRect(-110,80,220,14);}
function icTreeSlope(){P([[-110,90],[-110,10],[-30,10],[40,90]]);F('#B8875A',6);for(let k=0;k<3;k++)S([[-60+k*30,30],[-40+k*30,70]],3,'rgba(0,0,0,0.3)');ctx.save();ctx.translate(-40,10);ctx.rotate(0.35);rr(-10,-120,20,120,4);F('#7A5434',4);circ(0,-130,46);F('#4A8A50',5);ctx.restore();S([[50,-40],[80,-60]],4,IL);S([[60,-20],[96,-30]],4,IL);}
function icBag(){rr(-80,-70,160,150,14);F('rgba(200,230,255,0.6)',6);S([[-80,-50],[80,-50]],6,'#3A7AD8');rr(-60,-30,60,84,6);F('#8A2A2A',4);ctx.font='900 14px Montserrat';ctx.fillStyle='#F2D040';ctx.textAlign='center';ctx.fillText('ПАСПОРТ',-30,10);rr(12,-34,46,84,8);F('#202024',4);rr(18,-26,34,64,4);ctx.fillStyle='#7AC8F0';ctx.fill();}
function icWater(){rr(-30,-50,60,130,18);F('#9AD0F2',6);rr(-18,-74,36,26,6);F('#3A7AD8',4);S([[-30,10],[30,10]],4,'rgba(255,255,255,0.7)');}
function icLight(){ctx.save();ctx.rotate(-0.5);rr(-26,-20,52,110,10);F('#3A3A44',6);P([[-36,-20],[36,-20],[50,-60],[-50,-60]]);F('#5A5A66',5);ctx.restore();ctx.fillStyle='rgba(255,230,120,0.7)';P([[-10,-50],[-80,-110],[30,-110]]);ctx.fill();}
function icJacket(){P([[-70,-60],[-30,-76],[0,-50],[30,-76],[70,-60],[90,70],[-90,70]]);F('#D8302A',6);S([[0,-50],[0,70]],5,IL);S([[-70,-60],[-100,40]],26,'#D8302A');S([[70,-60],[100,40]],26,'#D8302A');}
function icHeavy(){rr(-80,-40,160,110,10);F('#6A4A8A',6);rr(-30,-66,60,30,8);ctx.lineWidth=6;ctx.strokeStyle=IL;ctx.stroke();rr(-60,-20,50,40,4);F('#202024',4);rr(10,-20,60,60,4);F('#C8C8CC',4);}
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 const page=t<10?0:1,lt=t%10;(page?bg2Attic:bg2House)(lt);ctx.fillStyle='rgba(8,8,16,0.35)';ctx.fillRect(0,0,W,H);
 if(page===0){// ПРАВИЛО 1: дом в воде ✗ → холм ✓ ; дерево у обрыва ✗
  const a=lt;rcard(70,240,330,290,a/0.35,a>1.2?'no':'',icHouseFlood);badge(78,248,'1',a/0.3);arrowR(450,385,(a-1.5)/0.3);rcard(510,240,330,290,(a-1.7)/0.35,a>2.6?'ok':'',icHill);
  rcard(290,600,330,290,(a-3.2)/0.35,a>4.0?'no':'',icTreeSlope);}
 else {// ПРАВИЛО 2: собираем минимум по одному ✓, тяжёлое ✗
  const a=lt;const it=[[icBag,70,240],[icWater,390,240],[icLight,710,240],[icJacket,230,560]];
  it.forEach(([fn,x,y],i)=>rcard(x,y,300,270,(a-0.3-i*0.7)/0.35,a>0.9+i*0.7?'ok':'',fn));rcard(560,560,300,270,(a-3.4)/0.35,a>4.0?'no':'',icHeavy);badge(78,248,'2',(a-0.3)/0.3);}
 ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.lineWidth=14;ctx.strokeStyle='#141012';const sub=page?'ПРАВИЛО ВТОРОЕ:':'ПРАВИЛО ПЕРВОЕ:';ctx.strokeText(sub,540,1640);ctx.fillStyle='#fff';ctx.fillText(sub,540,1640);};
