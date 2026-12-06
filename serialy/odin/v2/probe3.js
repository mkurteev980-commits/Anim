// «Один дома» v3 — по референсу пользователя (тёплый вектор, плашки, размытые вставки, карточки выбора)
const BOY={skin:'#F2CFB0',hair:'#3A2618',hairS:'curly',iris:'#5A3A26',top:'#7AA8D8',stripes:'rgba(60,100,170,0.35)',topT:'jacket',inner:'#9CC2EA',bot:'#5A7AB0',shoe:'#D8D4CC',freckles:true,emo:'worry',pose:'down',ph:0.3};
const GAZ={skin:'#D8A884',hair:'#2A2220',hairS:'short',cap:'#3A4658',iris:'#3A2A20',top:'#3A4658',topT:'jacket',inner:'#262C36',bot:'#2A2E36',shoe:'#18181C',gloves:'#1C1C22',patch:true,stubble:true,emo:'smirk',pose:'down',build:1.2,ph:1.1};
const DED={skin:'#EAC0A0',hair:'#E4E4E8',hairS:'bald',iris:'#5A6A7A',top:'#8A6E50',topT:'jacket',inner:'#E2D8C2',bot:'#45474F',shoe:'#3A2A20',glasses:true,mustache:'#EDEDF0',emo:'calm',pose:'down',ph:2.0};
const lg=(x0,y0,x1,y1,st)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;};
const rg=(x,y,r0,r1,st)=>{const g=ctx.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;};
const BL='#2A2228';function FB(c,w){ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w||5;ctx.strokeStyle=BL;ctx.lineJoin='round';ctx.stroke();}
function damask(x0,y0,w,h,base){ctx.fillStyle=base||'#E6D7B8';ctx.fillRect(x0,y0,w,h);for(let y=y0+40;y<y0+h;y+=150)for(let x=x0+((y/150|0)%2)*75+20;x<x0+w;x+=150){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(150,120,80,0.22)';ell(0,0,12,22);ctx.fill();ell(-14,10,8,12,-0.6);ctx.fill();ell(14,10,8,12,0.6);ctx.fill();rr(-4,20,8,22,3);ctx.fill();ctx.restore();}}
// ПРИХОЖАЯ (тёплая, как в референсе), ночь = лёгкий синий тон
function hall(t,o){o=o||{};damask(0,0,W,1400);
 ctx.fillStyle=lg(0,1400,0,H,[[0,'#B07A50'],[1,'#8A5A3A']]);ctx.fillRect(0,1400,W,H-1400);for(let r=0;r<12;r++){const y=1410+r*r*3.8;L([[0,y],[W,y]],3,'rgba(80,45,25,0.45)');for(let c=0;c<9;c++){const x=((c*170+r*85)%1200)-60;L([[x,y],[x,y+r*7+12]],3,'rgba(80,45,25,0.35)');}}
 rr(-10,1380,W+20,26,0);FB('#7A5034',5);
 // дверь (тёмно-синяя металлическая, как в референсе) с глазком, замками, цепочкой
 rr(300,200,480,1200,6);FB('#F2EEE4',6);rr(330,230,420,1170,4);FB('#2E3E62',6);ctx.save();rr(330,230,420,1170,4);ctx.clip();ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fillRect(330,230,120,1170);ctx.restore();
 ell(540,560,15,15);FB('#C8C8D0',4);ell(540,560,6,6);ctx.fillStyle='#120E14';ctx.fill();
 rr(660,770,28,96,10);FB('#E2C46C',4);rr(600,800,110,26,13);FB('#ECCE7A',4);rr(664,690,20,40,6);FB('#C8C8D0',3);rr(664,920,20,40,6);FB('#C8C8D0',3);
 if(o.chain){for(let k=0;k<7;k++){ell(690-k*24,640+k*5,11,8);ctx.lineWidth=5;ctx.strokeStyle='#B8B8C4';ctx.stroke();}}else{for(let k=0;k<6;k++){ell(700,640+k*18,7,10);ctx.lineWidth=5;ctx.strokeStyle='#B8B8C4';ctx.stroke();}}
 ctx.fillStyle='rgba(255,236,170,0.9)';ctx.fillRect(334,1394,412,6);
 // вешалка с куртками и шапками
 rr(20,300,240,24,6);FB('#8A5A3A',4);ell(70,282,46,26);FB('#C8443A',4);ell(190,282,40,24);FB('#3A3A48',4);
 [[60,'#7A3A8A'],[140,'#3A3A48'],[220,'#C88A3A']].forEach(([x,c])=>{ctx.beginPath();ctx.moveTo(x-50,330);ctx.quadraticCurveTo(x-64,560,x-58,800);ctx.lineTo(x+58,800);ctx.quadraticCurveTo(x+64,560,x+50,330);ctx.closePath();FB(c,5);for(let k=0;k<4;k++){ell(x,400+k*90,7,7);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();}ctx.save();ctx.globalAlpha=0.25;L([[x-28,360],[x-34,780]],10,'#fff');ctx.restore();});
 // обувница, тапки, коврик, розетка, календарь, часы
 rr(10,1250,280,150,10);FB('#9A6A44',5);L([[10,1320],[290,1320]],4,BL);[[70,'#D85A48'],[160,'#E8E2D6'],[240,'#4A4A58']].forEach(([x,c])=>{rr(x-34,1212,70,40,18);FB(c,4);});
 rr(890,300,170,210,8);FB('#F2EEE6',4);rr(890,300,170,46,8);FB('#C8443A',4);ctx.font='800 26px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('ДЕКАБРЬ',975,333);for(let i=0;i<20;i++){ell(912+(i%5)*32,370+Math.floor(i/5)*32,5,5);ctx.fillStyle='#4A4A52';ctx.fill();}
 rr(880,600,180,80,12);FB('#1E1C22',4);ctx.font='700 50px Montserrat';ctx.fillStyle='#FF4A3A';ctx.fillText(o.clock||'00:19',970,658);
 rr(960,1040,64,64,10);FB('#F2EEE6',4);ell(980,1072,6,6);ctx.fillStyle=BL;ctx.fill();ell(1004,1072,6,6);ctx.fill();
 ctx.save();ctx.translate(540,1560);ctx.scale(1,0.3);rr(-280,-130,560,260,30);FB('#A8443A',6);ctx.font='900 70px Montserrat';ctx.fillStyle='rgba(255,230,200,0.5)';ctx.fillText('WELCOME',0,24);ctx.restore();
 // лампа-абажур
 L([[540,0],[540,110]],4,BL);ctx.beginPath();ctx.moveTo(470,190);ctx.lineTo(500,110);ctx.lineTo(580,110);ctx.lineTo(610,190);ctx.closePath();FB('#F2E2B8',4);
 ctx.fillStyle=`rgba(20,26,60,${o.dark===undefined?0.25:o.dark})`;ctx.fillRect(0,0,W,H);}
function tag(txt,x,y,col,pt){ctx.save();ctx.font='900 46px Montserrat';const w=ctx.measureText(txt).width+48;rr(x-w/2,y-40,w,76,16);ctx.fillStyle='#16121A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=col||'#E8302A';ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(txt,x,y+15);if(pt){ctx.beginPath();ctx.moveTo(x-14,y+36);ctx.lineTo(x,y+56);ctx.lineTo(x+14,y+36);ctx.closePath();ctx.fillStyle=col||'#E8302A';ctx.fill();}ctx.restore();}
function topTag(txt){ctx.save();ctx.font='800 34px Montserrat';const w=ctx.measureText(txt).width+50;rr(540-w/2,180,w,60,14);ctx.fillStyle='#16121A';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#5A6ACA';ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(txt,540,222);ctx.restore();}
function sword(txt,x,y,r){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);ctx.font='900 120px Montserrat';ctx.textAlign='center';ctx.lineWidth=16;ctx.strokeStyle='#16121A';ctx.strokeText(txt,0,0);ctx.fillStyle='#F2C83A';ctx.fillText(txt,0,0);ctx.restore();}
function subs(a,b){ctx.save();ctx.textAlign='center';ctx.font='900 74px Montserrat';ctx.lineWidth=14;ctx.strokeStyle='#16121A';[[a,1560],[b,1650]].forEach(([s,y],i)=>{if(!s)return;ctx.strokeText(s,540,y);ctx.fillStyle=i?'#9A98A8':'#fff';ctx.fillText(s,540,y);});ctx.restore();}
// 1) прихожая: ТЫ у двери, стучат
function F1(t){hall(t,{dark:0.22});person(560,1700,1000,Object.assign({},BOY,{emo:'fear',look:0.6}),t);tag('ТЫ',560,610,'#E8302A',true);topTag('НОЧЬ · 00:19');sword('БУМ!',800,520,0.08);subs('СТУЧАТ','ГРОМКО И УВЕРЕННО');}
// 2) вставка-предмет на размытом фоне: удостоверение в глазке
function F2(t){ctx.save();ctx.filter='blur(14px)';hall(t,{dark:0.45});ctx.restore();topTag('УДОСТОВЕРЕНИЕ');
 ctx.save();ctx.translate(540,960);ctx.rotate(-0.06);rr(-300,-190,600,380,22);FB('#F2F0E8',7);rr(-270,-160,170,220,8);FB('#A8B0BC',4);ell(-185,-80,50,58);ctx.fillStyle='#7A8494';ctx.fill();ctx.font='900 56px Montserrat';ctx.textAlign='left';ctx.fillStyle='#C8302A';ctx.fillText('ГОРГАЗ',-70,-90);ctx.font='700 34px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('МАСТЕР',-70,-30);ctx.fillText('№ 0471',-70,20);rr(-70,60,330,24,6);ctx.fillStyle='#E2E0D8';ctx.fill();ctx.restore();
 arm3([[1150,1500],[960,1250],[840,1120]],120,GAZ.top);hand3(820,1090,330,-2.4,GAZ.gloves,'open');subs('ОНИ НАЗВАЛИСЬ','ГАЗОВЩИКАМИ');}
// 3) выбор в конце — карточки с портретами (как в референсе)
function portrait(x,y,o){ctx.save();rr(x-90,y-90,180,180,26);ctx.fillStyle='#2A3A5A';ctx.fill();ctx.clip();person(x,y+1392+40,1500,o,t0);ctx.restore();rr(x-90,y-90,180,180,26);ctx.lineWidth=5;ctx.strokeStyle='#16121A';ctx.stroke();}
let t0=0;
function F3(t){t0=t;ctx.save();ctx.filter='blur(16px)';hall(t,{dark:0.5,chain:true});ctx.restore();ctx.fillStyle='rgba(10,8,16,0.35)';ctx.fillRect(0,0,W,H);
 ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.fillStyle='#F2D23A';ctx.fillText('ЧТО ВЫБЕРЕШЬ ТЫ?',540,250);
 [[560,'#2EC86A','1','УДАРИТЬ ПО РУКАМ','битой — и захлопнуть дверь',Object.assign({},BOY,{emo:'angry'})],[920,'#E8302A','2','ПОЗВОНИТЬ ДЕДУ','он живёт этажом ниже',DED]].forEach(([y,c,n,a,b,o])=>{rr(80,y-150,920,300,34);ctx.fillStyle='#1A1A24';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle=c;ctx.stroke();portrait(250,y,o);ctx.textAlign='left';ctx.font='900 50px Montserrat';ctx.fillStyle='#fff';ctx.fillText(a,380,y-6);ctx.font='600 32px Montserrat';ctx.fillStyle='#B8B8C8';ctx.fillText(b,380,y+44);ell(940,y-110,30,30);ctx.fillStyle=c;ctx.fill();ctx.font='900 36px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(n,940,y-97);});
 ell(540,740,34,34);ctx.fillStyle='#16121A';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='800 24px Montserrat';ctx.fillStyle='#fff';ctx.fillText('или',540,748);
 rr(300,1110,480,64,14);ctx.fillStyle='#16121A';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#8A8AA0';ctx.stroke();ctx.font='800 28px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ПИШИ 1 ИЛИ 2 В КОММЕНТАРИЯХ',540,1152);subs('ЧТО ВЫБЕРЕШЬ','ТЫ?');}
const PAGES=[F1,F2,F3];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);PAGES[Math.min(2,Math.floor(t/10))](t%10);}
