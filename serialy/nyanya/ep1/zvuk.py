import numpy as np,subprocess,wave,json
SR=48000;DUR=57.5;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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


def S(t):
    return t if t<13.95 else (t+1.6 if t<35.95 else t+6.5)

n=load('../vo/narr1.mp3');n/=np.abs(n).max();vr=load('../vo/vera1.mp3');vr/=np.abs(vr).max();sn=load('../vo/sonya1.mp3');sn/=np.abs(sn).max()
for a,b,o in [(0.15,3.43,0.3),(3.97,7.5,7.8),(8.05,11.43,15.4),(11.94,13.9,26.8),(14.34,16.6,29.4),(17.14,20.37,32.4),(20.76,24.68,40.6),(25.1,27.44,45.0)]:add(vo,S(o),seg(n,a,b))
nx=load('../vo/narr_x.mp3');nx/=np.abs(nx).max();add(vo,14.0,seg(nx,0.12,2.5));add(vo,37.4,seg(nx,3.12,7.91))
LIP={'V':[0.0]*(int(DUR*30)+2),'S':[0.0]*(int(DUR*30)+2)}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for a,b,o in [(0.12,3.51,3.9),(4.21,8.1,19.2),(8.62,9.9,24.4),(10.41,13.79,36.3)]:
    o=S(o);sg=seg(vr,a,b);add(vo,o,sg,0.95);lip('V',sg,o)
for a,b,o in [(0.02,2.18,11.6),(2.66,3.36,23.4)]:
    o=S(o);sg=seg(sn,a,b);add(vo,o,sg,0.95);lip('S',sg,o)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
def noise(t0,d,lo,hi,g,tgt=None):
    add(tgt if tgt is not None else out,t0,norm(band(nz(d),lo,hi))*env(d,min(0.3,d/3),min(0.3,d/3)),g)
noise(S(0),7.6,100,800,0.03);add(out,S(0),boom(0.8,60),0.3)
tt=np.arange(int(0.08*SR))/SR;add(fxo,S(5.4),np.sin(2*np.pi*1800*tt)*np.exp(-tt*50),0.3)
for k in np.arange(5.8,6.6,0.12):add(out,S(k),boom(0.06,140),0.15)
add(fxo,S(6.6),boom(0.5,60),0.9);add(fxo,S(6.6),norm(band(nz(0.1),300,3000))*np.exp(-np.arange(int(0.1*SR))/SR*30),0.5)
for k in np.arange(7.8,9.8,0.45):add(out,S(k),boom(0.12,110),0.25)
noise(S(7.6),7.6,200,2000,0.02)
drone(S(15.2),11.4,40,0.12);noise(S(15.2),11.4,60,400,0.03)
tt=np.arange(int(0.5*SR))/SR;add(fxo,S(15.6),np.sin(2*np.pi*(300+80*np.sin(2*np.pi*7*tt))*tt)*env(0.5,0.05,0.2)*0.5,0.25)
for k in np.arange(15.4,18.8,0.6):add(out,S(k),boom(0.08,120),0.12)
beat(S(24.4),S(26.6),0.4);add(out,S(24.4),boom(1.2,40),0.7)
noise(S(26.6),2.6,2000,9000,0.06);add(fxo,S(27.4),norm(band(nz(0.3),2500,9000))*env(0.3,0.01,0.2),0.4)
noise(S(29.2),2.8,1500,8000,0.08)
for k in np.arange(29.4,31.8,0.55):add(out,S(k),boom(0.06,130),0.1)
for k in [32.6,32.9,33.1]:noise(S(k),0.25,800,6000,0.3,fxo)
add(out,S(33.2),boom(1.0,45),0.6);add(out,S(34.6),boom(1.0,42),0.6);beat(S(34.6),S(36.0),0.35)
add(fxo,S(36.3),boom(0.8,50),0.9);tt=np.arange(int(0.6*SR))/SR;add(fxo,S(36.3),(np.sin(2*np.pi*880*tt)+np.sin(2*np.pi*932*tt))*np.exp(-tt*4)*0.4,0.4)
drone(S(36.3),4.1,38,0.14)
for k in [37.0,37.3]:noise(S(k),0.12,1000,5000,0.2,fxo)
for k in [40.8,41.8]:tt=np.arange(int(0.8*SR))/SR;add(out,S(k),np.sin(2*np.pi*425*tt)*0.5,0.12)
for i,f in enumerate([950,1400,1800]):tt=np.arange(int(0.3*SR))/SR;add(out,S(42.4+i*0.32),np.sin(2*np.pi*f*tt)*0.5,0.12)
for k in [44.7,45.2]:tt=np.arange(int(0.4*SR))/SR;add(fxo,S(k),np.sign(np.sin(2*np.pi*170*tt))*np.sin(2*np.pi*tt*2.4)**2*0.6,0.35)
drone(S(44.7),3.3,36,0.14);beat(S(45.0),S(48.0),0.45);add(out,S(48.0),boom(2.2,36),1.0)
add(fxo,14.6,boom(0.3,90),0.5);add(out,37.6,boom(1.2,42),0.7);beat(38.0,42.4,0.35)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
