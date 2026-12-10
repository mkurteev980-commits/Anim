import re,base64,json
DUR=json.load(open('place.json'))['DUR']
s=open('../ep4/syn_bandita_seriya4_v3.html',encoding='utf-8').read()
s=s.replace('Сын бандита · Серия 4','Сын бандита · Серия 9')
s=re.sub(r'const DUR=[0-9.]+;',f'const DUR={DUR};',s,count=1)
i=s.index('let LIPX=');j=s.index('const lip=',i);s=s[:i]+'let LIPX='+open('lip.json').read()+';\n'+s[j:]
i=s.index('const LINES=[');j=s.index('];',i)+2;s=s[:i]+open('lines.js',encoding='utf-8').read().strip()+s[j:]
s=s.replace("LINES.forEach(([a,b,txt])=>{","LINES.forEach(([a,b,txt,WT])=>{").replace("const times=all.map(","const times=WT||all.map(")
i=s.index('const HITS=');j=s.index('\n',s.index('const WORDS=',i));s=s[:i]+open('hw.js',encoding='utf-8').read().strip()+s[j:]
i=s.index('// ---------- СЕРИЯ 4');j=s.index('function loop(',i);s=s[:i]+open('sc9.js',encoding='utf-8').read()+open('bridge4.js',encoding='utf-8').read()+open('helpers5.js',encoding='utf-8').read()+open('lib6.js','r',encoding='utf-8').read()+open('lib7.js',encoding='utf-8').read()+open('scenes9.js',encoding='utf-8').read()+'\n'+s[j:]
b=base64.b64encode(open('mix.mp3','rb').read()).decode()
s=re.sub(r'(<audio id="snd" src=")data:audio/[a-z0-9]+;base64,[A-Za-z0-9+/=]+',lambda m:m.group(1)+'data:audio/mpeg;base64,'+b,s,count=1)
open('syn_bandita_seriya9.html','w',encoding='utf-8').write(s);print(len(s))
