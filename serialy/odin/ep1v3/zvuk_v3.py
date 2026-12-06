# Звук + липсинк: python3 zvuk5.py → mix.wav, mix.mp3, lip.json
import numpy as np,wave,json,subprocess
from scipy.signal import lfilter,butter
PJ=json.load(open('place.json'));SR=44100;D=PJ['DUR'];N=int(SR*D);L=np.zeros(N);R=np.zeros(N);t=np.arange(N)/SR;rng=np.random.default_rng(5)
ST={n:a for a,n in PJ['sc']};H=[h[0] for h in PJ['hits']];END=PJ['END']
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR);n=min(len(sig),N-i)
    if n>0 and i>=0:L[i:i+n]+=sig[:n]*g*(1-max(pan,0));R[i:i+n]+=sig[:n]*g*(1+min(pan,0))
def env(n,a,d):e=np.exp(-np.arange(n)/SR/d);ia=max(1,int(a*SR));e[:ia]*=np.linspace(0,1,ia);return e
def lp(x,k):return lfilter([k],[1,k-1],x)
def hp(x,k):return x-lp(x,k)
def noise(n):return rng.normal(size=n)
def seg(a,b,fi=0.3,fo=0.3):return np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1)
def boom(at,g,f0=50,d=0.4):n=int(1.8*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(f0-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.5)*env(n,0.002,d),at,g)
def step(at,g=0.15):n=int(0.09*SR);add(lp(hp(noise(n),0.3),0.5)*env(n,0.001,0.02),at,g)
from scipy.signal import fftconvolve
def bp(x,lo,hi):b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band');return lfilter(b,a,x)
IR=rng.normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR/0.35);IR=lp(IR,0.35);IR/=np.abs(IR).sum()**0.5*8
# ===== МУЗЫКА: низкий пульс-остинато (ускоряется), тёмный дрон, высокий звон в кульминации
ML=np.zeros(N)
def tone(f,dur,a=0.004,d=0.25):n=int(dur*SR);bt=np.arange(n)/SR;return (np.sin(2*np.pi*f*bt)+0.4*np.sin(4*np.pi*f*bt)+0.2*np.sign(np.sin(2*np.pi*f*bt))*0.3)*env(n,a,d)
seq=[41.2,41.2,49.0,41.2,46.2,41.2,55.0,49.0]
tt=1.0;k=0
while tt<66.0:
    bpm=70+50*min(1,tt/60);stp=60/bpm/2
    i=int(tt*SR);x=tone(seq[k%8],0.4);n=min(len(x),N-i);ML[i:i+n]+=x[:n]*(0.5 if tt<14 else 0.8)
    if k%4==0:x=tone(seq[k%8]*4,0.6,0.01,0.4);ML[i:i+min(len(x),N-i)]+=x[:min(len(x),N-i)]*0.15
    tt+=stp;k+=1
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.09*t)*0.6)*a for f,a in [(36.7,0.6),(55,0.4),(73.4,0.3),(77.8,0.2)])*np.clip(t/2,0,1)
ML+=dr*0.25*(t<66.0)
ring=(np.sin(2*np.pi*1760*t)+np.sin(2*np.pi*1771*t))*0.5*seg(49.6,66.0,4.0,0.05)*np.clip((t-49.6)/16,0,1);ML+=ring*0.08
ML=ML+fftconvolve(ML,IR)[:N]*0.5
# выбор: пауза, тихий пульс-тиканье и сердце
for at in np.arange(66.8,D-0.3,0.5):n=int(0.05*SR);ML[int(at*SR):int(at*SR)+n]+=hp(noise(n),0.6)*env(n,0.001,0.01)*0.4
L+=ML*1.2;R+=ML*1.2
# ===== ЭМБИЕНТ: ветер за окном, гул холодильника, капающий кран, подъезд
w=bp(noise(N),150,800)*(0.5+0.4*np.sin(2*np.pi*0.11*t))*0.3;L+=w;R+=w*0.9
hum=np.sin(2*np.pi*50*t)*0.02+np.sin(2*np.pi*100*t)*0.01;L+=hum;R+=hum
for at in np.arange(0.7,D,1.9):n=int(0.08*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(1300-600*bt*10)*bt)*env(n,0.001,0.03),at,0.04,0.6)
# ===== ЗВУКИ-СЛОВА
def knock(at,g):boom(at,g*0.8,60,0.12);n=int(0.15*SR);add(lp(noise(n),0.25)*env(n,0.001,0.03),at,g);n=int(0.5*SR);add(bp(noise(n),2000,5000)*env(n,0.002,0.12),at+0.01,g*0.08)
for i,(h,g) in enumerate([(0,0.7),(1,0.75),(2,0.85)]):knock(H[h],g)
for h in [3,4,5,6]:knock(H[h],0.55)
# ДЁРГ: ручка — металлический лязг много раз
for k2,at in enumerate([27.9,28.3,28.7,29.1,29.5,30.0,30.4]):n=int(0.12*SR);bt=np.arange(n)/SR;add((sum(np.sin(2*np.pi*f*bt) for f in [820,1240,2310])*0.3+bp(noise(n),1500,5000))*env(n,0.001,0.04),at,0.25,0.2);n=int(0.1*SR);add(lp(noise(n),0.3)*env(n,0.001,0.02),at+0.05,0.3)
# СКРЕЖЕТ: металл по металлу 3 с
n=int(3.3*SR);bt=np.arange(n)/SR;f=900+300*np.sin(2*np.pi*3*bt)+120*np.sin(2*np.pi*17*bt);ph=2*np.pi*np.cumsum(f)/SR;x=(np.sin(ph)*0.5+bp(noise(n),2000,7000)*0.8)*(0.5+0.5*np.abs(np.sin(2*np.pi*2.3*bt)))*np.minimum(1,bt/0.1)*np.minimum(1,(3.3-bt)/0.2);add(x,H[8],0.12,0.1)
for h in [9,10,11,12]:knock(H[h],1.0);boom(H[h],0.6,45,0.3)
n=int(0.6*SR);add(bp(noise(n),300,3000)*env(n,0.001,0.15),H[11],0.3)   # ТРЕСК косяка
n=int(0.05*SR);add(bp(noise(n),1500,6000)*env(n,0.0005,0.008),H[13],0.5);n=int(0.4*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [2200,3300])*np.exp(-bt*18)*0.4,H[13]+0.06,0.15)  # ЩЁЛК цепочка
boom(H[14],1.0,50,0.4);n=int(0.3*SR);add(lp(noise(n),0.3)*env(n,0.001,0.06),H[14],0.9);n=int(0.9*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [1900,2700,3600,5200])*np.exp(-bt*6)*0.3,H[14]+0.02,0.2)  # БАХ на цепочку
for at in np.arange(59.7,66.0,0.6):knock(at,0.6);n=int(0.5*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [2400+rng.uniform(-200,200),3500,4700])*np.exp(-bt*9)*0.3,at+0.03,0.12)  # ДЗЫНЬ цепочки
n=int(0.6*SR);add(bp(noise(n),400,4000)*env(n,0.001,0.12),H[18],0.4)
# шаги/шорохи мальчика, перчатка шарит
for at in np.arange(11.6,14.0,0.55):step(at,0.2)
for at in np.arange(49.8,57.4,0.45):n=int(0.25*SR);add(bp(noise(n),800,4000)*np.hanning(n),at+rng.uniform(0,0.1),0.05,0.3)
# финал: сердцебиение на выборе + удар
for at in np.arange(66.2,D-0.4,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.6*g)
boom(H[19],0.9,40,0.6)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','gaz','narr2'] if os.path.exists(f'vo/{f}.wav')}
mb,ma=butter(2,[250/(SR/2),2600/(SR/2)],'band')
V=np.zeros(N);LIP={k:[0.0]*(int(D*30)+2) for k in 'G'}
for f,a,b,sh,lk in PJ['place']:
    if f not in VO:continue
    x=VO[f][int(a*SR):int(b*SR)+int(0.08*SR)].copy();x/=max(1e-6,np.abs(VO[f]).max());k=int(0.02*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
    if f=='gaz':
        gb,ga=butter(2,1700/(SR/2));x=lfilter(gb,ga,x)*1.5;x=x+fftconvolve(x,IR)[:len(x)]*0.35
    i=int((a+sh)*SR);n=min(len(x),N-i);V[i:i+n]+=x[:n]*0.9
    if lk:
        h=SR//30
        for j in range(0,n-h,h):
            fi=int((a+sh)*30)+j//h
            if fi<len(LIP[lk]):LIP[lk][fi]=float(np.sqrt(np.mean(x[j:j+h]**2)))
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fr=int(0.01*SR);ev=np.array([np.abs(V[i:i+fr]).max() for i in range(0,N,fr)]);ev=np.minimum(ev/0.08,1);gv=np.zeros(len(ev));cur=0
up,dn=1-np.exp(-1/4),1-np.exp(-1/35)
for i,v in enumerate(ev):cur+=(v-cur)*(up if v>cur else dn);gv[i]=cur
duck=1-0.7*np.repeat(gv,fr)[:N]
m0=max(np.abs(L).max(),np.abs(R).max());L=L/m0*0.55*duck;R=R/m0*0.55*duck
fin=1+0.6*np.clip((t-H[19]+0.05)/0.05,0,1)+0.5*np.clip((t-H[14]+0.05)/0.05,0,1)*np.clip((H[14]+1.0-t)/0.3,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95) if (np.abs(V)>0).any() else 1;V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
