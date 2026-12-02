// ---------- НОВЫЙ ФИНАЛ СЕРИИ 2 ----------
const HITS=[[43.0,34],[43.4,10],[47.6,20],[50.0,5]];
const WORDS=[[43.0,'БАМ!',560,560,'#F23B2E',-0.12],[43.38,'ДЗЫНЬ!',330,1250,'#9AD4FF',0.12],[47.6,'ХЛОП!',540,700,'#F2D23A',-0.08],[48.3,'ТОП-ТОП',540,1500,'#F2D23A',0.06],[50.0,'ВЖЖ-ВЖЖ',560,1600,'#9AD4FF',0.08]];
const MOMA=(o)=>Object.assign({},MOM,o);
function silhouette(fn,a,blur){ctx.save();ctx.filter=`brightness(0) blur(${blur||3}px)`;ctx.globalAlpha=a;fn();ctx.restore();}
function kitchenScene(t,ph){// ph: 0 спор, 1 замах, 2 удар
 bgKitchen(t);lampTop(t);
 const lift=clamp((t-42.3)/0.6,0,1),sw=clamp((t-42.95)/0.1,0,1),fall=easeOut(clamp((t-43.2)/0.6,0,1)),jolt=t>43.0?Math.exp(-(t-43.0)*6):0;
 let la={e:[-160,420],w:[-260+Math.sin(t*9)*30,380],h:'point'};
 if(t>42.3)la=mix2(la,{e:[-230,120],w:[-170,-90],h:'fist'},ease(lift));
 if(t>42.95)la=mix2({e:[-230,120],w:[-170,-90],h:'fist'},{e:[-210,250],w:[-300,300],h:'palm'},sw);
 dad(t<41.2?680:700,1840,1250,{look:[-14,4],lid:0.55,squint:true,angry:1.6,turn:-1,lean:t>42.95?-0.06*(1-fall*0.5):-0.03,tilt:Math.sin(t*3)*0.03,mouthOpen:LIPX.D[Math.floor(t*30)]||0,arms:{l:la}},t);
 const mo=MOMA({bruise:clamp((t-43.0)/0.4,0,1),bruiseSide:1,tilt:-0.35*jolt,look:t>43.0?[-14,6]:[14,0],lid:t>43.0?0.7:0.1,brow:'sad',mouth:'sad',mouthOpen:LIPX.M?LIPX.M[Math.floor(t*30)]||0:0,arms:t>41.3?MV.guard():MV.chest()});
 if(t<43.2)hero(t<41.2?450:330,1840,1080,Object.assign(mo,{lean:t>41.3?-0.06:0}),t);
 else heroRot(330-fall*60,1840,1080,mo,t,-1.25*fall);
}
function D1(t,lt){// щёлка двери
 ctx.fillStyle='#07060A';ctx.fillRect(0,0,W,H);const gw=lerp(240,400,ease(lt/2.5)),gx=540;
 ctx.save();ctx.beginPath();ctx.rect(gx-gw/2,0,gw,H);ctx.clip();ctx.save();cam(1.0,560,1080);kitchenScene(t,0);ctx.restore();
 ctx.fillStyle='rgba(255,190,110,0.12)';ctx.fillRect(0,0,W,H);ctx.restore();
 // дверь слева и справа
 [[0,gx-gw/2],[gx+gw/2,W]].forEach(([a,b],i)=>{ctx.fillStyle='#1E1714';ctx.fillRect(a,0,b-a,H);for(let y=120;y<H;y+=520){ctx.strokeStyle='rgba(255,255,255,0.05)';ctx.lineWidth=6;ctx.strokeRect(a+40,y,b-a-80,420);}
  const lg=ctx.createLinearGradient(i?a:b,0,i?a+120:b-120,0);lg.addColorStop(0,'rgba(255,190,110,0.35)');lg.addColorStop(1,'rgba(255,190,110,0)');ctx.fillStyle=lg;ctx.fillRect(Math.min(a,b),0,Math.abs(b-a),H);});
 circ(gx-gw/2-60,1000,26);F('#B89A5A',4);
 // пальцы девочки на краю двери
 [0,1,2,3].forEach(i=>{rr(gx-gw/2-70+Math.sin(t*20+i)*1.5,760+i*58,90,46,22);F('#F1CDAE',4);});
 if(t>39.5)bubble(t-39.5,1.7,['ТЫ МНЕ','СОВРАЛА?!'],540,420,0,'ПАПА','#F23B2E');
 vig(0.6,'0,0,0');tag(36.1,t,'КУХНЯ · 02:20',540,150,'#F2A23A');}
function D2(t,lt){// тени на стене
 ctx.save();cam(lerp(1.0,1.08,lt/4.4),540,960);bgKitchen(t);
 ctx.fillStyle='rgba(30,15,10,0.55)';ctx.fillRect(0,0,W,H);
 const lg=ctx.createRadialGradient(540,200,40,540,500,1100);lg.addColorStop(0,'rgba(255,200,120,0.5)');lg.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.transform(1,0,-0.12,1,120,-260);ctx.scale(1.12,1.12);silhouette(()=>kitchenScene(t,1),0.85,4);ctx.restore();
 // кружка летит и бьётся
 if(t>43.0){const k=clamp((t-43.0)/0.38,0,1);if(k<1){ctx.save();ctx.translate(lerp(520,300,k),lerp(1300,1560,k*k));ctx.rotate(k*8);mug(-20,-22,'#E06A5A');ctx.restore();}
  else{for(let i=0;i<9;i++){const d=t-43.38,a=rnd(i+40)*Math.PI*2,v=200+rnd(i+41)*300;ctx.save();ctx.translate(300+Math.cos(a)*v*Math.min(d,0.4),1580+Math.sin(a)*v*0.5*Math.min(d,0.4)+d*d*200);ctx.rotate(a+d*5);P([[0,0],[24,6],[8,22]]);F(i%2?'#E06A5A':'#F4F2EE',3);ctx.restore();}}}
 table(1640);ctx.restore();
 if(t>=43.0&&t<43.12){ctx.fillStyle=`rgba(255,255,255,${1-(t-43.0)/0.12})`;ctx.fillRect(0,0,W,H);}
 if(t>=43.12){ctx.fillStyle=`rgba(160,0,0,${0.25*Math.exp(-(t-43.12)*1.5)})`;ctx.fillRect(0,0,W,H);}
 vig(0.6,'0,0,0');}
function D2b(t,lt){// лицо девочки
 ctx.save();cam(lerp(2.3,2.6,lt/1.6),540,1020);bgHall(t);ctx.fillStyle='rgba(10,10,40,0.5)';ctx.fillRect(0,0,W,H);
 const lg=ctx.createLinearGradient(700,0,300,0);lg.addColorStop(0,'rgba(255,190,110,0.35)');lg.addColorStop(1,'rgba(255,190,110,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 girl(540,1840,1100,{pose:'down',look:[12,0],lid:0,mouth:'o',shake:1.2,tilt:-0.04,arms:{r:{e:[150,330],w:[30,180],h:'palm'}}},t);
 ctx.restore();pulse2(t,0.45);vig(0.55,'0,0,0');}
function jacket(x,y,s){ctx.save();ctx.translate(x,y);ctx.rotate(s);P([[-30,0],[40,0],[70,150],[50,260],[-50,260],[-60,140]]);F('#3E5A8A',4);S([[5,10],[5,250]],3,'#2A3E62');ctx.restore();}
function D3(t,lt){// бег по коридору
 const k=clamp(lt/2.0,0,1),x=lerp(150,960,k);ctx.save();cam(1.08,540,960);bgHall(t);ctx.fillStyle='rgba(10,10,40,0.45)';ctx.fillRect(0,0,W,H);
 // входная дверь справа
 const op=clamp((t-46.9)/0.4,0,1);rr(830,700,230,1140,8);ctx.fillStyle=`rgb(${30+op*10},${34+op*10},${60+op*30})`;ctx.fill();rr(830,700,230*(1-op*0.8),1140,8);F('#7A4A30',5);circ(860+190*(1-op*0.8)-30,1300,14);F('#D9B45A',3);
 const ph=lt*16;girl(x,1840,1000,{pose:'down',walk:ph,lean:0.12,look:[14,0],lid:0,mouth:'o',tilt:0.04,arms:Object.assign(MV.run(ph),{})},t);
 jacket(x+90,1840-1000+560*1000/1100,0.4+Math.sin(ph)*0.2);
 ctx.restore();if(t>47.6){ctx.fillStyle='rgba(0,0,0,'+clamp((t-47.6)/0.25,0,1)+')';ctx.fillRect(0,0,W,H);}vig(0.5,'0,0,0');}
function D3b(t,lt){// ночная дорога
 ctx.save();cam(1.05,540,960);roadNight(t,lt*420);
 // дом позади
 const hx=lerp(150,-120,lt/2.1);P([[hx-160,1420],[hx-160,1150],[hx,1020],[hx+160,1150],[hx+160,1420]]);F('#141320',4);rr(hx-40,1260,80,160,4);ctx.fillStyle='#FFD27A';ctx.fill();rr(hx+70,1190,60,50,4);ctx.fillStyle='#FFD27A';ctx.fill();
 const dg=ctx.createRadialGradient(hx,1340,10,hx,1340,240);dg.addColorStop(0,'rgba(255,210,122,0.45)');dg.addColorStop(1,'rgba(255,210,122,0)');ctx.fillStyle=dg;ctx.fillRect(hx-260,1100,520,500);
 silhouette(()=>dad(hx,1420,150,{pose:'down',angry:1,arms:{r:{e:[200,300],w:[300,120],h:'point'}}},t),0.95,1);
 const ph=lt*17;girl(560,1860,1020,{pose:'down',walk:ph,lean:0.1,look:[-10,0],lid:0,mouth:'o',tilt:0.05,arms:MV.run(ph)},t);
 jacket(560+90,1860-1020+560*1020/1100,0.4+Math.sin(ph)*0.2);
 for(let i=0;i<3;i++){const d=(lt*1.6+i/3)%1;circ(470-d*90,1050-d*40,14+d*26);ctx.fillStyle=`rgba(220,230,255,${0.35*(1-d)})`;ctx.fill();}
 ctx.restore();vig(0.55,'0,0,10');tag(47.95,t,'УЛИЦА · 02:23',540,150,'#9AD4FF');}
function D4(t,lt){// сообщение от Тёмы
 roadNight(t,0);ctx.fillStyle='rgba(0,0,10,0.55)';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.1,ease(lt/3.8)),540,960);
 const sh=Math.sin(t*45)*(lt<1.0?7:0);ctx.translate(sh,0);rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);ctx.fillStyle='#F4F2F6';ctx.fill();
 rr(274,330,532,150,46);ctx.fillStyle='#5FAE62';ctx.fill();ctx.fillRect(274,420,532,60);circ(370,410,44);F('#8A5A3A',4);ctx.font='800 42px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('Тёма',430,425);
 const msgs=[[52.3,['Я сказал папе,','куда ты бежишь.']],[53.0,['Он уже едет.']]];let y=540;
 msgs.forEach(([t0,m])=>{if(t<t0)return;const k=clamp((t-t0)/0.5,0,1),nc=Math.floor(m.join('').length*k);let c=0;const h=64+m.length*64;rr(296,y,484,h,30);ctx.fillStyle='#E4E6EC';ctx.fill();ctx.font='800 44px Montserrat, Inter, sans-serif';ctx.fillStyle=t0>53?'#C62828':'#141414';ctx.textAlign='left';m.forEach((s,i)=>{const take=Math.max(0,Math.min(s.length,nc-c));c+=s.length;ctx.fillText(s.slice(0,take),324,y+70+i*64);});y+=h+30;});
 if(t<52.3){ctx.font='700 34px Montserrat, Inter, sans-serif';ctx.fillStyle='#8A8A92';ctx.textAlign='left';ctx.fillText('Тёма печатает'+'.'.repeat(1+Math.floor(t*3)%3),310,580);}
 // рука
 ctx.save();ctx.translate(300,1500);rr(-60,-40,120,240,50);F('#F1CDAE',5);ctx.restore();ctx.save();ctx.translate(800,1460);rr(-50,-30,100,200,46);F('#F1CDAE',5);ctx.restore();
 ctx.restore();vig(0.5);if(t>53.0)pulse2(t,0.45);tag(50.05,t,'СООБЩЕНИЕ',540,150,'#7BC67E');}

function impact(t,x,y){const d=t-43.0;if(d<0||d>0.45)return;const k=easeOut(d/0.08),a=1-d/0.45;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(k,k);ctx.beginPath();for(let i=0;i<16;i++){const an=i/16*Math.PI*2,r=i%2?110:45;ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r);}ctx.closePath();ctx.fillStyle='#FFF6D0';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#221A1A';ctx.stroke();
 for(let i=0;i<10;i++){const an=i/10*Math.PI*2+0.3;S([[Math.cos(an)*130,Math.sin(an)*130],[Math.cos(an)*(200+d*300),Math.sin(an)*(200+d*300)]],6,'#fff');}ctx.restore();}
function D2h(t,lt){// удар виден
 const z=lerp(1.55,1.75,ease(lt/1.0));ctx.save();cam(z,470,900);kitchenScene(t,2);
 if(t>42.95&&t<43.12){for(let i=0;i<6;i++){S([[560+i*8,820+i*22],[700+i*8,860+i*22]],5,'rgba(255,255,255,0.8)');}}
 impact(t,385,905);
 if(t>43.0){const k=clamp((t-43.0)/0.38,0,1);if(k<1){ctx.save();ctx.translate(lerp(520,300,k),lerp(1150,1500,k*k));ctx.rotate(k*8);mug(-20,-22,'#E06A5A');ctx.restore();}}
 ctx.restore();
 if(t>=43.0&&t<43.1){ctx.fillStyle=`rgba(255,255,255,${1-(t-43.0)/0.1})`;ctx.fillRect(0,0,W,H);}
 if(t>=43.1){ctx.fillStyle=`rgba(160,0,0,${0.22*Math.exp(-(t-43.1)*1.5)})`;ctx.fillRect(0,0,W,H);}
 vig(0.55,'0,0,0');}
function D2m(t,lt){// мама на полу, синяк
 ctx.save();cam(lerp(2.0,2.2,lt/1.0),380,930);bgKitchen(t);ctx.fillStyle='rgba(30,15,10,0.35)';ctx.fillRect(0,0,W,H);
 hero(560,1900,1100,MOMA({lean:-0.22,tilt:-0.15+Math.sin(t*20)*0.01,bruise:1,bruiseSide:1,look:[-6,10],lid:0.5,brow:'sad',mouth:'sad',arms:{r:{e:[170,360],w:[110,250],h:'palm'},l:{e:[-170,420],w:[-150,600],h:'palm'}}}),t);
 [0,1].forEach(i=>{const d=((t*0.9)+i*0.5)%1;ell(560-40-i*82+ (i?0:0),1900-1100+ (150+d*120)*1,5,8);ctx.fillStyle=`rgba(150,200,255,${0.8*(1-d)})`;ctx.fill();});
 ctx.restore();vig(0.55,'0,0,0');pulse2(t,0.35);}
