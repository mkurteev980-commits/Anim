# «Сын бандита» · серия 13 «Финал»: python3 tl13.py && python3 zvuk13.py && python3 build13.py
# Озвучка: флоу lvOAniB4miBMkcUQi3mF — narr (Нури), koval (Maxim), mama (Larisa), liza (Alina), grom (Joker), ofic (Pavel)
import json
from seg13 import VV as V
lines=[];place=[];talk={}
for f,a,b,T,ls,lk in V:
    sh=T-a;place.append([f,a,b,round(sh,3),lk]);talk.setdefault(f,[]).append([round(T,2),round(b+sh,2)])
    for txt,wt,e in ls:
        assert len(txt.replace('|',' ').split(' '))==len(wt),txt
        lines.append([round(wt[0]+sh,2),round(e+sh,2),txt,[round(w+sh,3) for w in wt]])
END_T=round(V[-1][3]+V[-1][2]-V[-1][1]+2.2,2);DUR=round(END_T+4.2,2)
SC=[(0,'L1',1640),(2.9,'L2',1640),(5.0,'L3',1700),(7.7,'L4',1640),(10.1,'L5',1640),(12.3,'L6',1640),(14.5,'L7',1600),(16.9,'L8',1640),(18.3,'L9',1640),
(19.8,'L10',1640),(21.9,'L10b',1640),(23.8,'L11',1700),(26.2,'L12',1600),(30.4,'L13',1640),(33.0,'L14',1700),(37.4,'L15',1640),(39.9,'L16',1700),(43.3,'L17',1700),(46.3,'L18',1640),(48.4,'L19',1700)]
sc=[[a,n] for a,n,y in SC]+[[END_T,'G_END']];sy=[y for a,n,y in SC]+[1180]
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a])
    if w:words.append([round(t,2),w,x,y,c,r])
for h in [(5.75,7,'ШЛЁП',300,1300,'#C8A070',-0.05),(14.6,3,'ПИК',780,560,'#F23B2E',0.05),(17.15,6,'ЩЁЛК',760,700,'#E8ECF4',0.05),
 (27.8,3,'ДЗЫНЬ',760,480,'#F2D23A',-0.05),(35.0,4,'КЛАЦ',250,620,'#E8ECF4',-0.06),(35.7,4,'КЛАЦ',540,560,'#E8ECF4',0.05),(36.5,4,'КЛАЦ',820,620,'#E8ECF4',-0.04),
 (37.55,6,'ВИУ-ВИУ',540,480,'#7AB0FF',-0.04)]:add(*h)
add(END_T+0.05,14)
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc13.js','w',encoding='utf-8').write('const SC8='+json.dumps(sc)+';\nconst SY8='+json.dumps(sy)+';\nconst TALK8='+json.dumps(talk)+';\n')
json.dump({'DUR':DUR,'END':END_T,'place':place,'sc':sc,'hits':hits,'talk':talk},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR,'END',END_T)
