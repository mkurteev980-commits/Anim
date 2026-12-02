import numpy as np,subprocess,wave,json
SR=48000;DUR=53.0;N=int(DUR*SR);rng=np.random.default_rng(11);out=np.zeros(N);vo=np.zeros(N)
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
def tick(g=0.09):tt=np.arange(int(0.03*SR))/SR;return norm(band(nz(0.03),2500,8000))*np.exp(-tt*150)*g
def drone(t0,d,f=42,g=0.1):
    t=np.arange(int(d*SR))/SR;add(out,t0,(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t))*np.minimum(1,t/0.5)*np.minimum(1,(d-t)/0.5),g)
def beat(t0,t1,g=0.4):
    k=t0
    while k<t1:
        add(out,k,boom(0.18,55),g);add(out,k+0.18,boom(0.18,55),g*0.7);k+=0.62
def whoosh(d=0.35):n=int(d*SR);return norm(band(nz(d),400,6000)*np.sin(np.pi*np.arange(n)/n)**2)
def buzz(t0):
    t=np.arange(int(0.38*SR))/SR;b=np.sign(np.sin(2*np.pi*170*t))*0.6+np.sin(2*np.pi*340*t)*0.4;add(out,t0,band(b,100,2000)*np.minimum(1,t/0.02)*np.minimum(1,(0.38-t)/0.03),0.5)
nar=load('../vo/narr.mp3');dad=load('../vo/dad.mp3');nar/=np.abs(nar).max();dad/=np.abs(dad).max()
NS=[(0.06,3.12,0.25),(3.52,4.72,3.5),(5.04,6.0,4.95),(6.24,7.34,6.05),(7.62,8.62,7.3),(8.88,10.34,8.45),(10.84,12.58,10.45),(13.0,14.18,12.4),
 (14.66,16.02,18.45),(16.32,18.14,20.0),(18.5,20.0,22.0),(20.3,21.46,23.7),(21.74,22.24,25.0),(22.68,23.88,26.1),(24.34,26.64,28.7),(27.0,28.74,31.3),(29.28,30.92,39.9),(31.28,32.36,41.8)]
DS=[(0.02,1.3,14.1),(1.74,2.86,17.12),(3.26,3.76,27.75),(4.12,6.4,34.6)]
for a,b,o in NS:add(vo,o,seg(nar,a,b))
lip=np.zeros(int(DUR*30)+2)
for a,b,o in DS:
    s=seg(dad,a,b);add(vo,o,s,0.95);h=SR//30
    for i in range(0,len(s)-h,h):
        fi=int(o*30)+i//h
        if fi<len(lip):lip[fi]=np.sqrt(np.mean(s[i:i+h]**2))
lip=np.clip(lip/lip.max()*1.4,0,1);json.dump([round(float(v),2) for v in lip],open('lip.json','w'))
def lipof(x,o):
    L=np.zeros(int(DUR*30)+2);h=SR//30
    for i in range(0,len(x)-h,h):
        fi=int(o*30)+i//h
        if fi<len(L):L[fi]=np.sqrt(np.mean(x[i:i+h]**2))
    return [round(float(v),2) for v in np.clip(L/L.max()*1.4,0,1)]
g=load('../vo/girl.mp3');g/=np.abs(g).max();m=load('../vo/mom.mp3');m/=np.abs(m).max()
gs=seg(g,0.1,1.68);ms=seg(m,0.1,2.5);add(vo,15.45,gs,0.9);add(vo,37.15,ms,0.95)
json.dump({'G':lipof(gs,15.45),'M':lipof(ms,37.15)},open('lip2.json','w'))
# фон
add(out,0,norm(band(nz(DUR),60,400)),0.04)
for k in np.arange(0,10.3,1.0):add(out,k+0.05,tick(),1)
for k in np.arange(10.3,18.3,1.0):add(out,k+0.05,tick(0.13),1)
drone(0,3.4,55,0.07)
# правила: пишет маркер
for ts in [4.95,6.05,7.3,8.45]:add(out,ts,norm(band(nz(0.45),1500,7000))*np.abs(np.sin(np.linspace(0,14,int(0.45*SR)))),0.06)
add(out,9.95,whoosh(0.2),0.1)
# ужин: звон ложки
for k in [10.6,11.9,13.8]:tt=np.arange(int(0.5*SR))/SR;add(out,k,(np.sin(2*np.pi*2600*tt)+0.5*np.sin(2*np.pi*4100*tt))*np.exp(-tt*9),0.05)
add(out,14.0,boom(0.8,48),0.4);drone(14.0,4.3,40,0.1)
add(out,18.3,whoosh(0.3),0.25)
# комната
drone(18.3,7.7,44,0.06);add(out,19.85,norm(band(nz(0.2),300,3000))*np.exp(-np.arange(int(0.2*SR))/SR*20),0.2)
for ts in [22.0,22.5,23.7,25.0]:tt=np.arange(int(0.12*SR))/SR;add(out,ts,np.sin(2*np.pi*(1200+600*(tt>0.05))*tt)*np.exp(-tt*25),0.12)
# 21:00
add(out,26.0,boom(1.2,44),0.7);add(out,27.45,whoosh(0.25),0.25);add(out,27.45,boom(0.8,48),0.45)
for k in np.arange(28.6,31.2,0.38):tt=np.arange(int(0.02*SR))/SR;add(out,k,norm(band(nz(0.02),3000,9000))*np.exp(-tt*300),0.07)
for k in np.arange(26.0,31.2,1.0):add(out,k,tick(0.1),1)
drone(31.2,3.2,42,0.12);buzz(33.2);buzz(33.7)
add(out,34.4,boom(1.0,44),0.8)
# мама входит
for k in [37.05,37.45,37.85]:add(out,k,norm(band(nz(0.06),200,2500))*np.exp(-np.arange(int(0.06*SR))/SR*60),0.12)
drone(37.0,6.6,46,0.08)
# интрига
beat(43.6,47.4,0.45);add(out,43.6,boom(1.0,44),0.6)
t=np.arange(int(3.8*SR))/SR;add(out,43.6,np.sin(2*np.pi*(220+60*t/3.8)*t)*0.5*np.minimum(1,t/0.5),0.05)
add(out,45.1,boom(0.6,60),0.5);add(out,47.4,boom(2.0,40),0.9)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95
np.save('sfx_raw.npy',out);np.save('duck.npy',duck);np.save('vo_norm.npy',vo);json.dump({'DUR':DUR},open('warp.json','w'))
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
