// ===== «Мама не мама»: дополнения к rough.js (причёски, родинка, серьги, щетина, кот) + каст
const _hairM=hair;hair=function(o){const c=o.hair;
 if(o.hairS==='braids'){[-1,1].forEach(s=>{for(let i=0;i<5;i++){ell(s*(100+i*5),-10+i*34,24,22,s*0.3);_F(c,8);}
   rr(s*124-16,158,32,18,6);_F(o.tie||'#D8302A',6);P([[s*118,176],[s*132,214],[s*108,214]]);_F(c,6);});
  P([[-96,-24],[-100,-92],[-60,-142],[60,-142],[100,-92],[96,-24],[70,-60],[10,-78],[-4,-60],[-70,-58]]);_F(c,10);_S([[4,-140],[-4,-64]],5,shade(c,0.75));
  [[-50,-110],[50,-110]].forEach(([x,y])=>_S([[x-20,y+6],[x,y-10],[x+20,y+6]],4,'rgba(255,255,255,0.22)'));}
 else if(o.hairS==='wave'){[-1,1].forEach(s=>{P([[s*70,-90],[s*118,-40],[s*114,50],[s*136,140],[s*112,214],[s*76,200],[s*96,130],[s*84,40],[s*80,-20]]);_F(c,9);_S([[s*104,0],[s*112,120]],5,shade(c,0.75));});
  P([[-98,-20],[-104,-96],[-60,-146],[50,-148],[100,-100],[98,-30],[60,-62],[-30,-74],[-70,-40]]);_F(c,10);
  _S([[-40,-140],[-70,-70]],5,shade(c,0.75));_S([[20,-142],[70,-80]],5,'rgba(255,255,255,0.25)');}
 else if(o.hairS==='short'){P([[-90,-30],[-96,-96],[-56,-138],[60,-138],[96,-96],[90,-30],[80,-70],[-20,-84],[-80,-64]]);_F(c,10);_S([[-26,-136],[-20,-86]],5,shade(c,0.7));}
 else _hairM(o);};
const _headM=head;head=function(o,t,sk){const m=o.mole;if(o.moleX!==undefined)o.mole=false;_headM(o,t,sk);o.mole=m;const tn=o.turn||0;
 if(o.moleX!==undefined){circ(o.moleX+tn*12,66,6);ctx.fillStyle='#3A2418';ctx.fill();}
 if(o.stubble){for(let i=0;i<40;i++){const a=0.3+i/40*2.5,r=96+(i%3)*6;circ(Math.cos(a)*r*0.78+tn*14,40+Math.sin(a)*r*0.82,2.4);ctx.fillStyle='rgba(40,30,30,0.55)';ctx.fill();}}
 if(o.earring)[-1,1].forEach(s=>{circ(s*100,52,9);_F('#E8B830',5);});
 if(o.lips){P([[-22+tn*16,84],[22+tn*16,84],[10+tn*16,98],[-10+tn*16,98]]);_F(o.lips,6);}};
const _extrasM=extras;extras=function(x,y,h,o,t){_extrasM(x,y,h,o,t);const k=h/1000;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.translate(0,Math.sin(t*2.4+(o.ph||0))*3);CHK=1;
 if(o.cardi){[-1,1].forEach(s=>{P([[s*150,-760],[s*140,-812,s*90,-818],[s*44,-818],[s*30,-600],[s*44,-470],[s*118,-470]]);_F(o.cardi,9);
   ctx.save();P([[s*150,-760],[s*90,-818],[s*44,-818],[s*30,-600],[s*44,-470],[s*118,-470]]);ctx.clip();for(let yy=-820;yy<-460;yy+=26)for(let xx=-160;xx<160;xx+=22)_S([[xx,yy],[xx+11,yy+10],[xx+22,yy]],2.5,'rgba(0,0,0,0.14)');ctx.restore();});
  const bs=o.btnSide||1;[[-760],[-680],[-600],[-520]].forEach(([by])=>{circ(bs*40,by,10);_F('#5A3A28',4);});}
 if(o.backpack){[-1,1].forEach(s=>{_S([[s*90,-812],[s*96,-520]],20,OLR);_S([[s*90,-812],[s*96,-520]],10,o.backpack);});}
 if(o.suitcase){const sx=230,sy=-60;_S([[sx,-440],[sx,sy-300]],12,OLR);rr(sx-40,-470,80,30,10);_F('#3A3A40',6);rr(sx-110,sy-320,220,300,20);_F(o.suitcase,9);[[-60],[0],[60]].forEach(([dx])=>_S([[sx+dx,sy-300],[sx+dx,sy-40]],6,'rgba(0,0,0,0.25)'));
   rr(sx-70,sy-260,60,40,4);_F('#F2EAD6',4);[-80,80].forEach(dx=>{circ(sx+dx,sy-10,16);_F('#2A2420',6);});}
 if(o.phone){rr(-230,-470,70,120,10);_F('#202024',6);rr(-222,-460,54,96,6);ctx.fillStyle='#7AC8F0';ctx.fill();}
 CHK=0;ctx.restore();};
// --- кот: сидит; o.hiss — выгнутая спина, уши прижаты, пасть открыта
function cat(x,y,s,t,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(s,s);const C=o.col||'#E8862A',D=shade(C,0.75),hs=o.hiss?1:0;CHK=1;
 ell(0,4,130,22);ctx.fillStyle='rgba(30,15,5,0.22)';ctx.fill();
 const tw=Math.sin(t*3)*20;_S([[90,-20],[170,-40],[180+tw,-140+tw*0.5]],34,OLR);_S([[90,-20],[170,-40],[180+tw,-140+tw*0.5]],20,C);
 P([[-90,0],[-100,-120],[-60,-200-hs*50],[40,-210-hs*60],[100,-130],[100,0]]);_F(C,10);
 for(let i=0;i<4;i++)_S([[-40+i*34,-200-hs*50],[-30+i*34,-150]],10,D);
 [-50,40].forEach(px=>{ell(px,-10,32,20);_F('#F4E8D8',8);});
 ctx.save();ctx.translate(-30,-250-hs*50);ctx.rotate(hs*0.2);
 [-1,1].forEach(sd=>{const ea=hs?0.9:0;ctx.save();ctx.translate(sd*50,-50);ctx.rotate(sd*ea);P([[-26,10],[0,-56],[26,10]]);_F(C,9);P([[-12,4],[0,-30],[12,4]]);ctx.fillStyle='#F2A0A0';ctx.fill();ctx.restore();});
 P([[-90,-40],[-80,-80],[0,-96],[80,-80],[90,-40],[70,40],[0,62],[-70,40]]);_F(C,10);
 _S([[-20,-90],[-14,-60]],8,D);_S([[20,-90],[14,-60]],8,D);
 [-1,1].forEach(sd=>{const ex=sd*36;ell(ex,-12,22,hs?14:20);ctx.fillStyle=o.eye||'#9AD040';ctx.fill();ell(ex,-12,hs?3:6,hs?13:17);ctx.fillStyle='#120E0E';ctx.fill();ell(ex,-12,22,hs?14:20);ctx.lineWidth=7;ctx.strokeStyle=OLR;ctx.stroke();});
 P([[-10,12],[10,12],[0,22]]);ctx.fillStyle='#E07A8A';ctx.fill();
 if(hs){P([[-24,30],[24,30],[14,52],[-14,52]]);_F('#7A2A2A',6);[[-14,30],[14,30]].forEach(([fx,fy])=>{P([[fx-5,fy],[fx+5,fy],[fx,fy+12]]);ctx.fillStyle='#fff';ctx.fill();});}
 else _S([[-16,30],[0,36],[16,30]],6,OLR);
 [-1,1].forEach(sd=>[0,14].forEach(dy=>_S([[sd*44,20+dy],[sd*110,10+dy*1.6]],3.5,OLR)));
 ctx.restore();CHK=0;ctx.restore();}
// ---- каст
const SONYA={ph:0.4,skin:'#F2D2B4',hair:'#6A3A22',hairS:'braids',tie:'#D8302A',iris:'#4A8A50',top:'#D84A3A',topPat:'stripes',topPatC:'rgba(255,240,220,0.55)',straps:'#3A5A9A',skirt:'#3A5A9A',bot:'#F2EAD6',shoe:'#F2EEE6',freckles:true,backpack:'#E8B020'};
const MAMA={ph:1.2,skin:'#F0CCAC',hair:'#A8442A',hairS:'wave',iris:'#7A4A28',top:'#2E7A80',inner:'#2E7A80',cardi:'#E0A830',btnSide:1,skirt:'#2E7A80',skirtPat:'flowers',skirtPatC:'rgba(255,230,210,0.45)',bot:'#E8C8A8',shoe:'#7A2A30',moleX:52,earring:true,lips:'#C84848',suitcase:'#C8302A',mouth:'line'};
const FAKE=Object.assign({},MAMA,{ph:2.1,iris:'#9AA4AC',moleX:-52,btnSide:-1,mouth:'grin',noBlink:true,suitcase:false,phone:true});
const PAPA={ph:2.8,skin:'#E8BC98',hair:'#3A2E28',hairS:'short',iris:'#5A4A3A',top:'#4A6A9A',topPat:'stripes',topPatC:'rgba(255,255,255,0.18)',inner:'#E8E0D0',bot:'#6A4A36',shoe:'#3A2A22',glasses:true,stubble:true,mouth:'frown',sweat:true};
