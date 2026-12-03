import os,sys
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
# Fonte única da verdade do episódio: falas tratadas + linha do tempo (âncoras) + passos sincronizados
import numpy as np, json, subprocess, math
SR=44100
U=ROOT+'/assets/vozes/ep01/'
files={'pai':'falaspaiep1v2','carlos':'vozcarlosep1v2','mae':'vozmaeep1v2','filho':'vozfilhoep1v2'}
SEG={ # (nome, texto, início, fim) nos arquivos originais
'P1':('pai',"Eu sei. Eu vou dar um jeito.",.13,2.08),'P2':('pai',"Eu tô tentando, tá?",2.39,3.59),'P3':('pai',"Ficou linda, campeão.",4.05,5.30),
'P4':('pai',"Amanhã eu arrumo trabalho. Prometo.",5.71,7.64),'P5':('pai',"Depende. Quem quer saber?",8.00,9.54),'P6':('pai',"Eu chego antes de qualquer um.",9.88,11.49),
'P7':('pai',"Não precisa me fazer favor.",11.78,13.21),'P8':('pai',"Quando sai o pagamento?",13.56,14.64),'P9':('pai',"Dia cinco...?",14.94,15.84),
'P10':('pai',"Consegui. Tá tudo certo, pode ficar tranquila.",16.23,19.48),
'C1':('carlos',"Tá procurando serviço?",.13,1.26),'C2':('carlos',"Carlos. O mestre precisa de ajudante hoje, mas tem que começar antes das sete.",1.64,6.55),
'C3':('carlos',"Gostei. Vem, eu falo com ele por você.",6.79,9.53),'C4':('carlos',"Aqui ninguém faz favor, amigo. A gente só se ajuda.",9.93,13.03),
'C5':('carlos',"Todo dia cinco.",13.46,14.32),'C6':('carlos',"Dia cinco, né? Se você precisar de dinheiro antes, eu conheço uma pessoa.",14.62,18.99),
'M1':('mae',"O dono do prédio veio de novo hoje.",.13,2.48),'M2':('mae',"Você fala isso desde que perdeu o emprego.",2.82,5.04),'M3':('mae',"Tá bom.",5.47,5.94),'M4':('mae',"E aí, amor? Conseguiu?",6.48,7.95),
'F1':('filho',"Papai, olha! Eu desenhei a nossa casa.",0.0,2.99),'F2':('filho',"Agora ninguém precisa ir embora, né?",3.34,5.58)}
def load(path): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',path,'-f','f32le','-ac','1','-ar',str(SR),'-']),dtype=np.float32).astype(np.float64)
src={k:load(U+f+'.mp3') for k,f in files.items()}
def rms(x,w): return np.sqrt(np.convolve(x**2,np.ones(w)/w,'same'))
p95={k:np.percentile(rms(v,441),95) for k,v in src.items()}
def process(name):
    who,text,a,b=SEG[name]; x=src[who][int(a*SR):int(b*SR)].copy(); e=rms(x,441)/p95[who]
    act=e>0.07
    idx=np.where(act)[0]; x=x[max(0,idx[0]-int(.03*SR)):idx[-1]+int(.05*SR)]          # corta o silêncio das pontas
    e=rms(x,441)/p95[who]; act=e>0.07
    # encurta pausas internas > 0,22 s para 0,15 s (fala mais fluida)
    out=[];i=0;n=len(x);keep=int(.075*SR);xf=int(.012*SR)
    runs=[];s=None
    for k in range(n):
        if not act[k] and s is None: s=k
        if act[k] and s is not None:
            if k-s>int(.22*SR) and s>int(.1*SR): runs.append((s,k))
            s=None
    pos=0;segs=[]
    for s,k in runs: segs.append(x[pos:s+keep]); pos=k-keep
    segs.append(x[pos:])
    y=segs[0]
    for sg in segs[1:]:
        fi=np.linspace(0,1,xf); y=np.concatenate([y[:-xf],y[-xf:]*(1-fi)+sg[:xf]*fi,sg[xf:]])
    f=int(.015*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    env=rms(y,441)/p95[who]; env50=[round(float(v),2) for v in np.clip(np.convolve(env[::882][:],[.25,.5,.25],'same'),0,1.2)]
    return who,text,y,env50
P={n:process(n) for n in SEG}
D={n:len(P[n][2])/SR for n in P}                       # durações já tratadas
# ===== LINHA DO TEMPO (tudo em função das durações; mudar uma fala reacomoda o resto)
g=.2                                                   # respiração entre falas
A={}
def cue(n,t): A[n]={'t0':round(t,3),'t1':round(t+D[n],3)}; return t+D[n]
t=cue('M1',1.6)
A['door']=2.2
P1_t0=A['M1']['t1']+.25
t=cue('P1',P1_t0); t=cue('M2',t+g)
A['look0']=A['M2']['t1']+.2
t=cue('P2',A['M2']['t1']+2.0)                          # silêncio de 2 s: só o relógio
A['filho0']=A['P2']['t0']+.1
t=cue('F1',A['P2']['t1']+.25); t=cue('P3',t+g); t=cue('F2',t+g)
t=cue('P4',A['F2']['t1']+1.6)                          # mãe segura o choro
t=cue('M3',t+.25)
A['s1_end']=round(A['M3']['t1']+1.5,3); A['s2_0']=round(A['s1_end']-.9,3)
A['arr']=round(A['s2_0']+3.2,3)                        # pai chega ao portão
t=cue('C1',A['arr']+.4); t=cue('P5',t+g); t=cue('C2',t+g); t=cue('P6',t+g); t=cue('C3',t+g); t=cue('P7',t+g); t=cue('C4',t+g)
A['mont0']=round(A['C4']['t1']+.45,3)                  # montagem de 6 s
A['bottle']=round(A['mont0']+6.0,3)
t=cue('P8',A['bottle']+1.9); t=cue('C5',t+.2); t=cue('P9',t+.3)
A['s2_end']=round(A['P9']['t1']+2.3,3); A['s3_0']=round(A['s2_end']-.9,3)
A['vib0']=round(A['s3_0']+3.6,3); A['tap']=round(A['vib0']+1.1,3)
t=cue('M4',A['tap']+.35); t=cue('P10',t+.6)
A['sent']=round(A['P10']['t1']+.2,3); A['ca0']=round(A['sent']+.7,3)
A['freeze']=round(A['ca0']+1.1,3); A['flick']=round(A['freeze']+.9,3)
t=cue('C6',A['ca0']+3.7)
A['end']=round(A['C6']['t1']+2.6,3)
# ===== CAMINHADAS (as mesmas usadas pelo JS) e passos sincronizados com o ciclo real da animação
CH={'pai':(165,155,1.0),'filho':(150,140,.5),'carlos':(168,158,1.03)}
def stride(who,amp,sc=1.0): th,sh,s=CH[who]; return 2*(th+sh)*math.sin(math.radians(30*amp))*s*sc
WALKS={ # nome: quem, x0, x1, t0, t1, amp, superfície
 'pai_sala':dict(who='pai',x0=1760,x1=1440,t0=A['door']+1.1,t1=A['door']+1.1+1.9,amp=1.0,surf='wood'),
 'filho_sala':dict(who='filho',x0=560,x1=1230,t0=A['filho0'],t1=A['F1']['t0']+1.3,amp=.9,surf='wood'),
 'pai_obra':dict(who='pai',x0=430,x1=840,t0=A['s2_0'],t1=A['arr'],amp=1.05,surf='gravel'),
 'pai_c1':dict(who='pai',x0=1250,x1=1640,t0=A['mont0'],t1=A['mont0']+2.3,amp=1.1,surf='gravel'),
 'pai_c4':dict(who='pai',x0=1500,x1=1760,t0=A['mont0']+5.0,t1=A['mont0']+6.5,amp=1.0,surf='gravel'),
 'pai_rua':dict(who='pai',x0=700,x1=1250,t0=A['s3_0'],t1=A['vib0'],amp=.95,surf='concrete'),
 'carlos_rua':dict(who='carlos',x0=150,x1=1010,t0=A['ca0'],t1=A['ca0']+5.2,amp=.9,surf='concrete',sc0=.62,sc1=.97)}
steps=[]
for n,w in WALKS.items():
    N=4000;dt=(w['t1']-w['t0'])/N;ph=0;nextc=.25;prev=0
    for i in range(1,N+1):
        u=i/N;x=w['x0']+(w['x1']-w['x0'])*u;sc=1.0 if 'sc0' not in w else w['sc0']+(w['sc1']-w['sc0'])*u
        ph=abs(x-w['x0'])/stride(w['who'],w['amp'],sc)
        while ph>=nextc: steps.append({'t':round(w['t0']+i*dt,3),'surf':w['surf'],'who':w['who'],'vol':round(sc*(1.0 if w['who']!='filho' else .5),2)});nextc+=.5
steps.sort(key=lambda s:s['t'])
cues=[]
for n in sorted(P,key=lambda k:A[k]['t0']):
    who,text,y,env=P[n]; cues.append({'name':n,'who':who,'text':text,'t0':A[n]['t0'],'dur':round(D[n],3),'env':env})
A['walks']=WALKS
os.makedirs(ROOT+'/saida/ep01',exist_ok=True);open(ROOT+'/web/data_ep01.js','w').write('const CUES='+json.dumps(cues,ensure_ascii=False)+';\nconst TLA='+json.dumps(A)+';\n')
np.savez(ROOT+'/saida/ep01/voice_cues.npz',**{n:P[n][2] for n in P}); json.dump({'cues':[{k:v for k,v in c.items() if k!='env'} for c in cues],'steps':steps,'A':{k:v for k,v in A.items() if k!='walks'},'walks':WALKS},open(ROOT+'/saida/ep01/timeline.json','w'),ensure_ascii=False)
print('fim',A['end'],'| passos',len(steps));
for n in ['M1','P1','M2','P2','F1','P3','F2','P4','M3','C1','P5','C2','P6','C3','P7','C4','P8','C5','P9','M4','P10','C6']: print(n,A[n]['t0'],A[n]['t1'],end=' | ')
print();print({k:v for k,v in A.items() if not isinstance(v,(dict,)) })
