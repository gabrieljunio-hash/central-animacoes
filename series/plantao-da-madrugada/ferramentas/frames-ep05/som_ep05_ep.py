# EP5 (118 s): mixagem com efeitos e trilha do ElevenLabs (sfx/*.mp3, music.mp3), falas do Davi alinhadas por palavras (Scribe) e aparição processada. Efeitos e trilha abaixam sob a fala.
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

def sf(n): return rd(f"sfx/{n}.mp3")
def db(x): return 10**(x/20)
def seg(x,a=0,b=None,fi=.005,fo=.05):
    y=x[int(a*SR):int((b if b else len(x)/SR)*SR)].copy(); f=min(int(fi*SR),len(y)//2); o=min(int(fo*SR),len(y)//2)
    if f: y[:f]*=np.linspace(0,1,f)
    if o: y[-o:]*=np.linspace(1,0,o)
    return y
def pitch(x,r):  # reamostra (muda tom e duração)
    idx=np.arange(0,len(x)-1,r); return np.interp(idx,np.arange(len(x)),x).astype(np.float32)
def loopx(x,total,xf=1.0):
    n=int(total*SR); out=np.zeros(n,dtype=np.float32); f=int(xf*SR); pos=0; first=True
    while pos<n:
        y=x.copy()
        if not first: y[:f]*=np.linspace(0,1,f)
        y[-f:]*=np.linspace(1,0,f)
        j=min(n,pos+len(y)); out[pos:j]+=y[:j-pos]; pos+=len(y)-f; first=False
    return out
def envdb(pts):
    t=np.arange(N)/SR; xs=[p[0] for p in pts]; ys=[p[1] for p in pts]; return (10**(np.interp(t,xs,ys)/20)).astype(np.float32)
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

act=lp(np.abs(voz+ap),8); act=np.clip(act/ (act.max()*0.08),0,1)   # máscara de fala
# ---------- camas
rainL=loopx(sf("rain"),125,1.5)[:N]
rain_out=rainL*envdb([(0,-90),(4.1,-90),(4.5,-19),(6.8,-19),(7.0,-60),(7.3,-19),(9.3,-19),(9.5,-90),(104.4,-90),(104.8,-21),(117.8,-21),(117.95,-90)])
rainM=lp(rainL,700)
rain_in=rainM*envdb([(0,-90),(9.3,-90),(9.7,-26),(28,-30),(87,-33),(87.6,-27),(94,-27),(94.5,-33),(104,-33),(104.4,-90)])
bed=(rain_out+rain_in)*1.0
bed*=(1-.55*act)
# música ~14 dB abaixo da voz
m=rd("sfx/music.wav") if False else rd("sfx/music.mp3")
m=np.pad(m,(0,max(0,N-len(m))))[:N]
ve=np.sqrt(np.mean((voz[act>.3])**2)); me=np.sqrt(np.mean(m**2))
m*= ve/me*db(-14)
m*=envdb([(0,-90),(0.2,-6),(3,0),(108,0),(116.5,-4),(117.8,-40),(118,-90)])
m*=(1-.5*act)
# ---------- efeitos pontuais
fx=np.zeros(N,dtype=np.float32)
def add(name,t,g,a=0,b=None,fo=.05,r=None,lpf=None):
    x=seg(sf(name),a,b,fo=fo)
    if r: x=pitch(x,r)
    if lpf: x=lp(x,lpf)
    put(fx,x,t,db(g))
add("flicker",0.0,-20,0,1.0,fo=.3)
add("door_dry",1.2,-10)
add("flicker",7.45,-16,0.3,0.7); add("flicker",7.95,-16,1.2,1.5)
add("creak",9.5,-20,0,1.7,fo=.4)
add("click",13.45,-8)
add("growl",14.7,-22,0,0.9,fo=.3)
add("growl",21.95,-14,0,1.0,fo=.45)
add("door_dry",23.35,-16,r=.85)
# relógio: normal até 26, depois acelerado
ck=sf("clock"); add("clock",23.6,-17,0,2.6,fo=.05)
fast=seg(ck,3,6.5,fo=.05); fast=np.interp(np.arange(0,len(fast)-1,1.6),np.arange(len(fast)),fast).astype(np.float32); put(fx,fast,26.2,db(-16))
add("door_heavy",31.8,-4)
add("steps",36.9,-21,0,4.0,fo=.5)
add("creak",44.6,-19,0,4.4,fo=.6)
add("drops",49.5,-21,0,3.0,fo=.3)
add("neck",63.5,-4)
add("drops",69.6,-24,0,6.4,fo=.6)
add("whoosh",79.85,-12)
add("boom",94.55,-5,0,3.0,fo=.5)
add("door_heavy",99.2,-9,r=.8)
add("car",105.0,-9)
add("click",108.6,-14)
for t in (110.0,111.8,113.6): add("whoosh",t,-26,lpf=1800)
# ---------- silêncios planejados em tudo que não é fala
sil=[(12.35,12.9),(20.6,21.4),(27.3,28.15),(32.2,32.95),(39.5,40.0),(48.0,49.0),(52.5,53.3),(62.7,63.4),(86.0,87.0),(93.3,94.5),(96.6,97.1),(117.95,118.05)]
sd=1-.88*act
ambient=bed+m
for a,b in sil: ambient=gate(ambient,a,b,.05); fx=gate(fx,a,b,.02)
ambient[int(117.95*SR):]=0; fx[int(117.95*SR):]=0
def norm(x,peak): mm=np.abs(x).max(); return x/mm*peak if mm>0 else x
mix=norm(voz,.85)+norm(ap,.8)*.9+ambient*.8+fx*0.8*sd
mix=np.tanh(mix*1.1)/np.tanh(1.1)
pcm=(np.clip(mix,-1,1)*32767).astype(np.int16)
w=wave.open("mix2.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
# relatório: nível de efeito/ambiente sob a fala
sob=np.sqrt(np.mean(((ambient*.8+fx*.8*sd)[act>.3])**2)); print("voz rms dB",20*np.log10(ve+1e-9),"efeitos+trilha sob a fala dB",20*np.log10(sob+1e-9))
