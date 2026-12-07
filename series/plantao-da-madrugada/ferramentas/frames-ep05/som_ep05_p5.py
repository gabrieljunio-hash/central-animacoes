# Efeitos sonoros sintetizados do EP5 folha 5 (cenas 49-60). Uso (na pasta series/plantao-da-madrugada): PAG=5 node ferramentas/frames-ep05/info.js ; python3 ferramentas/frames-ep05/som_ep05_p5.py -> sfx_ep05_p5.wav
# Tempos absolutos: aparicao-porta 0-3 | grito 3-8 | apagao 8-13 (estrondo 8.55, lanterna volta 10.0) | fachada-silhueta 13-18 | carro 18-22 | chave 22-25 | parabrisa 25-29 | celular 29-33
import numpy as np, json
from scipy import signal
SR=44100; info=json.load(open('ferramentas/frames-ep05/info5.json')); TOT=info['total']; N=int(TOT*SR)+SR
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
# ---------- 0-3 aparicao na porta (corte seco): drone grave, coracao, sussurro de chuva distante
amb(0,8.5,drone(8.5,(49,73.5)),.17,.05,.4); amb(0,8.5,roomtone(8.6),.06,.1,.4); heart(.3,4.2,72,.14)
put(np.sin(2*np.pi*70*tt(.5))*np.exp(-tt(.5)*7)*.9,0.0,.35)                    # pancada do corte seco
amb(0.1,3,bp(noise(2.9),300,1500)*np.sin(np.pi*tt(2.9)/2.9)**1.5,.05,.4,.6,.2)  # vestido/cabelo
# ---------- 3-8 grito: zoom rapido (4.2), shriek, depois sorriso devagar
tremolo_shriek(4.2,1.4,.5); put(reverb(lp(noise(.5),500)*np.exp(-tt(.5)*8)*2,1.2,.3),4.15,.35)
amb(5.6,8.5,drone(2.9,(41,61)),.2,.3,.1); heart(5.7,8.5,96,.17)
amb(6.0,8.5,hp(bp(noise(2.5),700,3500),500)*np.linspace(0,1,int(2.5*SR))**2,.06,.1,.05,.3)  # respiro/sussurro subindo
# ---------- 8-13 apagao: estrondo 8.55, silencio, lanterna volta 10.0, rodinhas da cadeira
thump(8.55,1.0,2.0); put(np.sin(2*np.pi*3900*tt(1.6))*np.exp(-tt(1.6)*3)*.08,8.57,.2)
put(hp(bp(noise(.35),800,6000),600)*np.exp(-tt(.35)*14)*(.5+.5*np.sign(np.sin(tt(.35)*400))),8.55,.35)  # estalo eletrico
L[int(8.56*SR):int(10.0*SR)]*=.25; Rr[int(8.56*SR):int(10.0*SR)]*=.25            # apagao: o mundo some
amb(8.6,10.0,drone(1.4,(35,52)),.12,.2,.2)
for tk,g in((10.0,.5),(10.1,.3),(10.2,.4)): click(tk,g)
amb(10.0,10.35,bp(np.sign(np.sin(2*np.pi*100*tt(.35)))*.4+noise(.35)*.2,80,3000),.1,.01,.05)
amb(10.0,13.0,drone(3,(48,72)),.14,.4,.4); amb(10.2,13,lp(rain(2.8),900),.05,.5,.4)
tw=tt(1.1); sq=bp(signal.sawtooth(2*np.pi*(900+300*np.sin(2*np.pi*3*tw))*tw)*.3,600,2200)*np.sin(np.pi*tw/1.1)**1.5; put(sq,11.8,.06,.3)  # chiado das rodas
# ---------- 13-18 fachada na chuva: chuva forte, trovao distante, janela
amb(13,18.3,rain(5.3),.16,.3,.5); amb(13,18.3,lp(noise(5.3),300)*.8,.07,.4,.5)
put(reverb(lp(noise(3.2),170)*np.exp(-tt(3.2)/1.0)*np.minimum(1,tt(3.2)/.4)*3,2.2,.3),14.0,.45,.1)
amb(15,18,drone(3,(46,69)),.14,1.5,.3); heart(16,18,84,.12)
# ---------- 18-22 carro: porta abre rangendo, chuva no teto, terco
tr=tt(1.1); pr=np.clip(tr/1.1,0,1); f0=190-60*pr+9*np.sin(2*np.pi*5*tr); ph=np.cumsum(2*np.pi*f0/SR)
put(reverb(bp(signal.sawtooth(ph,.3)*.5+np.sin(ph*2)*.2,150,2400)*np.sin(np.pi*pr)**.8,1.0,.25),18.6,.2,-.3)
put(lp(noise(.3),600)*np.exp(-tt(.3)*20)*.9,19.8,.3,-.3)                        # porta no batente
amb(18,22.3,lp(rain(4.3),2500),.13,.3,.4); amb(18,22.3,roomtone(4.4),.06,.2,.3)
for k,tm in enumerate(np.arange(20.7,22.0,.11)):
    put(np.sin(2*np.pi*(2400+rng.random()*600)*tt(.03))*np.exp(-tt(.03)*200),tm,.04+.03*rng.random(),.2)  # contas do terco
# ---------- 22-25 chave: chaveiro balanca, para; tentativa sem ligar (clique)
for k,tm in enumerate(np.arange(22.9,23.9,.07)):
    e=np.exp(-(tm-22.9)*1.5)
    put(np.sin(2*np.pi*(3300+rng.random()*900)*tt(.05))*np.exp(-tt(.05)*130)*.6+hp(noise(.05),3000)*np.exp(-tt(.05)*150)*.3,tm,.18*e+.02,.1)
click(23.95,.45); put(lp(noise(.25),500)*np.exp(-tt(.25)*18)*.3,24.05,.15)
amb(22,25.3,lp(rain(3.3),2500),.13,.3,.3); amb(22,25.2,drone(3.2,(44,66)),.15,.4,.3); heart(23.5,25.0,88,.12)
# ---------- 25-33 para-brisa e celular: limpador (periodo 0.98 s, casa com sin(t*3.2) do carro), chuva no teto, drone que some
for k in range(1,40):
    tm=k*np.pi/3.2
    if 25.0<=tm<32.6:
        d=.38; x=tt(d); sw=bp(noise(d),500,3200)*np.sin(np.pi*x/d)**1.4*.5+bp(noise(d),90,260)*np.sin(np.pi*x/d)**2*.35
        put(sw,tm-.19,.1,.1); put(np.sin(2*np.pi*120*tt(.05))*np.exp(-tt(.05)*70)*.5,tm,.08)  # varredura + batida de borracha
amb(25,33,lp(rain(8),2500),.15,.4,.9); amb(25,33,lp(noise(8),300)*.8,.06,.5,.9)
amb(25.5,32.8,drone(7.3,(46,69)),.15,1.0,1.5); heart(29.0,32.6,80,.14)
# ---------- whooshes sincronizados com arrastos/zooms
for s in info['seg']:
    d=s['t1']-s['t0']; t=tt(d); u=np.clip(t/d,0,1); v=np.gradient(ease(s['curva'],u)); v/=v.max(); lvl=min(1,.25+s['d']/9)
    x=bp(noise(d),250,1800,2)*v+bp(noise(d),1500,5500,2)*v**2*.5
    put(x,s['t0'],.17*lvl*(1.1 if s['zoom'] else 1),-.05)
# ---------- fecha
M=np.max(np.abs(np.stack([L,Rr]))); L/=M; Rr/=M; g=.85
L=np.tanh(L*1.4)/np.tanh(1.4)*g; Rr=np.tanh(Rr*1.4)/np.tanh(1.4)*g
n=int(TOT*SR); a=np.stack([L[:n],Rr[:n]],1); fo=int(.5*SR); a[-fo:]*=np.linspace(1,0,fo)[:,None]
import wave; w=wave.open('sfx_ep05_p5.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype(np.int16).tobytes()); w.close()
print('ok',a.shape[0]/SR,'s')
