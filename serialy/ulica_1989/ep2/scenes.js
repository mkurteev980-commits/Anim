// ---------- СЕРИЯ 2: ПРЕДМЕТЫ ----------
const PAL={top:'#C86A2A',topT:'jacket',inner:'#2A2A30',stripes:'#2A2A30',bot:'#2A3446',shoe:'#141414',hair:'#E0C080',hairS:'flattop',head:'round',eyeS:'dot',nose:'round',skin:'#F6CCB0',brow:'calm',mouth:'grin',ears:true,hat:'ushanka',hatC:'#5A4A3A',furC:'#8A7A6A',wf:1.1};
const KIRZA_N=H_({top:'#1E1E24',stripes:'#3A3A40',bot:'#1A1A1E',shoe:'#2A2A30',sneaker:false,hatC:'#1A1A1E'},KIRZA);
function envelope(x,y,a,s,open){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);rr(-110,-70,220,140,6);F('#D8C08A',4);if(open){P([[-110,-70],[0,-170],[110,-70]]);F('#C8B07A',4);}else{P([[-110,-70],[0,10],[110,-70]],false);ctx.lineWidth=4;ctx.strokeStyle='#8A7040';ctx.stroke();}rr(-30,20,60,20,3);ctx.fillStyle='#C83A3A';ctx.fill();ctx.restore();}
function key(x,y,a,s,tag,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);circ(0,0,22);F(col||'#C8B04A',4);circ(0,0,8);ctx.fillStyle='#2A2222';ctx.fill();rr(18,-6,70,12,3);F(col||'#C8B04A',3);rr(66,6,8,14,2);F(col||'#C8B04A',2);rr(78,6,8,10,2);F(col||'#C8B04A',2);
 if(tag){S([[-20,-10],[-46,-40]],3,'#8A8A8A');rr(-90,-80,64,46,6);F('#F4F2EE',3);ctx.font='900 28px Montserrat';ctx.fillStyle='#C83A3A';ctx.textAlign='center';ctx.fillText(tag,-58,-46);}ctx.restore();}
function bulb(x,y,t,flick){S([[x,0],[x,y-30]],3,'#2A2A30');rr(x-12,y-34,24,20,3);F('#6A6A70',2);const on=!flick||Math.sin(t*37)+Math.sin(t*13)>-1.2;circ(x,y,20);ctx.fillStyle=on?'#FFF0B0':'#6A6450';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();if(on)lampLight(x,y+40,560,0.45);return on;}
function bgBack(t){cached('back',()=>{ctx.fillStyle='#3A3A44';ctx.fillRect(0,0,W,H);
 for(let y=0;y<1460;y+=40)for(let x=-((y/40)%2)*45;x<W;x+=90){rr(x+3,y+3,84,34,3);ctx.fillStyle=['#5A4A4A','#4E4040','#64504A'][(x/90+y/40|0)%3&3]||'#5A4A4A';ctx.fill();}
 // ящики с кассетами
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){rr(40+i*150,1000-j*130,140,120,4);F(['#8A6A3A','#7A5A2A','#9A7A4A'][(i+j)%3],4);for(let k=0;k<4;k++){rr(52+i*150+k*32,980-j*130,26,40,2);F('#1A1A1E',2);}ctx.font='800 18px Montserrat';ctx.fillStyle='#2A1A10';ctx.textAlign='center';ctx.fillText('VHS',110+i*150,1060-j*130);}
 // груша, турник
 S([[860,0],[860,500]],5,'#2A2A30');rr(800,500,120,320,50);F('#8A2A2A',6);S([[800,600],[920,600]],4,'rgba(0,0,0,0.3)');rr(830,480,60,30,6);F('#2A2A30',3);
 rr(560,180,8,500,2);ctx.fillStyle='#2A2A30';ctx.fill();
 // плакат, календарь, гантели
 ctx.save();ctx.translate(640,420);ctx.rotate(0.05);rr(-100,-140,200,280,4);F('#F2E6B0',4);circ(0,-30,60);ctx.fillStyle='#C83A3A';ctx.fill();ctx.font='900 30px Montserrat';ctx.fillStyle='#141418';ctx.textAlign='center';ctx.fillText('БОКС',0,90);ctx.restore();
 for(let i=0;i<3;i++){rr(700+i*90,1400,60,30,8);F('#3A3A40',3);circ(700+i*90,1415,22);F('#2A2A30',3);circ(760+i*90,1415,22);F('#2A2A30',3);}
 // стол с картами и банкой
 rr(560,1240,480,30,6);F('#6A4A2A',5);rr(580,1270,20,200,3);F('#5A3A20',3);rr(1000,1270,20,200,3);F('#5A3A20',3);
 for(let i=0;i<5;i++){ctx.save();ctx.translate(640+i*50,1232);ctx.rotate(-0.3+i*0.15);rr(-20,-28,40,56,4);F('#F4F2EE',2);ctx.restore();}rr(900,1160,70,80,10);F('rgba(200,220,180,0.6)',4);
 ctx.fillStyle='#2A2420';ctx.fillRect(0,1460,W,H-1460);for(let i=0;i<12;i++){ell(rnd(i+900)*W,1500+rnd(i+901)*400,80,10);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();}});
 bulb(380,320,t,false);}
function bgStair(t){cached('stair',()=>{ctx.fillStyle='#E8E0C8';ctx.fillRect(0,0,W,700);ctx.fillStyle='#3A7A5A';ctx.fillRect(0,700,W,800);S([[0,700],[W,700]],8,'#2A5A40');
 // надписи
 ctx.save();ctx.translate(80,860);ctx.rotate(-0.08);ctx.font='900 54px Montserrat';ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fillText('КИНО',0,0);ctx.restore();
 ctx.save();ctx.translate(640,1000);ctx.rotate(0.05);ctx.font='800 40px Montserrat';ctx.fillStyle='rgba(20,20,20,0.6)';ctx.fillText('СВЕТА — ДУРА',0,0);ctx.restore();
 ctx.save();ctx.translate(120,1300);ctx.font='900 44px Montserrat';ctx.fillStyle='rgba(242,200,58,0.8)';ctx.fillText('КИРПИЧНЫЕ',0,0);ctx.restore();
 // почтовые ящики
 rr(600,760,420,220,4);F('#5A6A8A',5);for(let r=0;r<3;r++)for(let c=0;c<5;c++){rr(612+c*82,772+r*68,72,58,3);F('#6A7A9A',3);ctx.font='700 18px Montserrat';ctx.fillStyle='#F4F2EE';ctx.textAlign='center';ctx.fillText(String(r*5+c+27),648+c*82,792+r*68);rr(626+c*82,800+r*68,44,6,2);ctx.fillStyle='#2A2A30';ctx.fill();}
 // окно на лестнице
 rr(140,180,300,380,6);F('#E8E4DA',6);rr(156,196,268,348,2);ctx.fillStyle='#24305A';ctx.fill();S([[290,196],[290,544]],6,'#E8E4DA');for(let i=0;i<20;i++){circ(160+rnd(i+20)*260,200+rnd(i+21)*340,2);ctx.fillStyle='#fff';ctx.fill();}
 // батарея
 rr(160,600,280,90,10);F('#D8D4CC',4);for(let i=0;i<8;i++)S([[180+i*34,606],[180+i*34,684]],4,'#B8B4AC');
 // перила и ступени
 for(let i=0;i<7;i++){P([[600+i*70,1500-i*70],[1080,1500-i*70],[1080,1460-i*70],[640+i*70,1460-i*70]]);F('#8A8478',3);}
 S([[600,1420],[1080,940]],12,'#6A3A2A');for(let i=0;i<7;i++)S([[620+i*68,1500-i*68],[620+i*68,1400-i*68]],5,'#2A2A30');
 ctx.fillStyle='#8A8478';ctx.fillRect(0,1500,W,H-1500);for(let x=0;x<W;x+=80)for(let y=1500;y<H;y+=80){if(((x+y)/80)%2<1){ctx.fillStyle='#A09888';ctx.fillRect(x,y,80,80);}}
 // окурки, газета
 for(let i=0;i<6;i++){rr(rnd(i+70)*W,1560+rnd(i+71)*300,20,6,2);ctx.fillStyle='#E8E4DA';ctx.fill();}rr(820,1700,160,100,4);F('#E8E4DA',3);for(let i=0;i<5;i++)S([[835,1720+i*16],[965,1720+i*16]],3,'#9A9690');});
 return bulb(540,140,t,true);}
function bgHall(t,open){cached('hall2',()=>{ctx.fillStyle='#4A3A5A';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=70){S([[x,0],[x,1420]],3,'rgba(255,255,255,0.05)');for(let y=40;y<1420;y+=140){circ(x+35,y+((x/70)%2)*70,7);ctx.fillStyle='rgba(255,220,180,0.12)';ctx.fill();}}
 // вешалка, зеркало, тумбочка, телефон
 rr(40,260,240,20,4);F('#6A4A2A',3);[[70,'#2A3446'],[140,'#2E7A7A'],[210,'#3A3A3A']].forEach(([x,c],i)=>{P([[x-30,286],[x+30,286],[x+40,600+i*20],[x-40,600+i*20]]);F(c,4);});
 rr(50,420,0,0,0);rr(820,320,200,300,90);F('#C8B080',6);rr(838,338,164,264,80);ctx.fillStyle='#2A3448';ctx.fill();
 rr(780,1100,260,320,6);F('#7A5A3A',5);rr(840,1020,130,80,10);F('#C83A3A',4);circ(905,1060,26);F('#F4F2EE',3);
 rr(40,1300,140,120,6);for(let i=0;i<3;i++){P([[60+i*40,1420],[50+i*40,1360],[90+i*40,1360],[96+i*40,1420]]);F(['#3A3A3A','#7A3A2A','#C8A060'][i],3);}
 ctx.fillStyle='#5A3A2A';ctx.fillRect(0,1420,W,H-1420);for(let i=0;i<8;i++)S([[0,1460+i*60],[W,1460+i*60]],3,'rgba(0,0,0,0.2)');
 ell(540,1700,360,90);ctx.fillStyle='#8A2A3A';ctx.fill();ell(540,1700,300,70);ctx.lineWidth=6;ctx.strokeStyle='#C8A060';ctx.stroke();});
 // дверь, обитая дерматином
 const dx=340,dy=280,dw=400,dh=1140;ctx.fillStyle='#141016';ctx.fillRect(dx,dy,dw,dh);
 if(open>0){const g=ctx.createLinearGradient(dx,dy,dx,dy+dh);g.addColorStop(0,'#F2E6B0');g.addColorStop(1,'#C8B880');ctx.fillStyle=g;ctx.fillRect(dx,dy,dw*open,dh);}
 ctx.save();ctx.translate(dx+dw,dy);ctx.scale(1-open*0.85,1);rr(-dw,0,dw,dh,4);F('#6A2A2A',6);for(let r=0;r<9;r++)for(let c=0;c<4;c++){const sx=-dw+50+c*100,sy=60+r*120;circ(sx,sy,7);ctx.fillStyle='#D8B45A';ctx.fill();S([[sx,sy],[sx+50,sy+60]],2,'rgba(0,0,0,0.3)');S([[sx+100,sy],[sx+50,sy+60]],2,'rgba(0,0,0,0.3)');}
 circ(-dw+200,300,14);F('#2A2A30',3);circ(-dw+200,300,6);ctx.fillStyle='#F2E6B0';ctx.fill();rr(-60,520,30,100,8);F('#C8B04A',3);rr(-70,640,50,70,6);F('#C8B04A',3);circ(-45,670,8);ctx.fillStyle='#2A2222';ctx.fill();
 ctx.font='900 40px Montserrat';ctx.fillStyle='#D8B45A';ctx.textAlign='center';ctx.fillText('31',-dw/2,200);ctx.restore();}
// ---------- СЦЕНЫ ----------
function V1(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/7)),540,1150);bgYard(t);dog(lerp(1200,-200,lt/7),1470,t,0.5);
 const x0=lerp(-160,420,ease(clamp(lt/4.2,0,1))),wk=lt<4.2?lt*6.5:undefined;
 // те трое расступаются
 const step=ease(clamp((t-4.6)/0.8,0,1));
 hero(lerp(820,1000,step),1870,940,H_({look:t>4.6?[-12,8]:[-12,0],lid:t>4.6?0.5:0.2,brow:t>4.6?'sad':'angry',mouth:'flat',arms:armsAt([[0,'cross'],[4.6,'pockets',0.5]],lt)},TH1),t);
 hero(lerp(680,1180,step),1900,900,H_({look:[-12,6],mouth:'flat',brow:t>4.6?'sad':'calm',arms:armsAt([[0,'pockets']],lt)},TH3),t);
 hero(x0-200,1880,800,H_({look:[12,0],walk:wk,mouth:'grin',arms:armsAt([[0,'pockets']],lt)},PAL),t);
 hero(x0+170,1890,820,H_({look:[14,0],walk:wk,mouth:'grin',arms:armsAt([[0,'pockets'],[4.8,'thumbs',0.3]],lt)},KIRZA),t);
 hero(x0,1900,860,H_({look:t>4.6?[14,2]:[6,4],walk:wk,brow:'calm',mouth:t>5.0?'smirk':'flat',arms:armsAt([[0,'pockets']],lt)},LESHA),t);
 snowFall(t,90,130,false);ctx.restore();snowFall(t,12,260,true);vig(0.4,'10,10,40');
 if(t<2.6){const k=easeOut(clamp(t/0.4,0,1))*clamp((2.6-t)/0.3,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 120px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('УЛИЦА',540,360);ctx.fillStyle='#fff';ctx.fillText('УЛИЦА',540,360);rr(300,400,480,90,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 2',540,468);ctx.restore();}
 tag(2.7,t,'НЕДЕЛЮ СПУСТЯ',540,150,'#9AD4FF');}
function V2(t,lt){ctx.save();cam(t<10.3?lerp(1.0,1.08,lt/3.3):lerp(1.15,1.25,(t-10.3)/3.1),t<10.3?540:420,t<10.3?1100:1050);bgBack(t);
 const give=ease(clamp((t-7.6)/0.6,0,1)),taken=t>9.0;
 hero(780,1890,1080,H_({look:[-12,4],brow:'angry',mouth:'smirk',mouthOpen:lip('B'),arms:armsAt([[0,'cross'],[7.6-7.0,'reachL',0.4],[9.2-7.0,'cross',0.4]],lt)},BATON),t);
 hero(320,1900,860,H_({look:t>10.3?[0,8]:[12,0],brow:'sad',mouth:t>12.4?'o':'flat',arms:armsAt([[0,'down'],[8.6-7.0,'money',0.4]],lt)},LESHA),t);
 let ex,ey;if(!taken){[ex,ey]=HP(780,1890,1080,[lerp(-80,-430,give),lerp(600,500,give)]);}else{[ex,ey]=HP(320,1900,860,[10,460]);}
 const sh=t>12.3&&t<12.9?Math.sin(t*60)*10:0;envelope(ex+sh,ey,taken?0.05:-0.1,taken?0.9:0.8,false);
 if(t>12.3&&t<13.0)for(let i=0;i<4;i++){const a=i*1.6;S([[ex+Math.cos(a)*120,ey+Math.sin(a)*80],[ex+Math.cos(a)*160,ey+Math.sin(a)*110]],5,'#F2D23A');}
 ctx.restore();vig(0.5,'20,10,0');tag(7.1,t,'ПОДСОБКА ВИДЕОСАЛОНА',540,150,'#F2C83A');}
function V3(t,lt){if(t>=21.0)return V3c(t,lt);if(t>=18.7)return V3b(t,lt);
 ctx.save();cam(lerp(1.05,1.2,ease(lt/5.3)),540,1150);const on=bgStair(t);
 const op=t>15.0;hero(540,1900,900,H_({look:[0,10],lid:0.2,brow:t>16.1?'up':'sad',mouth:t>16.1?'o':'flat',arms:armsAt([[0,'money']],lt)},LESHA),t);
 const [ex,ey]=HP(540,1900,900,[10,450]);envelope(ex,ey,0,0.8,op);
 if(t>16.1){const k=easeOut(clamp((t-16.1)/0.4,0,1));for(let i=0;i<5;i++)key(ex-60+i*30,ey-40-k*(60+i*10),-0.8+i*0.35,0.8,null,['#C8B04A','#B8B8C0','#C8B04A','#D8A040','#B8B8C0'][i]);}
 if(t>17.6){const k=easeOut(clamp((t-17.6)/0.4,0,1));ctx.save();ctx.translate(ex+80,ey-100-k*100);ctx.rotate(0.1);rr(-80,-100,160,200,4);F('#F4F2EE',3);for(let i=0;i<5;i++)S([[-60,-70+i*36],[60,-70+i*36]],3,'#5A6A9A');ctx.restore();}
 if(!on){ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(0,0,W,H);}
 ctx.restore();vig(0.5,'10,10,0');tag(13.5,t,'ПОДЪЕЗД',540,150,'#7AD46A');}
function V3b(t,lt){// крупно список
 ctx.save();cam(lerp(1.0,1.12,ease((t-18.7)/2.3)),540,960);ctx.fillStyle='#3A7A5A';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(540,900);ctx.rotate(-0.04);rr(-400,-520,800,1040,10);F('#F4F2EE',6);for(let i=0;i<13;i++)S([[-370,-420+i*74],[370,-420+i*74]],3,'#9AB4D8');S([[-300,-520],[-300,520]],3,'#E8A0A0');
 ctx.font='700 64px Caveat, cursive';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';ctx.fillText('Адреса:',-280,-440);
 const L=['1. Садовая 12, кв. 4','2. Ленина 8, кв. 17','3. Заводская 5, кв. 31','4. Мира 21, кв. 9'];L.forEach((s,i)=>{ctx.fillStyle=i===2&&t>20.15?'#C83A3A':'#2A3A7A';ctx.fillText(s,-280,-300+i*150);});
 ctx.fillText('— чт, 2:00',-280,320);
 if(t>20.15){const k=easeOut(clamp((t-20.15)/0.35,0,1));ctx.save();ctx.lineWidth=12;ctx.strokeStyle='#E8302A';ctx.beginPath();ctx.ellipse(60,-15,380,80,-0.02,0,Math.PI*2*k);ctx.stroke();ctx.restore();}
 ctx.restore();// пальцы держат лист
 [[150,1450],[930,1450]].forEach(([x,y],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(i?-0.3:0.3);rr(-50,-90,100,150,40);F(LESHA.skin,5);rr(-90,40,180,300,40);F(LESHA.top,6);ctx.restore();});
 ctx.restore();vig(0.5);if(t>20.15)pulse2(t,0.45);}
function V3c(t,lt){// рука вытаскивает ключ с биркой 31
 ctx.save();cam(1.05,540,1000);bgStair(t);ctx.fillStyle='rgba(20,30,20,0.35)';ctx.fillRect(0,0,W,H);
 envelope(540,1250,0.05,2.2,true);for(let i=0;i<4;i++)key(380+i*90,1110,-0.6+i*0.3,1.2,null,['#C8B04A','#B8B8C0','#D8A040','#B8B8C0'][i]);
 const k=ease(clamp((t-21.3)/0.8,0,1)),kp=ease(clamp((t-22.6)/0.6,0,1));const kx=lerp(560,860,kp),ky=lerp(1100,lerp(760,1700,kp),k>0?1:0)-k*300*(1-kp);
 key(kx,ky,lerp(0.2,-1.2,k),1.8,'31','#D8B45A');
 ctx.save();ctx.translate(kx+30,ky+40);ctx.rotate(-0.4);rr(-60,-40,120,160,50);F(LESHA.skin,5);rr(-90,100,180,600,40);F(LESHA.top,6);ctx.restore();
 if(t>23.0){const c=ease(clamp((t-23.0)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${c*0.4})`;ctx.fillRect(0,0,W,H);}
 ctx.restore();vig(0.5);}
function V4(t,lt){ctx.save();const z=t<28?lerp(1.05,1.12,lt/3.6):lerp(1.15,1.3,ease(clamp((t-28)/2.4,0,1)));cam(z,t<28?400:300,1150);bgSalon(t);
 const up=t>=29.6;hero(250,1460,860,H_({look:t<26.6?[0,12]:[10,4],lid:0.45,brow:t>27.6?'calm':'angry',mouth:'smirk',mouthOpen:lip('Z'),arms:armsAt([[0,'money'],[29.6-24.4,'fistUp',0.35]],lt)},ZHORA),t);
 rr(40,1060,420,380,6);F('#6A4A2A',6);rr(30,1040,440,40,6);F('#8A6A3A',5);
 // ключи на стойке пересчитывает
 const n=Math.min(4,Math.floor((t-24.6)/0.5)+1);for(let i=0;i<4;i++){if(i<n)key(110+i*80,1030,-0.3+i*0.15,0.9,null,['#C8B04A','#B8B8C0','#D8A040','#B8B8C0'][i]);}
 rr(300,980,0,0,0);envelope(380,1010,0.1,0.7,true);
 if(up){const [hx,hy]=HP(250,1460,860,[200,180]);const sw=Math.sin(t*5)*0.4;key(hx,hy-30,1.3+sw,1.3,'31','#D8B45A');if(t>30.3)lampLight(hx,hy,220,0.5);}
 hero(760,1910,880,H_({back:t<26.0,look:t>27.4?[-12,0]:[-8,4],brow:up?'up':'sad',mouth:up?'o':'flat',arms:armsAt([[0,'down']],lt)},LESHA),t);
 salonHeads(t,0,1680);ctx.restore();vig(0.5,'20,0,30');tag(24.5,t,'ВИДЕОСАЛОН · 20:10',540,150,'#F23B6A');if(t>30.3)pulse2(t,0.35);}
function V5(t,lt){ctx.save();cam(t<35?lerp(1.0,1.06,lt/3.3):lerp(1.1,1.28,ease(clamp((t-35)/2.4,0,1))),t<35?540:560,1150);bgKitchen(t);
 const turn=t>32.0;hero(960,1880,880,H_({look:turn?[-14,4]:[4,-6],back:!turn,brow:'sad',mouth:'flat',mouthOpen:lip('M'),arms:turn?armsAt([[0,'down'],[32.6-31.7,'shrug',0.4],[34.6-31.7,'down',0.4]],lt):{l:{e:[-170,400],w:[-60,470],h:'palm'},r:{e:[170,400],w:[60,470],h:'palm'}}},MAMA),t);
 kitchenTable(1330);rr(480,1290,60,46,8);F('#F4F2EE',4);ell(510,1292,30,8);F('#8A5A2A',2);rr(260,1300,90,30,6);F('#C8A060',3);
 const fr=t>37.2;hero(560,1920,800,H_({hat:undefined,glasses:true,lid:fr?0:0.3,look:t>35.3?[16,0]:[10,6],brow:fr?'up':'sad',mouth:fr?'o':'flat',tilt:fr?0.05:0,arms:armsAt([[0,'cross'],[37.2-31.7,'guard',0.2]],lt)},LESHA),t);
 if(fr)sweat(480,1200,t,1);
 const ent=ease(clamp((t-34.6)/0.8,0,1));if(ent>0)hero(lerp(1300,800,ent),1890,1000,H_({look:[-14,2],brow:'angry',mouth:'flat',mouthOpen:lip('O'),walk:ent<1?(t-34.6)*6:undefined,arms:armsAt([[0,'cross']],lt)},OTCHIM),t);
 ctx.restore();vig(0.35,'40,20,10');tag(31.8,t,'ДОМА · 21:40',540,150,'#F2C83A');}
function V6(t,lt){// спальня, 2 часа ночи
 ctx.save();cam(lerp(1.0,1.12,ease(lt/4.4)),540,1150);bgNightRoom(t);
 // кровать
 rr(80,1360,920,120,20);F('#5A3A2A',6);rr(60,1180,80,420,10);F('#5A3A2A',5);
 const sit=ease(clamp((t-41.8)/0.5,0,1));
 hero(440,lerp(2060,1960,sit),900,H_({hat:undefined,glasses:false,lid:0,look:t>41.8?[14,0]:[6,-6],brow:'up',mouth:t>41.8?'o':'flat',arms:armsAt([[0,'down']],lt)},LESHA),t);
 P([[100,lerp(1400,1460,sit)],[1000,1380],[1020,1600],[80,1600]]);F('#3A5A9A',6);for(let i=0;i<5;i++){circ(200+i*170,1480,16);ctx.fillStyle='#F2C83A';ctx.fill();}
 rr(80,1590,920,330,0);F('#4A2A1E',6);rr(120,1220,240,140,30);F('#E8E4DA',5);
 // будильник 02:00
 rr(800,1100,220,110,14);F('#C83A3A',5);rr(820,1120,180,70,6);ctx.fillStyle='#141418';ctx.fill();ctx.font='900 50px Montserrat';ctx.fillStyle=Math.floor(t*2)%2?'#F23B2E':'#9A2A2A';ctx.textAlign='center';ctx.fillText('02:00',910,1172);lampLight(910,1150,200,0.25);
 ctx.restore();vig(0.65,'0,0,20');tag(38.7,t,'ЧЕТВЕРГ · 02:00',540,150,'#9AD4FF');}
function V7(t,lt){// замок крупно
 ctx.save();cam(1.0,540,960);ctx.fillStyle='#4A1E1E';ctx.fillRect(0,0,W,H);for(let r=0;r<6;r++)for(let c=0;c<4;c++){const sx=90+c*300,sy=160+r*320;circ(sx,sy,18);ctx.fillStyle='#D8B45A';ctx.fill();S([[sx,sy],[sx+150,sy+160]],4,'rgba(0,0,0,0.35)');S([[sx+300,sy],[sx+150,sy+160]],4,'rgba(0,0,0,0.35)');}
 rr(380,700,320,520,30);F('#C8B04A',8);circ(540,880,70);F('#A89030',5);rr(500,940,80,140,10);F('#A89030',4);
 const rot=t<43.3?0:(t<43.9?ease((t-43.3)/0.3)*1.57:1.57+ease(clamp((t-43.9)/0.3,0,1))*1.57);ctx.save();ctx.translate(540,880);ctx.rotate(rot);rr(-12,-50,24,100,6);ctx.fillStyle='#1A1410';ctx.fill();rr(-80,-14,0,0,0);ctx.restore();
 if(t>43.0){ctx.save();ctx.translate(540,880);ctx.rotate(rot);rr(-16,-200,32,150,6);F('#B8B8C0',4);circ(0,-240,50);F('#B8B8C0',5);circ(0,-240,16);ctx.fillStyle='#4A1E1E';ctx.fill();ctx.restore();}
 const lg=ctx.createLinearGradient(0,0,W,0);lg.addColorStop(0,'rgba(0,0,0,0.6)');lg.addColorStop(0.5,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,0.6)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 if(t>44.4){const k=ease(clamp((t-44.4)/1.2,0,1));ctx.fillStyle=`rgba(255,240,190,${0.5*k})`;ctx.fillRect(0,0,30+k*120,H);}
 ctx.restore();vig(0.6);}
function V8(t,lt){// прихожая: дверь открыта, фонарь, Кирза
 const op=ease(clamp(lt/0.8,0,1));ctx.save();cam(lerp(1.0,1.14,ease(clamp((t-46)/3,0,1))),540,1000);bgHall(t,op);
 const lowered=t>46.4;hero(540,1440,880,H_({look:[0,4],lid:t>47.4?0:0.2,brow:t>46.8?'up':'angry',mouth:t>46.8?'o':'flat',mouthOpen:lip('K'),arms:armsAt([[0,'point'],[46.4-45.6,'down',0.5]],lt)},KIRZA_N),t);
 if(!lowered){ctx.fillStyle='rgba(10,8,14,0.85)';const [hx,hy]=HP(540,1440,880,[0,150]);ell(hx,hy,170,200);ctx.fill();}
 // тень фуражки на стене подъезда
 if(t>48.0){const k=ease(clamp((t-48.0)/0.8,0,1));ctx.save();ctx.globalAlpha=0.75*k;ctx.fillStyle='#141018';const sx=lerp(780,680,k);circ(sx,620,60);ctx.fill();P([[sx-110,580],[sx+90,580],[sx+60,540],[sx-60,540]]);ctx.fill();rr(sx-46,680,92,300,30);ctx.fill();ctx.restore();}
 ctx.restore();
 // луч фонаря в камеру
 const [fx,fy]=HP(540,1440,880,lowered?[80,600]:[430,250]);const bx=lowered?fx:lerp(fx,540,0.3);const g=ctx.createRadialGradient(bx,fy,10,bx,fy,lowered?300:900);g.addColorStop(0,'rgba(255,250,220,0.95)');g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // Лёша со спины
 hero(170,2300,1300,H_({back:true,arms:armsAt([[0,'guard']],lt)},LESHA),t);
 vig(0.6,'0,0,20');if(t>48.2)pulse2(t,0.5);}
function V9(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('УЛИЦА · 1989 · СЕРИЯ 2',540,1220);ctx.restore();}
const SC=[[0,V1],[7.0,V2],[13.4,V3],[24.4,V4],[31.7,V5],[38.5,V6],[42.9,V7],[45.6,V8],[49.4,V9]];
const SUBY=[1330,1330,1300,1330,1320,1720,1500,1560,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];
 RT=t;const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
