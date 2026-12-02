
let LIPS=__LIPS__;function lip(n,t){const a=LIPS[n];return a?(a[Math.floor(t*30)]||0):0;}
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
const LINES=[
 [0.2,3.04,'ТВОЙ БАТЯ — САМЫЙ|*ОПАСНЫЙ ЧЕЛОВЕК В ГОРОДЕ.'],
 [3.3,4.3,'ЕГО ЗОВУТ *ГРОМ.'],[4.66,6.92,'И СЕГОДНЯ ОН ВЕЗЁТ ТЕБЯ|В НОВУЮ *ШКОЛУ.'],
 [7.35,10.07,'«ЕСЛИ КТО *ОБИДИТ —|СКАЖЕШЬ *БОРИСУ.»'],
 [10.4,13.1,'ВЕСЬ ДВОР *СМОТРИТ,|КАК ТЫ ВЫХОДИШЬ ИЗ ЧЁРНОГО ДЖИПА.'],[13.4,15.34,'НИКТО НЕ ДОЛЖЕН ЗНАТЬ,|ЧЕЙ ТЫ *СЫН.'],
 [15.5,16.96,'В КЛАССЕ ТЕБЯ САЖАЮТ *С НЕЙ.'],[17.2,20.24,'«ПРИВЕТ. Я *ЛИЗА.|А ТЫ ОТКУДА ТАКОЙ?»'],[20.5,23.1,'«ДА ТАК… *ПЕРЕЕХАЛИ.»'],
 [23.7,26.9,'ВЕСЬ ДЕНЬ ВЫ БОЛТАЕТЕ.|А ПОСЛЕ УРОКОВ ОНА ГОВОРИТ:'],[27.1,29.66,'«ПРИХОДИ К НАМ НА *УЖИН.|ПАПА БУДЕТ РАД.»'],
 [29.9,31.64,'ВЕЧЕР. ТЫ ЗВОНИШЬ В *ДВЕРЬ.'],
 [32.5,35.34,'ОТКРЫВАЕТ ЕЁ ОТЕЦ.|МАЙОР *ПОЛИЦИИ КОВАЛЬ.'],[35.6,36.82,'«ПРОХОДИ, ПРОХОДИ…»'],
 [38.4,40.96,'ОН СМОТРИТ НА ТЕБЯ.|УЛЫБКА *ИСЧЕЗАЕТ.'],
 [41.5,45.22,'А НА ЕГО СТОЛЕ — ПАПКА.|И НА НЕЙ — ФОТО *ТВОЕГО БАТИ.'],
 [45.8,47.62,'«КАК, ГОВОРИШЬ,|ТВОЯ *ФАМИЛИЯ?»'],
];
const CH=[],CH_END=[];
LINES.forEach(([a,b,txt])=>{const groups=txt.split('|');const all=groups.join(' ').split(' ');const tot=all.reduce((s,w)=>s+w.replace('*','').length+2,0);let tt=a;const times=all.map(w=>{const t0=tt;tt+=(w.replace('*','').length+2)/tot*(b-a);return t0;});
 let wi=0;groups.forEach((g,gi)=>{const ws=g.split(' ');let cur=[],len=0;ws.forEach((w,k)=>{const L=w.replace('*','').length;if(cur.length&&len+L>15){CH.push(cur);CH_END.push(times[wi]-0.02);cur=[];len=0;}cur.push([times[wi++],w]);len+=L+1;});CH.push(cur);CH_END.push(gi<groups.length-1?times[wi]-0.02:b+0.3);});});
let SUB_Y=1180;
function drawSubs(t){let ci=-1;for(let i=0;i<CH.length;i++)if(t>=CH[i][0][0]-0.05&&t<CH_END[i])ci=i;if(ci<0)return;const ch=CH[ci];
 const pop=1+0.06*Math.exp(-(t-ch[0][0])*14);ctx.save();ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.textBaseline='middle';ctx.lineJoin='round';
 const sp=ctx.measureText(' ').width;const items=ch.map(([ts,w])=>({ts,hot:w.startsWith('*'),tx:w.replace('*','')}));items.forEach(it=>it.w=ctx.measureText(it.tx).width);
 const lines=[[]];let lw=0;items.forEach(it=>{if(lw>0&&lw+sp+it.w>920){lines.push([]);lw=0;}lines[lines.length-1].push(it);lw+=(lw>0?sp:0)+it.w;});
 const y0=SUB_Y-(lines.length-1)*53;ctx.translate(540,SUB_Y);ctx.scale(pop,pop);ctx.translate(-540,-SUB_Y);
 lines.forEach((ln,li)=>{const tot=ln.reduce((a,it)=>a+it.w,0)+sp*(ln.length-1);let x=540-tot/2;const y=y0+li*106;
  ln.forEach(it=>{const on=t>=it.ts;ctx.textAlign='left';ctx.shadowColor='rgba(0,0,0,0.55)';ctx.shadowBlur=18;ctx.shadowOffsetY=4;ctx.lineWidth=12;ctx.strokeStyle='rgba(30,22,22,0.85)';ctx.strokeText(it.tx,x,y);ctx.shadowColor='transparent';
   ctx.fillStyle=on?(it.hot?'#F23B2E':'#FFFFFF'):'rgba(170,170,178,0.95)';ctx.fillText(it.tx,x,y);x+=it.w+sp;});});
 ctx.restore();}
function tag(t0,t,txt,x,y,col){if(t<t0)return;const k=easeOut((t-t0)/0.25);ctx.save();ctx.globalAlpha=k;ctx.translate((1-k)*60,0);ctx.font='800 44px Montserrat, Inter, sans-serif';const w=ctx.measureText(txt).width+48;rr(x-w/2,y-36,w,70,16);ctx.fillStyle='#141212';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=col;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y+2);ctx.restore();}
function pulse(t,a=0.25){const ph=(t%0.62),b=Math.max(Math.exp(-ph*12),ph>0.18?Math.exp(-(ph-0.18)*12)*0.7:0);const g=ctx.createRadialGradient(540,960,350,540,960,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(200,20,20,${a*b})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function vig(a=0.35,col='20,10,10'){const vg=ctx.createRadialGradient(540,1000,500,540,1000,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(${col},${a})`);ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);}
function cam(z,fx,fy){ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-fx,-fy);}
// ---------- сцены ----------
function B1(t,lt){ctx.save();cam(lerp(1.08,1.0,ease(lt/3.2)),540,960);bgYard(t);jeep(560,1500,0.95,0);
 const kb=clamp((lt-0.4)/0.3,0,1)*clamp((2.4-lt)/0.3,0,1);hero(300+Math.sin(t*40)*kb*2,1830,960,P_(BORIS,{lid:blinkLid(0.4,t,2),arms:kb>0.05?{l:sw({e:DOWN_L.e,w:DOWN_L.w},POSE.knuck.l,kb),r:sw({e:DOWN_R.e,w:DOWN_R.w},POSE.knuck.r,kb)}:null}),t);
 const ks=clamp((lt-1.0)/0.3,0,1)*clamp((2.2-lt)/0.3,0,1);hero(800,1850,1000,P_(GROM,{pose:ks>0.05?'down':'hips',arms:ks>0.05?{r:sw({e:[170,400],w:[110,520]},{e:[170,330],w:[70,110]},ks),l:{e:[-190,400],w:[-110,520]}}:null,lid:blinkLid(0.4,t,1),tilt:Math.sin(t*1.3)*0.04}),t);ctx.restore();vig(0.25);
 tag(0.9,t,'ТВОЙ БАТЯ',800,600,'#E85A4A');tag(1.2,t,'«ГРОМ»',800,680,'#FACC15');tag(1.6,t,'ОХРАНА',300,640,'#5AA0E8');}
function B2(t,lt){ctx.save();bgRoad(t,900);const b=Math.sin(t*20)*3;jeep(540,1560+b,1.15,0);
 ctx.save();ctx.beginPath();rr(540-0.85*280*1.15+0,1560-450*1.15,190*1.15,140*1.15,10);ctx.restore();
 ctx.restore();vig(0.2);tag(3.4,t,'ПО ДОРОГЕ В ШКОЛУ',540,170,'#FACC15');
 // силуэты в окнах
 ctx.save();ctx.globalAlpha=0.85;circ(540-150*1.15,1560-380*1.15+b,40);ctx.fillStyle='#1A1A1E';ctx.fill();circ(540+50*1.15,1560-380*1.15+b,46);ctx.fill();ctx.restore();}
function B3(t,lt){ctx.save();cam(1.0,540,960);bgYard(t);ctx.restore();ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);
 // крупно: окно джипа, внутри батя
 rr(60,520,960,980,40);F('#141418',8);ctx.save();rr(120,580,840,640,26);ctx.clip();ctx.fillStyle='#2A2E36';ctx.fillRect(0,0,W,H);const kp=clamp((t-7.9)/0.25,0,1)*clamp((9.9-t)/0.3,0,1);hero(560,2280,1700,P_(GROM,{look:[-14,4],lid:blinkLid(0.45,t,1),mouthOpen:lip('grom',t),mouth:'flat',tilt:-0.06+Math.sin(t*3)*0.02,arms:kp>0.05?{r:sw({e:[140,440],w:[150,606]},{e:[230,400],w:[300+Math.sin(t*14)*kp*8,330],h:'point'},kp)}:null}),t);
 const s=clamp((lt-0.1)/0.5,0,1);ctx.fillStyle='rgba(60,74,94,0.95)';ctx.fillRect(120,580+640*s,840,640*(1-s));ctx.restore();
 S([[160,620],[300,820]],10,'rgba(255,255,255,0.15)');rr(120,1260,840,180,10);F('#1E1E24',5);rr(820,1300,100,22,8);F('#8A8A90',3);vig(0.3);tag(7.3,t,'БАТЯ',540,440,'#E85A4A');}
function B4(t,lt){const st=easeOut((lt-0.2)/0.8);ctx.save();cam(lerp(1.0,1.06,lt/5),540,960);bgYard(t);jeep(600,1520,0.95,clamp(lt/0.4,0,1));
 const wk=lt>0.25&&lt<1.7;const kx=lt<0.25?620:(lt<1.7?lerp(620,420,(lt-0.25)/1.45):420);const kfix=clamp((lt-2.2)/0.3,0,1)*clamp((3.6-lt)/0.3,0,1);hero(kx,1860,960,P_(MAX,{look:[-6+Math.sin(t*1.5)*6,2],lid:blinkLid(0.25,t,3),walk:wk?lt*9:undefined,arms:kfix>0.05?{r:sw({e:DOWN_R.e,w:DOWN_R.w},{e:[150,330],w:[40,260]},kfix),l:sw({e:DOWN_L.e,w:DOWN_L.w},{e:[-150,330],w:[-40,260]},kfix)}:null}),t);hero(130,1840,980,P_(BORIS,{}),t);ctx.restore();
 // взгляды детей
 for(let i=0;i<5;i++){const x=[200,290,850,940,560][i],y=[820,825,830,825,880][i];const k=clamp((lt-0.5-i*0.12)/0.3,0,1);if(k>0){ctx.save();ctx.globalAlpha=k;ctx.font='900 48px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.lineWidth=8;ctx.strokeStyle=OL;ctx.textAlign='center';ctx.strokeText('!',x,y);ctx.fillText('!',x,y);ctx.restore();}}
 vig(0.25);tag(10.4,t,'ШКОЛА № 17 · 8:00',540,170,'#FACC15');tag(10.8,t,'ТЫ · МАКС',330,700,'#7BC67E');}
function B5(t,lt){const ph=t<20.4?0:1;ctx.save();if(t<17.1)cam(lerp(1.0,1.05,lt/1.6),540,1050);else cam(1.35,ph?400:680,1150);bgClass(t);
 const ksc=clamp((t-20.4)/0.3,0,1)*clamp((22.9-t)/0.3,0,1);hero(330,2000,1000,P_(MAX,{look:ph?[10,-2]:[12,2],lid:blinkLid(0.25,t,3),mouthOpen:lip('max',t),mouth:'flat',tilt:ksc*0.08,arms:ksc>0.05?{r:sw({e:DOWN_R.e,w:DOWN_R.w},{e:[160,200],w:[60+Math.sin(t*16)*10,40]},ksc)}:null}),t);
 const kw=clamp((t-17.15)/0.25,0,1)*clamp((18.6-t)/0.3,0,1);hero(760,2000,960,P_(LIZA,{look:[-12,2],lid:blinkLid(0.12,t,4),mouthOpen:lip('liza',t),tilt:-0.06,arms:kw>0.05?{l:sw({e:DOWN_L.e,w:DOWN_L.w},wave(t,-1),kw)}:null}),t);desk(1520);ctx.restore();vig(0.2);
 tag(15.5,t,'9 «Б» · АЛГЕБРА',540,170,'#5AA0E8');if(t<17.2)tag(15.9,t,'ЛИЗА',760,660,'#F28FA8');
 if(t>16.2&&t<17.1){for(let i=0;i<3;i++){const ph2=((t-16.2)*1.5+i/3)%1;ctx.save();ctx.globalAlpha=1-ph2;ctx.translate(560,700-ph2*120);ctx.scale(0.6+ph2*0.4,0.6+ph2*0.4);ctx.beginPath();ctx.moveTo(0,20);ctx.bezierCurveTo(-40,-10,-20,-40,0,-20);ctx.bezierCurveTo(20,-40,40,-10,0,20);ctx.fillStyle='#F23B2E';ctx.fill();ctx.restore();}}}
function B6(t,lt){const walk=lt<3.0;const wx=walk?lerp(-100,0,lt/3):0;ctx.save();cam(lt<3.3?1.0:1.35,lt<3.3?540:680,lt<3.3?960:1100);bgCorr(t);
 hero(360+wx,1880,960,P_(MAX,{look:[12,2],lid:blinkLid(0.2,t,3),mouth:'smirk',walk:walk?lt*8:undefined}),t);const kh=clamp((t-27.0)/0.3,0,1);hero(720+wx,1880,920,P_(LIZA,{look:[-14,4],lid:blinkLid(0.25,t,4),mouthOpen:lip('liza',t),brow:'up',blush:true,tilt:-0.08*kh,walk:walk?lt*8+1.5:undefined,arms:kh>0.05?{l:sw({e:DOWN_L.e,w:DOWN_L.w},{e:[-150,300],w:[-70,70]},kh),r:{e:[100,420],w:[30,520]}}:null}),t);ctx.restore();vig(0.2);
 tag(23.7,t,'ПОСЛЕ УРОКОВ',540,170,'#FACC15');}
function B7(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/2.6),540,960);bgLanding(t);const kr=clamp((lt-1.3)/0.4,0,1);hero(540,2050,1050,P_(MAX,{back:true,arms:kr>0?{r:sw({e:DOWN_R.e,w:DOWN_R.w},{e:[170,300],w:[230,200]},kr)}:null}),t);ctx.restore();
 if(t>31.6&&t<32.4){const k=(t-31.6);ctx.fillStyle='#7FA0B4';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=60){ctx.fillStyle='rgba(255,255,255,0.05)';ctx.fillRect(x,0,30,H);}rr(380,760,320,400,30);F('#F4F2EE',8);circ(540,960,90);F('#E06A5A',7);const push=k>0.15&&k<0.45?10:0;const e=easeOut(k/0.15);ctx.save();ctx.translate(lerp(380,0,e),lerp(500,0,e)+push);ctx.scale(2.4,2.4);arm([[460,820],[360,620],[262,425]],60,'#3E5A3A',null,'fist',1,'#EEC6A4');ctx.save();ctx.translate(232,392);ctx.rotate(Math.atan2(425-620,262-360));rr(0,-10,70,20,10);F('#EEC6A4',3);ctx.restore();ctx.restore();}
 const vg=ctx.createRadialGradient(540,600,300,540,900,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,10,30,0.45)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 tag(29.9,t,'ВЕЧЕР · КВ. 47',540,170,'#B48AD9');
 if(t>31.7&&t<32.4){ctx.save();ctx.font='900 70px Montserrat, Inter, sans-serif';ctx.textAlign='center';ctx.lineWidth=12;ctx.strokeStyle=OL;ctx.strokeText('ДЗЫНЬ!',820,520);ctx.fillStyle='#FACC15';ctx.fillText('ДЗЫНЬ!',820,520);ctx.restore();}}
function B8(t,lt){const op=easeOut(lt/0.6);ctx.save();cam(lerp(1.0,1.12,lt/5.9),560,960);bgFlat(t);
 // дверной проём
 const kg=clamp((t-35.5)/0.25,0,1)*clamp((37.6-t)/0.3,0,1);hero(560,1900,1080,P_(KOVAL,{look:[-4,8],lid:blinkLid(0.35,t,5),mouthOpen:lip('koval',t),mouth:'smile',tilt:0.05*kg,arms:kg>0.05?{l:sw({e:DOWN_L.e,w:DOWN_L.w},{e:[-200,420],w:[-260-Math.sin(t*9)*40,470],h:'palm'},kg)}:null}),t);
 ctx.fillStyle='#6A3E28';ctx.fillRect(140,0,60,H);ctx.fillRect(900,0,60,H);ctx.fillRect(140,0,820,70);
 ctx.save();ctx.translate(200,70);ctx.scale(1-op*0.92,1);rr(0,0,700,1900,6);F('#6A3E28',6);ctx.restore();
 ctx.fillStyle='#5A6A7A';ctx.fillRect(0,0,140,H);ctx.fillRect(960,0,120,H);ctx.restore();vig(0.25);
 tag(32.6,t,'МАЙОР КОВАЛЬ',560,170,'#5AA0E8');tag(33.2,t,'ПАПА ЛИЗЫ',560,250,'#F28FA8');}
function B9(t,lt){const k=ease(lt/2.0);ctx.save();cam(2.3,560,1010);bgFlat(t);const kc=clamp((lt-1.2)/0.5,0,1);hero(560,1900,1080,P_(KOVAL,{look:[lerp(-4,0,k),lerp(8,14,k)],lid:lerp(0.35,0.55,k),mouth:k>0.5?'flat':'smile',brow:k>0.5?'angry':'calm',arms:kc>0?{l:sw({e:DOWN_L.e,w:DOWN_L.w},POSE.cross.l,kc),r:sw({e:DOWN_R.e,w:DOWN_R.w},POSE.cross.r,kc)}:null}),t);ctx.restore();
 ctx.fillStyle=`rgba(120,0,0,${0.15*k})`;ctx.fillRect(0,0,W,H);vig(0.45,'0,0,0');}
function B10(t,lt){const z=lerp(1.0,1.25,ease(lt/3.8));ctx.save();cam(z,lerp(540,620,ease(lt/3.8)),lerp(1100,1080,ease(lt/3.8)));bgDesk(t);folder(540,1120,1.2,t,clamp((t-43.4)/0.6,0,1));ctx.restore();
 {const kk=easeOut(clamp((t-42.9)/0.5,0,1));if(kk>0){ctx.save();ctx.translate(lerp(500,0,kk),lerp(600,0,kk));ctx.scale(2.0,2.0);arm([[600,980],[520,830],[440,690]],64,'#6E6A5E',null,'fist',1,'#E2B48E');ctx.save();ctx.translate(412,655);ctx.rotate(Math.atan2(690-830,440-520));rr(0,-10,72,20,10);F('#E2B48E',3);ctx.restore();ctx.restore();}}vig(0.5,'0,0,0');
 tag(41.5,t,'СТОЛ МАЙОРА',540,170,'#E85A4A');pulse(t,0.35);}
function B11(t,lt){ctx.save();cam(lerp(2.4,2.9,ease(lt/3)),560+Math.sin(t*30)*2,1000);bgFlat(t);hero(560,1900,1080,P_(KOVAL,{look:[0,10],lid:0.6,mouth:'flat',brow:'angry',mouthOpen:lip('koval',t)}),t);ctx.restore();
 ctx.fillStyle='rgba(120,0,0,0.22)';ctx.fillRect(0,0,W,H);vig(0.6,'0,0,0');pulse(t,0.35);}
function B12(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — ЗАВТРА',540,1110);
 ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('СЫН БАНДИТА · СЕРИЯ 1',540,1220);ctx.restore();}
const SC=[[0,B1],[3.2,B2],[7.2,B3],[10.3,B4],[15.3,B5],[23.6,B6],[29.8,B7],[32.4,B8],[38.3,B9],[41.4,B10],[45.6,B11],[48.6,B12]];
const SUBY=[1180,1060,1640,1180,1640,1180,1180,1640,1640,1700,1640,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];SC[i][1](t,lt);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ'],['700 72px Caveat','Отбой Папа 21'],['700 72px Caveat','abc 21']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
