# Сборка «Мама не мама» · серия 1: python3 tl_m1.py && python3 zvuk_m1.py && python3 build_m1.py
import re,base64,os,json
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p)
DUR=json.load(open(J('place.json')))['DUR']
s=open(J('../../otec_tiran/ep4/otec_tiran_seriya4.html'),encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 4','Мама не мама · Серия 2').replace('const DUR=48.2;',f'const DUR={DUR};')
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open(J('lines.js'),encoding='utf-8').read().strip()+s[j:]
a="LINES.forEach(([a,b,txt])=>{";assert a in s;s=s.replace(a,"LINES.forEach(([a,b,txt,WT])=>{")
a="let tt=a;const times=all.map(";assert a in s;s=s.replace(a,"let tt=a;const times=WT||all.map(")
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open(J('hw.js'),encoding='utf-8').read().strip()+s[j:]
CH="function cacheHi(key,fn){if(!BGC[key]){const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const pc=ctx;ctx=cv.getContext('2d');ctx.scale(2,2);fn();ctx=pc;BGC[key]=cv;}ctx.drawImage(BGC[key],0,0,W,H);}\n"
r=open(J('../../novyi/rough.js'),encoding='utf-8').read();r=r[:r.index('// ---- неровный')]+r[r.index('// ---- шляпа'):]   # утверждённый вариант: без второго прохода обводки
code=''
for f in ['../../novenkiy/ep1/chars.js','../../novenkiy/ep1/scenes.js','ROUGH','../cast.js','../../novyi/locations2.js','../ep1/loc_mama.js','../ep1/scenes_m1.js','scenes_m2.js','sc2.js']:
    code+=(r if f=='ROUGH' else open(J(f),encoding='utf-8').read())+'\n'
    if f.endswith('scenes.js'):code+=CH
i=s.index('function loop(')
s=s[:i]+code+s[i:]
b=base64.b64encode(open(J('mix.mp3'),'rb').read()).decode()
s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open(J('mama_seriya2.html'),'w',encoding='utf-8').write(s);print(len(s))
