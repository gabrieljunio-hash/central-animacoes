# EP5 (118 s): efeitos sintéticos + posiciona as falas do Davi (tempos das palavras do Scribe) e a aparição processada. Entradas em au/: davi.wav, ap1..ap4.wav. Gera mix.wav.
import numpy as np, wave, subprocess, json
SR=44100; DUR=119.8; N=int(SR*DUR); rng=np.random.default_rng(5)
def rd(p):
    return np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",p,"-f","f32le","-ac","1","-ar",str(SR),"-"]),dtype=np.float32).copy()
def lp(x,fc):  # 1-pole lowpass
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); s=0.0
    from scipy.signal import lfilter
    return lfilter([1-a],[1,-a],x).astype(np.float32)
def hp(x,fc): return x-lp(x,fc)
def bp(x,lo,hi): return hp(lp(x,hi),lo)
def noise(n): return rng.standard_normal(n).astype(np.float32)
def env(n,a,d):  # attack/decay seconds
    t=np.arange(n)/SR; e=np.minimum(t/max(a,1e-4),1)*np.exp(-t/max(d,1e-4)); return e.astype(np.float32)
def put(buf,x,t,g=1.0):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    if i>=len(buf) or len(x)==0: return
    j=min(len(buf),i+len(x)); buf[i:j]+=x[:j-i]*g
def gate(buf,t0,t1,fade=0.05):  # silêncio (duck) em [t0,t1]
    g=np.ones(N,dtype=np.float32); a=int(t0*SR); b=int(t1*SR); f=int(fade*SR)
    g[a:b]=0; g[max(0,a-f):a]=np.linspace(1,0,a-max(0,a-f)); g[b:b+f]=np.linspace(0,1,len(g[b:b+f]))
    return buf*g
def span(buf,t0,t1,x,g=1.0,fi=.1,fo=.1):
    n=int((t1-t0)*SR); y=x[:n].copy(); f=min(int(fi*SR),n//2); o=min(int(fo*SR),n//2)
    y[:f]*=np.linspace(0,1,f); y[n-o:]*=np.linspace(1,0,o); put(buf,y,t0,g)
# ---------- efeitos
sfx=np.zeros(N,dtype=np.float32)
room=lp(noise(N),180)*0.12; sfx+=room  # ambiente contínuo baixíssimo (nunca >2 s sem som)
def rain(t0,t1,g=.25,muff=False):
    n=int((t1-t0)*SR); x=noise(n); x=bp(x,800,6000) if not muff else lp(x,900)
    x*=1+0.25*lp(noise(n),6)*10; span(sfx,t0,t1,x,g,.4,.4)
def thump(t,g=.5,f=110,d=.15,nz=.5):
    n=int(.8*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*f*tt*np.exp(-tt*8))*env(n,.002,d)+nz*bp(noise(n),200,3000)*env(n,.001,d*.6); put(sfx,x.astype(np.float32),t,g)
def click(t,g=.4): n=int(.03*SR); put(sfx,hp(noise(n),2500)*env(n,.0005,.006),t,g)
def tick(t,g=.3): n=int(.05*SR); put(sfx,bp(noise(n),1500,5000)*env(n,.0004,.01),t,g)
def drip(t,g=.35): n=int(.25*SR); tt=np.arange(n)/SR; put(sfx,(np.sin(2*np.pi*(1800+900*np.exp(-tt*30))*tt)*env(n,.001,.04)).astype(np.float32),t,g)
def creak(t0,t1,g=.3):
    n=int((t1-t0)*SR); tt=np.arange(n)/SR; f=300+120*np.sin(tt*2.2)+60*np.sin(tt*9.1); ph=2*np.pi*np.cumsum(f)/SR
    x=(np.sign(np.sin(ph))*0.5+np.sin(ph*2)*.3)*(0.6+0.4*np.sin(tt*17)); span(sfx,t0,t1,bp(x.astype(np.float32),250,2500),g,.2,.3)
def growl(t0,t1,g=.2):
    n=int((t1-t0)*SR); tt=np.arange(n)/SR; x=np.sign(np.sin(2*np.pi*70*tt+3*np.sin(2*np.pi*28*tt)))*0.5*(0.5+0.5*np.sin(2*np.pi*25*tt)); x=lp(x.astype(np.float32)+.4*noise(n),700); span(sfx,t0,t1,x,g,.25,.2)
def whoosh(t,g=.35,d=.35): n=int(d*SR); x=bp(noise(n),300,4000)*np.sin(np.pi*np.arange(n)/n)**2; put(sfx,x,t,g)
def buzz(t0,t1,g=.1,f=3400): n=int((t1-t0)*SR); tt=np.arange(n)/SR; span(sfx,t0,t1,(np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*f*1.5*tt)).astype(np.float32),g,.05,.15)
def breath(t,g=.14,d=1.2): n=int(d*SR); x=bp(noise(n),300,2500)*np.sin(np.pi*np.arange(n)/n)**2; put(sfx,x,t,g)
def step(t,g=.3): thump(t,g,70,.09,.35)
def wind(t0,t1,g=.1): n=int((t1-t0)*SR); x=bp(noise(n),400,1800)*(0.6+0.4*np.sin(np.arange(n)/SR*1.3)); span(sfx,t0,t1,x,g,.5,.5)
def zap(t): n=int(.12*SR); put(sfx,hp(noise(n),1500)*env(n,.001,.03)*np.sign(np.sin(np.arange(n)*.9)),t,.25)
# ATO 1
buzz(0,1.2,.06); wind(2.2,4.2,.08); thump(1.2,.45,150,.12,.7)
rain(4.2,9.4,.22); rain(9.4,11.2,.12,True); zap(7.5); zap(7.9); thump(10.6,.2,90,.1,.4)
creak(9.5,11.0,.18)
# ATO 2
thump(11.3,.15,120,.1,.5); creak(11.2,11.9,.14); click(12.4,.5); click(12.95,.6)
breath(13.7,.1); growl(14.5,14.9,.05)
for t in (16.0,16.6,17.3,18.1,18.9): thump(t,.1,90,.06,.2)   # rabos
growl(21.4,22.0,.16)
# ATO 3
thump(23.0,.25,100,.1,.5); 
t=23.4; k=0
while t<27.2:
    tick(t,.3); t+=max(.16,1.0-0.0*k-(t-23.4)*.2); k+=1
# ATO 4
buzz(28.0,31.6,.025,2100)
thump(31.8,.9,55,.35,.8)   # único grave pesado (porta)
for t in (34.6,35.7,36.8): step(t,.2)
creak(38.2,39.4,.12); creak(44.6,48.2,.3)
breath(33.6,.1)
# ATO 5
for t in (49.5,50.6,51.7): drip(t,.3)
wind(53.3,60,.08); thump(62.55,.5,200,.04,.9)  # estalo
for t in (68,69.1,70.2,71.1): drip(t,.3)
growl(76.8,77.6,.05); whoosh(80.1,.4,.4); breath(80.6,.2,1.0)
# ATO 6
rain(87.8,94.0,.12,True); breath(88.6,.14,1.0)
buzz(94.6,96.6,.18,3600); thump(94.6,1.0,50,.4,.9)  # grito + grave
breath(97.0,.16,1.2); thump(99.2,.7,60,.45,.8)
breath(100.2,.1,1.2)
# ATO 7
rain(105.0,117.9,.2); thump(105.0,.55,120,.1,.7)
click(108.5,.5)
for t in (110.0,111.8,113.6): whoosh(t,.22,.5)
breath(106.5,.1); breath(118.4,.0)
# silêncios planejados (ambiente também cai)
sil=[(12.35,12.9),(20.6,21.4),(27.3,28.15),(32.2,32.95),(39.5,40.0),(48.0,49.0),(52.5,53.3),(62.7,63.4),(86.0,87.0),(93.3,94.5),(96.6,97.1),(117.95,118.05)]
for a,b in sil: sfx=gate(sfx,a,b,.04)
# corta tudo no preto final
sfx[int(117.95*SR):]=0
# ---------- voz do Davi
d=rd("au/davi.wav")
W=[(0.08,1.52),(2.08,3.8),(4.54,7.52),(8.12,10.1),(10.58,12.6),(13.16,14.62),(15.14,16.02),(16.54,19.0),(19.62,22.08),(22.5,24.64),(25.14,27.5),(28.18,28.76),(29.32,30.34),(30.8,31.62),(32.2,34.4),(34.82,36.56),(36.92,38.52),(39.06,40.84),(41.26,42.38),(42.88,44.62),(45.02,46.26),(46.62,47.74),(48.12,50.0),(50.38,51.94),(52.38,54.46),(54.8,56.22),(56.62,57.92),(58.38,59.7),(60.08,61.1),(61.4,62.54),(62.96,63.64),(64.0,65.78),(66.12,67.74),(68.08,69.22),(69.54,70.92)]
TT=[0,1.8,4.2,7.2,9.4,11.3,13.8,15.8,19.4,22.3,25,28.2,33,35.7,38.2,41.7,45,49.3,55.5,58.3,61.8,68.2,73.2,78.2,80.3,83.8,88,91.2,97.5,101,104.2,106.6,110,113,115]
voz=np.zeros(N,dtype=np.float32); pe=-9; rep=[]
for (a,b),t in zip(W,TT):
    a0=max(0,a-.06); b0=min(len(d)/SR,b+.12); x=d[int(a0*SR):int(b0*SR)].copy(); f=int(.03*SR); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    s=max(t,pe+.12); 
    if s>t+.0001: rep.append((round(t,1),round(s,1)))
    put(voz,x,s-(a-a0)); pe=s+(b0-a0)-(a-a0)
print("deslocadas:",rep, "fim última fala:",round(pe,2))
# ---------- aparição (processada)
def proc(wav,name,shout=False):
    o=f"au/{name}_p.wav"
    af="asetrate=44100*0.82,aresample=44100,atempo=1.2195,lowpass=f=2800,highpass=f=90,aecho=0.8:0.55:70|150:0.4|0.25,volume=1.6"
    if shout: af="asetrate=44100*0.78,aresample=44100,atempo=1.282,acompressor=threshold=0.08:ratio=6,lowpass=f=3500,aecho=0.8:0.6:60|120:0.4|0.3,volume=1.2"
    subprocess.run(["ffmpeg","-v","error","-y","-i",wav,"-af",af,o]); return rd(o)
ap=np.zeros(N,dtype=np.float32)
for f,t,sh in (("ap1",71.8,0),("ap2",76.5,0),("ap3",94.55,1),("ap4",118.2,0)):
    x=proc(f"au/{f}.wav",f,sh); put(ap,x,t,1.0 if not sh else .9)
# ---------- mix
def norm(x,peak): m=np.abs(x).max(); return x/m*peak if m>0 else x
mix=norm(voz,.85)+norm(ap,.8)*.9+sfx*.55
# duck sfx sob a voz
vv=lp(np.abs(voz+ap),6); duck=1-.45*np.clip(vv*12,0,1); mix=norm(voz,.85)+norm(ap,.8)*.9+sfx*.55*duck
mix=np.tanh(mix*1.1)/np.tanh(1.1)
pcm=(np.clip(mix,-1,1)*32767).astype(np.int16)
w=wave.open("mix.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
