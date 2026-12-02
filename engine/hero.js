// ---------- УНИВЕРСАЛЬНЫЙ ПЕРСОНАЖ (новый стиль) ----------
function hero(x,y,Hh,o,t){const k=Hh/1100;ctx.save();ctx.translate(x,y);ctx.scale(k,k);if(o.lean)ctx.rotate(o.lean);const WK=o.walk;const bob=WK!==undefined?-Math.abs(Math.sin(WK))*10*(o.stride||1):Math.sin((t||0)*2.2+(o.seed||0))*2;ctx.translate(0,-1100+bob);
 const wf=o.wf||1,skin=o.skin||'#F1CDAE',top=o.top,topD=o.topD||shade(o.top,0.85),hs=o.headS||1;
 ell(0,1100,190*wf,26);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fill();
 const X=v=>v*wf;
 // волосы сзади
 const hair=o.hair||'#3A2A22';
 ctx.save();ctx.translate(0,170);ctx.scale(hs,hs);ctx.translate(0,-170);
 if(o.hairS==='long')P([[-70,80],[-92,250,-84,470],[84,470],[92,250,70,80]]),F(hair);
 if(o.hairS==='pony'){P([[50,40],[120,60,110,200],[90,300,60,330],[70,200,40,90]]);F(hair);}
 if(o.hairS==='curly'){for(let i=0;i<12;i++){const a=i/12*Math.PI*2;circ(Math.cos(a)*70,100+Math.sin(a)*84,30);F(hair,4);}}
 ctx.restore();
 // ноги
 const bot=o.bot||'#4E4E58',bt=o.botT||'pants';
 const dL=WK!==undefined?Math.sin(WK)*46*(o.stride||1):0,dR=-dL;
 if(bt==='pants'){P([[X(-82),540],[-6,540],[-10+dL,1050],[-62+dL,1050],[X(-86)+dL*0.4,760]]);F(bot);P([[6,540],[X(82),540],[X(86)+dR*0.4,760],[62+dR,1050],[10+dR,1050]]);F(bot);}
 if(o.mudLegs&&bt==='pants'){const ml=Math.min(1,o.mudLegs);[[-1,dL],[1,dR]].forEach(([s,d])=>{ctx.save();if(s<0)P([[X(-82),540],[-6,540],[-10+d,1050],[-62+d,1050],[X(-86)+d*0.4,760]]);else P([[6,540],[X(82),540],[X(86)+d*0.4,760],[62+d,1050],[10+d,1050]]);ctx.clip();
  const cx=y=>s*44+d*((y-540)/510);const g=ctx.createLinearGradient(0,1050-ml*330,0,1050);g.addColorStop(0,'rgba(74,52,32,0)');g.addColorStop(0.35,'rgba(74,52,32,0.55)');g.addColorStop(1,'rgba(64,44,26,0.92)');ctx.fillStyle=g;ctx.fillRect(-200,700,400,360);
  ctx.fillStyle='rgba(74,52,32,0.85)';[[830,26,18],[860,16,12],[905,22,14],[790,12,9]].forEach(([yy,rx,ry],i)=>{if(i<1+ml*3){ctx.beginPath();ctx.ellipse(cx(yy)+s*(i%2?10:-6),yy,rx,ry,0.3*i,0,Math.PI*2);ctx.fill();}});ctx.restore();});}
 if(bt==='shorts'){P([[X(-82),540],[-4,540],[-8,720],[X(-84),720]]);F(bot);P([[4,540],[X(82),540],[X(84),720],[8,720]]);F(bot);[-1,1].forEach(s=>{P([[s*14,716],[s*70,716],[s*60,1050],[s*16,1050]]);F(skin);});P([[-80,820],[-14,820],[-14,860],[-80,860]]);ctx.fillStyle='rgba(0,0,0,0)';}
 if(bt==='skirt'||bt==='longskirt'){const ly=bt==='skirt'?790:960;[-1,1].forEach(s=>{P([[s*12,ly-20],[s*56,ly-20],[s*52,1050],[s*16,1050]]);F(o.tights||skin);});P([[X(-90),540],[X(90),540],[X(bt==='skirt'?120:130),ly],[X(bt==='skirt'?-120:-130),ly]]);F(bot);}
 // обувь
 const sh=o.shoe||'#2A2A2A';[-1,1].forEach(s=>{const d=s<0?dL:dR,lf=WK!==undefined?Math.max(0,Math.sin(WK*(s<0?1:-1)))*-18*(o.stride||1):0;ctx.save();ctx.translate(d,lf);P([[s*8,1040],[s*66,1040],[s*80,1062],[s*100,1074,s*96,1092],[s*6,1092]]);F(sh);if(o.sneaker){P([[s*4,1080],[s*98,1080],[s*96,1098],[s*6,1098]]);F('#F4F2EE',4);}if(o.mudLegs){ctx.fillStyle='rgba(70,48,28,0.8)';P([[s*6,1056],[s*90,1060],[s*100,1098],[s*6,1098]]);ctx.fill();ctx.beginPath();ctx.ellipse(s*40,1046,22,8,0,0,Math.PI*2);ctx.fill();}ctx.restore();});
 // торс
 const hem=o.long?820:(o.topT==='blazer'?600:560);
 P([[-34,222],[X(-92),240],[X(-100),300],[X(-96),470],[X(o.long?-110:-92),hem],[X(o.long?110:92),hem],[X(96),470],[X(100),300],[X(92),240],[34,222]]);F(top);
 inside(()=>{ctx.fillStyle='rgba(40,20,40,0.13)';ctx.fillRect(X(30),200,200,700);});
 const tt=o.topT;
 if(o.stripes)[-1,1].forEach(s=>{S([[X(s*84),250],[X(s*90),hem-6]],7,o.stripes);S([[X(s*70),250],[X(s*74),hem-6]],7,o.stripes);});
 if(tt==='hoodie'){P([[X(-92),530],[X(92),530],[X(92),562],[X(-92),562]]);F(topD,4);P([[-50,418],[50,418],[66,520],[-66,520]]);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();P([[-48,214],[-78,232,-56,262],[0,280,56,262],[78,232,48,214]]);F(topD,4);[-1,1].forEach(s=>{S([[s*16,270],[s*17,375]],4,'#F4F2EE');});}
 if(tt==='sweater'){P([[X(-92),530],[X(92),530],[X(92),562],[X(-92),562]]);F(topD,4);P([[-34,218],[0,250],[34,218],[0,232]]);F(topD,4);for(let i=0;i<3;i++)S([[X(-80),330+i*60],[X(80),330+i*60]],3,'rgba(255,255,255,0.25)');}
 if(tt==='tshirt'){P([[-34,222],[0,246],[34,222]]);F(topD,4);if(o.dino){P([[-30,380],[-10,340],[20,344],[30,320],[46,326],[40,350],[50,400],[-20,410]]);F('#6FB8A8',3.5);circ(34,332,3);ctx.fillStyle=OL;ctx.fill();}}
 if(!o.back&&(tt==='cardigan'||tt==='blazer'||tt==='jacket'||tt==='uniform')){
  P([[-20,224],[20,224],[30,400],[-30,400]]);F(o.inner||'#F4F2EE',3.5);
  if(o.tie){P([[-8,232],[8,232],[12,360],[0,376],[-12,360]]);F(o.tie,3);}
  P([[-36,222],[X(-70),246],[-14,420],[-6,300]]);F(topD,4);P([[36,222],[X(70),246],[14,420],[6,300]]);F(topD,4);
  S([[0,420],[0,hem]],4);
  const bc=tt==='uniform'?'#D9B04A':(tt==='jacket'?'#C9CDD3':'#E9E1D2');[0,1,2].forEach(i=>{if(440+i*60<hem){circ(14,450+i*60,7);ctx.fillStyle=bc;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=OL;ctx.stroke();}});
  if(tt==='uniform'){rr(X(-86),300,60,50,6);ctx.lineWidth=3.5;ctx.strokeStyle=OL;ctx.stroke();P([[X(40),300],[X(84),300],[X(84),340],[X(62),356],[X(40),340]]);F('#E0A030',3);circ(X(62),322,8);ctx.fillStyle='#C62828';ctx.fill();
   P([[X(-100),240],[X(-50),228],[X(-50),252],[X(-100),262]]);F(topD,3);P([[X(100),240],[X(50),228],[X(50),252],[X(100),262]]);F(topD,3);
   P([[X(-96),520],[X(96),520],[X(96),552],[X(-96),552]]);F('#1E1E24',4);rr(-16,516,32,40,4);ctx.lineWidth=4;ctx.strokeStyle='#C9A24A';ctx.stroke();}
  if(tt==='blazer'||tt==='cardigan'){rr(X(-86),440,54,46,6);ctx.lineWidth=3.5;ctx.strokeStyle=OL;ctx.stroke();rr(X(32),440,54,46,6);ctx.stroke();}
  if(tt==='jacket'){[-1,1].forEach(s=>{S([[s*X(60),300],[s*X(60),360]],3);});P([[X(-92),530],[X(92),530],[X(92),562],[X(-92),562]]);F(topD,4);}}
 if(o.badgeName){rr(X(30),300,70,24,4);F('#F4F2EE',3);}
 if(o.chain){ctx.beginPath();ctx.moveTo(-30,226);ctx.quadraticCurveTo(0,330,30,226);ctx.lineWidth=9;ctx.strokeStyle='#8A6A1A';ctx.stroke();ctx.lineWidth=5;ctx.strokeStyle='#F2C94C';ctx.setLineDash([7,4]);ctx.stroke();ctx.setLineDash([]);}
 if(o.leather){for(let i=0;i<3;i++)S([[X(-80)+i*12,300+i*30],[X(-60)+i*12,420+i*30]],4,'rgba(255,255,255,0.12)');}
 // руки
 const pose=o.pose||'down';
 [-1,1].forEach(s=>{let pts=[[s*X(96),262],[s*X(112),440],[s*X(118),606]];let hand='fist';
  if(pose==='hips')pts=[[s*X(96),262],[s*X(170),400],[s*X(100),520]];
  if(pose==='book'&&s===-1)pts=[[-X(96),262],[-X(112),420],[-20,470]];
  if(pose==='cane'&&s===1)pts=[[X(96),262],[X(130),420],[X(160),560]];
  if(pose==='wave'&&s===1){pts=[[X(96),262],[X(190),220],[X(220),60]];hand='palm';}
  const cu=o.arms&&o.arms[s<0?'l':'r'];if(cu){pts=[[s*X(96),262],cu.e,cu.w];hand=cu.h||'fist';}
  if(WK!==undefined&&!cu&&pose==='down'){const sw=Math.sin(WK)*(s<0?-1:1);pts=[[s*X(96),262],[s*X(112)+sw*30,440],[s*X(118)+sw*70,600]];}
  arm(pts,50*Math.min(wf,1.15),top,tt==='hoodie'||tt==='sweater'?topD:null,hand==='point'?'fist':hand,s,skin);if(hand==='point'){const [ex,ey]=pts[1],[wx,wy]=pts[2];const an=Math.atan2(wy-ey,wx-ex);ctx.save();ctx.translate(wx+Math.cos(an)*40,wy+Math.sin(an)*40);ctx.rotate(an);rr(10,-9,60,18,9);F(skin,3.5);ctx.restore();}});
 if(pose==='book'){ctx.save();ctx.translate(-10,470);ctx.rotate(-0.15);rr(-70,-60,140,110,6);F('#3E6A4A',4);rr(-60,-50,120,90,4);F('#F4EBDD',3);ctx.restore();fist(-20,500,Math.PI*0.5,-1,skin);}
 if(pose==='cane'){S([[X(170),580],[X(180),1090]],12,'#5A3A22');S([[X(150),580],[X(170),560,X(190),580]],12,'#5A3A22');}
 // шея, голова
 P([[-20,170],[20,170],[22,228],[0,240],[-22,228]]);F(skin);
 ctx.save();ctx.translate(0,170);ctx.scale(hs,hs);if(o.tilt)ctx.rotate(o.tilt);ctx.translate(0,-170);
 if(o.ears)[-1,1].forEach(s=>{ell(s*66,118,12,20);F(skin,4);});
 const HS=o.head||'round';
 if(HS==='long')ell(0,104,56,100);else if(HS==='wide')ell(0,114,80,78);else if(HS==='square')rr(-68,26,136,170,40);else if(HS==='egg')P([[0,14],[60,20,70,110],[66,190,0,206],[-66,190,-70,110],[-60,20,0,14]]);else if(HS==='pear')P([[0,22],[48,24,60,90],[86,170,0,206],[-86,170,-60,90],[-48,24,0,22]]);else ell(0,108,66,88);F(skin);
 if(o.chin)S([[-14,200],[0,206,14,200]],3,'rgba(0,0,0,0.3)');
 if(o.back){ell(0,92,70,86);F(o.hair||'#3A2A22');S([[-20,40],[-10,120]],3,'rgba(0,0,0,0.25)');S([[20,40],[12,120]],3,'rgba(0,0,0,0.25)');ctx.restore();ctx.restore();return;}
 if(o.blush)[-1,1].forEach(s=>{ell(s*44,148,14,8);ctx.fillStyle='rgba(230,110,110,0.3)';ctx.fill();});
 if(o.scratch){S([[-58,118],[-30,140]],3,'rgba(190,50,50,0.8)');S([[-50,132],[-28,150]],2.5,'rgba(190,50,50,0.7)');S([[30,170],[52,160]],2.5,'rgba(190,50,50,0.6)');ctx.fillStyle='rgba(74,52,32,0.55)';ctx.beginPath();ctx.ellipse(44,150,12,7,0.4,0,Math.PI*2);ctx.fill();}
 if(o.bruise){const s=o.bruiseSide||1,bk=Math.min(1,o.bruise);ctx.save();ctx.globalAlpha=bk;ell(s*46,142,30,24);ctx.fillStyle='rgba(120,60,140,0.55)';ctx.fill();ell(s*48,144,19,15);ctx.fillStyle='rgba(80,40,110,0.6)';ctx.fill();ell(s*40,136,9,6);ctx.fillStyle='rgba(170,90,90,0.5)';ctx.fill();ctx.restore();}
 if(o.wrinkles){S([[-50,150],[-42,162]],2.5);S([[50,150],[42,162]],2.5);S([[-20,40],[20,40]],2.5);}
 if(o.freckles)[[-42,140],[-34,146],[-48,148],[42,140],[34,146],[48,148]].forEach(([fx,fy])=>{circ(fx,fy,2.5);ctx.fillStyle='rgba(160,90,60,0.6)';ctx.fill();});
 const ex=o.eyeX||30,ey=o.eyeY||108,er=o.eyeR||27,look=o.look||[2,3],lid=o.lid||0.18;
 if(o.eyeS==='dot'||o.eyeS==='narrow'||o.eyeS==='sleepy'){[-1,1].forEach(s=>{const cx=s*ex;
  if(o.eyeS==='dot'){if(lid>0.8)S([[cx-10,ey],[cx+10,ey]],4);else{circ(cx+look[0]*0.3,ey+look[1]*0.3,9);ctx.fillStyle='#1A1212';ctx.fill();circ(cx+look[0]*0.3-3,ey+look[1]*0.3-3,3);ctx.fillStyle='#fff';ctx.fill();}}
  else{const ry=o.eyeS==='narrow'?11:13;if(lid>0.8)S([[cx-20,ey+2],[cx,ey+6,cx+20,ey+2]],4);else{ell(cx,ey,22,ry);ctx.fillStyle='#fff';ctx.fill();ctx.save();ell(cx,ey,22,ry);ctx.clip();circ(cx+look[0]*0.5,ey+look[1]*0.3,ry);ctx.fillStyle=o.iris||'#4A3A2A';ctx.fill();circ(cx+look[0]*0.5,ey+look[1]*0.3,ry*0.5);ctx.fillStyle='#1A1212';ctx.fill();if(o.eyeS==='sleepy'){ctx.fillStyle=skin;ctx.fillRect(cx-24,ey-ry-2,48,ry+2);}ctx.restore();ell(cx,ey,22,ry);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();if(o.eyeS==='sleepy')S([[cx-22,ey],[cx+22,ey]],4);}}
  const b=o.brow||'calm',bc=o.browC||OL,bw=o.browW||5,by=ey-24;
  if(b==='angry')S([[cx-s*4,by+6],[cx+s*26,by-6]],bw,bc);else if(b==='sad')S([[cx-s*8,by-6],[cx+s*24,by+4]],bw,bc);else if(b==='up')S([[cx-18,by-4],[cx,by-14,cx+18,by-4]],bw,bc);else S([[cx-18,by],[cx,by-6,cx+18,by]],bw,bc);});
  if(o.unibrow)S([[-10,ey-26],[10,ey-26]],o.browW||5,o.browC||OL);}
 else [-1,1].forEach(s=>{const cx=s*ex;circ(cx,ey,er);ctx.fillStyle='#fff';ctx.fill();
  inside(()=>{circ(cx+look[0],ey+look[1],er*0.66);ctx.fillStyle=o.iris||'#6A4A2A';ctx.fill();circ(cx+look[0],ey+look[1],er*0.36);ctx.fillStyle='#1A1212';ctx.fill();circ(cx+look[0]-6,ey+look[1]-7,er*0.18);ctx.fillStyle='#fff';ctx.fill();ctx.fillStyle=skin;ctx.fillRect(cx-er-2,ey-er-2,er*2+4,lid*2*er+2);});
  circ(cx,ey,er);ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();
  clipCirc(cx,ey,er,()=>S([[cx-er,ey-er+lid*2*er],[cx,ey-er+lid*2*er-3,cx+er,ey-er+lid*2*er]],4));
  const b=o.brow||'calm';const bc=o.browC||OL,bw=o.browW||4;
  if(b==='sad')S([[cx-s*10,ey-er-18],[cx+s*22,ey-er-6]],bw,bc);
  else if(b==='angry')S([[cx-s*6,ey-er-4],[cx+s*26,ey-er-16]],bw,bc);
  else if(b==='up')S([[cx-er*0.7,ey-er-14],[cx,ey-er-24,cx+er*0.8,ey-er-14]],bw,bc);
  else S([[cx-er*0.7,ey-er-10],[cx,ey-er-16,cx+er*0.8,ey-er-10]],bw,bc);
  if(o.lashes)S([[cx+s*er*0.8,ey-er*0.55],[cx+s*er*1.12,ey-er*0.8]],3);});
 if(o.glasses){[-1,1].forEach(s=>{circ(s*30,108,33);ctx.lineWidth=5;ctx.strokeStyle=o.glasses;ctx.stroke();});S([[-3,104],[3,104]],5,o.glasses);}
 const NS=o.nose;if(NS==='big'){ell(4,146,18,14);F(shade(skin,0.93),3.5);}else if(NS==='pointy'){P([[0,118],[22,158],[2,160]]);F(skin,3.5);}else if(NS==='round'){circ(2,146,12);F(shade(skin,0.9),3.5);}else if(NS==='potato'){ell(0,148,22,16);F(shade(skin,0.88),3.5);circ(-8,152,3);ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fill();circ(8,152,3);ctx.fill();}else if(NS==='hook'){P([[0,112],[18,140],[16,160],[-2,156]]);F(skin,3.5);}else S([[6,138],[12,150,2,154]],3.5);
 if(o.mole){circ(-40,170,5);ctx.fillStyle='#4A2A1A';ctx.fill();}
 if(o.stubble){ctx.save();ctx.globalAlpha=0.35;P([[-62,150],[-50,200,0,212],[50,200,62,150],[40,180,0,196],[-40,180,-62,150]]);ctx.fillStyle=o.stubble===true?'#3A3A3A':o.stubble;ctx.fill();ctx.restore();}
 const m=o.mouth||'flat';
 if(o.beard){const bc=o.beard===true?(o.hair||'#3A2A20'):o.beard;P([[-84,110],[-80,170],[-52,222],[0,246],[52,222],[80,170],[84,110],[60,150],[30,186],[0,192],[-30,186],[-60,150]]);F(bc,4);P([[-24,182],[0,176],[24,182],[0,196]]);ctx.fillStyle='#8A3A3A';ctx.fill();}
 if(o.mustache){P([[-36,160],[-26,150,0,154],[26,150,36,160],[18,164,0,160],[-18,164,-36,160]]);F(o.mustache,3.5);}
 if((o.mouthOpen||0)>0.08){ell(0,176,16,4+o.mouthOpen*13);F('#5A2424',3.5);}else if(m==='smile')S([[-20,170],[0,186,20,170]],4);else if(m==='grin'){P([[-24,168],[24,168],[16,188,0,190],[-16,188,-24,168]]);F('#fff',3.5);}else if(m==='sad')S([[-14,178],[0,170,14,178]],4);else if(m==='smirk')S([[-14,176],[4,180,20,168]],4);else S([[-14,176],[14,176]],4);
 if(o.lips)S([[-12,177],[2,182,14,175]],4,o.lips);
 // причёски спереди
 const hS=o.hairS;
 if(hS==='long')P([[0,16],[-60,18,-74,80],[-80,150,-80,220],[-84,320,-86,470],[-56,470],[-54,320,-58,200],[-66,140,-62,90],[-50,52,-14,44],[-4,40,0,34],[4,40,14,44],[50,52,62,90],[66,140,58,200],[54,320,56,470],[86,470],[84,320,80,220],[80,150,74,80],[60,18,0,16]]),F(hair);
 if(hS==='bun'||hS==='greyBun'){circ(0,12,34);F(hair);P([[-68,100],[-74,24,0,18],[74,24,68,100],[60,60],[30,40,0,46],[-30,40,-60,60]]);F(hair);S([[0,22],[-6,44]],3);}
 if(hS==='short'){P([[-68,96],[-76,10,0,8],[76,10,68,96],[62,60],[40,40,10,48],[-30,30,-62,60]]);F(hair);}
 if(hS==='messy'){P([[-70,100],[-80,0,-20,6],[-6,-14],[10,4],[30,-10],[40,8],[80,10,70,100],[60,56],[40,36],[20,52],[0,36],[-20,52],[-40,36],[-62,60]]);F(hair);}
 if(hS==='pony'){P([[-68,100],[-74,14,0,12],[74,14,68,100],[62,64],[30,34,-10,42],[-50,50,-62,70]]);F(hair);circ(58,30,12);F('#E06A5A',3);}
 if(hS==='curly'){for(let i=0;i<7;i++){circ(-60+i*20,30+Math.abs(i-3)*8,26);F(hair,3.5);}}
 if(hS==='buzz'){P([[-66,90],[-70,20,0,18],[70,20,66,90],[56,56,0,46],[-56,56,-66,90]]);F(hair);}
 if(hS==='mullet'){P([[-68,96],[-76,6,0,4],[76,6,68,96],[60,54],[30,36,0,44],[-30,36,-60,54]]);F(hair);P([[-70,90],[-80,180,-60,240],[-40,220],[-50,150]]);F(hair);P([[70,90],[80,180,60,240],[40,220],[50,150]]);F(hair);}
 if(hS==='sidepart'){P([[-70,110],[-82,0,10,4],[78,8,70,110],[64,70],[50,40,-20,50],[-50,60,-66,90]]);F(hair);S([[-24,10],[-20,48]],3,'rgba(255,255,255,0.35)');}
 if(hS==='perm'){for(let i=0;i<11;i++){const a=Math.PI*(0.95+i*0.11);circ(Math.cos(a)*78,100+Math.sin(a)*96,30);F(hair,3);}for(let i=0;i<4;i++){circ(-84+(i%2)*168,150+Math.floor(i/2)*60,26);F(hair,3);}}
 if(hS==='flattop'){P([[-68,100],[-70,-10],[70,-10],[68,100],[58,50],[0,40],[-58,50]]);F(hair);}
 if(hS==='bowl'){P([[-74,110],[-80,0,0,-2],[80,0,74,110],[70,80],[-70,80]]);F(hair);S([[-70,80],[70,80]],4);}
 if(o.hat==='ushanka'){const c=o.hatC||'#5A4030',f=o.furC||'#8A6A4A';P([[-80,70],[-84,-20,0,-30],[84,-20,80,70]]);F(c);P([[-90,60],[90,60],[92,90],[-92,90]]);F(f);[-1,1].forEach(s=>{P([[s*76,80],[s*104,90],[s*100,210],[s*72,190]]);F(f);});}
 if(o.hat==='petushok'){const c=o.hatC||'#C83A3A';P([[-72,80],[-78,-10,-10,-40],[30,-70],[50,-60],[60,-10,72,80]]);F(c);P([[-74,64],[74,64],[74,90],[-74,90]]);F(o.hatC2||'#F4F2EE');for(let i=0;i<5;i++)S([[-60+i*30,0],[-60+i*30,60]],3,'rgba(255,255,255,0.4)');circ(44,-66,20);F(o.hatC2||'#F4F2EE',3);}
 if(o.hat==='kepka'){const c=o.hatC||'#4A4A50';P([[-74,70],[-80,0,0,-10],[80,0,74,70]]);F(c);P([[-70,60],[100,58],[110,78],[-70,80]]);F(shade(c,0.8),4);circ(0,-6,8);F(shade(c,0.7),2);}
 if(o.scarf){const c=o.scarf;P([[-60,214],[60,214],[66,250],[-66,250]]);F(c,4);P([[20,240],[56,244],[64,360],[30,356]]);F(c,4);for(let i=0;i<3;i++)S([[-50+i*40,220],[-46+i*40,246]],4,'rgba(255,255,255,0.35)');}
 if(o.cap==='back'){P([[-70,60],[-70,-10,0,-14],[70,-10,70,60],[0,50]]);F(o.capC||'#C9473E');P([[-40,40],[-110,40],[-114,58],[-40,62]]);F(shade(o.capC||'#C9473E',0.8),4);}
 if(o.cap==='police'){const ty=20;P([[-80,ty+10],[-96,ty-50,-50,ty-68],[50,ty-68],[96,ty-50,80,ty+10]]);F('#2B3F86');P([[-74,ty],[74,ty],[74,ty+24],[-74,ty+24]]);F('#1E2A55');S([[-72,ty+10],[72,ty+10]],8,'#C62828');P([[-62,ty+22],[62,ty+22],[50,ty+46],[-50,ty+46]]);F('#141414',3);circ(0,ty-34,14);F('#E0B030',3);}
 if(o.earrings)[-1,1].forEach(s=>{circ(s*66,150,6);ctx.fillStyle='#D9B04A';ctx.fill();});
 if(o.hairS==='bald'){ell(-20,40,22,10,-0.4);ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fill();}
 if(o.scar)S([[38,70],[50,150]],4,'#B5525A'),S([[36,92],[52,98]],3,'#B5525A'),S([[38,118],[54,124]],3,'#B5525A');
 if(o.shades){[-1,1].forEach(s=>{P([[s*6,92],[s*60,88],[s*58,118,s*34,130],[s*10,124,s*6,92]]);F('#141418',4);S([[s*20,98],[s*40,96]],3,'rgba(255,255,255,0.45)');});S([[-6,96],[6,96]],5);}
 if(o.earpiece){S([[-66,130],[-80,170,-70,230]],3,'#3A3A3A');circ(-66,126,7);ctx.fillStyle='#2A2A2A';ctx.fill();}
 ctx.restore();
 if(o.mud){const M=[[-60,330,34,22,0],[50,400,40,26,0],[-30,480,30,18,0],[70,540,36,20,0],[-80,600,30,18,0],[10,620,44,22,0],[-130,360,22,16,0],[130,420,24,16,0],[-50,690,30,20,1],[60,700,34,22,1],[-30,140,14,10,2],[40,170,11,8,2],[-120,560,20,14,0],[120,300,18,12,0]];
  const n=Math.ceil(M.length*Math.min(1,o.mud));ctx.save();for(let i=0;i<n;i++){const [mx,my,rx,ry]=M[i];ctx.globalAlpha=0.82;ctx.fillStyle=i%3?'#4A3420':'#5A4028';ctx.beginPath();ctx.ellipse(mx,my,rx,ry,(i*0.7)%3,0,Math.PI*2);ctx.fill();for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(mx+Math.cos(i*2+j*2.1)*(rx+10),my+Math.sin(i*2+j*2.1)*(ry+8),5+((i+j)%3)*2,0,Math.PI*2);ctx.fill();}
   if(i%4===1){ctx.fillRect(mx-4,my+ry-4,8,18+((i*7)%10));}}ctx.restore();}
 ctx.restore();}
function shade(hex,k){const n=parseInt(hex.slice(1),16);return `rgb(${(n>>16)*k|0},${((n>>8)&255)*k|0},${(n&255)*k|0})`;}
