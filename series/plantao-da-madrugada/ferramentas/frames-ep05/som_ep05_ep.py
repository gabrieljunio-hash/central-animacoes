# Efeitos sonoros do EP5 completo (campos "Áudio:" de planos-v3.md). Uso (em series/plantao-da-madrugada): python3 ferramentas/frames-ep05/som_ep05_ep.py -> sfx_ep05_ep.wav
import numpy as np, json, os, subprocess
from scipy import signal
SR=44100; info=json.loads(subprocess.check_output(['node','ferramentas/frames-ep05/info.js'],env={**os.environ,'PAG':'ep'})); TOT=info['total']; N=int(TOT*SR)+SR
rng=np.random.default_rng(55)
L=np.zeros(N); Rr=np.zeros(N)
def tt(d): return np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2):
    b,a=signal.butter(o,[lo/(SR/2),hi/(SR/2)],'band'); return signal.lfilter(b,a,x)
def lp(x,f,o=2):
    b,a=signal.butter(o,f/(SR/2),'low'); return signal.lfilter(b,a,x)
def hp(x,f,o=2):
    b,a=signal.butter(o,f/(SR/2),'high'); return signal.lfilter(b,a,x)
def noise(d): return rng.standard_normal(int(d*SR))
def put(x,t,g=1.0,pan=0.0):
    i=int(t*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; lg=g*np.sqrt((1-pan)/2); rg=g*np.sqrt((1+pan)/2)
    L[i:i+len(x)]+=x*lg; Rr[i:i+len(x)]+=x*rg
def reverb(x,rt=1.2,mix=.35):
    n=int(rt*SR); ir=noise(rt)*np.exp(-np.arange(n)/SR*6.9/rt); ir=lp(ir,3500)
    y=signal.fftconvolve(x,ir)[:len(x)+n]; y/=np.max(np.abs(y))+1e-9; y*=np.max(np.abs(x))+1e-9
    out=np.zeros(len(y)); out[:len(x)]+=x*(1-mix); out+=y*mix; return out
def amb(t0,t1,x,g,fi=.3,fo=.3,pan=0):
    n=int((t1-t0)*SR); x=x[:n]; e=np.ones(len(x)); na=min(int(fi*SR),len(x)); nb=min(int(fo*SR),len(x))
    if na>0: e[:na]=np.linspace(0,1,na)
    if nb>0: e[-nb:]*=np.linspace(1,0,nb)
    put(x*e,t0,g,pan)
def ease(c,u):
    P={'pico_suave':(.695,0,.29,1),'pico':(.825,0,.15,1),'arranque':(1,0,.75,1),'easy':(1/3,0,2/3,1)}.get(c,(1/3,0,2/3,1)); x1,y1,x2,y2=P
    s=np.linspace(0,1,2000); X=3*(1-s)**2*s*x1+3*(1-s)*s*s*x2+s**3; Y=3*(1-s)**2*s*y1+3*(1-s)*s*s*y2+s**3
    return np.interp(u,X,Y)
def drone(d,f=(55,82.4)):
    t=tt(d); x=sum(np.sin(2*np.pi*fi*t+i)*(0.6**i) for i,fi in enumerate(f)); return x*(1+.25*np.sin(2*np.pi*.18*t))
def rain(d): return bp(noise(d),900,7500,2)+0.5*bp(noise(d),2500,9000,2)
def roomtone(d): return lp(noise(d),260,2)*1.5+.3*np.sin(2*np.pi*60*tt(d))
def heart(t0,t1,bpm,g):
    t=t0
    while t<t1:
        for off,gg in((0,1),(.22,.6)):
            th=tt(.18); put(np.sin(2*np.pi*(62-40*th/.18)*th)*np.exp(-th*22),t+off,g*gg)
        t+=60/bpm
def click(t,g=.5):
    tc=tt(.06); put(np.sin(2*np.pi*3100*tc)*np.exp(-tc*160)*.7+hp(noise(.06),1500)*np.exp(-tc*120),t,g)
def thump(t,g=.9,rt=1.6):
    th=tt(.6); x=np.sin(2*np.pi*(65-30*th/.6)*th)*np.exp(-th*8)*1.3+lp(noise(.6),1500)*np.exp(-th*16)+bp(noise(.6),300,3200)*np.exp(-th*38)*.9
    put(reverb(x,rt,.45),t,g)
def tremolo_shriek(t,d,g):
    x=tt(d); f=900+700*np.sin(np.pi*x/d)+60*np.sin(2*np.pi*13*x); ph=np.cumsum(2*np.pi*f/SR)
    y=np.tanh(3*(signal.sawtooth(ph)*.6+np.sin(2*ph)*.3))*np.sin(np.pi*x/d)**.6*(.75+.25*np.sin(2*np.pi*17*x))
    put(reverb(bp(y+bp(noise(d),1500,5000)*.25,500,5200),1.5,.35),t,g)

T={p['id']:p['t0'] for p in info['planos']}
def breath(t0,t1,per=2.2,g=.09):
    t=t0
    while t+per*.8<=t1+.3:
        for off,d,f in((0,per*.35,(700,2600)),(per*.45,per*.4,(350,1500))):
            x=tt(d); put(bp(noise(d),*f)*np.sin(np.pi*x/d)**2,t+off,g)
        t+=per
def drip(t,g=.18,pan=.2):
    x=tt(.12); put(reverb(np.sin(2*np.pi*(900+2600*x/.12)*x)*np.exp(-x*45),.9,.4),t,g,pan)
def tick(t,g=.2): click(t,g)
def knock(t,g=.5,f=600):
    x=tt(.3); put(reverb(lp(noise(.3),f)*np.exp(-x*22)*1.5+bp(noise(.3),300,2500)*np.exp(-x*45),.8,.3),t,g)
def creak(t,d,g=.2,f0=180,pan=0):
    x=tt(d); u=x/d; ph=np.cumsum(2*np.pi*(f0-50*u+9*np.sin(2*np.pi*5*x))/SR)
    put(reverb(bp(signal.sawtooth(ph,.3)*.5+np.sin(2*ph)*.2,150,2400)*np.sin(np.pi*u)**.8,1.0,.25),t,g,pan)
def ring(t0,t1,f,g,fi=.02,fo=.02): amb(t0,t1,np.sin(2*np.pi*f*tt(t1-t0+.1)),g,fi,fo)
def rn(t0,t1,g,cut=7000,fi=.2,fo=.2): amb(t0,t1,lp(rain(t1-t0+.1),cut),g,fi,fo)
def dr(t0,t1,g=.1,f=(48,72),fi=.4,fo=.4): amb(t0,t1,drone(t1-t0+.1,f),g,fi,fo)
def room(t0,t1,g=.05): amb(t0,t1,roomtone(t1-t0+.1),g,.15,.15)
def whine(t,d,g=.1,f=520):
    x=tt(d); put(bp(signal.sawtooth(2*np.pi*(f+80*np.sin(2*np.pi*4*x))*x),400,1800)*np.sin(np.pi*x/d)**1.5,t,g,.3)
# Ato 1 (som no 1º quadro; sem grave pesado)
ring(0,1.2,3900,.09,.005,.05); amb(0,1.2,hp(noise(1.3),3500),.05,.005,.1); click(0,.5)
knock(1.65,.8,900); room(1.2,6,.05)
dr(2.2,6,.09); amb(2.2,6,bp(noise(3.9),300,1500),.025,.5,.5)
rn(6,9,.14); rn(9,9.6,.07); click(9.9,.25); click(10.3,.25); rn(9.9,11,.07)
rn(11,12.5,.13); rn(12.5,15,.07,900); creak(11.6,2.4,.18,170); knock(14.2,.15,1500)
# Ato 2
room(15,29,.05); rn(15,26,.025,900)
creak(15.2,.7,.14,260); knock(15.9,.15); click(16.9,.5); dr(17,20,.05)
breath(17.5,20,1.8); whine(18.4,.7); 
for t in np.arange(20.1,24,.42): knock(t,.07,300)
for t in np.arange(24.05,26.9,.31): amb(t,t+.14,bp(noise(.2),900,4200),.09,.01,.08)
x=tt(1.0); put(lp(signal.sawtooth(2*np.pi*62*x),420)*(.6+.4*np.sin(2*np.pi*23*x))*np.sin(np.pi*x),28.0,.14)
# Ato 3
rn(29,34.5,.04,900); room(29,38.2); amb(30.2,30.9,bp(noise(.8),150,1400)*(.6+.4*np.sign(np.sin(2*np.pi*31*tt(.8)))),.14,.03,.1); knock(30.95,.35)
for t in np.arange(31.5,34.5,.5): tick(t,.2)
t=34.5; s=.5
while t<38.2: tick(t,.22); t+=s; s=max(.07,s*.88)
# Ato 4  (silêncio 38,2–39 e 41,2–42,8; impacto 42,8)
dr(39,41.2,.12,(55,82),.1,.05); ring(39,41.2,110,.03)
thump(42.8,1.0,1.4)
room(44,55.5); dr(44,55,.06); breath(44,52,1.7)
for t in np.arange(44.8,49,.85): knock(t,.16,350)
whine(49.1,1.7,.08,950); drip(53,.1); creak(53.6,.4,.05,320)
click(54.2,.15); room(55.5,58,.07); creak(55.7,2.3,.22,150); dr(59,60,.08)
# Ato 5
room(60,65.7); breath(60,65.4,2.0); drip(60.5); drip(62.2); drip(64)
amb(66.5,72.5,bp(noise(6.1),250,900)*(1+.6*np.sin(2*np.pi*.4*tt(6.1))),.05,.4,.4); room(66.5,74.5)
breath(68.8,73,1.8)
for t in(74.0,74.08,74.19): click(t,.4)
knock(74.0,.2,2500)
room(76,91,.035); dr(76,78.5,.06,(41,61)); breath(76,77,1.0,.08)
for t in(78.7,79.6,80.5,81.3,82.1,83.4,84.6,85.7,86.6,87.2): drip(t,.2)
breath(83.5,87,1.2); dr(82.5,91,.1,(44,66))
amb(87,89,lp(noise(2.1),220),.14,1.5,.3); breath(88.8,91,1.3)
amb(91,91.45,bp(noise(.5),400,4000)*np.sin(np.pi*tt(.5)/.5),.3,.01,.05); breath(91.4,94.5,.9,.12)
room(94.5,97); dr(94.5,97,.05,(60,90),.3,.05)
# Ato 6  (silêncio 97–98,8 e 105–106; impacto 106)
rn(98.8,105,.06,700); breath(98.9,102,1.6); heart(102,105,70,.08); click(103.45,.3)
thump(106.0,1.0,1.8); tremolo_shriek(106.0,.5,.3)
ring(106.5,108.5,4100,.09,.05,.005)
breath(108.5,110,.8,.13)
knock(110.0,.7,500); put(hp(bp(noise(.35),800,6000),600)*np.exp(-tt(.35)*14),110.0,.35)
room(110.2,115,.04); breath(110.4,115,1.4,.1)
for t in(112.0,112.1,112.22): click(t,.4)
# Ato 7
knock(116.7,.8,700); room(115,116.7,.05); amb(115.2,115.9,bp(noise(.8),300,1500),.1,.2,.2)
rn(116.7,131,.14,2600,.05,.005); breath(117.2,124,2.0)
dr(117,131,.09,(46,69),1.0,.005)
for t in np.arange(121.2,122.9,.14): click(t,.06)
click(123.6,.45)
for k in range(200):
    t=k*np.pi/3.2
    if 124.5<=t<130.8:
        x=tt(.38); put(bp(noise(.38),500,3200)*np.sin(np.pi*x/.38)**1.4,t-.19,.07,.1); knock(t,.04,250)
click(128.2,.2)
# whooshes nos arrastos longos
for s in info['seg']:
    d=s['t1']-s['t0']
    if d<.35 or s['t0'] in (34.5,91,105,110): continue
    u=np.clip(tt(d)/d,0,1); v=np.gradient(ease(s['curva'],u)); v/=v.max()
    put(bp(noise(d),250,1800)*v,s['t0'],.07)
# silêncios totais (cortam também as caudas de reverb)
for a,b in((9.6,9.9),(16.4,16.9),(27.0,28.0),(38.2,39.0),(41.2,42.8),(43.2,44.0),(52.0,52.5),(58.0,59.0),(65.7,66.5),(74.6,76.0),(97.0,98.8),(105.0,106.0)):
    i,j=int(a*SR),int(b*SR); f=int(.02*SR)
    for c in(L,Rr):
        c[i:i+f]*=np.linspace(1,0,f); c[i+f:j]=0
M=np.max(np.abs(np.stack([L,Rr]))); L/=M; Rr/=M
n=int(TOT*SR); a=np.stack([L[:n],Rr[:n]],1); a=np.tanh(a*1.4)/np.tanh(1.4)*.85
import wave; w=wave.open('sfx_ep05_ep.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(a)/SR,'s')
