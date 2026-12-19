# «Сын бандита» · серия 10 «Финал»: python3 tl10.py && python3 zvuk10.py && python3 build10.py
# Озвучка: флоу B9BGBqenkOEPzNwayYIW — narr (Нури), mama (Larisa), grom (Joker), liza (Alina), boris (Nester Surovy), koval (Maxim)
import json
from seg10 import VV as V
lines=[];place=[];talk={}
for f,a,b,T,ls,lk in V:
    sh=T-a;place.append([f,a,b,round(sh,3),lk]);talk.setdefault(f,[]).append([round(T,2),round(b+sh,2)])
    for txt,wt,e in ls:
        assert len(txt.replace('|',' ').split(' '))==len(wt),txt
        lines.append([round(wt[0]+sh,2),round(e+sh,2),txt,[round(w+sh,3) for w in wt]])
END_T=round(V[-1][3]+V[-1][2]-V[-1][1]+2.2,2);DUR=round(END_T+4.2,2)
SC=[(0,'K1',1640),(3.1,'K2',1640),(6.6,'K3',1640),(9.1,'K4',1640),(11.4,'K5',1600),(13.6,'K6',1640),(15.2,'K7',1700),(17.0,'K8',1640),(18.4,'K9',1640),
(20.6,'K10',1640),(22.6,'K11',1640),(24.4,'K12',1600),(26.9,'K13',1640),(28.0,'K14',1640),(29.9,'K15',1700),(32.3,'K16',1640),(35.5,'K17',1640),(38.5,'K18',1640),
(40.8,'K19',1600),(42.9,'K20',1640),(45.1,'K21',1640),(47.5,'K22',1640),(50.0,'K23',1640),(52.0,'K24',1600),(54.2,'K25',1640),(57.5,'K26',1700),(61.1,'K27',1640)]
sc=[[a,n] for a,n,y in SC]+[[END_T,'G_END']];sy=[y for a,n,y in SC]+[1180]
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a])
    if w:words.append([round(t,2),w,x,y,c,r])
for h in [(24.6,12,'ВИЗГ!',540,560,'#F2D23A',-0.06),(28.25,6,'ЩЁЛК',760,600,'#F2D23A',0.06),(30.05,7,'ХЛОП',300,700,'#E8ECF4',-0.06),
 (41.0,3,'ПИК',760,560,'#F23B2E',0.05),(45.3,6,'ВИУ-ВИУ',540,520,'#7AB0FF',-0.04),(52.95,8,'ПЛЮХ!',540,700,'#C8A070',0.05),(56.3,3,'СКРИП',760,640,'#E8ECF4',0.06)]:add(*h)
add(END_T+0.05,14)
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc10.js','w',encoding='utf-8').write('const SC8='+json.dumps(sc)+';\nconst SY8='+json.dumps(sy)+';\nconst TALK8='+json.dumps(talk)+';\n')
json.dump({'DUR':DUR,'END':END_T,'place':place,'sc':sc,'hits':hits,'talk':talk},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR,'END',END_T)
