# Звук + липсинк: python3 zvuk13.py → mix.wav, mix.mp3, lip.json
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


# дрон до рассвета
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.11*t)*0.5)*a for f,a in [(43.6,0.5),(65.4,0.35),(87.3,0.3),(103.8,0.2)]);dr*=0.08*seg(0,ST['L17'],0.5,1.5);L+=dr;R+=dr
# дождь + стук по крыше в салоне
rn=hp(noise(N),0.3)*0.5+lp(noise(N),0.05)*0.3;rn*=seg(0,ST['L17'],0.3,1.2);L+=rn*0.18;R+=rn*0.16
for k in range(400):
    at=rng.uniform(0,ST['L17']);n=int(0.01*SR);add(hp(noise(n),0.5)*env(n,0.0005,0.004),at,0.05,rng.uniform(-0.8,0.8))
# моторы на холостом
idle=lp(np.sign(np.sin(2*np.pi*26*t)),0.05)*seg(0,ST['L17'],0.4,1.0);L+=idle*0.05;R+=idle*0.05
# сердцебиение — пока Коваль говорит
for at in np.arange(ST['L9'],ST['L14'],0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.5*g)
# 0 ШЛЁП — колени в грязь
n=int(0.4*SR);add(lp(noise(n),0.12)*env(n,0.003,0.1),H[0],0.8);boom(H[0],0.5,70,0.12)
# 1 ПИК — эфир
n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*1320*bt)*np.hanning(n),H[1],0.25)
# 2 ЩЁЛК — дверь
for d in [0,0.07]:n=int(0.04*SR);add(hp(noise(n),0.6)*env(n,0.0005,0.006),H[2]+d,0.7)
boom(H[2]+0.07,0.25,150,0.05)
# 3 ДЗЫНЬ — уведомления пачкой
for i in range(9):
    n=int(0.15*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(1760+i*90)*bt)*np.exp(-bt*25),H[3]+i*0.22,0.12,rng.uniform(-0.6,0.6))
# 4-6 КЛАЦ — оружие вниз
for j in [4,5,6]:
    for d in [0,0.05]:n=int(0.05*SR);add(hp(noise(n),0.5)*env(n,0.0005,0.01),H[j]+d,0.6,[-0.6,0,0.6][j-4])
# 7 ВИУ-ВИУ — сирены
for i,(pan,ph) in enumerate([(-0.7,0),(0.7,0.4),(0,0.8)]):
    m=seg(H[7]+i*0.3,ST['L17'],0.6,1.0);fr=np.where(((t*1.4+ph)%1)<0.5,700,950);fr=lp(fr.astype(float),0.002);s=np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR))*0.5;s=lp(s,0.2)*m
    L+=s*0.06*(1-max(pan,0));R+=s*0.06*(1+min(pan,0))
# рассвет: птицы, светлая тема, пэд
for k in range(22):
    at=rng.uniform(ST['L17'],END+3);n=int(0.12*SR);bt=np.arange(n)/SR;f0=rng.uniform(2400,4200);add(np.sin(2*np.pi*(f0+1500*np.sin(2*np.pi*18*bt))*bt)*np.hanning(n),at,0.05,rng.uniform(-0.6,0.6))
mel=[659.3,784,880,784,659.3,587.3,659.3,784,659.3,587.3,523.3,587.3,659.3,523.3,659.3,784,880]
for i,f in enumerate(mel):
    at=ST['L17']+0.3+i*0.55;n=int(1.8*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(2*np.pi*3*f*bt))*np.exp(-bt*2.2),at,0.06);add(np.sin(2*np.pi*f*bt)*np.exp(-bt*2.2),at+0.27,0.018)
pad=sum(np.sin(2*np.pi*f*t)*a for f,a in [(130.8,0.4),(164.8,0.3),(196,0.3),(261.6,0.2)])*seg(ST['L17'],D,1.5,1.0);L+=pad*0.05;R+=pad*0.05
boom(H[8],0.9,40,0.7);n=int(3*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [261.6,329.6,392,523.3])*np.exp(-bt*0.9)*0.25,H[8],0.18)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','koval','mama','liza','grom','ofic'] if os.path.exists(f'vo/{f}.wav')}
mb,ma=butter(2,[250/(SR/2),2600/(SR/2)],'band')
V=np.zeros(N);LIP={k:[0.0]*(int(D*30)+2) for k in 'KGLBMO'}
for f,a,b,sh,lk in PJ['place']:
    if f not in VO:continue
    x=VO[f][int(a*SR):int(b*SR)+int(0.08*SR)].copy();x/=max(1e-6,np.abs(VO[f]).max());k=int(0.02*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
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

pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95) if (np.abs(V)>0).any() else 1;V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
