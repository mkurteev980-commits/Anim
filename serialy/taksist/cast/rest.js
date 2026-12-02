const V=[
 ['6','ДЯДЯ МИША','весёлый толстяк',{top:'#2A4AA8',topT:'hoodie',inner:'#E8E4DA',bot:'#2A4AA8',shoe:'#F2F0EA',sneaker:true,hair:'#5A4030',hairS:'short',skin:'#EBB48E',iris:'#4A3A2A',lid:0.3,brow:'up',mouth:'grin',ears:true,mustache:true,blush:true,wf:1.35}],
 ['7','СЕРЖАНТ','«полицейский»',{top:'#3A4A3A',topT:'jacket',inner:'#9AB4C8',bot:'#2A3446',shoe:'#141414',cap:'police',hair:'#2A2420',hairS:'short',skin:'#E8BC98',iris:'#4A5A4A',lid:0.45,brow:'calm',mouth:'flat',ears:true,mustache:true,badgeName:'ДПС',wf:1.1}],
 ['8','БАБА ВАЛЯ','милая бабушка',{top:'#7A5A8A',topT:'cardigan',inner:'#E8D8C8',bot:'#4A3A4A',botT:'longskirt',tights:'#C8A88A',shoe:'#2A1E1A',hair:'#D8D4CC',hairS:'bun',skin:'#EAC0A0',iris:'#5A7A9A',lid:0.4,brow:'calm',mouth:'smile',glasses:true,wrinkles:true,earrings:true,wf:1.05}],
 ['9','ДЕН','парень-курьер',{top:'#2A9A6A',topT:'hoodie',inner:'#1E1E22',bot:'#22262E',shoe:'#E8E4DA',sneaker:true,cap:'back',capC:'#141418',hair:'#1A1416',hairS:'short',skin:'#E0AE88',iris:'#2A2A2A',lid:0.4,brow:'calm',mouth:'smirk',ears:true,earpiece:true,wf:0.95}],
 ['10','ДОКТОР','в белом халате',{top:'#F4F2EE',topT:'blazer',inner:'#9AB4C8',tie:'#2A3446',bot:'#3A3A40',shoe:'#141414',hair:'#3A2A20',hairS:'curly',skin:'#F0CBAA',iris:'#3A5A6A',lid:0.4,brow:'calm',mouth:'smile',ears:true,glasses:true,wf:1.0}],
];
function render(t){ctx.setTransform(1,0,0,1,0,0);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141830');g.addColorStop(1,'#2A2036');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.textAlign='center';ctx.font='900 64px Montserrat, Inter, sans-serif';ctx.fillStyle='#fff';ctx.fillText('ЕЩЁ ВАРИАНТЫ',540,110);
 const pos=[[200,900],[540,900],[880,900],[330,1780],[750,1780]];
 V.forEach(([n,name,desc,o],i)=>{const [x,y]=pos[i];ell(x,y,150,26);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();hero(x,y,700,Object.assign({look:[0,4]},o),0);
  ctx.font='900 38px Montserrat';ctx.fillStyle='#F2C83A';ctx.fillText(n+'. '+name,x,y+70);ctx.font='700 26px Montserrat';ctx.fillStyle='#C8C4D8';ctx.fillText(desc,x,y+112);});}
render(0);
</script></body></html>
