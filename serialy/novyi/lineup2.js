// character sheet нового каста: подъезд, 4 кружка с лицами + 4 героя в полный рост
function bgPodezd(){
 ctx.fillStyle='#E9E0C6';ctx.fillRect(0,0,W,1180);ctx.fillStyle='#3C6E58';ctx.fillRect(0,1180,W,560);_S([[0,1180],[W,1180]],10,OLR);
 for(let i=0;i<14;i++){ell(rnd(i+40)*W,1260+rnd(i+41)*420,10+rnd(i)*14,6+rnd(i+1)*8);ctx.fillStyle='rgba(233,224,198,0.5)';ctx.fill();}
 _S([[620,640],[640,720],[630,790]],4,'rgba(60,40,20,0.5)');_S([[120,980],[150,1040]],4,'rgba(60,40,20,0.5)');
 // почтовые ящики
 rr(40,700,300,240,6);_F('#4A6A9A',9);for(let r=0;r<3;r++)for(let c=0;c<4;c++){rr(56+c*70,716+r*72,60,60,4);_F('#5A7AAA',6);_S([[66+c*70,736+r*72],[106+c*70,736+r*72]],5,OLR);ctx.font='800 18px Montserrat';ctx.fillStyle='#F2EEE6';ctx.textAlign='center';ctx.fillText(String(r*4+c+31),86+c*70,766+r*72);}
 // лифт
 rr(400,560,300,620,6);_F('#8A8E94',10);_S([[550,570],[550,1170]],8,OLR);rr(720,800,50,80,8);_F('#D8D2C2',7);circ(745,830,12);_F('#E8B040',5);circ(745,858,8);_F('#C8302A',4);ctx.font='900 34px Montserrat';ctx.fillStyle=OLR;ctx.fillText('ЛИФТ',550,540);
 // доска объявлений
 rr(820,300,220,260,6);_F('#B88A50',9);[[840,320,'#F4EEDC'],[930,330,'#F2E08A'],[850,440,'#F4EEDC'],[950,450,'#E8C8C8']].forEach(([x,y,c])=>{rr(x,y,80,96,3);_F(c,6);for(let k=0;k<4;k++)_S([[x+10,y+20+k*18],[x+66,y+20+k*18]],3,'rgba(40,30,20,0.5)');});
 // окно на площадке, батарея, цветок
 rr(60,200,280,380,6);_F('#EDE8DC',10);ctx.fillStyle='#9AB8CC';ctx.fillRect(80,220,240,340);_S([[200,220],[200,560]],10,OLR);_S([[80,390],[320,390]],10,OLR);
 rr(820,980,200,140,10);_F('#E2DCCC',9);for(let k=0;k<6;k++)_S([[840+k*32,990],[840+k*32,1110]],5,OLR);
 rr(910,1500,100,110,8);_F('#C8302A',9);for(let k=0;k<6;k++){ell(960+Math.cos(k*1.1)*40,1460+Math.sin(k*1.8)*30,26,12,k);_F('#3E7A4A',6);}
 // пол: плитка
 for(let r=0;r<5;r++)for(let c=0;c<14;c++){ctx.fillStyle=(r+c)%2?'#C8B89A':'#8A6A50';ctx.fillRect(c*80,1740+r*40,80,40);}_S([[0,1740],[W,1740]],10,OLR);}
render=function(t){ctx.setTransform(1,0,0,1,0,0);bgPodezd();
 ctx.fillStyle='rgba(20,16,18,0.88)';rr(30,24,1020,96,16);ctx.fill();ctx.font='900 56px Montserrat';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('НОВЫЙ СЕРИАЛ · ГЕРОИ',540,92);
 const cast=[[TIMUR,'ТИМУР',{look:[6,0],mouth:'o'}],[ZINA,'БАБА ЗИНА',{look:[2,2]}],[GOSHA,'ДЯДЯ ГОША',{look:[-4,0]}],[ZHILEC,'ЖИЛЕЦ С 9-ГО',{look:[0,0]}]];
 cast.forEach(([c,n,o],i)=>{const x=140+i*267,y=270;ctx.save();ctx.beginPath();circ(x,y,120);ctx.fillStyle='#F4ECD8';ctx.fill();ctx.lineWidth=12;ctx.strokeStyle=OLR;ctx.stroke();ctx.clip();person(x,y+1150*0.93,1150,P_(c,o),t);ctx.restore();
  ctx.fillStyle='rgba(20,16,18,0.88)';rr(x-120,400,240,52,10);ctx.fill();ctx.font='900 26px Montserrat';ctx.fillStyle='#F2C040';ctx.fillText(n,x,436);});
 [[TIMUR,135,760,{look:[6,0],mouth:"o"}],[ZINA,400,680,{look:[2,2]}],[GOSHA,665,780,{look:[-4,0]}],[ZHILEC,930,830,{look:[0,0]}]].forEach(([c,x,h,o])=>person(x,1790,h,P_(c,o),t));};
