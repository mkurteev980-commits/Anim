let LIPX={};
__LIB__
const VIKA={top:'#1E1E24',topT:'hoodie',bot:'#2A2630',shoe:'#E8E4DA',sneaker:true,hair:'#7A2E22',hairS:'long',skin:'#F0C9A8',iris:'#4A6A5A',lid:0.3,brow:'calm',mouth:'flat',lashes:true,lips:'#A8505A',wf:0.92};
const LEBED={top:'#2E2E34',topT:'jacket',leather:true,inner:'#E8E4DA',bot:'#24242A',shoe:'#141414',hair:'#C9A060',hairS:'pony',skin:'#EEC6A4',iris:'#4A6A8A',lid:0.45,brow:'angry',mouth:'flat',lashes:true,wf:0.95};
const MOM={top:'#6E4A6A',topT:'sweater',bot:'#2A2630',botT:'skirt',tights:'#3A3036',shoe:'#1E1A1E',hair:'#4A2E22',hairS:'bun',skin:'#F0C9A8',iris:'#3A5A4A',lid:0.35,brow:'calm',mouth:'smile',lashes:true,lips:'#A8505A',wf:0.92};
const LINES=[];
__SUBS__
// ---------- ФОНЫ СЕРИИ 2 ----------
function bgStation(){cached('station',()=>{const g=ctx.createLinearGradient(0,0,0,700);g.addColorStop(0,'#C9D8E8');g.addColorStop(1,'#E8E0D0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // навес
 P([[0,0],[W,0],[W,180],[0,240]]);F('#5A6A7A',6);for(let x=60;x<W;x+=200){S([[x,220],[x,1400]],18,OL);S([[x,220],[x,1400]],12,'#6A7A8A');}
 // вывеска и часы
 rr(230,280,620,110,10);F('#2B3F86',6);ctx.font='900 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('САНКТ-ПЕТЕРБУРГ',540,352);
 circ(940,330,70);F('#F4F2EE',6);S([[940,330],[940,280]],6);S([[940,330],[975,345]],6);
 // поезд
 rr(-40,460,W+80,560,30);F('#C62828',7);ctx.fillStyle='#8A1E1E';ctx.fillRect(-40,880,W+80,60);ctx.fillStyle='#F4F2EE';ctx.fillRect(-40,560,W+80,30);
 for(let x=10;x<W;x+=220){rr(x,620,170,170,14);F('#3A4A62',5);ctx.fillStyle='rgba(255,255,255,0.25)';P([[x+20,630],[x+70,630],[x+20,700]]);ctx.fill();}
 for(let x=0;x<W;x+=220){circ(x+40,1030,44);F('#2A2A2A',5);circ(x+180,1030,44);F('#2A2A2A',5);}
 rr(430,600,220,420,10);F('#8A1E1E',6);S([[540,600],[540,1020]],5);
 // перрон
 ctx.fillStyle='#9A948A';ctx.fillRect(0,1060,W,H-1060);ctx.fillStyle='#F2D23A';ctx.fillRect(0,1060,W,26);S([[0,1060],[W,1060]],6);
 for(let x=0;x<W;x+=120)S([[x,1086],[x-200,H]],3,'rgba(0,0,0,0.15)');
 // скамейка, урна, чемоданы
 rr(40,1340,330,30,8);F('#8A5A3A',4);rr(40,1290,330,30,8);F('#8A5A3A',4);S([[70,1370],[70,1450]],10);S([[340,1370],[340,1450]],10);
 rr(900,1330,90,140,10);F('#4A5A4A',5);
 [180,700,900].forEach((x,i)=>{S([[x,1060],[x,600]],0);});
});}
function sepia(a){ctx.fillStyle=`rgba(140,100,50,${a})`;ctx.fillRect(0,0,W,H);ctx.save();ctx.globalCompositeOperation='saturation';ctx.fillStyle=`rgba(128,128,128,${a})`;ctx.fillRect(0,0,W,H);ctx.restore();}
function bgStairs(){cached('stairs',()=>{ctx.fillStyle='#3A2E2A';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=60){ctx.fillStyle=(x/60)%2?'#46362F':'#40312B';ctx.fillRect(x,0,60,H);for(let y=30;y<H;y+=120){circ(x+30,y,8);ctx.fillStyle='rgba(200,160,100,0.18)';ctx.fill();}}
 // ступени по диагонали
 for(let i=0;i<12;i++){const x=-80+i*95,y=1880-i*120;rr(x,y,260,40,6);F('#8A5A3A',5);ctx.fillStyle='#5A3A26';ctx.fillRect(x,y+40,260,80);ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.strokeRect(x,y+40,260,80);}
 // перила
 S([[0,1700],[1080,380]],22,OL);S([[0,1700],[1080,380]],14,'#6A4A32');for(let i=0;i<12;i++){const x=40+i*90;S([[x,1700-x*1.222+20],[x,1700-x*1.222+200]],10,'#6A4A32');}
 // картины в коридоре
 rr(720,1200,220,170,8);F('#C9A24A',6);rr(736,1216,188,138,4);ctx.fillStyle='#5A7A9A';ctx.fill();P([[736,1354],[800,1260],[860,1320],[924,1240],[924,1354]]);ctx.fillStyle='#3E6A4A';ctx.fill();
 rr(80,300,200,240,8);F('#C9A24A',6);rr(96,316,168,208,4);ctx.fillStyle='#8A6A9A';ctx.fill();
});}
function photoWall(t){cached('pwall',()=>{ctx.fillStyle='#D8C8B0';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=90)for(let y=0;y<H;y+=90){ctx.save();ctx.translate(x+45,y+45);ctx.rotate(Math.PI/4);ctx.strokeStyle='rgba(150,110,80,0.25)';ctx.lineWidth=3;ctx.strokeRect(-18,-18,36,36);ctx.restore();}
 ctx.fillStyle='#8A5A3A';ctx.fillRect(0,1620,W,40);S([[0,1620],[W,1620]],5);ctx.fillStyle='#6A4A32';ctx.fillRect(0,1660,W,H-1660);
 rr(60,1480,200,140,10);F('#8A5A3A',5);plant(160,1480,1.0);});
 const frames=[[80,180,360,300,-0.05,0],[520,140,480,380,0.03,1],[120,620,300,380,0.04,2],[470,640,520,600,-0.02,3],[90,1120,330,300,0.03,4]];
 frames.forEach(([x,y,w,h,r,i])=>{ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(r);rr(-w/2,-h/2,w,h,6);F(i===3?'#C9A24A':'#2A2A2E',7);rr(-w/2+16,-h/2+16,w-32,h-32,4);ctx.fillStyle=['#9AC8E8','#F2C68A','#A8D8A0','#E8A8B8','#B8C8E8'][i];ctx.fill();
  ctx.save();rr(-w/2+16,-h/2+16,w-32,h-32,4);ctx.clip();const sc=h/380;
  if(i===0){circ(-w/2+60,-h/2+60,30);ctx.fillStyle='#FFE08A';ctx.fill();ctx.fillStyle='#3A7AB0';ctx.fillRect(-w/2,h/2-70,w,70);}
  hero(-48*sc*(i===2?0:1),h/2+620*sc,820*sc,Object.assign({},VIKA,{mouth:'smile',lid:0.25,look:[6,0],tilt:0.12}),0);
  if(i!==2)hero(60*sc,h/2+640*sc,860*sc,Object.assign({},SLAVA,{mouth:'grin',brow:'up',lid:0.3,look:[-6,0],tilt:-0.1}),0);
  ctx.restore();
  if(i===3){ctx.font='700 46px Caveat, cursive';ctx.fillStyle='#C62828';ctx.textAlign='center';ctx.fillText('Мы ♥',0,h/2-40);}
  ctx.restore();});
}
function kitchenTable(t){cached('ktab',()=>{ctx.fillStyle='#8A5A3A';ctx.fillRect(0,0,W,H);for(let y=0;y<H;y+=140){S([[0,y],[W,y]],5,'#5A3A26');for(let i=0;i<4;i++)S([[rnd(y+i)*W,y+30+i*25],[rnd(y+i)*W+200,y+32+i*25]],2,'rgba(60,30,15,0.35)');}
 // деньги
 for(let i=0;i<4;i++){ctx.save();ctx.translate(820+i*30,300+i*40);ctx.rotate(0.3-i*0.1);rr(-120,-60,240,120,6);F('#8ABF7A',4);circ(0,0,36);F('#6A9F5A',3);ctx.restore();}
 // кружка
 circ(170,330,90);F('#F4F2EE',6);circ(170,330,66);ctx.fillStyle='#4A2A1A';ctx.fill();P([[255,300],[310,300,310,360],[255,360]],false);ctx.lineWidth=18;ctx.strokeStyle=OL;ctx.stroke();
 // ключи
 circ(150,1640,36);ctx.lineWidth=10;ctx.strokeStyle='#C9A24A';ctx.stroke();rr(170,1630,140,22,6);F('#C9A24A',3);rr(300,1600,70,90,14);F('#1E1E24',4);
 // телефон
 ctx.save();ctx.translate(900,1600);ctx.rotate(-0.25);rr(-80,-150,160,300,24);F('#141418',5);rr(-66,-132,132,264,14);ctx.fillStyle='#22324A';ctx.fill();ctx.restore();
 // документ
 ctx.save();ctx.translate(540,1000);ctx.rotate(-0.06);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fillRect(-330,-440,680,920);rr(-340,-460,680,920,4);F('#F8F6F0',5);rr(-320,-440,680,920,4);ctx.fillStyle='rgba(0,0,0,0.0)';
 ctx.font='900 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('ДОГОВОР',0,-370);ctx.font='800 28px Montserrat, Inter, sans-serif';ctx.fillText('КУПЛИ-ПРОДАЖИ ДОЛИ',0,-325);ctx.fillText('ООО «ЗОРИН-СТРОЙ»',0,-285);
 for(let i=0;i<14;i++){ctx.fillStyle='rgba(30,30,30,0.35)';ctx.fillRect(-280,-230+i*36,500+rnd(i)*60,10);}
 ctx.font='700 26px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText('Продавец: Зорин О. А.',-280,320);ctx.fillText('Покупатель: Орлов В. С.',-280,362);
 S([[-280,420],[40,420]],3,'#141414');ctx.restore();});}
function signature(k){ctx.save();ctx.translate(540,1000);ctx.rotate(-0.06);ctx.beginPath();const n=Math.floor(40*k);for(let i=0;i<=n;i++){const u=i/40;const x=-270+u*300,y=405-Math.sin(u*18)*22-u*10;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.lineWidth=5;ctx.strokeStyle='#1E3A9A';ctx.stroke();ctx.restore();}
function bgHallway(){cached('hall2',()=>{ctx.fillStyle='#4A3E38';ctx.fillRect(0,0,W,H);for(let x=0;x<W;x+=70){ctx.fillStyle=(x/70)%2?'#52443D':'#4C3F39';ctx.fillRect(x,0,70,1500);}
 ctx.fillStyle='#6A4A32';ctx.fillRect(0,1500,W,H-1500);for(let x=0;x<W;x+=160)S([[x,1500],[x-80,H]],4,'rgba(0,0,0,0.25)');S([[0,1500],[W,1500]],6);
 // вешалка с куртками
 S([[60,520],[340,520]],14,OL);S([[60,520],[340,520]],8,'#8A5A3A');for(let i=0;i<3;i++){P([[90+i*90,540],[70+i*90,900],[150+i*90,900],[130+i*90,540]]);F(['#2A2A30','#6A2E2A','#3A4A5A'][i],4);}
 // обувь
 for(let i=0;i<4;i++){rr(60+i*80,1540,70,34,12);F(['#141414','#E8E4DA','#5A3A26','#141414'][i],4);}
 // зеркало, полка
 ell(900,700,110,170);F('#C9A24A',7);ell(900,700,92,152);ctx.fillStyle='#8AA8C0';ctx.fill();rr(800,920,200,30,6);F('#8A5A3A',4);
});}
function nightForest(t,run){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A1026');g.addColorStop(1,'#3A4A6E');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 circ(820,260,90);ctx.fillStyle='#E8E4D0';ctx.fill();const mg=ctx.createRadialGradient(820,260,80,820,260,300);mg.addColorStop(0,'rgba(232,228,208,0.35)');mg.addColorStop(1,'rgba(232,228,208,0)');ctx.fillStyle=mg;ctx.fillRect(400,0,680,700);
 for(let i=0;i<60;i++){circ(rnd(i)*W,rnd(i+9)*600,2);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}
 [[0.25,'#26304E',1150,55],[0.55,'#151C32',1350,85],[1.0,'#06080F',1650,125]].forEach(([sp,col,gy,w],L)=>{for(let i=-1;i<8;i++){const x=((i*260+rnd(i+L*10)*120-run*sp*600)%(W+520)+W+520)%(W+520)-260;const th=700+L*250+rnd(i+L*7)*200;ctx.fillStyle=col;ctx.fillRect(x-w*0.15,gy-th*0.4,w*0.3,H);for(let j=0;j<4;j++){const yb=gy-th*0.25-j*th*0.2,hw=w*(1.7-j*0.32);P([[x-hw,yb],[x,yb-th*0.38],[x+hw,yb]]);ctx.fill();}}});
 ctx.fillStyle='rgba(180,190,220,0.12)';ctx.fillRect(0,1350,W,250);ctx.fillStyle='#0A0E18';ctx.fillRect(0,1600,W,H-1600);}
function policeWindow(t){ctx.fillStyle='#E8E8EC';ctx.fillRect(0,0,W,H);ctx.fillStyle='#2B3F86';ctx.fillRect(0,1320,W,90);ctx.font='900 64px Montserrat, Inter, sans-serif';ctx.fillStyle='#F4F2EE';ctx.textAlign='center';ctx.fillText('ПОЛИЦИЯ',540,1390);
 S([[0,1300],[W,1300]],8,'#9AA0A8');rr(60,160,960,1100,60);ctx.fillStyle='#0E1018';ctx.fill();ctx.lineWidth=14;ctx.strokeStyle='#2A2C34';ctx.stroke();}


// ---------- НОВЫЕ ДВИЖЕНИЯ ----------
const MV={
 hips:()=>({l:{e:[-320,420],w:[-150,560],h:'fist'},r:{e:[320,420],w:[150,560],h:'fist'}}),
 up:(t)=>{const w=Math.sin(t*12)*45;return {l:{e:[-210,110],w:[-150+w,-95],h:'palm'},r:{e:[210,110],w:[150-w,-95],h:'palm'}};},
 run:(ph)=>{const s=Math.sin(ph);return {l:{e:[-150-s*40,430+s*40],w:[-90-s*60,560-s*110],h:'fist'},r:{e:[150-s*40,430-s*40],w:[90-s*60,560+s*110],h:'fist'}};},
 grabR:(k)=>({r:{e:[lerp(130,240,k),lerp(440,330,k)],w:[lerp(110,420,k),lerp(600,300,k)],h:'palm'},l:{e:[lerp(-130,60,k),lerp(440,360,k)],w:[lerp(-110,330,k),lerp(600,330,k)],h:'palm'}}),
 point:()=>({r:{e:[230,290],w:[420,220],h:'point'}}),
 panic:()=>({l:{e:[-240,250],w:[-95,70],h:'palm'},r:{e:[240,250],w:[95,70],h:'palm'}}),
};
function heroRot(x,y,Hh,o,t,ang,px){ctx.save();ctx.translate(x,y);ctx.rotate(ang);hero(px||0,0,Hh,o,t);ctx.restore();}
function capBox(t0,t,title,sub,col){const k=clamp((t-t0)/0.25,0,1);if(k<=0)return;ctx.save();ctx.globalAlpha=k;ctx.font='900 46px Montserrat, Inter, sans-serif';const w=Math.max(ctx.measureText(title).width,300)+90;rr(W/2-w/2,140,w,130,22);ctx.fillStyle='rgba(18,10,14,0.92)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=col;ctx.stroke();
 ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(title,W/2,204);ctx.font='700 28px Montserrat, Inter, sans-serif';ctx.fillStyle=col;ctx.fillText(sub,W/2,248);ctx.restore();}
// ---------- ДЕМО ----------
function D1(t,lt){const run=lt*2.4;ctx.save();cam(1.0,540,1000);nightForest(t,run);
 const ph=lt*11;hero(330,1700,900,Object.assign({},VIKA,{look:[12,0],lid:0.1,brow:'up',mouth:'o',walk:ph+1.2,stride:2.2,lean:0.12,arms:MV.run(ph+1.2)}),t);
 hero(680,1800,1000,Object.assign({},DANYA,{look:[12,0],lid:0.05,brow:'up',mouth:'o',walk:ph,stride:2.4,lean:0.14,arms:MV.run(ph)}),t);
 ctx.restore();vig(0.5);capBox(0,t,'ВЫ БЕЖИТЕ ЧЕРЕЗ ЛЕС','бег · руки ходят навстречу ногам','#E8C040');}
function D2(t,lt){ctx.save();cam(1.05,540,1100);nightForest(t,8.4);
 const f=ease(clamp(lt/0.5,0,1));ctx.save();ctx.translate(900,1800);rr(-160,-20,320,40,20);F('#4A3020',5);ctx.restore();
 heroRot(880,1820,820,Object.assign({},DANYA,{look:[0,10],lid:0,brow:'up',mouth:'o',arms:f<1?MV.panic():{l:{e:[-200,380],w:[-330,420],h:'palm'},r:{e:[200,380],w:[330,420],h:'palm'}}}),t,-f*1.45);
 ctx.restore();vig(0.5);capBox(3.5,t,'ДАНЯ ПАДАЕТ','нога зацепилась за корень','#F23B2E');if(lt<0.6&&lt>0.4){ctx.fillStyle='rgba(255,255,255,0.3)';ctx.fillRect(0,0,W,H);}}
function D3(t,lt){ctx.save();cam(1.05,540,1100);nightForest(t,8.4);const k=ease(clamp((lt-0.3)/1.2,0,1));
 heroRot(880,1820,820,Object.assign({},DANYA,{look:[-14,-6],lid:0.1,brow:'up',mouth:'o',arms:{l:{e:[-230,300],w:[-400,220],h:'palm'}}}),t,lerp(-1.45,0,k));
 hero(lerp(300,420,k),1820,800,Object.assign({},VIKA,{look:[14,6],lid:0.2,brow:'angry',mouth:'o',lean:lerp(0.22,0.05,k),arms:{r:{e:[230,lerp(400,330,k)],w:[400,lerp(440,240,k)],h:'palm'},l:{e:[-160,420],w:[-130,590]}}}),t);
 ctx.restore();vig(0.5);capBox(5.5,t,'ВИКА ПОДНИМАЕТ ЕГО','рывком — и бежать','#7AD07A');}
function D4(t,lt){ctx.save();cam(1.0,540,1000);nightForest(t,8.4);
 hero(380,1800,1000,Object.assign({},DANYA,{look:[Math.sin(t*2)*14,0],lid:0.15,brow:'sad',mouth:'o',lean:Math.sin(t*5)*0.02,arms:MV.hips(),seed:1}),t);
 hero(780,1780,960,Object.assign({},VIKA,{look:[16,-2],lid:0.2,brow:'angry',mouth:'flat',arms:MV.point(),turn:0.4}),t);
 ctx.restore();vig(0.5);capBox(7.5,t,'ВПЕРЕДИ — ФАРЫ','руки в боки · указывает','#5AA0FF');}
function D5(t,lt){ctx.save();cam(lerp(1.0,1.06,lt/2.5),540,1000);nightForest(t,8.4);ctx.fillStyle='#2A2C34';ctx.fillRect(0,1500,W,420);for(let x=0;x<W;x+=240){ctx.fillStyle='#E8E4DA';ctx.fillRect(x+((t*400)%240),1700,130,16);}
 const j=Math.abs(Math.sin(t*6))*30;hero(540,1840-j,1100,Object.assign({},DANYA,{look:[10,-4],lid:0,brow:'up',mouth:'o',arms:MV.up(t)}),t);
 hero(860,1820,940,Object.assign({},VIKA,{look:[10,-4],lid:0.1,brow:'up',mouth:'o',arms:MV.up(t+0.5)}),t);
 ctx.restore();const hl=clamp(lt/1.2,0,1);const g=ctx.createRadialGradient(W,1400,20,W,1400,1100*hl+100);g.addColorStop(0,`rgba(255,250,220,${0.7*hl})`);g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);vig(0.5);capBox(9.5,t,'ВЫ МАШЕТЕ МАШИНЕ','обе руки вверх · подпрыгивает','#5AA0FF');}
const SC=[[0,D1],[3.5,D2],[5.5,D3],[7.5,D4],[9.5,D5]];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];SC[i][1](t,lt);if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
