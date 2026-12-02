const LESHA={top:'#2A3A6A',topT:'blazer',inner:'#F4F2EE',tie:'#C83A3A',bot:'#2A3A6A',shoe:'#2A1E18',hair:'#8A5A2A',hairS:'bowl',head:'long',nose:'pointy',skin:'#F6D8C0',iris:'#4A7AA8',lid:0.15,brow:'sad',mouth:'flat',ears:true,hat:'petushok',hatC:'#C83A3A',scarf:'#3A6AB0',wf:0.82};
const KIRZA={top:'#3A6A4A',topT:'jacket',inner:'#F4F2EE',stripes:'#F2C83A',bot:'#2A2A30',shoe:'#F4F2EE',sneaker:true,hair:'#5A3A22',hairS:'bowl',head:'egg',eyeS:'sleepy',nose:'big',skin:'#E8B890',iris:'#5A4A2A',brow:'calm',mouth:'grin',ears:true,hat:'petushok',hatC:'#2A6AB0',wf:1.05};
const BATON={top:'#8A6A3A',topT:'jacket',inner:'#F4F2EE',bot:'#2A2A30',shoe:'#3A2A1A',hair:'#7A3A1A',hairS:'sidepart',head:'long',eyeS:'narrow',nose:'pointy',skin:'#F4D0B4',iris:'#4A7AA8',brow:'angry',mouth:'smirk',ears:true,mustache:'#7A3A1A',scarf:'#C83A3A',wf:1.35};
const ZHORA={top:'#3A2A22',topT:'jacket',leather:true,inner:'#E8D8C0',bot:'#26262C',shoe:'#141414',hair:'#B8B4AC',hairS:'sidepart',head:'pear',eyeS:'sleepy',nose:'hook',skin:'#E0B090',iris:'#3A3A2A',brow:'calm',mouth:'smirk',mustache:'#B8B4AC',chain:true,wrinkles:true,hat:'kepka',hatC:'#6A4A2A',wf:1.3};
const MAMA={top:'#2E7A7A',topT:'cardigan',inner:'#F4E8E8',bot:'#5A3A4A',botT:'skirt',tights:'#C8A88A',shoe:'#3A2A2A',hair:'#9A3A22',hairS:'perm',head:'egg',nose:'round',skin:'#F4D0B4',iris:'#5A7A3A',lid:0.3,brow:'sad',mouth:'flat',lashes:true,lips:'#B0303A',earrings:true,wf:0.95};
const OTCHIM={top:'#4A5A6A',topT:'jacket',inner:'#9AB4C8',bot:'#2A3446',shoe:'#141414',cap:'police',hair:'#3A2A20',hairS:'short',head:'long',eyeS:'narrow',nose:'pointy',skin:'#E8BC98',iris:'#3A4A5A',brow:'angry',mouth:'flat',ears:true,mustache:true,stubble:true,chin:true,wf:1.1};
function yard(){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#2A3450');g.addColorStop(1,'#6A7A98');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // хрущёвки
 [[0,300,420],[420,240,360],[780,320,320]].forEach(([x,y,w],j)=>{rr(x,y,w,1000,0);ctx.fillStyle=j===1?'#B8B0A0':'#A8A090';ctx.fill();for(let r=0;r<9;r++)for(let c=0;c<Math.floor(w/90);c++){rr(x+20+c*90,y+30+r*100,56,66,2);ctx.fillStyle=rnd(r*9+c+j*50)>0.55?'#F2C86A':'#3A4054';ctx.fill();if(rnd(r+c*3+j)>0.7){rr(x+14+c*90,y+96+r*100,68,10,2);ctx.fillStyle='#6A6050';ctx.fill();}}});
 // гаражи, сугробы, снег
 for(let i=0;i<5;i++){rr(i*220-20,1180,210,200,4);ctx.fillStyle=['#5A6A4A','#7A4A3A','#4A5A7A','#6A6A5A','#5A4A3A'][i];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();ctx.fillStyle='#F4F6FA';ctx.fillRect(i*220-20,1170,210,18);}
 ctx.font='900 34px Montserrat';ctx.fillStyle='rgba(255,255,255,0.75)';ctx.textAlign='left';ctx.fillText('КИРПИЧНЫЕ',30,1290);
 ctx.fillStyle='#E8ECF4';ctx.fillRect(0,1380,W,H-1380);for(let i=0;i<6;i++){ell(rnd(i+80)*W,1400+rnd(i+81)*40,160,40);ctx.fillStyle='#F4F6FA';ctx.fill();}
 for(let i=0;i<90;i++){circ(rnd(i+10)*W,rnd(i+11)*H,2+rnd(i)*3);ctx.fillStyle='rgba(255,255,255,0.8)';ctx.fill();}
 // фонарь, качели
 rr(980,600,14,800,3);F('#3A3A40',3);circ(987,600,24);ctx.fillStyle='#FFE6A0';ctx.fill();}
const V=[['ЛЁША, 14','это ты, отличник',LESHA,800],['КИРЗА','одноклассник',KIRZA,720],['БАТОН','старший, после армии',BATON,940],['ДЯДЯ ЖОРА','видеосалон',ZHORA,880],['МАМА','учительница',MAMA,840],['ОТЧИМ','милиционер',OTCHIM,900]];
function render(t){ctx.setTransform(1,0,0,1,0,0);yard();ctx.fillStyle='rgba(10,10,20,0.55)';ctx.fillRect(0,0,W,140);ctx.textAlign='center';ctx.font='900 62px Montserrat';ctx.fillStyle='#fff';ctx.fillText('УЛИЦА · 1989',540,100);
 const pos=[[190,960],[540,960],[890,960],[190,1800],[540,1800],[890,1800]];
 V.forEach(([n,d,o,h],i)=>{const [x,y]=pos[i];ell(x,y,140,24);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fill();hero(x,y,h*0.82,Object.assign({look:[0,4]},o),0);});
 V.forEach(([n,d,o,h],i)=>{const [x,y]=pos[i];rr(x-165,y+16,330,96,14);ctx.fillStyle='rgba(20,14,10,0.8)';ctx.fill();ctx.font='900 36px Montserrat';ctx.fillStyle='#F2C83A';ctx.fillText(n,x,y+58);ctx.font='700 24px Montserrat';ctx.fillStyle='#E8E4DA';ctx.fillText(d,x,y+94);});}
render(0);
</script></body></html>
