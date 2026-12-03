# Таймлайн серии 2: python3 tl2.py → lines.js, hw.js, sc.js, place.json
import json
# (файл, начало, конец, пауза перед, текст субтитра, начала слов в файле, сцена[, доп. сцены (сдвиг от начала фразы, сцена)])
P=[
 ('nar',0.24,4.80,0.5,'ЛАГЕРЬ «ЗВЁЗДОЧКА».|ИЮЛЬ. В ОТРЯДЕ —|*ПЯТНАДЦАТЬ ЧЕЛОВЕК.',[0.24,0.693,1.84,2.64,2.8,3.44,3.493,4.0],'PHOTO15'),
 ('nar',5.184,6.96,0.4,'ПОСЛЕ ПОЖАРА|ИХ *ПЕРЕСЧИТАЛИ.',[5.184,5.44,5.84,6.0],'LIST'),
 ('nar',7.36,8.32,0.45,'*ЧЕТЫРНАДЦАТЬ.',[7.36],None),
 ('nar',8.624,10.56,0.4,'ПЯТНАДЦАТОГО|ТАК И НЕ *НАШЛИ.',[8.624,9.52,9.707,9.76,9.92],'LIST15'),
 ('nk',0.08,2.40,0.7,'«ТЫ ЗАПЕР ДВЕРЬ.|*СНАРУЖИ.»',[0.08,0.24,0.64,1.68],'NKF'),
 ('nk',3.28,5.60,0.6,'«Я *СТУЧАЛ.|А ТЫ УШЁЛ.»',[3.28,3.44,4.56,4.72,4.88],'DOOR'),
 ('nar',10.96,13.64,0.6,'ТЫ *БЕЖИШЬ.|ВЕТКИ ХЛЕЩУТ ПО ЛИЦУ.',[10.96,11.16,12.08,12.44,12.84,13.0],'RUN'),
 ('nar',14.0,16.48,0.45,'НОЧЬЮ — СООБЩЕНИЕ|С *НЕЗНАКОМОГО НОМЕРА.',[14.0,14.64,14.747,15.24,15.333,15.88],'ROOM'),
 ('nar',16.86,18.92,0.4,'ФОТО ТВОЕГО ОКНА.|*СНАРУЖИ.',[16.86,17.08,17.44,18.16],'PHONE'),
 ('nar',19.312,22.32,0.4,'ПОДПИСЬ: «ПРАВИЛО ПЕРВОЕ —|*НИКОМУ НИ СЛОВА».',[19.312,20.0,20.48,21.2,21.28,21.76,21.92],'RULES'),
 ('nar',22.88,24.8,0.4,'«ПРАВИЛО ВТОРОЕ —|ПРИНЕСИ *КЛЮЧ».',[22.88,23.12,23.92,23.973,24.56],'RULES2'),
 ('nar',25.272,29.2,0.45,'ТОТ САМЫЙ *КЛЮЧ ОТ ДОМИКА.|ТЫ ПРЯТАЛ ЕГО ВСЁ ЛЕТО.',[25.272,25.52,26.0,26.32,26.48,27.52,27.68,28.08,28.32,28.56],'KEYMEM',[(2.25,'DRAW1')]),
 ('nar',29.504,30.76,0.45,'ТЫ ОТКРЫВАЕШЬ *ЯЩИК.',[29.504,29.6,30.16],None),
 ('nar',31.024,32.0,0.7,'КЛЮЧ *НА МЕСТЕ.',[31.024,31.28,31.52],None),
 ('nar',32.24,35.0,0.5,'А РЯДОМ — *ВТОРОЙ.|ТОЧНО ТАКОЙ ЖЕ.',[32.24,32.32,32.96,33.067,33.92,34.28,34.64],'DRAW2'),
 ('nar',35.36,38.24,0.9,'ЗНАЧИТ, В ТУ НОЧЬ У ДВЕРИ|БЫЛ *КТО-ТО ЕЩЁ.',[35.36,35.76,35.92,36.08,36.4,36.52,36.88,37.08,37.52],'FINAL'),
]
SUBY={'PHOTO15':1650,'LIST':1720,'LIST15':1720,'NKF':1560,'DOOR':1520,'RUN':1650,'ROOM':1650,'PHONE':1720,'RULES':1460,'RULES2':1460,'KEYMEM':1650,'DRAW1':1740,'DRAW2':1740,'FINAL':1520,'END2':1180}
lines=[];place=[];sc=[];cur=0.0;starts={}
for p in P:
    f,s,e,gap,txt,wt,scn=p[:7];extra=p[7] if len(p)>7 else []
    assert len(txt.replace('|',' ').split(' '))==len(wt),txt
    ns=cur+gap;ne=ns+(e-s);sh=ns-s
    place.append([f,round(s-0.1,3),round(e+0.12,3),round(sh,3)])
    lines.append([round(ns,2),round(ne,2),txt,[round(w+sh,3) for w in wt]])
    if scn:sc.append([round(ns-(0.35 if scn=='DOOR' else 0.08),3),scn])
    for off,s2 in extra:sc.append([round(ns+off-0.05,3),s2])
    starts[txt]=ns;cur=ne
sc[0][0]=0.0
ends=cur;END_T=round(ends+1.3,2);DUR=round(END_T+2.6,2);sc.append([END_T,'END2'])
st={n:t for t,n in sc}
L=[l[0] for l in lines]
drawopen=round(L[12]-st['DRAW1'],3)          # «Ты открываешь ящик» — от начала DRAW1
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a]);
    if w:words.append([round(t,2),w,x,y,c,r])
d=st['DOOR'];add(d+0.5,8,'ТУК!',300,560,'#F2D23A',-0.08);add(d+1.2,10,'ТУК-ТУК!',760,700,'#F2D23A',0.08);add(d+2.0,12)
add(st['RUN']+1.1,10,'ХРУСТЬ!',760,520,'#F23B2E',0.06)
add(st['ROOM']+0.3,5,'ЖЖЖ',820,820,'#BFD8FF',-0.06)
add(st['DRAW1']+drawopen+0.05,7,'СКРИП',300,760,'#F2D23A',-0.06);add(st['DRAW1']+drawopen+0.5,6,'ЩЁЛК!',760,700,'#F2D23A',0.06)
add(L[14]+0.83,16,'!!!',860,520,'#F23B2E',0)
add(st['FINAL']+1.4,22,'!!!',860,330,'#F23B2E',0)
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc.js','w',encoding='utf-8').write('const DRAWOPEN='+str(drawopen)+';\nconst SC2=['+','.join(f'[{t},{n}]' for t,n in sc)+'];\nconst SY2=['+','.join(str(SUBY[n]) for t,n in sc)+'];\n')
json.dump({'DUR':DUR,'place':place,'sc':sc,'hits':hits,'lines':[l[:2] for l in lines]},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR);[print(t,n) for t,n in sc];print('drawopen',drawopen);print(hits)
