import numpy as np,subprocess,wave,json
SR=48000;DUR=54.0;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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


# Серия 6 — голоса (флоу 5OaJMhlBVE0oar11gLdz) + звук
exec(open('timings.py').read())
def L(f):
    x=load('vo/'+f+'.mp3');return x/np.abs(x).max()
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'DGB'}
def lipc(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
nr=L('narr')
for a,b,o in NAR:add(vo,o,seg(nr,a,b),0.95)
for f,k,parts in [('papa','D',PAPA),('girl','G',GIRL),('baba','B',BABA)]:
    x=L(f)
    for a,b,o in parts:sg=seg(x,a,b);add(vo,o,sg,0.95 if f!='baba' or o<20 else 1.1);lipc(k,sg,o)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
def tone(t0,d,f,g,dec=4,tgt=None):
    tt=np.arange(int(d*SR))/SR;add(tgt if tgt is not None else out,t0,np.sin(2*np.pi*f*tt)*np.exp(-tt*dec)*np.minimum(1,tt/0.01),g)
def noise(t0,d,lo,hi,g,tgt=None):add(tgt if tgt is not None else out,t0,norm(band(nz(d),lo,hi))*env(d,min(0.3,d/3),min(0.3,d/3)),g)
def step(t0,g=0.12):d=0.09;tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),600,3500))*np.exp(-tt*40),g)
def whoosh(t0,d=0.35,g=0.35):tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),300,2500))*np.sin(np.pi*tt/d)**2,g)
def fclick(t0,g=0.5):d=0.05;tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),1500,6000))*np.exp(-tt*120),g)
# --- музыка: тревожное пианино + пэд
CHD=[(220,261.6,329.6),(174.6,220,261.6),(196,246.9,293.7),(164.8,207.7,246.9)]
def pad(t0,d,fr,g):
    tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.005*tt) for f in fr);add(out,t0,s*env(d,0.5,0.5),g)
def piano(t0,f,g):
    tt=np.arange(int(1.6*SR))/SR;s=(np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*2*f*tt)+0.15*np.sin(2*np.pi*3*f*tt))*np.exp(-tt*3);add(out,t0,s,g);add(out,t0+0.23,s,g*0.35)
for a,b in [(0.0,9.8),(17.2,28.4),(34.6,42.0)]:
    k=a;i=0
    while k<b-0.4:
        d=min(2.0,b-k);c=CHD[i%4];pad(k,d,c,0.018)
        for j in range(4):
            if k+j*0.5<b:piano(k+j*0.5,c[(j*2)%3]*2,0.035)
        tone(k,1.6,c[0]/2,0.07,1.5);k+=2.0;i+=1
# фон: ветер и птицы у дачи
noise(0,51.2,200,1400,0.02)
for k in np.arange(11.0,51.0,1.7):
    for j in range(3):tone(k+j*0.11+rng.random()*0.1,0.12,2800+rng.random()*1400,0.025,18)
# 0–7: тишина в салоне, удар на «не ври мне»
add(out,0.05,boom(1.4,40),0.6);drone(0,7.0,41,0.08);beat(2.4,7.0,0.3)
add(fxo,5.4,boom(0.8,46),0.7)
# 7–10 тянется, кожа сиденья
tt=np.arange(int(1.2*SR))/SR;add(fxo,7.4,np.sin(2*np.pi*(260+140*np.sin(2*np.pi*6*tt))*tt)*norm(band(nz(1.2),200,2000))*env(1.2,0.1,0.3),0.35)
whoosh(7.5,0.5,0.4)
# стук в стекло
for k in [10.0,10.32]:add(fxo,k,boom(0.2,180),0.8);noise(k,0.06,1500,6000,0.6,fxo);tone(k,0.25,1900,0.15,20,fxo)
# 15–17 дверь открывается, шаги, ХЛОП
fclick(15.1,0.6);noise(15.1,0.4,300,2500,0.15,fxo)
for k in np.arange(15.4,16.3,0.33):step(k,0.2)
add(fxo,16.38,boom(0.5,70),1.0);noise(16.38,0.15,200,2500,0.7,fxo)
# 17–24 телефон
tone(17.6,0.5,1568,0.15,6,fxo);tone(17.72,0.5,2093,0.12,6,fxo)
for k in [20.3,21.1,22.1]:
    for i in range(5):fclick(k+i*0.07,0.15)
    tone(k+0.45,0.2,1200,0.12,12,fxo)
beat(20.3,23.8,0.38,0.55);drone(20.2,4.0,40,0.1)
# 24–28 калитка, шарф: проезжает машина, ветер
noise(24.1,1.2,100,900,0.25,fxo);noise(24.1,4.3,300,2000,0.05)
tone(26.6,2.0,880,0.04,1.0,fxo);tone(26.6,2.0,1318,0.03,1.0,fxo)
# 28–31 дёрг ручки
for k in [28.75,29.35,30.0]:add(fxo,k,boom(0.15,140),0.6);noise(k,0.12,400,3000,0.5,fxo)
drone(28.5,6.2,40,0.11);beat(28.6,34.4,0.35,0.6)
# 31–34 щёлк детского замка (флешбек)
for j in range(3):fclick(32.2+j*0.02,0.9)
add(fxo,32.2,boom(0.25,170),0.5);tone(31.4,3.0,660,0.03,0.8,fxo)
# 34–42 шёпот
noise(39.0,2.8,2000,7000,0.02)
add(fxo,42.0,boom(1.6,36),1.0);drone(42.0,1.8,38,0.12)
# 43.6–47.5 вибрация
for k in [44.0,44.9]:
    for i in range(6):tone(k+i*0.08,0.07,95,0.5,6,fxo)
tone(45.8,0.5,1568,0.15,6,fxo);add(fxo,45.8,boom(1.2,40),0.8)
# финал: бабушка поворачивается — сердцебиение и удар
drone(47.5,3.7,38,0.13);beat(47.6,51.0,0.55,0.48)
tone(48.0,3.0,880,0.04,0.8,fxo);tone(48.0,3.0,932,0.04,0.8,fxo)
add(fxo,51.2,boom(2.2,34),1.0);noise(51.2,0.2,200,3000,0.6,fxo);add(out,51.5,boom(2.4,42),0.6)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.8*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.95+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.8*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
