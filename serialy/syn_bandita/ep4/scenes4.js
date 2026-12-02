// ---------- СЕРИЯ 4 ----------
function torch(x,y,dir,t){rr(x-26,y-16,52,32,8);F('#2A2A30',4);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,10,x+dir*300,y+200,700);g.addColorStop(0,'rgba(255,245,200,0.45)');g.addColorStop(1,'rgba(255,245,200,0)');ctx.fillStyle=g;P([[x,y-10],[x+dir*1100,y-400],[x+dir*1100,y+700]]);ctx.fill();ctx.restore();}
function B1(t,lt){ctx.save();cam(lerp(1.02,1.1,ease(lt/7.2)),540,1150);warehouseIn(t);
 const grab=t>3.2,lz=ease(clamp((t-3.7)/1.4,0,1));
 // Лиза уходит
 if(lz<1){ctx.save();ctx.globalAlpha=1-clamp((lz-0.7)/0.3,0,1);hero(lerp(650,1150,lz),1860,880,P_(LIZA,{look:lz>0?[12,0]:[-12,2],lid:0.1,brow:'up',mouth:'o',sweat:true,walk:lz>0?t*6:undefined,arms:grab?{r:{e:[200,400],w:[300,470],h:'palm'}}:MV.chest()}),t);ctx.restore();}
 // Коваль
 hero(880,1860,1000,P_(KOVAL,{look:t<2.9?[-14,2]:(t<5?[-4,2]:[-14,2]),lid:0.4,brow:t<5.3?'angry':'calm',mouth:'flat',mouthOpen:lip('K',t),
  arms:t<2.9?{l:{e:[-200,300],w:[-380,260],h:'fist'},r:POSE.cross.r}:(t<4.0?{l:{e:[-180,380],w:[-300,430],h:'fist'},r:POSE.cross.r}:POSE.cross)}),t);
 if(t<2.9){const fx=880-380*1000/1100,fy=1860-1000+260*1000/1100;torch(fx,fy,-1,t);}
 // Гром входит между
 const gr=ease(clamp((t-5.2)/1.2,0,1));if(gr>0)hero(lerp(-150,480,gr),1880,1060,P_(GROM,{look:[14,2],lid:0.4,brow:'angry',mouth:'flat',walk:gr<1?t*7:undefined,arms:gr<1?MV.run(t*7):{l:{e:[-230,330],w:[-360,420],h:'palm'},r:POSE.knuck.r}}),t);
 hero(gr>0?lerp(300,170,gr):300,1880,900,P_(MAX,{look:[14,0],lid:0,brow:'up',mouth:'o',arms:MV.guard()}),t);
 cratesFront();ctx.restore();vig(0.45);dust(t,14);
 if(t<2.6){const k=easeOut(clamp(t/0.3,0,1))*clamp((2.6-t)/0.3,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 4',540,436);ctx.restore();}
 tag(2.7,t,'СКЛАД · 18:20',540,150,'#C9A24A');}
function B2(t,lt){const gromShot=t<11.1;ctx.save();
 if(gromShot)cam(lerp(1.55,1.75,ease((t-7.2)/3.9)),380,1050);else cam(lerp(1.55,1.75,ease((t-11.1)/4.2)),720,1050);warehouseIn(t);
 hero(380,1880,1100,P_(GROM,{look:gromShot?[14,2]:[12,2],lid:0.4,brow:'angry',mouth:'flat',mouthOpen:lip('G',t),lean:gromShot?0.04:0,arms:t>8.9&&t<11?{r:{e:[230,290],w:[420,230],h:'point'},l:POSE.knuck.l}:POSE.knuck}),t);
 hero(740,1880,1080,P_(KOVAL,{look:[-14,2],lid:0.45,brow:t>12.4?'calm':'angry',mouth:t>13?'smirk':'flat',mouthOpen:lip('K',t),tilt:t>13?-0.05:0,arms:t>11.4&&t<13?{l:{e:[-200,330],w:[-80,250],h:'palm'},r:POSE.cross.r}:POSE.cross}),t);
 ctx.restore();vig(0.5);pulse(t,0.1);dust(t,12);}
function B3(t,lt){// рукопожатие крупно
 ctx.save();cam(lerp(1.0,1.08,lt/4.1),540,960);warehouseIn(t);ctx.fillStyle='rgba(20,14,10,0.55)';ctx.fillRect(0,0,W,H);
 const k=ease(clamp(lt/0.6,0,1)),sq=t>16.0?Math.sin((t-16)*9)*6*clamp((18.5-t),0,1):0;
 // рука Грома (кожа, чёрный рукав)
 ctx.save();ctx.translate(lerp(-200,470,k),980+sq);ctx.rotate(-0.15);rr(-700,-90,640,180,40);F('#1E1C20',7);S([[-520,-80],[-500,80]],5,'#3A3A44');S([[-300,-86],[-280,86]],5,'#3A3A44');rr(-120,-100,100,200,20);F('#141216',6);
 for(let i=0;i<3;i++)S([[-420+i*40,-60],[-400+i*40,-20]],4,'rgba(255,255,255,0.15)');ctx.restore();
 ctx.save();ctx.translate(lerp(1280,610,k),960-sq);ctx.rotate(0.12);rr(60,-90,640,180,40);F('#6E6A5E',7);rr(20,-100,90,200,16);F('#E8E4DA',6);S([[240,-80],[260,80]],5,'#5A564C');ctx.restore();
 // сцепленные кисти
 if(k>0.9){ctx.save();ctx.translate(540,970+sq*0.5);ell(-40,0,120,90);F('#D9A882',6);ell(50,-10,110,85,0.3);F('#E2B48E',6);for(let i=0;i<4;i++)S([[-10+i*22,-70],[0+i*22,-20]],5,OL);rr(-120,-40,40,30,8);F('#F2C83A',4);ctx.restore();
  if(t>15.8&&t<16.6)motionArcs(560,960,-1,0.2,1.4,1-clamp((t-15.8)/0.8,0,1));}
 ctx.restore();vig(0.55);dust(t,20);pulse(t,0.08);}
function B4(t,lt){ctx.save();cam(t<22.9?lerp(1.0,1.1,lt/3.5):lerp(1.12,1.25,ease(clamp((t-23.1)/2.6,0,1))),540,t<22.9?1100:1000);hallBig(t);
 const reach=ease(clamp((t-20.4)/0.6,0,1)),took=t>21.1,back=ease(clamp((t-21.3)/0.6,0,1));
 hero(260,1860,900,P_(MAX,{look:[14,-2],lid:0.1,brow:took?'up':'sad',mouth:took?'o':'flat',sweat:t>23,pose:took?'down':'phone',arms:took?MV.guard():null}),t);
 hero(lerp(1150,700,ease(clamp((t-19.5)/0.9,0,1))),1880,1080,P_(BORIS,{look:[-12,4],lid:0.4,brow:'angry',mouth:'flat',walk:t<20.4?t*6:undefined,
  arms:{l:{e:[lerp(-112,-240,reach*(1-back)),lerp(440,400,reach*(1-back))],w:[lerp(-118,-430,reach*(1-back)),lerp(606,430,reach*(1-back))],h:'palm'},r:POSE.cross.r}}),t);
 if(took){const bx=lerp(1150,700,1);const [px,py]=[700+lerp(-430,-118,back)*1080/1100,1880+(lerp(430,606,back)-1100)*1080/1100];rr(px-30,py-60,60,110,10);F('#2A2A34',4);rr(px-22,py-50,44,86,6);ctx.fillStyle='#9FD3FF';ctx.fill();}
 const ge=ease(clamp((t-22.7)/0.6,0,1));if(ge>0){ctx.save();ctx.globalAlpha=ge;hero(560,1460,620,P_(GROM,{look:[-6,4],lid:0.35,brow:'angry',mouth:'flat',mouthOpen:lip('G',t),arms:t>24.6?{r:{e:[230,290],w:[420,230],h:'point'},l:POSE.knuck.l}:POSE.knuck}),t);ctx.restore();if(t<23.3)doorLines(470,900,500,-1,1-(t-22.7)/0.6);}
 ctx.restore();vig(0.35);dust(t,10);tag(19.5,t,'ДОМА · 21:00',540,150,'#C9A24A');}
function B5(t,lt){// дверь: записку просовывают
 ctx.save();cam(1.0,540,960);ctx.fillStyle='#141828';ctx.fillRect(0,0,W,H);
 rr(140,0,800,1520,6);F('#5A3A2A',8);for(let i=0;i<2;i++)for(let j=0;j<2;j++){rr(220+i*340,120+j*620,300,560,10);ctx.lineWidth=6;ctx.strokeStyle='rgba(0,0,0,0.35)';ctx.stroke();}circ(860,820,22);F('#C8A84A',4);
 ctx.fillStyle='#2A2230';ctx.fillRect(0,1520,W,H-1520);for(let i=0;i<8;i++)S([[0,1560+i*48],[W,1560+i*48]],3,'rgba(0,0,0,0.25)');
 const lg=ctx.createLinearGradient(0,1520,0,1700);lg.addColorStop(0,'rgba(255,220,150,0.7)');lg.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=lg;ctx.fillRect(140,1520,800,200);rr(140,1512,800,10,2);ctx.fillStyle='#FFE6A8';ctx.fill();
 // тени ног за дверью
 const f=t<29.2?0:clamp((t-29.2)/0.8,0,1);[0,1].forEach(i=>{ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(lerp(420,200,f)+i*120,1512,70,10);});
 const k=ease(clamp((t-28.4)/0.7,0,1));if(k>0){ctx.save();ctx.translate(540,lerp(1520,1690,k));ctx.rotate(-0.08);rr(-150,-10,300,170,4);F('#F4F2EE',4);ctx.font='700 34px Caveat';ctx.fillStyle='#2A3A7A';ctx.textAlign='center';ctx.fillText('Максу',0,80);ctx.restore();if(t<29.1)motionArcs(540,1700,0,1,1,0.8);}
 ctx.restore();vig(0.6,'0,0,20');tag(26.4,t,'НОЧЬ · 01:15',540,150,'#5AA0E8');}
function B6(t,lt){// записка крупно
 ctx.save();cam(lerp(1.0,1.06,lt/6),540,960);ctx.fillStyle='#10142A';ctx.fillRect(0,0,W,H);const g=ctx.createRadialGradient(540,800,50,540,800,900);g.addColorStop(0,'rgba(170,200,255,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(540,860);ctx.rotate(0.04);rr(-380,-440,760,880,8);F('#F4F2EE',6);for(let i=0;i<11;i++)S([[-350,-360+i*72],[350,-360+i*72]],2.5,'#B8C8E0');
 const txt=['Макс,','мой отец врёт твоему.','','Мост. 23:00.','Приходи один.','','— Л.'];const shown=(t-30.2)*9;let acc=0;ctx.font='700 64px Caveat, cursive';ctx.fillStyle='#2A3A7A';ctx.textAlign='left';
 txt.forEach((s,i)=>{const n=clamp(Math.floor(shown-acc),0,s.length);if(n>0)ctx.fillText(s.slice(0,n),-320,-330+i*96);acc+=s.length+2;});
 if(t>34.6){ctx.save();ctx.translate(180,300);ctx.rotate(-0.2);ctx.beginPath();ctx.moveTo(0,10);ctx.bezierCurveTo(-30,-20,-60,10,0,50);ctx.bezierCurveTo(60,10,30,-20,0,10);ctx.fillStyle='#E8302A';ctx.fill();ctx.restore();}
 ctx.restore();
 [[120,1420,0.35],[960,1420,-0.35]].forEach(([x,y,a])=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);rr(-60,-100,120,170,44);F(MAX.skin,5);rr(-90,40,180,600,40);F(MAX.top,6);S([[-60,140],[-30,170]],4,'rgba(20,16,18,0.7)');ctx.restore();});
 ctx.restore();vig(0.5);dust(t,10);}
function bridgeNight(t){cached('bridgeN',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A0E22');g.addColorStop(0.55,'#1E2A48');g.addColorStop(1,'#0E1224');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<40;i++){circ(rnd(i+700)*W,rnd(i+701)*500,1.4+rnd(i)*1.6);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}circ(860,220,54);ctx.fillStyle='#F4F0DA';ctx.fill();
 // город на том берегу
 for(let i=0;i<14;i++){const x=i*80-20,h=160+rnd(i+30)*260;rr(x,1000-h,72,h,2);ctx.fillStyle='#1A2038';ctx.fill();for(let r=0;r<h/40-1;r++)for(let c=0;c<2;c++)if(rnd(i*20+r*3+c)>0.55){rr(x+12+c*30,1000-h+14+r*40,16,20,2);ctx.fillStyle='#F2C86A';ctx.fill();}}
 // река
 ctx.fillStyle='#14203A';ctx.fillRect(0,1000,W,420);for(let i=0;i<30;i++){rr(rnd(i+800)*W,1020+rnd(i+801)*380,40+rnd(i)*80,4,2);ctx.fillStyle='rgba(242,200,106,0.35)';ctx.fill();}
 // мост: перила и настил
 ctx.fillStyle='#3A3A44';ctx.fillRect(0,1420,W,500);for(let x=0;x<W;x+=90){rr(x,1260,16,170,3);F('#5A5A66',3);}S([[0,1262],[W,1262]],14,'#6A6A76');S([[0,1340],[W,1340]],8,'#5A5A66');
 for(let i=0;i<10;i++){ell(rnd(i+900)*W,1560+rnd(i+901)*300,80,10);ctx.fillStyle='rgba(120,140,190,0.18)';ctx.fill();}
 // фонарь
 rr(170,700,18,730,4);F('#2A2A32',4);P([[180,700],[260,660],[270,680]],false);ctx.lineWidth=10;ctx.strokeStyle='#2A2A32';ctx.stroke();P([[230,690],[300,690],[288,720],[242,720]]);F('#3A3A44',3);});
 const fl=Math.sin(t*29)>0.93?0.15:0.45;const lg=ctx.createRadialGradient(265,720,10,265,1300,700);lg.addColorStop(0,`rgba(255,226,150,${fl})`);lg.addColorStop(1,'rgba(255,226,150,0)');ctx.fillStyle=lg;P([[245,720],[285,720],[640,1920],[-120,1920]]);ctx.fill();ell(265,720,18,8);ctx.fillStyle='#FFE6A0';ctx.fill();
 // туман
 for(let i=0;i<6;i++){const x=((t*20+i*260)%(W+600))-300;ell(x,1380+Math.sin(i)*60,320,60);ctx.fillStyle='rgba(180,190,220,0.08)';ctx.fill();}}
function B7(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/7.6)),540,1200);bridgeNight(t);
 const wk=ease(clamp(lt/2.2,0,1));const look=t>38.2&&t<40.6?[Math.sin(t*2.4)*14,0]:[14,0];
 hero(lerp(-120,300,wk),1880,900,P_(MAX,{look:t>41.0?[14,0]:look,lid:t>41?0:0.15,brow:t>40.6?'up':'sad',mouth:t>41.4?'o':'flat',sweat:t>41.4,walk:wk<1?t*6:undefined,arms:wk<1?MV.run(t*6):(t>41.4?MV.guard():MV.chest())}),t);
 const b=clamp((t-40.6)/1.8,0,1);if(b>0){ctx.save();ctx.globalAlpha=b;hero(lerp(1060,800,b),1880,1100,P_(BORIS,{look:[-12,2],lid:0.4,brow:'angry',mouth:'flat',walk:b<1?t*4:undefined,arms:POSE.cross}),t);ctx.restore();
  ctx.fillStyle=`rgba(14,18,36,${0.5*(1-b)})`;ctx.fillRect(560,0,520,H);}
 ctx.restore();vig(0.55,'0,0,20');dust(t,10);tag(36.0,t,'МОСТ · 23:00',540,150,'#5AA0E8');}
function B8(t,lt){ctx.save();cam(lerp(2.3,2.6,ease(lt/3.2)),540,1000);bridgeNight(t);hero(540,1900,1100,P_(BORIS,{look:[0,4],lid:0.35,brow:'angry',mouth:'flat',mouthOpen:lip('B',t),arms:POSE.cross}),t);ctx.restore();
 vig(0.6,'0,0,20');if(t>45.6)pulse(t,0.4);}
function B9(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 5 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 4',540,1220);ctx.restore();}
const SC=[[0,B1],[7.2,B2],[15.3,B3],[19.4,B4],[26.2,B5],[29.8,B6],[35.8,B7],[43.4,B8],[46.6,B9]];
const SUBY=[1360,1580,1500,1340,1180,1640,1360,1600,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}grain(t);SUB_Y=SUBY[i];drawSubs(t);}
