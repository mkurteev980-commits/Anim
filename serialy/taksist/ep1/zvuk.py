import numpy as np,subprocess,wave,json
SR=48000;DUR=54.1;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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

n=load('../vo/narr1.mp3');n/=np.abs(n).max();dr=load('../vo/drv2.mp3');dr/=np.abs(dr).max();nw=load('../vo/news1.mp3');nw/=np.abs(nw).max();mx=load('../vo/max1.mp3');mx/=np.abs(mx).max()
for a,b,o in [(0.19,4.04,0.3),(4.69,6.48,4.5),(7.03,9.87,6.8),(10.49,11.55,14.3),(12.23,15.29,22.5),(15.81,18.38,31.2),(18.81,22.42,34.0),(22.88,23.76,41.5),(24.29,25.8,45.8),(26.34,27.85,47.7)]:add(vo,o,seg(n,a,b))
nb=load('../vo/narr1b.mp3');nb/=np.abs(nb).max();add(vo,37.9,seg(nb,0.12,3.53))
LIP={'D':[0.0]*(int(DUR*30)+2),'M':[0.0]*(int(DUR*30)+2),'A':[0.0]*(int(DUR*30)+2)}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for a,b,o in [(0.1,3.35,10.0),(3.95,4.91,21.0),(5.45,7.4,28.4),(7.97,10.2,42.8)]:
    sg=seg(dr,a,b);add(vo,o,sg,0.95);lip('D',sg,o)
sg=seg(nw,0.02,5.09);tv=norm(band(sg,300,3600))*0.75;add(vo,15.6,tv,0.9);lip('A',sg,15.6)
sg=seg(mx,0.04,2.46);add(vo,25.8,sg,0.95);lip('M',sg,25.8)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
add(out,0,boom(1.4,40),0.7);rain(0,14.0,0.08);drone(0,6.6,42,0.1)
for k in np.arange(0.5,4.4,1.3):add(out,k,norm(band(nz(0.04),2000,7000))*np.exp(-np.arange(int(0.04*SR))/SR*90),0.08)
add(out,4.4,np.sin(2*np.pi*1200*np.arange(int(0.12*SR))/SR)*np.exp(-np.arange(int(0.12*SR))/SR*25),0.12)
t=np.arange(int(2.2*SR))/SR;add(out,6.6,norm(band(nz(2.2),40,300))*np.sin(np.pi*t/2.2),0.35)
add(fxo,7.9,norm(band(nz(0.5),300,5000))*np.exp(-np.arange(int(0.5*SR))/SR*8),0.6)
add(fxo,9.6,boom(0.5,70),0.8);add(fxo,9.6,norm(band(nz(0.08),300,3000))*np.exp(-np.arange(int(0.08*SR))/SR*40),0.5)
eng=norm(band(nz(39.6),30,180));add(out,14.0,eng*env(39.6,0.5,0.8),0.14);add(out,14.0,norm(band(nz(35.4),2500,9000))*env(35.4,0.5,0.5),0.025)
add(out,14.0,boom(0.8,48),0.4)
add(out,15.5,norm(band(nz(0.3),1000,8000))*env(0.3,0.01,0.1),0.15)
click(21.0,0.7);add(fxo,21.0,norm(band(nz(0.05),1500,6000))*np.exp(-np.arange(int(0.05*SR))/SR*100),0.7)
for k in np.arange(22.5,23.4,0.4):click(k,0.25)
t=np.arange(int(1.0*SR))/SR;add(fxo,23.5,norm(band(nz(1.0),1500,5000))*np.sin(np.pi*t/1.0)*(1+0.5*np.sin(2*np.pi*31*t)),0.5)
drone(25.7,5.3,40,0.1)
t=np.arange(int(0.7*SR))/SR;add(fxo,31.6,np.sin(2*np.pi*(900-500*t/0.7)*t)*np.exp(-t*3),0.25)
for k in [32.8,33.3,34.1,34.4]:add(fxo,k,norm(band(nz(0.25),800,6000))*env(0.25,0.02,0.15),0.35)
add(out,34.0,boom(1.2,42),0.7);beat(35.8,37.8,0.35);add(out,37.8,boom(1.4,40),0.8);add(fxo,37.8,norm(band(nz(0.3),800,6000))*env(0.3,0.02,0.2),0.4);beat(38.4,41.4,0.35)
for k in [41.5,41.62]:add(fxo,k,norm(band(nz(0.06),800,5000))*np.exp(-np.arange(int(0.06*SR))/SR*60),0.9);add(fxo,k,boom(0.25,90),0.6)
add(out,41.5,boom(1.4,38),0.9);drone(41.5,8.0,36,0.14);beat(42.8,49.4,0.42)
click(50.4,0.8);add(fxo,50.4,boom(0.5,60),0.5)
add(out,51.2,boom(2.2,36),1.0)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
