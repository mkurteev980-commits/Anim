// ===== «МАМА НЕ МАМА» · СЕРИЯ 2 — сцены (поверх библиотеки scenes_m1.js) =====
function doorway(t){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#C89A60');g.addColorStop(1,'#6A4428');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);LLi(540,500,900,0.5,'255,220,160');
 ctx.fillStyle='#B8A890';ctx.fillRect(0,0,90,H);ctx.fillRect(990,0,90,H);ctx.fillStyle='#0A0810';ctx.fillRect(0,0,60,H);ctx.fillRect(1020,0,60,H);}
function blanket(y0,t){P([[-40,y0+20],[300,y0-10],[700,y0+14],[1120,y0-6],[1120,H+40],[-40,H+40]]);FO('#3A5A8A',6);ctx.save();P([[-40,y0+20],[300,y0-10],[700,y0+14],[1120,y0-6],[1120,H+40],[-40,H+40]]);ctx.clip();
 for(let y=y0;y<H;y+=70)for(let x=((y-y0)/70%2)*45;x<W;x+=90){circ(x,y+30,10);ctx.fillStyle='rgba(255,240,200,0.35)';ctx.fill();}SO([[100,y0+120],[300,y0+260]],5,'rgba(0,0,0,0.25)');SO([[800,y0+100],[700,y0+280]],5,'rgba(0,0,0,0.25)');ctx.restore();}
function phoneUI(x,y,w,h,fn,glow){if(glow)LLi(x+w/2,y+h/2,700,0.35,'140,190,255');LS(1,30,0,16,0.5);rr(x,y,w,h,60);ctx.fillStyle='#141418';ctx.fill();LS(0);ctx.lineWidth=8;ctx.strokeStyle='#050507';ctx.stroke();
 const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#F4F0E8');g.addColorStop(1,'#E8E2D6');rr(x+22,y+26,w-44,h-52,44);ctx.fillStyle=g;ctx.fill();rr(x+w/2-60,y+42,120,22,11);ctx.fillStyle='#050507';ctx.fill();
 ctx.save();rr(x+22,y+26,w-44,h-52,44);ctx.clip();fn(x+22,y+26,w-44,h-52);ctx.restore();}
function bubble(x,y,w,txtLines,k,col,tcol){if(k<=0)return;const s=backOut(Math.min(1,k));const h=36+txtLines.length*48;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(0,0,w,h,26);ctx.fillStyle=col||'#FFFFFF';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,0.15)';ctx.stroke();
 ctx.textAlign='left';ctx.font='700 36px Montserrat';ctx.fillStyle=tcol||'#1A1418';txtLines.forEach((l,i)=>ctx.fillText(l,24,52+i*48));ctx.restore();return h;}
function chatHead(x,y,w,name,sub){ctx.fillStyle='#FFFFFF';ctx.fillRect(x,y,w,130);ctx.fillStyle='rgba(0,0,0,0.1)';ctx.fillRect(x,y+128,w,3);circ(x+80,y+80,40);ctx.fillStyle='#E8A0A0';ctx.fill();ctx.font='900 40px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(name[0],x+80,y+94);
 ctx.textAlign='left';ctx.font='800 36px Montserrat';ctx.fillStyle='#1A1418';ctx.fillText(name,x+140,y+76);ctx.font='600 26px Montserrat';ctx.fillStyle='#8A8A92';ctx.fillText(sub,x+140,y+112);}
function bigPalm(cx,cy,s,sk,scar){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);LS(1,20,0,10,0.4);ell(0,0,170,200);FO(sk,9);LS(0);
 [[-120,-170,-0.25],[-50,-215,-0.08],[25,-220,0.05],[100,-190,0.22]].forEach(([fx,fy,r])=>{ctx.save();ctx.translate(fx,fy);ctx.rotate(r);rr(-34,-140,68,190,34);FO(sk,8);SO([[-14,-40],[14,-40]],4,'rgba(120,60,40,0.3)');ctx.restore();});
 ctx.save();ctx.translate(-170,30);ctx.rotate(-0.9);rr(-34,-120,68,170,34);FO(sk,8);ctx.restore();
 SO([[-110,-40],[0,-70],[110,-50]],5,'rgba(120,60,40,0.35)');SO([[-120,40],[-10,10],[100,30]],5,'rgba(120,60,40,0.3)');SO([[-60,120],[-20,60],[30,-10]],4,'rgba(120,60,40,0.25)');
 if(scar){SO([[-80,-10],[70,50]],12,'#C8504A');for(let k=0;k<5;k++)SO([[-70+k*34,-18+k*12],[-58+k*34,12+k*12]],5,'#C8504A');}ctx.restore();}
function title2(t){if(t>2.4)return;const k=easeOut(clamp((t-0.1)/0.3,0,1))*clamp((2.3-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 140px Montserrat';ctx.lineWidth=20;ctx.strokeStyle='#141012';
 [['МАМА',200],['НЕ МАМА',340]].forEach(([s,y])=>{ctx.strokeText(s,540,y);ctx.fillStyle='#fff';ctx.fillText(s,540,y);});rr(330,380,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 2',540,446);ctx.restore();}
const SONYA_K=P_(SONYA,{backpack:false});
// ---------- 0. повтор: она в дверях
function B0(t,lt){doorway(t);const sz=lerp(2700,2900,ease(lt/2.4));CU(P_(MOMF,{phone:true,mouth:talkM('mama',t,'grin'),look:[0,0],tilt:lerp(0,-0.1,ease(lt/2))}),540,900,sz,t);ctx.fillStyle='rgba(8,6,16,0.55)';ctx.fillRect(0,0,W,H);eyeGlow(540,900,sz,0.8);}
// ---------- 1. телефон под одеяло
function B1(t,lt){ctx.save();cam(1.4,600,1250);L_room();ctx.restore();night(0.6);const k=ease(clamp((lt-0.3)/1.0,0,1));
 const py=lerp(1000,1500,k);LLi(540,py,500*(1-k*0.8),0.4*(1-k),'140,190,255');rr(420,py-180,240,420,36);ctx.fillStyle='#141418';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#050507';ctx.stroke();rr(436,py-160,208,380,26);ctx.fillStyle=`rgba(154,208,255,${1-k})`;ctx.fill();
 blanket(1330,t);tube([[80,2100],[380,py+120]],100,PJ_C);mitt(400,py+80,0.6,1.6,SONYA.skin);tube([[1000,2100],[700,py+120]],100,PJ_C);mitt(680,py+80,-0.6,1.6,SONYA.skin);}
// ---------- 2. Соня в кровати: «ни с кем»
function B2(t,lt){ctx.save();cam(1.5,420,1050);L_room();snow(78,178,384,462,t);ctx.restore();night(0.45);const tr=Math.sin(t*40)*2;
 CU(P_(SONYA_PJ,{look:[10,0],mouth:talkM('sonya',t,'line'),brow:0.8,sweat:true}),540+tr,900,2550,t);blanket(1480,t);}
// ---------- 3. «Спи, солнышко»
function B3(t,lt){doorway(t);const sz=lerp(2550,2750,ease(lt/3));CU(P_(MOMF,{phone:false,mouth:talkM('mama',t,'grin'),look:[0,2],tilt:lerp(0,0.08,ease(lt/2.5))}),540,900,sz,t);ctx.fillStyle='rgba(8,6,16,0.5)';ctx.fillRect(0,0,W,H);eyeGlow(540,900,sz,0.6);}
// ---------- 4. просидела до утра (таймлапс)
function B4(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/2.8)),600,1150);L_room();snow(78,178,384,462,t);
 ctx.save();ctx.translate(220,1150);ctx.rotate(-0.35);ctx.scale(0.75,0.75);head(P_(SONYA,{lid:0,mouth:'line',look:[10,-4]}),t,SONYA.skin);ctx.restore();
 person(640,1820,1250,P_(MOMF,{phone:false,look:[-14,4],mouth:'grin',arms:{l:[[-170,-600],[-120,-440]],r:[[170,-600],[120,-440]]}}),t);ctx.restore();night(0.4-0.25*clamp(lt/2.8,0,1));eyeGlow(640,1820-0.912*1250,1250,0.5);
 const m=Math.floor(73+lt/2.8*285);const f=n=>String(n).padStart(2,'0');card(540,300,420,150,(lt-0.2)/0.3,()=>{ctx.textAlign='center';ctx.font='900 84px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText(f(Math.floor(m/60))+':'+f(m%60),0,30);});}
// ---------- 5. не моргнула ни разу
function B5(t,lt){ctx.save();cam(1.5,620,620);L_room();ctx.restore();night(0.15);LLi(540,600,700,0.2,'255,230,200');
 const sz=lerp(3200,3500,ease(lt/2.4));CU(P_(MOMF,{phone:false,look:[0,0]}),540,980,sz,t);eyeGlow(540,980,sz,0.25);
 card(540,330,640,190,(lt-0.25)/0.3,()=>{ctx.textAlign='center';ctx.font='900 64px Montserrat';ctx.fillStyle='#E8201A';ctx.fillText('МОРГНУЛА: 0',0,0);const s=Math.floor(5*3600+58*60+lt*977);const f=n=>String(n).padStart(2,'0');ctx.font='800 40px Montserrat';ctx.fillStyle='#3A2418';ctx.fillText('⏱ '+f(Math.floor(s/3600))+':'+f(Math.floor(s/60)%60)+':'+f(s%60),0,60);});}
// ---------- 6. утро: уведомление
function B6(t,lt){ctx.save();cam(1.4,600,1250);L_room();ctx.restore();LLi(240,400,800,0.35,'255,240,200');
 phoneUI(290,420,500,1040,(x,y,w,h)=>{const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#3A5A8A');g.addColorStop(1,'#1A2A4A');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='300 120px Montserrat';ctx.fillText('07:12',x+w/2,y+220);ctx.font='600 30px Montserrat';ctx.fillText('суббота, 14 декабря',x+w/2,y+270);
  const k=(lt-0.3)/0.3;if(k>0){const s=backOut(Math.min(1,k));ctx.save();ctx.translate(x+w/2,y+420);ctx.scale(s,s);rr(-210,-70,420,150,26);ctx.fillStyle='rgba(255,255,255,0.92)';ctx.fill();ctx.textAlign='left';ctx.font='800 28px Montserrat';ctx.fillStyle='#1A1418';ctx.fillText('💬 Мама (новый номер)',-190,-22);ctx.font='600 26px Montserrat';ctx.fillStyle='#4A4A52';ctx.fillText('Не показывай, что ты…',-190,24);ctx.fillText('сейчас',-190,62);ctx.restore();}},true);
 povH2(PJ_C,SONYA.skin);if(lt>0.3)waves(540,700,0.3,lt,1.3);}
// ---------- 7. переписка
function B7(t,lt){ctx.save();cam(1.4,600,1250);L_room();ctx.restore();ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);
 phoneUI(240,300,600,1300,(x,y,w,h)=>{ctx.fillStyle='#EDE6DA';ctx.fillRect(x,y,w,h);chatHead(x,y+40,w,'Мама (новый номер)','в сети');
  let yy=y+220;const msgs=[[0.1,['Не показывай,','что ты знаешь.']],[0.9,['Посмотри на её','ладонь.']],[1.9,['У меня там шрам','с детства. ❤']]];msgs.forEach(([a,l])=>{const k=(lt-a)/0.25;const hh=bubble(x+30,yy,w-110,l,k);if(k>0)yy+=(hh||0)+24;});},true);povH2(PJ_C,SONYA.skin);}
// ---------- 8. вставка: шрам на маминой ладони (старое фото)
function B8(t,lt){ctx.fillStyle='#2A1E18';ctx.fillRect(0,0,W,H);ctx.save();ctx.translate(540,960);ctx.rotate(-0.05);const k=backOut(clamp(lt/0.35,0,1));ctx.scale(k,k);
 LS(1,30,6,14,0.5);rr(-380,-520,760,960,8);ctx.fillStyle='#F8F2E4';ctx.fill();LS(0);ctx.lineWidth=5;ctx.strokeStyle='#141012';ctx.stroke();rr(-330,-470,660,720,4);ctx.fillStyle='#C8B898';ctx.fill();ctx.restore();
 ctx.save();ctx.translate(540,960);ctx.rotate(-0.05);ctx.scale(k,k);ctx.beginPath();ctx.rect(-330,-470,660,720);ctx.clip();bigPalm(0,-30,1.3,MAMA.skin,true);ctx.fillStyle='rgba(200,150,80,0.18)';ctx.fillRect(-330,-470,660,720);ctx.restore();
 ctx.save();ctx.translate(540,960);ctx.rotate(-0.05);ctx.scale(k,k);LH('мамина рука',0,370,58,'#2A3A7A');ctx.restore();ringAt(560,960,190,(lt-0.6)/0.3,'ШРАМ');}
// ---------- 9. завтрак: она наливает чай
function B9(t,lt){ctx.save();cam(lerp(1.05,1.12,ease(lt/2.3)),560,1060);L_kitchen();steam(1010,1040,t);
 person(240,2050,1300,P_(SONYA_K,{look:[14,0],turn:0.3,mouth:'line',brow:0.7,arms:{l:[[-160,-600],[-110,-440]],r:[[160,-600],[110,-440]]}}),t);
 const r=Math.sin(lt*2)*0.5+0.5;person(720,1990,1300,P_(MOMF,{phone:false,look:[-10,8],turn:-0.3,mouth:'grin',arms:{l:[[-200,-620],[-120,-460]],r:[[230,-640],[lerp(140,180,r),lerp(-430,-470,r)]]}}),t);ctx.restore();}
// ---------- 10. гладкая ладонь
function B10(t,lt){ctx.save();cam(1.8,700,900);L_kitchen();ctx.restore();ctx.fillStyle='rgba(20,10,10,0.25)';ctx.fillRect(0,0,W,H);tube([[1200,1700],[700,1200]],170,FAKE.cardi);bigPalm(560,980,lerp(1.5,1.6,ease(lt/2.9)),FAKE.skin,false);
 ringAt(560,960,260,(lt-0.45)/0.25,'НЕТ ШРАМА');}
// ---------- 11. «что ты там высматриваешь?»
function B11(t,lt){ctx.save();cam(1.55,700,800);L_kitchen();steam(1010,1040,t);ctx.restore();const sz=lerp(2600,2900,ease(lt/2.4));
 CU(P_(MOMF,{phone:false,mouth:talkM('mama',t,'grin'),look:[0,2],tilt:lerp(0,-0.14,ease(lt/1.5))}),540,900,sz,t);ctx.fillStyle='rgba(20,10,20,0.12)';ctx.fillRect(0,0,W,H);}
// ---------- 12. папа уходит
function B12(t,lt){ctx.save();cam(lerp(1.05,1.12,ease(lt/3.8)),540,1000);L_hallM();const w=clamp((lt-2.6)/1.2,0,1);
 person(lerp(560,760,w),2050,1450,P_(PAPA,{sweat:false,mouth:talkM('papa',t,'grin'),lid:0.3,look:[-10,0],turn:-0.2,arms:{l:[[-170,-600],[-110,-450]],r:[[220,-760],[lerp(200,320,0.5+0.5*Math.sin(t*9)),-980]]}}),t);
 rr(lerp(560,760,w)-260,1450,170,130,10);FO('#5A3A28',6);ctx.restore();}
function B13(t,lt){ctx.save();const sh=lt<0.3?Math.sin(lt*90)*12:0;ctx.translate(sh,0);cam(1.7,560,700);L_hallM();ctx.restore();if(lt<0.5)waves(560,700,0.05,lt,2);}
// ---------- 14. вдвоём
function B14(t,lt){ctx.save();cam(lerp(1.05,1.1,ease(lt/2.7)),560,1060);L_kitchen();steam(1010,1040,t);
 person(250,2060,1200,P_(SONYA_K,{look:[14,0],turn:0.3,mouth:'line',brow:1.0,sweat:true,arms:{l:[[-160,-600],[-110,-440]],r:[[160,-600],[110,-440]]}}),t);
 person(760,1990,1450,P_(MOMF,{phone:true,look:[-14,6],turn:-0.3,mouth:'grin'}),t);ctx.restore();ctx.fillStyle='rgba(20,10,30,0.15)';ctx.fillRect(0,0,W,H);}
// ---------- 15. телефон на столе вибрирует
function buzzOn(t){return [40.3,41.0,41.7].some(a=>t>a&&t<a+0.45);}
function B15(t,lt){ctx.fillStyle='#8A5A3A';ctx.fillRect(0,0,W,H);for(let i=0;i<24;i++)SO([[0,i*85+Math.sin(i)*20],[W,i*85+Math.cos(i)*24]],3,'rgba(60,30,15,0.35)');
 ell(860,500,150,80);FO('#F2EEE6',6);ell(860,500,110,56);ctx.fillStyle='#7A4A2A';ctx.fill();steam(860,460,t);
 const bz=buzzOn(t),jx=bz?Math.sin(t*90)*8:0;ctx.save();ctx.translate(540+jx,1050);ctx.rotate(0.12);LS(1,20,10,10,0.4);rr(-180,-360,360,720,46);ctx.fillStyle='#141418';ctx.fill();LS(0);ctx.lineWidth=7;ctx.strokeStyle='#050507';ctx.stroke();
 rr(-160,-336,320,672,34);ctx.fillStyle=bz||lt>1.3?'#2A4A7A':'#101014';ctx.fill();if(bz||lt>1.3){ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='800 34px Montserrat';ctx.fillText('💬 1 сообщение',0,-40);}ctx.restore();
 if(bz){LLi(540,1050,400,0.4,'150,200,255');waves(540,1000,0,(t-40.3)%0.7,1.6);}}
// ---------- 16. Соня смотрит
function B16(t,lt){ctx.save();cam(1.6,300,780);L_kitchen();ctx.restore();CU(P_(SONYA_K,{look:[6,12],mouth:'o',brow:1.2,eyeR:33,sweat:true}),540,900,2550,t);LLi(540,1500,600,0.3,'150,200,255');}
// ---------- 17. экран: «Мама ❤ — Я приземлилась»
function B17(t,lt){ctx.fillStyle='#2A1A12';ctx.fillRect(0,0,W,H);phoneUI(240,320,600,1280,(x,y,w,h)=>{const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#3A2A4A');g.addColorStop(1,'#140E1E');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='300 110px Montserrat';ctx.fillText('09:41',x+w/2,y+200);
  const k=(lt-0.1)/0.3;if(k>0){const s=backOut(Math.min(1,k));ctx.save();ctx.translate(x+w/2,y+400);ctx.scale(s,s);rr(-250,-90,500,200,26);ctx.fillStyle='rgba(255,255,255,0.94)';ctx.fill();ctx.textAlign='left';ctx.font='900 34px Montserrat';ctx.fillStyle='#C8302A';ctx.fillText('Мама ❤',-226,-36);ctx.font='700 30px Montserrat';ctx.fillStyle='#1A1418';ctx.fillText('Я приземлилась.',-226,10);ctx.fillText('Буду дома через час.',-226,52);ctx.font='600 22px Montserrat';ctx.fillStyle='#8A8A92';ctx.fillText('сейчас',150,-36);ctx.restore();}},true);
 ringAt(440,700,120,(lt-1.2)/0.3,'ЕЁ ТЕЛЕФОН');}
// ---------- 18. финал: «Скоро нас будет двое»
function B18(t,lt){ctx.save();cam(1.55,700,800);L_kitchen();ctx.restore();const sz=lerp(2800,3150,ease(lt/3.4));
 CU(P_(MOMF,{phone:true,mouth:talkM('mama',t,'grin'),look:[0,0],tilt:lerp(0,-0.12,ease(lt/2.5))}),540,900,sz,t);ctx.fillStyle='rgba(8,6,16,0.55)';ctx.fillRect(0,0,W,H);eyeGlow(540,900,sz,0.85);if(lt>0.3)pulse2(t,0.35);}
function END2(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('МАМА НЕ МАМА · СЕРИЯ 2',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
render=function(t){RTS=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 let i=0;for(let k=0;k<SC2.length;k++)if(t>=SC2[k][0])i=k;const lt=t-SC2[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC2[i][1](t,lt);ctx.restore();
 title2(t);sfxWords(t);if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=SY2[i];drawSubs(t);};
