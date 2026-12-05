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
# дождь, ветер, гром (молнии в фонах примерно раз в 2,2 с), сирена в начале
rain=hp(noise(N),0.25)*0.18+lp(noise(N),0.05)*0.25;L+=rain;R+=rain*0.95
wind=lp(noise(N),0.006)*0.5*(0.6+0.4*np.sin(2*np.pi*0.21*t));L+=wind;R+=wind*0.9
for at in np.arange(1.2,END,2.22):n=int(2.2*SR);bt=np.arange(n)/SR;add(lp(noise(n),0.02)*env(n,0.08,0.7)*1.6,at+0.35,0.25)
dr=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.12*t)*0.4)*a for f,a in [(41.2,0.5),(61.7,0.35),(82.4,0.3),(98,0.2)]);dr*=0.08*np.clip((t-2)/2,0,1)*(t<END+0.2);L+=dr;R+=dr
for k in np.arange(ST['R2'],END,0.5):n=int(0.3*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(52-30*bt)*bt)*env(n,0.002,0.08),k,0.09 if int(k*2)%2==0 else 0.05)
# 0 БАХ — молния
n=int(0.15*SR);add(hp(noise(n),0.5)*env(n,0.001,0.04),H[0],0.5);boom(H[0]+0.05,0.9,42,0.7)
# 1 СКРИП окна
n=int(0.9*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(520+180*np.sin(2*np.pi*3*bt))*bt+np.sin(2*np.pi*37*bt)*2)*np.hanning(n),H[1]-0.15,0.12)
# шаги по крыше / плеск при ходьбе в воде
for k in range(6):step(ST['A7']+0.3+k*0.35,0.18)
for at in list(np.arange(ST['R1b'],ST['R2'],0.55)):n=int(0.3*SR);add(lp(noise(n),0.25)*env(n,0.01,0.09),at,0.18)
# 2 ТРЕСК искрящего провода (и тихое потрескивание в сценах с проводом)
for k in range(30):n=int(0.03*SR);add(hp(noise(n),0.5)*env(n,0.001,0.006),H[2]+k*0.025+rng.uniform(0,0.02),0.35)
n=int(0.8*SR);bt=np.arange(n)/SR;add(np.sign(np.sin(2*np.pi*100*bt))*env(n,0.002,0.25),H[2],0.08)
for at in np.arange(ST['A8'],ST['A9'],0.17):
    if rng.random()<0.5:n=int(0.02*SR);add(hp(noise(n),0.5)*env(n,0.001,0.004),at,0.12)
# 3 ХРУСТ — падает дерево
for k in range(18):n=int(0.05*SR);add(hp(noise(n),0.35)*env(n,0.001,0.02),H[3]+k*0.03,0.35)
boom(H[3]+0.7,0.8,42,0.4)
for k in range(8):step(ST['A9']+k*0.26,0.2)
# 4 ДЗЫНЬ — сообщение
for f,o in [(1318,0),(1760,0.12)]:n=int(0.5*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*f*bt)*np.exp(-bt*8),H[4]+o,0.18)
# печать сообщения
for k in range(26):n=int(0.015*SR);add(hp(noise(n),0.6)*env(n,0.001,0.004),ST['A12']+0.2+k*0.077,0.08)
# финал: сердцебиение и удар
for at in np.arange(ST['A14']-0.2,H[5]-0.2,0.62):
    for off,g in [(0,1),(0.18,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.65*g)
boom(H[5],1.0,40,0.6);n=int(2*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*880*bt)+np.sin(2*np.pi*932*bt))*np.exp(-bt*1.2)*0.5,H[5],0.05)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','den','stas','vika'] if os.path.exists(f'vo/{f}.wav')}
mb,ma=butter(2,[250/(SR/2),2600/(SR/2)],'band')
V=np.zeros(N);LIP={k:[0.0]*(int(D*30)+2) for k in 'DSV'}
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
fin=1+1.3*np.clip((t-H[5]+0.05)/0.05,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95) if (np.abs(V)>0).any() else 1;V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
