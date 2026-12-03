# Сборка «Список» · серия 1: python3 tl_s1.py && python3 zvuk_s1.py && python3 build_s1.py
import re,base64,os,json
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p)
DUR=json.load(open(J('place.json')))['DUR']
s=open(J('../../otec_tiran/ep4/otec_tiran_seriya4.html'),encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 4','Список · Серия 1').replace('const DUR=48.2;',f'const DUR={DUR};')
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open(J('lines.js'),encoding='utf-8').read().strip()+s[j:]
a="LINES.forEach(([a,b,txt])=>{";assert a in s;s=s.replace(a,"LINES.forEach(([a,b,txt,WT])=>{")
a="let tt=a;const times=all.map(";assert a in s;s=s.replace(a,"let tt=a;const times=WT||all.map(")
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open(J('hw.js'),encoding='utf-8').read().strip()+s[j:]
CH="function cacheHi(key,fn){if(!BGC[key]){const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const pc=ctx;ctx=cv.getContext('2d');ctx.scale(2,2);fn();ctx=pc;BGC[key]=cv;}ctx.drawImage(BGC[key],0,0,W,H);}\n"
files=['../../novenkiy/ep1/chars.js','../../novenkiy/ep1/scenes.js','../rough.js','../locations2.js','../locations2b.js','scenes_s1.js','sc.js']
code=''
for f in files:
    code+=open(J(f),encoding='utf-8').read()+'\n'
    if f.endswith('scenes.js'):code+=CH
i=s.index('function loop(')
s=s[:i]+code+s[i:]
b=base64.b64encode(open(J('mix.mp3'),'rb').read()).decode()
s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open(J('spisok_seriya1.html'),'w',encoding='utf-8').write(s);print(len(s))
