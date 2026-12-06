// ===== родители: построение персонажа в PRO-стиле (ноги, кардиган, руки с пальцами, лицо с веками) =====
const DEFS=document.querySelector('defs');let UID=0;const uid=p=>p+(UID++);
function handP(parent,mirror,SK,SKS){const g=mk('g',{},parent),o=mk('g',{},g),m=mirror?-1:1;
 mk('path',{d:`M${-24*m} 6 Q${-28*m} 50 ${-6*m} 58 Q${20*m} 60 ${26*m} 34 L${24*m} 4 Q0 -8 ${-24*m} 6 Z`,fill:SK,stroke:'#111','stroke-width':5},o);
 mk('path',{d:`M${12*m} 2 Q${28*m} 24 ${16*m} 54 Q${24*m} 50 ${26*m} 34 L${24*m} 4 Z`,fill:SKS},o);
 mk('path',{d:`M${-8*m} 34 L${-8*m} 54 M${6*m} 36 L${6*m} 56 M${18*m} 32 L${18*m} 48`,stroke:'#111','stroke-width':3.5},o);
 mk('path',{d:`M${-10*m} 18 Q0 26 ${14*m} 16`,fill:'none',stroke:'#A87A5E','stroke-width':3.5},o);
 mk('path',{d:`M${-22*m} 10 Q${-44*m} 22 ${-36*m} 40 Q${-28*m} 46 ${-20*m} 32 Z`,fill:SK,stroke:'#111','stroke-width':5},o);return{g};}
function buildPerson(root,o){const R={},SK=o.skin,SKS=o.skinSh;
 // ноги
 const lg=mk('g',{},root);R.legL=limbParts(lg,o.pants,o.pantsSh);R.legR=limbParts(lg,o.pants,o.pantsSh);
 limb(R.legL,[-44,-480],[-48,-265],[-46,-60],78,56);limb(R.legR,[44,-480],[48,-265],[46,-60],78,56);
 [-1,1].forEach(s=>{mk('path',{d:`M${s*104} -12 Q${s*108} -52 ${s*60} -56 Q${s*12} -56 ${s*10} -22 Q${s*10} -2 ${s*56} 0 Q${s*100} 2 ${s*104} -12 Z`,fill:o.shoe,stroke:'#111','stroke-width':5},lg);});
 R.up=mk('g',{},root);const up=R.up;
 R.hairBack=mk('g',{},up);
 mk('path',{d:'M-20 -880 L20 -880 L24 -828 L-24 -828 Z',fill:SK,stroke:'#111','stroke-width':5},up);
 mk('path',{d:'M-20 -880 L20 -880 L21 -852 Q0 -842 -21 -852 Z',fill:SKS},up);
 const TD='M-22 -838 Q-70 -832 -112 -806 Q-132 -792 -128 -750 L-116 -455 L116 -455 L128 -750 Q132 -792 112 -806 Q70 -832 22 -838 Z';
 mk('path',{d:TD,fill:o.top,stroke:'#111','stroke-width':5},up);const ci=uid('pt');mk('path',{d:TD},mk('clipPath',{id:ci},DEFS));
 const cl=mk('g',{'clip-path':`url(#${ci})`},up);mk('path',{d:'M70 -830 Q132 -800 128 -750 L116 -455 L82 -455 Q96 -640 70 -830 Z',fill:o.topSh},cl);
 if(o.knit)for(let k=0;k<8;k++)mk('path',{d:`M-120 ${-760+k*40} Q-80 ${-752+k*40} -40 ${-760+k*40} M40 ${-760+k*40} Q80 ${-752+k*40} 120 ${-760+k*40}`,fill:'none',stroke:o.topSh,'stroke-width':4},cl);
 const si=uid('ps');mk('path',{d:'M-36 -838 L36 -838 L36 -458 L-36 -458 Z'},mk('clipPath',{id:si},DEFS));const sg=mk('g',{'clip-path':`url(#${si})`},up);
 mk('rect',{x:-40,y:-840,width:80,height:390,fill:o.shirt},sg);mk('path',{d:'M8 -840 L40 -840 L40 -450 L18 -450 Q26 -640 8 -840 Z',fill:'#000',opacity:0.13},sg);
 mk('path',{d:'M-36 -700 L-36 -458 M36 -700 L36 -458',stroke:'#111','stroke-width':5},up);
 mk('path',{d:'M-22 -838 L-60 -826 L-36 -690 L-24 -760 Z',fill:o.lapel,stroke:'#111','stroke-width':5},up);
 mk('path',{d:'M22 -838 L60 -826 L36 -690 L24 -760 Z',fill:o.topSh,stroke:'#111','stroke-width':5},up);
 [-650,-580,-510].forEach(y=>mk('circle',{cx:-52,cy:y,r:7,fill:'#F2E6C8',stroke:'#111','stroke-width':4},up));
 mk('path',{d:'M-100 -600 Q-88 -590 -78 -598 M96 -610 Q86 -600 76 -608 M-104 -540 Q-90 -530 -80 -538',fill:'none',stroke:'#111','stroke-width':4},up);
 if(o.bag){mk('path',{d:'M-60 -830 L90 -520',stroke:'#111','stroke-width':22},up);mk('path',{d:'M-60 -830 L90 -520',stroke:o.bag,'stroke-width':12},up);}
 R.arms=mk('g',{},up);R.armL=limbParts(R.arms,o.top,o.topSh);R.armR=limbParts(R.arms,o.top,o.topSh);R.hL=handP(R.arms,false,SK,SKS);R.hR=handP(R.arms,true,SK,SKS);
 // голова
 R.head=mk('g',{},up);const hd=R.head;
 if(o.hair==='mama'){mk('path',{d:'M-92 -980 Q-110 -880 -96 -800 Q-60 -770 -40 -800 L-40 -960 Z M92 -980 Q110 -880 96 -800 Q60 -770 40 -800 L40 -960 Z',fill:o.hairCol,stroke:'#111','stroke-width':5},R.hairBack);
  mk('path',{d:'M70 -960 Q104 -880 92 -804 Q70 -790 52 -800 Z',fill:o.hairSh},R.hairBack);}
 [-1,1].forEach(s=>{mk('ellipse',{cx:s*80,cy:-955,rx:16,ry:22,fill:SK,stroke:'#111','stroke-width':5},hd);});
 const FD='M-78 -985 Q-80 -1065 0 -1065 Q80 -1065 78 -985 Q76 -900 0 -872 Q-76 -900 -78 -985 Z';
 mk('path',{d:FD,fill:SK,stroke:'#111','stroke-width':5},hd);const fi=uid('pf');mk('path',{d:FD},mk('clipPath',{id:fi},DEFS));
 const fg=mk('g',{'clip-path':`url(#${fi})`},hd);mk('path',{d:'M-80 -1016 Q0 -1000 80 -1016 L80 -990 Q0 -976 -80 -990 Z',fill:SKS},fg);mk('path',{d:'M52 -1000 Q80 -960 60 -890 L90 -890 L90 -1000 Z',fill:SKS},fg);
 if(o.blush)[-1,1].forEach(s=>mk('ellipse',{cx:s*50,cy:-918,rx:14,ry:8,fill:'#E89A8A',opacity:0.6},fg));
 R.eyes={};[-1,1].forEach(s=>{const cx=s*34,k=s<0?'L':'R',g=mk('g',{},hd);mk('ellipse',{cx,cy:-962,rx:24,ry:27,fill:'#fff'},g);const ei=uid('pe');mk('ellipse',{cx,cy:-962,rx:24,ry:27},mk('clipPath',{id:ei},DEFS));
  const c=mk('g',{'clip-path':`url(#${ei})`},g);
  R.eyes[k]={cx,iris:mk('circle',{cx,cy:-959,r:15,fill:o.iris},c),pup:mk('circle',{cx,cy:-959,r:7,fill:'#111'},c),hl:mk('circle',{cx:cx-5,cy:-966,r:4.5,fill:'#fff'},c),
   lid:mk('rect',{x:cx-30,y:-995,width:60,height:10,fill:SK},c),lidLine:mk('path',{stroke:'#111','stroke-width':6,fill:'none'},c),low:mk('rect',{x:cx-30,y:-940,width:60,height:20,fill:SK},c)};
  mk('ellipse',{cx,cy:-962,rx:24,ry:27,fill:'none',stroke:'#111','stroke-width':5},g);
  if(o.lashes)mk('path',{d:`M${cx+s*20} -982 L${cx+s*30} -990 M${cx+s*24} -974 L${cx+s*34} -978`,stroke:'#111','stroke-width':4},hd);});
 R.browL=mk('path',{d:'M-58 -1006 Q-36 -1016 -14 -1008 L-14 -999 Q-36 -1006 -58 -997 Z',fill:o.brow||o.hairSh,stroke:'#111','stroke-width':3},hd);
 R.browR=mk('path',{d:'M58 -1006 Q36 -1016 14 -1008 L14 -999 Q36 -1006 58 -997 Z',fill:o.brow||o.hairSh,stroke:'#111','stroke-width':3},hd);
 mk('ellipse',{cx:-7,cy:-934,rx:6,ry:11,fill:SKS},hd);mk('path',{d:'M3 -952 Q13 -930 1 -921',fill:'none',stroke:'#111','stroke-width':5},hd);
 R.smile=mk('path',{d:'M-20 -900 Q0 -884 20 -900',fill:o.lips?'#B8404A':'none',stroke:'#111','stroke-width':5},hd);
 R.kiss=mk('ellipse',{cx:0,cy:-896,rx:9,ry:11,fill:'#B8404A',stroke:'#111','stroke-width':5,style:'display:none'},hd);
 if(o.stubble)for(let i=0;i<40;i++){const a=0.3+rnd(i+60)*2.5,r=0.6+rnd(i+61)*0.3;mk('circle',{cx:f(Math.cos(a)*62*r),cy:f(-915+Math.sin(a)*40*r),r:1.7,fill:'#3A2E2A',opacity:0.5},fg);}
 if(o.hair==='mama'){mk('path',{d:'M-84 -960 Q-96 -1080 0 -1084 Q96 -1080 84 -960 Q70 -1010 30 -1020 Q0 -996 -40 -1018 Q-74 -1006 -84 -960 Z',fill:o.hairCol,stroke:'#111','stroke-width':5},hd);
  mk('path',{d:'M30 -1078 Q90 -1060 84 -960 Q74 -1004 46 -1018 Z',fill:o.hairSh},hd);mk('path',{d:'M-50 -1064 Q-20 -1080 10 -1070',fill:'none',stroke:o.hairHi,'stroke-width':5},hd);}
 else{mk('path',{d:'M-84 -972 Q-92 -1082 0 -1086 Q92 -1082 84 -972 Q74 -1020 34 -1030 Q-10 -1010 -50 -1036 Q-80 -1020 -84 -972 Z',fill:o.hairCol,stroke:'#111','stroke-width':5},hd);
  mk('path',{d:'M30 -1080 Q88 -1062 84 -972 Q76 -1016 50 -1028 Z',fill:o.hairSh},hd);mk('path',{d:'M-46 -1070 Q-20 -1084 14 -1076',fill:'none',stroke:o.hairHi,'stroke-width':5},hd);}
 return R;}
function eyeP(E,look,lid){const ix=E.cx+look*8;E.iris.setAttribute('cx',f(ix));E.pup.setAttribute('cx',f(ix));E.hl.setAttribute('cx',f(ix-5));const y=-990+lid*56;E.lid.setAttribute('height',f(Math.max(0,y+995)));E.lidLine.setAttribute('d',`M${E.cx-28} ${f(y)} Q${E.cx} ${f(y+(lid>0.9?0:6))} ${E.cx+28} ${f(y)}`);E.low.setAttribute('y',-938);}
function armP(R,side,s,e,h,rot){const P=side<0?R.armL:R.armR,H=side<0?R.hL:R.hR;const c=limb(P,s,e,h,54,40);const a=Math.atan2(h[1]-c[1],h[0]-c[0])*180/Math.PI-90+(rot||0);H.g.setAttribute('transform',`translate(${f(h[0])},${f(h[1])}) rotate(${f(a)})`);}
