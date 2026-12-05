# «Штормовое предупреждение» · серия 2: python3 tl_sh2.py && python3 zvuk_sh2.py && python3 build_sh2.py
# Озвучка: флоу NkSK1uyEEwy4Ojm4lsP0. Готов только Стас (vo/stas.mp3). Остальное — РАСЧЁТНЫЕ тайминги (голоса ещё нет).
# Когда будут файлы narr/den/vika: заменить ('est',...) на реальные куски (файл, a, b) и word-тайминги из creative_get_flow_run_status.
import json,os
def est(text,start,rate=0.4,lead=0.0):
    """равномерная раскладка слов по длине (пока нет настоящего голоса)"""
    ws=text.replace('|',' ').split(' ');L=[max(2,len(w.strip('*«»—…,.!?:')))for w in ws];tot=sum(L);dur=len(ws)*rate+0.2
    t=start;times=[]
    for l in L:times.append(round(t,3));t+=dur*l/tot
    return times,round(start+dur,2)
SEG=[ # (кто, текст строк, старт) — кто: narr/den/vika = расчёт; stas = реальный файл
 ('den',['«ОТДАЙ *ТЕЛЕФОН.»'],0.3),
 ('narr',['ТЫ ПРЯЧЕШЬ ТЕЛЕФОН|ЗА *СПИНУ.','ВИКА ТОЖЕ ВИДЕЛА|*СООБЩЕНИЕ.'],1.9),
 ('den',['«НИКТО НИКУДА НЕ *ИДЁТ.|ДО УТРА.»'],6.0),
 ('stas',None,8.7),
 ('narr',['ОСТАЁТСЯ *ОКНО.','ВЫ ВЫЛЕЗАЕТЕ НА КРЫШУ.','ВНИЗУ ВМЕСТО ДВОРА —|*РЕКА.'],11.7),
 ('narr',['ПРАВИЛО *ПЕРВОЕ:|НЕ ВХОДИ В БЫСТРУЮ ВОДУ.','ПЯТНАДЦАТЬ САНТИМЕТРОВ ТЕЧЕНИЯ|*СБИВАЮТ С НОГ.','ИДИ ТАМ, ГДЕ ТИХО,|И ПРОВЕРЯЙ ДНО *ПАЛКОЙ.'],16.3),
 ('vika',['«СТОЙ! *ПРОВОД!»'],25.3),
 ('narr',['ПРАВИЛО *ВТОРОЕ:|УВИДЕЛ ОБОРВАННЫЙ ПРОВОД —|НЕ ПОДХОДИ.','ВОДА РЯДОМ С НИМ|БЬЁТ *ТОКОМ.','ОБХОДИ ШАГОВ|ЗА *ДВАДЦАТЬ.'],27.0),
 ('narr',['ДВАДЦАТЬ МИНУТ ВВЕРХ.','ТЫ ОБОРАЧИВАЕШЬСЯ:|НА ЧЕРДАКЕ ГОРИТ *ФОНАРИК.'],34.5),
 ('narr',['НА ВЕРШИНЕ ТЕЛЕФОН|ЛОВИТ СЕТЬ.','СООБЩЕНИЕ С НОМЕРА *ДЭНА.'],38.8),
 ('den',['«СТАС У МЕНЯ.','ВЕРНИТЕСЬ ДО РАССВЕТА.','*ОДНИ.»'],42.9),
 ('vika',['«СМОТРИ… КТО-ТО|*ПОДНИМАЕТСЯ К НАМ.»'],46.5),
]
lines=[];place=[];talk={'den':[],'vika':[],'stas':[]}
for who,ls,start in SEG:
    if who=='stas':
        a,b,sh=0.08,2.72,start-0.08;place.append(['stas',a,b,round(sh,3),'S'])
        lines.append([start,round(b+sh,2),'«ОН ПРАВ… ТАМ *ТЕМНО…»',[round(w+sh,3) for w in [0.08,0.32,1.44,1.76]]]);talk['stas'].append([start,round(b+sh,2)]);continue
    t=start;s0=start
    for txt in ls:
        wt,e=est(txt,t);lines.append([wt[0],e,txt,wt]);t=e+0.25
    if who in talk:talk[who].append([s0,round(t-0.25,2)])
END_T=49.3;DUR=round(END_T+3.3,2)
SC=[(0,'A1',1580),(1.8,'A2',1580),(3.9,'A3',1580),(5.8,'A4',1640),(8.6,'A5',1580),(11.5,'A6',1660),(13.6,'A7',1640),
    (16.2,'R1',1680),(23.4,'R1b',1720),(25.2,'A8',1640),(27.0,'R2',1680),(34.4,'A9',1640),(36.6,'A10',1660),(38.7,'A11',1640),
    (42.8,'A12',1720),(46.4,'A13',1580),(47.8,'A14',1660)]
sc=[[t,n] for t,n,y in SC]+[[END_T,'S_END']];sy=[y for t,n,y in SC]+[1180]
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a])
    if w:words.append([round(t,2),w,x,y,c,r])
add(4.2,12,'БАХ!',820,500,'#F2D23A',0.06)        # 0 гром
add(12.4,5,'СКРИП',760,760,'#E8ECF4',-0.05)      # 1 окно
add(25.4,9,'ТРЕСК!',780,560,'#9AD4FF',0.06)      # 2 искры провода
add(35.2,9,'ХРУСТ!',760,620,'#F2D23A',-0.05)     # 3 дерево
add(41.0,5,'ДЗЫНЬ',800,720,'#E8ECF4',0.06)       # 4 сообщение
add(END_T-0.3,22,'!!!',540,420,'#F23B2E',0)      # 5 финал
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc.js','w',encoding='utf-8').write('const SCX='+json.dumps(sc)+';\nconst SYX='+json.dumps(sy)+';\nconst TALK2='+json.dumps(talk)+';\n')
json.dump({'DUR':DUR,'END':END_T,'place':place,'sc':sc,'hits':hits},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR,'lines',len(lines))
