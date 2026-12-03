# Biblioteca de som compartilhada (passos do usuário + betoneira)
import numpy as np, subprocess, json
from scipy.signal import butter, lfilter
import os
FOOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','passos','magiaz-passos-326331.mp3'))
def _lp(x,f,SR,o=2): b,a=butter(o,f/(SR/2),'low'); return lfilter(b,a,x)
def _hp(x,f,SR,o=2): b,a=butter(o,f/(SR/2),'high'); return lfilter(b,a,x)
def _bp(x,f1,f2,SR,o=2): b,a=butter(o,[f1/(SR/2),f2/(SR/2)],'band'); return lfilter(b,a,x)
def step_bank(SR=44100):
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',FOOT,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    x=np.frombuffer(raw,dtype=np.float32).astype(float); e=np.sqrt(np.convolve(x**2,np.ones(441)/441,'same')); th=.25*e.max()
    on=[];last=-10**9
    for i in range(len(e)):
        if e[i]>th and i-last>int(.18*SR): on.append(i);last=i
    bank=[]
    for k,o in enumerate(on):
        a=max(0,o-int(.04*SR)); b=min(len(x),(on[k+1]-int(.07*SR)) if k+1<len(on) else o+int(.42*SR)); b=min(b,o+int(.45*SR))
        seg=x[a:b].copy(); f=int(.03*SR); seg[-f:]*=np.linspace(1,0,f); seg[:int(.004*SR)]*=np.linspace(0,1,int(.004*SR))
        off=int(np.argmax(np.abs(seg[:int(.15*SR)]))); seg/=max(1e-6,np.abs(seg).max())/.8
        bank.append((seg,off))
    return bank
PITCH={'pai':1.0,'carlos':.96,'filho':1.22,'op1':.97,'op2':1.02,'op3':.94}
GAIN={'pai':.62,'carlos':.5,'filho':.4,'op1':.3,'op2':.3,'op3':.3}
def pick(bank,k,who,vol=1.0):
    seg,off=bank[(k*5+3)%len(bank)]; fac=PITCH.get(who,1.0)*(1+.04*np.sin(k*1.7))
    n=int(len(seg)/fac); y=np.interp(np.linspace(0,len(seg)-1,n),np.arange(len(seg)),seg)
    g=GAIN.get(who,.5)*(vol if who!='carlos' else (.4+.6*vol)); return y*g, off/fac
def mixer_track(N,SR,flags,fps=30,level=.06,seed=5):
    rs=np.random.RandomState(seed); L=int(20*SR); t=np.arange(L)/SR
    rumble=_bp(rs.randn(L),120,650,SR)*(.55+.45*np.abs(np.sin(2*np.pi*1.5*t)))
    engine=(np.sin(2*np.pi*68*t)+.5*np.sin(2*np.pi*136*t)+.25*np.sin(2*np.pi*204*t))*(.75+.25*np.sin(2*np.pi*7*t))
    gravel=_hp(rs.randn(L),1500,SR)*np.clip(np.sin(2*np.pi*1.5*t+1.2),0,1)**3*.35
    loop=rumble*.9+engine*.22+gravel; loop/=np.abs(loop).max()
    out=np.tile(loop,int(np.ceil(N/L)))[:N]
    g=np.zeros(N)
    for f,v in flags.items():
        a=int(int(f)/fps*SR); b=min(N,int((int(f)+1)/fps*SR)); g[a:b]=float(v)
    g=_lp(g,2.5,SR,1); g=np.clip(g,0,1)
    return out*g*level
