// ===== НОВЕНЬКИЙ: персонажи в стиле референса (v2) =====
// крошечная узкая голова, тонкая шея, широкие покатые плечи, толстые изогнутые руки-трубы,
// крупные кисти, мелкие круглые глаза вплотную, большие уши, узоры на одежде
const OL2='#2A1E1A';
function tube(pts,w,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';P(pts,false);ctx.lineWidth=w+11;ctx.strokeStyle=OL2;ctx.stroke();P(pts,false);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}
function mitt(x,y,a,s,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s||1,s||1);
 P([[-38,-30],[30,-34],[44,-4,40,26],[10,46,-30,38],[-48,10,-38,-30]]);F(col,5.5);
 P([[-40,-14],[-60,-2,-50,22],[-34,20]]);F(col,5);
 S([[-16,6],[-14,34]],3.5,OL2);S([[4,4],[6,38]],3.5,OL2);S([[22,2],[24,32]],3.5,OL2);
 ctx.fillStyle='rgba(0,0,0,0.08)';P([[10,40],[40,20],[44,-4],[30,-34],[34,10]]);ctx.fill();ctx.restore();}
function shoe(x,y,col,dir){P([[x-50+dir*6,y-44],[x+40+dir*14,y-44],[x+62+dir*14,y-6],[x+62+dir*14,y+4],[x-52+dir*6,y+4]]);F(col,5.5);if(col==='#F2EEE6'){ctx.fillStyle='#C8C2B4';ctx.fillRect(x-50+dir*6,y-10,112,10);}}
function pattern(path,kind,col){ctx.save();path();ctx.clip();
 if(kind==='dots'){for(let y=-1000;y<0;y+=46)for(let x=-200;x<200;x+=46){circ(x+((y/46|0)%2?23:0),y,8);ctx.fillStyle=col;ctx.fill();}}
 else if(kind==='flowers'){for(let y=-1000;y<0;y+=90)for(let x=-200;x<200;x+=90){const fx=x+((y/90|0)%2?45:0);ctx.fillStyle=col;for(let k=0;k<5;k++){const a=k/5*Math.PI*2;circ(fx+Math.cos(a)*11,y+Math.sin(a)*11,8);ctx.fill();}circ(fx,y,6);ctx.fillStyle='#E8C040';ctx.fill();}}
 else if(kind==='stripes'){for(let y=-1000;y<0;y+=36){ctx.fillStyle=col;ctx.fillRect(-200,y,400,14);}}
 else if(kind==='knit'){for(let y=-1000;y<0;y+=26)for(let x=-200;x<200;x+=22){S([[x,y],[x+11,y+10],[x+22,y]],2.5,col);}}
 ctx.restore();}
// o: {skin,hair,hairS,top,topPat,inner,innerPat,bot,shoe,straps,apron,look,lid,brow,mouth,freckles,glasses,arms:{l:[c,h],r:[c,h]},sit,turn,tilt}
function blinkK(t,ph){const c=(t+ph*1.7)%3.3;return c<0.13?Math.sin(c/0.13*Math.PI):0;}
function person(x,y,h,o,t){const k=h/1000;ctx.save();ctx.translate(x,y);ctx.scale(k,k);
 const sk=o.skin||'#F0D2B4';const ph=o.ph||0;
 if(!o.sit){ell(0,2,190,30);ctx.fillStyle='rgba(30,15,5,0.22)';ctx.fill();}
 const WK=o.walk;const bob=WK!==undefined?-Math.abs(Math.sin(WK))*14:Math.sin(t*2.4+ph)*3;
 if(o.sway)ctx.rotate(Math.sin(t*1.6+ph)*0.008);
 // ноги
 if(!o.sit){const leg=(s,a)=>{const fx=s*38+(WK!==undefined?Math.sin(WK+a)*80:0),fy=-40-(WK!==undefined?Math.max(0,Math.cos(WK+a))*36:0);const kx=(s*36+fx)/2+(WK!==undefined?16:0),ky=-260;tube([[s*34,-480],[kx,ky],[fx,fy]],62,o.bot);return [fx,fy];};
  const fl=leg(-1,0),fr=leg(1,Math.PI);ctx.fillStyle='rgba(0,0,0,0.10)';ctx.fillRect(14,-480,40,200);
  if(o.skirt){P([[-100,-520],[100,-520],[124,-260],[-124,-260]]);F(o.skirt,6);if(o.skirtPat)pattern(()=>P([[-100,-520],[100,-520],[124,-260],[-124,-260]]),o.skirtPat,o.skirtPatC);}
  shoe(fl[0]-6,fl[1]+40,o.shoe||'#F2EEE6',-1);shoe(fr[0]+6,fr[1]+40,o.shoe||'#F2EEE6',1);}
 ctx.translate(0,bob);
 // торс: покатые плечи
 const torso=()=>P([[-150,-760],[-140,-812,-90,-818],[90,-818],[140,-812,150,-760],[118,-480],[-118,-480]]);
 torso();F(o.top,6);if(o.topPat)pattern(torso,o.topPat,o.topPatC);
 // внутренний слой (свитер/рубашка) в распахе
 if(o.inner){const inn=()=>P([[-52,-816],[52,-816],[44,-480],[-44,-480]]);inn();F(o.inner,5);if(o.innerPat)pattern(inn,o.innerPat,o.innerPatC);}
 if(o.turtle){rr(-46,-850,92,50,16);F(o.inner||o.top,5);}
 if(o.straps){[[-1],[1]].forEach(([s])=>{P([[s*60,-818],[s*92,-818],[s*84,-500],[s*56,-500]]);F(o.straps,5);S([[s*76,-812],[s*70,-506]],6,'#E8902A');});}
 if(o.apron){P([[-88,-700],[88,-700],[108,-300],[-108,-300]]);F(o.apron,5);S([[-88,-700],[-40,-818]],6,'#B8433A');S([[88,-700],[40,-818]],6,'#B8433A');[[-40,-560],[30,-460],[-10,-380],[60,-600]].forEach(([dx,dy],i)=>{circ(dx,dy,9);ctx.fillStyle=i%2?'#B8433A':'#4A8A4A';ctx.fill();});}
 if(o.coat){S([[0,-800],[0,-490]],4,OL2);P([[-56,-816],[0,-700],[-20,-816]]);F(shade(o.top,1.3),4);P([[56,-816],[0,-700],[20,-816]]);F(shade(o.top,1.3),4);[[-16,-650],[-16,-560]].forEach(([bx,by])=>{circ(bx,by,7);F('#141414',2);});}
 // тень на торсе справа
 ctx.save();torso();ctx.clip();ctx.fillStyle='rgba(0,0,0,0.13)';P([[70,-830],[160,-830],[130,-470],[86,-470]]);ctx.fill();ctx.restore();
 S([[-96,-600],[-80,-540]],3.5,'rgba(0,0,0,0.3)');
 // руки: изогнутые трубы
 const A=o.arms||{};const sw=WK!==undefined?Math.sin(WK)*60:0;const al=A.l||[[-200+sw*0.3,-600],[-150+sw,-420]],ar=A.r||[[200-sw*0.3,-600],[150-sw,-420]];
 tube([[-128,-772],[al[0][0],al[0][1],al[1][0],al[1][1]]],58,o.top);tube([[128,-772],[ar[0][0],ar[0][1],ar[1][0],ar[1][1]]],58,o.top);
 if(o.prop==='briefcase'){const bx=ar[1][0],by=ar[1][1]+40;ctx.save();ctx.translate(bx,by);ctx.rotate(-sw*0.002);P([[-30,0],[-30,-24,30,-24],[30,0]],false);ctx.lineWidth=12;ctx.strokeStyle=OL2;ctx.stroke();rr(-110,0,220,150,14);F('#4A2E22',6);rr(-110,0,220,46,14);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fill();rr(-16,30,32,26,5);F('#C8A040',4);S([[-90,110],[90,110]],3,'rgba(0,0,0,0.35)');ctx.restore();}
 if(o.prop==='journal'){ctx.save();ctx.translate(al[1][0]+40,al[1][1]-40);ctx.rotate(-0.12);rr(-80,-110,160,220,8);F('#2E6A52',6);rr(-80,-110,26,220,6);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();rr(-40,-70,100,50,4);ctx.fillStyle='#F2EAD6';ctx.fill();ctx.font='800 22px Montserrat';ctx.fillStyle='#2A1E1A';ctx.textAlign='center';ctx.fillText('ЖУРНАЛ',10,-48);ctx.fillText('5 «Б»',10,-24);ctx.restore();}
 mitt(al[1][0],al[1][1]+16,0.15,1.0,sk);mitt(ar[1][0],ar[1][1]+16,-0.15,1.0,sk);
 // шея — тонкая
 rr(-20,-866,40,54,10);F(shade(sk,0.88),5);
 if(o.scarf){rr(-60,-840,120,34,16);F(o.scarf,5);}
 // голова — маленькая
 o._t=t;ctx.save();ctx.translate(0,-912);ctx.rotate((o.tilt||0)+Math.sin(t*1.3+ph)*0.012);ctx.scale(0.6,0.6);head(o,t,sk);ctx.restore();
 ctx.restore();}
function head(o,t,sk){const tn=o.turn||0,dk=shade(sk,0.86);
 const FACE=()=>P([[-84,-92],[84,-92],[92,30,64,94],[0,122,-64,94],[-92,30,-84,-92]]);
 if(o.hairS==='bun'){circ(0,-176,70);F(o.hair,7);ctx.fillStyle='rgba(255,255,255,0.25)';ell(-20,-196,26,14,-0.4);ctx.fill();}
 if(o.hairS==='neat'||o.hairS==='bowl'){P([[-96,-20],[-100,-90],[-60,-150],[0,-160],[60,-150],[100,-90],[96,-20]]);F(o.hair,7);}
 // крупные уши с розовой серединкой
 [-1,1].forEach(s=>{const ex=s*92+tn*12;ell(ex,10,28,38);F(sk,6);ell(ex+s*2,12,14,22);ctx.fillStyle='rgba(225,140,130,0.45)';ctx.fill();});
 // лицо — широкое, круглый подбородок
 FACE();F(sk,7);
 if(o.sil){hair(o);return;}
 ctx.save();FACE();ctx.clip();ctx.fillStyle='rgba(120,60,40,0.10)';ell(70+tn*20,20,40,120);ctx.fill();ctx.fillStyle='rgba(90,40,30,0.18)';ell(0,-88,110,30);ctx.fill();ctx.restore();
 if(o.dark){[-1,1].forEach(s=>{ell(s*30+tn*16,30,26,12);ctx.fillStyle='rgba(90,60,110,0.32)';ctx.fill();});}
 if(o.blush){[-1,1].forEach(s=>{ell(s*54+tn*12,46,18,10);ctx.fillStyle='rgba(230,110,100,0.30)';ctx.fill();});}
 if(o.freckles)[-1,1].forEach(s=>{[[0,0],[12,-6],[22,4],[8,12],[-8,8],[18,16],[30,-2]].forEach(([fx,fy],i)=>{circ(s*(40+fx)+tn*12,40+fy,3.6);ctx.fillStyle='#C07A55';ctx.fill();});});
 // глаза: круглые, толстая обводка, цветная радужка, блик
 const lk=o.look||[0,0],lid=Math.max(o.lid||0,o.noBlink?0:blinkK(o._t||0,o.ph||0)),er=o.eyeR||27;
 [-1,1].forEach(s=>{const ex=s*31+tn*18,ey=4;circ(ex,ey,er);F('#FBF8F2',7);
  const ix=ex+lk[0]*0.55,iy=ey+lk[1]*0.5;circ(ix,iy,o.small?9:14);ctx.fillStyle=o.iris||'#6A4A30';ctx.fill();circ(ix,iy,o.small?5:7.5);ctx.fillStyle='#141010';ctx.fill();circ(ix+4,iy-4,3);ctx.fillStyle='#fff';ctx.fill();
  if(lid>0){ctx.save();circ(ex,ey,er);ctx.clip();ctx.fillStyle=sk;ctx.fillRect(ex-er-3,ey-er-3,2*er+6,(2*er+6)*lid);ctx.restore();S([[ex-er+2,ey-er+lid*2*er],[ex+er-2,ey-er+lid*2*er]],6,OL2);}
  circ(ex,ey,er);ctx.lineWidth=7;ctx.strokeStyle=OL2;ctx.stroke();});
 // брови — толстые
 const b=o.brow||0;[-1,1].forEach(s=>{const bx=s*30+tn*18;P([[bx-s*24,-36-b*8],[bx+s*22,-40+b*2],[bx+s*24,-31+b*2],[bx-s*22,-27-b*8]]);ctx.fillStyle=o.browC||OL2;ctx.fill();});
 // нос — мягкая тень без контура
 P([[6+tn*22,6],[22+tn*24,50],[4+tn*22,58],[-6+tn*20,50]]);ctx.fillStyle=dk;ctx.fill();
 const m=o.mouth||'line',mx=tn*18;
 if(m==='o'){ell(mx,84,13,16);F('#6A2424',6);ell(mx,92,8,5);ctx.fillStyle='#C86060';ctx.fill();}
 else if(m==='smirk'){S([[mx-18,84],[mx+4,86],[mx+22,74]],6,OL2);}
 else if(m==='whisper'){ell(mx+4,84,9,6);F('#6A2424',4);}
 else if(m==='lips'){P([[mx-26,82],[mx-8,74],[mx,78],[mx+8,74],[mx+26,82],[mx,94]]);F('#A8403C',4);}
 else S([[mx-16,84],[mx+16,84]],6,OL2);
 if(o.sweat){P([[96,-50],[108,-20],[96,-8],[84,-20]]);F('#BFE0FF',4);}
 hair(o);
 if(o.glasses){[-1,1].forEach(s=>{const ex=s*34+tn*18;rr(ex-32,-26,64,56,12);ctx.fillStyle='rgba(150,160,170,0.35)';ctx.fill();ctx.lineWidth=13;ctx.strokeStyle='#141010';ctx.stroke();
   ctx.save();ctx.translate(ex+18,-20);ctx.fillStyle='#fff';ctx.beginPath();for(let k=0;k<8;k++){const r=k%2?3:12,a=k*Math.PI/4;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.fill();ctx.restore();});S([[-6,-4],[6,-4]],9,'#141010');S([[-66,-8],[-90,-14]],8,'#141010');S([[66,-8],[90,-14]],8,'#141010');}
 if(o.earring){[-1,1].forEach(s=>{circ(s*94+tn*12,62,17);ctx.lineWidth=8;ctx.strokeStyle='#E0A830';ctx.stroke();});}}
function hair(o){const c=o.hair;
 if(o.hairS==='bowl'){// «горшок» с зубчатой чёлкой
  P([[-98,-6],[-100,-90],[-64,-150],[0,-164],[64,-150],[100,-90],[98,-6],[84,-30],[78,-54],[58,-40],[48,-72],[26,-48],[10,-80],[-10,-50],[-30,-78],[-46,-46],[-66,-70],[-80,-40],[-86,-20]]);F(c,7);
  ctx.fillStyle='rgba(255,255,255,0.14)';ell(-20,-130,40,14,-0.2);ctx.fill();S([[40,-140],[56,-100]],4,'rgba(0,0,0,0.2)');}
 else if(o.hairS==='neat'){// зализанные, пробор сбоку
  P([[-98,-10],[-102,-96],[-56,-152],[30,-160],[94,-128],[102,-70],[98,-10],[86,-26],[80,-70],[30,-80],[-24,-74],[-50,-96],[-70,-60],[-86,-26]]);F(c,7);
  S([[-24,-74],[-40,-150]],5,'rgba(255,255,255,0.22)');S([[20,-150],[70,-110]],4,'rgba(255,255,255,0.12)');}
 else if(o.hairS==='bun'){P([[-96,20],[-100,-74],[-52,-130],[52,-130],[100,-74],[96,20],[84,6],[80,-60],[0,-90],[-80,-60],[-84,6]]);F(c,7);S([[-62,-104],[-10,-86]],4,'rgba(0,0,0,0.18)');S([[62,-104],[10,-86]],4,'rgba(0,0,0,0.18)');}}

// ---- каст ----
const HERO={iris:'#7A5434',skin:'#F2D2B2',hair:'#9A5530',hairS:'bowl',top:'#2F7050',inner:'#E2A92E',innerPat:'knit',innerPatC:'rgba(0,0,0,0.12)',straps:'#C2382E',bot:'#2A4A86',shoe:'#F2EEE6',freckles:true,blush:true,ph:0.3};
const NEWK={iris:'#A8AEB6',ph:1.9,prop:'briefcase',skin:'#ECE2D6',hair:'#16151A',hairS:'neat',top:'#25252C',inner:'#3A3A44',turtle:true,bot:'#2E2E36',shoe:'#141418',coat:true,dark:true,small:true,lid:0.35};
const TEACH={iris:'#6A6A70',ph:1.1,prop:'journal',skin:'#EFD2BC',hair:'#E4E0D8',hairS:'bun',top:'#7A3A6A',inner:'#2A3A6A',innerPat:'dots',innerPatC:'rgba(255,255,255,0.8)',skirt:'#2A3A6A',skirtPat:'dots',skirtPatC:'rgba(255,255,255,0.8)',bot:'#E8C8B0',shoe:'#4A2A20',glasses:true,earring:true,mouth:'lips',eyeR:22};
const P_=(base,o)=>Object.assign({},base,o||{});
