function backOut(k){const c=1.9;k=clamp(k,0,1);return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);}
// ===== КРАСИВЫЕ ФОНЫ, ДВИЖЕНИЯ, ТЕЛЕФОН =====
function glow(x,y,r,c,a){const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
// --- спальня: гирлянда, звёздный ночник, облака-игрушки
const _bgRoom4=bgRoom;
bgRoom=function(t,p){_bgRoom4(t,p);
 // гирлянда-лампочки по верху
 ctx.save();ctx.beginPath();ctx.moveTo(-20,90);for(let x=0;x<=W+40;x+=20)ctx.lineTo(x,90+Math.sin(x/170*Math.PI)*60);ctx.lineWidth=3;ctx.strokeStyle='#2A2230';ctx.stroke();
 const cols=['255,210,120','255,140,180','140,220,255','190,255,150'];for(let i=0;i<14;i++){const x=20+i*78,y=90+Math.sin(x/170*Math.PI)*60+14;const tw=0.55+0.45*Math.sin(t*3+i*1.7);ell(x,y,9,13);ctx.fillStyle=`rgba(${cols[i%4]},${0.6+0.4*tw})`;ctx.fill();glow(x,y,46,cols[i%4],0.35*tw);}ctx.restore();
 // звёзды от ночника на стене и потолке
 for(let i=0;i<22;i++){const a=t*0.08+i*0.29,r=260+(i%5)*90;const x=540+Math.cos(a)*r,y=520+Math.sin(a)*r*0.55;if(y<1100){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=`rgba(255,240,170,${0.25+0.2*Math.sin(t*2+i)})`;ctx.beginPath();for(let k=0;k<10;k++){const rr2=k%2?5:12,aa=k*Math.PI/5;ctx.lineTo(Math.cos(aa)*rr2,Math.sin(aa)*rr2);}ctx.fill();ctx.restore();}}
 // ночник-луна на тумбе
 circ(980,1080,40);ctx.fillStyle='#FFE9A8';ctx.fill();glow(980,1080,200,'255,230,150',0.35);rr(950,1118,60,24,8);F('#B07A4A',3);
};
// --- коридор: солнечные лучи, кот, пылинки в луче
const _bgHall4=bgHall;
bgHall=function(t){_bgHall4(t);
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x0=120+i*90;ctx.fillStyle=`rgba(255,220,150,${0.06+0.02*Math.sin(t+i)})`;P([[x0,0],[x0+70,0],[x0+560,1900],[x0+380,1900]]);ctx.fill();}ctx.restore();
 for(let i=0;i<26;i++){const y=(rnd(i+31)*1700+t*(14+i%5*4))%1700,x=180+rnd(i+33)*600+y*0.25+Math.sin(t+i)*14;circ(x,y,2+rnd(i)*2.5);ctx.fillStyle=`rgba(255,240,200,${0.35+0.3*Math.sin(t*2+i)})`;ctx.fill();}
 // кот проходит по полу
 const cx=((t*90)%2200)-400,cy=1830,st=Math.sin(t*10);ctx.save();ctx.translate(cx,cy);ell(0,-46,70,34);F('#E8902A',5);circ(66,-74,30);F('#E8902A',5);P([[46,-98],[54,-122],[66,-100]]);F('#E8902A',3);P([[72,-100],[86,-124],[92,-96]]);F('#E8902A',3);circ(76,-78,4);ctx.fillStyle='#141414';ctx.fill();
 [[-40,st],[ -20,-st],[30,st],[50,-st]].forEach(([lx,d])=>S([[lx,-20],[lx+d*14,6]],9,'#C86A1A'));S([[-66,-56],[-110,-90+Math.sin(t*4)*16]],10,'#E8902A');for(let i=0;i<3;i++)S([[-30+i*24,-76],[-24+i*24,-50]],4,'#C86A1A');ctx.restore();};
// --- остановка: облака, птицы, светофор, киоск, лужи с кругами
const _bgStop4=bgStop;
bgStop=function(t){
 // облака за школой (рисуем до основного фона нельзя — рисуем поверх неба полупрозрачно)
 _bgStop4(t);
 for(let i=0;i<4;i++){const x=((t*14+i*380)%(W+600))-300,y=120+i*90;ctx.fillStyle='rgba(255,255,255,0.55)';ell(x,y,140,40);ctx.fill();ell(x+80,y-24,90,40);ctx.fill();ell(x-70,y-14,80,30);ctx.fill();}
 for(let i=0;i<5;i++){const x=((t*120+i*90)%(W+300))-150,y=300+i*24+Math.sin(t*3+i)*10;const f=Math.abs(Math.sin(t*9+i))*16;S([[x-22,y-f],[x,y],[x+22,y-f]],4,'#2A2A34');}
 // светофор
 rr(40,820,22,520,4);F('#3A3A44',3);rr(10,700,82,210,14);F('#1E1E26',5);const ph=Math.floor(t/3)%3;[['#F23B2E',0],['#F2C83A',1],['#4AD46A',2]].forEach(([c,i])=>{circ(51,738+i*64,24);ctx.fillStyle=ph===i?c:'#3A3A44';ctx.fill();if(ph===i)glow(51,738+i*64,80,c==='#F23B2E'?'242,59,46':c==='#F2C83A'?'242,200,58':'74,212,106',0.5);});
 // киоск
 rr(860,1040,200,190,8);F('#3A8A5A',5);rr(870,1060,180,70,4);F('#CDE8F6',3);ctx.font='900 30px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ПРЕССА',960,1180);for(let i=0;i<4;i++){rr(880+i*42,1070,34,50,2);F(['#F23B2E','#2B6ABF','#F2C83A','#E8E4DA'][i],2);}
 // лужи с кругами от капель
 [[200,1720,140],[760,1820,180]].forEach(([x,y,r],j)=>{ell(x,y,r,r*0.22);ctx.fillStyle='rgba(140,170,210,0.45)';ctx.fill();for(let k=0;k<2;k++){const ph2=((t*0.9+k*0.5+j*0.3)%1);ctx.beginPath();ctx.ellipse(x+(k?40:-30),y,ph2*r*0.6,ph2*r*0.13,0,0,Math.PI*2);ctx.lineWidth=3;ctx.strokeStyle=`rgba(255,255,255,${0.6*(1-ph2)})`;ctx.stroke();}});};
// --- красивый телефон: статус-бар, обои, «печатает…», появление пузыря с пружиной, уведомление
const _chat4=chat;
chat=function(t,lt,sent){
 rr(250,300,580,1220,70);F('#141418',8);
 ctx.save();rr(274,330,532,1160,46);ctx.clip();const g=ctx.createLinearGradient(274,330,806,1490);g.addColorStop(0,'#FDE6EF');g.addColorStop(1,'#E6ECFF');ctx.fillStyle=g;ctx.fillRect(274,330,532,1160);
 for(let i=0;i<18;i++){ctx.save();ctx.translate(300+rnd(i+70)*480,500+rnd(i+71)*950);ctx.rotate(rnd(i)*3);ctx.font='34px serif';ctx.globalAlpha=0.12;ctx.fillText(['❤','✿','★'][i%3],0,0);ctx.restore();}
 // шапка
 const hg=ctx.createLinearGradient(274,330,806,480);hg.addColorStop(0,'#E06A8A');hg.addColorStop(1,'#C8507A');ctx.fillStyle=hg;ctx.fillRect(274,330,532,160);
 ctx.font='700 24px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(sent?'07:56':'23:51',300,362);ctx.textAlign='right';ctx.fillText('▂▄▆  ◔ 23%',790,362);
 circ(360,430,40);F('#F6D2B6',4);circ(350,422,5);circ(370,422,5);ctx.fillStyle='#141414';ctx.fill();P([[346,440],[360,448],[374,440]],false);ctx.lineWidth=3;ctx.strokeStyle='#141414';ctx.stroke();ell(360,398,40,18);ctx.fillStyle='#5A3A2A';ctx.fill();
 ctx.textAlign='left';ctx.font='800 40px Montserrat';ctx.fillStyle='#fff';ctx.fillText('Мама ❤',418,428);ctx.font='600 24px Montserrat';ctx.fillStyle='rgba(255,255,255,0.85)';
 const typing=!sent&&lt>0.05&&lt<0.6;ctx.fillText(typing?'печатает…':'в сети',418,462);
 // пузырь
 const msg=['Завтра в 8.','Остановка у школы.','Я заберу тебя.'];
 if(typing){rr(300,560,150,70,30);ctx.fillStyle='#fff';ctx.fill();for(let i=0;i<3;i++){circ(338+i*36,595-Math.abs(Math.sin(t*8+i))*10,9);ctx.fillStyle='#A8A8B4';ctx.fill();}}
 const pk=sent?1:clamp((lt-0.6)/0.35,0,1);if(pk>0){const sc=sent?1:backOut(pk);const bx=sent?340:300;ctx.save();ctx.translate(bx,560);ctx.scale(sc,sc);rr(0,0,440,240,34);ctx.fillStyle=sent?'#B6E8A8':'#FFFFFF';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(0,0,0,0.08)';ctx.stroke();
  ctx.font='700 38px Montserrat';ctx.fillStyle='#141414';ctx.textAlign='left';msg.forEach((m,i)=>ctx.fillText(m,30,64+i*58));ctx.restore();
  ctx.font='700 26px Montserrat';ctx.textAlign='right';ctx.fillStyle=sent?'#2B8ADF':'#6A6A72';ctx.fillText(sent?'23:51 ✓✓':'23:51',770,836);}
 if(sent){const rk=clamp((lt-0.3)/0.3,0,1);if(rk>0){ctx.save();ctx.translate(300,880);ctx.scale(backOut(rk),backOut(rk));rr(0,0,300,90,30);ctx.fillStyle='#fff';ctx.fill();ctx.font='700 34px Montserrat';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText('Хорошо 🥺',28,58);ctx.restore();}
  ctx.font='700 22px Montserrat';ctx.fillStyle='#8A8A92';ctx.textAlign='left';ctx.fillText('Прочитано',310,1000);}
 // поле ввода
 rr(290,1400,500,70,35);ctx.fillStyle='#fff';ctx.fill();ctx.font='600 26px Montserrat';ctx.fillStyle='#A8A8B4';ctx.textAlign='left';ctx.fillText('Сообщение…',320,1444);circ(750,1435,28);ctx.fillStyle='#E06A8A';ctx.fill();
 ctx.restore();rr(470,312,140,26,13);ctx.fillStyle='#0A0A0E';ctx.fill();glint(274,330,532,1160,t);
 glow(540,900,700,'255,190,220',0.12);};
// уведомление в спальне + свет телефона на лице
const _T1=T1;T1=function(t,lt){_T1(t,lt);if(t<4.2&&t>2.4){const k=backOut(clamp((t-2.4)/0.5,0,1));ctx.save();ctx.translate(540,lerp(-160,230,k));rr(-420,-80,840,160,40);ctx.fillStyle='rgba(250,250,255,0.95)';ctx.fill();circ(-340,0,46);F('#E06A8A',4);ctx.font='900 40px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('✉',-340,14);
 ctx.textAlign='left';ctx.font='800 34px Montserrat';ctx.fillStyle='#141414';ctx.fillText('Мама ❤',-270,-14);ctx.font='600 30px Montserrat';ctx.fillStyle='#5A5A66';ctx.fillText('Новое сообщение',-270,30);ctx.font='600 24px Montserrat';ctx.textAlign='right';ctx.fillText('сейчас',390,-14);ctx.restore();}};
SC[0][1]=T1;
let CT=0;const _render4=render;render=function(t){CT=t;_render4(t);};
const _cam4=cam;cam=function(z,fx,fy){_cam4(z,fx+Math.sin(CT*0.9)*5/z+Math.sin(CT*2.3)*2/z,fy+Math.cos(CT*0.7)*4/z);};
