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
