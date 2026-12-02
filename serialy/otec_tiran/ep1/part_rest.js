let LIP2=__LIP2__;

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
 [0.25,3.31,'КАЖДЫЙ ВЕЧЕР В *ДЕВЯТЬ|ПАПА ПРОВЕРЯЕТ ТВОЙ *ТЕЛЕФОН.'],
 [3.5,4.7,'У ПАПЫ ЕСТЬ *ПРАВИЛА.'],
 [4.95,5.91,'ОТБОЙ В ДЕВЯТЬ.'],[6.05,7.15,'ТЕЛЕФОН — ПАПЕ.'],[7.3,8.3,'НИКАКИХ *ДРУЗЕЙ.'],[8.45,9.91,'ОЦЕНКИ — ТОЛЬКО *ПЯТЬ.'],
 [10.45,12.19,'СЕГОДНЯ ЗА УЖИНОМ|ОН *МОЛЧИТ.'],[12.4,13.58,'ЭТО ХУЖЕ, ЧЕМ *КРИК.'],
 [14.1,15.38,'«ЧЕТВЁРКА ПО *АЛГЕБРЕ?»'],[15.5,17.03,'«ПАП, Я *ИСПРАВЛЮ…»'],[17.12,18.24,'«Я НЕ *СПРАШИВАЛ.»'],
 [18.45,19.81,'НО У ТЕБЯ ЕСТЬ *СЕКРЕТ.'],[20.0,21.82,'ВТОРОЙ ТЕЛЕФОН.|ПОД *МАТРАСОМ.'],[22.0,23.5,'А В НЁМ — *ПРИГЛАШЕНИЕ.'],[23.7,24.86,'ДЕНЬ РОЖДЕНИЯ КАТИ.'],[25.0,25.5,'*ЗАВТРА.'],
 [26.1,27.3,'ДВАДЦАТЬ ОДИН *НОЛЬ-НОЛЬ.'],[27.75,28.25,'«*ТЕЛЕФОН.»'],
 [28.7,31.0,'ОН ЛИСТАЕТ.|МИНУТА. *ДВЕ.'],[31.3,33.04,'И ТУТ —|ИЗ ТВОЕЙ *КОМНАТЫ…'],
 [34.6,36.88,'«ЧТО. ЭТО. *БЫЛО?»'],[37.25,39.55,'«ЭТО *МОЙ.|Я ЕГО ТАМ ЗАБЫЛА.»'],
 [39.9,41.54,'МАМА НИКОГДА|НЕ *ВРЁТ ПАПЕ.'],[41.8,42.88,'ДО СЕГОДНЯШНЕГО *ДНЯ.'],
];
const CH=[],CH_END=[];
LINES.forEach(([a,b,txt])=>{const groups=txt.split('|');const all=groups.join(' ').split(' ');const tot=all.reduce((s,w)=>s+w.replace('*','').length+2,0);let tt=a;const times=all.map(w=>{const t0=tt;tt+=(w.replace('*','').length+2)/tot*(b-a);return t0;});
 let wi=0;groups.forEach((g,gi)=>{const ws=g.split(' ');const ch=ws.map(w=>[times[wi++],w]);CH.push(ch);CH_END.push(gi<groups.length-1?times[wi]-0.02:b+0.3);});});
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

// ---------- СЦЕНЫ ----------
function A1(t,lt){ctx.save();cam(lerp(1.0,1.05,lt/3.4),540,960);bgHall(t);girl(320,1830,900,{pose:'clasp',look:[8,2],lid:0.16},t);dad(760,1845,1050,{look:[-10,3],lid:0.45,angry:0.7},t);ctx.restore();vig();
 tag(0.2,t,'21:00 · ПРИХОЖАЯ',300,170,'#FACC15');tag(0.9,t,'ТВОЙ ПАПА',800,600,'#E85A4A');tag(1.2,t,'ТИРАН',800,680,'#5AA0E8');}
const RULES=[[4.95,'Отбой в 21:00'],[6.05,'Телефон — папе'],[7.3,'Никаких друзей'],[8.45,'Оценки — только «5»']];
function A2(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/7),540,900);
 ctx.fillStyle='#EBCB9E';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=46)for(let y=0;y<H;y+=46){ctx.strokeStyle='rgba(255,255,255,0.3)';ctx.strokeRect(x,y,46,46);}
 rr(90,-40,900,2000,40);F('#F4F6F8',8);ctx.fillStyle='rgba(0,0,0,0.06)';ctx.fillRect(700,-40,290,2000);rr(860,700,40,380,18);F('#C9CDD3',5);
 // магниты и фото
 circ(200,200,46);F('#E06A5A',4);S([[200,156],[214,136]],5,'#3E7A34');circ(800,180,40);F('#F2C14E',4);rr(150,1380,170,210,6);F('#fff',4);face(235,1460,38,'#6A4329');ctx.fillStyle='#A98BD9';ctx.fillRect(195,1500,80,70);
 rr(700,1300,150,190,6);F('#fff',4);face(775,1380,34,'#8A5A3A');ctx.fillStyle='#7BC67E';ctx.fillRect(740,1415,70,60);
 ctx.font='900 70px Montserrat, Inter, sans-serif';[['А','#E06A5A',640,1660],['Б','#5AA0E8',710,1690],['В','#F2C14E',780,1655]].forEach(([l,c,x,y])=>{ctx.lineWidth=10;ctx.strokeStyle=OL;ctx.strokeText(l,x,y);ctx.fillStyle=c;ctx.fillText(l,x,y);});
 // лист правил
 ctx.save();ctx.translate(500,780);ctx.rotate(-0.03);rr(-330,-430,660,860,8);ctx.fillStyle='#FFFDF6';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();
 ctx.strokeStyle='rgba(90,140,200,0.35)';ctx.lineWidth=3;for(let y=-300;y<420;y+=78){ctx.beginPath();ctx.moveTo(-300,y);ctx.lineTo(300,y);ctx.stroke();}S([[-250,-430],[-250,430]],3,'rgba(220,80,80,0.5)');
 circ(0,-440,30);F('#E06A5A',4);
 ctx.font='900 64px Montserrat, Inter, sans-serif';ctx.textAlign='center';ctx.fillStyle='#C62828';ctx.fillText('ПРАВИЛА ДОМА',0,-340);S([[-220,-310],[220,-310]],6,'#C62828');
 ctx.textAlign='left';RULES.forEach(([ts,txt],i)=>{if(t<ts)return;const k=clamp((t-ts)/0.5,0,1);ctx.save();ctx.beginPath();ctx.rect(-300,-260+i*130-60,620*k,110);ctx.clip();ctx.font='700 66px Caveat';ctx.fillStyle='#1E2A6A';ctx.fillText(`${i+1}. ${txt}`,-236,-220+i*130);ctx.restore();});
 if(t>9.9){const k=clamp((t-9.9)/0.4,0,1);ctx.globalAlpha=k;ctx.font='700 64px Caveat';ctx.fillStyle='#1E2A6A';ctx.textAlign='right';ctx.fillText('— Папа',270,380);ctx.globalAlpha=1;}
 ctx.restore();ctx.restore();vig(0.25);tag(3.6,t,'ХОЛОДИЛЬНИК',540,150,'#5AA0E8');}
function A3(t,lt){ctx.save();cam(lerp(1.0,1.05,lt/3.7),540,1000);bgKitchen(t);lampTop(t);
 dad(540,2000,1150,{look:[0,6],lid:0.55,angry:0.9},t);
 girl(200,2080,1000,{pose:'down',look:[10,0],lid:0.2},t);hero(880,2080,1000,Object.assign({},MOM,{look:[-8,4]}),t);hero(370,1890,640,Object.assign({},TEMA,{look:[-6,0],mouth:'flat'}),t);
 table(1460);plate(200,1540,true);plate(540,1520,true);plate(880,1540,true);plate(380,1560,true);ell(700,1500,60,30);F('#E06A5A',4);rr(650,1440,100,60,10);F('#E06A5A',4);rr(150,1480,90,30,10);F('#E8B04A',3);
 ctx.restore();vig(0.3);tag(10.4,t,'УЖИН',540,150,'#F2C14E');
 if(lt>1.5){const ph=(t*1)%1;ctx.save();ctx.globalAlpha=0.8*(1-ph);ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('тик',760+ph*20,520-ph*30);ctx.restore();}}
function A4(t,lt){const ph=t<15.4?0:(t<17.08?1:2);ctx.save();
 if(ph===1){cam(1.7,320,1480);}else cam(1.65,540,1270);
 bgKitchen(t);lampTop(t);
 dad(540,2000,1150,{look:ph===1?[-14,4]:[-12,6],lid:0.5,angry:1.1,mouthOpen:lipD(t)},t);
 girl(200,2080,1000,{pose:'down',look:[12,-2],lid:0.12,mouth:LIP2.G[Math.floor(t*30)]>0.15?'o':'sad'},t);hero(880,2080,1000,Object.assign({},MOM,{look:[-10,2],lid:0.45}),t);hero(370,1890,640,Object.assign({},TEMA,{look:[-12,0],mouth:ph===2?'grin':'flat'}),t);
 table(1460);plate(200,1540,true);plate(540,1520,true);plate(880,1540,true);plate(380,1560,true);
 ctx.restore();vig(0.4,'40,0,0');
}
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
function A5(t,lt){if(t<22.0){ctx.save();cam(lerp(1.0,1.15,lt/3.6),540,1000);bgRoom(t,0.1);girl(560,1830,1000,{pose:t>20.0?'phone':'clasp',look:t>20?[0,12]:[-10,4],lid:0.16},t);
  if(t>19.9&&t<20.4){const k=(t-19.9)/0.5;ctx.fillStyle=`rgba(255,255,255,${0.3*(1-k)})`;ctx.fillRect(0,0,W,H);}ctx.restore();vig(0.3,'0,0,20');tag(18.4,t,'ТВОЯ КОМНАТА',540,150,'#B48AD9');
  if(t>20.0){ctx.save();ctx.strokeStyle='#F23B2E';ctx.lineWidth=8;ctx.setLineDash([22,14]);ell(560,1290,190,60);ctx.stroke();ctx.setLineDash([]);ctx.restore();}}
 else{chatScreen(t,lt);tag(22.0,t,'ВТОРОЙ ТЕЛЕФОН',540,150,'#4CAF50');}}
function A6(t,lt){const r=easeOut((t-27.6)/0.35);ctx.save();if(t<27.5)cam(lerp(1.0,1.05,lt),540,960);else cam(1.6,640,980);bgHall(t);
 if(t<27.5){girl(320,1830,900,{pose:'clasp',look:[8,2],lid:0.16},t);dad(760,1845,1050,{look:[-10,3],lid:0.45,angry:0.8},t);}else dad(700,1840,1250,{pose:'reach',reach:r,look:[-12,4],lid:0.5,angry:1,mouthOpen:lipD(t)},t);
 ctx.restore();vig(t<27.5?0.35:0.45,t<27.5?'20,10,10':'40,0,0');if(t<27.5){ctx.save();ctx.font='900 140px "DejaVu Sans Mono", monospace';ctx.textAlign='center';ctx.lineWidth=20;ctx.strokeStyle='#221A1A';ctx.strokeText('21:00',540,560);ctx.fillStyle='#FACC15';ctx.fillText('21:00',540,560);ctx.restore();}}
function A7(t,lt){ctx.save();cam(lerp(1.25,1.32,lt/2.5),560,1060);bgHall(t);girl(250,1830,1080,{pose:'clasp',look:[10,4],lid:0.1},t);dad(720,1840,1250,{pose:'phone',look:[0,10],lid:0.55,angry:0.5},t);ctx.restore();vig(0.45);
 ctx.save();ctx.font='800 76px "DejaVu Sans Mono", monospace';ctx.textAlign='center';const sec=Math.floor(lt*50);const tx=`21:0${1+Math.min(1,Math.floor(lt))}:${String(sec%60).padStart(2,'0')}`;ctx.lineWidth=10;ctx.strokeStyle='#221A1A';ctx.strokeText(tx,540,1700);ctx.fillStyle='#FACC15';ctx.fillText(tx,540,1700);ctx.restore();}
function A8(t,lt){const bz=t>33.2?Math.max(0,Math.sin((t-33.2)*28)):0;const pulse=t>33.2?(0.5+0.5*bz):0.08+0.04*Math.sin(lt*3);const sh=t>33.2?Math.sin(t*95)*7:0;
 ctx.save();cam(lerp(1.05,1.3,ease(lt/2.2)),540+sh,1000);bgRoom(t,pulse);ctx.restore();
 if(t>33.2){ctx.save();ctx.strokeStyle=`rgba(255,255,255,${0.7*bz})`;ctx.lineWidth=7;[-1,1].forEach(s=>{for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(540,1330,120+i*50,s>0?-0.5:Math.PI-0.5,s>0?0.5:Math.PI+0.5);ctx.stroke();}});ctx.restore();burst(t-33.25,540,860,'БЗЗЗ!');}
 vig(0.35,'0,0,10');tag(31.3,t,'ТВОЯ КОМНАТА',540,150,'#B48AD9');}
function A9(t,lt){const tr=ease(lt/0.6);ctx.save();cam(2.3,700,1010);bgHall(t);dad(720,1840,1250,{pose:'phone',look:[lerp(0,-14,tr),lerp(10,0,tr)],lid:lerp(0.55,0.62,tr),squint:true,angry:1.2,turn:-tr,mouthOpen:lipD(t)},t);ctx.restore();
 ctx.fillStyle='rgba(140,0,0,0.18)';ctx.fillRect(0,0,W,H);vig(0.6,'0,0,0');}
function A10(t,lt){const k=easeOut(lt/0.6);ctx.save();cam(1.05,540,960);bgHall(t);
 hero(lerp(-120,250,k),1840,1000,Object.assign({},MOM,{look:[10,2],lid:0.3,brow:'calm',mouth:'flat',mouthOpen:LIP2.M[Math.floor(t*30)]||0}),t);momPhone(lerp(-120,250,k),1840,1000,0,t);
 girl(560,1830,900,{pose:'clasp',look:[-10,2],lid:0.1,mouth:'o'},t);dad(850,1845,1050,{pose:'phone',look:[-14,2],lid:0.5,angry:1.1,turn:-0.6},t);ctx.restore();vig(0.35);
 tag(37.1,t,'МАМА',250,700,'#E85A4A');}
function A11(t,lt){const lk=t<41.6?0:1;ctx.save();cam(lerp(1.6,1.7,lt/3.8),420,1060);bgHall(t);
 hero(250,1840,1000,Object.assign({},MOM,{look:lk?[12,4]:[4,0],lid:0.35,brow:'sad',mouth:'flat'}),t);momPhone(250,1840,1000,0,t);
 girl(560,1830,900,{pose:'clasp',look:[-12,2],lid:0.12,mouth:'sad'},t);ctx.restore();vig(0.4);}
function A12(t,lt){// папа замечает телефон в кармане мамы
 const ph=lt<1.5?0:1;const glow=0.5+0.5*Math.sin(t*9);ctx.save();
 if(ph===0){cam(lerp(1.6,2.6,ease(lt/1.2)),lerp(420,298,ease(lt/1.2)),lerp(1150,1240,ease(lt/1.2)));bgHall(t);hero(250,1840,1000,Object.assign({},MOM,{look:[12,4],lid:0.35,mouth:'flat'}),t);const [px,py]=momPhone(250,1840,1000,glow,t);
  girl(560,1830,900,{pose:'clasp',look:[-12,2],lid:0.12},t);ctx.restore();vig(0.5,'0,0,0');
  if(lt>1.15){const k=clamp((lt-1.15)/0.3,0,1);ctx.save();ctx.strokeStyle='#F23B2E';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(540,975,150,190,0,-Math.PI/2,-Math.PI/2+Math.PI*2*k);ctx.stroke();ctx.restore();}
  tag(43.9,t,'ТЕЛЕФОН МАМЫ — В КАРМАНЕ',540,360,'#F23B2E');}
 else{cam(3.0,700,995);bgHall(t);dad(720,1840,1250,{pose:'phone',look:[-16,8],lid:0.66,squint:true,angry:1.4,turn:-1},t);ctx.restore();ctx.fillStyle='rgba(140,0,0,0.22)';ctx.fillRect(0,0,W,H);vig(0.65,'0,0,0');
  tag(45.2,t,'ПАПА ЭТО ВИДЕЛ?',540,1500,'#F23B2E');}}
function A13(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — ЗАВТРА',540,1110);
 ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ОТЕЦ-ТИРАН · СЕРИЯ 1',540,1220);ctx.restore();}
const SC=[[0,A1],[3.4,A2],[10.3,A3],[14.0,A4],[18.3,A5],[26.0,A6],[28.55,A7],[31.2,A8],[34.4,A9],[37.0,A10],[39.75,A11],[43.6,A12],[47.4,A13]];
const SUBY=[1180,1660,1720,1720,1180,1180,1180,1180,1180,1660,1180,1180,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];SC[i][1](t,lt);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=(i===4&&t>=22.0)?1640:SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ'],['700 72px Caveat','Отбой Папа 21'],['700 72px Caveat','abc 21']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
