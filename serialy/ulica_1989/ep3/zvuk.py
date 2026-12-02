import numpy as np,subprocess,wave,json
SR=48000;DUR=52.2;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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
    x=load('../vo3/'+f+'.mp3');return x/np.abs(x).max()
nr=L('narr');kz=L('kirza');ot=L('otchim');mm=L('mama')
for a,b,o in [(0,4.4,3.1),(4.85,7.55,7.8),(8.05,11.95,20.4),(12.35,15.98,37.9),(16.05,19.05,43.3)]:add(vo,o,seg(nr,a,b))
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'KOM'}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for src,k,parts in [(kz,'K',[(0,2.15,0.6),(3.2,6.95,28.7),(7.7,11.6,33.2)]),(ot,'O',[(0,1.8,10.9),(3.0,6.2,24.6),(6.9,8.65,46.7)]),(mm,'M',[(0,4.55,15.5)])]:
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
def crackle(t0,d,g=0.25,rate=12):
    for k in np.arange(t0,t0+d,1/rate):click(k+rng.random()*0.05,g*rng.random())
def jingle(t0,n=6,g=0.12):
    for i in range(n):
        for f in [3200,4100,5300]:tone(t0+i*0.05+rng.random()*0.03,0.25,f*(0.9+rng.random()*0.2),g,14,fxo)
def lock(t0,g=0.7):
    for j in range(3):click(t0+j*0.025,g)
    add(fxo,t0,boom(0.12,180),0.3)
CH=[(220,261.6,329.6),(174.6,220,261.6),(130.8,196,261.6),(196,246.9,293.7)]
def pad(t0,d,fr,g):
    tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.005*tt) for f in fr);add(out,t0,s*env(d,0.4,0.4),g)
for a,b in [(15.0,27.8),(28.3,36.2),(37.6,43.0)]:
    k=a;i=0
    while k<b-0.5:
        d=min(2.0,b-k);c=CH[i%4];pad(k,d,c,0.02)
        for j in range(4):
            if k+j*0.5<b:tone(k+j*0.5,0.6,c[j%3]*2,0.045,6)
        tone(k,1.6,c[0]/2,0.08,1.5);k+=2.0;i+=1
# 1-2 прихожая ночью
noise(0,15,100,700,0.04);drone(0,15,41,0.11);add(fxo,0.1,boom(1.0,50),0.6)
whoosh(0.9,0.4,0.35);noise(1.0,0.5,2000,6000,0.12,fxo)
for k in [4.9,5.3,5.7]:step(k,0.3)
add(fxo,5.7,boom(1.0,42),0.9);beat(5.8,7.5,0.4)
for k in np.arange(7.6,15,1.0):click(k,0.06)
noise(7.6,7,800,3000,0.01)
for k in np.arange(12.0,12.8,0.35):step(k,0.15)
click(12.9,0.8);click(12.93,0.6);noise(12.9,0.2,800,4000,0.2,fxo);jingle(13.0,3,0.08)
for k in np.arange(13.4,14.3,0.33):step(k,0.18)
add(fxo,14.6,boom(0.6,70),1.0);noise(14.6,0.12,200,3000,0.6,fxo)
# 3 кухня утро
for k in np.arange(15.0,28.3,1.0):click(k,0.1)
noise(15.0,13.3,300,2500,0.012)
for k in np.arange(20.6,24.4,0.25):noise(k,0.12,2500,8000,0.06,fxo)
add(fxo,27.9,boom(1.0,45),0.8);beat(28.0,28.3,0.4)
# 4 гаражи
noise(28.3,9.3,200,1200,0.05);crackle(28.3,9.3,0.16,9)
for f in [2600,3400]:tone(32.6,0.6,f,0.1,6,fxo)
add(fxo,36.3,boom(0.4,60),0.4)
# 5 письмо
for k in np.arange(37.9,41.4,0.18):noise(k,0.12,3000,9000,0.05,fxo)
noise(41.5,1.5,200,1200,0.05);whoosh(41.6,0.5,0.3);add(fxo,42.4,boom(0.3,120),0.5)
# 6 утро, конверт
for k in np.arange(43.0,49.0,1.0):click(k,0.1)
drone(43.0,6.0,41,0.12)
for k in [45.05,45.4]:add(fxo,k,boom(0.25,90),0.6);click(k,0.6)
beat(46.6,48.6,0.45,0.5)
add(fxo,48.6,boom(2.2,36),1.0);tone(48.6,2.0,880,0.06,1.2,fxo);tone(48.6,2.0,932,0.06,1.2,fxo)
add(out,49.0,boom(2.0,42),0.6);drone(49.0,3.2,40,0.12)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.8*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
