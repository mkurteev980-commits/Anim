// ===== «40 ДНЕЙ СНЕГА» · ЧАСТЬ 1 «ДЕНЬ 40» — сцены =====
function bo(x){const c1=1.70158,c3=c1+1;x=clamp(x,0,1);return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);}
const MO=t=>0;
function mama_o(t){return lip('M',t);}function papa_o(t){return lip('P',t);}
function CUcam(lt,z0,z1,fx,fy){cam(lerp(z0||2.3,z1||2.5,ease(clamp(lt/2.6,0,1))),fx||540,fy||1000);}
function nightTint(a){ctx.fillStyle=`rgba(8,14,40,${a})`;ctx.fillRect(0,0,W,H);}
function warmTint(a){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle=`rgba(255,${200-a*60},${150-a*80},1)`;ctx.globalAlpha=a;ctx.fillRect(0,0,W,H);ctx.restore();}
function stamp(txt,lt,x,y,col){if(lt<0)return;const k=bo(lt/0.3);ctx.save();ctx.translate(x||540,y||300);ctx.rotate(-0.08);ctx.scale(lerp(1.8,1,k),lerp(1.8,1,k));ctx.globalAlpha=clamp(lt/0.15,0,1);
 rr(-210,-62,420,124,14);ctx.fillStyle='rgba(250,246,238,0.94)';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle=col||'#C8302A';ctx.stroke();ctx.font='900 72px Montserrat';ctx.textAlign='center';ctx.fillStyle=col||'#C8302A';ctx.fillText(txt,0,26);ctx.restore();}
function snowFG(t,n,a,sp){ctx.save();for(let i=0;i<(n||90);i++){const x=((rnd(i+40)*1400+t*(sp||420)*(0.6+rnd(i+41)))%1400)-160,y=((rnd(i+42)*2100+t*140*(0.5+rnd(i+43)))%2100)-90;S([[x,y],[x-22-rnd(i)*20,y+5]],2+rnd(i+44)*4,`rgba(255,255,255,${(a||0.8)*(0.5+rnd(i+45)*0.5)})`);}ctx.restore();}
function wavesAt(x,y,lt,col){for(let k=0;k<3;k++){const p=((lt*1.8+k/3)%1);ctx.save();ctx.globalAlpha=1-p;ctx.lineWidth=7;ctx.strokeStyle=col||'#F2EEE6';ctx.beginPath();ctx.arc(x,y,40+p*130,-0.7,0.7);ctx.stroke();ctx.beginPath();ctx.arc(x,y,40+p*130,Math.PI-0.7,Math.PI+0.7);ctx.stroke();ctx.restore();}}
function skinHand(x,y,r,s,sleeve){ctx.save();ctx.translate(x,y);ctx.rotate(r);rr(-80*s,40*s,160*s,800*s,70*s);F(sleeve||'#2E7A84',8*s);rr(-66*s,-70*s,132*s,150*s,56*s);F('#F0CBAA',8*s);for(let k=-1;k<=1;k++)S([[k*32*s,-50*s],[k*32*s,0]],4*s,'rgba(0,0,0,0.22)');ell(-70*s,-6*s,24*s,44*s);F('#F0CBAA',6*s);ctx.restore();}
// ---------- 0. ХУК: чёрный экран, ветер, текст
function K0(t,lt){ctx.fillStyle='#030407';ctx.fillRect(0,0,W,H);snowFG(t,140,0.35,900);
 const L1='ДЕНЬ 40.',L2='СНЕГ ВСЁ ЕЩЁ ИДЁТ';const n1=Math.floor(clamp((lt-0.5)/0.6,0,1)*L1.length),n2=Math.floor(clamp((lt-1.7)/1.0,0,1)*L2.length);
 ctx.textAlign='center';ctx.font='900 130px Montserrat';ctx.fillStyle='#F2F4F8';ctx.fillText(L1.slice(0,n1),540,900);ctx.font='800 62px Montserrat';ctx.fillStyle='#9AB8D8';ctx.fillText(L2.slice(0,n2),540,1010);
 if(lt>3.6){ctx.fillStyle=`rgba(255,255,255,${(lt-3.6)/0.6*0.9})`;ctx.fillRect(0,0,W,H);}}
// ---------- 1. Окно, Миша, титр
function title1(lt){if(lt>2.1)return;const k=easeOut(clamp(lt/0.3,0,1))*clamp((2.05-lt)/0.2,0,1);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.font='900 112px Montserrat';ctx.lineWidth=18;ctx.strokeStyle='#0A0E18';ctx.strokeText('40 ДНЕЙ СНЕГА',540,330);ctx.fillStyle='#fff';ctx.fillText('40 ДНЕЙ СНЕГА',540,330);rr(330,370,420,88,8);ctx.fillStyle='#E8302A';ctx.fill();ctx.font='900 60px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ЧАСТЬ 1',540,436);ctx.restore();}
function K1(t,lt){ctx.save();cam(lerp(1.0,1.12,ease(lt/2.2)),560,1000);bgFlat(t,{dim:0.15});drawMisha(640,1720,900,{look:[-4,-8],lid:0.3,brow:'sad'},t);const [hx,ey,s]=headXY(640,1720,900);breath(hx-10*s,ey+70*s,t,s);ctx.restore();title1(lt);}
// ---------- 2. Выключатель — света нет
function K2(t,lt){ctx.save();cam(lerp(1.0,1.05,lt/3),540,900);wallpaper(0,0,W,H);for(let i=0;i<30;i++)frostCorner(0,0,1,1,1);ctx.restore();
 const fl=lt>1.8;ctx.save();ctx.translate(540,820);rr(-170,-250,340,500,30);ctx.fillStyle=lin(-170,0,170,0,[[0,'#D8D2C2'],[0.5,'#F2EEE4'],[1,'#B8B2A2']]);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#3A3428';ctx.stroke();
 [[-90],[90]].forEach(([y])=>{circ(0,y*2.2,14);F('#C8C2B2',4);S([[-8,y*2.2],[8,y*2.2]],3,'#6A6458');});rr(-80,-130,160,260,20);F('#E8E2D2',6);
 ctx.save();ctx.translate(0,fl?40:-40);rr(-60,-70,120,140,16);ctx.fillStyle=lin(0,-70,0,70,[[0,'#FFFFFF'],[1,'#C8C2B2']]);ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#3A3428';ctx.stroke();ctx.restore();
 for(let i=0;i<12;i++)S([[-170+rnd(i)*340,-250],[-170+rnd(i)*340+(rnd(i+1)-0.5)*40,-250+30+rnd(i+2)*40]],3,'rgba(240,248,255,0.8)');ctx.restore();
 const k=ease(clamp(lt/1.6,0,1));skinHand(lerp(900,640,k),lerp(1700,fl?900:820,k),-0.35,1.0,'#2E7A84');
 if(lt>1.8&&lt<2.6)wavesAt(540,820,lt-1.8);stamp('ДЕНЬ 12',lt-0.6,540,300);
 if(lt>2.0){ctx.fillStyle=`rgba(0,0,0,${clamp((lt-2.0)/0.6,0,0.45)})`;ctx.fillRect(0,0,W,H);}}
// ---------- 3. Телефон — нет сети
function phone2(x,y,w,h,t,lt){ctx.save();rr(x,y,w,h,56);ctx.fillStyle='#141418';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#050507';ctx.stroke();rr(x+20,y+20,w-40,h-40,40);ctx.fillStyle=lin(0,y,0,y+h,[[0,'#1A2440'],[1,'#0A0E1A']]);ctx.fill();
 rr(x+w/2-60,y+36,120,26,13);ctx.fillStyle='#050507';ctx.fill();ctx.font='700 30px Montserrat';ctx.textAlign='left';ctx.fillStyle='#E8ECF4';ctx.fillText('Нет сети',x+50,y+110);
 rr(x+w-140,y+86,80,34,8);ctx.lineWidth=4;ctx.strokeStyle='#E8ECF4';ctx.stroke();rr(x+w-136,y+90,10,26,4);ctx.fillStyle='#E83A3A';ctx.fill();ctx.font='700 24px Montserrat';ctx.fillStyle='#E83A3A';ctx.fillText('4%',x+w-210,y+112);
 const cx=x+w/2,cy=y+h*0.4;for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(cx,cy+80,60+k*55,-2.4,-0.74);ctx.lineWidth=22;ctx.strokeStyle='rgba(200,210,230,0.5)';ctx.stroke();}circ(cx,cy+80,18);ctx.fillStyle='rgba(200,210,230,0.5)';ctx.fill();
 const sl=bo((lt-1.1)/0.3);if(sl>0){S([[cx-150,cy-120],[cx-150+300*sl,cy-120+300*sl]],20,'#E83A3A');}
 ctx.textAlign='center';ctx.font='800 40px Montserrat';ctx.fillStyle='#fff';ctx.fillText('Нет подключения',cx,cy+260);ctx.fillText('к интернету',cx,cy+310);
 rr(x+80,y+h-220,w-160,90,45);ctx.fillStyle='#2A3A5A';ctx.fill();ctx.font='800 34px Montserrat';ctx.fillStyle='#9AB8D8';ctx.fillText('Повторить',cx,y+h-162);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(cx,cy,50,900,[[0,'rgba(80,110,180,0.25)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();}
function K3(t,lt){ctx.save();cam(1.6,540,900);bgFlat(t,{dim:0.6});ctx.restore();const sh=lt>1.2&&lt<1.5?Math.sin(lt*90)*8:0;ctx.save();ctx.translate(sh,0);phone2(260,330,560,1080,t,lt);ctx.restore();
 skinHand(250,1450,0.25,1.0,'#2E7A84');skinHand(830,1450,-0.25,1.0,'#2E7A84');stamp('ДЕНЬ 19',lt-0.4,540,220);}
// ---------- 4. Двор: будка в снегу, пустая миска
function K4(t,lt){ctx.fillStyle=lin(0,0,0,H,[[0,'#8A9AB0'],[0.5,'#C8D2DE'],[1,'#EEF2F6']]);ctx.fillRect(0,0,W,H);ctx.save();cam(lerp(1.0,1.1,lt/2.2),540,1100);
 for(let i=0;i<9;i++){P([[i*140-40,760],[i*140+30,560-rnd(i)*120],[i*140+100,760]]);ctx.fillStyle='rgba(90,104,124,0.5)';ctx.fill();}// далёкие ели
 for(let i=0;i<6;i++){rr(80+i*170,640,26,320,4);ctx.fillStyle='#6A5A4A';ctx.fill();circ(93+i*170,640,22);ctx.fillStyle='#FFFFFF';ctx.fill();}S([[60,760],[1040,760]],10,'#6A5A4A');S([[60,860],[1040,860]],10,'#6A5A4A');// забор
 ctx.fillStyle='#F6F8FA';ctx.beginPath();ctx.moveTo(0,980);for(let x=0;x<=W;x+=60)ctx.lineTo(x,960+Math.sin(x*0.01)*40);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 // будка почти под снегом
 ctx.save();ctx.translate(560,1180);P([[-230,0],[0,-200],[230,0]]);F('#6A3A22',8);rr(-200,-10,400,120,6);F('#8A5A32',8);P([[-60,110],[-60,30],[0,-10],[60,30],[60,110]]);ctx.fillStyle='#1A1410';ctx.fill();
 P([[-250,10],[-120,-90],[0,-200],[120,-90],[250,10],[200,-20],[0,-150],[-200,-20]]);ctx.fillStyle='#FFFFFF';ctx.fill();ctx.restore();
 ctx.fillStyle='#F8FAFC';ctx.beginPath();ctx.moveTo(0,1260);for(let x=0;x<=W;x+=60)ctx.lineTo(x,1250+Math.sin(x*0.013+1)*50);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 for(let k=0;k<10;k++){ell(560-80+k*30,1255+Math.sin(k)*6,14,8);ctx.lineWidth=6;ctx.strokeStyle='#5A5A62';ctx.stroke();}// цепь уходит в снег
 ell(820,1400,110,34);F('#C8302A',7);ell(820,1392,86,22);ctx.fillStyle='#F2F6FA';ctx.fill();ctx.font='900 30px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('ДРУЖОК',820,1440);
 ctx.restore();snowFG(t,220,0.9,700);if(lt>0.7&&lt<1.8)wavesAt(940,620,lt-0.7,'rgba(60,70,90,0.6)');stamp('ДЕНЬ 27',lt-0.4,540,260);}
function K4b(t,lt){ctx.save();CUcam(lt);bgFlat(t,{dim:0.2});drawMisha(540,1900,1100,{look:[4,8],lid:0.45,brow:'sad'},t);const [hx,ey,s]=headXY(540,1900,1100);breath(hx+10*s,ey+70*s,t,s,0.4);ctx.restore();nightTint(0.08);}
// ---------- 5. Потолок: стучим шваброй — тишина
function K5(t,lt){ctx.save();cam(lerp(2.2,2.35,lt/2.3),540,330);bgFlat(t,{dim:0.25});ctx.restore();const hitsT=[0.9,1.2,1.5];let up=0;hitsT.forEach(h=>{const d=lt-h;if(d>-0.12&&d<0.12)up=Math.max(up,1-Math.abs(d)/0.12);});
 ctx.save();ctx.translate(620,lerp(1950,280,0.85+up*0.15));ctx.rotate(0.12);rr(-22,0,44,1800,18);ctx.fillStyle=lin(-22,0,22,0,[[0,'#7A5232'],[0.5,'#B8885A'],[1,'#5A3A22']]);ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#2A1A10';ctx.stroke();ctx.restore();
 for(let i=0;i<30;i++){const p=((lt-0.9)*1.2+rnd(i+300))%1;if(lt<0.9)break;circ(600+(rnd(i+301)-0.5)*200,200+p*900,3+rnd(i)*4);ctx.fillStyle=`rgba(230,225,215,${0.8*(1-p)})`;ctx.fill();}
 if(lt>0.9&&lt<2.2)wavesAt(620,240,lt-0.9,'#F2C83A');stamp('ДЕНЬ 40',lt-0.2,540,1250);}
function K5b(t,lt){ctx.save();cam(lerp(1.05,1.12,lt/2),540,1050);bgFlat(t,{dim:0.2});drawMama(230,1760,900,{look:[2,-10],brow:'sad'},t);drawPapa(850,1790,1050,{look:[-2,-10],brow:'angry'},t);drawMisha(540,1820,960,{look:[0,-10],brow:'up',lid:0},t);
 [[230,1760,900,0.2],[850,1790,1050,0.7],[540,1820,960,0.4]].forEach(([x,fy,Hh,ph])=>{const [hx,ey,s]=headXY(x,fy,Hh);breath(hx+16*s,ey+70*s,t,s,ph);});ctx.restore();}
// ---------- 6. Термометр –47
function K6(t,lt){ctx.save();cam(lerp(2.8,3.1,lt/2.8),850,470);bgFlat(t,{dim:0.05});ctx.restore();const g=clamp(lt/2.5,0,1);frostCorner(0,0,1,1,Math.floor(10+g*20));frostCorner(W,H,-1,-1,Math.floor(10+g*20));frostCorner(0,H,1,-1,Math.floor(8+g*16));
 if(lt>0.6){const k=bo((lt-0.6)/0.3);ctx.save();ctx.translate(540,1340);ctx.scale(k,k);ctx.font='900 220px Montserrat';ctx.textAlign='center';ctx.lineWidth=20;ctx.strokeStyle='#0A1420';ctx.strokeText('–47°',0,0);ctx.fillStyle='#BFE4FF';ctx.fillText('–47°',0,0);ctx.restore();}snowFG(t,40,0.4,600);}
// ---------- 7. Мама режет консервы
function tableTop(t){ctx.fillStyle=lin(0,0,0,H,[[0,'#2A221C'],[1,'#120E0A']]);ctx.fillRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(0,700,W,1220);ctx.clip();for(let y=700;y<H;y+=80)for(let x=((y-700)/80%2)*80;x<W;x+=160){ctx.fillStyle='rgba(200,60,50,0.55)';ctx.fillRect(x,y,80,80);}ctx.fillStyle='rgba(240,232,214,0.35)';ctx.fillRect(0,700,W,1220);
 for(let x=0;x<W;x+=40)S([[x,700],[x,H]],1,'rgba(255,255,255,0.08)');ctx.restore();S([[0,700],[W,700]],6,'#0A0806');
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(200,700,20,900,[[0,'rgba(255,170,80,0.35)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();}
function K7(t,lt){tableTop(t);ctx.save();ctx.translate(540,1150);const cut=clamp((lt-0.2)/0.6,0,1);
 ell(0,330,260,50);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();rr(-220,-160,440,480,30);ctx.fillStyle=lin(-220,0,220,0,[[0,'#6A6A72'],[0.35,'#E8E8EE'],[0.6,'#B8B8C0'],[1,'#4A4A52']]);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#1A1A1E';ctx.stroke();
 rr(-220,-40,440,250,4);ctx.fillStyle='#2E5A8A';ctx.fill();ctx.stroke();ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.fillStyle='#F2EEE6';ctx.fillText('ТУШЁНКА',0,70);ctx.font='700 32px Montserrat';ctx.fillText('ГОВЯДИНА',0,130);
 for(let k=0;k<6;k++)S([[-220,-150+k*12],[220,-150+k*12]],2,'rgba(0,0,0,0.25)');ell(0,-160,220,56);ctx.fillStyle=lin(-220,0,220,0,[[0,'#9A9AA2'],[0.5,'#F2F2F6'],[1,'#7A7A82']]);ctx.fill();ctx.stroke();
 ctx.save();ctx.beginPath();ctx.ellipse(0,-160,190,44,0,Math.PI,Math.PI+cut*Math.PI*1.6);ctx.lineWidth=7;ctx.strokeStyle='#2A1A10';ctx.stroke();ctx.restore();
 if(lt>0.8){ctx.save();ctx.translate(-150,-190);ctx.rotate(-0.6*bo((lt-0.8)/0.3));ell(150,30,200,46);ctx.fillStyle='#C8C8D0';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#1A1A1E';ctx.stroke();ctx.restore();ell(0,-150,180,40);ctx.fillStyle='#7A4A2A';ctx.fill();}
 const a=-cut*Math.PI*1.6+Math.PI,kx=Math.cos(a)*190,ky=-160+Math.sin(a)*44;ctx.save();ctx.translate(kx,ky-10);ctx.rotate(-0.9+Math.sin(lt*30)*0.08);rr(-12,-300,24,240,6);ctx.fillStyle=lin(-12,0,12,0,[[0,'#C8C8D0'],[1,'#F8F8FC']]);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#2A2A30';ctx.stroke();rr(-20,-480,40,190,12);F('#3A2418',5);ctx.restore();ctx.restore();
 skinHand(170,640,2.6,1.0,'#8A2E3A');skinHand(880,560,3.5,1.0,'#8A2E3A');
 if(lt>0.75&&lt<1.4)wavesAt(540,960,lt-0.75,'#F2D23A');}
function K7b(t,lt){ctx.save();CUcam(lt,2.3,2.45);bgFlat(t,{dim:0.25});drawMama(540,1900,1100,{look:[4,10],lid:0.5,brow:'sad',mouth:'flat'},t);ctx.restore();warmTint(0.25);}
// ---------- 8. Папа считает патроны при свече
function K8(t,lt){tableTop(t);ctx.fillStyle='rgba(0,0,0,0.45)';ctx.fillRect(0,0,W,H);
 const fl=1+Math.sin(t*14)*0.1;rr(140,820,70,200,8);F('#F2EAD4',5);ell(175,790,14*fl,32*fl);ctx.fillStyle='#FFC850';ctx.fill();ell(175,800,6,14);ctx.fillStyle='#FFF4D0';ctx.fill();
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(175,800,10,700,[[0,'rgba(255,170,70,0.5)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();
 const n=Math.min(7,Math.floor(lt/0.21)+1);for(let i=0;i<n;i++){const x=340+i*90,y=1150;ell(x+20,y+150,34,10);ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fill();rr(x,y,40,140,6);ctx.fillStyle=lin(x,0,x+40,0,[[0,'#8A6A2A'],[0.4,'#F2C860'],[1,'#7A5A1A']]);ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#2A1A08';ctx.stroke();P([[x,y],[x+20,y-50],[x+40,y]]);ctx.fillStyle='#8A8A92';ctx.fill();ctx.stroke();rr(x-3,y+128,46,14,3);ctx.fillStyle='#B8902A';ctx.fill();}
 const hx=340+Math.min(6,n)*90+20;skinHand(hx+60,1000,3.0+Math.sin(lt*8)*0.05,1.0,'#8A5A32');
 ctx.font='900 140px Montserrat';ctx.textAlign='right';ctx.lineWidth=14;ctx.strokeStyle='#0A0806';ctx.strokeText(String(n),980,420);ctx.fillStyle='#F2C860';ctx.fillText(String(n),980,420);}
function K8b(t,lt){ctx.save();CUcam(lt,2.3,2.5);bgFlat(t,{dim:0.55});drawPapa(540,1900,1100,{look:[-4,10],lid:0.4,brow:'angry'},t);ctx.restore();nightTint(0.25);ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(200,1500,20,900,[[0,'rgba(255,150,60,0.35)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();}
// ---------- 9. Палочки на стене: 40-я
function K9(t,lt){ctx.save();cam(1.0,540,960);wallpaper(0,0,W,H);ctx.restore();ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);
 const prog=clamp((lt-0.9)/0.5,0,1);for(let gI=0;gI<8;gI++){const gx=130+(gI%4)*220,gy=520+Math.floor(gI/4)*420;for(let k=0;k<5;k++){const last=gI===7&&k===4;if(last&&prog<=0)continue;
   if(k<4){const len=last?prog:1;S([[gx+k*36,gy],[gx+k*36+(rnd(gI*5+k)-0.5)*10,gy+260*len]],12,'#1A1A22');}else{const len=last?prog:1;S([[gx-20,gy+200],[gx-20+190*len,gy+200-150*len]],12,last?'#C8302A':'#1A1A22');}}}
 const ex=130+3*220-20+190*prog,ey=940+200-150*prog;ctx.save();ctx.translate(ex,ey);ctx.rotate(-0.5);rr(-16,-20,32,200,10);F('#C8302A',5);rr(-16,40,32,60,6);F('#F2EEE6',4);ctx.restore();skinHand(ex+40,ey+200,-0.6,0.9,'#2E7A84');
 ctx.font='900 60px Montserrat';ctx.textAlign='center';ctx.fillStyle='#F2EEE6';if(lt>1.4){ctx.globalAlpha=clamp((lt-1.4)/0.3,0,1);ctx.fillText('40',540,1500);ctx.globalAlpha=1;}}
function K9b(t,lt){ctx.save();cam(lerp(1.0,1.05,lt),540,1000);bgFlat(t,{dim:0.25});drawMama(240,1760,900,{look:[4,4],brow:'sad'},t);drawMisha(540,1820,960,{look:[0,4],brow:'sad',lid:0.35},t);drawPapa(860,1790,1050,{look:[-4,4],lid:0.4},t);ctx.restore();warmTint(0.2);}
// ---------- 10. Входная дверь: БУМ БУМ БУМ
function frontDoor(t,shk){ctx.fillStyle=lin(0,0,W,0,[[0,'#2A2420'],[0.5,'#3A322A'],[1,'#2A2420']]);ctx.fillRect(0,0,W,H);for(let y=0;y<H;y+=70)S([[0,y],[W,y]],2,'rgba(0,0,0,0.2)');
 ctx.save();ctx.translate(540+shk*10,1000);rr(-380,-820,760,1640,10);F('#4A3226',12);rr(-330,-770,660,1560,8);ctx.fillStyle=lin(-330,0,330,0,[[0,'#4A1A1E'],[0.5,'#7A2A2E'],[1,'#3A1418']]);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#1A0A0A';ctx.stroke();
 for(let r=0;r<9;r++)for(let c=0;c<5;c++){const x=-260+c*130+(r%2)*65,y=-700+r*170;if(x>300)continue;S([[x,y],[x+65,y+85]],3,'rgba(0,0,0,0.35)');S([[x+65,y+85],[x,y+170]],3,'rgba(0,0,0,0.35)');circ(x,y,9);ctx.fillStyle='#C8A040';ctx.fill();}
 circ(0,-430,30);F('#C8C8D0',6);circ(0,-430,14);ctx.fillStyle='#050507';ctx.fill();
 rr(200,-40,90,160,14);F('#C8B060',6);rr(220,40,110,30,10);F('#D8C070',5);rr(210,-200,70,70,10);F('#B8B8C0',5);circ(245,-165,10);ctx.fillStyle='#1A1A1E';ctx.fill();
 for(let k=0;k<7;k++){ell(250-k*24,-260+k*18,14,9);ctx.lineWidth=6;ctx.strokeStyle='#A8A8B0';ctx.stroke();}// цепочка
 ctx.restore();frostCorner(160,180,1,1,16);frostCorner(920,180,-1,1,16);
 ctx.fillStyle='rgba(240,248,255,0.9)';ctx.fillRect(160,1820,760,24);for(let i=0;i<20;i++){circ(160+rnd(i+60)*760,1830-rnd(i)*20,6+rnd(i+61)*8);ctx.fill();}}
function K10(t,lt){const kn=[2.0,2.7,3.4];let shk=0;kn.forEach(k=>{const d=lt-k;if(d>0&&d<0.3)shk+=Math.sin(d*80)*(1-d/0.3);});ctx.save();cam(lerp(1.0,1.15,ease(lt/4.6)),540,1000);frontDoor(t,shk);ctx.restore();
 kn.forEach(k=>{const d=lt-k;if(d>0){for(let i=0;i<14;i++){const p=d*1.4+rnd(i+k*10)*0.2;if(p>1)continue;circ(220+rnd(i+k*7)*640,100+p*1500,3+rnd(i)*5);ctx.fillStyle=`rgba(240,248,255,${1-p})`;ctx.fill();}if(d<0.8)wavesAt(540,900,d,'#F23B2E');}});
 warmTint(0.2);nightTint(0.15);}
// ---------- 11. Папа: «Тихо. Свечу потуши»
function K11(t,lt){ctx.save();CUcam(lt,2.3,2.5);bgFlat(t,{dim:0.55});drawPapa(540,1900,1100,{look:[6,0],brow:'angry',lid:0.2,mouthOpen:papa_o(t),arms:POSE.cross},t);ctx.restore();nightTint(0.22);
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(200,1500,20,900,[[0,'rgba(255,150,60,0.35)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();}
function K11b(t,lt){ctx.fillStyle='#08060A';ctx.fillRect(0,0,W,H);const out=lt>0.3;const fl=1+Math.sin(t*14)*0.1;rr(420,900,240,700,20);ctx.fillStyle=lin(420,0,660,0,[[0,'#C8BEA4'],[0.4,'#F8F2E2'],[1,'#A89E84']]);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#1A1410';ctx.stroke();for(let i=0;i<5;i++){P([[440+i*44,900],[452+i*44,960+rnd(i)*60],[464+i*44,900]]);ctx.fillStyle='#F2EAD4';ctx.fill();}
 S([[540,900],[540,850]],6,'#1A1410');
 if(!out){const b=lt/0.3;ctx.save();ctx.translate(540,840);ctx.rotate(b*0.9);ell(0,-50*fl,30*fl*(1-b*0.5),90*fl*(1-b*0.5));ctx.fillStyle='#FFB840';ctx.fill();ell(0,-30,14,40);ctx.fillStyle='#FFF4D0';ctx.fill();ctx.restore();ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(540,800,20,900,[[0,'rgba(255,170,70,0.55)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();}
 else{const d=lt-0.3;for(let i=0;i<12;i++){const p=(d*0.6+i*0.06);if(p>1)continue;circ(540+Math.sin(p*9+i)*40*p,850-p*600,10+p*40);ctx.fillStyle=`rgba(200,200,210,${0.35*(1-p)})`;ctx.fill();}circ(540,852,5);ctx.fillStyle=`rgba(255,120,40,${clamp(1-d*2,0,1)})`;ctx.fill();}
 if(lt<0.35){ell(760,800,120,60);ctx.fillStyle='rgba(230,235,245,0.2)';ctx.fill();}}
// ---------- 12–13. В темноте
function K12(t,lt){ctx.save();CUcam(lt,2.3,2.5);bgFlat(t,{dim:0.5});drawMama(540,1900,1100,{look:[-6,2],lid:0,brow:'sad',mouthOpen:mama_o(t)*0.7,sweat:true},t);ctx.restore();nightTint(0.5);
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(800,700,20,800,[[0,'rgba(120,150,220,0.3)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();}
function K13(t,lt){ctx.save();CUcam(lt,2.3,2.6);bgFlat(t,{dim:0.5});drawMisha(540,1900,1100,{look:[-10,0],lid:0,brow:'up',sweat:true,lean:-0.02*lt},t);const [hx,ey,s]=headXY(540,1900,1100);breath(hx-20*s,ey+70*s,t*1.6,s);ctx.restore();nightTint(0.5);
 ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rad(800,700,20,800,[[0,'rgba(120,150,220,0.3)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();}
// ---------- 14. Иду к двери (от первого лица)
function K14(t,lt){const p=ease(clamp(lt/2.8,0,1));const bob=Math.sin(lt*7)*14;ctx.save();ctx.translate(0,bob);ctx.translate(540,1000);ctx.scale(lerp(0.45,0.9,p),lerp(0.45,0.9,p));ctx.translate(-540,-1000);frontDoor(t,0);ctx.restore();
 ctx.fillStyle='#120E0C';P([[0,0],[lerp(300,80,p),0],[lerp(300,80,p),H],[0,H]]);ctx.fill();P([[W,0],[lerp(780,1000,p),0],[lerp(780,1000,p),H],[W,H]]);ctx.fill();
 nightTint(0.55);skinHand(lerp(380,430,p),lerp(1900,1350,p)+bob,0.2,1.0,'#2E7A84');}
// ---------- 15. Замок — глазок — силуэт
function K15(t,lt){if(lt<1.5){ctx.save();cam(2.6,780,1000);frontDoor(t,0);ctx.restore();nightTint(0.5);const k=ease(clamp(lt/1.1,0,1));skinHand(lerp(900,820,k),lerp(1600,1180,k),-0.5,1.0,'#2E7A84');if(lt>1.2)wavesAt(780,1050,lt-1.2,'#F2D23A');return;}
 const d=lt-1.5;ctx.fillStyle='#020203';ctx.fillRect(0,0,W,H);ctx.save();circ(540,960,420);ctx.clip();ctx.fillStyle=rad(540,960,40,440,[[0,'#C8D2DE'],[1,'#3A4250']]);ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(540,960);ctx.scale(1.15,1.15);ctx.translate(-540,-960);for(let k=0;k<6;k++){S([[200+k*60,600+k*40],[880-k*60,600+k*40]],4,'rgba(60,60,70,0.3)');}
 const sx=lerp(1100,560,ease(clamp((d-0.3)/0.7,0,1)));ctx.save();ctx.translate(sx,1300);ctx.scale(1.3,1.3);P([[-160,0],[-190,-620],[-120,-760],[120,-760],[190,-620],[160,0]]);ctx.fillStyle='#14161C';ctx.fill();circ(0,-860,120);ctx.fill();P([[-150,-880],[0,-1010],[150,-880],[120,-820],[-120,-820]]);ctx.fill();
 if(d>1.0){circ(-40,-860,10);circ(40,-860,10);ctx.fillStyle='rgba(200,230,255,0.9)';ctx.fill();}ctx.restore();ctx.restore();snowFG(t,80,0.7,500);ctx.restore();
 ctx.fillStyle=rad(540,960,300,440,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,0.85)']]);circ(540,960,421);ctx.fill();if(d>1.35){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);}}
function K_END(t,lt){ctx.fillStyle='#06080E';ctx.fillRect(0,0,W,H);snowFG(t,80,0.25,500);const k=easeOut(clamp(lt/0.5,0,1));ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ПРОДОЛЖЕНИЕ',540,860);ctx.fillText('СЛЕДУЕТ…',540,970);
 ctx.font='800 52px Montserrat, Inter, sans-serif';ctx.fillStyle='#F23B2E';ctx.fillText('ЧАСТЬ 2 — СКОРО',540,1110);ctx.font='700 40px Montserrat, Inter, sans-serif';ctx.fillStyle='#9AB8D8';ctx.fillText('40 ДНЕЙ СНЕГА · ЧАСТЬ 1',540,1220);ctx.restore();ctx.textBaseline='alphabetic';}
const SC=SC1.map(([a,n])=>[a,eval(n)]);const SUBY=SY1;
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;const lt=t-SC[i][0];const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>1){const p=1+0.05*(1-easeOut(clamp(lt/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}SC[i][1](t,lt);ctx.restore();ctx.shadowColor='transparent';sfxWords(t);
 if(i>1&&lt<0.07){ctx.fillStyle=`rgba(255,255,255,${0.3*(1-lt/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}SUB_Y=SUBY[i];drawSubs(t);};
