// ---- EP4: recep4 (recepção c/ rádio na mesa), sala4 (ração, água e mesa do canto), corr4 + props nas mãos (sacola, garrafões, rádio, bilhete) ----
const MOM=[[75.84,76.44],[77.80,80.68],[88.30,89.90]]; // falas da mãe (tempo global) — saem do rádio, com filtro
const BT=[8.53,11.81,15.26],BD=[2.6,2.9,2.6];            // início/duração (s, tempo da cena D) de cada regra no bilhete
function mkRadio(){const r=new THREE.Group(),u={};
  bx(r,.26,.16,.085,0x3a3832,0,0,0,1.06);
  const gr=cv(64,48,c=>{c.fillStyle='#16140f';c.fillRect(0,0,64,48);c.strokeStyle='#6a6354';c.lineWidth=2;for(let i=4;i<48;i+=5){c.beginPath();c.moveTo(3,i);c.lineTo(61,i);c.stroke()}});
  pn(r,.11,.1,tm(0xffffff,gr),-.06,-.005,.0435,0);
  u.dial=bx(r,.09,.032,.004,BMt(0x5a4a28),.07,.045,.0435);bx(r,.003,.03,.003,BMt(0x8a1d1d),.085,.045,.0465);
  [[.105,-.03],[.04,-.03]].forEach(([x,y])=>mk(new THREE.CylinderGeometry(.015,.015,.014,10),0x1d1c19,x,y,.047,r).rotation.x=Math.PI/2);
  u.led=bx(r,.014,.014,.004,BMt(0x3a0a0a),.115,.064,.0435);
  const an=bx(r,.006,.36,.006,0x9aa0a6,.11,.25,-.02);an.rotation.z=-.4;
  bx(r,.12,.012,.03,0x2a2924,0,.088,0,1.05);r.userData=u;return r}
function radioOn(r,v){const u=r.userData;u.led.material.color.setHex(v?0xff2a1a:0x3a0a0a);u.dial.material.color.setHex(v?0xffcf6a:0x5a4a28)}
let HPX=null;
function hp(){if(HPX)return HPX;const H=HPX={};
  const bag=new THREE.Group();bag.position.set(0,-.13,-.04);hL.add(bag);H.bag=bag;
  bx(bag,.2,.22,.12,0x3f6f4a,0,0,0,1.05);bx(bag,.2,.04,.125,0x2c4f35,0,.1,0);bx(bag,.09,.09,.004,0xe6d9b8,0,-.02,.062);mk(new THREE.TorusGeometry(.05,.007,6,12),0x2c4f35,0,.15,0,bag);
  H.rb=mkRadio();H.rb.scale.setScalar(.75);H.rb.position.set(.01,.1,0);bag.add(H.rb);
  const jg=new THREE.Group();jg.position.set(0,-.2,-.04);hR.add(jg);H.jugs=jg;
  [[-.06,0],[.07,-.02]].forEach(([x,z])=>{mk(new THREE.CylinderGeometry(.065,.07,.3,12),new THREE.MeshToonMaterial({color:0x8fc0e6,gradientMap:GM,transparent:true,opacity:.85}),x,0,z,jg,1.05);mk(new THREE.CylinderGeometry(.03,.034,.05,10),0x2a5fa0,x,.17,z,jg)});
  bx(jg,.16,.012,.012,0x2a5fa0,0,.2,0);
  H.rh=mkRadio();H.rh.position.set(0,-.02,-.16);hR.add(H.rh);
  H.pf=bx(hR,.1,.008,.14,0xe6d9b8,0,.012,-.1,1.05);
  // bilhete aberto, preso à câmera (as 3 regras aparecem conforme são lidas)
  const cvs=document.createElement('canvas');cvs.width=256;cvs.height=352;H.c2=cvs.getContext('2d');H.tex=new THREE.CanvasTexture(cvs);
  const geo=new THREE.PlaneGeometry(.44,.6,10,10),pp=geo.attributes.position;for(let i=0;i<pp.count;i++){const x=pp.getX(i),y=pp.getY(i);pp.setZ(i,-.04*(1-(x/.22)*(x/.22))+.012*Math.sin(y*14+x*5))}geo.computeVertexNormals();
  H.paper=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:H.tex,side:2}));H.paper.position.set(0,-.1,-.6);H.paper.rotation.set(-.2,0,0);H.paper.scale.setScalar(.85);cam.add(H.paper);
  const bs=document.createElement('canvas');bs.width=256;bs.height=352;const b=bs.getContext('2d');
  b.fillStyle='#e6d9b8';b.fillRect(0,0,256,352);for(let i=0;i<90;i++){b.fillStyle='rgba(120,85,40,'+(.03+rn()*.06)+')';b.beginPath();b.ellipse(rn()*256,rn()*352,6+rn()*30,4+rn()*22,rn()*3,0,7);b.fill()}
  b.strokeStyle='rgba(110,75,35,.5)';b.lineWidth=3;b.beginPath();b.arc(190,290,22,0,7);b.stroke();b.fillStyle='rgba(90,60,30,.22)';b.fillRect(0,170,256,2);b.fillRect(124,0,2,352);
  b.fillStyle='#a3141b';b.font='bold 21px "Courier New",monospace';b.fillText('REGRAS DO PLANTÃO:',14,50);b.fillRect(14,56,220,3);
  H.bs=bs;H.RL=[['1. NUNCA ABRA O','ELEVADOR DEPOIS','DAS TRÊS.'],['2. SE CHAMAREM','SEU NOME,','NÃO RESPONDA.'],['3. NUNCA OLHE OS','PACIENTES NOS','OLHOS.']];H.Y=[100,176,252];
  H.J=H.RL.map(r=>r.map(l=>[...l].map(()=>[rn()*2-1,rn()*2-1,rn()*.08-.04])));
  [H.bag,H.jugs,H.rb,H.rh,H.pf,H.paper].forEach(o=>o.visible=false);return H}
function setCarry(m){const H=hp();H.bag.visible=!!(m&1);H.jugs.visible=!!(m&2);H.rb.visible=!!(m&4);H.rh.visible=!!(m&8);H.pf.visible=!!(m&16);H.paper.visible=!!(m&32)}
function drawPaper(lt){const H=HPX;if(!H||!H.paper.visible)return;const c2=H.c2;c2.drawImage(H.bs,0,0);c2.fillStyle='#a3141b';c2.font='bold 21px "Courier New",monospace';
  H.RL.forEach((r,k)=>{const tot=r.join('').length,sh=Math.floor(Math.max(0,Math.min(1,(lt-BT[k])/BD[k]))*tot);let cnt=0;
    r.forEach((l,li)=>[...l].forEach((ch,ci)=>{if(cnt++<sh){const j=H.J[k][li][ci];c2.save();c2.translate(14+ci*12.6+j[0],H.Y[k]+li*24+j[1]);c2.rotate(j[2]);c2.fillText(ch,0,0);c2.restore()}}));
    if(sh>=tot)c2.fillRect(14,H.Y[k]+54,r[2].length*12.6,2)});H.tex.needsUpdate=true}
SET.recep4=function(){const o=SET.recep2(),g=o.g,n=o.n;n.lt.visible=false;
  chair(g,0,-4.55,Math.PI);
  n.radio=mkRadio();n.radio.position.set(-.04,1.125,-5.95);n.radio.visible=false;g.add(n.radio);
  n.rl=new THREE.PointLight(0xffb468,0,3.2);n.rl.position.set(-.04,1.32,-5.7);g.add(n.rl);
  n.fl=new THREE.Group();n.fl.visible=false;g.add(n.fl);
  [[.55,-4.8],[.72,-4.72]].forEach(([x,z])=>{mk(new THREE.CylinderGeometry(.075,.08,.34,12),new THREE.MeshToonMaterial({color:0x8fc0e6,gradientMap:GM,transparent:true,opacity:.85}),x,.17,z,n.fl,1.05);mk(new THREE.CylinderGeometry(.035,.038,.05,10),0x2a5fa0,x,.365,z,n.fl)});
  n.carry=setCarry;n.draw=lt=>drawPaper(lt);n.rv=0;
  n.on=v=>{n.rv=v?1:0;radioOn(n.radio,v);n.rl.intensity=v?1.1:0};
  n.upd=(lt,now)=>{if(!n.rv)return;const m=MOM.some(([a,b])=>now>=a&&now<=b);n.rl.intensity=1.0+(m?.55*Math.sin(now*37)+.35*Math.sin(now*23):.12*Math.sin(now*9))};
  return o};
SET.corr4=function(){const o=SET.corr3();o.n.carry=setCarry;return o};
SET.sala4=function(){const o=SET.sala3(),g=o.g,n=o.n;n.win.rotation.y=0;n.win2.rotation.y=0;n.wind=0;n.ey.visible=false;const u0=n.upd;n.carry=setCarry;
  // mesa no canto (perto da porta), com o bilhete dobrado em cima
  const T=new THREE.Group();T.position.set(1.72,0,1.8);g.add(T);
  bx(T,.9,.05,.55,0x5a4a38,0,.75,0,1.04);[[-.4,-.22],[.4,-.22],[-.4,.22],[.4,.22]].forEach(([a,b])=>bx(T,.05,.75,.05,0x3a2f24,a,.375,b));
  bx(T,.82,.12,.5,0x4a3c2c,0,.66,0);bx(T,.12,.025,.03,0x8c9096,.2,.66,.26);bx(T,.1,.1,.1,0xb8b2a0,.3,.83,-.12,1.05);
  n.fold=new THREE.Group();n.fold.position.set(-.12,.78,.02);n.fold.rotation.y=.35;T.add(n.fold);bx(n.fold,.12,.006,.18,0xe6d9b8,0,0,0,1.06);bx(n.fold,.12,.002,.004,0x9a8a68,0,.004,0);
  // vasilhas improvisadas (pote cortado p/ ração, tampa funda p/ água) + ração e água que enchem
  n.bw=new THREE.Group();n.bw.visible=false;g.add(n.bw);
  mk(new THREE.CylinderGeometry(.13,.1,.07,14),0x7a6a50,-.28,.035,-.6,n.bw,1.06);n.rat=mk(new THREE.SphereGeometry(1,10,8),0x8a5a32,-.28,.065,-.6,n.bw);n.rat.scale.set(.095,.0001,.095);
  mk(new THREE.CylinderGeometry(.14,.11,.05,14),0xb9b49c,.24,.025,-.62,n.bw,1.06);n.wat=mk(new THREE.CircleGeometry(.11,16),BMt(0x6f93ad),.24,.052,-.62,n.bw);n.wat.rotation.x=-Math.PI/2;n.wat.visible=false;
  for(let i=0;i<9;i++)bx(n.bw,.012,.012,.012,0x8a5a32,-.28+(rn()-.5)*.45,.007,-.6+(rn()-.5)*.35).rotation.y=rn()*3;
  n.eat=0;n.eatf=v=>{n.eat=v};
  n.upd=(lt,now,dt)=>{u0(lt,now,dt);const f=Math.max(0,Math.min(1,(lt-5.0)/1.2));n.rat.scale.set(.095,Math.max(.0001,.045*f),.095);n.wat.visible=lt>6.2;
    if(n.eat)n.DG.forEach((d,i)=>{d.H.rotation.x=.5+Math.sin(now*(5+i)+d.ph)*.09;d.H.position.y=.44})};
  return o};
