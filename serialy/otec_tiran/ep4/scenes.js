// ---------- ОТЕЦ-ТИРАН · СЕРИЯ 4 ----------
const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
cam=function(z,fx,fy){z=Math.max(z,1);const hx=W/2/z,hy=H/2/z;fx=clamp(fx,hx,W-hx);fy=clamp(fy,hy,H-hy);ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-fx,-fy);};
const GP=(x,y,Hh,l)=>[x+l[0]*Hh/1100,y+(l[1]-1100)*Hh/1100];
function backpack(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);ctx.scale(s,s);rr(-70,-40,140,170,30);F('#E06A8A',6);rr(-50,40,100,70,16);F('#C8507A',5);S([[-40,-40],[-30,-80],[30,-80],[40,-40]],8,'#3A2A3A');circ(30,70,8);F('#F2C83A',3);rr(-40,-10,80,8,4);ctx.fillStyle='rgba(255,255,255,0.4)';ctx.fill();ctx.restore();}
function piggy(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,0,80,60);F('#F6A0B8',6);circ(70,-10,26);F('#F6A0B8',5);ell(84,-8,12,9);ctx.fillStyle='#E07890';ctx.fill();P([[-30,-55],[-10,-80],[0,-52]]);F('#F6A0B8',4);circ(40,-24,5);ctx.fillStyle='#141414';ctx.fill();rr(-20,-62,40,8,3);ctx.fillStyle='#8A3A50';ctx.fill();[[-50,50],[-20,55],[20,55],[50,50]].forEach(([lx,ly])=>{rr(lx-10,ly-6,20,26,6);F('#F6A0B8',4);});ctx.restore();}
function chat(t,lt,sent,showHdr){// экран переписки
 rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);ctx.fillStyle='#F4F2F6';ctx.fill();
 rr(274,330,532,150,46);ctx.fillStyle='#E06A8A';ctx.fill();ctx.fillRect(274,420,532,60);circ(370,410,44);F('#F6D2B6',4);ctx.font='800 42px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('Мама ❤',430,425);
 const msg=['Завтра в 8.','Остановка у школы.','Я заберу тебя.'];const k=clamp(lt/2.6,0,1);const nchar=Math.floor(msg.join('').length*k);let c=0;
 const bx=sent?340:300;rr(bx,560,440,230,30);ctx.fillStyle=sent?'#9AD48A':'#E4E6EC';ctx.fill();ctx.font='700 38px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';msg.forEach((m,i)=>{const take=sent?m.length:Math.max(0,Math.min(m.length,nchar-c));c+=m.length;ctx.fillText(m.slice(0,take),bx+30,620+i*58);});
 ctx.font='700 28px Montserrat, Inter, sans-serif';ctx.fillStyle='#6A6A72';ctx.textAlign='right';ctx.fillText(sent?'Отправлено 23:51 ✓✓':'23:51',770,830);
 if(sent){rr(300,880,300,90,26);ctx.fillStyle='#E4E6EC';ctx.fill();ctx.font='700 34px Montserrat';ctx.fillStyle='#141414';ctx.textAlign='left';ctx.fillText('Хорошо 🥺',330,938);}
 glint(274,330,532,1160,t);}
function T1(t,lt){// ночь, телефон вибрирует под подушкой
 if(t>=4.2)return T1b(t,lt);
 ctx.save();cam(lerp(1.1,1.25,lt/4.2),520,1100);bgRoom(t,0);ctx.fillStyle='rgba(10,10,40,0.5)';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(790,1150);ctx.rotate(-Math.PI/2);girl(0,0,640,{pose:'clasp',look:t>0.9?[0,10]:[0,-10],lid:t<0.9?1:0,mouth:t>0.9?'o':'smile',tilt:0},t);ctx.restore();rr(330,1140,560,120,30);F('#5A6EA0',6);
 const v=Math.sin(t*60)*5;const g=ctx.createRadialGradient(600,1300,10,600,1300,300);g.addColorStop(0,'rgba(120,180,255,0.6)');g.addColorStop(1,'rgba(120,180,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);rr(540+v,1270,140,40,10);F('#141418',4);
 if(t>0.7&&t<2)motionArcs(610,1290,1,0,0.8,0.7);
 ctx.restore();vig(0.5);
 if(t<2.4){const k=easeOut(clamp(t/0.3,0,1))*clamp((2.4-t)/0.3,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 120px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('ОТЕЦ-ТИРАН',540,330);ctx.fillStyle='#fff';ctx.fillText('ОТЕЦ-ТИРАН',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 4',540,436);ctx.restore();}
 tag(2.5,t,'23:51',540,150,'#5AA0E8');}
function T1b(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.1,ease((t-4.2)/4.6)),540,900);chat(t,t-4.3,false);ctx.restore();
 ctx.save();cam(1,540,960);[[-1,300],[1,780]].forEach(([s,x])=>{ctx.save();ctx.translate(x,1650);ctx.rotate(-s*0.25);rr(-70,40,140,400,40);F('#C9A0D8',6);ctx.scale(2.4,2.4);palm(0,0,Math.PI,s,'#F6D2B6');ctx.restore();});ctx.restore();vig(0.45);dust(t,8);}
function T2(t,lt){// сборы рюкзака ночью
 ctx.save();cam(lerp(1.0,1.1,ease(lt/4.4)),540,1100);bgRoom(t,0);ctx.fillStyle='rgba(20,20,60,0.35)';ctx.fillRect(0,0,W,H);
 const lg=ctx.createRadialGradient(860,1150,20,860,1150,700);lg.addColorStop(0,'rgba(255,220,150,0.4)');lg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 const ph=(lt*1.6)%1,item=Math.floor(lt*1.6)%4;
 girl(420,1860,1000,{pose:'down',look:[10,8],lid:0.2,mouth:'o',lean:0.05,arms:{r:{e:[200,360],w:[lerp(260,420,ph),lerp(330,560,ph)],h:'palm'},l:{e:[-160,420],w:[-60,560],h:'fist'}}},t);
 rr(560,1600,400,60,10);F('#7A5A8A',6);rr(540,1660,440,220,14);F('#6A4A7A',6);
 backpack(800,1560,1.3,0.05);
 // летящие вещи
 const [hx,hy]=GP(420,1860,1000,[lerp(260,420,ph),lerp(330,560,ph)]);const ix=lerp(hx,800,ph),iy=lerp(hy,1520,ph)-Math.sin(ph*Math.PI)*160;ctx.save();ctx.translate(ix,iy);ctx.rotate(ph*5);
 if(item===0){rr(-50,-30,100,60,8);F('#2B6ABF',4);ctx.font='900 20px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ДНЕВНИК',0,8);}else if(item===1){P([[-60,-40],[60,-40],[50,40],[-50,40]]);F('#F2C83A',4);}else if(item===2){circ(0,0,36);F('#B07A4A',4);circ(-24,-28,14);F('#B07A4A',3);circ(24,-28,14);F('#B07A4A',3);}else{rr(-30,-50,60,100,10);F('#E8E4DA',4);}
 ctx.restore();if(ph>0.2&&ph<0.7)motionArcs(ix,iy,800-hx,1520-hy,0.9,0.6);
 ctx.restore();vig(0.45);dust(t,10);tag(9.0,t,'03:40',540,150,'#5AA0E8');}
function T3(t,lt){// коридор утром: Тёма
 ctx.save();cam(t<15.9?lerp(1.0,1.08,lt/2.7):lerp(1.1,1.2,ease(clamp((t-15.9)/6,0,1))),540,1050);bgHall(t);
 const gw=ease(clamp(lt/2.4,0,1));const stop=t>15.9;
 const give=t>19.4,took=t>20.4;
 girl(lerp(-100,330,gw),1860,980,{pose:'down',walk:gw<1?t*7:undefined,look:stop?[12,0]:[10,-4],lid:0.1,mouth:stop&&t<21?'o':'smile',shake:t>16.4&&t<18.8?1:0,
  arms:give&&!took?{r:{e:[200,380],w:[330,420],h:'palm'},l:{e:[-160,420],w:[-60,560],h:'fist'}}:{l:{e:[-160,420],w:[-90,600],h:'fist'},r:{e:[160,420],w:[90,600],h:'fist'}}},t);
 const [bx,by]=GP(lerp(-100,330,gw),1860,980,[-90,600]);backpack(bx-10,by+40,0.9,-0.1);
 const tp=ease(clamp((t-15.4)/0.5,0,1));
 if(tp>0){const tx=lerp(1200,780,tp);hero(tx,1880,760,Object.assign({},TEMA,{look:[-14,0],lid:0.05,brow:t>21.6?'calm':'up',mouth:'grin',mouthOpen:lip('T',t),lean:t<18.7?-0.05:0,
  arms:took?{l:{e:[-150,380],w:[-40,430],h:'palm'},r:{e:[150,380],w:[40,430],h:'palm'}}:(t<18.8?{r:{e:[200,300],w:[360,200],h:'point'},l:{e:[-200,380],w:[-200,250],h:'fist'}}:MV.chest())}),t);
  if(tp<1)motionArcs(tx+60,1500,-1,0,1.1,1-tp);}
 if(give){const p=took?GP(780,1880,760,[0,440]):GP(330,1860,980,[360,410]);const pp=took?[p[0],p[1]]:[lerp(p[0],GP(780,1880,760,[0,440])[0],clamp((t-19.6)/0.8,0,1)),p[1]-Math.sin(clamp((t-19.6)/0.8,0,1)*Math.PI)*60];piggy(pp[0],pp[1],0.9);}
 ctx.restore();vig(0.3);dust(t,10);tag(13.3,t,'07:40',540,150,'#F2C14E');}
function bgStop(t){cached('stop',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8AA4C8');g.addColorStop(0.6,'#C8D2E0');g.addColorStop(1,'#6A7488');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // школа вдали
 rr(560,640,520,420,4);F('#D8B48A',5);rr(560,600,520,50,4);F('#A85A3A',4);for(let r=0;r<3;r++)for(let c=0;c<5;c++){rr(590+c*96,680+r*120,60,80,4);F('#5A7AA8',3);}rr(720,560,200,60,8);F('#2B6ABF',4);ctx.font='900 30px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ШКОЛА №12',820,600);
 // деревья с осенней листвой
 [[90,780,'#E8902A'],[300,700,'#D8642A'],[470,820,'#F2B23A']].forEach(([x,y,c])=>{rr(x-14,y,28,400,6);F('#6A4A30',4);circ(x,y,130);F(c,6);circ(x-80,y+40,80);F(shade(c,0.9),5);circ(x+80,y+50,90);F(shade(c,1.05),5);});
 // дорога
 ctx.fillStyle='#4A4E58';ctx.fillRect(0,1180,W,300);for(let x=0;x<W;x+=180){rr(x,1320,100,14,4);ctx.fillStyle='#E8E4DA';ctx.fill();}
 ctx.fillStyle='#9A9AA4';ctx.fillRect(0,1480,W,440);for(let x=0;x<W;x+=120){S([[x,1480],[x,1920]],3,'rgba(0,0,0,0.15)');}
 // остановка
 rr(560,880,30,600,4);F('#3A3A44',4);rr(1000,880,30,600,4);F('#3A3A44',4);P([[520,880],[1080,880],[1060,840],[540,840]]);F('#2B6ABF',5);rr(600,900,240,420,6);F('#F4F2EE',5);rr(610,910,220,400,4);ctx.fillStyle='#F23B6A';ctx.fill();ctx.font='900 46px Montserrat';ctx.fillStyle='#fff';ctx.fillText('МОРОЖЕНОЕ',720,1080);circ(720,1180,60);ctx.fillStyle='#F2C83A';ctx.fill();
 rr(580,1360,440,30,6);F('#8A5A3A',4);rr(980,920,40,40,6);F('#F2C83A',3);ctx.font='900 26px Montserrat';ctx.fillStyle='#141414';ctx.fillText('А',1000,950);
 for(let i=0;i<8;i++){ell(rnd(i+60)*W,1560+rnd(i+61)*300,90,14);ctx.fillStyle='rgba(120,140,180,0.35)';ctx.fill();}});
 // падающие листья
 for(let i=0;i<14;i++){const y=((rnd(i+3)*H+t*(60+rnd(i)*50))%(H+60))-30,x=(rnd(i+4)*W+Math.sin(t*1.5+i)*50)%W;ctx.save();ctx.translate(x,y);ctx.rotate(t*2+i);ell(0,0,12,6);ctx.fillStyle=['#E8902A','#D8642A','#F2B23A'][i%3];ctx.fill();ctx.restore();}}
function car(x,y,s,winDown,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);P([[-330,0],[-330,-110],[-200,-125],[-130,-235],[150,-235],[220,-125],[330,-110],[330,0]]);F('#1A1A22',7);
 P([[-120,-222],[-10,-222],[-10,-135],[-185,-135]]);ctx.fillStyle='#2A3448';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();
 const wd=clamp(winDown,0,1);P([[10,-222],[140,-222],[200,-135],[10,-135]]);ctx.fillStyle='#2A3448';ctx.fill();ctx.stroke();
 [-200,200].forEach(wx=>{circ(wx,0,56);F('#0A0A0C',6);circ(wx,0,26);F('#8A8A90',4);});rr(300,-90,34,26,6);ctx.fillStyle='#F2E6A0';ctx.fill();glint(-185,-222,350,90,t);ctx.restore();}
function T4(t,lt){// остановка, подъезжает машина
 if(t>=30.4)return T4b(t,lt);
 ctx.save();cam(lerp(1.0,1.1,ease(lt/6)),540,1250);bgStop(t);
 // пролетающий автобус
 if(t>24.8&&t<26.2){const bx=lerp(1500,-700,(t-24.8)/1.4);rr(bx,1000,620,300,30);F('#F2C83A',7);for(let i=0;i<4;i++){rr(bx+40+i*140,1040,110,100,10);F('#5A7AA8',4);}circ(bx+120,1300,50);F('#141414',5);circ(bx+500,1300,50);F('#141414',5);motionArcs(bx+640,1150,1,0,1.4,0.8);}
 const cx=t<28.8?lerp(1700,700,ease(clamp((t-27.6)/1.2,0,1))):700;if(t>27.6)car(cx,1400,1.0,0,t);
 girl(280,1880,980,{pose:'down',look:t>27.6?[14,0]:[6,-4],lid:0.1,mouth:t>28.8?'o':'smile',arms:{l:{e:[-160,420],w:[-90,600],h:'fist'},r:{e:[160,420],w:[90,600],h:'fist'}}},t);
 const [bx,by]=GP(280,1880,980,[-90,600]);backpack(bx-10,by+40,0.9,-0.1);
 if(t>24.4&&t<26.6){ctx.font='900 36px Montserrat';}
 ctx.restore();vig(0.3);dust(t,8);tag(24.6,t,'07:55',540,150,'#F2C14E');}
function T4b(t,lt){// стекло опускается крупно
 const reveal=t>34.4;ctx.save();cam(reveal?lerp(1.0,1.12,ease(clamp((t-34.6)/4,0,1))):1.0,540,1000);bgStop(t);ctx.fillStyle='rgba(20,20,30,0.3)';ctx.fillRect(0,0,W,H);
 // дверь машины крупно
 rr(-40,520,1160,1500,40);F('#1A1A22',8);
 const wd=clamp((t-30.6)/2.6,0,1);
 ctx.save();ctx.beginPath();rr(80,600,920,700,30);ctx.clip();ctx.fillStyle='#2A2028';ctx.fillRect(80,600,920,700);
 if(t>31.5)dad(540,2050,1500,{pose:reveal&&t>38.0?'down':'phone',look:reveal?[0,2]:[0,8],lid:reveal?0.3:0.6,angry:reveal?0.9:0.3,squint:t>36,mouthOpen:lip('D',t),turn:reveal?0:0.3},t);
 // стекло
 ctx.fillStyle='rgba(40,52,72,0.92)';ctx.fillRect(80,600+wd*700,920,700);glint(80,600+wd*700,920,700,t);
 ctx.restore();rr(80,600,920,700,30);ctx.lineWidth=12;ctx.strokeStyle='#0A0A0E';ctx.stroke();
 rr(760,1420,160,40,14);F('#8A8A90',5);S([[80,1340],[1000,1340]],8,'#0A0A0E');
 if(t>30.6&&t<33.2)for(let i=0;i<3;i++)S([[140+i*360,600+wd*700+20],[200+i*360,600+wd*700+20]],5,'rgba(255,255,255,0.7)');
 ctx.restore();vig(0.45);if(t>35.3)pulse2(t,0.3);}
function T5(t,lt){// телефон в руке отца
 ctx.fillStyle='#14101A';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.15,ease(lt/4.4)),540,900);
 ctx.save();ctx.translate(540,1500);rr(-200,200,400,800,60);F('#3A4A5A',8);rr(-330,-60,660,300,120);F('#E3B08A',8);ctx.restore();
 chat(t,99,true);
 [[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F('#E3B08A',6);});rr(800,1100,80,200,36);F('#E3B08A',6);
 ctx.restore();vig(0.55);dust(t,8);if(t>43.6)pulse2(t,0.6);}
function T6(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 5 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ОТЕЦ-ТИРАН · СЕРИЯ 4',540,1220);ctx.restore();}
const SC=[[0,T1],[8.8,T2],[13.2,T3],[24.4,T4],[39.4,T5],[45.0,T6]];
const SUBY=[1700,1320,1320,1560,1700,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];if(t>=4.2&&t<8.8)SUB_Y=1700;if(t>=30.4&&t<39.4)SUB_Y=1640;drawSubs(t);}
