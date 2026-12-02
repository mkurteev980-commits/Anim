const TIM={top:'#5A5E6A',topT:'jacket',inner:'#C83A3A',bot:'#2A3E62',shoe:'#F2F0EA',sneaker:true,hair:'#1A1416',hairS:'messy',skin:'#EEC6A4',iris:'#4A3A2A',lid:0.25,brow:'calm',mouth:'flat',ears:true,glasses:true,wf:0.95};
const SONYA={top:'#F28AB4',topT:'tshirt',inner:'#F4F2EE',bot:'#E85A8A',botT:'skirt',tights:'#F4F2EE',shoe:'#E85A8A',hair:'#8A5A3A',hairS:'pony',skin:'#F6D2B6',iris:'#4A7AB0',lid:0.1,brow:'up',mouth:'grin',lashes:true,blush:true,freckles:true,wf:0.9};
const VERA={top:'#D8C4A8',topT:'cardigan',inner:'#F4F2EE',bot:'#5A4A6A',botT:'longskirt',tights:'#E8C8B0',shoe:'#3A2A2A',hair:'#E8C87A',hairS:'pony',skin:'#F4D0B4',iris:'#5A9AC8',lid:0.3,brow:'calm',mouth:'smile',lashes:true,lips:'#C85A6A',earrings:true,wf:0.95};
const MOMN={top:'#7A5AA8',topT:'blazer',inner:'#F4F2EE',bot:'#2A2A34',botT:'skirt',tights:'#3A3036',shoe:'#1E1A18',hair:'#5A3A2A',hairS:'bun',skin:'#F0C9A8',iris:'#4A3A2A',lid:0.3,brow:'calm',mouth:'smile',lashes:true,lips:'#B0303A',earrings:true,wf:1.0};
const DADN={top:'#2A3446',topT:'blazer',inner:'#E8E4DA',tie:'#8A2A2A',bot:'#2A3446',shoe:'#141414',hair:'#4A3A2A',hairS:'short',skin:'#EBC09C',iris:'#3A4A5A',lid:0.35,brow:'calm',mouth:'smile',ears:true,mustache:true,wf:1.1};
function room(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#E8D8C0');g.addColorStop(1,'#D8C4A6');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=60){S([[x,0],[x,1360]],2,'rgba(150,110,80,0.12)');}
 ctx.fillStyle='#8A6A4A';ctx.fillRect(0,1360,W,H-1360);for(let y=1380;y<H;y+=70)S([[0,y],[W,y]],3,'rgba(0,0,0,0.15)');
 // окно ночное, шторы
 rr(380,180,320,380,8);F('#F4F2EE',6);ctx.fillStyle='#141A30';ctx.fillRect(394,194,292,352);circ(620,260,26);ctx.fillStyle='#E8E2C8';ctx.fill();S([[540,194],[540,546]],6,'#F4F2EE');S([[394,370],[686,370]],6,'#F4F2EE');
 P([[350,160],[420,160],[400,600],[330,600]]);F('#C85A5A',4);P([[660,160],[730,160],[750,600],[680,600]]);F('#C85A5A',4);rr(330,150,420,20,6);F('#6A4A2A',3);
 // полка, рамки, часы, лампа, ковёр, растение
 rr(40,300,260,18,4);F('#6A4A2A',3);[[60,220,'#7AB0D8'],[130,230,'#E8A93A'],[200,215,'#9AD48A']].forEach(([x,y,c])=>{rr(x,y,56,72,4);F('#F4F2EE',3);rr(x+8,y+8,40,56,2);ctx.fillStyle=c;ctx.fill();});
 circ(1020,420,44);F('#F4F2EE',5);S([[1020,420],[1020,390]],5);S([[1020,420],[1042,432]],5);
 rr(780,560,240,22,4);F('#6A4A2A',3);for(let i=0;i<6;i++){rr(790+i*36,470,28,90,3);ctx.fillStyle=['#C83A3A','#2B7BE4','#F2C83A','#3A9A4A','#7A5AA8','#E8A93A'][i];ctx.fill();}
 ell(540,1700,460,90);ctx.fillStyle='#B04A4A';ctx.fill();ell(540,1700,380,64);ctx.fillStyle='#D8A060';ctx.fill();
 rr(40,1180,90,180,10);F('#C86A3A',4);[[85,1120,60],[55,1080,40],[115,1070,44]].forEach(([x,y,r])=>{circ(x,y,r);F('#3A8A4A',4);});
 rr(940,1000,30,360,4);F('#3A3A40',3);P([[900,1000],[1010,1000],[980,930],[930,930]]);F('#F2C83A',4);}
const D1={top:'#2A2A30',topT:'leather',leather:true,inner:'#E8E4DA',bot:'#2A3E62',shoe:'#3A2A20',hair:'#3A2A20',hairS:'short',beard:true,skin:'#E8BC98',iris:'#3A4A3A',lid:0.4,brow:'calm',mouth:'smile',ears:true,wf:1.2};
const D2={top:'#F4F2EE',topT:'tshirt',inner:'#F4F2EE',bot:'#3A3A40',shoe:'#141414',hair:'#C8C4BC',hairS:'short',beard:'#C8C4BC',skin:'#EBC09C',iris:'#5A7A9A',lid:0.35,brow:'calm',mouth:'smile',ears:true,glasses:true,wrinkles:true,wf:1.05};
const D3={top:'#7A1E2E',topT:'blazer',inner:'#141414',bot:'#141414',shoe:'#141414',hair:'#1A1416',hairS:'short',skin:'#D8A880',iris:'#2A2A2A',lid:0.45,brow:'angry',mouth:'flat',ears:true,shades:true,chain:true,wf:1.15};
const D4={top:'#4A6A9A',topT:'cardigan',inner:'#E8E4DA',tie:'#2A3446',bot:'#8A7A5A',shoe:'#5A3A20',hair:'#9A5A2A',hairS:'curly',beard:'#9A5A2A',skin:'#F0C9A8',iris:'#4A7A4A',lid:0.3,brow:'up',mouth:'grin',ears:true,freckles:true,wf:1.0};
const V=[['ПАПА · В','борода, кожанка',D1,900],['ПАПА · Г','седой профессор',D2,880],['ПАПА · Д','бизнесмен, очки',D3,920],['ПАПА · Е','рыжий добряк',D4,860]];
function render(t){ctx.setTransform(1,0,0,1,0,0);room();ctx.fillStyle='rgba(20,14,10,0.35)';ctx.fillRect(0,0,W,140);ctx.textAlign='center';ctx.font='900 66px Montserrat';ctx.fillStyle='#fff';ctx.fillText('ДРУГИЕ ПАПЫ',540,100);
 const pos=[[280,1000],[800,1000],[280,1780],[800,1780]];
 V.forEach(([name,desc,o,h],i)=>{const [x,y]=pos[i];ell(x,y,140,24);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();hero(x,y,h*0.82,Object.assign({look:[0,4]},o),0);});
 V.forEach(([name,desc,o,h],i)=>{const [x,y]=pos[i];
  rr(x-150,y+18,300,desc?96:60,14);ctx.fillStyle='rgba(20,14,10,0.75)';ctx.fill();ctx.font='900 38px Montserrat';ctx.fillStyle='#F2C83A';ctx.fillText(name,x,y+62);if(desc){ctx.font='700 26px Montserrat';ctx.fillStyle='#E8E4DA';ctx.fillText(desc,x,y+98);}});}
render(0);
</script></body></html>
