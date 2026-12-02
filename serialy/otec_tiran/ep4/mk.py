import re,base64
s=open('../ep3/otec_tiran_seriya3.html',encoding='utf-8').read()
s=s.replace('Отец-тиран · Серия 3','Отец-тиран · Серия 4').replace('const DUR=50.5;','const DUR=48.2;')
i=s.index('let LIPX=');j=s.index('\n',i)
s=s[:i]+'let LIPX='+open('lip.json').read()+';'+s[j:]
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open('lines.js',encoding='utf-8').read().strip()+s[j:]
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open('hw.js',encoding='utf-8').read().strip()+s[j:]
i=s.index('function cereal(');j=s.index('function loop',i)
st=open('/home/claude/work/synb/ep4/style.js',encoding='utf-8').read()+'\n'+open('/home/claude/work/synb/ep4/style2.js',encoding='utf-8').read()+'\ngrain=function(t){};\n'
s=s[:i]+st+open('scenes.js',encoding='utf-8').read()+'\n'+open('extras.js',encoding='utf-8').read()+'\n'+s[j:]
b=base64.b64encode(open('mix.mp3','rb').read()).decode()
s=re.sub(r'data:audio/mpeg;base64,[A-Za-z0-9+/=]+',lambda m:'data:audio/mpeg;base64,'+b,s,count=1)
open('otec_tiran_seriya4.html','w',encoding='utf-8').write(s);print(len(s))
