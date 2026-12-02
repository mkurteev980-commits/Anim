// ---------- персонажи ----------
const MAX={top:'#3E5A3A',topT:'jacket',inner:'#2A2A30',bot:'#2E3240',shoe:'#F4F2EE',sneaker:true,hair:'#2A1E18',hairS:'messy',skin:'#EEC6A4',iris:'#4A3A2A',lid:0.25,brow:'calm',mouth:'flat',ears:true,wf:1.0};
const GROM={top:'#1E1C20',topD:'#141216',topT:'jacket',leather:true,inner:'#3A3A44',bot:'#26262C',shoe:'#141414',hairS:'buzz',hair:'#3A3430',skin:'#D9A882',chain:true,shades:true,scar:true,lid:0.4,brow:'angry',mouth:'smirk',ears:true,wf:1.25};
const BORIS={top:'#18181C',topD:'#101014',topT:'blazer',inner:'#F4F2EE',tie:'#18181C',bot:'#18181C',shoe:'#0E0E0E',hairS:'bald',skin:'#E2B48E',earpiece:true,shades:true,lid:0.4,brow:'angry',mouth:'flat',ears:true,wf:1.4};
const LIZA={top:'#F2F2F4',topT:'sweater',bot:'#3A4E7A',botT:'skirt',tights:'#2A2A34',shoe:'#3A2A22',hair:'#A4542E',hairS:'pony',skin:'#F6D2B6',iris:'#4A8A5A',lid:0.12,brow:'up',mouth:'smile',lashes:true,freckles:true,wf:0.92};
const KOVAL={top:'#6E6A5E',topD:'#5A564C',topT:'blazer',inner:'#E8E4DA',tie:'#7A2A2A',bot:'#4A4840',shoe:'#2A1E18',hair:'#5A5450',hairS:'short',mustache:'#4A4440',skin:'#E2B48E',iris:'#4A5A6A',lid:0.4,brow:'calm',mouth:'smile',ears:true,wf:1.1};
const KID=(top,hair,hs,skin)=>({top,topT:'hoodie',bot:'#3A3A44',shoe:'#F4F2EE',sneaker:true,hair,hairS:hs,skin,lid:0.2,brow:'up',mouth:'o',wf:0.95});
function P_(o,extra){return Object.assign({},o,extra);}
const POSE={cross:{l:{e:[-140,430],w:[70,400]},r:{e:[140,450],w:[-60,425]}},
 knuck:{l:{e:[-150,430],w:[-14,390]},r:{e:[150,430],w:[14,390]}}};
function wave(t,s=1){return {e:[s*170,230],w:[s*(200+Math.sin(t*12)*36),60],h:'palm'};}
function sw(a,b,k){return {e:[lerp(a.e[0],b.e[0],k),lerp(a.e[1],b.e[1],k)],w:[lerp(a.w[0],b.w[0],k),lerp(a.w[1],b.w[1],k)],h:k>0.5?b.h:a.h};}
const DOWN_R={e:[112,440],w:[118,606]},DOWN_L={e:[-112,440],w:[-118,606]};
function blinkLid(base,t,seed){return Math.max(base,blink(t,seed));}
// ---------- машина ----------
function jeep(x,y,s=1,doorOpen=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ell(0,10,330,30);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();
 rr(-320,-300,640,250,30);F('#141418',6);rr(-300,-470,470,190,22);F('#141418',6);
 rr(-280,-450,190,140,10);F('#3A4A5E',4);rr(-70,-450,210,140,10);F('#3A4A5E',4);S([[-250,-440],[-170,-330]],8,'rgba(255,255,255,0.18)');S([[-40,-440],[40,-330]],8,'rgba(255,255,255,0.18)');
 S([[-80,-300],[-80,-70]],4,'#2A2A30');rr(-60,-240,50,14,6);F('#8A8A90',3);rr(150,-240,50,14,6);F('#8A8A90',3);
 rr(250,-280,70,60,10);F('#2A2A30',4);rr(260,-270,50,40,6);ctx.fillStyle='#FFF2B0';ctx.fill();
 rr(-330,-130,660,40,10);F('#2A2A30',4);rr(200,-150,110,40,6);F('#F4F2EE',3);ctx.font='900 24px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('Г 777 РМ',255,-122);
 rr(-345,-260,30,150,8);F('#2A2A30',4);circ(-332,-185,46);F('#141418',5);
 [-200,200].forEach(wx=>{circ(wx,-30,64);F('#1A1A1A',6);circ(wx,-30,32);F('#9A9EA4',4);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;S([[wx,-30],[wx+Math.cos(a)*30,-30+Math.sin(a)*30]],4,'#6A6E74');}});
 if(doorOpen>0){ctx.save();ctx.translate(-80,-300);ctx.scale(1-doorOpen*0.55,1);rr(0,0,230,230,10);F('#1E1E24',5);rr(14,-160,200,150,10);ctx.restore();}
 S([[-310,-160],[310,-160]],3,'rgba(255,255,255,0.12)');
 ctx.restore();}
// ---------- фоны ----------
function tree(x,y,s){ctx.fillStyle='#6A4A34';ctx.fillRect(x-12*s,y-160*s,24*s,160*s);[[0,-230,90],[-60,-180,70],[60,-180,70],[0,-150,80]].forEach(([dx,dy,r])=>{circ(x+dx*s,y+dy*s,r*s);F('#5BA05A',4);});[[20,-240],[-40,-190],[50,-170]].forEach(([dx,dy])=>{circ(x+dx*s,y+dy*s,14*s);ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fill();});}
function kidSil(x,y,s,col,hair){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-40,-180,80,130,24);F(col,4);ctx.fillStyle='#3A3A44';ctx.fillRect(-34,-56,28,56);ctx.fillRect(6,-56,28,56);ctx.strokeRect(-34,-56,28,56);ctx.strokeRect(6,-56,28,56);circ(0,-215,40);F('#EEC6A4',4);ctx.beginPath();ctx.arc(0,-224,40,Math.PI,0);F(hair,4);circ(-12,-210,4);ctx.fillStyle=OL;ctx.fill();circ(12,-210,4);ctx.fill();ell(0,-192,6,7);ctx.fillStyle='#5A2424';ctx.fill();ctx.restore();}
function bgYard(t){cached('yard',()=>{let g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#8EC8F0');g.addColorStop(1,'#CDE8F6');ctx.fillStyle=g;ctx.fillRect(0,0,W,1000);
 [[160,170],[520,120],[860,200]].forEach(([x,y])=>{ell(x,y,90,34);ctx.fillStyle='#fff';ctx.fill();ell(x+50,y-20,60,30);ctx.fill();});
 // школа
 rr(60,300,960,780,8);F('#E8B48A',6);ctx.fillStyle='#D89E72';for(let y=320;y<1080;y+=40)ctx.fillRect(60,y,960,4);
 rr(40,270,1000,50,6);F('#B86A4A',5);
 for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=110+c*150,y=380+r*210;rr(x,y,100,140,6);F('#BFE0F2',4);S([[x+50,y],[x+50,y+140]],4,'#F7F1E6');S([[x,y+60],[x+100,y+60]],4,'#F7F1E6');if((r+c)%3===0){plant(x+50,y+140,0.25);}}
 rr(430,860,220,220,6);F('#7A4E34',5);S([[540,860],[540,1080]],4);rr(380,800,320,50,8);F('#2E5AA8',4);ctx.font='900 32px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ШКОЛА № 17',540,836);
 circ(540,330,36);F('#F7F1E6',4);S([[540,330],[540,306]],4);S([[540,330],[556,330]],4);
 S([[980,90],[980,280]],6,'#9A9EA4');P([[980,90],[1060,104],[980,130]]);F('#E06A5A',3);
 // асфальт, бордюр
 ctx.fillStyle='#8A8E96';ctx.fillRect(0,1080,W,840);ctx.fillStyle='#B8BCC4';ctx.fillRect(0,1080,W,40);
 for(let i=0;i<6;i++){rr(600+i*70,1500,64,64,4);ctx.lineWidth=5;ctx.strokeStyle='rgba(255,255,255,0.7)';ctx.stroke();ctx.font='800 34px Montserrat, Inter, sans-serif';ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fillText(String(i+1),632+i*70,1544);}
 // забор, деревья, лавка, велосипед
 for(let x=0;x<W;x+=40){S([[x,1080],[x,960]],5,'#2A6A4A');}S([[0,980],[W,980]],5,'#2A6A4A');S([[0,1060],[W,1060]],5,'#2A6A4A');
 tree(60,1090,1.1);tree(1020,1090,1.2);
 rr(780,1150,220,24,6);F('#C98A4A',4);ctx.fillStyle='#3A3A44';ctx.fillRect(800,1174,12,50);ctx.fillRect(970,1174,12,50);
 circ(110,1200,40);ctx.lineWidth=7;ctx.strokeStyle=OL;ctx.stroke();circ(230,1200,40);ctx.stroke();S([[110,1200],[160,1140],[230,1200],[150,1200],[110,1200]],6,'#E06A5A');S([[160,1140],[150,1120],[180,1120]],5);
 });
 kidSil(200+Math.sin(t*2)*3,1090,0.9,'#E06A5A','#2A1E18');kidSil(290,1095,0.85,'#5AA0E8','#8A5A3A');kidSil(850,1100,0.9,'#F2C14E','#141414');kidSil(940,1095,0.85,'#7BC67E','#A4542E');kidSil(560,1085,0.7,'#B48AD9','#2A1E18');}
function bgRoad(t,spd){ctx.fillStyle='#9ED0F2';ctx.fillRect(0,0,W,H);const off=(t*spd)%1080;
 for(let k=-1;k<2;k++){const bx=k*1080-off;[[0,700,'#E8B48A'],[260,560,'#C9D8E8'],[520,640,'#F2D6A8'],[800,520,'#D8C0E0']].forEach(([dx,h,c],i)=>{rr(bx+dx,1300-h,240,h,4);F(c,5);for(let r=0;r<Math.floor(h/120);r++)for(let cc=0;cc<3;cc++){rr(bx+dx+24+cc*72,1300-h+30+r*120,46,70,4);F(((r+cc+i)%4)?'#BFE0F2':'#F2D48A',3);}});tree(bx+250,1310,0.9);tree(bx+780,1310,0.8);}
 ctx.fillStyle='#5A5E66';ctx.fillRect(0,1300,W,620);ctx.fillStyle='#B8BCC4';ctx.fillRect(0,1290,W,24);for(let k=-1;k<4;k++){ctx.fillStyle='#F4F2EE';ctx.fillRect(k*360-(t*spd*1.4)%360,1640,200,22);}}
function bgClass(t){cached('class',()=>{ctx.fillStyle='#F2E2C4';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#E4CFA6';ctx.fillRect(0,1050,W,40);
 rr(150,180,780,420,10);F('#2E5A48',8);ctx.font='700 60px Caveat';ctx.fillStyle='rgba(255,255,255,0.85)';ctx.textAlign='left';ctx.fillText('26 ноября',200,260);ctx.fillText('Классная работа',200,340);ctx.fillText('x² + 5x − 6 = 0',220,440);S([[200,470],[600,470]],4,'rgba(255,255,255,0.6)');ctx.fillText('D = b² − 4ac',220,540);
 rr(140,600,800,20,4);F('#B8875E',4);rr(700,590,50,14,4);F('#F4F2EE',3);
 rr(-20,160,140,400,6);F('#BFE0F2',6);S([[50,160],[50,560]],6,'#F7F1E6');plant(50,560,0.5);
 rr(960,140,140,420,6);F('#BFE0F2',6);S([[1030,140],[1030,560]],6,'#F7F1E6');
 rr(160,60,240,90,6);F('#F28FA8',4);ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('УЧИСЬ!',280,118);
 rr(680,40,240,120,6);F('#7BC67E',4);ctx.beginPath();ctx.ellipse(800,100,90,40,0,0,Math.PI*2);ctx.fillStyle='#5AA0E8';ctx.fill();ctx.stroke();
 circ(960,690,50);F('#5AA0E8',4);ell(960,690,50,20);ctx.lineWidth=3;ctx.stroke();S([[960,740],[960,780]],6);rr(920,780,80,16,4);F('#7A4E34',3);
 ctx.fillStyle='#C9A47A';ctx.fillRect(0,1090,W,830);for(let y=1120;y<H;y+=70){ctx.fillStyle='rgba(0,0,0,0.06)';ctx.fillRect(0,y,W,4);}
 // задние парты с учениками (затылки)
 [[160,980],[540,960],[900,980]].forEach(([x,y],i)=>{circ(x-60,y-90,38);F(['#2A1E18','#E8C77A','#8A5A3A'][i],4);circ(x+60,y-90,38);F(['#A4542E','#141414','#2A1E18'][i],4);rr(x-120,y-60,240,80,16);F(['#E06A5A','#5AA0E8','#F2C14E'][i],4);rr(x-170,y,340,30,6);F('#B8875E',4);});
 });}
function desk(y){rr(40,y,1000,46,8);F('#C98A4A',5);rr(60,y+46,960,300,6);F('#A8714E',5);ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(60,y+46,960,30);
 rr(160,y-24,220,30,4);F('#F4F2EE',3);S([[200,y-14],[340,y-14]],2,'#5A8AD0');rr(650,y-30,200,36,4);F('#E06A5A',3);rr(420,y-12,100,10,4);F('#FACC15',2.5);}
function bgCorr(t){cached('corr',()=>{ctx.fillStyle='#DCE6EE';ctx.fillRect(0,0,W,H);ctx.fillStyle='#A8BCCC';ctx.fillRect(0,1050,W,60);
 for(let i=0;i<9;i++){const x=i*124-20;rr(x,420,116,640,6);F(['#5A86C9','#E06A5A','#5A86C9','#7BC67E','#5A86C9','#E06A5A','#5A86C9','#7BC67E','#5A86C9'][i],4);for(let k=0;k<3;k++)S([[x+30,460+k*16],[x+86,460+k*16]],3,'rgba(0,0,0,0.25)');rr(x+92,700,10,60,4);F('#C9CDD3',2.5);}
 rr(80,120,280,240,8);F('#BFE0F2',6);S([[220,120],[220,360]],6,'#F7F1E6');rr(700,120,280,240,8);F('#BFE0F2',6);S([[840,120],[840,360]],6,'#F7F1E6');
 rr(420,140,220,170,6);F('#F2C14E',4);ctx.font='900 26px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.textAlign='center';ctx.fillText('ВЫПУСКНОЙ',530,210);ctx.fillText('2027',530,250);
 ctx.fillStyle='#C9B8A0';ctx.fillRect(0,1110,W,810);for(let y=1110;y<H;y+=90)for(let x=0;x<W;x+=90){if(((x+y)/90)%2){ctx.fillStyle='rgba(0,0,0,0.07)';ctx.fillRect(x,y,90,90);}}
 });kidSil(120,1100,0.8,'#F2C14E','#2A1E18');kidSil(980,1110,0.85,'#B48AD9','#141414');}
function bgLanding(t){cached('landing',()=>{ctx.fillStyle='#5A6A7A';ctx.fillRect(0,0,W,H);ctx.fillStyle='#7FA0B4';ctx.fillRect(0,0,W,1100);ctx.fillStyle='#5E7E92';ctx.fillRect(0,1000,W,100);
 for(let x=0;x<W;x+=60){ctx.fillStyle='rgba(255,255,255,0.05)';ctx.fillRect(x,0,30,1000);}
 rr(330,300,420,800,8);F('#6A3E28',6);rr(360,330,360,740,6);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();for(let k=0;k<4;k++){rr(390,370+k*170,300,140,8);ctx.stroke();}
 rr(500,250,80,40,6);F('#C9A24A',3);ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle=OL;ctx.textAlign='center';ctx.fillText('47',540,282);
 circ(540,520,12);F('#C9A24A',3);circ(650,700,16);F('#C9A24A',3);rr(640,690,50,14,6);F('#C9A24A',3);
 rr(800,560,60,80,8);F('#F4F2EE',3);circ(830,600,14);F('#E06A5A',3);
 rr(360,1080,360,50,10);F('#8A5A3A',4);ctx.font='800 24px Montserrat, Inter, sans-serif';ctx.fillStyle='#F2D6A8';ctx.fillText('ДОБРО ПОЖАЛОВАТЬ',540,1112);
 for(let i=0;i<4;i++){rr(40,600+i*80,220,60,4);F('#4A5A6A',3);}ctx.font='800 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПОЧТА',150,580);
 plant(940,1100,1.2);S([[540,0],[540,120]],4);circ(540,140,28);F('#FFF2B0',4);
 ctx.fillStyle='#4A5662';ctx.fillRect(0,1100,W,820);for(let y=1100;y<H;y+=80){ctx.fillStyle='rgba(255,255,255,0.05)';ctx.fillRect(0,y,W,6);}
 });const g=ctx.createRadialGradient(540,160,10,540,160,700);g.addColorStop(0,'rgba(255,235,170,0.45)');g.addColorStop(1,'rgba(255,235,170,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,1200);}
function bgFlat(t,open){cached('flat',()=>{ctx.fillStyle='#E8D8BE';ctx.fillRect(0,0,W,H);for(let y=80;y<1050;y+=80)for(let x=(y/80%2)*40;x<W;x+=80){circ(x,y,4);ctx.fillStyle='rgba(160,120,80,0.3)';ctx.fill();}
 // доска расследования
 rr(560,180,460,420,8);F('#C9A07A',6);[[620,230,'#fff'],[780,220,'#F2E6A8'],[900,260,'#fff'],[640,420,'#F2E6A8'],[820,400,'#fff'],[930,470,'#fff']].forEach(([x,y,c],i)=>{rr(x,y,90,110,3);F(c,3);circ(x+45,y+8,7);ctx.fillStyle='#E53935';ctx.fill();});
 ctx.strokeStyle='#E53935';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(665,238);ctx.lineTo(825,228);ctx.lineTo(945,268);ctx.lineTo(865,408);ctx.lineTo(685,428);ctx.lineTo(665,238);ctx.stroke();
 face(825,280,28,'#3A3430');face(665,290,24,'#141414');
 // шкаф, вешалка, лампа
 rr(40,200,260,860,8);F('#8A5A3A',5);rr(60,230,220,380,6);ctx.lineWidth=3;ctx.stroke();books(70,600,8,21);books(70,420,7,31);
 frameBox(340,240,170,200,'#CDE6C8');face(400,330,26,'#5A5450');face(450,340,22,'#A4542E');
 rr(330,560,200,50,6);F('#7A4E34',4);ctx.font='800 22px Montserrat, Inter, sans-serif';ctx.fillStyle='#F2D48A';ctx.textAlign='center';ctx.fillText('ЗА ОТВАГУ',430,592);
 ctx.fillStyle='#A0683F';ctx.fillRect(0,1050,W,870);for(let y=1080;y<H;y+=64){ctx.fillStyle='rgba(0,0,0,0.1)';ctx.fillRect(0,y,W,3);}
 rr(160,1500,760,300,30);F('#3E5A8A',5);rr(190,1530,700,240,20);ctx.lineWidth=5;ctx.strokeStyle='#F2D6A8';ctx.stroke();
 });}
function bgDesk(t){ctx.fillStyle='#2A2220';ctx.fillRect(0,0,W,H);
 rr(-40,700,1160,1300,0);ctx.fillStyle='#6A4430';ctx.fill();for(let y=720;y<H;y+=60){ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(0,y,W,3);}
 const g=ctx.createRadialGradient(780,560,10,780,800,700);g.addColorStop(0,'rgba(255,220,150,0.5)');g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 S([[900,700],[880,420],[760,380]],12,'#2A2A30');P([[700,360],[820,330],[840,420],[730,440]]);F('#3E7A5A',4);
 ell(220,1520,90,30);F('#F4F2EE',4);ell(220,1510,70,20);ctx.fillStyle='#5A3A22';ctx.fill();rr(300,1500,40,40,12);ctx.lineWidth=6;ctx.strokeStyle=OL;ctx.stroke();
 for(let i=0;i<3;i++){ctx.save();ctx.translate(780+i*30,1600+i*10);ctx.rotate(0.2+i*0.1);rr(-120,-80,240,160,4);F('#F4F2EE',3);ctx.restore();}
 rr(120,1700,280,40,10);F('#141414',3);}
function folder(x,y,s,t,ring){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(-0.05);
 rr(-330,-240,660,520,10);F('#D9B26A',6);rr(-330,-270,220,50,10);F('#D9B26A',5);
 ctx.font='900 46px Montserrat, Inter, sans-serif';ctx.fillStyle='#8A2A2A';ctx.textAlign='left';ctx.fillText('ДЕЛО № 1774',-290,-160);ctx.font='800 32px Montserrat, Inter, sans-serif';ctx.fillStyle='#4A3A2A';ctx.fillText('ОПГ «ГРОМ»',-290,-110);
 ctx.save();ctx.translate(-90,-110);ctx.rotate(-0.25);rr(-40,-30,300,70,8);ctx.lineWidth=6;ctx.strokeStyle='#C62828';ctx.stroke();ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#C62828';ctx.fillText('СЕКРЕТНО',-20,18);ctx.restore();
 // фото бати
 ctx.save();ctx.translate(120,70);ctx.rotate(0.06);rr(-150,-170,300,360,6);F('#F4F2EE',5);rr(-130,-150,260,270,4);ctx.fillStyle='#9AA8B4';ctx.fill();
 ctx.save();ctx.beginPath();rr(-130,-150,260,270,4);ctx.clip();hero(0,640,760,P_(GROM,{look:[0,0]}),t);ctx.restore();
 ctx.font='700 38px Caveat';ctx.fillStyle='#1E2A6A';ctx.textAlign='center';ctx.fillText('Громов С.В.',0,165);
 S([[-30,-190],[30,-190]],10,'#B8BCC4');ctx.restore();
 ctx.font='700 40px Caveat';ctx.fillStyle='#1E2A6A';ctx.textAlign='left';ctx.fillText('сын — Максим, 16 л.',-300,210);
 if(ring>0){ctx.save();ctx.strokeStyle='#F23B2E';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(120,70,210,240,0,-Math.PI/2,-Math.PI/2+Math.PI*2*ring);ctx.stroke();ctx.restore();}
 ctx.restore();}
// ---------- текст ----------