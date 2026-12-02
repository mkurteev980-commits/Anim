let LIPX=__LIPX__;
function mix2(a,b,k){return {e:[lerp(a.e[0],b.e[0],k),lerp(a.e[1],b.e[1],k)],w:[lerp(a.w[0],b.w[0],k),lerp(a.w[1],b.w[1],k)],h:k>0.5?b.h:a.h};}
let LIP2={G:[],M:[]};

// ---------- КУХНЯ ----------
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

// ---------- ТЕКСТ: караоке ----------
// [начало, конец, 'текст', субтитр-группы через |]
const LINES=[
 [0.3,1.84,'ПАПА СМОТРИТ|НА МАМИН *КАРМАН.'],[2.05,3.53,'«ТВОЙ, *ГОВОРИШЬ?»'],
 [4.7,6.96,'МАМА *МОЛЧИТ.|ТЫ — ТОЖЕ.'],
 [8.1,10.38,'ОН ИДЁТ В ТВОЮ КОМНАТУ.|БЕЗ СПЕШКИ.'],
 [11.1,12.9,'МАТРАС.|*ВТОРОЙ ТЕЛЕФОН.'],[13.5,15.04,'«БЕЗ ТЕБЯ|НЕ *НАЧНЁМ»…'],[15.7,17.04,'«ЗНАЧИТ, *ДРУЗЬЯ.»'],
 [17.9,20.04,'НА ХОЛОДИЛЬНИКЕ — НОВОЕ ПРАВИЛО.'],[20.4,20.82,'*ПЯТОЕ.'],
 [22.6,25.26,'НОЧЬЮ ТЫ НЕ СПИШЬ.|И ВДРУГ ПОНИМАЕШЬ…'],
 [26.1,28.74,'В 21:02 ТЕБЕ ЗВОНИЛИ.|НЕ *КАТЯ.'],
 [29.1,30.1,'ЭТО БЫЛ *ТЁМА.'],[32.5,34.42,'«СПОКОЙНОЙ НОЧИ,|*СЕСТРЁНКА.»'],
 [36.1,37.8,'И ВДРУГ — *КРИК|ИЗ КУХНИ.'],[38.0,39.3,'ТЫ СМОТРИШЬ|В ЩЁЛКУ ДВЕРИ.'],[39.5,41.0,'«*ТВОЙ, ГОВОРИШЬ?!»'],[41.4,42.3,'«НЕ *НАДО!..»'],
 [44.0,45.4,'ПАПА *УДАРИЛ МАМУ.'],[45.8,47.5,'ТЫ ХВАТАЕШЬ КУРТКУ…|И *БЕЖИШЬ.'],[50.1,51.05,'ТЕЛЕФОН *ВИБРИРУЕТ.'],[51.3,52.25,'СООБЩЕНИЕ ОТ *ТЁМЫ.'],
];
const CH=[],CH_END=[];
LINES.forEach(([a,b,txt])=>{const groups=txt.split('|');const all=groups.join(' ').split(' ');const tot=all.reduce((s,w)=>s+w.replace('*','').length+2,0);let tt=a;const times=all.map(w=>{const t0=tt;tt+=(w.replace('*','').length+2)/tot*(b-a);return t0;});
 let wi=0;groups.forEach((g,gi)=>{const ws=g.split(' ');let cur=[],len=0;ws.forEach((w,k)=>{const L=w.replace('*','').length;if(cur.length&&len+L>15){CH.push(cur);CH_END.push(times[wi]-0.02);cur=[];len=0;}cur.push([times[wi++],w]);len+=L+1;});CH.push(cur);CH_END.push(gi<groups.length-1?times[wi]-0.02:b+0.3);});});
let SUB_Y=1180;
function drawSubs(t){let ci=-1;for(let i=0;i<CH.length;i++)if(t>=CH[i][0][0]-0.05&&t<CH_END[i])ci=i;if(ci<0)return;const ch=CH[ci];
 const pop=1+0.06*Math.exp(-(t-ch[0][0])*14);ctx.save();ctx.font='900 96px Montserrat, Inter, sans-serif';ctx.textBaseline='middle';ctx.lineJoin='round';
 const sp=ctx.measureText(' ').width;const items=ch.map(([ts,w])=>({ts,hot:w.startsWith('*'),tx:w.replace('*','')}));items.forEach(it=>it.w=ctx.measureText(it.tx).width);
 const lines=[[]];let lw=0;items.forEach(it=>{if(lw>0&&lw+sp+it.w>900){lines.push([]);lw=0;}lines[lines.length-1].push(it);lw+=(lw>0?sp:0)+it.w;});
 const y0=SUB_Y-(lines.length-1)*55;ctx.translate(540,SUB_Y);ctx.scale(pop,pop);ctx.translate(-540,-SUB_Y);
 lines.forEach((ln,li)=>{const tot=ln.reduce((a,it)=>a+it.w,0)+sp*(ln.length-1);let x=540-tot/2;const y=y0+li*110;
  ln.forEach(it=>{const on=t>=it.ts;ctx.textAlign='left';ctx.shadowColor='rgba(0,0,0,0.55)';ctx.shadowBlur=18;ctx.shadowOffsetY=4;ctx.lineWidth=12;ctx.strokeStyle='rgba(30,22,22,0.85)';ctx.strokeText(it.tx,x,y);ctx.shadowColor='transparent';
   ctx.fillStyle=on?(it.hot?'#F23B2E':'#FFFFFF'):'rgba(170,170,178,0.95)';ctx.fillText(it.tx,x,y);x+=it.w+sp;});});
 ctx.restore();}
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
const MOM={top:'#C9A88A',topT:'cardigan',inner:'#D98A9A',bot:'#5A4A5E',botT:'longskirt',tights:'#E3BC9A',shoe:'#3A2A2A',hair:'#5A3A2A',hairS:'bun',skin:'#EBC3A0',iris:'#4A78A8',lid:0.38,brow:'sad',mouth:'sad',lashes:true,earrings:true,wf:0.95};
const TEMA={top:'#7BC67E',topT:'tshirt',dino:true,bot:'#4A6A9A',botT:'shorts',shoe:'#E06A5A',sneaker:true,hair:'#8A5A3A',hairS:'messy',headS:1.18,look:[6,0],lid:0.05,brow:'up',mouth:'grin',freckles:true,blush:true,wf:0.9};
function momPhone(x,y,Hh,glow,t){const k=Hh/1100,px=x+56*0.95*k,py=y-1100*k+446*k;ctx.save();ctx.translate(px,py);ctx.rotate(0.1);rr(-20*k*2,-46*k*2,40*k*2,70*k*2,8*k*2);F('#2A2A34',3);rr(-15*k*2,-40*k*2,30*k*2,40*k*2,4);ctx.fillStyle=`rgba(160,215,255,${0.6+0.4*glow})`;ctx.fill();ctx.restore();
 rr(x+28*0.95*k,y-1100*k+440*k,56*k,46*k,6);ctx.fillStyle='#C9A88A';ctx.fill();ctx.lineWidth=3.5;ctx.strokeStyle=OL;ctx.stroke();
 if(glow>0){const g=ctx.createRadialGradient(px,py-30*k,5,px,py-30*k,160*k*2);g.addColorStop(0,`rgba(160,215,255,${0.45*glow})`);g.addColorStop(1,'rgba(160,215,255,0)');ctx.fillStyle=g;ctx.fillRect(px-400,py-400,800,800);}return [px,py];}


const RULES=[[4.95,'Отбой в 21:00'],[6.05,'Телефон — папе'],[7.3,'Никаких друзей'],[8.45,'Оценки — только «5»']];

function chatScreen(t,lt){ctx.fillStyle='#1E2030';ctx.fillRect(0,0,W,H);
 const sh=Math.sin(t*2)*4;ctx.save();ctx.translate(540,1010+sh);ctx.rotate(-0.04);
 rr(-360,-720,720,1460,70);F('#1B1B22',8);rr(-330,-690,660,1400,46);ctx.fillStyle='#F2F3F7';ctx.fill();
 rr(-330,-690,660,150,46);ctx.fillStyle='#fff';ctx.fill();ctx.fillRect(-330,-600,660,60);S([[-330,-540],[330,-540]],2,'#DDD');
 circ(-240,-605,44);F('#F2C14E',4);face(-240,-600,30,'#2A1E1A');ctx.font='900 48px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText('Катя',-180,-612);ctx.font='600 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#4CAF50';ctx.fillText('в сети',-180,-572);
 const msgs=[[22.0,'ты где???',0],[22.5,'ДР ЗАВТРА в 18:00!!',0],[23.7,'без тебя не начнём',0],[25.0,'придёшь?',0]];let y=-460;
 msgs.forEach(([ts,txt,me])=>{if(t<ts)return;const k=easeOut((t-ts)/0.25);ctx.save();ctx.globalAlpha=k;ctx.translate(0,(1-k)*30);ctx.font='700 46px Montserrat, Inter, sans-serif';const w=ctx.measureText(txt).width+60;rr(-300,y,w,88,30);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#D0D0D8';ctx.stroke();ctx.fillStyle='#141414';ctx.fillText(txt,-270,y+58);ctx.restore();y+=118;});
 if(t>22.5){const k=easeOut((t-22.6)/0.3);ctx.save();ctx.globalAlpha=k;ctx.translate(130,330);ctx.rotate(0.05);rr(-120,-40,240,150,16);F('#F28FA8',5);rr(-120,-90,240,60,16);F('#FFF3E0',5);for(let i=0;i<4;i++){S([[-80+i*55,-90],[-80+i*55,-140]],10,'#F2C14E');circ(-80+i*55,-150,10);ctx.fillStyle='#FFB020';ctx.fill();}ctx.restore();}
 ctx.restore();
 HSC_fists(t);}
function HSC_fists(t){fist(130,1700,Math.PI*0.35,-1,'#F1CDAE');fist(950,1700,Math.PI*0.65,1,'#F1CDAE');}


// ---------- СЦЕНЫ серии 2 ----------
function C1(t,lt){const glow=0.5+0.5*Math.sin(t*9);ctx.save();cam(lerp(2.9,3.2,ease(lt/4.6)),700,lerp(995,1010,ease(lt/4.6)));bgHall(t);dad(720,1840,1250,{pose:'phone',look:[-16,8],lid:0.62,squint:true,angry:1.4,turn:-1,tilt:-0.08*ease(lt/1.5)+Math.sin(t*1.6)*0.02,lean:-0.02*ease(lt/2),mouthOpen:LIPX.D[Math.floor(t*30)]||0},t);ctx.restore();ctx.fillStyle='rgba(140,0,0,0.2)';ctx.fillRect(0,0,W,H);vig(0.6,'0,0,0');
 tag(0.1,t,'СЕРИЯ 2',540,150,'#F23B2E');}
function C2(t,lt){ctx.save();cam(lerp(1.6,1.7,lt/3.4),420,1060);bgHall(t);
 const fz=Math.sin(t*7)*10;hero(250,1840,1000,Object.assign({},MOM,{look:lt>1.6?[12,4]:[4,8],lid:0.3,brow:'sad',mouth:'sad',tilt:-0.05+Math.sin(t*1.2)*0.03,arms:{l:{e:[-120,420],w:[-30+fz,330]},r:{e:[120,420],w:[30-fz,340+fz*0.5]}}}),t);momPhone(250,1840,1000,0.4+0.3*Math.sin(t*9),t);
 girl(560,1830,900,{pose:'clasp',look:lt%1.6<0.8?[-12,2]:[8,0],lid:0.1,mouth:'sad',shake:0.8,tilt:0.04},t);ctx.restore();vig(0.4);pulse2(t,0.25);}
function C3(t,lt){const k=clamp(lt/2.8,0,1);const x=lerp(820,240,k),bob=Math.abs(Math.sin(lt*7))*-10;ctx.save();cam(1.05,540,960);bgHall(t);
 girl(560,1830,860,{pose:'clasp',look:[lerp(14,-16,k),2],lid:0.1,mouth:'o',tilt:lerp(0.06,-0.08,k),shake:0.5},t);
 dad(x,1845,1050,{look:[-14,2],lid:0.5,angry:1.1,turn:-0.5,walk:lt<2.8?lt*6.5:undefined},t);ctx.restore();vig(0.4);
 if(Math.sin(lt*7)>0.95){}tag(8.1,t,'В ТВОЮ КОМНАТУ',540,150,'#B48AD9');}
function C4(t,lt){// комната: папа поднимает матрас
 const k=easeOut(clamp((lt-0.4)/0.6,0,1));ctx.save();cam(lerp(1.0,1.12,lt/2.2),560,1000);bgRoom(t,0.2+0.6*k);
 ctx.save();ctx.translate(60,1240);ctx.rotate(-0.35*k);rr(0,0,820,70,10);F('#F2ECE2',5);ctx.restore();
 dad(900,1840,1150,{look:[-16,10],lid:0.5,angry:1.2,turn:-0.8,lean:-0.05*k,arms:{l:mix2({e:[-138,470],w:[-144,660]},{e:[-230,420],w:[-330,300],h:'palm'},k)}},t);
 if(k>0.6){const g=ctx.createRadialGradient(480,1300,10,480,1300,300);g.addColorStop(0,'rgba(160,215,255,0.8)');g.addColorStop(1,'rgba(160,215,255,0)');ctx.fillStyle=g;ctx.fillRect(100,1000,760,600);rr(420,1270,120,60,8);F('#2A2A34',4);rr(430,1276,100,48,4);ctx.fillStyle='#9FD3FF';ctx.fill();}
 ctx.restore();vig(0.35,'0,0,20');}
function C4b(t,lt){chatScreen(Math.max(t,25.5),lt);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);const hs=Math.sin(t*30)*3;fist(150+hs,1740,Math.PI*0.35,-1,'#E6B894');fist(930-hs,1740,Math.PI*0.65,1,'#E6B894');ctx.save();ctx.translate(880,1500-((t*1.2)%1)*160);ctx.rotate(-0.6);rr(-20,-60,40,120,20);F('#E6B894',4);ctx.restore();
 tag(13.4,t,'ПАПА ЧИТАЕТ',540,150,'#E85A4A');}
function C4c(t,lt){ctx.save();cam(lerp(2.2,2.5,lt/2.4),700,1000);bgRoom(t,0.3);const kp=clamp((t-16.3)/0.25,0,1);dad(720,1840,1250,{pose:kp>0.05?'down':'phone',look:[-6,4],lid:0.6,angry:1.4,squint:true,tilt:Math.sin(t*2.2)*0.04,mouthOpen:LIPX.D[Math.floor(t*30)]||0,arms:kp>0.05?{r:mix2({e:[134,450],w:[40,520]},{e:[200,380],w:[150+Math.sin(t*16)*6,250],h:'point'},kp),l:{e:[-134,450],w:[-40,520]}}:null},t);ctx.restore();ctx.fillStyle='rgba(120,0,0,0.18)';ctx.fillRect(0,0,W,H);vig(0.55,'0,0,0');
}
function C5(t,lt){const R=[...RULES.map(r=>[0,r[1]]),[20.2,'Из дома — ни шагу']];ctx.save();cam(lerp(1.0,1.12,lt/4.7),540,900);
 ctx.fillStyle='#EBCB9E';ctx.fillRect(0,0,W,H);rr(90,-40,900,2000,40);F('#F4F6F8',8);rr(860,700,40,380,18);F('#C9CDD3',5);circ(200,200,46);F('#E06A5A',4);circ(800,180,40);F('#F2C14E',4);
 ctx.save();ctx.translate(500,830);ctx.rotate(-0.03);rr(-330,-470,660,940,8);ctx.fillStyle='#FFFDF6';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();
 ctx.strokeStyle='rgba(90,140,200,0.35)';ctx.lineWidth=3;for(let y=-340;y<460;y+=78){ctx.beginPath();ctx.moveTo(-300,y);ctx.lineTo(300,y);ctx.stroke();}
 circ(0,-480,30);F('#E06A5A',4);ctx.font='900 64px Montserrat, Inter, sans-serif';ctx.textAlign='center';ctx.fillStyle='#C62828';ctx.fillText('ПРАВИЛА ДОМА',0,-380);S([[-220,-350],[220,-350]],6,'#C62828');
 ctx.textAlign='left';R.forEach(([ts,txt],i)=>{if(t<ts)return;const last=i===4;const k=last?clamp((t-ts)/0.9,0,1):1;ctx.save();ctx.beginPath();ctx.rect(-300,-300+i*130-60,640*k,110);ctx.clip();ctx.font='700 66px Caveat';ctx.fillStyle=last?'#C62828':'#1E2A6A';ctx.fillText(`${i+1}. ${txt}`,-236,-260+i*130);ctx.restore();
  if(last&&k<1){ctx.save();ctx.translate(-236+560*k,-280+i*130);ctx.rotate(0.6);rr(-10,-80,20,90,6);F('#C62828',3);rr(-12,-120,24,44,6);F('#1E1E24',3);ctx.restore();}});
 ctx.restore();ctx.restore();vig(0.3);tag(17.9,t,'ХОЛОДИЛЬНИК',540,150,'#5AA0E8');if(t>20.4)pulse2(t,0.3);}
function C6(t,lt){ctx.save();cam(lerp(1.15,1.3,lt/3.5),520,1080);bgRoom(t,0);ctx.fillStyle='rgba(10,10,40,0.45)';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(790,1150);ctx.rotate(-Math.PI/2);girl(0,0,640,{pose:'clasp',look:[Math.sin(t*0.8)*8,-10],lid:blink(t,2)>0?1:0.1,mouth:'sad',tilt:Math.sin(t*0.9)*0.05},t);ctx.restore();{const ph=(t*0.7)%1;circ(250,1120+ph*60,6);ctx.fillStyle=`rgba(160,210,255,${1-ph})`;ctx.fill();}
 rr(330,1140,560,120,30);F('#6FB8A8',5);for(let x=370;x<860;x+=70){P([[x,1170],[x+24,1195],[x,1220],[x-24,1195]]);ctx.fillStyle='rgba(255,255,255,0.3)';ctx.fill();}
 ctx.restore();const mg=ctx.createLinearGradient(700,300,300,1500);mg.addColorStop(0,'rgba(190,210,255,0.25)');mg.addColorStop(1,'rgba(190,210,255,0)');ctx.fillStyle=mg;ctx.fillRect(0,0,W,H);vig(0.45,'0,0,20');tag(22.6,t,'НОЧЬ · 02:13',540,150,'#B48AD9');}
function C7(t,lt){// флешбэк: экран второго телефона
 ctx.fillStyle='#10131C';ctx.fillRect(0,0,W,H);const sh=Math.sin(t*40)*3;ctx.save();ctx.translate(540+sh,1000);ctx.rotate(-0.03);
 rr(-360,-720,720,1460,70);F('#1B1B22',8);rr(-330,-690,660,1400,46);ctx.fillStyle='#1E2A3A';ctx.fill();
 ctx.font='800 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9FB4CC';ctx.textAlign='center';ctx.fillText('ВХОДЯЩИЙ ВЫЗОВ',0,-500);
 circ(0,-280,140);F('#3A4A5E',5);const rev=t>=29.1;if(rev){face(0,-280,100,'#8A5A3A');}else{ctx.font='900 160px Montserrat, Inter, sans-serif';ctx.fillStyle='#9FB4CC';ctx.fillText('?',0,-220);}
 const k=rev?easeOut((t-29.1)/0.3):0;ctx.save();ctx.scale(1+0.25*k*Math.exp(-(t-29.1)*3),1+0.25*k*Math.exp(-(t-29.1)*3));ctx.font='900 110px Montserrat, Inter, sans-serif';ctx.fillStyle=rev?'#F23B2E':'#fff';ctx.fillText(rev?'ТЁМА':'• • •',0,10);ctx.restore();
 ctx.font='700 56px Montserrat, Inter, sans-serif';ctx.fillStyle='#9FB4CC';ctx.fillText('21:02',0,110);
 circ(-170,450,80);F('#E53935',5);circ(170,450,80);F('#4CAF50',5);S([[-200,450],[-140,450]],10,'#fff');S([[150,430],[190,470]],10,'#fff');
 ctx.restore();ctx.fillStyle='rgba(60,90,160,0.12)';ctx.fillRect(0,0,W,H);for(let y=0;y<H;y+=6){ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(0,y,W,2);}
 tag(26.1,t,'ВОСПОМИНАНИЕ · 21:02',540,150,'#FACC15');if(rev)pulse2(t,0.4);}
function C8(t,lt){const op=easeOut(clamp(lt/0.8,0,1));ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(540,0);const dw=lerp(0,560,op);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,214,140,0.9)');g.addColorStop(1,'rgba(255,170,90,0.6)');ctx.fillStyle=g;ctx.fillRect(-dw/2,120,dw,1800);ctx.restore();
 ctx.save();ctx.beginPath();ctx.rect(540-dw/2,120,dw,1800);ctx.clip();ctx.restore();
 if(op>0.3){const st=clamp((lt-0.4)/0.9,0,1),wv=clamp((t-33.6)/0.2,0,1);hero(540,lerp(1900,1980,st),lerp(1150,1260,st),Object.assign({},TEMA,{look:[0,4],lid:0.45,brow:'angry',mouth:'smirk',mouthOpen:LIPX.T[Math.floor(t*30)]||0,tilt:0.08+Math.sin(t*1.5)*0.03,walk:st>0&&st<1?lt*7:undefined,arms:{r:{e:[120,420],w:[60,330]},l:wv>0?mix2({e:[-112,440],w:[-118,606]},{e:[-170,230],w:[-200+Math.sin(t*14)*30,60],h:'palm'},wv):null}}),t);
  ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(60,40,40,0.55)';ctx.fillRect(0,0,W,H);ctx.restore();
  rr(540+50,1960-1240*1.0+330*1.127-40,70,110,10);F('#2A2A34',3);const pg=ctx.createRadialGradient(625,1180,10,625,1180,260);pg.addColorStop(0,'rgba(160,215,255,0.55)');pg.addColorStop(1,'rgba(160,215,255,0)');ctx.fillStyle=pg;ctx.fillRect(300,900,600,600);}
 vig(0.5,'0,0,0');pulse2(t,0.35);tag(32.4,t,'ТЁМА · ШЁПОТОМ',540,180,'#7BC67E');}
function C9(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ОТЕЦ-ТИРАН · СЕРИЯ 2',540,1220);ctx.restore();}
function pulse2(t,a){const ph=(t%0.62),b=Math.max(Math.exp(-ph*12),ph>0.18?Math.exp(-(ph-0.18)*12)*0.7:0);const g=ctx.createRadialGradient(540,960,350,540,960,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(200,20,20,${a*b})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
const SC=[[0,C1],[4.6,C2],[8.0,C3],[11.0,C4],[13.2,C4b],[15.4,C4c],[17.8,C5],[22.5,C6],[26.0,C7],[31.6,C8],[36.0,D1],[41.2,D2],[42.9,D2h],[43.9,D2m],[44.9,D2b],[45.6,D3],[47.9,D3b],[50.0,D4],[53.8,C9]];
const SUBY=[1640,1180,1180,1640,1180,1640,1660,1640,1660,1640,1640,1500,1500,1500,1050,1180,1180,1720,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ'],['700 72px Caveat','Отбой Папа 21'],['700 72px Caveat','abc 21']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
