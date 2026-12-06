import numpy as np,subprocess,wave,json
SR=48000;DUR=53.0;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
def load(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'<f4').astype(float)
def add(b,t,s,g=1):
    i=int(t*SR);j=min(len(b),i+len(s))
    if j>i:b[i:j]+=s[:j-i]*g
def band(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*((f>=lo)&(f<=hi)),len(x))
def nz(d):return rng.standard_normal(int(d*SR))
def norm(x):return x/(np.abs(x).max()+1e-9)
def env(d,a=0.3,r=0.3):
    t=np.arange(int(d*SR))/SR;return np.minimum(1,t/a)*np.minimum(1,(d-t)/r)
def boom(d,f):
    t=np.arange(int(d*SR))/SR;fr=f*(1+1.5*np.exp(-t*12));return norm(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*3.2))
def seg(x,a,b):
    s=x[int(max(0,a-0.03)*SR):int((b+0.08)*SR)].copy();f=int(0.015*SR);s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f);return s
def drone(t0,d,f=42,g=0.1):
    t=np.arange(int(d*SR))/SR;add(out,t0,(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t))*env(d,0.5,0.5),g)
def beat(t0,t1,g=0.4,p=0.62):
    k=t0
    while k<t1:add(out,k,boom(0.18,55),g);add(out,k+0.18,boom(0.18,55),g*0.7);k+=p
def click(t0,g=0.5):
    d=0.05;tt=np.arange(int(d*SR))/SR;add(out,t0,norm(band(nz(d),1500,6000))*np.exp(-tt*120),g)
def metal(t0,g=0.4):
    d=1.2;tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*k) for f,k in [(310,4),(587,5),(912,7),(1430,9)]);add(out,t0,norm(s),g)
def rain(t0,d,g=0.06):add(out,t0,norm(band(nz(d),1200,9000))*env(d,0.4,0.4),g)


# Серия 5 — звук без голоса (голос добавить потом в vo и смешать с ducking)
# --- голоса (ElevenLabs, флоу aYC2IGUieYjcgja9usTr)
exec(open('timings.py').read())
def L(f):
    x=load('vo/'+f+'.mp3');return x/np.abs(x).max()
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'DGB'}
def lipc(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
nr=L('narr')
for a,b,o in NAR:add(vo,o,seg(nr,a,b),0.95)
for f,k,parts in [('papa','D',PAPA),('girl','G',GIRL),('baba','B',BABA)]:
    x=L(f)
    for a,b,o in parts:sg=seg(x,a,b);add(vo,o,sg,0.95);lipc(k,sg,o)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
def tone(t0,d,f,g,dec=4,tgt=None):
    tt=np.arange(int(d*SR))/SR;add(tgt if tgt is not None else out,t0,np.sin(2*np.pi*f*tt)*np.exp(-tt*dec)*np.minimum(1,tt/0.01),g)
def noise(t0,d,lo,hi,g,tgt=None):add(tgt if tgt is not None else out,t0,norm(band(nz(d),lo,hi))*env(d,min(0.3,d/3),min(0.3,d/3)),g)
def step(t0,g=0.12):d=0.09;tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),600,3500))*np.exp(-tt*40),g)
def whoosh(t0,d=0.35,g=0.35):tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),300,2500))*np.sin(np.pi*tt/d)**2,g)
def fclick(t0,g=0.5):d=0.05;tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),1500,6000))*np.exp(-tt*120),g)
def engine(t0,d,g=0.1,f=38):
    tt=np.arange(int(d*SR))/SR;s=np.sin(2*np.pi*f*tt+0.6*np.sin(2*np.pi*3*tt))+0.4*np.sin(2*np.pi*2*f*tt);add(out,t0,(s*0.6+0.4*norm(band(nz(d),60,400)))*env(d,0.3,0.3),g)
# --- музыка: пианино + пэд (тревожный минор)
CHD=[(220,261.6,329.6),(174.6,220,261.6),(196,246.9,293.7),(164.8,207.7,246.9)]
def pad(t0,d,fr,g):
    tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.005*tt) for f in fr);add(out,t0,s*env(d,0.5,0.5),g)
def piano(t0,f,g):
    tt=np.arange(int(1.6*SR))/SR;s=(np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*2*f*tt)+0.15*np.sin(2*np.pi*3*f*tt))*np.exp(-tt*3);add(out,t0,s,g);add(out,t0+0.23,s,g*0.35)
for a,b in [(3.4,24.8),(27.8,36.0)]:
    k=a;i=0
    while k<b-0.4:
        d=min(2.0,b-k);c=CHD[i%4];pad(k,d,c,0.018)
        for j in range(4):
            if k+j*0.5<b:piano(k+j*0.5,c[(j*2)%3]*2,0.035)
        tone(k,1.6,c[0]/2,0.07,1.5);k+=2.0;i+=1
# --- 0–3.4 остановка, дверь, замок
noise(0,3.4,150,1200,0.04)
for k in np.arange(0.1,1.5,0.36):step(k,0.15)
add(fxo,1.65,boom(0.4,70),0.5);noise(1.65,0.15,300,3000,0.4,fxo)
for j in range(3):fclick(2.55+j*0.02,0.8)
add(fxo,2.55,boom(0.2,160),0.4);add(out,0.05,boom(1.4,40),0.6)
# --- поездка 3.4–17.4: мотор, поворотник
engine(3.4,14.2,0.08)
for k in np.arange(5.3,6.8,0.35):fclick(k,0.35)
noise(5.1,1.7,300,3000,0.05)
whoosh(6.75,0.3,0.25)
for k in [10.4,12.2]:whoosh(k,0.25,0.15)
drone(12.0,5.4,41,0.09);beat(12.2,14.6,0.3)
# скрип кожи руля
tt=np.arange(int(0.8*SR))/SR;add(fxo,15.6,np.sin(2*np.pi*(320+180*np.sin(2*np.pi*7*tt))*tt)*norm(band(nz(0.8),200,2000))*env(0.8,0.05,0.2),0.45)
# --- тормоз и дом бабушки 17.4–24.8
tt=np.arange(int(1.0*SR))/SR;add(fxo,17.5,norm(band(nz(1.0),800,6000))*np.exp(-tt*3)*np.minimum(1,tt/0.05),0.4)
engine(17.4,1.4,0.08,30)
noise(17.4,7.4,1500,6000,0.02)
for k in np.arange(17.6,24.6,1.3):
    for j in range(3):tone(k+j*0.11+rng.random()*0.1,0.12,2800+rng.random()*1400,0.04,18)
for k in [19.6,20.0]:add(fxo,k,boom(0.25,110),0.9);noise(k,0.08,300,2500,0.5,fxo)
tt=np.arange(int(0.9*SR))/SR;add(fxo,20.6,np.sin(2*np.pi*(260+120*tt)*tt)*norm(band(nz(0.9),300,1800))*env(0.9,0.1,0.3),0.3)
# --- бледнеет 24.8–27.8: удар, гул
add(fxo,24.85,boom(1.4,38),0.9);drone(24.8,3.0,40,0.12);beat(25.2,27.6,0.38)
# --- понимание 27.8–36
noise(27.8,8,1500,6000,0.015)
for k in np.arange(32.3,33.8,0.4):step(k,0.2)
add(fxo,33.9,boom(0.5,60),1.0);noise(33.9,0.15,200,2500,0.7,fxo)
drone(34.0,2.0,42,0.1)
# --- телефон 36–44.8
drone(36.0,8.8,40,0.11)
for k in [36.8,37.7]:
    for i in range(6):tone(k+i*0.08,0.07,95,0.5,6,fxo)
tone(38.5,0.5,1568,0.15,6,fxo);tone(38.62,0.5,2093,0.12,6,fxo)
for k in [40.8,42.0,43.2]:
    for i in range(5):fclick(k+i*0.07,0.15)
    tone(k+0.5,0.2,1200,0.12,12,fxo)
beat(41.0,44.6,0.4,0.55)
# --- зеркало и «дай телефон» 44.8–50
add(fxo,44.9,boom(1.6,36),1.0);tone(44.9,2.4,880,0.05,1.0,fxo);tone(44.9,2.4,932,0.05,1.0,fxo)
drone(44.8,5.2,38,0.13);beat(45.2,49.6,0.5,0.45)
whoosh(48.0,0.5,0.4)
add(fxo,49.6,boom(2.2,34),1.0);noise(49.6,0.2,200,3000,0.6,fxo)
add(out,50.0,boom(2.4,42),0.6);drone(50.0,3.0,40,0.1)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.8*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.95+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.8*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
