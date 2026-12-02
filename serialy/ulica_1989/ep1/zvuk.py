import numpy as np,subprocess,wave,json
SR=48000;DUR=56.8;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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
    x=load('../vo/'+f+'.mp3');return x/np.abs(x).max()
nr=L('narr');kz=L('kirza');bt=L('baton');ot=L('otchim');zh=L('zhora')
for a,b,o in [(0.0,6.45,0.3),(7.05,11.95,7.2),(12.3,19.5,20.0),(19.9,21.95,32.4),(22.3,24.85,40.1),(25.15,27.55,43.0),(27.75,31.05,45.8)]:add(vo,o,seg(nr,a,b))
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'KBOZ'}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for src,k,parts in [(kz,'K',[(0,1.8,13.6),(2.8,5.35,16.0)]),(bt,'B',[(0,3.45,27.9),(4.4,5.7,34.7)]),(ot,'O',[(0,3.3,36.5),(4.1,5.9,51.3)]),(zh,'Z',[(0,1.85,49.1)])]:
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
# музыкальная подложка (синт 80-х)
CH=[(220,261.6,329.6),(174.6,220,261.6),(130.8,196,261.6),(196,246.9,293.7)]
def pad(t0,d,fr,g):
    tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.005*tt) for f in fr);add(out,t0,s*env(d,0.4,0.4),g)
def pluck(t0,f,g):tone(t0,0.6,f,g,6)
segs=[(0,26.2),(27.6,31.5),(33.4,39.4),(40.0,52.6)]
for a,b in segs:
    k=a;i=0
    while k<b-0.5:
        d=min(2.0,b-k);c=CH[i%4];pad(k,d,c,0.022)
        for j in range(4):
            if k+j*0.5<b:pluck(k+j*0.5,c[j%3]*2,0.05)
        tone(k,1.6,c[0]/2,0.09,1.5);k+=2.0;i+=1
# 1 двор
noise(0,6.8,200,1200,0.05);add(fxo,0.3,boom(1.2,48),0.8)
for k in np.arange(0.3,5.2,0.38):step(k,0.16)
tone(3.0,0.5,700,0.03,3);tone(3.3,0.5,660,0.03,3)
# 2 гаражи
noise(6.8,6.6,150,900,0.06);drone(6.8,6.6,44,0.12)
for k in np.arange(6.8,8.0,0.33):step(k,0.12)
whoosh(7.85,0.3,0.4);add(fxo,8.05,boom(0.5,70),0.8);noise(8.05,0.15,200,2000,0.5,fxo)
whoosh(9.25,0.35,0.4)
for f in [2400,3100,3900]:tone(10.0,0.5,f,0.12,9,fxo)
whoosh(10.75,0.3,0.5);add(fxo,11.1,boom(0.4,60),0.7)
for k in range(14):click(11.1+k*0.012+rng.random()*0.01,0.9)
noise(11.1,0.35,2000,9000,0.6,fxo)
# 3 Кирза
noise(13.4,6.4,200,1200,0.05);crackle(13.4,6.4,0.18,9)
for k in np.arange(13.4,14.8,0.36):step(k,0.15)
whoosh(18.6,0.5,0.35)
# 4 видеосалон
drone(19.8,6.4,60,0.06)
for k in np.arange(19.8,26.2,0.31):
    if rng.random()>0.35:noise(k,0.08,300,1800,0.12)
for k in [20.4,21.0,21.6,22.9,23.3]:tone(k,0.3,2600+rng.random()*600,0.05,12,fxo)
for k in np.arange(19.9,21.6,0.36):step(k,0.1)
tt=np.arange(int(0.12*SR))/SR;add(fxo,24.75,np.sin(2*np.pi*(500-2000*tt)*tt)*np.exp(-tt*40),0.7);noise(24.75,0.05,1000,5000,0.4,fxo)
tt=np.arange(int(0.9*SR))/SR;add(fxo,26.2,np.sign(np.sin(2*np.pi*(240+60*np.sin(2*np.pi*3*tt))*tt))*env(0.9,0.05,0.2)*0.5,0.18)
add(fxo,26.3,boom(1.5,40),0.9);drone(26.3,1.3,38,0.16)
for k in np.arange(26.4,27.6,0.38):step(k,0.2)
# 5 проверка
noise(27.6,8.6,150,900,0.05);crackle(27.6,8.6,0.16,9)
for k in [28.3,28.7,29.1,29.6]:
    for j in range(3):click(k+j*0.02,0.7)
drone(29.6,2.0,40,0.12);whoosh(31.2,0.3,0.5)
add(fxo,31.6,boom(0.8,55),1.0);noise(31.6,0.12,300,4000,0.8,fxo)
whoosh(31.8,0.35,0.3);noise(32.15,0.4,100,900,0.5,fxo)
beat(31.7,33.4,0.5);tone(31.6,1.8,3800,0.025,1)
noise(33.5,0.6,200,1500,0.15,fxo);noise(35.1,0.06,800,4000,0.4,fxo)
# 6 кухня
for k in np.arange(36.2,42.8,1.0):click(k,0.12)
tt=np.arange(int(5.0*SR))/SR;add(out,37.3,np.sin(2*np.pi*(1900+60*np.sin(2*np.pi*5*tt))*tt)*env(5.0,0.8,0.5),0.025)
noise(36.2,6.6,300,2500,0.015)
add(fxo,39.45,boom(0.6,65),1.0);noise(39.45,0.1,200,3000,0.6,fxo)
for k in range(8):click(39.5+rng.random()*0.3,0.5)
whoosh(40.6,0.6,0.25);noise(41.6,0.05,800,4000,0.3,fxo)
# 7-8 ночь
noise(42.8,10.8,100,700,0.05)
for k in np.arange(42.8,45.6,1.0):click(k,0.1)
drone(43.0,10.5,41,0.12)
for k in np.arange(44.1,45.5,0.4):step(k,0.06)
add(fxo,45.45,boom(0.35,90),0.6);noise(45.45,0.08,300,3000,0.4,fxo)
tt=np.arange(int(8.0*SR))/SR;add(out,45.6,np.sin(2*np.pi*32*tt)*(0.6+0.4*np.sin(2*np.pi*11*tt))*env(8.0,0.6,0.6),0.12)
for k in np.arange(47.4,52.5,0.13):noise(k,0.06,2000,7000,0.18 if k<48.95 else 0.25,fxo)
# 9 финал
beat(52.0,53.1,0.4,0.5);add(fxo,53.1,boom(2.2,36),1.0);tone(53.1,2.0,880,0.06,1.2,fxo);tone(53.1,2.0,932,0.06,1.2,fxo)
add(out,53.6,boom(2.0,42),0.6);drone(53.6,3.2,40,0.12)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.8*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
