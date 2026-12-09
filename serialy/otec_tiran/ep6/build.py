# Серия 6: шаблон — HTML серии 4 v2 (библиотека), сверху новые LINES/HITS/WORDS и сцены ep5.js
import os,re,base64
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p)
s=open(J('../ep4_v2/otec_tiran_seriya4_v2.html'),encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 4 (v2)','Отец-тиран · Серия 6',1).replace('const DUR=48.2;','const DUR=54.0;',1)
i=s.index('let LIPX=');j=s.index('\n',i);s=s[:i]+'let LIPX='+(open(J('lip.json')).read() if os.path.exists(J('lip.json')) else '{}')+';'+s[j:]
i=s.index('const LINES=[');j=s.index('];',i)+2;s=s[:i]+open(J('lines.js'),encoding='utf-8').read().strip()+s[j:]
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i));s=s[:i]+open(J('hw.js'),encoding='utf-8').read().strip()+s[j:]
i=s.index('function loop(');s=s[:i]+open(J('../ep5/ep5.js'),encoding='utf-8').read()+'\n'+open(J('ep6.js'),encoding='utf-8').read()+'\n'+s[i:]
if os.path.exists(J('mix.mp3')):
    b=base64.b64encode(open(J('mix.mp3'),'rb').read()).decode()
    s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open(J('otec_tiran_seriya6.html'),'w',encoding='utf-8').write(s);print(len(s))
