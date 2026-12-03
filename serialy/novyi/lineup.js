// лайнап нового каста: стена-ростомер, головы крупно + в полный рост
render=function(t){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#E8DFC8';ctx.fillRect(0,0,W,H);
 for(let y=620;y<1760;y+=60){_S([[0,y],[W,y]],y%300===20?4:2,'rgba(60,40,20,0.35)');}
 ctx.font='900 30px Montserrat';ctx.fillStyle='rgba(60,40,20,0.55)';ctx.textAlign='left';[[740,'170'],[1040,'150'],[1340,'130'],[1640,'110']].forEach(([y,s])=>ctx.fillText(s,14,y-8));
 ctx.fillStyle='#B8483A';ctx.fillRect(0,1760,W,160);for(let x=0;x<W;x+=80){ctx.fillStyle=(x/80)%2?'#E8DCC0':'#B8483A';ctx.fillRect(x,1760,80,80);ctx.fillStyle=(x/80)%2?'#B8483A':'#E8DCC0';ctx.fillRect(x,1840,80,80);}
 ctx.font='900 66px Montserrat';ctx.textAlign='center';ctx.fillStyle=OLR;ctx.fillText('НОВЫЙ СЕРИАЛ · ГЕРОИ',540,100);
 const cast=[[TIMUR,190,'ТИМУР','13 лет',{look:[6,0],mouth:'o'}],[ZINA,540,'БАБА ЗИНА','соседка',{look:[0,2]}],[GOSHA,890,'ДЯДЯ ГОША','дворник',{look:[-6,0]}]];
 cast.forEach(([c,x,n,d,o])=>{ctx.save();ctx.beginPath();circ(x,330,160);ctx.fillStyle='#F4ECD8';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle=OLR;ctx.stroke();ctx.clip();person(x,330+1450*0.93,1450,P_(c,o),t);ctx.restore();});
 person(200,1760,1000,P_(TIMUR,{look:[6,0],mouth:'o'}),t);person(540,1760,880,P_(ZINA,{look:[0,2]}),t);person(870,1760,1060,P_(GOSHA,{look:[-6,0]}),t);
 cast.forEach(([c,x,n,d])=>{ctx.fillStyle='rgba(20,16,18,0.85)';rr(x-150,1782,300,110,14);ctx.fill();ctx.font='900 38px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,x,1828);ctx.font='700 28px Montserrat';ctx.fillStyle='#F2C040';ctx.fillText(d,x,1870);});};
