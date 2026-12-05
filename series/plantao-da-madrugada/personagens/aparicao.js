// Aparição — O Plantão da Madrugada. Metros, pés na origem, olhando para +Z.
// n.cabeca (girar), n.rosto({boca:0..1, sorriso:0..1})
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
const mUnha=new THREE.MeshStandardMaterial({color:0x8a817a,roughness:.35});
// superfície paramétrica
function sup(nu,nv,f,m,pai){const p=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,q=f(u,v);p.push(q[0],q[1],q[2]);uv.push(u,1-v)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i,l=k+nu+1;ix.push(k,l,k+1,k+1,l,l+1)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();const o=new THREE.Mesh(G,m);(pai||g).add(o);return o}
function tubo(pts,raio,m,ac=1,pai){const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));return sup(18,32,(u,v)=>{const P=c.getPointAt(v),T=c.getTangentAt(v),A=V(0,0,1).cross(T);if(A.lengthSq()<.01)A.set(1,0,0);A.normalize();const B=T.clone().cross(A),an=u*2*PI;let r=raio(v);const e=Math.min(v,1-v);if(e<.06)r*=Math.sqrt(Math.max(.08,1-((.06-e)/.06)**2));P.addScaledVector(A,Math.cos(an)*r).addScaledVector(B,Math.sin(an)*r*ac);return[P.x,P.y,P.z]},m,pai)}
const interp=(tab,y)=>{let i=0;while(i<tab.length-2&&y<tab[i+1][0])i++;const A=tab[i],B=tab[i+1],t=Math.min(1,Math.max(0,(y-A[0])/(B[0]-A[0])));return A.map((v,k)=>v+(B[k]-v)*t)};
// tronco com decote em V  [y, rx, rz]
const tronco=[[1.44,.115,.062],[1.40,.168,.075],[1.33,.145,.098],[1.26,.128,.104],[1.17,.108,.08],[1.07,.104,.078]];
const corpo=(an,y,f=1)=>{const[,rx,rz]=interp(tronco,y),s=Math.sin(an),c=Math.cos(an),busto=c>0?.018*gs(y-1.28,.045)*(gs(s-.45,.3)+gs(s+.45,.3)):0;return[s*rx*f,y,c*(rz*f+busto)]};
const decote=an=>{const d=Math.atan2(Math.sin(an),Math.cos(an));return 1.43-.14*Math.max(0,1-Math.abs(d)/.55)};
sup(96,40,(u,v)=>{const an=(u-.5)*2*PI,top=decote(an);return corpo(an,top+(1.07-top)*v)},mPano(pano(0,0,true)));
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
 tubo([[s*.07,.75,0],[s*.071,.51,.012],[s*.072,.27,.002],[s*.073,.035,-.01]],v=>.052-.028*v+.013*gs(v-.6,.13),mPele);
 // pé numa peça só: calcanhar, peito do pé, tornozelo e dedos  [z, meia largura, altura, desvio x]
 const pe=[[-.052,.006,.03,0],[-.043,.025,.054,0],[-.022,.029,.082,0],[0,.029,.082,.001],[.022,.031,.058,.003],[.045,.037,.04,.005],[.063,.04,.028,.007],[.074,.036,.019,.008],[.08,.012,.012,.008]];
 const cz=new THREE.CatmullRomCurve3(pe.map(p=>V(p[1],p[2],p[0]))),cx=new THREE.CatmullRomCurve3(pe.map(p=>V(p[3],0,p[0])));
 sup(40,48,(u,v)=>{const q=cz.getPoint(v),dx=cx.getPoint(v).x,an=-u*2*PI,c=Math.cos(an),sn=Math.sin(an),h=Math.max(.012,q.y);
  const lx=Math.sign(c)*Math.pow(Math.abs(c),.8)*q.x,y=sn>0?h*.38+Math.pow(sn,.9)*h*.62:h*.38*(1-Math.pow(-sn,.5));
  const arco=c*s<0&&sn<0?.008*gs(q.z-.015,.025)*-c*s:0;return[s*(.073+dx)+lx,y+arco+.001,q.z]},mPele);
 [[.057,.0125,.05],[.076,.0087,.041],[.0905,.0082,.036],[.1035,.0077,.03],[.115,.007,.024]].forEach(([px,r,L],i)=>{const x=s*px,z0=.081-i*.005;
  tubo([[x,r+.001,z0-.022],[x+s*.001*i,r+.003,z0+L*.45],[x+s*.0016*i,r*.85,z0+L]],v=>r*(1.04-.12*v+.1*gs(v-.85,.14)),mPele,.9);
  const u=new THREE.Mesh(new THREE.SphereGeometry(1,14,8),mUnha);u.scale.set(r*.58,r*.18,r*.8);u.position.set(x+s*.0016*i,r*1.58,z0+L-r*1.15);u.rotation.x=.18;g.add(u)})}
// pescoço + colo: tendões, fúrcula e clavículas
const tColo=tela(1024,1024,'#b0a99f',(x,w,h)=>{sujo(x,w,h,'88,90,96',130,12,80,.2);sujo(x,w,h,'110,76,66',70,10,50,.14);sujo(x,w,h,'224,216,200',90,10,70,.18);for(let i=0;i<9000;i++){x.fillStyle=`rgba(70,55,48,${E(.05,.2)})`;x.fillRect(R()*w,R()*h,E(1,3),E(1,3))}grao(x,w,h,40000,.08)});
const mColo=new THREE.MeshStandardMaterial({map:tColo,bumpMap:tColo,bumpScale:.0015,roughness:.6,vertexColors:true,color:0xd8d4cc});
{const col=[];const o=sup(160,130,(u,v)=>{const an=(u-.5)*2*PI,y=1.6-.38*v,s=Math.sin(an),c=Math.cos(an),f=Math.max(0,c),ad=Math.abs(an);
 const[,rx,rz]=interp(tronco,Math.min(y,1.44));let t=Math.min(1,Math.max(0,(1.495-y)/.055));t=t*t*(3-2*t);
 const nx=.029+.006*gs(y-1.59,.04),ax=nx+(rx*.96-nx)*t,az=nx*1.02+(rz*.96-nx*1.02)*t;
 const alt=Math.min(1,Math.max(0,(y-1.425)/.15)),tendao=y>1.425&&y<1.59?gs(ad-(.14+1.25*alt),.16):0,furcula=f*gs(an,.16)*gs(y-1.43,.014),clav=y<1.45?f*gs(y-(1.418+.02*Math.min(1,ad/1.1)),.0065)*Math.min(1,ad/.2)*gs(ad-.55,.55):0;
 const rel=.0042*tendao-.006*furcula+.0055*clav+(y<1.40?.0012*gs(Math.sin((y-1.36)*190),.5)*gs(an,.35):0);
 const busto=c>0?.016*gs(y-1.27,.045)*(gs(s-.45,.3)+gs(s+.45,.3)):0;
 const sombra=Math.max(.5,1-.45*furcula-.22*f*gs(y-(1.405+.02*Math.min(1,ad/1.1)),.009)*gs(ad-.55,.5)-.2*(y>1.43?gs(ad-(.45+1.25*alt),.2):0)-.3*Math.max(0,(y-1.545)/.035)*f);col.push(sombra,sombra,sombra);
 return[s*(ax+rel),y,c*(az+rel)+c*busto-.004*(1-t)]},mColo);o.geometry.setAttribute('color',new THREE.Float32BufferAttribute(col,3))}
// ---- cabeça: grade com órbitas, nariz, maçãs, boca ----
const cab=new THREE.Group();cab.position.set(0,1.512,0);cab.scale.setScalar(.94);g.add(cab);
const NU=240,NV=300,BY=-.043;const base=[],cores=[];
const linhas=[];for(let j=0;j<=NV;j++)linhas.push(.115-.23*j/NV);linhas.push(BY+.0004,BY-.0004);linhas.sort((p,q)=>q-p);
function face(an,y){const t=y/.115,s=Math.sin(an),c=Math.cos(an),k=Math.sqrt(Math.max(0,1-t*t));const queixo=y<0?1-.26*Math.pow(-t,2):1;
 let x=s*k*.077*queixo*(1-.07*gs(y+.045,.026)),z=c*k*(c>0?.087:.094)*(y<-.05&&c>0?1+.4*(-y-.05):1);
 if(c>.2){const ax=Math.abs(x);
  z-=.0105*gs(ax-.029,.0165)*gs(y-.005,.0125);             // órbitas
  z+=.0042*gs(ax-.028,.0115)*gs(y-.0045,.0075);            // globo ocular
  z+=.0016*gs(ax-.028,.012)*(gs(y-.0092,.0022)+.6*gs(y+.0012,.0018)); // pálpebras
  z+=.0045*gs(y-.021,.008)*gs(ax-.027,.027);               // sobrancelha
  z+=.0132*gs(x,.0052+.0028*gs(y+.022,.007))*(y>-.024?Math.max(0,1-(y+.024)/.045):gs(y+.024,.0055)); // nariz
  z+=.004*gs(ax-.0085,.004)*gs(y+.025,.004);               // asas do nariz
  z+=.0048*gs(ax-.047,.015)*gs(y+.014,.012);               // maçãs
  z-=.0055*gs(ax-.041,.017)*gs(y+.045,.02);                // bochecha
  z+=gs(x,.019)*(.0042*gs(y-BY-.0042,.0032)+.0046*gs(y-BY+.0056,.0038)); // lábios
  z-=.0012*gs(x,.003)*gs(y+.033,.005);                     // filtro
  z+=.0055*gs(x,.016)*gs(y+.09,.012);}
 return[x,y+.115,z]}
// textura do rosto pintada em coordenadas reais (projeção frontal de 0.2 x 0.24 m)
const K=10240,TX=x=>(x+.1)*K,TY=y=>(.12-y)*K;
const tRosto=tela(2048,2458,'#b4ada3',(c,w,h)=>{
 const mancha=(x,y,rx,ry,cor,al)=>{c.save();c.translate(TX(x),TY(y));c.scale(rx*K,ry*K);const gr=c.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,`rgba(${cor},${al})`);gr.addColorStop(.55,`rgba(${cor},${al*.55})`);gr.addColorStop(1,`rgba(${cor},0)`);c.fillStyle=gr;c.fillRect(-1,-1,2,2);c.restore()};
 const curva=(p,larg,cor)=>{c.strokeStyle=cor;c.lineWidth=larg*K;c.lineCap='round';c.filter=larg>=.0003&&cor.startsWith('rgba(')?'blur('+larg*K*.9+'px)':'none';c.beginPath();c.moveTo(TX(p[0]),TY(p[1]));c.bezierCurveTo(TX(p[2]),TY(p[3]),TX(p[4]),TY(p[5]),TX(p[6]),TY(p[7]));c.stroke()};
 sujo(c,w,h,'92,92,100',260,15,150,.16);sujo(c,w,h,'120,82,70',150,10,80,.12);sujo(c,w,h,'222,215,200',200,10,90,.16);
 for(let i=0;i<26000;i++){c.fillStyle=`rgba(${R()<.6?'70,55,48':'235,228,215'},${E(.06,.22)})`;c.beginPath();c.arc(R()*w,R()*h,E(.8,2.6),0,7);c.fill()}
 for(let i=0;i<26;i++){let X=R()*w,Y=R()*h*.9;c.strokeStyle='rgba(70,78,98,.13)';c.lineWidth=E(1,4);c.beginPath();c.moveTo(X,Y);for(let k=0;k<7;k++){X+=E(-26,26);Y+=E(8,40);c.lineTo(X,Y)}c.stroke()}
 mancha(0,-.02,.012,.006,'110,70,66',.25);
 for(const s of[-1,1]){const cx=s*.028,cy=.004;
  mancha(cx,cy+.001,.025,.019,'38,32,34',.93);mancha(cx,cy+.003,.018,.011,'22,18,20',.8);mancha(cx-s*.002,cy-.01,.019,.009,'55,40,48',.75);mancha(s*.014,cy+.003,.007,.009,'50,38,40',.5);
  mancha(s*.041,-.04,.018,.03,'55,48,48',.5);mancha(s*.05,.04,.016,.022,'70,66,66',.4);mancha(s*.062,0,.012,.045,'80,74,72',.35);
  // olho amendoado
  const forma=()=>{c.beginPath();c.moveTo(TX(cx-s*.0125),TY(cy-.0008));c.bezierCurveTo(TX(cx-s*.006),TY(cy+.0062),TX(cx+s*.006),TY(cy+.0064),TX(cx+s*.0128),TY(cy+.001));c.bezierCurveTo(TX(cx+s*.006),TY(cy-.0048),TX(cx-s*.006),TY(cy-.0048),TX(cx-s*.0125),TY(cy-.0008));c.closePath()};
  forma();c.fillStyle='#d2d3cc';c.fill();c.save();forma();c.clip();
  mancha(cx-s*.012,cy,.007,.006,'120,60,58',.6);mancha(cx+s*.012,cy,.007,.006,'90,70,66',.5);
  for(let i=0;i<14;i++){const lado=R()<.5?-1:1;curva([cx+lado*.012,cy+E(-.002,.002),cx+lado*.009,cy+E(-.002,.002),cx+lado*.008,cy+E(-.002,.002),cx+lado*E(.004,.007),cy+E(-.003,.003)],.00018,'rgba(130,60,60,.45)')}
  c.fillStyle='rgba(188,194,192,.75)';c.beginPath();c.arc(TX(cx),TY(cy+.0004),.0045*K,0,7);c.fill();c.strokeStyle='rgba(120,126,126,.45)';c.lineWidth=.0006*K;c.stroke();
  c.fillStyle='rgba(120,124,124,.55)';c.beginPath();c.arc(TX(cx),TY(cy+.0004),.0009*K,0,7);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(TX(cx-.0016),TY(cy+.0019),.0007*K,0,7);c.fill();
  mancha(cx,cy+.0062,.016,.0045,'40,28,30',.75);c.restore();
  curva([cx-s*.0128,cy-.0008,cx-s*.006,cy+.0064,cx+s*.006,cy+.0066,cx+s*.0136,cy+.0009],.0013,'#2a1d1c');
  curva([cx-s*.0122,cy-.0012,cx-s*.006,cy-.0049,cx+s*.006,cy-.0049,cx+s*.0126,cy+.0006],.0006,'rgba(90,50,52,.85)');
  for(let i=0;i<34;i++){const t=i/33,X=cx+s*(-.012+.0248*t),Y=cy+.0048*Math.sin(Math.PI*(t*.9+.05));curva([X,Y,X+s*.0006,Y+.0012,X+s*.0012,Y+.0018,X+s*(.0004+t*.0028),Y+E(.0012,.0028)],.00022,'rgba(25,18,16,.8)')}
  curva([cx-s*.012,cy+.0058,cx-s*.004,cy+.0112,cx+s*.007,cy+.011,cx+s*.015,cy+.0048],.0007,'rgba(55,38,40,.55)');
  curva([cx-s*.011,cy-.0075,cx-s*.003,cy-.0108,cx+s*.005,cy-.0106,cx+s*.012,cy-.006],.0006,'rgba(75,50,60,.4)');
  // sobrancelha em fios
  for(let i=0;i<190;i++){const t=R(),X=s*(.01+.037*t),Y=.018+.0035*Math.sin(Math.PI*Math.min(1,t*.78))-(t>.8?(t-.8)*.018:0)+E(-.0016,.0016)*(1-t*.6);curva([X,Y,X+s*.0012,Y+.0008,X+s*.0022,Y+.001,X+s*E(.0025,.0048),Y+E(-.0002,.0016)],.00022,`rgba(40,30,26,${E(.3,.7)})`)}
  mancha(s*.0058,-.0285,.0028,.0018,'42,28,28',.85);curva([s*.011,-.019,s*.0135,-.023,s*.012,-.029,s*.0075,-.0292],.0006,'rgba(80,55,52,.55)');
  curva([s*.014,-.027,s*.022,-.034,s*.026,-.042,s*.029,-.052],.0009,'rgba(85,64,62,.22)');
 }
 for(const s of[-1,1]){curva([s*.012,-.027,s*.023,-.036,s*.028,-.048,s*.029,-.062],.0011,'rgba(55,42,40,.5)');curva([s*.0245,-.044,s*.027,-.05,s*.027,-.056,s*.025,-.063],.0008,'rgba(55,42,40,.4)');
  for(let k=0;k<3;k++)curva([s*.041,.003-k*.004,s*.046,.002-k*.005,s*.05,.001-k*.007,s*.055,-k*.009],.00035,'rgba(60,48,46,.4)');
  curva([s*.004,.012,s*.005,.018,s*.006,.023,s*.0065,.028],.0007,'rgba(60,48,46,.45)');curva([s*.016,-.012,s*.027,-.019,s*.036,-.019,s*.044,-.012],.0008,'rgba(55,44,48,.42)')}
 for(let k=0;k<4;k++){const y=.04+k*.0115;curva([-.043,y-.003,-.016,y+E(-.001,.004),.016,y+E(-.001,.004),.043,y-.003],.0005,'rgba(70,56,52,.2)')}
 mancha(.0006,-.004,.0042,.022,'232,224,208',.35);mancha(0,-.0225,.0055,.0045,'230,220,204',.35);mancha(0,-.031,.012,.0035,'70,50,48',.4);
 // lábios
 const B=-.043;
 c.fillStyle='rgba(94,70,70,.88)';c.beginPath();c.moveTo(TX(-.0235),TY(B));c.bezierCurveTo(TX(-.014),TY(B+.0045),TX(-.008),TY(B+.0085),TX(-.0028),TY(B+.0068));c.quadraticCurveTo(TX(0),TY(B+.0052),TX(.0028),TY(B+.0068));c.bezierCurveTo(TX(.008),TY(B+.0085),TX(.014),TY(B+.0045),TX(.0235),TY(B));c.closePath();c.fill();
 c.fillStyle='rgba(112,86,84,.85)';c.beginPath();c.moveTo(TX(-.0235),TY(B));c.bezierCurveTo(TX(-.012),TY(B-.0125),TX(.012),TY(B-.0125),TX(.0235),TY(B));c.closePath();c.fill();
 for(let i=0;i<150;i++){const X=E(-.019,.019),d=R()<.5?1:-1;curva([X,B,X+E(-.0006,.0006),B+d*.002,X+E(-.0006,.0006),B+d*.003,X+E(-.001,.001),B+d*E(.002,.006)*(1-Math.abs(X)/.024)],.00016,`rgba(${R()<.5?'60,32,34':'200,160,150'},.38)`)}
 mancha(0,B-.0052,.009,.003,'196,160,150',.4);mancha(0,B-.0135,.014,.004,'66,48,46',.45);
 curva([.021,B,.025,B-.001,.027,B-.003,.028,B-.0048],.0006,'rgba(45,30,28,.7)');curva([-.021,B,-.025,B-.001,-.027,B-.003,-.028,B-.0048],.0006,'rgba(45,30,28,.7)');
 curva([-.026,B-.0004,-.012,B+.0014,.012,B+.0014,.026,B-.0004],.0004,'#1c0b0b');
 c.fillStyle='#150707';c.fillRect(TX(-.026),TY(B+.0007),.052*K,.0014*K);
});
const mRosto=new THREE.MeshStandardMaterial({map:tRosto,bumpMap:tRosto,bumpScale:.0012,roughness:.55});
const pos=[],uv=[],ix=[];
linhas.forEach(y=>{for(let i=0;i<=NU;i++){const w=i/NU*2-1,an=PI*Math.sign(w)*Math.pow(Math.abs(w),1.35),p=face(an,y);pos.push(...p);base.push(p[0],y,p[2]);uv.push((p[0]+.1)/.2,(y+.12)/.24)}});
for(let j=0;j<linhas.length-1;j++)for(let i=0;i<NU;i++){const k=j*(NU+1)+i,l=k+NU+1;ix.push(k,l,k+1,k+1,l,l+1)}
const GC=new THREE.BufferGeometry();GC.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));GC.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));GC.setIndex(ix);GC.computeVertexNormals();
cab.add(new THREE.Mesh(GC,mRosto));
const dentes=new THREE.Group();cab.add(dentes);const mD=new THREE.MeshStandardMaterial({color:0x8d7f5c,roughness:.4});
const baixo=new THREE.Group(),cima=new THREE.Group();dentes.add(cima,baixo);
for(let i=-4;i<=4;i++)for(const[gr,yy]of[[cima,BY+.115+.001],[baixo,BY+.115-.004]]){const d=new THREE.Mesh(new THREE.BoxGeometry(.0036,E(.003,.0055),.0015),mD);d.position.set(i*.0028,yy,.0815-i*i*.0004);gr.add(d)}
function rosto({boca=0,sorriso=0}={}){const P=GC.attributes.position;for(let i=0;i<P.count;i++){const x=base[i*3],y=base[i*3+1],z=base[i*3+2];let X=x,Y=y+.115,Z=z;if(z>0){
  const canto=gs(Math.abs(x)-.022,.016)*gs(y-BY,.018);Y+=sorriso*.0045*canto;X+=Math.sign(x)*sorriso*.002*canto;
  if(y<BY){ // queixo desce: abertura oval nos lábios, suave até o queixo
   const t=Math.min(1,(BY-y)/.028),oval=Math.sqrt(Math.max(0,1-(x/.026)**2)),peso=oval*(1-t)+gs(x,.05)*t,d=boca*.027*peso*Math.min(1,Math.max(0,(y+.115)/.025));Y-=d;Z-=d*.2}}
  P.setXYZ(i,X,Y,Z)}P.needsUpdate=true;GC.computeVertexNormals();
 baixo.position.y=-boca*.024;baixo.position.z=-boca*.005;dentes.visible=boca>.3}
rosto();
// ---- cabelo molhado: mechas onduladas em três tons ----
const tons=[[0x1d1a16,.34],[0x3d3830,.3],[0x6e685d,.28]].map(([c,r])=>({m:new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.2,side:THREE.DoubleSide}),p:[],i:[]}));
function fio(pts,larg,lado,tom,onda,fase,amp){const c=new THREE.CatmullRomCurve3(pts),n=48,T=tons[tom],k0=T.p.length/3,L=c.getLength();for(let j=0;j<=n;j++){const t=j/n,p=c.getPoint(t),w=larg*(1-t*.75),a=amp*Math.min(1,t*2.2),an=t*L*onda+fase;p.x+=Math.sin(an)*a;p.z+=Math.cos(an*.9)*a*.6;T.p.push(p.x-lado.x*w,p.y,p.z-lado.z*w,p.x+lado.x*w,p.y,p.z+lado.z*w)}for(let j=0;j<n;j++){const k=k0+j*2;T.i.push(k,k+1,k+2,k+1,k+3,k+2)}}
function mecha(pts,n,abre,amp){const fase=E(0,6),onda=E(130,210),base=R()<.65?0:1;for(let k=0;k<n;k++){const dx=E(-1,1)*abre,dz=E(-1,1)*abre*.7,corte=E(-.03,.03);
 const q=pts.map((p,i)=>{const f=i/(pts.length-1),e=.15+.85*Math.sin(PI*Math.min(1,f*.8+.1));return V(p.x+dx*e,p.y+(i===pts.length-1?corte:0),p.z+dz*e)});
 fio(q,E(.00022,.0007),V(Math.abs(pts[2].z)>Math.abs(pts[2].x)?1:0,0,Math.abs(pts[2].z)>Math.abs(pts[2].x)?0:1),R()<.07?2:R()<.7?base:1,onda,fase+E(-.5,.5),amp*E(.7,1.3))}}
// frente: repartido ao meio, cai pelos lados do rosto até o peito
for(const l of[-1,1])for(let k=0;k<36;k++){const t=k/35,j=E(-.004,.004),abre=.036+.03*R();
 mecha([V(l*E(.001,.006),.236-.012*t*t,.062-.075*t),V(l*(.03+.012*R())+j,.222-.012*t,.084-.065*t),V(l*(abre+.018)+j,.168,.078-.062*t),V(l*(.07+.016*R()),.1,.062-.055*t),V(l*(.069+.024*R()),.015,.058-.04*t),V(l*(.07+.05*R()),-.075,.082-.03*t),V(l*(.055+.075*R()),E(-.27,-.12),E(.112,.13)-.02*t)],20,.0075,.0042)}
// laterais e costas
for(let k=0;k<75;k++){const an=E(1.35,2*PI-1.35),s=Math.sin(an),c=Math.cos(an),larg=E(.09,.112);
 mecha([V(s*.008,.236,c*.05),V(s*.068,.214,c*.082),V(s*.095,.13,c*.104),V(s*larg,.03,c*.1-.01),V(s*E(.1,.135),-.08,c<-.2?E(-.13,-.1):c*.07),V(s*E(.08,.15),E(-.36,-.18),c<-.2?E(-.145,-.11):E(-.04,.05))],14,.009,.0048)}
// mechas finas soltas sobre o rosto
for(const[x0,x1,y1]of[[-.008,-.05,.02],[-.015,-.061,-.1],[.013,.055,.04],[.02,.06,-.07],[-.004,-.04,.1]])mecha([V(x0*.4,.234,.062),V(x0,.212,.093),V((x0+x1)/2,.17,.098),V(x1,.11,.093),V(x1*1.1,y1,.092)],4,.0035,.0025);
for(const T of tons){const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(T.p,3));G.setIndex(T.i);G.computeVertexNormals();cab.add(new THREE.Mesh(G,T.m))}
const tCouro=tela(1024,512,'#1a1713',(x,w,h)=>{for(let i=0;i<2600;i++){const X=R()*w;x.strokeStyle=`rgba(${R()<.2?'120,112,98':'58,52,44'},${E(.2,.7)})`;x.lineWidth=E(.5,2);x.beginPath();x.moveTo(X,0);x.bezierCurveTo(X+E(-12,12),h*.35,X+E(-20,20),h*.65,X+E(-26,26),h);x.stroke()}});
const mCab=new THREE.MeshStandardMaterial({map:tCouro,bumpMap:tCouro,bumpScale:.002,roughness:.35,metalness:.15,side:THREE.DoubleSide});
sup(160,40,(u,v)=>{const an=u*2*PI,c=Math.cos(an),f=Math.min(1,Math.max(0,(c-.55)/.42)),fr=f*f*(3-2*f),lim=1.9-1.24*fr+.12*Math.abs(Math.sin(an))*fr,th=v*lim,sn=Math.sin(th);return[Math.sin(an)*sn*.0875,.116+Math.cos(th)*.123,c*sn*(c>0?.0955:.101)-.002]},mCab,cab);
g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});
return{g,n:{cabeca:cab,rosto}}}
