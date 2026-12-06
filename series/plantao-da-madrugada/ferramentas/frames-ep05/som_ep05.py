# Efeitos sonoros sintetizados do EP5 (cenas 1-15), sincronizados com os planos de video-ep05.js.
# Uso (na pasta series/plantao-da-madrugada): node ferramentas/frames-ep05/info.js ; python3 ferramentas/frames-ep05/som_ep05.py  -> sfx_ep05.wav
# Juntar: ffmpeg -framerate 30 -i vid/f%04d.jpg -i sfx_ep05.wav -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest saida.mp4
import numpy as np, json
from scipy import signal
SR=44100; info=json.load(open('ferramentas/frames-ep05/info.json')); TOT=info['total']; N=int(TOT*SR)+SR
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
# 0–7 quarto/porta: suspense
amb(0,6.95,drone(7,g=1),.16,.8,.35); amb(0,6.9,rain(7),.045,1,.3); amb(0,6.9,lp(noise(7),500),.06,1,.3)
heart(1.2,4.8,58,.11)
# porta batendo (5s + 1.02)
ts=5+1.02; th=tt(.5); thump=np.sin(2*np.pi*(70-35*th/.5)*th)*np.exp(-th*9)*1.2+lp(noise(.5),1400)*np.exp(-th*18)*.9+bp(noise(.5),300,3000)*np.exp(-th*40)*.8
put(reverb(thump,1.3,.4),ts,.8); tt2=tt(.9); put(bp(noise(.9),1500,6000)*np.exp(-tt2*5)*(.5+.5*np.sin(tt2*70)),ts+.05,.05)  # estalo/poeira
# chuva (7–19.7), trovão, portão, passos, porta
amb(7,19.9,rain(13),.085,.35,.5); put(reverb(lp(noise(3.5),180)*np.exp(-tt(3.5)/1.1)*np.minimum(1,tt(3.5)/.4)*3,2.0,.3),8.4,.9,.1)
tg=tt(1.5); f0=330+170*ease('easy',tg/1.5); ph=np.cumsum(2*np.pi*f0*(1+.04*np.sin(2*np.pi*9*tg))/SR); crk=((signal.sawtooth(ph)+signal.square(ph*.5))*.5)
crk=bp(crk,500,2800)*(.5+.5*np.sin(2*np.pi*3.2*tg+1))*np.sin(np.pi*tg/1.5)**.6; put(crk+bp(noise(1.5),700,3500)*.4*np.sin(np.pi*tg/1.5),12.6,.28,-.1)
tc=tt(1.6); ding=sum(np.sin(2*np.pi*f*tc)*np.exp(-tc*r) for f,r in((640,3),(1010,4.5),(1730,7))); put(reverb(ding,1.5,.4),14.05,.14)
for ts_ in(14.25,14.8,15.25,15.7):
    st=lp(noise(.18),1800)*np.exp(-tt(.18)*28); st2=lp(noise(.12),400)*np.exp(-tt(.12)*20)*.7; st[:len(st2)]+=st2; put(st,ts_,.35,.05)
    sp=hp(noise(.2),2500)*np.exp(-tt(.2)*18); put(sp,ts_+.03,.07)
# mão na porta (15.0+.55) e rangido longo (15.9–18.6)
th=tt(.2); put(np.sin(2*np.pi*95*th)*np.exp(-th*22)+bp(noise(.2),200,900)*np.exp(-th*30)*.6,15.6,.4)
tr_=tt(2.7); u=tr_/2.7; prof=ease('easy',np.clip((tr_-0)/2.7,0,1)); sp=np.gradient(prof)*2.7; sp/=sp.max()
f0=150+130*prof+12*np.sin(2*np.pi*5.5*tr_); ph=np.cumsum(2*np.pi*f0/SR); cr=signal.sawtooth(ph,.3)*.6+np.sin(ph*2)*.3
cr=bp(cr,180,2400)*(0.25+0.75*sp)+bp(noise(2.7),900,4000)*.12*sp*(.5+.5*np.sin(2*np.pi*14*tr_)); put(reverb(cr,1.6,.35),15.9,.3,.05)
for tq in(16.6,17.35,18.0): tz=tt(.22); put(np.sin(2*np.pi*(1150+250*tz/.22)*tz)*np.exp(-tz*16)*.5,tq,.08)
# escuridão: drone cresce, coração acelera, corte para preto
amb(17.0,20.0,drone(3,(46,69,92),1.0),.2,1.5,.4); heart(17.8,19.8,70,.2)
# interior (20–33): tom de sala, chuva abafada
amb(20,33,roomtone(13),.07,.3,1.2); amb(20,33,lp(rain(13),700,2),.07,.3,1.2)
# gaveta (20.2–21.0): deslizar de madeira + batida; lanterna
tg=tt(.8); pr=np.gradient(ease('easy',np.clip((tg-0)/.8,0,1))); pr/=pr.max()
put(bp(noise(.8),300,1700)*(.2+pr*.8)*(.6+.4*np.sin(2*np.pi*35*tg)),20.2,.22,.15); th=tt(.2); put(lp(noise(.2),600)*np.exp(-th*30)*1.2+np.sin(2*np.pi*80*th)*np.exp(-th*25),21.0,.4,.15)
tc=tt(.5); put(sum(np.sin(2*np.pi*f*tc)*np.exp(-tc*r) for f,r in((1180,14),(2300,22)))*.8+bp(noise(.5),1500,5000)*np.exp(-tc*40),21.7,.2,-.2)  # lanterna tilinta
put(bp(noise(.25),400,2600)*np.exp(-tt(.25)*16),21.3,.12,.3)  # atrito
# lanterna acende e pisca (22.9 clique + zumbido)
def click(t,g=.5): 
    tc=tt(.06); put(np.sin(2*np.pi*3100*tc)*np.exp(-tc*160)*.7+hp(noise(.06),1500)*np.exp(-tc*120),t,g)
click(22.87,.55); 
tb=tt(.35); bz=np.sign(np.sin(2*np.pi*100*tb))*.4+np.sin(2*np.pi*50*tb)*.3; gate=np.where(((tb<.05)|((tb>.1)&(tb<.2))|(tb>.25)),1,.15); put(bp(bz+noise(.35)*.2,80,3000)*gate,22.9,.1)
click(23.02,.3); click(23.17,.35)
amb(23.2,33,np.sin(2*np.pi*100*tt(10))*.5+bp(noise(10),90,400)*.2,.012,.5,1.0)
# cachorros: respiração, gemido, ração, mãe
def breath(t0,t1,rate,g,f=(260,900),pan=0):
    d=t1-t0; t=tt(d); e=(0.5+0.5*np.sin(2*np.pi*rate*t-1.2))**2; x=bp(noise(d),*f)*e; amb(t0,t1,x,g,.3,.4,pan)
breath(24.4,27.0,.55,.16,pan=-.2); breath(27.0,33.0,.5,.18,(200,800),pan=-.25); breath(26.0,33.0,1.4,.07,(500,1500),pan=.25)
def whimper(t,g=.17,f0=720,pan=.2):
    d=.55; x=tt(d); fr=f0*(1+.35*np.sin(np.pi*x/d))+25*np.sin(2*np.pi*6*x); ph=np.cumsum(2*np.pi*fr/SR); y=(np.sin(ph)+.4*np.sin(2*ph))*np.sin(np.pi*x/d)**1.4; put(reverb(bp(y,300,2400),.8,.25),t,g,pan)
whimper(25.9,.14,640,-.1); whimper(29.7,.13,860,.3); whimper(31.2,.1,760,.2)
for tc_ in np.arange(27.9,30.2,.11):          # ração sendo mastigada (cliques aleatórios)
    if rng.random()<.8:
        c=hp(noise(.03),1800)*np.exp(-tt(.03)*130); put(c,tc_+rng.random()*.05,.09+rng.random()*.06,.15)
put(lp(noise(.5),500)*np.exp(-tt(.5)*7)*np.minimum(1,tt(.5)/.08),28.4,.14,-.3); put(lp(noise(.45),450)*np.exp(-tt(.45)*7),31.9,.12,-.3)  # bufo da mãe
amb(29.5,33,drone(3.5,(110,165),1.0),.035,1.0,.5)   # calor na cena de emoção
# whooshes sincronizados com os arrastos/zooms (curva Pico suave)
for s in info['seg']:
    d=s['t1']-s['t0']; t=tt(d); u=np.clip(t/d,0,1); v=np.gradient(ease(s['curva'],u)); v/=v.max(); lvl=min(1,.25+s['d']/9)
    x=bp(noise(d),250,1800,2)*v+ bp(noise(d),1500,5500,2)*v**2*.5
    put(x,s['t0'],.17*lvl*(1.1 if s['zoom'] else 1),-.05)
# fecha: normaliza e limita
M=np.max(np.abs(np.stack([L,Rr]))); L/=M; Rr/=M; g=.85
L=np.tanh(L*1.4)/np.tanh(1.4)*g; Rr=np.tanh(Rr*1.4)/np.tanh(1.4)*g
n=int(TOT*SR); a=np.stack([L[:n],Rr[:n]],1); fo=int(.5*SR); a[-fo:]*=np.linspace(1,0,fo)[:,None]
import wave; w=wave.open('sfx_ep05.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype(np.int16).tobytes()); w.close()
print('ok',a.shape[0]/SR,'s')
