# «Мамина коллега» · часть 11: тайминги озвучки -> CAPS + микс. Запуск: python3 build11.py && python3 render11.py full
import json,re,numpy as np
from scipy.io import wavfile
SR=44100
W=json.load(open('vo/words.json',encoding='utf-8'))
# (файл, src_a, src_b, T) — где ставим реплику в видео
SEG=[('n',0.24,6.88,0.3),('n',7.44,9.56,7.3),('n',9.893,14.96,9.7),('n',15.792,21.8,15.3),('n',22.24,23.68,21.7),('mom',0.08,2.24,23.4),
     ('n',24.112,29.12,26.0),('teach',0.32,1.92,31.6),('n',29.552,33.88,33.7),('n',34.24,36.84,38.5),('n',37.12,44.0,41.5),('zav',0.22,2.4,48.9)]
RED={'СВЕТА','ЧАТ','ОДИН','СЮРПРИЗ','ПОКАЖИ','МАМЕ','УЧИТЕЛЬНИЦЫ','ДОКАЗАТЕЛЬСТВО','ГОЛОСОМ','НИЧЕГО','ВЗРОСЛОГО','САМА','ЗАВУЧА','СЕМЬЯ','ЖДАЛИ','УВОЗЯТ'}
QUOTE={'mom','teach','zav'}
caps=[]
for f,a,b,T in SEG:
    ws=[w for w in W[f] if w['start']>=a-0.01 and w['end']<=b+0.05 and not w['text'].startswith('[')]
    sh=T-a;chunk=[]
    def flush():
        if not chunk:return
        txt=' '.join(('*' if re.sub(r'[^А-ЯЁA-Z]','',x['text'].upper()) in RED else '')+x['text'].upper() for x in chunk)
        caps.append([round(chunk[0]['start']+sh,3),round(chunk[-1]['end']+sh,3),txt]);chunk.clear()
    for i,w in enumerate(ws):
        chunk.append(w)
        if len(chunk)>=3 or re.search(r'[.!?:»,—]$',w['text']) or w['text']=='—':flush()
    flush()
    if f in QUOTE:
        i0=len(caps)-1
        while i0>0 and caps[i0-1][0]>=T-0.01:i0-=1
        caps[i0][2]='«'+caps[i0][2];caps[-1][2]=caps[-1][2]+'»'
json.dump(caps,open('vo/caps.json','w'),ensure_ascii=False)
TOTAL=54.0;L=int(TOTAL*SR);voice=np.zeros(L)
def load(p):sr,x=wavfile.read(p);x=x.astype(float)/32768;return x if x.ndim==1 else x[:,0]
V={k:load(f'vo/{k}.wav') for k in ['n','mom','teach','zav']}
for f,a,b,T in SEG:
    x=V[f][int((a-0.05)*SR):int((b+0.12)*SR)].copy();k=int(0.01*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
    if f=='teach':  # телефонный фильтр
        from scipy.signal import butter,lfilter;bb,aa=butter(2,[300/(SR/2),3400/(SR/2)],'band');x=lfilter(bb,aa,x)*1.6
    i=int((T-0.05)*SR);voice[i:i+len(x)]+=x[:L-i]
t=np.arange(L)/SR;rng=np.random.default_rng(3);sfx=np.zeros(L)
def add(x,T,g=1.0):i=int(T*SR);n=min(len(x),L-i);sfx[i:i+n]+=x[:n]*g
def env(n,a,d):e=np.ones(n);ka=max(1,int(a*SR));kd=max(1,int(d*SR));e[:ka]=np.linspace(0,1,ka);e[-kd:]*=np.linspace(1,0,kd);return e
def tone(f,d,dec=6):n=int(d*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*f*tt)*np.exp(-tt*dec)
def noise(d):return rng.standard_normal(int(d*SR))
def whoosh(T,d=0.35,g=0.25):n=int(d*SR);x=noise(d);x=np.convolve(x,np.ones(30)/30,'same')*np.sin(np.pi*np.arange(n)/n)**2;add(x,T-0.15,g)
def boom(T,g=0.6,f=48):n=int(1.2*SR);tt=np.arange(n)/SR;add(np.sin(2*np.pi*(f+30*np.exp(-tt*8))*tt)*np.exp(-tt*3),T,g)
# фон: тихий пэд (минор) + тиканье часов на кухне
pad=sum(np.sin(2*np.pi*f*t)*w for f,w in [(110,0.5),(130.8,0.35),(164.8,0.3),(220,0.12)])*(0.6+0.4*np.sin(2*np.pi*0.1*t));sfx+=pad*0.035*(t<51.6)
for T in np.arange(7.3,38.5,1.0):add(tone(2400,0.04,60),T,0.05)
# сирена и мотор в начале
sir=np.sin(2*np.pi*np.cumsum(700+250*np.sign(np.sin(2*np.pi*1.6*t)))/SR)*np.clip(1-t/5,0,1)*(t<5);sfx+=sir*0.05
mot=np.convolve(noise(5.0),np.ones(80)/80,'same')*np.linspace(1,0.2,int(5.0*SR));add(mot,0,0.5)
for T in [4.9,7.3,9.7,15.3,21.7,26.0,31.6,33.7,38.5,41.5,43.5,48.9]:whoosh(T)
boom(5.0,0.5);boom(1.7,0.3,70)
for T in [7.6,8.1]:add(np.sin(2*np.pi*95*np.arange(int(0.35*SR))/SR)*np.sign(np.sin(2*np.pi*14*np.arange(int(0.35*SR))/SR)).clip(0),T,0.25)
for T in [10.0,13.2,14.0]:add(tone(1568,0.25,14)+0.6*tone(2093,0.25,14),T,0.12)
for T in [19.6,28.6,35.4]:boom(T,0.35,90);add(noise(0.12)*env(int(0.12*SR),0.005,0.08),T,0.2)
for T in [20.9,29.9,36.6]:add(tone(880,0.4,5)+tone(1318,0.4,5),T,0.08)
for T in [38.5+i*0.33 for i in range(9)]:add(noise(0.06)*env(int(0.06*SR),0.002,0.05),T,0.12)
add(noise(0.4)*env(int(0.4*SR),0.01,0.3),42.7,0.2)  # дверь
boom(44.6,0.4,60);boom(47.7,0.6,44)
for T in np.arange(48.9,51.5,0.62):
    for o,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);tt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*tt)*tt)*np.exp(-tt*20),T+o,0.55*g)
boom(51.6,0.8,40)
ev=np.convolve(np.abs(voice),np.ones(int(0.08*SR))/int(0.08*SR),'same');duck=1-0.55*np.clip(ev/0.03,0,1)
mix=voice*1.2+sfx*duck;mix*=np.minimum(1,(TOTAL-t)/0.4);mix=np.tanh(mix*1.05);mix=mix/np.abs(mix).max()*0.95
wavfile.write('vo/mix.wav',SR,(np.stack([mix,mix],1)*32767).astype(np.int16));print('caps',len(caps),caps[:3],caps[-2:])
