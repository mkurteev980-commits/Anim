// ===== V3: остальная серия =====
function blurBg(key,fn){BGC['_b'+key]=BGC['_b'+key]||(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const pc=ctx;const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;ctx=tmp.getContext('2d');fn();ctx=c.getContext('2d');ctx.filter='blur(12px)';ctx.drawImage(tmp,0,0);ctx.filter='none';ctx=pc;return c;})();ctx.drawImage(BGC['_b'+key],0,0);}
// обёртка: существующая сцена с дополнительным наездом камеры
function Z(fn,o0,z0,z1,fx,fy,dur,vg){return (t,lt)=>{const z=lerp(z0,z1,ease(lt/(dur||1.5)));const X=typeof fx==='function'?fx(t):fx,Y=typeof fy==='function'?fy(t):fy;
 ctx.save();const hx=W/2/z,hy=H/2/z;ctx.translate(540,960);ctx.scale(z,z);ctx.translate(-clamp(X,hx,W-hx),-clamp(Y,hy,H-hy));fn(t,t-o0);ctx.restore();vig(vg===undefined?0.4:vg);};}
const girlX3=t=>lerp(-100,330,ease((t-13.2)/2.4));
// копилка из рук в руки
function M_piggy(t,lt){
 ctx.save();cam(lerp(1.0,1.1,ease(lt/1.7)),540,1000);blurBg('hall',()=>bgHall(0));ctx.fillStyle='rgba(60,40,20,0.25)';ctx.fillRect(0,0,W,H);
 const k=ease(clamp((lt-0.25)/0.9,0,1));
 // рука героини слева (фиолетовый рукав), рука Тёмы справа (зелёный)
 ctx.save();ctx.translate(lerp(60,-40,k),1080);ctx.rotate(-0.15);rr(-400,-90,420,180,60);F(SLEEVE,7);ctx.restore();
 ctx.save();ctx.translate(lerp(1200,1060,k),1120);ctx.rotate(0.15);rr(-40,-80,460,160,60);F('#7BC67E',7);ctx.restore();
 const px=lerp(330,700,k),py=1080-Math.sin(k*Math.PI)*120;
 piggy(px,py,2.6);
 // монетки внутри звенят
 if(lt>0.15&&lt<1.2)for(let i=0;i<5;i++){const a=t*9+i*1.3;circ(px-60+Math.cos(a)*90,py-250+Math.sin(a*1.3)*40,22);F('#F2C83A',4);}
 ctx.save();ctx.translate(lerp(250,630,k),1150);ctx.scale(2.2,2.2);palm(0,0,-0.2,1,SKIN);ctx.restore();
 if(k>0.6){ctx.save();ctx.translate(820,1180);ctx.scale(2.2,2.2);palm(0,0,Math.PI+0.2,-1,'#F2C7A0');ctx.restore();}
 ctx.restore();glow(300,300,800,'255,220,150',0.2);vig(0.45);dust(t,10);}
// экран телефона 07:55 на остановке
function M_clock(t,lt){
 ctx.fillStyle='#1A1E2A';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.08,ease(lt/1.1)),540,960);
 blurBg('stop',()=>bgStop(0));ctx.fillStyle='rgba(20,24,40,0.35)';ctx.fillRect(0,0,W,H);
 rr(250,300,580,1220,70);F('#141418',8);rr(274,330,532,1160,46);const sg=ctx.createLinearGradient(0,330,0,1490);sg.addColorStop(0,'#E8902A');sg.addColorStop(1,'#8A3A5A');ctx.fillStyle=sg;ctx.fill();
 ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='800 130px Montserrat, Inter, sans-serif';const mm=lt<0.55?'07:54':'07:55';ctx.fillText(mm,540,600);ctx.font='600 34px Montserrat';ctx.fillStyle='rgba(255,255,255,0.8)';ctx.fillText('среда, 10 октября',540,660);
 rr(330,760,420,120,30);ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fill();ctx.font='700 32px Montserrat';ctx.fillStyle='#fff';ctx.fillText('Нет новых сообщений',540,832);
 glint(274,330,532,1160,t);[[236,900],[236,1060],[236,1220]].forEach(([x,y])=>{rr(x,y,70,110,34);F(SKIN,6);});rr(800,1100,80,200,36);F(SKIN,6);
 ctx.restore();vig(0.45);dust(t,6);}
// лицо героини на остановке крупно
function faceStop(o,z0,z1,dur){return (t,lt)=>{ctx.save();cam(lerp(z0,z1,ease(lt/dur)),540,1027);blurBg('stop',()=>bgStop(0));
 girl(540,1860,980,Object.assign({pose:'down',tilt:0,arms:{l:{e:[-160,420],w:[-90,600],h:'fist'},r:{e:[160,420],w:[90,600],h:'fist'}}},o),t);ctx.restore();vig(0.45);};}
// папа крупно в машине
function dadClose(o,z0,z1,dur,red){return (t,lt)=>{ctx.fillStyle='#1A1420';ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(z0,z1,ease(lt/dur)),540,DADY);
 ctx.fillStyle='#2A2028';ctx.fillRect(0,0,W,H);ctx.save();ctx.globalAlpha=0.5;blurBg('stop',()=>bgStop(0));ctx.restore();
 rr(-100,1300,1280,900,40);ctx.fillStyle='#1A1A22';ctx.fill();
 dad(540,1900,1000,Object.assign({pose:'down',look:[0,2],lid:0.3,angry:0.9,squint:true,mouthOpen:lip('D',t),turn:0},o),t);
 ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,H,0,800);g.addColorStop(0,'rgba(90,140,255,0.3)');g.addColorStop(1,'rgba(90,140,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();
 vig(0.6);if(red)pulse2(t,red);};}
let DADY=1000;
// финальный план: телефон у папы, крупно «Мама ❤»
NS.push(
 [13.2,Z(T3,13.2,1.0,1.06,540,1050,1.5,0.3)],
 [14.7,Z(T3,13.2,3.4,3.7,girlX3,1027,1.2)],
 [15.9,Z(T3,13.2,3.0,3.3,780,1230,1.4)],
 [17.3,Z(T3,13.2,1.45,1.6,560,1250,1.4)],
 [18.7,Z(T3,13.2,3.6,3.9,330,1027,0.8)],
 [19.5,M_piggy],
 [21.2,Z(T3,13.2,2.4,2.7,780,1290,2.2)],
 [23.4,Z(T3,13.2,1.2,1.0,540,1150,1.0,0.3)],
 [24.4,Z(T4,24.4,1.0,1.05,540,1100,2.2,0.3)],
 [26.6,M_clock],
 [27.7,Z(T4,24.4,1.25,1.4,820,1300,1.5,0.3)],
 [29.2,faceStop({look:[14,0],lid:0.05,mouth:'o'},3.8,4.2,1.2)],
 [30.4,T4b],
 [33.0,faceStop({look:[14,-8],lid:0,mouth:'smile'},3.4,4.0,1.4)],
 [34.4,Z(T4b,30.4,1.6,1.9,540,820,0.8,0.5)],
 [35.2,dadClose({},2.7,3.2,2.8,0.35)],
 [38.0,faceStop({look:[10,6],lid:0,mouth:'o',shake:1},5.2,6.0,1.4)],
 [39.4,Z(T5,39.4,1.0,1.0,540,960,1.6,0.5)],
 [41.0,Z(T5,39.4,1.8,2.3,540,560,2.0,0.6)],
 [43.0,dadClose({look:[0,0],lid:0.15,mouthOpen:0,smirk:true},3.0,3.6,2.0,0.6)]
);
NSY.push(1320,1560,1600,1320,1560,1600,1600,1320,1560,1340,1560,1560,1640,1560,1600,1600,1560,1700,1700,1600);
NEWEND=45.0;
