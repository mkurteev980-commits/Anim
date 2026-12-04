// ===== «Штормовое предупреждение» — фоны v2, максимальная детализация (стиль «Сына бандита»: плоские цвета + обводка) =====
const OLB='#141018';
function Fo(c,w){F(c,w===undefined?4:w);}
function grad(y0,y1,stops){const g=ctx.createLinearGradient(0,y0,0,y1);stops.forEach(([p,c])=>g.addColorStop(p,c));return g;}
function glow(x,y,r,a,c){const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(${c||'255,220,140'},${a})`);g.addColorStop(1,`rgba(${c||'255,220,140'},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function woodPlanks(x,y,w,h,col,ph,horiz,seed){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle=col;ctx.fillRect(x,y,w,h);
 const n=horiz?Math.ceil(h/ph):Math.ceil(w/ph);for(let i=0;i<n;i++){const a=horiz?y+i*ph:x+i*ph;ctx.fillStyle=shade(col,0.88+rnd(seed+i)*0.22);horiz?ctx.fillRect(x,a,w,ph):ctx.fillRect(a,y,ph,h);
  for(let k=0;k<3;k++){ctx.strokeStyle='rgba(40,20,10,0.25)';ctx.lineWidth=1.6;ctx.beginPath();if(horiz){const yy=a+ph*(0.25+k*0.25);ctx.moveTo(x,yy);for(let xx=x;xx<x+w;xx+=40)ctx.lineTo(xx,yy+Math.sin(xx*0.02+seed+i+k)*2.5);}else{const xx=a+ph*(0.25+k*0.25);ctx.moveTo(xx,y);for(let yy=y;yy<y+h;yy+=40)ctx.lineTo(xx+Math.sin(yy*0.02+seed+i+k)*2.5,yy);}ctx.stroke();}
  if(rnd(seed+i*3)>0.55){const kx=horiz?x+rnd(seed+i*7)*w:a+ph/2,ky=horiz?a+ph/2:y+rnd(seed+i*7)*h;ell(kx,ky,10,6);ctx.fillStyle='rgba(60,30,10,0.45)';ctx.fill();ell(kx,ky,18,10);ctx.strokeStyle='rgba(60,30,10,0.25)';ctx.lineWidth=1.5;ctx.stroke();}
  ctx.strokeStyle='rgba(20,10,5,0.6)';ctx.lineWidth=3;ctx.beginPath();horiz?(ctx.moveTo(x,a),ctx.lineTo(x+w,a)):(ctx.moveTo(a,y),ctx.lineTo(a,y+h));ctx.stroke();
  [[0.1],[0.9]].forEach(([p])=>{const nx=horiz?x+w*p:a+ph/2,ny=horiz?a+ph/2:y+h*p;circ(nx,ny,2.5);ctx.fillStyle='#2A2420';ctx.fill();});}
 ctx.restore();}
function shingles(pts,col,sz,seed){ctx.save();P(pts);ctx.clip();const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 for(let r=0;y0+r*sz*0.7<y1+sz;r++)for(let c=-1;x0+c*sz<x1+sz;c++){const x=x0+c*sz+(r%2)*sz/2,y=y0+r*sz*0.7;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+sz,y);ctx.lineTo(x+sz,y+sz*0.55);ctx.quadraticCurveTo(x+sz/2,y+sz*0.85,x,y+sz*0.55);ctx.closePath();ctx.fillStyle=shade(col,0.82+rnd(seed+r*31+c)*0.3);ctx.fill();ctx.strokeStyle='rgba(10,5,5,0.55)';ctx.lineWidth=2;ctx.stroke();
  if(rnd(seed+r*7+c*3)>0.93){ctx.fillStyle='rgba(70,110,60,0.6)';ell(x+sz/2,y+sz*0.4,sz*0.25,sz*0.12);ctx.fill();}}
 ctx.restore();P(pts);ctx.lineWidth=5;ctx.strokeStyle=OLB;ctx.stroke();}
function stones(x,y,w,n,seed,col){for(let i=0;i<n;i++){const sx=x+rnd(seed+i)*w,sy=y+rnd(seed+i+50)*40,r=18+rnd(seed+i+90)*34;ctx.beginPath();for(let k=0;k<7;k++){const a=k/7*Math.PI*2,rr2=r*(0.75+rnd(seed+i*9+k)*0.4);k?ctx.lineTo(sx+Math.cos(a)*rr2,sy+Math.sin(a)*rr2*0.6):ctx.moveTo(sx+Math.cos(a)*rr2,sy+Math.sin(a)*rr2*0.6);}ctx.closePath();ctx.fillStyle=shade(col||'#4A4A54',0.8+rnd(seed+i+3)*0.35);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OLB;ctx.stroke();ell(sx-r*0.25,sy-r*0.2,r*0.3,r*0.1);ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fill();}}
function rainFx(t,a,n,ang){ctx.save();ctx.strokeStyle=`rgba(200,220,255,${a})`;ctx.lineWidth=2.5;const dx=ang===undefined?-16:ang;for(let i=0;i<n;i++){const sp=0.8+rnd(i+9)*0.5,x=((rnd(i)*1400+t*260*sp)%1400)-160,y=((rnd(i+50)*2200+t*2100*sp)%2200)-140,l=34+rnd(i+3)*30;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx,y+l);ctx.stroke();}ctx.restore();}
function splashes(t,y0,y1,n,seed){for(let i=0;i<n;i++){const ph=((t*1.6+rnd(seed+i))%1),x=rnd(seed+i+7)*W,y=y0+rnd(seed+i+11)*(y1-y0);ctx.save();ctx.globalAlpha=0.55*(1-ph);ell(x,y,6+ph*26,2+ph*7);ctx.strokeStyle='rgba(210,230,255,1)';ctx.lineWidth=2;ctx.stroke();ctx.restore();}}
function lightning(t,x,y,seed){const ph=(t*0.45+seed)%1;const a=ph<0.04?1:(ph<0.07?0.3:(ph<0.1?0.8:0));if(a<=0)return 0;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='#F6F4D8';ctx.lineWidth=7;ctx.shadowColor='#C8D8FF';ctx.shadowBlur=30;ctx.beginPath();let px=x,py=y;ctx.moveTo(px,py);for(let k=0;k<9;k++){px+=(rnd(seed*10+k)-0.5)*90;py+=60+rnd(seed*10+k+5)*40;ctx.lineTo(px,py);if(k===4){ctx.moveTo(px,py);ctx.lineTo(px+70,py+90);ctx.moveTo(px,py);}}ctx.stroke();ctx.restore();return a;}
function cloudBank(y,col,seed,sc,t){for(let i=0;i<10;i++){const x=((i*150+t*(12+i%3*6))%(W+300))-150,r=(90+rnd(seed+i)*80)*(sc||1);ell(x,y+rnd(seed+i+5)*60,r*1.5,r*0.7);ctx.fillStyle=col;ctx.fill();ell(x-20,y+rnd(seed+i+5)*60-r*0.25,r*0.9,r*0.35);ctx.fillStyle=shade(col,1.18);ctx.fill();}}
function waveRow(y,h,col,t,sp,seed,foam){ctx.beginPath();ctx.moveTo(-20,y+h*2);for(let x=-20;x<=W+20;x+=20)ctx.lineTo(x,y+Math.sin(x*0.012+t*sp+seed)*h+Math.sin(x*0.031+t*sp*1.7)*h*0.4);ctx.lineTo(W+20,y+h*3);ctx.closePath();ctx.fillStyle=col;ctx.fill();
 if(foam){for(let x=-20;x<=W;x+=36){const yy=y+Math.sin(x*0.012+t*sp+seed)*h+Math.sin(x*0.031+t*sp*1.7)*h*0.4;if(Math.sin(x*0.012+t*sp+seed)<-0.5){ell(x,yy,18,6);ctx.fillStyle='rgba(235,245,255,0.85)';ctx.fill();}}}}
function debris(t,n,seed){for(let i=0;i<n;i++){const ph=((t*0.5+rnd(seed+i))%1),x=W+100-ph*(W+300),y=rnd(seed+i+3)*1500+Math.sin(t*4+i)*60;ctx.save();ctx.translate(x,y);ctx.rotate(t*6+i);ell(0,0,12,6);ctx.fillStyle=['#4A7A3A','#8A6A2A','#6A8A3A','#A87A3A'][i%4];ctx.fill();ctx.restore();}}
function windLines(t,n){ctx.save();ctx.strokeStyle='rgba(220,230,255,0.25)';ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<n;i++){const ph=((t*0.9+rnd(i+70))%1),x=W-ph*(W+500),y=200+rnd(i+71)*1400;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+120,y-20,x+240,y+10);ctx.stroke();}ctx.restore();}
// =============== 1. ДОМИК У МОРЯ =================
function bg2House(t){
 cached('h2sky',()=>{ctx.fillStyle=grad(0,1100,[[0,'#060A1A'],[0.5,'#1A2440'],[1,'#2E3A58']]);ctx.fillRect(0,0,W,H);});
 cloudBank(120,'#121A30',1,1.2,t);cloudBank(260,'#18223C',2,1,t*1.3);cloudBank(380,'#202B48',3,0.8,t*1.6);
 const la=lightning(t,760,40,0.13);if(la){ctx.fillStyle=`rgba(200,215,255,${0.25*la})`;ctx.fillRect(0,0,W,H);}
 // маяк вдали с лучом
 ctx.fillStyle='#10182C';P([[880,860],[1080,840],[1080,960],[860,960]]);ctx.fill();rr(950,640,40,220,4);Fo('#D8D4C8',3);[0,1,2].forEach(k=>{ctx.fillStyle='#B8302A';ctx.fillRect(950,680+k*60,40,24);});rr(940,612,60,34,6);Fo('#2A2A30',3);circ(970,628,12);ctx.fillStyle='#FFF2B0';ctx.fill();
 const ba=Math.sin(t*1.4);ctx.save();ctx.globalAlpha=0.28;ctx.fillStyle='#FFF2C0';P([[970,628],[970+ba*900,560],[970+ba*900,700]]);ctx.fill();ctx.restore();glow(970,628,90,0.6,'255,240,180');
 // море: ряды волн с пеной, брызги о камни
 ctx.fillStyle='#14223C';ctx.fillRect(0,900,W,400);
 [[930,10,'#18284A',1.2,0],[980,14,'#1C2E52',1.5,1],[1040,18,'#22365C',1.8,2],[1110,24,'#284068',2.1,3],[1190,30,'#2E4872',2.4,4]].forEach(([y,h,c,sp,s])=>waveRow(y,h,c,t,sp,s,true));
 for(let i=0;i<8;i++){const ph=((t*0.7+i*0.13)%1);if(ph<0.5){ctx.save();ctx.globalAlpha=1-ph*2;const sx=60+i*130;for(let k=0;k<6;k++){circ(sx+(k-3)*14,1220-ph*260-k*10,6+k);ctx.fillStyle='rgba(235,245,255,0.8)';ctx.fill();}ctx.restore();}}
 cached('h2land',()=>{
  stones(-20,1230,1120,26,5,'#3A3A46');
  // берег, трава, тропа
  ctx.fillStyle='#1C2A22';P([[0,1270],[200,1250],[420,1280],[700,1240],[1080,1270],[1080,1920],[0,1920]]);ctx.fill();for(let i=0;i<220;i++){const x=rnd(i+300)*W,y=1270+rnd(i+301)*640;S([[x,y],[x-6,y-22]],2.5,rnd(i)>0.5?'#2E4A32':'#24382A');}
  // забор покосившийся
  for(let i=0;i<9;i++){const x=20+i*58,y=1420-i*4;ctx.save();ctx.translate(x,y);ctx.rotate(-0.12+rnd(i+20)*0.1);rr(-10,-120,22,130,3);Fo('#8A7258',3);P([[-10,-120],[1,-136],[12,-120]]);Fo('#8A7258',3);ctx.restore();}S([[0,1340],[520,1305]],10,'#6A5640');S([[0,1390],[520,1355]],10,'#6A5640');
  // почтовый ящик
  rr(600,1350,16,160,3);Fo('#3A3A40',3);rr(560,1300,100,64,24);Fo('#2E5A7A',4);rr(650,1290,8,50,2);ctx.fillStyle='#C8302A';ctx.fill();
  // ДОМ
  const hx=230,hy=820,hw=620,hh=600;
  ctx.save();ctx.shadowColor='rgba(0,0,0,0.5)';ctx.shadowBlur=40;rr(hx,hy,hw,hh,4);ctx.fillStyle='#6A4A34';ctx.fill();ctx.restore();
  woodPlanks(hx,hy,hw,hh,'#7A5638',34,true,11);rr(hx,hy,hw,hh,4);ctx.lineWidth=6;ctx.strokeStyle=OLB;ctx.stroke();
  [[hx,hy],[hx+hw-24,hy]].forEach(([x,y])=>{rr(x,y,24,hh,2);Fo('#E8E0D0',3);});
  // крыша черепица, труба, антенна
  shingles([[hx-60,hy+20],[hx+hw/2,hy-260],[hx+hw+60,hy+20]],'#5A2E28',46,7);
  rr(hx+430,hy-280,80,170,4);Fo('#7A3A2A',4);for(let r=0;r<6;r++)for(let c=0;c<3;c++){rr(hx+432+c*26+(r%2)*13,hy-278+r*28,24,26,2);ctx.strokeStyle='rgba(20,10,5,0.4)';ctx.lineWidth=2;ctx.stroke();}rr(hx+420,hy-300,100,24,4);Fo('#4A2A20',4);
  S([[hx+160,hy-150],[hx+160,hy-330]],6,'#3A3A40');S([[hx+110,hy-300],[hx+210,hy-300]],5,'#3A3A40');S([[hx+125,hy-270],[hx+195,hy-270]],5,'#3A3A40');ell(hx+260,hy-140,36,40);Fo('#C8C8CC',4);
  // чердачное окно
  rr(hx+hw/2-80,hy-150,160,120,6);Fo('#E8E0D0',5);rr(hx+hw/2-66,hy-136,132,92,4);Fo('#F2C86A',3);S([[hx+hw/2,hy-136],[hx+hw/2,hy-44]],5,'#E8E0D0');S([[hx+hw/2-66,hy-90],[hx+hw/2+66,hy-90]],5,'#E8E0D0');
  // окна первого этажа: шторы, лампа, цветы
  [[hx+70,hy+130],[hx+hw-230,hy+130]].forEach(([x,y],i)=>{rr(x-14,y-14,188,228,6);Fo('#E8E0D0',4);rr(x,y,160,200,4);ctx.fillStyle='#F2C86A';ctx.fill();
   ctx.fillStyle='#E8B060';rr(x+60,y+40,40,30,6);ctx.fill();S([[x+80,y],[x+80,y+40]],2,'#5A3A2A');
   P([[x,y],[x+46,y],[x+30,y+200],[x,y+200]]);Fo(i?'#4A7A9A':'#B83A3A',3);P([[x+160,y],[x+114,y],[x+130,y+200],[x+160,y+200]]);Fo(i?'#4A7A9A':'#B83A3A',3);
   S([[x+80,y],[x+80,y+200]],6,'#E8E0D0');S([[x,y+100],[x+160,y+100]],6,'#E8E0D0');rr(x-24,y+200,208,24,4);Fo('#E8E0D0',4);
   rr(x+10,y+224,140,40,6);Fo('#7A4A2A',3);[0,1,2,3].forEach(k=>{circ(x+30+k*34,y+214,14);Fo(['#E8302A','#F2D040','#E86AA0','#F2F2F2'][k],2);});});
  // крыльцо с перилами, ступени, дверь
  rr(hx+hw/2-150,hy+hh-40,300,50,4);Fo('#5A3A26',4);for(let k=0;k<3;k++){rr(hx+hw/2-130+k*-0,hy+hh+10+k*30,260+k*0,32,3);Fo('#6A4A30',3);}
  rr(hx+hw/2-60,hy+330,120,230,6);Fo('#3A2418',5);woodPlanks(hx+hw/2-50,hy+340,100,210,'#4A2E20',25,false,4);circ(hx+hw/2+36,hy+450,7);Fo('#D8A848',2);rr(hx+hw/2-30,hy+360,60,40,4);Fo('#F2C86A',3);
  for(let k=0;k<6;k++){S([[hx+hw/2-150+k*20,hy+hh-40],[hx+hw/2-150+k*20,hy+hh-110]],5,'#E8E0D0');S([[hx+hw/2+50+k*20,hy+hh-40],[hx+hw/2+50+k*20,hy+hh-110]],5,'#E8E0D0');}S([[hx+hw/2-160,hy+hh-110],[hx+hw/2-40,hy+hh-110]],8,'#E8E0D0');S([[hx+hw/2+40,hy+hh-110],[hx+hw/2+160,hy+hh-110]],8,'#E8E0D0');
  // водосток, бочка, опрокинутые горшки, сапоги
  S([[hx+hw+10,hy],[hx+hw+10,hy+hh+20]],12,'#8A8A90');rr(hx+hw-10,hy+hh-10,90,110,10);Fo('#5A6A7A',4);
  [[hx+20,hy+hh+40,0.9],[hx+80,hy+hh+60,-1.4]].forEach(([x,y,a])=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);P([[-26,-30],[26,-30],[18,20],[-18,20]]);Fo('#C9643E',3);ctx.restore();});
  [[hx+hw/2-200,hy+hh+40],[hx+hw/2-160,hy+hh+44]].forEach(([x,y])=>{P([[x,y],[x,y-60],[x+24,y-60],[x+24,y-14],[x+44,y-14],[x+44,y]]);Fo('#2E5A3A',3);});
  // дерево гнётся у дома
  ctx.save();ctx.translate(960,1320);P([[-30,0],[-20,-300],[20,-460],[40,-470],[20,-300],[30,0]]);Fo('#3A2A20',4);ctx.restore();
 });
 // живое: качается фонарь над дверью, дерево, дым из трубы, вода во дворе, машина
 const sw=Math.sin(t*3.1)*0.35;ctx.save();ctx.translate(540,1000);ctx.rotate(sw);S([[0,0],[0,60]],3,'#2A2420');rr(-20,60,40,52,6);Fo('#2A2A30',3);rr(-13,68,26,36,4);ctx.fillStyle='#FFE6A0';ctx.fill();ctx.restore();glow(540+Math.sin(sw)*-80,1086,180,0.4);
 ctx.save();ctx.translate(980,860);const bw=Math.sin(t*3)*24;for(let i=0;i<16;i++){const x=(rnd(i+200)-0.6)*240+bw*(1+rnd(i)),y=(rnd(i+201)-0.5)*170;ell(x,y,60+rnd(i+202)*40,40+rnd(i+203)*26);ctx.fillStyle=['#1E3A28','#24462E','#2A5234'][i%3];ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OLB;ctx.stroke();}for(let i=0;i<10;i++){const x=(rnd(i+300)-0.5)*220+bw,y=(rnd(i+301)-0.6)*140;ell(x,y,14,6);ctx.fillStyle='rgba(120,170,110,0.5)';ctx.fill();}ctx.restore();
 for(let i=0;i<6;i++){const ph=((t*0.8+i/6)%1);ctx.save();ctx.globalAlpha=0.35*(1-ph);ell(700-ph*420,520-ph*80,30+ph*50,18+ph*24);ctx.fillStyle='#8A8A9A';ctx.fill();ctx.restore();}
 const fl=Math.sin(t*0.3)*20;ctx.fillStyle='rgba(40,70,110,0.82)';ctx.beginPath();ctx.moveTo(0,1480+fl);for(let x=0;x<=W;x+=30)ctx.lineTo(x,1480+fl+Math.sin(x*0.02+t*2)*8);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();for(let i=0;i<24;i++){ell(rnd(i+3)*W,1520+rnd(i+4)*380,40+rnd(i)*60,6);ctx.fillStyle='rgba(200,220,255,0.25)';ctx.fill();}
 // машина в низине по колёса в воде, фары
 ctx.save();ctx.translate(820,1560);rr(-150,-60,300,100,30);Fo('#3A5A7A',5);rr(-100,-120,180,70,20);Fo('#2A3A50',4);rr(-86,-110,70,52,8);ctx.fillStyle='#6A8AAA';ctx.fill();rr(-6,-110,70,52,8);ctx.fill();circ(-150,-20,12);ctx.fillStyle='#FFF2B0';ctx.fill();ctx.restore();glow(670,1540,160,0.5);ctx.fillStyle='rgba(40,70,110,0.82)';ctx.fillRect(600,1570,460,80);
 splashes(t,1500,1900,30,3);debris(t,12,4);windLines(t,10);rainFx(t,0.5,220);}
// =============== 2. ЧЕРДАК =================
function bg2Attic(t){
 cached('a2',()=>{ctx.fillStyle='#1E140E';ctx.fillRect(0,0,W,H);
  woodPlanks(0,0,W,1500,'#6A4A32',60,true,21);
  P([[0,1500],[0,700],[540,180],[1080,700],[1080,1500]]);ctx.lineWidth=6;ctx.strokeStyle=OLB;ctx.stroke();
  ctx.save();P([[0,0],[540,180],[0,700]]);ctx.fillStyle='#140C08';ctx.fill();P([[1080,0],[540,180],[1080,700]]);ctx.fill();ctx.restore();
  for(let k=-5;k<6;k++){ctx.save();P([[540,180],[540+k*230-24,1520],[540+k*230+24,1520]]);ctx.fillStyle='#4A3020';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OLB;ctx.stroke();ctx.restore();}
  S([[60,640],[1020,640]],30,'#4A3020');S([[60,640],[1020,640]],4,'rgba(0,0,0,0.4)');
  // паутина
  [[120,640,1],[960,640,-1]].forEach(([x,y,s])=>{for(let k=0;k<5;k++)S([[x,y],[x+s*(40+k*30),y+120-k*20]],1.5,'rgba(220,220,230,0.5)');for(let r=1;r<4;r++){ctx.beginPath();ctx.arc(x,y,r*40,s>0?0:Math.PI/2,s>0?Math.PI/2:Math.PI);ctx.strokeStyle='rgba(220,220,230,0.4)';ctx.lineWidth=1.5;ctx.stroke();}});
  // круглое окошко
  circ(200,460,70);Fo('#E8E0D0',6);circ(200,460,56);ctx.fillStyle='#14203A';ctx.fill();S([[144,460],[256,460]],5,'#E8E0D0');S([[200,404],[200,516]],5,'#E8E0D0');
  // хлам: сундук, коробки с надписями, лошадка-качалка, зеркало под простынёй, стулья, ковёр, удочки, спасательный жилет
  rr(60,1290,280,200,12);Fo('#7A4A2A',5);woodPlanks(66,1340,268,146,'#7A4A2A',36,true,3);rr(60,1290,280,56,12);Fo('#8A5A34',4);[[90],[300]].forEach(([x])=>{rr(x,1290,16,200,2);Fo('#3A3A40',2);});rr(185,1350,40,46,4);Fo('#D8A848',3);
  [[700,1260,240,240,'ЁЛКА'],[760,1140,170,130,'ПАПА'],[920,1330,150,170,'ФОТО']].forEach(([x,y,w,h,s],i)=>{rr(x,y,w,h,4);Fo(['#C89A5A','#B88A4A','#D0A866'][i],4);S([[x,y+h*0.35],[x+w,y+h*0.35]],10,'rgba(200,180,140,0.8)');ctx.font='800 '+Math.round(w*0.16)+'px Caveat';ctx.fillStyle='#2A2420';ctx.textAlign='center';ctx.fillText(s,x+w/2,y+h*0.7);});
  ctx.save();ctx.translate(470,1420);ell(0,70,160,20);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();ctx.beginPath();ctx.arc(0,-60,170,0.35,Math.PI-0.35);ctx.lineWidth=14;ctx.strokeStyle='#8A4A2A';ctx.stroke();P([[-80,-40],[60,-40],[100,-130],[130,-120],[110,-30],[80,0],[-90,0]]);Fo('#E8DCC8',4);P([[100,-130],[120,-170],[150,-150],[130,-120]]);Fo('#E8DCC8',4);circ(120,-140,5);ctx.fillStyle=OLB;ctx.fill();S([[-90,-20],[-130,10]],10,'#C8302A');ctx.restore();
  P([[860,900],[1000,880],[1040,1260],[840,1270]]);Fo('#E8E4DC',4);for(let k=0;k<5;k++)S([[870+k*30,920],[860+k*36,1250]],2,'rgba(0,0,0,0.12)');rr(900,860,90,40,6);Fo('#8A6A3A',3);
  for(let k=0;k<3;k++){ctx.save();ctx.translate(380+k*14,1090-k*60);rr(-60,0,120,16,3);Fo('#6A4A30',3);S([[-50,16],[-50,130]],8,'#6A4A30');S([[50,16],[50,130]],8,'#6A4A30');rr(-60,-90,120,12,3);Fo('#6A4A30',3);ctx.restore();}
  ctx.save();ctx.translate(560,1460);ctx.rotate(-0.04);rr(-160,-40,320,80,40);Fo('#8C4A5C',4);for(let k=0;k<8;k++)S([[-140+k*40,-36],[-140+k*40,36]],5,'rgba(255,230,180,0.3)');ctx.restore();
  [[1000,700],[1030,720]].forEach(([x,y])=>S([[x,y],[x-260,y+700]],4,'#5A4A3A'));
  rr(640,700,110,150,24);Fo('#F2702A',4);S([[650,760],[740,760]],8,'#E8E0D0');S([[650,800],[740,800]],8,'#E8E0D0');S([[695,700],[695,670]],3,'#2A2420');circ(695,664,6);Fo('#D8A848',2);
  // пол и люк
  ctx.fillStyle='#3A281C';ctx.fillRect(0,1500,W,420);woodPlanks(0,1500,W,420,'#4A3222',52,true,8);
  rr(360,1620,360,200,6);Fo('#2A1A12',6);});
 // дыра в крыше со штормом, сорванные доски
 ctx.save();P([[640,420],[880,600],[840,820],[600,690]]);ctx.clip();ctx.fillStyle=grad(380,840,[[0,'#060A1A'],[1,'#24304E']]);ctx.fillRect(560,380,360,480);cloudBank(520,'#1A2440',2,0.6,t*3);const la=lightning(t,760,380,0.37);rainFx(t,0.8,60);ctx.restore();
 P([[640,420],[880,600],[840,820],[600,690]]);ctx.lineWidth=8;ctx.strokeStyle=OLB;ctx.stroke();
 [[620,690,-0.6],[880,600,0.5],[760,500,-0.2]].forEach(([x,y,a],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.sin(t*7+i)*0.08);rr(-12,-140,26,170,3);Fo('#7A5434',3);circ(0,-120,3);ctx.fillStyle='#8A8A90';ctx.fill();ctx.restore();});
 if(la){ctx.fillStyle=`rgba(200,215,255,${0.18*la})`;ctx.fillRect(0,0,W,H);}
 // окошко — молния
 ctx.save();circ(200,460,56);ctx.clip();if(la){ctx.fillStyle=`rgba(220,230,255,${la})`;ctx.fillRect(140,400,120,120);}rainFx(t,0.6,20);ctx.restore();
 // струи с потолка, вёдра, капли
 [[720,820,1180],[480,700,1200]].forEach(([x,y0,y1],i)=>{for(let k=0;k<8;k++){const y=y0+((t*700+k*60+i*30)%(y1-y0));circ(x+Math.sin(k)*4,y,4);ctx.fillStyle='rgba(190,215,255,0.8)';ctx.fill();}rr(x-50,y1,100,90,8);Fo(i?'#6A7A8A':'#C8302A',4);ell(x,y1+6,46,10);ctx.fillStyle='#1A2A3E';ctx.fill();const ph=(t*2+i)%1;ctx.save();ctx.globalAlpha=1-ph;ell(x,y1+6,10+ph*30,3+ph*6);ctx.strokeStyle='rgba(200,220,255,0.9)';ctx.lineWidth=2;ctx.stroke();ctx.restore();});
 // вода в люке поднимается
 const wl=Math.sin(t*0.5)*10;ctx.fillStyle='#1A2E48';rr(372,1632+wl,336,176-wl,4);ctx.fill();for(let i=0;i<7;i++){ell(400+rnd(i)*280,1660+rnd(i+1)*120,30,5);ctx.fillStyle='rgba(200,220,255,0.35)';ctx.fill();}
 // лампа на проводе качается, конус света с пылью
 const sw=Math.sin(t*1.7)*0.28;ctx.save();ctx.translate(540,180);ctx.rotate(sw);S([[0,0],[0,430]],4,'#141010');P([[-46,430],[46,430],[30,480],[-30,480]]);Fo('#3A3A40',4);circ(0,490,22);ctx.fillStyle='#FFE6A0';ctx.fill();
  ctx.fillStyle='rgba(255,220,140,0.16)';P([[-30,480],[30,480],[460,1500],[-460,1500]]);ctx.fill();for(let i=0;i<40;i++){const px=(rnd(i)-0.5)*600*(rnd(i+1)),py=520+rnd(i+1)*900+Math.sin(t+i)*10;circ(px,py,2);ctx.fillStyle='rgba(255,240,200,0.6)';ctx.fill();}ctx.restore();glow(540+Math.sin(sw)*-490,670,260,0.35);
 // фонарик на полу, мышь
 ctx.save();ctx.translate(250,1600);ctx.rotate(-0.2);rr(-60,-16,120,32,10);Fo('#2A2A30',3);rr(54,-22,26,44,6);Fo('#3A3A44',3);ctx.restore();ctx.fillStyle='rgba(255,240,190,0.15)';P([[320,1580],[700,1480],[720,1640]]);ctx.fill();
 const mx=((t*120)%1400)-200;ctx.save();ctx.translate(mx,1505);ell(0,0,22,12);Fo('#6A6A70',3);circ(18,-6,8);Fo('#6A6A70',3);S([[-22,0],[-50,-6]],2,'#3A3A40');ctx.restore();}
// =============== 3. ЛЕС: ПУТЬ НАВЕРХ =================
function bark(x,y,w,h,col,seed){rr(x,y,w,h,8);Fo(col,4);ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();for(let k=0;k<Math.max(2,w/14);k++){const xx=x+rnd(seed+k)*w;ctx.beginPath();ctx.moveTo(xx,y);for(let yy=y;yy<y+h;yy+=50)ctx.lineTo(xx+Math.sin(yy*0.03+k)*4,yy);ctx.strokeStyle='rgba(10,5,0,0.4)';ctx.lineWidth=2.5;ctx.stroke();}ctx.restore();}
function pineTree(x,y,s,col,seed,t){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.3+seed)*0.03*s);bark(-16*s,-200*s,32*s,220*s,shade(col,0.6),seed);for(let k=0;k<5;k++){const w=(150-k*24)*s,yy=(-160-k*110)*s;P([[-w,yy],[0,yy-150*s],[w,yy]]);Fo(shade(col,0.95+k*0.05),4);for(let j=0;j<5;j++)S([[-w*0.8+j*w*0.4,yy-6],[-w*0.7+j*w*0.4,yy-30*s]],2,'rgba(0,0,0,0.25)');}ctx.restore();}
function bg2Forest(t){
 cached('f2',()=>{ctx.fillStyle=grad(0,1200,[[0,'#060C16'],[1,'#1A2A2C']]);ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#0E161C';P([[0,700],[240,520],[480,600],[700,380],[900,460],[1080,420],[1080,900],[0,900]]);ctx.fill();
  for(let l=0;l<3;l++)for(let i=0;i<9;i++)pineTree(i*135-40+l*60+rnd(l*20+i)*40,820+l*170,0.9+l*0.35,['#16261E','#1C3024','#22392A'][l],l*20+i,0);
  // тропа вверх из камней, корни
  ctx.fillStyle='#3A3024';P([[300,1920],[780,1920],[620,1150],[540,1150]]);ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OLB;ctx.stroke();
  for(let i=0;i<14;i++){const k=i/14,y=1900-k*740,w=240*(1-k)+30;stones(540-w/2+20*Math.sin(i),y,w,2,i*13,'#5A5A60');}
  for(let i=0;i<6;i++){const x=320+rnd(i)*440,y=1300+rnd(i+1)*500;S([[x,y],[x+60,y+30],[x+120,y+10]],10,'#4A3424');}
  // ручей, вышедший из берегов
  ctx.fillStyle='#22406A';P([[0,1600],[300,1560],[520,1640],[800,1600],[1080,1660],[1080,1760],[0,1720]]);ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OLB;ctx.stroke();
  // папоротники, грибы, пень
  for(let i=0;i<10;i++){const x=rnd(i+40)*W,y=1480+rnd(i+41)*380;for(let k=-3;k<=3;k++){ctx.save();ctx.translate(x,y);ctx.rotate(k*0.3);P([[0,0],[-10,-90],[0,-120],[10,-90]]);Fo(['#2E5A32','#3A6A3A'][i%2],2);for(let j=1;j<6;j++)S([[0,-j*18],[-14,-j*18-8]],2,'#2E5A32');ctx.restore();}}
  [[160,1520],[200,1540],[880,1490]].forEach(([x,y],i)=>{rr(x-6,y-30,12,30,4);Fo('#E8DCC8',2);ell(x,y-30,26,16);Fo(i===1?'#C8302A':'#B8783A',3);circ(x-8,y-34,3);ctx.fillStyle='#fff';ctx.fill();});
  ell(940,1420,90,30);Fo('#5A3E2A',4);rr(850,1360,180,60,10);Fo('#6A4A30',4);ell(940,1360,90,26);Fo('#C89A6A',4);for(let r=1;r<4;r++){ell(940,1360,r*24,r*7);ctx.strokeStyle='rgba(90,60,30,0.6)';ctx.lineWidth=2;ctx.stroke();}
  // указатели
  rr(150,1060,20,460,4);Fo('#5A3E2A',3);P([[100,1080],[360,1080],[400,1130],[360,1180],[100,1180]]);Fo('#E8B020',4);ctx.font='900 34px Montserrat';ctx.fillStyle=OLB;ctx.textAlign='center';ctx.fillText('ВЫСОТА 40 м ↑',245,1142);
  P([[100,1200],[330,1200],[330,1270],[100,1270],[60,1235]]);Fo('#8A8A90',4);ctx.font='800 30px Montserrat';ctx.fillText('← ДОМ',215,1248);
  rr(700,1100,40,30,4);Fo('#F2F2F2',2);rr(700,1110,40,10,0);ctx.fillStyle='#C8302A';ctx.fill();// метка тропы на дереве
  // следы в грязи
  for(let i=0;i<6;i++){const y=1820-i*110,x=540+(i%2?28:-28);ell(x,y,14,24);ctx.fillStyle='rgba(20,14,8,0.55)';ctx.fill();}});
 // поваленное дерево, падающие ветки, луч фонаря с дождём, молния, туман
 ctx.save();ctx.translate(560,1380);ctx.rotate(-0.22);bark(-560,-55,1120,110,'#4A3424',91);for(let k=0;k<5;k++){S([[-400+k*200,-55],[-360+k*200,-130]],14,'#4A3424');}ctx.restore();
 const la=lightning(t,300,20,0.71);if(la){ctx.fillStyle=`rgba(200,215,255,${0.14*la})`;ctx.fillRect(0,0,W,H);}
 for(let i=0;i<4;i++){const ph=((t*0.4+i*0.25)%1);ctx.save();ctx.translate(200+i*230,ph*1900-100);ctx.rotate(ph*6+i);S([[-50,0],[50,0]],8,'#4A3424');S([[0,0],[30,-30]],5,'#4A3424');ell(30,-34,16,8);ctx.fillStyle='#2E5A32';ctx.fill();ctx.restore();}
 ctx.save();ctx.beginPath();P([[540,1990],[250,950],[830,950]]);ctx.clip();ctx.fillStyle='rgba(255,240,190,0.14)';ctx.fillRect(0,900,W,1100);rainFx(t,0.9,120);ctx.restore();
 for(let i=0;i<6;i++){const x=((t*30+i*260)%(W+600))-300;ell(x,1150+Math.sin(i)*80,360,60);ctx.fillStyle='rgba(170,190,210,0.08)';ctx.fill();}
 for(let i=0;i<14;i++){const ph=((t*0.9+i/14)%1),x=rnd(i+5)*W;ctx.fillStyle='rgba(200,220,255,0.5)';ell(x+ph*40,1620+Math.sin(t*3+i)*6,20,3);ctx.fill();}
 [[-30,1,'#2E2218'],[1000,-1,'#2A1E16']].forEach(([x,s2,c],i)=>{bark(x,-40,120,1990,c,140+i);for(let k=0;k<6;k++){ell(x+(s2>0?110:10),300+k*260,22,40);ctx.fillStyle='rgba(70,110,60,0.7)';ctx.fill();}S([[x+(s2>0?120:0),500],[x+(s2>0?320:-200),380]],18,c);S([[x+(s2>0?260:-140),410],[x+(s2>0?330:-210),300]],8,c);for(let k=0;k<5;k++){ell(x+(s2>0?260:-140)+k*14*s2,380-k*16,40,16);ctx.fillStyle='#1E3424';ctx.fill();}});
 splashes(t,1500,1900,24,9);windLines(t,8);rainFx(t,0.45,200);}
// =============== 4. ПРИЧАЛ С ЛОДКОЙ =================
function bg2Pier(t){
 cached('p2sky',()=>{ctx.fillStyle=grad(0,1000,[[0,'#050A18'],[1,'#1E2A48']]);ctx.fillRect(0,0,W,H);});
 cloudBank(140,'#121A30',8,1.2,t);cloudBank(300,'#1A2440',9,0.9,t*1.4);const la=lightning(t,260,30,0.52);if(la){ctx.fillStyle=`rgba(200,215,255,${0.25*la})`;ctx.fillRect(0,0,W,H);}
 // маяк и мыс вдали
 ctx.fillStyle='#0E1426';P([[620,900],[820,860],[1080,880],[1080,960],[620,960]]);ctx.fill();rr(860,700,30,170,3);Fo('#D8D4C8',3);circ(875,690,10);ctx.fillStyle='#FFF2B0';ctx.fill();const ba=Math.sin(t*1.4+1);ctx.save();ctx.globalAlpha=0.25;ctx.fillStyle='#FFF2C0';P([[875,690],[875+ba*800,640],[875+ba*800,740]]);ctx.fill();ctx.restore();
 // море
 ctx.fillStyle='#122038';ctx.fillRect(0,940,W,980);
 for(let r=0;r<12;r++)waveRow(950+r*80,10+r*3,shade('#1A2C4C',1+r*0.04),t,1.2+r*0.15,r,r%2===0);
 // волна разбивается о причал
 const wp=((t*0.5)%1);if(wp<0.4){ctx.save();ctx.globalAlpha=1-wp*2.5;for(let k=0;k<14;k++){circ(380+k*30+Math.sin(k)*10,1330-wp*400-Math.sin(k*0.7)*60,10+rnd(k)*12);ctx.fillStyle='rgba(235,245,255,0.85)';ctx.fill();}ctx.restore();}
 cached('p2pier',()=>{
  // сарай-лодочная с жестяной крышей
  rr(20,940,320,360,4);Fo('#6A4A34',5);woodPlanks(26,946,308,348,'#7A5638',30,false,61);P([[0,960],[180,840],[360,960]]);Fo('#8A9098',5);for(let k=0;k<10;k++)S([[20+k*34,960-(k<5?k*24:(9-k)*24)],[20+k*34,962]],3,'rgba(0,0,0,0.25)');
  rr(90,1020,110,110,4);Fo('#E8E0D0',4);rr(100,1030,90,90,2);ctx.fillStyle='#F2C86A';ctx.fill();S([[145,1030],[145,1120]],4,'#E8E0D0');rr(220,1120,90,180,4);Fo('#4A2E20',4);
  // сети, ящики, спасательный круг
  for(let i=0;i<8;i++)for(let j=0;j<5;j++){S([[40+i*14,1160+j*16],[54+i*14,1176+j*16]],1.5,'rgba(220,220,200,0.6)');S([[54+i*14,1160+j*16],[40+i*14,1176+j*16]],1.5,'rgba(220,220,200,0.6)');}
  circ(290,1060,40);Fo('#F2702A',6);circ(290,1060,20);ctx.fillStyle='#6A4A34';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OLB;ctx.stroke();[0,1,2,3].forEach(k=>{const a=k*Math.PI/2+0.4;S([[290+Math.cos(a)*22,1060+Math.sin(a)*22],[290+Math.cos(a)*38,1060+Math.sin(a)*38]],10,'#F2F2F2');});
  // настил причала с перспективой
  P([[-20,1460],[740,1250],[800,1290],[-20,1620]]);Fo('#6A4A30',6);ctx.save();P([[-20,1460],[740,1250],[800,1290],[-20,1620]]);ctx.clip();for(let k=0;k<30;k++){const x=k*30;S([[x,1470-x*0.28],[x+30,1630-x*0.32]],3,'rgba(0,0,0,0.4)');circ(x+6,1480-x*0.28,2.5);ctx.fillStyle='#2A2420';ctx.fill();circ(x+20,1600-x*0.32,2.5);ctx.fill();}ctx.restore();
  [[20,1600,320],[260,1540,280],[500,1460,240],[720,1300,200]].forEach(([x,y,h])=>{rr(x,y,34,h,6);Fo('#4A3020',4);for(let k=0;k<3;k++)S([[x,y+30+k*60],[x+34,y+40+k*60]],2,'rgba(0,0,0,0.3)');});
  // кнехты, шины-кранцы, табличка
  [[180,1500],[460,1420],[680,1330]].forEach(([x,y])=>{rr(x-14,y-40,28,40,6);Fo('#2A2A30',3);ell(x,y-40,22,8);Fo('#3A3A44',3);});
  [[300,1560],[560,1480]].forEach(([x,y])=>{ell(x,y,30,40);Fo('#1A1A1E',6);ell(x,y,12,18);ctx.fillStyle='#122038';ctx.fill();});
  rr(600,1180,16,150,3);Fo('#5A3E2A',3);rr(530,1110,160,80,6);Fo('#E8E0D0',4);ctx.font='900 26px Montserrat';ctx.fillStyle='#C8302A';ctx.textAlign='center';ctx.fillText('ПРИЧАЛ',610,1144);ctx.fillText('ЗАКРЫТ',610,1174);
  // буйки
  [[950,1200,'#E8302A'],[1020,1420,'#F2D040']].forEach(([x,y,c])=>{ell(x,y,24,30);Fo(c,4);S([[x,y-30],[x,y-60]],4,'#2A2A30');});});
 // лодка «Чайка» качается, перевёрнутая лодка, верёвка, фонарь
 const bb=Math.sin(t*2.2)*18,br=Math.sin(t*1.7)*0.09;ctx.save();ctx.translate(800,1440+bb);ctx.rotate(br);
  P([[-240,0],[240,0],[180,120],[-180,120]]);Fo('#F2EEE4',6);S([[-232,22],[232,22]],12,'#C8302A');S([[-200,70],[200,70]],4,'rgba(0,0,0,0.15)');
  rr(150,-60,70,70,8);Fo('#2A2A30',4);rr(186,10,14,90,3);Fo('#3A3A40',3);S([[-120,-10],[60,-60]],10,'#8A6A3A');S([[-40,-10],[120,-50]],10,'#8A6A3A');
  circ(-140,-20,30);Fo('#F2702A',5);circ(-140,-20,14);ctx.fillStyle='#F2EEE4';ctx.fill();ctx.font='900 34px Montserrat';ctx.fillStyle='#2A3A5A';ctx.textAlign='center';ctx.fillText('ЧАЙКА',0,92);ctx.restore();
 S([[690,1310],[720,1380+bb*0.5],[600,1440+bb]],5,'#C8B890');
 ctx.save();ctx.translate(300,1720+Math.sin(t*1.9+1)*14);ctx.rotate(0.2+Math.sin(t*1.5)*0.06);P([[-170,0],[170,0],[130,-70],[-130,-70]]);Fo('#3A6A8A',5);ctx.restore();
 ctx.fillStyle='rgba(18,32,56,0.85)';ctx.fillRect(0,1700+Math.sin(t*1.9+1)*14,W,40);
 const sw=Math.sin(t*2.6)*0.25;rr(80,940,20,560,4);Fo('#2A2A32',3);ctx.save();ctx.translate(90,940);ctx.rotate(sw);S([[0,0],[0,40]],3,'#2A2420');rr(-18,40,36,48,6);Fo('#2A2A30',3);rr(-11,48,22,32,4);ctx.fillStyle='#FFE6A0';ctx.fill();ctx.restore();glow(90,1000,420,0.35);
 splashes(t,1250,1900,30,13);windLines(t,10);debris(t,6,14);rainFx(t,0.5,220);}
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);const i=Math.floor(t/10),lt=t%10;[bg2House,bg2Attic,bg2Forest,bg2Pier][Math.min(3,i)](lt);
 const n=['1 · ДОМИК У МОРЯ','2 · ЧЕРДАК','3 · ЛЕС, ПУТЬ НАВЕРХ','4 · ПРИЧАЛ С ЛОДКОЙ'][Math.min(3,i)];if(location.search.indexOf('lbl=1')>=0){ctx.fillStyle='rgba(10,10,14,0.85)';rr(30,30,560,80,14);ctx.fill();ctx.font='900 44px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(n,56,86);}};
