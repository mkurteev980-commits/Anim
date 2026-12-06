function hex(c){if(c.startsWith('rgb'))return c.match(/[\d.]+/g).slice(0,3).map(Number);c=c.replace('#','');return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16));}
function sh(c,k){return 'rgb('+hex(c).map(v=>Math.round(clamp(v*k,0,255))).join(',')+')';}
function lt(c,k){return 'rgb('+hex(c).map(v=>Math.round(v+(255-v)*k)).join(',')+')';}
function ell(x,y,rx,ry,r){ctx.beginPath();ctx.ellipse(x,y,Math.abs(rx),Math.abs(ry),r||0,0,Math.PI*2);}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function poly(p){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();}
let OLW=7;const OL='#1E1A24';
function F(c,w){ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w===undefined?OLW:w;ctx.strokeStyle=OL;ctx.lineJoin='round';ctx.stroke();}
function line(p,w,c){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=w;ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
// рукав-труба: обводка + заливка + длинный блик
function tube(p,w,col){line(p,w+OLW*2,OL);line(p,w,col);const q=p.map(([x,y],i)=>[x-w*0.18,y-(i?0:-w*0.25)]);ctx.save();ctx.globalAlpha=0.35;line([[q[0][0],q[0][1]+w*0.3],...q.slice(1,-1),[q[q.length-1][0],q[q.length-1][1]-w*0.5]],w*0.22,lt(col,0.45));ctx.restore();}
function hand(x,y,u,a,skin,clench){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);rr(-u*0.3,-u*0.12,u*0.6,u*0.62,u*0.22);F(skin);if(!clench){[-0.12,0.02,0.16].forEach(k=>line([[k*u,u*0.2],[k*u,u*0.46]],3,'rgba(60,30,30,0.55)'));ell(-u*0.3,u*0.12,u*0.12,u*0.2,0.5);F(skin);}else{line([[-u*0.2,u*0.3],[u*0.2,u*0.3]],3,'rgba(60,30,30,0.55)');}ctx.restore();}
const L=line;
// ---------- персонаж «как в референсе»: голова 1/8, длинное тело, руки до бедра ----------
function arm3(pts,w,col){L3(pts,w+OLW*2,OL);L3(pts,w,col);ctx.save();ctx.globalAlpha=0.55;L3(pts.map(([x,y],i)=>[x-w*0.18,y]).slice(0,-1).concat([[pts[pts.length-1][0]-w*0.18,pts[pts.length-1][1]-w*0.9]]),w*0.26,lt(col,0.35));ctx.restore();}
function L3(p,w,c){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);if(p.length===3)ctx.quadraticCurveTo(p[1][0],p[1][1],p[2][0],p[2][1]);else p.slice(1).forEach(q=>ctx.lineTo(q[0],q[1]));ctx.lineWidth=w;ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
function hand3(x,y,h,a,skin,mode){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);const s=h*0.3;
 if(mode==='fist'){rr(-s,-s*0.7,s*2,s*1.7,s*0.7);F(skin);[-0.45,0,0.45].forEach(k=>{ctx.beginPath();ctx.arc(k*s,s*0.55,s*0.22,Math.PI,0);ctx.lineWidth=3;ctx.strokeStyle='rgba(80,40,40,0.6)';ctx.stroke();});}
 else{rr(-s,-s*0.6,s*2,s*2.1,s*0.75);F(skin);[-0.45,0,0.45].forEach(k=>L([[k*s,s*0.7],[k*s,s*1.35]],3,'rgba(80,40,40,0.55)'));ell(-s*0.95,s*0.35,s*0.32,s*0.55,0.5);F(skin);}
 ctx.restore();}
function head3(cx,cy,h,o,t){const w=h*0.72,s=o.skin,em=o.emo||'calm',blink=o.noblink?false:(o.blink||((t*0.55+(o.ph||0))%3.3)<0.08);
 if(o.hairS==='long'){[-1,1].forEach(sd=>{ctx.beginPath();ctx.moveTo(cx+sd*w*0.3,cy-h*0.42);ctx.quadraticCurveTo(cx+sd*w*0.75,cy-h*0.1,cx+sd*w*0.72,cy+h*0.7);ctx.quadraticCurveTo(cx+sd*w*0.7,cy+h*1.0,cx+sd*w*0.42,cy+h*0.95);ctx.quadraticCurveTo(cx+sd*w*0.38,cy+h*0.3,cx+sd*w*0.3,cy-h*0.42);F(o.hair);});}
 [-1,1].forEach(sd=>{ell(cx+sd*w*0.5,cy+h*0.02,h*0.11,h*0.15);F(s);ctx.beginPath();ctx.arc(cx+sd*w*0.5,cy+h*0.02,h*0.055,sd>0?-1.3:1.8,sd>0?1.3:4.5);ctx.lineWidth=3;ctx.strokeStyle='rgba(190,100,100,0.8)';ctx.stroke();if(o.earring){ctx.beginPath();ctx.arc(cx+sd*w*0.52,cy+h*0.2,h*0.06,0,7);ctx.lineWidth=5;ctx.strokeStyle='#E8B020';ctx.stroke();}});
 ctx.beginPath();ctx.moveTo(cx-w*0.5,cy-h*0.1);ctx.quadraticCurveTo(cx-w*0.52,cy-h*0.52,cx,cy-h*0.52);ctx.quadraticCurveTo(cx+w*0.52,cy-h*0.52,cx+w*0.5,cy-h*0.1);ctx.quadraticCurveTo(cx+w*(o.jaw||0.48),cy+h*0.38,cx,cy+h*0.5);ctx.quadraticCurveTo(cx-w*(o.jaw||0.48),cy+h*0.38,cx-w*0.5,cy-h*0.1);F(s);
 ctx.save();ctx.clip();ell(cx+w*0.42,cy+h*0.05,w*0.16,h*0.6);ctx.fillStyle='rgba(120,60,50,0.12)';ctx.fill();ctx.restore();
 if(o.freckles)for(let i=0;i<12;i++){const sd=i<6?-1:1;ctx.beginPath();ctx.arc(cx+sd*(w*0.2+rnd(i)*w*0.12),cy+h*0.12+rnd(i+20)*h*0.08,2.3,0,7);ctx.fillStyle='rgba(170,90,60,0.7)';ctx.fill();}
 const ey=cy-h*0.02,eo=w*0.22,er=h*(em==='fear'?0.11:0.095);
 [-1,1].forEach(sd=>{const x=cx+sd*eo;if(blink){L([[x-er,ey],[x+er,ey]],OLW*0.7,OL);}else{ell(x,ey,er,er);ctx.fillStyle='#fff';ctx.fill();ctx.save();ctx.clip();const lx=(o.look||0)*er*0.4;ell(x+lx,ey+er*0.12,er*0.62,er*0.62);ctx.fillStyle=o.iris;ctx.fill();ell(x+lx,ey+er*0.12,er*(em==='fear'?0.22:0.32),er*(em==='fear'?0.22:0.32));ctx.fillStyle='#0E0A10';ctx.fill();ell(x+lx-er*0.25,ey-er*0.15,er*0.16,er*0.16);ctx.fillStyle='#fff';ctx.fill();
   if(em==='smirk'||em==='tired'){ctx.fillStyle=s;ctx.fillRect(x-er,ey-er,er*2,er*0.8);}ctx.restore();ell(x,ey,er,er);ctx.lineWidth=OLW*0.65;ctx.strokeStyle=OL;ctx.stroke();
   ctx.beginPath();ctx.arc(x,ey+(em==='smirk'?er*0.35:0),er*1.02,Math.PI*1.1,Math.PI*1.9);ctx.lineWidth=OLW*1.05;ctx.strokeStyle=OL;ctx.stroke();}
  let a=sd*(em==='angry'?0.4:em==='fear'||em==='worry'?-0.32:em==='smirk'?(sd>0?-0.2:0.1):0);ctx.save();ctx.translate(x,ey-er-h*0.07);ctx.rotate(a);rr(-er*0.9,-h*0.018,er*1.8,h*0.036,h*0.018);ctx.fillStyle=sh(o.hair,0.55);ctx.fill();ctx.restore();});
 if(o.glasses){[-1,1].forEach(sd=>{rr(cx+sd*eo-er*1.45,ey-er*1.3,er*2.9,er*2.5,er*0.5);ctx.lineWidth=OLW*1.05;ctx.strokeStyle='#2A2030';ctx.stroke();});L([[cx-eo+er*1.45,ey],[cx+eo-er*1.45,ey]],OLW,'#2A2030');}
 ell(cx+w*0.03,cy+h*0.18,w*0.07,h*0.1);ctx.fillStyle='rgba(150,80,60,0.25)';ctx.fill();L([[cx+w*0.06,cy+h*0.12],[cx+w*0.08,cy+h*0.25],[cx,cy+h*0.27]],3,'rgba(110,55,45,0.55)');
 if(o.mustache){ctx.beginPath();ctx.moveTo(cx-w*0.22,cy+h*0.33);ctx.quadraticCurveTo(cx,cy+h*0.22,cx+w*0.22,cy+h*0.33);ctx.quadraticCurveTo(cx,cy+h*0.28,cx-w*0.22,cy+h*0.33);F(o.mustache,4);}
 if(o.stubble){for(let i=0;i<50;i++){const a=0.3+rnd(i+90)*2.5,r=0.3+rnd(i+91)*0.15;ctx.beginPath();ctx.arc(cx+Math.cos(a)*w*r*1.2,cy+h*0.2+Math.sin(a)*h*r*0.55,1.8,0,7);ctx.fillStyle='rgba(40,30,30,0.45)';ctx.fill();}}
 const my=cy+h*0.36,mw=w*0.12,talk=(o.mo||0)>0.12;
 if(talk){const m=o.mo;ell(cx,my+h*0.02*m,mw*(0.6+0.35*m),h*(0.03+0.075*m));F('#4A1820',4);ctx.save();ctx.clip();ell(cx,my+h*0.06*m+h*0.03,mw*0.5,h*0.03);ctx.fillStyle='#D8606A';ctx.fill();ctx.restore();}else if(em==='fear'){ell(cx,my,mw*0.55,h*0.045);F('#4A1820',4);}else if(em==='smirk'){ctx.beginPath();ctx.moveTo(cx-mw,my);ctx.quadraticCurveTo(cx,my+h*0.02,cx+mw*1.2,my-h*0.04);ctx.lineWidth=OLW*0.7;ctx.strokeStyle=OL;ctx.stroke();}
 else if(em==='worry'||em==='angry'){ctx.beginPath();ctx.arc(cx,my+h*0.05,mw,Math.PI*1.2,Math.PI*1.8);ctx.lineWidth=OLW*0.7;ctx.strokeStyle=OL;ctx.stroke();}else{L([[cx-mw*0.7,my],[cx+mw*0.7,my]],OLW*0.7,OL);}
 if(em==='fear'||em==='worry'){const k=((t*0.5+(o.ph||0))%1),sx=cx+w*0.5,sy=cy-h*0.25+k*h*0.3;ctx.beginPath();ctx.moveTo(sx,sy-h*0.06);ctx.quadraticCurveTo(sx+h*0.05,sy+h*0.03,sx,sy+h*0.05);ctx.quadraticCurveTo(sx-h*0.05,sy+h*0.03,sx,sy-h*0.06);F('#A8DCFF',3);}
 const c=o.hair;
 if(o.hairS==='spiky'){poly([[cx-w*0.5,cy-h*0.12],[cx-w*0.56,cy-h*0.42],[cx-w*0.62,cy-h*0.62],[cx-w*0.36,cy-h*0.58],[cx-w*0.42,cy-h*0.86],[cx-w*0.14,cy-h*0.64],[cx-w*0.04,cy-h*0.96],[cx+w*0.12,cy-h*0.66],[cx+w*0.38,cy-h*0.9],[cx+w*0.36,cy-h*0.58],[cx+w*0.64,cy-h*0.6],[cx+w*0.5,cy-h*0.12],[cx+w*0.4,cy-h*0.36],[cx+w*0.1,cy-h*0.34],[cx-w*0.12,cy-h*0.44],[cx-w*0.36,cy-h*0.32]]);F(c);}
 else if(o.hairS==='side'){ctx.beginPath();ctx.moveTo(cx-w*0.52,cy-h*0.05);ctx.quadraticCurveTo(cx-w*0.6,cy-h*0.68,cx,cy-h*0.66);ctx.quadraticCurveTo(cx+w*0.62,cy-h*0.66,cx+w*0.52,cy-h*0.08);ctx.quadraticCurveTo(cx+w*0.36,cy-h*0.42,cx-w*0.12,cy-h*0.4);ctx.quadraticCurveTo(cx-w*0.38,cy-h*0.36,cx-w*0.52,cy-h*0.05);F(c);L([[cx-w*0.12,cy-h*0.62],[cx+w*0.1,cy-h*0.42]],3,lt(c,0.3));}
 else if(o.hairS==='long'){ctx.beginPath();ctx.moveTo(cx-w*0.56,cy+h*0.1);ctx.quadraticCurveTo(cx-w*0.62,cy-h*0.7,cx+w*0.05,cy-h*0.66);ctx.quadraticCurveTo(cx+w*0.62,cy-h*0.64,cx+w*0.56,cy+h*0.1);ctx.quadraticCurveTo(cx+w*0.46,cy-h*0.3,cx+w*0.18,cy-h*0.34);ctx.lineTo(cx,cy-h*0.24);ctx.lineTo(cx-w*0.14,cy-h*0.36);ctx.quadraticCurveTo(cx-w*0.46,cy-h*0.34,cx-w*0.56,cy+h*0.1);F(c);}
 else if(o.hairS==='short'||o.hairS==='bald'){if(o.hairS==='short'){ctx.beginPath();ctx.moveTo(cx-w*0.52,cy-h*0.08);ctx.quadraticCurveTo(cx-w*0.58,cy-h*0.62,cx,cy-h*0.6);ctx.quadraticCurveTo(cx+w*0.58,cy-h*0.62,cx+w*0.52,cy-h*0.08);ctx.quadraticCurveTo(cx+w*0.4,cy-h*0.4,cx,cy-h*0.42);ctx.quadraticCurveTo(cx-w*0.4,cy-h*0.4,cx-w*0.52,cy-h*0.08);F(c);}else{[-1,1].forEach(sd=>{ctx.beginPath();ctx.moveTo(cx+sd*w*0.5,cy-h*0.02);ctx.quadraticCurveTo(cx+sd*w*0.56,cy-h*0.3,cx+sd*w*0.34,cy-h*0.36);ctx.lineTo(cx+sd*w*0.4,cy-h*0.08);ctx.closePath();F(c,5);});}
  if(o.cap){ctx.beginPath();ctx.arc(cx,cy-h*0.26,w*0.56,Math.PI,0);ctx.closePath();F(o.cap);rr(cx-w*0.1,cy-h*0.3,w*0.95,h*0.11,h*0.05);F(sh(o.cap,0.75));ell(cx,cy-h*0.6,w*0.07,w*0.05);F(sh(o.cap,0.75),3);}}
 else if(o.hairS==='curly'){for(let i=0;i<11;i++){const a=Math.PI*(1.0+i/10);ell(cx+Math.cos(a)*w*0.55,cy-h*0.16+Math.sin(a)*h*0.45,h*0.13,h*0.11);F(c,5);}if(o.cap){ctx.beginPath();ctx.arc(cx,cy-h*0.28,w*0.54,Math.PI,0);ctx.closePath();F(o.cap);rr(cx-w*0.78,cy-h*0.34,w*0.4,h*0.1,h*0.05);F(sh(o.cap,0.8));}}}
function person(x,y,Hh,o,t){const h=Hh/(o.hk||6.9),b=o.build||1,br=Math.sin(t*2+(o.ph||0))*h*0.03,w=h*0.72;
 const hy=y-Hh+h*0.5+br,nk=hy+h*0.45,sy=nk+h*0.32,sw=h*1.08*b,hipY=sy+h*2.75,top=o.top,pose=o.pose||'clasp';
 ell(x,y+h*0.05,h*1.25*b,h*0.13);ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fill();
 // ноги
 [-1,1].forEach(sd=>{const lx=x+sd*h*0.36*Math.sqrt(b);rr(lx-h*0.3*Math.sqrt(b),hipY-h*0.15,h*0.6*Math.sqrt(b),y-hipY-h*0.12,h*0.08);F(o.bot);ctx.save();ctx.globalAlpha=0.3;L([[lx-h*0.14,hipY+h*0.2],[lx-h*0.14,y-h*0.5]],h*0.08,lt(o.bot,0.5));ctx.restore();
  rr(lx-h*0.4+sd*h*0.06,y-h*0.28,h*0.8,h*0.3,h*0.15);F(o.shoe);L([[lx-h*0.34+sd*h*0.06,y-h*0.05],[lx+h*0.34+sd*h*0.06,y-h*0.05]],4,sh(o.shoe,0.78));});
 // шея
 rr(x-h*0.14,nk-h*0.1,h*0.28,h*0.45,h*0.06);F(sh(o.skin,0.92));
 // туловище
 rr(x-sw,sy,sw*2,hipY-sy+h*0.1,[h*0.6,h*0.6,h*0.12,h*0.12]);F(top);ctx.save();rr(x-sw,sy,sw*2,hipY-sy+h*0.1,[h*0.6,h*0.6,h*0.12,h*0.12]);ctx.clip();ctx.fillStyle='rgba(0,0,0,0.08)';ctx.fillRect(x+sw*0.45,sy,sw,hipY);if(o.puffer)for(let k=1;k<7;k++)L([[x-sw,sy+k*h*0.4],[x+sw,sy+k*h*0.4]],4,sh(top,0.75));ctx.restore();
 if(o.topT==='jacket'){rr(x-h*0.4,sy+h*0.02,h*0.8,hipY-sy+h*0.06,h*0.06);F(o.inner);L([[x-h*0.4,sy+h*0.05],[x-h*0.42,hipY+h*0.08]],OLW,OL);[0.6,1.3,2.0].forEach(k=>{ell(x-h*0.56,sy+h*k,h*0.065,h*0.065);F('#F2E6C8',3);});(o.badges||[]).forEach(([dx,dy,c])=>{ell(x+dx*h,sy+dy*h,h*0.09,h*0.09);F(c,4);});}
 else{rr(x-sw*0.6,hipY-h*1.05,sw*1.2,h*0.95,h*0.12);F(sh(top,0.85));ctx.beginPath();ctx.moveTo(x-h*0.42,sy+h*0.04);ctx.quadraticCurveTo(x,sy+h*0.45,x+h*0.42,sy+h*0.04);ctx.lineWidth=OLW;ctx.strokeStyle=OL;ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-sw*0.72,sy+h*0.06);ctx.quadraticCurveTo(x,sy-h*0.3,x+sw*0.72,sy+h*0.06);ctx.lineWidth=OLW;ctx.strokeStyle=OL;ctx.stroke();[-1,1].forEach(sd=>{L([[x+sd*h*0.16,sy+h*0.22],[x+sd*h*0.18,sy+h*0.85]],h*0.05,'#fff');ell(x+sd*h*0.18,sy+h*0.9,h*0.05,h*0.05);F('#fff',3);});}
 if(o.stripes){ctx.save();rr(x-sw,sy,sw*2,hipY-sy+h*0.1,[h*0.6,h*0.6,h*0.12,h*0.12]);ctx.clip();for(let k=-6;k<=6;k++)L([[x+k*h*0.2,sy],[x+k*h*0.2,hipY+h*0.2]],h*0.07,o.stripes);ctx.restore();}
 if(o.patch){rr(x+h*0.1,sy+h*0.5,h*0.62,h*0.22,h*0.04);F('#ECECEF',3);ctx.font=`900 ${Math.round(h*0.15)}px Montserrat`;ctx.textAlign='center';ctx.fillStyle='#C8302A';ctx.fillText('ГОРГАЗ',x+h*0.41,sy+h*0.66);[-1,1].forEach(sd=>{rr(x-sw+h*0.05,sy+h*1.6,sw*2-h*0.1,h*0.12,0);ctx.fillStyle='#E8C030';ctx.fill();});}
 rr(x-sw,hipY-h*0.08,sw*2,h*0.22,h*0.06);F(sh(top,0.78));
 if(o.backpack)[-1,1].forEach(sd=>{L([[x+sd*sw*0.55,sy+h*0.05],[x+sd*sw*0.6,sy+h*1.4]],h*0.16+OLW*2,OL);L([[x+sd*sw*0.55,sy+h*0.05],[x+sd*sw*0.6,sy+h*1.4]],h*0.16,o.backpack);});
 // руки — длинные трубы
 const aw=h*0.44*Math.min(b,1.2);const arm=(sd)=>{const sx=x+sd*(sw-aw*0.45),sy2=sy+aw*0.5;let pts,hp,ha=0,hm='open';
  if(pose==='clasp'){pts=[[sx,sy2],[sx+sd*aw*0.5,sy2+h*1.6],[x+sd*h*0.25,hipY+h*0.15]];hp=[x+sd*h*0.12,hipY+h*0.3];ha=sd*0.4;}
  else if(pose==='down'){pts=[[sx,sy2],[sx+sd*aw*0.35,sy2+h*1.6],[sx+sd*aw*0.1,hipY+h*0.55]];hp=[sx+sd*aw*0.1,hipY+h*0.7];}
  else if(pose==='phone'){if(sd>0){pts=[[sx,sy2],[sx+aw*0.4,sy2+h*1.5],[x+h*0.35,sy+h*1.4]];hp=[x+h*0.2,sy+h*1.3];ha=2.6;hm='fist';}else{pts=[[sx,sy2],[sx-aw*0.35,sy2+h*1.6],[sx-aw*0.1,hipY+h*0.55]];hp=[sx-aw*0.1,hipY+h*0.7];}}
  else if(pose==='point'){if(sd>0){pts=[[sx,sy2],[sx+h*0.9,sy2-h*0.4],[sx+h*1.5,sy2-h*1.6]];hp=[sx+h*1.6,sy2-h*1.8];ha=3.4;hm='fist';}else{pts=[[sx,sy2],[sx-aw*0.35,sy2+h*1.6],[sx-aw*0.1,hipY+h*0.55]];hp=[sx-aw*0.1,hipY+h*0.7];}}
  else if(pose==='head'){pts=[[sx,sy2],[sx+sd*h*1.0,sy2-h*0.6],[x+sd*w*0.55,hy-h*0.45]];hp=[x+sd*w*0.35,hy-h*0.55];ha=sd*2.4;}
  arm3(pts,aw,top);const e=pts[2];L([e,[e[0]+(hp[0]-e[0])*0.25,e[1]+(hp[1]-e[1])*0.25]],aw*1.05+OLW*2,OL);L([e,[e[0]+(hp[0]-e[0])*0.25,e[1]+(hp[1]-e[1])*0.25]],aw*1.05,sh(top,0.8));
  hand3(hp[0],hp[1],h,ha,o.gloves||o.skin,hm);if(pose==='phone'&&sd>0){ctx.save();ctx.translate(hp[0]-h*0.1,hp[1]-h*0.1);ctx.rotate(-0.1);rr(-h*0.18,-h*0.34,h*0.36,h*0.62,h*0.06);F('#1E1E26');rr(-h*0.13,-h*0.28,h*0.26,h*0.48,h*0.03);ctx.fillStyle='#8AD0FF';ctx.fill();ctx.restore();}};
 if(pose==='clasp'){arm(-1);arm(1);}else{arm(-1);arm(1);}
 head3(x,hy,h,o,t);}
