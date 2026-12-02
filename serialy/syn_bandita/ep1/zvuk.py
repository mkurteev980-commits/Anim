import numpy as np,subprocess,wave,json
SR=48000;DUR=52.0;N=int(DUR*SR);rng=np.random.default_rng(5);out=np.zeros(N);vo=np.zeros(N)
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
def whoosh(d=0.35):n=int(d*SR);return norm(band(nz(d),400,6000)*np.sin(np.pi*np.arange(n)/n)**2)
V={k:load(f'../vo/{k}.mp3') for k in ['narr','grom','liza','max','koval']}
for k in V:V[k]/=np.abs(V[k]).max()
PL=[('narr',0.12,2.96,0.2),('narr',3.34,4.34,3.3),('narr',4.7,6.96,4.66),('narr',7.32,10.02,10.4),('narr',10.48,12.42,13.4),('narr',12.96,14.42,15.5),('narr',14.84,18.04,23.7),('narr',18.46,20.2,29.9),('narr',20.58,23.42,32.5),('narr',23.94,26.5,38.4),('narr',26.86,30.58,41.5),
 ('grom',0.12,2.84,7.35),('liza',0.08,3.12,17.2),('liza',3.46,6.02,27.1),('max',0.12,2.72,20.5),('koval',0.08,1.3,35.6),('koval',1.72,3.54,45.8)]
LIPS={}
for k,a,b,o in PL:
    s=seg(V[k],a,b);add(vo,o,s,0.95)
    if k!='narr':
        L=LIPS.setdefault(k,[0.0]*(int(DUR*30)+2));h=SR//30
        for i in range(0,len(s)-h,h):
            fi=int(o*30)+i//h
            if fi<len(L):L[fi]=float(np.sqrt(np.mean(s[i:i+h]**2)))
for k in LIPS:m=max(LIPS[k]);LIPS[k]=[round(min(1,v/m*1.4),2) for v in LIPS[k]]
json.dump(LIPS,open('lips.json','w'))
# музыка-фон: низкий пульс
for k in np.arange(0,48.6,0.5):add(out,k,boom(0.25,48),0.12)
t=np.arange(int(48.6*SR))/SR;add(out,0,np.sin(2*np.pi*110*t)*0.3*(0.5+0.5*np.sin(2*np.pi*t/8)),0.03)
# двор: гул детей
add(out,0,norm(band(nz(3.2),300,2500))*0.5,0.05);add(out,10.3,norm(band(nz(5.0),300,2500))*0.5,0.06)
add(out,0.0,boom(1.2,40),0.6)
# машина
t=np.arange(int(4.0*SR))/SR;add(out,3.2,(np.sin(2*np.pi*55*t)+0.5*np.sign(np.sin(2*np.pi*27*t)))*np.minimum(1,t/0.3)*np.minimum(1,(4-t)/0.3),0.1)
add(out,6.95,whoosh(0.25),0.15)
t=np.arange(int(0.5*SR))/SR;add(out,7.35-0.4,norm(band(nz(0.4),200,1500))*0.5,0.0)
# стекло опускается (до слов)

# дверь джипа хлопает
add(out,10.3,boom(0.4,80),0.5)
# школа: звонок коротко перед классом
t=np.arange(int(0.18*SR))/SR;add(out,15.3,np.sin(2*np.pi*1800*t)*np.sign(np.sin(2*np.pi*30*t))*np.exp(-t*6),0.15)
# сердечки
for k in [16.25,16.55,16.85]:tt=np.arange(int(0.1*SR))/SR;add(out,k,np.sin(2*np.pi*(1500+1000*tt*10)*tt)*np.exp(-tt*30),0.06)
# коридор шаги
for k in np.arange(23.6,26.6,0.42):add(out,k,norm(band(nz(0.05),300,3000))*np.exp(-np.arange(int(0.05*SR))/SR*60),0.08)
# звонок в дверь
for k,f in [(31.72,1320),(31.98,1046)]:tt=np.arange(int(0.45*SR))/SR;add(out,k,(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2*tt))*np.exp(-tt*5),0.2)
# дверь открывается
add(out,32.42,norm(band(nz(0.4),150,900))*np.linspace(1,0,int(0.4*SR)),0.12)
drone(38.3,3.1,44,0.12);add(out,38.3,boom(0.9,46),0.6)
add(out,41.4,boom(1.2,42),0.7);beat(41.4,45.6,0.35)
add(out,43.4,norm(band(nz(0.25),2000,8000))*np.linspace(1,0,int(0.25*SR)),0.0)
add(out,45.6,boom(1.0,40),0.8);drone(45.6,3.0,40,0.14);add(out,48.6,boom(2.0,38),0.9)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95
fo=int(0.7*SR);mix[-fo:]*=np.linspace(1,0,fo)
np.save('sfx_raw.npy',out);np.save('duck.npy',duck);np.save('vo_norm.npy',vo);json.dump({'DUR':DUR},open('warp.json','w'))
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
