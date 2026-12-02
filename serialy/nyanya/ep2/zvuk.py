import numpy as np,subprocess,wave,json
SR=48000;DUR=61.6;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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


n=load('../vo/narr2.mp3');n/=np.abs(n).max();vr=load('../vo/vera2.mp3');vr/=np.abs(vr).max();gl=load('../vo/galya2.mp3');gl/=np.abs(gl).max();tm=load('../vo/tim2.mp3');tm/=np.abs(tm).max()
for a,b,o in [(0.15,3.64,7.8),(4.3,6.83,11.8),(7.34,8.7,15.1),(13.47,16.54,45.8)]:add(vo,o,seg(n,a,b))
nx=load('../vo/narr_x.mp3');nx/=np.abs(nx).max();add(vo,42.1,seg(nx,8.48,11.67))
LIP={'V':[0.0]*(int(DUR*30)+2),'G':[0.0]*(int(DUR*30)+2),'T':[0.0]*(int(DUR*30)+2),'D':[0.0]*(int(DUR*30)+2)}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for src,k,lst in [(vr,'V',[(0.15,4.11,0.5),(4.63,5.71,5.0),(6.22,9.94,51.1)]),(gl,'G',[(0.05,2.78,18.4),(3.33,9.11,24.9)]),(tm,'T',[(0.1,3.33,21.4)]),(load('../vo/galya3.mp3'),'G',[(0.12,4.0,30.9)]),(load('../vo/tim3.mp3'),'T',[(0.04,2.1,35.2)]),(load('../vo/vera3.mp3'),'V',[(0.09,2.94,55.1)])]:
    for a,b,o in lst:
        sg=seg(src,a,b);add(vo,o,sg,0.95);lip(k,sg,o)
dd=load('../vo/dad3.mp3');dd/=np.abs(dd).max();sg=seg(dd,0.04,4.23);add(vo,37.6,norm(band(sg,350,3400))*0.8,0.95);lip('D',sg,37.6)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
def noise(t0,d,lo,hi,g,tgt=None):
    add(tgt if tgt is not None else out,t0,norm(band(nz(d),lo,hi))*env(d,min(0.3,d/3),min(0.3,d/3)),g)
drone(0,7.6,40,0.12);noise(0,7.6,60,400,0.03);add(out,0,boom(1.0,45),0.5)
noise(6.3,0.3,800,5000,0.4,fxo)
for k in np.arange(7.6,11.6,0.5):tt=np.arange(int(0.04*SR))/SR;add(out,k,np.sin(2*np.pi*2400*tt)*np.exp(-tt*80),0.15)
add(out,7.6,boom(1.0,42),0.6)
noise(12.0,0.2,500,3000,0.3,fxo)
tt=np.arange(int(0.08*SR))/SR;add(fxo,13.0,norm(band(nz(0.08),2000,8000))*np.exp(-tt*40),0.8);add(out,13.0,boom(0.8,45),0.5)
tt=np.arange(int(0.7*SR))/SR;add(fxo,15.3,np.sin(2*np.pi*(220+60*np.sin(2*np.pi*6*tt))*tt)*env(0.7,0.05,0.3)*0.5,0.3)
tt=np.arange(int(16*SR))/SR;add(out,15.0,np.sin(2*np.pi*100*tt)*0.5+np.sin(2*np.pi*200*tt)*0.2,0.03);noise(15.0,16,80,500,0.03)
for k in [17.2,17.45,17.7,17.95]:add(fxo,k,boom(0.15,110),0.7)
for k in [18.2,18.35]:noise(k,0.12,2000,8000,0.3,fxo)
tt=np.arange(int(0.6*SR))/SR;add(fxo,18.4,np.sin(2*np.pi*(700+300*np.sin(np.pi*tt/0.6))*tt)*env(0.6,0.05,0.3)*0.4,0.35)
add(out,25.8,boom(1.2,42),0.6);beat(27.0,31.0,0.4)
add(out,31.5,boom(1.2,42),0.6)
for i,f in enumerate([1209,1336,1477]):tt=np.arange(int(0.12*SR))/SR;add(fxo,35.0+i*0.18,np.sin(2*np.pi*f*tt)*0.5,0.3)
drone(35.0,7.0,40,0.1);beat(42.0,45.6,0.4);add(out,42.0,boom(1.0,45),0.5)
add(out,47.4,boom(1.4,38),0.9);drone(45.6,4.5,36,0.14)
tt=np.arange(int(1.0*SR))/SR;add(fxo,50.7,np.sin(2*np.pi*(180+50*np.sin(2*np.pi*5*tt))*tt)*env(1.0,0.05,0.3)*0.6,0.4);add(fxo,50.7,boom(0.8,50),0.8)
drone(50.1,8.5,36,0.16);beat(51.1,58.6,0.45)
for k in np.arange(55.4,56.6,0.3):add(out,k,boom(0.08,140),0.2)
add(out,58.6,boom(2.2,36),1.0)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
