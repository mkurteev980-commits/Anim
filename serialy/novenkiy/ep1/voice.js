// ===== голос: сцены идут по старому времени через warp(), субтитры/звуки/тряска — по новому =====
let RT=0;
// губы новенького: LIPN — строка '0'/'1' по кадрам 30 fps (громкость nk.mp3), из lip.js
function nkM(open,closed){if(typeof LIPN==='string'){const i=Math.floor(RT*30);return LIPN[i]==='1'?open:closed;}
 const on=LINES.some(l=>l[2].startsWith('«')&&RT>=l[0]&&RT<=l[1]);return on&&Math.floor(RT*8)%2?open:closed;}
render=function(t){RT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 if(Q.get('lineup')){lineup(t);return;}
 const ot=warp(t);let i=0;for(let k=0;k<NSC.length;k++)if(ot>=NSC[k][0])i=k;const lt=ot-NSC[i][0];
 // длительность «рывка» и вспышки на склейке — в реальном времени
 let cut=t;{let lo=0,hi=t;for(let k=0;k<30;k++){const m=(lo+hi)/2;if(warp(m)>=NSC[i][0])hi=m;else lo=m;}cut=t-hi;}
 const [shx,shy]=camShake(t);
 ctx.save();ctx.translate(shx,shy);if(i>0){const p=1+0.05*(1-easeOut(clamp(cut/0.3,0,1)));ctx.translate(540,960);ctx.scale(p,p);ctx.translate(-540,-960);}NSC[i][1](ot,lt);ctx.restore();
 grade2();sfxWords(t);if(i>0&&cut<0.07){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-cut/0.07)})`;ctx.fillRect(0,0,W,H);}
 if(t>DUR-0.3){ctx.fillStyle=`rgba(0,0,0,${clamp((t-DUR+0.3)/0.3,0,1)})`;ctx.fillRect(0,0,W,H);}
 SUB_Y=NSY[i];drawSubs(t);};
