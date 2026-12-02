// ===== ДЕТАЛЬНЫЕ ФОНЫ СЕРИИ 1 =====
function neon(x,y,txt,col,sz,t,seed){const fl=Math.sin(t*20+seed)>0.92?0.3:1;ctx.save();ctx.font=`900 ${sz}px Montserrat`;ctx.textAlign='center';ctx.shadowColor=col;ctx.shadowBlur=24*fl;ctx.fillStyle=col;ctx.globalAlpha=fl;ctx.fillText(txt,x,y);ctx.restore();}
function missingPoster(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-70,-95,140,190,4);F('#F4F2EE',3);ctx.font='900 22px Montserrat';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('ПРОПАЛ',0,-66);rr(-40,-56,80,90,4);ctx.fillStyle='#9AB4D8';ctx.fill();circ(0,-20,22);ctx.fillStyle='#EEC6A4';ctx.fill();P([[-22,-30],[0,-46],[22,-30]]);ctx.fillStyle='#3A2A1A';ctx.fill();rr(-30,6,60,28,8);ctx.fillStyle='#2E4A7A';ctx.fill();ctx.font='800 14px Montserrat';ctx.fillStyle='#141418';ctx.fillText('Кирилл, 15 лет',0,52);ctx.fillText('тел. 102',0,72);ctx.restore();}
function bgCity(t){cached('city2',()=>{const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#070B1C');g.addColorStop(1,'#1E2440');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<50;i++){circ(rnd(i+500)*W,rnd(i+501)*300,1.5+rnd(i)*1.5);ctx.fillStyle='rgba(255,255,255,0.5)';ctx.fill();}
 // дальний ряд домов
 for(let i=0;i<12;i++){const bx=i*95-30,bh=380+rnd(i+40)*300;rr(bx,1300-bh-200,90,bh,2);ctx.fillStyle='#10142A';ctx.fill();for(let wy=1300-bh-170;wy<1080;wy+=46)for(let wx=bx+10;wx<bx+80;wx+=26)if(rnd(wx+wy*3)>0.7){rr(wx,wy,14,20,2);ctx.fillStyle='rgba(242,200,106,0.6)';ctx.fill();}}
 // ближний ряд с балконами, кондиционерами
 for(let i=0;i<9;i++){const bx=i*130-40,bw=120+rnd(i)*60,bh=500+rnd(i+9)*500;rr(bx,1300-bh,bw,bh,4);F(i%2?'#151A2E':'#1A1F36',4);
  for(let wy=1300-bh+40;wy<1240;wy+=70)for(let wx=bx+18;wx<bx+bw-30;wx+=42){const lit=rnd(wx*3+wy)>0.5;rr(wx,wy,24,34,3);ctx.fillStyle=lit?(rnd(wx+wy)>0.5?'#F2C86A':'#8AB4E8'):'#0E1224';ctx.fill();if(rnd(wx+wy+7)>0.85){rr(wx-4,wy+36,32,8,2);F('#3A3E52',2);}if(rnd(wx+wy+9)>0.9){rr(wx+28,wy+6,16,14,2);F('#C8C4BC',2);}}}
 // вывески первых этажей
 rr(0,1180,W,120,0);ctx.fillStyle='#121628';ctx.fill();rr(20,1200,240,80,6);ctx.fillStyle='#1E2440';ctx.fill();rr(300,1200,220,80,6);ctx.fillStyle='#1E2440';ctx.fill();
 // асфальт, тротуар, бордюр, зебра
 ctx.fillStyle='#24262E';ctx.fillRect(0,1300,W,120);for(let x=0;x<W;x+=60)S([[x,1300],[x,1420]],2,'rgba(0,0,0,0.25)');ctx.fillStyle='#1A1C24';ctx.fillRect(0,1420,W,H-1420);S([[0,1420],[W,1420]],10,'#3A3E48');
 for(let x=40;x<W;x+=220){rr(x,1640,120,16,4);ctx.fillStyle='#D8D4C8';ctx.fill();}
 for(let i=0;i<6;i++){rr(60+i*70,1470,44,150,4);ctx.fillStyle='rgba(216,212,200,0.5)';ctx.fill();}
 // светофор
 rr(470,960,14,460,3);F('#2A2E38',3);rr(442,880,70,170,14);F('#141418',4);
 // дерево
 rr(980,1000,20,420,4);F('#3A2A20',3);[[990,940,90],[940,980,70],[1040,990,70]].forEach(([x,y,r])=>{circ(x,y,r);F('#142A22',4);});
 // урна, припаркованная машина
 rr(520,1330,50,80,8);F('#3A5A3A',4);
 // остановка
 rr(560,880,460,24,6);F('#3A4A5E',5);[580,1000].forEach(x=>{rr(x-8,900,16,420,4);F('#5A6474',4);});rr(600,920,380,300,8);ctx.fillStyle='rgba(150,200,240,0.18)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#141418';ctx.stroke();
 rr(640,950,160,200,6);F('#E8E4DA',4);ctx.font='800 30px Montserrat';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('ТАКСИ',720,995);ctx.fillStyle='#2A2A30';ctx.font='700 22px Montserrat';ctx.fillText('«ЛУНА»',720,1030);ctx.fillText('24/7',720,1065);circ(720,1110,22);ctx.fillStyle='#F2C83A';ctx.fill();circ(732,1102,20);ctx.fillStyle='#E8E4DA';ctx.fill();
 missingPoster(880,1050,0.85);
 rr(820,1200,160,26,6);F('#7A5A3A',4);rr(610,860,120,34,4);F('#2B7BE4',3);ctx.font='900 22px Montserrat';ctx.fillStyle='#fff';ctx.fillText('№ 47',670,885);
 // фонарь
 rr(150,560,18,860,4);F('#3A3E48',4);P([[120,560],[260,540],[270,570],[130,590]]);F('#3A3E48',4);ell(240,580,30,12);ctx.fillStyle='#FFE6A0';ctx.fill();
 // лужи
 [[200,1560,160,26],[700,1720,220,30],[420,1820,120,18]].forEach(([x,y,a,b])=>{ell(x,y,a,b);ctx.fillStyle='rgba(120,150,210,0.3)';ctx.fill();});});
 // живые неоны и светофор
 neon(140,1258,'АПТЕКА','#4AE88A',44,t,1);neon(410,1258,'ШАУРМА 24','#FF5A8A',38,t,3);
 const on=Math.floor(t*1.5)%2;circ(477,915,22);ctx.fillStyle=on?'#F2C83A':'#3A3010';ctx.fill();circ(477,965,22);ctx.fillStyle='#2A1010';ctx.fill();circ(477,1015,22);ctx.fillStyle='#102A10';ctx.fill();
 const lg=ctx.createRadialGradient(240,600,10,240,900,700);lg.addColorStop(0,'rgba(255,220,150,0.35)');lg.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 // отражения неона в лужах
 ell(200,1560,140,20);ctx.fillStyle='rgba(74,232,138,0.15)';ctx.fill();ell(700,1720,200,24);ctx.fillStyle=`rgba(242,200,58,${on?0.18:0.05})`;ctx.fill();}
function carInterior(t,turn){ctx.fillStyle='#14161C';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.beginPath();ctx.moveTo(60,240);ctx.lineTo(1020,240);ctx.lineTo(1080,900);ctx.lineTo(0,900);ctx.closePath();ctx.clip();
 const g=ctx.createLinearGradient(0,240,0,900);g.addColorStop(0,'#0B1022');g.addColorStop(1,'#2A3048');ctx.fillStyle=g;ctx.fillRect(0,240,W,660);
 const off=(turn||0)*400+t*30;
 for(let i=0;i<12;i++){const x=((rnd(i)*1600+off*(0.4+rnd(i+2)*0.3))%1600)-260,h=220+rnd(i+5)*340;rr(x,900-h,140,h,4);ctx.fillStyle=i%2?'#0E1222':'#121830';ctx.fill();for(let j=0;j<7;j++)if(rnd(i*7+j)>0.4){rr(x+16+(j%3)*40,900-h+30+Math.floor(j/3)*60,26,34,3);ctx.fillStyle=rnd(i+j)>0.5?'#E8C06A':'#8AB4E8';ctx.fill();}
  if(i%3===0){const c=['#FF5A8A','#4AE88A','#5AB4FF','#F2C83A'][i%4];ctx.save();ctx.shadowColor=c;ctx.shadowBlur=18;rr(x+10,900-h+h*0.6,120,30,6);ctx.fillStyle=c;ctx.fill();ctx.restore();}}
 for(let i=0;i<6;i++){const x=((i*240+t*400+(turn||0)*900)%1500)-200;rr(x,560,10,340,2);ctx.fillStyle='#2A2E38';ctx.fill();circ(x+5,560,16);ctx.fillStyle='#FFE6A0';ctx.fill();const lg=ctx.createRadialGradient(x+5,560,4,x+5,560,90);lg.addColorStop(0,'rgba(255,230,160,0.4)');lg.addColorStop(1,'rgba(255,230,160,0)');ctx.fillStyle=lg;ctx.fillRect(x-90,470,190,190);}
 P([[300,900],[480,720],[600,720],[780,900]]);ctx.fillStyle='#1E2028';ctx.fill();for(let i=0;i<4;i++){const y=740+((t*300+i*50)%160);S([[540,y],[540,y+24]],6,'rgba(255,255,255,0.4)');}
 // встречные фары
 const cx=((t*260)%1600)-200;if(cx<1100){circ(cx,800,12);ctx.fillStyle='#FFF6C8';ctx.fill();circ(cx+40,800,12);ctx.fill();}
 for(let i=0;i<16;i++){circ(100+rnd(i)*880,300+rnd(i+20)*560,6+rnd(i+3)*12);ctx.fillStyle='rgba(220,235,255,0.22)';ctx.fill();}
 rainFx(t,0.22,0.6);ctx.restore();
 const wa=Math.sin(t*3)*0.9;[[260,900],[700,900]].forEach(([x,y])=>{ctx.save();ctx.translate(x,y);ctx.rotate(-1.2+wa);S([[0,0],[0,-460]],10,'#101014');ctx.restore();});
 P([[0,170],[60,240],[0,900]]);ctx.fillStyle='#1A1C24';ctx.fill();P([[W,170],[1020,240],[W,900]]);ctx.fillStyle='#1A1C24';ctx.fill();
 rr(0,170,W,80,0);ctx.fillStyle='#1E2028';ctx.fill();rr(80,230,300,60,12);F('#2A2C34',4);rr(700,230,300,60,12);F('#2A2C34',4);
 rr(130,245,110,36,4);ctx.fillStyle='#E8E4DA';ctx.fill();ctx.font='700 18px Montserrat';ctx.fillStyle='#2A2A30';ctx.textAlign='center';ctx.fillText('ЛИЦЕНЗИЯ',185,270);
 rr(400,250,280,90,16);F('#2A2C34',5);rr(414,262,252,66,10);ctx.fillStyle='#3A4258';ctx.fill();
 ctx.save();ctx.translate(500,340);ctx.rotate(Math.sin(t*2)*0.15);S([[0,0],[0,60]],3,'#888');P([[0,60],[26,120],[-26,120]]);F('#3A9A4A',3);ctx.restore();
 ctx.save();ctx.translate(590,340);ctx.rotate(Math.sin(t*2+1)*0.12);for(let i=0;i<9;i++){circ(Math.sin(i*0.7)*14,i*12,6);ctx.fillStyle='#8A5A3A';ctx.fill();}circ(0,120,14);F('#C8A040',3);ctx.restore();}
function dash(t,radio){P([[0,1200],[W,1200],[W,H],[0,H]]);ctx.fillStyle='#22242C';ctx.fill();S([[0,1200],[W,1200]],8);
 rr(800,1215,170,100,12);F('#141418',4);rr(810,1224,150,80,6);ctx.fillStyle='#2B7BE4';ctx.fill();ctx.font='800 26px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('23:47',885,1274);
 rr(420,1240,240,120,12);F('#141418',4);rr(432,1252,216,60,6);ctx.fillStyle=radio?'#2A6A4A':'#0A0C0E';ctx.fill();if(radio){ctx.font='800 30px Montserrat';ctx.fillStyle='#9AF2B8';ctx.fillText('FM 103.7',540,1294);}
 for(let i=0;i<4;i++){circ(456+i*44,1336,12);F('#5A5E66',2);}
 ctx.save();ctx.translate(650,1480);ell(0,30,150,40);F('#2A3446',5);P([[-110,20],[-90,-60],[90,-60],[110,20]]);F('#2A3446',5);rr(-110,0,220,22,6);ctx.fillStyle='#C62828';ctx.fill();circ(0,-20,16);F('#F2C83A',3);ctx.restore();
 rr(60,1420,110,170,16);F('#141418',5);rr(78,1440,74,50,6);ctx.fillStyle='#3A9A4A';ctx.fill();S([[90,1420],[90,1340]],6,'#141418');
 rr(300,1640,200,60,10);F('#1A1C22',3);ctx.font='700 22px Montserrat';ctx.fillStyle='#F23B2E';ctx.fillText('НЕ КУРИТЬ',400,1680);}
function underSeat(t){// мусор под сиденьем — улики
 [[200,1700,0.3],[820,1760,-0.2],[480,1820,0.6]].forEach(([x,y,a],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);rr(-60,-24,120,48,6);ctx.fillStyle=['#E06A5A','#F4F2EE','#F2C83A'][i];ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();ctx.restore();});
 for(let i=0;i<4;i++){circ(560+i*36,1700+(i%2)*14,14);F('#C8A040',3);}
 // заколка с бантиком — ещё одна жертва?
 ctx.save();ctx.translate(900,1560);ctx.rotate(-0.4);P([[-40,-24],[0,0],[-40,24]]);F('#E84A8A',4);P([[40,-24],[0,0],[40,24]]);F('#E84A8A',4);circ(0,0,10);F('#F4F2EE',3);ctx.restore();
 rr(120,1500,140,30,4);ctx.fillStyle='#F4F2EE';ctx.fill();ctx.font='700 16px Montserrat';ctx.fillStyle='#5A5E68';ctx.textAlign='left';ctx.fillText('ЧЕК · АЗС 24',128,1520);}
function doorPanel(){// детали двери
 rr(200,1180,680,180,30);F('#1A1B22',4);for(let i=0;i<8;i++)for(let j=0;j<3;j++){circ(260+i*24,1220+j*24,6);ctx.fillStyle='#0E0F14';ctx.fill();}
 rr(560,1180,280,160,20);F('#2A2C34',4);rr(580,1200,200,100,10);ctx.fillStyle='#E8E4DA';ctx.fill();ctx.font='700 22px Montserrat';ctx.fillStyle='#2B5FA8';ctx.textAlign='center';ctx.fillText('КАРТА',680,1260);
 rr(260,820,120,40,10);F('#3A3E48',4);rr(820,820,80,80,40);F('#2A2C34',4);}
