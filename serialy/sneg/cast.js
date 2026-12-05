// «День 40» — каст (стиль hero.js, как «Сын бандита»/«Шторм»)
vig=function(){};grain=function(){};
const MISHA={top:'#2E7A84',topT:'jacket',inner:'#E8B848',bot:'#3A3A48',shoe:'#5A3A2A',hair:'#7A5232',hairS:'messy',skin:'#F0CBAA',iris:'#4A9A5A',lid:0.25,brow:'calm',mouth:'flat',ears:true,freckles:true,wf:0.95};
const MAMA={top:'#8A2E3A',topT:'jacket',inner:'#D8CFC0',bot:'#4A3E3A',shoe:'#3A2A22',hair:'#3A2418',hairS:'pony',skin:'#EAC0A0',iris:'#6A4A2A',lashes:true,lid:0.35,brow:'sad',mouth:'flat',wf:0.9};
const PAPA0={top:'#3E4A30',topT:'jacket',inner:'#B83A2A',bot:'#2A2A30',shoe:'#2A2220',hair:'#2A2420',hairS:'short',mustache:true,skin:'#D8AA88',iris:'#3A4A5A',lid:0.4,brow:'angry',mouth:'flat',ears:true,wf:1.2};
// головные уборы и детали поверх hero(): шапка с помпоном, платок-шаль, щетина
function headXY(x,fy,Hh){const hy=fy-0.82*Hh;return [x,hy-0.18*Hh+108*(Hh/1100),Hh/1100];}
function beanie(x,fy,Hh,col,col2){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey-62*s);ctx.scale(s*0.5,s*0.46);
 P([[-150,60],[-140,-40],[-90,-110],[0,-130],[90,-110],[140,-40],[150,60]]);F(col,8);for(let k=-120;k<=120;k+=30)S([[k,-90+Math.abs(k)*0.2],[k*1.05,50]],4,'rgba(0,0,0,0.18)');
 rr(-162,30,324,70,30);F(col2,8);for(let k=-140;k<=140;k+=22)S([[k,40],[k,90]],4,'rgba(0,0,0,0.2)');circ(0,-150,46);F(col2,7);ctx.restore();}
function shawl(x,fy,Hh,col){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey+135*s);ctx.scale(s*0.5,s*0.5);
 P([[-150,-40],[150,-40],[300,40],[300,200],[180,200],[0,320],[-180,200],[-300,200],[-300,40]]);F(col,8);for(let k=-240;k<=240;k+=40)S([[k,-30],[k*0.6,240-Math.abs(k)*0.3]],3,'rgba(0,0,0,0.15)');for(let k=-220;k<=220;k+=26)S([[k*0.95,170+(220-Math.abs(k))*0.55],[k*0.95,205+(220-Math.abs(k))*0.55]],5,col);ctx.restore();}
function stubble(x,fy,Hh){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey);ctx.scale(s,s);for(let i=0;i<90;i++){const a=0.15+rnd(i+3)*(Math.PI-0.3),r=38+rnd(i+7)*22;circ(Math.cos(a)*r*1.1,22+Math.sin(a)*r,2.6);ctx.fillStyle='rgba(40,30,26,0.45)';ctx.fill();}ctx.restore();}
function scarf(x,fy,Hh,col){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey+108*s);ctx.scale(s*0.5,s*0.5);rr(-170,-30,340,80,36);F(col,8);rr(60,20,80,260,20);F(col,7);for(let k=0;k<4;k++)S([[60,60+k*55],[140,60+k*55]],8,'#F2EEE6');ctx.restore();}
// фон: квартира, окно со снежной стеной, иней
function snowBG(t,dim){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2A3448');g.addColorStop(1,'#141A26');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let y=0;y<1500;y+=60)for(let x=(y/60%2)*30;x<W;x+=60){ctx.fillStyle='rgba(120,140,170,0.07)';P([[x,y],[x+12,y+12],[x,y+24],[x-12,y+12]]);ctx.fill();}
 rr(250,180,580,760,10);F('#E8E2D6',10);ctx.save();rr(275,205,530,710,6);ctx.clip();ctx.fillStyle='#E4ECF4';ctx.fillRect(275,205,530,710);
 for(let i=0;i<260;i++){const x=((rnd(i)*700+t*900*(0.8+rnd(i+1)*0.5))%760)+160,y=275+((rnd(i+2)*700+t*60)%700);S([[x,y],[x-40,y+6]],3+rnd(i)*4,'rgba(255,255,255,0.95)');}
 ctx.fillStyle='rgba(180,200,225,0.35)';ctx.fillRect(275,205,530,710);for(let i=0;i<40;i++){circ(275+rnd(i+90)*530,880+rnd(i+91)*40,30+rnd(i)*30);ctx.fillStyle='#FFFFFF';ctx.fill();}ctx.restore();
 S([[540,205],[540,915]],12,'#E8E2D6');S([[275,520],[805,520]],12,'#E8E2D6');for(let i=0;i<30;i++){const a=rnd(i+200)*Math.PI*2;S([[275+(i%2)*530,205+rnd(i+201)*710],[275+(i%2)*530+(i%2?-1:1)*(20+rnd(i)*40),205+rnd(i+201)*710+Math.sin(a)*20]],3,'rgba(255,255,255,0.7)');}
 // термометр за окном
 rr(830,380,46,260,23);F('#F2F0EC',5);circ(853,650,34);F('#C83A2A',5);rr(843,560,20,80,8);ctx.fillStyle='#C83A2A';ctx.fill();ctx.font='900 34px Montserrat';ctx.textAlign='left';ctx.fillStyle='#fff';ctx.fillText('–47°',890,520);
 rr(0,940,W,980,0);ctx.fillStyle='#3A2E2A';ctx.fill();for(let k=0;k<14;k++)S([[0,960+k*70],[W,960+k*70]],3,'rgba(0,0,0,0.3)');
 // свеча
 rr(120,820,50,120,6);F('#F2EAD4',5);const fl=1+Math.sin(t*14)*0.1;ell(145,800,12*fl,26*fl);ctx.fillStyle='#FFC850';ctx.fill();const gg=ctx.createRadialGradient(145,800,5,145,800,420);gg.addColorStop(0,'rgba(255,190,90,0.35)');gg.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=gg;ctx.fillRect(0,400,700,900);
 ctx.fillStyle=`rgba(6,8,16,${dim||0})`;ctx.fillRect(0,0,W,H);}
function stranger(x,fy,Hh,t){ctx.save();ctx.translate(x,fy);const s=Hh/1100;ctx.scale(s,s);ell(0,0,170,26);ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fill();
 P([[-160,0],[-190,-620],[-120,-760],[120,-760],[190,-620],[160,0]]);F('#2A2C34',9);circ(0,-860,120);F('#2A2C34',9);P([[-150,-880],[0,-1010],[150,-880],[120,-820],[-120,-820]]);F('#3A3C44',8);
 for(let i=0;i<40;i++){circ(-170+rnd(i+300)*340,-1000+rnd(i+301)*1000,6+rnd(i)*10);ctx.fillStyle='rgba(240,246,255,0.9)';ctx.fill();}
 circ(-40,-860,10);circ(40,-860,10);ctx.fillStyle=`rgba(200,230,255,${0.6+0.4*Math.sin(t*3)})`;ctx.fill();ctx.restore();}
function lineup(t){snowBG(t,0.25);
 const L=[[200,1720,940,()=>hero(200,1720,940,P_(MAMA,{look:[4,0]}),t),()=>{shawl(200,1720,940,'#9A9AA8');}],[540,1760,1000,()=>hero(540,1760,1000,P_(MISHA,{look:[0,0]}),t),()=>{scarf(540,1760,1000,'#C8302A');beanie(540,1760,1000,'#2E5A8A','#E8E2D6');}],[880,1740,1100,()=>hero(880,1740,1100,P_(PAPA0,{look:[-4,0]}),t),()=>{stubble(880,1740,1100);}]];
 L.forEach(([x,y,h,f,g])=>{f();g();});
 [[200,'МАМА','режет последние консервы'],[540,'ТЫ · МИША, 13','у окна, считает дни'],[880,'ПАПА','молчит, считает патроны']].forEach(([x,n,d])=>{ctx.fillStyle='rgba(20,16,18,0.88)';rr(x-160,1780,320,104,14);ctx.fill();ctx.font='900 36px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,x,1824);ctx.font='700 22px Montserrat';ctx.fillStyle='#9AD4FF';ctx.fillText(d,x,1862);});
 ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.lineWidth=12;ctx.strokeStyle='#0A0A0E';ctx.strokeText('ДЕНЬ 40',540,110);ctx.fillStyle='#fff';ctx.fillText('ДЕНЬ 40',540,110);ctx.font='800 30px Montserrat';ctx.fillStyle='#9AD4FF';ctx.fillText('СНЕГ ВСЁ ЕЩЁ ИДЁТ',540,155);}
function lineup2(t){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0E1422');g.addColorStop(1,'#05070C');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 rr(240,300,600,1460,8);F('#5A3A2A',10);rr(300,360,480,1340,6);F('#6A4632',6);for(let k=0;k<8;k++)S([[300,420+k*160],[780,420+k*160]],3,'rgba(0,0,0,0.25)');circ(720,1060,20);F('#C8A040',5);circ(540,620,30);F('#1A1A20',6);
 for(let i=0;i<200;i++){const x=(rnd(i)*1200+t*500)%1200-60,y=(rnd(i+5)*2000+t*300)%2000;circ(x,y,2+rnd(i)*4);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}
 stranger(540,1780,1050,t);ctx.font='900 46px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('ТОТ, КТО СТУЧИТ',540,200);ctx.font='700 28px Montserrat';ctx.fillStyle='#9AD4FF';ctx.fillText('лицо покажем позже — три удара в дверь',540,250);}
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);if(t<3)lineup(t);else lineup2(t);}
// ===== варианты папы =====
const PAPA_A={top:'#8A5A32',topT:'jacket',inner:'#E8DCC4',bot:'#2E3440',shoe:'#3A2A20',hair:'#B8582A',hairS:'short',skin:'#E4B492',iris:'#4A6A8A',lid:0.3,brow:'angry',mouth:'flat',ears:true,wf:1.38};
const PAPA_B={top:'#2A3448',topT:'jacket',inner:'#7A7A82',bot:'#24262C',shoe:'#1E1E22',hair:'#9A9A9E',hairS:'bald',glasses:true,skin:'#D8A27E',iris:'#5A4A3A',lid:0.25,brow:'calm',mouth:'flat',ears:true,wf:1.15};
const PAPA_V={top:'#5A2A2A',topT:'jacket',inner:'#3A3A3A',bot:'#3A3226',shoe:'#2A2018',hair:'#1A1614',hairS:'pony',skin:'#C89270',iris:'#2A2020',lid:0.45,brow:'angry',mouth:'flat',ears:true,wf:1.25};
function beard(x,fy,Hh,col,len){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey);ctx.scale(s,s);const L=len||1;
 P([[-72,10],[-66,70],[-40,110+30*L],[0,128+44*L],[40,110+30*L],[66,70],[72,10],[44,52],[22,46],[0,52],[-22,46],[-44,52]]);F(col,6);
 for(let i=0;i<14;i++){const xx=-55+i*8.5;S([[xx,70],[xx*0.8,100+30*L]],3,'rgba(0,0,0,0.18)');}
 P([[-46,46],[-20,34],[0,40],[20,34],[46,46],[30,56],[0,50],[-30,56]]);F(col,5);ell(0,66,14,6);ctx.fillStyle='#3A1A16';ctx.fill();ctx.restore();}
function ushanka(x,fy,Hh,col,fur){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey);ctx.scale(s,s);
 rr(-96,-40,40,120,18);F(fur,6);rr(56,-40,40,120,18);F(fur,6);
 P([[-84,-40],[-80,-120],[-40,-150],[40,-150],[80,-120],[84,-40]]);F(col,7);S([[0,-150],[0,-60]],3,'rgba(0,0,0,0.25)');
 rr(-100,-82,200,48,22);F(fur,7);for(let k=-90;k<=90;k+=14)S([[k,-78],[k+4,-40]],3,'rgba(0,0,0,0.15)');ctx.restore();}
function shapka(x,fy,Hh,col){const [hx,ey,s]=headXY(x,fy,Hh);ctx.save();ctx.translate(hx,ey);ctx.scale(s,s);P([[-82,-50],[-76,-120],[-30,-150],[40,-148],[80,-110],[84,-50]]);F(col,7);rr(-88,-74,176,36,16);F('#4A4A54',6);for(let k=-70;k<=70;k+=16)S([[k,-70],[k,-42]],3,'rgba(0,0,0,0.2)');ctx.restore();}
function quilt(x,fy,Hh){const s=Hh/1100;ctx.save();ctx.globalAlpha=0.35;for(let k=0;k<6;k++)S([[x-150*s,fy-0.66*Hh+k*55*s],[x+150*s,fy-0.72*Hh+k*60*s]],3,'#0A0E18');ctx.restore();}
function papaVariants(t){snowBG(t,0.3);
 hero(200,1740,1080,P_(PAPA_A,{look:[4,0]}),t);beard(200,1740,1080,'#B8582A',1.3);ushanka(200,1740,1080,'#6A4A30','#D8C8A8');
 hero(540,1740,1040,P_(PAPA_B,{look:[0,0]}),t);quilt(540,1740,1040);beard(540,1740,1040,'#C8C8CC',0.4);
 hero(880,1740,1100,P_(PAPA_V,{look:[-4,0]}),t);beard(880,1740,1100,'#1A1614',0.9);shapka(880,1740,1100,'#3A3A42');
 [[200,'А','ушанка · рыжая борода'],[540,'Б','лысый · очки · ватник'],[880,'В','чёрная борода · хвост']].forEach(([x,n,d])=>{ctx.fillStyle='rgba(20,16,18,0.88)';rr(x-165,1780,330,104,14);ctx.fill();ctx.font='900 44px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,x,1830);ctx.font='700 21px Montserrat';ctx.fillStyle='#9AD4FF';ctx.fillText(d,x,1864);});
 ctx.font='900 60px Montserrat';ctx.textAlign='center';ctx.lineWidth=12;ctx.strokeStyle='#0A0A0E';ctx.strokeText('ПАПА — ВАРИАНТЫ',540,110);ctx.fillStyle='#fff';ctx.fillText('ПАПА — ВАРИАНТЫ',540,110);}
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);papaVariants(t);};
