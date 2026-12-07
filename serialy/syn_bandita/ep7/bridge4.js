// из серии 4
function bridgeNight(t){cached('bridgeN',()=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0A0E22');g.addColorStop(0.55,'#1E2A48');g.addColorStop(1,'#0E1224');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<40;i++){circ(rnd(i+700)*W,rnd(i+701)*500,1.4+rnd(i)*1.6);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}circ(860,220,54);ctx.fillStyle='#F4F0DA';ctx.fill();
 // город на том берегу
 for(let i=0;i<14;i++){const x=i*80-20,h=160+rnd(i+30)*260;rr(x,1000-h,72,h,2);ctx.fillStyle='#1A2038';ctx.fill();for(let r=0;r<h/40-1;r++)for(let c=0;c<2;c++)if(rnd(i*20+r*3+c)>0.55){rr(x+12+c*30,1000-h+14+r*40,16,20,2);ctx.fillStyle='#F2C86A';ctx.fill();}}
 // река
 ctx.fillStyle='#14203A';ctx.fillRect(0,1000,W,420);for(let i=0;i<30;i++){rr(rnd(i+800)*W,1020+rnd(i+801)*380,40+rnd(i)*80,4,2);ctx.fillStyle='rgba(242,200,106,0.35)';ctx.fill();}
 // мост: перила и настил
 ctx.fillStyle='#3A3A44';ctx.fillRect(0,1420,W,500);for(let x=0;x<W;x+=90){rr(x,1260,16,170,3);F('#5A5A66',3);}S([[0,1262],[W,1262]],14,'#6A6A76');S([[0,1340],[W,1340]],8,'#5A5A66');
 for(let i=0;i<10;i++){ell(rnd(i+900)*W,1560+rnd(i+901)*300,80,10);ctx.fillStyle='rgba(120,140,190,0.18)';ctx.fill();}
 // фонарь
 rr(170,700,18,730,4);F('#2A2A32',4);P([[180,700],[260,660],[270,680]],false);ctx.lineWidth=10;ctx.strokeStyle='#2A2A32';ctx.stroke();P([[230,690],[300,690],[288,720],[242,720]]);F('#3A3A44',3);});
 const fl=Math.sin(t*29)>0.93?0.15:0.45;const lg=ctx.createRadialGradient(265,720,10,265,1300,700);lg.addColorStop(0,`rgba(255,226,150,${fl})`);lg.addColorStop(1,'rgba(255,226,150,0)');ctx.fillStyle=lg;P([[245,720],[285,720],[640,1920],[-120,1920]]);ctx.fill();ell(265,720,18,8);ctx.fillStyle='#FFE6A0';ctx.fill();
 // туман
 for(let i=0;i<6;i++){const x=((t*20+i*260)%(W+600))-300;ell(x,1380+Math.sin(i)*60,320,60);ctx.fillStyle='rgba(180,190,220,0.08)';ctx.fill();}}
