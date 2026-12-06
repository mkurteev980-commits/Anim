// ===== ОТЕЦ-ТИРАН · СЕРИЯ 5 «МАМА ЖДЁТ» =====
// подключается поверх HTML серии 4 v2 (библиотека героев, фонов, grade(), субтитры)
const DSK='#E6B894',DSH='#7F97B8';
const BABA={top:'#8A2A3A',topT:'cardigan',inner:'#F1E6D6',bot:'#3E3642',botT:'longskirt',tights:'#C9A88A',shoe:'#2A2222',hair:'#D9D4CC',hairS:'bun',skin:'#EBC3A0',iris:'#6A5A4A',glasses:true,wrinkles:true,lid:0.3,brow:'sad',mouth:'sad',pose:'cane',wf:1.0};
// без озвучки: губы двигаются по таймингу реплик
const SPK=[['G',10.5,11.8],['D',12.3,14.6],['B',21.3,24.6],['D',48.2,49.6]];
function lipS(k,t){if(LIPX[k])return LIPX[k][Math.floor(t*30)]||0;for(const [kk,a,b] of SPK)if(kk===k&&t>a&&t<b)return 0.3+0.5*Math.abs(Math.sin(t*16))*Math.abs(Math.sin(t*5.3+1));return 0;}
const DP=(x,y,Hh,u)=>[x+u[0]*Hh/1250,y+(u[1]-1250)*Hh/1250];
function lay(off,w,fn){const i0=Math.floor(off/w)-1,i1=Math.floor((off+W)/w)+1;for(let i=i0;i<=i1;i++)fn(i*w-off,i);}
const ri=(i,k)=>rnd(Math.abs(i)*13+k);
function title5(t){if(t>2.3)return;const k=easeOut(clamp((t-0.1)/0.3,0,1))*clamp((2.3-t)/0.25,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 120px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('ОТЕЦ-ТИРАН',540,330);ctx.fillStyle='#fff';ctx.fillText('ОТЕЦ-ТИРАН',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 5',540,436);ctx.restore();}

// ---------- улица за окном (едет) ----------
function street(t,sp){
 const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#8EA8CC');g.addColorStop(1,'#E8D6BC');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<5;i++){ell(((i*260-t*sp*0.05)%1500+1500)%1500-200,180+i*40,160,40);ctx.fillStyle='rgba(255,255,255,0.55)';ctx.fill();}
 lay(t*sp*0.25,250,(x,i)=>{const h=360+ri(i,1)*380;rr(x+8,1120-h,234,h+30,4);F(['#B8A4C8','#A4B4C8','#C8B49A','#C8A4A0'][Math.abs(i)%4],4);
  for(let r=0;r<Math.floor(h/90);r++)for(let c=0;c<3;c++){rr(x+30+c*70,1150-h+r*90,44,54,3);ctx.fillStyle=ri(i,r*3+c)>0.7?'#F6D58A':'#5A6A8A';ctx.fill();}});
 lay(t*sp*0.6,330,(x,i)=>{const c=['#E8902A','#D8642A','#F2B23A','#B8C24A'][Math.abs(i)%4];rr(x+150,900,26,420,6);F('#6A4A30',4);circ(x+163,880,140);F(c,6);circ(x+90,940,90);F(shade(c,0.88),5);circ(x+240,950,95);F(shade(c,1.06),5);});
 ctx.fillStyle='#9A9AA4';ctx.fillRect(0,1300,W,80);ctx.fillStyle='#4A4E58';ctx.fillRect(0,1380,W,600);
 lay(t*sp*1.3,220,(x)=>{rr(x,1560,120,14,4);ctx.fillStyle='#E8E4DA';ctx.fill();});
 lay(t*sp*0.9,560,(x,i)=>{S([[x+40,1340],[x+40,640]],14,OL);S([[x+40,1340],[x+40,640]],8,'#5A5A66');S([[x+40,650],[x+130,640]],8,'#5A5A66');ell(x+140,650,26,12);ctx.fillStyle='#F2E6A0';ctx.fill();});
 if(sp>0)for(let i=0;i<10;i++){const y=300+rnd(i+40)*1000,x=((rnd(i+41)*W-t*sp*2)%W+W)%W;S([[x,y],[x+180,y]],4,'rgba(255,255,255,0.25)');}}
// ---------- кабина: вид с пассажирского места на водителя ----------
function cab(t,sp,mirror){
 ctx.save();if(mirror){ctx.translate(W,0);ctx.scale(-1,1);}
 ctx.save();P([[0,250],[1080,190],[1080,1130],[0,1170]]);ctx.clip();street(mirror?t:t,sp);ctx.restore();
 ctx.fillStyle='#2C2832';P([[0,0],[1080,0],[1080,190],[0,250]]);ctx.fill();
 for(let x=0;x<W;x+=60){S([[x,0],[x,230-x*0.05]],3,'rgba(255,255,255,0.05)');}
 P([[0,1170],[1080,1130],[1080,1920],[0,1920]]);F('#3A3442',6);
 rr(40,1260,1000,70,30);F('#2C2832',5);rr(780,1270,170,40,18);F('#8A8A94',4);
 for(let i=0;i<12;i++)S([[60+i*80,1420],[60+i*80,1880]],3,'rgba(0,0,0,0.18)');
 P([[870,190],[980,186],[1030,1132],[920,1134]]);F('#2C2832',6);
 ctx.lineWidth=10;ctx.strokeStyle='#1A161E';P([[0,250],[1080,190],[1080,1130],[0,1170]]);ctx.stroke();
 ctx.restore();}
function seatBack(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-110,-470,220,190,60);F('#4A4452',6);rr(-170,-280,340,760,70);F('#4A4452',6);for(let i=0;i<4;i++)S([[-130,-200+i*150],[130,-200+i*150]],4,'rgba(0,0,0,0.25)');S([[-40,-282],[-40,-300]],10,'#8A8A94');S([[40,-282],[40,-300]],10,'#8A8A94');ctx.restore();}
function wheel(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(rot||0);ctx.beginPath();ctx.ellipse(0,0,300,250,0,0,Math.PI*2);ctx.lineWidth=58;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=42;ctx.strokeStyle='#26222A';ctx.stroke();
 S([[-260,40],[0,60],[260,40]],34,OL);S([[-260,40],[0,60],[260,40]],22,'#26222A');circ(0,50,70);F('#26222A',6);circ(0,50,26);F('#8A8A94',4);ctx.restore();}
function dash(y){P([[-50,y+60],[300,y],[800,y-10],[1130,y+40],[1130,H],[-50,H]]);F('#2A2630',8);for(let i=0;i<3;i++){rr(380+i*110,y+70,90,50,10);F('#1A161E',4);for(let j=0;j<4;j++)S([[390+i*110,y+80+j*10],[460+i*110,y+80+j*10]],3,'#4A4452');}
 P([[-50,y+60],[300,y],[800,y-10],[1130,y+40],[1130,y+70],[800,y+20],[300,y+30],[-50,y+90]]);ctx.fillStyle='rgba(255,255,255,0.07)';ctx.fill();}
// водитель
function driver(t,o,X,Y,Hh,sp){
 cab(t,sp===undefined?260:sp);seatBack(X,Y-Hh*0.08,Hh/1000);
 dad(X,Y,Hh,Object.assign({pose:'down',look:[-10,2],lid:0.35,angry:0.9,squint:true,turn:-0.3,arms:{l:{e:[-170,470],w:[-140,600],h:'fist'},r:{e:[160,470],w:[200,610],h:'fist'}}},o),t);
 const [a,b]=DP(X,Y,Hh,[-110,260]),[c,d]=DP(X,Y,Hh,[110,620]);S([[a,b],[c,d]],22*Hh/1000,OL);S([[a,b],[c,d]],14*Hh/1000,'#3A3A42');
 const [wx,wy]=DP(X,Y,Hh,[30,640]);wheel(wx,wy,Hh/1500,Math.sin(t*0.9)*0.06);
 const [hx,hy]=DP(X,Y,Hh,[-150,620]);ctx.save();ctx.translate(hx,hy);ctx.scale(Hh/1250,Hh/1250);fist(0,0,Math.PI*0.5,-1,DSK);ctx.restore();
 const [hx2,hy2]=DP(X,Y,Hh,[210,630]);ctx.save();ctx.translate(hx2,hy2);ctx.scale(Hh/1250,Hh/1250);fist(0,0,Math.PI*0.5,1,DSK);ctx.restore();
 dash(Y-Hh*0.18);}
// пассажирка
function passenger(t,o,z,fy,shake){
 ctx.save();cam(z,540,fy);cab(t,o.sp===undefined?260:o.sp,true);seatBack(540,1660,1.0);
 girl(540,1860,1000,Object.assign({pose:'clasp',look:[-12,0],lid:0.1,mouth:'o',tilt:0,shake:shake||0},o),t);
 S([[430,1120],[660,1500]],26,OL);S([[430,1120],[660,1500]],16,'#3A3A42');rr(640,1480,50,40,8);F('#8A8A94',4);
 ctx.restore();}

// ---------- 1. остановка: садишься ----------
function E1(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/1.7)),560,1250);bgStop(t);car(700,1400,1.0,0,t);
 // открытая задняя дверь
 P([[560,1265],[600,1170],[430,1080],[380,1300]]);F('#1A1A22',6);
 const k=ease(clamp(lt/1.3,0,1));girl(lerp(260,520,k),1880,980,{pose:'down',walk:k<1?t*7:undefined,look:[12,0],lid:0.15,mouth:'o',arms:{l:{e:[-160,420],w:[-90,600],h:'fist'},r:{e:[160,420],w:[90,600],h:'fist'}}},t);
 const [bx,by]=GP(lerp(260,520,k),1880,980,[-90,600]);backpack(bx-10,by+40,0.9,-0.1);
 ctx.restore();vig(0.35);dust(t,6);title5(t);tag(0.5,t,'07:58',540,150,'#F2C14E');}
// ---------- 2. замок двери ----------
function E2(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/1.7)),540,960);
 blurBg('stop',()=>bgStop(0));ctx.fillStyle='rgba(20,18,26,0.35)';ctx.fillRect(0,0,W,H);
 P([[-40,860],[1120,780],[1120,1960],[-40,1960]]);F('#3A3442',8);
 for(let i=0;i<9;i++)S([[0,1000+i*100],[1080,940+i*100]],3,'rgba(0,0,0,0.18)');
 rr(120,1100,620,120,50);F('#2C2832',6);rr(170,1120,240,60,24);F('#8A8A94',5);S([[190,1150],[390,1150]],4,'rgba(255,255,255,0.4)');
 // штырёк замка
 const down=ease(clamp((lt-0.75)/0.12,0,1));
 ctx.save();ctx.beginPath();ctx.rect(650,300,300,520);ctx.clip();rr(730,lerp(360,690,down),140,420,70);F('#D9DDE2',8);S([[760,lerp(400,730,down)],[760,lerp(700,1030,down)]],12,'rgba(255,255,255,0.8)');S([[840,lerp(400,730,down)],[840,lerp(700,1030,down)]],10,'rgba(0,0,0,0.15)');ctx.restore();
 rr(680,800,240,60,20);F('#1A161E',7);rr(700,880,200,30,10);ctx.fillStyle=down>0.9?'#E8302A':'#4A4452';ctx.fill();if(down>0.9)glow(800,895,160,'240,60,50',0.5);
 if(lt>0.75&&lt<1.1)motionArcs(800,560,0,1,1.6,1-(lt-0.75)/0.35);
 // рука в рукаве тянется к ручке
 const hk=ease(clamp((lt-0.9)/0.5,0,1));if(lt>0.9){ctx.save();ctx.translate(lerp(-200,180,hk),1260);ctx.rotate(-0.15);rr(-500,-70,520,140,60);F(SLEEVE,7);ctx.scale(2.2,2.2);palm(0,0,-0.1,1,SKIN);ctx.restore();}
 ctx.restore();vig(0.45);}
// ---------- 3. папа за рулём ----------
function E3(t,lt){ctx.save();cam(lerp(1.15,1.3,ease(lt/1.7)),480,1000);driver(t,{},430,2150,1500);ctx.restore();vig(0.4);dust(t,6);}
// ---------- 4. улица за окном, поворотник ----------
function E4(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/1.7)),540,960);street(t,520);
 ctx.fillStyle='#2C2832';ctx.fillRect(0,0,W,240);ctx.fillRect(0,1380,W,600);P([[0,240],[1080,240],[1080,300],[0,330]]);ctx.fill();
 rr(-20,230,1120,1160,40);ctx.lineWidth=26;ctx.strokeStyle='#1A161E';ctx.stroke();
 // капли на стекле
 for(let i=0;i<16;i++){ell(rnd(i+90)*W,300+rnd(i+91)*1000,6,9);ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fill();}
 // поворотник на панели
 const on=(lt%0.7)<0.35;P([[440,1500],[520,1450],[520,1550]]);ctx.fillStyle=on?'#6AE86A':'#2A4A2A';ctx.fill();P([[640,1500],[560,1450],[560,1550]]);ctx.fillStyle='#2A4A2A';ctx.fill();if(on)glow(480,1500,140,'110,240,110',0.4);
 ctx.font='800 40px Montserrat';ctx.fillStyle='#8A8A94';ctx.textAlign='center';ctx.fillText('ДОМ →  ✕',540,1680);
 ctx.restore();vig(0.4);glint(0,240,W,1140,t);}
// ---------- 5. мамин телефон на панели ----------
function momPhone(x,y,s,a,lit){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);rr(-130,-250,260,500,40);F('#E06A8A',8);rr(-110,-230,220,460,26);ctx.fillStyle=lit?'#9AC8FF':'#141418';ctx.fill();
 if(lit){ctx.font='800 34px Montserrat';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('Мама ❤',0,-160);rr(-90,-120,170,60,16);ctx.fillStyle='#E4E6EC';ctx.fill();rr(-80,-40,170,60,16);ctx.fillStyle='#9AD48A';ctx.fill();}
 ctx.font='60px sans-serif';ctx.fillText('',0,0);circ(80,190,26);F('#F2C83A',4);ctx.font='900 30px Montserrat';ctx.fillStyle='#E8302A';ctx.textAlign='center';ctx.fillText('❤',80,201);ctx.restore();}
function E5(t,lt){ctx.save();cam(lerp(1.0,1.15,ease(lt/1.6)),560,1150);
 ctx.save();P([[0,0],[1080,0],[1080,800],[0,860]]);ctx.clip();street(t,300);ctx.fillStyle='rgba(20,20,30,0.25)';ctx.fillRect(0,0,W,H);ctx.restore();
 P([[-40,860],[1120,780],[1120,1960],[-40,1960]]);F('#2A2630',8);for(let i=0;i<10;i++)S([[0,900+i*110],[1080,840+i*110]],3,'rgba(255,255,255,0.05)');
 glow(560,1150,500,'150,200,255',0.25);momPhone(560,1150,1.25,-0.25,true);
 ctx.restore();vig(0.45);glint(0,0,W,800,t);dust(t,6);}
// ---------- 6. переписка крупно ----------
function E6(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.3,1.55,ease(lt/1.8)),540,700);chat(t,99,true);ctx.restore();vig(0.5);}
// ---------- 7. лицо героини: «Где мама?» ----------
function E7(t,lt){passenger(t,{look:[-14,0],lid:0.05,mouth:lipS('G',t)>0.1?'o':'smile'},lerp(2.7,3.0,ease(lt/1.8)),1000);vig(0.45);}
// ---------- 8. папа крупно: «Это ты мне скажи» ----------
function E8(t,lt){ctx.save();cam(lerp(2.2,2.5,ease(lt/2.8)),470,840);driver(t,{look:[-14,2],turn:-0.5,lid:0.3,angry:1,mouthOpen:lipS('D',t)},430,2150,1500);ctx.restore();vig(0.55);pulse2(t,0.25);}
// ---------- 9. пальцы сжимают руль ----------
function E9(t,lt){ctx.save();const sq=ease(clamp((lt-0.6)/0.4,0,1));cam(lerp(1.0,1.12,ease(lt/2.6)),540,1000);
 ctx.save();P([[0,0],[1080,0],[1080,700],[0,760]]);ctx.clip();street(t,260);ctx.restore();ctx.fillStyle='#5A5262';ctx.fillRect(0,740,W,H);rr(300,1200,480,260,40);F('#3A3442',6);circ(440,1330,80);F('#E8E4DA',5);circ(640,1330,80);F('#E8E4DA',5);S([[440,1330],[410,1280]],6,'#E8302A');S([[640,1330],[600,1290]],6,'#E8302A');
 ctx.save();ctx.translate(540,1250);ctx.beginPath();ctx.ellipse(0,0,520,420,0,Math.PI*1.02,Math.PI*1.98);ctx.lineWidth=110;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=88;ctx.strokeStyle='#2E2A34';ctx.stroke();ctx.beginPath();ctx.ellipse(0,-18,520,420,0,Math.PI*1.1,Math.PI*1.9);ctx.lineWidth=10;ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.stroke();
 for(let i=0;i<14;i++){const a=Math.PI*1.08+i*0.06;S([[Math.cos(a)*480,Math.sin(a)*380],[Math.cos(a)*560,Math.sin(a)*460]],3,'rgba(255,255,255,0.08)');}ctx.restore();
 [[-1,250,900],[1,830,900]].forEach(([s,x,y])=>{ctx.save();ctx.translate(x,y+sq*10);ctx.rotate(s*0.2);rr(s<0?-420:60,60,360,170,70);F(DSH,8);
  // кулак на ободе
  rr(-130,-70,260,190,80);F(DSK,8);for(let j=0;j<4;j++){rr(-110+j*58,-90-sq*10,52,70,24);F(DSK,6);}
  for(let j=0;j<4;j++){const kx=-84+j*58;ell(kx,-60-sq*10,10,6);ctx.fillStyle=sq>0.5?'#F4E4D8':'rgba(0,0,0,0.15)';ctx.fill();}
  S([[-60,40],[60,40]],4,'rgba(0,0,0,0.25)');if(sq>0.5)S([[-90,-20],[-40,10]],4,'rgba(150,60,60,0.5)');ctx.restore();});
 if(sq>0)for(let i=0;i<2;i++)motionArcs(i?900:180,760,0,-1,1,0.6*sq*(1-clamp((lt-1.2)/0.8,0,1)));
 ctx.restore();vig(0.5);pulse2(t,0.3);}
// ---------- дом бабушки ----------
function bgDacha(){cached('dacha',()=>{
 const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#9FB4D2');g.addColorStop(1,'#E9D2B0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<6;i++){ell(rnd(i+5)*W,150+rnd(i+6)*200,170,40);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
 [[60,700,'#E8902A'],[1000,640,'#D8642A'],[180,560,'#F2B23A']].forEach(([x,y,c])=>{rr(x-16,y,32,700,6);F('#6A4A30',4);circ(x,y,170);F(c,6);circ(x-100,y+60,100);F(shade(c,0.88),5);circ(x+110,y+70,110);F(shade(c,1.06),5);});
 // берёза
 rr(930,300,40,1000,10);F('#F2EEE4',5);for(let i=0;i<10;i++)rr(932+rnd(i)*10,340+i*92,22,10,3),ctx.fillStyle='#2A2222',ctx.fill();
 // дом из брёвен
 P([[200,640],[540,330],[880,640]]);F('#4F8A5A',8);for(let i=0;i<8;i++)S([[260+i*80,640-(i<4?i*60:(7-i)*60)-40],[260+i*80,640]],4,'rgba(0,0,0,0.2)');
 rr(240,620,600,700,6);F('#9A6A42',7);for(let y=650;y<1320;y+=44){S([[240,y],[840,y]],4,'#6A4428');ell(244,y-20,14,20);ctx.fillStyle='#C08A58';ctx.fill();ell(836,y-20,14,20);ctx.fill();}
 rr(640,260,70,180,4);F('#A8503A',6);
 // окна с резными наличниками
 [[300,760],[700,760]].forEach(([x,y])=>{rr(x-20,y-50,180,30,6);F('#F4F2EE',5);P([[x-20,y-50],[x+70,y-110],[x+160,y-50]]);F('#5AA0E8',5);rr(x,y-20,140,200,6);F('#F4F2EE',6);rr(x+14,y-6,112,172,4);ctx.fillStyle='#3A4A6A';ctx.fill();S([[x+70,y-6],[x+70,y+166]],8,'#F4F2EE');S([[x+14,y+70],[x+126,y+70]],8,'#F4F2EE');
  P([[x+14,y-6],[x+50,y-6],[x+30,y+166],[x+14,y+166]]);ctx.fillStyle='#F2B2C0';ctx.fill();rr(x-20,y+180,180,26,6);F('#F4F2EE',5);circ(x+40,y+170,18);F('#E8302A',4);circ(x+100,y+170,16);F('#F2C83A',4);});
 // крыльцо и дверь
 rr(470,900,150,420,8);F('#3E7A5A',7);rr(488,920,114,170,6);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();rr(488,1110,114,190,6);ctx.stroke();circ(592,1110,10);F('#C9A24A',3);
 P([[440,890],[650,890],[630,860],[460,860]]);F('#5AA0E8',5);
 rr(430,1320,230,40,6);F('#8A5A3A',5);rr(410,1360,270,40,6);F('#7A4A2A',5);
 // забор и калитка
 ctx.fillStyle='#7A8A5A';ctx.fillRect(0,1400,W,520);
 for(let x=-10;x<W;x+=52){if(x>440&&x<640)continue;P([[x,1500],[x+20,1460],[x+40,1500],[x+40,1720],[x,1720]]);F('#C8A06A',4);}
 S([[0,1560],[440,1560]],12,'#8A6A42');S([[640,1560],[W,1560]],12,'#8A6A42');S([[0,1680],[440,1680]],12,'#8A6A42');S([[640,1680],[W,1680]],12,'#8A6A42');
 P([[540,1400],[500,1920],[580,1920]]);ctx.fillStyle='#B8A48A';ctx.fill();
 for(let i=0;i<16;i++){circ(rnd(i+20)*400+20,1380+rnd(i+21)*60,14);F(['#B05AC8','#F2F2F2','#E85A8A'][i%3],3);}
 for(let i=0;i<16;i++){circ(660+rnd(i+30)*400,1380+rnd(i+31)*60,14);F(['#B05AC8','#F2F2F2','#E85A8A'][i%3],3);}
 // скамейка
 rr(720,1330,200,22,6);F('#8A5A3A',4);rr(730,1350,14,50,3);F('#6A4428',3);rr(896,1350,14,50,3);F('#6A4428',3);});}
function smoke(t){for(let i=0;i<6;i++){const ph=(t*0.3+i/6)%1;circ(675+Math.sin(ph*6+i)*30,250-ph*300,30+ph*60);ctx.fillStyle=`rgba(240,240,245,${0.5*(1-ph)})`;ctx.fill();}}
function leaves(t){for(let i=0;i<14;i++){const y=((rnd(i+3)*H+t*(60+rnd(i)*50))%(H+60))-30,x=(rnd(i+4)*W+Math.sin(t*1.5+i)*50)%W;ctx.save();ctx.translate(x,y);ctx.rotate(t*2+i);ell(0,0,12,6);ctx.fillStyle=['#E8902A','#D8642A','#F2B23A'][i%3];ctx.fill();ctx.restore();}}
// ---------- 10. машина у дома бабушки ----------
function E10(t,lt){ctx.save();cam(lerp(1.0,1.06,ease(lt/1.6)),540,1200);bgDacha();smoke(t);
 const cx=lerp(1500,700,easeOut(clamp(lt/0.9,0,1)));car(cx,1720,1.15,0,t);if(lt<1.0)motionArcs(cx+380,1650,1,0,1.3,0.8*(1-lt));
 ctx.restore();leaves(t);vig(0.3);tag(17.5,t,'08:31',540,150,'#F2C14E');}
// ---------- 11. дверь, папа стучит ----------
function E11(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/1.8)),540,960);
 ctx.fillStyle='#9A6A42';ctx.fillRect(0,0,W,H);for(let y=20;y<H;y+=90){S([[0,y],[W,y]],6,'#6A4428');}
 rr(260,200,560,1600,10);F('#F4F2EE',8);rr(300,240,480,1600,8);F('#3E7A5A',8);for(let x=330;x<780;x+=75)S([[x,250],[x,1830]],4,'rgba(0,0,0,0.2)');
 rr(340,300,400,560,8);ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.stroke();rr(340,920,400,800,8);ctx.stroke();
 ctx.save();ctx.translate(540,150);ctx.beginPath();ctx.arc(0,0,70,Math.PI*0.1,Math.PI*0.9);ctx.lineWidth=34;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=22;ctx.strokeStyle='#9A9AA4';ctx.stroke();ctx.restore();
 rr(700,960,60,120,20);F('#C9A24A',5);
 // кулак папы
 const kn=[0.6,1.0];let d=0;kn.forEach(k=>{const x=lt-k;if(x>0&&x<0.3)d=Math.max(d,1-x/0.3);});
 ctx.save();ctx.translate(840+d*-60,900+d*20);ctx.rotate(-0.4);rr(0,-70,600,150,60);F(DSH,8);ctx.scale(3,3);fist(0,0,Math.PI,1,DSK);ctx.restore();
 if(d>0.5)motionArcs(620,880,-1,0,1.2,d);
 ctx.restore();vig(0.4);dust(t,6);}
// ---------- 12. бабушка в дверях ----------
function E12(t,lt){ctx.save();cam(lerp(1.15,1.25,ease(lt/2)),560,1080);bgDacha();smoke(t);
 rr(470,900,150,420,0);ctx.fillStyle='#2A2028';ctx.fill();
 ctx.save();ctx.beginPath();ctx.rect(470,880,150,440);ctx.clip();glow(545,1000,200,'255,210,140',0.4);ctx.restore();
 hero(545,1330,420,Object.assign({},BABA,{look:[-10,2],mouthOpen:lipS('B',t)}),t);
 P([[470,900],[470,1320],[380,1350],[380,880]]);F('#3E7A5A',6);
 dad(260,1980,1150,{pose:'down',look:[12,-4],lid:0.3,angry:0.6,turn:0.4},t);
 ctx.restore();leaves(t);vig(0.35);}
// ---------- 13. бабушка крупно ----------
function E13(t,lt){ctx.save();cam(lerp(2.6,2.85,ease(lt/2)),540,960);
 ctx.fillStyle='#2A2028';ctx.fillRect(0,0,W,H);glow(540,800,700,'255,200,130',0.35);
 rr(120,0,40,H,0);F('#F4F2EE',5);rr(920,0,40,H,0);F('#F4F2EE',5);
 // обои прихожей бабушки
 ctx.save();ctx.beginPath();ctx.rect(160,0,760,H);ctx.clip();ctx.fillStyle='#C9A88A';ctx.fillRect(160,0,760,H);for(let y=0;y<H;y+=60)for(let x=160+(y/60%2)*30;x<920;x+=60){circ(x,y,6);ctx.fillStyle='rgba(120,60,40,0.3)';ctx.fill();}
 rr(700,520,150,190,6);F('#7A4E34',4);rr(712,532,126,166,3);ctx.fillStyle='#8AA4C8';ctx.fill();circ(775,600,30);F(SKIN,3);ctx.restore();
 hero(540,1950,1000,Object.assign({},BABA,{look:[-12,4],brow:'sad',mouthOpen:lipS('B',t),tilt:Math.sin(t*1.2)*0.03}),t);
 ctx.restore();vig(0.45);dust(t,8);}
// ---------- 14. папа бледнеет ----------
function E14(t,lt){ctx.save();cam(lerp(2.6,3.0,ease(lt/3)),540,1000);
 blurBg('dacha',()=>bgDacha());ctx.fillStyle='rgba(30,30,50,0.35)';ctx.fillRect(0,0,W,H);
 dad(540,1900,1000,{pose:'down',look:[0,4],lid:0.05,angry:0.1,turn:0,mouthOpen:0.25},t);
 ctx.restore();
 const k=ease(clamp(lt/1.2,0,1));ctx.save();ctx.globalCompositeOperation='color';ctx.fillStyle=`rgba(200,205,215,${0.55*k})`;ctx.fillRect(0,0,W,H);ctx.restore();
 sweat(760,560,t,1.6);sweat(330,640,t+0.4,1.2);vig(0.6);pulse2(t,0.35);}
// ---------- 15. лицо за стеклом машины ----------
function E15(t,lt){passenger(t,{look:[14,-4],lid:0.0,mouth:'o',sp:0},lerp(2.6,2.9,ease(lt/2)),1000,0.4);
 ctx.save();ctx.globalAlpha=0.18;ctx.fillStyle='#BFD6F2';ctx.fillRect(0,0,W,H);ctx.restore();
 for(let i=0;i<3;i++){P([[100+i*300,0],[260+i*300,0],[-40+i*300,H],[-200+i*300,H]]);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fill();}
 rr(10,10,W-20,H-20,40);ctx.lineWidth=30;ctx.strokeStyle='#1A161E';ctx.stroke();vig(0.5);}
// ---------- 16. общий план: папа и бабушка у калитки ----------
function E16(t,lt){ctx.save();cam(lerp(1.0,1.05,ease(lt/2.4)),540,1150);bgDacha();smoke(t);
 hero(500,1560,520,Object.assign({},BABA,{look:[10,0],mouthOpen:0}),t);
 dad(640,1590,600,{pose:'hips',look:[-10,4],lid:0.2,angry:0.2,turn:-0.3},t);
 car(760,1760,1.15,0,t);
 ctx.restore();leaves(t);vig(0.35);}
// ---------- 17. папа идёт к машине, ХЛОП ----------
function E17(t,lt){ctx.save();const k=ease(clamp(lt/1.6,0,1));cam(lerp(1.0,1.25,k),540,1100);bgDacha();smoke(t);
 dad(540,lerp(1500,2200,k),lerp(600,1500,k),{pose:'down',walk:t*6,look:[0,6],lid:0.25,angry:1,squint:true},t);
 ctx.restore();leaves(t);vig(0.4);if(lt>1.6){ctx.fillStyle=`rgba(0,0,0,${clamp((lt-1.6)*5,0,1)})`;ctx.fillRect(0,0,W,H);}}
// ---------- 18. ты, испуг ----------
function E18(t,lt){passenger(t,{look:[-16,0],lid:0,mouth:'o',sp:0},lerp(2.8,3.3,ease(lt/2)),1000,1);sweat(720,800,t,1.4);vig(0.55);pulse2(t,0.3);}
// ---------- 19. карман вибрирует ----------
function E19(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.4)),540,1100);
 ctx.fillStyle=SLEEVE;ctx.fillRect(0,0,W,H);for(let i=0;i<10;i++)S([[0,200+i*180],[W,240+i*180]],4,'rgba(0,0,0,0.12)');
 const v=(lt>0.8&&(lt%0.9)<0.5)?Math.sin(t*80)*8:0;
 glow(540+v,1000,560,'150,200,255',0.55);
 ctx.save();ctx.translate(540+v,1000);ctx.rotate(-0.08);rr(-150,-260,300,560,40);F('#141418',8);rr(-128,-238,256,516,26);const sg=ctx.createLinearGradient(0,-238,0,280);sg.addColorStop(0,'#9AC8FF');sg.addColorStop(1,'#4A6AC8');ctx.fillStyle=sg;ctx.fill();
 ctx.font='800 64px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('08:34',0,-130);rr(-110,-80,220,70,18);ctx.fillStyle='rgba(255,255,255,0.9)';ctx.fill();ctx.font='800 24px Montserrat';ctx.fillStyle='#141414';ctx.fillText('1 сообщение',0,-36);ctx.restore();
 P([[100,1020],[980,1000],[1020,1500],[60,1520]]);F('#8E70C2',8);S([[100,1040],[980,1020]],6,'#6A50A2');for(let x=130;x<960;x+=40)S([[x,1046],[x+20,1046]],3,'#F4F2EE');
 if(v!==0)[[-1],[1]].forEach(([s])=>{for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(540,1050,300+i*40,s>0?-0.4:Math.PI-0.4,s>0?0.4:Math.PI+0.4);ctx.lineWidth=8-i*2;ctx.strokeStyle='rgba(180,215,255,0.8)';ctx.stroke();}});
 // рука тянется
 const hk=ease(clamp((lt-1.3)/0.8,0,1));if(lt>1.3){ctx.save();ctx.translate(lerp(1300,760,hk),lerp(1900,1400,hk));ctx.rotate(-0.7);rr(-60,0,140,600,60);F(SLEEVE,8);ctx.scale(2.6,2.6);palm(0,0,Math.PI,1,SKIN);ctx.restore();}
 ctx.restore();vig(0.5);}
// ---------- 20. экран блокировки ----------
function E20(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.08,ease(lt/2.2)),540,960);
 rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);const sg=ctx.createLinearGradient(0,330,0,1490);sg.addColorStop(0,'#3A2E6A');sg.addColorStop(1,'#1A1A3A');ctx.fillStyle=sg;ctx.fill();
 ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='800 130px Montserrat, Inter, sans-serif';ctx.fillText('08:34',540,560);ctx.font='600 34px Montserrat';ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fillText('среда, 10 октября',540,620);
 const k=backOut(clamp((lt-0.1)/0.45,0,1));ctx.save();ctx.translate(540,lerp(560,800,k));ctx.globalAlpha=clamp(k,0,1);
 rr(-250,-90,500,180,34);ctx.fillStyle='rgba(250,248,255,0.96)';ctx.fill();circ(-180,0,46);F('#8A8A94',4);ctx.font='900 44px Montserrat';ctx.fillStyle='#fff';ctx.fillText('?',-180,15);
 ctx.textAlign='left';ctx.font='800 32px Montserrat';ctx.fillStyle='#141414';ctx.fillText('Неизвестный номер',-120,-16);ctx.font='600 28px Montserrat';ctx.fillStyle='#5A5A66';ctx.fillText('Новое сообщение',-120,28);
 circ(225,-68,24);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='800 28px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('1',225,-58);ctx.restore();
 glint(274,330,532,1160,t);[[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F(SKIN,6);});rr(800,1100,80,200,36);F(SKIN,6);
 ctx.restore();glow(540,800,700,'120,140,255',0.12);vig(0.5);}
// ---------- 21. сообщение «Не говори ему» ----------
function chat2(lt){rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);ctx.fillStyle='#F4F2F6';ctx.fill();
 rr(274,330,532,150,46);ctx.fillStyle='#5A5A66';ctx.fill();ctx.fillRect(274,420,532,60);circ(360,410,40);F('#8A8A94',4);ctx.font='900 40px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('?',360,424);
 ctx.textAlign='left';ctx.font='800 30px Montserrat, Inter, sans-serif';ctx.fillText('+7 9•• •••-••-17',412,404);ctx.font='600 24px Montserrat';ctx.fillStyle='rgba(255,255,255,0.75)';ctx.fillText('печатает…',412,440);
 const msgs=[['Не говори ему.',0.2],['Я рядом.',1.4],['Мама.',2.6]];
 msgs.forEach(([m,a],i)=>{const y=560+i*130;if(lt<a)return;if(lt<a+0.5){rr(300,y,140,80,30);ctx.fillStyle='#E4E6EC';ctx.fill();for(let j=0;j<3;j++){circ(340+j*30,y+40,9);ctx.fillStyle=`rgba(90,90,102,${0.4+0.6*Math.abs(Math.sin(lt*8+j))})`;ctx.fill();}return;}
  const k=backOut(clamp((lt-a-0.5)/0.3,0,1));ctx.save();ctx.translate(300,y);ctx.scale(clamp(k,0.01,1.2),clamp(k,0.01,1.2));ctx.font='700 42px Montserrat, Inter, sans-serif';const w=ctx.measureText(m).width+60;rr(0,0,w,90,30);ctx.fillStyle=i===2?'#F6D2DC':'#E4E6EC';ctx.fill();ctx.fillStyle=i===2?'#C8304A':'#141414';ctx.fillText(m,30,60);ctx.restore();});
 ctx.font='700 26px Montserrat';ctx.fillStyle='#6A6A72';ctx.textAlign='right';if(lt>3.1)ctx.fillText('08:34',770,980);}
function E21(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();
 const z=lt<2.2?lerp(1.0,1.1,ease(lt/2.2)):lerp(1.1,1.7,ease(clamp((lt-2.2)/0.6,0,1)));cam(z,540,lt<2.2?900:760);
 chat2(lt);glint(274,330,532,1160,t);[[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F(SKIN,6);});rr(800,1100,80,200,36);F(SKIN,6);
 ctx.restore();vig(0.5);if(lt>2.8)pulse2(t,0.3);}
// ---------- 22. глаза в зеркале ----------
function E22(t,lt){ctx.save();cam(lerp(1.0,1.15,ease(lt/3)),540,860);
 ctx.save();ctx.globalAlpha=0.9;blurBg('dacha',()=>bgDacha());ctx.restore();ctx.fillStyle='rgba(20,18,30,0.55)';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#2C2832';ctx.fillRect(0,0,W,300);S([[540,300],[540,640]],40,OL);S([[540,300],[540,640]],26,'#2A2630');
 rr(90,640,900,420,70);F('#1A161E',10);
 ctx.save();rr(120,670,840,360,52);ctx.clip();ctx.fillStyle='#3A3442';ctx.fillRect(0,0,W,H);
 const eyesOpen=lt>0.5;dad(540,3217,2600,{pose:'down',look:eyesOpen?[0,2]:[-8,8],lid:eyesOpen?0.28:0.6,angry:1,squint:true,turn:0},t);
 ctx.fillStyle='rgba(180,200,230,0.12)';ctx.fillRect(0,0,W,H);P([[120,670],[380,670],[200,1030],[120,1030]]);ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fill();ctx.restore();
 ctx.restore();vig(0.6);pulse2(t,0.45);}
// ---------- 23. «Дай телефон» ----------
function E23(t,lt){ctx.save();const k=ease(clamp(lt/1.4,0,1));cam(lerp(1.05,1.3,k),540,1000);
 ctx.save();P([[0,0],[1080,0],[1080,900],[0,900]]);ctx.clip();blurBg('dacha',()=>bgDacha());ctx.restore();
 ctx.fillStyle='#2C2832';ctx.fillRect(0,0,W,200);ctx.fillRect(0,880,W,H);rr(-20,190,1120,720,40);ctx.lineWidth=24;ctx.strokeStyle='#1A161E';ctx.stroke();
 dad(540,2150,1500,{pose:'reach',reach:k,look:[0,6],lid:0.2,angry:1,squint:true,mouthOpen:lipS('D',t)},t);
 seatBack(540,2150,1.25);
 // ладонь к камере
 if(lt>0.8){const p=ease(clamp((lt-0.8)/1.2,0,1));ctx.save();ctx.translate(lerp(380,520,p),lerp(1250,1250,p));ctx.scale(lerp(2.2,4.2,p),lerp(2.2,4.2,p));palm(0,0,0.3,-1,DSK);ctx.restore();}
 ctx.restore();vig(0.6);pulse2(t,0.55);}
// ---------- финал ----------
function E24(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 6 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ОТЕЦ-ТИРАН · СЕРИЯ 5',540,1220);ctx.restore();}

const S5=[[0,E1],[1.7,E2],[3.4,E3],[5.1,E4],[6.8,E5],[8.4,E6],[10.2,E7],[12.0,E8],[14.8,E9],[17.4,E10],[19.0,E11],[20.8,E12],[22.8,E13],[24.8,E14],[27.8,E15],[29.8,E16],[32.2,E17],[34.0,E18],[36.0,E19],[38.4,E20],[40.6,E21],[44.8,E22],[47.9,E23],[50.0,E24]];
const S5Y=[1640,1640,1560,1640,1640,1700,1560,1600,1640,1640,1640,1700,1600,1560,1560,1700,1640,1560,1640,1700,1700,1700,1640,1600];
render=function(t){CT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 let i=0;for(let k=0;k<S5.length;k++)if(t>=S5[k][0])i=k;const lt=t-S5[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=punchK(lt);ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}S5[i][1](t,lt);ctx.restore();
 grade();sfxWords(t);if(lt<0.07&&i>0){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=S5Y[i];drawSubs(t);};
