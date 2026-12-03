// лайнап героев «Новенького» в стиле webtoon: в полный рост + головы крупно
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#FBF3DE';ctx.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=46)for(let x=((y/46|0)%2?23:0);x<W;x+=46){circ(x,y,3);ctx.fillStyle='rgba(200,150,90,0.12)';ctx.fill();}
 ctx.font='900 72px Montserrat';ctx.textAlign='center';ctx.fillStyle='#1C181A';ctx.fillText('НОВЕНЬКИЙ · WEBTOON',540,110);
 // головы крупно
 [[HERO,190,{look:[6,0],mouth:'line'}],[NEWK,540,{look:[0,2],lid:0.35,mouth:'smirk',dark:true}],[TEACH,890,{look:[-6,0]}]].forEach(([c,x,o])=>{
  ctx.save();ctx.beginPath();circ(x,420,170);ctx.fillStyle='#F2E2C0';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#1C181A';ctx.stroke();ctx.clip();person(x,420+1500*0.93,1500,P_(c,o),t);ctx.restore();});
 // в полный рост
 person(210,1800,1020,P_(HERO,{look:[6,0],arms:{l:[[-200,-600],[-150,-420]],r:[[230,-700],[120,-560]]}}),t);
 person(540,1800,1080,P_(NEWK,{look:[0,3],lid:0.35,mouth:'smirk'}),t);
 person(870,1800,960,P_(TEACH,{look:[-6,0]}),t);
 ctx.font='900 34px Montserrat';ctx.fillStyle='#1C181A';[['ТЫ',210],['НОВЕНЬКИЙ',540],['УЧИТЕЛЬНИЦА',870]].forEach(([n,x])=>ctx.fillText(n,x,1870));};
