// ===== СТИЛЬ «MODERN WEBTOON»: толстая ровная обводка, плоские заливки, одна жёсткая тень =====
// Копия из serialy/novenkiy/stil/webtoon.js. Подключать после chars.js + style3.js (без style4). Пример: serialy/novenkiy/stil/webtoon_lineup.html
// Подключать после chars.js + style3.js (без style4 — там градиенты).
let CHK=0;const _F=F;F=function(c,lw=4.5){_F(c,CHK?Math.max(lw,4)*1.55:lw);};
const _S=S;S=function(pts,lw=4,col){_S(pts,CHK&&(col===OL2||col===undefined)?lw*1.4:lw,col);};
const OLW='#1C181A';
tube=function(pts,w,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';P(pts,false);ctx.lineWidth=w+(CHK?14:9);ctx.strokeStyle=OLW;ctx.stroke();P(pts,false);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
 ctx.save();ctx.translate(w*0.22,0);P(pts,false);ctx.lineWidth=w*0.34;ctx.strokeStyle='rgba(30,10,30,0.16)';ctx.stroke();ctx.restore();ctx.restore();};
const _person0=person;person=function(x,y,h,o,t){CHK=1;_person0(x,y,h,o,t);CHK=0;};
// глаза: белый круг, тонкое цветное кольцо-радужка, зрачок, блик; рот маленький
const _head3=head;head=function(o,t,sk){const oo=Object.assign({},o,{eyeR:24});_head3(oo,t,sk);
 const tn=o.turn||0,lk=o.look||[0,0],lid=Math.max(o.lid||0,o.noBlink?0:blinkK(o._t||0,o.ph||0));
 [-1,1].forEach(s=>{const ex=s*29+tn*16,ey=4,er=24;circ(ex,ey,er);ctx.fillStyle='#FFFFFF';ctx.fill();
  const ix=ex+lk[0]*0.45,iy=ey+lk[1]*0.4;circ(ix,iy,o.small?9:13);ctx.fillStyle=o.iris||'#7A8AA8';ctx.fill();circ(ix,iy,o.small?4.5:6.5);ctx.fillStyle='#141014';ctx.fill();circ(ix+3,iy-3,2.4);ctx.fillStyle='#fff';ctx.fill();
  if(lid>0){ctx.save();circ(ex,ey,er);ctx.clip();ctx.fillStyle=sk;ctx.fillRect(ex-er-3,ey-er-3,2*er+6,(2*er+6)*lid);ctx.restore();_S([[ex-er+2,ey-er+lid*2*er],[ex+er-2,ey-er+lid*2*er]],6,OLW);}
  circ(ex,ey,er);ctx.lineWidth=7;ctx.strokeStyle=OLW;ctx.stroke();});
 if(o.glasses){[-1,1].forEach(s=>{const ex=s*29+tn*16;rr(ex-30,-24,60,54,10);ctx.lineWidth=8;ctx.strokeStyle=OLW;ctx.stroke();});_S([[-1,0],[1,0]],7,OLW);}};
// палитра чуть сочнее и чище
Object.assign(HERO,{iris:'#8A6A4A',top:'#3F7A52',inner:'#E6B23A',straps:'#C2402E',bot:'#3A5A9A'});
Object.assign(NEWK,{iris:'#9AA4B4'});
Object.assign(TEACH,{iris:'#7A8AA8',top:'#B04A62'});
grade2=function(){};
