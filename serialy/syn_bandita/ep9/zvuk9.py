# Звук + липсинк: python3 zvuk9.py → mix.wav, mix.mp3, lip.json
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
# тёмный дрон, под водой — глухо
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.11*t)*0.5)*a for f,a in [(43.6,0.5),(65.4,0.35),(87.3,0.3),(103.8,0.2)]);dr*=0.08*(t<END+0.2);L+=dr;R+=dr
uw=lp(noise(N),0.006)*seg(0,ST['J5']+0.1,0.05,0.2);L+=uw*0.7;R+=uw*0.7
for k in range(60):n=int(0.08*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*rng.uniform(300,900)*(1+bt*4)*bt)*np.hanning(n),rng.uniform(0,ST['J5']),0.035)
# над водой: плеск у свай, ветер
water=lp(noise(N),0.03)*0.3*seg(ST['J5'],ST['J12'],0.1,0.5);L+=water;R+=water*0.8
wind=lp(noise(N),0.01)*0.3*(0.6+0.4*np.sin(2*np.pi*0.25*t))*seg(ST['J5'],END,0.3,0.3);L+=wind*0.7;R+=wind*0.8
for k in np.arange(ST['J5'],ST['J12'],0.9):n=int(0.25*SR);bt=np.arange(n)/SR;add(lp(noise(n),0.2)*np.sin(np.pi*bt/0.25),k+rng.uniform(0,0.4),0.08,rng.uniform(-0.5,0.5))
# гул прожектора и мотор катера вдали
hm=(np.sin(2*np.pi*100*t)+0.5*np.sin(2*np.pi*200*t))*seg(0,ST['J11'],0.2,0.5);L+=hm*0.012;R+=hm*0.012
kat=lp(np.sign(np.sin(2*np.pi*50*t))*0.6+lp(noise(N),0.1)*0.6,0.2)*seg(ST['J5'],ST['J11'],0.5,1.5);L+=kat*0.05;R+=kat*0.07
# 0 БУЛЬ — погружение
boom(H[0],0.8,45,0.4);n=int(1.0*SR);add(lp(noise(n),0.25)*env(n,0.005,0.3),H[0],0.5)
# 1 ЦАП — хватает за куртку
n=int(0.08*SR);add(lp(noise(n),0.3)*env(n,0.001,0.03),H[1],0.6);boom(H[1],0.4,70,0.1)
# 2 ПФФ — выныривание: всплеск + вдох
n=int(0.6*SR);add(hp(noise(n),0.3)*env(n,0.005,0.15),H[2],0.45);n=int(0.5*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.6)*np.sin(np.pi*bt/0.5)**2,H[2]+0.25,0.25)
# 3-4 ТОП — шаги по доскам над головой (гулко)
for k in [H[3],H[4],H[4]+0.6,H[4]+1.2,ST['J8']+0.3,ST['J8']+0.9]:boom(k,0.35,90,0.08);step(k,0.2)
# удаляющиеся шаги
for i,k in enumerate(np.arange(ST['J10']+0.1,ST['J11'],0.4)):boom(k,0.25*(1-i/5),90,0.08)
# луч фонаря: гудение
# 5 СКРИП — ржавая лестница
for k in [H[5],H[5]+0.8,H[5]+1.6]:n=int(0.5*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(380+160*np.sin(2*np.pi*9*bt))*bt)*hp(noise(n),0.1)*np.sin(np.pi*bt/0.5),k,0.25)
# 6 ЩЁЛК — дверь машины
n=int(0.05*SR);add(hp(noise(n),0.5)*env(n,0.001,0.01),H[6],0.7);boom(H[6],0.5,120,0.06)
n=int(0.8*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(240+80*bt)*bt)*hp(noise(n),0.15)*np.sin(np.pi*bt/0.8),H[6]+0.15,0.15)
# 7 ШУРХ — капюшон
n=int(0.45*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.4)*np.sin(np.pi*bt/0.45),H[7],0.3)
# мамина тема: музыкальная шкатулка
for i,f in enumerate([659.3,587.3,523.3,493.9,523.3,587.3,659.3,784]):
    at=ST['J16']+0.4+i*0.5;n=int(1.6*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(2*np.pi*3*f*bt))*np.exp(-bt*2.5),at,0.05);add((np.sin(2*np.pi*f*bt))*np.exp(-bt*2.5),at+0.25,0.015)
# финал: сердцебиение и удар
for at in np.arange(ST['J19']+0.2,H[8]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.65*g)
boom(ST['J19']+0.05,0.8,38,0.5)
boom(H[8],1.0,40,0.6);n=int(2*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*880*bt)+np.sin(2*np.pi*932*bt))*np.exp(-bt*1.2)*0.5,H[8],0.05)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','liza','koval','boris','mama'] if os.path.exists(f'vo/{f}.wav')}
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
fin=1+1.3*np.clip((t-H[8]+0.05)/0.05,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95) if (np.abs(V)>0).any() else 1;V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
