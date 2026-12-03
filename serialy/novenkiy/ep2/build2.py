# Сборка серии 2: python3 tl2.py && python3 zvuk2.py && python3 build2.py  (из этой папки)
# Берёт движок серии 1 (персонажи, фоны, стиль v3+v4) и сцены серии 2.
import re,base64,os,json
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p);E1=lambda f:J('../ep1',f)
DUR=json.load(open(J('place.json')))['DUR']
s=open(J('../../otec_tiran/ep4/otec_tiran_seriya4.html'),encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 4','Новенький · Серия 2').replace('const DUR=48.2;',f'const DUR={DUR};')
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open(J('lines.js'),encoding='utf-8').read().strip()+s[j:]
a="LINES.forEach(([a,b,txt])=>{";assert a in s;s=s.replace(a,"LINES.forEach(([a,b,txt,WT])=>{")
a="let tt=a;const times=all.map(";assert a in s;s=s.replace(a,"let tt=a;const times=WT||all.map(")
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open(J('hw.js'),encoding='utf-8').read().strip()+s[j:]
i=s.index('function loop(')
code=''.join(open(E1(f),encoding='utf-8').read()+'\n' for f in ['chars.js','scenes.js','ep.js','style3.js','style4.js'])
code+=''.join(open(J(f),encoding='utf-8').read()+'\n' for f in ['lip.js','scenes2.js','bg5.js','sc.js'])
s=s[:i]+code+s[i:]
b=base64.b64encode(open(J('mix.mp3'),'rb').read()).decode()
s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open(J('novenkiy_seriya2.html'),'w',encoding='utf-8').write(s);print(len(s))
