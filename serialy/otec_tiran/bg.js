// ---------- ФОНЫ (плотные) ----------
let BGC={};function cached(key,fn){if(!BGC[key]){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const pc=ctx;ctx=cv.getContext('2d');fn();ctx=pc;BGC[key]=cv;}ctx.drawImage(BGC[key],0,0);}
function frameBox(x,y,w,h,inner){rr(x,y,w,h,6);ctx.fillStyle='#7A4E34';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();rr(x+12,y+12,w-24,h-24,3);ctx.fillStyle=inner||'#F4EBDD';ctx.fill();ctx.lineWidth=3;ctx.stroke();}
function face(x,y,r,col){circ(x,y,r);ctx.fillStyle='#F1CDAE';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();ctx.beginPath();ctx.arc(x,y-r*0.2,r,Math.PI,0);ctx.fillStyle=col;ctx.fill();ctx.stroke();circ(x-r*0.3,y+r*0.1,2.5);ctx.fillStyle=OL;ctx.fill();circ(x+r*0.3,y+r*0.1,2.5);ctx.fill();S([[x-r*0.3,y+r*0.45],[x,y+r*0.6,x+r*0.3,y+r*0.45]],2.5);}
function coat(x,y,col,len){P([[x-14,y],[x+14,y],[x+64,y+60],[x+70,y+len],[x-70,y+len],[x-64,y+60]]);F(col,4);S([[x,y+20],[x,y+len]],3);S([[x-56,y+80],[x-60,y+len-20]],3,'rgba(0,0,0,0.2)');circ(x,y-6,8);ctx.fillStyle='#C9A24A';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();}
function shoe(x,y,col,s=1){P([[x,y],[x+60*s,y],[x+76*s,y+14,x+70*s,y+26],[x,y+26]]);F(col,3.5);P([[x,y+20],[x+72*s,y+20],[x+70*s,y+30],[x,y+30]]);F('#EEE',3);}
function plant(x,y,s=1){rr(x-34*s,y-60*s,68*s,64*s,8);F('#C96A4A',4);[[-30,-110,-0.7],[0,-140,0],[30,-115,0.6],[-14,-170,-0.2],[18,-160,0.3]].forEach(([dx,dy,a])=>{ctx.save();ctx.translate(x+dx*s,y+dy*s);ctx.rotate(a);ell(0,0,18*s,44*s);F('#4E9A5A',3.5);S([[0,-40*s],[0,40*s]],2,'#2E6A3A');ctx.restore();});}
function books(x,y,n,seed){let xx=x;for(let i=0;i<n;i++){const w=18+rnd(seed+i)*14,h=70+rnd(seed+i*3)*40;rr(xx,y-h,w,h,2);F(['#E06A5A','#5A8AD0','#F2C14E','#6FB8A8','#B48AD9','#E8A0B4'][Math.floor(rnd(seed+i*7)*6)],3);xx+=w+3;}}
function bgHall(t){cached('hall',()=>{
 // стены — обои с ромбиками
 let g=ctx.createLinearGradient(0,0,0,1400);g.addColorStop(0,'#D8AE88');g.addColorStop(1,'#C99C78');ctx.fillStyle=g;ctx.fillRect(0,0,W,1400);
 for(let y=150;y<1250;y+=90)for(let x=(y/90%2)*45;x<W;x+=90){P([[x,y-9],[x+7,y],[x,y+9],[x-7,y]]);ctx.fillStyle='rgba(190,120,80,0.35)';ctx.fill();}
 // карниз и потолочный свет
 ctx.fillStyle='#EADCC8';ctx.fillRect(0,0,W,120);ctx.fillStyle='#BFA58A';ctx.fillRect(0,118,W,14);
 // панели снизу
 ctx.fillStyle='#A8714E';ctx.fillRect(0,1150,W,250);ctx.strokeStyle='rgba(60,30,20,0.35)';ctx.lineWidth=4;for(let x=0;x<W;x+=120){rr(x+14,1172,92,200,6);ctx.stroke();}ctx.fillStyle='#8A5A3C';ctx.fillRect(0,1140,W,16);
 // пол
 g=ctx.createLinearGradient(0,1400,0,H);g.addColorStop(0,'#A0683F');g.addColorStop(1,'#7E4F30');ctx.fillStyle=g;ctx.fillRect(0,1400,W,H-1400);
 ctx.strokeStyle='rgba(60,30,15,0.35)';ctx.lineWidth=3;for(let y=1440;y<H;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();for(let x=((y/64)%2)*120;x<W;x+=240){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+64);ctx.stroke();}}
 ctx.fillStyle='#6A3E28';ctx.fillRect(0,1394,W,14);
 // ковёр
 rr(110,1660,860,250,30);ctx.fillStyle='#B8473E';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();rr(140,1686,800,200,20);ctx.lineWidth=6;ctx.strokeStyle='#F2D6A8';ctx.stroke();
 for(let x=190;x<920;x+=70){P([[x,1760],[x+18,1786],[x,1812],[x-18,1786]]);ctx.fillStyle='#F2C14E';ctx.fill();}
 // дверь в твою комнату
 rr(-30,470,250,930,8);ctx.fillStyle='#EFE6D8';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();rr(6,510,180,880,4);ctx.fillStyle='#F7F1E6';ctx.fill();ctx.stroke();
 rr(26,540,140,330,4);ctx.lineWidth=3;ctx.stroke();rr(26,900,140,450,4);ctx.stroke();circ(160,960,11);ctx.fillStyle='#C9A24A';ctx.fill();ctx.stroke();
 rr(36,600,120,90,10);ctx.fillStyle='#F28FA8';ctx.fill();ctx.lineWidth=3;ctx.stroke();ctx.font='900 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('НЕ',96,640);ctx.fillText('ВХОДИТЬ',96,672);
 circ(70,760,20);ctx.fillStyle='#FACC15';ctx.fill();ctx.stroke();circ(130,790,16);ctx.fillStyle='#6FB8A8';ctx.fill();ctx.stroke();
 // выключатель и розетка
 rr(250,880,44,70,6);F('#F7F1E6',3);rr(262,895,20,40,3);F('#E9E1D2',2.5);rr(250,1080,44,44,6);F('#F7F1E6',3);
 // фото семьи
 frameBox(300,250,150,180,'#BFD8E8');face(350,350,24,'#2E2622');face(400,355,20,'#6A4329');ctx.fillStyle='#7F97B8';ctx.fillRect(326,378,48,40);ctx.fillStyle='#A98BD9';ctx.fillRect(382,382,38,36);
 frameBox(470,300,120,120,'#F2D6A8');face(530,352,22,'#3B2A24');
 frameBox(330,450,110,90,'#CDE6C8');plant(385,532,0.35);
 frameBox(460,440,150,110,'#F7F1E6');ctx.font='900 18px Montserrat, Inter, sans-serif';ctx.fillStyle='#B8473E';ctx.fillText('ГРАМОТА',535,490);S([[490,510],[580,510]],3,'#C9A24A');
 // часы
 circ(800,300,100);ctx.fillStyle='#F7F1E6';ctx.fill();ctx.lineWidth=9;ctx.strokeStyle='#5A3A26';ctx.stroke();
 ctx.lineWidth=5;ctx.strokeStyle=OL;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ctx.beginPath();ctx.moveTo(800+Math.sin(a)*74,300-Math.cos(a)*74);ctx.lineTo(800+Math.sin(a)*86,300-Math.cos(a)*86);ctx.stroke();}
 ctx.font='800 28px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.textAlign='center';ctx.fillText('XII',800,250);
 // зеркало
 ell(930,640,100,150);ctx.fillStyle='#C9A24A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();ell(930,640,82,132);ctx.fillStyle='#BCD7E0';ctx.fill();ctx.lineWidth=3;ctx.stroke();S([[880,560],[940,500]],7,'rgba(255,255,255,0.6)');S([[890,610],[960,540]],4,'rgba(255,255,255,0.5)');
 // вешалка с одеждой справа
 ctx.fillStyle='#6A3E28';ctx.fillRect(700,820,380,26);ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.strokeRect(700,820,380,26);
 coat(760,850,'#2E3A4A',420);coat(890,850,'#C9473E',360);coat(1030,850,'#6E8A5A',300);
 ell(890,800,56,20);F('#3A3A44',3.5);rr(858,770,64,36,12);F('#3A3A44',3.5);
 rr(1030,1060,18,330,8);F('#5A8AD0',3);
 // обувная полка
 rr(-10,1440,250,120,6);ctx.fillStyle='#8A5A3C';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();ctx.fillStyle='#6A3E28';ctx.fillRect(-10,1495,250,10);
 shoe(10,1460,'#2A2A2A');shoe(90,1462,'#2A2A2A');shoe(160,1466,'#A98BD9',0.8);shoe(20,1515,'#C9473E',0.9);shoe(110,1515,'#5A8AD0',0.9);
 plant(290,1400,0.9);
 // комод с лампой, ключами, вазой
 rr(520,1150,330,250,8);ctx.fillStyle='#7A4E34';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();[0,1].forEach(i=>{rr(540,1176+i*104,290,84,6);ctx.stroke();circ(685,1218+i*104,9);ctx.fillStyle='#C9A24A';ctx.fill();ctx.stroke();});
 ctx.fillStyle=OL;ctx.fillRect(560,1010,12,140);P([[510,1010],[622,1010],[600,930],[532,930]]);F('#F2D48A',4);
 ell(660,1140,40,12);F('#5A8AD0',3);S([[650,1130],[662,1122],[674,1132]],3,'#C9A24A');
 rr(740,1060,50,90,14);F('#F28FA8',3.5);[[752,1040,'#FACC15'],[770,1028,'#F2F2F2'],[786,1042,'#E06A5A']].forEach(([x,y,c])=>{S([[765,1062],[x,y+8]],3,'#3E7A34');circ(x,y,13);F(c,3);});
});
 // живой свет: лампа + часы
 const lg=ctx.createRadialGradient(566,980,10,566,980,560);lg.addColorStop(0,'rgba(255,214,140,0.38)');lg.addColorStop(1,'rgba(255,214,140,0)');ctx.fillStyle=lg;ctx.fillRect(0,400,1140,1200);
 const mA=Math.PI*2*(0+t*0.004),hA=Math.PI*2*(21/12);S([[800,300],[800+Math.sin(hA)*48,300-Math.cos(hA)*48]],9);S([[800,300],[800+Math.sin(mA)*70,300-Math.cos(mA)*70]],6);S([[800,300],[800+Math.sin(t*6.28)*76,300-Math.cos(t*6.28)*76]],2.5,'#C62828');circ(800,300,9);ctx.fillStyle=OL;ctx.fill();
 const vg=ctx.createLinearGradient(0,0,0,H);vg.addColorStop(0,'rgba(40,20,30,0.18)');vg.addColorStop(1,'rgba(40,20,30,0.08)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);}
function bgRoom(t,pulse){cached('room',()=>{
 let g=ctx.createLinearGradient(0,0,0,1380);g.addColorStop(0,'#5E6496');g.addColorStop(1,'#4C5182');ctx.fillStyle=g;ctx.fillRect(0,0,W,1380);
 for(let y=120;y<1300;y+=110)for(let x=(y/110%2)*55;x<W;x+=110){circ(x,y,5);ctx.fillStyle='rgba(255,255,255,0.10)';ctx.fill();}
 // окно со шторами
 rr(600,220,380,470,10);ctx.fillStyle='#1E2448';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle='#EFE6D8';ctx.stroke();
 for(let i=0;i<26;i++){circ(620+rnd(i)*340,240+rnd(i+5)*430,2+rnd(i+9)*2.5);ctx.fillStyle='#fff';ctx.fill();}
 circ(880,330,46);ctx.fillStyle='#F4EFD6';ctx.fill();circ(898,318,40);ctx.fillStyle='#1E2448';ctx.fill();
 S([[790,220],[790,690]],10,'#EFE6D8');S([[600,455],[980,455]],10,'#EFE6D8');
 rr(560,690,460,26,6);F('#EFE6D8',4);plant(660,690,0.6);rr(860,640,60,50,6);F('#F28FA8',3);
 [[540,0],[1000,1]].forEach(([x,s])=>{P([[x,190],[x+80,190],[x+70+(s?-10:30),760],[x-10+(s?40:0),760]]);F('#F28FA8',4);for(let k=1;k<4;k++)S([[x+k*20,200],[x+k*20+(s?-8:8),750]],3,'rgba(0,0,0,0.15)');});
 ctx.fillStyle='#C9A24A';ctx.fillRect(520,180,540,12);
 // гирлянда
 ctx.beginPath();ctx.moveTo(0,140);for(let x=0;x<=W;x+=20)ctx.lineTo(x,140+Math.sin(x/W*Math.PI*3)*30+30);ctx.lineWidth=3;ctx.strokeStyle='#2A2A3A';ctx.stroke();
 // постеры
 rr(60,240,200,270,6);F('#F2C14E',4);circ(160,350,60);F('#E06A5A',4);ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.textAlign='center';ctx.fillText('K-POP',160,470);
 rr(290,300,160,200,6);F('#6FB8A8',4);P([[330,460],[370,360],[410,460]]);F('#F7F1E6',3);circ(410,350,18);F('#FACC15',3);
 // полка с книгами и игрушками
 ctx.fillStyle='#8A5A3C';ctx.fillRect(40,620,420,20);ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.strokeRect(40,620,420,20);books(60,620,8,3);
 circ(370,590,28);F('#E8D4B8',3.5);circ(352,560,12);F('#E8D4B8',3);circ(388,560,12);F('#E8D4B8',3);circ(362,588,3);ctx.fillStyle=OL;ctx.fill();circ(378,588,3);ctx.fill();
 rr(410,560,40,60,6);F('#F28FA8',3);
 // стол с лампой и рюкзаком
 rr(620,960,420,24,4);F('#B8875E',4);ctx.fillStyle='#8A5A3C';ctx.fillRect(640,984,22,400);ctx.fillRect(1000,984,22,400);
 rr(860,880,140,82,8);F('#3A3A44',3.5);rr(870,890,120,62,4);ctx.fillStyle='#5A8AD0';ctx.fill();
 S([[700,960],[690,860],[740,830]],8,'#2A2A3A');P([[720,840],[790,810],[800,850],[740,870]]);F('#FACC15',3.5);
 books(640,960,4,11);rr(780,930,60,30,4);F('#F7F1E6',3);
 rr(880,1250,150,170,30);F('#E06A5A',4);rr(910,1300,90,60,10);F('#C9473E',3);S([[900,1260],[930,1200],[980,1200],[1010,1260]],8,'#2A2A3A');
 ctx.fillStyle='#3A3E66';ctx.fillRect(0,1380,W,H-1380);
 rr(160,1560,760,320,40);ctx.fillStyle='#B48AD9';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();for(let x=200;x<900;x+=60){circ(x,1720,10);ctx.fillStyle='rgba(255,255,255,0.4)';ctx.fill();}
 // кровать
 rr(20,1040,120,420,10);F('#8A5A3C',5);
 rr(60,1110,820,140,16);F('#6FB8A8',5);for(let x=90;x<860;x+=70){P([[x,1130],[x+30,1160],[x,1190],[x-30,1160]]);ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fill();}
 rr(60,1240,820,70,10);F('#F2ECE2',5);
 rr(40,1300,860,140,10);F('#8A5A3C',5);ctx.fillStyle='#6A3E28';ctx.fillRect(70,1440,24,120);ctx.fillRect(840,1440,24,120);
 rr(90,1050,230,100,40);F('#F7F1E6',5);
 // зайка на кровати
 ell(420,1100,40,46);F('#F7F1E6',4);ell(400,1040,12,34,-0.2);F('#F7F1E6',3.5);ell(440,1040,12,34,0.2);F('#F7F1E6',3.5);circ(408,1094,3.5);ctx.fillStyle=OL;ctx.fill();circ(432,1094,3.5);ctx.fill();ell(420,1108,6,4);ctx.fillStyle='#F28FA8';ctx.fill();
 shoe(260,1600,'#F28FA8',0.9);shoe(340,1606,'#F28FA8',0.9);
});
 // гирлянда мигает
 for(let x=20;x<=W;x+=60){const y=140+Math.sin(x/W*Math.PI*3)*30+30;const on=0.6+0.4*Math.sin(t*3+x);circ(x,y+10,9);ctx.fillStyle=['#FACC15','#F28FA8','#6FB8A8','#F2C14E'][(x/60|0)%4];ctx.globalAlpha=on;ctx.fill();ctx.globalAlpha=1;const g=ctx.createRadialGradient(x,y+10,2,x,y+10,40);g.addColorStop(0,`rgba(255,220,150,${0.35*on})`);g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;ctx.fillRect(x-40,y-30,80,80);}
 const mg=ctx.createLinearGradient(600,690,300,1500);mg.addColorStop(0,'rgba(190,210,255,0.22)');mg.addColorStop(1,'rgba(190,210,255,0)');ctx.fillStyle=mg;P([[600,700],[980,700],[760,1600],[120,1600]]);ctx.fill();
 const gl=ctx.createRadialGradient(470,1305,10,470,1305,260+pulse*160);gl.addColorStop(0,`rgba(150,210,255,${0.3+pulse*0.6})`);gl.addColorStop(1,'rgba(150,210,255,0)');ctx.fillStyle=gl;ctx.fillRect(100,1000,760,600);
 ctx.fillStyle=`rgba(200,235,255,${0.4+pulse*0.6})`;ctx.fillRect(380,1296,180,10);}
