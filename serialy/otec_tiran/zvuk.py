import numpy as np,subprocess,wave,json
SR=48000;DUR=10.6;N=int(DUR*SR);rng=np.random.default_rng(7);out=np.zeros(N);vo=np.zeros(N)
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
    s=x[int(a*SR):int(b*SR)].copy();f=int(0.015*SR);s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f);return s
nar=load('vo/narr.mp3');dad=load('vo/dad.mp3');nar/=np.abs(nar).max();dad/=np.abs(dad).max()
add(vo,0.25,seg(nar,0.04,3.22));add(vo,3.7,seg(dad,3.25,3.86),1.0);add(vo,4.95,seg(nar,24.32,26.68));add(vo,7.45,seg(nar,26.98,28.85))
# липсинк папы
d=seg(dad,3.25,3.86);h=SR//30;env=[float(np.sqrt(np.mean(d[i:i+h]**2))) for i in range(0,len(d),h)];m=max(env);lip=[0]*int(3.7*30)+[round(min(1,e/m*1.3),2) for e in env]
json.dump(lip,open('lip.json','w'))
# фон: комнатный тон + часы
add(out,0,norm(band(nz(DUR),60,400))*0.5,0.05)
for k in np.arange(0.0,7.3,1.0):
    tt=np.arange(int(0.03*SR))/SR;add(out,k+0.05,norm(band(nz(0.03),2500,8000))*np.exp(-tt*150),0.10)
t=np.arange(int(3.4*SR))/SR;add(out,0,np.sin(2*np.pi*55*t)*np.minimum(1,t/0.5)*np.minimum(1,(3.4-t)/0.3),0.08)
# рука вперёд — шорох до слова
add(out,3.4,norm(band(nz(0.25),400,5000)*np.sin(np.pi*np.arange(int(0.25*SR))/(0.25*SR))**2),0.25)
add(out,3.4,boom(0.8,48),0.5)
# листание: тихие тапы
for k in np.arange(5.0,7.3,0.38):
    tt=np.arange(int(0.02*SR))/SR;add(out,k,norm(band(nz(0.02),3000,9000))*np.exp(-tt*300),0.07)
# комната: гул
t=np.arange(int(3.3*SR))/SR;add(out,7.3,np.sin(2*np.pi*42*t)*np.minimum(1,t/0.4),0.12)
# вибрация телефона
for k in [9.45,9.95]:
    t=np.arange(int(0.38*SR))/SR;b=np.sign(np.sin(2*np.pi*170*t))*0.6+np.sin(2*np.pi*340*t)*0.4;add(out,k,band(b,100,2000)*np.minimum(1,t/0.02)*np.minimum(1,(0.38-t)/0.03),0.5)
add(out,9.95,boom(1.0,44),0.8)
t=np.arange(int(0.65*SR))/SR;add(out,9.95,np.sin(2*np.pi*(80+40*t)*t)*np.exp(-t*2),0.2)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95
np.save('sfx_raw.npy',out);np.save('duck.npy',duck);np.save('vo_norm.npy',vo);json.dump({'DUR':DUR},open('warp.json','w'))
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
