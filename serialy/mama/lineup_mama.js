render=function(t){ctx.setTransform(1,0,0,1,0,0);
 // фон: кухня-прихожая, обои в цветочек
 ctx.fillStyle='#EADFC6';ctx.fillRect(0,0,W,H);for(let y=0;y<1760;y+=70)for(let x=0;x<W;x+=70){const fx=x+((y/70|0)%2?35:0);ctx.fillStyle='rgba(180,90,70,0.16)';for(let k=0;k<5;k++){const a=k/5*Math.PI*2;circ(fx+Math.cos(a)*8,y+Math.sin(a)*8,6);ctx.fill();}}
 for(let y=620;y<1760;y+=60)_S([[0,y],[W,y]],2,'rgba(90,58,40,0.18)');
 for(let x=0;x<W;x+=80){ctx.fillStyle=(x/80)%2?'#E8DCC0':'#2E6A6A';ctx.fillRect(x,1760,80,80);ctx.fillStyle=(x/80)%2?'#2E6A6A':'#E8DCC0';ctx.fillRect(x,1840,80,80);}
 ctx.font='900 64px Montserrat';ctx.textAlign='center';ctx.fillStyle=OLR;ctx.fillText('«МАМА НЕ МАМА» · ГЕРОИ',540,92);
 const heads=[[SONYA,140,{look:[6,0],mouth:'o',brow:1}],[MAMA,400,{look:[4,2]}],[FAKE,680,{look:[-2,0]}],[PAPA,940,{look:[-6,0]}]];
 heads.forEach(([c,x,o],i)=>{ctx.save();ctx.beginPath();circ(x,300,122);ctx.fillStyle=i===2?'#3A2228':'#F4ECD8';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle=i===2?'#D8302A':OLR;ctx.stroke();ctx.clip();person(x,300+1150*0.93,1150,P_(c,o),t);ctx.restore();});
 ctx.font='900 34px Montserrat';ctx.fillStyle='#D8302A';ctx.fillText('?',760,200);
 // в полный рост
 person(135,1760,690,P_(SONYA,{look:[6,0],mouth:'o',brow:1}),t);
 person(375,1760,800,P_(MAMA,{look:[4,2],suitcase:false}),t);
 person(705,1760,800,P_(FAKE,{look:[-2,0]}),t);
 person(950,1760,860,P_(PAPA,{look:[-6,0]}),t);
 cat(540,1774,0.72,t,{hiss:true});
 const lab=[[135,'СОНЯ','12 лет'],[375,'МАМА','настоящая'],[705,'«МАМА»','вернулась'],[950,'ПАПА','верит ей']];
 lab.forEach(([x,n,d],i)=>{ctx.fillStyle=i===2?'rgba(140,20,20,0.92)':'rgba(20,16,18,0.85)';rr(x-128,1788,256,104,14);ctx.fill();ctx.font='900 38px Montserrat';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(n,x,1832);ctx.font='700 27px Montserrat';ctx.fillStyle='#F2C040';ctx.fillText(d,x,1872);});
 ctx.fillStyle='rgba(20,16,18,0.85)';rr(410,1290,260,96,12);ctx.fill();ctx.font='900 32px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ПРЯНИК',540,1340);ctx.font='700 24px Montserrat';ctx.fillStyle='#F2C040';ctx.fillText('кот, шипит на неё',540,1374);
 // реплика двойника
 ctx.save();rr(470,640,520,170,40);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=9;ctx.strokeStyle=OLR;ctx.stroke();P([[700,806],[730,890],[760,806]]);ctx.fillStyle='#fff';ctx.fill();_S([[700,808],[730,890],[760,808]],9,OLR);ctx.fillStyle='#fff';ctx.fillRect(704,796,52,16);
 ctx.font='900 46px Montserrat';ctx.fillStyle=OLR;ctx.textAlign='center';ctx.fillText('Я ДОМА,',730,712);ctx.fillStyle='#D8302A';ctx.fillText('СОЛНЫШКО',730,770);ctx.restore();
 // подсказки отличий
 ctx.font='800 26px Montserrat';ctx.fillStyle='#8A1A1A';ctx.textAlign='center';
 [[540,455,'родинка не с той стороны'],[540,490,'глаза серые · не моргает · пуговицы слева']].forEach(([x,y,s])=>ctx.fillText(s,x,y));};
