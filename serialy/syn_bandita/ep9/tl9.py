# «Сын бандита» · серия 9 «Мама»: python3 tl9.py && python3 zvuk9.py && python3 build9.py
# Озвучка: флоу z3rj9BmTPFALewdIWa1E — narr (Нури), liza (Alina), boris (Nester Surovy), koval (Maxim), mama (Larisa)
import json
from seg9 import VV as V
lines=[];place=[];talk={}
for f,a,b,T,ls,lk in V:
    sh=T-a;place.append([f,a,b,round(sh,3),lk]);talk.setdefault(f,[]).append([round(T,2),round(b+sh,2)])
    for txt,wt,e in ls:
        assert len(txt.replace('|',' ').split(' '))==len(wt),txt
        lines.append([round(wt[0]+sh,2),round(e+sh,2),txt,[round(w+sh,3) for w in wt]])
END_T=round(V[-1][3]+V[-1][2]-V[-1][1]+2.4,2);DUR=round(END_T+3.2,2)
SC=[(0,'J1',1640),(4.0,'J2',1640),(7.6,'J3',1640),(10.3,'J4',1640),(13.4,'J5',1700),(15.7,'J6',1700),(17.9,'J7',1640),(21.5,'J8',1600),(24.7,'J9',1600),
(28.2,'J10',1640),(29.9,'J11',1640),(32.7,'J12',1640),(35.5,'J13',1640),(38.7,'J14',1640),(41.0,'J15',1600),(42.7,'J16',1600),(44.7,'J17',1600),(46.3,'J18',1600),(48.9,'J19',1640)]
sc=[[a,n] for a,n,y in SC]+[[END_T,'G_END']];sy=[y for a,n,y in SC]+[1180]
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a])
    if w:words.append([round(t,2),w,x,y,c,r])
for h in [(0.25,10,'БУЛЬ!',540,700,'#9AD4FF',-0.05),(8.55,8,'ЦАП!',760,760,'#F2D23A',0.06),(13.6,6,'ПФФ!',540,640,'#E8ECF4',-0.04),(18.9,4,'ТОП',300,520,'#F2D23A',-0.08),(19.5,4,'ТОП',760,560,'#F2D23A',0.08),
 (30.6,5,'СКРИП',760,700,'#E8ECF4',0.06),(36.2,6,'ЩЁЛК',760,640,'#F2D23A',-0.06),(43.0,6,'ШУРХ',300,600,'#E8ECF4',-0.05)]:add(*h)
add(END_T-0.3,22,'!!!',540,420,'#F23B2E',0)
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc9.js','w',encoding='utf-8').write('const SC8='+json.dumps(sc)+';\nconst SY8='+json.dumps(sy)+';\nconst TALK8='+json.dumps(talk)+';\n')
json.dump({'DUR':DUR,'END':END_T,'place':place,'sc':sc,'hits':hits,'talk':talk},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR,'END',END_T)
