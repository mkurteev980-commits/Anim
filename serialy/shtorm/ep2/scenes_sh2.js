// ===== «ШТОРМОВОЕ ПРЕДУПРЕЖДЕНИЕ» · СЕРИЯ 2 — сцены =====
function mo(who,t){const LK={stas:'S',den:'D',vika:'V'};if(LK[who])return lip(LK[who],t);for(const [a,b] of (TALK2[who]||[]))if(t>a&&t<b)return 0.25+0.55*Math.abs(Math.sin(t*13));return 0;}
function wadeWater(y,t){ctx.fillStyle='rgba(30,58,96,0.9)';ctx.beginPath();ctx.moveTo(0,y);for(let x=0;x<=W;x+=20)ctx.lineTo(x,y+Math.sin(x*0.03+t*4)*10);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();for(let i=0;i<8;i++){const x=((i*160+t*120)%(W+200))-100;S([[x,y+30+i*30],[x+60,y+26+i*30]],3,'rgba(200,225,255,0.4)');}}
function titleS2(t){if(t>2.4)return;const k=easeOut(clamp(t/0.3,0,1))*clamp((2.35-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 82px Montserrat';ctx.lineWidth=16;ctx.strokeStyle='#141018';['ШТОРМОВОЕ','ПРЕДУПРЕЖДЕНИЕ'].forEach((s,i)=>{ctx.strokeText(s,540,170+i*92);ctx.fillStyle='#fff';ctx.fillText(s,540,170+i*92);});rr(330,300,420,84,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 58px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 2',540,362);ctx.restore();}
// ---------- 1. «Отдай телефон»
function A1(t,lt){atticBG(t,1.4,560,800);dk(0.45);const z=lerp(2600,2800,ease(lt/1.8));CUh(P_(DEN,{look:[0,1],brow:'angry',mouth:'flat',mouthOpen:mo('den',t),arms:{l:POSE.cross.l,r:{e:[230,340],w:[230,520],h:'palm'}}}),540,900,z,t);
 glow(540,1400,700,0.35,'150,200,255');titleS2(t);}
function A2(t,lt){atticBG(t,1.3,300,1000);const k=ease(clamp(lt/0.5,0,1));CUh(P_(YOU,{look:[-8,0],brow:'up',mouth:'flat',sweat:true,arms:{l:{e:[-190,340],w:[lerp(-90,-150,k),lerp(470,500,k)],h:'fist'},r:{e:[190,340],w:[lerp(90,150,k),lerp(470,500,k)],h:'fist'}},lean:-0.03*k}),540,880,2500,t);
 if(lt<0.5)motionArcs(820,1500,1,0,1,1-lt/0.5);}
function A3(t,lt){atticBG(t,1.3,640,1100);const nod=Math.max(0,Math.sin(clamp((lt-0.4)/1.2,0,1)*Math.PI*2))*6;CUh(P_(VIKA,{look:[10,nod*0.6],brow:'up',mouth:'flat',arms:POSE.cross}),540,880+nod,2450,t);}
function A4(t,lt){ctx.save();cam(lerp(1.1,1.2,ease(lt/2.8)),560,1050);bg2Attic(t);dk(0.3);
 hero(560,1880,1060,P_(DEN,{look:[0,0],brow:'angry',mouthOpen:mo('den',t),arms:POSE.cross}),t);
 hero(220,1930,980,P_(YOU,{look:[12,0],brow:'up',arms:MV.guard()}),t);hero(380,1920,880,P_(VIKA,{look:[12,0],brow:'up'}),t);hero(880,1930,1000,P_(STAS,{look:[-10,0],sweat:true,arms:MV.chest()}),t);ctx.restore();}
function A5(t,lt){atticBG(t,1.3,860,1050);const m=ease(clamp(lt/2.6,0,1));CUh(P_(STAS,{look:[-10,4],brow:'up',mouthOpen:mo('stas',t),sweat:true,arms:MV.chest(),lean:-0.04*m}),lerp(560,480,m)+Math.sin(t*30)*3,880,2450,t);}
// ---------- 2. окно, крыша
function A6(t,lt){ctx.save();cam(lerp(1.8,1.95,ease(lt/2.1)),540,700);bg2Attic(t);ctx.restore();dk(0.2);const o=ease(clamp((lt-0.8)/0.6,0,1));
 ctx.save();ctx.translate(540,820);ctx.scale(1,1);circ(0,0,330);ctx.fillStyle=grad(-330,330,[[0,'#0A1024'],[1,'#26324E']]);ctx.fill();ctx.save();circ(0,0,330);ctx.clip();rainFx(t,0.7,60);ctx.restore();
 ctx.rotate(-o*1.2);[[0],[Math.PI/2]].forEach(([a])=>{ctx.save();ctx.rotate(a);rr(-330,-18,660,36,8);F('#E8E0D0',5);ctx.restore();});ctx.restore();circ(540,820,330);ctx.lineWidth=40;ctx.strokeStyle='#E8E0D0';ctx.stroke();circ(540,820,350);ctx.lineWidth=8;ctx.strokeStyle='#141018';ctx.stroke();
 povHands2(lerp(300,380,o),1400,lerp(780,700,o),1380,YOU.top);}
function A7(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/2.6)),540,1000);bgRoof(t);const c=ease(clamp(lt/1.6,0,1));
 hero(lerp(250,420,c),lerp(1380,1290,c),760,P_(VIKA,{look:[10,0],brow:'up',walk:t*3,arms:MV.guard(),lean:-0.2}),t);hero(lerp(150,300,c),lerp(1430,1340,c),820,P_(YOU,{look:[12,4],brow:'up',walk:t*3,arms:MV.guard(),lean:-0.2}),t);ctx.restore();}
// ---------- 3. ПРАВИЛО 1 (быстрая вода)
const RW1=[16.9,18.8,21.0,22.1,24.3];
function rules1b(t){const a=t;rcard(70,240,330,290,(a-RW1[0])/0.35,a>RW1[2]?'no':'',icRapids);badge(78,248,'1',(a-RW1[0])/0.3);arrowR(450,385,(a-RW1[3]+0.1)/0.3);rcard(510,240,330,290,(a-RW1[3])/0.35,a>RW1[4]?'ok':'',icStick);}
function R1(t,lt){ctx.save();cam(lerp(1.0,1.1,ease(lt/7.2)),540,1000);bgFlood(t,false);ctx.restore();dk(0.3);rules1b(t);}
function R1b(t,lt){ctx.save();cam(1.5,540,1250);bgFlood(t,false);ctx.restore();const pr=Math.sin(lt*4)*0.5+0.5;
 ctx.save();ctx.translate(560,lerp(1100,1250,pr));ctx.rotate(0.3);rr(-16,-700,32,900,10);F('#9A6A3A',6);ctx.restore();for(let k=0;k<3;k++){const p=((lt*1.5+k/3)%1);ctx.save();ctx.globalAlpha=1-p;ell(620,1300,20+p*120,6+p*30);ctx.strokeStyle='rgba(220,235,255,0.9)';ctx.lineWidth=3;ctx.stroke();ctx.restore();}
 wadeWater(1320,t);povHands2(330,1500,700,1180+pr*80,YOU.top);rules1b(t);}
// ---------- 4. провод
function A8(t,lt){ctx.save();cam(1.05,540,1000);bgFlood(t,true);const w=ease(clamp(lt/1.8,0,1));
 hero(lerp(160,240,w),1700,900,P_(YOU,{look:[12,0],brow:'up',arms:MV.guard()}),t);hero(lerp(330,380,w),1720,820,P_(VIKA,{look:[12,0],brow:'up',mouthOpen:mo('vika',t),arms:{l:POSE.cross.l,r:{e:[230,280],w:[420,240],h:'palm'}}}),t);wadeWater(1300,t);ctx.restore();}
// ---------- 5. ПРАВИЛО 2 (провод)
const RW2=[27.9,31.7,32.5,32.7,33.6];
function R2(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/7.4)),540,1000);bgFlood(t,true);ctx.restore();dk(0.35);const a=t;
 rcard(70,240,330,290,(a-RW2[0])/0.35,a>RW2[1]?'no':'',icWireNear);badge(78,248,'2',(a-RW2[0]+0.6)/0.3);arrowR(450,385,(a-RW2[2])/0.3);rcard(510,240,330,290,(a-RW2[3])/0.35,a>RW2[4]?'ok':'',icWireAround);}
// ---------- 6. лес, оглядываешься, вершина
function A9(t,lt){ctx.save();cam(lerp(1.05,1.15,ease(lt/2.2)),540,1000);bg2Forest(t);const r=ease(clamp(lt/2.2,0,1));
 hero(lerp(380,600,r),lerp(1900,1500,r),lerp(980,760,r),P_(VIKA,{look:[6,-4],walk:t*6,arms:MV.run(t*6),brow:'up'}),t);hero(lerp(160,420,r),lerp(1980,1580,r),lerp(1080,840,r),P_(YOU,{look:[6,-4],walk:t*6+1,arms:MV.run(t*6+1),brow:'up'}),t);
 const f=ease(clamp((lt-0.75)/0.8,0,1));ctx.save();ctx.translate(920,1500);ctx.rotate(-f*1.3);bark(-30,-800,60,800,'#3A2A1E',9);ctx.restore();ctx.restore();}
function A10(t,lt){ctx.save();cam(lerp(1.6,1.8,ease(lt/2.1)),580,960);bgHill(t,0);ctx.restore();dk(0.1);CUh(P_(YOU,{look:[-12,6],brow:'up',mouth:'flat',sweat:true,arms:MV.chest()}),240,1500,1900,t);}
function A11(t,lt){ctx.save();cam(lerp(1.0,1.08,ease(lt/4.1)),540,1000);bgHill(t,0);hero(430,1500,700,P_(VIKA,{look:[10,0],brow:'up',arms:MV.chest()}),t);
 const pa={l:POSE.cross.l,r:{e:[150,330],w:[60,170],h:'palm'}};hero(620,1520,760,P_(YOU,{look:[-4,6],brow:'up',arms:pa}),t);const [px,py]=hXY(620,1520,760,pa.r.w);ph(px,py-14,0.69,lt>2.0?'#9FD3FF':'#2A3448');ctx.restore();
 card(540,330,420,120,(lt-1.4)/0.3,()=>{ctx.textAlign='center';ctx.font='900 50px Montserrat';ctx.fillStyle='#141012';ctx.fillText('📶 1 ПАЛОЧКА',0,18);});}
function A12(t,lt){atticBG(t,1.6,560,1300);dk(0.55);
 bigPh(230,430,620,1140,0,(x,y,w,h)=>{ctx.fillStyle='#0E1426';ctx.fillRect(x,y,w,h);ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font='800 34px Montserrat';ctx.fillText('‹  Дэн',x+30,y+80);S([[x,y+110],[x+w,y+110]],2,'rgba(255,255,255,0.15)');
  ctx.textAlign='center';ctx.font='700 26px Montserrat';ctx.fillStyle='#8A96B0';ctx.fillText('СЕЙЧАС, 02:41',x+w/2,y+180);
  const msg=['Стас у меня.','Вернитесь до','рассвета.','Одни.'];const shown=(lt-0.2)*13;let acc=0;rr(x+30,y+210,w-140,320,30);ctx.fillStyle='#2A3448';ctx.fill();ctx.textAlign='left';ctx.font='800 46px Montserrat';
  msg.forEach((s,i)=>{const n=clamp(Math.floor(shown-acc),0,s.length);ctx.fillStyle=i===3?'#FF6A5A':'#fff';if(n>0)ctx.fillText(s.slice(0,n),x+60,y+280+i*62);acc+=s.length+1;});
  rr(x+30,y+h-110,w-60,70,35);ctx.fillStyle='#1E2638';ctx.fill();});
 povHands2(250,1500,830,1500);}
function A13(t,lt){ctx.save();cam(1.6,580,960);bgHill(t,0);ctx.restore();dk(0.25);CUh(P_(VIKA,{look:[-4,10],brow:'up',mouth:'o',mouthOpen:mo('vika',t)*0.6,lid:0,arms:{l:POSE.cross.l,r:{e:[230,300],w:[380,330],h:'point'}}}),540,880,2450,t);}
function A14(t,lt){ctx.save();cam(lerp(1.3,1.5,ease(lt/1.5)),540,1170);bgHill(t,ease(clamp(lt/1.5,0,1)));ctx.restore();dk(0.15);if(lt>0.3)pulse(t,0.35);}
function S_END(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 3 — СКОРО',540,1110);ctx.font='700 36px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ШТОРМОВОЕ ПРЕДУПРЕЖДЕНИЕ · СЕРИЯ 2',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
const SC=SCX.map(([a,n])=>[a,eval(n)]);const SUBY=SYX;
function render(t){RT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();ctx.shadowColor='transparent';sfxWords(t);
 if(i>0&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
