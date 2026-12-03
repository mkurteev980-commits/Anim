# Проба стиля v3: первые 12 с серии 1 с style3.js поверх.  python3 build_proba3.py  (из этой папки)
import re,base64,os,json,subprocess
H=os.path.dirname(os.path.abspath(__file__));J=lambda *p:os.path.join(H,*p)
DUR=12.0
subprocess.run(['ffmpeg','-v','error','-y','-i',J('mix.wav'),'-t',str(DUR),'-af',f'afade=t=out:st={DUR-0.5}:d=0.5','-b:a','160k',J('proba3.mp3')],check=True)
s=open(J('../../otec_tiran/ep4/otec_tiran_seriya4.html'),encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 4','Новенький · проба стиля').replace('const DUR=48.2;',f'const DUR={DUR};')
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open(J('lines.js'),encoding='utf-8').read().strip()+s[j:]
a="LINES.forEach(([a,b,txt])=>{";assert a in s;s=s.replace(a,"LINES.forEach(([a,b,txt,WT])=>{")
a="let tt=a;const times=all.map(";assert a in s;s=s.replace(a,"let tt=a;const times=WT||all.map(")
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open(J('hw.js'),encoding='utf-8').read().strip()+s[j:]
i=s.index('function loop(')
fs=['chars.js','scenes.js','ep.js','warp.js','voice.js','lip.js','style3.js']+(['style4.js'] if os.environ.get('V4') else [])
s=s[:i]+''.join(open(J(f),encoding='utf-8').read()+'\n' for f in fs)+s[i:]
b=base64.b64encode(open(J('proba3.mp3'),'rb').read()).decode()
s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open(J('novenkiy_proba_stil4.html' if os.environ.get('V4') else 'novenkiy_proba_stil3.html'),'w',encoding='utf-8').write(s);print(len(s))
