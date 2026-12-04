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
# тёмный бит + дрон
for k in np.arange(0,END,0.5):
    if not (ST['E10']<k<ST['E12']):n=int(0.3*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(52-30*bt)*bt)*env(n,0.002,0.08),k,0.10 if int(k*2)%2==0 else 0.06)
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.11*t)*0.5)*a for f,a in [(43.6,0.5),(65.4,0.35),(87.3,0.3),(103.8,0.2)]);dr*=0.08*(t<END+0.2);L+=dr;R+=dr
# мост: вода, ветер; машина: мотор; порт: ветер, чайки-сирена вдали
river=lp(noise(N),0.03)*0.25*seg(0,ST['E10']);L+=river;R+=river*0.8
eng=(np.sin(2*np.pi*38*t)+0.5*np.sin(2*np.pi*76*t+np.sin(2*np.pi*3*t)))*0.07+lp(noise(N),0.02)*0.15;eng*=seg(ST['E10']-0.1,ST['E12'],0.2,0.4);L+=eng;R+=eng
wind=lp(noise(N),0.01)*0.35*(0.6+0.4*np.sin(2*np.pi*0.25*t))*seg(ST['E12'],END);L+=wind*0.9;R+=wind
n=int(2.4*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(180+20*np.sin(2*np.pi*0.5*bt))*bt)*np.hanning(n),ST['E12']+0.3,0.03,0.5)
# звуки слов
for k in [7.4,7.55,7.75]:step(k,0.22)
for k in np.arange(ST['E9']+0.1,ST['E9']+0.9,0.36):step(k,0.15)
n=int(0.06*SR);add(hp(noise(n),0.6)*env(n,0.001,0.01),H[1],0.4);n=int(0.12*SR);add(lp(noise(n),0.3)*env(n,0.001,0.03),H[1]+0.04,0.25)
boom(H[2],0.6,90,0.12);n=int(0.15*SR);add(hp(noise(n),0.3)*env(n,0.001,0.04),H[2],0.35)
n=int(1.6*SR);bt=np.arange(n)/SR;f=40+40*np.clip(bt/0.5,0,1);add(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*env(n,0.05,0.8)*0.5,H[3],0.12)
for a in [H[4],H[5]]:boom(a,0.7,70,0.08);n=int(0.1*SR);add(lp(noise(n),0.15)*env(n,0.001,0.03),a,0.4)
n=int(0.4*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.25)*np.sin(np.pi*bt/0.4)**2,H[6]-0.1,0.4)
n=int(2.2*SR);bt=np.arange(n)/SR;fr=110+40*np.sin(2*np.pi*1.3*bt)+rng.normal(size=n)*8;ph=2*np.pi*np.cumsum(fr)/SR;add(lp((2*((ph/(2*np.pi))%1)-1)*(0.6+0.4*np.abs(np.sin(2*np.pi*9*bt))),0.3)*np.hanning(n),H[7],0.32)
for k in np.arange(ST['E19'],ST['E19']+2.0,0.55):step(k,0.3)
for at in np.arange(ST['E20']-0.5,H[8]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.65*g)
boom(H[8],1.0,40,0.6);n=int(2*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*880*bt)+np.sin(2*np.pi*932*bt))*np.exp(-bt*1.2)*0.5,H[8],0.05)
# голоса
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','boris','liza','grom']}
mb,ma=butter(2,[250/(SR/2),2600/(SR/2)],'band')
V=np.zeros(N);LIP={k:[0.0]*(int(D*30)+2) for k in 'KGLB'}
for f,a,b,sh,lk in PJ['place']:
    x=VO[f][int(a*SR):int(b*SR)+int(0.08*SR)].copy();x/=max(1e-6,np.abs(VO[f]).max());k=int(0.02*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
    if f=='liza':x=lfilter(mb,ma,x)*1.5   # голос из-за ворот
    if f=='boris' and a>12:x=lfilter(mb,ma,x)*1.3+x*0.35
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
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95);V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
