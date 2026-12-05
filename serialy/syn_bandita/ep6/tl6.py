# «Сын бандита» · серия 6 «Причал»: python3 tl6.py && python3 zvuk6.py && python3 build6.py
# Голосов пока нет (кончились кредиты) — РАСЧЁТНЫЕ тайминги est(). Тексты для озвучки — STATUS.md.
import json
def est(text,start,rate=0.4):
    ws=text.replace('|',' ').split(' ');L=[max(2,len(w.strip('*«»—…,.!?:')))for w in ws];tot=sum(L);dur=len(ws)*rate+0.2
    t=start;times=[]
    for l in L:times.append(round(t,3));t+=dur*l/tot
    return times,round(start+dur,2)
SEG=[
 ('narr',['БАТЯ ВЫХОДИТ НА СВЕТ.','ЗА СПИНОЙ *ЛЯЗГАЮТ ВОРОТА —|БОРИС ОТРЕЗАЛ ВЫХОД.']),
 ('grom',['«ДУМАЕШЬ, Я ЕЁ *УКРАЛ?','Я ЕЁ *ПРЯЧУ.»']),
 ('narr',['ОН БРОСАЕТ ТЕБЕ *ПАПКУ.','ВНУТРИ ФОТО:|КОВАЛЬ БЕРЁТ *ДЕНЬГИ.']),
 ('grom',['«ЛИЗА ЭТО *ВИДЕЛА.','ТЕПЕРЬ КОВАЛЬ ХОЧЕТ|ЕЁ *УБРАТЬ.','А МЕНЯ — *СДАТЬ.»']),
 ('liza',['«МАКС… ОН ГОВОРИТ *ПРАВДУ.»']),
 ('narr',['И ТУТ ПОРТ ЗАЛИВАЕТ|*СИНИМ СВЕТОМ.']),
 ('boris',['«ШЕФ! *КОВАЛЬ!|ТРИ МАШИНЫ!»']),
 ('grom',['«ДЕРЖИ *КЛЮЧИ.','ЛОДКА У ТРЕТЬЕГО КРАНА.','УВОЗИ ЕЁ. *БЫСТРО!»']),
 ('narr',['ВЫ БЕЖИТЕ ПО *ПРИЧАЛУ.','ЗА СПИНОЙ КРИКИ|И ЗВОН *СТЕКЛА.']),
 ('narr',['ЛОДКА НА МЕСТЕ.','ТЫ ПРЫГАЕШЬ ПЕРВЫМ…|И *ЗАМИРАЕШЬ.','НА КОРМЕ|КТО-ТО *СИДИТ.']),
 ('koval',['«САДИСЬ, МАКС.','ОТЕЦ РАССКАЗАЛ ТЕБЕ|*НЕ ВСЁ.»']),
]
GAP={6:0.9,8:0.5,9:0.6,10:0.9}
lines=[];talk={};segs=[];t=0.4
for i,(who,ls) in enumerate(SEG):
    t+=GAP.get(i,0.35) if i else 0;s0=t
    for txt in ls:
        wt,e=est(txt,t);lines.append([wt[0],e,txt,wt]);t=e+0.22
    t-=0.22;talk.setdefault(who,[]).append([round(s0,2),round(t,2)]);segs.append((who,round(s0,2),round(t,2)))
for s in segs:print(s)
END_T=round(t+0.5,2);DUR=round(END_T+3.3,2)
import sys
SC=json.load(open('sc_plan.json')) if len(sys.argv)<2 else []
sc=[[a,n] for a,n,y in SC]+[[END_T,'F_END']];sy=[y for a,n,y in SC]+[1180]
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a])
    if w:words.append([round(t,2),w,x,y,c,r])
H=json.load(open('hits_plan.json')) if len(sys.argv)<2 else []
for h in H:add(*h)
add(END_T-0.3,22,'!!!',540,420,'#F23B2E',0)
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc6.js','w',encoding='utf-8').write('const SC6='+json.dumps(sc)+';\nconst SY6='+json.dumps(sy)+';\nconst TALK6='+json.dumps(talk)+';\n')
json.dump({'DUR':DUR,'END':END_T,'place':[],'sc':sc,'hits':hits,'talk':talk},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR,'END',END_T)
