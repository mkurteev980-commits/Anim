// ===== СИСТЕМА ПОЗ: замах, пружинка, запаздывание кистей =====
function backOut(k){const c=1.9;k=clamp(k,0,1);return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);}
const PZ={
 down:{l:{e:[-150,440],w:[-80,600]},r:{e:[150,440],w:[80,600]}},
 hips:{l:{e:[-320,420],w:[-150,560],h:'fist'},r:{e:[320,420],w:[150,560],h:'fist'}},
 knuckA:{l:{e:[-170,420],w:[10,390],h:'fist'},r:{e:[170,410],w:[-10,370],h:'palm'}},
 knuckB:{l:{e:[-170,410],w:[-10,370],h:'palm'},r:{e:[170,420],w:[10,390],h:'fist'}},
 cross:{l:{e:[-140,430],w:[70,400]},r:{e:[140,450],w:[-60,425]}},
 shrug:{l:{e:[-220,400],w:[-330,280],h:'palm'},r:{e:[220,400],w:[330,280],h:'palm'}},
 windup:{l:{e:[-140,380],w:[-40,300],h:'fist'},r:{e:[150,440],w:[80,600]}},
 self:{l:{e:[-150,440],w:[-80,600]},r:{e:[160,380],w:[-10,300],h:'point'}},
 point:{l:{e:[-150,440],w:[-80,600]},r:{e:[260,300],w:[430,250],h:'point'}},
 pointL:{l:{e:[-260,300],w:[-430,250],h:'point'},r:{e:[150,440],w:[80,600]}},
 facepalm:{l:{e:[-150,440],w:[-80,600]},r:{e:[170,300],w:[40,130],h:'palm'}},
 chin:{l:{e:[-140,430],w:[70,400]},r:{e:[170,330],w:[60,200],h:'fist'}},
};
function L2(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];}
function armsAt(keys,t){let i=0;for(let j=0;j<keys.length;j++)if(t>=keys[j][0])i=j;const [t0,p0]=keys[i];if(i===0&&t<t0)return PZ[p0];const prev=i>0?PZ[keys[i-1][1]]:PZ[p0],cur=PZ[p0],dur=keys[i][2]||0.42;
 const ke=backOut((t-t0)/dur),kw=backOut((t-t0-0.06)/dur);const o={};['l','r'].forEach(s=>{o[s]={e:L2(prev[s].e,cur[s].e,ke),w:L2(prev[s].w,cur[s].w,kw),h:(t-t0)/dur>0.4?cur[s].h:prev[s].h};});return o;}
// ===== ДЕМО 10 СЕК =====
const VKEYS=[[0,'down'],[1.3,'hips'],[2.9,'knuckA',0.3],[3.4,'knuckB',0.25],[3.8,'knuckA',0.25],[4.2,'knuckB',0.25],[4.7,'hips'],[6.2,'windup',0.25],[6.5,'pointL',0.3],[8.0,'cross']];
const TKEYS=[[0,'down'],[1.8,'cross'],[5.1,'shrug'],[6.3,'down',0.2],[6.7,'self',0.25],[8.1,'facepalm'],[9.3,'chin']];
function tag2(txt,t,t0,t1){if(t<t0||t>t1)return;const k=easeOut(clamp((t-t0)/0.25,0,1))*(t>t1-0.2?clamp((t1-t)/0.2,0,1):1);ctx.save();ctx.globalAlpha=k;ctx.font='900 40px Montserrat';const w=ctx.measureText(txt).width+60;rr(540-w/2,160,w,70,35);ctx.fillStyle='rgba(20,14,10,0.8)';ctx.fill();ctx.fillStyle='#F2C83A';ctx.textAlign='center';ctx.fillText(txt,540,210);ctx.restore();}
function DEMO(t){
 // камера: медленный наезд, резкий зум на 6.5, отъезд
 let z=lerp(1.0,1.08,clamp(t/6,0,1)),cx=540,cy=1050;
 if(t>6.45&&t<8.0){const k=backOut((t-6.45)/0.35);z=lerp(1.08,1.6,k);cx=lerp(540,560,k);cy=lerp(1050,900,k);}
 if(t>=8.0){const k=ease(clamp((t-8.0)/0.6,0,1));z=lerp(1.6,1.12,k);cx=lerp(560,560,k);cy=lerp(900,1050,k);}
 ctx.save();cam(z,cx,cy);bgKitchen2();
 // Вера входит слева, тормозит с пружинкой
 const vx=lerp(-150,700,ease(clamp(t/1.15,0,1)))+(t>1.15?Math.sin((t-1.15)*14)*Math.exp(-(t-1.15)*5)*22:0);
 const vWalk=t<1.15?t*10:undefined,vLean=t<1.2?0.06:(t<1.6?-0.04*Math.sin((t-1.2)/0.4*Math.PI):0);
 const crack=t>2.9&&t<4.7?Math.sin(t*14)*0.03:0;
 hero(vx,1880,1000,H_({look:t<6.2?[-14,2]:[-16,0],lid:t>6.3&&t<8?0.2:0.4,brow:t>2.8?'angry':'calm',mouth:t>2.8&&t<8?'smirk':'smile',lean:vLean+(t>6.45&&t<6.9?0.06:0),tilt:crack+(t>1.3&&t<2.9?-0.06:0),walk:vWalk,arms:armsAt(VKEYS,t)},VERA),t);
 // Тимур: скрещивает руки, пожимает плечами, показывает на себя, фейспалм, думает
 const shr=t>5.1&&t<6.2?Math.sin((t-5.1)/1.1*Math.PI)*16:0;
 hero(280,1900-shr,1000,H_({look:t<6.5?[14,0]:(t<8.1?[14,-2]:[8,6]),lid:t>8.1&&t<9.3?0.8:0.25,brow:t>6.5?'sad':'calm',mouth:t>6.6&&t<8.1?'o':'flat',tilt:t>5.1&&t<6.2?Math.sin(t*6)*0.05:(t>8.1&&t<9.3?0.08:0),arms:armsAt(TKEYS,t)},TIM),t);
 if(t>6.7&&t<8.1){ctx.font='900 70px Montserrat';ctx.fillStyle='#F23B2E';ctx.textAlign='center';ctx.fillText('Я?!',400,760);}
 if(t>9.3){ctx.font='900 60px Montserrat';ctx.fillStyle='#9AD4FF';ctx.textAlign='center';ctx.fillText('…',330,790+Math.sin(t*4)*6);}
 ctx.restore();vig(0.3,'40,20,10');
 tag2('ВХОД В КАДР + ПРУЖИНКА',t,0.1,1.3);tag2('РУКИ В БОКИ',t,1.35,2.85);tag2('ХРУСТ КУЛАКАМИ',t,2.9,4.7);tag2('ПОЖАЛ ПЛЕЧАМИ',t,5.0,6.2);tag2('ЗАМАХ → ПАЛЕЦ + ЗУМ',t,6.2,8.0);tag2('ФЕЙСПАЛМ · РУКИ СКРЕЩЕНЫ',t,8.05,9.3);tag2('РУКА У ПОДБОРОДКА',t,9.3,10);}
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);const [shx,shy]=camShake(t);ctx.save();ctx.translate(shx,shy);DEMO(t);ctx.restore();sfxWords(t);}
function loop(ts){if(playing){T=(performance.now()/1000)%DUR;}render(T);requestAnimationFrame(loop);}
if(Q.has('t')){playing=false;T=parseFloat(Q.get('t'));}
(document.fonts?Promise.all([['900 84px Montserrat','АБВ'],['800 44px Montserrat','АБВ']].map(([f,s])=>document.fonts.load(f,s).catch(()=>0))):Promise.resolve()).then(()=>requestAnimationFrame(loop));
</script></body></html>
