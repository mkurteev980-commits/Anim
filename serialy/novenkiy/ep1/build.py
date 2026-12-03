# Сборка HTML серии: python3 build.py  (запускать из этой папки)
# Шаблон — HTML «Отец-тиран» серии 4 (хелперы, субтитры, плеер); сцены и звук подменяются.
import re,base64,os
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p)
s=open(J('../../otec_tiran/ep4/otec_tiran_seriya4.html'),encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 4','Новенький · Серия 1').replace('const DUR=48.2;','const DUR=48.8;')
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open(J('lines.js'),encoding='utf-8').read().strip()+s[j:]
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open(J('hw.js'),encoding='utf-8').read().strip()+s[j:]
i=s.index('function loop(')
s=s[:i]+''.join(open(J(f),encoding='utf-8').read()+'\n' for f in ['chars.js','scenes.js','ep.js'])+s[i:]
if os.path.exists(J('mix.mp3')):
  b=base64.b64encode(open(J('mix.mp3'),'rb').read()).decode()
  s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open(J('novenkiy_seriya1.html'),'w',encoding='utf-8').write(s);print(len(s))
