// Aparição — O Plantão da Madrugada. Metros, pés na origem, olhando para +Z.
// n.cabeca (girar), n.rosto({boca:0..1, sorriso:0..1, deforme:0..1})
export function criarAparicao(THREE) {
let a=11;const R=()=>(a=(a*16807)%2147483647)/2147483647,E=(x,y)=>x+R()*(y-x),V=(x,y,z)=>new THREE.Vector3(x,y,z),g=new THREE.Group(),PI=Math.PI;
const gs=(d,s)=>Math.exp(-(d*d)/(s*s));
function tela(w,h,base,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,w,h);fn&&fn(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
function sujo(x,w,h,cor,n,r0,r1,al){for(let i=0;i<n;i++){const X=R()*w,Y=R()*h,r=E(r0,r1),gr=x.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,`rgba(${cor},${E(al/3,al)})`);gr.addColorStop(1,`rgba(${cor},0)`);x.fillStyle=gr;x.fillRect(X-r,Y-r,2*r,2*r)}}
function grao(x,w,h,n,al){for(let i=0;i<n;i++){x.fillStyle=`rgba(${R()<.5?'255,255,255':'0,0,0'},${R()*al})`;x.fillRect(R()*w,R()*h,1,E(1,3))}}
// pano: dobras verticais, trama, sujeira, barra rasgada e furos (alfa)
function pano(rasgo,furos,renda){return tela(1024,1024,'#aca89d',(x,w,h)=>{
 for(let i=0;i<150;i++){const X=R()*w;x.strokeStyle=R()<.6?`rgba(48,44,36,${E(.05,.18)})`:`rgba(225,218,200,${E(.06,.18)})`;x.lineWidth=E(2,10);x.beginPath();x.moveTo(X,E(0,h*.5));x.bezierCurveTo(X+E(-20,20),h*.6,X+E(-20,20),h*.8,X+E(-30,30),h);x.stroke()}
 sujo(x,w,h,'82,72,54',100,20,130,.26);sujo(x,w,h,'30,26,20',70,10,60,.35);
 const gr=x.createLinearGradient(0,h*.55,0,h);gr.addColorStop(0,'rgba(48,42,32,0)');gr.addColorStop(1,'rgba(48,42,32,.5)');x.fillStyle=gr;x.fillRect(0,0,w,h);
 for(let i=0;i<w;i+=4){x.fillStyle='rgba(0,0,0,.07)';x.fillRect(i,0,1,h)}for(let i=0;i<h;i+=4){x.fillStyle='rgba(255,255,255,.05)';x.fillRect(0,i,w,1)}grao(x,w,h,40000,.12);
 if(renda){const X=w/2;for(let i=0;i<900;i++){const px=X+E(-75,75)*(1-R()*.4),py=E(h*.12,h*.98);x.strokeStyle=R()<.5?'rgba(50,40,28,.85)':'rgba(228,220,200,.85)';x.lineWidth=2;x.beginPath();x.arc(px,py,E(3,9),0,E(3,6.3));x.stroke()}for(let py=h*.2;py<h;py+=70){x.fillStyle='#5c5140';x.beginPath();x.arc(X,py,7,0,7);x.fill()}}
 x.globalCompositeOperation='destination-out';x.fillStyle='#000';
 if(rasgo){let X=0;x.beginPath();x.moveTo(0,h);while(X<w){const l=E(18,60),alt=E(.15,1)*rasgo*h;x.lineTo(X,h-alt*E(.3,.6));x.lineTo(X+l*.5,h-alt);x.lineTo(X+l*.7,h-E(0,.15)*rasgo*h);X+=l}x.lineTo(w,h);x.fill();for(let i=0;i<260;i++)x.fillRect(R()*w,h-R()*rasgo*h*1.3,E(1,3),E(8,50))}
 for(let i=0;i<furos;i++){const X=R()*w,Y=E(h*.55,h*.9),r=E(6,22);x.beginPath();for(let k=0;k<11;k++){const an=k/11*6.283,q=r*E(.3,1.2);x.lineTo(X+Math.cos(an)*q*.6,Y+Math.sin(an)*q*1.8)}x.fill()}})}
const mPano=(t)=>new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.004,roughness:.95,side:THREE.DoubleSide,alphaTest:.5});
const tPele=tela(512,512,'#b3aca2',(x,w,h)=>{sujo(x,w,h,'80,85,90',90,10,60,.3);sujo(x,w,h,'95,60,55',50,8,40,.2);sujo(x,w,h,'225,220,205',50,10,50,.25);for(let i=0;i<70;i++){let X=R()*w,Y=R()*h;x.strokeStyle='rgba(55,65,80,.28)';x.lineWidth=E(.5,1.4);x.beginPath();x.moveTo(X,Y);for(let k=0;k<6;k++){X+=E(-12,12);Y+=E(2,16);x.lineTo(X,Y)}x.stroke()}grao(x,w,h,26000,.14)});
const mPele=new THREE.MeshStandardMaterial({map:tPele,bumpMap:tPele,bumpScale:.002,roughness:.65});
// superfície paramétrica
function sup(nu,nv,f,m,pai){const p=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,q=f(u,v);p.push(q[0],q[1],q[2]);uv.push(u,1-v)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i,l=k+nu+1;ix.push(k,l,k+1,k+1,l,l+1)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();const o=new THREE.Mesh(G,m);(pai||g).add(o);return o}
function tubo(pts,raio,m,ac=1,pai){const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));return sup(18,32,(u,v)=>{const P=c.getPointAt(v),T=c.getTangentAt(v),A=V(0,0,1).cross(T);if(A.lengthSq()<.01)A.set(1,0,0);A.normalize();const B=T.clone().cross(A),an=u*2*PI;let r=raio(v);const e=Math.min(v,1-v);if(e<.06)r*=Math.sqrt(Math.max(.08,1-((.06-e)/.06)**2));P.addScaledVector(A,Math.cos(an)*r).addScaledVector(B,Math.sin(an)*r*ac);return[P.x,P.y,P.z]},m,pai)}
const interp=(tab,y)=>{let i=0;while(i<tab.length-2&&y<tab[i+1][0])i++;const A=tab[i],B=tab[i+1],t=Math.min(1,Math.max(0,(y-A[0])/(B[0]-A[0])));return A.map((v,k)=>v+(B[k]-v)*t)};
// tronco com decote em V  [y, rx, rz]
const tronco=[[1.44,.115,.062],[1.40,.168,.075],[1.33,.145,.098],[1.26,.128,.104],[1.17,.108,.08],[1.07,.104,.078]];
const corpo=(an,y,f=1)=>{const[,rx,rz]=interp(tronco,y),s=Math.sin(an),c=Math.cos(an),busto=c>0?.018*gs(y-1.28,.045)*(gs(s-.45,.3)+gs(s+.45,.3)):0;return[s*rx*f,y,c*(rz*f+busto)]};
const decote=an=>{const d=Math.atan2(Math.sin(an),Math.cos(an));return 1.43-.14*Math.max(0,1-Math.abs(d)/.55)};
sup(96,40,(u,v)=>{const an=(u-.5)*2*PI,top=decote(an);return corpo(an,top+(1.07-top)*v)},mPano(pano(0,0,true)));
sup(64,30,(u,v)=>corpo((u-.5)*2*PI,1.44-.22*v,.955),mPele); // pele do colo
sup(96,3,(u,v)=>corpo((u-.5)*2*PI,1.085-.028*v,1.07),mPano(pano(0,0,false)));
// saia franzida, barra irregular
const mSaia=mPano(pano(.26,16,false));
sup(220,60,(u,v)=>{const an=u*2*PI,y=1.07-v*(.78+.07*Math.sin(an*3+1)+.04*Math.sin(an*7)),r=.108+.17*Math.pow(v,.75),pl=1+(.035+.11*v)*(Math.sin(an*26+Math.sin(an*5)*2)*.6+Math.sin(an*11+v*3)*.4)*Math.min(1,v*6);return[Math.sin(an)*r*pl,y,Math.cos(an)*r*.78*pl]},mSaia);
sup(120,30,(u,v)=>{const an=u*2*PI,r=.1+.14*v;return[Math.sin(an)*r,1.05-v*.6,Math.cos(an)*r*.75]},mPano(pano(.35,8,false)));
// braços, mangas boca-de-sino rasgadas e mãos
const mManga=mPano(pano(.38,3,false));
for(const s of[-1,1]){const om=V(s*.15,1.39,0),co=V(s*.255,1.15,-.005),pu=V(s*.345,.93,.02);
 tubo([om.toArray(),co.toArray(),pu.toArray()],v=>.034-.016*v,mPele);
 const c=new THREE.CatmullRomCurve3([V(s*.125,1.405,0),V(s*.185,1.33,0),co,pu]);
 sup(60,50,(u,v)=>{const an=u*2*PI,P=c.getPointAt(Math.min(1,v)),T=c.getTangentAt(v),A=V(0,0,1).cross(T).normalize(),B=T.clone().cross(A),f=Math.max(0,(v-.5)/.5);const r=(.041-.011*Math.min(1,v*1.8))*Math.min(1,.35+v*9)+.05*f*f+.004*Math.sin(an*9+v*20);P.addScaledVector(A,Math.cos(an)*r).addScaledVector(B,Math.sin(an)*r*(1-.35*f));P.y-=f*f*(.07+.22*Math.max(0,s*Math.cos(an)*Math.sign(A.x*s||1)*.5+.5));return[P.x,P.y,P.z]},mManga);
 const d=pu.clone().sub(co).normalize(),m0=pu.clone().addScaledVector(d,.075);
 tubo([pu.toArray(),pu.clone().addScaledVector(d,.04).toArray(),m0.toArray()],v=>.018+.01*Math.sin(v*2.6),mPele,.5);
 [-.024,-.008,.008,.023].forEach((z,i)=>{const b=m0.clone();b.z+=z;b.addScaledVector(d,-.012);const L=[.068,.082,.078,.06][3-i];const m=b.clone().addScaledVector(d,L*.55);m.z+=z*.4;const f=m.clone().addScaledVector(d,L*.45);f.x-=s*.016;f.z+=z*.2;tubo([b.toArray(),m.toArray(),f.toArray()],v=>.0075-.0035*v+.0012*gs(v-.5,.08),mPele)});
 const p0=pu.clone().addScaledVector(d,.02);p0.z+=.022;tubo([p0.toArray(),[p0.x+d.x*.035,p0.y+d.y*.035,p0.z+.025],[p0.x+d.x*.075-s*.008,p0.y+d.y*.075,p0.z+.03]],v=>.01-.005*v,mPele);
 // pernas e pés
 tubo([[s*.07,.75,0],[s*.07,.45,.012],[s*.072,.09,-.012],[s*.074,.025,-.004]],v=>.052-.026*v+.014*gs(v-.62,.12),mPele);
 tubo([[s*.073,.04,-.04],[s*.076,.038,.02],[s*.082,.024,.09]],v=>.032+.008*Math.sin(v*PI),mPele,.7);
 [0,1,2,3,4].forEach(i=>{const x=s*(.062+i*.0145),r=i?.0085-i*.0006:.0125,fim=.145-i*.011;tubo([[x,.02,.07],[x+s*.004*i*.4,.017,(fim+.08)/2],[x+s*.003*i,.01,fim]],()=>r,mPele)})}
// pescoço
tubo([[0,1.39,-.01],[0,1.47,-.005],[0,1.545,.004]],v=>.043-.008*Math.sin(v*PI),mPele);
// ---- cabeça: grade com órbitas, nariz, maçãs, boca ----
const cab=new THREE.Group();cab.position.set(0,1.482,0);g.add(cab);
const NU=160,NV=190,BY=-.043;const base=[],cores=[];
const linhas=[];for(let j=0;j<=NV;j++)linhas.push(.115-.23*j/NV);linhas.push(BY+.0004,BY-.0004);linhas.sort((p,q)=>q-p);
function face(an,y){const t=y/.115,s=Math.sin(an),c=Math.cos(an),k=Math.sqrt(Math.max(0,1-t*t));const queixo=y<0?1-.32*Math.pow(-t,1.8):1;
 let x=s*k*.079*queixo,z=c*k*(c>0?.087:.094)*(y<-.05&&c>0?1+.4*(-y-.05):1);
 if(c>.2){const ax=Math.abs(x);
  z-=.02*gs(ax-.029,.015)*gs(y-.006,.012);                 // órbitas
  z+=.007*gs(y-.024,.007)*gs(ax-.027,.027);                // sobrancelha
  z+=.0135*gs(x,.0062+.003*gs(y+.022,.008))*(y>-.024?Math.max(0,1-(y+.024)/.045):gs(y+.024,.006)); // nariz
  z+=.006*gs(ax-.043,.016)*gs(y+.014,.014);                // maçãs
  z-=.009*gs(ax-.037,.016)*gs(y+.045,.022);                // bochecha funda
  z+=.0055*gs(x,.02)*(gs(y-BY-.0055,.0038)+gs(y-BY+.006,.0042)); // lábios
  z+=.006*gs(x,.016)*gs(y+.09,.012);}
 return[x,y+.115,z]}
function cor(x,y,z){let c=[1,1,1];const mix=(k,t)=>{k=Math.min(1,k);c=c.map((v,i)=>v*(1-k)+t[i]*k)};if(z>0){const ax=Math.abs(x);
 mix(.9*gs(ax-.029,.017)*gs(y-.004,.015),[.16,.13,.15]);mix(.35*gs(ax-.035,.02)*gs(y+.045,.025),[.4,.38,.4]);
 mix(.8*gs(ax-.028,.017)*gs(y-.026-.002*(ax<.03),.0028),[.12,.1,.09]);
 mix(gs(x,.019)*gs(y-BY-.0045,.0042),[.42,.24,.25]);mix(gs(x,.017)*gs(y-BY+.0052,.0045),[.46,.28,.28]);
 mix(.45*gs(ax-.006,.0028)*gs(y+.028,.0025),[.2,.15,.15]);
 if(Math.abs(y-BY)<.0011&&ax<.0235)c=[.035,.012,.012]}return c}
const pos=[],uv=[],col=[],ix=[];
linhas.forEach((y,j)=>{for(let i=0;i<=NU;i++){const u=i/NU,w=u*2-1,an=PI*Math.sign(w)*Math.pow(Math.abs(w),1.35),p=face(an,y);pos.push(...p);base.push(p[0],y,p[2]);uv.push(u,y*4+.5);col.push(...cor(p[0],y,p[2]).map(v=>Math.pow(v,2.2)))}});
for(let j=0;j<linhas.length-1;j++)for(let i=0;i<NU;i++){const k=j*(NU+1)+i,l=k+NU+1;ix.push(k,l,k+1,k+1,l,l+1)}
const GC=new THREE.BufferGeometry();GC.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));GC.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));GC.setAttribute('color',new THREE.Float32BufferAttribute(col,3));GC.setIndex(ix);GC.computeVertexNormals();
const mRosto=mPele.clone();mRosto.vertexColors=true;cab.add(new THREE.Mesh(GC,mRosto));
const olhos=[-1,1].map(s=>{const o=new THREE.Group();o.position.set(s*.028,.12,.0555);cab.add(o);o.add(new THREE.Mesh(new THREE.SphereGeometry(.0105,32,20),new THREE.MeshStandardMaterial({color:0xcfd0c8,emissive:0x23241f,roughness:.2})));const ir=new THREE.Mesh(new THREE.CircleGeometry(.0042,24),new THREE.MeshStandardMaterial({color:0x8d9291,roughness:.2}));ir.position.z=.0108;o.add(ir);const pp=new THREE.Mesh(new THREE.CircleGeometry(.0011,12),new THREE.MeshBasicMaterial({color:0x111111}));pp.position.z=.011;o.add(pp);
 for(const[yy,r]of[[.0006,.0114],[-.0006,.0112]]){const p=new THREE.Mesh(new THREE.SphereGeometry(r,32,10,0,2*PI,0,yy>0?1.28:1.0),mPele);if(yy<0)p.rotation.x=PI;o.add(p)}return o});
const dentes=new THREE.Group();cab.add(dentes);const mD=new THREE.MeshStandardMaterial({color:0x8d7f5c,roughness:.4});
const baixo=new THREE.Group(),cima=new THREE.Group();dentes.add(cima,baixo);
for(let i=-4;i<=4;i++)for(const[gr,yy]of[[cima,BY+.115+.001],[baixo,BY+.115-.004]]){const d=new THREE.Mesh(new THREE.BoxGeometry(.0036,E(.004,.0085),.003),mD);d.position.set(i*.0033,yy,.0685-i*i*.0005);gr.add(d)}
function rosto({boca=0,sorriso=0,deforme=0}={}){const P=GC.attributes.position;for(let i=0;i<P.count;i++){let x=base[i*3],y=base[i*3+1],z=base[i*3+2],X=x,Y=y+.115,Z=z;if(z>0){const ax=Math.abs(x),canto=gs(ax-.024,.013)*gs(y-BY,.016);
  Y+=sorriso*.01*canto;X+=Math.sign(x)*sorriso*.005*canto;
  if(y<BY){const q=boca*gs(x,.027);Y-=q*.032*Math.min(1,1-(BY-y-.04)*8);Z-=q*.016*gs(y-BY,.004)}else Z-=boca*.016*gs(x,.02)*gs(y-BY,.001);
  X*=1-boca*.12*gs(y+.06,.03);
  Y-=deforme*(.016*gs(x-.03,.018)*gs(y-.002,.03)+.012*gs(x-.02,.015)*gs(y-BY,.02));X+=deforme*.012*gs(y-BY,.022);Z-=deforme*.012*gs(x+.036,.016)*gs(y+.025,.02)}
  P.setXYZ(i,X,Y,Z)}P.needsUpdate=true;GC.computeVertexNormals();
 baixo.position.y=-boca*.029;dentes.visible=boca>.08||sorriso>.4;olhos[1].position.y=.12-deforme*.015;olhos[1].scale.setScalar(1+deforme*.22)}
rosto();
// ---- cabelo molhado em mechas ----
const mCab=new THREE.MeshStandardMaterial({color:0x17140f,roughness:.35,metalness:.15,side:THREE.DoubleSide});
const hp=[],hi=[];function mecha(pts,larg,lado){const c=new THREE.CatmullRomCurve3(pts),n=22,k0=hp.length/3,f=E(0,6);for(let j=0;j<=n;j++){const t=j/n,p=c.getPoint(t),w=larg*(1-t*.85);p.x+=Math.sin(t*17+f)*.0035*t;p.z+=Math.cos(t*13+f)*.0025*t;hp.push(p.x-lado.x*w,p.y,p.z-lado.z*w,p.x+lado.x*w,p.y,p.z+lado.z*w)}for(let j=0;j<n;j++){const k=k0+j*2;hi.push(k,k+1,k+2,k+1,k+3,k+2)}}
for(let i=0;i<620;i++){const an=E(.5,2*PI-.5),s=Math.sin(an),c=Math.cos(an),frente=c>.25,r=V(s*.012*R(),.234,E(-.055,.05));
 const a1=V(s*.07+(frente?Math.sign(s)*.006:0),.2+E(-.012,.01),c*(frente?.082:.075)),a2=V((frente?Math.sign(s)*E(.07,.09):s*E(.088,.1)),.11,c*(frente?.065:.1)),a3=V((frente?Math.sign(s)*E(.07,.105):s*E(.09,.12)),E(-.01,.03),frente?E(.055,.085):c*.1-.012),fim=V((frente?Math.sign(s):s)*E(.07,.15),E(-.26,-.05)-(c<0?.08:0),frente?E(.09,.125):c<-.3?E(-.13,-.09):c*.07);
 mecha([r,a1,a2,a3,fim],E(.0012,.0042),V(c,0,-s))}
for(const[x0,x1,y1]of[[-.02,-.068,.02],[-.03,-.058,-.09],[.025,.07,.05],[.034,.062,-.07],[.012,.05,.115]])for(let k=0;k<5;k++){const j=E(-.004,.004);mecha([V(x0*.4,.236,.03),V(x0+j,.208,.088),V((x0+x1)/2+j,.15,.095),V(x1+j,.08,.09),V(x1*1.1+j,y1,.085)],E(.0005,.0013),V(1,0,0))}
const GH=new THREE.BufferGeometry();GH.setAttribute('position',new THREE.Float32BufferAttribute(hp,3));GH.setIndex(hi);GH.computeVertexNormals();cab.add(new THREE.Mesh(GH,mCab));
sup(160,40,(u,v)=>{const an=u*2*PI,c=Math.cos(an),f=Math.min(1,Math.max(0,(c-.2)/.7)),fr=f*f*(3-2*f),lim=1.9-1.08*fr+.09*Math.abs(Math.sin(an))*fr,th=v*lim,sn=Math.sin(th);return[Math.sin(an)*sn*.0875,.116+Math.cos(th)*.123,c*sn*(c>0?.0955:.101)-.002]},mCab,cab);
g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});
return{g,n:{cabeca:cab,rosto}}}
