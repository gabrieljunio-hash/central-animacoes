# Efeitos sonoros sintetizados do EP5 pagina 2 (cenas 16-30). Uso (na pasta series/plantao-da-madrugada): PAG=2 node ferramentas/frames-ep05/info.js ; python3 ferramentas/frames-ep05/som_ep05_p2.py -> sfx_ep05_p2.wav
import numpy as np, json
from scipy import signal
SR=44100; info=json.load(open('ferramentas/frames-ep05/info2.json')); TOT=info['total']; N=int(TOT*SR)+SR
rng=np.random.default_rng(5)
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
    i=int(t*SR); x=x[:max(0,N-i)] if i<N else x[:0]
    if i<0 or len(x)==0: return
    lg=g*np.sqrt((1-pan)/2); rg=g*np.sqrt((1+pan)/2)
    L[i:i+len(x)]+=x*lg; Rr[i:i+len(x)]+=x*rg
def env(d,a=.01,r=.1):
    n=int(d*SR); e=np.ones(n); na=max(1,int(a*SR)); nr=max(1,int(r*SR)); e[:na]=np.linspace(0,1,na); e[-nr:]*=np.linspace(1,0,nr); return e
def reverb(x,rt=1.2,mix=.35):
    n=int(rt*SR); ir=noise(rt)*np.exp(-np.arange(n)/SR*6.9/rt); ir=lp(ir,3500)
    y=signal.fftconvolve(x,ir)[:len(x)+n]; y/=np.max(np.abs(y))+1e-9; y*=np.max(np.abs(x))+1e-9
    out=np.zeros(len(y)); out[:len(x)]+=x*(1-mix); out+=y*mix; return out
def amb(t0,t1,x,g,fi=.3,fo=.3,pan=0):
    d=t1-t0; n=int(d*SR); x=x[:n]; e=np.ones(len(x)); na=int(fi*SR); nb=int(fo*SR)
    if na>0: e[:na]=np.linspace(0,1,min(na,len(x)))[:len(x)]
    if nb>0: e[-nb:]*=np.linspace(1,0,nb)[:len(x)]
    put(x*e,t0,g,pan)
def ease(c,u):
    P={'pico_suave':(.695,0,.29,1),'pico':(.825,0,.15,1),'easy':(1/3,0,2/3,1)}[c]; x1,y1,x2,y2=P
    s=np.linspace(0,1,2000); X=3*(1-s)**2*s*x1+3*(1-s)*s*s*x2+s**3; Y=3*(1-s)**2*s*y1+3*(1-s)*s*s*y2+s**3
    return np.interp(u,X,Y)
# ---------- camas (ambiente)
def drone(d,f=(55,82.4),g=1.0):
    t=tt(d); x=sum(np.sin(2*np.pi*fi*t+i)*(0.6**i) for i,fi in enumerate(f)); x*=1+.25*np.sin(2*np.pi*.18*t); return x*g
def rain(d): return bp(noise(d),900,7500,2)+0.5*bp(noise(d),2500,9000,2)
def roomtone(d): return lp(noise(d),260,2)*1.5+.3*np.sin(2*np.pi*60*tt(d))
def heart(t0,t1,bpm,g):
    t=t0
    while t<t1:
        for off,gg in((0,1),(.22,.6)):
            th=tt(.18); b=np.sin(2*np.pi*(62-40*th/.18)*th)*np.exp(-th*22); put(b,t+off,g*gg*(.7+.3*np.sin(t)))
        t+=60/bpm

def whim(t,g=.17,f0=720,pan=.2):
    d=.55; x=tt(d); fr=f0*(1+.35*np.sin(np.pi*x/d))+25*np.sin(2*np.pi*6*x); ph=np.cumsum(2*np.pi*fr/SR); y=(np.sin(ph)+.4*np.sin(2*ph))*np.sin(np.pi*x/d)**1.4; put(reverb(bp(y,300,2400),.8,.25),t,g,pan)
def breath(t0,t1,rate,g,f=(260,900),pan=0):
    d=t1-t0; t=tt(d); e=(0.5+0.5*np.sin(2*np.pi*rate*t-1.2))**2; x=bp(noise(d),*f)*e; amb(t0,t1,x,g,.3,.4,pan)
def click(t,g=.5):
    tc=tt(.06); put(np.sin(2*np.pi*3100*tc)*np.exp(-tc*160)*.7+hp(noise(.06),1500)*np.exp(-tc*120),t,g)
def tick(t,g,alto=True,mud=False):
    d=.05; x=tt(d); y=np.sin(2*np.pi*(2600 if alto else 1900)*x)*np.exp(-x*140)+hp(noise(d),2000)*np.exp(-x*160)*.6
    if mud: y=lp(y,900)
    put(y,t,g,.2 if alto else -.2)
def step(t,g=.4):
    st=lp(noise(.2),700)*np.exp(-tt(.2)*20); st2=hp(noise(.1),2500)*np.exp(-tt(.1)*40)*.35; st[:len(st2)]+=st2; put(reverb(st,.7,.2),t,g,.05)
# ---------- ambiente da recepcao (0-22) e corredor (18-27.5)
amb(0,22.2,roomtone(23),.07,.5,.6); amb(0,22.2,lp(rain(23),700,2),.06,.5,.6)
amb(0,5.2,drone(5.2,(55,82.4),1.0),.05,.5,.5)                      # suspense suave
amb(3.0,5.1,drone(2.1,(49,73.5),1.0),.16,1.2,.2); heart(3.3,5.0,66,.14)  # a mae levanta a cabeca
# cachorros: respiracao, ração, gemido, farejada, rosnado baixo
breath(0,8,.55,.15,pan=-.25); breath(0,8,1.4,.06,(500,1500),pan=.25)
for tc_ in np.arange(.2,2.4,.11):
    if rng.random()<.8: put(hp(noise(.03),1800)*np.exp(-tt(.03)*130),tc_+rng.random()*.05,.08+rng.random()*.05,.15)
whim(1.6,.12,820,.3)
sn=bp(noise(.5),600,3500)*np.sin(np.pi*tt(.5)/.5)**2; put(sn,3.25,.12,-.3)                                  # farejada
tg=tt(.9); fr=68+5*np.sin(2*np.pi*7*tg); gro=bp(signal.sawtooth(np.cumsum(2*np.pi*fr/SR))*.6+noise(.9)*.25,60,420)*np.sin(np.pi*tg/.9)**1.5; put(gro,4.0,.13,-.3)
# banco: raspar no piso + toque da mao
tg=tt(.9); pr=np.sin(np.pi*tg/.9)**1.2; wob=1+.2*np.sin(2*np.pi*11*tg); put(bp(noise(.9),900,3200)*pr*wob*.8+bp(noise(.9),120,500)*pr*.5,6.8,.2,.3)
th=tt(.15); put(np.sin(2*np.pi*110*th)*np.exp(-th*30),6.75,.25,.3)
# relogio: tique-taque (1 Hz); corrida do tempo (hora corre) ; janela abafa
t=8.9
while t<11.35:
    muted=10.1<t<11.9; tick(t,.07 if muted else .16,int(t)%2==0,muted); t+=.5
for k,tm in enumerate(np.arange(11.4,12.7,.075)): tick(tm,.12+.04*np.sin(k),k%2==0)            # ponteiros correndo
amb(11.4,12.7,hp(bp(noise(1.3),600,2500),400)*np.sin(np.pi*tt(1.3)/1.3)**.7,.06,.1,.1)
t=12.7
while t<13.4: tick(t,.14,int(t*2)%2==0); t+=.5
for k,tm in enumerate(np.arange(13.4,16.8,.085)): tick(tm,.12+.03*np.sin(k),k%2==0)                  # hora correndo ate a meia-noite
amb(13.4,16.8,hp(bp(noise(3.4),600,2500),400)*np.sin(np.pi*tt(3.4)/3.4)**.7,.05,.2,.4)
t=16.9; gap=.5
while t<18.0: tick(t,.2,int(t*3)%2==0); gap+=.12; t+=gap                                           # assenta devagar
# chuva na janela + trovao distante
amb(10.0,12.1,bp(noise(2.1),1800,9000,2)*(.6+.4*np.sin(2*np.pi*3*tt(2.1))),.1,.35,.5)
for tdrop in np.sort(rng.uniform(10.2,11.9,26)): put(bp(noise(.04),2500,7000)*np.exp(-tt(.04)*90),tdrop,.07,rng.uniform(-.3,.3))
put(reverb(lp(noise(3.0),170)*np.exp(-tt(3.0)/1.0)*np.minimum(1,tt(3.0)/.4)*3,2.0,.3),11.3,.5,.1)
# batida no corredor (18-22): zumbido da luz vermelha, rangido baixo, pancada em 20.62
amb(18.0,22.2,np.sign(np.sin(2*np.pi*120*tt(4.2)))*.25+np.sin(2*np.pi*240*tt(4.2))*.2+bp(noise(4.2),100,900)*.15,.045,.4,.8)
amb(18.0,22.0,drone(4,(40,60),1.0),.14,.6,.9)
tr_=tt(1.1); prof=np.clip(tr_/1.1,0,1); f0=95+40*prof+8*np.sin(2*np.pi*4*tr_); ph=np.cumsum(2*np.pi*f0/SR); cr=bp(signal.sawtooth(ph,.3)*.5+np.sin(ph*2)*.2,120,1800)*np.sin(np.pi*prof)**.8; put(reverb(cr,1.2,.3),19.2,.2,.05)
ts=20.62; th=tt(.6); thump=np.sin(2*np.pi*(65-30*th/.6)*th)*np.exp(-th*8)*1.3+lp(noise(.6),1500)*np.exp(-th*16)+bp(noise(.6),300,3200)*np.exp(-th*38)*.9
put(reverb(thump,1.6,.45),ts,.95); put(bp(noise(1.0),1500,6000)*np.exp(-tt(1.0)*5)*(.5+.5*np.sin(tt(1.0)*70)),ts+.05,.05)
put(np.sin(2*np.pi*3900*tt(1.4))*np.exp(-tt(1.4)*3)*.08,ts+.02,.2)                                   # zumbido nos ouvidos
# vira (22-24.5): roupa, clique da lanterna e pisca
put(hp(bp(noise(.5),500,3500),300)*np.sin(np.pi*tt(.5)/.5)**2,22.05,.12,-.2)
click(22.3,.55); tb=tt(.3); bz=np.sign(np.sin(2*np.pi*100*tb))*.4+np.sin(2*np.pi*50*tb)*.3; put(bp(bz+noise(.3)*.2,80,3000)*np.where(((tb<.04)|((tb>.1)&(tb<.2))|(tb>.26)),1,.15),22.3,.1); click(22.4,.3)
amb(22.4,27.5,np.sin(2*np.pi*100*tt(5.1))*.5+bp(noise(5.1),90,400)*.2,.012,.5,.8)
# corredor com lanterna (24.5-27.5): passos lentos e coracao
amb(24.5,27.5,np.sign(np.sin(2*np.pi*120*tt(3)))*.25+np.sin(2*np.pi*240*tt(3))*.2,.04,.4,.8); amb(24.5,27.5,drone(3,(48,72),1.0),.14,.6,.6)
for ts_ in(24.9,25.55,26.2,26.85): step(ts_,.42)
heart(25.0,27.4,76,.16)
# whooshes sincronizados com os arrastos/zooms
for s in info['seg']:
    d=s['t1']-s['t0']; t=tt(d); u=np.clip(t/d,0,1); v=np.gradient(ease(s['curva'],u)); v/=v.max(); lvl=min(1,.25+s['d']/9)
    x=bp(noise(d),250,1800,2)*v+ bp(noise(d),1500,5500,2)*v**2*.5
    put(x,s['t0'],.17*lvl*(1.1 if s['zoom'] else 1),-.05)
# fecha
M=np.max(np.abs(np.stack([L,Rr]))); L/=M; Rr/=M; g=.85
L=np.tanh(L*1.4)/np.tanh(1.4)*g; Rr=np.tanh(Rr*1.4)/np.tanh(1.4)*g
n=int(TOT*SR); a=np.stack([L[:n],Rr[:n]],1); fo=int(.5*SR); a[-fo:]*=np.linspace(1,0,fo)[:,None]
import wave; w=wave.open('sfx_ep05_p2.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype(np.int16).tobytes()); w.close()
print('ok',a.shape[0]/SR,'s')
