// ---------- СЕРИЯ 8 «Прыгай» ----------
function glow(x,y,r,rgb,a){const g=ctx.createRadialGradient(x,y,5,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function title8(t){if(t>2.0)return;const k=easeOut(clamp(t/0.3,0,1))*clamp((1.95-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,250);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,250);rr(330,290,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 8',540,356);ctx.restore();}
const EAR_R={e:[230,320],w:[118,175],h:'fist'};
// телефон у уха (рука героя у головы)
function earPhone(x,y,Hh){const [px,py]=handXY(x,y,Hh,EAR_R.w);phoneAt(px+10*Hh/1100,py-30*Hh/1100,Hh/1100*1.5,'#9FD3FF');}
// батя на причале под краном: фон — порт ночью
function gromCall(t,lt,o,z){ctx.save();cam(lerp(z||2.3,(z||2.3)+0.2,ease(lt/2.6)),540,1000);portNight(t,0);
 const g=ctx.createRadialGradient(700,300,10,700,800,900);g.addColorStop(0,'rgba(255,220,150,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 hero(540,1900,1100,P_(GROM,Object.assign({look:[0,3],mouth:'flat',mouthOpen:mo('grom',t),arms:{l:POSE.knuck.l,r:EAR_R}},o||{})),t);earPhone(540,1900,1100);ctx.restore();dark(0.15,'10,6,4');}
// прожектор катера
function searchlight(t,a,x0,y0){if(a<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';const sw=Math.sin(t*1.3)*80;
 const g=ctx.createRadialGradient(x0,y0,10,x0,y0,1600);g.addColorStop(0,`rgba(255,255,240,${0.9*a})`);g.addColorStop(0.4,`rgba(230,240,255,${0.35*a})`);g.addColorStop(1,'rgba(200,220,255,0)');ctx.fillStyle=g;
 P([[x0,y0-20],[x0,y0+20],[-200+sw,1500],[-200+sw,400]]);ctx.fill();circ(x0,y0,40*a+10);ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.fill();ctx.restore();}
function katerBoat(x,y,s,t){ctx.save();ctx.translate(x,y+Math.sin(t*1.8)*8);ctx.scale(s,s);P([[-420,0],[380,0],[300,140],[-360,140]]);F('#3A3E4A',8);S([[-420,30],[380,30]],12,'#E8C83A');
 rr(-220,-170,300,170,16);F('#2A2E3A',7);rr(-190,-150,110,80,6);ctx.fillStyle='#6A8AB0';ctx.fill();rr(-60,-150,110,80,6);ctx.fill();rr(60,-230,60,60,10);F('#141418',5);ctx.restore();}

// ===== СЦЕНЫ =====
function H1(t,lt){ctx.fillStyle='#0A0C18';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.05,1.12,ease(lt/1.6)),540,930);
 bigPhone(()=>{const g=ctx.createLinearGradient(0,360,0,1480);g.addColorStop(0,'#2A3A2A');g.addColorStop(1,'#0E140E');ctx.fillStyle=g;ctx.fillRect(276,360,528,1120);
  ctx.textAlign='center';const on=t>1.0;ctx.fillStyle='rgba(255,255,255,0.7)';ctx.font='600 34px Montserrat';ctx.fillText(on?'00:0'+Math.floor(t-1.0):'входящий вызов',540,520);
  circ(540,720,95);F('#3A3A44',5);ctx.font='900 90px Montserrat';ctx.fillStyle='#fff';ctx.fillText('Б',540,752);ctx.font='900 92px Montserrat';ctx.fillText('БАТЯ',540,940);
  if(!on){circ(400,1300,64);ctx.fillStyle='#E8302A';ctx.fill();circ(680,1300,64);ctx.fillStyle='#3AC85A';ctx.fill();}else{circ(540,1300,64);ctx.fillStyle='#E8302A';ctx.fill();}});
 // палец жмёт «ответить»
 const k=ease(clamp((lt-0.3)/0.6,0,1));ctx.save();ctx.translate(lerp(900,700,k),lerp(1900,1340,k));ctx.rotate(-0.5);rr(-60,0,130,600,60);F(MAX.top,7);ctx.scale(2.2,2.2);palm(0,0,Math.PI,1,MAX.skin);ctx.restore();
 ctx.restore();title8(t);}
function H2(t,lt){ctx.save();cam(lerp(2.2,2.4,ease(lt/2.2)),540,1000);boatDeck(t);hero(540,1900,1100,P_(MAX,{look:[-6,2],lid:0.05,brow:'up',mouth:'flat',sweat:true,arms:{l:MV.guard().l,r:EAR_R}}),t);earPhone(540,1900,1100);ctx.restore();}
function H3(t,lt){gromCall(t,lt,{brow:'angry'});tag(3.9,t,'БАТЯ',540,250,'#F2D23A');}
function H4(t,lt){CB(P_(KOVAL,{look:[0,3],lid:0.45,mouth:'smirk',arms:POSE.cross,tilt:-0.03}),t,lt);}
function H5(t,lt){const k=ease(clamp(lt/0.6,0,1));CB(P_(KOVAL,{look:[0,4],lid:0.4,mouth:'smirk',mouthOpen:mo('koval',t),lean:0.08*k,arms:{l:POSE.cross.l,r:{e:[230,330],w:[lerp(140,330,k),lerp(450,300,k)],h:'palm'}}}),t,lt,540,2.4);}
function H6(t,lt){gromCall(t,lt,{brow:'angry',lid:0.3},2.6);}
// под сиденьем: руки Лизы шарят
function H7(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/3)),540,1100);ctx.fillStyle='#14161E';ctx.fillRect(0,0,W,H);
 // доски днища, канат, канистра, спасжилет
 for(let y=900;y<H;y+=110){rr(-20,y,1120,100,8);F('#5A4232',5);S([[0,y+50],[W,y+50]],3,'rgba(0,0,0,0.2)');}
 rr(-20,600,1120,300,20);F('#E8E4DA',8);rr(-20,600,1120,60,20);F('#C8C4BA',6);
 ctx.save();ctx.beginPath();ctx.ellipse(260,1250,180,90,0.2,0,7);ctx.lineWidth=26;ctx.strokeStyle='#C8A060';ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#8A6A3A';ctx.stroke();ctx.restore();
 rr(720,1080,220,280,30);F('#E8302A',7);rr(780,1040,100,60,14);F('#2A2A32',5);rr(80,1500,340,240,40);F('#F28A2A',7);S([[80,1580],[420,1580]],8,'#E8E4DA');
 const sh=Math.sin(lt*7)*60;const fk=ease(clamp((lt-2.0)/0.6,0,1));
 ctx.save();ctx.translate(560+sh*(1-fk),lerp(1180,1120,fk));ctx.rotate(-0.3);rr(-70,0,140,800,60);F(LIZA.top,7);ctx.scale(2.6,2.6);palm(0,0,Math.PI,1,LIZA.skin);ctx.restore();
 if(fk>0){ctx.save();ctx.translate(560,1060);ctx.rotate(-0.25);rr(-70,-90,140,180,10);F('#7A1E2A',5);ctx.restore();}
 ctx.restore();glow(560,1080,300,'255,220,150',0.15*fk);}
function H8(t,lt){boatDeck(t);dark(0.5);const p=popIn(lt,0.4);ctx.save();ctx.translate(540,960);ctx.rotate(-0.06);ctx.scale(p*1.2,p*1.2);
 rr(-200,-280,400,560,22);F('#7A1E2A',8);ctx.textAlign='center';ctx.fillStyle='#E8C86A';ctx.font='900 40px Montserrat';ctx.fillText('ПАСПОРТ',0,-150);
 circ(0,20,90);ctx.lineWidth=6;ctx.strokeStyle='#E8C86A';ctx.stroke();P([[0,-40],[50,30],[-50,30]]);ctx.stroke();ctx.font='700 28px Montserrat';ctx.fillText('РОССИЙСКАЯ ФЕДЕРАЦИЯ',0,200);ctx.restore();
 povArms(330,1640,760,1640,LIZA.top);glint(340,680,400,560,t);}
// разворот паспорта: фото мамы и свежая печать
function H9(t,lt){boatDeck(t);dark(0.6);const z=lerp(1.0,1.18,ease(lt/4.8));ctx.save();ctx.translate(540,940);ctx.scale(z,z);ctx.rotate(-0.03);
 rr(-470,-340,940,640,16);F('#F2EEE2',7);S([[0,-340],[0,300]],6,'#C8C0A8');for(let i=0;i<12;i++)S([[-450,-320+i*52],[450,-320+i*52]],2,'rgba(140,160,190,0.25)');
 // фото мамы
 rr(-430,-280,260,330,6);F('#D8E0E8',5);ctx.save();rr(-430,-280,260,330,6);ctx.clip();ctx.translate(-300,-115);ctx.scale(0.55,0.55);ctx.translate(-540,-1000);hero(540,1900,1100,P_(MAMA7,{look:[0,0],mouth:'flat',arms:DOWN_L?{l:DOWN_L,r:DOWN_R}:POSE.cross}),t);ctx.restore();
 ctx.textAlign='left';ctx.fillStyle='#2A2A34';ctx.font='700 26px Montserrat';['ГРОМОВА','ЕЛЕНА','ВИКТОРОВНА'].forEach((s,i)=>ctx.fillText(s,-150,-220+i*44));ctx.font='600 22px Montserrat';ctx.fillText('12.03.1982',-150,-70);
 // печать
 const sp=clamp((lt-0.8)/0.18,0,1),sk=lt>0.8?1+0.6*(1-sp):0;if(lt>0.8){ctx.save();ctx.translate(230,-60);ctx.rotate(-0.15);ctx.scale(sk,sk);ctx.globalAlpha=sp;ctx.lineWidth=8;ctx.strokeStyle='#C8201A';ctx.strokeRect(-170,-110,340,220);ctx.lineWidth=3;ctx.strokeRect(-155,-95,310,190);
  ctx.textAlign='center';ctx.fillStyle='#C8201A';ctx.font='900 34px Montserrat';ctx.fillText('ГРАНИЦА',0,-45);ctx.font='900 54px Montserrat';ctx.fillText('05.11.2026',0,22);ctx.font='700 24px Montserrat';ctx.fillText('ВЫЕЗД · КПП-7',0,70);ctx.restore();}
 if(t>21.0){ctx.lineWidth=9;ctx.strokeStyle='#F2D23A';ctx.beginPath();ctx.ellipse(230,-40,210*backOut(clamp((t-21.0)/0.3,0,1)),70,-0.15,0,7);ctx.stroke();}
 ctx.restore();tag(19.6,t,'ПРОШЛЫЙ МЕСЯЦ',540,250,'#E8302A');}
function H10(t,lt){CB(P_(KOVAL,{look:[2,6],lid:0.0,brow:'up',mouth:'o',sweat:true,arms:POSE.knuck}),t,lt,540,2.5);
 const k=ease(clamp(lt/1.0,0,1));ctx.save();ctx.globalCompositeOperation='color';ctx.fillStyle=`rgba(190,195,210,${0.5*k})`;ctx.fillRect(0,0,W,H);ctx.restore();pulse(t,0.3);}
function H11(t,lt){const k=ease(clamp((lt-0.8)/0.3,0,1));CB(P_(KOVAL,{look:[0,3],lid:0.3,brow:'angry',mouth:'flat',mouthOpen:mo('koval',t),lean:0.12*k,arms:{l:POSE.cross.l,r:{e:[230,280],w:[lerp(200,460,k),lerp(400,260,k)],h:k>0.5?'fist':'palm'}}}),t,lt,540,2.3);if(k>0&&k<1)motionArcs(820,900,1,-0.3,1.2,1-k);}
function H12(t,lt){CB(P_(LIZA,{look:[6,2],lid:0.1,brow:'angry',mouth:'o',mouthOpen:mo('liza',t),arms:{l:{e:[-230,330],w:[-80,260],h:'fist'},r:{e:[230,300],w:[330,200],h:'fist'}}}),t,lt);}
function H13(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/3.4)),540,1000);boatView(t,0.6,false);
 ctx.save();ctx.translate(0,Math.sin(t*1.6)*8);P([[-40,1700],[1120,1660],[1120,1960],[-40,1960]]);F('#E8E4DA',7);S([[-40,1730],[1120,1690]],14,'#8A2E2A');ctx.restore();
 hero(380,1900,700,P_(MAX,{look:[12,-2],brow:'up',mouth:'o',arms:{l:MV.guard().l,r:EAR_R}}),t);hero(640,1880,620,P_(LIZA,{look:[12,-2],brow:'up',mouth:'o',arms:MV.guard()}),t);hero(880,1880,720,P_(KOVAL,{look:[14,-2],brow:'up',mouth:'flat',arms:POSE.knuck}),t);ctx.restore();
 const a=clamp((t-32.4)/0.5,0,1);searchlight(t,a,1080,700);if(t>32.9&&t<33.15){ctx.fillStyle=`rgba(255,255,255,${0.9*(1-(t-32.9)/0.25)})`;ctx.fillRect(0,0,W,H);}}
function H14(t,lt){ctx.save();cam(lerp(1.05,1.15,ease(lt/3.3)),540,1000);boatView(t,0.8,false);katerBoat(lerp(1300,760,easeOut(clamp(lt/1.2,0,1))),1180,0.95,t);
 hero(lerp(1300,760,easeOut(clamp(lt/1.2,0,1)))-60,1020+Math.sin(t*1.8)*8,520,P_(BORIS,{look:[-12,0],brow:'angry',mouth:'o',mouthOpen:mo('boris',t),arms:{l:{e:[-230,250],w:[-360,180],h:'point'},r:POSE.cross.r}}),t);ctx.restore();
 searchlight(t,1,lerp(1300,780,easeOut(clamp(lt/1.2,0,1))),960);siren(t,0.4);}
function H15(t,lt){ctx.save();cam(lerp(2.3,2.5,ease(lt/3.3)),540,1000);boatDeck(t);hero(540,1900,1100,P_(MAX,{look:[0,0],lid:0.55,brow:'up',mouth:'o',sweat:true,arms:{l:{e:[-200,200],w:[-60,110],h:'palm'},r:EAR_R}}),t);earPhone(540,1900,1100);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(1080,600,50,900,700,1200);g.addColorStop(0,'rgba(255,255,240,0.55)');g.addColorStop(1,'rgba(200,220,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();}
function H16(t,lt){gromCall(t,lt,{brow:'angry',lid:0.35,tilt:0.02},2.8);pulse(t,0.4);}
// чёрная вода за бортом
function H17(t,lt){ctx.save();cam(lerp(1.0,1.25,ease(lt/1.7)),540,1200);ctx.fillStyle='#04060E';ctx.fillRect(0,0,W,H);
 for(let i=0;i<40;i++){const y=600+i*36,x=((rnd(i)*W+t*30*(i%2?1:-1))%W+W)%W;S([[x,y],[x+60+rnd(i+1)*80,y]],3+i*0.1,`rgba(140,170,230,${0.08+0.12*Math.sin(t*2+i)})`);}
 const g=ctx.createRadialGradient(900,500,20,900,600,900);g.addColorStop(0,'rgba(255,255,240,0.25)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 P([[-40,0],[1120,0],[1120,420],[-40,520]]);F('#E8E4DA',8);S([[-40,470],[1120,380]],16,'#8A2E2A');
 [[-1,260,520],[1,820,470]].forEach(([s,x,y])=>{ctx.save();ctx.translate(x,y);rr(-60,-60,130,140,46);F(MAX.skin,7);ctx.restore();});ctx.restore();pulse(t,0.45);}
function H18(t,lt){ctx.fillStyle='#04060E';ctx.fillRect(0,0,W,H);const j=clamp(lt/0.7,0,1);
 if(lt<0.7){ctx.save();cam(1.0,540,1000);boatView(t,0.8,false);ctx.restore();searchlight(t,1,900,900);hero(lerp(400,620,j),lerp(1500,1900,j)-Math.sin(j*Math.PI)*400,700,P_(MAX,{look:[0,6],brow:'angry',mouth:'flat',arms:MV.run(t*6)}),t);}
 else{const u=clamp((lt-0.7)/1.2,0,1);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(40,70,120,${1-u*0.7})`);g.addColorStop(1,'#020308');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){const y=H-((lt-0.7)*700*(0.5+rnd(i))+rnd(i+1)*H)%H,x=rnd(i+2)*W+Math.sin(t*3+i)*20;circ(x,y,4+rnd(i+3)*14);ctx.lineWidth=3;ctx.strokeStyle=`rgba(200,225,255,${0.7*(1-u*0.6)})`;ctx.stroke();}
  ctx.fillStyle=`rgba(0,0,0,${u*0.6})`;ctx.fillRect(0,0,W,H);}}
function G_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 9 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 8',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
const SC=SC8.map(([a,n])=>[a,eval(n)]);const SUBY=SY8;
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();noSh();sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
