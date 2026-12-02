import numpy as np,subprocess,wave,json
SR=48000;DUR=50.0;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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
n=load('../vo/narr2.mp3');n/=np.abs(n).max();nb=load('../vo/narr2b.mp3');nb/=np.abs(nb).max()
for src,a,b,o in [(n,0.0,6.32,0.3),(n,6.96,12.42,12.5),(n,12.94,16.4,18.4),(nb,0.12,3.52,22.2),(n,17.36,19.28,28.5),(nb,4.02,6.96,30.8),(n,19.66,23.36,36.9),(nb,7.35,10.77,43.1)]:add(vo,o,seg(src,a,b))
vk=load('../vo/vika.mp3');vk/=np.abs(vk).max();lb=load('../vo/lebed.mp3');lb/=np.abs(lb).max();lb2=load('../vo/lebed2.mp3');lb2/=np.abs(lb2).max();dn=load('../vo/danya2.mp3');dn/=np.abs(dn).max()
LIP={'V':[0.0]*(int(DUR*30)+2),'L':[0.0]*(int(DUR*30)+2),'D':[0.0]*(int(DUR*30)+2)}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
sg=seg(dn,0.2,2.41);add(vo,7.0,sg,0.95);lip('D',sg,7.0)
sg=seg(vk,0.0,2.56);add(vo,9.5,sg,0.95);lip('V',sg,9.5)
sg=seg(vk,3.0,5.04);add(vo,26.0,sg,0.95);lip('V',sg,26.0)
sg=seg(lb,0.0,2.34);add(vo,34.1,sg,0.95);lip('L',sg,34.1)
sg=seg(lb2,0.06,1.82);add(vo,41.0,sg,0.95);lip('L',sg,41.0)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
add(out,0,boom(1.4,40),0.8);drone(0,3.0,40,0.12);metal(0.2,0.15)
t=np.arange(int(2.6*SR))/SR;add(out,3.0,norm(band(nz(2.6),80,500))*env(2.6,0.3,0.5),0.08);add(out,3.0,np.sin(2*np.pi*660*t)*np.exp(-t*2)*0.5,0.06)
add(out,5.6,boom(1.0,44),0.6);drone(5.6,6.8,42,0.1);add(out,7.0,boom(0.6,52),0.3);add(out,9.4,boom(0.6,48),0.3)
for k in np.arange(12.4,14.1,0.5):add(out,k,boom(0.14,110),0.22);add(out,k+0.05,norm(band(nz(0.12),200,1200))*np.exp(-np.arange(int(0.12*SR))/SR*30),0.06)
add(out,14.1,boom(0.8,48),0.4);drone(14.1,4.2,38,0.12)
add(out,17.3,boom(1.4,38),0.9);beat(17.4,18.3,0.35)
add(out,18.3,norm(band(nz(0.5),1500,6000))*env(0.5,0.05,0.2),0.08);drone(18.3,3.8,44,0.1);add(out,21.0,boom(1.0,42),0.6)
add(out,22.1,boom(1.0,40),0.5);drone(22.1,3.8,36,0.13);t=np.arange(int(3.6*SR))/SR;add(out,22.2,np.sin(2*np.pi*220*t)*0.3*env(3.6,0.8,0.8)+np.sin(2*np.pi*233*t)*0.3*env(3.6,0.8,0.8),0.04)
add(out,25.9,norm(band(nz(0.6),200,2000))*env(0.6,0.05,0.3),0.15);add(out,25.9,norm(band(nz(2.4),300,3000))*env(2.4,0.4,0.4),0.04)
beat(28.3,30.6,0.4,0.42)
for k in np.arange(28.3,30.4,0.3):add(out,k,norm(band(nz(0.08),100,900))*np.exp(-np.arange(int(0.08*SR))/SR*40),0.12)
add(out,30.0,boom(1.2,50),0.7);t=np.arange(int(3.5*SR))/SR;add(out,30.2,norm(band(nz(3.5),60,500))*env(3.5,0.6,0.8),0.18)
beat(30.8,33.9,0.45,0.55)
add(out,34.0,boom(0.8,46),0.4);drone(34.0,2.6,40,0.08)
add(out,36.6,boom(1.0,40),0.6);drone(36.6,4.3,36,0.13)
add(out,38.6,np.sin(2*np.pi*1200*np.arange(int(0.12*SR))/SR)*np.exp(-np.arange(int(0.12*SR))/SR*25),0.12);add(out,38.8,np.sin(2*np.pi*1500*np.arange(int(0.12*SR))/SR)*np.exp(-np.arange(int(0.12*SR))/SR*25),0.12)
add(out,39.6,boom(1.4,38),0.9)
t=np.arange(int(6*SR))/SR;add(out,40.9,norm(band(nz(6),50,400))*env(6,0.5,1.0),0.1);click(42.6,0.4)
add(out,44.6,boom(1.0,44),0.5);t=np.arange(int(1.2*SR))/SR;add(out,44.7,norm(band(nz(1.2),800,4000))*env(1.2,0.3,0.4),0.06)
add(out,46.2,boom(1.4,38),0.8);add(out,46.9,boom(2.2,36),1.0)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
np.save('sfx_raw.npy',out);np.save('duck.npy',duck);np.save('vo_norm.npy',vo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
