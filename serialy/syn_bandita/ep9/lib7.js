// ---------- библиотека из серии 7 ----------
const MAMA7={top:'#C8506A',topT:'sweater',bot:'#3A3448',botT:'skirt',tights:'#2A2A34',shoe:'#3A2A22',hair:'#6A3A22',hairS:'long',skin:'#F2C8A8',iris:'#4A8A5A',lid:0.15,brow:'calm',mouth:'smile',lashes:true,wf:0.95};
const GROM_Y=P_(GROM,{shades:false,scar:false,chain:false,hairS:'short',hair:'#2A2220',mouth:'smile',leather:false,top:'#4A3A2A',topD:'#3A2C20'});
const KOVAL_Y=P_(KOVAL,{hair:'#3A3430',mustache:'#3A3430',mouth:'smile'});
function title7(t){if(t>2.2)return;const k=easeOut(clamp(t/0.3,0,1))*clamp((2.15-t)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 110px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#141018';ctx.strokeText('СЫН БАНДИТА',540,330);ctx.fillStyle='#fff';ctx.fillText('СЫН БАНДИТА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 7',540,436);ctx.restore();}
// --- вид из лодки на причал: краны, фонари, батя под краном 3; away 0..1 — лодка отходит
function boatView(t,away,grom){cached('bview7',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060818');g.addColorStop(0.5,'#18203E');g.addColorStop(1,'#0A0C16');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<70;i++){circ(rnd(i+11)*W,rnd(i+12)*700,1+rnd(i+13)*1.8);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fill();}circ(860,250,66);ctx.fillStyle='#F2EAD0';ctx.fill();circ(884,236,58);ctx.fillStyle='#1A2240';ctx.fill();});
 const s=lerp(1,0.42,ease(away)),cy=1060;ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.translate(-540,-cy);
 // склады на берегу
 for(let i=-2;i<8;i++){const x=i*190,h=200+rnd(i+50)*160;rr(x,900-h,180,h+20,4);F(['#1A1E30','#20243A','#161A2A'][(i+3)%3],3);for(let k=0;k<3;k++){ctx.fillStyle=rnd(i*5+k)>0.5?'#F2C86A':'#2A2E44';ctx.fillRect(x+30+k*50,930-h+30,26,30);}}
 // краны
 [[120,0.9,'2'],[600,1.25,'3'],[1000,0.8,'4']].forEach(([x,sc,n])=>{ctx.save();ctx.translate(x,960);ctx.scale(sc,sc);const c='#0C0E18';S([[-60,0],[-60,-640]],16,c);S([[60,0],[60,-640]],16,c);for(let k=0;k<6;k++)S([[-60,-k*100],[60,-k*100-100]],6,c);S([[-300,-640],[360,-640]],22,c);S([[0,-800],[-300,-640]],6,c);S([[0,-800],[360,-640]],6,c);
  rr(-50,-300,100,110,8);F('#E8C83A',5);ctx.font='900 90px Montserrat';ctx.textAlign='center';ctx.fillStyle='#141012';ctx.fillText(n,0,-212);circ(0,-800,10);ctx.fillStyle=Math.sin(t*4+x)>0?'#E83A3A':'#5A1A1A';ctx.fill();ctx.restore();});
 // причал сбоку
 rr(-200,960,1480,60,4);F('#4A3626',5);for(let x=-180;x<1280;x+=120){rr(x,1015,26,200,4);F('#2E2218',4);}
 // фонарь у крана
 const g2=ctx.createRadialGradient(720,560,5,720,900,420);g2.addColorStop(0,'rgba(255,220,150,0.5)');g2.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g2;ctx.fillRect(300,520,840,500);S([[720,960],[720,560]],8,'#0C0E18');circ(720,560,12);ctx.fillStyle='#FFE8B0';ctx.fill();
 if(grom)hero(640,962,300,P_(GROM,{look:[0,4],mouth:'flat',arms:MV.hips()}),t);
 ctx.restore();
 // вода
 const wg=ctx.createLinearGradient(0,cy+100*s,0,H);wg.addColorStop(0,'#1A2850');wg.addColorStop(1,'#060A18');ctx.fillStyle=wg;ctx.fillRect(0,cy+130*s,W,H);
 for(let i=0;i<26;i++){const y=cy+150*s+rnd(i+30)*(H-cy),x=((rnd(i+31)*W+t*30*(i%2?1:-1))%W+W)%W;S([[x,y],[x+40+rnd(i)*50,y]],3,`rgba(160,190,255,${0.15+0.15*Math.sin(t*3+i)})`);}
 // отражения фонарей
 for(let i=0;i<6;i++)S([[720*s+540*(1-s)-20+Math.sin(t*3+i)*10,cy+160*s+i*40],[720*s+540*(1-s)+20+Math.sin(t*3+i)*10,cy+160*s+i*40]],5,'rgba(255,220,150,0.35)');}
// --- палуба лодки (фон для крупных планов): тёмная вода, огни берега, борт
function boatDeck(t,shake){const by=Math.sin(t*1.6)*10;cached('deck7',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A0E22');g.addColorStop(0.55,'#1A2448');g.addColorStop(1,'#080A14');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<60;i++){circ(rnd(i+21)*W,rnd(i+22)*600,1+rnd(i+23)*1.6);ctx.fillStyle='rgba(255,255,255,0.55)';ctx.fill();}
 ctx.fillStyle='#0C1020';ctx.fillRect(0,760,W,70);for(let i=0;i<46;i++){ctx.fillStyle=['#F2C86A','#E8E0C8','#E87A4A'][i%3];ctx.fillRect(rnd(i+70)*W,770+rnd(i+71)*50,7,7);}
 [[200,0.7],[860,0.6]].forEach(([x,sc])=>{ctx.save();ctx.translate(x,800);ctx.scale(sc,sc);const c='#0C0E18';S([[-50,0],[-50,-520]],14,c);S([[50,0],[50,-520]],14,c);S([[-240,-520],[300,-520]],18,c);ctx.restore();});});
 for(let i=0;i<20;i++){const y=840+rnd(i+30)*500,x=((rnd(i+31)*W+t*25*(i%2?1:-1))%W+W)%W;S([[x,y],[x+40,y]],3,`rgba(160,190,255,${0.12+0.12*Math.sin(t*3+i)})`);}
 // борт лодки
 ctx.save();ctx.translate(0,by);P([[-40,1380],[1120,1320],[1120,1960],[-40,1960]]);F('#E8E4DA',7);S([[-40,1420],[1120,1360]],14,'#8A2E2A');for(let x=0;x<W;x+=140)S([[x,1440-x*0.05],[x,1960]],3,'rgba(0,0,0,0.1)');ctx.restore();}
function CB(o,t,lt,x,z){ctx.save();cam(lerp(z||2.3,(z||2.3)+0.2,ease(lt/2.6)),540,1000);boatDeck(t);hero(x||540,1900+Math.sin(t*1.6)*10,1100,o,t);ctx.restore();}
// --- старое фото: мама, молодой батя, Коваль
function oldPhoto(t,lt,marks){ctx.save();rr(-330,-420,660,760,8);F('#F4EEDC',6);ctx.save();rr(-290,-380,580,560,4);ctx.clip();
 const g=ctx.createLinearGradient(0,-380,0,180);g.addColorStop(0,'#C8A878');g.addColorStop(1,'#8A6A48');ctx.fillStyle=g;ctx.fillRect(-290,-380,580,560);
 // гараж и «Волга» на фоне
 rr(-290,-300,580,200,0);ctx.fillStyle='rgba(90,70,50,0.5)';ctx.fill();for(let i=0;i<7;i++)S([[-290+i*90,-300],[-290+i*90,-100]],4,'rgba(60,40,30,0.4)');
 rr(120,-40,200,90,26);F('#E8E0C8',4);circ(160,52,24);F('#2A2222',3);circ(290,52,24);F('#2A2222',3);
 ctx.translate(-540,-1000);
 hero(380,1210,560,P_(GROM_Y,{look:[8,0],arms:{l:DOWN_L,r:{e:[200,280],w:[320,200],h:'palm'}}}),t);
 hero(700,1210,560,P_(KOVAL_Y,{look:[-8,0],arms:POSE.cross}),t);
 hero(540,1220,520,P_(MAMA7,{look:[0,0],mouth:'smile',arms:MV.chest?MV.chest():POSE.cross}),t);
 ctx.restore();ctx.fillStyle='rgba(200,150,80,0.18)';ctx.fillRect(-290,-380,580,560);
 for(let i=0;i<5;i++){ctx.fillStyle='rgba(255,250,230,0.12)';ctx.fillRect(-290+rnd(i+5)*560,-380,3,560);}
 ctx.font='italic 700 34px Montserrat';ctx.textAlign='center';ctx.fillStyle='#4A3A2A';ctx.fillText('мы втроём · 2009',0,260);
 // кружки по словам
 (marks||[]).forEach(([x,y,r,k,col])=>{if(k<=0)return;ctx.lineWidth=8;ctx.strokeStyle=col||'#E8201A';ctx.beginPath();ctx.arc(x,y,r*backOut(clamp(k,0,1)),0,7);ctx.stroke();});
 ctx.restore();}
// --- оборот фото: дата и подпись
function photoBack(lt){ctx.save();rr(-330,-420,660,760,8);F('#EDE6D2',6);for(let i=0;i<14;i++)S([[-300,-360+i*50],[300,-360+i*50]],2,'rgba(120,100,80,0.18)');
 ctx.font='italic 800 64px Montserrat';ctx.textAlign='center';ctx.fillStyle='#2A3A6A';const k=clamp((lt-0.3)/0.6,0,1);
 ctx.save();ctx.beginPath();ctx.rect(-320,-300,640*k,500);ctx.clip();ctx.fillText('14.11 — 21.11',0,-160);ctx.font='italic 700 46px Montserrat';ctx.fillText('вернул всё.',0,-60);ctx.fillText('пусть молчит.',0,10);ctx.fillText('— К.',150,90);ctx.restore();
 if(lt>1.6){ctx.lineWidth=8;ctx.strokeStyle='#E8201A';ctx.beginPath();ctx.ellipse(0,-180,270*backOut(clamp((lt-1.6)/0.3,0,1)),70,0,0,7);ctx.stroke();}ctx.restore();}

