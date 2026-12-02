const CH=[],CH_END=[];
LINES.forEach(([a,b,txt])=>{const groups=txt.split('|');const all=groups.join(' ').split(' ');const tot=all.reduce((s,w)=>s+w.replace('*','').length+2,0);let tt=a;const times=all.map(w=>{const t0=tt;tt+=(w.replace('*','').length+2)/tot*(b-a);return t0;});
 let wi=0;groups.forEach((g,gi)=>{const ws=g.split(' ');let cur=[],len=0;ws.forEach((w,k)=>{const L=w.replace('*','').length;if(cur.length&&len+L>15){CH.push(cur);CH_END.push(times[wi]-0.02);cur=[];len=0;}cur.push([times[wi++],w]);len+=L+1;});CH.push(cur);CH_END.push(gi<groups.length-1?times[wi]-0.02:b+0.3);});});
let SUB_Y=1180;
function drawSubs(t){let ci=-1;for(let i=0;i<CH.length;i++)if(t>=CH[i][0][0]-0.05&&t<CH_END[i])ci=i;if(ci<0)return;const ch=CH[ci];
 const pop=1+0.06*Math.exp(-(t-ch[0][0])*14);ctx.save();ctx.font='900 92px Montserrat, Inter, sans-serif';ctx.textBaseline='middle';ctx.lineJoin='round';
 const sp=ctx.measureText(' ').width;const items=ch.map(([ts,w])=>({ts,hot:w.startsWith('*'),tx:w.replace('*','')}));items.forEach(it=>it.w=ctx.measureText(it.tx).width);
 const lines=[[]];let lw=0;items.forEach(it=>{if(lw>0&&lw+sp+it.w>920){lines.push([]);lw=0;}lines[lines.length-1].push(it);lw+=(lw>0?sp:0)+it.w;});
 const y0=SUB_Y-(lines.length-1)*53;ctx.translate(540,SUB_Y);ctx.scale(pop,pop);ctx.translate(-540,-SUB_Y);
 lines.forEach((ln,li)=>{const tot=ln.reduce((a,it)=>a+it.w,0)+sp*(ln.length-1);let x=540-tot/2;const y=y0+li*106;
  ln.forEach(it=>{const on=t>=it.ts;ctx.textAlign='left';ctx.shadowColor='rgba(0,0,0,0.55)';ctx.shadowBlur=18;ctx.shadowOffsetY=4;ctx.lineWidth=12;ctx.strokeStyle='rgba(30,22,22,0.85)';ctx.strokeText(it.tx,x,y);ctx.shadowColor='transparent';
   ctx.fillStyle=on?(it.hot?'#F23B2E':'#FFFFFF'):'rgba(170,170,178,0.95)';ctx.fillText(it.tx,x,y);x+=it.w+sp;});});
 ctx.restore();}
function tag(t0,t,txt,x,y,col){if(t<t0)return;const k=easeOut((t-t0)/0.25);ctx.save();ctx.globalAlpha=k;ctx.translate((1-k)*60,0);ctx.font='800 44px Montserrat, Inter, sans-serif';const w=ctx.measureText(txt).width+48;rr(x-w/2,y-36,w,70,16);ctx.fillStyle='#141212';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=col;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y+2);ctx.restore();}
function pulse(t,a=0.25){const ph=(t%0.62),b=Math.max(Math.exp(-ph*12),ph>0.18?Math.exp(-(ph-0.18)*12)*0.7:0);const g=ctx.createRadialGradient(540,960,350,540,960,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(200,20,20,${a*b})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function vig(a=0.35,col='20,10,10'){const vg=ctx.createRadialGradient(540,1000,500,540,1000,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(${col},${a})`);ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);}
function cam(z,fx,fy){ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-fx,-fy);}