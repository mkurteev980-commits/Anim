// ===== СТИЛЬ «ГРУБЫЙ 2D»: толстые чёрные контуры, плоские цвета, угловатые формы, огромные кисти =====
// Копия из serialy/novyi/rough.js. Подключать после chars.js «Новенького» (без style3/style4). Лист: serialy/novyi/character_sheet.html
// Подключать после chars.js «Новенького» (person/tube/mitt/pattern/shoe). Без style3/style4.
const OLR='#141012';let CHK=0;
const _F=F;F=function(c,lw=4.5){_F(c,CHK?Math.max(lw,5)*1.8:lw);};
const _S=S;S=function(pts,lw=4,col){_S(pts,CHK&&(col===OL2||col===undefined)?lw*1.6:lw,col);};
tube=function(pts,w,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';P(pts,false);ctx.lineWidth=w+18;ctx.strokeStyle=OLR;ctx.stroke();P(pts,false);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();ctx.restore();};
const _mitt=mitt;mitt=function(x,y,a,s,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1.4*(s||1),1.4*(s||1));
 P([[-40,-30],[30,-36],[46,-4],[40,28],[8,48],[-32,40],[-48,8]]);_F(col,7);P([[-42,-12],[-64,0],[-56,24],[-34,20]]);_F(col,6.5);
 _S([[-16,8],[-14,36]],5,OLR);_S([[4,6],[6,40]],5,OLR);_S([[22,4],[24,32]],5,OLR);ctx.restore();};
const _person=person;person=function(x,y,h,o,t){CHK=1;_person(x,y,h,o,t);CHK=0;extras(x,y,h,o,t);};
// --- голова: угловатое лицо, большие круглые глаза с радужкой, нос-уголок, маленький рот
head=function(o,t,sk){const tn=o.turn||0,dk=shade(sk,0.8);
 const FACE=()=>P([[-78,-100],[78,-100],[88,8],[66,96],[22,124],[-22,124],[-66,96],[-88,8]]);
 if(o.hairS==='bob'){P([[-104,90],[-110,-60],[-70,-136],[70,-136],[110,-60],[104,90],[70,96],[76,-40],[-76,-40],[-70,96]]);_F(o.hair,10);}
 [-1,1].forEach(s=>{const ex=s*88+tn*10;P([[ex,-14],[ex+s*24,-6],[ex+s*26,30],[ex+s*8,44],[ex,40]]);_F(sk,8);});
 FACE();_F(sk,10);
 if(o.mole){circ(-50+tn*12,70,5);ctx.fillStyle='#3A2418';ctx.fill();}
 if(o.freckles)[-1,1].forEach(s=>{[[0,0],[12,-6],[22,4],[8,10],[26,-2],[16,14]].forEach(([fx,fy])=>{circ(s*(38+fx)+tn*12,50+fy,3.4);ctx.fillStyle='#B0623E';ctx.fill();});});
 const lk=o.look||[0,0],lid=Math.max(o.lid||0,o.noBlink?0:blinkK(o._t||0,o.ph||0)),er=o.eyeR||27;
 [-1,1].forEach(s=>{const ex=s*31+tn*16,ey=6;circ(ex,ey,er);ctx.fillStyle='#fff';ctx.fill();
  const ix=ex+lk[0]*0.5,iy=ey+lk[1]*0.45;circ(ix,iy,o.small?9:13);ctx.fillStyle=o.iris||'#7A4A28';ctx.fill();circ(ix,iy,o.small?4.5:7);ctx.fillStyle='#120E0E';ctx.fill();circ(ix+4,iy-4,3.5);ctx.fillStyle='#fff';ctx.fill();
  if(lid>0){ctx.save();circ(ex,ey,er);ctx.clip();ctx.fillStyle=sk;ctx.fillRect(ex-er-3,ey-er-3,2*er+6,(2*er+6)*lid);ctx.restore();_S([[ex-er,ey-er+lid*2*er],[ex+er,ey-er+lid*2*er]],8,OLR);}
  circ(ex,ey,er);ctx.lineWidth=8;ctx.strokeStyle=OLR;ctx.stroke();});
 const b=o.brow||0;[-1,1].forEach(s=>{const bx=s*31+tn*16;_S([[bx-s*18,-34-b*8],[bx+s*18,-40+b*2]],9,o.browC||shade(o.hair,0.7));});
 _S([[8+tn*20,22],[18+tn*22,58],[2+tn*20,62]],7,OLR);
 const m=o.mouth||'line',mx=tn*16,my=88;
 if(m==='o'){ell(mx,my,10,13);_F('#7A2A2A',7);}else if(m==='grin'){P([[mx-22,my-6],[mx+22,my-6],[mx+12,my+10],[mx-12,my+10]]);_F('#7A2A2A',7);P([[mx-16,my-5],[mx+16,my-5],[mx+14,my+1],[mx-14,my+1]]);ctx.fillStyle='#fff';ctx.fill();}
 else if(m==='frown'){_S([[mx-16,my+6],[mx,my-2],[mx+16,my+6]],8,OLR);}else _S([[mx-14,my],[mx+14,my]],8,OLR);
 if(o.sweat){P([[100,-40],[112,-12],[100,0],[88,-12]]);_F('#BFE0FF',6);}
 hair(o);
 if(o.glasses){[-1,1].forEach(s=>{const ex=s*33+tn*16;rr(ex-34,-26,68,62,8);ctx.fillStyle='rgba(200,215,225,0.25)';ctx.fill();ctx.lineWidth=11;ctx.strokeStyle=OLR;ctx.stroke();});_S([[-6,-2],[6,-2]],10,OLR);}
 if(o.bandaid){ctx.save();ctx.translate(14+tn*20,30);ctx.rotate(-0.5);rr(-30,-11,60,22,6);_F('#E8C49A',6);[[-14,0],[0,0],[14,0]].forEach(([dx,dy])=>{circ(dx,dy,2.5);ctx.fillStyle='#A07A50';ctx.fill();});ctx.restore();}
 if(o.mustache){P([[-50,72],[-10,62],[0,70],[10,62],[50,72],[44,86],[10,80],[0,84],[-10,80],[-44,86]]);_F(o.mustache,8);}};
hair=function(o){const c=o.hair;
 if(o.hairS==='curly'){const pts=[[-94,-62],[-98,-108],[-70,-146],[-30,-164],[10,-170],[50,-160],[84,-134],[100,-94],[96,-60],[60,-96],[20,-88],[-20,-98],[-60,-86]];
  ctx.save();pts.forEach(([x,y],i)=>{circ(x,y,i>8?26:40);ctx.lineWidth=20;ctx.strokeStyle=OLR;ctx.stroke();});pts.forEach(([x,y],i)=>{circ(x,y,i>8?26:40);ctx.fillStyle=c;ctx.fill();});
  [[-50,-120],[0,-140],[50,-120],[-80,-80],[80,-90]].forEach(([x,y])=>{P([[x-14,y+6],[x,y-10,x+14,y+6]],false);ctx.lineWidth=5;ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.stroke();});ctx.restore();}
 else if(o.hairS==='bob'){P([[-92,-30],[-96,-96],[-56,-140],[56,-140],[96,-96],[92,-30],[70,-40],[60,-70],[-60,-70],[-70,-40]]);_F(c,10);for(let k=0;k<6;k++)_S([[-60+k*24,-70],[-56+k*24,-40]],5,shade(c,0.8));}
 else if(o.hairS==='side'){[-1,1].forEach(s=>{P([[s*80,-60],[s*96,-50],[s*98,10],[s*84,20],[s*76,-20]]);_F(c,8);});}
 if(o.beret){ctx.save();ctx.translate(-10,-130);ctx.rotate(-0.18);ell(0,0,128,40);_F(o.beret,10);ell(0,-14,104,30);_F(o.beret,8);rr(-6,-60,12,22,4);_F(o.beret,6);circ(70,-6,16);_F('#E0B030',7);circ(70,-6,6);ctx.fillStyle='#C8302A';ctx.fill();ctx.restore();}
 if(o.cap){ctx.save();ctx.translate(0,-118);P([[-100,30],[-96,-30],[-50,-60],[60,-60],[100,-24],[104,30]]);_F(o.cap,10);P([[20,30],[150,30],[140,52],[10,52]]);_F(shade(o.cap,0.8),9);_S([[-60,-40],[-40,24]],5,'rgba(0,0,0,0.3)');ctx.restore();}};
// --- одежда и предметы поверх фигуры
function extras(x,y,h,o,t){const k=h/1000;ctx.save();ctx.translate(x,y);ctx.scale(k,k);const bob=Math.sin(t*2.4+(o.ph||0))*3;ctx.translate(0,bob);CHK=1;
 if(o.band){[-1,1].forEach(s=>{rr(s>0?52:-118,-690,66,40,4);_F(o.band,8);});}
 if(o.hood){P([[-96,-812],[-80,-842],[80,-842],[96,-812],[56,-800],[-56,-800]]);_F(o.hood,9);}
 if(o.bag){_S([[-110,-800],[120,-520]],22,OLR);_S([[-110,-800],[120,-520]],12,o.bag);rr(60,-560,140,120,14);_F(o.bag,9);rr(80,-540,100,30,6);_F(shade(o.bag,0.8),7);}
 if(o.vest){P([[-150,-760],[-140,-812],[-60,-818],[-30,-600],[-118,-480]]);_F(o.vest,9);P([[150,-760],[140,-812],[60,-818],[30,-600],[118,-480]]);_F(o.vest,9);
  [[-140,-640,-40,-630],[140,-640,40,-630],[-134,-560,-60,-552],[134,-560,60,-552]].forEach(([a,b2,c,d])=>{_S([[a,b2],[c,d]],16,OLR);_S([[a,b2],[c,d]],8,'#D8DCE0');});}
 if(o.check){const ap=()=>P([[-96,-700],[96,-700],[116,-300],[-116,-300]]);ap();_F(o.check,9);ctx.save();ap();ctx.clip();for(let yy=-700;yy<-300;yy+=40)for(let xx=-120;xx<120;xx+=40)if(((yy+xx)/40|0)%2===0){ctx.fillStyle='rgba(60,30,20,0.35)';ctx.fillRect(xx,yy,40,40);}ctx.restore();ap();ctx.lineWidth=9;ctx.strokeStyle=OLR;ctx.stroke();_S([[-96,-700],[-50,-818]],9,OLR);_S([[96,-700],[50,-818]],9,OLR);}
 if(o.string){const hx=-150,hy=-380;_S([[hx,hy],[hx-30,hy+120]],6,OLR);_S([[hx,hy],[hx+30,hy+120]],6,OLR);[[-20,150],[20,160],[0,190],[-30,200],[28,205]].forEach(([dx,dy])=>{circ(hx+dx,hy+dy,26);_F('#F09030',7);});ctx.save();ctx.beginPath();ctx.ellipse(hx,hy+180,60,70,0,0,Math.PI*2);ctx.lineWidth=4;ctx.strokeStyle=OLR;for(let a=0;a<6;a++){ctx.moveTo(hx-60+a*24,hy+110);ctx.lineTo(hx-40+a*16,hy+250);}ctx.stroke();ctx.restore();}
 if(o.broom){_S([[-170,-900],[-210,-60]],26,OLR);_S([[-170,-900],[-210,-60]],14,'#B07A3E');P([[-260,-80],[-160,-80],[-130,40],[-300,40]]);_F('#C8A050',9);for(let k=0;k<7;k++)_S([[-270+k*22,-60],[-280+k*26,36]],4,'rgba(80,50,10,0.5)');}
 CHK=0;ctx.restore();}
// ---- каст нового сериала
const TIMUR={ph:0.2,skin:'#E8C098',hair:'#1E1A1A',hairS:'curly',iris:'#6A4428',top:'#E8B020',band:'#8A8F98',hood:'#8A8F98',inner:'#8A8F98',bot:'#4A505C',shoe:'#C8302A',bag:'#2E3E6A',freckles:false,bandaid:true};
const ZINA={ph:1.1,skin:'#F0D0B8',hair:'#C8C4BC',hairS:'bob',beret:'#6A3A7A',iris:'#5A6A50',top:'#2E7A80',check:'#C8A070',skirt:'#2E7A80',bot:'#E8C8A8',shoe:'#7A2A30',mole:true,string:true,mouth:'frown',browC:'#7A7068'};
const GOSHA={ph:2.0,skin:'#E8B890',hair:'#8A7A6A',hairS:'side',cap:'#4A4A50',mustache:'#6A4A30',iris:'#4A5A7A',top:'#2E4A7A',vest:'#E8702A',bot:'#3A3A40',shoe:'#1A1A1E',broom:true,mouth:'grin'};
// ---- неровный «рукодельный» контур: второй проход со сдвигом и другой толщиной
F=function(c,lw=4.5){if(!CHK){_F(c,lw);return;}const L=Math.max(lw,5)*1.8;_F(c,L);ctx.save();const j=(Math.sin(c.length*13.7+L)*1.5);ctx.translate(j,-j*0.7);ctx.lineWidth=L*0.55;ctx.strokeStyle=OLR;ctx.stroke();ctx.restore();};
tube=function(pts,w,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';P(pts,false);ctx.lineWidth=w+18;ctx.strokeStyle=OLR;ctx.stroke();ctx.save();ctx.translate(1.8,-1.4);P(pts,false);ctx.lineWidth=w+12;ctx.stroke();ctx.restore();P(pts,false);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
 const p0=pts[0],p1=pts[pts.length-1];const e=p1.length>=4?[p1[p1.length-2],p1[p1.length-1]]:p1;_S([[p0[0]*0.4+e[0]*0.6+w*0.15,p0[1]*0.4+e[1]*0.6],[p0[0]*0.3+e[0]*0.7+w*0.25,p0[1]*0.3+e[1]*0.7+14]],4,'rgba(20,16,18,0.55)');ctx.restore();};
// ---- шляпа, тёмные очки, пальто
const _hairR=hair;hair=function(o){_hairR(o);
 if(o.hat){ctx.save();ctx.translate(0,-104);ell(0,20,150,30);_F(o.hat,10);P([[-84,20],[-80,-70],[-40,-92],[0,-78],[40,-92],[80,-70],[84,20]]);_F(o.hat,10);rr(-84,-6,168,24,4);_F('#2A2420',8);ctx.restore();}};
const _headR=head;head=function(o,t,sk){_headR(o,t,sk);if(o.shades){[-1,1].forEach(s=>{const ex=s*33;rr(ex-36,-24,72,52,10);_F('#141218',10);_S([[ex-24,-14],[ex-8,-14]],4,'rgba(255,255,255,0.5)');});_S([[-6,-4],[6,-4]],10,OLR);}};
const _extras=extras;extras=function(x,y,h,o,t){const k=h/1000;if(o.coat2){ctx.save();ctx.translate(x,y);ctx.scale(k,k);CHK=1;P([[-122,-500],[122,-500],[150,-170],[-150,-170]]);_F(o.top,9);_S([[0,-500],[0,-176]],6,OLR);_S([[-60,-480],[-80,-200]],4,'rgba(20,16,18,0.5)');_S([[70,-470],[86,-220]],4,'rgba(20,16,18,0.5)');
 [[-24,-440],[-24,-340],[-24,-240]].forEach(([bx,by])=>{circ(bx,by,9);_F('#2A2420',4);});P([[-70,-816],[0,-700],[-30,-818]]);_F(shade(o.top,1.25),8);P([[70,-816],[0,-700],[30,-818]]);_F(shade(o.top,1.25),8);CHK=0;ctx.restore();}
 _extras(x,y,h,o,t);};
const ZHILEC={ph:2.7,skin:'#E2DCD2',hair:'#2A2420',hairS:'side',hat:'#3A3430',shades:true,iris:'#3A3A3A',top:'#6A5E52',inner:'#2E2C30',turtle:true,bot:'#2E2C30',shoe:'#1A1A1E',coat2:true,mouth:'line'};
