// ===== «ОДИН ДОМА» v3 — база: движение персонажей, фоны, эффекты (стиль референса) =====
const bo=k=>{k=clamp(k,0,1);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2);};
const eo=k=>{k=clamp(k,0,1);return 1-Math.pow(1-k,3);};
const sm=k=>{k=clamp(k,0,1);return k*k*(3-2*k);};
const mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
// ключи: [[t,val,ease?],...]  ease: 'bo' (с перехлёстом), 'lin', по умолчанию плавно
function kf(t,K){if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const a=K[i][0],b=K[i+1][0];if(t<b){const k=(t-a)/(b-a),e=K[i+1][2];return mix(K[i][1],K[i+1][1],e==='bo'?bo(k):e==='lin'?k:e==='eo'?eo(k):sm(k));}}return K[K.length-1][1];}
const lip=(k,t)=>(LIPX[k]&&LIPX[k][Math.floor(t*30)])||0;
const lg=(x0,y0,x1,y1,st)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;};
const rg=(x,y,r0,r1,st)=>{const g=ctx.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g;};
const BL='#2A2228';function FB(c,w){ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w||5;ctx.strokeStyle=BL;ctx.lineJoin='round';ctx.stroke();}
function cam(z,fx,fy){ctx.translate(540,960);ctx.scale(z,z);ctx.translate(-fx,-fy);}
function scr(fn){ctx.save();ctx.globalCompositeOperation='screen';fn();ctx.restore();}
const OC=document.createElement('canvas');OC.width=W;OC.height=H;const OX=OC.getContext('2d');
function off(fn){const m=ctx;ctx=OX;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);fn();ctx=m;}
const BC=document.createElement('canvas');BC.width=216;BC.height=384;const BX=BC.getContext('2d');const BC2=document.createElement('canvas');BC2.width=216;BC2.height=384;const BX2=BC2.getContext('2d');
function blurBG(fn,px){const m=ctx;ctx=BX;ctx.setTransform(0.2,0,0,0.2,0,0);ctx.clearRect(0,0,W,H);fn();ctx=m;BX2.clearRect(0,0,216,384);BX2.filter=`blur(${(px||14)*0.2}px)`;BX2.drawImage(BC,0,0);BX2.filter='none';ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(BC2,-10,-10,W+20,H+20);ctx.restore();}

// ---------- персонажи ----------
const BOY={skin:'#F2CFB0',hair:'#6A4A30',hairS:'curly',iris:'#5A8AD8',top:'#3E6AB0',stripes:'rgba(150,190,240,0.45)',topT:'jacket',inner:'#ECE6DA',bot:'#6A4E9A',shoe:'#E2DED6',freckles:true,emo:'worry',ph:0.3};
const MAMA={skin:'#F0C8A8',hair:'#7A4426',hairS:'long',iris:'#3A6A4A',top:'#9A3040',topT:'jacket',inner:'#EDE2CC',bot:'#3A3440',shoe:'#2A2228',earring:true,emo:'calm',ph:0.7};
const PAPA={skin:'#E2B08C',hair:'#3A2A22',hairS:'side',iris:'#4A3A2A',top:'#3E5A48',topT:'jacket',inner:'#D8D0C0',bot:'#2E3440',shoe:'#3A2A22',build:1.1,emo:'calm',ph:1.6};
const GAZ={skin:'#E2B48E',hair:'#1E1A1A',hairS:'short',iris:'#3A2A20',top:'#262A36',topT:'jacket',inner:'#1C1E26',bot:'#22252E',shoe:'#141418',gloves:'#141418',patch:true,emo:'smirk',build:1.2,hk:7.4,ph:1.1};
const GAZ2={skin:'#C8987A',hair:'#1E1A1A',hairS:'short',cap:'#3A4658',iris:'#2A2A2A',top:'#3A4658',topT:'jacket',inner:'#262C36',bot:'#2A2E36',shoe:'#18181C',gloves:'#1C1C22',patch:true,mustache:'#2A2020',emo:'angry',hk:7.4,ph:2.4};
const DED={skin:'#EAC0A0',hair:'#ECECF0',hairS:'bald',iris:'#5A7AA8',top:'#5E4A2E',topT:'jacket',inner:'#E2D8C2',bot:'#3A3A42',shoe:'#2A2A2E',glasses:true,mustache:'#F2F2F4',emo:'calm',ph:2.0};
const O=(a,b)=>Object.assign({},a,b);

function ik(sx,sy,tx,ty,l1,l2,bend){let dx=tx-sx,dy=ty-sy,d=Math.hypot(dx,dy);const m=(l1+l2)*0.995;if(d>m){dx*=m/d;dy*=m/d;d=m;}d=Math.max(d,1);
 const a=Math.atan2(dy,dx),c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),b=Math.acos(c)*bend;return [[sx+Math.cos(a+b)*l1,sy+Math.sin(a+b)*l1],[sx+dx,sy+dy]];}
function hose(a,e,b,w,col,ol){const c=[2*e[0]-(a[0]+b[0])/2,2*e[1]-(a[1]+b[1])/2];const path=()=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(c[0],c[1],b[0],b[1]);};
 ctx.lineCap='round';ctx.lineJoin='round';path();ctx.lineWidth=w+(ol===undefined?OLW:ol)*2;ctx.strokeStyle=OL;ctx.stroke();path();ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
 ctx.save();ctx.globalAlpha=0.35;ctx.beginPath();ctx.moveTo(a[0]-w*0.2,a[1]);ctx.quadraticCurveTo(c[0]-w*0.2,c[1],(b[0]+c[0])/2-w*0.2,(b[1]+c[1])/2);ctx.lineWidth=w*0.22;ctx.strokeStyle=lt(col,0.5);ctx.stroke();ctx.restore();return c;}
function limb(a,e,b,w,col){const p=[a,e,b];L(p,w+OLW*2,OL);L(p,w,col);ctx.save();ctx.globalAlpha=0.35;L([[a[0]-w*0.2,a[1]],[e[0]-w*0.2,e[1]]],w*0.22,lt(col,0.5));ctx.restore();return e;}
function finger(x0,y0,x1,y1,w,skin){L([[x0,y0],[x1,y1]],w+10,OL);L([[x0,y0],[x1,y1]],w,skin);}
function hand4(x,y,h,a,skin,mode,t){ctx.save();ctx.translate(x,y);ctx.rotate(a);const s=h*0.27;
 if(mode==='fist'){rr(-s,-s*0.7,s*2,s*1.7,s*0.7);F(skin);[-0.45,0,0.45].forEach(k=>{ctx.beginPath();ctx.arc(k*s,s*0.55,s*0.22,Math.PI,0);ctx.lineWidth=3;ctx.strokeStyle='rgba(80,40,40,0.6)';ctx.stroke();});}
 else if(mode==='point'){finger(-s*0.2,s*0.6,-s*0.2,s*2.1,s*0.5,skin);rr(-s,-s*0.7,s*2,s*1.6,s*0.7);F(skin);[0.1,0.5].forEach(k=>{ctx.beginPath();ctx.arc(k*s,s*0.5,s*0.2,Math.PI,0);ctx.lineWidth=3;ctx.strokeStyle='rgba(80,40,40,0.6)';ctx.stroke();});}
 else if(mode==='grab'){[-0.62,-0.2,0.22,0.64].forEach((k,i)=>{const wg=Math.sin(t*11+i*1.3)*0.25,an=k*0.5+wg;finger(k*s,s*0.5,k*s+Math.sin(an)*s*1.2,s*0.5+Math.cos(an)*s*1.25,s*0.42,skin);});rr(-s,-s*0.6,s*2,s*1.5,s*0.7);F(skin);finger(-s*0.8,s*0.1,-s*1.6,s*0.7+Math.sin(t*9)*s*0.2,s*0.42,skin);}
 else if(mode==='hold'){rr(-s,-s*0.6,s*2,s*1.9,s*0.75);F(skin);[-0.45,0,0.45].forEach(k=>L([[k*s,s*0.9],[k*s,s*1.25]],3,'rgba(80,40,40,0.55)'));}
 else{rr(-s,-s*0.6,s*2,s*2.1,s*0.75);F(skin);[-0.45,0,0.45].forEach(k=>L([[k*s,s*0.7],[k*s,s*1.35]],3,'rgba(80,40,40,0.55)'));ell(-s*0.95,s*0.35,s*0.32,s*0.55,0.5);F(skin);}
 ctx.restore();}
// персонаж с ключами: o.hL/o.hR — точка кисти от плеча (в головах h), o.mL/o.mR — кисть, o.walk — фаза шага, o.dir, o.sit 0..1, o.lean, o.dy, o.tilt, o.mo — рот
function P2(x,y,Hh,o,t){const h=Hh/(o.hk||6.9),b=o.build||1,sb=Math.sqrt(b),wk=o.walk,dir=o.dir||1,sit=o.sit||0;
 const bob=wk!==undefined?Math.abs(Math.sin(wk))*h*0.1:0,br=Math.sin(t*2.2+(o.ph||0))*h*0.03*(o.breath||1);
 ctx.save();ctx.translate(x,y);ell(0,h*0.05,h*1.25*b*(1+sit*0.4),h*0.13);ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fill();
 ctx.rotate(o.lean||0);ctx.translate(0,-(o.dy||0));if(o.sq)ctx.scale(2-o.sq,o.sq);
 const U=br-bob+sit*2.4*h,hy=-Hh+h*0.5+U,nk=hy+h*0.45,sy=nk+h*0.32,sw=h*0.86*Math.pow(b,0.6),hipY=sy+h*2.75;
 // ноги
 [-1,1].forEach(sd=>{const hx=sd*h*0.3*sb;let fx=sd*h*0.32*sb,fy=-h*0.14;
  if(wk!==undefined){const p=wk+(sd>0?Math.PI:0);fx+=dir*Math.sin(p)*h*0.3;fy-=Math.max(0,-Math.cos(p))*h*0.3;}
  fx=mix(fx,sd*h*1.55,sit);fy=mix(fy,-h*0.1,sit);
  const ft=sd<0?o.fL:o.fR;if(ft){fx=ft[0]*h;fy=ft[1]*h;}
  let [kn,f]=ik(hx,hipY,fx,fy,h*1.42,h*1.42,wk!==undefined&&!sit?-dir:-sd);if(sit<0.05&&!ft){f=[fx,fy];kn=[(hx+fx)/2,(hipY+fy)/2];}hose([hx,hipY],kn,f,h*0.48*sb,o.bot);
  rr(f[0]-h*0.4+sd*h*0.08,f[1]-h*0.16,h*0.8,h*0.3,h*0.15);F(o.shoe);L([[f[0]-h*0.33+sd*h*0.08,f[1]+h*0.06],[f[0]+h*0.33+sd*h*0.08,f[1]+h*0.06]],4,sh(o.shoe,0.78));});
 // шея, туловище
 rr(-h*0.14,nk-h*0.1,h*0.28,h*0.45,h*0.06);F(sh(o.skin,0.92));
 const top=o.top,tb=()=>{ctx.beginPath();ctx.moveTo(-sw*0.5,sy);ctx.quadraticCurveTo(-sw,sy,-sw,sy+h*0.55);ctx.lineTo(-sw*0.78,hipY+h*0.1);ctx.lineTo(sw*0.78,hipY+h*0.1);ctx.lineTo(sw,sy+h*0.55);ctx.quadraticCurveTo(sw,sy,sw*0.5,sy);ctx.closePath();};
 tb();F(top);ctx.save();tb();ctx.clip();ctx.fillStyle='rgba(0,0,0,0.09)';ctx.fillRect(sw*0.45,sy,sw,hipY);if(o.stripes)for(let k=-6;k<=6;k++)L([[k*h*0.2,sy],[k*h*0.2,hipY+h*0.2]],h*0.07,o.stripes);
  [0.9,1.7].forEach(k=>L([[-sw*0.7,sy+h*k],[-sw*0.35,sy+h*(k+0.12)]],3,'rgba(0,0,0,0.18)'));ctx.restore();
 if(o.topT==='jacket'){rr(-h*0.4,sy+h*0.02,h*0.8,hipY-sy+h*0.06,h*0.06);F(o.inner);if(o.stripes){ctx.save();rr(-h*0.4,sy+h*0.02,h*0.8,hipY-sy+h*0.06,h*0.06);ctx.clip();for(let k=-2;k<=2;k++)L([[k*h*0.2,sy],[k*h*0.2,hipY]],h*0.06,o.stripes);ctx.restore();}
  L([[-h*0.4,sy+h*0.05],[-h*0.42,hipY+h*0.08]],OLW,OL);[0.6,1.3,2.0].forEach(k=>{ell(-h*0.56,sy+h*k,h*0.065,h*0.065);F('#F2E6C8',3);});
  ctx.beginPath();ctx.moveTo(-h*0.42,sy+h*0.02);ctx.lineTo(-h*0.1,sy+h*0.42);ctx.lineTo(-h*0.02,sy+h*0.02);ctx.closePath();F(lt(top,0.12),4);ctx.beginPath();ctx.moveTo(h*0.42,sy+h*0.02);ctx.lineTo(h*0.1,sy+h*0.42);ctx.lineTo(h*0.02,sy+h*0.02);ctx.closePath();F(sh(top,0.9),4);}
 if(o.patch&&!o.noPatch){rr(h*0.1,sy+h*0.5,h*0.62,h*0.22,h*0.04);F('#ECECEF',3);ctx.font=`900 ${Math.round(h*0.15)}px Montserrat`;ctx.textAlign='center';ctx.fillStyle='#C8302A';ctx.fillText('ГОРГАЗ',h*0.41,sy+h*0.66);rr(-sw*0.86,sy+h*1.6,sw*1.72,h*0.12,0);ctx.fillStyle='#E8C030';ctx.fill();}
 if(o.bag){L([[-sw*0.5,sy+h*0.1],[sw*0.6,hipY-h*0.4]],h*0.14+8,OL);L([[-sw*0.5,sy+h*0.1],[sw*0.6,hipY-h*0.4]],h*0.14,o.bag);}
 rr(-sw*0.8,hipY-h*0.08,sw*1.6,h*0.22,h*0.06);F(sh(top,0.78));
 // руки
 const aw=h*0.36*Math.min(b,1.2);
 const arm=sd=>{const sx=sd*(sw-aw*0.45),sy2=sy+aw*0.5;let tg=(sd<0?o.hL:o.hR)||[sd*0.3,3.36];tg=[tg[0],tg[1]];
  if(wk!==undefined&&!(sd<0?o.hL:o.hR)){tg[0]+=dir*Math.sin(wk+(sd>0?0:Math.PI))*0.55;}
  const bd=(sd<0?o.bL:o.bR);let r1=ik(sx,sy2,sx+tg[0]*h,sy2+tg[1]*h,h*1.72,h*1.72,bd||-sd);if(!bd){const r2=ik(sx,sy2,sx+tg[0]*h,sy2+tg[1]*h,h*1.72,h*1.72,sd);const sc=r=>(r[0][1]-sy2)+sd*(r[0][0]-sx)*0.8;if(sc(r2)>sc(r1))r1=r2;}const [e,hp]=r1;
  const c=limb([sx,sy2],e,hp,aw,top);const ang=Math.atan2(hp[1]-c[1],hp[0]-c[0]);
  const cx=hp[0]-Math.cos(ang)*h*0.18,cy=hp[1]-Math.sin(ang)*h*0.18;L([[cx,cy],[hp[0]-Math.cos(ang)*h*0.02,hp[1]-Math.sin(ang)*h*0.02]],aw*1.08+OLW*2,OL);L([[cx,cy],[hp[0]-Math.cos(ang)*h*0.02,hp[1]-Math.sin(ang)*h*0.02]],aw*1.08,sh(top,0.82));
  const pr=sd<0?o.pL:o.pR;const ha=ang-Math.PI/2+((sd<0?o.aL:o.aR)||0);if(pr&&pr.under)pr(hp[0],hp[1],ha,h,t);
  hand4(hp[0],hp[1],h,ha,o.gloves||o.skin,(sd<0?o.mL:o.mR)||'open',t);if(pr&&!pr.under)pr(hp[0],hp[1],ha,h,t);};
 const order=o.front==='L'?[1,-1]:[-1,1];arm(order[0]);
 ctx.save();ctx.translate(0,nk);ctx.rotate((o.tilt||0)+Math.sin(t*1.3+(o.ph||0))*0.025);ctx.translate(0,-nk);head3(0,hy,h,o,t);ctx.restore();
 if(o.armOver)arm(order[1]);else{arm(order[1]);}
 ctx.restore();return {h,hy,nk};}
// предметы в руках
function phoneP(scrFn){const f=(x,y,a,h,t)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.translate(0,h*0.35);rr(-h*0.22,-h*0.38,h*0.44,h*0.76,h*0.07);F('#1E1E26',5);rr(-h*0.17,-h*0.32,h*0.34,h*0.62,h*0.03);ctx.fillStyle='#8AD0FF';ctx.fill();ctx.restore();};f.under=true;return f;}
function idP(x,y,a,h){ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);ctx.translate(h*0.55,0);rr(-h*0.5,-h*0.33,h*1.0,h*0.66,h*0.06);F('#F2F0E8',4);rr(-h*0.44,-h*0.26,h*0.3,h*0.4,h*0.03);ctx.fillStyle='#A8B0BC';ctx.fill();rr(-h*0.08,-h*0.24,h*0.5,h*0.1,2);ctx.fillStyle='#C8302A';ctx.fill();ctx.restore();}
idP.under=true;
function crowP(x,y,a,h){ctx.save();ctx.translate(x,y);ctx.rotate(a);L([[0,-h*0.9],[0,h*2.2]],h*0.16+10,OL);L([[0,-h*0.9],[0,h*2.2]],h*0.16,'#8A2A2A');ctx.beginPath();ctx.moveTo(0,h*2.2);ctx.quadraticCurveTo(h*0.1,h*2.6,h*0.4,h*2.55);ctx.lineWidth=h*0.16+10;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=h*0.16;ctx.strokeStyle='#8A2A2A';ctx.stroke();ctx.restore();}
crowP.under=true;
function capP(x,y,a,h){ctx.save();ctx.translate(x,y+h*0.3);ctx.beginPath();ctx.arc(0,0,h*0.42,Math.PI,0);ctx.closePath();F('#3A4658');rr(-h*0.1,-h*0.04,h*0.7,h*0.1,h*0.05);F('#2A3444');ctx.restore();}
function batP(x,y,a,h){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-h*0.08,-h*0.3);ctx.lineTo(h*0.08,-h*0.3);ctx.lineTo(h*0.2,h*3.0);ctx.quadraticCurveTo(0,h*3.25,-h*0.2,h*3.0);ctx.closePath();F('#C8904A');ctx.restore();}
batP.under=true;

// ---------- ПРИХОЖАЯ ----------
function damask(x0,y0,w,h,base){ctx.fillStyle=base||'#E6D7B8';ctx.fillRect(x0,y0,w,h);for(let y=y0+40;y<y0+h;y+=150)for(let x=x0+((y/150|0)%2)*75+20;x<x0+w;x+=150){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(150,120,80,0.22)';ell(0,0,12,22);ctx.fill();ell(-14,10,8,12,-0.6);ctx.fill();ell(14,10,8,12,0.6);ctx.fill();rr(-4,20,8,22,3);ctx.fill();ctx.restore();}
 for(let i=0;i<14;i++){ell(x0+rnd(i+300)*w,y0+rnd(i+301)*h,20+rnd(i+302)*60,14+rnd(i+303)*40);ctx.fillStyle='rgba(120,90,50,0.06)';ctx.fill();}}
function bat(x,y,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(14,0);ctx.lineTo(30,-330);ctx.quadraticCurveTo(0,-360,-30,-330);ctx.closePath();FB('#C8904A',5);ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fillRect(-30,-360,16,360);ctx.restore();for(let k=0;k<5;k++)L([[-14,-10-k*14],[14,-16-k*14]],5,'#2A2A30');ell(0,6,22,12);FB('#B07A3A',4);ctx.restore();}
function hallBase(t,o){damask(0,0,W,1400);
 // плинтус и пол
 ctx.fillStyle=lg(0,1400,0,H,[[0,'#B07A50'],[1,'#8A5A3A']]);ctx.fillRect(0,1400,W,H-1400);for(let r=0;r<12;r++){const y=1410+r*r*3.8;L([[0,y],[W,y]],3,'rgba(80,45,25,0.45)');for(let c=0;c<9;c++){const x=((c*170+r*85)%1200)-60;L([[x,y],[x,y+r*7+12]],3,'rgba(80,45,25,0.35)');}}
 rr(-10,1380,W+20,26,0);FB('#7A5034',5);
 // вешалка
 rr(20,300,240,24,6);FB('#8A5A3A',4);ell(70,282,46,26);FB('#C8443A',4);ell(190,282,40,24);FB('#3A3A48',4);
 [[60,'#7A3A8A'],[140,'#3A3A48'],[220,'#C88A3A']].forEach(([x,c],i)=>{if(o.empty&&i===2)return;const sw=Math.sin(t*1.1+i)*3;ctx.beginPath();ctx.moveTo(x-50,330);ctx.quadraticCurveTo(x-64+sw,560,x-58+sw,800);ctx.lineTo(x+58+sw,800);ctx.quadraticCurveTo(x+64+sw,560,x+50,330);ctx.closePath();FB(c,5);for(let k=0;k<4;k++){ell(x+sw*0.5,400+k*90,7,7);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();}ctx.save();ctx.globalAlpha=0.25;L([[x-28,360],[x-34,780]],10,'#fff');ctx.restore();});
 // обувница + обувь
 rr(10,1250,280,150,10);FB('#9A6A44',5);L([[10,1320],[290,1320]],4,BL);[[70,'#D85A48'],[160,'#E8E2D6'],[240,'#4A4A58']].forEach(([x,c])=>{rr(x-34,1212,70,40,18);FB(c,4);});
 ell(150,1290,8,8);ctx.fillStyle=BL;ctx.fill();ell(150,1360,8,8);ctx.fill();
 // календарь, часы, розетка, выключатель, бита
 rr(890,300,170,210,8);FB('#F2EEE6',4);rr(890,300,170,46,8);FB('#C8443A',4);ctx.font='800 26px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('ДЕКАБРЬ',975,333);for(let i=0;i<20;i++){ell(912+(i%5)*32,370+Math.floor(i/5)*32,5,5);ctx.fillStyle=i===17?'#C8302A':'#4A4A52';ctx.fill();}
 rr(880,600,180,80,12);FB('#1E1C22',4);ctx.font='700 50px Montserrat';ctx.fillStyle='#FF4A3A';ctx.fillText(o.clock||'00:19',970,658);
 rr(960,1040,64,64,10);FB('#F2EEE6',4);ell(980,1072,6,6);ctx.fillStyle=BL;ctx.fill();ell(1004,1072,6,6);ctx.fill();
 rr(214,860,56,80,8);FB('#F2EEE6',4);rr(230,880,24,40,4);FB('#E2DCD0',3);
 bat(905,1396,-0.16);
 // коврик
 ctx.save();ctx.translate(540,1560);ctx.scale(1,0.3);rr(-280,-130,560,260,30);FB('#A8443A',6);ctx.font='900 70px Montserrat';ctx.textAlign='center';ctx.fillStyle='rgba(255,230,200,0.5)';ctx.fillText('WELCOME',0,24);ctx.restore();}
function lamp(t,o){const a=Math.sin(t*1.4)*0.03+(o.sway||0);ctx.save();ctx.translate(540,0);ctx.rotate(a);L([[0,0],[0,110]],4,BL);ctx.beginPath();ctx.moveTo(-70,190);ctx.lineTo(-40,110);ctx.lineTo(40,110);ctx.lineTo(70,190);ctx.closePath();FB('#F2E2B8',4);ell(0,196,20,12);ctx.fillStyle='#FFF2C8';ctx.fill();ctx.restore();
 scr(()=>{ctx.fillStyle=rg(540+a*400,260,20,700,[[0,`rgba(255,220,150,${0.32*(o.lampK===undefined?1:o.lampK)})`],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,1500);});}
// дверь: o.ang — угол открытия (рад), o.chain 'hang'|'on', o.pull 0..1 (вырывает планку), o.crack 0..1, o.handle (угол ручки), o.dsh (тряска), o.gap(fn) — что видно в щели
const CRK=(()=>{let p=[[776,930]],x=776,y=930;for(let i=0;i<18;i++){x+=(rnd(i+500)-0.5)*40+(i%2?10:-6);y+=(i<9?-1:1)*0+((rnd(i+520)-0.5)*20)+(i<9?-46:0);if(i===9){x=776;y=930;}p.push([x,(i<9)?y:930+(i-9)*48+(rnd(i+540)-0.5)*16]);}return p;})();
function door(t,o){const th=o.ang||0,cs=Math.cos(th),sn=Math.sin(th),dsh=o.dsh||0,jx=dsh?(rnd(Math.floor(t*30))-0.5)*dsh:0,jy=dsh?(rnd(Math.floor(t*30)+7)-0.5)*dsh*0.5:0;
 rr(300,200,480,1200,6);FB('#F2EEE4',6);
 // проём (то, что за дверью)
 ctx.save();ctx.beginPath();ctx.rect(330,230,420,1170);ctx.clip();ctx.fillStyle='#1A1610';ctx.fillRect(330,230,420,1170);
 if(th>0.001){ctx.save();ctx.translate(540,815);ctx.scale(0.62,0.62);ctx.translate(-540,-1000);landing(t,{noChars:true});if(o.gapChars)o.gapChars(t);ctx.restore();scr(()=>{ctx.fillStyle='rgba(255,210,120,0.18)';ctx.fillRect(330,230,420,1170);});}
 ctx.restore();
 const ux=u=>330+u*cs+jx,uy=(u,v)=>v+(v-815)*(u/420)*sn*0.32+jy;
 // полотно
 poly([[ux(0),uy(0,230)],[ux(420),uy(420,230)],[ux(420),uy(420,1400)],[ux(0),uy(0,1400)]]);FB(th>0.05?'#26345A':'#2E3E62',6);
 ctx.save();poly([[ux(0),uy(0,230)],[ux(420),uy(420,230)],[ux(420),uy(420,1400)],[ux(0),uy(0,1400)]]);ctx.clip();ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fillRect(ux(0),0,120*cs,H);
 poly([[ux(40),uy(40,300)],[ux(380),uy(380,300)],[ux(380),uy(380,760)],[ux(40),uy(40,760)]]);ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.stroke();poly([[ux(40),uy(40,860)],[ux(380),uy(380,860)],[ux(380),uy(380,1330)],[ux(40),uy(40,1330)]]);ctx.stroke();ctx.restore();
 const at=(u,v,fn)=>{ctx.save();ctx.translate(ux(u),uy(u,v));ctx.scale(cs,1);fn();ctx.restore();};
 at(210,560,()=>{ell(0,0,15,15);FB('#C8C8D0',4);ell(0,0,6,6);ctx.fillStyle=o.peepLit?'#F2D890':'#120E14';ctx.fill();});
 at(346,700,()=>{rr(-12,-22,24,44,6);FB('#C8C8D0',3);ell(0,0,4,9);ctx.fillStyle=BL;ctx.fill();});
 at(346,940,()=>{rr(-14,-26,28,52,7);FB('#D8C070',3);ctx.save();ctx.rotate(o.turn||0);rr(-5,-18,10,36,4);FB('#B8A050',3);ctx.restore();});
 at(344,818,()=>{rr(-14,-48,28,96,10);FB('#E2C46C',4);ctx.save();ctx.rotate(o.handle||0);rr(-60,-14,110,28,13);FB('#ECCE7A',4);ctx.restore();ell(0,0,10,10);FB('#C8A850',3);});
 at(380,640,()=>{rr(-10,-30,20,60,4);FB('#B8B8C4',3);});
 if(th<0.01)scr(()=>{ctx.fillStyle='rgba(255,220,140,0.9)';ctx.fillRect(334,1394,412,6);});
 // цепочка
 const pl=o.pull||0;ctx.save();ctx.translate(-pl*26,pl*8);ctx.rotate(-pl*0.08);rr(752,600,26,82,5);FB('#C8C8D4',4);[612,670].forEach((yy,i)=>{const out=pl*(i?18:30);ell(765+out*0.2,yy,6+out*0.15,6);ctx.fillStyle='#6A6A74';ctx.fill();if(out>2){rr(765-2,yy-3,out,6,2);ctx.fillStyle='#9A9AA4';ctx.fill();}});ctx.restore();
 const A=[765-pl*26,640+pl*8];
 if(o.chain==='on'){const B=[ux(380),uy(380,640)],d=Math.hypot(B[0]-A[0],B[1]-A[1]),sg=Math.sqrt(Math.max(0,150*150-d*d))*0.42,n=8;
  for(let i=0;i<=n;i++){const k=i/n,x=A[0]+(B[0]-A[0])*k,y=A[1]+(B[1]-A[1])*k+Math.sin(k*Math.PI)*sg+(o.chainJ?Math.sin(t*90+i)*o.chainJ:0);ell(x,y,i%2?10:7,i%2?6:9);ctx.lineWidth=5;ctx.strokeStyle='#D0D0DA';ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#5A5A66';ctx.stroke();}}
 else if(o.chain==='to'){const B=o.cto,n=8;for(let i=0;i<=n;i++){const k=i/n,x=A[0]+(B[0]-A[0])*k,y=A[1]+(B[1]-A[1])*k+Math.sin(k*Math.PI)*16;ell(x,y,i%2?10:7,i%2?6:9);ctx.lineWidth=5;ctx.strokeStyle='#D0D0DA';ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#5A5A66';ctx.stroke();}}
 else{const sw=Math.sin(t*2)*0.06;for(let k=0;k<7;k++){const x=A[0]+Math.sin(sw)*k*18,y=A[1]+k*18;ell(x,y,k%2?6:8,k%2?9:6);ctx.lineWidth=5;ctx.strokeStyle='#D0D0DA';ctx.stroke();}ell(A[0]+Math.sin(sw)*130,A[1]+132,10,10);FB('#C8C8D4',3);}
 // трещина
 if(o.crack>0){const n=Math.floor(CRK.length*o.crack);ctx.save();ctx.lineWidth=5;ctx.strokeStyle='#3A2A22';ctx.beginPath();for(let i=0;i<Math.min(10,n);i++){const p=CRK[i];i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}ctx.stroke();if(n>10){ctx.beginPath();ctx.moveTo(776,930);for(let i=10;i<n;i++)ctx.lineTo(CRK[i][0],CRK[i][1]);ctx.stroke();}ctx.restore();
  for(let i=0;i<8*o.crack;i++){poly([[780+rnd(i)*40,700+rnd(i+1)*500],[800+rnd(i)*40,710+rnd(i+1)*500],[790+rnd(i)*40,730+rnd(i+1)*500]]);ctx.fillStyle='#D8D0C0';ctx.fill();}}
 return {ux,uy};}
function hall(t,o){o=o||{};hallBase(t,o);const d=door(t,o);lamp(t,o);
 for(let i=0;i<26;i++){const x=(rnd(i)*W+t*12*(rnd(i+3)-0.5)*4+W)%W,y=(rnd(i+1)*1300+Math.sin(t*0.6+i)*30+200);ell(x,y,2.5,2.5);ctx.fillStyle='rgba(255,240,200,0.35)';ctx.fill();}
 ctx.fillStyle=`rgba(18,24,58,${o.dark===undefined?0.16:o.dark})`;ctx.fillRect(0,0,W,H);return d;}

// ---------- ЛЕСТНИЧНАЯ ПЛОЩАДКА ----------
function snowIn(x0,y0,w,h,t,n,sp){for(let i=0;i<n;i++){const x=x0+((rnd(i)*w+Math.sin(t*0.8+i)*20)%w+w)%w,y=y0+((rnd(i+50)*h+t*(sp||60)*(0.6+rnd(i+90)*0.8))%h);ell(x,y,2+rnd(i+7)*3,2+rnd(i+7)*3);ctx.fillStyle='rgba(255,255,255,0.85)';ctx.fill();}}
function landing(t,o){o=o||{};ctx.fillStyle='#DCD3B8';ctx.fillRect(0,0,W,1010);for(let i=0;i<18;i++){ell(rnd(i+700)*W,rnd(i+701)*1000,30+rnd(i+702)*90,20+rnd(i+703)*50);ctx.fillStyle='rgba(120,100,60,0.09)';ctx.fill();}
 ctx.fillStyle='#4E7E6A';ctx.fillRect(0,1010,W,560);L([[0,1010],[W,1010]],12,'#3A5E4E');
 [[200,1180,90],[650,1300,70],[880,1110,50]].forEach(([x,y,r],i)=>{poly([[x-r,y],[x-r*0.3,y-r*0.6],[x+r*0.8,y-r*0.3],[x+r,y+r*0.4],[x,y+r*0.7]]);FB('#DCD3B8',3);});
 ctx.save();ctx.font='700 54px Caveat, cursive';ctx.fillStyle='rgba(30,30,40,0.55)';ctx.rotate(-0.06);ctx.fillText('Ж-37',420,1440);ctx.restore();L([[700,1420],[760,1380],[790,1440],[850,1390]],4,'rgba(30,30,40,0.45)');
 // пол-плитка
 for(let r=0;r<6;r++)for(let c=-2;c<14;c++){const y0=1570+r*r*14+r*40,y1=1570+(r+1)*(r+1)*14+(r+1)*40,x0=(c*90-540)*(1+r*0.12)+540,x1=((c+1)*90-540)*(1+r*0.12)+540,x2=((c+1)*90-540)*(1+(r+1)*0.12)+540,x3=(c*90-540)*(1+(r+1)*0.12)+540;poly([[x0,y0],[x1,y0],[x2,y1],[x3,y1]]);ctx.fillStyle=(r+c)%2?'#B8865A':'#E2D2B0';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(60,40,20,0.4)';ctx.stroke();}
 // окно со снегом
 rr(780,250,260,400,6);FB('#E8E2D2',6);ctx.save();rr(800,270,220,360,3);ctx.clip();ctx.fillStyle=lg(0,270,0,630,[[0,'#0C1430'],[1,'#22305A']]);ctx.fillRect(800,270,220,360);for(let i=0;i<5;i++){rr(820+i*40,470-rnd(i)*80,30,240,0);ctx.fillStyle='#141C34';ctx.fill();}snowIn(800,270,220,360,t,40,70);ctx.restore();L([[910,270],[910,630]],8,'#E8E2D2');L([[800,450],[1020,450]],8,'#E8E2D2');rr(770,640,280,24,4);FB('#E8E2D2',4);
 // лестница вверх справа + перила
 for(let k=0;k<9;k++){const x=760+k*40,y=1570-k*60;rr(x,y-60,W-x+40,60,0);FB(k%2?'#9A9AA0':'#A8A8AE',3);}
 L([[740,1200],[1090,700]],14,'#6A3A22');for(let k=0;k<6;k++){const x=760+k*62,y=1185-k*88;L([[x,y],[x,y+330]],6,'#2A2A30');}
 // соседская дверь
 rr(40,500,320,1080,6);FB('#E2D8C0',5);rr(64,524,272,1050,4);FB('#7A2E2A',5);for(let r=0;r<9;r++)for(let c=0;c<3;c++){ell(110+c*90,600+r*110,7,7);ctx.fillStyle='#E2C46C';ctx.fill();}ctx.save();rr(64,524,272,1050,4);ctx.clip();for(let r=0;r<9;r++)L([[64,600+r*110],[336,600+r*110]],2,'rgba(0,0,0,0.25)');ctx.restore();rr(160,560,80,44,6);FB('#E2C46C',3);ctx.font='800 30px Montserrat';ctx.textAlign='center';ctx.fillStyle=BL;ctx.fillText('36',200,592);rr(296,1000,26,70,8);FB('#E2C46C',3);
 // щиток
 rr(420,360,230,200,6);FB('#9AA0A6',5);rr(436,376,198,168,4);ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,0.3)';ctx.stroke();L([[460,360],[460,0]],10,'#2A2A30');L([[480,360],[500,0]],8,'#3A3A40');ctx.font='900 34px Montserrat';ctx.fillStyle='#E8C030';ctx.fillText('⚡',535,470);
 // лампочка
 const fl=0.85+0.15*Math.sin(t*23)*Math.sin(t*7)+((Math.floor(t*7)%13===0)?-0.5:0);L([[560,0],[560,210]],4,'#1A1A1E');ell(560,232,24,30);ctx.fillStyle=`rgba(255,${230},${150},${0.6+0.4*fl})`;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#2A2A2A';ctx.stroke();
 scr(()=>{ctx.fillStyle=rg(560,240,20,900,[[0,`rgba(255,210,130,${0.45*fl})`],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);});
 ctx.fillStyle=`rgba(30,20,10,${0.12+(1-fl)*0.25})`;ctx.fillRect(0,0,W,H);}
function peep(t,fn,o){o=o||{};off(fn);ctx.fillStyle='#07060A';ctx.fillRect(0,0,W,H);const cx=540,cy=880,R=500,z=o.z||1;
 for(let i=0;i<=14;i++){const k=i/14,r=R*(1-k*0.94),s=(0.5+0.32*Math.pow(k,0.7))*z;ctx.save();ell(cx,cy,r,r);ctx.clip();ctx.translate(cx,cy);ctx.scale(s,s);ctx.translate(-(o.fx||540),-(o.fy||900));ctx.drawImage(OC,0,0);ctx.restore();}
 ctx.save();ell(cx,cy,R,R);ctx.clip();ctx.fillStyle=rg(cx,cy,R*0.5,R,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,0.9)']]);ctx.fillRect(0,0,W,H);ctx.beginPath();ctx.arc(cx-120,cy-160,R*0.7,3.6,4.6);ctx.lineWidth=40;ctx.strokeStyle='rgba(255,255,255,0.08)';ctx.stroke();ctx.restore();
 ell(cx,cy,R+14,R+14);ctx.lineWidth=30;ctx.strokeStyle='#14121A';ctx.stroke();}

// ---------- текст и эффекты ----------
function pill(txt,x,y,lt,col,fs){if(lt<0)return;const k=bo(lt/0.3);ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.font=`800 ${fs||36}px Montserrat`;const w=ctx.measureText(txt).width+52;rr(-w/2,-32,w,64,15);ctx.fillStyle='#16121A';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=col||'#5A6ACA';ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(txt,0,2);ctx.restore();}
function topTag(txt,lt){pill(txt,540,190,lt);}
function nameTag(txt,x,y,lt,col){if(lt<0)return;const k=bo(lt/0.3),c=col||'#E8302A';ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.font='900 46px Montserrat';const w=ctx.measureText(txt).width+48;rr(-w/2,-40,w,76,16);ctx.fillStyle='#16121A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=c;ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(txt,0,15);ctx.beginPath();ctx.moveTo(-14,36);ctx.lineTo(0,56);ctx.lineTo(14,36);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.restore();}
function redPop(txt,x,y,lt,fs,r){if(lt<0)return;const k=bo(lt/0.25);ctx.save();ctx.translate(x,y);ctx.rotate(r||-0.03);ctx.scale(k,k);ctx.font=`900 ${fs||110}px Montserrat`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=18;ctx.strokeStyle='#16121A';ctx.strokeText(txt,0,0);ctx.fillStyle='#E8302A';ctx.fillText(txt,0,0);ctx.restore();}
function waves(x,y,lt,dir,col){if(lt<0||lt>0.6)return;for(let i=0;i<3;i++){const r=30+i*28+lt*90,a=1-lt/0.6;ctx.beginPath();ctx.arc(x,y,r,dir>0?-0.7:Math.PI-0.7,dir>0?0.7:Math.PI+0.7);ctx.lineWidth=9;ctx.strokeStyle=`rgba(22,18,26,${a})`;ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.stroke();}}
function wavesAt(x,y,t,ts){ts.forEach(k=>{waves(x-60,y,t-k,-1);waves(x+60,y,t-k,1);});}
function dust(x,y,w,lt,n){for(let i=0;i<(n||24);i++){const vx=(rnd(i)-0.5)*w,vy=-rnd(i+3)*200,k=lt;const px=x+vx*k*1.5,py=y+vy*k+500*k*k;if(k<0||k>1.4)continue;ell(px,py,4+rnd(i+5)*6,4+rnd(i+5)*6);ctx.fillStyle=`rgba(225,215,195,${0.9*(1-k/1.4)})`;ctx.fill();}}
function sweat(x,y,t){const k=(t*0.9)%1;ctx.beginPath();ctx.moveTo(x,y+k*60-20);ctx.quadraticCurveTo(x+14,y+k*60+6,x,y+k*60+14);ctx.quadraticCurveTo(x-14,y+k*60+6,x,y+k*60-20);F('#A8DCFF',3);}
function knockK(t,ts,d){let s=0;ts.forEach(k=>{const e=t-k;if(e>=0&&e<(d||0.35))s+=Math.exp(-e*12)*Math.sin(e*60);});return s;}
