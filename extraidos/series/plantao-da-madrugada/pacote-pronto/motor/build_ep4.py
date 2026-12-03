import re,json,base64,math,os,sys
import numpy as np
from scipy.interpolate import PchipInterpolator
# uso: python3 build_ep4.py  (caminhos relativos à pasta do pacote; ajuste PKG se necessário)
PKG=os.environ.get('PKG','/home/claude/pacote_plantao')
MOT=PKG+'/motor/'
# BASE = motor do episódio anterior SEM render (ep4: motor-ep3.html | ep5: motor-ep4_base.html). EPN = nº do episódio novo.
BASE=os.environ.get('BASE','motor-ep3.html');EPN=int(os.environ.get('EPN','4'))
S=open(MOT+BASE,encoding='utf-8').read()
PREV=int(re.search(r'plantao-da-madrugada-ep(\d+)\.',S).group(1))
NEW=open(MOT+os.environ.get('CENAS','cenas_ep4.js'),encoding='utf-8').read()
FEAT='function chv(' not in S   # recursos do ep4 (chiado, voz da mãe, sfx novos): só aplica se a base ainda não os tem
MP3=PKG+'/episodios/ep04/audio/vozep43d.mp3'
VD=92.29
lines=[l.strip() for l in open(PKG+'/episodios/ep04/falas_ep04.txt',encoding='utf-8') if l.strip()]
d=json.load(open(MOT+'alinhamento_ep4.json'));segs=d['S'];grp=d['grp']
MOMI={25,27,31}                                                  # índices (0-based) das falas da mãe (26, 28 e 32)
# ---------- LN com tempos por palavra (proporcional ao trecho falado de cada fala) ----------
LN=[]
for k,((p,i),txt) in enumerate(zip(grp,lines)):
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
    q={"s":round(s,2),"e":round(e,2),"w":W}
    if k in MOMI:q["m"]=1
    LN.append(q)
LNJS='const LN='+json.dumps(LN,ensure_ascii=False,separators=(',',':'))+';'
def dense(wp,dur):
    wp=np.array(wp,float);ts=np.arange(0,dur+1e-9,.1);out=[]
    f=[PchipInterpolator(wp[:,0],wp[:,k]) for k in range(1,6)]
    for t in ts:
        t=min(t,wp[-1,0]);out.append([round(t,1)]+[round(float(fn(t)),3) for fn in f])
    return out
def yaw(cx,cz,tx,tz): return round(math.atan2(-(tx-cx),-(tz-cz)),3)
# ---------- durações (alinhadas às falas) ----------
ST=[0,15.97,21.98,46.28];D=[15.97,6.01,24.30,49.20];TOT=round(sum(D),2)
L=lambda i:(LN[i]['s'],LN[i]['e'])
I=[-.2,-.32,-.55,-.35];J=[.2,-.32,-.55,-.35]
# ============ CENA A — recepção: chegada, rádio na mesa (falas 1-5) ============
A=[(0,0,1.6,5.2,0,-.2),(.6,0,1.6,4.8,.1,-.33),(1.5,.02,1.6,4.0,-.06,-.3),(2.6,0,1.6,3.0,.04,-.34),(3.8,0,1.6,2.0,0,-.05),
(4.6,0,1.6,1.2,-.35,-.04),(5.8,0,1.6,-.4,.3,-.04),(6.9,0,1.6,-2.6,0,-.05),(7.8,0,1.6,-4.4,0,-.18),(8.4,0,1.6,-5.05,0,-.28),
(9.3,0,1.6,-5.05,0,-.35),(10.2,0,1.6,-5.05,.05,-.33),(11.4,0,1.6,-5.0,0,-.12),(12.6,0,1.6,-4.9,-.2,-.1),(13.4,0,1.6,-5.0,0,-.3),
(14.4,.05,1.6,-5.0,-.35,-.3),(14.9,.1,1.6,-5.0,-.75,-.5),(15.5,.0,1.6,-4.8,-.9,-.2),(15.97,-.1,1.6,-4.6,-1.0,-.1)]
mEA=[[0]+I,[.2]+I,[.9,-.16,-.19,-.55,-.4],[1.4,-.16,-.19,-.55,-.4],[1.8]+I,[2.6]+I,[2.9,-.13,-.14,-.55,-.5],[3.6,-.13,-.14,-.55,-.5],[4.0]+I,
 [8.0]+I,[8.4,-.12,-.25,-.55,-.4],[9.0,-.12,-.25,-.55,-.4],[9.6]+I,[15.97]+I]
mDA=[[0]+J,[1.3]+J,[1.7,.17,-.19,-.55,-.4],[2.3,.17,-.19,-.55,-.4],[2.7]+J,[7.5]+J,[7.8,.3,-.78,-.4,-.3],[8.1,.3,-.78,-.4,-.3],[8.6,-.05,-.3,-.5,-.3],
 [9.0,-.02,-.4,-.7,-.2],[9.4,-.02,-.45,-.8,-.15],[10.0,-.04,-.5,-.86,-.1],[10.3,.03,-.48,-.84,-.1],[10.6,.03,-.48,-.84,-.1],[11.0]+J,
 [13.5]+J,[13.8,.02,-.48,-.84,-.1],[14.1,.05,-.48,-.84,-.1],[14.4,.3,-.78,-.4,-.3],[14.95,.3,-.78,-.4,-.3],[15.4]+J,[15.97]+J]
evA=[[0,'preto',0],[0,'lant',.6],[0,'lh',1],[0,'sfx','rain',.06],[0,'sfx','wind',.05],[0,'sfx','whoosh'],[0,'voz'],[0,'fn','carry',7],[0,'peca','radio','vis',0],[0,'peca','fl','vis',0]]
evA+=[[LN[i]['s'],'cap',i] for i in range(0,5)]
evA+=[[2.9,'sfx','rustle'],[8.0,'fn','carry',5],[8.0,'peca','fl','vis',1],[8.1,'sfx','tap'],[8.8,'sfx','rustle'],[8.9,'fn','carry',9],[10.0,'fn','carry',1],[10.0,'peca','radio','vis',1],[10.02,'sfx','tap'],
 [10.4,'sfx','clique'],[10.45,'fn','on',1],[10.5,'sfx','chi',.07],[13.8,'sfx','clique'],[13.85,'sfx','chi',.035],[14.95,'fn','carry',3],[14.95,'peca','fl','vis',0],[14.96,'sfx','tap']]
# cap events usam tempo local: converter
evA=[[round(e[0]-ST[0],2) if e[1]=='cap' else e[0]]+e[1:] for e in evA]
# ============ CENA B — corredor (falas 6-7) ============
B=[(0,0,1.6,6.5,0,-.03),(1.2,0,1.6,5.6,.12,-.05),(2.6,.05,1.6,4.2,-.15,-.04),(3.8,0,1.6,3.1,.1,-.05),(4.6,-.1,1.6,2.2,-.5,-.04),(5.4,-.22,1.6,1.6,-1.1,-.04),(6.01,-.3,1.6,1.25,-1.28,-.05)]
mEB=[[0]+I,[6.01]+I];mDB=[[0]+J,[6.01]+J]
evB=[[0,'lh',1],[0,'preto',0],[0,'lant',.6],[0,'sfx','rain',.06],[0,'sfx','wind',.05],[0,'sfx','chi',.02],[0,'fn','carry',3],[0,'peca','dr3','ry',1.15]]
evB+=[[round(LN[i]['s']-ST[1],2),'cap',i] for i in (5,6)]+[[4.9,'sfx','yip']]
# ============ CENA C — sala dos cães: ração, água, mesa e bilhete (falas 8-15) ============
G=lambda g:round(g-ST[2],2)
tX,tZ=1.6,1.82
C=[(0,.3,1.6,2.1,.1,-.08),(.8,.25,1.6,1.8,.4,-.1),(1.6,.15,1.55,1.3,.3,-.22),(2.3,.1,1.45,.8,.1,-.38),(3.2,.1,1.1,.65,0,-.55),(3.8,.1,.95,.6,0,-.62),
 (4.9,.1,.95,.6,.31,-.62),(5.9,.1,.95,.6,-.11,-.62),(7.4,.1,.95,.6,-.15,-.5),(8.8,.1,.95,.6,.05,-.5),(10.0,.1,.95,.6,.12,-.5),
 (10.7,.1,1.0,.6,-.25,-.4),(11.7,.1,1.2,.6,-1.25,-.2),(12.7,.12,1.35,.8,-2.0,-.25),(13.6,.4,1.35,1.0,-2.1,-.35),
 (14.6,.75,1.3,1.35,-2.1,-.55),(15.6,.9,1.25,1.5,yaw(.9,1.5,tX,tZ),-.78),(17.4,.9,1.25,1.5,yaw(.9,1.5,tX,tZ),-.78),
 (18.6,.9,1.3,1.5,-2.0,-.6),(19.6,.85,1.4,1.4,-1.4,-.3),(20.6,.7,1.4,1.2,.1,-.35),(21.6,.5,1.35,.9,.4,-.4),(22.4,.4,1.2,.6,.3,-.55),(23.3,.3,1.15,.5,.1,-.55),(24.3,.3,1.45,.7,.9,-.2)]
mEC=[[0]+I,[4.5]+I,[4.9,-.26,-.2,-.9,.5],[6.0,-.26,-.2,-.9,.5],[6.6]+I,[24.3]+I]
mDC=[[0]+J,[2.6]+J,[3.0,.05,-.4,-.8,-.4],[4.4,.05,-.4,-.8,-.4],[4.8]+J,[5.5]+J,[5.9,.2,-.2,-.9,.5],[6.9,.2,-.2,-.9,.5],[7.3]+J,
 [7.8,.1,-.4,-.8,-.4],[9.6,.1,-.4,-.8,-.4],[10.2]+J,[16.4]+J,[17.4,.2,-.4,-.75,-.9],[17.8,.2,-.4,-.75,-.9],[18.4,.25,-.35,-.6,-.6],[19.2,.4,-.8,-.4,-.4],[19.7]+J,
 [22.2]+J,[22.8,.05,-.4,-.8,-.4],[23.9,.05,-.4,-.8,-.4],[24.3]+J]
evC=[[0,'lh',1],[0,'preto',0],[0,'lant',.5],[0,'sfx','rain',.05],[0,'sfx','chi',.015],[0,'fn','carry',3],[0,'fn','set',3],[0,'sfx','whoosh'],[.3,'fn','set',4],
 [.3,'peca','dm','x',-.45,3.2],[.3,'peca','dm','z',-.1,3.2],[.5,'peca','p1','x',.35,3.0],[.5,'peca','p1','z',-.15,3.0],[.7,'peca','p2','x',0,3.4],[.7,'peca','p2','z',.2,3.4],
 [.6,'sfx','yip'],[1.2,'sfx','pant'],[1.9,'sfx','yip'],[2.6,'sfx','pant'],
 [4.6,'sfx','rustle'],[4.8,'peca','bw','vis',1],[5.0,'sfx','kib'],[5.0,'fn','set',7],
 [5.0,'peca','dm','x',-.55,1.6],[5.0,'peca','dm','z',-.98,1.6],[5.0,'peca','p1','x',.45,1.6],[5.0,'peca','p1','z',-.95,1.6],[5.0,'peca','p2','x',0,1.6],[5.0,'peca','p2','z',-1.05,1.6],
 [5.9,'sfx','pour'],[6.6,'fn','eatf',1],[7.0,'sfx','munch'],[8.3,'sfx','munch'],[9.6,'sfx','munch'],[11.0,'sfx','munch'],[13.0,'sfx','munch'],[20.0,'sfx','munch'],[22.0,'sfx','munch'],
 [17.9,'sfx','paper'],[18.3,'peca','fold','vis',0],[18.3,'fn','carry',19],[19.5,'fn','carry',3],[19.55,'sfx','rustle'],
 [24.0,'sfx','rustle']]
evC+=[[round(LN[i]['s']-ST[2],2),'cap',i] for i in range(7,15)]
# ============ CENA D — recepção: bilhete, rádio e a voz (falas 16-33) ============
g2=lambda g:round(g-ST[3],2)
D4=[(0,0,1.6,-1.2,0,-.05),(1.0,0,1.6,-2.5,.05,-.05),(2.2,0,1.6,-3.9,0,-.1),(3.0,0,1.45,-4.4,0,-.15),(3.6,0,1.25,-4.55,0,-.15),(4.5,0,1.25,-4.55,0,-.3),
 (5.5,0,1.25,-4.55,0,-.12),(7.0,0,1.25,-4.55,.03,-.1),(9.5,0,1.25,-4.55,-.03,-.1),(12.5,0,1.25,-4.55,.03,-.1),(16.0,0,1.25,-4.55,-.03,-.1),(18.4,0,1.25,-4.55,0,-.1),
 (19.4,0,1.25,-4.55,.3,0),(20.6,0,1.25,-4.55,-.3,0),(21.8,0,1.25,-4.55,.25,-.03),(22.9,0,1.25,-4.55,-.25,-.03),(23.8,0,1.25,-4.55,0,-.03),
 (24.5,0,1.25,-4.55,0,-.02),(26.5,0,1.25,-4.8,0,-.04),(29.0,0,1.25,-4.95,0,-.05),(30.4,0,1.25,-4.95,0,-.05),(31.3,0,1.55,-5.0,0,-.12),
 (31.9,-.02,1.5,-5.25,0,-.2),(34.5,-.02,1.5,-5.27,0,-.2),(36.0,-.03,1.45,-5.35,0,-.22),(38.0,0,1.5,-5.1,0,-.18),(40.0,0,1.5,-4.9,0,-.1),
 (42.0,0,1.5,-4.9,0,-.1),(44.0,0,1.5,-4.95,0,-.1),(46.0,0,1.5,-5.0,.04,-.1),(49.2,0,1.5,-5.0,.04,-.1)]
H1=[-.22,-.34,-.6,-.5];H2=[.22,-.34,-.6,-.5]
mED=[[0]+I,[4.4]+I,[5.3]+H1,[18.8]+H1,[19.6]+I,[49.2]+I]
mDD=[[0]+J,[3.8]+J,[4.2,.3,-.78,-.4,-.3],[4.7,.3,-.78,-.4,-.3],[5.3]+H2,[18.8]+H2,[19.6]+J,[35.4]+J,[36.1,.0,-.18,-.42,-.8],[37.6,.0,-.18,-.42,-.8],[38.6]+J,[49.2]+J]
evD=[[0,'lh',1],[0,'preto',0],[0,'lant',.6],[0,'sfx','rain',.05],[0,'sfx','wind',.04],[0,'fn','carry',0],[0,'peca','radio','vis',1],[0,'fn','on',1],[0,'peca','fl','vis',0],[0,'sfx','chi',.06],[0,'sfx','whoosh']]
evD+=[[round(LN[i]['s']-ST[3],2),'cap',i] for i in range(15,33)]
evD+=[[3.0,'sfx','creak'],[4.3,'fn','carry',16],[5.3,'sfx','paper'],[5.3,'fn','carry',32],
 [19.0,'fn','carry',32],[19.7,'fn','carry',0],[19.7,'sfx','rustle'],
 [g2(70.77),'sfx','dial'],[g2(70.8),'sfx','chi',.1,1],[g2(70.8),'sfx','beat'],
 [g2(75.84),'sfx','beat'],[g2(77.8),'sfx','beat'],[g2(78.4),'sfx','beat'],
 [g2(88.3),'lant',.3],[g2(88.45),'lant',.6],[g2(88.65),'lant',.2],[g2(88.85),'lant',.6],[g2(89.1),'lant',.25],[g2(89.4),'lant',.6],
 [g2(88.3),'sfx','beat'],[g2(88.9),'sfx','beat'],[g2(89.5),'sfx','beat'],
 [g2(90.95),'sfx','roff'],[g2(90.95),'sfx','chi',0],[g2(90.95),'fn','on',0],[g2(91.0),'sfx','drone'],
 [g2(91.2),'lant',.15],[g2(91.4),'lant',.6],[g2(91.65),'lant',.1],[g2(91.9),'lant',.5],[g2(92.15),'lant',.05],[g2(92.4),'lant',.4],[g2(92.65),'lant',0],
 [g2(92.78),'preto',1],[g2(93.2),'txt','CONTINUA...',2.2,46],[g2(95.3),'sfx','dronex']]
evD.sort(key=lambda e:e[0])
for e in (evA,evB,evC):e.sort(key=lambda x:x[0])
camA,camB,camC,camD=dense(A,D[0]),dense(B,D[1]),dense(C,D[2]),dense(D4,D[3])
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
def sc(set_,d,bg,hemi,amb,fog,cam,mE,mD,ev):
    return "{set:'%s',d:%s,bg:%s,hemi:%s,amb:%s,fog:%s,k:.3,manga:'jaq',\n  cam:%s,\n  mE:%s,mD:%s,\n  ev:%s}"%(set_,d,bg,hemi,amb,fog,j(cam),j(mE),j(mD),j(ev))
RC=("0x0a0c10",.75,"[0xb8c8ff,1.25]","[6,30]");CR=("0x08090b",.45,"[0x99aabb,.6]","[5,28]");SL=("0x0a0c10",.75,"[0xb8c8ff,1.1]","[5,22]")
EPJS="const EP=[\n"+",\n".join([sc('recep4',D[0],*RC,camA,mEA,mDA,evA),sc('corr4',D[1],*CR,camB,mEB,mDB,evB),sc('sala4',D[2],*SL,camC,mEC,mDC,evC),sc('recep4',D[3],*RC,camD,mED,mDD,evD)])+",\n];"
# ---------- patches no motor ----------
b64=base64.b64encode(open(MP3,'rb').read()).decode()
S,n=re.subn(r'const A=\{"V1":"[A-Za-z0-9+/=]+"\};',lambda m:'const A={"V1":"'+b64+'"};',S);assert n==1
S,n=re.subn(r'const LN=\[.*?\}\];',lambda m:LNJS,S,flags=re.S);assert n==1
S,n=re.subn(r'const EP=\[.*?\n\];',lambda m:EPJS,S,flags=re.S);assert n==1
def rep(a,b,cnt=1):
    global S
    assert S.count(a)==cnt,(a,S.count(a));S=S.replace(a,b)
if NEW.split('\n',1)[0] not in S: rep('// ---- luzes, mãos ----',NEW+'\n// ---- luzes, mãos ----')   # não duplica as cenas se a base já as tem
if FEAT:
  rep("corr3:.45,sala3:.3,sala3b:.3,","corr4:.45,sala4:.3,recep4:.35,corr3:.45,sala3:.3,sala3b:.3,")
  rep("corr3:[950,.32],sala3:[1100,.26],","corr4:[950,.32],sala4:[1100,.26],recep4:[900,.14],corr3:[950,.32],sala3:[1100,.26],")
  # cães: expõe DG, novo estado 7 (comendo)
  rep("const DG=[mom,p1,p2];n.st=0;","const DG=[mom,p1,p2];n.DG=DG;n.st=0;")
  rep("6:{pm:[0,0,0],wag:[.35,.2,.2],tk:.1}};","6:{pm:[0,0,0],wag:[.35,.2,.2],tk:.1},7:{pm:[1,1,1],wag:[.6,.7,.7],tk:0}};")
  rep("({0:.1,1:1,2:1,3:1,4:1,5:.15,6:.6})[n.st]","({0:.1,1:1,2:1,3:1,4:1,5:.15,6:.6,7:1})[n.st]")
  # legenda vermelha nas falas da mãe
  rep("capStart('F',q.w,q.e-q.s)","capStart(q.m?'V':'F',q.w,q.e-q.s)")
  rep("capStart('F',LN[q].w,LN[q].e-LN[q].s)","capStart(LN[q].m?'V':'F',LN[q].w,LN[q].e-LN[q].s)")
  # chiado do rádio (ruído filtrado) + novos sons
  rep("function drone(on){","let CG=null,CF=null;function chv(v,m){if(!CG){const s=AC.createBufferSource();s.buffer=NB;s.loop=true;CF=AC.createBiquadFilter();CF.type='bandpass';CF.frequency.value=1800;CF.Q.value=.7;CG=AC.createGain();CG.gain.value=0;const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=.9;lg.gain.value=500;lf.connect(lg);lg.connect(CF.frequency);lf.start();s.connect(CF);CF.connect(CG);CG.connect(MS);s.start()}CG.gain.setTargetAtTime(v,AC.currentTime,.1);if(m!=null)CF.frequency.setTargetAtTime(m?1100:1800,AC.currentTime,.3)}\nfunction drone(on){")
  rep("if(e[2]==='rain')rainv(e[3]);else if(e[2]==='wind')windv(e[3]);","if(e[2]==='rain')rainv(e[3]);else if(e[2]==='wind')windv(e[3]);else if(e[2]==='chi')chv(e[3],e[4]);",2)
  rep("rainv(0);windv(0);drone(0);$('blk')","rainv(0);windv(0);chv(0);drone(0);$('blk')")
  rep("$('sub').innerHTML='';drone(0);SP.intensity=3;PUN=0;","$('sub').innerHTML='';drone(0);chv(0);SP.intensity=3;PUN=0;")
  rep("whoosh:()=>nzb(.6,.14,900,'bandpass'),","whoosh:()=>nzb(.6,.14,900,'bandpass'),tap:()=>{tone(190,95,.12,.3);nzb(.06,.15,900,'lowpass')},munch:()=>{[0,150,330,520].forEach(t=>setTimeout(()=>nzb(.07,.13,2400,'bandpass'),t))},kib:()=>{[0,70,140,230,330,450].forEach(t=>setTimeout(()=>nzb(.05,.1,3200,'highpass'),t))},pour:()=>{nzb(1.1,.12,1800,'bandpass');[0,200,420,650].forEach(t=>setTimeout(()=>tone(700+Math.random()*300,500,.08,.05),t))},paper:()=>{nzb(.35,.16,3400,'highpass');setTimeout(()=>nzb(.25,.12,2800,'highpass'),220)},dial:()=>{tone(300,1900,.7,.07,'sawtooth');setTimeout(()=>tone(1900,500,.5,.06,'sawtooth'),600);nzb(1,.12,2200,'bandpass')},roff:()=>{tone(1400,90,.35,.2,'square');nzb(.25,.2,2600,'highpass')},")
  # voz: Davi normal; mãe (falas 26, 28, 32) separada, filtrada como rádio (voz sempre acima dos efeitos)
  OLDV="function vozPlay(off){const s=AC.createBufferSource();s.buffer=BUF.V1;const vg=AC.createGain();vg.gain.value=3.2;s.connect(vg);vg.connect(MS);s.connect(RS);s.start(0,off||0);VS=s}"
  NEWV=("function vozPlay(off){off=off||0;const c=AC.currentTime+.03,s=AC.createBufferSource();s.buffer=BUF.V1;const dg=AC.createGain(),vg=AC.createGain();vg.gain.value=3.2;s.connect(dg);dg.connect(vg);vg.connect(MS);dg.connect(RS);\n"
   " const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=450;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3000;const ws=AC.createWaveShaper(),cu=new Float32Array(256);for(let i=0;i<256;i++)cu[i]=Math.tanh((i/128-1)*2.2);ws.curve=cu;const mg=AC.createGain();s.connect(ws);ws.connect(hp);hp.connect(lp);lp.connect(mg);mg.connect(MS);\n"
   " const Gt=(g,inV,outV)=>{g.gain.setValueAtTime(MOM.some(([a,b])=>off>=a-.03&&off<b+.06)?inV:outV,c);MOM.forEach(([a,b])=>{const t0=a-.03-off,t1=b+.06-off;if(t1>0){if(t0>0)g.gain.setValueAtTime(inV,c+t0);g.gain.setValueAtTime(outV,c+t1)}})};Gt(dg,0,1);Gt(mg,3.0,0);s.start(c,off);VS=s}")
  rep(OLDV,NEWV)
S,n=re.subn(r"if\(t<[\d.]+\)vozPlay\(t\);","if(t<%s)vozPlay(t);"%VD,S);assert n==1
rep("Plantão da Madrugada – Ep. %d"%PREV,"Plantão da Madrugada – Ep. %d"%EPN,2)
rep("plantao-da-madrugada-ep%d."%PREV,"plantao-da-madrugada-ep%d."%EPN,2)
m=int(TOT//60);sec=int(TOT%60)
S,n=re.subn(r"0:00 / \d+:\d\d","0:00 / %d:%02d"%(m,sec),S,count=1);assert n==1
S,n=re.subn(r'(id="sk" type="range" min="0" max=")\d+"',lambda m:m.group(1)+'%d"'%round(TOT*10),S);assert n==1
OUT=os.environ.get('OUT',MOT+'motor-ep%d_base.html'%EPN)      # base SEM render (serve de base ao próximo episódio)
open(OUT,'w',encoding='utf-8').write(S)
import subprocess
FINAL=MOT+'motor-ep%d.html'%EPN
subprocess.run([sys.executable,MOT+'instalar_render.py',OUT,FINAL],check=True)  # + botão 'Render quadro a quadro + áudio'
print('final:',FINAL)
json.dump({'LN':LN,'TOT':TOT,'D':D,'ST':ST},open(MOT+'ep4_data.json','w'),ensure_ascii=False)
print('ok',len(S),TOT,len(LN))
