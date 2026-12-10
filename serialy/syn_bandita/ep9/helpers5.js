// ---------- СЕРИЯ 5 «Порт» ----------
function backOut(k){const c=1.70158;k=clamp(k,0,1)-1;return 1+(c+1)*k*k*k+c*k*k;}
vig=function(){};grain=function(){};             // без виньетки и зерна (просьба пользователя)
function dark(a,col){ctx.fillStyle=`rgba(${col||'8,10,26'},${a})`;ctx.fillRect(0,0,W,H);}
function handXY(x,y,Hh,w){const k=Hh/1100;return [x+w[0]*k,y+(w[1]-1100)*k];}
function phoneAt(px,py,s,glow){ctx.save();ctx.translate(px,py);ctx.scale(s,s);rr(-34,-64,68,118,10);F('#1C1C24',4);rr(-26,-54,52,94,6);ctx.fillStyle=glow||'#9FD3FF';ctx.fill();ctx.restore();}
function bigPhone(fn,crack){LS2();rr(250,330,580,1180,70);F('#16161C',8);noSh();rr(276,360,528,1120,52);ctx.save();rr(276,360,528,1120,52);ctx.clip();fn();
 if(crack){ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.lineWidth=3;[[640,700,520,560],[640,700,780,620],[640,700,700,900],[640,700,560,820],[700,900,760,1040],[520,560,420,520]].forEach(([a,b,c,d])=>S([[a,b],[c,d]],3,'rgba(255,255,255,0.75)'));}
 ctx.restore();rr(470,380,140,26,13);ctx.fillStyle='#050507';ctx.fill();}
function LS2(){ctx.shadowColor='rgba(0,0,0,0.5)';ctx.shadowBlur=40;ctx.shadowOffsetY=16;}
function noSh(){ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;}
function popIn(lt,d){return backOut(clamp(lt/(d||0.35),0,1));}
// --- порт ночью
function portNight(t,gate){cached('port5',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070A1C');g.addColorStop(0.6,'#1A2240');g.addColorStop(1,'#10121C');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<50;i++){circ(rnd(i+40)*W,rnd(i+41)*560,1.2+rnd(i+3)*1.6);ctx.fillStyle='rgba(255,255,255,0.65)';ctx.fill();}
 // краны
 [[120,1.0],[880,0.8]].forEach(([x,s])=>{ctx.save();ctx.translate(x,1000);ctx.scale(s,s);ctx.strokeStyle='#0C0E18';ctx.lineWidth=14;S([[-60,0],[-60,-700]],16,'#0C0E18');S([[60,0],[60,-700]],16,'#0C0E18');for(let k=0;k<7;k++)S([[-60,-k*100],[60,-k*100-100]],6,'#0C0E18');S([[-300,-700],[420,-700]],22,'#0C0E18');S([[0,-860],[-300,-700]],6,'#0C0E18');S([[0,-860],[420,-700]],6,'#0C0E18');S([[300,-700],[300,-480]],4,'#0C0E18');rr(280,-480,40,40,4);ctx.fillStyle='#0C0E18';ctx.fill();circ(0,-860,10);ctx.fillStyle='#E83A3A';ctx.fill();ctx.restore();});
 // контейнеры стопками
 const C=['#8A2E2A','#2E5A7A','#C88A2A','#3A6A3A','#6A3A6A','#A8502A'];
 for(let r=0;r<3;r++)for(let c=0;c<6;c++){if(rnd(r*9+c)>0.8&&r>0)continue;const x=c*190-40+(r%2)*40,y=1180-r*120;rr(x,y,180,116,4);F(C[(r*2+c)%6],4);for(let k=1;k<9;k++)S([[x+k*20,y+8],[x+k*20,y+108]],3,'rgba(0,0,0,0.3)');ctx.fillStyle='rgba(8,10,26,0.45)';ctx.fillRect(x,y,180,116);}
 // склад №7
 rr(170,860,740,560,6);F('#3A3A46',6);for(let k=0;k<18;k++)S([[180+k*41,870],[180+k*41,1410]],3,'rgba(0,0,0,0.35)');P([[150,880],[540,740],[930,880]]);F('#2A2A34',6);
 rr(330,1000,420,420,4);F('#4A4A56',5);rr(470,900,140,80,6);F('#E8E0C8',4);ctx.font='900 64px Montserrat';ctx.fillStyle='#8A2E2A';ctx.textAlign='center';ctx.fillText('7',540,962);
 // асфальт, лужи
 ctx.fillStyle='#14161E';ctx.fillRect(0,1420,W,500);for(let i=0;i<9;i++){ell(rnd(i+90)*W,1520+rnd(i+91)*360,90+rnd(i)*80,14);ctx.fillStyle='rgba(120,140,190,0.2)';ctx.fill();}
 ctx.fillStyle='rgba(8,10,26,0.35)';ctx.fillRect(0,0,W,H);});
 // ворота (открываются) + свет изнутри
 const o=gate||0;if(o>0){ctx.fillStyle='#FFF2C8';ctx.fillRect(540-210*o,1000,420*o,420);const lg=ctx.createRadialGradient(540,1200,40,540,1300,800);lg.addColorStop(0,`rgba(255,236,180,${0.7*o})`);lg.addColorStop(1,'rgba(255,236,180,0)');ctx.fillStyle=lg;ctx.fillRect(0,600,W,1320);
  ctx.fillStyle=`rgba(255,236,180,${0.3*o})`;P([[540-210*o,1420],[540+210*o,1420],[540+520*o,1920],[540-520*o,1920]]);ctx.fill();}
 [[-1],[1]].forEach(([s])=>{rr(540+s*210*o-(s<0?210:0),1000,210,420,2);F('#4A4A56',4);for(let k=0;k<6;k++)S([[540+s*210*o-(s<0?210:0)+10,1020+k*66],[540+s*210*o-(s<0?210:0)+200,1020+k*66]],3,'rgba(0,0,0,0.3)');});
 if(o===0){ctx.fillStyle='rgba(255,230,160,0.8)';ctx.fillRect(338,1414,404,6);}
 // фонарь над воротами
 const fl=Math.sin(t*23)>0.9?0.15:0.5;rr(520,980,40,14,4);F('#2A2A32',3);const g2=ctx.createRadialGradient(540,990,10,540,1250,520);g2.addColorStop(0,`rgba(255,220,140,${fl})`);g2.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g2;P([[520,994],[560,994],[860,1600],[220,1600]]);ctx.fill();
 for(let i=0;i<6;i++){const x=((t*25+i*240)%(W+600))-300;ell(x,1440+Math.sin(i)*50,320,50);ctx.fillStyle='rgba(170,180,220,0.07)';ctx.fill();}}
// --- салон машины ночью
function carIn(t){const sc=t*900;ctx.save();ctx.beginPath();ctx.rect(560,260,520,700);ctx.clip();ctx.translate(0,-300);roadNight(t,sc);ctx.restore();
 ctx.fillStyle='#14141A';ctx.fillRect(0,0,W,260);ctx.fillRect(0,960,W,H-960);ctx.fillRect(0,260,560,700);
 rr(560,260,520,700,30);ctx.lineWidth=18;ctx.strokeStyle='#0A0A10';ctx.stroke();
 for(let i=0;i<3;i++){const ph=((t*1.3+i*0.33)%1);ctx.fillStyle=`rgba(255,210,140,${0.18*(1-Math.abs(ph-0.5)*2)})`;ctx.fillRect(0,0,W,H);}
 // торпедо и руль
 rr(-40,1380,1160,600,60);F('#1E1E26',6);rr(60,1420,300,90,14);ctx.fillStyle='#0C0C10';ctx.fill();ctx.font='700 40px Montserrat';ctx.fillStyle='#6AE0FF';ctx.textAlign='left';ctx.fillText('01:12',90,1480);
 carExtra(t);}
