def L(f):
    x=load('../vo4/'+f+'.mp3');return x/np.abs(x).max()
nr=L('narr');tm=L('tema');gl=L('girl');dd=L('dad')
for a,b,o in [(0.1,3.6,0.4),(3.78,7.9,4.35),(8.0,10.85,9.2),(10.98,13.05,13.3),(13.15,15.1,19.1),(15.22,18.8,26.5),(18.95,20.95,30.5),(21.2,24.4,39.7)]:add(vo,o,seg(nr,a,b))
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'TDG'}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for src,k,parts,g in [(tm,'T',[(0.05,2.85,15.85),(4.7,6.5,21.5)],0.9),(gl,'G',[(0.28,1.3,32.95)],0.9),(dd,'D',[(0.2,3.0,35.15)],1.0)]:
    for a,b,o in parts:
        sg=seg(src,a,b);add(vo,o,sg,g);lip(k,sg,o)
for k in LIP:m=max(LIP[k]) or 1;LIP[k]=[round(min(1,v/m*1.4),2) for v in LIP[k]]
json.dump(LIP,open('lip.json','w'))
fxo=np.zeros(N)
def noise(t0,d,lo,hi,g,tgt=None):add(tgt if tgt is not None else out,t0,norm(band(nz(d),lo,hi))*env(d,min(0.3,d/3),min(0.3,d/3)),g)
def tone(t0,d,f,g,dec=4,tgt=None):
    tt=np.arange(int(d*SR))/SR;add(tgt if tgt is not None else out,t0,np.sin(2*np.pi*f*tt)*np.exp(-tt*dec)*np.minimum(1,tt/0.01),g)
def step(t0,g=0.12):d=0.09;tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),600,3500))*np.exp(-tt*40),g)
def whoosh(t0,d=0.35,g=0.35):tt=np.arange(int(d*SR))/SR;add(fxo,t0,norm(band(nz(d),300,2500))*np.sin(np.pi*tt/d)**2,g)
def crackle(t0,d,g=0.25,rate=12):
    for k in np.arange(t0,t0+d,1/rate):click(k+rng.random()*0.05,g*rng.random())
def jingle(t0,n=6,g=0.12):
    for i in range(n):
        for f in [3200,4100,5300]:tone(t0+i*0.05+rng.random()*0.03,0.25,f*(0.9+rng.random()*0.2),g,14,fxo)
def lock(t0,g=0.7):
    for j in range(3):click(t0+j*0.025,g)
    add(fxo,t0,boom(0.12,180),0.3)
CH=[(220,261.6,329.6),(174.6,220,261.6),(130.8,196,261.6),(196,246.9,293.7)]
def pad(t0,d,fr,g):
    tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.005*tt) for f in fr);add(out,t0,s*env(d,0.4,0.4),g)
CH=[(220,261.6,329.6),(174.6,220,261.6),(130.8,196,261.6),(196,246.9,293.7)]
def pad(t0,d,fr,g):
    tt=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.005*tt) for f in fr);add(out,t0,s*env(d,0.4,0.4),g)
for a,b in [(8.8,24.4),(26.4,35.2)]:
    k=a;i=0
    while k<b-0.5:
        d=min(2.0,b-k);c=CH[i%4];pad(k,d,c,0.02)
        for j in range(4):
            if k+j*0.5<b:tone(k+j*0.5,0.6,c[j%3]*2,0.045,6)
        tone(k,1.6,c[0]/2,0.08,1.5);k+=2.0;i+=1
# ночь
noise(0,8.8,100,600,0.03);add(fxo,0.1,boom(1.0,50),0.6)
for k in np.arange(0.8,2.2,0.25):tone(k,0.18,95,0.5,6,fxo)
for k in np.arange(4.5,7.5,0.09):click(k,0.12)
tone(7.9,0.15,1320,0.15,10,fxo)
# сборы
for k in np.arange(9.0,13.2,0.62):whoosh(k,0.3,0.25);noise(k+0.35,0.12,300,2500,0.2,fxo)
for k in np.arange(8.8,13.2,1.0):click(k,0.08)
# коридор
for k in np.arange(13.2,15.6,0.38):step(k,0.18)
whoosh(15.4,0.3,0.4);add(fxo,16.6,boom(0.3,90),0.4)
for f in [2400,3100,3700,2900]:tone(19.6+rng.random()*0.3,0.4,f,0.08,8,fxo)
noise(20.2,0.4,800,4000,0.2,fxo)
# остановка
noise(24.4,15,150,1200,0.04)
for k in np.arange(24.4,26.4,0.36):step(k,0.15)
tt=np.arange(int(1.4*SR))/SR;add(fxo,24.8,norm(band(nz(1.4),80,800))*np.sin(np.pi*tt/1.4)**2,0.5)
tt=np.arange(int(1.6*SR))/SR;add(fxo,27.4,norm(band(nz(1.6),60,500))*np.minimum(1,tt/1.2),0.4);tt=np.arange(int(0.5*SR))/SR;add(fxo,28.8,np.sin(2*np.pi*(1800-600*tt)*tt)*np.exp(-tt*4),0.12)
tt=np.arange(int(2.6*SR))/SR;add(fxo,30.6,np.sin(2*np.pi*(180+20*np.sin(2*np.pi*30*tt))*tt)*env(2.6,0.1,0.2),0.05)
drone(30.6,9,41,0.12);beat(33.0,35.2,0.4)
add(fxo,35.3,boom(1.0,45),0.8)
# телефон
drone(39.4,5.6,40,0.12);beat(40.0,43.8,0.45,0.45)
add(fxo,43.8,boom(2.2,36),1.0);tone(43.8,2.0,880,0.06,1.2,fxo);tone(43.8,2.0,932,0.06,1.2,fxo)
add(out,45.0,boom(2.0,42),0.6);drone(45.0,3.2,40,0.12)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.8*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
