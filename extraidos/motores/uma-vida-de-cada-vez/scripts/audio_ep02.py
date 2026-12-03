import os,sys
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, json, wave, sys
import audiolib as AL
from scipy.signal import butter, lfilter
SR=44100; TL=json.load(open(ROOT+'/saida/ep02/timeline.json')); A=TL['A']; END=A['end']; DUR=END+2.3; N=int(SR*DUR); rs=np.random.RandomState(33)
cue={c['name']:dict(c,t1=c['t0']+c['dur']) for c in TL['cues']}
def lp(x,f,o=2): b,a=butter(o,f/(SR/2),'low'); return lfilter(b,a,x)
def hp(x,f,o=2): b,a=butter(o,f/(SR/2),'high'); return lfilter(b,a,x)
def bp(x,f1,f2,o=2): b,a=butter(o,[f1/(SR/2),f2/(SR/2)],'band'); return lfilter(b,a,x)
def put(buf,x,t,g=1.0):
    i=int(t*SR)
    if i<0 or i>=len(buf): return
    j=min(len(buf),i+len(x)); buf[i:j]+=x[:j-i]*g
def win(a,b,fi=.05,fo=.05):
    e=np.zeros(N); i,j=int(a*SR),int(min(b,DUR)*SR); e[i:j]=1; f1,f2=int(fi*SR),int(fo*SR)
    if f1>0: e[i:i+f1]*=np.linspace(0,1,f1)
    if f2>0: e[j-f2:j]*=np.linspace(1,0,f2)
    return e
nz=lambda d: rs.randn(int(d*SR)); T=lambda d: np.arange(int(d*SR))/SR
V=np.load(ROOT+'/saida/ep02/voice_cues.npz'); voice=np.zeros(N)
for n,c in cue.items(): put(voice,V[n].copy(),c['t0'])
voice/=np.percentile(np.abs(voice[voice!=0]),99.7)*1.12
def step_wood(v,p=260): t=T(.14); return (lp(nz(.14),900)*np.exp(-t*38)*.8+np.sin(2*np.pi*p*t)*np.exp(-t*28)*.7)*v
def step_gravel(v): t=T(.18); return (hp(nz(.18),1400)*np.exp(-t*20)*.6+lp(nz(.18),500)*np.exp(-t*28)*.8)*v
def thud(g=1): t=T(.35); return (np.sin(2*np.pi*(70-40*t)*t)*np.exp(-t*12)+lp(nz(.35),400)*np.exp(-t*18)*.7)*g
def clink(f=2600): t=T(.5); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*14)*.5
def pluck(f,d=1.6): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2*t)+.1*np.sin(2*np.pi*f*3*t))*np.exp(-t*2.8)
def pad(f,d,g=1): t=T(d); x=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t+.3)+.15*np.sin(2*np.pi*f*3*t))*g; return x*np.minimum(1,t/1.6)*np.minimum(1,(d-t)/1.8)
sfx=np.zeros(N); amb=np.zeros(N); mus=np.zeros(N)
BANK=AL.step_bank(SR)
for k,st in enumerate(TL['steps']):
    snd,off=AL.pick(BANK,k,st['who'],st['vol']); put(sfx,snd,st['t']-off/SR,1.0)
s1=A['s1_end']; s2a,s2b=A['s2_0'],A['s2_end']+.5; s3a=A['s3_0']
# ===== CENA 1 — jantar
amb+=lp(nz(DUR),220)*.06*win(0,s1+.5,.01,.8)
cr=np.sin(2*np.pi*4300*np.arange(N)/SR)*(np.sin(2*np.pi*7*np.arange(N)/SR)>.2)*(np.sin(2*np.pi*.4*np.arange(N)/SR)>-.4); amb+=cr*.011*win(0,s1+.5,.01,.8)
for t in (.4,1.1,3.0,6.4): put(sfx,clink(2400+rs.rand()*600),t,.22)
for t in np.arange(.2,1.5,.35): put(sfx,lp(nz(.25),700)*np.sin(np.pi*T(.25)/.25),t,.12)        # concha na sopa
for t in np.arange(4.5,cue['F1']['t0']-1.0,.22):                                              # giz riscando
    d=.14; put(sfx,bp(nz(d),1800,5000)*np.hanning(int(d*SR)),t+rs.rand()*.05,.04)
tc=T(.6); cr1=bp(np.sin(2*np.pi*(180+140*np.sin(tc*5)*tc)*tc)*.6+nz(.6)*.15,200,1200)*np.sin(np.pi*np.clip(tc/.6,0,1)); put(sfx,cr1,A['luc0'],.3)
put(sfx,cr1[::-1],A['luc1']-.45,.3); put(sfx,thud(.4)*.6,A['luc1']-.05,.5); put(sfx,clink(1800)*.3,A['luc1'],.25)
# ===== CENA 2 — fim de tarde
amb+=lp(nz(DUR),260)*.09*win(s2a,s2b,.7,.7)+bp(nz(DUR),500,1500)*.018*win(s2a,s2b,.7,.7)
for k,t in enumerate(np.arange(s2a+.4,s2b,2.6)): put(sfx,np.sin(2*np.pi*(1800+k*41)*T(.4))*np.exp(-T(.4)*22)*.5,t,.06)
pw=TL['walks']['pai_s2']; rel=pw['t1']+.9
put(sfx,thud(.5),rel,.45);put(sfx,clink(900),rel,.14)                                                       # caixa no chão
put(sfx,hp(nz(.3),2000)*np.exp(-T(.3)*9),rel+.4,.12)
# ===== CENA 3 — manhã
amb+=lp(nz(DUR),150)*(1+.5*np.sin(2*np.pi*3.2*np.arange(N)/SR))*.13*win(s3a,END,.7,.01)+bp(nz(DUR),600,1800)*.02*win(s3a,END,.7,.01)
for t in np.arange(s3a+.5,END-1,3.6):
    for k in range(3): put(sfx,np.sin(2*np.pi*1100*T(.18))*np.hanning(int(.18*SR))*.8,t+k*.32,.045)
for t in np.arange(s3a+.3,END-1,2.4):
    for j in range(3): put(sfx,np.sin(2*np.pi*(3300+rs.rand()*900+800*T(.09)/.09)*T(.09))*np.hanning(int(.09*SR)),t+j*.14,.04)
W2=A['W2']; put(sfx,bp(nz(1.0),300,1500)*np.sin(np.pi*T(1.0)/1.0)**2,W2['t1']-1.0,.25)       # respira fundo
# ===== MÚSICA
chords=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]]
t0=0.0;i=0
while t0<s1+.5:                                                                               # cena 1: emocional suave
    ch=chords[i%4]
    for f in ch: put(mus,pad(f,4.4,.5),t0,.026)
    for k,f in enumerate([ch[1]*2,ch[2]*2,ch[0]*4,ch[2]*2]): put(mus,pluck(f),t0+k*.95,.06)
    t0+=3.8;i+=1
dr=np.sin(2*np.pi*55*np.arange(N)/SR)+.5*np.sin(2*np.pi*82.4*np.arange(N)/SR)+.35*np.sin(2*np.pi*77.8*np.arange(N)/SR); dr*=(.7+.3*np.sin(2*np.pi*.2*np.arange(N)/SR))
mus+=dr*.03*win(s2a,s2b,.8,.8)                                                                # cena 2: tensão discreta
mus+=dr*.03*win(s3a,END,.8,.01)*(.5+.9*np.clip((np.arange(N)/SR-s3a)/(END-s3a),0,1))         # cena 3: suspense crescente
t=cue['C7']['t0']
while t<END:
    put(mus,thud(1.0)*.9,t,.05+.06*(t-cue['C7']['t0'])/(END-cue['C7']['t0'])); put(mus,thud(1.0)*.55,t+.22,.04+.04*(t-cue['C7']['t0'])/(END-cue['C7']['t0'])); t+=60/(60+(t-cue['C7']['t0'])*2.0)
for f in [110,164.8,233]: put(mus,pad(f,END-s3a,.6)*np.linspace(.2,1,int((END-s3a)*SR)),s3a,.013)
_fp=sys.argv[1] if len(sys.argv)>1 else ROOT+'/saida/ep02/seq/mixflags.json'
FL=json.load(open(_fp)) if os.path.exists(_fp) else {}
amb+=AL.mixer_track(N,SR,FL)
mix=voice*.95+sfx+amb+mus
mix=np.tanh(mix*1.1)/1.1; mix*=win(0,DUR,.02,.02); mix[int(END*SR):]=0
mix=mix/np.max(np.abs(mix))*.89
w=wave.open(ROOT+'/saida/ep02/audio.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR)
