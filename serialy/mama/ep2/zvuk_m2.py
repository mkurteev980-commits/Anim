# Звук «Мама не мама» · серия 1: python3 zvuk_m1.py → mix.wav, mix.mp3
import numpy as np,wave,json,subprocess
from scipy.signal import lfilter,butter
PJ=json.load(open('place.json'));SR=44100;D=PJ['DUR'];N=int(SR*D);L=np.zeros(N);R=np.zeros(N);t=np.arange(N)/SR;rng=np.random.default_rng(7)
ST={n:a for a,n in PJ['sc']};H=[h[0] for h in PJ['hits']];END=PJ['END']
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR);n=min(len(sig),N-i)
    if n>0 and i>=0:L[i:i+n]+=sig[:n]*g*(1-max(pan,0));R[i:i+n]+=sig[:n]*g*(1+min(pan,0))
def env(n,a,d):e=np.exp(-np.arange(n)/SR/d);ia=max(1,int(a*SR));e[:ia]*=np.linspace(0,1,ia);return e
def lp(x,k):return lfilter([k],[1,k-1],x)
def hp(x,k):return x-lp(x,k)
def noise(n):return rng.normal(size=n)
def seg(a,b,fi=0.3,fo=0.3):return np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1)
def boom(at,g,f0=50):n=int(1.8*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(f0-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.5)*env(n,0.002,0.4),at,g)
from scipy.signal import fftconvolve
IR=rng.normal(size=int(2.2*SR))*np.exp(-np.arange(int(2.2*SR))/SR/0.55);IR=lp(IR,0.35);IR/=np.abs(IR).sum()**0.5*8
NIGHT=seg(0,ST['B6'],0.5,0.4)+seg(ST['B14'],END,1.0,0.1)
# тревожный дрон (громче ночью и в конце)
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.13*t)*0.4)*a for f,a in [(49,0.5),(73.4,0.35),(98,0.4),(116.5,0.25)])
dr*=(0.05+0.08*NIGHT)*np.clip(t/1.0,0,1)*(t<END+0.1);L+=dr;R+=dr
# музыкальная шкатулка (колыбельная) — ночью тихо, утром фальшивит, с эхом
ML=np.zeros(N)
notes=[784,659,698,587,659,523,587,494,523,587,659,523]
for k,at in enumerate(np.arange(2.6,ST['B15'],0.62)):
    f=notes[k%12]*(0.955 if (at>ST['B9'] and k%3==2) else 1);n=int(1.1*SR);bt=np.arange(n)/SR;x=(np.sin(2*np.pi*f*bt)+0.35*np.sin(4*np.pi*f*bt)+0.1*np.sin(6*np.pi*f*bt))*env(n,0.002,0.32)
    i=int(at*SR);nn=min(n,N-i);ML[i:i+nn]+=x[:nn]*(0.6 if at<ST['B6'] else 1.0)
for k,at in enumerate(np.arange(2.6,ST['B15'],0.62*4)):
    f=[196,165,175,147][k%4];n=int(2.4*SR);bt=np.arange(n)/SR;x=np.sin(2*np.pi*f*bt)*env(n,0.01,0.9);i=int(at*SR);nn=min(n,N-i);ML[i:i+nn]+=x[:nn]*0.8
ML=ML+fftconvolve(ML,IR)[:N]*0.8;L+=ML*0.07;R+=ML*0.07
# после «вдвоём»: высокий звенящий тон + низкий гул
ten=(np.sin(2*np.pi*1318*t)*0.3+np.sin(2*np.pi*1324*t)*0.3)*seg(ST['B15'],END,2.0,0.1);L+=ten*0.02;R+=ten*0.02
# атмосферы: часы ночью (быстрее на таймлапсе), птицы утром, чайник/посуда на кухне
for at in np.arange(0.2,ST['B6'],0.5):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.006),at,0.1,0.3)
for at in np.arange(ST['B4'],ST['B5'],0.09):n=int(0.02*SR);add(hp(noise(n),0.6)*env(n,0.001,0.004),at,0.08,0.3)
for at in np.arange(ST['B6']+0.3,ST['B9'],1.1):n=int(0.25*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(2600+800*np.sin(2*np.pi*14*bt))*bt)*env(n,0.01,0.08),at+rng.uniform(0,0.4),0.04,0.6)
for at in np.arange(ST['B14'],END,0.5):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.006),at,0.1,-0.3)
wind=lp(noise(N),0.008)*0.3*(0.6+0.4*np.sin(2*np.pi*0.2*t))*seg(0,ST['B6']);L+=wind;R+=wind
for at in [ST['B9']+0.3,ST['B9']+1.2]:n=int(1.0*SR);add(lp(noise(n),0.4)*env(n,0.05,0.4),at,0.06,0.4)   # чай льётся
for q in range(3):n=int(0.3*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(2100+q*400)*bt)*np.exp(-bt*14),ST['B9']+1.8+q*0.12,0.04)  # ложка о чашку
# H: 0 ТИК-ТАК, 1 ДЗЫНЬ, 2 !!!, 3 ХЛОП, 4-5 ВЖЖ, 6 ДЗЫНЬ, 7 финал
for q in range(4):n=int(0.06*SR);add(hp(noise(n),0.5)*env(n,0.001,0.01),H[0]+q*0.25,0.3 if q%2==0 else 0.2,0.3)
def ding(at,g=0.2):
    for k2,f in enumerate([1568,2093]):n=int(0.6*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(4*np.pi*f*bt))*env(n,0.002,0.18),at+k2*0.1,g)
ding(H[1]);ding(H[6],0.24)
boom(H[2],0.85);n=int(1.2*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*880*bt)+np.sin(2*np.pi*932*bt))*np.exp(-bt*2),H[2],0.04)
boom(H[3],0.8,60);n=int(0.25*SR);add(lp(noise(n),0.3)*env(n,0.001,0.05),H[3],0.7);n=int(0.5*SR);add(bp_dummy if False else hp(noise(n),0.3)*env(n,0.003,0.12),H[3]+0.02,0.1)
def buzz(at,dur=0.45):n=int(dur*SR);bt=np.arange(n)/SR;add(lp(np.sign(np.sin(2*np.pi*170*bt))*(0.6+0.4*np.sin(2*np.pi*25*bt)),0.25)*np.hanning(n),at,0.18)
for a in [40.3,41.0,41.7]:buzz(a)
for at in np.arange(ST['B16']+0.3,H[7]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.55*g)
boom(H[7],1.0,46)
# голоса по кускам; звонок — телефонный фильтр
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['nar','mama','papa','sonya','mama1']}
bb,ba=butter(2,[350/(SR/2),3200/(SR/2)],'band')
V=np.zeros(N)
for f,a,b,sh,fl in PJ['place']:
    x=VO[f][int(a*SR):int(b*SR)+int(0.08*SR)].copy();k=int(0.02*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
    g={'nar':1.0,'mama':1.05,'papa':1.0,'sonya':1.1,'mama1':1.05}[f]
    if fl=='tel':x=lfilter(bb,ba,x)*1.6+lp(noise(len(x)),0.3)*0.004
    i=int((a+sh)*SR);n=min(len(x),N-i);V[i:i+n]+=x[:n]*g
fr=int(0.01*SR);ev=np.array([np.abs(V[i:i+fr]).max() for i in range(0,N,fr)]);ev=np.minimum(ev/0.08,1);gv=np.zeros(len(ev));cur=0
up,dn=1-np.exp(-1/4),1-np.exp(-1/35)
for i,v in enumerate(ev):cur+=(v-cur)*(up if v>cur else dn);gv[i]=cur
duck=1-0.68*np.repeat(gv,fr)[:N]
m0=max(np.abs(L).max(),np.abs(R).max());L=L/m0*0.55*duck;R=R/m0*0.55*duck
fin=1+1.3*np.clip((t-H[7]+0.05)/0.05,0,1)+0.6*np.clip((t-H[2]+0.05)/0.05,0,1)*np.clip((H[2]+1.4-t)/0.3,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95);V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
