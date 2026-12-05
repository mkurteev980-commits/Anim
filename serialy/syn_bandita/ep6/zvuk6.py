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
# тёмный бит + дрон (стоп-бит на погоне — частый)
for k in np.arange(0,END,0.5):
    n=int(0.3*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(52-30*bt)*bt)*env(n,0.002,0.08),k,0.10 if int(k*2)%2==0 else 0.06)
for k in np.arange(ST['F12'],ST['F21'],0.25):n=int(0.04*SR);add(hp(noise(n),0.6)*env(n,0.001,0.01),k,0.05)
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.11*t)*0.5)*a for f,a in [(43.6,0.5),(65.4,0.35),(87.3,0.3),(103.8,0.2)]);dr*=0.08*(t<END+0.2);L+=dr;R+=dr
wind=lp(noise(N),0.01)*0.3*(0.6+0.4*np.sin(2*np.pi*0.25*t))*(t<END);L+=wind*0.9;R+=wind
water=lp(noise(N),0.03)*0.25*seg(ST['F18'],END);L+=water;R+=water*0.8
# сирены с F12 до F20
sr=np.sin(2*np.pi*np.cumsum(650+250*np.sin(2*np.pi*0.7*t))/SR)*0.5*seg(ST['F12']+0.2,ST['F21'],0.8,1.0)*np.where(t<ST['F18'],1,0.45);L+=sr*0.06;R+=sr*0.05
# 0 ЛЯЗГ ворот
boom(H[0],0.7,60,0.2);n=int(1.0*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [310,447,612,890])*np.exp(-bt*4)*0.3,H[0],0.25)
# 1 ШЛЁП папки
n=int(0.12*SR);add(lp(noise(n),0.3)*env(n,0.001,0.03),H[1],0.5);n=int(0.4*SR);add(hp(noise(n),0.2)*env(n,0.01,0.1),H[0]+7.3,0.08)
# 2 ШУРХ фото
n=int(0.35*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.4)*np.sin(np.pi*bt/0.35),H[2],0.18)
# 3 ВИУ-ВИУ — сирена громче на ударе
n=int(1.6*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*np.cumsum(700+300*np.sign(np.sin(2*np.pi*2.5*bt)))/SR)*np.hanning(n),H[3],0.12)
# 4 ЗВЯК ключей
for k in range(4):n=int(0.25*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [2300+k*170,3400,4700])*np.exp(-bt*18),H[4]+k*0.05,0.06)
# 5 ЦАП — поймал
n=int(0.08*SR);add(lp(noise(n),0.25)*env(n,0.001,0.02),H[5],0.5);n=int(0.2*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*2900*bt)*np.exp(-bt*20),H[5],0.05)
# 6 ТОП-ТОП бег по доскам
for k in np.arange(ST['F18'],ST['F21'],0.21):n=int(0.12*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(120-60*bt)*bt)+lp(noise(n),0.3)*0.4)*env(n,0.002,0.04),k,0.22 if ST['F18']<k<ST['F19'] or k>ST['F20'] else 0.08)
# 7 ДЗЫНЬ стекла + крики вдали
for k in range(25):n=int(0.3*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*rng.uniform(2500,6000)*bt)*np.exp(-bt*rng.uniform(10,25)),H[7]+rng.uniform(0,0.35),0.04)
n=int(0.2*SR);add(hp(noise(n),0.5)*env(n,0.001,0.05),H[7],0.4)
for k in range(3):n=int(0.6*SR);bt=np.arange(n)/SR;add(lp(np.sign(np.sin(2*np.pi*(240+k*40+30*np.sin(2*np.pi*5*bt))*bt)),0.1)*np.hanning(n),ST['F19']+0.3+k*0.7,0.03,-0.4)
# 8 БУХ в лодку + плеск
boom(H[8],0.9,55,0.25);n=int(0.8*SR);add(lp(noise(n),0.2)*env(n,0.01,0.25),H[8]+0.05,0.4)
# 9 СКРИП лодки
n=int(0.9*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(380+120*np.sin(2*np.pi*2*bt))*bt+np.sin(2*np.pi*29*bt)*2)*np.hanning(n),H[9]-0.1,0.07)
# финал: сердцебиение и удар
for at in np.arange(ST['F22']+0.5,H[10]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.65*g)
boom(H[10],1.0,40,0.6);n=int(2*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*880*bt)+np.sin(2*np.pi*932*bt))*np.exp(-bt*1.2)*0.5,H[10],0.05)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','boris','liza','grom','koval'] if os.path.exists(f'vo/{f}.wav')}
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
fin=1+1.3*np.clip((t-H[10]+0.05)/0.05,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95) if (np.abs(V)>0).any() else 1;V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
