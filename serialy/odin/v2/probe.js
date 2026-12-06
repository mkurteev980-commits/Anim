// «Один дома» v2 — чистый вектор (как референс): каст + фоны + пробные кадры
const BOY={skin:'#F2D0B2',hair:'#4A2E1E',hairS:'curly',iris:'#3A7AC8',top:'#6A9AE0',stripes:'rgba(30,60,140,0.35)',topT:'jacket',inner:'#8AB8F0',bot:'#4A5A9A',shoe:'#E8E4DA',freckles:true,emo:'worry',pose:'down',ph:0.3};
const GAZ={skin:'#D8A884',hair:'#2A2220',hairS:'short',cap:'#2E3A4A',iris:'#4A3A2A',top:'#2E3A4A',topT:'jacket',inner:'#1E242C',bot:'#232830',shoe:'#141418',gloves:'#18181C',patch:true,stubble:true,emo:'smirk',pose:'down',build:1.25,ph:1.1};
const DED={skin:'#EAC0A0',hair:'#E4E4E8',hairS:'bald',iris:'#6A7A8A',top:'#7A6248',topT:'jacket',inner:'#D8CFB8',bot:'#3E4048',shoe:'#3A2A20',glasses:true,mustache:'#E8E8EC',emo:'calm',pose:'down',build:1.05,ph:2.0};
const lg=(x0,y0,x1,y1,st)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;};
const rg=(x,y,r0,r1,st)=>{const g=ctx.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;};
function glow(x,y,r,col,a){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rg(x,y,4,r,[[0,`rgba(${col},${a})`],[1,`rgba(${col},0)`]]);ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();}
// ===== ПРИХОЖАЯ НОЧЬЮ (чистый вектор, тонкая обводка фона)
const BL='#3A3248';
function FB(c,w){ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w||4;ctx.strokeStyle=BL;ctx.lineJoin='round';ctx.stroke();}
function door(x,y,w,h,o){o=o||{};rr(x-24,y-24,w+48,h+24,8);FB('#6A4A3A',5);rr(x,y,w,h,6);FB('#8A3A40',5);
 ctx.save();rr(x,y,w,h,6);ctx.clip();for(let r=0;r<9;r++)for(let c=0;c<5;c++){const px=x+30+c*(w/4)+(r%2)*w/8,py=y+40+r*h/8.5;L([[px,py],[px+w/8,py+h/17]],3,'rgba(40,10,20,0.35)');L([[px+w/8,py+h/17],[px,py+h/8.5]],3,'rgba(40,10,20,0.35)');ell(px,py,6,6);ctx.fillStyle='#E8C060';ctx.fill();}ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fillRect(x,y,w*0.25,h);ctx.restore();
 ell(x+w/2,y+h*0.28,16,16);FB('#C8C8D0',4);ell(x+w/2,y+h*0.28,7,7);ctx.fillStyle='#14101A';ctx.fill();
 rr(x+w-90,y+h*0.52,26,90,8);FB('#E0C070',4);rr(x+w-150,y+h*0.55,110,24,12);FB('#E8C878',4);rr(x+w-84,y+h*0.42,20,40,6);FB('#C8C8D0',3);rr(x+w-84,y+h*0.68,20,40,6);FB('#C8C8D0',3);
 for(let k=0;k<6;k++){ell(x+w-60,y+h*0.38+k*16,7,10);ctx.lineWidth=4;ctx.strokeStyle='#B8B8C4';ctx.stroke();}}
function hall(t,o){o=o||{};
 ctx.fillStyle='#46506E';ctx.fillRect(0,0,W,1340);for(let y=30;y<1340;y+=90)for(let x=((y/90)%2)*45+20;x<W;x+=90){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(240,200,210,0.16)';for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ell(0,-12,6,11);ctx.fill();}ctx.restore();}
 rr(-10,1100,W+20,24,0);FB('#5A4A5A',4);ctx.fillStyle='rgba(255,255,255,0.05)';ctx.fillRect(0,1124,W,216);
 ctx.fillStyle=lg(0,1340,0,H,[[0,'#7A5A44'],[1,'#4E3A2E']]);ctx.fillRect(0,1340,W,H-1340);for(let k=0;k<14;k++){const y=1350+k*k*3.2;L([[0,y],[W,y]],2,'rgba(40,24,16,0.4)');}for(let k=0;k<14;k++)L([[k*90,1340],[k*90-((k*90-540)*0.6),H]],2,'rgba(40,24,16,0.25)');
 rr(-10,1324,W+20,22,0);FB('#5A3E30',4);
 door(330,260,420,1080,o);
 if(o.under!==false){ctx.fillStyle='rgba(255,236,170,0.85)';ctx.fillRect(334,1338,412,7);glow(540,1345,260,'255,230,160',0.25);}
 // вешалка с куртками и шарфом
 rr(40,400,250,22,6);FB('#8A6448',4);[[85,'#C85A48'],[160,'#4A7AA8'],[235,'#6A8A4A']].forEach(([x,c],i)=>{ell(x,410,10,10);FB('#E8C060',3);ctx.beginPath();ctx.moveTo(x-48,428);ctx.quadraticCurveTo(x-60,620,x-56,820);ctx.lineTo(x+56,820);ctx.quadraticCurveTo(x+60,620,x+48,428);ctx.closePath();FB(c,4);L([[x,440],[x,810]],3,'rgba(0,0,0,0.2)');ctx.save();ctx.globalAlpha=0.3;L([[x-30,460],[x-34,800]],8,'#fff');ctx.restore();});
 L([[150,430],[140,560],[170,700]],16,'#E8B030');
 // тумба с обувью
 rr(30,1200,270,140,10);FB('#9A7050',4);L([[30,1270],[300,1270]],3,BL);[[70,'#E85A48'],[150,'#F2EEE6'],[230,'#3A3A48']].forEach(([x,c])=>{rr(x-30,1160,64,42,16);FB(c,4);});ell(165,1228,10,6);ctx.fillStyle='#E8C060';ctx.fill();
 // зеркало, часы, выключатель, домофон
 rr(830,340,200,320,100);FB('#B8905A',5);rr(846,356,168,288,90);ctx.fillStyle=lg(846,356,1014,644,[[0,'#7A90B8'],[1,'#4A5A80']]);ctx.fill();ctx.save();ctx.globalAlpha=0.3;L([[880,420],[940,370]],8,'#fff');L([[880,470],[970,390]],5,'#fff');ctx.restore();
 rr(860,740,180,84,12);FB('#1A1820',4);ctx.font='700 54px Montserrat';ctx.textAlign='center';ctx.fillStyle='#FF4A3A';ctx.fillText(o.clock||'00:19',950,802);glow(950,782,140,'255,60,40',0.25);
 rr(830,900,56,76,8);FB('#F2EEE4',3);rr(848,918,20,40,4);FB('#E0DAD0',2);
 rr(920,880,80,150,10);FB('#E8E4DA',3);rr(936,900,48,30,4);ctx.fillStyle='#4A5468';ctx.fill();for(let k=0;k<6;k++){ell(946+(k%3)*14,958+Math.floor(k/3)*16,4,4);ctx.fillStyle='#8A8A92';ctx.fill();}
 // коврик
 ctx.save();ctx.translate(540,1440);ctx.scale(1,0.32);rr(-300,-120,600,240,40);FB('#C86A3A',6);rr(-250,-80,500,160,30);ctx.lineWidth=10;ctx.strokeStyle='#F2C060';ctx.stroke();ctx.restore();
 // лампа на шнуре под потолком (качается)
 const sw=Math.sin(t*1.3)*0.06;ctx.save();ctx.translate(540,0);ctx.rotate(sw);L([[0,0],[0,120]],4,BL);ctx.beginPath();ctx.moveTo(-60,170);ctx.lineTo(-30,120);ctx.lineTo(30,120);ctx.lineTo(60,170);ctx.closePath();FB('#4A6A5A',4);ell(0,172,22,10);ctx.fillStyle=o.lamp?'#FFF2C0':'#2A2A30';ctx.fill();ctx.restore();
 // ночь: холодный тон + тёплый свет из-под двери
 ctx.fillStyle=`rgba(14,18,46,${o.dark===undefined?0.38:o.dark})`;ctx.fillRect(0,0,W,H);}
function flash(x,y,ang,len){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rg(x,y,10,len,[[0,'rgba(255,246,200,0.55)'],[1,'rgba(255,246,200,0)']]);ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,len,ang-0.24,ang+0.24);ctx.closePath();ctx.fill();ctx.restore();}
function torch(x,y,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);rr(-18,-70,36,120,10);F('#2E2E38');rr(-26,-98,52,36,10);F('#4E4E5A');ell(0,-100,18,6);ctx.fillStyle='#FFF4C8';ctx.fill();ctx.restore();}
function caption(txt){ctx.save();ctx.translate(540,230);ctx.rotate(-0.02);ctx.font='900 64px Montserrat';const w=ctx.measureText(txt).width+80;rr(-w/2,-56,w,104,18);ctx.fillStyle='#E8302A';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(txt,0,22);ctx.restore();}
// ===== подъезд (для глазка и щели)
function stairs(t){ctx.fillStyle='#E0D8C0';ctx.fillRect(0,0,W,900);ctx.fillStyle='#4E8A72';ctx.fillRect(0,900,W,700);L([[0,900],[W,900]],8,'#2E5A48');ctx.fillStyle='#8A8A84';ctx.fillRect(0,1600,W,320);for(let k=0;k<4;k++)L([[0,1620+k*80],[W,1620+k*80]],4,'rgba(0,0,0,0.25)');
 ctx.font='800 70px Montserrat';ctx.fillStyle='rgba(60,40,40,0.35)';ctx.fillText('5',120,800);rr(820,960,140,90,8);ctx.fillStyle='#3A6A58';ctx.fill();for(let i=0;i<20;i++){ctx.fillStyle='rgba(0,0,0,0.08)';ctx.fillRect(rnd(i)*W,950+rnd(i+1)*600,30+rnd(i+2)*60,5);}
 L([[540,0],[540,110]],4,'#2A2A2A');ell(540,140,30,34);ctx.fillStyle='#FFF2C0';ctx.fill();glow(540,160,900,'255,240,180',0.45);}
// ===== КАДРЫ ПРОБЫ
function P_lineup(t){hall(t,{dark:0.15});[[DED,200,960],[BOY,540,880],[GAZ,880,1080]].forEach(([o,x,hh])=>person(x,1820,hh,o,t));torch(612,1350,-0.3);flash(600,1260,-1.85,900);
 [[200,'ДЕД'],[540,'ТЫ · 12 ЛЕТ'],[880,'«ГАЗОВЩИК»']].forEach(([x,n])=>{rr(x-150,1840,300,64,14);ctx.fillStyle='rgba(30,24,36,0.9)';ctx.fill();ctx.font='900 32px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(n,x,1884);});
 ctx.font='900 72px Montserrat';ctx.textAlign='center';ctx.lineWidth=12;ctx.strokeStyle=OL;ctx.strokeText('ОДИН ДОМА',540,140);ctx.fillStyle='#fff';ctx.fillText('ОДИН ДОМА',540,140);}
function P_cu(t){ctx.save();ctx.translate(540,960);ctx.scale(1.45,1.45);ctx.translate(-560,-820);hall(t,{dark:0.3});ctx.restore();person(600,2380,1750,Object.assign({},BOY,{emo:'fear',look:-0.6}),t);glow(560,1500,700,'255,240,190',0.25);caption('СТУЧАТ');}
function P_peep(t){ctx.fillStyle='#08070C';ctx.fillRect(0,0,W,H);ctx.save();ell(540,960,450,450);ctx.clip();ctx.translate(540,960);ctx.scale(1.2,1.2);ctx.translate(-540,-960);stairs(t);person(560,2350,1700,Object.assign({},GAZ,{talk:true,emo:'smirk'}),t);
 ctx.save();ctx.translate(380,1250);ctx.rotate(-0.1);rr(-140,-90,280,180,10);F('#F2F0E8',4);rr(-120,-66,80,110,4);ctx.fillStyle='#9AA2AE';ctx.fill();ctx.font='900 26px Montserrat';ctx.textAlign='left';ctx.fillStyle='#C8302A';ctx.fillText('ГОРГАЗ',-26,-30);ctx.font='700 20px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('МАСТЕР',-26,4);ctx.fillText('№ 0471',-26,32);ctx.restore();ctx.restore();
 ctx.fillStyle=rg(540,960,260,452,[[0,'rgba(0,0,0,0)'],[0.8,'rgba(0,0,0,0.3)'],[1,'rgba(0,0,0,0.95)']]);ell(540,960,452,452);ctx.fill();ell(540,960,456,456);ctx.lineWidth=14;ctx.strokeStyle='#14121A';ctx.stroke();caption('«ГАЗОВАЯ СЛУЖБА»');}
function P_hand(t){const gx=640,gap=140;ctx.fillStyle='#1A1620';ctx.fillRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(gx-gap/2,0,gap,H);ctx.clip();stairs(t);person(gx+60,2600,2200,Object.assign({},GAZ,{emo:'angry'}),t);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle='rgba(255,236,170,0.22)';ctx.beginPath();ctx.moveTo(gx-gap/2,0);ctx.lineTo(gx+gap/2,0);ctx.lineTo(gx+gap*3,H);ctx.lineTo(gx-gap*2.4,H);ctx.closePath();ctx.fill();ctx.restore();
 rr(gx+gap/2,-10,W,H+20,0);FB('#8A3A40',8);for(let r=0;r<12;r++){ell(gx+gap/2+70+(r%2)*130,r*170+40,7,7);ctx.fillStyle='#E8C060';ctx.fill();}rr(-10,-10,gx-gap/2+10,H+20,0);FB('#6A4A3A',8);
 for(let k=0;k<8;k++){ell(gx-gap/2-40+k*(gap+80)/7,760,13,9);ctx.lineWidth=6;ctx.strokeStyle='#C8C8D4';ctx.stroke();}rr(gx-gap/2-70,744,40,32,6);FB('#B8B8C4',3);rr(gx+gap/2+20,744,40,32,6);FB('#B8B8C4',3);
 const a=Math.sin(t*2)*0.2;arm3([[gx+80,1150],[gx-10,960],[gx-170,860+a*40]],110,GAZ.top);gloveV(gx-200,840+a*40,1.1,-2.0+a);caption('РУКА В ЩЕЛИ');}
function gloveV(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);rr(-55,-20,110,130,40);F('#1C1C22');[[-44,-70,-0.25],[-16,-92,-0.08],[14,-90,0.06],[42,-68,0.22]].forEach(([fx,fy,r])=>{ctx.save();ctx.translate(fx,fy);ctx.rotate(r);rr(-13,-6,26,96,13);F('#22222A');ctx.restore();});ctx.save();ctx.translate(-58,30);ctx.rotate(-0.9);rr(-13,-50,26,80,13);F('#22222A');ctx.restore();ctx.save();ctx.globalAlpha=0.35;L([[-30,-10],[-30,80]],8,'#8A8A9A');ctx.restore();rr(-60,100,120,40,10);F('#2E3A4A');ctx.restore();}
const PAGES=[P_lineup,P_cu,P_peep,P_hand];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);const pg=Math.min(3,Math.floor(t/10));PAGES[pg](t%10);}
