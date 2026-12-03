import numpy as np,wave,json,subprocess
from scipy.signal import lfilter
PJ=json.load(open('place.json'));WN=np.array([a for a,b in PJ['warp']]);WO=np.array([b for a,b in PJ['warp']])
def W(o):return float(np.interp(o,WO,WN))  # старое время → новое
HT={float(k):v for k,v in PJ['hits'].items()}
SR=44100;D=PJ['DUR'];N=int(SR*D);L=np.zeros(N);R=np.zeros(N);t=np.arange(N)/SR;rng=np.random.default_rng(7)
def add(sig,at,g=1.0,pan=0.0,raw=False):
    at=at if raw else HT.get(round(at,2),W(at));i=int(at*SR);n=min(len(sig),N-i)
    if n>0:L[i:i+n]+=sig[:n]*g*(1-max(pan,0));R[i:i+n]+=sig[:n]*g*(1+min(pan,0))
def env(n,a,d):e=np.exp(-np.arange(n)/SR/d);ia=max(1,int(a*SR));e[:ia]*=np.linspace(0,1,ia);return e
def lp(x,k):return lfilter([k],[1,k-1],x)
def hp(x,k):return x-lp(x,k)
def noise(n):return rng.normal(size=n)
def seg(a,b,fi=0.3,fo=0.3):
    a,b=W(a),W(b);return np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1)
# --- музыка: минорный дрон + редкое «пианино»
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.1*t)*0.3)*a for f,a in [(55,0.5),(82.4,0.3),(110,0.5),(130.8,0.35)])
lvl=0.05+0.04*seg(5,10)+0.05*seg(36.5,45.4,1,0.2);dr*=lvl*np.clip(t/1.2,0,1)*(t<W(45.5));L+=dr;R+=dr
notes=[220,261.6,329.6,246.9,220,196,174.6,164.8];
for k,at in enumerate(np.arange(10.4,36,1.6)):
    f=notes[k%len(notes)];n=int(1.5*SR);bt=np.arange(n)/SR;s=(np.sin(2*np.pi*f*bt)+0.4*np.sin(2*np.pi*2*f*bt)+0.15*np.sin(2*np.pi*3*f*bt))*env(n,0.005,0.5);add(s,at,0.07,0.2*((k%2)*2-1))
hi=np.sin(2*np.pi*1244*t)*0.012*(seg(5.5,9.0)+seg(39,45.4,2,0.1));L+=hi;R+=hi
# --- школа
n=int(1.0*SR);bt=np.arange(n)/SR;bell=(np.sign(np.sin(2*np.pi*22*bt))*0.5+0.5)*(np.sin(2*np.pi*1650*bt)+0.5*np.sin(2*np.pi*2480*bt))*np.minimum(1,(1.0-bt)*6)*0.05;add(bell,0.0)
for at in np.arange(0.2,1.5,0.2):n=int(0.12*SR);add(lp(noise(n)*env(n,0.002,0.025),0.12),at,0.4,0.3)
mur=lp(noise(N),0.03)*0.07*(seg(0,2.7)+seg(3.9,5.5)*0.6+seg(24.5,27,0.2,0.2)*0.5);L+=mur;R+=mur
n=int(0.25*SR);s=lp(noise(n)*env(n,0.001,0.04),0.35)+np.sin(2*np.pi*90*np.arange(n)/SR)*env(n,0.001,0.06);add(s,3.05,0.9)
# сердце/удар S6
n=int(0.9*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(52-20*bt)*bt)*0.8+lp(noise(n),0.1)*0.4)*env(n,0.002,0.25),9.0,0.6)
# журнал: скрип ручки
for at in np.arange(10.6,12.4,0.11):n=int(0.08*SR);add(hp(noise(n),0.5)*env(n,0.004,0.03),at,0.12,0.2)
# флешбэк: огонь
fire=lp(noise(N),0.08)*0.18*seg(15.6,19,0.3,0.3);L+=fire;R+=fire
for at in np.sort(rng.uniform(15.7,18.9,40)):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.008),at,0.5,rng.uniform(-0.5,0.5))
n=int(0.4*SR);add(hp(noise(n),0.3)*env(n,0.001,0.05)+lp(noise(n),0.1)*env(n,0.001,0.12),16.0,0.9)  # ТРЕСК
# ДЗЫНЬ — школьный звонок
n=int(1.7*SR);bt=np.arange(n)/SR;add((np.sign(np.sin(2*np.pi*24*bt))*0.5+0.5)*(np.sin(2*np.pi*1500*bt)+0.6*np.sin(2*np.pi*2300*bt))*np.minimum(1,(1.7-bt)*5),19.2,0.09)
# ШУРХ — записка
n=int(0.7*SR);add(hp(noise(n),0.4)*np.hanning(n)*0.3,21.5,1,-0.3)
# лес: ветер
wind=lp(noise(N),0.01)*(0.35+0.3*np.sin(2*np.pi*0.15*t))*0.5*seg(27,45.5,0.4,0.3);L+=wind;R+=wind*0.9
for at in np.arange(27.3,30.0,0.36):n=int(0.14*SR);add(lp(hp(noise(n),0.2),0.3)*env(n,0.003,0.05),at,0.35,-0.2)  # шаги по листве
# СКРИП ворот
n=int(1.2*SR);bt=np.arange(n)/SR;f=420+160*np.sin(2*np.pi*1.2*bt);ph=2*np.cumsum(np.pi*f)/SR;s=(np.sign(np.sin(ph))*0.3+np.sin(ph*1.5)*0.3)*np.hanning(n);add(lp(s,0.3),27.4,0.35,0.3)
# ХРУСТЬ — ветка
n=int(0.35*SR);s=sum(hp(noise(n),0.5)*env(n,0.001,0.01)*np.roll(np.ones(n),int(k*0.03*SR)) for k in range(3));add(s+lp(noise(n),0.2)*env(n,0.001,0.04),36.8,1.0)
# сердцебиение + удар
for at in np.arange(W(42.6),W(45.3)-0.3,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.6*g,raw=True)
n=int(2.0*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(46-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.6)*env(n,0.002,0.45),45.3,1.0)
# --- голос
def rd(f):w=wave.open(f);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768;w.close();return x
SRC={'nar':rd('vo/nar.wav'),'nk':rd('vo/nk.wav')};
rm=lambda x:np.sqrt((x[np.abs(x)>0.02]**2).mean());NKG=1.55*rm(SRC['nar'])/rm(SRC['nk'])  # шёпот на ~3 дБ тише рассказчика
V=np.zeros(N);VK=np.zeros(N)
for f,a,b,sh in PJ['place']:
    x=SRC[f][int(max(a,0)*SR):int(b*SR)].copy();k=int(0.03*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
    i=int((max(a,0)+sh)*SR);n=min(len(x),N-i);V[i:i+n]+=x[:n]*(NKG if f=='nk' else 1.0)
    if f=='nk':VK[i:i+n]+=x[:n]
# ducking: огибающая голоса (атака 40 мс, спад 350 мс) глушит фон до -10 дБ
e=np.abs(V);fr=int(0.01*SR);e=np.repeat([e[i:i+fr].max() for i in range(0,N,fr)],fr)[:N];e=np.minimum(e/0.08,1)
g=np.zeros(N);up,dn=1-np.exp(-1/(0.04*100)),1-np.exp(-1/(0.35*100));cur=0
ev=e[::fr];gv=np.zeros(len(ev))
for i,v in enumerate(ev):cur+=(v-cur)*(up if v>cur else dn);gv[i]=cur
g=np.repeat(gv,fr)[:N];duck=1-0.68*g
m0=max(np.abs(L).max(),np.abs(R).max());L=L/m0*0.55*duck;R=R/m0*0.55*duck
fin=1+1.3*np.clip((t-HT[45.3]+0.05)/0.05,0,1);L*=fin;R*=fin  # финальный удар громче
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95);V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
# губы новенького: кадры 30 fps, открыт при громкости выше порога
fl=SR//30;rms=np.array([np.sqrt((VK[i:i+fl]**2).mean()) for i in range(0,N-fl,fl)]);th=rms.max()*0.12
open('lip.js','w').write("const LIPN='"+''.join('1' if r>th else '0' for r in rms)+"';\n")
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
L=np.clip(L,-1,1);R=np.clip(R,-1,1);x=(np.stack([L,R],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(x.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
