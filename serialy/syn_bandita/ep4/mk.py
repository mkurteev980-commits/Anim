import re,base64
s=open('../ep3.html',encoding='utf-8').read()
s=s.replace('Сын бандита · Серия 3','Сын бандита · Серия 4').replace('const DUR=48.5;','const DUR=49.8;')
i=s.index('let LIPX=');j=s.index('const lip=',i)
s=s[:i]+'let LIPX='+open('lip.json').read()+';\n'+s[j:]
i=s.index('const LINES=[');j=s.index('];',i)+2
s=s[:i]+open('lines.js',encoding='utf-8').read().strip()+s[j:]
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i))
s=s[:i]+open('hw.js',encoding='utf-8').read().strip()+s[j:]
i=s.index('// ---------- СЦЕНЫ ----------');j=s.index('function loop',i)
s=s[:i]+open('style.js',encoding='utf-8').read()+'\n'+open('style2.js',encoding='utf-8').read()+'\n'+open('scenes4.js',encoding='utf-8').read()+'\n'+s[j:]
b=base64.b64encode(open('mix.mp3','rb').read()).decode()
s=re.sub(r'(<audio id="snd" src=")data:audio/[a-z0-9]+;base64,[A-Za-z0-9+/=]+',lambda m:m.group(1)+'data:audio/mpeg;base64,'+b,s,count=1)
open('syn_bandita_seriya4_v2.html','w',encoding='utf-8').write(s)
print(len(s))
