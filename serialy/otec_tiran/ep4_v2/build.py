# Серия 4 в новой режиссуре: исходный HTML серии 4 + v2.js (планы 0–13 с, цвет) + v3.js (планы 13–45 с)
import os
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p)
s=open(J('../ep4/otec_tiran_seriya4.html'),encoding='utf-8').read()
i=s.index('function loop(')
s=s[:i]+open(J('v2.js'),encoding='utf-8').read()+'\n'+open(J('v3.js'),encoding='utf-8').read()+'\n'+s[i:]
s=s.replace('Отец-тиран · Серия 4','Отец-тиран · Серия 4 (v2)',1)
open(J('otec_tiran_seriya4_v2.html'),'w',encoding='utf-8').write(s);print(len(s))
