// ===== «ОДИН ДОМА» v3 · серия 1 — планы (смена каждые 1–2,5 с, как в референсе) =====
const KN1=[7.3,7.8,8.3],KN2=[9.9,10.3,10.7,11.1],RAT=[27.9,28.3,28.7,29.1,29.5,30.0,30.4],BIG=[39.0,39.9,40.8,41.7],JRK=[];for(let a=59.7;a<66.0;a+=0.6)JRK.push(+a.toFixed(2));
const doorJerk=t=>{let s=0;JRK.concat([65.6,66.6]).forEach(k=>{const e=t-k;if(e>=0&&e<0.5)s+=Math.exp(-e*9)*(k===66.6?2:1);});return s;};
const handleK=t=>{let s=0;RAT.forEach(k=>{const e=t-k;if(e>=0&&e<0.4)s+=Math.sin(Math.min(1,e/0.12)*Math.PI*0.5)*Math.exp(-Math.max(0,e-0.12)*12);});return Math.min(1,s)*0.7;};
const tagOver=(r,x,y)=>[x,y+r.hy-r.h*1.15-30];
function gm(t){return clamp(lip('G',t)*1.1,0,1);}
function title(t){if(t>2.4)return;const a=clamp((2.4-t)/0.3,0,1),k=bo(t/0.35);ctx.save();ctx.globalAlpha=a;ctx.translate(540,330);ctx.scale(k,k);ctx.rotate(-0.03);ctx.font='900 118px Montserrat';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=22;ctx.strokeStyle='#16121A';ctx.strokeText('ОДИН ДОМА',0,0);ctx.fillStyle='#fff';ctx.fillText('ОДИН ДОМА',0,0);
 ctx.rotate(0.05);rr(-120,62,240,70,10);ctx.fillStyle='#E8302A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#16121A';ctx.stroke();ctx.font='900 44px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 1',0,99);ctx.restore();}
// --- 0.0 родители уходят на ночную
function S01(t,u){ctx.save();cam(1+u*0.02,540,980);hall(t,{ang:1.15,dark:0.04,clock:'19:40'});
 const rp=P2(440,1560,880,O(PAPA,{hR:[2.4,-0.9+Math.sin(t*11)*0.12],mR:'point',hL:[-0.3,3.1],emo:'calm',look:0.6}),t);
 const rm=P2(650,1585,840,O(MAMA,{hR:[1.3+Math.sin(t*9)*0.3,-2.6],hL:[-0.2,3.0],bag:'#5A3A2A',look:0.7}),t);
 const rb=P2(865,1765,980,O(BOY,{emo:'calm',hL:[-1.3+Math.sin(t*8)*0.3,-2.6],look:-0.6}),t);ctx.restore();
 nameTag('ПАПА',...tagOver(rp,440,1560),u-0.35,'#5A8AE8');nameTag('МАМА',...tagOver(rm,650,1585),u-0.5,'#5A8AE8');nameTag('ТЫ',...tagOver(rb,865,1765),u-0.2);topTag('ВЕЧЕР · 19:40',u-0.1);title(t);}
// --- 2.3 «на ночной — до утра»: папа грозит пальцем, мама шлёт поцелуй
function S02(t,u){ctx.save();cam(1.75+u*0.03,560,1080);hall(t,{ang:1.15,dark:0.04,clock:'19:40'});
 P2(440,1560,880,O(PAPA,{hR:[2.2,-1.6+Math.sin(t*13)*0.18],mR:'point',hL:[-0.3,3.1],tilt:-0.05,look:0.5}),t);
 const kiss=kf(u,[[0,[0.3,1.2]],[0.35,[-0.68,-0.5],'bo'],[0.9,[-0.68,-0.5]],[1.2,[2.3,-1.6],'bo']]);
 P2(660,1585,840,O(MAMA,{hR:kiss,hL:[-0.2,3.0],bag:'#5A3A2A',look:0.6,blink:u>0.4&&u<0.9}),t);ctx.restore();
 if(u>1.2){const k=u-1.2;for(let i=0;i<3;i++){const x=760+i*40+Math.sin(k*5+i)*20,y=760-k*220-i*60;if(k*3-i*0.3<0)continue;ctx.save();ctx.translate(x,y);ctx.scale(1.4,1.4);ctx.beginPath();ctx.moveTo(0,10);ctx.bezierCurveTo(-26,-8,-12,-30,0,-14);ctx.bezierCurveTo(12,-30,26,-8,0,10);F('#E8406A',4);ctx.restore();}}
 topTag('ВЕЧЕР · 19:40',1);}
// --- 4.5 дверь закрылась — ты один
function S03(t,u){const ang=kf(u,[[0,1.15],[0.55,0,'eo']]);ctx.save();cam(1.04-u*0.02,540,980);
 hall(t,{ang,dark:kf(u,[[0,0.04],[1.2,0.22]]),clock:'19:40',gapChars:t=>{P2(430,1760,1100,O(PAPA,{hR:[1.2,-2.0+Math.sin(t*9)*0.2]}),t);P2(640,1780,1060,O(MAMA,{hR:[1.0,-2.2+Math.sin(t*8)*0.2],bag:'#5A3A2A'}),t);}});
 if(u>0.5&&u<0.75){dust(540,240,500,u-0.5,14);}
 P2(865,1765,980,O(BOY,{emo:u>0.7?'worry':'calm',hL:kf(u,[[0,[-1.3+Math.sin(t*8)*0.3,-2.6]],[0.6,[-1.2,-2.2]],[1.0,[-0.25,3.2]]]),look:kf(u,[[0,-0.6],[0.8,-0.6],[1.0,0.6],[1.3,-0.4]])}),t);ctx.restore();}
// --- 5.9 окно со снегом, часы 00:18 → 00:19
function S04(t,u){ctx.save();cam(1+u*0.04,540,860);damask(0,0,W,H,'#DCCBA8');
 rr(90,240,640,940,10);FB('#F2EEE4',8);ctx.save();rr(118,268,584,884,4);ctx.clip();ctx.fillStyle=lg(0,268,0,1152,[[0,'#0A1230'],[1,'#26345E']]);ctx.fillRect(118,268,584,884);
 rr(150,560,520,600,0);ctx.fillStyle='#141C34';ctx.fill();for(let r=0;r<6;r++)for(let c=0;c<5;c++){const lit=(r*5+c)%7===2||(r===3&&c===1&&Math.sin(t*2)>0);rr(176+c*100,590+r*92,60,58,3);ctx.fillStyle=lit?'#F2C86A':'#222A44';ctx.fill();}
 L([[640,1152],[640,700]],10,'#0A0A12');scr(()=>{ctx.fillStyle=rg(640,700,4,300,[[0,'rgba(255,170,80,0.75)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(118,268,584,884);});ell(640,700,12,12);ctx.fillStyle='#FFD28A';ctx.fill();snowIn(118,268,584,884,t,120,90);ctx.restore();
 L([[410,268],[410,1152]],14,'#F2EEE4');L([[118,700],[702,700]],14,'#F2EEE4');
 [[60,'#C8443A'],[760,'#C8443A']].forEach(([x,c],i)=>{ctx.beginPath();ctx.moveTo(x,200);ctx.quadraticCurveTo(x+(i?40:-40)+Math.sin(t*1.2+i)*6,700,x+(i?-10:10),1240);ctx.lineTo(x+(i?100:-100)+80*(i?1:-1)*0,1240);ctx.lineTo(x+(i?100:-100),200);ctx.closePath();FB(c,6);for(let k=0;k<6;k++){ell(x+(i?50:-50),280+k*160,10,10);ctx.fillStyle='rgba(255,230,200,0.5)';ctx.fill();}});
 rr(40,1170,760,50,8);FB('#F2EEE4',6);rr(150,1060,110,110,14);FB('#B85A3A',5);[[-30,-60],[0,-90],[30,-60]].forEach(([dx,dy])=>{ell(205+dx,1060+dy,26,44,dx*0.02);FB('#4A9A5A',4);});
 rr(830,600,220,110,14);FB('#1E1C22',5);const flip=u>0.6&&u<0.75;ctx.save();ctx.translate(940,672);ctx.scale(1,flip?0.3:1);ctx.font='800 64px Montserrat';ctx.textAlign='center';ctx.fillStyle='#FF4A3A';ctx.fillText(u<0.68?'00:18':'00:19',0,0);ctx.restore();
 ctx.fillStyle='rgba(18,24,58,0.28)';ctx.fillRect(0,0,W,H);ctx.restore();topTag('НОЧЬ · 00:19',u-0.6);}
// --- 7.2 стук! ты подпрыгиваешь, телефон летит
function S05(t,u){const d=knockK(t,KN1);ctx.save();cam(1.02,540,980);hall(t,{dark:0.2,dsh:Math.abs(d)*26});wavesAt(540,560,t,KN1);
 const jt=u-0.1,jump=jt>0?Math.max(0,Math.sin(Math.min(1,jt/0.35)*Math.PI))*70:0,st=jt>0;
 const arms=st?{hL:kf(jt,[[0,[-0.4,1.4]],[0.15,[-1.5,-2.7],'bo'],[0.7,[-1.5,-2.7]],[1.0,[-0.7,1.2]]]),hR:kf(jt,[[0,[-0.6,1.0]],[0.15,[1.5,-2.7],'bo'],[0.7,[1.5,-2.7]],[1.0,[0.7,1.2]]])}:{hR:[-0.6,1.0],mR:'hold',pR:phoneP(),hL:[0.4,1.4]};
 P2(800,1745,980,O(BOY,Object.assign({emo:st?'fear':'calm',look:st?-0.8:0.1,dy:jump,sq:st&&jt<0.12?0.9:1},arms)),t);
 if(st&&jt<0.8){const k=jt/0.8,px=mix(760,610,k),py=1300-Math.sin(k*Math.PI)*420+k*360;ctx.save();ctx.translate(px,py);ctx.rotate(k*9);rr(-24,-42,48,84,8);F('#1E1E26',5);rr(-18,-34,36,66,4);ctx.fillStyle='#8AD0FF';ctx.fill();ctx.restore();}
 else if(st){ctx.save();ctx.translate(610,1660);ctx.rotate(1.3);rr(-24,-42,48,84,8);F('#1E1E26',5);rr(-18,-34,36,66,4);ctx.fillStyle='#8AD0FF';ctx.fill();ctx.restore();}
 ctx.restore();topTag('НОЧЬ · 00:19',1);}
// --- 8.9 крупно: тебе страшно
function S06(t,u){ctx.save();const r0={h:980/6.9};cam(1.85+u*0.06,520,1720-980+r0.h*0.5+r0.h*1.55);hall(t,{dark:0.22});P2(520,1720,980,O(BOY,{emo:'fear',look:-0.8,breath:2.2,hL:[-0.3,2.0],hR:[0.3,2.0]}),t);ctx.restore();}
// --- 9.8 дверь крупно: тук-тук
function S07(t,u){const d=knockK(t,KN2);ctx.save();cam(2.0+u*0.05,540,720);hall(t,{dark:0.2,dsh:Math.abs(d)*20});ctx.restore();KN2.forEach(k=>{waves(380,700,t-k,-1);waves(700,700,t-k,1);});}
// --- 11.5 ты на цыпочках идёшь к двери
function S08(t,u){ctx.save();cam(1.05+u*0.02,620,1000);hall(t,{dark:0.2});const x=mix(900,640,sm(u/2.4));
 P2(x,1745,980,O(BOY,{walk:u*5.2,dir:-1,emo:'fear',look:-0.8,hL:[0.5,1.3],hR:[-0.3,1.4],lean:-0.04,dy:Math.abs(Math.sin(u*5.2))*10}),t);ctx.restore();}
// --- 14.0 в глазке: «газовщик»
function gazLanding(t,o){landing(t);P2(880,1440,900,O(GAZ2,{look:Math.sin(t*0.9)*0.9,hR:[-0.4,2.2],hL:[-0.3,3.1]}),t);
 P2(o.x||560,o.y||1820,o.Hh||1300,O(GAZ,Object.assign({emo:'calm',mo:gm(t)},o.p||{})),t);}
function S09(t,u){const knock=u<0.6;peep(t,()=>gazLanding(t,{p:{hR:knock?[1.3,-2.4+Math.abs(Math.sin(u*14))*0.4]:kf(u,[[0.6,[1.0,-1.6]],[0.9,[0.7,-1.1],'bo']]),mR:knock?'fist':'hold',pR:u>0.75?idP:null,hL:[-0.4,3.0],look:0}}),{z:1.0,fy:860});
 nameTag('ГАЗОВЩИК?',540,330,u-0.4,'#F2C83A');topTag('ГЛАЗОК',u);}
// --- 16.4 «утечка, сейчас рванёт!» — разводит руками
function S10(t,u){const sp=kf(u,[[0,0],[1.1,0],[1.35,1,'bo'],[1.8,1],[2.0,0]]);
 peep(t,()=>gazLanding(t,{p:{hL:mix([-0.9,1.6],[-2.4,-2.2],sp),hR:u<0.6?[0.8,-1.0]:mix([1.3,-0.4+Math.sin(t*8)*0.1],[2.4,-2.2],sp),mR:u<0.6?'point':'open',emo:sp>0.5?'angry':'calm',look:0}}),{z:1.5,fy:760});}
// --- 18.5 ты у двери: открыть?
function S11(t,u){ctx.save();const h=980/6.9;cam(1.85+u*0.05,600,1720-980+h*0.5+h*1.55);hall(t,{dark:0.22,peepLit:true});
 P2(600,1720,980,O(BOY,{emo:'worry',look:kf(u,[[0,-0.9],[0.5,-0.9],[0.6,0.5],[1.0,0.5],[1.1,-0.9]]),hR:[-1.3,-0.3],mR:'open',hL:[-0.3,2.6],tilt:-0.06}),t);ctx.restore();}
// --- 20.4 удостоверение (размытый фон) — нет печати
function S12(t,u){blurBG(()=>{landing(t);},16);ctx.fillStyle='rgba(10,8,16,0.25)';ctx.fillRect(0,0,W,H);topTag('УДОСТОВЕРЕНИЕ',u);
 const jit=Math.sin(t*17)*3;ctx.save();ctx.translate(540,900+jit);ctx.scale(1+u*0.04,1+u*0.04);ctx.rotate(-0.06+Math.sin(t*3)*0.01);rr(-310,-200,620,400,22);FB('#F2F0E8',7);rr(-280,-170,180,230,8);FB('#A8B0BC',4);ell(-190,-90,52,60);ctx.fillStyle='#7A8494';ctx.fill();rr(-240,-20,100,60,20);ctx.fill();
 ctx.font='900 58px Montserrat';ctx.textAlign='left';ctx.fillStyle='#C8302A';ctx.fillText('ГОРГАЗ',-70,-100);ctx.font='700 34px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('МАСТЕР',-70,-40);ctx.fillText('№ 0471',-70,10);rr(-70,60,330,24,6);ctx.fillStyle='#E2E0D8';ctx.fill();rr(-280,90,180,70,6);ctx.setLineDash([10,8]);ctx.lineWidth=4;ctx.strokeStyle='#9A98A0';ctx.stroke();ctx.setLineDash([]);
 if(u>1.0){const k=eo((u-1.0)/0.4);ctx.beginPath();ctx.ellipse(-190,125,130,70,0,-Math.PI/2,-Math.PI/2+Math.PI*2*k);ctx.lineWidth=10;ctx.strokeStyle='#E8302A';ctx.stroke();}ctx.restore();
 hose([1180,1560],[1000,1320],[860,1150],120,GAZ.top);hand4(840,1120,330,2.45,GAZ.gloves,'hold',t);
 if(u>1.3)redPop('НЕТ ПЕЧАТИ',540,1250,u-1.3,84,0.04);}
// --- 22.6 он подходит к глазку вплотную
function S13(t,u){const k=eo(u/2.0),Hh=mix(1300,4400,k),h=Hh/6.9,y=mix(1820,880+Hh-h*0.5,k);peep(t,()=>gazLanding(t,{x:560,y,Hh,p:{emo:'smirk',look:0,hR:[-0.4,3.0],hL:[0.4,3.0],noblink:true}}),{z:1,fy:900});}
// --- 24.7 «Мы знаем, что ты один»
function S14(t,u){const Hh=4000,h=Hh/6.9;peep(t,()=>gazLanding(t,{x:560,y:900+Hh-h*0.5,Hh,p:{emo:'smirk',look:0,mo:gm(t),hR:[-0.5,-1.3+Math.sin(t*10)*0.1],mR:'point',hL:[0.4,3.0],tilt:Math.sin(t*1.5)*0.05,noblink:true}}),{z:1,fy:900});
 if(u>1.0)redPop('ОНИ ЗНАЮТ',540,1520,u-1.0,96);}
// --- 26.5 ты отшатываешься, руки ко рту
function S15(t,u){ctx.save();const h=980/6.9;cam(1.85,560,1720-980+h*0.5+h*1.55);hall(t,{dark:0.24});
 P2(560,1720,980,O(BOY,{emo:'fear',look:-0.6,lean:kf(u,[[0,0],[0.2,-0.07,'bo']]),hL:kf(u,[[0,[-0.3,2.5]],[0.2,[0.74,-0.5],'bo']]),hR:kf(u,[[0,[0.3,2.5]],[0.2,[-0.74,-0.5],'bo']]),breath:2.5}),t);ctx.restore();}
// --- 27.7 ручка дёргается
function S16(t,u){ctx.save();cam(2.7,690,820);hall(t,{dark:0.2,handle:handleK(t),dsh:handleK(t)*10});ctx.restore();RAT.forEach(k=>{waves(330,820,t-k,-1);});}
// --- 29.5 ты пятишься
function S17(t,u){ctx.save();cam(1.05,600,1000);hall(t,{dark:0.22,handle:handleK(t),dsh:handleK(t)*8});const x=mix(640,880,sm(u/1.6));
 P2(x,1745,980,O(BOY,{walk:u*4.5,dir:1,emo:'fear',look:-0.9,hL:[0.6,1.0],hR:[-0.6,1.0],lean:0.05}),t);ctx.restore();RAT.forEach(k=>waves(330,820,t-k,-1));}
// --- 31.4 телефон: маме — «абонент недоступен»
function phoneScreen(t,u,mode){const sx=540,sy=980;ctx.save();ctx.translate(sx+Math.sin(t*13)*3,sy+Math.cos(t*11)*3);ctx.rotate(-0.03);rr(-250,-470,500,940,56);F('#16141C',8);rr(-224,-440,448,880,40);ctx.fillStyle=lg(0,-440,0,440,[[0,'#1E2A4A'],[1,'#0E1222']]);ctx.fill();
 if(mode==='call'){ell(0,-210,110,110);F('#E8B8A0',5);ctx.font='900 110px Montserrat';ctx.textAlign='center';ctx.fillStyle='#9A3040';ctx.fillText('М',0,-170);ctx.font='800 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('Мама ❤',0,-30);ctx.font='600 38px Montserrat';ctx.fillStyle='#A8B0C8';ctx.fillText('вызов'+'...'.slice(0,1+Math.floor(t*3)%3),0,30);ell(0,300,62,62);ctx.fillStyle='#E8302A';ctx.fill();ctx.save();ctx.translate(0,300);ctx.rotate(2.4);rr(-34,-12,68,24,12);ctx.fillStyle='#fff';ctx.fill();ctx.restore();}
 else{ctx.font='800 40px Montserrat';ctx.textAlign='left';ctx.fillStyle='#A8B0C8';ctx.fillText('Контакты',-190,-370);[['Дед ☎','этажом ниже',true],['Мама ❤','',false],['Папа','',false],['Саня','',false]].forEach(([a,b,hl],i)=>{const y=-280+i*120;rr(-200,y-50,400,100,20);ctx.fillStyle=hl?'#2EAA5A':'rgba(255,255,255,0.06)';ctx.fill();ctx.font='800 44px Montserrat';ctx.fillStyle='#fff';ctx.fillText(a,-170,y+4);if(b){ctx.font='600 28px Montserrat';ctx.fillStyle='#DFF8E8';ctx.fillText(b,-170,y+38);}});}
 ctx.restore();}
function povHands(t,lx,ly,rx,ry,sk,sl){hose([140,2100],[150,1650],[lx,ly],130,sl||'#7AA8D8');hand4(lx,ly,300,-0.35,sk||'#F2CFB0','hold',t);hose([940,2100],[930,1650],[rx,ry],130,sl||'#7AA8D8');hand4(rx,ry,300,0.35,sk||'#F2CFB0','hold',t);}
function S18(t,u){blurBG(()=>hall(t,{dark:0.35}),16);ctx.fillStyle='rgba(8,8,16,0.3)';ctx.fillRect(0,0,W,H);phoneScreen(t,u,'call');povHands(t,300,1300,780,1300);
 if(u>1.0){const k=bo((u-1.0)/0.3);ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-380,-80,760,160,30);ctx.fillStyle='#F4F2EE';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#16121A';ctx.stroke();ell(-300,0,44,44);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('!',-300,22);ctx.textAlign='left';ctx.font='900 42px Montserrat';ctx.fillStyle='#16121A';ctx.fillText('АБОНЕНТ',-230,-8);ctx.fillStyle='#E8302A';ctx.fillText('НЕДОСТУПЕН',-230,40);ctx.restore();}}
// --- 33.4 крупно: прижимаешь телефон
function S19(t,u){ctx.save();const h=980/6.9;cam(1.85+u*0.05,840,1720-980+h*0.5+h*1.55);hall(t,{dark:0.24});P2(840,1720,980,O(BOY,{emo:'fear',look:-0.9,breath:2.6,hR:[-0.75,0.9],mR:'hold',pR:phoneP(),hL:[0.7,1.0],tilt:0.04}),t);ctx.restore();}
// --- 35.2 замок: в скважине что-то скрежещет
function S20(t,u){ctx.save();cam(3.0+u*0.1,676,930);const turn=Math.sin(t*38)*0.06+kf(u,[[0,0],[1.6,0.7]]);hall(t,{dark:0.2,turn,dsh:3});ctx.restore();
 for(let i=0;i<14;i++){const k=((u*1.4+rnd(i))%1);ell(540+(rnd(i+9)-0.5)*60+k*20,1000+k*500,4,4);ctx.fillStyle=`rgba(200,200,210,${1-k})`;ctx.fill();}if(Math.sin(t*25)>0.6){scr(()=>{ctx.fillStyle=rg(540,990,2,80,[[0,'rgba(255,230,160,0.9)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(400,850,280,280);});}
 waves(400,990,(u%0.6),-1);waves(680,990,(u%0.6),1);}
// --- 37.0 твои руки держат вертушку замка
function S21(t,u){ctx.save();cam(3.0,676,930);const turn=0.7+Math.sin(t*30)*0.08;hall(t,{dark:0.2,turn,dsh:4});ctx.restore();const j=Math.sin(t*31)*6;povHands(t,470+j,1010,610-j,1000);}
// --- 38.8 удары! дверь гнётся, ты падаешь
function S22(t,u){const d=knockK(t,[39.0,39.9],0.5);ctx.save();cam(1.05,560,1000);hall(t,{dark:0.2,dsh:Math.abs(d)*40});dust(540,230,500,t-39.0);dust(540,230,500,t-39.9);
 const fall=kf(u,[[0.2,0],[0.55,1,'eo']]);P2(mix(620,720,fall),1745,980,O(BOY,{emo:'fear',look:-0.8,sit:fall,lean:kf(u,[[0.2,0],[0.35,0.12],[0.6,0]]),hL:fall>0.5?[-0.7,-1.4]:kf(u,[[0,[-0.5,1.2]],[0.25,[-1.5,-2.7],'bo']]),hR:fall>0.5?[0.7,-1.4]:kf(u,[[0,[0.5,1.2]],[0.25,[1.5,-2.7],'bo']])}),t);ctx.restore();}
// --- 40.7 косяк трескается
function S23(t,u){const d=knockK(t,[40.8,41.7],0.5);ctx.save();cam(2.2,740,920);hall(t,{dark:0.2,crack:kf(u,[[0.1,0],[0.3,0.55,'eo'],[1.0,0.55],[1.2,1,'eo']]),dsh:Math.abs(d)*30});dust(780,800,200,t-40.8,18);dust(780,1000,200,t-41.7,18);ctx.restore();}
// --- 42.7 ты на полу
function S24(t,u){ctx.save();const h=980/6.9,hy=1740-980+h*0.5+2.4*h;cam(1.85,560,hy+h*1.4);hall(t,{dark:0.24,crack:1});P2(560+u*14,1740,980,O(BOY,{emo:'fear',sit:1,look:-0.8,hL:[-0.6,-1.2+Math.sin(t*7)*0.05],hR:[0.6,-1.2],breath:2.5,tilt:0.05}),t);ctx.restore();}
// --- 44.4 на площадке: срывает кепку, второй с монтировкой
function S25(t,u){ctx.save();cam(1.05+u*0.02,540,1000);landing(t);const thr=u>0.65;
 P2(320,1720,1150,O(GAZ2,{emo:'angry',look:0.6,hR:kf(u,[[0,[0.6,1.0]],[0.4,[0.7,-2.4],'bo']]),mR:'fist',pR:crowP,hL:[-0.3,3.0]}),t);
 const hr=kf(u,[[0,[0.3,2.0]],[0.15,[-0.45,-2.25]],[0.45,[0.6,-2.6]],[0.65,[2.0,0.2],'bo'],[1.2,[0.5,2.6]]]);
 P2(640,1800,1250,O(GAZ,{emo:'angry',look:-0.3,hR:hr,mR:thr?'open':'fist',pR:(u>=0.15&&!thr)?idP:null,hL:[-0.6,2.4],mL:'fist',lean:kf(u,[[0.4,-0.05],[0.65,0.08,'bo'],[1.0,0]])}),t);
 if(thr){const k=clamp((u-0.65)/0.5,0,1),x=mix(900,980,k),y=1000+k*k*800-Math.sin(k*Math.PI)*200;ctx.save();ctx.translate(x,y);ctx.rotate(k*8);rr(-60,-40,120,80,8);F('#F2F0E8',5);rr(-50,-30,36,48,3);ctx.fillStyle='#A8B0BC';ctx.fill();rr(-6,-28,56,12,2);ctx.fillStyle='#C8302A';ctx.fill();ctx.restore();}
 rr(880,0,220,H,0);FB('#26345A',6);rr(880,0,40,H,0);ctx.fillStyle='#F2EEE4';ctx.fill();ctx.restore();topTag('ПЛОЩАДКА · 00:24',u);}
// --- 46.1 ты накидываешь цепочку
function S26(t,u){ctx.save();cam(2.4,720,700);const on=t>=47.1;const hx=on?mix(690,760,clamp((t-47.1)/0.4,0,1)):mix(800,700,sm(u/0.9)),hy=on?740:mix(780,650,sm(u/0.9));
 hall(t,{dark:0.2,chain:on?'on':'to',cto:[hx-10,hy-10]});ctx.restore();const s=[(hx-720)*2.4+540,(hy-700)*2.4+960];hose([1100,2100],[1000,1500],s,150,'#7AA8D8');hand4(s[0],s[1],330,0.6,'#F2CFB0','hold',t);}
// --- 47.6 БАХ! дверь распахивается до цепочки
function S27(t,u){const ang=t<48.05?0:kf(t-48.05,[[0,0],[0.08,0.74,'eo'],[0.25,0.62],[0.45,0.68]]);ctx.save();cam(1.05,560,1000);hall(t,{dark:0.2,ang,chain:'on',chainJ:t>48.05&&t<48.6?4:0});dust(560,240,520,t-48.05,30);
 const st=t>48.05,jt=t-48.05;P2(800,1745,980,O(BOY,{emo:'fear',look:-0.9,dy:st?Math.max(0,Math.sin(Math.min(1,jt/0.35)*Math.PI))*60:0,lean:st?0.08:0,hL:st?kf(jt,[[0,[-0.5,1.2]],[0.12,[-1.5,-2.7],'bo'],[0.8,[-0.7,-1.3]]]):[-0.4,1.4],hR:st?kf(jt,[[0,[0.5,1.2]],[0.12,[1.5,-2.7],'bo'],[0.8,[0.7,-1.3]]]):[0.4,1.4]}),t);ctx.restore();
 if(st)scr(()=>{ctx.fillStyle=`rgba(255,220,140,${0.25*Math.exp(-jt*3)})`;ctx.fillRect(0,0,W,H);});}
// рука в перчатке в щели
function glove(t,sx,sy,hx,hy,s){hose([sx,sy],[(sx+hx)/2+20,(sy+hy)/2-30],[hx,hy],64*s,GAZ.top);const a=Math.atan2(hy-sy,hx-sx)-Math.PI/2;hand4(hx,hy,170*s,a,GAZ.gloves,'grab',t);}
function S28(t,u){ctx.save();cam(1.7+u*0.04,660,840);const d=hall(t,{dark:0.24,ang:0.68+Math.sin(t*3)*0.01,chain:'on'});glove(t,720,760,590+Math.sin(t*1.7)*50,840+Math.sin(t*2.3)*90,1);
 scr(()=>{ctx.fillStyle=lg(700,0,400,0,[[0,'rgba(255,210,120,0.22)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(300,200,460,1300);});ctx.restore();}
// --- 52.0 прижался к стене
function S29(t,u){ctx.save();const h=980/6.9;cam(1.85+u*0.05,900,1720-980+h*0.5+h*1.55);hall(t,{dark:0.26,ang:0.68,chain:'on'});P2(900,1720,980,O(BOY,{emo:'fear',look:-0.9,hL:[0.74,-0.5],hR:[-0.74,-0.5],breath:2.8,tilt:-0.04}),t);ctx.restore();}
// --- 54.0 перчатка нащупывает цепочку
function S30(t,u){ctx.save();cam(2.1,690,740);hall(t,{dark:0.24,ang:0.68,chain:'on',chainJ:u>1.2?2:0});const k=sm(u/1.6);glove(t,720,780,mix(600,672,k)+Math.sin(t*3)*12,mix(900,690,k)+Math.sin(t*4)*10,0.9);ctx.restore();}
// --- 56.0 бита в углу / 56.9 контакт «Дед»
function S31(t,u){ctx.save();cam(2.4+u*0.1,880,1230);hall(t,{dark:0.24,ang:0.68,chain:'on'});scr(()=>{ctx.fillStyle=rg(880,1220,20,260,[[0,'rgba(255,220,140,0.35)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(500,800,800,800);});ctx.restore();nameTag('БИТА',540,420,u-0.15,'#E8302A');}
function S31b(t,u){blurBG(()=>hall(t,{dark:0.35,ang:0.68,chain:'on'}),16);ctx.fillStyle='rgba(8,8,16,0.3)';ctx.fillRect(0,0,W,H);phoneScreen(t,u,'list');povHands(t,300,1300,780,1300);}
// --- 57.6 в щели — его лицо
function S32(t,u){ctx.save();cam(2.2+u*0.06,690,720);hall(t,{dark:0.26,ang:0.7,chain:'on',gapChars:t=>{const Hh=1500,h=Hh/6.9;P2(800,798+Hh-h*0.5,Hh,O(GAZ,{emo:'smirk',look:-0.9,noblink:true,tilt:-0.1}),t);}});ctx.restore();}
// --- 59.6 цепочка натянута, дзынь
function S33(t,u){const j=doorJerk(t);ctx.save();cam(2.6,700,660);hall(t,{dark:0.22,ang:0.62+j*0.08,chain:'on',chainJ:j*5,pull:0.1+u*0.12});ctx.restore();JRK.forEach(k=>{if(k<61.7)waves(540,560,t-k,1);});}
// --- 61.6 планку вырывает из косяка
function S34(t,u){const j=doorJerk(t);let pl=0.35;JRK.forEach(k=>{if(t>k&&k>61.5)pl+=0.12*eo((t-k)/0.15);});ctx.save();cam(3.2,750,650);hall(t,{dark:0.22,ang:0.62+j*0.08,chain:'on',chainJ:j*5,pull:Math.min(0.85,pl),crack:1});dust(765,640,120,t-63.4,14);ctx.restore();}
// --- 63.6 бита или дед?
function S35(t,u){ctx.save();const h=980/6.9;cam(1.85,560,1720-980+h*0.5+h*1.55);hall(t,{dark:0.26,ang:0.62+doorJerk(t)*0.08,chain:'on',pull:0.85});const lk=kf(u,[[0,-0.9],[0.45,-0.9],[0.55,0.9],[1.05,0.9],[1.15,-0.9]]);
 P2(560,1720,980,O(BOY,{emo:'fear',look:lk,hR:[-0.75,0.9],mR:'hold',pR:phoneP(),hL:[0.5,2.2],breath:2.4}),t);ctx.restore();if(lk<-0.5)pill('БИТА?',250,760,(u%1.1)-0.0,'#E8302A',44);if(lk>0.5)pill('ДЕД?',830,760,u-0.55,'#3A7AE8',44);}
// --- 65.4 хруст — шуруп вылетел, удар
function S36(t,u){const j=doorJerk(t);ctx.save();const fr=t>66.6;cam(fr?1.12:1.05,560,1000);hall(t,{dark:0.24,ang:0.62+j*0.08,chain:'on',chainJ:j*6,pull:t>65.6?0.95:0.85,crack:1});
 if(t>65.6){const k=clamp((t-65.6)/0.7,0,1);ctx.save();ctx.translate(740-k*300,640-Math.sin(k*Math.PI)*200+k*k*900);ctx.rotate(k*20);rr(-6,-16,12,32,3);FB('#B8B8C4',3);ctx.restore();}
 P2(880,1745,980,O(BOY,{emo:'fear',look:-0.9,hL:[-0.6,-1.4],hR:[0.6,-1.4],lean:0.04,breath:2.6}),t);dust(700,640,300,t-66.6,26);ctx.restore();
 if(fr){ctx.fillStyle=`rgba(120,10,10,${0.25*clamp((t-66.6)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}}
// --- 67.4 выбор
function portrait(x,y,o,t){ctx.save();rr(x-92,y-92,184,184,26);ctx.fillStyle=o===DED?'#2A3A5A':'#5A2A2A';ctx.fill();ctx.clip();const Hh=1500,h=Hh/6.9;P2(x,y+Hh-h*0.5-h*0.15,Hh,o,t);ctx.restore();rr(x-92,y-92,184,184,26);ctx.lineWidth=6;ctx.strokeStyle='#16121A';ctx.stroke();}
function S37(t,u){blurBG(()=>{hall(t,{dark:0.4,ang:0.66,chain:'on',pull:0.95,crack:1});glove(t,720,760,600+Math.sin(t*1.7)*40,840+Math.sin(t*2.3)*60,1);},14);ctx.fillStyle='rgba(10,8,16,0.42)';ctx.fillRect(0,0,W,H);
 if(u>0.15){const k=bo((u-0.15)/0.35);ctx.save();ctx.translate(540,300);ctx.scale(k,k);ctx.font='900 82px Montserrat';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=16;ctx.strokeStyle='#16121A';ctx.strokeText('ЧТО ТЫ СДЕЛАЕШЬ?',0,0);ctx.fillStyle='#F2C83A';ctx.fillText('ЧТО ТЫ СДЕЛАЕШЬ?',0,0);ctx.restore();}
 [[0.8,640,'#E8302A','1','УДАРИТЬ ПО РУКАМ','битой — и захлопнуть дверь',O(BOY,{emo:'angry',look:0})],[1.1,1040,'#2E6AE8','2','ПОЗВОНИТЬ ДЕДУ','он живёт этажом ниже',O(DED,{emo:'worry'})]].forEach(([d,y,c,n,a,b,o],i)=>{if(u<d)return;const k=bo((u-d)/0.35),pu=1+0.015*Math.sin(t*5+i*2);ctx.save();ctx.translate(540,y);ctx.scale(k*pu,k*pu);ctx.translate(-540,-y);
  rr(70,y-160,940,320,34);ctx.fillStyle='#1A1A24';ctx.fill();ctx.lineWidth=9;ctx.strokeStyle=c;ctx.stroke();portrait(250,y,o,t);ctx.textAlign='left';ctx.font='900 52px Montserrat';ctx.fillStyle='#fff';ctx.fillText(a,375,y-4);ctx.font='600 34px Montserrat';ctx.fillStyle='#B8B8C8';ctx.fillText(b,375,y+50);ell(950,y-120,36,36);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#16121A';ctx.stroke();ctx.font='900 42px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(n,950,y-105);ctx.restore();});
 if(u>1.3){const k=bo((u-1.3)/0.3);ctx.save();ctx.translate(540,840);ctx.scale(k,k);ell(0,0,40,40);ctx.fillStyle='#16121A';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='800 28px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('или',0,10);ctx.restore();}
 if(u>1.7)pill('ПИШИ 1 ИЛИ 2 В КОММЕНТАРИЯХ',540,1300,u-1.7,'#8A8AA0',34);}
const SH=[[0,S01,1560],[2.3,S02,1560],[4.5,S03,1560],[5.9,S04,1560],[7.2,S05,1560],[8.9,S06,1560],[9.8,S07,1560],[11.5,S08,1560],[14.0,S09,1560],[16.4,S10,1560],[18.5,S11,1560],[20.4,S12,1560],[22.6,S13,1560],[24.7,S14,1560],[26.5,S15,1560],[27.7,S16,1560],[29.5,S17,1560],[31.4,S18,1560],[33.4,S19,1560],[35.2,S20,1560],[37.0,S21,1560],[38.8,S22,1560],[40.7,S23,1560],[42.7,S24,1560],[44.4,S25,1560],[46.1,S26,1560],[47.6,S27,1560],[49.6,S28,1560],[52.0,S29,1560],[54.0,S30,1560],[56.0,S31,1560],[56.9,S31b,1560],[57.6,S32,1560],[59.6,S33,1560],[61.6,S34,1560],[63.6,S35,1560],[65.4,S36,1560],[67.4,S37,-1]];
// ---------- субтитры (караоке, как в референсе), слова-звуки, тряска ----------
function subs(t,y){if(y<0)return;let L0=null;for(const l of LINES)if(t>=l[0]-0.05&&t<=l[1]+0.35)L0=l;if(!L0)return;const [a,b,txt,WT]=L0;let rows=txt.split('|');
 if(rows.length===1&&txt.length>16){const ws=rows[0].split(' ');let best=1,bd=1e9;for(let i=1;i<ws.length;i++){const d=Math.abs(ws.slice(0,i).join(' ').length-ws.slice(i).join(' ').length);if(d<bd){bd=d;best=i;}}rows=[ws.slice(0,best).join(' '),ws.slice(best).join(' ')];}
 const pop=1+0.06*Math.exp(-(t-a)*14);ctx.save();ctx.translate(540,y);ctx.scale(pop,pop);ctx.font='900 76px Montserrat';ctx.textBaseline='middle';ctx.lineJoin='round';const sp=ctx.measureText(' ').width;let wi=0;
 rows.forEach((r,ri)=>{const ws=r.split(' ').filter(Boolean),it=ws.map(w=>({hot:w.startsWith('*'),tx:w.replace('*',''),ts:WT[wi++]}));it.forEach(q=>q.w=ctx.measureText(q.tx).width);const tot=it.reduce((s,q)=>s+q.w,0)+sp*(it.length-1),fs=Math.min(1,980/tot);
  ctx.save();ctx.translate(0,(ri-(rows.length-1)/2)*92);ctx.scale(fs,fs);let x=-tot/2;it.forEach(q=>{const on=t>=q.ts;ctx.textAlign='left';ctx.lineWidth=14;ctx.strokeStyle='#16121A';ctx.strokeText(q.tx,x,0);ctx.fillStyle=on?(q.hot?'#F23B2E':'#FFFFFF'):'#A9A7B6';ctx.fillText(q.tx,x,0);x+=q.w+sp;});ctx.restore();});ctx.restore();}
function camShake(t){let x=0,y=0;HITS.forEach(([t0,a])=>{const d=t-t0;if(d>=0&&d<0.45){const k=a*(1-d/0.45);x+=Math.sin(d*90)*k;y+=Math.cos(d*77)*k;}});return [x,y];}
function sfxWords(t){WORDS.forEach(([t0,w,x,y,r])=>{const d=t-t0;if(d<0||d>0.9)return;const k=d<0.1?d/0.1*1.25:(d<0.2?mix(1.25,1,(d-0.1)/0.1):1),a=d>0.7?1-(d-0.7)/0.2:1;ctx.save();ctx.globalAlpha=a;ctx.translate(x+Math.sin(d*60)*4,y+Math.cos(d*50)*4);ctx.rotate(r);ctx.scale(k,k);ctx.font='900 124px Montserrat';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=20;ctx.strokeStyle='#16121A';ctx.strokeText(w,0,0);ctx.fillStyle='#F2C83A';ctx.fillText(w,0,0);ctx.restore();});}
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SH.length;k++)if(t>=SH[k][0])i=k;const u=t-SH[i][0];const [sx,sy]=camShake(t);
 ctx.save();ctx.translate(sx,sy);if(i>0){const p=1+0.05*(1-eo(u/0.3));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SH[i][1](t,u);ctx.restore();
 sfxWords(t);if(i>0&&u<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-u/0.07)})`;ctx.fillRect(0,0,W,H);}subs(t,SH[i][2]);
 if(t>DUR-0.4){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.4)/0.4,0,1)})`;ctx.fillRect(0,0,W,H);}}
