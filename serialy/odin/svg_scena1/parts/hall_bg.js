// ===== ОБЩИЙ ИНТЕРЬЕР КОРИДОРА (одинаковый во всех сценах квартиры) =====
// hallBack(g,{clock}) — стены, мебель, пол; hallFront(g) — тёплый конус света + ночная виньетка; hallDoor(g,{ajar,hand}) — дверь для размытых фонов
(function(){
const NS='http://www.w3.org/2000/svg';
const M=(tag,a,p)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e;};
const S={stroke:'#111','stroke-width':5};const W=(o)=>Object.assign({},S,o);
let defsDone=false;
function defs(){if(defsDone)return;defsDone=true;let d=document.querySelector('svg defs');if(!d){d=M('defs',{},document.querySelector('svg'));document.querySelector('svg').insertBefore(d,document.querySelector('svg').firstChild);}
 const p=M('pattern',{id:'hwp',width:96,height:96,patternUnits:'userSpaceOnUse'},d);M('rect',{width:96,height:96,fill:'#E3D2B0'},p);M('path',{d:'M48 30 Q56 42 48 54 Q40 42 48 30 Z',fill:'#D2BD94'},p);M('path',{d:'M48 54 L48 64',stroke:'#D2BD94','stroke-width':4},p);
 M('circle',{cx:0,cy:0,r:4,fill:'#D2BD94'},p);M('circle',{cx:96,cy:0,r:4,fill:'#D2BD94'},p);M('circle',{cx:0,cy:96,r:4,fill:'#D2BD94'},p);M('circle',{cx:96,cy:96,r:4,fill:'#D2BD94'},p);
 const cork=M('pattern',{id:'hcork',width:24,height:24,patternUnits:'userSpaceOnUse'},d);M('rect',{width:24,height:24,fill:'#C49A62'},cork);M('circle',{cx:5,cy:7,r:2,fill:'#A87E4A'},cork);M('circle',{cx:16,cy:17,r:2.4,fill:'#D8B07A'},cork);M('circle',{cx:19,cy:4,r:1.6,fill:'#A87E4A'},cork);
 const vg=M('radialGradient',{id:'hvig',cx:'50%',cy:'48%',r:'75%'},d);M('stop',{offset:'0.55','stop-color':'#0A0618','stop-opacity':0},vg);M('stop',{offset:'1','stop-color':'#0A0618','stop-opacity':0.75},vg);
 const lc=M('linearGradient',{id:'hcone',x1:0,y1:0,x2:0,y2:1},d);M('stop',{offset:0,'stop-color':'#FFE2A0','stop-opacity':0.34},lc);M('stop',{offset:1,'stop-color':'#FFE2A0','stop-opacity':0},lc);}
window.hallBack=function(g,o){o=o||{};defs();
 M('rect',{x:-400,y:-400,width:1880,height:1830,fill:'url(#hwp)'},g);
 // трещинка и пятно на обоях
 M('path',{d:'M220 1180 L232 1150 L226 1120 L240 1090',fill:'none',stroke:'#B8A47E','stroke-width':3},g);
 // люстра
 M('path',{d:'M465 -10 L465 110',stroke:'#111','stroke-width':5},g);
 M('path',{d:'M395 200 Q400 120 465 112 Q530 120 535 200 Z',fill:'#F3E3B5',stroke:'#111','stroke-width':5},g);
 M('path',{d:'M470 114 Q530 120 535 200 L496 200 Q500 140 470 114 Z',fill:'#D9C495'},g);
 M('ellipse',{cx:465,cy:202,rx:70,ry:10,fill:'#FFF2C8',stroke:'#111','stroke-width':4},g);
 // --- слева: вешалка с курткой, шарфом и рюкзаком
 M('rect',{x:-10,y:300,width:160,height:22,rx:6,fill:'#8A5A3A',...S},g);
 [20,70,120].forEach(x=>M('path',{d:`M${x} 322 L${x} 338 Q${x+10} 344 ${x+12} 334`,fill:'none',stroke:'#111','stroke-width':5},g));
 M('path',{d:'M-6 336 Q-20 560 -10 820 L96 820 Q104 560 84 336 Z',fill:'#3E5A3A',...S},g);   // куртка-парка
 M('path',{d:'M54 336 Q74 560 66 820 L96 820 Q104 560 84 336 Z',fill:'#2E462C'},g);
 M('path',{d:'M-4 336 Q20 360 40 340 Q60 360 84 336',fill:'none',stroke:'#C8B08A','stroke-width':12},g);
 M('path',{d:'M38 352 L38 800',stroke:'#111','stroke-width':4},g);[440,540,640].forEach(y=>M('circle',{cx:38,cy:y,r:6,fill:'#C8B08A',stroke:'#111','stroke-width':3},g));
 M('path',{d:'M8 600 L30 600 L30 650 L8 650 Z',fill:'#2E462C',stroke:'#111','stroke-width':3},g);
 // шарф в полоску
 M('path',{d:'M104 336 Q96 520 110 760 L138 760 Q126 520 132 336 Z',fill:'#C8443A',...S},g);
 [400,460,520,580,640,700].forEach(y=>M('path',{d:`M102 ${y} L134 ${y-4}`,stroke:'#F2E6C8','stroke-width':8},g));
 M('path',{d:'M110 760 L106 790 M118 760 L118 792 M128 760 L130 790',stroke:'#111','stroke-width':4},g);
 // рюкзак
 M('path',{d:'M60 380 Q40 400 44 520 Q48 600 110 604 Q170 600 172 520 Q176 400 150 380 Z',fill:'#E08A2A',...S},g);
 M('path',{d:'M130 384 Q176 400 172 520 Q170 596 130 604 Q160 500 130 384 Z',fill:'#B86C1A'},g);
 M('path',{d:'M66 470 Q108 480 150 470 L152 560 Q108 572 64 560 Z',fill:'#F2A44A',...S},g);M('path',{d:'M64 500 L152 500',stroke:'#111','stroke-width':4},g);
 M('path',{d:'M84 384 Q104 350 128 384',fill:'none',stroke:'#111','stroke-width':8},g);
 // узкое зеркало с бликом
 M('rect',{x:168,y:290,width:74,height:640,rx:30,fill:'#8A5A3A',...S},g);
 M('rect',{x:180,y:304,width:50,height:612,rx:22,fill:'#9AB0C4',stroke:'#111','stroke-width':4},g);
 M('path',{d:'M212 306 L230 306 L230 914 L222 914 Z',fill:'#7A90A6'},g);
 M('path',{d:'M188 360 L210 330 M188 420 L222 370 M190 700 L206 680',stroke:'#E8F2FA','stroke-width':6},g);
 // обувница с ботинками и зонтом
 M('rect',{x:-10,y:1250,width:240,height:160,rx:10,fill:'#9A6A44',...S},g);M('rect',{x:170,y:1252,width:58,height:156,fill:'#7E5636'},g);
 M('path',{d:'M-10 1330 L230 1330',stroke:'#111','stroke-width':5},g);M('circle',{cx:110,cy:1290,r:7,fill:'#111'},g);M('circle',{cx:110,cy:1370,r:7,fill:'#111'},g);
 M('path',{d:'M20 1250 L20 1160 Q20 1140 40 1140 L62 1140 L64 1222 L96 1230 Q104 1250 96 1250 Z',fill:'#6A4028',...S},g);   // ботинок высокий
 M('path',{d:'M44 1142 L62 1142 L64 1220 L52 1220 Z',fill:'#4E2E1C'},g);
 M('path',{d:'M110 1250 L110 1180 Q110 1166 126 1166 L146 1166 L148 1226 L182 1234 Q188 1250 180 1250 Z',fill:'#3A3A44',...S},g);
 M('path',{d:'M240 1405 L224 1010 Q218 990 236 980 Q250 976 252 996',fill:'none',stroke:'#111','stroke-width':14},g);   // зонт
 M('path',{d:'M240 1405 L224 1010 Q218 990 236 980 Q250 976 252 996',fill:'none',stroke:'#2A2A48','stroke-width':7},g);
 M('path',{d:'M226 1050 Q210 1150 232 1330 L246 1330 Q236 1150 236 1050 Z',fill:'#3A3A6A',...S},g);
 // --- справа: ключница, домофон, пробковая доска
 M('path',{d:'M712 360 L780 318 L848 360 L848 430 L712 430 Z',fill:'#A87A48',...S},g);M('path',{d:'M800 330 L848 360 L848 430 L812 430 Z',fill:'#8A6038'},g);
 [736,780,824].forEach(x=>M('path',{d:`M${x} 412 L${x} 428 Q${x+6} 434 ${x+8} 426`,fill:'none',stroke:'#111','stroke-width':4},g));
 M('circle',{cx:780,cy:444,r:13,fill:'none',stroke:'#B8B8C4','stroke-width':5},g);
 M('path',{d:'M772 452 L764 500 L774 500 L770 490 L776 488 L772 478 M786 454 L798 496 L806 492 L798 486 L802 480',fill:'none',stroke:'#C8A84A','stroke-width':6},g);
 M('rect',{x:812,y:446,width:26,height:36,rx:6,fill:'#C8302A',stroke:'#111','stroke-width':3},g);
 M('rect',{x:722,y:520,width:72,height:150,rx:10,fill:'#F2EEE6',...S},g);M('rect',{x:776,y:524,width:16,height:142,fill:'#D8D2C6'},g);
 M('rect',{x:732,y:532,width:30,height:110,rx:12,fill:'#E2DCD0',stroke:'#111','stroke-width':4},g);
 [560,590,620].forEach(y=>M('circle',{cx:778,cy:y,r:5,fill:'#4A4A52'},g));
 M('path',{d:'M746 642 Q740 690 760 700 Q780 708 772 740',fill:'none',stroke:'#111','stroke-width':4},g);
 M('rect',{x:704,y:770,width:150,height:160,rx:8,fill:'#8A5A3A',...S},g);M('rect',{x:716,y:782,width:126,height:136,fill:'url(#hcork)'},g);
 [[724,792,'#FFE066',-6],[778,800,'#FF9AB8',5],[740,850,'#9AD8FF',3],[790,858,'#B8F29A',-4]].forEach(([x,y,c,r])=>{M('rect',{x,y,width:42,height:42,fill:c,stroke:'#111','stroke-width':3,transform:`rotate(${r} ${x+21} ${y+21})`},g);M('circle',{cx:x+21,cy:y+4,r:4,fill:'#C8302A'},g);});
 M('path',{d:'M730 806 L756 806 M730 816 L750 816',stroke:'#4A4A52','stroke-width':3},g);
 // календарь и часы
 M('rect',{x:870,y:330,width:180,height:230,rx:8,fill:'#F6F2EA',...S},g);M('rect',{x:1010,y:335,width:36,height:222,fill:'#DCD6CA'},g);
 M('rect',{x:870,y:330,width:180,height:52,rx:8,fill:'#C8443A',...S},g);
 const tc=M('text',{x:960,y:367,'text-anchor':'middle','font-family':'Arial Black,Arial,sans-serif','font-weight':900,'font-size':28,fill:'#fff'},g);tc.textContent='ДЕКАБРЬ';
 for(let i=0;i<20;i++)M('circle',{cx:892+(i%5)*34,cy:410+Math.floor(i/5)*36,r:6,fill:i===17?'#C8302A':'#4A4A52'},g);
 M('rect',{x:880,y:640,width:180,height:88,rx:12,fill:'#1C1A20',...S},g);
 const cl=M('text',{x:970,y:704,'text-anchor':'middle','font-family':'Arial Black,Arial,sans-serif','font-weight':900,'font-size':54,fill:'#FF4A3A'},g);cl.textContent=o.clock||'00:19';
 // комод с цветком
 M('rect',{x:870,y:1190,width:260,height:220,rx:8,fill:'#B07A4A',...S},g);M('rect',{x:1040,y:1192,width:88,height:216,fill:'#8E5E36'},g);
 M('path',{d:'M870 1296 L1130 1296',stroke:'#111','stroke-width':5},g);[1240,1350].forEach(y=>M('rect',{x:940,y:y-8,width:60,height:16,rx:8,fill:'#E2C46C',stroke:'#111','stroke-width':3},g));
 M('rect',{x:860,y:1176,width:280,height:20,rx:6,fill:'#C08A58',...S},g);
 M('path',{d:'M930 1176 Q920 1120 944 1096 L980 1096 Q1004 1120 994 1176 Z',fill:'#5A8AC8',...S},g);M('path',{d:'M972 1098 Q1004 1120 994 1174 L978 1174 Q988 1130 972 1098 Z',fill:'#3E6AA4'},g);
 M('path',{d:'M962 1096 Q950 1040 920 1020 M962 1096 Q968 1030 990 1006 M962 1096 Q990 1060 1010 1060',fill:'none',stroke:'#2E6A3A','stroke-width':6},g);
 [[918,1016,'#E8406A'],[992,1000,'#FFD23A'],[1014,1056,'#E8406A']].forEach(([x,y,c])=>{for(let k=0;k<5;k++){const a=k/5*Math.PI*2;M('circle',{cx:x+Math.cos(a)*11,cy:y+Math.sin(a)*11,r:9,fill:c,stroke:'#111','stroke-width':3},g);}M('circle',{cx:x,cy:y,r:6,fill:'#FFF2A0',stroke:'#111','stroke-width':2},g);});
 M('ellipse',{cx:1060,cy:1172,rx:30,ry:8,fill:'#D8D2C6',stroke:'#111','stroke-width':3},g);
 // бита у комода
 const b=M('g',{transform:'translate(842,1412) rotate(-10)'},g);M('path',{d:'M-14 0 L14 0 L30 -340 Q0 -372 -30 -340 Z',fill:'#C8904A',...S},b);M('path',{d:'M6 0 L14 0 L30 -340 Q20 -350 10 -352 Z',fill:'#A6733A'},b);
 M('path',{d:'M-14 -14 L14 -20 M-14 -30 L14 -36 M-15 -46 L15 -52',stroke:'#111','stroke-width':4},b);M('ellipse',{cx:0,cy:4,rx:22,ry:11,fill:'#A8743A',stroke:'#111','stroke-width':4},b);
 // розетка
 M('rect',{x:740,y:1250,width:56,height:56,rx:9,fill:'#F6F2EA',...S},g);M('circle',{cx:758,cy:1278,r:5,fill:'#111'},g);M('circle',{cx:778,cy:1278,r:5,fill:'#111'},g);
 // плинтус и пол
 M('rect',{x:-400,y:1400,width:1880,height:30,fill:'#7A5034',...S},g);
 M('rect',{x:-400,y:1430,width:1880,height:900,fill:'#A8744C'},g);
 for(let k=0;k<9;k++){const y=1460+k*k*7+k*22;M('path',{d:`M-400 ${y} L1480 ${y}`,stroke:'#8A5C3A','stroke-width':4},g);for(let c=0;c<7;c++){const x=((c*230+k*115)%1500)-200;M('path',{d:`M${x} ${y} L${x-6} ${y+14+k*9}`,stroke:'#8A5C3A','stroke-width':3},g);}}
 M('ellipse',{cx:465,cy:1560,rx:230,ry:50,fill:'#A8443A',...S},g);M('path',{d:'M465 1510 Q680 1520 690 1560 Q680 1600 465 1610 Q600 1580 600 1560 Q600 1530 465 1510 Z',fill:'#8A3630'},g);
 M('ellipse',{cx:465,cy:1560,rx:180,ry:32,fill:'none',stroke:'#E2A44A','stroke-width':4,'stroke-dasharray':'14 10'},g);
};
window.hallFront=function(g){defs();
 M('path',{d:'M405 205 L525 205 L760 1500 L170 1500 Z',fill:'url(#hcone)','pointer-events':'none'},g);
 M('rect',{x:-400,y:-400,width:1880,height:2720,fill:'url(#hvig)','pointer-events':'none'},g);};
window.hallDoor=function(g,o){o=o||{};
 M('rect',{x:250,y:280,width:430,height:1140,rx:6,fill:'#EFE9DC',...S},g);
 if(o.ajar){M('rect',{x:282,y:312,width:366,height:1106,fill:'#1A1410'},g);M('rect',{x:282,y:312,width:120,height:1106,fill:'#F2D890',opacity:0.35},g);}
 const lf=M('g',{transform:o.ajar?'translate(648,0) scale(0.7,1) translate(-648,0)':''},g);
 M('rect',{x:280,y:310,width:370,height:1110,fill:'#24345E',...S},lf);M('path',{d:'M300 330 L360 330 L300 560 Z',fill:'#33467C'},lf);
 M('rect',{x:315,y:370,width:300,height:420,fill:'none',stroke:'#1A2648','stroke-width':5},lf);M('rect',{x:315,y:880,width:300,height:470,fill:'none',stroke:'#1A2648','stroke-width':5},lf);
 M('circle',{cx:465,cy:640,r:16,fill:'#C8C8D0',...S},lf);M('rect',{x:540,y:872,width:94,height:26,rx:13,fill:'#ECCE7A',...S},lf);
 if(o.ajar){M('path',{d:'M300 700 L400 700',stroke:'#C8C8D4','stroke-width':10},g);}
 if(o.hand){M('path',{d:'M300 1500 Q330 1100 370 900 L430 880 L420 1000 Q380 1200 350 1500 Z',fill:'#1F2A46',...S},g);M('circle',{cx:410,cy:860,r:46,fill:'#18181C',...S},g);
  [[-30,-30],[-8,-44],[14,-40],[34,-26]].forEach(([dx,dy])=>M('path',{d:`M${410+dx} ${860+dy*0.4} L${410+dx*1.3} ${860+dy*1.6}`,stroke:'#111','stroke-width':26},g));
  [[-30,-30],[-8,-44],[14,-40],[34,-26]].forEach(([dx,dy])=>M('path',{d:`M${410+dx} ${860+dy*0.4} L${410+dx*1.3} ${860+dy*1.6}`,stroke:'#18181C','stroke-width':16},g));}
 M('rect',{x:284,y:1410,width:362,height:7,fill:'#FFE6A0'},g);};
})();
// авто-подключение: <g data-hall="back|front|door" data-clock data-ajar data-hand>
document.querySelectorAll('[data-hall]').forEach(el=>{const k=el.getAttribute('data-hall');if(k==='back')hallBack(el,{clock:el.getAttribute('data-clock')});else if(k==='front')hallFront(el);else if(k==='door')hallDoor(el,{ajar:el.hasAttribute('data-ajar'),hand:el.hasAttribute('data-hand')});});
