let LIPX=__LIPX__;
const mudAt=t=>t<11.6?0:(t<19.65?0.5:1);
__LIB__
const LINES=[
 [0.3,1.85,'МАШИНА СВЕРНУЛА|К *ЛЕСОПИЛКЕ.'],[2.49,3.74,'И ТУТ Я ВСЁ *ПОНЯЛ.'],
 [4.2,5.58,'«СИДИ СПОКОЙНО, ДАНИИЛ.»'],[5.9,7.2,'«СКОРО ВСЁ *ЗАКОНЧИТСЯ.»'],
 [7.6,8.66,'У ВОРОТ ОНА ПРИТОРМОЗИЛА.'],[9.0,9.72,'ЭТО БЫЛ МОЙ *ШАНС.'],[10.06,11.96,'Я ДЁРНУЛ ДВЕРЬ —|И ВЫКАТИЛСЯ В *ГРЯЗЬ.'],
 [13.6,15.23,'Я БЕЖАЛ, НЕ ОГЛЯДЫВАЯСЬ.'],[15.53,16.57,'СЗАДИ СВЕТИЛ *ФОНАРЬ.'],
 [16.9,17.4,'«*СТОЙ!»'],[17.69,18.45,'«ХУЖЕ *БУДЕТ!»'],
 [19.6,20.12,'*КОРЕНЬ.'],[20.54,21.76,'Я РУХНУЛ ЛИЦОМ В ЛИСТЬЯ.'],[22.04,23.8,'И ЧЬЯ-ТО РУКА|СХВАТИЛА МЕНЯ ЗА *ПЛЕЧО.'],
 [24.3,24.79,'«*ВСТАВАЙ!»'],[25.23,26.17,'«ЭТО НЕ Я ПИСАЛА.»'],[26.5,27.75,'«У СЛАВЫ МОЙ *ТЕЛЕФОН!»'],
 [28.22,30.2,'МЫ ВЫБЕЖАЛИ НА ТРАССУ|И ЗАМАХАЛИ *РУКАМИ.'],
 [31.85,33.45,'МАШИНА ЗАТОРМОЗИЛА|В МЕТРЕ ОТ НАС.'],[33.87,34.95,'ЗА РУЛЁМ СИДЕЛ *ПАПА.'],
 [35.4,36.9,'«САДИТЕСЬ. *БЫСТРО.»'],
 [37.43,40.15,'ТОЛЬКО НА ЗАДНЕМ СИДЕНЬЕ|ЛЕЖАЛА ТА САМАЯ *ПАПКА.'],[40.29,42.31,'КОТОРУЮ Я ВИДЕЛ|У СЛАВЫ НА *КУХНЕ.'],
];
__PRE__
__EXTRA__
// ---------- ФОНЫ СЕРИИ 3 ----------
function sawmill(t){cached('sawmill',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A1026');g.addColorStop(1,'#26304A');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<50;i++){circ(rnd(i)*W,rnd(i+9)*500,2);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
 for(let i=0;i<9;i++){const x=i*130-20;ctx.fillStyle='#0C1222';P([[x-90,900],[x+40,300+rnd(i)*120],[x+170,900]]);ctx.fill();}
 // ангар
 P([[120,620],[540,430],[960,620],[960,1300],[120,1300]]);F('#4A3A30',7);for(let x=140;x<960;x+=50)S([[x,640-Math.abs(x-540)*0.45+20],[x,1300]],3,'rgba(0,0,0,0.25)');
 rr(380,880,320,420,6);F('#2A2420',6);rr(400,900,280,390,4);ctx.fillStyle='#1A1614';ctx.fill();
 rr(330,700,420,90,8);F('#C9A24A',6);ctx.font='900 54px Montserrat, Inter, sans-serif';ctx.fillStyle='#2A1A10';ctx.textAlign='center';ctx.fillText('ЛЕСОПИЛКА',540,764);
 // штабеля брёвен
 [[40,1180],[760,1200]].forEach(([x,y])=>{for(let r=0;r<3;r++)for(let c=0;c<4-r;c++){circ(x+60+c*70+r*35,y+120-r*62,36);F('#B07A48',5);circ(x+60+c*70+r*35,y+120-r*62,20);ctx.lineWidth=3;ctx.strokeStyle='#7A4A28';ctx.stroke();}});
 // ворота и забор
 ctx.fillStyle='#3A3A44';ctx.fillRect(0,1300,W,40);for(let x=0;x<W;x+=60){if(x>330&&x<750)continue;rr(x,1180,40,220,4);F('#6A5A4A',5);}
 rr(330,1150,26,300,6);F('#5A6070',5);rr(724,1150,26,300,6);F('#5A6070',5);
 for(let i=0;i<7;i++)S([[356+i*0,1200+i*30],[724,1200+i*30]],0);
 // земля
 ctx.fillStyle='#3A3026';ctx.fillRect(0,1400,W,H-1400);for(let i=0;i<14;i++){ell(rnd(i+3)*W,1500+rnd(i+5)*380,60+rnd(i)*80,12);ctx.fillStyle='rgba(20,14,10,0.5)';ctx.fill();}
});
 const fl=0.85+0.15*Math.sin(t*20);circ(540,660,26);ctx.fillStyle=`rgba(255,220,140,${fl})`;ctx.fill();const g=ctx.createRadialGradient(540,700,20,540,1100,800);g.addColorStop(0,`rgba(255,220,140,${0.3*fl})`);g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function gate(open){ctx.save();for(let k=0;k<2;k++){const s=k?-1:1,x0=k?724:356;ctx.save();ctx.translate(x0,1170);ctx.scale(s*(1-open*0.7),1);rr(0,0,184,250,4);ctx.lineWidth=8;ctx.strokeStyle='#5A6070';ctx.stroke();for(let i=1;i<6;i++)S([[i*32,0],[i*32,250]],5,'#5A6070');S([[0,0],[184,250]],5,'#5A6070');ctx.restore();}ctx.restore();}
function roadNight(t,scroll){nightForest(t,scroll);ctx.fillStyle='#2A2C34';ctx.fillRect(0,1500,W,420);S([[0,1500],[W,1500]],6);
 for(let x=-260;x<W+260;x+=260){ctx.fillStyle='#E8E4DA';ctx.fillRect(((x-scroll*500)%(W+260)+W+260)%(W+260)-130,1700,130,16);}
 for(let x=20;x<W;x+=160){rr(x,1430,12,80,3);F('#9AA0A8',4);}rr(-20,1420,W+40,30,8);F('#C8CCD4',5);
 S([[150,1500],[150,800]],14,OL);S([[150,1500],[150,800]],8,'#5A6070');S([[150,800],[260,770]],10,'#5A6070');rr(230,755,70,22,8);F('#3A3E48',4);
 const lg=ctx.createRadialGradient(265,780,10,265,1300,700);lg.addColorStop(0,'rgba(255,236,170,0.35)');lg.addColorStop(1,'rgba(255,236,170,0)');ctx.fillStyle=lg;P([[240,775],[290,775],[600,1600],[-80,1600]]);ctx.fill();}
function folder(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);rr(-260,-180,520,360,14);F('#3A5A8A',7);rr(-250,-200,180,40,10);F('#3A5A8A',6);rr(-200,-60,400,150,8);F('#F4F2EE',5);
 ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('ЗОРИН-СТРОЙ',0,0);ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#C62828';ctx.fillText('ДОГОВОР · ПОДПИСАНО',0,50);ctx.restore();}


// ---------- ДВИЖЕНИЯ ИЗ ВТОРОГО ВИДЕО ----------
MV.cover=()=>({l:{e:[-170,330],w:[-25,195],h:'palm'}});
MV.guard=()=>({l:{e:[-190,300],w:[-95,135],h:'palm'},r:{e:[190,300],w:[95,135],h:'palm'}});
MV.chest=()=>({r:{e:[160,410],w:[20,380],h:'palm'}});
MV.pointL=()=>({l:{e:[-230,290],w:[-420,220],h:'point'}});
const jump=(t,t0)=>{const d=t-t0;return d>=0&&d<0.32?-Math.sin(d/0.32*Math.PI)*45:0;};
function sweat(x,y,t,s=1){const ph=(t*0.8)%1;ctx.save();ctx.translate(x,y+ph*60*s);ctx.globalAlpha=1-ph*0.6;ctx.beginPath();ctx.moveTo(0,-22*s);ctx.quadraticCurveTo(14*s,0,0,10*s);ctx.quadraticCurveTo(-14*s,0,0,-22*s);ctx.fillStyle='#9AD4FF';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#141018';ctx.stroke();ctx.restore();}
function povHands(t,k,tr){const j=Math.sin(t*30)*tr;[[-1,300],[1,780]].forEach(([s,x])=>{ctx.save();ctx.translate(x+j*s,lerp(2100,1600,k));ctx.rotate(-s*0.25);ctx.fillStyle='#3E5A3A';ctx.beginPath();ctx.roundRect(-70,40,140,400,40);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#141018';ctx.stroke();ctx.scale(2.6,2.6);palm(0,0,Math.PI,s,'#EEC6A4');ctx.restore();});}
// ---------- СЦЕНЫ ----------
function F1(t,lt){const z=t>2.4?ease(clamp((t-2.4)/0.6,0,1)):0;ctx.save();cam(lerp(1.0,1.6,z),lerp(540,800,z),lerp(980,900,z));carInterior(t);carExtra(t);
 hero(270,2050,1500,Object.assign({},LEBED,{look:[10,2],lid:0.45,brow:'calm',mouth:'flat',turn:0.5,arms:{l:{e:[-170,430],w:[-120,620]},r:{e:[170,430],w:[120,620]}}}),t);
 hero(800,2060+jump(t,2.45)*1.5,1450,Object.assign({},DANYA,{look:lt<1.2?[14,-2]:(lt<2.4?[-14,2]:[Math.sin(t*9)*14,2]),lid:lt<2.4?0.2:0,brow:lt<2.4?'calm':'up',mouth:lt<2.4?'flat':'o',turn:-0.4,tilt:lt<1.2?0.06:-0.04,arms:(t>2.45&&t<3.3)?MV.guard():null,mud:mudAt(t)}),t);
 wheel(270,1260,230,t);dash();ctx.restore();
 // указатель за окном проносится
 if(lt<1.6){const k=lt/1.6;ctx.save();ctx.globalAlpha=0.9;ctx.translate(lerp(1300,-300,k),560);P([[0,0],[270,0],[310,55],[270,110],[0,110]]);F('#3A3A44',5);ctx.font='800 34px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ЛЕСОПИЛКА →',140,68);ctx.restore();}
 const ph=Math.sin(t*9)>0;ctx.fillStyle=ph?'rgba(255,40,40,0.06)':'rgba(40,90,255,0.06)';ctx.fillRect(0,0,W,H);vig(0.45);if(z>0.5)pulse2(t,0.3);}
function F2(t,lt){ctx.save();cam(1.0,540,960);policeWindow(t);ctx.save();rr(60,160,960,1100,60);ctx.clip();ctx.fillStyle='#1A1C24';ctx.fillRect(60,160,960,1100);rr(560,480,520,900,60);F('#2A2A30',5);
 hero(520,2350,2100,Object.assign({},LEBED,{look:[-8,4],lid:0.5,brow:'calm',mouth:'smirk',mouthOpen:lip('L',t),tilt:0.05,arms:{l:{e:[-200,430],w:[-150,620]}}}),t);ctx.restore();
 // рука Дани дёргает ручку — заперто
 const jig=Math.sin(t*28)*12*(lt>0.8&&lt<2.6?1:0);ctx.save();ctx.translate(880+jig,1330);rr(-70,-20,140,40,16);F('#9AA0A8',5);ctx.restore();ctx.save();ctx.translate(900+jig,1360);ctx.scale(2.4,2.4);palm(0,0,Math.PI*0.9,1,'#EEC6A4');ctx.restore();
 if(lt>1.0){ctx.save();ctx.globalAlpha=clamp((lt-1.0)/0.3,0,1);rr(700,1440,330,70,14);ctx.fillStyle='rgba(18,10,14,0.9)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#F23B2E';ctx.stroke();ctx.font='800 34px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('🔒 ЗАПЕРТО',865,1488);ctx.restore();}
 ctx.restore();vig(0.4);}
function F3(t,lt){ctx.save();cam(lerp(1.0,1.06,lt/2.5),540,1100);sawmill(t);sawmillExtra(t);gate(0);
 const k=easeOut(clamp(lt/1.6,0,1));policeRear(540,lerp(2100,1640,k),lerp(1.3,0.85,k),t);
 ctx.restore();if(lt>1.4){const b=clamp((lt-1.4)/0.3,0,1);ctx.fillStyle=`rgba(255,30,30,${0.18*b})`;ctx.fillRect(0,0,W,H);}vig(0.45);tag(7.6,t,'ЛЕСОПИЛКА · 04:11',540,150,'#C9A24A');}
function F4(t,lt){ctx.save();cam(1.0,540,1000);sawmill(t);sawmillExtra(t);gate(0);
 // бок машины с открытой дверью
 ctx.save();ctx.translate(900,1650);rr(-500,-330,700,280,40);F('#F0F0F4',7);ctx.fillStyle='#2B3F86';ctx.fillRect(-500,-200,700,50);rr(-440,-310,300,120,20);ctx.fillStyle='#22283E';ctx.fill();circ(-380,-40,70);F('#141414',6);circ(100,-40,70);F('#141414',6);
 const dopen=easeOut(clamp(lt/0.3,0,1));ctx.save();ctx.translate(-120,-330);ctx.scale(lerp(1,0.25,dopen),1);rr(-260,0,260,280,10);F('#E8E8EC',6);ctx.restore();ctx.restore();
 // Даня выкатывается: кувырок, падение, подъём
 const r1=clamp(lt/1.2,0,1),x=lerp(720,300,easeOut(r1));
 if(lt<1.2){ctx.save();ctx.translate(x,lerp(1380,1420,r1)+Math.sin(r1*Math.PI)*-120);ctx.rotate(-r1*Math.PI*2*0.95);hero(0,400,800,Object.assign({},DANYA,{look:[0,0],lid:0.4,brow:'up',mouth:'o',arms:MV.panic(),mud:mudAt(t)}),t);ctx.restore();}
 else if(lt<2.2){const k=ease(clamp((lt-1.5)/0.7,0,1));heroRot(300,1790,800,Object.assign({},DANYA,{look:[10,-4],lid:0.2,brow:'up',mouth:'o',arms:{l:{e:[-200,380],w:[-330,420],h:'palm'},r:{e:[200,380],w:[330,420],h:'palm'}},mud:mudAt(t)}),t,lerp(-1.45,0,k));}
 else{hero(300,1790,800,Object.assign({},DANYA,{look:[-12,0],lid:0,brow:'up',mouth:'o',walk:lt*10,stride:2,lean:-0.12,arms:MV.run(lt*10),mud:mudAt(t)}),t);}
 if(lt>1.15&&lt<1.4){for(let i=0;i<10;i++){circ(300+(rnd(i)-0.5)*300,1780-rnd(i+5)*120*(lt-1.15)*8,10+rnd(i)*10);ctx.fillStyle='#4A3A2A';ctx.fill();}}
 ctx.restore();vig(0.45);}
function F5(t,lt){const run=lt*2.6;ctx.save();cam(1.0,540,1000);nightForest(t,run);
 ctx.save();ctx.globalCompositeOperation='lighter';const fl=0.7+0.3*Math.sin(t*9);const g=ctx.createLinearGradient(0,1300,800,1500);g.addColorStop(0,`rgba(255,240,180,${0.35*fl})`);g.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=g;P([[-40,1200],[900,1450],[850,1900],[-40,1500]]);ctx.fill();ctx.restore();
 const ph=lt*11;hero(600,1800,1050,Object.assign({},DANYA,{look:lt%1.4<0.5?[-16,0]:[14,0],tilt:lt%1.4<0.5?-0.12:0.03,lid:0.05,brow:'up',mouth:'o',walk:ph,stride:2.4,lean:0.14,arms:MV.run(ph),mud:mudAt(t)}),t);
 ctx.restore();vig(0.55);tag(15.5,t,'ЗА СПИНОЙ — ФОНАРЬ',540,150,'#E8C040');}
function F6(t,lt){ctx.save();cam(lerp(1.15,1.3,lt/2.6),540,1050);nightForest(t,6+lt*1.5);
 const ph=lt*9;hero(540,1880,1150,Object.assign({},LEBED,{look:[0,2],lid:0.3,brow:'angry',angry:1.4,mouth:'o',mouthOpen:lip('L',t),walk:ph,stride:1.6,lean:0.06,arms:{r:{e:[230,290],w:[420,220],h:'point'},l:{e:[-200,380],w:[-300,300],h:'fist'}}}),t);
 const [lx,ly]=[540-300*1150/1100*1.0,1880-1150+300*1150/1100];ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(lx,ly,10,lx,ly+500,700);g.addColorStop(0,'rgba(255,245,200,0.6)');g.addColorStop(1,'rgba(255,245,200,0)');ctx.fillStyle=g;P([[lx,ly],[lx-500,1920],[lx+300,1920]]);ctx.fill();ctx.restore();
 rr(lx-40,ly-20,70,40,10);F('#2A2A30',5);circ(lx-40,ly,16);ctx.fillStyle='#FFF6D0';ctx.fill();
 ctx.restore();vig(0.55);tag(16.9,t,'ЛЕБЕДЕВА',540,150,'#F23B2E');}
function F7(t,lt){ctx.save();cam(1.05,540,1100);nightForest(t,9);const f=ease(clamp(lt/0.45,0,1));
 ctx.save();ctx.translate(820,1800);rr(-170,-22,340,44,22);F('#5A3A22',5);S([[-150,0],[-200,-60]],12,'#5A3A22');ctx.restore();
 if(f>0.95){for(let i=0;i<14;i++){ctx.save();ctx.translate(150+rnd(i)*700,1780-((lt-0.45)*200*rnd(i+3))%80);ctx.rotate(i);ctx.beginPath();ctx.ellipse(0,0,14,7,0,0,Math.PI*2);ctx.fillStyle=['#D88A30','#C25A28','#E8B040'][i%3];ctx.fill();ctx.restore();}}
 heroRot(820,1820,860,Object.assign({},DANYA,{look:[0,10],lid:0,brow:'up',mouth:'o',arms:f<1?MV.panic():{l:{e:[-200,380],w:[-330,420],h:'palm'},r:{e:[200,380],w:[330,420],h:'palm'}},mud:mudAt(t)}),t,-f*1.45);
 ctx.restore();if(lt>0.42&&lt<0.55){ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fillRect(0,0,W,H);}vig(0.5);tag(19.6,t,'КОРЕНЬ',540,150,'#F23B2E');}
function F8(t,lt){ctx.save();cam(lerp(1.8,2.1,lt/2.2),360,1650);nightForest(t,9);
 heroRot(820,1820,860,Object.assign({},DANYA,{look:[-10,-8],lid:0.1,brow:'up',mouth:'o',arms:{l:{e:[-200,380],w:[-330,420],h:'palm'},r:{e:[200,380],w:[330,420],h:'palm'}},mud:mudAt(t)}),t,-1.45);
 const k=easeOut(clamp((lt-0.6)/0.6,0,1));ctx.save();ctx.translate(lerp(-100,250,k),lerp(1300,1560,k));ctx.rotate(0.6);S([[-400,-300],[0,0]],60,OL);S([[-400,-300],[0,0]],44,'#1E1E24');ctx.scale(2.2,2.2);palm(0,0,Math.PI*0.75,1,'#F0C9A8');ctx.restore();
 ctx.restore();vig(0.55);pulse2(t,0.3);}
function F9(t,lt){ctx.save();cam(1.05,540,1100);nightForest(t,9);const k=ease(clamp((lt-1.0)/1.0,0,1));
 heroRot(880,1820,820,Object.assign({},DANYA,{look:t>26.4?[-14,0]:[-14,-6],lid:0.1,brow:'up',mouth:'o',arms:t>26.6?MV.cover():{l:{e:[-230,300],w:[-400,220],h:'palm'}},mud:mudAt(t)}),t,lerp(-1.45,0,k));
 hero(lerp(300,420,k),1820,800,Object.assign({},VIKA,{look:[14,6],lid:0.15,brow:t>25.2?'sad':'angry',mouth:'o',mouthOpen:lip('V',t),lean:lerp(0.22,0.05,k),tilt:(t>25.2&&t<26.3)?Math.sin(t*14)*0.07:0,arms:t<25.2?{r:{e:[230,lerp(400,330,k)],w:[400,lerp(440,240,k)],h:'palm'},l:{e:[-160,420],w:[-130,590]}}:(t<26.4?MV.chest():MV.pointL())}),t);
 ctx.restore();vig(0.5);tag(24.3,t,'ВИКА',540,150,'#F23B2E');if(t>26.5)pulse2(t,0.25);}
function F10(t,lt){ctx.save();cam(lerp(1.0,1.06,lt/3.6),540,1000);const runK=clamp(1-(lt-1.5)/0.4,0,1);roadNight(t,lt<1.5?lt*2.5:3.75);
 const ph=lt*11;
 if(lt<1.5){hero(380,1820,940,Object.assign({},VIKA,{look:[12,0],lid:0.1,brow:'up',mouth:'o',walk:ph+1.2,stride:2.2,lean:0.12,arms:MV.run(ph+1.2)}),t);hero(700,1860,1020,Object.assign({},DANYA,{look:[12,0],lid:0.05,brow:'up',mouth:'o',walk:ph,stride:2.4,lean:0.14,arms:MV.run(ph),mud:mudAt(t)}),t);}
 else{const j=Math.abs(Math.sin(t*6))*28;hero(380,1820,940,Object.assign({},VIKA,{look:[14,-4],lid:0.1,brow:'up',mouth:'o',arms:MV.up(t+0.5)}),t);hero(700,1860-j,1020,Object.assign({},DANYA,{look:[14,-4],lid:0,brow:'up',mouth:'o',arms:MV.up(t),mud:mudAt(t)}),t);}
 ctx.restore();const hl=clamp((lt-1.6)/1.6,0,1);const g=ctx.createRadialGradient(W,1500,20,W,1500,1100*hl+100);g.addColorStop(0,`rgba(255,250,220,${0.75*hl})`);g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);vig(0.5);tag(28.2,t,'ТРАССА',540,150,'#5AA0FF');}
function F11(t,lt){ctx.save();cam(1.0,540,1000);roadNight(t,3.75);
 const k=easeOut(clamp(lt/1.3,0,1));const cx=lerp(1700,620,k);car(cx,1760,1.25,-cx/70);
 ctx.save();ctx.translate(cx,1760);ctx.scale(1.25,1.25);ctx.beginPath();ctx.rect(-230,-305,220,93);ctx.clip();ctx.fillStyle='#0E1018';ctx.fillRect(-230,-305,220,93);if(lt>1.6)hero(-110,170,470,Object.assign({},OLEG,{look:[-16,4],lid:0.35,brow:'sad',mouth:'flat'}),t);ctx.restore();
 hero(130,1810+jump(t,31.85),720,Object.assign({},VIKA,{look:[16,0],lid:0.1,brow:'up',mouth:'o',arms:lt<1.4?MV.guard():(lt>2.2?MV.chest():null)}),t);hero(300,1830+jump(t,31.8),770,Object.assign({},DANYA,{look:lt>2.2?[16,-2]:[16,0],lid:0,brow:'up',mouth:'o',arms:lt<1.4?MV.guard():null,mud:mudAt(t)}),t);
 if(lt<1.3){for(let i=0;i<4;i++){S([[cx+300+i*60,1700-i*20],[cx+500+i*80,1700-i*20]],6,'rgba(255,255,255,0.4)');}}
 ctx.restore();const g=ctx.createRadialGradient(cx-500,1620,10,cx-500,1620,600);g.addColorStop(0,'rgba(255,250,220,0.5)');g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);vig(0.45);if(t>33.9)tag(33.9,t,'ПАПА',540,150,'#5AA0FF');}
function F12(t,lt){ctx.fillStyle='#4A4E58';ctx.fillRect(0,0,W,H);ctx.save();cam(1.0,540,960);
 ctx.fillStyle='#1E2028';ctx.fillRect(0,0,W,H);ctx.fillStyle='#262832';ctx.fillRect(0,1300,W,H-1300);S([[0,1300],[W,1300]],8,'#0E0E12');
 rr(60,180,960,1080,60);ctx.fillStyle='#0E1018';ctx.fill();ctx.save();rr(60,180,960,1080,60);ctx.clip();ctx.fillStyle='#2A2C34';ctx.fillRect(60,180,960,1080);rr(560,500,520,900,60);F('#3A2A26',5);
 const pt=clamp((t-36.2)/0.3,0,1);hero(500,2350,2100,Object.assign({},OLEG,{look:[-4,6],lid:0.4,brow:'angry',angry:0.8,mouth:'flat',mouthOpen:lip('O',t),tilt:0.03,arms:pt>0?{l:{e:[-230,330],w:[-200+0,160],h:'point'}}:null}),t);ctx.restore();
 ctx.restore();vig(0.4);}
function F13(t,lt){ctx.save();const z=ease(clamp(lt/2.8,0,1));cam(lerp(1.0,1.5,z),540,1050);
 ctx.fillStyle='#24262E';ctx.fillRect(0,0,W,H);rr(40,700,1000,900,80);F('#3A2E2A',7);for(let x=120;x<1000;x+=140)S([[x,720],[x,1580]],4,'rgba(0,0,0,0.25)');rr(40,560,1000,180,60);F('#4A3A34',7);
 rr(60,200,960,320,30);ctx.fillStyle='#0E1424';ctx.fill();for(let i=0;i<8;i++){const x=(i*160+lt*400)%1100-60;ctx.fillStyle='#0A1020';ctx.fillRect(x,300,40,220);}
 folder(540,1120,1.2,-0.08);povHands(t,easeOut(clamp((lt-0.6)/1.0,0,1)),6);
 if(lt>0.8){ctx.save();ctx.globalAlpha=0.35*clamp((lt-0.8)/0.5,0,1);ctx.translate(540,1120);ctx.rotate(-0.08);rr(-260,-180,520,360,14);ctx.lineWidth=14;ctx.strokeStyle='#F23B2E';ctx.stroke();ctx.restore();}
 ctx.restore();sepia(0);vig(0.5);pulse2(t,0.3);tag(37.4,t,'ЗАДНЕЕ СИДЕНЬЕ',540,150,'#F23B2E');}
function F14(t,lt){ctx.save();cam(lerp(2.2,2.45,ease(lt/4)),540,800);ctx.fillStyle='#1A1C24';ctx.fillRect(0,0,W,H);
 rr(40,800,1000,1200,80);F('#3A2E2A',7);rr(-40,0,1160,420,0);ctx.fillStyle='#0E1424';ctx.fill();
 hero(540,2000+Math.sin(t*3.2)*6,1400,Object.assign({},DANYA,{look:lt<1.6?[Math.sin(t*7)*12,4]:[-6,-14],lid:0,brow:'up',mouth:lt<1.6?'o':'sad',tilt:Math.sin(t*2)*0.03,mud:mudAt(t)}),t);
 sweat(700,760,t,1.4);sweat(380,820,t+0.5,1.1);
 ctx.restore();
 // зеркало заднего вида с глазами папы
 const mk=easeOut(clamp((lt-1.4)/0.5,0,1));if(mk>0){ctx.save();ctx.globalAlpha=mk;ctx.translate(540,250);rr(-260,-80,520,160,40);F('#141418',8);rr(-240,-62,480,124,30);ctx.fillStyle='#2A3040';ctx.fill();ctx.save();rr(-240,-62,480,124,30);ctx.clip();ctx.fillStyle='#E2B48E';ctx.fillRect(-240,-62,480,124);
  [-80,80].forEach(dx=>{ctx.beginPath();ctx.ellipse(dx,0,46,24,0,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.stroke();ctx.beginPath();ctx.arc(dx-14,4,15,0,Math.PI*2);ctx.fillStyle='#3A4A5A';ctx.fill();ctx.fillStyle='#E2B48E';ctx.fillRect(dx-50,-30,100,20+lt*3);S([[dx-50,-10+lt*3],[dx+50,-14+lt*3]],7,OL);});
  S([[-130,-48],[-30,-36]],10,OL);S([[130,-48],[30,-36]],10,OL);ctx.restore();ctx.restore();}
 vig(0.5);if(lt>1.6)pulse2(t,0.35);}
function F15(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 4 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('МЕНЯ ПОХИТИЛИ · СЕРИЯ 3',540,1220);ctx.restore();}
const SC=[[0,F1],[4.1,F2],[7.5,F3],[10.0,F4],[13.5,F5],[16.8,F6],[19.5,F7],[22.0,F8],[24.2,F9],[28.1,F10],[31.7,F11],[35.3,F12],[37.3,F13],[40.2,F14],[44.2,F15]];
const SUBY=[1660,1640,1660,1180,1180,1660,1180,1180,1180,1180,1180,1640,1700,1660,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
