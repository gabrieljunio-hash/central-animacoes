import re,json,base64,os
import numpy as np
from scipy.interpolate import PchipInterpolator
BASE='/home/claude/pkg/pacote_plantao/motor/'
S=open(BASE+'motor-ep2.html',encoding='utf-8').read()
NEW=open('/home/claude/cenas_ep3.js',encoding='utf-8').read()
MP3='/mnt/user-data/uploads/vozep33d.mp3'
VD=83.644
lines=[l.strip() for l in open('/mnt/user-data/outputs/pacote_plantao/episodios/ep03/falas_ep03.txt',encoding='utf-8') if l.strip()]
d=json.load(open('/home/claude/lt_-32d.json'));segs=d['segs'];grp=d['grp']
# ---------- LN com tempos por palavra ----------
LN=[]
for (p,i),txt in zip(grp,lines):
    sg=segs[p:i];s=sg[0][0];e=sg[-1][1]
    S_=sum(b-a for a,b in sg);words=txt.split(' ');wl=[len(re.sub(r'[^A-Za-zÀ-ú]','',w))+1 for w in words];tot=sum(wl);c=0;W=[]
    def real(u):
        for a,b in sg:
            if u<=b-a+1e-9: return a+u
            u-=b-a
        return sg[-1][1]
    for w,l in zip(words,wl):
        t0=real(S_*c/tot);t1=real(S_*(c+l)/tot);c+=l
        W.append([w.replace('"',''),round(t0-s,2),round(t1-s,2)])
    LN.append({"s":round(s,2),"e":round(e,2),"w":W})
LNJS='const LN='+json.dumps(LN,ensure_ascii=False,separators=(',',':'))+';'
def dense(wp,dur):
    wp=np.array(wp,float);ts=np.arange(0,dur+1e-9,.1);out=[]
    f=[PchipInterpolator(wp[:,0],wp[:,k]) for k in range(1,6)]
    for t in ts:
        t=min(t,wp[-1,0]);out.append([round(t,1)]+[round(float(fn(t)),3) for fn in f])
    return out
# ---------- durações ----------
D=[27.2,39.0,11.4,9.6];ST=[0,27.2,66.2,77.6];TOT=sum(D)
# ---------- cenas: câmeras [t,x,y,z,giro,incl] ----------
A=[(0,0,1.6,9.5,0,-.03),(2.0,0,1.6,8.8,-.02,-.04),(3.4,.05,1.6,8.2,.08,-.03),(5.0,.1,1.6,7.4,.1,-.04),
(6.8,.15,1.6,6.7,-.85,-.03),(8.0,.15,1.6,6.2,-.9,-.1),(9.0,.1,1.6,5.8,0,-.05),(9.6,.1,1.6,5.5,.7,-.03),(10.6,.05,1.6,5.0,.7,-.08),
(11.2,.05,1.6,4.8,.1,-.2),(12.4,0,1.6,4.2,.02,-.36),(13.4,0,1.6,3.7,0,-.08),(14.2,0,1.6,3.3,0,-.04),(14.6,0,1.6,3.25,-.5,-.04),
(15.2,0,1.6,3.2,-.52,-.05),(17.6,.05,1.6,3.1,-.55,-.04),(18.4,.05,1.6,3.1,-.1,-.25),(19.8,.0,1.6,3.1,.3,-.28),(20.8,.0,1.6,3.1,-.1,-.12),
(21.7,-.05,1.6,3.0,-.5,-.04),(22.2,-.05,1.6,2.9,-.55,-.03),(23.6,-.15,1.6,2.1,-.9,-.03),(25.0,-.28,1.6,1.4,-1.2,-.04),(26.0,-.3,1.6,1.3,-1.25,-.05),(27.2,-.3,1.6,1.2,-1.28,-.05)]
B=[(0,.5,1.6,1.9,.35,-.05),(.6,.5,1.6,1.7,.9,-.08),(1.6,.5,1.6,1.5,.0,-.06),(2.0,.5,1.6,1.4,-.55,-.1),(3.0,.5,1.6,1.3,-.1,-.5),(3.7,.5,1.6,1.2,-.05,-.25),
(4.3,.45,1.6,1.1,0,-.05),(5.6,.4,1.6,.3,0,.1),(7.0,.4,1.6,-.2,.02,.08),(7.4,.4,1.55,-.2,0,.02),(9.2,.4,1.55,-.2,.05,0),(9.7,.4,1.55,-.2,.3,-.02),
(10.6,.4,1.55,-.2,.75,-.12),(11.35,.4,1.55,-.15,.78,-.2),(11.6,.5,1.62,.2,.75,-.1),(12.2,.55,1.6,.22,.72,-.18),(13.4,.55,1.55,.2,.6,-.25),(14.4,.5,1.5,.2,.45,-.45),
(15.2,.5,1.45,.1,.55,-.35),(16.6,.4,1.25,-.1,.65,-.4),(17.8,.4,1.15,-.2,.62,-.45),(19.5,.4,1.1,-.3,.7,-.55),(21.0,.35,1.1,-.35,.9,-.35),(22.6,.35,1.1,-.4,.7,-.4),
(23.0,.35,1.0,-.4,.62,-.5),(24.8,.3,1.0,-.4,.6,-.55),(25.0,.3,1.0,-.4,.8,-.55),(26.9,.3,.95,-.45,.5,-.6),(27.3,.3,.95,-.45,.95,-.55),(28.6,.3,.95,-.45,.4,-.6),
(30.0,.3,.95,-.45,.7,-.5),(30.6,.3,1.1,-.4,.6,-.3),(31.5,.35,1.6,-.4,.2,-.1),(32.4,.4,1.6,-1.1,0,.05),(33.4,.4,1.6,-1.8,0,.1),(34.7,.4,1.6,-1.8,0,.08),
(35.4,.3,1.6,-1.6,1.6,0),(36.4,.4,1.6,-.4,3.1,0),(37.6,.5,1.6,.9,3.14,-.02),(37.9,.5,1.6,1.1,3.3,-.05),(38.6,.5,1.6,1.2,6.6,-.15),(39.0,.5,1.6,1.2,6.75,-.2)]
C=[(0,.8,1.6,1.0,-1.0,-.05),(.8,.6,1.6,.9,-.7,-.05),(1.6,.3,1.6,.6,0,-.03),(3.0,.1,1.6,-1.5,0,0),(4.2,.1,1.6,-3.6,0,.02),(5.6,.15,1.6,-6.0,-.15,0),
(6.8,.2,1.6,-7.9,-.3,-.12),(7.3,.2,1.6,-8.0,-.3,-.12),(8.2,.2,1.6,-7.6,0,0),(8.8,.1,1.6,-7.2,.3,0),(9.6,0,1.6,-7.0,1.6,0),(10.6,0,1.6,-6.9,3.1,0),(11.4,0,1.6,-6.8,3.14,0)]
E=[(0,.6,1.6,1.9,.5,-.1),(.3,.6,1.6,1.9,.35,-.2),(2.0,.4,1.6,.9,.5,-.35),(3.0,.3,1.3,.1,.6,-.55),(4.5,.3,1.0,-.1,.6,-.6),(5.9,.3,1.0,-.1,.55,-.62),
(6.6,.3,1.1,-.1,.4,-.4),(8.0,.3,1.4,-.1,.2,-.1),(9.6,.3,1.5,-.1,0,0)]
camA,camB,camC,camE=dense(A,D[0]),dense(B,D[1]),dense(C,D[2]),dense(E,D[3])
# ---------- mãos [t,x,y,z,incl] ----------
I=[-.2,-.32,-.55,-.35];J=[.2,-.32,-.55,-.35]
mEA=[[0]+I,[14.2]+I,[14.4,-.25,-.2,-.5,-.1],[15.4]+I,[27.2]+I]
mDA=[[0]+J,[24.8]+J,[25.5,.1,-.3,-.8,-.4],[26.4,.06,-.3,-.9,-.4],[27.2,.06,-.3,-.9,-.4]]
mEB=[[0]+I,[11.3]+I,[11.5,-.15,-.15,-.5,-.15],[12.3]+I,[14.8]+I,[15.6,-.25,-.42,-.6,-.4],[30.4,-.25,-.42,-.6,-.4],[31.4]+I,[39]+I]
pet=[[16.2]+J,[16.9,.05,-.4,-.8,-.4],[22.6,.05,-.4,-.8,-.4],[23.0,0,-.5,-.85,-.45]]
t=23.0;k=0
while t<30.2:
    t+=.6;k+=1;pet.append([round(t,1),0,-.46 if k%2 else -.5,-.88 if k%2 else -.85,-.45])
pet+=[[30.8]+J,[32.0]+J,[32.6,.1,-.3,-.9,-.4],[33.2,.1,-.3,-.95,-.4],[33.8]+J,[37.5]+J,[38.2,.15,-.3,-.6,-.4],[38.6,.2,-.3,-.6,-.4],[39]+J]
mDB=[[0]+J,[11.35]+J,[11.55,.15,-.24,-.55,-.45],[12.4,.15,-.24,-.55,-.45],[13.2]+J,[16.0]+J]+pet[0:]
mEC=[[0]+I,[11.4]+I];mDC=[[0]+J,[11.4]+J]
mEE=[[0]+I,[2.0]+I,[3.0,-.25,-.42,-.6,-.4],[6.0,-.25,-.42,-.6,-.4],[7.0]+I,[9.6]+I]
mDE=[[0]+J,[2.2]+J,[3.0,.05,-.4,-.8,-.4],[3.4,.05,-.4,-.8,-.4]]
tt=3.4;kk=0
while tt<5.9:
    tt+=.55;kk+=1;mDE.append([round(tt,2),0,-.46 if kk%2 else -.5,-.88 if kk%2 else -.85,-.45])
mDE+=[[6.5]+J,[9.6]+J]
def cap(i,st): return [round(LN[i]['s']-st,2),'cap',i]
caps=lambda a,b,st:[cap(i,st) for i in range(a,b)]
# ---------- eventos ----------
evA=[[0,'preto',0],[0,'lant',.6],[0,'lh',1],[0,'sfx','rain',.14],[0,'sfx','wind',.1],[0,'voz']]+caps(0,9,ST[0])
evA+=[[2.6,'sfx','gust'],[8.6,'sfx','gust'],[12.0,'sfx','gust'],[12.4,'sfx','creak'],[12.5,'peca','dr3','ry',.7,1.7],
 [14.25,'peca','dr3','ry',0,.15],[14.2,'sfx','bang'],[14.3,'sfx','hit'],[14.32,'sfx','beat'],[14.9,'sfx','beat'],[14.3,'lant',.15],[14.45,'lant',.6],[14.6,'lant',.3],[14.75,'lant',.6],
 [18.0,'sfx','gust'],[25.7,'sfx','creak'],[25.7,'peca','dr3','ry',1.15,1.4]]
evA.sort(key=lambda e:e[0])
evB=[[0,'lh',1],[0,'preto',0],[0,'lant',.6],[0,'sfx','rain',.1],[0,'sfx','wind',.14],[0,'sfx','whoosh'],[0,'fn','set',0],[0,'fn','sw',1]]+caps(9,24,ST[1])
evB+=[[4.2,'sfx','gust'],[8.0,'sfx','gust'],[9.6,'sfx','whine'],[9.6,'fn','set',1],[11.4,'fn','set',2],
 [11.4,'sfx','hit'],[11.42,'sfx','beat'],[11.45,'sfx','growl'],[12.0,'sfx','beat'],[10.7,'sfx','pant'],[11.5,'lant',.2],[11.65,'lant',.6],[13.0,'sfx','whine'],[15.3,'fn','set',3],[15.6,'sfx','pant'],[17.2,'sfx','yip'],
 [22.9,'fn','set',4],[23.5,'sfx','rustle'],[25.0,'sfx','rustle'],[27.6,'sfx','rustle'],[29.0,'sfx','pant'],[22.9,'peca','dm','x',-.4,3.2],[22.9,'peca','dm','z',-1.15,3.2],[24.0,'sfx','pant'],
 [26.0,'peca','p1','x',.12,3.5],[26.0,'peca','p1','z',-1.2,3.5],[26.4,'peca','p2','x',-.2,3.5],[26.4,'peca','p2','z',-.8,3.5],[27.4,'sfx','yip'],[28.5,'sfx','yip'],
 [31.0,'sfx','gust'],[32.6,'sfx','creak'],[32.7,'peca','win','ry',0,.7],[32.7,'peca','win2','ry',0,.7],[33.4,'sfx','thud'],[33.45,'sfx','clique'],[33.4,'fn','sw',0],[33.5,'sfx','wind',0],[37.9,'fn','set',5]]
evB.sort(key=lambda e:e[0])
evC=[[0,'lh',1],[0,'preto',0],[0,'lant',.6],[0,'sfx','rain',.07],[0,'sfx','wind',.05],[0,'sfx','whoosh'],[0,'sfx','drone'],[0,'peca','dr3','ry',1.15]]+caps(24,28,ST[2])
evC+=[[1.6,'sfx','sting'],[4.1,'sfx','buzz'],[7.0,'sfx','buzz'],[8.4,'sfx','beat'],[9.0,'sfx','beat']]
evC.sort(key=lambda e:e[0])
evE=[[0,'lh',1],[0,'preto',0],[0,'lant',.5],[0,'sfx','rain',.06],[0,'sfx','whoosh']]+caps(28,31,ST[3])
evE+=[[2.3,'sfx','pant'],[3.0,'sfx','rustle'],[4.2,'sfx','rustle'],[3.8,'fn','set',4],[3.9,'sfx','yip'],[5.3,'fn','set',5],[5.9,'lant',.4],[6.2,'lant',.15],[6.4,'lant',0],[6.5,'preto',1],[6.8,'sfx','dronex'],[6.9,'txt','CONTINUA...',2.2,46]]
evE.sort(key=lambda e:e[0])
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
EPJS=("const EP=[\n{set:'corr3',d:%s,bg:0x08090b,hemi:.45,amb:[0x99aabb,.6],fog:[5,28],k:.3,manga:'jaq',\n  cam:%s,\n  mE:%s,mD:%s,\n  ev:%s},\n"%(D[0],j(camA),j(mEA),j(mDA),j(evA))+
"{set:'sala3',d:%s,bg:0x0a0c10,hemi:.75,amb:[0xb8c8ff,1.1],fog:[5,22],k:.3,manga:'jaq',\n  cam:%s,\n  mE:%s,mD:%s,\n  ev:%s},\n"%(D[1],j(camB),j(mEB),j(mDB),j(evB))+
"{set:'corr3',d:%s,bg:0x08090b,hemi:.45,amb:[0x99aabb,.6],fog:[5,28],k:.3,manga:'jaq',\n  cam:%s,\n  mE:%s,mD:%s,\n  ev:%s},\n"%(D[2],j(camC),j(mEC),j(mDC),j(evC))+
"{set:'sala3b',d:%s,bg:0x0a0c10,hemi:.75,amb:[0xb8c8ff,1.1],fog:[5,22],k:.3,manga:'jaq',\n  cam:%s,\n  mE:%s,mD:%s,\n  ev:%s},\n];"%(D[3],j(camE),j(mEE),j(mDE),j(evE)))
# ---------- patches ----------
b64=base64.b64encode(open(MP3,'rb').read()).decode()
S,n=re.subn(r'const A=\{"V1":"[A-Za-z0-9+/=]+"\};',lambda m:'const A={"V1":"'+b64+'"};',S);assert n==1
S,n=re.subn(r'const LN=\[.*?\}\];',lambda m:LNJS,S,flags=re.S);assert n==1
S,n=re.subn(r'const EP=\[.*?\n\];',lambda m:EPJS,S,flags=re.S);assert n==1
def rep(a,b,cnt=1):
    global S
    assert S.count(a)==cnt,(a,S.count(a));S=S.replace(a,b)
rep('// ---- luzes, mãos ----',NEW+'\n// ---- luzes, mãos ----')
rep("corr2:.45,recep2:.35,","corr3:.45,sala3:.3,sala3b:.3,corr2:.45,recep2:.35,")
rep("corr2:[950,.12],recep2:[900,.12],","corr3:[950,.32],sala3:[1100,.26],sala3b:[1100,.26],corr2:[950,.12],recep2:[900,.12],")
rep("else if(k==='manga')SL.color.setHex(e[2]==='unif'?0x6ea3d6:0x6b6f73)}","else if(k==='manga')SL.color.setHex(e[2]==='unif'?0x6ea3d6:0x6b6f73);else if(k==='fn'){const f=cur.n[e[2]];f&&f(e[3])}}")
rep("\n  else if(k==='sfx'){if(e[2]==='rain')rainv(e[3]);else if(e[2]==='drone')drone(1);else if(e[2]==='dronex')drone(0)}","\n  else if(k==='fn'){const f=cur.n[e[2]];f&&f(e[3],1)}\n  else if(k==='sfx'){if(e[2]==='rain')rainv(e[3]);else if(e[2]==='drone')drone(1);else if(e[2]==='dronex')drone(0)}")
rep("if(n.draw)n.draw(lt);","if(n.draw)n.draw(lt);if(n.upd)n.upd(lt,now,dt);")
rep("clique:()=>tone(2600,1300,.05,.16,'square'),","clique:()=>tone(2600,1300,.05,.16,'square'),gust:()=>{nzb(2.8,.35,500,'lowpass');nzb(2.4,.12,1400,'bandpass')},whine:()=>{tone(520,860,.4,.22);setTimeout(()=>tone(800,540,.5,.2),400);setTimeout(()=>tone(700,900,.3,.14),950)},growl:()=>{tone(95,70,1.1,.2,'sawtooth');tone(190,140,1.1,.07,'sawtooth');nzb(1.1,.16,220,'lowpass')},yip:()=>{tone(900,1350,.12,.22,'triangle');setTimeout(()=>tone(1100,800,.14,.18,'triangle'),150);setTimeout(()=>tone(1250,950,.1,.12,'triangle'),330)},pant:()=>{[0,380,760].forEach(t=>setTimeout(()=>nzb(.22,.14,2600,'bandpass'),t))},buzz:()=>{nzb(2.2,.18,170,'lowpass');tone(118,114,2.2,.1,'square');tone(236,230,2.2,.04,'square')},thud:()=>{tone(170,80,.35,.6);tone(90,45,.4,.5);nzb(.25,.5,1100,'bandpass')},bang:()=>{nzb(.12,1.0,5000,'highpass');nzb(.45,.9,1400,'bandpass');nzb(.7,.8,500,'lowpass');tone(220,70,.5,.9,'triangle');tone(150,60,.6,.7);setTimeout(()=>{nzb(.15,.5,3000,'highpass');tone(260,120,.3,.4,'triangle')},170)},beat:()=>{tone(130,70,.18,.6);nzb(.1,.35,500,'lowpass');setTimeout(()=>{tone(120,65,.2,.5);nzb(.1,.3,500,'lowpass')},200)},rustle:()=>{nzb(.5,.12,3000,'highpass');setTimeout(()=>nzb(.4,.1,3500,'highpass'),260)},sting:()=>{tone(110,55,2,.28,'sawtooth');tone(116,58,2,.2,'sawtooth');nzb(1.6,.1,300)},whoosh:()=>nzb(.6,.14,900,'bandpass'),")
rep("if(t<91.17)vozPlay(t);","if(t<%s)vozPlay(t);"%VD)
rep("Plantão da Madrugada – Ep. 2","Plantão da Madrugada – Ep. 3",2)
rep("plantao-da-madrugada-ep2.","plantao-da-madrugada-ep3.",2)
m=int(TOT//60);sec=int(TOT%60)
rep("0:00 / 1:35","0:00 / %d:%02d"%(m,sec))
rep('max="950"','max="%d"'%round(TOT*10))
rep("function drone(on){","let WG=null;function windv(v){if(!WG){const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.8;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.23;lg.gain.value=200;l.connect(lg);lg.connect(f.frequency);l.start();WG=AC.createGain();WG.gain.value=0;s.connect(f);f.connect(WG);WG.connect(MS);s.start()}WG.gain.setTargetAtTime(v,AC.currentTime,.4)}\nfunction drone(on){")
rep("if(e[2]==='rain')rainv(e[3]);else if(e[2]==='drone')drone(1);","if(e[2]==='rain')rainv(e[3]);else if(e[2]==='wind')windv(e[3]);else if(e[2]==='drone')drone(1);",2)
rep("rainv(0);drone(0);$('blk')","rainv(0);windv(0);drone(0);$('blk')")
open('/home/claude/b/motor-ep3.html','w',encoding='utf-8').write(S)
json.dump({'LN':LN,'TOT':TOT,'D':D,'ST':ST},open('/home/claude/b/ep3_data.json','w'),ensure_ascii=False)
print('ok',len(S),TOT)
