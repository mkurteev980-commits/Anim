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
# тревожный дрон (громче ночью) + колыбельная-шкатулка днём
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.13*t)*0.4)*a for f,a in [(49,0.5),(73.4,0.35),(98,0.4),(116.5,0.25)])
nt=seg(0,ST['S_KITCH'],0.5,0.3)+seg(ST['S_PAPA3'],END,0.4,0.1)
dr*=(0.05+0.07*nt)*np.clip(t/1.0,0,1)*(t<END+0.1);L+=dr;R+=dr
notes=[784,659,698,587,659,523,587,494]
for k,at in enumerate(np.arange(ST['S_KITCH']+0.2,ST['S_PAPA3'],0.75)):
    f=notes[k%8]*(0.97 if k%5==4 else 1);n=int(0.9*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.3*np.sin(4*np.pi*f*bt))*env(n,0.002,0.25),at,0.032,0.25*((k%2)*2-1))
# атмосферы: часы в прихожей, птицы утром, телевизор, ветер ночью
for at in np.arange(0.2,ST['S_KITCH'],0.5):n=int(0.03*SR);add(hp(noise(n),0.6)*env(n,0.001,0.006),at,0.12,0.3)
for at in np.arange(ST['S_KITCH']+0.3,ST['S_FRIDGE'],1.3):n=int(0.25*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(2600+800*np.sin(2*np.pi*14*bt))*bt)*env(n,0.01,0.08),at+rng.uniform(0,0.5),0.04,0.6)
tv=hp(lp(noise(N),0.15),0.02)*(0.5+0.5*np.sin(2*np.pi*3.3*t)*np.sin(2*np.pi*0.7*t))*0.05*seg(ST['S_PAPA'],ST['S_NIGHT']);L+=tv*0.7;R+=tv
wind=lp(noise(N),0.008)*0.35*(0.6+0.4*np.sin(2*np.pi*0.2*t))*seg(ST['S_NIGHT'],END);L+=wind;R+=wind
# H: 0 удар, 1 ДИНЬ-ДОН, 2 ШШШ, 3 ГРЕМ, 4 !!!, 5 ХА-ХА (в голосе), 6-7 ВЖЖ, 8 СКРИП, 9 финал
boom(H[0],0.55,42)
for k,f in enumerate([784,622]):n=int(1.0*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*f*bt)+0.4*np.sin(4*np.pi*f*bt))*env(n,0.003,0.55),H[1]+k*0.45,0.24)
n=int(0.9*SR);add(hp(noise(n),0.55)*np.sin(np.pi*np.arange(n)/n)**0.4*np.exp(-np.arange(n)/SR/0.6),H[2],0.35,-0.2)
for k in range(9):n=int(0.12*SR);bt=np.arange(n)/SR;f=rng.uniform(2200,4200);add(np.sin(2*np.pi*f*bt)*env(n,0.001,0.04)+hp(noise(n),0.4)*env(n,0.001,0.01)*0.5,H[3]+k*0.045+rng.uniform(0,0.02),0.12,0.3)
n=int(0.25*SR);add(lp(noise(n),0.2)*env(n,0.002,0.06),H[3],0.5,0.3)
boom(H[4],0.85)
def buzz(at,dur=0.45):n=int(dur*SR);bt=np.arange(n)/SR;add(lp(np.sign(np.sin(2*np.pi*170*bt))*(0.6+0.4*np.sin(2*np.pi*25*bt)),0.25)*np.hanning(n),at,0.16)
for a in [34.05,34.75,35.45,36.15,36.85]:buzz(a)
n=int(1.6*SR);bt=np.arange(n)/SR;f=260+120*np.sin(2*np.pi*0.6*bt)+40*np.sin(2*np.pi*7*bt);ph=2*np.pi*np.cumsum(f)/SR;cr=(2*((ph/(2*np.pi))%1)-1)*(0.5+0.5*np.abs(np.sin(2*np.pi*11*bt)));add(lp(cr,0.35)*np.hanning(n),H[8],0.2)
for at in np.arange(ST['S_FAKE']-0.6,H[9]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.6*g)
boom(H[9],1.0,46)
n=int(0.6*SR);bt=np.arange(n)/SR;add(hp(noise(n),0.3)*np.sin(np.pi*bt/0.6)**2*0.4,ST['S_KITCH']-0.25,1)
# голоса по кускам; звонок — телефонный фильтр
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['nar','mama','papa']}
bb,ba=butter(2,[350/(SR/2),3200/(SR/2)],'band')
V=np.zeros(N)
for f,a,b,sh,fl in PJ['place']:
    x=VO[f][int(a*SR):int(b*SR)+int(0.08*SR)].copy();k=int(0.02*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
    g={'nar':1.0,'mama':1.05,'papa':1.0}[f]
    if fl=='tel':x=lfilter(bb,ba,x)*1.6+lp(noise(len(x)),0.3)*0.004
    i=int((a+sh)*SR);n=min(len(x),N-i);V[i:i+n]+=x[:n]*g
fr=int(0.01*SR);ev=np.array([np.abs(V[i:i+fr]).max() for i in range(0,N,fr)]);ev=np.minimum(ev/0.08,1);gv=np.zeros(len(ev));cur=0
up,dn=1-np.exp(-1/4),1-np.exp(-1/35)
for i,v in enumerate(ev):cur+=(v-cur)*(up if v>cur else dn);gv[i]=cur
duck=1-0.68*np.repeat(gv,fr)[:N]
m0=max(np.abs(L).max(),np.abs(R).max());L=L/m0*0.55*duck;R=R/m0*0.55*duck
fin=1+1.3*np.clip((t-H[9]+0.05)/0.05,0,1)+0.7*np.clip((t-H[4]+0.05)/0.05,0,1)*np.clip((H[4]+1.4-t)/0.3,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95);V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
