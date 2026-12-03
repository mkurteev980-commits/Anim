# Сборка HTML серии: python3 tl.py && python3 zvuk.py && python3 build.py  (из этой папки)
# Шаблон — HTML «Отец-тиран» серии 4 (хелперы, субтитры, плеер); сцены и звук подменяются.
import re,base64,os,json
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p)
DUR=json.load(open(J('place.json')))['DUR']
s=open(J('../../otec_tiran/ep4/otec_tiran_seriya4.html'),encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 4','Новенький · Серия 1').replace('const DUR=48.2;',f'const DUR={DUR};')
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open(J('lines.js'),encoding='utf-8').read().strip()+s[j:]
# караоке по реальным таймингам слов: 4-й элемент LINES — время начала каждого слова
a="LINES.forEach(([a,b,txt])=>{";assert a in s;s=s.replace(a,"LINES.forEach(([a,b,txt,WT])=>{")
a="let tt=a;const times=all.map(";assert a in s;s=s.replace(a,"let tt=a;const times=WT||all.map(")
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open(J('hw.js'),encoding='utf-8').read().strip()+s[j:]
i=s.index('function loop(')
fs=['chars.js','scenes.js','ep.js','warp.js','voice.js']+(['lip.js'] if os.path.exists(J('lip.js')) else [])
s=s[:i]+''.join(open(J(f),encoding='utf-8').read()+'\n' for f in fs)+s[i:]
if os.path.exists(J('mix.mp3')):
  b=base64.b64encode(open(J('mix.mp3'),'rb').read()).decode()
  s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open(J('novenkiy_seriya1.html'),'w',encoding='utf-8').write(s);print(len(s))
