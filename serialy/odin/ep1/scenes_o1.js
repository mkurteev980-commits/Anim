// ===== «ОДИН ДОМА» · СЕРИЯ 1 — сцены, фоны, камера =====
function bo(x){const c1=1.70158,c3=c1+1;x=clamp(x,0,1);return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);}
function lin(x0,y0,x1,y1,st){const g=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function rad(x,y,r0,r1,st){const g=ctx.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function scr(fn){ctx.save();ctx.globalCompositeOperation='screen';fn();ctx.restore();}
function shade(a){ctx.fillStyle=`rgba(4,6,18,${a})`;ctx.fillRect(0,0,W,H);}
// камера «с рук»: шум + наклон
function hand(t,a,rot){const x=(Math.sin(t*1.7)+Math.sin(t*3.1+1)*0.6+Math.sin(t*7.3)*0.25)*a,y=(Math.sin(t*1.3+2)+Math.sin(t*2.9)*0.5+Math.sin(t*6.7+1)*0.25)*a;ctx.translate(540,960);ctx.rotate((rot||0)+Math.sin(t*0.9)*0.004*a/10);ctx.translate(-540+x,-960+y);}
function mo(t){return lip('G',t);}
// подпись-плашка сценария (сверху)
function cap(txt,lt,col){if(lt<0)return;const k=bo(lt/0.28);ctx.save();ctx.translate(540,250);ctx.rotate(-0.025);ctx.font='900 66px Montserrat';const w0=ctx.measureText(txt).width+80,fs=Math.min(1,960/w0);ctx.scale(k*fs,k*fs);const w=w0;
 ctx.fillStyle=col||'#E8201A';ctx.beginPath();ctx.moveTo(-w/2-10,-50);ctx.lineTo(w/2+16,-58);ctx.lineTo(w/2,50);ctx.lineTo(-w/2-18,56);ctx.closePath();ctx.fill();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.lineWidth=8;ctx.strokeStyle='#120808';ctx.strokeText(txt,0,24);ctx.fillText(txt,0,24);ctx.restore();}
// ===== КОМНАТА МАЛЬЧИКА (ночь, фонарь с улицы, снег)
function bgRoom(t,o){o=o||{};
 ctx.fillStyle='#24304A';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=60){ctx.fillStyle=(x/60)%2?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.06)';ctx.fillRect(x,0,30,1320);}for(let y=40;y<1300;y+=120)for(let x=15;x<W;x+=60){circ(x,y,4);ctx.fillStyle='rgba(200,210,255,0.08)';ctx.fill();}
 ctx.fillStyle=lin(0,1300,0,H,[[0,'#3A2A22'],[1,'#1E1612']]);ctx.fillRect(0,1300,W,H-1300);for(let k=0;k<12;k++){const y=1310+k*k*5;S([[0,y],[W,y]],2+k*0.2,'rgba(0,0,0,0.35)');}rr(0,1290,W,22,0);ctx.fillStyle='#16100C';ctx.fill();
 // окно справа: снег, фонарь, дом напротив с одним окном
 rr(620,180,400,560,8);ctx.fillStyle='#D8D2C6';ctx.fill();ctx.save();rr(640,200,360,520,4);ctx.clip();ctx.fillStyle=lin(0,200,0,720,[[0,'#0A1024'],[1,'#1E2A48']]);ctx.fillRect(640,200,360,520);
 rr(660,330,320,400,0);ctx.fillStyle='#141A2C';ctx.fill();for(let r=0;r<5;r++)for(let c=0;c<4;c++){const lit=(r===2&&c===1)||(r===4&&c===3&&Math.sin(t*0.7)>0);rr(680+c*76,350+r*74,44,50,3);ctx.fillStyle=lit?'#F2C86A':'#20283C';ctx.fill();}
 S([[700,720],[700,380]],8,'#0A0A10');scr(()=>{ctx.fillStyle=rad(700,380,4,260,[[0,'rgba(255,170,80,0.7)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(500,200,500,520);});circ(700,380,10);ctx.fillStyle='#FFD28A';ctx.fill();
 for(let i=0;i<120;i++){const x=640+((rnd(i)*400+t*40*(0.6+rnd(i+1)))%400),y=200+((rnd(i+2)*520+t*110*(0.5+rnd(i+3)))%520);circ(x,y,1.5+rnd(i+4)*2.5);ctx.fillStyle='rgba(255,255,255,0.85)';ctx.fill();}ctx.restore();
 S([[820,200],[820,720]],12,'#D8D2C6');S([[640,450],[1000,450]],12,'#D8D2C6');rr(600,730,440,34,6);ctx.fillStyle='#E4DED2';ctx.fill();
 // шторы качаются от сквозняка
 const sw=Math.sin(t*1.1)*14;[[560,1],[1020,-1]].forEach(([x,s])=>{ctx.beginPath();ctx.moveTo(x,150);ctx.lineTo(x+s*90,150);ctx.quadraticCurveTo(x+s*(100+sw),500,x+s*(70+sw*1.5),900);ctx.lineTo(x,900);ctx.closePath();ctx.fillStyle='#5A2A3A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#1A0A10';ctx.stroke();for(let k=1;k<4;k++)S([[x+s*k*22,160],[x+s*(k*22+sw*0.4),890]],3,'rgba(0,0,0,0.3)');});S([[520,150],[1060,150]],10,'#3A2A1E');
 // стол слева: лампа (выкл), часы 00:19, книги, глобус, кружка
 rr(30,1000,460,30,6);ctx.fillStyle='#6A4A32';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#1A100A';ctx.stroke();rr(50,1030,30,270,4);ctx.fill();ctx.stroke();rr(440,1030,30,270,4);ctx.fill();ctx.stroke();rr(300,1040,150,200,6);ctx.fillStyle='#5A3E2A';ctx.fill();ctx.stroke();circ(375,1100,8);ctx.fillStyle='#C8A040';ctx.fill();circ(375,1180,8);ctx.fill();
 S([[90,1000],[150,860],[110,800]],10,'#2A2A30');ell(110,790,46,26);ctx.fillStyle='#3A6A5A';ctx.fill();ctx.stroke();
 rr(190,920,150,80,10);ctx.fillStyle='#0E0E12';ctx.fill();ctx.stroke();ctx.font='700 48px Montserrat';ctx.textAlign='center';ctx.fillStyle='#FF3A2A';ctx.fillText(o.clock||'00:19',265,976);scr(()=>{ctx.fillStyle=rad(265,960,4,160,[[0,'rgba(255,40,30,0.35)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(100,800,330,330);});
 [[360,'#2E5A8A',90],[392,'#C8402A',80],[420,'#E8B030',96]].forEach(([x,c,h])=>{rr(x,1000-h,28,h,3);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#120A08';ctx.stroke();});
 circ(60,560,0);rr(40,520,300,16,3);ctx.fillStyle='#6A4A32';ctx.fill();[[60,'#C83A2A'],[110,'#3A8A5A'],[170,'#E8C030'],[240,'#5A7ACA']].forEach(([x,c])=>{rr(x,470,40,50,8);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#120A08';ctx.stroke();});
 // постеры
 ctx.save();ctx.translate(200,300);ctx.rotate(-0.04);rr(-110,-140,220,280,4);ctx.fillStyle='#1A2A5A';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#0A0A12';ctx.stroke();circ(0,-20,60);ctx.fillStyle='#E8B040';ctx.fill();ell(0,-20,100,20);ctx.lineWidth=5;ctx.strokeStyle='#C8A0E8';ctx.stroke();ctx.font='900 30px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('КОСМОС',0,110);ctx.restore();
 ctx.save();ctx.translate(440,640);ctx.rotate(0.05);rr(-70,-90,140,180,4);ctx.fillStyle='#2A6A3A';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#0A0A12';ctx.stroke();circ(0,0,36);ctx.fillStyle='#F2F2F2';ctx.fill();ctx.restore();
 // кровать справа внизу
 rr(640,1180,440,180,20);ctx.fillStyle='#5A3A28';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#1A0E08';ctx.stroke();rr(660,1110,420,120,30);ctx.fillStyle='#3A5A9A';ctx.fill();ctx.stroke();for(let x=680;x<1080;x+=60)for(let y=1130;y<1220;y+=45){circ(x+(y%2)*30,y,8);ctx.fillStyle='rgba(255,230,140,0.4)';ctx.fill();}
 rr(900,1060,160,80,30);ctx.fillStyle='#E8E2D6';ctx.fill();ctx.stroke();circ(720,1080,40);ctx.fillStyle='#A8784A';ctx.fill();ctx.stroke();circ(695,1050,16);ctx.fill();ctx.stroke();circ(745,1050,16);ctx.fill();ctx.stroke();// мишка
 // ковёр
 ctx.save();ctx.translate(480,1640);ctx.scale(1,0.3);ell(0,0,420,330);ctx.fillStyle='#4A2A5A';ctx.fill();ell(0,0,360,280);ctx.lineWidth=16;ctx.strokeStyle='#C89A4A';ctx.stroke();ctx.restore();
 // свет фонаря из окна на пол
 scr(()=>{ctx.fillStyle='rgba(255,170,90,0.12)';P([[640,740],[1000,740],[900,1900],[300,1900]]);ctx.fill();});
 shade(o.dim===undefined?0.25:o.dim);}
// ===== ПОДЪЕЗД (в глазке и в щели)
function stair(t,o){o=o||{};ctx.fillStyle='#2E5A4A';ctx.fillRect(0,0,W,H);ctx.fillStyle='#C8C2AA';ctx.fillRect(0,0,W,760);S([[0,760],[W,760]],8,'#1A2A22');
 for(let i=0;i<30;i++){ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(rnd(i)*W,800+rnd(i+1)*900,40+rnd(i+2)*80,6);}ctx.font='700 46px Montserrat';ctx.fillStyle='rgba(40,30,30,0.5)';ctx.fillText('ЦОЙ',120,980);
 S([[540,0],[540,120]],4,'#1A1A1A');circ(540,140,26);ctx.fillStyle='#FFF2C0';ctx.fill();scr(()=>{ctx.fillStyle=rad(540,140,10,900,[[0,'rgba(255,240,180,0.6)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);});
 ctx.fillStyle='#4A4A44';ctx.fillRect(0,1500,W,420);for(let k=0;k<5;k++)S([[0,1520+k*80],[W,1520+k*80]],3,'rgba(0,0,0,0.3)');}
function gazMan(x,y,s,t,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(s,s);hero(0,0,1100,P_(GAZ,Object.assign({look:[0,2],mouthOpen:o.talk?mo(t):0},o.p||{})),t);onBody(0,0,1100,P_(GAZ,o.p||{}),t,()=>{gazPatch();});ctx.restore();}
// ===== вспомогательное
function peephole(t,fn){ctx.fillStyle='#020203';ctx.fillRect(0,0,W,H);ctx.save();circ(540,960,440);ctx.clip();ctx.translate(540,960);ctx.scale(1.25,1.25);ctx.translate(-540,-960);fn();ctx.restore();
 ctx.fillStyle=rad(540,960,250,445,[[0,'rgba(0,0,0,0)'],[0.75,'rgba(0,0,0,0.25)'],[1,'rgba(0,0,0,0.95)']]);circ(540,960,441);ctx.fill();ctx.lineWidth=14;ctx.strokeStyle='#0A0A0C';circ(540,960,446);ctx.stroke();
 scr(()=>{ell(420,800,90,40);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fill();});}
function boyCU(t,lt,o,bg,light){ctx.save();cam(lerp(2.3,2.55,ease(clamp(lt/3,0,1))),540,1000);bg();drawBoy(540,1900,1100,Object.assign({sweat:true},o),t);ctx.restore();if(light)scr(()=>{ctx.fillStyle=rad(light[0],light[1],20,900,[[0,light[2]],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);});}
function title1(lt){if(lt>2.6)return;const k=easeOut(clamp(lt/0.3,0,1))*clamp((2.55-lt)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 130px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#0A0E18';ctx.strokeText('ОДИН ДОМА',540,330);ctx.fillStyle='#fff';ctx.fillText('ОДИН ДОМА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 1',540,436);ctx.restore();}
function phoneMsg(x,y,s,lt){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-170,-320,340,640,40);ctx.fillStyle='#141418';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#050507';ctx.stroke();rr(-152,-300,304,600,30);ctx.fillStyle=lin(0,-300,0,300,[[0,'#2A3A6A'],[1,'#141C34']]);ctx.fill();
 ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='300 80px Montserrat';ctx.fillText('00:19',0,-170);const k=bo((lt-0.4)/0.3);if(k>0){ctx.save();ctx.scale(k,k);rr(-140,-80,280,170,20);ctx.fillStyle='rgba(255,255,255,0.94)';ctx.fill();ctx.textAlign='left';ctx.font='900 24px Montserrat';ctx.fillStyle='#C8302A';ctx.fillText('Мама ❤',-120,-44);ctx.font='700 22px Montserrat';ctx.fillStyle='#1A1418';ctx.fillText('Мы на смене до 8.',-120,-6);ctx.fillText('Никому не открывай!',-120,26);ctx.fillText('Целую 😘',-120,58);ctx.restore();}ctx.restore();}
// ===== СЦЕНЫ
function O1(t,lt){ctx.save();hand(t,6);cam(lerp(1.0,1.12,ease(lt/4)),520,1060);bgRoom(t,{dim:0.3});drawBoy(470,1760,900,{look:[6,-2],brow:'up',lid:0},t);flashlight(560,1350,-0.6,true);beam(560,1300,-0.9,1100,0.18,0.35);ctx.restore();title1(lt);cap('РОДИТЕЛИ НА НОЧНОЙ',lt-2.7,'#2A4A9A');}
function O1b(t,lt){ctx.save();hand(t,4);cam(lerp(2.6,2.8,lt/2.6),265,960);bgRoom(t,{dim:0.25});ctx.restore();phoneMsg(720,1180,1.3,lt);skinHand2(860,1640,-0.3);}
function skinHand2(x,y,r,sl){ctx.save();ctx.translate(x,y);ctx.rotate(r);rr(-80,40,160,800,70);ctx.fillStyle=sl||BOY.top;ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#120A08';ctx.stroke();ctx.save();ctx.globalAlpha=0.3;for(let k=-60;k<=60;k+=30)S([[k,60],[k,820]],8,'#F2EEE6');ctx.restore();rr(-66,-70,132,150,56);ctx.fillStyle=BOY.skin;ctx.fill();ctx.stroke();for(let k=-1;k<=1;k++)S([[k*32,-50],[k*32,0]],4,'rgba(0,0,0,0.22)');ell(-70,-6,24,44);ctx.fillStyle=BOY.skin;ctx.fill();ctx.stroke();ctx.restore();}
function knockShake(lt,ks){let s=0;ks.forEach(k=>{const d=lt-k;if(d>0&&d<0.25)s+=Math.sin(d*90)*(1-d/0.25)*14;});return s;}
function O2(t,lt){const ks=[0.5,1.0,1.5];const sh=knockShake(lt,ks);ctx.save();hand(t,5);cam(lerp(1.05,1.2,ease(lt/2.2)),540,900);hallway(t,{shake:sh,dim:0.45});ctx.restore();ks.forEach(k=>{if(lt>k&&lt<k+0.8)wavesAt(540,700,lt-k,'#F23B2E');});cap('СТУЧАТ',lt-0.5);}
function O3(t,lt){const ks=[0.9,1.3,1.7,2.1];const fl=ks.some(k=>lt>k&&lt<k+0.1);ctx.save();ctx.translate(knockShake(lt,ks)*0.5,0);boyCU(t,lt,{look:[-12,0],brow:'up',lid:0,mouth:'o'},()=>bgRoom(t,{dim:0.35}),[540,1500,fl?'rgba(255,240,190,0.15)':'rgba(255,240,190,0.4)']);ctx.restore();}
function wavesAt(x,y,lt,col){for(let k=0;k<3;k++){const p=((lt*1.8+k/3)%1);ctx.save();ctx.globalAlpha=1-p;ctx.lineWidth=7;ctx.strokeStyle=col||'#F2EEE6';ctx.beginPath();ctx.arc(x,y,40+p*130,-0.7,0.7);ctx.stroke();ctx.beginPath();ctx.arc(x,y,40+p*130,Math.PI-0.7,Math.PI+0.7);ctx.stroke();ctx.restore();}}
function O4(t,lt){const p=ease(clamp(lt/2.6,0,1)),bob=Math.sin(lt*6)*12;ctx.save();ctx.translate(Math.sin(lt*3)*8,bob);ctx.translate(540,900);const z=lerp(0.62,1.25,p);ctx.scale(z,z);ctx.translate(-540,-900);hallway(t,{dim:0.5});ctx.restore();
 ctx.fillStyle='#0C0A10';P([[0,0],[lerp(260,40,p),0],[lerp(260,40,p),H],[0,H]]);ctx.fill();P([[W,0],[lerp(820,1040,p),0],[lerp(820,1040,p),H],[W,H]]);ctx.fill();
 beam(600,1700,-1.62+Math.sin(lt*3)*0.05,1300,0.2,0.4);skinHand2(620,1880+bob,0.15);flashlight(600,1720+bob,0.15,true);}
function O5(t,lt){peephole(t,()=>{stair(t);gazMan(560,1900,1.25,t,{talk:true,p:{look:[0,4]}});});const k=bo((lt-2.3)/0.3);if(k>0){ctx.save();ctx.translate(560,1200);ctx.rotate(-0.08);ctx.scale(k,k);rr(-150,-95,300,190,10);ctx.fillStyle='#E8E6DE';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#1A1A1E';ctx.stroke();rr(-130,-70,90,120,4);ctx.fillStyle='#9AA0A8';ctx.fill();ctx.font='900 28px Montserrat';ctx.textAlign='left';ctx.fillStyle='#C8302A';ctx.fillText('ГОРГАЗ',-25,-30);ctx.font='700 20px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('МАСТЕР',-25,4);ctx.fillText('№ 0471',-25,34);ctx.restore();}cap('«ГАЗОВАЯ СЛУЖБА»',lt-0.4,'#C87A1A');}
function O6(t,lt){boyCU(t,lt,{look:[-10,2],brow:'up',lid:0.1,mouth:'flat'},()=>hallway(t,{dim:0.5}),[540,1500,'rgba(255,240,190,0.35)']);}
function O7(t,lt){peephole(t,()=>{stair(t);gazMan(820,1700,0.9,t,{p:{look:[-6,0],top:'#3A3A40'}});gazMan(480,1900,1.25,t,{p:{look:[0,4]}});});}
function O8(t,lt){ctx.save();hand(t,4,lerp(0,-0.07,ease(lt/1.5)));boyCU(t,lt,{look:[-12,0],brow:'up',lid:0,mouth:'o'},()=>hallway(t,{dim:0.55}),[540,1500,'rgba(255,240,190,0.3)']);ctx.restore();}
function O9(t,lt){const jt=[0.3,0.7,1.1,1.5,1.9,2.4,2.8];let a=0;jt.forEach(j=>{const d=lt-j;if(d>0&&d<0.35)a=Math.max(a,Math.sin(d/0.35*Math.PI));});
 ctx.save();hand(t,5,-0.04);cam(3.2,690,800);hallway(t,{dim:0.4,shake:a*4});ctx.restore();
 ctx.save();ctx.translate(560,900);ctx.rotate(a*0.55);rr(-40,-50,80,100,14);ctx.fillStyle=lin(-40,0,40,0,[[0,'#A88A3A'],[0.5,'#F2D880'],[1,'#8A6A2A']]);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#2A1A08';ctx.stroke();rr(-360,-34,380,68,30);ctx.fill();ctx.stroke();ctx.restore();
 if(a>0.2)wavesAt(400,900,lt%0.4,'#F2D23A');cap('ДЁРГАЮТ РУЧКУ',lt-0.3);}
function O10(t,lt){const b=ease(clamp(lt/2,0,1));ctx.save();hand(t,3);cam(lerp(1.3,1.45,lt/3.5),540,1050);bgRoom(t,{dim:0.5});drawBoy(lerp(540,620,b),1850,1050,{look:[-14,0],brow:'up',lid:0,mouth:'flat',lean:0.05*b,arms:MV.chest()},t);ctx.restore();
 ctx.font='800 40px Montserrat';ctx.textAlign='center';ctx.fillStyle='rgba(240,240,255,0.7)';if(lt>0.6)ctx.fillText('…',540,500);}
function O11(t,lt){ctx.save();hand(t,6);cam(3.4,700,780);hallway(t,{dim:0.35});ctx.restore();const s=lt>0.3;ctx.fillStyle='#050507';circ(700,700,12);ctx.fill();
 if(s){for(let i=0;i<10;i++){const p=((lt*2.4+i*0.13)%1);const a=rnd(i+7)*Math.PI*2;circ(700+Math.cos(a)*p*220,700+Math.sin(a)*p*220+p*p*160,5*(1-p)+2);ctx.fillStyle=`rgba(255,${200-p*120},80,${1-p})`;ctx.fill();}
  ctx.save();ctx.translate(700+Math.sin(lt*30)*4,700);rr(-6,-6,90,12,4);ctx.fillStyle='#8A8A92';ctx.fill();ctx.restore();scr(()=>{ctx.fillStyle=rad(700,700,4,200,[[0,'rgba(255,190,90,0.6)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(400,400,600,600);});}
 cap('НАЧИНАЮТ ЛОМАТЬ',lt-0.4);}
function O12(t,lt){const ks=[0.4,1.3,2.2,3.1];const sh=knockShake(lt,ks)*1.6;ctx.save();hand(t,8,0.05);cam(lerp(1.1,1.25,lt/4),540,900);hallway(t,{shake:sh,dim:0.5});ctx.restore();
 ks.forEach(k=>{const d=lt-k;if(d>0){for(let i=0;i<16;i++){const p=d*1.3+rnd(i+k*9)*0.15;if(p>1)continue;circ(320+rnd(i+k*5)*440,220+p*1300,3+rnd(i)*4);ctx.fillStyle=`rgba(220,210,190,${1-p})`;ctx.fill();}if(d<0.6)wavesAt(540,760,d,'#F23B2E');}});
 if(lt>2.2){S([[300,600],[330,680],[310,760]],5,'#120A08');}if(lt>3.1){S([[780,900],[750,980],[770,1060]],5,'#120A08');}}
function O13(t,lt){ctx.save();hand(t,10,Math.sin(lt*4)*0.03);boyCU(t,lt,{look:[-14,2],brow:'up',lid:0,mouth:'o',arms:MV.panic()},()=>hallway(t,{dim:0.5}),[540,1400,'rgba(255,240,190,0.25)']);ctx.restore();}
function O14(t,lt){ctx.save();hand(t,6);cam(3.0,640,760);hallway(t,{dim:0.4,chain:lt>0.9});ctx.restore();const k=ease(clamp(lt/0.9,0,1));skinHand2(lerp(900,700,k),lerp(1500,820,k),-0.5);if(lt>0.9&&lt<1.6)wavesAt(660,720,lt-0.9,'#F2D23A');}
// дверь на цепочке: щель со светом подъезда, рука в перчатке
function chainDoor(t,lt,o){o=o||{};ctx.fillStyle='#0C0A10';ctx.fillRect(0,0,W,H);const gap=o.gap||120,gx=650;
 ctx.save();ctx.beginPath();ctx.rect(gx-gap/2,0,gap,H);ctx.clip();stair(t);gazMan(gx+40,2200,1.6,t,{p:{look:[-8,6]}});ctx.restore();
 scr(()=>{ctx.fillStyle='rgba(255,230,160,0.25)';P([[gx-gap/2,0],[gx+gap/2,0],[gx+gap*3,H],[gx-gap*2.5,H]]);ctx.fill();});
 ctx.save();ctx.translate((o.shake||0),0);rr(gx+gap/2,0,W-gx,H,0);ctx.fillStyle='#5A2A2E';ctx.fill();for(let r=0;r<12;r++){const y=r*170;circ(gx+gap/2+60+(r%2)*120,y,7);ctx.fillStyle='#C8A040';ctx.fill();}ctx.lineWidth=10;ctx.strokeStyle='#120808';ctx.strokeRect(gx+gap/2,-10,W,H+20);ctx.restore();
 rr(0,0,gx-gap/2,H,0);ctx.fillStyle='#2A1E18';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle='#120808';ctx.strokeRect(-10,-10,gx-gap/2+10,H+20);
 const ten=o.ten||0;ctx.save();ctx.translate(0,Math.sin(t*60)*ten*3);for(let k=0;k<8;k++){ell(gx-gap/2-30+k*(gap+60)/7,700+Math.sin(k)*2*ten,13,9);ctx.lineWidth=6;ctx.strokeStyle='#C8C8D0';ctx.stroke();}rr(gx-gap/2-60,686,40,30,4);ctx.fillStyle='#A8A8B0';ctx.fill();rr(gx+gap/2+10,686,40,30,4);ctx.fill();
 for(let k=0;k<2;k++){circ(gx-gap/2-50+k*20,701,4);ctx.fillStyle='#3A3A40';ctx.fill();}ctx.restore();
 if(o.screws){for(let k=0;k<2;k++){const p=o.screws;ctx.save();ctx.translate(gx-gap/2-50+k*20-p*14,701);rr(0,-3,10+p*16,6,2);ctx.fillStyle='#8A8A92';ctx.fill();ctx.restore();}}}
function O15(t,lt){const op=bo(clamp((lt-0.25)/0.25,0,1));ctx.save();hand(t,12*(lt<0.8?1:0.4));cam(1.15,650,900);chainDoor(t,lt,{gap:lerp(4,130,op),ten:0.5});ctx.restore();if(lt>0.25&&lt<1.0)wavesAt(650,700,lt-0.25,'#F23B2E');}
function O16(t,lt){ctx.save();hand(t,5);cam(lerp(1.3,1.55,ease(lt/7.5)),640,800);chainDoor(t,lt,{gap:130,ten:0.3});
 const reach=0.5+0.5*Math.sin(lt*1.8),gx=650;ctx.save();ctx.translate(gx+40,lerp(900,760,reach));ctx.rotate(lerp(1.4,1.1,reach));rr(-70,40,140,900,60);ctx.fillStyle='#22262C';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#08080A';ctx.stroke();S([[-70,80],[70,80]],10,'#E8C030');ctx.restore();
 glove(gx-lerp(20,140,reach),lerp(860,720,reach),0.85,lerp(-1.7,-1.2,reach)+Math.sin(lt*7)*0.15);ctx.restore();cap('РУКА В ЩЕЛИ',lt-0.6);}
function O17(t,lt){boyCU(t,lt,{look:[12,0],brow:'up',lid:0,mouth:'o',arms:MV.chest()},()=>hallway(t,{dim:0.6}),[900,900,'rgba(255,230,160,0.4)']);}
function O18(t,lt){const ks=[0.3,0.9,1.5,2.0,2.5,3.0,3.4,3.8,4.2];const sh=knockShake(lt,ks);ctx.save();hand(t,10,Math.sin(lt*3)*0.04);cam(lerp(1.9,2.3,ease(lt/6)),620,720);chainDoor(t,lt,{gap:130+Math.max(0,sh)*2,ten:1,shake:sh*1.5,screws:clamp(lt/6,0,1)});ctx.restore();
 ks.forEach(k=>{if(lt>k&&lt<k+0.5)wavesAt(600,700,lt-k,'#F2EEE6');});cap('ЦЕПОЧКА СЕЙЧАС НЕ ВЫДЕРЖИТ',lt-0.4);}
function O19(t,lt){ctx.save();hand(t,4);cam(lerp(1.15,1.25,lt/8),540,1000);bgRoom(t,{dim:0.62});drawBoy(300,1820,1050,{look:[14,0],brow:'up',lid:0,mouth:'flat',sweat:true},t);ctx.restore();
 ctx.save();ctx.beginPath();ctx.rect(860,0,90,H);ctx.clip();stair(t);ctx.restore();scr(()=>{ctx.fillStyle='rgba(255,230,160,0.25)';P([[860,0],[950,0],[1180,H],[640,H]]);ctx.fill();});glove(880,900,0.6,-1.4+Math.sin(t*5)*0.15);
 const k1=bo((lt-0.6)/0.3),k2=bo((lt-0.9)/0.3),pul=1+0.03*Math.sin(t*6);
 [[k1,330,'#D8201A','УДАРИТЬ ПО РУКАМ','БИТОЙ','🏏'],[k2,560,'#1A5AD8','ПОЗВОНИТЬ','ДЕДУ','📞']].forEach(([k,y,c,a,b,ic])=>{if(k<=0)return;ctx.save();ctx.translate(540,y);ctx.scale(k*pul,k*pul);rr(-430,-90,860,180,30);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#fff';ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='900 56px Montserrat';ctx.fillText(a,30,-8);ctx.fillText(b,30,52);ctx.font='70px sans-serif';ctx.fillText(ic,-350,26);ctx.restore();});
 if(lt>1.4){const k=bo((lt-1.4)/0.3);ctx.save();ctx.translate(540,1470);ctx.scale(k,k);ctx.font='900 76px Montserrat';ctx.textAlign='center';ctx.lineWidth=14;ctx.strokeStyle='#0A0A0E';ctx.strokeText('ЧТО ТЫ СДЕЛАЕШЬ?',0,0);ctx.fillStyle='#F2D23A';ctx.fillText('ЧТО ТЫ СДЕЛАЕШЬ?',0,0);ctx.font='800 40px Montserrat';ctx.fillStyle='#fff';ctx.fillText('пиши в комментариях 👇',0,70);ctx.restore();}}
const SC=SCO.map(([a,n])=>[a,eval(n)]);const SUBY=SYO;
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();ctx.shadowColor='transparent';sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.3*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);};
