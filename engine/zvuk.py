import numpy as np,subprocess,wave,json
SR=48000;DUR=49.5;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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


n=load('../vo/narr2.mp3');n/=np.abs(n).max();dr=load('../vo/drv3.mp3');dr/=np.abs(dr).max();mx=load('../vo/max2.mp3');mx/=np.abs(mx).max();ks=load('../vo/kas2.mp3');ks/=np.abs(ks).max()
for a,b,o in [(0.11,2.65,0.3),(3.18,6.32,3.4),(6.69,9.64,9.8),(10.05,13.07,17.2),(13.57,14.8,25.4),(15.28,16.61,33.2),(17.0,19.22,42.2)]:add(vo,o,seg(n,a,b))
LIP={'D':[0.0]*(int(DUR*30)+2),'M':[0.0]*(int(DUR*30)+2),'K':[0.0]*(int(DUR*30)+2)}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
def phone(x):return norm(band(x,350,3400))*0.8
for a,b,o,ph in [(0.18,2.18,6.8,0),(2.63,3.82,15.3,0),(4.42,6.51,30.2,1),(7.0,9.42,34.8,1)]:
    sg=seg(dr,a,b);add(vo,o,phone(sg) if ph else sg,0.95)
    if not ph:lip('D',sg,o)
for a,b,o in [(0.88,2.79,21.6),(3.29,5.57,27.4)]:
    sg=seg(mx,a,b);add(vo,o,sg,0.95);lip('M',sg,o)
for a,b,o in [(0.13,1.39,23.7),(2.05,3.63,38.8)]:
    sg=seg(ks,a,b);add(vo,o,sg,0.95);lip('K',sg,o)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
def ding(t0,g=0.3):
    tt=np.arange(int(0.25*SR))/SR;add(fxo,t0,np.sin(2*np.pi*2000*tt)*np.exp(-tt*14),g)
add(out,0,boom(1.4,40),0.7);drone(0,3.2,40,0.12)
t=np.arange(int(3.2*SR))/SR;add(out,0,norm(band(nz(3.2),30,160))*env(3.2,0.3,0.3),0.15)
# переезд: звонок
for k in np.arange(3.2,17.0,0.42):ding(k,0.12)
drone(3.2,6.4,42,0.1)
for k in [10.0,10.4,10.8,11.2]:click(k,0.3)
add(fxo,12.45,boom(0.35,70),0.7);add(fxo,12.9,boom(0.6,60),0.9);add(fxo,15.2,boom(0.35,75),0.6);add(fxo,15.2,norm(band(nz(0.12),200,2500))*np.exp(-np.arange(int(0.12*SR))/SR*30),0.5);add(fxo,12.9,norm(band(nz(0.1),300,3000))*np.exp(-np.arange(int(0.1*SR))/SR*30),0.6)
for i in range(14):
    dd=0.04+rng.random()*0.08;tt=np.arange(int(dd*SR))/SR;g=norm(band(nz(dd),2500,11000))*np.exp(-tt*50)+0.4*np.sin(2*np.pi*(3000+rng.random()*4000)*tt)*np.exp(-tt*40);add(fxo,13.0+i*0.03+rng.random()*0.02,g,0.45)
# поезд
tt=np.arange(int(1.4*SR))/SR;add(fxo,14.2,(np.sin(2*np.pi*440*tt)+np.sin(2*np.pi*554*tt))*env(1.4,0.05,0.3)*0.5,0.5)
tr=norm(band(nz(3.0),40,900))*env(3.0,0.2,0.6);clk=np.zeros(len(tr))
for k in np.arange(0,3.0,0.18):i=int(k*SR);clk[i:i+800]+=np.exp(-np.arange(800)/120)
add(out,14.0,tr*0.6+clk*0.5,0.4)
for k in np.arange(15.0,17.0,0.21):add(out,k,boom(0.1,95),0.25)
# лес
add(out,17.0,boom(0.8,50),0.4)
for k in np.arange(17.2,21.3,0.19):tt=np.arange(int(0.07*SR))/SR;add(out,k,norm(band(nz(0.07),150,1500))*np.exp(-tt*50),0.3)
add(out,17.0,norm(band(nz(4.4),200,1500))*env(4.4,0.5,0.5),0.04)
# заправка
ding(21.4,0.5);ding(21.55,0.4);add(out,21.4,norm(band(nz(19.0),50,120))*env(19.0,0.3,0.3),0.04)
for i,k in enumerate([25.7,26.1,26.5]):tt=np.arange(int(0.18*SR))/SR;add(fxo,k,(np.sin(2*np.pi*697*tt)+np.sin(2*np.pi*(1209 if i<2 else 1336)*tt))*0.5,0.3)
for k in [26.8]:tt=np.arange(int(0.5*SR))/SR;add(out,k,np.sin(2*np.pi*425*tt)*0.5,0.12)
add(out,30.0,boom(1.2,42),0.6);drone(30.0,8.0,38,0.12);beat(33.0,38.0,0.4)
t=np.arange(int(2.0*SR))/SR;add(out,38.0,norm(band(nz(2.0),40,300))*np.sin(np.pi*t/2.0),0.3)
add(fxo,41.7,norm(band(nz(0.06),800,5000))*np.exp(-np.arange(int(0.06*SR))/SR*60),0.9);add(fxo,41.7,boom(0.3,80),0.6);add(out,41.8,boom(1.4,38),0.8)
beat(42.2,46.0,0.42);add(out,46.0,boom(2.2,36),1.0)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
