import re,json,base64
import numpy as np
from scipy.interpolate import PchipInterpolator
Z='/tmp/z/pacote_plantao/'
S=open(Z+'motor/motor-ep1.html',encoding='utf-8').read()
d=json.load(open('/tmp/seg.json'));segs=d['segs'];lines=d['lines'];lt=json.load(open('/tmp/lines_t.json'))
# ---------- LN com tempos por palavra ----------
LN=[]
for (s,e),txt in zip(lt,lines):
    sg=[(a,b) for a,b in segs if a>=s-.01 and b<=e+.01]
    S_=sum(b-a for a,b in sg);words=txt.split(' ');wl=[len(w) for w in words];tot=sum(wl);c=0;W=[]
    def real(u):
        for a,b in sg:
            if u<=b-a+1e-9: return a+u
            u-=b-a
        return sg[-1][1]
    for w,l in zip(words,wl):
        t0=real(S_*c/tot);t1=real(S_*(c+l)/tot);c+=l
        W.append([w.replace('"',''),round(t0-s,2),round(t1-s,2)])
    LN.append({"s":s,"e":e,"w":W})
LNJS='const LN='+json.dumps(LN,ensure_ascii=False,separators=(',',':'))+';'
# ---------- câmera (PCHIP denso) ----------
def dense(wp,d):
    wp=np.array(wp,float);ts=np.arange(0,d+1e-9,.1);out=[]
    f=[PchipInterpolator(wp[:,0],wp[:,k]) for k in range(1,6)]
    for t in ts:
        t=min(t,wp[-1,0]);out.append([round(t,1)]+[round(float(fn(t)),3) for fn in f])
    return out
A=[(0,0,1.6,-3,0,-.042),(1.2,0,1.6,-3,0,-.32),(3.2,0,1.6,-3,.05,-.3),(4.0,0,1.6,-3,.45,-.04),(5.0,.05,1.6,-3.25,-.35,-.03),(5.9,.25,1.6,-3.55,-.15,-.04),(6.6,.5,1.6,-3.85,-.45,-.08),(6.9,.55,1.6,-3.9,-.55,-.25),(7.6,.5,1.6,-3.85,-.6,-.6),(8.6,.3,1.6,-3.95,-.3,-.55),(9.4,0,1.6,-4.1,.15,-.5),(10.4,-.1,1.6,-4.3,.35,-.7),(11.6,-.2,1.6,-4.5,-.2,-.72),(12.8,-.2,1.6,-4.55,-.2,-.35),(14,-.3,1.6,-4.5,1.2,.02),(15,-.3,1.6,-4.5,1.95,.05),(16,-.3,1.6,-4.5,1.6,0),(17.2,-.2,1.6,-4.5,0,-.25),(18.3,-.2,1.6,-4.5,-2.5,-.2),(19.4,-.2,1.6,-4.5,-1.8,.05),(20.5,-.2,1.6,-4.5,-.06,.25),(21.3,-.2,1.6,-4.5,-.06,.25),(22.4,-.7,1.6,-4.55,1.3,0),(23.6,-1.3,1.6,-4.7,1.38,.02),(24.8,-2.1,1.6,-4.9,1.45,-.02),(26.4,-2.2,1.6,-4.95,1.36,-.3),(28,-2.2,1.6,-4.95,1.36,-.05),(29.2,-2.1,1.6,-5,1.0,0),(30.2,-2.1,1.6,-5.2,.17,.05),(31.4,-2,1.6,-5.3,-.5,.05),(32.6,-2,1.6,-5.3,-1.07,.05),(33.6,-1.8,1.6,-5.2,-.5,0),(35,-1.2,1.6,-5,-.3,-.1),(37,-.5,1.6,-4.9,-.15,-.12),(38.4,-.2,1.6,-4.95,0,-.3),(40,0,1.6,-5,0,-.55),(41.2,-.95,1.55,-5,.05,-.8),(43.4,-.95,1.55,-5,.1,-.9),(44.4,-.1,1.55,-5,0,-.8),(46.5,0,1.55,-5,0,-.85),(47.8,.5,1.55,-5,-.15,-.8),(48.0,.95,1.55,-5,-.05,-.8),(49,.95,1.55,-5.05,-.05,-.82),(50,.95,1.55,-4.95,-.05,-.85),(52.5,.95,1.55,-4.95,-.05,-.9),(53.5,.9,1.55,-4.95,0,-.45),(54.5,.8,1.6,-4.95,0,-.2),(56,.8,1.6,-4.95,0,-.15),(57.2,.8,1.6,-4.95,.3,-.1),(58.4,.5,1.6,-4.9,.6,-.05),(59.5,0,1.6,-4.9,.9,0),(60.5,0,1.6,-4.9,-.2,0),(61.7,-.2,1.6,-4.9,-.5,0),(62.2,0,1.6,-5,0,-.5),(63.2,.2,1.5,-5.05,.2,-.6),(65.5,.2,1.5,-5.05,.05,-.62),(66.6,.1,1.6,-5,-.05,.2),(68,.1,1.6,-5,-.04,.28),(68.6,.5,1.6,-5,-.35,-.35),(69.5,.6,1.6,-5,-.62,-.43),(70.4,.3,1.6,-5,-.2,-.2),(72,.3,1.6,-5,0,-.1),(73.4,.3,1.6,-5,.3,-.05),(74.2,0,1.6,-4.8,1.4,-.03),(75.0,-.2,1.6,-4.6,2.4,-.03)]
B=[(0,0,1.6,10.6,0,-.03),(1.5,0,1.6,9.7,.05,-.04),(3.5,0,1.6,8.6,0,-.03),(4.0,0,1.6,8.4,.3,-.02),(5.3,0,1.6,7.9,.4,0),(6.2,0,1.6,7.5,-.3,0),(7.0,0,1.6,7.2,-.2,0),(8.2,.1,1.6,6.6,-.5,-.02),(9.3,.1,1.6,6.0,.45,0),(10.0,0,1.6,5.8,0,0),(12.0,0,1.6,5.2,0,.02),(12.3,0,1.6,5.15,0,-.1),(14.0,0,1.6,5.05,0,-.12),(15.0,0,1.6,5.0,0,-.05),(15.5,0,1.6,5.0,0,0),(16.5,0,1.6,4.2,0,0),(17.5,0,1.6,3.4,0,0),(20,0,1.6,3.4,0,0)]
camA=dense(A,75);camB=dense(B,20)
mE=[[0,-.2,-.32,-.55,-.35],[.4,-.2,-.32,-.55,-.35],[1.2,-.17,-.27,-.6,-.2],[3.2,-.17,-.27,-.6,-.2],[4.2,-.2,-.32,-.55,-.35],[69.8,-.2,-.32,-.55,-.35],[70.6,-.17,-.27,-.6,-.2],[73.0,-.17,-.27,-.6,-.2],[73.9,-.2,-.32,-.55,-.35],[75,-.2,-.32,-.55,-.35]]
mD=[[0,.2,-.32,-.55,-.35],[40.8,.2,-.32,-.55,-.35],[41.3,.06,-.14,-.85,-.75],[42.0,.06,-.14,-.55,-.75],[43.8,.06,-.14,-.55,-.75],[44.5,.06,-.14,-.85,-.75],[45.2,.06,-.14,-.55,-.75],[47.4,.06,-.14,-.55,-.75],[48.1,.06,-.14,-.85,-.75],[48.4,.06,-.14,-.8,-.75],[48.75,.06,-.14,-.83,-.75],[49.3,.06,-.14,-.85,-.75],[50.15,.06,-.14,-.55,-.75],[51.5,.1,-.14,-.9,-.8],[53.0,.1,-.14,-.9,-.8],[53.6,.12,-.3,-.62,-.3],[54.4,.2,-.32,-.55,-.35],[75,.2,-.32,-.55,-.35]]
def cap(i): return [LN[i]['s'] if LN[i]['s']<75 else LN[i]['s']-75,'cap',i]
evA=[[0,'preto',0],[0,'lant',0],[0,'sfx','rain',.1],[0,'voz']]+[cap(i) for i in range(22)]
evA+=[[0,'lh',0],[53.2,'lh',1],[6.85,'sfx','hit'],
 [41.35,'sfx','creak'],[41.35,'peca','d1','z',-5.35,.7],[44.0,'peca','d1','z',-5.69,.6],
 [44.5,'sfx','creak'],[44.5,'peca','d2','z',-5.35,.7],[47.5,'peca','d2','z',-5.69,.6],
 [48.1,'peca','d3','z',-5.63,.25],[48.4,'peca','d3','z',-5.69,.2],[48.75,'peca','d3','z',-5.6,.25],[49.0,'peca','d3','z',-5.69,.2],[49.3,'sfx','creak'],[49.35,'peca','d3','z',-5.32,.8],
 [53.0,'peca','lt','vis',0],
 [54.6,'sfx','clique'],[55.4,'sfx','clique'],[55.4,'lant',.25],[55.55,'lant',0],[56.2,'sfx','clique'],[56.2,'lant',.3],[56.35,'lant',0],[56.5,'lant',.5],[56.62,'lant',.15],[56.75,'lant',.6]]
evA.sort(key=lambda e:e[0])
evB=[[0,'lh',1],[0,'preto',0],[0,'lant',.6],[0,'sfx','rain',.05],[0,'sfx','drone']]+[cap(i) for i in range(22,28)]
evB+=[[16.4,'lant',.2],[16.55,'lant',.6],[16.9,'lant',.1],[17.0,'lant',.6],[17.5,'lant',.1],[17.6,'lant',.4],[17.95,'lant',0],[18.0,'preto',1],[18.3,'sfx','dronex'],[18.6,'txt','CONTINUA...',2.2,46]]
evB.sort(key=lambda e:e[0])
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
EPJS=("const EP=[\n{set:'recep2',d:75,bg:0x0a0c10,hemi:.75,amb:[0xb8c8ff,1.25],fog:[6,30],k:.3,manga:'jaq',\n  cam:"+j(camA)+",\n  mE:"+j(mE)+",mD:"+j(mD)+",\n  ev:"+j(evA)+"},\n"
 "{set:'corr2',d:20,bg:0x08090b,hemi:.45,amb:[0x99aabb,.6],fog:[5,28],k:.3,manga:'jaq',\n  cam:"+j(camB)+",\n  ev:"+j(evB)+"},\n];")
# ---------- código novo de cenários ----------
NEW=open('/tmp/b/cenas_ep2.js',encoding='utf-8').read()
# ---------- patches ----------
b64=base64.b64encode(open('/mnt/user-data/uploads/falaep23d.mp3','rb').read()).decode()
S,n=re.subn(r'const A=\{"V1":"[A-Za-z0-9+/=]+"\};','const A={"V1":"'+b64+'"};',S);assert n==1
S,n=re.subn(r'const LN=\[.*?\}\];',lambda m:LNJS,S,flags=re.S);assert n==1
S,n=re.subn(r'const EP=\[.*?\n\];',lambda m:EPJS,S,flags=re.S);assert n==1
def rep(a,b,cnt=1):
    global S
    assert S.count(a)==cnt,(a,S.count(a));S=S.replace(a,b)
rep('// ---- luzes, mãos ----',NEW+'\n// ---- luzes, mãos ----')
rep("[-1,1].forEach(s=>pn(g,11.6","[-1,1].forEach(s=>pn(g,11.6",1) if False else None
rep("[8,3,-2].forEach(z=>{bx(g,.06,2.1,.95,0x6a5a48,-1.46,1.05,z,1.03);bx(g,.06,2.1,.95,0x6a5a48,1.46,1.05,z+2.5,1.03)});","n.sl=[];[8,3,-2].forEach(z=>{n.sl.push([bx(g,.06,2.1,.95,0x6a5a48,-1.46,1.05,z,1.03),-1,z]);n.sl.push([bx(g,.06,2.1,.95,0x6a5a48,1.46,1.05,z+2.5,1.03),1,z+2.5])});")
rep("if(s<0){mk(new THREE.CylinderGeometry(.03,.034,.17,8),0x1b1b22,0,0,-.04,g,1.1).rotation.x=Math.PI/2;mk(new THREE.CylinderGeometry(.045,.03,.05,8),BMt(0xfff0b0),0,0,-.14,g).rotation.x=Math.PI/2}","if(s<0){PHN=mk(new THREE.BoxGeometry(.07,.012,.14),0x15161a,0,.01,-.1,g,1.1);LNP=new THREE.Group();LNP.visible=false;g.add(LNP);mk(new THREE.CylinderGeometry(.04,.046,.26,10),0x2b2d33,0,0,-.06,LNP,1.1).rotation.x=Math.PI/2;mk(new THREE.CylinderGeometry(.062,.045,.07,10),0x7a7d82,0,0,-.21,LNP,1.1).rotation.x=Math.PI/2;(GLW=mk(new THREE.CylinderGeometry(.055,.05,.02,10),BMt(0xfff0b0),0,0,-.25,g)).rotation.x=Math.PI/2;GLW.visible=false}")
rep("function hand(s){","let GLW=null,LNP=null,PHN=null;function hand(s){")
rep("else if(k==='lant')SP.intensity=3*e[2];","else if(k==='lant'){SP.intensity=3*e[2];if(GLW)GLW.visible=e[2]>.05}else if(k==='lh'){LNP.visible=!!e[2];PHN.visible=!e[2]}",2)
rep("c.font='bold 36px monospace';c.fillText('02:59',6,38)","c.font='bold 26px monospace';c.textAlign='center';c.fillText('TÉRREO',64,34)")
rep("{corr:.45,recep:.35,","{corr2:.45,recep2:.35,corr:.45,recep:.35,")
rep("corr:[950,.12],recep:[900,.12],","corr:[950,.12],recep:[900,.12],corr2:[950,.12],recep2:[900,.12],")
rep("if(t<58.04)vozPlay(t);","if(t<91.17)vozPlay(t);")
S=S.replace('Plantão da Madrugada – Ep. 1','Plantão da Madrugada – Ep. 2').replace('plantao-da-madrugada-ep1.','plantao-da-madrugada-ep2.').replace('O Plantão da Madrugada – Ep. 1','O Plantão da Madrugada – Ep. 2').replace('0:00 / 1:03','0:00 / 1:35').replace('max="630"','max="950"')
open('/tmp/b/motor-ep2.html','w',encoding='utf-8').write(S)
print('ok',len(S),sum(len(c) for c in [LNJS]),LN[0]['w'][:3],LN[27]['w'])
