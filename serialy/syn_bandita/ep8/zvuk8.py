# Звук + липсинк: python3 zvuk8.py → mix.wav, mix.mp3, lip.json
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
# тёмный бит + дрон
for k in np.arange(0,END,0.5):
    n=int(0.3*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(52-30*bt)*bt)*env(n,0.002,0.08),k,0.09 if int(k*2)%2==0 else 0.05)
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.11*t)*0.5)*a for f,a in [(43.6,0.5),(65.4,0.35),(87.3,0.3),(103.8,0.2)]);dr*=0.08*(t<END+0.2);L+=dr;R+=dr
wind=lp(noise(N),0.01)*0.3*(0.6+0.4*np.sin(2*np.pi*0.25*t))*(t<ST['H18']+0.7);L+=wind*0.9;R+=wind
water=lp(noise(N),0.03)*0.28*(t<ST['H18']+0.7);L+=water;R+=water*0.8
# мотор лодки (тихо) до катера
eng=lp((np.sign(np.sin(2*np.pi*44*t))*0.5+lp(noise(N),0.08)*0.6),0.15)*seg(0,ST['H14'],0.3,0.5);L+=eng*0.06;R+=eng*0.06
# телефонный фон: тихий гул в трубке на планах бати
hum=np.sin(2*np.pi*425*t)*0.0*(t<0)
# пианино на паспорте
for i,f in enumerate([440,415.3,392,349.2,329.6,349.2]):
    at=ST['H9']+0.9+i*0.55;n=int(1.4*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(2*np.pi*2*f*bt))*np.exp(-bt*3),at,0.05)
# 0 ТЫК — касание экрана
n=int(0.05*SR);add(hp(noise(n),0.5)*env(n,0.001,0.01),H[0],0.3);n=int(0.2*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*1400*bt)*np.exp(-bt*25),H[0],0.06)
# 1 ШУРХ под сиденьем
for k in range(4):n=int(0.3*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.35)*np.sin(np.pi*bt/0.3),H[1]+k*0.5,0.14)
# 2 БАХ — печать
boom(H[2],0.8,80,0.12);n=int(0.06*SR);add(lp(noise(n),0.5)*env(n,0.001,0.02),H[2],0.5)
# 3 БУМ — Коваль бледнеет
boom(H[3],0.9,42,0.5)
# 4 ЦАП — Коваль тянется
n=int(0.08*SR);add(lp(noise(n),0.25)*env(n,0.001,0.02),H[4],0.5);n=int(0.3*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.2)*np.sin(np.pi*bt/0.3)**2,H[4]-0.15,0.25)
# 5 ВСПЫШКА прожектора: щелчок реле + гудение
n=int(0.05*SR);add(hp(noise(n),0.5)*env(n,0.001,0.01),H[5],0.6);boom(H[5],0.6,55,0.2)
hm=(np.sin(2*np.pi*100*t)+0.5*np.sin(2*np.pi*200*t))*seg(H[5],ST['H18']+0.7,0.2,0.3);L+=hm*0.015;R+=hm*0.015
# 6 ВЖЖЖ — катер подлетает: мощный мотор + сирена
kat=lp(np.sign(np.sin(2*np.pi*(55+20*np.clip((t-H[6]+1)/2,0,1))*t))*0.6+lp(noise(N),0.1)*0.6,0.2)*seg(H[6]-1.0,ST['H18']+0.7,1.0,0.3);L+=kat*0.14;R+=kat*0.16
sr=np.sin(2*np.pi*np.cumsum(700+300*np.sign(np.sin(2*np.pi*2.5*t)))/SR)*seg(H[6],ST['H16'],0.3,0.5);L+=sr*0.03;R+=sr*0.035
# 7 ПЛЮХ — прыжок в воду, потом глухо под водой
boom(H[7],1.0,50,0.3);n=int(1.2*SR);add(lp(noise(n),0.3)*env(n,0.005,0.35),H[7],0.7)
uw=lp(noise(N),0.006)*seg(H[7]+0.1,END+0.5,0.1,0.5);L+=uw*0.6;R+=uw*0.6
for k in range(20):n=int(0.08*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*rng.uniform(300,900)*(1+bt*4)*bt)*np.hanning(n),H[7]+0.3+k*0.07,0.05)
# финал: сердцебиение и удар
for at in np.arange(ST['H16']+0.3,H[8]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.65*g)
boom(H[8],1.0,40,0.6);n=int(2*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*880*bt)+np.sin(2*np.pi*932*bt))*np.exp(-bt*1.2)*0.5,H[8],0.05)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','liza','koval','grom','boris'] if os.path.exists(f'vo/{f}.wav')}
mb,ma=butter(2,[250/(SR/2),2600/(SR/2)],'band')
V=np.zeros(N);LIP={k:[0.0]*(int(D*30)+2) for k in 'KGLB'}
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
fin=1+1.3*np.clip((t-H[8]+0.05)/0.05,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95) if (np.abs(V)>0).any() else 1;V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
