def L(f):
    x=load('../vo4/'+f+'.mp3');return x/np.abs(x).max()
nr=L('narr');kv=L('koval');gr=L('grom');lz=L('liza');br=L('boris')
for a,b,o in [(0.1,2.3,0.4),(2.55,4.3,5.3),(4.5,7.7,15.5),(7.95,10.85,19.8),(11.0,13.8,26.8),(13.95,17.4,36.6),(17.6,20.0,40.6)]:add(vo,o,seg(nr,a,b))
LIP={k:[0.0]*(int(DUR*30)+2) for k in 'KGLB'}
def lip(k,sg,o):
    h=SR//30
    for i in range(0,len(sg)-h,h):
        fi=int(o*30)+i//h
        if fi<len(LIP[k]):LIP[k][fi]=float(np.sqrt(np.mean(sg[i:i+h]**2)))
for src,k,parts,g in [(kv,'K',[(0,2.15,2.9),(3.7,7.31,11.3)],0.95),(gr,'G',[(0.1,3.65,7.3),(4.65,7.24,23.1)],0.95),(lz,'L',[(0.1,5.07,30.3)],0.85),(br,'B',[(0.1,2.2,43.6)],0.95)]:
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
# музыка: тёмный бит
for k in np.arange(0,46.6,0.5):
    if not (15.3<k<19.4): add(out,k,boom(0.3,52),0.07 if int(k*2)%2==0 else 0.04)
drone(0,46.6,43,0.07)
# склад
noise(0,19.4,80,500,0.03)
for k in np.arange(0,19.4,1.3):tone(k,0.8,1800+rng.random()*200,0.01,4)
add(fxo,0.1,boom(1.0,50),0.6)
noise(3.2,0.2,500,3000,0.4,fxo);whoosh(3.1,0.3,0.4)
for k in np.arange(3.8,5.1,0.33):step(k,0.15)
for k in np.arange(5.2,6.4,0.25):step(k,0.25)
add(fxo,6.4,boom(0.4,70),0.6)
# рукопожатие
for k in np.arange(15.9,16.6,0.05):click(k,0.4)
noise(15.9,0.4,200,1800,0.35,fxo);beat(15.4,19.2,0.35)
# дом
for k in np.arange(19.4,20.4,0.36):step(k,0.2)
whoosh(20.4,0.3,0.35);click(21.1,0.8);noise(21.1,0.1,800,5000,0.3,fxo)
tt=np.arange(int(0.8*SR))/SR;add(fxo,22.8,np.sign(np.sin(2*np.pi*(240+60*np.sin(2*np.pi*3*tt))*tt))*env(0.8,0.05,0.2)*0.5,0.14)
for k in np.arange(19.4,26.2,1.0):click(k,0.08)
# ночь
noise(26.2,9.6,100,600,0.03)
for k in [28.6,29.3]:step(k,0.12)
noise(28.5,0.6,2000,7000,0.3,fxo)
for k in np.arange(30.3,35.2,0.15):noise(k,0.1,3000,9000,0.03,fxo)
# мост
noise(35.8,10.8,80,400,0.08);noise(35.8,10.8,300,1200,0.03)
for k in np.arange(35.8,38.0,0.36):step(k,0.18)
for k in np.arange(37.0,46,1.7):noise(k,0.7,200,900,0.06)
for k in np.arange(40.8,42.4,0.5):step(k,0.3)
beat(41.0,45.9,0.45,0.45)
add(fxo,45.9,boom(2.2,36),1.0);tone(45.9,2.0,880,0.06,1.2,fxo);tone(45.9,2.0,932,0.06,1.2,fxo)
add(out,46.6,boom(2.0,42),0.6);drone(46.6,3.2,40,0.12)
ev=np.convolve(np.abs(vo),np.ones(int(0.06*SR))/int(0.06*SR),'same');duck=1-0.85*np.clip(ev/0.02,0,1);duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
mix=vo*0.92+out*duck+fxo*0.55;mix=np.tanh(mix*1.1)/np.tanh(1.1)*0.95;fo=int(0.8*SR);mix[-fo:]*=np.linspace(1,0,fo)
pcm=(np.stack([mix,mix],1)*32767).clip(-32768,32767).astype('<i2')
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('ok')
