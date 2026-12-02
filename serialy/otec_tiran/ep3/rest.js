let LIPX=__LIPX__;const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
__T2__
const LINES=[
 [0.35,2.07,'*ТЁМА. ТВОЙ МЛАДШИЙ БРАТ.'],[2.53,3.85,'ЭТО ОН ВСЁ|РАССКАЗАЛ *ПАПЕ.'],
 [4.34,5.9,'УТРОМ ОН ЕСТ ХЛОПЬЯ|И УЛЫБАЕТСЯ.'],[6.0,7.72,'БУДТО ВЫИГРАЛ|В *ЛОТЕРЕЮ.'],
 [8.11,9.9,'«ПАПА ОБЕЩАЛ МНЕ *ПРИСТАВКУ.»'],[10.1,11.66,'«ЗА КАЖДЫЙ *СЕКРЕТ!»'],
 [12.17,13.86,'ЛАДНО. БУДЕТ ЕМУ *СЕКРЕТ.'],
 [14.32,15.2,'ТЫ ПИШЕШЬ *ЗАПИСКУ:'],[15.56,17.2,'«ПЯТНИЦА.|ВЕЧЕРИНКА У *КАТИ».'],[17.53,18.91,'И РОНЯЕШЬ ЕЁ|У ЕГО *ДВЕРИ.'],
 [19.53,21.12,'В ДЕВЯТЬ ВЕЧЕРА|В КОРИДОРЕ *ШАГИ.'],[21.43,22.4,'ТЁМА БЕЖИТ К *ПАПЕ.'],
 [22.82,24.75,'«*ПОДЪЁМ! ГДЕ ВЕЧЕРИНКА?!»'],
 [25.23,26.17,'ТЫ СИДИШЬ ЗА СТОЛОМ.'],[26.55,28.75,'УЧЕБНИК ПО АЛГЕБРЕ.|*ПЯТЁРКА В ДНЕВНИКЕ.'],
 [29.2,30.8,'«КАКАЯ *ВЕЧЕРИНКА, ПАП?»'],
 [31.22,33.2,'ПАПА МЕДЛЕННО|ПОВОРАЧИВАЕТСЯ К *ТЁМЕ.'],
 [33.6,37.03,'«ЕЩЁ РАЗ СОВРЁШЬ —|ОСТАНЕШЬСЯ БЕЗ *ПРИСТАВКИ.»'],
 [37.67,39.0,'ТЫ *ПОБЕДИЛА. ПОЧТИ.'],[39.64,42.0,'НОЧЬЮ ПОД МАТРАСОМ|ВИБРИРУЕТ ВТОРОЙ *ТЕЛЕФОН.'],
 [42.46,44.9,'ОДНО СООБЩЕНИЕ.|С *МАМИНОГО НОМЕРА.'],
];
__SUBS__
__FX__
__MV__
const HITS=[[22.7,24],[29.2,4],[38.9,6],[42.4,10]];
const WORDS=[[5.0,'ХРУМ!',760,1080,'#F2D23A',-0.1],[18.1,'ШУРХ…',600,1350,'#9AD4FF',0.1],[19.6,'ТОП-ТОП',540,1500,'#F2D23A',-0.06],[22.7,'БАМ!',560,800,'#F23B2E',-0.12],[38.9,'ВЖЖ-ВЖЖ',600,1200,'#9AD4FF',0.08]];
// ---------- детали ----------
function cereal(x,y){ell(x,y,90,26);F('#F4F2EE',5);ell(x,y-4,72,16);ctx.fillStyle='#F2D58A';ctx.fill();for(let i=0;i<9;i++){circ(x-50+i*12,y-6+Math.sin(i)*4,6);ctx.fillStyle=['#E8B040','#C9473E','#7BC67E'][i%3];ctx.fill();}
 rr(x+90,y-200,90,150,10);F('#2B6ABF',5);ctx.font='900 22px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('ХЛОПЬЯ',x+135,y-130);}
function spoon(x,y,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);rr(-5,-90,10,90,5);F('#C8CCD4',3);ell(0,-100,16,22);F('#C8CCD4',3);ctx.restore();}
function note(x,y,a,s,k){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);rr(-160,-110,320,220,6);F('#FFF6B0',5);for(let i=0;i<5;i++)S([[-140,-60+i*40],[140,-60+i*40]],2,'rgba(60,90,200,0.3)');
 const txt='Пятница. Вечеринка у Кати! 🎉';const n=Math.floor(txt.length*(k===undefined?1:k));ctx.font='700 40px Caveat';ctx.fillStyle='#1E2A6A';ctx.textAlign='left';ctx.fillText(txt.slice(0,Math.min(n,9)),-130,-40);if(n>9)ctx.fillText(txt.slice(9,n),-130,10);ctx.restore();}
function phoneScr(t,lt){ctx.fillStyle='#0C0E1C';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.12,ease(lt/5)),540,960);
 const sh=Math.sin(t*40)*(lt<0.6?6:0);ctx.translate(sh,0);rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);ctx.fillStyle='#F4F2F6';ctx.fill();
 rr(274,330,532,150,46);ctx.fillStyle='#E06A8A';ctx.fill();ctx.fillRect(274,420,532,60);circ(370,410,44);F('#F6D2B6',4);ctx.font='800 42px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('Мама ❤',430,425);
 const msg=['Я видела, как ты','подбросила записку.','Завтра в 6:00.','Кухня. Одна.'];const k=clamp((lt-0.6)/2.2,0,1);const nchar=Math.floor(msg.join('').length*k);let c=0;
 if(lt>0.4){rr(300,540,460,280,30);ctx.fillStyle='#E4E6EC';ctx.fill();ctx.font='700 36px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';msg.forEach((m,i)=>{const take=Math.max(0,Math.min(m.length,nchar-c));c+=m.length;ctx.fillText(m.slice(0,take),330,600+i*58);});}
 if(k>=1){ctx.font='700 28px Montserrat, Inter, sans-serif';ctx.fillStyle='#8A8A92';ctx.textAlign='right';ctx.fillText('23:47 ✓✓',750,860);}
 ctx.restore();vig(0.5);if(lt>2.8)pulse2(t,0.4);tag(42.4,t,'СООБЩЕНИЕ',540,150,'#E06A8A');}
// ---------- СЦЕНЫ ----------
function K1(t,lt){ctx.save();cam(lerp(1.4,1.6,ease(lt/4.2)),600,1050);bgHall(t);ctx.fillStyle='rgba(10,10,40,0.35)';ctx.fillRect(0,0,W,H);
 hero(640,1840,900,Object.assign({},TEMA,{look:[16,0],lid:0.3,brow:'up',mouth:'grin',lean:0.06,arms:{r:{e:[170,300],w:[150,160],h:'palm'}}}),t);
 ctx.save();ctx.translate(640+150*900/1100,1840-900+160*900/1100);rr(-10,-34,52,60,10);F('#F4F2EE',4);ctx.restore();
 ctx.restore();vig(0.5);tag(0.3,t,'ТЁМА · ШПИОН',540,150,'#7BC67E');}
function K2(t,lt){ctx.save();cam(lerp(1.0,1.06,lt/3.8),540,1000);bgKitchen(t);
 const sp=Math.sin(t*5);dad(820,1560,1050,{pose:'down',look:[-10,4],lid:0.55,angry:0.6,arms:{l:{e:[-200,380],w:[-150,250],h:'fist'},r:{e:[200,380],w:[150,250],h:'fist'}}},t);
 rr(560,880,300,380,6);F('#F4F2EE',5);ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#141414';ctx.textAlign='center';ctx.fillText('ГАЗЕТА',710,940);for(let i=0;i<8;i++)S([[590,980+i*30],[830,980+i*30]],4,'rgba(0,0,0,0.3)');
 hero(280,1600,760,Object.assign({},TEMA,{look:[10,0],lid:0.25,brow:'up',mouth:'grin',arms:{r:{e:[170,330],w:[120+sp*10,220-Math.max(0,sp)*90],h:'fist'}}}),t);
 table(1500);cereal(300,1510);plate(760,1515,true);mug(900,1460,'#E06A5A');
 const [sx,sy]=[280+(120+sp*10)*760/1100,1600-760+(220-Math.max(0,sp)*90)*760/1100];spoon(sx,sy,-0.4);
 ctx.restore();vig(0.3);tag(4.3,t,'ЗАВТРАК',540,150,'#F2C14E');}
function K3(t,lt){ctx.save();cam(lerp(2.4,2.6,lt/3.9),420,1020);bgKitchen(t);const sp=Math.sin(t*4);
 hero(420,1900,1150,Object.assign({},TEMA,{look:[6,2],lid:0.35,brow:'up',mouth:'grin',mouthOpen:lip('T',t),tilt:Math.sin(t*2)*0.05,arms:{r:{e:[190,330],w:[230+sp*40,160],h:'fist'}}}),t);
 const [sx,sy]=[420+(230+sp*40)*1150/1100,1900-1150+160*1150/1100];spoon(sx,sy,-0.3+sp*0.3);
 ctx.restore();vig(0.4);}
function K4(t,lt){ctx.save();cam(lerp(2.6,2.85,ease(lt/2.3)),560,1040);bgKitchen(t);girl(560,1880,1100,{pose:'down',look:[-8,0],lid:lt>0.8?0.55:0.2,mouth:lt>1.0?'smile':'sad',tilt:-0.05},t);ctx.restore();vig(0.45);pulse2(t,0.2);}
function K5(t,lt){ctx.save();cam(1.0,540,960);
 if(lt<3.2){bgRoom(t,0);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);rr(-40,1200,1160,800,0);F('#B07A4A',8);
  note(540,1450,-0.05,1.5,clamp((lt-1.2)/1.6,0,1));
  const k=clamp((lt-1.2)/1.6,0,1);const px=540-200+k*420+Math.sin(t*20)*8,py=1400+Math.floor(k*2)*70;ctx.save();ctx.translate(px,py);ctx.rotate(-0.6);rr(-10,-170,20,170,8);F('#2B6ABF',4);P([[-10,0],[10,0],[0,22]]);F('#141414',3);ctx.restore();ctx.save();ctx.translate(px+40,py-90);ctx.scale(2.4,2.4);palm(0,0,Math.PI*0.85,1,'#F6D2B6');ctx.restore();}
 else{bgHall(t);ctx.fillStyle='rgba(10,10,40,0.3)';ctx.fillRect(0,0,W,H);const k=easeOut(clamp((lt-3.4)/0.7,0,1));note(lerp(620,520,k),lerp(1250,1760,k),lerp(0.6,-0.1,k),0.55);
  if(lt<4.2){ctx.save();ctx.translate(760,1180);ctx.scale(2.6,2.6);palm(0,0,Math.PI*0.9,1,'#F6D2B6');ctx.restore();}}
 ctx.restore();vig(0.35);tag(14.3,t,'ПЛАН',540,150,'#E06A5A');}
function K6(t,lt){ctx.save();cam(1.0,540,1000);bgHall(t);ctx.fillStyle='rgba(10,10,40,0.45)';ctx.fillRect(0,0,W,H);
 const k=clamp(lt/3.1,0,1);hero(lerp(1150,200,k),1820,760,Object.assign({},TEMA,{look:[-14,0],lid:0.1,brow:'up',mouth:'grin',walk:lt*13,stride:2.2,lean:-0.12,arms:{r:{e:[170,300],w:[200,170],h:'palm'},l:MV.run(lt*13).l}}),t);
 const nx=lerp(1150,200,k)+200*760/1100,ny=1820-760+170*760/1100;note(nx,ny-20,0.3,0.25);
 ctx.restore();vig(0.5);tag(19.5,t,'21:00',540,150,'#5AA0E8');}
function K7(t,lt){ctx.save();const z=lerp(1.25,1.0,easeOut(clamp(lt/0.3,0,1)));cam(z,560,1000);bgRoom(t,0.2);
 dad(560,1880,1200,{pose:'down',look:[0,4],lid:0.3,angry:1.6,mouthOpen:lip('D',t),lean:-0.03,arms:{r:{e:[230,280],w:[400,200],h:'point'},l:{e:[-200,380],w:[-260,300],h:'fist'}}},t);
 hero(900,1880,700,Object.assign({},TEMA,{look:[-14,0],lid:0.1,brow:'up',mouth:'grin',arms:MV.pointL()}),t);
 ctx.restore();ctx.fillStyle='rgba(160,0,0,0.12)';ctx.fillRect(0,0,W,H);vig(0.45);}
function K8(t,lt){ctx.save();cam(lerp(1.0,1.08,lt/6),540,1050);bgRoom(t,0);
 // стол с учебником и дневником
 girl(560,1840,1000,{pose:'down',look:t>29.0?[10,-4]:[0,10],lid:0.15,mouth:lip('G',t)>0.25?'o':'smile',tilt:t>29.0?0.08:0,arms:{l:{e:[-160,420],w:[-60,560],h:'palm'},r:{e:[160,420],w:[60,560],h:'palm'}}},t);
 rr(80,1400,920,60,8);F('#B07A4A',6);rr(140,1460,40,420,6);F('#8A5A3A',5);rr(900,1460,40,420,6);F('#8A5A3A',5);
 rr(220,1300,300,110,8);F('#2B6ABF',5);ctx.font='900 30px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('АЛГЕБРА',370,1365);
 rr(580,1310,300,90,6);F('#F4F2EE',5);for(let i=0;i<3;i++)S([[600,1335+i*20],[800,1335+i*20]],2,'rgba(0,0,0,0.25)');const fk=clamp((t-27.4)/0.4,0,1);if(fk>0){ctx.save();ctx.translate(840,1350);ctx.scale(fk,fk);ctx.font='900 64px Caveat';ctx.fillStyle='#C62828';ctx.fillText('5',0,20);ctx.beginPath();ctx.arc(0,0,34,0,Math.PI*2);ctx.lineWidth=5;ctx.strokeStyle='#C62828';ctx.stroke();ctx.restore();}
 const lg=ctx.createRadialGradient(860,1200,20,860,1200,600);lg.addColorStop(0,'rgba(255,230,160,0.35)');lg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 if(t>27.0){dad(980,1880,1150,{pose:'down',look:[-14,6],lid:0.35,angry:t>29.2?0.2:1.2,squint:t>29.2,tilt:t>29.8?0.06:0},t);}
 ctx.restore();vig(0.35);if(t>29.0)tag(29.0,t,'НЕВИННОСТЬ',540,150,'#7BC67E');}
function K9(t,lt){ctx.save();cam(lerp(1.0,1.15,ease(lt/6)),620,1050);bgRoom(t,0.1);
 const turn=ease(clamp(lt/1.8,0,1));dad(420,1880,1200,{pose:'down',look:[lerp(-16,16,turn),4],lid:0.4,angry:1.0+turn,squint:true,turn:lerp(-1,1,turn),mouthOpen:lip('D',t),arms:t>34.0?{r:{e:[230,290],w:[410,230],h:'point'},l:{e:[-200,380],w:[-160,560],h:'fist'}}:null},t);
 const sc=t>33.6;hero(850,1880,720,Object.assign({},TEMA,{look:[-14,-4],lid:0,brow:sc?'sad':'up',mouth:sc?'o':'grin',tilt:sc?Math.sin(t*20)*0.03:0,arms:sc?MV.guard():null}),t);if(sc)sweat(900,1250,t,1);
 ctx.restore();vig(0.45);if(t>33.6)pulse2(t,0.2);}
function K10(t,lt){ctx.save();cam(lerp(1.15,1.3,lt/4.9),520,1080);bgRoom(t,0);ctx.fillStyle='rgba(10,10,40,0.5)';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(790,1150);ctx.rotate(-Math.PI/2);girl(0,0,640,{pose:'clasp',look:t>38.9?[0,10]:[Math.sin(t*0.8)*8,-10],lid:t<38.9?(blink(t,2)>0?1:0.3):0,mouth:t<38.9?'smile':'o',tilt:0},t);ctx.restore();rr(330,1140,560,120,30);F('#5A6EA0',6);
 if(t>38.9){const v=Math.sin(t*60)*4;const g=ctx.createRadialGradient(600,1300,10,600,1300,260);g.addColorStop(0,'rgba(120,180,255,0.6)');g.addColorStop(1,'rgba(120,180,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);rr(540+v,1270,140,40,10);F('#141418',4);}
 ctx.restore();vig(0.5);}
function K12(t,lt){ctx.fillStyle='#0E0C10';ctx.fillRect(0,0,W,H);const k=easeOut(lt/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('СЕРИЯ 4 — ЗАВТРА',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9A96A8';ctx.fillText('ОТЕЦ-ТИРАН · СЕРИЯ 3',540,1220);ctx.restore();}
const SC=[[0,K1],[4.2,K2],[8.0,K3],[11.9,K4],[14.2,K5],[19.3,K6],[22.6,K7],[25.0,K8],[31.0,K9],[37.3,K10],[42.2,phoneScr],[47.6,K12]];
const SUBY=[1660,1180,1660,1660,1180,1180,1660,1180,1180,1660,1700,1180];
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);SC[i][1](t,lt);ctx.restore();sfxWords(t);
 if(lt<0.08&&i>0){ctx.fillStyle=`rgba(0,0,0,${1-lt/0.08})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ'],['700 40px Caveat','Пятница']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
