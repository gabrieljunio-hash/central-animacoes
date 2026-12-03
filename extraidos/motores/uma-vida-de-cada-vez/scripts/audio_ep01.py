import os,sys
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, json, wave, sys
import audiolib as AL
from scipy.signal import butter, lfilter
SR=44100; TL=json.load(open(ROOT+'/saida/ep01/timeline.json')); A=TL['A']; END=A['end']; DUR=END+2.3; N=int(SR*DUR); rs=np.random.RandomState(21)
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
# ---- vozes tratadas
V=np.load(ROOT+'/saida/ep01/voice_cues.npz'); voice=np.zeros(N)
for n,c in cue.items():
    seg=V[n].copy()
    if n=='M4': seg=np.tanh(bp(seg,350,3400,3)*2.2)*.8
    put(voice,seg,c['t0'])
voice/=np.percentile(np.abs(voice[voice!=0]),99.7)*1.12
# ---- sons
def step_wood(v,p=150): t=T(.14); return (lp(nz(.14),900)*np.exp(-t*38)*.8+np.sin(2*np.pi*p*t)*np.exp(-t*28)*.7)*v
def step_gravel(v): t=T(.18); return (hp(nz(.18),1400)*np.exp(-t*20)*.6+lp(nz(.18),500)*np.exp(-t*28)*.8)*v
def step_conc(v): t=T(.12); return (bp(nz(.12),500,2500)*np.exp(-t*45)*.9+np.sin(2*np.pi*120*t)*np.exp(-t*35)*.5+np.sin(2*np.pi*1900*t)*np.exp(-t*160)*.15)*v
def thud(g=1): t=T(.35); return (np.sin(2*np.pi*(70-40*t)*t)*np.exp(-t*12)+lp(nz(.35),400)*np.exp(-t*18)*.7)*g
def tick(hi=True): t=T(.05); return np.sin(2*np.pi*(2300 if hi else 1700)*t)*np.exp(-t*140)*.9+hp(nz(.05),3000)*np.exp(-t*160)*.3
def pluck(f,d=1.5): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2*t)+.1*np.sin(2*np.pi*f*3*t))*np.exp(-t*3.0)
def pad(f,d,g=1): t=T(d); x=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t+.3)+.15*np.sin(2*np.pi*f*3*t))*g; return x*np.minimum(1,t/1.6)*np.minimum(1,(d-t)/1.8)
sfx=np.zeros(N); amb=np.zeros(N); mus=np.zeros(N)
# passos: o SEU áudio de passos, um apoio de pé por evento calculado do ciclo real da animação
BANK=AL.step_bank(SR)
for k,st in enumerate(TL['steps']):
    snd,off=AL.pick(BANK,k,st['who'],st['vol']); put(sfx,snd,st['t']-off/SR,1.0)
M2=cue['M2'];P2=cue['P2'];F2=cue['F2'];P3=cue['P3'];P4=cue['P4'];M4=cue['M4'];P10=cue['P10'];C5=cue['C5'];P9=cue['P9']
# ===== CENA 1
for k in range(0,int(A['s1_end'])+1): put(sfx,tick(k%2==0),k,.8 if A['look0']<=k<=P2['t0']+.2 else .38)
amb+=lp(nz(DUR),220)*.06*win(0,A['s1_end']+.5,.01,1.0)
cr=np.sin(2*np.pi*4300*np.arange(N)/SR)*(np.sin(2*np.pi*7*np.arange(N)/SR)>.2)*(np.sin(2*np.pi*.4*np.arange(N)/SR)>-.4); amb+=cr*.011*win(0,A['s1_end']+.5,.01,1.0)
tc=T(1.0); creak=bp(np.sin(2*np.pi*(180+140*np.sin(tc*5)*tc)*tc)*.6+nz(1.0)*.15,200,1200)*np.sin(np.pi*np.clip(tc/1.0,0,1)); put(sfx,creak,A['door'],.32); put(sfx,thud(.3),A['door']+.9,.4)
put(sfx,hp(nz(.25),2500)*np.exp(-T(.25)*14),A['look0'],.16)
put(sfx,hp(nz(.3),2000)*np.exp(-T(.3)*10),P3['t0']-.7,.16); put(sfx,hp(nz(.3),2000)*np.exp(-T(.3)*10),F2['t1']+.5,.12)
# ===== CENA 2
s2a,s2b=A['s2_0'],A['s2_end']+.5
amb+=lp(nz(DUR),280)*.1*win(s2a,s2b,.9,.8)+bp(nz(DUR),500,1500)*.02*win(s2a,s2b,.9,.8)
amb+=lp(nz(DUR),160)*(1+.5*np.sin(2*np.pi*1.5*np.arange(N)/SR))*.09*win(s2a,s2b,.9,.8)
for k,t in enumerate(np.arange(s2a+.5,A['mont0'],3.2)): put(sfx,np.sin(2*np.pi*(1900+k*37)*T(.4))*np.exp(-T(.4)*22)*.5,t,.06)
for t in np.arange(s2a+.2,A['mont0']-1,2.5):
    for j in range(3): put(sfx,np.sin(2*np.pi*(3300+rs.rand()*900+800*T(.09)/.09)*T(.09))*np.hanning(int(.09*SR)),t+j*.14,.04)
M0=A['mont0']
for t in (M0,M0+1.8,M0+3.4,M0+5.0): put(sfx,thud(.9),t,.5)
for k in range(5): put(sfx,tick(k%2==0),M0+1.8+k*.34,.4)
for t in np.arange(M0+3.4,M0+5.0,.5): put(sfx,np.abs(lp(nz(.3),600))*np.exp(-T(.3)*8)*1.5,t,.25)
amb+=bp(nz(DUR),300,900)*.04*win(M0+5,s2b,1,.8)
put(sfx,hp(nz(.2),2500)*np.exp(-T(.2)*20),A['bottle']-.3,.2)
# ===== CENA 3
s3a=A['s3_0']
amb+=lp(nz(DUR),260)*.09*win(s3a,END,.9,.01)+cr*.013*win(s3a,END,.9,.01)
for k in range(3):
    t0=A['vib0']+k*.4; d=.28; tt=T(d); put(sfx,np.tanh(np.sin(2*np.pi*155*tt)*(.6+.4*np.sin(2*np.pi*40*tt))*2)*np.hanning(len(tt)),t0,.5)
put(sfx,bp(nz(.7),300,1500)*np.sin(np.pi*T(.7)/.7)**2,A['vib0']+.6,.22)
put(sfx,tick(True),A['tap'],.5)
put(sfx,np.sin(2*np.pi*880*T(.12))*np.hanning(int(.12*SR)),P10['t0']-.2,.12)
put(sfx,lp(nz(.5),3000)*np.sin(np.pi*T(.5)/.5)*np.linspace(1,.2,int(.5*SR)),A['sent'],.2)
hum=np.sin(2*np.pi*100*np.arange(N)/SR)*.5+np.sin(2*np.pi*200*np.arange(N)/SR)*.2; amb+=hum*.012*win(s3a,END,.5,.01)
for k in range(4):
    t0=A['flick']+k*.09; d=.04; tt=T(d); put(sfx,(hp(nz(d),1500)*np.exp(-tt*80)+np.sin(2*np.pi*120*tt)*.5)*.9,t0,.35)
# ===== MÚSICA
chords=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]]
t0=0.0;i=0
while t0<A['s1_end']:
    ch=chords[i%4]
    for f in ch: put(mus,pad(f,4.4,.5),t0,.022)
    for k,f in enumerate([ch[1]*2,ch[2]*2,ch[0]*4]): put(mus,pluck(f),t0+k*1.2,.05)
    t0+=3.8;i+=1
t0=A['s2_0'];i=0
while t0<M0:
    for f in chords[(i+2)%4]: put(mus,pad(f,4.4,.5),t0,.02)
    t0+=3.8;i+=1
bpm=112;beat=60/bpm;t=M0;k=0;notes=[261.6,329.6,392,523.2,392,329.6,261.6,392]
while t<M0+6.3:
    put(mus,pluck(notes[k%8]*(1 if (k//8)%2==0 else .75),.5),t,.06)
    if k%2==0: put(mus,thud(.7),t,.07)
    put(mus,hp(nz(.05),5000)*np.exp(-T(.05)*80),t+beat/2,.05); t+=beat/2;k+=1
dr=np.sin(2*np.pi*55*np.arange(N)/SR)+.5*np.sin(2*np.pi*82.4*np.arange(N)/SR)+.35*np.sin(2*np.pi*77.8*np.arange(N)/SR); dr*=(.7+.3*np.sin(2*np.pi*.2*np.arange(N)/SR))
mus+=dr*.03*win(M0+6,END,1.0,.01)*(.4+.9*np.clip((np.arange(N)/SR-M0-6)/(END-M0-6),0,1))
t=C5['t0']
while t<END:
    put(mus,thud(1.0)*.9,t,.05+.06*(t-C5['t0'])/(END-C5['t0'])); put(mus,thud(1.0)*.55,t+.22,.04+.04*(t-C5['t0'])/(END-C5['t0'])); t+=60/(60+(t-C5['t0'])*2.0)
for f in [110,164.8,233]: put(mus,pad(f,END-s3a,.6)*np.linspace(.2,1,int((END-s3a)*SR)),s3a,.013)
q=np.ones(N)
for a,b,g in [(A['look0'],P2['t0']+.1,.0),(F2['t1'],P4['t0'],.3),(P9['t1'],A['s2_end'],.35)]:
    z=np.ones(N); z[int(a*SR):int(b*SR)]=g; q*=lp(z,6,1)
mus*=q
import os
_fp=sys.argv[1] if len(sys.argv)>1 else ROOT+'/saida/ep01/seq/mixflags.json'
FL=json.load(open(_fp)) if os.path.exists(_fp) else {}
amb+=AL.mixer_track(N,SR,FL)
mix=voice*.95+sfx+amb+mus
mix=np.tanh(mix*1.1)/1.1; mix*=win(0,DUR,.02,.02); mix[int(END*SR):]=0           # corte seco no CONTINUA
mix=mix/np.max(np.abs(mix))*.89
w=wave.open(ROOT+'/saida/ep01/audio.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR)
