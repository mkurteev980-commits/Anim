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
from scipy.signal import fftconvolve
def bp(x,lo,hi):b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band');return lfilter(b,a,x)
IR=rng.normal(size=int(2.6*SR))*np.exp(-np.arange(int(2.6*SR))/SR/0.7);IR=lp(IR,0.3);IR/=np.abs(IR).sum()**0.5*8
ML=np.zeros(N);MR=np.zeros(N)
def madd(sig,at,g=1.0,pan=0.0):
    i=int(at*SR);n=min(len(sig),N-i)
    if n>0 and i>=0:ML[i:i+n]+=sig[:n]*g*(1-max(pan,0));MR[i:i+n]+=sig[:n]*g*(1+min(pan,0))
def piano(f,dur=2.4):n=int(dur*SR);bt=np.arange(n)/SR;x=sum(np.sin(2*np.pi*f*k*bt*(1+0.0004*k*k))*a*np.exp(-bt*(1.6+k*0.9)) for k,a in [(1,1),(2,0.45),(3,0.22),(4,0.12),(5,0.06)]);x*=np.minimum(1,bt/0.004);return x
def hz(m):return 440*2**((m-69)/12)
# ===== МУЗЫКА (ля минор, Am–F–C–G / Am–F–Dm–E), 0.6 → 34.9 обрыв
CH=[[57,60,64],[53,57,60],[48,55,60],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]]
beat=0.46;bar=beat*6;mend=34.9;t0=0.6
MEL={0:76,3:74,6:72,9:71,12:72,15:76,18:74,24:77,27:76,30:74,36:72,39:71,42:72,45:69}
k=0;tt=t0
while tt<mend-0.2:
    c=CH[(k//6)%8];arp=[c[0]+12,c[1]+12,c[2]+12,c[1]+12,c[2]+12,c[1]+24][k%6]
    if tt>4.0:madd(piano(hz(arp),1.6),tt,0.10*(1 if tt<30 else 1.3),0.15*np.sin(k))
    if k%6==0:madd(piano(hz(c[0]-12),3.5),tt,0.20)
    m=MEL.get(k%48)
    if m and tt>6.0:madd(piano(hz(m),2.6),tt,0.16,-0.2)
    k+=1;tt+=beat
# струнный пэд
pad=np.zeros(N)
for i in range(int((mend-t0)/bar)+1):
    c=CH[i%8];a=t0+i*bar;n=int(bar*1.3*SR);bt=np.arange(n)/SR
    x=sum(sum(np.sin(2*np.pi*hz(m)*d*bt+np.sin(2*np.pi*5*bt)*0.4) for d in (0.997,1.003)) for m in c)
    x*=np.minimum(1,bt/0.9)*np.minimum(1,(bar*1.3-bt)/0.6);j=int(a*SR);nn=min(n,N-j);pad[j:j+nn]+=x[:nn]
pad=lp(pad,0.15)*(t<mend)*np.clip((t-1.0)/3,0,1);ML+=pad*0.035;MR+=pad*0.035
# после стука: напряжение — низкий гул + тремоло высоких струн
ten=(np.sin(2*np.pi*55*t)*0.6+np.sin(2*np.pi*58.3*t)*0.4)*seg(37.0,END,2.0,0.2)
trem=np.sin(2*np.pi*hz(88)*t)*(0.5+0.5*np.sign(np.sin(2*np.pi*9*t)))*seg(40.4,END,3.0,0.1)*np.clip((t-40.4)/10,0,1)
ML+=ten*0.06+trem*0.012;MR+=ten*0.06+trem*0.012
ML=ML+fftconvolve(ML,IR)[:N]*0.9;MR=MR+fftconvolve(MR,IR[::-1].copy())[:N]*0.9
L+=ML*4.0;R+=MR*4.0
# ===== ЭМБИЕНТ: ветер порывами, свист, дребезжание окна, скрипы дома, треск печки
g1=0.55+0.45*np.sin(2*np.pi*0.13*t)*np.sin(2*np.pi*0.07*t+1)
w=bp(noise(N),180,900)*g1*0.5;w2=bp(noise(N),900,2500)*np.clip(g1-0.5,0,1)*0.6
whis=np.sin(2*np.pi*np.cumsum(620+160*np.sin(2*np.pi*0.21*t))/SR)*np.clip(g1-0.6,0,1)*0.15
loud=1+0.8*(t>40)-0.6*((t>4.2)&(t<33))
L+=(w+w2*0.8+whis)*loud*0.5;R+=(w*0.9+w2+whis*0.7)*loud*0.5
L+=bp(noise(N),150,700)*0.3*seg(0,4.2,0.1,0.3);R+=bp(noise(N),150,700)*0.3*seg(0,4.2,0.1,0.3)   # хук: сильный ветер
for at in np.arange(1.5,END,3.7):
    if rng.random()<0.6:
        for q in range(int(rng.integers(4,9))):n=int(0.03*SR);add(bp(noise(n),900,3000)*env(n,0.001,0.01),at+q*0.045,0.05,0.4)
for at in rng.uniform(3,END,9):n=int(0.7*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(90+40*bt)*bt+np.sin(2*np.pi*13*bt)*3)*np.hanning(n),at,0.05,rng.uniform(-0.6,0.6))
for at in np.arange(ST['K7'],40.0,0.09):
    if rng.random()<0.35:n=int(0.012*SR);add(hp(noise(n),0.5)*env(n,0.0005,0.003),at,0.05*rng.random(),-0.5)
# ===== ЗВУКИ-СЛОВА
def click(at,g):n=int(0.04*SR);add(bp(noise(n),1500,6000)*env(n,0.0005,0.006),at,g);n=int(0.06*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*2400*bt)*np.exp(-bt*90),at,g*0.5)
click(H[0],0.5);click(H[0]+0.35,0.4)                                        # ЩЁЛК выключатель (света нет)
for o,f in [(0,1200),(0.16,800)]:n=int(0.14*SR);bt=np.arange(n)/SR;add(np.sign(np.sin(2*np.pi*f*bt))*0.4*np.minimum(1,(0.14-bt)/0.02),H[1]+o,0.06)  # ПИК
for o in [0,0.42]:n=int(0.25*SR);bt=np.arange(n)/SR;x=bp(np.sign(np.sin(2*np.pi*(380-200*bt)*bt))+noise(n)*0.3,350,1400)*env(n,0.01,0.08);add(lp(x,0.2),H[2]+o,0.07,0.5)  # ГАВ вдали
add(fftconvolve(np.zeros(10),IR)[:10],0)
for o in [0,0.3,0.6]:n=int(0.15*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*(180-80*bt)*bt)+lp(noise(n),0.3)*0.5)*env(n,0.001,0.03),H[3]+o,0.35)  # ТУК-ТУК
for q in range(12):n=int(0.05*SR);add(hp(noise(n),0.4)*env(n,0.0005,0.01),H[4]+q*0.018+rng.uniform(0,0.01),0.25);boom(H[4],0.2,70,0.15)  # КРАК лёд
n=int(0.5*SR);bt=np.arange(n)/SR;add((bp(noise(n),2000,7000)+sum(np.sin(2*np.pi*f*bt) for f in [1830,2710,3960])*0.3)*env(n,0.002,0.12),H[5],0.3)  # ХРЯСЬ банка
for q in range(7):n=int(0.18*SR);bt=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*bt) for f in [3100+q*60,4800])*np.exp(-bt*30),ST['K8']+0.4+q*0.21,0.05)  # патроны звякают
n=int(0.6*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(2600+500*np.sin(2*np.pi*7*bt))*bt)*np.hanning(n)*0.6,H[6],0.05)   # СКРИП маркер
for i in range(3):boom(H[7+i],0.9+i*0.15,48,0.35);n=int(0.2*SR);add(lp(noise(n),0.25)*env(n,0.001,0.05),H[7+i],0.6);n=int(0.4*SR);add(bp(noise(n),2000,5000)*env(n,0.002,0.1),H[7+i]+0.02,0.08)  # БУМ БУМ БУМ
n=int(0.7*SR);bt=np.arange(n)/SR;add(bp(noise(n),300,2500)*np.sin(np.pi*bt/0.7)**2,H[10]-0.1,0.25)   # ФФФ свеча
for k2,at in enumerate(np.arange(ST['K14']+0.2,ST['K15'],0.55)):step(at,0.3);n=int(0.4*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(140+30*k2)*bt+np.sin(2*np.pi*11*bt)*2)*np.hanning(n),at+0.05,0.03)
click(H[11],0.6);boom(H[11]+0.02,0.25,90,0.1)                               # ЩЁЛК замок
for at in np.arange(ST['K13']+0.3,H[12]-0.2,0.66):
    for off,g in [(0,1),(0.19,0.7)]:n=int(0.18*SR);bt=np.arange(n)/SR;add(np.sin(2*np.pi*(55-80*bt)*bt)*env(n,0.004,0.05),at+off,0.55*g*(0.6+0.4*(at-ST['K13'])/(H[12]-ST['K13'])))
boom(H[12],1.0,40,0.7);n=int(2.5*SR);bt=np.arange(n)/SR;add((np.sin(2*np.pi*880*bt)+np.sin(2*np.pi*932*bt))*np.exp(-bt*1.0)*0.5,H[12],0.05)
# голоса
import os
VO={f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768)(wave.open(f'vo/{f}.wav')) for f in ['narr','mama','papa'] if os.path.exists(f'vo/{f}.wav')}
mb,ma=butter(2,[250/(SR/2),2600/(SR/2)],'band')
V=np.zeros(N);LIP={k:[0.0]*(int(D*30)+2) for k in 'MP'}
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
fin=1+1.0*np.clip((t-H[12]+0.05)/0.05,0,1);L*=fin;R*=fin
pk=np.percentile(np.abs(V[np.abs(V)>0]),99.95) if (np.abs(V)>0).any() else 1;V=np.tanh(V/pk*0.92*1.1)/1.1;L+=V;R+=V
L*=np.clip((D-t)/0.4,0,1);R*=np.clip((D-t)/0.4,0,1)
m=max(np.abs(L).max(),np.abs(R).max());L/=m/0.9;R/=m/0.9
xo=(np.stack([np.clip(L,-1,1),np.clip(R,-1,1)],1)*32767).astype('<i2');w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(xo.tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-b:a','160k','mix.mp3'],check=True);print('ok',D)
