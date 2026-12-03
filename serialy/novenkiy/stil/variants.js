// ===== 6 вариантов стиля персонажей (ближе к референсу по приёмам, герои свои) =====
let V={};
const VARS=[
 {k:'А',name:'Белые глаза + точка',eye:'white',er:19,pupil:6,neck:30,hs:0.56,arm:1.0,brow:'thin',nose:'line',mouth:'small',ears:1},
 {k:'Б',name:'Глаза-точки',eye:'dot',er:0,pupil:7,neck:24,hs:0.58,arm:1.0,brow:'thin',nose:'line',mouth:'small',ears:1},
 {k:'В',name:'Средние с радужкой',eye:'iris',er:20,pupil:9,neck:30,hs:0.56,arm:0.92,brow:'thin',nose:'shadow',mouth:'small',ears:1},
 {k:'Г',name:'Сонные веки',eye:'white',er:18,pupil:6,lid:0.4,neck:26,hs:0.58,arm:1.0,brow:'flat',nose:'big',mouth:'small',ears:1.1},
 {k:'Д',name:'Длинное лицо',eye:'white',er:16,pupil:5,neck:44,hs:0.54,face:1.18,arm:0.95,brow:'thin',nose:'line',mouth:'tiny',ears:1.25},
 {k:'Е',name:'Тонкие руки, длинная шея',eye:'white',er:17,pupil:5.5,neck:70,hs:0.5,arm:0.72,brow:'thin',nose:'line',mouth:'small',ears:1.1},
];
const _tube=tube;tube=function(pts,w,col){_tube(pts,w*(V.arm||1),col);};
head=function(o,t,sk){const tn=o.turn||0,dk=shade(sk,0.78),fs=V.face||1;
 ctx.scale(V.hs/0.6,V.hs/0.6);ctx.translate(0,-(V.neck||0));
 // шея-продолжение
 if(V.neck){rr(-30,90,60,V.neck+40,12);F(shade(sk,0.9),5);ctx.fillStyle='rgba(60,30,15,0.18)';ctx.fillRect(-30,90,60,24);}
 ctx.save();ctx.scale(1,fs);
 const FACE=()=>P([[-72,-96],[72,-96],[84,26,58,100],[0,128,-58,100],[-84,26,-72,-96]]);
 if(o.hairS==='neat'||o.hairS==='bowl'){P([[-92,-10],[-96,-92],[-58,-150],[0,-160],[58,-150],[96,-92],[92,-10]]);F(o.hair,6);}
 [-1,1].forEach(s=>{const ex=s*80+tn*10,es=V.ears||1;ell(ex,16,17*es,25*es);F(sk,5);ell(ex+s*2,18,8*es,13*es);ctx.fillStyle='rgba(215,130,115,0.4)';ctx.fill();});
 FACE();F(sk,6);
 ctx.save();FACE();ctx.clip();ctx.fillStyle='rgba(130,70,45,0.10)';ell(68+tn*20,24,32,130);ctx.fill();ctx.fillStyle='rgba(90,40,30,0.15)';ell(0,-92,100,26);ctx.fill();ctx.restore();
 if(o.dark)[-1,1].forEach(s=>{const ex=s*28+tn*16;P([[ex-16,30],[ex,38,ex+16,30]],false);ctx.lineWidth=5;ctx.strokeStyle='rgba(105,80,120,0.55)';ctx.stroke();});
 if(o.freckles)[-1,1].forEach(s=>{[[0,0],[10,-5],[18,4],[6,9],[24,-1]].forEach(([fx,fy])=>{circ(s*(38+fx)+tn*12,50+fy,2.6);ctx.fillStyle='#B8724E';ctx.fill();});});
 [-1,1].forEach(s=>{ell(s*46+tn*12,56,16,9);ctx.fillStyle='rgba(232,118,104,0.24)';ctx.fill();});
 const lk=o.look||[0,0],lid=Math.max(V.lid||0,o.lid||0);
 [-1,1].forEach(s=>{const ex=s*27+tn*16,ey=8;
  if(V.eye==='dot'){circ(ex+lk[0]*0.2,ey+lk[1]*0.2,V.pupil);ctx.fillStyle='#1A1414';ctx.fill();circ(ex+2,ey-2,1.8);ctx.fillStyle='#fff';ctx.fill();
   if(lid>0)S([[ex-10,ey-6],[ex+10,ey-6]],4,OL2);return;}
  const er=V.er;circ(ex,ey,er);F('#FBF8F2',5);
  const px=ex+lk[0]*0.35,py=ey+lk[1]*0.3;
  if(V.eye==='iris'){circ(px,py,V.pupil+2);ctx.fillStyle=o.iris||'#6A4A30';ctx.fill();circ(px,py,V.pupil-3);ctx.fillStyle='#141010';ctx.fill();}
  else{circ(px,py,V.pupil);ctx.fillStyle='#1A1414';ctx.fill();}
  circ(px+2,py-2.5,2);ctx.fillStyle='#fff';ctx.fill();
  if(lid>0){ctx.save();circ(ex,ey,er);ctx.clip();ctx.fillStyle=shade(sk,0.95);ctx.fillRect(ex-er-3,ey-er-3,2*er+6,(2*er+6)*lid);ctx.restore();S([[ex-er+1,ey-er+lid*2*er],[ex+er-1,ey-er+lid*2*er]],5,OL2);}
  circ(ex,ey,er);ctx.lineWidth=5;ctx.strokeStyle=OL2;ctx.stroke();});
 const b=o.brow||0,by=V.eye==='dot'?-18:-14-(V.er||14);
 [-1,1].forEach(s=>{const bx=s*27+tn*16;if(V.brow==='flat')S([[bx-s*15,by-b*5],[bx+s*15,by+1]],6,shade(o.hair,0.8));else{P([[bx-s*15,by+4-b*7],[bx,by-4-b*3,bx+s*15,by+2+b*2]],false);ctx.lineWidth=5;ctx.lineCap='round';ctx.strokeStyle=shade(o.hair,0.8);ctx.stroke();}});
 if(V.nose==='big'){P([[4+tn*20,22],[24+tn*24,58],[0+tn*20,64]]);ctx.fillStyle=dk;ctx.fill();P([[4+tn*20,22],[24+tn*24,58],[0+tn*20,64]],false);ctx.lineWidth=4;ctx.strokeStyle=shade(sk,0.6);ctx.stroke();}
 else if(V.nose==='shadow'){P([[6+tn*22,24],[20+tn*24,56],[4+tn*22,62],[-4+tn*20,56]]);ctx.fillStyle=dk;ctx.fill();}
 else{P([[6+tn*20,30],[14+tn*22,54],[0+tn*20,58]],false);ctx.lineWidth=4;ctx.lineCap='round';ctx.strokeStyle=dk;ctx.stroke();}
 const m=o.mouth||'line',mx=tn*16,my=86,mw=V.mouth==='tiny'?7:11;
 if(m==='o'){ell(mx,my+2,6,8);F('#7A2E2E',3.5);}else if(m==='smirk'){P([[mx-mw,my],[mx+2,my+3,mx+mw+2,my-5]],false);ctx.lineWidth=4.5;ctx.strokeStyle=OL2;ctx.stroke();}else S([[mx-mw,my],[mx+mw,my]],4.5,OL2);
 ctx.restore();ctx.save();ctx.scale(1,fs);hair(o);ctx.restore();};
function panel(i,x0,y0,w,h,t){V=VARS[i];ctx.save();ctx.beginPath();ctx.rect(x0,y0,w,h);ctx.clip();const sc=(w/W)*1.75;ctx.translate(x0+w/2,y0+h/2+40);ctx.scale(sc,sc);ctx.translate(-545,-700);bgRoom2();ctx.fillStyle='rgba(255,236,200,0.22)';ctx.fillRect(0,0,W,H);
 person(400,1620,1060,P_(HERO,{look:[6,2],mouth:'line'}),t);person(690,1640,1100,P_(NEWK,{look:[-8,2],lid:0.3,mouth:'smirk'}),t);
 ctx.restore();
 ctx.save();ctx.fillStyle='rgba(20,16,24,0.82)';rr(x0+14,y0+14,w-28,74,12);ctx.fill();ctx.font='900 40px Montserrat';ctx.fillStyle='#F23B2E';ctx.textAlign='left';ctx.fillText(V.k,x0+34,y0+66);ctx.font='800 28px Montserrat';ctx.fillStyle='#fff';ctx.fillText(V.name,x0+84,y0+62);ctx.restore();
 ctx.lineWidth=6;ctx.strokeStyle='#141018';ctx.strokeRect(x0,y0,w,h);}
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#141018';ctx.fillRect(0,0,W,H);for(let i=0;i<6;i++)panel(i,(i%2)*540,(i/2|0)*640,540,640,t);};
