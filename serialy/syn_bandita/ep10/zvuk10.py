# Звук + липсинк: python3 zvuk10.py → mix.wav, mix.mp3, lip.json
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

S2=lambda n:sorted(PJ['sc'],key=lambda x:x[0])
# дрон: тревожный до кладбища
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.11*t)*0.5)*a for f,a in [(43.6,0.5),(65.4,0.35),(87.3,0.3),(103.8,0.2)]);dr*=0.08*seg(0,ST['K25'],0.5,1.5);L+=dr;R+=dr
# мотор в салоне + шорох шин
eng=lp(np.sign(np.sin(2*np.pi*38*t))*0.5+lp(noise(N),0.05)*0.8,0.06)*seg(0,ST['K12']+0.4,0.5,0.2);L+=eng*0.16;R+=eng*0.16
tyre=lp(noise(N),0.02)*seg(0,ST['K12']+0.4,0.5,0.2);L+=tyre*0.25;R+=tyre*0.25
# флешбек: глухо, тиканье часов, удары по лапам
for k in np.arange(ST['K6'],ST['K8'],0.5):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.008),k,0.12)
for k in np.arange(ST['K7']+0.17,ST['K8'],0.698):boom(k,0.35,110,0.05);n=int(0.06*SR);add(lp(noise(n),0.4)*env(n,0.001,0.02),k,0.4)
# ночная дорога: ветер, холостой ход
wind=lp(noise(N),0.01)*0.3*(0.6+0.4*np.sin(2*np.pi*0.25*t))*seg(ST['K12'],ST['K25'],0.3,0.8);L+=wind*0.8;R+=wind*0.7
idle=lp(np.sign(np.sin(2*np.pi*24*t)),0.05)*seg(ST['K13'],ST['K25'],0.4,0.6);L+=idle*0.05;R+=idle*0.05
# сердцебиение — противостояние
for at in np.arange(ST['K14']+0.1,ST['K21'],0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.5*g)
# 0 ВИЗГ — тормоза
n=int(1.4*SR);bt=np.arange(n)/SR;x=noise(n);sq=np.sin(2*np.pi*(1900+300*np.sin(2*np.pi*7*bt))*bt)*0.6+hp(x,0.5)*0.4;add(sq*env(n,0.01,0.6),H[0],0.35);boom(H[0]+1.1,0.5,60,0.2)
# 1 ЩЁЛК — затвор
for d in [0,0.09]:n=int(0.04*SR);add(hp(noise(n),0.6)*env(n,0.0005,0.006),H[1]+d,0.8)
boom(H[1]+0.09,0.25,180,0.03)
# 2 ХЛОП — дверь
boom(H[2],0.6,90,0.1);n=int(0.08*SR);add(lp(noise(n),0.3)*env(n,0.001,0.03),H[2],0.6)
# 3 ПИК — запись
n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*1320*bt)*np.hanning(n),H[3],0.25)
# 4 ВИУ-ВИУ — сирены со всех сторон
for i,(pan,ph) in enumerate([(-0.7,0),(0.7,0.4),(0,0.8)]):
    m=seg(H[4]+i*0.3,ST['K25'],0.6,1.0);fr=np.where(((t*1.4+ph)%1)<0.5,700,950);fr=lp(fr.astype(float),0.002);s=np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR))*0.5;s=lp(s,0.2)*m
    L+=s*0.06*(1-max(pan,0));R+=s*0.06*(1+min(pan,0))
# 5 ПЛЮХ — пистолет в грязь
n=int(0.5*SR);add(lp(noise(n),0.12)*env(n,0.003,0.12),H[5],0.8);boom(H[5],0.5,70,0.12)
# 6 СКРИП — винты таблички
for d in [0,0.5]:n=int(0.4*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(520+200*np.sin(2*np.pi*11*bt))*bt)*hp(noise(n),0.1)*np.sin(np.pi*bt/0.4),H[6]+d,0.12)
# рассвет: птицы
for k in range(26):
    at=rng.uniform(ST['K25'],END+3);n=int(0.12*SR);bt=np.arange(n)/SR;f0=rng.uniform(2400,4200);add(np.sin(2*np.pi*(f0+1500*np.sin(2*np.pi*18*bt))*bt)*np.hanning(n),at,0.05,rng.uniform(-0.6,0.6))
# мамина тема (шкатулка) — теперь светлая, с пэдом
mel=[659.3,784,880,784,659.3,587.3,659.3,784,659.3,587.3,523.3,587.3,659.3,523.3,659.3,784]
for i,f in enumerate(mel):
    at=ST['K25']+0.3+i*0.55;n=int(1.8*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(2*np.pi*3*f*bt))*np.exp(-bt*2.2),at,0.06);add(np.sin(2*np.pi*f*bt)*np.exp(-bt*2.2),at+0.27,0.018)
pad=sum(np.sin(2*np.pi*f*t)*a for f,a in [(130.8,0.4),(164.8,0.3),(196,0.3),(261.6,0.2)])*seg(ST['K25'],D,1.5,1.0);L+=pad*0.05;R+=pad*0.05
# финал: удар и аккорд на «КОНЕЦ»
boom(H[7],0.9,40,0.7);n=int(3*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [261.6,329.6,392,523.3])*np.exp(-bt*0.9)*0.25,H[7],0.18)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','mama','grom','liza','boris','koval'] if os.path.exists(f'vo/{f}.wav')}
mb,ma=butter(2,[250/(SR/2),2600/(SR/2)],'band')
V=np.zeros(N);LIP={k:[0.0]*(int(D*30)+2) for k in 'KGLBM'}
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
