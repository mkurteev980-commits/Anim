# «Сын бандита» · серия 8 «Прыгай»: python3 tl8.py && python3 zvuk8.py && python3 build8.py
# Озвучка: флоу kTeuVPoSLx5dYFYCwcN5 — narr (Нури), grom (Joker), koval (Maxim), liza (Alina), boris (Nester Surovy)
import json
from seg8 import VV as V
lines=[];place=[];talk={}
for f,a,b,T,ls,lk in V:
    sh=T-a;place.append([f,a,b,round(sh,3),lk]);talk.setdefault(f,[]).append([round(T,2),round(b+sh,2)])
    for txt,wt,e in ls:
        assert len(txt.replace('|',' ').split(' '))==len(wt),txt
        lines.append([round(wt[0]+sh,2),round(e+sh,2),txt,[round(w+sh,3) for w in wt]])
END_T=round(V[-1][3]+V[-1][2]-V[-1][1]+3.8,2);DUR=round(END_T+3.3,2)
SC=[(0,'H1',1700),(1.6,'H2',1600),(3.8,'H3',1600),(6.4,'H4',1600),(8.0,'H5',1600),(10.5,'H6',1600),(12.6,'H7',1700),(15.6,'H8',1720),(17.8,'H9',1720),
(22.6,'H10',1600),(25.4,'H11',1600),(28.3,'H12',1600),(30.5,'H13',1660),(33.9,'H14',1640),(37.2,'H15',1600),(40.5,'H16',1600),(42.6,'H17',1660),(44.3,'H18',1660)]
sc=[[a,n] for a,n,y in SC]+[[END_T,'G_END']];sy=[y for a,n,y in SC]+[1180]
hits=[];words=[]
def add(t,a,w=None,x=540,y=420,c='#F2D23A',r=0):
    hits.append([round(t,2),a])
    if w:words.append([round(t,2),w,x,y,c,r])
for h in [(1.0,4,'ТЫК',760,1150,'#F2D23A',-0.05),(13.4,4,'ШУРХ',300,700,'#E8ECF4',-0.06),(18.6,9,'БАХ!',760,560,'#F23B2E',0.06),(23.0,8,'БУМ',540,520,'#F23B2E',0),
 (26.4,7,'ЦАП!',300,760,'#F2D23A',-0.06),(32.9,12,'ВСПЫШКА',540,420,'#FFFFFF',0.04),(34.0,8,'ВЖЖЖ',780,760,'#E8ECF4',0.06),(45.0,14,'ПЛЮХ!',540,700,'#9AD4FF',-0.05)]:add(*h)
add(END_T-0.3,22,'!!!',540,420,'#F23B2E',0)
open('lines.js','w',encoding='utf-8').write('const LINES=[\n'+''.join(' '+json.dumps(l,ensure_ascii=False)+',\n' for l in lines)+'];\n')
open('hw.js','w',encoding='utf-8').write('const HITS='+json.dumps(hits)+';\nconst WORDS='+json.dumps(words,ensure_ascii=False)+';\n')
open('sc8.js','w',encoding='utf-8').write('const SC8='+json.dumps(sc)+';\nconst SY8='+json.dumps(sy)+';\nconst TALK8='+json.dumps(talk)+';\n')
json.dump({'DUR':DUR,'END':END_T,'place':place,'sc':sc,'hits':hits,'talk':talk},open('place.json','w'),ensure_ascii=False,indent=1)
print('DUR',DUR,'END',END_T)
