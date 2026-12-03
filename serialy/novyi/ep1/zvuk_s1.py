# Звук «Список» · серия 1: python3 zvuk_s1.py → mix.wav, mix.mp3
import numpy as np,wave,json,subprocess
from scipy.signal import lfilter
PJ=json.load(open('place.json'));SR=44100;D=PJ['DUR'];N=int(SR*D);L=np.zeros(N);R=np.zeros(N);t=np.arange(N)/SR;rng=np.random.default_rng(5)
ST={n:a for a,n in PJ['sc']};H=[h[0] for h in PJ['hits']]
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR);n=min(len(sig),N-i)
    if n>0 and i>=0:L[i:i+n]+=sig[:n]*g*(1-max(pan,0));R[i:i+n]+=sig[:n]*g*(1+min(pan,0))
def env(n,a,d):e=np.exp(-np.arange(n)/SR/d);ia=max(1,int(a*SR));e[:ia]*=np.linspace(0,1,ia);return e
def lp(x,k):return lfilter([k],[1,k-1],x)
def hp(x,k):return x-lp(x,k)
def noise(n):return rng.normal(size=n)
def seg(a,b,fi=0.3,fo=0.3):return np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1)
# дрон + «музыкальная шкатулка»
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.1*t)*0.3)*a for f,a in [(55,0.5),(82.4,0.3),(110,0.45),(146.8,0.3)])
dr*=(0.06+0.05*seg(ST['S_NEW'],ST['END_S'],1,0.2)+0.06*seg(0,ST['H_CARD'],0.1,0.3))*np.clip(t/1.2,0,1)*(t<ST['END_S']+0.1);L+=dr;R+=dr
notes=[659,587,523,494,523,440,392,440]
for k,at in enumerate(np.arange(ST['H_CARD']+1.0,ST['S_NEW'],0.8)):
    f=notes[k%8];n=int(0.9*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(4*np.pi*f*bt))*env(n,0.002,0.25),at,0.035,0.25*((k%2)*2-1))
# подъезд: гул, капли, дальняя дверь
amb=lp(noise(N),0.02)*0.05;L+=amb;R+=amb
for at in np.arange(2,ST['S_HALL'],3.1):n=int(0.05*SR);add(np.sin(2*np.pi*1800*np.arange(n)/SR)*env(n,0.001,0.02),at+rng.uniform(0,1),0.05,0.4)
# лист: шорох бумаги на каждом появлении
for a in [ST['S_BOX']+1.2,ST['S_L0'],ST['S_NEW']]:n=int(0.5*SR);add(hp(noise(n),0.4)*np.hanning(n)*0.25,a,1,-0.2)
for i in range(7):n=int(0.08*SR);add(hp(noise(n),0.5)*env(n,0.004,0.03),ST['S_L0']+0.05+i*0.22,0.12,0.2)
# выдох
n=int(0.9*SR);add(lp(noise(n),0.2)*np.hanning(n)*0.18,ST['S_SIGH']+0.35,1)
# двор: птицы, ветер на лавке
wind=lp(noise(N),0.01)*0.25*seg(ST['S_ZINA'],ST['S_GOSHA']);L+=wind;R+=wind
for at in [ST['S_ZINA']+0.3,ST['S_ZINA']+1.4]:
    n=int(0.25*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(2600+800*np.sin(2*np.pi*14*bt))*bt)*env(n,0.01,0.08),at,0.05,0.5)
# ЩЁЛК ящика (×2)
def click(at):n=int(0.2*SR);add(hp(noise(n),0.3)*env(n,0.001,0.02)+np.sin(2*np.pi*1400*np.arange(n)/SR)*env(n,0.001,0.02)*0.4,at,0.6);n=int(0.5*SR);bt=np.arange(n)/SR;f=500+80*np.sin(2*np.pi*3*bt);ph=2*np.cumsum(np.pi*f)/SR;add(lp(np.sign(np.sin(ph))*0.2*np.hanning(n),0.3),at+0.05,0.18)
click(H[0]);click(H[4])
# ШУРХ метлы
for a in [H[1],H[2],H[1]+0.5,H[2]+0.5]:n=int(0.4*SR);add(hp(noise(n),0.35)*np.hanning(n)*0.3,a,1,-0.3)
# лифт: гул мотора + ДЗЫНЬ
mot=(np.sin(2*np.pi*60*t)*0.3+lp(noise(N),0.05)*0.6)*0.12*seg(ST['S_LIFT'],ST['S_LIFT']+2.2,0.3,0.2);L+=mot;R+=mot
n=int(1.2*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*1046*bt)+0.6*np.sin(2*np.pi*1568*bt))*env(n,0.002,0.4),H[3],0.15)
# удар на новой строчке; скрип ручки
for at in np.arange(ST['S_NEW']+0.3,ST['S_NEW']+2.9,0.11):n=int(0.08*SR);add(hp(noise(n),0.5)*env(n,0.004,0.03),at,0.13,0.2)
n=int(1.6*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(50-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.5)*env(n,0.002,0.35),H[5],0.9)
# часы тикают в прихожей, ДИНЬ-ДОН, сердцебиение, финальный удар
for at in np.arange(ST['S_HALL'],H[7],0.5):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.006),at,0.15,0.3)
for k,f in enumerate([784,622]):n=int(0.9*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.4*np.sin(4*np.pi*f*bt))*env(n,0.003,0.5),H[6]+k*0.45,0.22)
for at in np.arange(H[6]+1.0,H[7]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.6*g)
n=int(2.0*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(46-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.6)*env(n,0.002,0.45),H[7],1.0)
# хук: удар, звонок, свист перехода
HK=PJ['hook']
n=int(1.6*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(50-18*bt)*bt)*0.9+lp(noise(n),0.1)*0.5)*env(n,0.002,0.35),HK['hit'],0.9)
for at in np.arange(0.4,2.9,0.11):n=int(0.08*SR);add(hp(noise(n),0.5)*env(n,0.004,0.03),at,0.13,0.2)
for k,f in enumerate([784,622]):n=int(0.9*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.4*np.sin(4*np.pi*f*bt))*env(n,0.003,0.5),HK['bell']+k*0.45,0.22)
n=int(0.6*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.3)*np.sin(np.pi*bt/0.6)**2*0.5,HK['swoosh']-0.2,1)
# голос + ducking
w=wave.open('vo/nar.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768;w.close()
V=np.zeros(N)
for f,a,b,sh in PJ['place']:
    seg_=x[int(a*SR):int(b*SR)].copy();k=int(0.03*SR);seg_[:k]*=np.linspace(0,1,k);seg_[-k:]*=np.linspace(1,0,k)
    i=int((a+sh)*SR);n=min(len(seg_),N-i);V[i:i+n]+=seg_[:n]
fr=int(0.01*SR);ev=np.array([np.abs(V[i:i+fr]).max() for i in range(0,N,fr)]);ev=np.minimum(ev/0.08,1);gv=np.zeros(len(ev));cur=0
up,dn=1-np.exp(-1/4),1-np.exp(-1/35)
for i,v in enumerate(ev):cur+=(v-cur)*(up if v>cur else dn);gv[i]=cur
duck=1-0.68*np.repeat(gv,fr)[:N]
m0=max(np.abs(L).max(),np.abs(R).max());L=L/m0*0.55*duck;R=R/m0*0.55*duck
fin=1+1.3*np.clip((t-H[7]+0.05)/0.05,0,1)+0.8*np.clip((t-H[5]+0.05)/0.05,0,1)*np.clip((H[5]+1.4-t)/0.3,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95);V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
