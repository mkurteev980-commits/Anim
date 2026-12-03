# Звук серии 2: python3 zvuk2.py → mix.wav, mix.mp3, lip.js
import numpy as np,wave,json,subprocess
from scipy.signal import lfilter
PJ=json.load(open('place.json'));SR=44100;D=PJ['DUR'];N=int(SR*D);L=np.zeros(N);R=np.zeros(N);t=np.arange(N)/SR;rng=np.random.default_rng(11)
ST={n:a for a,n in PJ['sc']};H=[h[0] for h in PJ['hits']]
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR);n=min(len(sig),N-i)
    if n>0 and i>=0:L[i:i+n]+=sig[:n]*g*(1-max(pan,0));R[i:i+n]+=sig[:n]*g*(1+min(pan,0))
def env(n,a,d):e=np.exp(-np.arange(n)/SR/d);ia=max(1,int(a*SR));e[:ia]*=np.linspace(0,1,ia);return e
def lp(x,k):return lfilter([k],[1,k-1],x)
def hp(x,k):return x-lp(x,k)
def noise(n):return rng.normal(size=n)
def seg(a,b,fi=0.3,fo=0.3):return np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1)
# --- дрон + редкое «пианино»
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.1*t)*0.3)*a for f,a in [(55,0.5),(82.4,0.3),(110,0.5),(130.8,0.35)])
dr*=(0.06+0.04*seg(ST['DOOR'],ST['RUN'])+0.05*seg(ST['DRAW2'],ST['END2'],1,0.2))*np.clip(t/1.2,0,1)*(t<ST['END2']+0.1);L+=dr;R+=dr
notes=[220,261.6,329.6,246.9,220,196,174.6,164.8]
for k,at in enumerate(np.arange(0.3,ST['DOOR'],1.6)):
    f=notes[k%8];n=int(1.5*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.4*np.sin(4*np.pi*f*bt))*env(n,0.005,0.5),at,0.06,0.2*((k%2)*2-1))
for k,at in enumerate(np.arange(ST['ROOM'],ST['DRAW2'],1.6)):
    f=notes[(k+3)%8]/2*2;n=int(1.5*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(4*np.pi*f*bt))*env(n,0.005,0.6),at,0.05,0.2*((k%2)*2-1))
# --- счёт на фото: тихие «тики»
for i in range(15):n=int(0.05*SR);add(np.sin(2*np.pi*1800*np.arange(n)/SR)*env(n,0.001,0.012),0.1+i*0.24,0.10+0.02*(i==14))
# --- галочки ручкой
for i in range(14):n=int(0.09*SR);add(hp(noise(n),0.5)*env(n,0.004,0.035),ST['LIST']+0.2+i*0.2,0.18,0.2)
# --- лес: ветер, листья (NKF, RUN)
wind=lp(noise(N),0.01)*(0.35+0.3*np.sin(2*np.pi*0.15*t))*0.5*(seg(ST['NKF'],ST['DOOR'])+seg(ST['RUN'],ST['ROOM']));L+=wind;R+=wind*0.9
# --- дверь: огонь, поворот ключа, стук
fire=lp(noise(N),0.08)*0.16*seg(ST['DOOR'],ST['RUN']);L+=fire;R+=fire
for at in np.sort(rng.uniform(ST['DOOR'],ST['RUN']-0.2,25)):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.008),at,0.4,rng.uniform(-0.5,0.5))
n=int(0.25*SR);add(hp(noise(n),0.3)*env(n,0.002,0.04)+np.sin(2*np.pi*900*np.arange(n)/SR)*env(n,0.001,0.03)*0.3,ST['DOOR']+0.35,0.5)   # щёлк ключа
def knock(at,g=1):n=int(0.3*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(120-60*bt)*bt)*0.9+lp(noise(n),0.15)*0.5)*env(n,0.001,0.06),at,g)
d=ST['DOOR']
for k in [0.5,0.85,1.2,1.4,1.7,2.0]:knock(d+k,0.9)
# --- бег: шаги, дыхание, ХРУСТЬ
for at in np.arange(ST['RUN']+0.05,ST['ROOM']-0.1,0.24):n=int(0.12*SR);add(lp(hp(noise(n),0.2),0.3)*env(n,0.003,0.04),at,0.45,(-0.2,0.2)[int(at*10)%2])
for at in np.arange(ST['RUN'],ST['ROOM']-0.3,0.48):n=int(0.3*SR);add(hp(noise(n),0.3)*np.hanning(n)*0.12,at,1)
n=int(0.35*SR);s=sum(hp(noise(n),0.5)*env(n,0.001,0.01)*np.roll(np.ones(n),int(k*0.03*SR)) for k in range(3));add(s+lp(noise(n),0.2)*env(n,0.001,0.04),H[3],1.0)
# --- комната ночью: часы, вибрация телефона
for at in np.arange(ST['ROOM'],ST['DRAW2'],0.5):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.006),at,0.12,0.4)
for k in [0.3,0.9,1.5]:n=int(0.45*SR);bt=np.arange(n)/SR;add(np.sign(np.sin(2*np.pi*170*bt))*np.sin(np.pi*bt/0.45)*0.12,ST['ROOM']+k,1,0.3)
# --- телефон: «пинг» сообщения, всплытие карточек
def ping(at,f=1320):n=int(0.5*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.5*np.sin(2*np.pi*f*1.5*bt))*env(n,0.002,0.15),at,0.12)
ping(ST['PHONE']+0.4);ping(ST['RULES']+0.05,990);ping(ST['RULES2']+0.05,990)
for a in [ST['PHONE'],ST['RULES'],ST['RULES2']]:n=int(0.35*SR);add(hp(noise(n),0.4)*np.hanning(n)*0.25,a,1)
# --- ящик: скрип + щелчок
n=int(0.9*SR);bt=np.arange(n)/SR;f=320+120*np.sin(2*np.pi*1.4*bt);ph=2*np.cumsum(np.pi*f)/SR;add(lp((np.sign(np.sin(ph))*0.3+np.sin(ph*1.5)*0.3)*np.hanning(n),0.3),H[5]-0.1,0.3,-0.3)
n=int(0.2*SR);add(hp(noise(n),0.3)*env(n,0.001,0.02)+np.sin(2*np.pi*1400*np.arange(n)/SR)*env(n,0.001,0.02)*0.4,H[6],0.6)
# --- второй ключ: удар; финал: сердцебиение + удар
n=int(1.6*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(50-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.5)*env(n,0.002,0.35),H[7],0.9)
for at in np.arange(ST['FINAL']+0.3,H[8]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.6*g)
n=int(2.0*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(46-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.6)*env(n,0.002,0.45),H[8],1.0)
# --- голос + ducking + губы
def rd(f):w=wave.open(f);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768;w.close();return x
SRC={'nar':rd('vo/nar.wav'),'nk':rd('vo/nk.wav')}
rm=lambda x:np.sqrt((x[np.abs(x)>0.02]**2).mean());NKG=1.3*rm(SRC['nar'])/rm(SRC['nk'])
V=np.zeros(N);VK=np.zeros(N)
for f,a,b,sh in PJ['place']:
    x=SRC[f][int(max(a,0)*SR):int(b*SR)].copy();k=int(0.03*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
    i=int((max(a,0)+sh)*SR);n=min(len(x),N-i);V[i:i+n]+=x[:n]*(NKG if f=='nk' else 1.0)
    if f=='nk':VK[i:i+n]+=x[:n]
fr=int(0.01*SR);ev=np.array([np.abs(V[i:i+fr]).max() for i in range(0,N,fr)]);ev=np.minimum(ev/0.08,1);gv=np.zeros(len(ev));cur=0
up,dn=1-np.exp(-1/4),1-np.exp(-1/35)
for i,v in enumerate(ev):cur+=(v-cur)*(up if v>cur else dn);gv[i]=cur
duck=1-0.68*np.repeat(gv,fr)[:N]
m0=max(np.abs(L).max(),np.abs(R).max());L=L/m0*0.55*duck;R=R/m0*0.55*duck
fin=1+1.3*np.clip((t-H[8]+0.05)/0.05,0,1)+0.8*np.clip((t-H[7]+0.05)/0.05,0,1)*np.clip((H[7]+1.4-t)/0.3,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95);V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
fl=SR//30;rms=np.array([np.sqrt((VK[i:i+fl]**2).mean()) for i in range(0,N-fl,fl)]);th=rms.max()*0.12
open('lip.js','w').write("const LIPN='"+''.join('1' if r>th else '0' for r in rms)+"';\n")
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
x=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(x.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
