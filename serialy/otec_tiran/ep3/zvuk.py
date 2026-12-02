import numpy as np,subprocess,wave,json
SR=48000;DUR=50.5;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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
V='/home/claude/work/tiran/vo/'
n=load(V+'narr3.mp3');n/=np.abs(n).max()
for a,b,o in [(0.0,3.6,0.3),(3.9,7.4,4.3),(7.75,9.55,12.1),(9.8,14.45,14.3),(14.88,17.8,19.5),(18.1,21.7,25.2),(21.98,24.0,31.2),(24.3,28.7,37.6),(29.0,31.55,42.4)]:add(vo,o,seg(n,a,b))
L_={k:load(V+f+'.mp3') for k,f in [('T','tema3'),('D','dad3'),('G','girl3')]}
for k in L_:L_[k]/=np.abs(L_[k]).max()
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'TDG'}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for k,a,b,o in [('T',0.1,3.7,8.1),('D',0.08,2.05,22.8),('G',0.03,1.65,29.2),('D',2.48,5.95,33.6)]:
    sg=seg(L_[k],a,b);add(vo,o,sg,0.95);lip(k,sg,o)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
add(out,0,boom(1.2,42),0.5);drone(0,4.2,40,0.1)
drone(4.2,7.7,46,0.05)
for k in np.arange(4.6,11.5,0.9):add(out,k,norm(band(nz(0.12),1200,5000))*np.exp(-np.arange(int(0.12*SR))/SR*30),0.07)
add(out,11.9,boom(0.8,46),0.4);drone(11.9,2.3,38,0.1)
for k in np.arange(14.5,16.8,0.18):add(out,k,norm(band(nz(0.08),2500,7000))*np.exp(-np.arange(int(0.08*SR))/SR*35),0.05)
drone(19.3,3.3,36,0.12);beat(19.5,22.6,0.3,0.5)
add(out,22.6,boom(1.0,44),0.6)
drone(25.0,6.0,48,0.04)
add(out,31.0,boom(0.8,42),0.4);drone(31.0,6.3,36,0.1)
drone(37.3,5.0,40,0.08);add(out,42.2,boom(1.4,38),0.8);drone(42.2,5.4,34,0.13);beat(42.4,47.6,0.4)
add(out,47.6,boom(2.2,36),1.0)
fxo=np.zeros(N)
# --- звуки под слова-эффекты ---
def tt(d):return np.arange(int(d*SR))/SR
def sh_click(t0,g):
    for dt,f in [(0,3200),(0.06,2400)]:
        x=tt(0.05);add(fxo,t0+dt,(np.sin(2*np.pi*f*x)*0.6+norm(band(nz(0.05),2000,8000)))*np.exp(-x*140),g)
def sh_bam(t0,g):
    x=tt(0.9);add(fxo,t0,np.sin(2*np.pi*70*(1+2*np.exp(-x*20))*x)*np.exp(-x*6),g)
    add(fxo,t0,norm(band(nz(0.4),150,2500))*np.exp(-tt(0.4)*12),g*0.7)
    x=tt(1.2);add(fxo,t0+0.01,sum(np.sin(2*np.pi*f*x)*np.exp(-x*k) for f,k in [(420,6),(780,8),(1310,10)])/3,g*0.35)
def sh_splat(t0,g):
    d=0.5;x=tt(d);n0=nz(d);out_s=np.zeros(len(x))
    for i in range(5):
        c=600+i*250;seg_=band(n0*np.exp(-((x-i*0.06)**2)/0.0015),c*0.6,c*1.6);out_s+=seg_
    add(fxo,t0,norm(out_s)*np.exp(-x*5),g);add(fxo,t0,np.sin(2*np.pi*90*x)*np.exp(-x*14),g*0.6)
def sh_thud(t0,g):
    x=tt(0.7);add(fxo,t0,np.sin(2*np.pi*55*(1+1.2*np.exp(-x*15))*x)*np.exp(-x*7),g)
    add(fxo,t0+0.02,norm(band(nz(0.8),1500,7000))*np.exp(-tt(0.8)*5)*np.abs(np.sin(tt(0.8)*40)),g*0.35)
def sh_grab(t0,g):
    x=tt(0.35);add(fxo,t0,norm(band(nz(0.35),400,3500))*np.sin(np.pi*x/0.35)**2,g)
    x=tt(0.15);add(fxo,t0+0.25,norm(band(nz(0.15),200,1500))*np.exp(-x*25),g*0.8)
def sh_screech(t0,d,g):
    x=tt(d);f=2400+300*np.sin(2*np.pi*7*x)-600*x/d;ph=np.cumsum(f)/SR*2*np.pi
    sig=(np.sin(ph)+0.4*np.sin(2*ph))*0.6+norm(band(nz(d),2500,7000))*0.5
    add(fxo,t0,sig*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.25),g)
def sh_creak(t0,d,g):
    x=tt(d);f=900+500*np.sin(np.pi*x/d)+80*np.sin(2*np.pi*23*x);ph=np.cumsum(f)/SR*2*np.pi
    add(fxo,t0,np.sign(np.sin(ph))*0.3*np.sin(np.pi*x/d)+np.sin(ph)*0.4*np.sin(np.pi*x/d),g)


def crunch(t0,g):
    x=tt(0.25);add(fxo,t0,norm(band(nz(0.25),1500,7000))*np.exp(-x*14)*(np.abs(np.sin(x*120))>0.3),g)
def rustle(t0,g):
    x=tt(0.6);add(fxo,t0,norm(band(nz(0.6),1500,6000))*np.sin(np.pi*x/0.6)*np.abs(np.sin(x*30)),g)
def buzz(t0,d,g):
    x=tt(d);add(fxo,t0,(np.sign(np.sin(2*np.pi*170*x))*0.4+np.sin(2*np.pi*340*x)*0.3)*(np.sin(2*np.pi*3*x)>0),g)
for k in [5.0,5.9,6.8]:crunch(k,0.4)
rustle(18.1,0.5)
for k in np.arange(19.6,22.4,0.24):add(fxo,k,np.sin(2*np.pi*70*tt(0.12))*np.exp(-tt(0.12)*30),0.5)
sh_bam(22.7,0.85);buzz(38.9,1.6,0.18);sh_click(42.4,0.4)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.6*SR);mix[-fo:]*=np.linspace(1,0,fo)
np.save('sfx_raw.npy',out);np.save('duck.npy',duck);np.save('vo_norm.npy',vo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
