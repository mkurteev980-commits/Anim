// ===== «ГРУБЫЙ 2D» v2 — пропорции как в кадре-референсе: крупная голова, узкий прямой торс,
// Копия из serialy/novyi/rough2.js. Подключать после rough.js.
// очень толстые руки с углом в локте и манжетой, ноги — две прямые трубы, ровный толстый контур =====
// Подключать после rough.js (берёт оттуда причёски, аксессуары, каст).
const LW=9;   // ровный контур
F=function(c,lw=4.5){if(!CHK){_F(c,lw);return;}ctx.fillStyle=c;ctx.fill();ctx.lineWidth=LW;ctx.lineJoin='round';ctx.strokeStyle=OLR;ctx.stroke();};
function tubeR(pts,w,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';P(pts,false);ctx.lineWidth=w+LW*2;ctx.strokeStyle=OLR;ctx.stroke();P(pts,false);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}
function mittR(x,y,a,s,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);
 P([[-44,-34],[34,-40],[52,-6],[46,30],[10,54],[-36,46],[-54,10]]);F(col);P([[-46,-14],[-72,0],[-64,28],[-38,24]]);F(col);
 S([[-18,10],[-16,40]],LW*0.7,OLR);S([[4,8],[6,46]],LW*0.7,OLR);S([[24,6],[26,36]],LW*0.7,OLR);ctx.restore();}
function shoeR(x,y,col,dir){P([[x-44,y-46],[x+30+dir*10,y-46],[x+60+dir*14,y-14],[x+60+dir*14,y+2],[x-48,y+2]]);F(col);S([[x-40,y-10],[x+56+dir*14,y-10]],LW*0.6,OLR);}
// фигура: единицы — рост 1000
person=function(x,y,h,o,t){const k=h/1000;ctx.save();ctx.translate(x,y);ctx.scale(k,k);CHK=1;
 const ph=o.ph||0,sk=o.skin;const br=Math.sin(t*2.4+ph)*3;
 ell(0,4,170,26);ctx.fillStyle='rgba(30,15,5,0.2)';ctx.fill();
 // ноги
 if(o.skirt){P([[-118,-470],[118,-470],[132,-250],[-132,-250]]);F(o.skirt);}
 [-1,1].forEach(s=>{tubeR([[s*52,-470],[s*56,-50]],o.skirt?52:70,o.bot);shoeR(s*56,-6,o.shoe||'#F2EEE6',s);});
 ctx.translate(0,br);
 // торс — узкий, почти прямой
 const torso=()=>P([[-122,-800],[-112,-826,-80,-830],[80,-830],[112,-826,122,-800],[110,-470],[-110,-470]]);
 torso();F(o.top);if(o.topPat){pattern(torso,o.topPat,o.topPatC);torso();ctx.lineWidth=LW;ctx.strokeStyle=OLR;ctx.stroke();}
 if(o.inner){const inn=()=>P([[-46,-828],[46,-828],[40,-470],[-40,-470]]);inn();F(o.inner);}
 if(o.turtle){rr(-40,-862,80,46,14);F(o.inner||o.top);}
 if(o.straps){[-1,1].forEach(s=>{P([[s*52,-828],[s*80,-828],[s*76,-560],[s*50,-560]]);F(o.straps);});}
 S([[-80,-560],[-70,-520]],LW*0.5,OLR);S([[70,-700],[60,-660]],LW*0.5,OLR);
 // шея и голова — крупнее, чем раньше
 rr(-24,-880,48,60,8);F(shade(sk,0.9));
 o._t=t;ctx.save();ctx.translate(0,-960);ctx.rotate((o.tilt||0)+Math.sin(t*1.3+ph)*0.012);ctx.scale(0.86,0.86);head(o,t,sk);ctx.restore();
 // руки: очень толстые, угол в локте, манжета
 const A=o.arms||{};[-1,1].forEach(s=>{const d=(s<0?A.l:A.r)||[[s*158,-630],[s*128,-440]];const sh=[s*104,-790];
  tubeR([sh,d[0],d[1]],84,o.top);
  // манжета
  const vx=d[1][0]-d[0][0],vy=d[1][1]-d[0][1],L=Math.hypot(vx,vy),ux=vx/L,uy=vy/L,cx=d[1][0]-ux*26,cy=d[1][1]-uy*26;
  S([[cx-uy*50,cy+ux*50],[cx+uy*50,cy-ux*50]],LW,OLR);
  mittR(d[1][0]+ux*30,d[1][1]+uy*30,Math.atan2(uy,ux)-Math.PI/2,1.25,sk);});
 CHK=0;ctx.restore();extras(x,y,h,o,t);};
// голова: лицо вытянутое, низ мягкий
const _headRough=head;
head=function(o,t,sk){const tn=o.turn||0;ctx.save();ctx.scale(0.92,1.08);
 // мягкий низ лица — подложка под угловатую маску
 _headRough(o,t,sk);ctx.restore();};
