import numpy as np,subprocess,wave,json
SR=48000;DUR=52.6;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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


def L(f):
    x=load('../vo2/'+f+'.mp3');return x/np.abs(x).max()
nr=L('narr');bt=L('baton');mm=L('mama');ot=L('otchim');zh=L('zhora');kz=L('kirza')
for a,b,o in [(0,3.95,0.3),(4.3,6.25,4.5),(6.6,9.15,10.4),(9.65,14.35,13.8),(14.8,16.3,19.0),(16.85,19.95,21.0),(20.35,24.2,38.9)]:add(vo,o,seg(nr,a,b))
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'BMOZK'}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for src,k,parts in [(bt,'B',[(0,2.6,7.3)]),(zh,'Z',[(0,2.6,24.8),(3.2,6.55,28.0)]),(mm,'M',[(0,2.4,32.1)]),(ot,'O',[(0,1.85,35.3)]),(kz,'K',[(0,2.9,46.0)])]:
    for a,b,o in parts:
        sg=seg(src,a,b);add(vo,o,sg,0.95);lip(k,sg,o)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
def noise(t0,d,lo,hi,g,tgt=None):add(tgt if tgt is not None else out,t0,norm(band(nz(d),lo,hi))*env(d,min(0.3,d/3),min(0.3,d/3)),g)
def tone(t0,d,f,g,dec=4,tgt=None):
    tt=np.arange(int(d*SR))/SR;add(tgt if tgt is not None else out,t0,np.sin(2*np.pi*f*tt)*np.exp(-tt*dec)*np.minimum(1,tt/0.01),g)
def step(t0,g=0.12):d=0.09;tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),600,3500))*np.exp(-tt*40),g)
def whoosh(t0,d=0.35,g=0.35):tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),300,2500))*np.sin(np.pi*tt/d)**2,g)
def jingle(t0,n=6,g=0.12):
    for i in range(n):
        for f in [3200,4100,5300]:tone(t0+i*0.05+rng.random()*0.03,0.25,f*(0.9+rng.random()*0.2),g,14,fxo)
def lock(t0,g=0.7):
    for j in range(3):click(t0+j*0.025,g)
    add(fxo,t0,boom(0.12,180),0.3)
CH=[(220,261.6,329.6),(174.6,220,261.6),(130.8,196,261.6),(196,246.9,293.7)]
def pad(t0,d,fr,g):
    tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.005*tt) for f in fr);add(out,t0,s*env(d,0.4,0.4),g)
for a,b in [(0,20.0),(21.0,37.2),(38.0,42.6)]:
    k=a;i=0
    while k<b-0.5:
        d=min(2.0,b-k);c=CH[i%4];pad(k,d,c,0.022)
        for j in range(4):
            if k+j*0.5<b:tone(k+j*0.5,0.6,c[j%3]*2,0.05,6)
        tone(k,1.6,c[0]/2,0.09,1.5);k+=2.0;i+=1
# 1 двор
noise(0,7,200,1200,0.05);add(fxo,0.3,boom(1.2,48),0.8)
for k in np.arange(0.2,4.2,0.36):step(k,0.15);step(k+0.12,0.1)
for k in np.arange(4.6,5.4,0.3):step(k,0.12)
# 2 подсобка
drone(7.0,6.4,55,0.05);noise(7.0,6.4,80,300,0.03)
for k in np.arange(7.2,13.4,1.6):add(out,k,boom(0.15,90),0.05)
whoosh(7.6,0.4,0.3);noise(8.7,0.3,1500,6000,0.25,fxo);jingle(12.35,8,0.14)
# 3 подъезд
noise(13.4,11.0,100,600,0.04)
for k in np.arange(13.4,18.7,0.07):
    if rng.random()>0.8:tone(k,0.05,120,0.04,30)
noise(15.0,0.5,1500,7000,0.3,fxo);jingle(16.1,10,0.16);noise(17.6,0.3,1000,6000,0.25,fxo)
add(fxo,20.15,boom(1.0,45),1.0);tone(20.15,1.4,880,0.06,1.5,fxo);tone(20.15,1.4,932,0.06,1.5,fxo);beat(20.4,21.6,0.35)
jingle(21.3,5,0.15);noise(22.6,0.4,800,4000,0.2,fxo);whoosh(23.0,0.5,0.3)
for k in np.arange(23.2,24.4,0.33):step(k,0.12)
# 4 видеосалон
for k in np.arange(24.4,31.7,0.31):
    if rng.random()>0.35:noise(k,0.08,300,1800,0.08)
drone(24.4,7.3,60,0.05)
for i in range(4):jingle(24.6+i*0.5,2,0.12)
whoosh(29.6,0.3,0.3);jingle(30.3,6,0.18);add(fxo,30.3,boom(0.8,50),0.6);drone(30.3,1.4,40,0.14)
# 5 кухня
for k in np.arange(31.7,38.5,0.5):click(k,0.12)
noise(31.7,6.8,300,2500,0.015)
for k in np.arange(34.6,35.4,0.38):step(k,0.22)
add(fxo,37.2,boom(1.0,45),0.9);beat(37.3,38.5,0.4)
# 6-8 ночь
noise(38.5,11.0,100,700,0.04);drone(38.5,11,41,0.1)
for k in np.arange(38.5,42.9,1.0):click(k,0.08)
lock(43.3,0.9);lock(43.9,0.9)
tt=np.arange(int(1.6*SR))/SR;add(fxo,44.5,np.sign(np.sin(2*np.pi*(200+90*np.sin(2*np.pi*2*tt))*tt))*env(1.6,0.1,0.3)*0.5,0.16)
add(fxo,45.6,boom(0.6,60),0.5);click(45.7,0.5)
beat(46.0,49.0,0.45,0.5);tone(48.0,1.6,3600,0.02,0.5)
for k in [48.1,48.5]:step(k,0.25)
add(fxo,49.0,boom(2.2,36),1.0);tone(49.0,2.0,880,0.06,1.2,fxo);tone(49.0,2.0,932,0.06,1.2,fxo)
add(out,49.4,boom(2.0,42),0.6);drone(49.4,3.2,40,0.12)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.8*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
