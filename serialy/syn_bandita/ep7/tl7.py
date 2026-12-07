# «Сын бандита» · серия 7 «Не всё»: python3 tl7.py && python3 zvuk7.py && python3 build7.py
# Озвучка: флоу CdwgJEBVRt4LZnYDlNFN — narr (Нури), liza (Alina), koval (Maxim - Premium Baritone)
import json
from seg7 import VV as V
lines=[];place=[];talk={}
for f,a,b,T,ls,lk in V:
    sh=T-a;place.append([f,a,b,round(sh,3),lk]);talk.setdefault(f,[]).append([round(T,2),round(b+sh,2)])
    for txt,wt,e in ls:
        assert len(txt.replace('|',' ').split(' '))==len(wt),txt
        lines.append([round(wt[0]+sh,2),round(e+sh,2),txt,[round(w+sh,3) for w in wt]])
END_T=round(V[-1][3]+V[-1][2]-V[-1][1]+0.6,2);DUR=round(END_T+3.3,2)
SC=[(0,'G1',1640),(2.2,'G2',1600),(4.0,'G3',1600),(5.8,'G4',1660),(7.3,'G5',1720),(8.8,'G6',1700),(12.5,'G7',1600),(14.5,'G8',1600),(16.6,'G9',1660),(18.7,'G10',1600),
(20.6,'G11',1660),(23.0,'G12',1640),(25.6,'G13',1720),(27.6,'G14',1700),(30.5,'G15',1600),(33.0,'G16',1700),(35.4,'G17',1640),(37.0,'G18',1660),(38.8,'G19',1600),(41.4,'G20',1600),
(43.9,'G21',1700),(46.3,'G22',1700),(48.8,'G23',1600)]
sc=[[a,n] for a,n,y in SC]+[[END_T,'G_END']];sy=[y for a,n,y in SC]+[1180]
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a])
    if w:words.append([round(t,2),w,x,y,c,r])
for h in [(0.9,4,'ВИУ-ВИУ',760,520,'#5A8AFF',0.05),(4.1,8,'ЦАП!',300,760,'#F2D23A',-0.06),(6.4,4,'ШУРХ',800,600,'#E8ECF4',0.06),(16.9,8,'ХЛОП!',760,560,'#F2D23A',0.05),
 (20.7,6,'ВЖУХ',540,520,'#E8ECF4',-0.05),(25.9,4,'ШУРХ',300,600,'#E8ECF4',-0.06),(29.9,10,'БУМ',540,520,'#F23B2E',0),(35.8,12,'ВРРРУМ!',540,560,'#F2D23A',-0.04),
 (37.2,7,'ПЛЕСК',780,1250,'#9AD4FF',0.06),(44.2,5,'ВЖЖ-ВЖЖ',760,820,'#9AD4FF',0.07),(46.4,6,'ДЗЫНЬ',760,420,'#9AD4FF',-0.06)]:add(*h)
add(END_T-0.3,22,'!!!',540,420,'#F23B2E',0)
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc7.js','w',encoding='utf-8').write('const SC7='+json.dumps(sc)+';\nconst SY7='+json.dumps(sy)+';\nconst TALK7='+json.dumps(talk)+';\n')
json.dump({'DUR':DUR,'END':END_T,'place':place,'sc':sc,'hits':hits,'talk':talk},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR,'END',END_T)
