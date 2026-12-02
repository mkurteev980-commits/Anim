let LIPX=__LIPX__;
const LESHA={top:'#2A3A6A',topT:'blazer',inner:'#F4F2EE',tie:'#C83A3A',bot:'#2A3A6A',shoe:'#2A1E18',hair:'#8A5A2A',hairS:'bowl',head:'long',nose:'pointy',skin:'#F6D8C0',iris:'#4A7AA8',lid:0.15,brow:'sad',mouth:'flat',ears:true,hat:'petushok',hatC:'#C83A3A',scarf:'#3A6AB0',wf:0.82,glasses:true};
const KIRZA={top:'#3A6A4A',topT:'jacket',inner:'#F4F2EE',stripes:'#F2C83A',bot:'#2A2A30',shoe:'#F4F2EE',sneaker:true,hair:'#5A3A22',hairS:'bowl',head:'egg',eyeS:'sleepy',nose:'big',skin:'#E8B890',iris:'#5A4A2A',brow:'calm',mouth:'grin',ears:true,hat:'petushok',hatC:'#2A6AB0',wf:1.05};
const BATON={top:'#8A6A3A',topT:'jacket',inner:'#F4F2EE',bot:'#2A2A30',shoe:'#3A2A1A',hair:'#7A3A1A',hairS:'sidepart',head:'long',eyeS:'narrow',nose:'pointy',skin:'#F4D0B4',iris:'#4A7AA8',brow:'angry',mouth:'smirk',ears:true,mustache:'#7A3A1A',scarf:'#C83A3A',wf:1.35};
const ZHORA={top:'#3A2A22',topT:'jacket',leather:true,inner:'#E8D8C0',bot:'#26262C',shoe:'#141414',hair:'#B8B4AC',hairS:'sidepart',head:'pear',eyeS:'sleepy',nose:'hook',skin:'#E0B090',iris:'#3A3A2A',brow:'calm',mouth:'smirk',mustache:'#B8B4AC',chain:true,wrinkles:true,hat:'kepka',hatC:'#6A4A2A',wf:1.3};
const MAMA={top:'#2E7A7A',topT:'cardigan',inner:'#F4E8E8',bot:'#5A3A4A',botT:'skirt',tights:'#C8A88A',shoe:'#3A2A2A',hair:'#9A3A22',hairS:'perm',head:'egg',nose:'round',skin:'#F4D0B4',iris:'#5A7A3A',lid:0.3,brow:'sad',mouth:'flat',lashes:true,lips:'#B0303A',earrings:true,wf:0.95};
const OTCHIM={top:'#4A5A6A',topT:'jacket',inner:'#9AB4C8',bot:'#2A3446',shoe:'#141414',cap:'police',hair:'#3A2A20',hairS:'short',head:'long',eyeS:'narrow',nose:'pointy',skin:'#E8BC98',iris:'#3A4A5A',brow:'angry',mouth:'flat',ears:true,mustache:true,stubble:true,chin:true,wf:1.1};
const TH1={top:'#2A2A30',topT:'jacket',inner:'#1A1A1E',bot:'#1E1E24',shoe:'#141414',hair:'#141210',hairS:'short',head:'square',eyeS:'narrow',nose:'big',skin:'#C89878',brow:'angry',mouth:'smirk',ears:true,hat:'ushanka',hatC:'#2A2A2A',furC:'#4A4A4A',wf:1.25,scarf:'#4A4A4A'};
const TH2={top:'#3A3030',topT:'jacket',leather:true,inner:'#1A1A1E',bot:'#1E1E24',shoe:'#141414',hair:'#2A2018',hairS:'short',head:'wide',eyeS:'dot',nose:'potato',skin:'#D8A880',brow:'angry',mouth:'grin',ears:true,hat:'kepka',hatC:'#1E1E22',wf:1.15,stubble:true};
const TH3={top:'#2A3444',topT:'jacket',inner:'#1A1A1E',bot:'#1E1E24',shoe:'#141414',hair:'#141210',hairS:'short',head:'pear',eyeS:'sleepy',nose:'hook',skin:'#E0B090',brow:'angry',mouth:'smirk',ears:true,hat:'petushok',hatC:'#1A1A1E',wf:1.05,scar:true};
let RT=0;const lip=(k)=>(LIPX[k]&&LIPX[k][Math.floor(RT*30)])||0;
const H_=(o,b)=>Object.assign({},b,o);
const HP=(x,y,Hh,l)=>[x+l[0]*Hh/1100,y+(l[1]-1100)*Hh/1100];
// ---------- ПОЗЫ ----------
function backOut(k){const c=1.9;k=clamp(k,0,1);return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);}
const PZ={
 down:{l:{e:[-150,440],w:[-80,600]},r:{e:[150,440],w:[80,600]}},
 pockets:{l:{e:[-170,440],w:[-110,620],h:'fist'},r:{e:[170,440],w:[110,620],h:'fist'}},
 hips:{l:{e:[-320,420],w:[-150,560],h:'fist'},r:{e:[320,420],w:[150,560],h:'fist'}},
 knuckA:{l:{e:[-170,420],w:[10,390],h:'fist'},r:{e:[170,410],w:[-10,370],h:'palm'}},
 knuckB:{l:{e:[-170,410],w:[-10,370],h:'palm'},r:{e:[170,420],w:[10,390],h:'fist'}},
 cross:{l:{e:[-140,430],w:[70,400]},r:{e:[140,450],w:[-60,425]}},
 shrug:{l:{e:[-220,400],w:[-330,280],h:'palm'},r:{e:[220,400],w:[330,280],h:'palm'}},
 windupL:{l:{e:[-120,380],w:[-30,290],h:'fist'},r:{e:[150,440],w:[80,600]}},
 punchL:{l:{e:[-330,320],w:[-560,300],h:'fist'},r:{e:[150,440],w:[80,600]}},
 point:{l:{e:[-150,440],w:[-80,600]},r:{e:[260,300],w:[430,250],h:'point'}},
 pointL:{l:{e:[-260,300],w:[-430,250],h:'point'},r:{e:[150,440],w:[80,600]}},
 reachL:{l:{e:[-260,420],w:[-430,500],h:'palm'},r:{e:[150,440],w:[80,600]}},
 grabL:{l:{e:[-250,380],w:[-400,420],h:'fist'},r:{e:[-120,400],w:[-300,440],h:'fist'}},
 shoveL:{l:{e:[-260,360],w:[-440,360],h:'palm'},r:{e:[-140,380],w:[-380,380],h:'palm'}},
 guard:{l:{e:[-190,300],w:[-95,135],h:'palm'},r:{e:[190,300],w:[95,135],h:'palm'}},
 nose:{l:{e:[-150,440],w:[-80,600]},r:{e:[150,360],w:[20,190],h:'fist'}},
 fistUp:{l:{e:[-150,440],w:[-80,600]},r:{e:[230,330],w:[200,180],h:'fist'}},
 slam:{l:{e:[-150,440],w:[-80,600]},r:{e:[240,450],w:[220,560],h:'fist'}},
 patR:{l:{e:[-150,440],w:[-80,600]},r:{e:[260,300],w:[420,230],h:'palm'}},
 pat:{l:{e:[-150,440],w:[-80,600]},r:{e:[-120,310],w:[-330,240],h:'palm'}},
 briefcase:{l:{e:[-150,440],w:[-90,610],h:'fist'},r:{e:[150,440],w:[80,600]}},
 thumbs:{l:{e:[-150,440],w:[-80,600]},r:{e:[220,380],w:[230,260],h:'fist'}},
 money:{l:{e:[-130,430],w:[-20,470],h:'palm'},r:{e:[130,430],w:[40,450],h:'fist'}},
 wheel:{l:{e:[-190,420],w:[-110,420],h:'fist'},r:{e:[190,420],w:[110,420],h:'fist'}},
 window:{l:{e:[-170,360],w:[-120,250],h:'palm'},r:{e:[170,360],w:[120,250],h:'palm'}},
};
function L2(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];}
function armsAt(keys,t){let i=0;for(let j=0;j<keys.length;j++)if(t>=keys[j][0])i=j;const [t0,p0]=keys[i];if(i===0&&t<t0)return PZ[p0];const prev=i>0?PZ[keys[i-1][1]]:PZ[p0],cur=PZ[p0],dur=keys[i][2]||0.42;
 const ke=backOut((t-t0)/dur),kw=backOut((t-t0-0.06)/dur);const o={};['l','r'].forEach(s=>{o[s]={e:L2(prev[s].e,cur[s].e,ke),w:L2(prev[s].w,cur[s].w,kw),h:(t-t0)/dur>0.4?cur[s].h:prev[s].h};});return o;}
const LINES=[
 [0.3,6.7,'ЗИМА ВОСЕМЬДЕСЯТ ДЕВЯТОГО.|МНЕ ЧЕТЫРНАДЦАТЬ, И Я *ОТЛИЧНИК.|НА НАШЕЙ УЛИЦЕ ЭТО ПОЧТИ *ПРИГОВОР.'],
 [7.25,12.0,'У ГАРАЖЕЙ МЕНЯ ВСТРЕТИЛИ *ТРОЕ.|ЗАБРАЛИ ВСЁ.|А ОЧКИ *РАСТОПТАЛИ В СНЕГ.'],
 [13.6,15.4,'«ЧЁ, ЛЁХА,|ОПЯТЬ *ОБУЛИ?»'],[16.05,18.5,'«*ПРИШИВАЙСЯ К НАШИМ.|СВОИХ *НЕ ТРОГАЮТ.»'],
 [20.05,27.15,'ВЕЧЕРОМ ОН ПРИВЁЛ МЕНЯ|В *ВИДЕОСАЛОН ДЯДИ ЖОРЫ.|ТАМ БЫЛО ТЕПЛО, ПАХЛО ЖВАЧКОЙ.|И ВСЕ ЗАМОЛКАЛИ,|КОГДА ВХОДИЛ *БАТОН.'],
 [27.9,31.3,'«ПРОВЕРКА ПРОСТАЯ.|БИТЬ БУДУТ — *НЕ ПАДАЙ.»'],
 [32.45,34.4,'Я *УПАЛ.|НО ПОДНЯЛСЯ.'],[34.75,35.9,'«*ПОЙДЁТ.»'],
 [36.5,39.75,'«С ЖОРОЙ СВЯЖЕШЬСЯ —|САМ ТЕБЯ *ЗАКРОЮ.|ПОНЯЛ?»'],
 [40.15,42.6,'ОТЧИМ СЛУЖИЛ В *МИЛИЦИИ.|Я ЕМУ ВЕРИЛ.'],
 [43.05,45.35,'А НОЧЬЮ Я УВИДЕЛ В ОКНО|ЕГО *ФУРАЖКУ.'],
 [45.85,48.9,'ОН СЕЛ В МАШИНУ *ДЯДИ ЖОРЫ.|И ПЕРЕСЧИТАЛ ПАЧКУ *ДЕНЕГ.'],
 [49.1,50.9,'«ПАЦАН ТВОЙ|К НАМ *ПРИБИЛСЯ.»'],[51.35,53.0,'«ЗНАЮ. *ПУСТЬ.»'],
];
__SUBS__
__FX__
// ===== ОЖИВЛЕНИЕ: моргание + дыхание =====
function cam(z,fx,fy){z=Math.max(z,1);const hx=W/2/z,hy=H/2/z;fx=clamp(fx,hx,W-hx);fy=clamp(fy,hy,H-hy);ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-fx,-fy);}
const _heroBase=hero;
hero=function(x,y,Hh,o,t){o=Object.assign({},o);const ph=((t||0)+x*0.0037)%3.3;if(ph<0.12&&(o.lid===undefined||o.lid<0.8))o.lid=1;o.tilt=(o.tilt||0)+Math.sin((t||0)*2.2+x*0.01)*0.012;return _heroBase(x,y+Math.sin((t||0)*2.2+x*0.01)*3*Hh/1100,Hh,o,t);};
const HITS=[[8.05,10],[11.1,8],[31.6,22],[39.45,14],[53.1,18],[26.3,6]];
const WORDS=[[8.05,'ТОЛЧОК!',300,640,'#F2D23A',-0.08],[10.0,'ДЗЫНЬ!',740,560,'#9AD4FF',0.08],[11.1,'ХРУСТЬ!',540,620,'#F23B2E',-0.06],[24.75,'ЧПОК!',780,620,'#F28AB4',0.1],[26.3,'СКРИП…',800,420,'#F2C83A',-0.06],[29.6,'ХРУСТ',800,520,'#F2D23A',0.06],[31.6,'БАМ!',360,560,'#F23B2E',-0.1],[32.15,'ПУФ',320,1500,'#E8ECF4',0.06],[39.45,'БАХ!',720,1180,'#F23B2E',0.08],[37.3,'ФЬЮЮ',300,420,'#E8ECF4',-0.06],[45.45,'ХЛОП',700,1240,'#9AD4FF',0.06],[47.5,'ШУРХ-ШУРХ',540,1500,'#7AD46A',-0.04]];
// ---------- ОБЩИЕ ДЕТАЛИ ----------
function snowFall(t,n,sp,big){for(let i=0;i<n;i++){const s=(big?6:2.5)+rnd(i+3)*(big?7:4);const y=((rnd(i+1)*H+t*sp*(0.6+s/10))%(H+40))-20;const x=(rnd(i+2)*W+Math.sin(t*1.3+i)*30+t*14)%W;circ(x,y,s);ctx.fillStyle=`rgba(255,255,255,${0.55+rnd(i)*0.4})`;ctx.fill();}}
function lampLight(x,y,r,a){const g=ctx.createRadialGradient(x,y,6,x,y,r);g.addColorStop(0,`rgba(255,224,150,${a})`);g.addColorStop(1,'rgba(255,224,150,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function lampPost(x,y,h){rr(x-7,y-h,14,h,3);F('#3A3A40',3);P([[x,y-h],[x+70,y-h-30],[x+80,y-h-20]],false);ctx.lineWidth=8;ctx.strokeStyle='#3A3A40';ctx.stroke();P([[x+50,y-h-24],[x+110,y-h-24],[x+96,y-h-4],[x+64,y-h-4]]);F('#4A4A52',3);ell(x+80,y-h,22,8);ctx.fillStyle='#FFE6A0';ctx.fill();}
function khrush(x,y,w,c,seed,t){rr(x,y,w,1400,0);F(c,5);for(let r=0;r<11;r++)for(let k=0;k<Math.floor(w/96);k++){const wx=x+22+k*96,wy=y+34+r*104,on=rnd(r*9+k+seed)>0.45;rr(wx,wy,58,70,3);ctx.fillStyle=on?['#F2C86A','#F2A85A','#E8D88A','#F2C86A'][(r+k+seed)%4]:'#2E3448';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();
 if(on&&rnd(r+k*7+seed)>0.5){P([[wx,wy],[wx+20,wy],[wx+8,wy+70],[wx,wy+70]]);ctx.fillStyle=['#C83A3A','#3A8A5A','#5A6AC8','#E87AA8'][(r*k+seed)%4];ctx.fill();}
 S([[wx+29,wy],[wx+29,wy+70]],2.5);if(rnd(r+k*3+seed)>0.75){rr(wx-8,wy+70,74,12,2);F('#6A6050',2);}
 if(rnd(r*5+k+seed)>0.86){rr(wx+8,wy+76,42,30,2);F('#D8D4CC',2);}}
 for(let r=0;r<11;r+=2){rr(x+w-60,y+20+r*104,40,16,2);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();}
 rr(x-6,y-14,w+12,22,2);F('#7A7468',3);}
function garages(y,cols,t){for(let i=0;i<cols.length;i++){const x=i*230-30;rr(x,y,220,240,4);F(cols[i],5);rr(x+20,y+30,85,200,2);F(shade(cols[i],0.85),3);rr(x+115,y+30,85,200,2);F(shade(cols[i],0.85),3);circ(x+108,y+130,6);ctx.fillStyle='#C8B04A';ctx.fill();
 P([[x-6,y],[x+226,y],[x+226,y-22],[x-6,y-22]]);F('#5A5A60',3);ell(x+110,y-24,130,14);ctx.fillStyle='#F4F6FA';ctx.fill();
 for(let k=0;k<5;k++){P([[x+20+k*44,y+2],[x+28+k*44,y+2],[x+24+k*44,y+22+rnd(i*5+k)*24]]);ctx.fillStyle='rgba(220,240,255,0.9)';ctx.fill();}}
 ctx.font='900 40px Montserrat';ctx.save();ctx.translate(60,y+150);ctx.rotate(-0.06);ctx.fillStyle='rgba(255,255,255,0.8)';ctx.fillText('КИРПИЧНЫЕ',0,0);ctx.restore();
 ctx.save();ctx.translate(500,y+120);ctx.rotate(0.05);ctx.font='900 34px Montserrat';ctx.fillStyle='rgba(242,200,58,0.85)';ctx.fillText('ЦОЙ ЖИВ',0,0);ctx.restore();
 ctx.save();ctx.translate(740,y+190);ctx.font='900 30px Montserrat';ctx.fillStyle='rgba(242,90,90,0.8)';ctx.fillText('СПАРТАК',0,0);ctx.restore();}
function drifts(y){ctx.fillStyle='#E4E8F2';ctx.fillRect(0,y,W,H-y);for(let i=0;i<9;i++){ell(rnd(i+80)*W,y+rnd(i+81)*60,140+rnd(i)*80,36+rnd(i+5)*20);ctx.fillStyle=i%2?'#F4F6FA':'#D4DAE8';ctx.fill();}
 for(let i=0;i<40;i++){ell(rnd(i+200)*W,y+60+rnd(i+201)*(H-y),18,5);ctx.fillStyle='rgba(150,165,200,0.35)';ctx.fill();}}
function swingSet(x,y){S([[x,y],[x+60,y-260],[x+120,y]],8,'#C83A3A');S([[x+300,y],[x+360,y-260],[x+420,y]],8,'#C83A3A');S([[x+60,y-260],[x+360,y-260]],8,'#2B7BE4');S([[x+170,y-260],[x+170,y-90]],3,'#3A3A40');S([[x+250,y-260],[x+250,y-90]],3,'#3A3A40');rr(x+160,y-96,100,16,4);F('#F2C83A',3);ell(x+210,y-98,52,8);ctx.fillStyle='#F4F6FA';ctx.fill();}
function zhiguli(x,y,s,c,snow){ctx.save();ctx.translate(x,y);ctx.scale(s,s);P([[-260,0],[-260,-80],[-160,-90],[-100,-170],[110,-170],[170,-90],[260,-80],[260,0]]);F(c,6);P([[-90,-160],[-10,-160],[-10,-96],[-150,-96]]);F('#3A4A60',4);P([[10,-160],[100,-160],[150,-96],[10,-96]]);F('#3A4A60',4);
 [-150,150].forEach(wx=>{circ(wx,0,46);F('#1A1A1E',5);circ(wx,0,22);F('#8A8A90',3);});rr(240,-70,24,20,4);F('#F2E6A0',3);rr(-264,-70,20,20,4);F('#C83A3A',3);
 if(snow){ell(0,-176,120,18);ctx.fillStyle='#F4F6FA';ctx.fill();ell(-200,-86,70,10);ctx.fill();ell(210,-86,60,10);ctx.fill();}ctx.restore();}
function barrelFire(x,y,t){rr(x-60,y-150,120,150,8);F('#6A4A3A',5);S([[x-60,y-110],[x+60,y-110]],5);S([[x-60,y-40],[x+60,y-40]],5);
 for(let i=0;i<5;i++){const fl=Math.sin(t*14+i*2)*16,hh=90+Math.sin(t*9+i)*30;P([[x-50+i*25,y-150],[x-38+i*25+fl,y-150-hh],[x-26+i*25,y-150]]);ctx.fillStyle=i%2?'#F2A23A':'#F2D23A';ctx.fill();}
 lampLight(x,y-200,320,0.35);for(let i=0;i<6;i++){const d=(t*0.8+i/6)%1;circ(x+Math.sin(t*3+i)*30,y-200-d*300,3);ctx.fillStyle=`rgba(255,200,90,${1-d})`;ctx.fill();}}
function dog(x,y,t,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const l=Math.sin(t*14)*14;ell(0,-60,70,30);F('#8A6A4A',4);circ(70,-90,26);F('#8A6A4A',4);P([[60,-112],[72,-140],[84,-110]]);F('#6A4A3A',3);[[-50,l],[-30,-l],[30,l],[50,-l]].forEach(([lx,d])=>S([[lx,-40],[lx+d,0]],8,'#6A4A3A'));S([[-68,-70],[-100,-100+Math.sin(t*20)*10]],7,'#8A6A4A');ctx.restore();}
function bird(x,y,t){S([[x-24,y-Math.abs(Math.sin(t*10))*14],[x,y],[x+24,y-Math.abs(Math.sin(t*10))*14]],5,'#1A1A1E');}
function crowWire(t){S([[0,300],[W,340]],3,'#1A1A22');[[220,307],[640,322]].forEach(([x,y],i)=>{ell(x,y-18,22,16);ctx.fillStyle='#141418';ctx.fill();circ(x+16+Math.sin(t*2+i)*3,y-34,11);ctx.fill();P([[x+24,y-36],[x+40,y-32],[x+24,y-30]]);ctx.fillStyle='#3A3A3A';ctx.fill();});}
// ---------- ФОНЫ ----------
function bgYard(t){cached('yard',()=>{const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#1A2040');g.addColorStop(0.6,'#4A4A78');g.addColorStop(1,'#B87A7A');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 circ(860,180,60);ctx.fillStyle='#F4F0DA';ctx.fill();for(let i=0;i<40;i++){circ(rnd(i+500)*W,rnd(i+501)*400,1.5+rnd(i)*2);ctx.fillStyle='#fff';ctx.fill();}
 khrush(-40,360,440,'#B0A898',1);khrush(420,300,380,'#C2B8A4',7);khrush(800,400,340,'#A89E8E',13);
 rr(0,1080,W,40,0);ctx.fillStyle='#5A5450';ctx.fill();
 garages(1150,['#5A7A4A','#8A4A3A','#4A5A8A','#7A7A5A','#6A4A6A']);drifts(1390);swingSet(620,1520);
 zhiguli(240,1560,0.75,'#E8D24A',true);lampPost(960,1430,640);
 ctx.fillStyle='rgba(60,50,40,0.5)';for(let i=0;i<4;i++)rr(420+i*30,1450,8,80,2),ctx.fill();});
 lampLight(1040,790,420,0.4+Math.sin(t*23)*0.03);
 [[470,474],[690,682],[140,786]].forEach(([x,y],i)=>{if(Math.sin(t*(3+i)+i*2)>0.7){rr(x,y,58,70,3);ctx.fillStyle='rgba(30,36,60,0.9)';ctx.fill();}});
 ctx.save();ctx.globalAlpha=0.9;const sx=(t*40)%(W+400)-200;rr(sx,1210-Math.sin(t*3)*3,0,0,0);ctx.restore();crowWire(t);}
function bgGarage(t,dark){cached('gar'+(dark?1:0),()=>{const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,dark?'#0E1226':'#202848');g.addColorStop(1,dark?'#3A3050':'#6A5A78');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 khrush(-80,240,520,'#8A8478',3);khrush(560,180,560,'#9A9282',9);
 rr(0,980,W,50,0);ctx.fillStyle='#4A4440';ctx.fill();
 for(let i=0;i<5;i++){const x=i*230-40;rr(x,1000,224,420,4);F(['#5A6A4A','#7A4A3A','#4A5A7A','#6A6A5A','#5A4A3A'][i],6);rr(x+18,1040,90,360,2);F(shade(['#5A6A4A','#7A4A3A','#4A5A7A','#6A6A5A','#5A4A3A'][i],0.82),3);rr(x+116,1040,90,360,2);F(shade(['#5A6A4A','#7A4A3A','#4A5A7A','#6A6A5A','#5A4A3A'][i],0.82),3);circ(x+112,1220,8);ctx.fillStyle='#C8B04A';ctx.fill();P([[x-6,1000],[x+230,1000],[x+230,970],[x-6,970]]);F('#4A4A52',3);ell(x+112,968,130,16);ctx.fillStyle='#F4F6FA';ctx.fill();
  for(let k=0;k<6;k++){P([[x+14+k*36,1002],[x+22+k*36,1002],[x+18+k*36,1030+rnd(i*7+k)*30]]);ctx.fillStyle='rgba(220,240,255,0.9)';ctx.fill();}}
 ctx.save();ctx.translate(40,1200);ctx.rotate(-0.05);ctx.font='900 64px Montserrat';ctx.fillStyle='rgba(255,255,255,0.75)';ctx.fillText('КИРПИЧНЫЕ',0,0);ctx.restore();
 ctx.save();ctx.translate(520,1320);ctx.rotate(0.04);ctx.font='900 48px Montserrat';ctx.fillStyle='rgba(242,200,58,0.85)';ctx.fillText('ЦОЙ ЖИВ',0,0);ctx.restore();
 ctx.save();ctx.translate(720,1130);ctx.font='900 40px Montserrat';ctx.fillStyle='rgba(242,90,90,0.8)';ctx.fillText('ВИТЯ + ОЛЯ',0,0);ctx.restore();
 rr(920,1260,100,150,6);F('#2A6A4A',4);rr(900,1250,140,20,4);F('#1A4A3A',3);for(let i=0;i<3;i++){rr(930+i*30,1230-i*6,24,30,3);F(['#E8E4DA','#C8A060','#7A7A80'][i],2);}
 drifts(1420);for(let i=0;i<5;i++){rr(80+i*190,1430+rnd(i)*20,60,14,4);ctx.fillStyle='rgba(120,90,60,0.5)';ctx.fill();}
 lampPost(860,1440,800);
 for(let i=0;i<5;i++){rr(rnd(i+90)*W,1600+rnd(i+91)*200,40,10,3);ctx.fillStyle='rgba(60,50,40,0.35)';ctx.fill();}});
 lampLight(940,630,460,(dark?0.5:0.35)+(Math.sin(t*31)>0.92?-0.25:0));}
function bgSalon(t){cached('salon',()=>{ctx.fillStyle='#4A2A24';ctx.fillRect(0,0,W,H);
 for(let y=0;y<1500;y+=44)for(let x=-((y/44)%2)*50;x<W;x+=100){rr(x+3,y+3,94,38,3);ctx.fillStyle=['#7A3A2A','#6A3424','#8A4432'][(x/100+y/44|0)%3&3]||'#7A3A2A';ctx.fill();}
 // плакаты
 [[60,240,'КАРАТЭ','ТИГР','#F2C83A','#C83A3A',-0.05],[300,200,'ЖЕЛЕЗНЫЙ','КУЛАК','#3AB0E8','#1A2A5A',0.04],[820,230,'НИНДЗЯ','ВОЗВРАТ','#F23B6A','#2A1A2A',0.06]].forEach(([x,y,a,b,c1,c2,r])=>{ctx.save();ctx.translate(x+90,y+130);ctx.rotate(r);rr(-90,-130,180,260,4);F(c2,4);circ(0,-30,54);ctx.fillStyle=c1;ctx.fill();P([[-40,40],[0,-60],[40,40]]);ctx.fillStyle='#141418';ctx.fill();ctx.font='900 30px Montserrat';ctx.fillStyle=c1;ctx.textAlign='center';ctx.fillText(a,0,80);ctx.fillText(b,0,114);rr(-10,-140,20,20,2);ctx.fillStyle='rgba(240,230,180,0.8)';ctx.fill();ctx.restore();});
 // вывеска
 rr(560,120,240,90,10);F('#141418',4);ctx.font='900 44px Montserrat';ctx.fillStyle='#F23B6A';ctx.textAlign='center';ctx.fillText('ВИДЕО',680,180);
 rr(600,540,160,70,6);F('#F4F2EE',3);ctx.font='800 26px Montserrat';ctx.fillStyle='#2A2A30';ctx.fillText('ВХОД 1 РУБ',680,585);
 // стойка Жоры
 rr(40,1060,420,380,6);F('#6A4A2A',6);rr(30,1040,440,40,6);F('#8A6A3A',5);
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){rr(60+i*96,700+j*110,80,100,4);F(['#1A1A1E','#2A2A30'][(i+j)%2],3);rr(66+i*96,716+j*110,68,40,2);ctx.fillStyle=['#F2C83A','#E85A5A','#5AB0E8','#7AD46A','#F28AB4'][(i*3+j)%5];ctx.fill();}
 rr(40,1040,440,10,0);ctx.fillStyle='rgba(0,0,0,0.2)';ctx.fill();
 // телевизор
 rr(600,720,400,320,20);F('#5A4A3A',7);rr(980,760,10,40,3);rr(640,1040,320,40,6);F('#2A2A30',4);rr(640,1080,320,60,6);F('#3A3A40',4);ctx.font='800 18px Montserrat';ctx.fillStyle='#C8C8D0';ctx.fillText('ЭЛЕКТРОНИКА',800,1118);rr(650,1140,20,260,4);F('#3A2A20',3);rr(930,1140,20,260,4);F('#3A2A20',3);
 // скамейки
 ctx.fillStyle='#1A1010';ctx.fillRect(0,1500,W,H-1500);});
 // экран
 ctx.save();rr(630,750,340,250,14);ctx.clip();const ph=Math.floor(t*6)%4;ctx.fillStyle=['#2A3A8A','#8A2A3A','#2A6A4A','#3A2A6A'][ph];ctx.fillRect(630,750,340,250);
 const kx=800+Math.sin(t*8)*60;circ(kx-60,840,22);ctx.fillStyle='#141418';ctx.fill();rr(kx-74,862,28,80,8);ctx.fill();S([[kx-60,880],[kx-10+Math.sin(t*16)*30,860]],10,'#141418');circ(kx+60,846,22);ctx.fill();rr(kx+46,868,28,80,8);ctx.fill();S([[kx+56,940],[kx+20,960+Math.cos(t*16)*20]],10,'#141418');
 for(let i=0;i<12;i++){ctx.fillStyle=`rgba(255,255,255,${0.08*rnd(i+Math.floor(t*20))})`;ctx.fillRect(630,750+rnd(i*3+Math.floor(t*20))*250,340,3);}ctx.restore();
 const g=ctx.createRadialGradient(800,900,40,800,900,700);g.addColorStop(0,`rgba(120,160,255,${0.22+Math.sin(t*30)*0.05})`);g.addColorStop(1,'rgba(120,160,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // дым
 for(let i=0;i<5;i++){const d=(t*0.12+i/5)%1;ell(200+i*180+Math.sin(t+i)*40,700-d*400,120+d*60,40);ctx.fillStyle=`rgba(200,200,220,${0.08*(1-d)})`;ctx.fill();}}
function salonHeads(t,turn,y0){for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=120+i*210+r*90,y=y0+r*170,tw=turn*(x<700?1:-1)*0.3;ctx.save();ctx.translate(x,y);ctx.rotate(tw+Math.sin(t*2+i)*0.03);
 rr(-90,10,180,200,50);ctx.fillStyle=['#3A4A6A','#5A3A3A','#3A5A4A','#4A4A52','#6A5A3A'][(i+r)%5];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();circ(0,-40,60);F(['#2A2018','#5A3A22','#8A6A3A','#141210'][(i*2+r)%4],4);
 if((i+r)%3===0){ell(0,-70,64,40);F(['#C83A3A','#2B7BE4','#3A3A3A'][(i+r)%3],4);circ(0,-110,14);ctx.fillStyle='#F4F2EE';ctx.fill();}ctx.restore();}
 rr(0,y0+120,W,60,6);F('#6A4A2A',5);rr(0,y0+290,W,60,6);F('#6A4A2A',5);}
function bgKitchen(t){cached('kitchen',()=>{ctx.fillStyle='#E8D8A8';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=90)for(let y=0;y<1300;y+=90){const ox=((y/90)%2)*45;P([[x+ox,y],[x+ox+16,y+16],[x+ox,y+32],[x+ox-16,y+16]]);ctx.fillStyle='rgba(180,120,60,0.35)';ctx.fill();circ(x+ox+45,y+45,5);ctx.fillStyle='rgba(60,120,140,0.35)';ctx.fill();}
 ctx.fillStyle='#DCE8E4';ctx.fillRect(0,1060,W,300);for(let x=0;x<W;x+=60)for(let y=1060;y<1360;y+=60){ctx.lineWidth=2;ctx.strokeStyle='rgba(120,140,140,0.5)';ctx.strokeRect(x,y,60,60);}
 // окно с морозом
 rr(380,200,420,520,8);F('#F4F2EE',8);rr(400,220,380,480,4);ctx.fillStyle='#1A2448';ctx.fill();S([[590,220],[590,700]],10,'#F4F2EE');S([[400,420],[780,420]],10,'#F4F2EE');
 for(let i=0;i<14;i++){const a=rnd(i)*6.28,cx=i<7?410:770,cy=230+rnd(i+1)*460;S([[cx,cy],[cx+Math.cos(a)*60*(i<7?1:-1)*Math.sign(Math.cos(a)||1),cy+Math.sin(a)*60]],4,'rgba(220,240,255,0.7)');}
 for(let i=0;i<8;i++){circ(420+rnd(i+30)*340,240+rnd(i+31)*160,3);ctx.fillStyle='#F2C86A';ctx.fill();}
 rr(360,180,460,30,6);F('#C8A070',4);P([[370,200],[460,200],[440,740],[360,740]]);F('#E87A6A',4);P([[810,200],[720,200],[740,740],[820,740]]);F('#E87A6A',4);
 for(let i=0;i<6;i++){circ(400,260+i*80,10);circ(780,260+i*80,10);ctx.fillStyle='#F4F2EE';ctx.fill();}
 rr(380,720,420,30,4);F('#F4F2EE',4);rr(420,680,60,50,6);F('#C86A3A',3);circ(450,660,30);F('#3A8A4A',3);rr(700,690,40,40,4);F('#F2C83A',3);
 // календарь
 rr(80,260,200,260,4);F('#F4F2EE',4);rr(80,260,200,80,4);ctx.fillStyle='#C83A3A';ctx.fill();ctx.font='900 34px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('1989',180,315);for(let r=0;r<4;r++)for(let c=0;c<5;c++){ctx.font='700 20px Montserrat';ctx.fillStyle=c===4?'#C83A3A':'#2A2A30';ctx.fillText(String(r*5+c+4),105+c*38,380+r*36);}
 // радио, полка
 rr(860,300,180,24,4);F('#8A6A3A',3);rr(880,220,140,80,10);F('#6A3A2A',4);circ(920,260,22);F('#D8C8A0',3);rr(950,240,56,40,4);F('#2A2A30',3);
 for(let i=0;i<3;i++){rr(870+i*56,340,40,70,6);F(['#F4F2EE','#C83A3A','#3A6AB0'][i],3);}
 // плита, холодильник
 rr(780,1000,280,420,8);F('#F4F2EE',6);for(let i=0;i<4;i++){circ(840+(i%2)*120,1040+(i>1?0:0),0);}rr(780,1000,280,50,8);F('#E0DCD4',4);[840,980].forEach(x=>{ell(x,1000,50,12);F('#2A2A30',3);});rr(810,1100,220,200,6);F('#D8D4CC',4);rr(830,1120,180,30,4);F('#2A2A30',2);
 rr(20,620,260,800,30);F('#F4F2EE',6);rr(20,900,260,8,0);ctx.fillStyle=OL;ctx.fill();rr(230,700,20,140,6);F('#C8C8D0',3);rr(230,940,20,140,6);F('#C8C8D0',3);ctx.font='900 30px Montserrat';ctx.fillStyle='#8A8A90';ctx.fillText('ЗИЛ',150,680);
 [[60,760,'#F2C83A'],[150,800,'#C83A3A'],[90,840,'#3A8A4A']].forEach(([x,y,c])=>{circ(x,y,14);F(c,2);});
 // пол
 ctx.fillStyle='#8A5A3A';ctx.fillRect(0,1420,W,H-1420);for(let x=0;x<W;x+=80)for(let y=1420;y<H;y+=80){if(((x+y)/80)%2<1){ctx.fillStyle='#A87A4A';ctx.fillRect(x,y,80,80);}}});
 // чайник со свистком и пар
 ctx.save();ctx.translate(980,960);ell(0,0,70,56);F('#3A8AC8',5);rr(-20,-70,40,20,6);F('#2A2A30',3);S([[50,-10],[100,-40]],12,'#3A8AC8');ctx.restore();
 for(let i=0;i<5;i++){const d=(t*0.7+i/5)%1;circ(1090-d*60+Math.sin(t*4+i)*14,900-d*260,14+d*26);ctx.fillStyle=`rgba(255,255,255,${0.5*(1-d)})`;ctx.fill();}
 // лампа качается
 const sw=Math.sin(t*1.6)*0.08;ctx.save();ctx.translate(560,0);ctx.rotate(sw);S([[0,0],[0,140]],4);P([[-90,200],[-60,140],[60,140],[90,200]]);F('#F2A23A',4);ctx.restore();
 const lx=560+Math.sin(sw)*200;const g=ctx.createRadialGradient(lx,260,20,lx,500,900);g.addColorStop(0,'rgba(255,220,140,0.3)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // часы
 circ(170,620,50);F('#F4F2EE',4);const m=t*0.6;S([[170,620],[170+Math.sin(m)*36,620-Math.cos(m)*36]],4);S([[170,620],[170+Math.sin(2.2)*24,620-Math.cos(2.2)*24]],5);}
function kitchenTable(y){rr(160,y,760,40,8);F('#E8E4DA',5);for(let x=170;x<910;x+=50)for(let k=0;k<1;k++){ctx.fillStyle='rgba(200,60,60,0.35)';ctx.fillRect(x,y+4,25,32);}P([[160,y+40],[920,y+40],[940,y+260],[140,y+260]]);F('#F4F2EE',5);for(let x=150;x<930;x+=56){ctx.fillStyle='rgba(200,60,60,0.3)';ctx.fillRect(x,y+40,28,220);}for(let yy=y+60;yy<y+260;yy+=56){ctx.fillStyle='rgba(200,60,60,0.25)';ctx.fillRect(145,yy,790,28);}}
function bgNightRoom(t){cached('nroom',()=>{ctx.fillStyle='#141A34';ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=120){rr(x,0,4,H,0);ctx.fillStyle='rgba(255,255,255,0.03)';ctx.fill();}
 // ковёр на стене
 rr(20,240,280,560,10);F('#6A2A3A',5);for(let i=0;i<6;i++){P([[160,290+i*86],[220,330+i*86],[160,370+i*86],[100,330+i*86]]);F('#B8863A',3);}
 // постер
 rr(820,260,220,300,4);F('#1A1A1E',4);ctx.font='900 46px Montserrat';ctx.fillStyle='#F23B2E';ctx.textAlign='center';ctx.fillText('КИНО',930,330);circ(930,440,70);ctx.fillStyle='#2A2A30';ctx.fill();
 // окно
 rr(300,320,500,760,8);F('#E8E4DA',8);rr(320,340,460,720,4);ctx.fillStyle='#0A1028';ctx.fill();
 for(let i=0;i<30;i++){circ(330+rnd(i)*440,350+rnd(i+1)*700,1.5);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}
 S([[550,340],[550,1060]],10,'#E8E4DA');S([[320,680],[780,680]],10,'#E8E4DA');
 rr(280,1060,540,40,4);F('#E8E4DA',4);rr(300,1100,500,180,4);F('#C8C0B0',4);for(let i=0;i<6;i++)S([[320+i*80,1110],[320+i*80,1270]],5,'#A8A090');
 // стол, лампа, книги
 rr(0,1280,W,640,0);ctx.fillStyle='#2A2030';ctx.fill();rr(830,1180,250,40,4);F('#5A3A2A',4);for(let i=0;i<4;i++){rr(850+i*44,1100-i*4,36,80+i*4,3);F(['#C83A3A','#3A6AB0','#F2C83A','#3A8A4A'][i],2);}});
 // мороз по краям окна
 for(let i=0;i<10;i++){circ(330+rnd(i+50)*40,350+rnd(i+51)*700,30+rnd(i)*30);ctx.fillStyle='rgba(200,220,255,0.08)';ctx.fill();circ(770-rnd(i+60)*40,350+rnd(i+61)*700,30+rnd(i)*30);ctx.fill();}}
function outsideNight(t,carIn,dome,cap){// вид из окна вниз во двор
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A0E22');g.addColorStop(1,'#1E2440');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 cached('outN',()=>{khrush(-60,100,300,'#3A3A48',21);khrush(820,140,320,'#3A3A48',27);ctx.fillStyle='rgba(10,14,34,0.4)';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#C8D0E4';ctx.fillRect(0,1100,W,H-1100);for(let i=0;i<8;i++){ell(rnd(i+300)*W,1100+rnd(i+301)*700,180,40);ctx.fillStyle='#B0B8D0';ctx.fill();}
  lampPost(320,1500,700);rr(560,1140,8,0,0);for(let i=0;i<20;i++){ell(rnd(i+400)*W,1200+rnd(i+401)*600,14,5);ctx.fillStyle='rgba(60,70,100,0.4)';ctx.fill();}});
 lampLight(400,800,620,0.55);const lg=ctx.createRadialGradient(400,1500,20,400,1500,500);lg.addColorStop(0,'rgba(255,224,150,0.35)');lg.addColorStop(1,'rgba(255,224,150,0)');ctx.fillStyle=lg;ctx.fillRect(0,1000,W,900);
 // «Волга»
 ctx.save();ctx.translate(620,1480);ctx.scale(1.3,1.3);P([[-280,0],[-280,-90],[-170,-100],[-110,-190],[120,-190],[180,-100],[280,-90],[280,0]]);F('#141418',6);
 P([[-100,-180],[-8,-180],[-8,-106],[-160,-106]]);ctx.fillStyle=dome?'#F2D88A':'#2A3048';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();P([[8,-180],[110,-180],[160,-106],[8,-106]]);ctx.fillStyle=dome?'#F2D88A':'#2A3048';ctx.fill();ctx.stroke();
 if(dome){circ(-50,-150,18);ctx.fillStyle='#1A1410';ctx.fill();rr(-66,-174,32,12,4);ctx.fillStyle='#4A3A2A';ctx.fill();if(cap){circ(60,-150,18);ctx.fillStyle='#1A1410';ctx.fill();rr(38,-176,46,16,4);ctx.fillStyle='#2A3446';ctx.fill();S([[38,-164],[84,-164]],3,'#C83A3A');}}
 [-160,160].forEach(wx=>{circ(wx,0,48);F('#0A0A0C',5);circ(wx,0,22);F('#6A6A70',3);});rr(258,-76,30,22,6);ctx.fillStyle='#F2E6A0';ctx.fill();
 ell(0,-196,130,16);ctx.fillStyle='#D8E0F0';ctx.fill();const hl=ctx.createLinearGradient(290,-70,800,-70);hl.addColorStop(0,'rgba(255,240,180,0.5)');hl.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=hl;P([[290,-80],[700,-160],[700,40],[290,-50]]);ctx.fill();ctx.restore();}
// ---------- СЦЕНЫ ----------
function U1(t,lt){// двор, Лёша идёт из школы
 ctx.save();cam(lerp(1.0,1.1,ease(lt/6.8)),540,1200);bgYard(t);
 dog(lerp(-120,1200,lt/6.8),1470,t,0.55);
 const wk=lt<5.2,x=lerp(140,520,clamp(lt/5.2,0,1));
 hero(x,1880,900,H_({look:wk?[10,4]:[0,6],walk:wk?lt*6.5:undefined,stride:0.7,brow:'sad',mouth:'flat',arms:armsAt([[0,'briefcase']],lt)},LESHA),t);
 const [hx,hy]=HP(x,1880,900,[-90,640]);rr(hx-70,hy,140,100,10);F('#6A3A2A',5);rr(hx-20,hy-16,40,20,6);F('#4A2A1A',3);rr(hx-60,hy+30,120,10,3);ctx.fillStyle='#C8A04A';ctx.fill();
 // дети с санками на фоне
 const sx=lerp(1100,700,lt/6.8);rr(sx-50,1530,100,20,6);F('#C83A3A',3);hero(sx+60,1540,300,H_({look:[-10,0],walk:lt*8,mouth:'grin',hat:'ushanka',hatC:'#3A6AB0',furC:'#E8E4DA',top:'#E85A3A',topT:'jacket',bot:'#2A2A30'},KIRZA),t);
 snowFall(t,90,140,false);ctx.restore();snowFall(t,14,260,true);vig(0.4,'10,10,40');
 if(t<2.6){const k=easeOut(clamp(t/0.4,0,1))*clamp((2.6-t)/0.3,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 120px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('УЛИЦА',540,360);ctx.fillStyle='#fff';ctx.fillText('УЛИЦА',540,360);rr(360,400,360,90,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 70px Montserrat';ctx.fillStyle='#fff';ctx.fillText('1989',540,470);ctx.restore();}
 tag(2.7,t,'ДЕКАБРЬ 1989',540,150,'#9AD4FF');}
function U2(t,lt){// гаражи: ограбление
 if(lt>4.0)return U2b(t,lt);
 ctx.save();cam(lerp(1.05,1.18,ease(lt/4)),540,1250);bgGarage(t,true);
 const st=t>=8.05?ease(clamp((t-8.05)/0.35,0,1)):0,lx=lerp(420,330,st);
 const gl=t<10.0;const fall=t>=8.05&&t<8.5?Math.sin((t-8.05)/0.45*Math.PI)*-0.18:0;
 heroRot(lx,1880,860,H_({glasses:gl,look:t<8.05?[10,0]:[6,4],lid:gl?0.1:0.45,brow:'sad',mouth:t>9.4?'o':'flat',tilt:t>8.05&&t<8.6?-0.12:0,arms:armsAt([[0,'briefcase'],[8.05-6.8,'guard',0.25],[9.6-6.8,'down',0.3]],lt)},LESHA),t,fall);
 if(t<9.4){const [hx,hy]=HP(lx,1880,860,[-90,640]);rr(hx-70,hy,140,100,10);F('#6A3A2A',5);}
 // трое
 const ap=ease(clamp(lt/1.2,0,1));
 hero(lerp(1180,780,ap),1880,1020,H_({look:[-12,2],walk:lt<1.2?lt*6:undefined,arms:armsAt([[0,'pockets'],[1.25,'shoveL',0.2],[2.0,'grabL',0.3],[3.2,'hips']],lt)},TH1),t);
 hero(lerp(-140,140,ap),1900,980,H_({look:[12,0],walk:lt<1.2?lt*6:undefined,arms:armsAt([[0,'pockets'],[1.4,'knuckA',0.25],[1.8,'knuckB',0.25],[2.2,'cross']],lt)},TH2),t);
 hero(lerp(1300,980,ap),1860,940,H_({look:[-14,0],walk:lt<1.2?lt*6:undefined,arms:armsAt([[0,'pockets'],[2.6,'pointL',0.3]],lt)},TH3),t);
 if(t>=9.4){const [hx,hy]=HP(lerp(1180,780,ap),1880,1020,[-400,420]);rr(hx-80,hy-10,140,100,10);F('#6A3A2A',5);}
 // очки летят
 if(t>=10.0){const d=clamp((t-10.0)/0.7,0,1);ctx.save();ctx.translate(lerp(380,560,d),lerp(1080,1760,d*d)-Math.sin(d*Math.PI)*200);ctx.rotate(d*8);circ(-26,0,22);circ(26,0,22);ctx.lineWidth=6;ctx.strokeStyle='#2A2A30';ctx.stroke();ctx.fillStyle='rgba(200,230,255,0.4)';ctx.fill();ctx.restore();}
 snowFall(t,70,120,false);ctx.restore();vig(0.55,'0,0,20');tag(7.0,t,'ГАРАЖИ · 16:40',540,150,'#F2C83A');}
function U2b(t,lt){// крупно: ботинок давит очки
 ctx.save();cam(lerp(1.0,1.08,(lt-4)/1.6),540,1300);ctx.fillStyle='#D4DAE8';ctx.fillRect(0,0,W,H);
 for(let i=0;i<30;i++){ell(rnd(i+700)*W,rnd(i+701)*H,60+rnd(i)*80,20);ctx.fillStyle=i%2?'#E8ECF6':'#C0C8DC';ctx.fill();}
 const cr=t>=11.1;ctx.save();ctx.translate(540,1300);if(!cr){circ(-80,0,70);circ(80,0,70);ctx.lineWidth=14;ctx.strokeStyle='#2A2A30';ctx.stroke();ctx.fillStyle='rgba(200,230,255,0.5)';ctx.fill();S([[-10,0],[10,0]],12,'#2A2A30');}
 else{for(let i=0;i<14;i++){const a=rnd(i+40)*6.28,r=40+rnd(i+41)*140;P([[Math.cos(a)*r,Math.sin(a)*r*0.5],[Math.cos(a)*r+20,Math.sin(a)*r*0.5+6],[Math.cos(a)*r+6,Math.sin(a)*r*0.5+20]]);ctx.fillStyle='rgba(200,230,255,0.9)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#5A6A8A';ctx.stroke();}S([[-200,40],[-60,10]],10,'#2A2A30');S([[60,-10],[220,30]],10,'#2A2A30');}
 ctx.restore();const by=cr?1240:lerp(200,1240,ease(clamp((t-10.8)/0.3,0,1)));
 rr(300,by-700,300,620,20);F('#1E1E24',6);P([[260,by-120],[700,by-140],[760,by-20],[740,by+30],[240,by+30]]);F('#141414',6);rr(240,by+10,520,30,10);F('#3A3A40',4);for(let i=0;i<6;i++)S([[300+i*70,by-100],[320+i*70,by-60]],4,'#3A3A40');
 if(cr){for(let i=0;i<10;i++){const d=clamp((t-11.1)/0.6,0,1);circ(540+Math.cos(i)*d*400,1280-Math.abs(Math.sin(i*2))*d*240+d*d*200,10);ctx.fillStyle='#F4F6FA';ctx.fill();}}
 ctx.restore();vig(0.5);}
function U3(t,lt){// Кирза протягивает руку
 ctx.save();cam(lerp(1.0,1.12,ease(lt/6.4)),540,1250);bgGarage(t,false);
 barrelFire(900,1560,t);hero(1000,1570,520,H_({look:[-10,0],arms:armsAt([[0,'window']],lt)},TH2),t);
 const rise=ease(clamp((t-18.6)/0.8,0,1));const ly=lerp(2180,1880,rise);
 hero(330,ly,860,H_({glasses:false,lid:0.45,look:[12,-2],brow:'sad',mouth:t>18.6?'flat':'o',tilt:0.06*(1-rise),hat:t<18.6?undefined:'petushok',arms:armsAt([[0,'down'],[17.9-13.4,'shrug',0.3],[18.5-13.4,'point',0.3],[19.3-13.4,'down']],lt)},LESHA),t);
 if(t<18.6){ell(330,1960,360,140);ctx.fillStyle='#F4F6FA';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#C0C8DC';ctx.stroke();ell(230,1890,40,18);F('#C83A3A',3);circ(230,1872,10);ctx.fillStyle='#F4F2EE';ctx.fill();}
 const ap=ease(clamp(lt/1.4,0,1));const kx=lerp(1200,720,ap);const lean=t>16.0&&t<18.9?0.08:0;
 hero(kx,1890,820,H_({look:[-14,4],walk:lt<1.4?lt*6:undefined,lean,mouth:'grin',mouthOpen:lip('K'),brow:t>16?'calm':'up',tilt:t<15.4?Math.sin(t*4)*0.05:0,arms:armsAt([[0,'pockets'],[16.0-13.4,'reachL',0.4],[19.0-13.4,'thumbs',0.3]],lt)},KIRZA),t);
 if(t>15.4&&t<16){ell(kx+30,1890-820+250,20,20);ctx.fillStyle='rgba(255,255,255,0.0)';ctx.fill();}
 snowFall(t,80,120,false);ctx.restore();snowFall(t,10,260,true);vig(0.4,'10,10,40');}
function U4(t,lt){// видеосалон
 const doorK=t>=26.2?ease(clamp((t-26.2)/0.5,0,1)):0;const z=t<23.4?lerp(1.0,1.06,lt/3.6):(t<26.0?lerp(1.12,1.2,(t-23.4)/2.6):lerp(1.06,1.16,ease(clamp((t-26.0)/1.2,0,1))));
 ctx.save();cam(z,t<23.4?540:(t<26?600:800),t<23.4?1000:(t<26?1200:1050));bgSalon(t);
 // дверь справа
 rr(860,560,200,700,4);F('#3A2A20',6);ctx.save();ctx.beginPath();ctx.rect(870,570,180,680);ctx.clip();ctx.fillStyle='#F2E6B0';ctx.fillRect(870,570,180*doorK,680);ctx.restore();
 if(doorK>0){const lg=ctx.createLinearGradient(960,900,400,1700);lg.addColorStop(0,`rgba(255,240,190,${0.45*doorK})`);lg.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=lg;P([[870,570],[1050,570],[1050,1260],[300,1920],[0,1920]]);ctx.fill();
  hero(lerp(1150,960,doorK),1300,760,H_({look:[-12,4],walk:doorK<1?(t-26.2)*6:undefined,brow:'angry',mouth:'smirk',arms:armsAt([[0,'pockets']],lt)},BATON),t);}
 else{rr(870,570,180,680,2);F('#4A3424',4);circ(890,920,10);ctx.fillStyle='#C8B04A';ctx.fill();rr(910,640,120,40,4);F('#C83A3A',3);ctx.font='800 22px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ВЫХОД',970,668);}
 // Жора за стойкой
 const zcount=Math.sin(t*9)>0;hero(250,1460,820,H_({look:doorK?[14,0]:[6,6],lid:doorK?0.1:0.5,brow:doorK?'up':'calm',mouth:'smirk',arms:doorK?armsAt([[0,'down']],lt):{l:{e:[-150,430],w:[-40,500],h:'palm'},r:{e:[150,420],w:[zcount?40:120,zcount?480:500],h:'fist'}}},ZHORA),t);
 rr(40,1060,420,380,6);F('#6A4A2A',6);rr(30,1040,440,40,6);F('#8A6A3A',5);ctx.font='900 28px Montserrat';ctx.fillStyle='#F2C83A';ctx.textAlign='center';ctx.fillText('ПРОКАТ КАССЕТ',250,1180);
 for(let i=0;i<5;i++){circ(120+i*30,1030-(i%2)*4,14);F('#C8B04A',2);}
 // Лёша и Кирза
 const sit=ease(clamp((t-21.8)/0.6,0,1));const lx=lerp(-100,430,ease(clamp(lt/1.8,0,1)));
 const turn=doorK;
 hero(lx,lerp(1850,1960,sit),760,H_({glasses:false,lid:0.4,look:turn?[16,-4]:[10,-6],brow:turn?'up':'sad',mouth:turn?'o':'flat',walk:lt<1.8?lt*6:undefined,bruise:false,arms:armsAt([[0,'down'],[3.0,'cross']],lt)},LESHA),t);
 const bub=t>23.6&&t<24.75?ease((t-23.6)/1.15):0;
 const kx=lerp(-260,640,ease(clamp(lt/1.8,0,1)));hero(kx,lerp(1860,1970,sit),780,H_({look:turn?[16,-4]:[-6,-4],mouth:bub?'o':'grin',walk:lt<1.8?lt*6:undefined,arms:armsAt([[0,'pockets'],[3.0,'cross']],lt)},KIRZA),t);
 if(bub>0){const [bx,by]=HP(kx,lerp(1860,1970,sit),780,[20,232]);circ(bx,by,20+bub*90);ctx.fillStyle='rgba(242,138,180,0.85)';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#C85A8A';ctx.stroke();circ(bx-bub*30,by-bub*30,8+bub*12);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}
 if(t>=24.75&&t<25.3){const [bx,by]=HP(kx,lerp(1860,1970,sit),780,[20,232]);for(let i=0;i<8;i++){const a=i/8*6.28,d=(t-24.75)*400;circ(bx+Math.cos(a)*d,by+Math.sin(a)*d,10);ctx.fillStyle='#F28AB4';ctx.fill();}}
 salonHeads(t,turn,1640);
 ctx.restore();vig(0.45,'20,0,30');tag(20.0,t,'ВИДЕОСАЛОН · 19:30',540,150,'#F23B6A');
 if(t>=26.3){ctx.fillStyle=`rgba(0,0,0,${0.15*Math.min(1,(t-26.3)*3)})`;ctx.fillRect(0,0,W,H);}}
function U5(t,lt){// проверка Батона
 ctx.save();const z=t<31.4?lerp(1.05,1.18,ease(lt/3.8)):(t<32.4?1.25:lerp(1.18,1.1,(t-32.4)/3.8));cam(z,540,t<31.4?1150:1250);bgGarage(t,true);
 barrelFire(160,1560,t);hero(80,1580,500,H_({look:[10,0],mouth:'grin',arms:armsAt([[0,'window']],lt)},TH1),t);
 hero(990,1600,560,H_({look:[-12,0],mouth:t>34.7?'grin':'flat',arms:armsAt([[0,'cross'],[34.8-27.6,'thumbs',0.3]],lt)},KIRZA),t);
 // Лёша
 const hit=t>=31.6;const fk=hit?ease(clamp((t-31.6)/0.5,0,1)):0;const up=t>=33.4?ease(clamp((t-33.4)/0.9,0,1)):0;const ang=-0.35*fk*(1-up);const ly=1880+380*fk*(1-up);
 heroRot(360,ly,840,H_({glasses:false,lid:hit&&!up?0.7:0.35,look:[12,0],brow:hit?'sad':'up',mouth:hit&&!up?'o':'flat',bruise:t>32.3,arms:armsAt([[0,'down'],[30.8-27.6,'guard',0.25],[31.6-27.6,'shrug',0.15],[33.4-27.6,'down',0.3],[34.1-27.6,'nose',0.3]],lt)},LESHA),t,ang);
 if(fk>0&&up<1){ell(360,1900,420,150);ctx.fillStyle='#F4F6FA';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#C0C8DC';ctx.stroke();}
 if(t>=31.6&&t<33.6){for(let i=0;i<10;i++){const d=clamp((t-32.05)/0.6,0,1);if(t>32.05){circ(360+Math.cos(i)*d*300,1820-Math.abs(Math.sin(i*3))*d*150,10);ctx.fillStyle='rgba(244,246,250,0.9)';ctx.fill();}}}
 // Батон
 const keys=[[0,'pockets'],[28.3-27.6,'knuckA',0.25],[28.7-27.6,'knuckB',0.25],[29.1-27.6,'knuckA',0.25],[29.5-27.6,'hips',0.4],[31.15-27.6,'windupL',0.2],[31.45-27.6,'punchL',0.15],[32.2-27.6,'hips',0.4],[34.75-27.6,'pat',0.35],[35.5-27.6,'hips',0.4]];
 const bx=t>31.4&&t<32.0?700:740;hero(bx,1890,1080,H_({look:[-14,2],lean:t>31.4&&t<31.9?-0.1:0,brow:'angry',mouth:t>34.7?'grin':'smirk',mouthOpen:lip('B'),arms:armsAt(keys,lt)},BATON),t);
 if(t>=31.6&&t<31.9){const k=(t-31.6)/0.3;ctx.save();ctx.globalAlpha=1-k;for(let i=0;i<12;i++){const a=i/12*6.28;S([[400+Math.cos(a)*60,1180+Math.sin(a)*60],[400+Math.cos(a)*(140+k*80),1180+Math.sin(a)*(140+k*80)]],8,'#F2D23A');}ctx.restore();}
 snowFall(t,70,120,false);ctx.restore();vig(0.5,'20,0,10');if(t>31.6&&t<33)pulse2(t,0.35);tag(27.8,t,'ЗА ГАРАЖАМИ · 21:00',540,150,'#F2C83A');}
function U6(t,lt){// кухня: отчим
 ctx.save();cam(t<39.4?lerp(1.0,1.1,ease(lt/3.2)):lerp(1.14,1.06,ease(clamp((t-39.4)/2,0,1))),540,1150);bgKitchen(t);
 hero(900,1880,880,H_({look:[-14,0],lid:0.3,brow:t>39.4?'up':'sad',mouth:'flat',arms:t<39.4?{l:{e:[-170,400],w:[-60,470],h:'palm'},r:{e:[170,400],w:[60,470],h:'palm'}}:armsAt([[0,'down']],lt)},MAMA),t);
 for(let i=0;i<4;i++){const d=(t*0.5+i/4)%1;circ(880+Math.sin(t*3+i)*20,1300-d*80,8);ctx.fillStyle=`rgba(255,255,255,${0.6*(1-d)})`;ctx.fill();}
 // отчим за столом
 const stand=t>=40.6?ease(clamp((t-40.6)/0.7,0,1)):0;const oy=lerp(1880,1700,stand);
 const keys=[[0,'cross'],[37.2-36.2,'point',0.3],[39.0-36.2,'fistUp',0.2],[39.4-36.2,'slam',0.1],[40.0-36.2,'cross',0.4],[41.4-36.2,'patR',0.35]];
 hero(380,oy+180*(1-stand),960,H_({look:t>41.4?[10,6]:[12,2],brow:t>41.4?'calm':'angry',mouth:t>41.6?'smirk':'flat',mouthOpen:lip('O'),cap:stand>0.5?'police':undefined,arms:armsAt(keys,lt)},OTCHIM),t);
 if(stand<0.5){rr(610,1290,120,40,8);F('#2A3446',4);P([[620,1290],[720,1290],[700,1250],[640,1250]]);F('#3A4456',4);S([[620,1280],[720,1280]],4,'#C83A3A');}
 kitchenTable(1330);
 // чашки подпрыгивают
 const jmp=t>=39.45&&t<39.8?-Math.sin((t-39.45)/0.35*Math.PI)*40:0;rr(480,1290+jmp,60,46,8);F('#F4F2EE',4);ell(510,1292+jmp,30,8);F('#8A5A2A',2);rr(260,1300+jmp*0.6,90,30,6);F('#C8A060',3);ell(780,1316+jmp*0.8,60,12);F('#F4F2EE',3);
 // Лёша стоит с синяком, держит сломанные очки
 hero(700,1900,780,H_({hat:undefined,glasses:false,bruise:true,lid:t>39.4&&t<39.9?0.9:0.35,look:[-12,0],brow:'sad',mouth:'flat',tilt:t>41.4?0.06:0,arms:armsAt([[0,'money']],lt)},LESHA),t);
 const [gx,gy]=HP(700,1900,780,[0,450]);circ(gx-24,gy,18);circ(gx+24,gy,18);ctx.lineWidth=5;ctx.strokeStyle='#2A2A30';ctx.stroke();rr(gx-10,gy-8,20,16,2);F('#F4F2EE',2);
 ctx.restore();vig(0.35,'40,20,10');tag(36.4,t,'ДОМА · 22:15',540,150,'#F2C83A');}
function U7(t,lt){// ночь, Лёша у окна
 if(lt>1.3)return U7b(t,lt);
 ctx.save();cam(lerp(1.0,1.12,ease(lt/1.3)),540,1000);ctx.save();ctx.beginPath();ctx.rect(320,340,460,720);ctx.clip();ctx.translate(320,340);ctx.scale(0.43,0.38);outsideNight(t,true,false,false);ctx.restore();bgNightRoom(t);
 hero(560,2120,1100,H_({back:true,glasses:false,arms:armsAt([[0,'window']],lt)},LESHA),t);
 ctx.restore();vig(0.6,'0,0,20');tag(42.9,t,'НОЧЬ · 01:40',540,150,'#9AD4FF');}
function U7b(t,lt){// POV: окно, внизу машина, отчим идёт
 ctx.save();cam(lerp(1.0,1.1,ease((lt-1.3)/1.8)),540,1100);outsideNight(t,true,false,false);
 {const k=clamp((t-44.1)/1.4,0,1);hero(lerp(140,500,k),1500,360,H_({look:[10,0],walk:t*6,stride:0.6,brow:'angry'},OTCHIM),t);}
 snowFall(t,60,90,false);ctx.restore();
 // рама окна + мороз
 ctx.fillStyle='#E8E4DA';ctx.fillRect(0,0,70,H);ctx.fillRect(W-70,0,70,H);ctx.fillRect(0,0,W,70);ctx.fillRect(0,H-90,W,90);ctx.fillRect(W/2-12,0,24,H);
 for(let i=0;i<24;i++){circ(rnd(i)*200+(i%2?W-200:0),rnd(i+1)*H,40+rnd(i+2)*60);ctx.fillStyle='rgba(210,230,255,0.12)';ctx.fill();}
 // ладони Лёши на стекле
 [[300,1700],[780,1700]].forEach(([x,y],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(i?-0.2:0.2);rr(-60,-80,120,160,50);ctx.fillStyle='rgba(246,216,192,0.9)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke();ctx.restore();});
 vig(0.55,'0,0,20');}
function U8(t,lt){// зум на машину
 ctx.save();const z=lerp(1.4,2.4,ease(clamp(lt/3.0,0,1)));cam(z,620,1300);outsideNight(t,true,true,true);
 // пачка денег в окне
 if(t>47.4){const fl=Math.floor(t*10)%2;ctx.save();ctx.translate(690,1300);rr(-24,-14,48,28,3);F('#7AB46A',2);if(fl){rr(-22,-24,44,14,2);F('#9AD48A',2);}ctx.restore();}
 snowFall(t,40,80,false);ctx.restore();ctx.fillStyle='#E8E4DA';ctx.fillRect(0,0,50,H);ctx.fillRect(W-50,0,50,H);vig(0.65,'0,0,20');}
function U9(t,lt){// салон машины
 ctx.save();cam(t<51.3?lerp(1.0,1.06,lt/2.4):lerp(1.08,1.2,ease(clamp((t-51.3)/1.8,0,1))),t<51.3?540:720,1050);
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1A1610');g.addColorStop(1,'#0A0806');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // заднее стекло, снег снаружи
 rr(80,240,920,420,60);ctx.fillStyle='#0E1430';ctx.fill();ctx.save();rr(80,240,920,420,60);ctx.clip();for(let i=0;i<30;i++){const y=(rnd(i)*420+t*60)%420;circ(80+rnd(i+1)*920,240+y,3);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}lampLight(260,420,300,0.35);ctx.restore();ctx.lineWidth=10;ctx.strokeStyle='#2A2018';ctx.stroke();
 // плафон
 circ(540,180,40);ctx.fillStyle='#FFE8A0';ctx.fill();lampLight(540,300,900,0.4);
 // сиденья
 rr(20,820,460,700,60);F('#5A2A20',6);rr(600,820,460,700,60);F('#5A2A20',6);for(let i=0;i<5;i++){S([[40,900+i*120],[460,900+i*120]],4,'rgba(0,0,0,0.25)');S([[620,900+i*120],[1040,900+i*120]],4,'rgba(0,0,0,0.25)');}
 hero(270,2200,1350,H_({look:t<51.3?[12,2]:[14,4],brow:'calm',mouth:'smirk',mouthOpen:lip('Z'),lid:0.4,arms:armsAt([[0,'wheel']],lt)},ZHORA),t);
 const stare=t>=52.6;hero(800,2200,1400,H_({look:stare?[0,0]:[-8,10],lid:stare?0:0.45,brow:stare?'angry':'calm',mouth:'flat',mouthOpen:lip('O'),arms:stare?armsAt([[0,'money']],lt):{l:{e:[-130,430],w:[-20,470],h:'palm'},r:{e:[130,430],w:[40+Math.sin(t*20)*12,450],h:'fist'}}},OTCHIM),t);
 // деньги в руках
 const [mx,my]=HP(800,2200,1400,[0,470]);ctx.save();ctx.translate(mx,my);ctx.rotate(-0.08);for(let i=0;i<6;i++){rr(-110,-30-i*5,220,90,6);F(i%2?'#7AB46A':'#8AC47A',3);}rr(-30,-52,60,90,4);F('#C8A060',2);ctx.font='900 34px Montserrat';ctx.fillStyle='#2A5A2A';ctx.textAlign='center';ctx.fillText('100',50,24);
 if(!stare){const fl=(t*8)%1;ctx.save();ctx.translate(100,-40);ctx.rotate(-fl*2.6);rr(-200,0,200,90,6);F('#9AD48A',3);ctx.restore();}ctx.restore();
 // руль и панель
 ctx.save();ctx.translate(270,1680);ctx.rotate(Math.sin(t)*0.03);circ(0,0,220);ctx.lineWidth=36;ctx.strokeStyle='#1A1A1E';ctx.stroke();S([[-220,0],[220,0]],26,'#1A1A1E');circ(0,0,46);F('#2A2A30',4);ctx.restore();
 rr(0,1800,W,200,0);ctx.fillStyle='#2A2018';ctx.fill();rr(520,1820,200,60,8);F('#141418',3);ctx.font='800 26px Montserrat';ctx.fillStyle='#7AF27A';ctx.textAlign='center';ctx.fillText('01:47',620,1862);
 // ёлочка-вонючка
 ctx.save();ctx.translate(560,360);ctx.rotate(Math.sin(t*2)*0.2);S([[0,-120],[0,0]],2,'#C8C8C8');P([[0,0],[40,90],[-40,90]]);F('#3A9A4A',3);P([[0,50],[50,150],[-50,150]]);F('#3A9A4A',3);ctx.restore();
 ctx.restore();vig(0.55,'10,5,0');if(t>52.6)pulse2(t,0.5);}
function U10(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);snowFall(t,40,80,false);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 2 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('УЛИЦА · 1989 · СЕРИЯ 1',540,1220);ctx.restore();}
const SC=[[0,U1],[6.8,U2],[13.4,U3],[19.8,U4],[27.6,U5],[36.2,U6],[42.8,U7],[45.6,U8],[48.95,U9],[53.6,U10]];
const SUBY=[1320,1260,1300,1300,1300,1290,1500,1300,1320,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];
 RT=t;const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
