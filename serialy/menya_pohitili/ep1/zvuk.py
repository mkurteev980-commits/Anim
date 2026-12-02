import numpy as np,subprocess,wave,json
SR=48000;DUR=47.0;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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
n=load('../vo/narr.mp3');n/=np.abs(n).max()
NAR=[(0.0,4.5,0.25),(5.06,9.96,5.3),(10.4,13.4,13.7),(13.86,17.34,17.3),(17.7,21.56,21.3),(21.88,24.02,25.5),(24.36,28.26,32.2),(28.62,30.14,36.6),(30.54,33.72,40.8)]
for a,b,o in NAR:add(vo,o,seg(n,a,b))
sl=load('../vo/slava.mp3');sl/=np.abs(sl).max();nw=load('../vo/news.mp3');nw/=np.abs(nw).max();wh=load('../vo/whisper.mp3');wh/=np.abs(wh).max()
LIP={'S':[0.0]*(int(DUR*30)+2),'A':[0.0]*(int(DUR*30)+2)}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
sg=seg(sl,0.0,3.0);add(vo,10.5,sg,0.95);lip('S',sg,10.5)
# новости — «из телевизора»: узкая полоса
sg=seg(nw,0.0,4.3);tv=band(sg,300,3800);tv=norm(tv)*0.8;add(vo,27.7,tv,0.9);lip('A',sg,27.7)
sg=seg(wh,0.0,2.2);add(vo,38.3,sg,1.0)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
# --- SFX ---
add(out,0,boom(1.4,40),0.8);drone(0,5.1,42,0.12)
for k in np.arange(0.6,5.0,1.7):add(out,k,norm(band(nz(0.04),2000,7000))*np.exp(-np.arange(int(0.04*SR))/SR*90),0.08)  # капли
rain(5.1,8.5,0.07);add(out,5.1,boom(0.8,50),0.4)
t=np.arange(int(1.6*SR))/SR;add(out,5.2,norm(band(nz(1.6),60,400))*np.sin(np.pi*t/1.6),0.2)   # машина подъезжает
click(6.9,0.3)
add(out,10.4,boom(0.6,52),0.35)
add(out,13.6,boom(0.7,48),0.4);rain(13.6,3.3,0.03)
for k in [14.2,14.7]:click(k,0.15)
t=np.arange(int(1.5*SR))/SR;add(out,15.5,np.sin(2*np.pi*(300-180*t/1.5)*t)*np.linspace(0.5,0,len(t)),0.05)
add(out,16.9,boom(1.6,36),0.9)
drone(17.1,4.0,40,0.12);click(18.0,0.1);click(19.2,0.1)
for k in np.arange(19.8,21.1,0.5):add(out,k,np.sin(2*np.pi*2200*np.arange(int(0.06*SR))/SR)*np.exp(-np.arange(int(0.06*SR))/SR*40),0.05)
add(out,19.7,boom(0.8,50),0.4)
drone(21.1,4.3,44,0.1);metal(21.4,0.18)
add(out,21.9,norm(band(nz(0.7),300,2500))*env(0.7,0.05,0.2),0.12)
for k in np.arange(23.9,25.2,0.45):add(out,k,boom(0.12,90),0.15)
add(out,25.4,boom(1.0,44),0.5);add(out,25.6,norm(band(nz(1.8),80,600))*env(1.8,0.3,0.6),0.12)
add(out,27.6,norm(band(nz(0.25),1000,8000))*env(0.25,0.01,0.1),0.2)
t=np.arange(int(4.4*SR))/SR;add(out,27.7,np.sin(2*np.pi*15625/4*t)*0.0+band(nz(4.4),5000,9000)*0.3,0.02)
add(out,32.1,boom(1.0,46),0.5);drone(32.1,4.3,40,0.12)
add(out,35.5,boom(1.3,40),0.8);beat(35.6,36.4,0.35)
drone(36.4,7.8,36,0.14)
click(37.95,0.6);metal(38.0,0.25)
t=np.arange(int(1.4*SR))/SR;add(out,38.3,norm(band(nz(1.4),200,1500))*np.sin(np.pi*t/1.4)*np.abs(np.sin(t*9)),0.08)
add(out,40.6,boom(1.4,38),0.9);beat(40.8,44.0,0.4)
add(out,44.2,boom(2.2,36),1.0)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
np.save('sfx_raw.npy',out);np.save('duck.npy',duck);np.save('vo_norm.npy',vo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
