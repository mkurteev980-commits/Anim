import numpy as np,subprocess,wave,json
SR=48000;DUR=56.0;N=int(DUR*SR);rng=np.random.default_rng(21);out=np.zeros(N);vo=np.zeros(N)
def load(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'<f4').astype(float)
def add(b,t,s,g=1):
    i=int(t*SR);j=min(len(b),i+len(s))
    if j>i:b[i:j]+=s[:j-i]*g
def band(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*((f>=lo)&(f<=hi)),len(x))
def nz(d):return rng.standard_normal(int(d*SR))
def norm(x):return x/(np.abs(x).max()+1e-9)
def boom(d,f):
    t=np.arange(int(d*SR))/SR;fr=f*(1+1.5*np.exp(-t*12));return norm(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*3.2))
def seg(x,a,b):
    s=x[int(max(0,a-0.03)*SR):int((b+0.08)*SR)].copy();f=int(0.015*SR);s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f);return s
def drone(t0,d,f=42,g=0.1):
    t=np.arange(int(d*SR))/SR;add(out,t0,(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t))*np.minimum(1,t/0.5)*np.minimum(1,(d-t)/0.5),g)
def beat(t0,t1,g=0.4):
    k=t0
    while k<t1:add(out,k,boom(0.18,55),g);add(out,k+0.18,boom(0.18,55),g*0.7);k+=0.62
n=load('../vo/narr2.mp3');n/=np.abs(n).max()
for a,b,o in [(0.12,1.66,0.3),(2.16,4.42,4.7),(5.06,7.34,8.1),(7.8,9.6,11.1),(10.26,12.4,17.9),(12.84,13.26,20.4),(13.62,16.28,22.6),(16.7,19.34,26.1),(19.7,20.7,29.1)]:add(vo,o,seg(n,a,b))
d=load('../vo/dad2.mp3');d/=np.abs(d).max();tm=load('../vo/tema.mp3');tm/=np.abs(tm).max()
LIP={'D':[0.0]*(int(DUR*30)+2),'T':[0.0]*(int(DUR*30)+2),'M':[0.0]*(int(DUR*30)+2)}
n2=load('../vo/narr2c.mp3');n2/=np.abs(n2).max();mm=load('../vo/mom2.mp3');mm/=np.abs(mm).max()
for a,b,o in [(0.11,1.79,36.1),(2.47,3.68,38.0),(4.29,5.65,44.0),(6.23,7.9,45.8),(8.37,9.31,50.1),(9.72,10.67,51.3)]:add(vo,o,seg(n2,a,b))
def muff(x,hi):y=band(x,90,hi);y=y+np.concatenate([np.zeros(int(0.045*SR)),y[:-int(0.045*SR)]])*0.35;return norm(y)
dm=np.zeros_like(d);dm[:]=d;dm[int(0.1*SR):int(1.9*SR)]=muff(d[int(0.1*SR):int(1.9*SR)],1300)
mm2=muff(mm,2600)
for k,src,a,b,o,g in [('D',d,0.24,1.72,2.05,0.95),('D',d,2.44,3.98,13.5,0.95),('D',d,4.58,5.92,15.7,0.95),('T',tm,0.2,2.12,32.5,1.0),('D',dm,0.24,1.72,39.5,1.0),('M',mm2,0.19,1.02,41.4,0.85)]:
    sg=seg(src,a,b);add(vo,o,sg,g);h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for k in LIP:m=max(LIP[k]);LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
add(out,0,boom(1.2,42),0.7);drone(0,4.6,44,0.12);beat(0.2,4.5,0.3)

drone(4.6,3.4,46,0.08)
for k in np.arange(8.0,11.0,0.43):add(out,k,norm(band(nz(0.07),150,1800))*np.exp(-np.arange(int(0.07*SR))/SR*40),0.22)
add(out,11.4,norm(band(nz(0.6),200,3000))*np.sin(np.linspace(0,np.pi,int(0.6*SR))),0.12)
add(out,11.0,boom(0.8,48),0.5)
add(out,13.2,boom(0.6,55),0.3)
add(out,15.4,boom(1.0,44),0.7);drone(15.4,2.4,40,0.14)
add(out,17.8,boom(0.6,48),0.3)
add(out,20.85,norm(band(nz(0.8),2000,7000))*np.abs(np.sin(np.linspace(0,18,int(0.8*SR)))),0.05)
add(out,21.0,boom(1.0,44),0.6)
t=np.arange(int(3.5*SR))/SR;add(out,22.5,np.sin(2*np.pi*220*t)*0.4*np.sin(np.pi*t/3.5),0.03)
for k in np.arange(22.5,26.0,1.0):tt=np.arange(int(0.03*SR))/SR;add(out,k+0.05,norm(band(nz(0.03),2500,8000))*np.exp(-tt*150),0.06)
for k in [26.0]:
    t=np.arange(int(0.08*SR))/SR
t=np.arange(int(5.5*SR))/SR;ring=np.sin(2*np.pi*1400*t)*(np.sin(2*np.pi*t*2)>0)*(t%1<0.6);add(out,26.0,band(ring,800,3000),0.02)
add(out,29.0,boom(1.3,40),0.9);beat(29.1,31.6,0.4)
add(out,31.6,norm(band(nz(1.0),150,900))*np.linspace(1,0,int(1.0*SR))*np.abs(np.sin(np.linspace(0,30,int(1.0*SR)))),0.18)
drone(31.6,4.4,40,0.14);beat(32.0,36.0,0.35)
fxo=np.zeros(N)
add(out,36.0,boom(1.0,44),0.6);drone(36.0,7.0,38,0.14)
add(out,36.0,norm(band(nz(5.0),60,400))*0.5,0.08)
w=norm(band(nz(0.35),300,3000))*np.linspace(0,1,int(0.35*SR))**2;add(fxo,42.62,w,0.5)
add(fxo,43.0,boom(1.4,40),1.0);s=norm(band(nz(0.09),700,5000))*np.exp(-np.arange(int(0.09*SR))/SR*40);add(fxo,43.0,s,0.9)
for i in range(10):
    dd=0.04+rng.random()*0.08;tt=np.arange(int(dd*SR))/SR;g=norm(band(nz(dd),2500,11000))*np.exp(-tt*50)+0.4*np.sin(2*np.pi*(3000+rng.random()*4000)*tt)*np.exp(-tt*40);add(fxo,43.38+i*0.035+rng.random()*0.02,g,0.45)
add(fxo,43.62,boom(0.6,62),0.7)
beat(44.0,45.6,0.45)
for k in np.arange(45.7,47.5,0.2):add(out,k,boom(0.12,90),0.35)
add(fxo,47.6,boom(1.0,48),0.95);add(fxo,47.6,norm(band(nz(0.15),200,4000))*np.exp(-np.arange(int(0.15*SR))/SR*25),0.7)
add(out,47.9,norm(band(nz(2.2),150,1200))*np.sin(np.linspace(0,np.pi,int(2.2*SR))),0.12)
for k in np.arange(48.0,50.0,0.19):tt=np.arange(int(0.06*SR))/SR;add(out,k,norm(band(nz(0.06),400,3500))*np.exp(-tt*60),0.3)
for k in [50.0,50.55]:tt=np.arange(int(0.42*SR))/SR;add(fxo,k,np.sign(np.sin(2*np.pi*170*tt))*np.sin(2*np.pi*tt*2.4)**2*0.6,0.35)
drone(50.0,3.8,40,0.12)
for k in [52.3,53.0]:tt=np.arange(int(0.35*SR))/SR;add(fxo,k,(np.sin(2*np.pi*1320*tt)+0.6*np.sin(2*np.pi*1980*tt))*np.exp(-tt*9),0.2)
beat(53.0,53.8,0.45);add(fxo,53.8,boom(2.0,38),0.9)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
np.save('sfx_raw.npy',out);np.save('duck.npy',duck);np.save('vo_norm.npy',vo);json.dump({'DUR':DUR},open('warp.json','w'))
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
