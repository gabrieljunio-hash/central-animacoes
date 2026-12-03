import os,sys
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, json, subprocess, math
SR=44100; U=ROOT+'/assets/vozes/ep02/'
files={'pai':'paiep2','carlos':'vozcarlosep2__1_','mae':'maeep2','filho':'filhoep2'}
SEG={'P1':('pai',"O serviço foi puxado.",.10,1.726),'P2':('pai',"Ficou bonito demais, campeão.",2.026,3.788),'P3':('pai',"Quando as coisas melhorarem, filho.",4.062,5.611),
'P4':('pai',"Eu nem conheço ele.",5.919,7.164),'P5':('pai',"E quanto cobra?",7.45,8.409),'P6':('pai',"Eu não te falei de sexta.",8.75,10.263),'P7':('pai',"Vou pensar.",10.539,11.149),
'P8':('pai',"Preciso desse dinheiro antes de sexta.",11.485,13.711),'P9':('pai',"Quero saber exatamente onde estou me metendo.",14.008,16.418),
'C1':('carlos',"Pensou na pessoa que eu te falei?",.08,1.65),'C2':('carlos',"Posso apresentar. Ele resolve rápido.",2.09,4.20),'C3':('carlos',"Isso vocês conversam pessoalmente.",4.67,6.67),
'C4':('carlos',"Sexta vence o aluguel, né?",7.15,8.67),'C5':('carlos',"Obra pequena, amigo. A gente escuta tudo.",8.95,12.10),'C6':('carlos',"Só não demora.",12.49,13.30),
'C7':('carlos',"E aí, decidiu?",13.74,14.73),'C8':('carlos',"Então vem comigo depois do expediente.",15.15,17.07),'C9':('carlos',"Está certo. Melhor conversar pessoalmente.",17.46,19.93),
'M1':('mae',"Eu sabia que você ia conseguir.",.08,2.109),'M2':('mae',"Já contei pra todo mundo. Até pra Dona Lúcia.",2.528,5.489),
'F1':('filho',"Papai, olha! Fiz outro desenho!",.05,2.721),'F2':('filho',"Quando a gente vai poder comprar uma televisão nova?",3.099,5.609)}
def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-']),dtype=np.float32).astype(np.float64)
src={k:load(U+f+'.mp3') for k,f in files.items()}
def rms(x,w): return np.sqrt(np.convolve(x**2,np.ones(w)/w,'same'))
p95={k:np.percentile(rms(v,441),95) for k,v in src.items()}
def process(name):
    who,text,a,b=SEG[name]; x=src[who][int(a*SR):int(b*SR)].copy(); e=rms(x,441)/p95[who]; idx=np.where(e>.07)[0]
    x=x[max(0,idx[0]-int(.03*SR)):idx[-1]+int(.05*SR)]; e=rms(x,441)/p95[who]; act=e>.07
    runs=[];s=None
    for k in range(len(x)):
        if not act[k] and s is None: s=k
        if act[k] and s is not None:
            if k-s>int(.22*SR) and s>int(.1*SR): runs.append((s,k))
            s=None
    keep=int(.075*SR);xf=int(.012*SR);pos=0;segs=[]
    for s,k in runs: segs.append(x[pos:s+keep]); pos=k-keep
    segs.append(x[pos:]); y=segs[0]
    for sg in segs[1:]:
        fi=np.linspace(0,1,xf); y=np.concatenate([y[:-xf],y[-xf:]*(1-fi)+sg[:xf]*fi,sg[xf:]])
    f=int(.015*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    env=rms(y,441)/p95[who]; env50=[round(float(v),2) for v in np.clip(np.convolve(env[::882],[.25,.5,.25],'same'),0,1.2)]
    return who,text,y,env50
P={n:process(n) for n in SEG}; D={n:len(P[n][2])/SR for n in P}
g=.2;A={}
def cue(n,t): A[n]={'t0':round(t,3),'t1':round(t+D[n],3)}; return t+D[n]
# regra: nunca mais de 1,5 s sem fala (exceto o fecho mudo do roteiro, encurtado)
A['hook']=1.5
t=cue('M1',1.5); t=cue('P1',t+.25); t=cue('M2',t+g)
A['luc0']=round(A['M2']['t1']+.15,3); A['luc1']=round(A['luc0']+1.3,3)
t=cue('F1',A['M2']['t1']+1.45); t=cue('P2',t+g); t=cue('F2',t+g); t=cue('P3',t+g)
A['S0']={'t0':A['P3']['t1'],'t1':A['P3']['t1']+1.0}
A['s1_end']=round(A['S0']['t1']+.2,3); A['s2_0']=round(A['s1_end']-.7,3)
A['c1_0']=round(A['s2_0']+1.0,3)
t=cue('C1',A['c1_0']); t=cue('P4',t+g); t=cue('C2',t+g); t=cue('P5',t+g); t=cue('C3',t+g)
A['S1']={'t0':A['C3']['t1'],'t1':A['C3']['t1']+1.4}
t=cue('C4',A['S1']['t1']); t=cue('P6',t+.25); t=cue('C5',t+.25)
A['S2']={'t0':A['C5']['t1'],'t1':A['C5']['t1']+1.3}
t=cue('P7',A['S2']['t1']); t=cue('C6',t+.2)
A['S3']={'t0':A['C6']['t1'],'t1':A['C6']['t1']+1.2}
A['s2_end']=A['S3']['t1']; A['s3_0']=round(A['s2_end']-.7,3)
A['c7_0']=round(A['s3_0']+1.0,3)
t=cue('C7',A['c7_0']); t=cue('P8',t+g); t=cue('C8',t+g); t=cue('P9',t+g); t=cue('C9',t+g)
A['W1']={'t0':A['C9']['t1'],'t1':A['C9']['t1']+2.0}
A['W2']={'t0':A['W1']['t1'],'t1':A['W1']['t1']+1.5}
A['W3']={'t0':A['W2']['t1'],'t1':A['W2']['t1']+3.2}
A['W4']={'t0':A['W3']['t1'],'t1':A['W3']['t1']+1.8}
A['end']=A['W4']['t1']
CH={'pai':(165,155,1.0),'filho':(150,140,.5),'carlos':(168,158,1.03),'op1':(168,158,.97),'op2':(165,155,1.0),'op3':(165,155,.95)}
def stride(w,amp,sc=1.0): th,sh,s=CH[w]; return 2*(th+sh)*math.sin(math.radians(30*amp))*s*sc
WALKS={
 'filho_s1':dict(who='filho',x0=700,x1=1290,t0=A['F1']['t0']-.3,t1=A['F1']['t0']+1.7,amp=.9,surf='wood'),
 'pai_s2':dict(who='pai',x0=1000,x1=790,t0=A['s2_0'],t1=A['s2_0']+1.2,amp=.95,surf='gravel'),
 'carlos_s2':dict(who='carlos',x0=1500,x1=1090,t0=A['s2_0'],t1=A['s2_0']+2.0,amp=.9,surf='gravel'),
 'pai_s3':dict(who='pai',x0=700,x1=840,t0=A['s3_0'],t1=A['c7_0']-.2,amp=1.0,surf='gravel'),
 'carlos_s3':dict(who='carlos',x0=1100,x1=2300,t0=A['W1']['t0']+.1,t1=A['W3']['t0']+2.2,amp=.9,surf='gravel'),
 'pai_s3b':dict(who='pai',x0=840,x1=1450,t0=A['W3']['t0']+.2,t1=A['W3']['t1']-.3,amp=.85,surf='gravel')}
steps=[]
def addsteps(n,w):
    N=3000;dt=(w['t1']-w['t0'])/N;nextc=.25
    for i in range(1,N+1):
        x=w['x0']+(w['x1']-w['x0'])*i/N;ph=abs(x-w['x0'])/stride(w['who'],w['amp'],w.get('sc',1.0))
        while ph>=nextc: steps.append({'t':round(w['t0']+i*dt,3),'surf':w['surf'],'who':w['who'],'vol':round(w.get('vol',1.0)*(1.0 if w['who']!='filho' else .5),2)}); nextc+=.5
for n,w in WALKS.items(): addsteps(n,w)
# operários (cenário): saindo no fim da tarde e chegando de manhã
LEAVE=[('op1',1750,95),('op2',2150,88),('op3',2650,100),('op1',3000,92)]; ARRIVE=[('op2',-200,110),('op3',-520,100),('op1',-900,105),('op2',-1250,98)]
A['leave']=LEAVE;A['arrive']=ARRIVE
for k,(ty,x0,v) in enumerate(LEAVE):
    ta=A['s2_0'];tb=A['s2_end']+.9
    x_t=lambda t:x0-v*(t-ta)
    ts=np.arange(ta,tb,.01);xs=np.array([x_t(t) for t in ts]);ph=np.abs(xs-x0)/stride(ty,.85,.68);nc=.25
    for t,p_,x in zip(ts,ph,xs):
        while p_>=nc:
            if 500<x<1900: steps.append({'t':round(float(t),3),'surf':'gravel','who':ty,'vol':.25})
            nc+=.5
for k,(ty,x0,v) in enumerate(ARRIVE):
    ta=A['s3_0'];tb=A['end']
    x_t=lambda t:x0+v*(t-ta+14)
    ts=np.arange(ta,tb,.01);xs=np.array([x_t(t) for t in ts]);ph=np.abs(xs-x0)/stride(ty,.85,.68);nc=.25
    for t,p_,x in zip(ts,ph,xs):
        while p_>=nc:
            if 500<x<1900: steps.append({'t':round(float(t),3),'surf':'gravel','who':ty,'vol':.25})
            nc+=.5
steps.sort(key=lambda s:s['t'])
cues=[]
for n in sorted(P,key=lambda k:A[k]['t0']):
    who,text,y,env=P[n]; cues.append({'name':n,'who':who,'text':text,'t0':A[n]['t0'],'dur':round(D[n],3),'env':env})
A['walks']=WALKS
os.makedirs(ROOT+'/saida/ep02',exist_ok=True);open(ROOT+'/web/data_ep02.js','w').write('const CUES='+json.dumps(cues,ensure_ascii=False)+';\nconst TLA='+json.dumps(A)+';\n')
np.savez(ROOT+'/saida/ep02/voice_cues.npz',**{n:P[n][2] for n in P})
json.dump({'cues':[{k:v for k,v in c.items() if k!='env'} for c in cues],'steps':steps,'A':{k:v for k,v in A.items() if k!='walks'},'walks':WALKS},open(ROOT+'/saida/ep02/timeline.json','w'),ensure_ascii=False)
print('fim',A['end'],'| passos',len(steps))
for n in ['M1','P1','M2','F1','P2','F2','P3','C1','P4','C2','P5','C3','C4','P6','C5','P7','C6','C7','P8','C8','P9','C9']: print(n,A[n]['t0'],A[n]['t1'],end=' | ')
print();print({k:v for k,v in A.items() if isinstance(v,(int,float))})
