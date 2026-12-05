// «День 40» — детализация героев и фоны (поверх cast.js)
const PAPA=PAPA_A;
function lin(x0,y0,x1,y1,st){const g=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function rad(x,y,r0,r1,st){const g=ctx.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;}
// --- общие детали на фигуре: молния, швы-стёжка, мех на воротнике, пар изо рта, иней
function bodyBox(x,fy,Hh,wf){const s=Hh/1100;const [hx,ey]=headXY(x,fy,Hh);return {s,hx,ey,top:ey+125*s,bot:fy-0.46*Hh,w:150*s*(wf||1)};}
function zipper(x,fy,Hh,wf){const b=bodyBox(x,fy,Hh,wf);S([[b.hx+4*b.s,b.top+20*b.s],[b.hx+4*b.s,b.bot]],5*b.s,'#1A1A1E');for(let y=b.top+30*b.s;y<b.bot;y+=12*b.s)S([[b.hx-4*b.s,y],[b.hx+12*b.s,y]],2.5*b.s,'#C8C8CC');rr(b.hx-6*b.s,b.top+60*b.s,20*b.s,34*b.s,4*b.s);F('#D8D8DC',2);}
function quiltLines(x,fy,Hh,wf,col){const b=bodyBox(x,fy,Hh,wf);ctx.save();ctx.globalAlpha=0.5;for(let y=b.top+60*b.s;y<b.bot-10*b.s;y+=58*b.s){ctx.beginPath();ctx.moveTo(b.hx-b.w*0.95,y);ctx.quadraticCurveTo(b.hx-b.w*0.5,y+10*b.s,b.hx-6*b.s,y);ctx.moveTo(b.hx+14*b.s,y);ctx.quadraticCurveTo(b.hx+b.w*0.5,y+10*b.s,b.hx+b.w*0.95,y);ctx.lineWidth=3*b.s;ctx.strokeStyle=col||'rgba(0,0,0,0.45)';ctx.setLineDash([8*b.s,6*b.s]);ctx.stroke();ctx.setLineDash([]);}ctx.restore();}
function furCollar(x,fy,Hh,wf,col,dk){const b=bodyBox(x,fy,Hh,wf);ctx.save();ctx.translate(b.hx,b.top-10*b.s);for(let i=0;i<46;i++){const a=Math.PI*(0.12+0.76*i/45),r=78*b.s*(wf||1);const px=-Math.cos(a)*r,py=Math.sin(a)*26*b.s-14*b.s;circ(px,py,(12+rnd(i+40)*7)*b.s);ctx.fillStyle=i%3?col:dk;ctx.fill();}ctx.restore();}
function breath(x,y,t,s,ph){const k=((t*0.6+(ph||0))%1);if(k>0.75)return;for(let i=0;i<4;i++){const p=k+i*0.05;ell(x+p*160*s+i*12*s,y-p*70*s,(26+p*70)*s,(16+p*40)*s);ctx.fillStyle=`rgba(235,242,255,${0.35*(1-k/0.75)})`;ctx.fill();}}
function frostHat(x,fy,Hh){const [hx,ey,s]=headXY(x,fy,Hh);for(let i=0;i<22;i++){circ(hx+(-80+rnd(i+500)*160)*s,ey+(-90+rnd(i+501)*30)*s,(3+rnd(i)*4)*s);ctx.fillStyle='rgba(240,248,255,0.9)';ctx.fill();}}
function knitBeanie(x,fy,Hh){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey-62*s);ctx.scale(s*0.5,s*0.46);for(let r=0;r<3;r++)for(let k=-110;k<=110;k+=22){P([[k,-60+r*28],[k+11,-44+r*28],[k+22,-60+r*28]]);ctx.lineWidth=5;ctx.strokeStyle='rgba(255,255,255,0.55)';ctx.stroke();}for(let i=0;i<12;i++){const a=i/12*Math.PI*2;S([[0,-150],[Math.cos(a)*40,-150+Math.sin(a)*40]],4,'rgba(0,0,0,0.12)');}ctx.restore();}
function mittens(x,fy,Hh,wf,col){const b=bodyBox(x,fy,Hh,wf);[-1,1].forEach(sd=>{const hx=b.hx+sd*(b.w+36*b.s),hy=fy-0.43*Hh;ctx.save();ctx.translate(hx,hy);ell(0,0,46*b.s,56*b.s);F(col,6*b.s);ell(sd*-36*b.s,-10*b.s,18*b.s,28*b.s);F(col,5*b.s);rr(-46*b.s,-62*b.s,92*b.s,26*b.s,10*b.s);F('#F2EEE6',5*b.s);for(let k=-36;k<=36;k+=12)S([[k*b.s,-58*b.s],[k*b.s,-40*b.s]],3*b.s,'rgba(0,0,0,0.2)');for(let k=0;k<3;k++)S([[-30*b.s,(k*18-6)*b.s],[30*b.s,(k*18-6)*b.s]],4*b.s,'rgba(255,255,255,0.45)');ctx.restore();});}
function shawlFringe(x,fy,Hh){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey+135*s);ctx.scale(s*0.5,s*0.5);for(let r=0;r<4;r++)for(let k=-260;k<=260;k+=40){ctx.beginPath();ctx.arc(k,20+r*45,14,0,Math.PI*2);ctx.lineWidth=4;ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.stroke();}ctx.restore();}
function rimLight(x,fy,Hh,col){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(x-260*Hh/1100,fy-0.75*Hh,10,700*Hh/1100,[[0,col],[1,'rgba(0,0,0,0)']]);ctx.fillRect(x-500,fy-1.2*Hh,1000,1.3*Hh);ctx.restore();}
// --- полные персонажи: детали привязаны к телу/голове героя (дыхание, покачивание, наклон, пружина реплики)
function heroT(x,fy,Hh,o,t,head){const id=(o.top||'')+(o.hairS||'')+(o.skin||'');const m=(typeof SPR!=='undefined')?SPR[id]:null;let sq=0;if(m){const dt=t-m.start;if(dt>=0&&dt<0.9)sq=Math.sin(dt*16)*Math.exp(-dt*5.5)*0.035;}
 ctx.translate(x,fy);ctx.scale(1-sq*0.6,1+sq);const k=Hh/1100;ctx.scale(k,k);if(o.lean)ctx.rotate(o.lean);const WK=o.walk;const bob=WK!==undefined?-Math.abs(Math.sin(WK))*10*(o.stride||1):Math.sin((t||0)*2.2+(o.seed||0))*2;ctx.translate(0,-1100+bob);
 if(head){const hs=o.headS||1;ctx.translate(0,170);ctx.scale(hs,hs);if(o.tilt)ctx.rotate(o.tilt);ctx.translate(0,-170);}}
function onBody(x,fy,Hh,o,t,fn){ctx.save();heroT(x,fy,Hh,o,t,false);fn();ctx.restore();}
function onHead(x,fy,Hh,o,t,fn){ctx.save();heroT(x,fy,Hh,o,t,true);fn();ctx.restore();}
const Z=[0,1100,1100];
function drawMisha(x,fy,Hh,o,t){o=o||{};const p=P_(MISHA,o);hero(x,fy,Hh,p,t);
 onBody(x,fy,Hh,p,t,()=>{quiltLines(...Z,MISHA.wf);zipper(...Z,MISHA.wf);scarf(...Z,'#C8302A');});
 onHead(x,fy,Hh,p,t,()=>{beanie(...Z,'#2E5A8A','#E8E2D6');knitBeanie(...Z);frostHat(...Z);if(o.breath!==undefined)breath(20,178,t,1,o.breath);});}
function drawMama(x,fy,Hh,o,t){o=o||{};const p=P_(MAMA,o);hero(x,fy,Hh,p,t);
 onBody(x,fy,Hh,p,t,()=>{shawl(...Z,'#9A9AA8');shawlFringe(...Z);});onHead(x,fy,Hh,p,t,()=>{if(o.breath!==undefined)breath(20,178,t,1,o.breath);});}
function drawPapa(x,fy,Hh,o,t){o=o||{};const p=P_(PAPA,o);hero(x,fy,Hh,p,t);
 onBody(x,fy,Hh,p,t,()=>{furCollar(...Z,PAPA.wf,'#E8DCC4','#C8B898');quiltLines(...Z,PAPA.wf,'rgba(60,30,10,0.5)');});
 onHead(x,fy,Hh,p,t,()=>{beard(...Z,'#B8582A',1.3);ushanka(...Z,'#6A4A30','#D8C8A8');frostHat(...Z);if(o.breath!==undefined)breath(20,178,t,1,o.breath);});}
// ===== ФОН: квартира на 40-й день (тёплый свет буржуйки + холодный из окна)
function wallpaper(x0,y0,w,h){ctx.fillStyle='#5A6A5E';ctx.fillRect(x0,y0,w,h);for(let y=y0;y<y0+h;y+=90)for(let x=x0+((y/90)%2)*45;x<x0+w;x+=90){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(230,220,180,0.16)';for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ell(0,-16,8,16);ctx.fill();}circ(0,0,5);ctx.fill();ctx.restore();}
 for(let x=x0;x<x0+w;x+=180)S([[x,y0],[x,y0+h]],2,'rgba(0,0,0,0.12)');}
function frostCorner(cx,cy,sx,sy,n){ctx.save();ctx.strokeStyle='rgba(240,248,255,0.85)';ctx.lineCap='round';for(let i=0;i<n;i++){let x=cx,y=cy,a=Math.atan2(sy,sx)+(rnd(i+700)-0.5)*1.4;const L=40+rnd(i+701)*140;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);const ex=x+Math.cos(a)*L,ey=y+Math.sin(a)*L;ctx.lineTo(ex,ey);ctx.stroke();for(let k=1;k<5;k++){const bx=x+Math.cos(a)*L*k/5,by=y+Math.sin(a)*L*k/5,l=L*0.25*(1-k/6);ctx.lineWidth=2;[0.7,-0.7].forEach(d=>{ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(a+d)*l,by+Math.sin(a+d)*l);ctx.stroke();});}}ctx.restore();}
function canGood(x,y,w,h,col,lbl){rr(x,y,w,h,6);ctx.fillStyle=lin(x,0,x+w,0,[[0,'#8A8A90'],[0.3,'#E8E8EC'],[1,'#6A6A70']]);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#2A2A2E';ctx.stroke();rr(x,y+h*0.25,w,h*0.5,2);ctx.fillStyle=col;ctx.fill();ctx.stroke();if(lbl){ctx.font=`900 ${Math.round(w*0.22)}px Montserrat`;ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(lbl,x+w/2,y+h*0.56);}}
function stove(x,y,t){// буржуйка
 rr(x-130,y-220,260,220,16);ctx.fillStyle=lin(x-130,0,x+130,0,[[0,'#1E1E22'],[0.4,'#4A4A52'],[1,'#141416']]);ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#0A0A0C';ctx.stroke();
 for(let k=0;k<5;k++){circ(x-100+k*50,y-205,6);ctx.fillStyle='#6A6A72';ctx.fill();}
 rr(x-80,y-150,160,90,8);ctx.fillStyle='#0A0A0C';ctx.fill();const fl=0.75+0.25*Math.sin(t*11)+0.1*Math.sin(t*23);rr(x-70,y-140,140,70,6);ctx.fillStyle=lin(0,y-140,0,y-70,[[0,`rgba(255,${150+60*fl},60,${fl})`],[1,'rgba(200,50,10,1)']]);ctx.fill();for(let k=0;k<5;k++)S([[x-60+k*30,y-140],[x-60+k*30,y-70]],5,'#1A1A1E');
 [[-110,0],[100,0]].forEach(([dx])=>{rr(x+dx,y,14,50,4);ctx.fillStyle='#1A1A1E';ctx.fill();});
 // труба
 rr(x-24,y-760,48,540,6);ctx.fillStyle=lin(x-24,0,x+24,0,[[0,'#2A2A2E'],[0.5,'#5A5A62'],[1,'#1E1E22']]);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#0A0A0C';ctx.stroke();for(let k=0;k<4;k++)S([[x-28,y-700+k*130],[x+28,y-700+k*130]],8,'#0A0A0C');
 // чайник с паром
 ell(x+20,y-232,70,18);ctx.fillStyle='#2A2A30';ctx.fill();P([[x-40,y-232],[x-30,y-300],[x+70,y-300],[x+80,y-232]]);ctx.fillStyle=lin(x-40,0,x+80,0,[[0,'#7A2A22'],[0.4,'#C84A3A'],[1,'#5A1A16']]);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#1A0A08';ctx.stroke();P([[x+76,y-270],[x+130,y-310],[x+126,y-296],[x+80,y-250]]);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(x+20,y-310,40,Math.PI,0);ctx.stroke();
 for(let i=0;i<6;i++){const k=((t*0.4+i/6)%1);ell(x+130+k*60+Math.sin(k*8+i)*16,y-320-k*260,14+k*40,10+k*26);ctx.fillStyle=`rgba(230,235,245,${0.35*(1-k)})`;ctx.fill();}
 // отсвет огня
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(x,y-100,20,700,[[0,`rgba(255,140,50,${0.32*fl})`],[1,'rgba(0,0,0,0)']]);ctx.fillRect(x-700,y-800,1400,1400);ctx.restore();}
function calendar(x,y,day){rr(x,y,190,230,6);F('#F2EEE4',5);rr(x,y,190,46,6);ctx.fillStyle='#C8302A';ctx.fill();ctx.font='900 26px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('ЯНВАРЬ',x+95,y+33);
 for(let i=0;i<35;i++){const cx=x+16+(i%7)*25,cy=y+62+Math.floor(i/7)*32;ctx.font='700 14px Montserrat';ctx.fillStyle='#3A3A40';ctx.fillText(String(i+1),cx+6,cy+14);if(i<Math.min(day,35)){S([[cx-4,cy],[cx+16,cy+20]],3,'#C8302A');S([[cx+16,cy],[cx-4,cy+20]],3,'#C8302A');}}circ(x+95,y-6,8);F('#8A8A90',3);}
function clockStop(x,y){circ(x,y,70);F('#F2EAD8',6);circ(x,y,60);ctx.lineWidth=3;ctx.strokeStyle='#8A7A60';ctx.stroke();for(let k=0;k<12;k++){const a=k/12*Math.PI*2;S([[x+Math.cos(a)*48,y+Math.sin(a)*48],[x+Math.cos(a)*56,y+Math.sin(a)*56]],4,'#3A3A40');}S([[x,y],[x-26,y-30]],7,'#1A1A1E');S([[x,y],[x+38,y+12]],5,'#1A1A1E');circ(x,y,7);ctx.fillStyle='#C8302A';ctx.fill();}
function photo(x,y,w,h,r){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);rr(-w/2,-h/2,w,h,4);F('#8A5A32',6);rr(-w/2+12,-h/2+12,w-24,h-24,2);ctx.fillStyle=lin(0,-h/2,0,h/2,[[0,'#9AC4E0'],[1,'#E8D8B0']]);ctx.fill();[[-w*0.22,'#8A2E3A'],[0,'#2E7A84'],[w*0.22,'#8A5A32']].forEach(([px,c],i)=>{circ(px,-h*0.08,w*0.07);ctx.fillStyle='#EAC0A0';ctx.fill();rr(px-w*0.09,-h*0.0,w*0.18,h*0.32,8);ctx.fillStyle=c;ctx.fill();});ctx.restore();}
function bgFlat(t,o){o=o||{};
 wallpaper(0,0,W,1240);
 // плинтус и пол
 ctx.fillStyle=lin(0,1240,0,H,[[0,'#4A3222'],[1,'#2A1C14']]);ctx.fillRect(0,1240,W,H-1240);for(let k=0;k<12;k++){const y=1250+k*k*5.4;S([[0,y],[W,y]],2+k*0.3,'rgba(0,0,0,0.35)');}for(let i=0;i<30;i++){const y=1250+rnd(i+80)*660;S([[rnd(i+81)*W,y],[rnd(i+81)*W+30,y+2]],2,'rgba(255,220,180,0.08)');}
 rr(0,1220,W,30,0);ctx.fillStyle='#3A2418';ctx.fill();
 // ковёр
 ctx.save();ctx.translate(540,1640);ctx.scale(1,0.32);ell(0,0,520,420);ctx.fillStyle='#7A2A26';ctx.fill();ell(0,0,470,370);ctx.lineWidth=14;ctx.strokeStyle='#C89A4A';ctx.stroke();for(let k=0;k<16;k++){const a=k/16*Math.PI*2;circ(Math.cos(a)*330,Math.sin(a)*250,30);ctx.fillStyle='#2A4A5A';ctx.fill();}ell(0,0,180,140);ctx.fillStyle='#C89A4A';ctx.fill();ell(0,0,120,90);ctx.fillStyle='#2A4A5A';ctx.fill();ctx.restore();
 // окно
 rr(300,170,520,720,8);F('#D8D2C6',12);ctx.save();rr(326,196,468,668,4);ctx.clip();ctx.fillStyle=lin(0,196,0,864,[[0,'#C8D4E2'],[1,'#F2F6FA']]);ctx.fillRect(326,196,468,668);
 for(let i=0;i<300;i++){const x=((rnd(i)*700+t*1000*(0.7+rnd(i+1)*0.6))%760)+200,y=200+((rnd(i+2)*680+t*80)%680);S([[x,y],[x-46,y+8]],2+rnd(i)*4,'rgba(255,255,255,0.95)');}
 for(let i=0;i<24;i++){circ(326+rnd(i+90)*468,840+rnd(i+91)*30,40+rnd(i)*30);ctx.fillStyle='#FFFFFF';ctx.fill();}ctx.restore();
 frostCorner(326,196,1,1,18);frostCorner(794,196,-1,1,18);frostCorner(326,864,1,-1,22);frostCorner(794,864,-1,-1,22);
 S([[560,196],[560,864]],14,'#D8D2C6');S([[326,500],[794,500]],14,'#D8D2C6');S([[340,210],[780,850]],8,'rgba(230,220,180,0.55)');S([[780,210],[340,850]],8,'rgba(230,220,180,0.55)');// крест скотчем
 rr(270,880,580,40,6);F('#E4DED2',6);
 // подоконник: банки, свечи, засохший цветок
 [[330,'#C8A040'],[400,'#8A9A6A'],[700,'#C86A3A']].forEach(([x,c])=>{rr(x,790,56,90,10);ctx.fillStyle='rgba(220,235,245,0.5)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#3A3A40';ctx.stroke();rr(x+4,830,48,46,6);ctx.fillStyle=c;ctx.fill();rr(x-2,782,60,14,4);F('#8A8A90',3);});
 rr(590,800,70,80,8);F('#8A4A2A',5);for(let k=0;k<5;k++){const a=-1.2+k*0.6;S([[625,800],[625+Math.cos(a-1.57)*60,800+Math.sin(a-1.57)*60+20]],5,'#6A5A2A');}
 const fl=1+Math.sin(t*13)*0.12;rr(770,820,30,60,4);F('#F2EAD4',4);ell(785,808,9*fl,20*fl);ctx.fillStyle='#FFC850';ctx.fill();
 // термометр
 rr(842,330,40,240,20);F('#F2F0EC',5);circ(862,580,30);F('#C83A2A',5);rr(853,500,18,80,8);ctx.fillStyle='#C83A2A';ctx.fill();for(let k=0;k<8;k++)S([[848,350+k*20],[860,350+k*20]],2,'#3A3A40');ctx.font='900 30px Montserrat';ctx.textAlign='left';ctx.fillStyle='#E8F2FF';ctx.fillText('–47°',892,470);
 // левая стена: полка с консервами (почти пустая), ведро со снегом, буржуйка
 rr(30,360,240,24,4);F('#6A4A32',5);rr(30,560,240,24,4);F('#6A4A32',5);S([[60,384],[60,420]],8,'#3A2A1E');S([[240,384],[240,420]],8,'#3A2A1E');
 canGood(50,280,70,82,'#C8302A','');canGood(140,300,60,62,'#2E7A84','');rr(210,320,40,42,4);F('#E8E0C8',4);// пусто, тряпка
 canGood(50,476,64,86,'#C8A040','');for(let i=0;i<3;i++){ell(160+i*34,556,16,6);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fill();}// следы от банок
 ctx.font='800 18px Montserrat';ctx.fillStyle='#E8E0C8';ctx.textAlign='left';
 stove(150,1360,t);
 rr(250,1330,120,110,10);ctx.fillStyle=lin(250,0,370,0,[[0,'#6A6A72'],[0.5,'#B8B8C0'],[1,'#4A4A52']]);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#1A1A1E';ctx.stroke();ell(310,1330,60,14);ctx.fillStyle='#F2F6FA';ctx.fill();ctx.beginPath();ctx.arc(310,1320,60,Math.PI,0);ctx.lineWidth=4;ctx.stroke();
 // дрова
 for(let i=0;i<7;i++){const x=20+(i%4)*60,y=1500-Math.floor(i/4)*44;ell(x+30,y,28,22);ctx.fillStyle='#8A5A32';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#2A1A10';ctx.stroke();ell(x+30,y,14,10);ctx.lineWidth=2;ctx.stroke();}
 // правая стена: календарь с крестиками, часы встали, фото, вешалка с одеждой
 calendar(870,620,o.day||40);clockStop(960,250);photo(990,960,150,120,0.06);
 S([[860,1000],[1080,1000]],10,'#4A3222');[[900,'#4A5A7A'],[990,'#6A3A2A']].forEach(([x,c])=>{circ(x,1000,8);F('#C8A040',3);P([[x-50,1010],[x+50,1010],[x+70,1250],[x-70,1250]]);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#141016';ctx.stroke();S([[x,1010],[x,1250]],3,'rgba(0,0,0,0.3)');});
 // одеяла и подушки у стены (спят у печки)
 rr(380,1360,420,90,40);ctx.fillStyle='#4A6A8A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#141018';ctx.stroke();for(let k=0;k<6;k++)S([[400+k*70,1370],[420+k*70,1440]],4,'rgba(255,255,255,0.2)');rr(420,1320,180,70,30);F('#E8DCC8',5);rr(620,1330,160,60,26);F('#C8A060',5);
 // лампа под потолком (не горит) с инеем
 S([[540,0],[540,70]],4,'#1A1A1E');P([[480,70],[600,70],[640,130],[440,130]]);F('#3A4A3A',5);for(let i=0;i<5;i++){P([[460+i*40,130],[470+i*40,160+rnd(i)*30],[480+i*40,130]]);ctx.fillStyle='rgba(230,240,255,0.9)';ctx.fill();}
 // пылинки/снежинки в воздухе, холодный свет из окна, тёплый от печки
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=lin(560,500,560,1700,[[0,'rgba(140,170,220,0.22)'],[1,'rgba(0,0,0,0)']]);P([[326,880],[794,880],[1000,1900],[120,1900]]);ctx.fill();ctx.restore();
 for(let i=0;i<40;i++){const x=(rnd(i+900)*W+Math.sin(t+i)*20),y=(rnd(i+901)*1800+t*30)%1800;circ(x,y,1.5+rnd(i)*2.5);ctx.fillStyle='rgba(255,240,220,0.5)';ctx.fill();}
 // углы: иней на стене
 frostCorner(0,0,1,1,14);frostCorner(W,0,-1,1,14);
 ctx.fillStyle=`rgba(6,8,16,${o.dim||0.12})`;ctx.fillRect(0,0,W,H);}
function lineupDet(t){bgFlat(t,{dim:0.35});
 drawMama(210,1760,960,{look:[4,0],breath:0},t);drawMisha(540,1790,1000,{look:[0,0],breath:0.3},t);drawPapa(870,1780,1100,{look:[-4,0],breath:0.6},t);
 [[210,'МАМА','шаль · кардиган'],[540,'ТЫ · МИША, 13','шапка · шарф'],[870,'ПАПА','ушанка · дублёнка']].forEach(([x,n,d])=>{ctx.fillStyle='rgba(20,16,18,0.9)';rr(x-165,1800,330,96,14);ctx.fill();ctx.font='900 34px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,x,1842);ctx.font='700 21px Montserrat';ctx.fillStyle='#9AD4FF';ctx.fillText(d,x,1876);});}
function bgOnly(t){bgFlat(t,{});}
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);if(t<3)lineupDet(t);else bgOnly(t);};
