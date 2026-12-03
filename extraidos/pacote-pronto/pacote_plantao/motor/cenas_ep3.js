// ---- EP3: sala3 (quarto com cama, maca quebrada, soro, janela aberta e a família de cães) e corr3 (corredor: porta que bate + elevador de perto) ----
function wmoon(){return cv(256,256,c=>{const gr=c.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#27386b');gr.addColorStop(1,'#101a38');c.fillStyle=gr;c.fillRect(0,0,256,256);
  const mg=c.createRadialGradient(176,70,4,176,70,70);mg.addColorStop(0,'rgba(235,242,255,.95)');mg.addColorStop(.25,'rgba(170,195,255,.35)');mg.addColorStop(1,'rgba(120,150,255,0)');c.fillStyle=mg;c.fillRect(0,0,256,256);
  c.fillStyle='#e8eeff';c.beginPath();c.arc(176,70,15,0,7);c.fill();c.fillStyle='rgba(20,30,60,.55)';[[70,60,60,14],[200,120,70,12],[110,150,80,10]].forEach(([x,y,w,h])=>{c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()});
  c.strokeStyle='#070a12';c.lineWidth=5;c.lineCap='round';[[0,250,40,200,70,190],[40,200,30,160,50,140],[256,256,230,210,200,200]].forEach(([a,b,x1,y1,x2,y2])=>{c.beginPath();c.moveTo(a,b);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke()});
  c.strokeStyle='rgba(190,210,255,.28)';c.lineWidth=1.5;for(let i=0;i<40;i++){const x=rn()*256,y=rn()*256;c.beginPath();c.moveTo(x,y);c.lineTo(x-6,y+22);c.stroke()}})}
function bed(g,x,z){const b=new THREE.Group();b.position.set(x,0,z);g.add(b);
  [[-.42,-1],[.42,-1],[-.42,1],[.42,1]].forEach(([a,c])=>{bx(b,.05,.5,.05,0x70757a,a,.25,c,1.04);bx(b,.07,.05,.07,0x222222,a,.03,c)});
  bx(b,.9,.05,2.05,0x6b7075,0,.5,0,1.04);bx(b,.82,.14,1.95,0x9c9a88,0,.6,0,1.04);bx(b,.9,.5,.05,0x70757a,0,.75,-1.02,1.04);bx(b,.9,.28,.05,0x70757a,0,.62,1.02,1.04);
  [-.45,.45].forEach(a=>bx(b,.03,.22,1.5,0x70757a,a,.7,0));
  bx(b,.5,.1,.3,0xcfc8b4,0,.72,-.8,1.05).rotation.y=.1;bx(b,.78,.03,.8,0xbdb7a2,.04,.69,.4,1.04).rotation.y=.08;
  const dr=bx(b,.03,.55,.7,0xb5af9a,.43,.4,.55,1.03);dr.rotation.z=.25;
  for(let i=0;i<5;i++)bx(b,.1+rn()*.12,.01,.08+rn()*.1,0x8f8a76,-.25+rn()*.5,.675,-.2+rn()*1.2).rotation.y=rn()*3;
  return b}
function soro(g,x,z,r){const s=new THREE.Group();s.position.set(x,0,z);s.rotation.y=r||0;g.add(s);
  mk(new THREE.CylinderGeometry(.014,.014,1.7,6),0x8c9096,0,.04,0,s,1.05).rotation.z=Math.PI/2;
  mk(new THREE.CylinderGeometry(.15,.15,.02,10),0x6a6f74,.85,.02,0,s,1.05);
  bx(s,.16,.05,.1,BMt(0xcfe8ff),-.45,.03,.18,1.04).rotation.y=.4;bx(s,.16,.05,.1,BMt(0xb8d4ee),-.7,.03,-.12,1.04).rotation.y=-.5;
  mk(new THREE.CylinderGeometry(.006,.006,.7,4),0xcfe8ff,-.2,.01,.2,s).rotation.z=Math.PI/2;
  bx(s,.7,.004,.45,0x1d3550,-.5,.003,.05).rotation.y=.2;return s}
function dog(g,sc_,col,col2,x,z,ry){const D=new THREE.Group();D.position.set(x,0,z);D.rotation.y=ry;D.scale.setScalar(sc_);g.add(D);
  const bd=new THREE.Group();D.add(bd);const o={D,bd,lg:[],tail:null,H:null,ears:[],ph:Math.random()*6,pm:0,lx:x,lz:z,sp:0,wph:0};
  mk(new THREE.SphereGeometry(1,12,10),col,0,.36,0,bd,1.07).scale.set(.17,.15,.32);
  mk(new THREE.SphereGeometry(1,10,8),col,0,.38,.22,bd,1.07).scale.set(.15,.17,.14);
  mk(new THREE.SphereGeometry(1,10,8),col,0,.35,-.23,bd,1.07).scale.set(.15,.14,.15);
  mk(new THREE.SphereGeometry(1,8,6),col2,.04,.45,-.04,bd).scale.set(.1,.06,.18);
  [-1,1].forEach(s=>{for(let i=0;i<4;i++)bx(bd,.012,.08,.012,0x3a2f24,s*.165,.35,.12-i*.07)});
  [[-.09,.2],[.09,.2],[-.09,-.22],[.09,-.22]].forEach(([a,b],i)=>{const lg=new THREE.Group();lg.position.set(a,.26,b);bd.add(lg);bx(lg,.065,.26,.065,col,0,-.13,0,1.1);bx(lg,.075,.04,.1,col2,0,-.26,.015);o.lg.push(lg)});
  const H=new THREE.Group();H.position.set(0,.5,.34);bd.add(H);o.H=H;
  mk(new THREE.SphereGeometry(1,12,10),col,0,0,.02,H,1.08).scale.set(.115,.105,.12);
  mk(new THREE.BoxGeometry(.075,.06,.12),col,0,-.035,.14,H,1.1);mk(new THREE.SphereGeometry(1,6,6),0x15110f,0,-.012,.205,H).scale.set(.03,.022,.022);
  o.eyes=[];o.eo=.1;[-1,1].forEach(s=>{const eg=new THREE.Group();eg.position.set(s*.048,.035,.115);H.add(eg);mk(new THREE.SphereGeometry(1,8,6),0x0a0a0a,0,0,0,eg).scale.setScalar(.024);mk(new THREE.SphereGeometry(1,8,6),BMt(0xe6f27a),0,0,.012,eg).scale.setScalar(.015);o.eyes.push(eg);const e=bx(H,.045,.12,.06,col2,s*.085,.08,-.02,1.1);e.rotation.z=-s*.45;o.ears.push([e,s])});
  const tl=new THREE.Group();tl.position.set(0,.4,-.36);bd.add(tl);const t1=bx(tl,.04,.04,.22,col,0,.06,-.1,1.1);t1.rotation.x=-.5;o.tail=tl;return o}
function nestStuff(g,x,z){[[0,0,.9,0x6a5a48],[.3,.18,1.9,0x7a7a6c],[-.3,.1,.4,0x5b4a3a],[.15,-.25,2.8,0x8a8470]].forEach(([a,b,r,c],i)=>bx(g,.55-i*.06,.045,.4,c,x+a,.025+i*.012,z+b,1.05).rotation.y=r);
  bx(g,.26,.06,.18,0x3b3d40,x+.55,.03,z-.1,1.05)}
SET.sala3=function(){const g=new THREE.Group(),n={};room(g,4.4,5.4,3,'#8d9390','#5f6568',2.4,1);grime(g,4.4,5.4,3,2.4,4);tiles(g,4.4,5.4,2.4);
  // janela aberta (parede do fundo) + moonlight
  const mt=wmoon(),zw=-2.985;pn(g,1.5,1.2,new THREE.MeshBasicMaterial({map:mt}),.4,1.75,zw,0);const fr=0x2a2118;
  bx(g,1.82,.1,.1,fr,.4,2.4,zw+.03,1.04);bx(g,1.82,.1,.1,fr,.4,1.1,zw+.03,1.04);[-.86,.86].forEach(a=>bx(g,.1,1.4,.1,fr,.4+a,1.75,zw+.03,1.04));bx(g,1.95,.06,.22,0x3a3026,.4,1.07,zw+.1,1.04);
  n.win=new THREE.Group();n.win.position.set(-.35,1.75,zw+.06);n.win.rotation.y=-1.1;g.add(n.win);n.winS=new THREE.Group();n.win.add(n.winS);
  [[.375,.58],[.375,-.58]].forEach(([a,b])=>bx(n.winS,.78,.05,.05,fr,a,b,0,1.04));[0,.75].forEach(a=>bx(n.winS,.05,1.2,.05,fr,a,0,0,1.04));bx(n.winS,.04,1.1,.04,fr,.375,0,0);bx(n.winS,.7,.04,.04,fr,.375,0,0);
  bx(n.winS,.2,.35,.01,0xa9c4d6,.55,-.3,0).rotation.z=.3;
  n.win2=new THREE.Group();n.win2.position.set(1.15,1.75,zw+.06);n.win2.rotation.y=1.1;g.add(n.win2);n.winS2=new THREE.Group();n.win2.add(n.winS2);
  [[-.375,.58],[-.375,-.58]].forEach(([a,b])=>bx(n.winS2,.78,.05,.05,fr,a,b,0,1.04));[0,-.75].forEach(a=>bx(n.winS2,.05,1.2,.05,fr,a,0,0,1.04));bx(n.winS2,.04,1.1,.04,fr,-.375,0,0);bx(n.winS2,.7,.04,.04,fr,-.375,0,0);
  const cg=new THREE.PlaneGeometry(.5,1.5,5,10);n.curt=new THREE.Mesh(cg,new THREE.MeshToonMaterial({color:0x6d6a5c,gradientMap:GM,side:2}));n.curt.position.set(1.0,1.55,zw+.18);g.add(n.curt);const cb=cg.attributes.position.array.slice();
  bx(g,1.9,.04,.04,0x3a3a3a,.4,2.5,zw+.18);
  const mp=new THREE.Mesh(new THREE.PlaneGeometry(1.6,2.4),new THREE.MeshBasicMaterial({color:0x7a9cff,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false}));mp.rotation.x=-Math.PI/2;mp.position.set(.5,.014,-1.7);g.add(mp);
  shaft(g,new THREE.CylinderGeometry(.75,.25,3.4,4,1,true),.4,1.2,-1.5,0,0x7a9cff,.04).rotation.x=-1.2;
  // mobília
  bed(g,-1.72,.45);maca(g,1.3,-.9,.35);const mc=g.children[g.children.length-1];mc.rotation.z=.2;mc.position.y=.06;
  soro(g,.1,-.5,.7);soro(g,-.7,1.2,-1.2).rotation.z=.04;
  bx(g,.5,.5,.4,0x5d6a66,1.95,.25,-2.5,1.03);bx(g,.5,.9,.4,0x4a5a56,1.95,.95,-2.5,1.03);bx(g,.4,.02,.3,0x14181c,1.95,1.42,-2.5);
  bx(g,.3,.4,.3,0x2c2f33,-.7,.2,-2.7,1.04);bx(g,.35,.38,.04,BMt(0x0e1a16),1.95,1.15,-2.28);
  for(let i=0;i<10;i++)bx(g,.3,.005,.21,0xe9e5d6,rn()*3-1,.011+i*.0004,rn()*4-2).rotation.y=rn()*3;
  // canto dos cães
  nestStuff(g,-1.55,-2.45);
  const mom=dog(g,1,0x9a7a52,0x5d4630,-1.55,-2.4,.15),p1=dog(g,.5,0xc9b08a,0x7a5c3a,-1.1,-2.55,-.2),p2=dog(g,.46,0x4a3a2c,0xa88a60,-1.9,-2.2,.5);
  n.dm=mom.D;n.p1=p1.D;n.p2=p2.D;n.dogs=new THREE.Group();[mom.D,p1.D,p2.D].forEach(d=>{g.remove(d);n.dogs.add(d)});g.add(n.dogs);n.dogs.visible=true;
  n.ey=new THREE.Group();g.add(n.ey);n.ey.visible=false;[[-1.54,.33,-2.06],[-1.46,.33,-2.06],[-1.13,.17,-2.38],[-1.07,.17,-2.38],[-1.84,.17,-2.05],[-1.78,.17,-2.05]].forEach(([a,b,c])=>mk(new THREE.SphereGeometry(.014,6,6),BMt(0xe6f27a),a,b,c,n.ey));
  const DG=[mom,p1,p2];n.st=0;n.wind=1;
  const ST_={0:{pm:[0,0,0],wag:[0,0,0],tk:1},1:{pm:[0,0,0],wag:[0,0,0],tk:1},2:{pm:[1,0,.1],wag:[0,0,0],tk:1},3:{pm:[.55,.35,.35],wag:[.25,0,0],tk:.5},4:{pm:[1,1,1],wag:[.7,.8,.8],tk:0},5:{pm:[0,0,0],wag:[.12,0,0],tk:.3},6:{pm:[0,0,0],wag:[.35,.2,.2],tk:.1}};
  n.set=(v,snap)=>{n.st=v;if(snap)DG.forEach((d,i)=>d.pm=ST_[v].pm[i])};n.sw=v=>{n.wind=v};
  n.upd=(lt,now,dt)=>{const S=ST_[n.st]||ST_[0],k=1-Math.exp(-(dt||.016)*5);
   n.curt.visible=true;const p=n.curt.geometry.attributes.position,W=n.wind;for(let i=0;i<p.count;i++){const x=cb[i*3],y=cb[i*3+1];const f=(.75-y)/1.5;p.array[i*3+2]=Math.sin(y*3+now*2.6+x*4)*.09*W*(.3+f)+Math.sin(now*1.1)*.05*W*f;p.array[i*3]=x+Math.sin(now*1.7+y*2)*.03*W*f}p.needsUpdate=true;
   n.winS.rotation.y=Math.sin(now*1.1)*.1*W+Math.sin(now*3.3)*.03*W;n.winS2.rotation.y=-(Math.sin(now*1.1+1.3)*.1*W+Math.sin(now*3.1+.5)*.03*W);
   DG.forEach((d,i)=>{d.pm+=(S.pm[i]-d.pm)*k;const pm=d.pm,ls=1-pm;d.lg.forEach((l,j)=>{l.rotation.x=ls*(j<2?-1.45:1.45)});d.bd.position.y=-.2*ls;
    const dx=d.D.position.x-d.lx,dz=d.D.position.z-d.lz;d.lx=d.D.position.x;d.lz=d.D.position.z;const spd=Math.sqrt(dx*dx+dz*dz)/Math.max(.001,dt||.016);d.sp+=(spd-d.sp)*.2;
   if(d.sp>.06&&pm>.6){d.wph+=(dt||.016)*11;d.lg.forEach((l,j)=>{l.rotation.x=Math.sin(d.wph+(j%2?0:Math.PI)+(j>1?Math.PI/2:0))*.55})}
   const wg=S.wag[i];d.tail.rotation.y=Math.sin(now*(8+i)+d.ph)*.65*wg;d.tail.rotation.x=-.9*S.tk+.25*wg;
   const cp=cam.position,ba=Math.atan2(cp.x-d.D.position.x,cp.z-d.D.position.z);if(n.st>=2){let df=ba-d.D.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));d.D.rotation.y+=df*Math.min(1,(dt||.016)*2.2)}
   let hy=ba-d.D.rotation.y;hy=Math.atan2(Math.sin(hy),Math.cos(hy));hy=Math.max(-.8,Math.min(.8,hy));d.H.rotation.y+=(((n.st>=2)?hy:0)-d.H.rotation.y)*.12;
   d.H.rotation.x=(S.tk>.8?.25:0)*1+Math.sin(now*.9+d.ph)*.03-(n.st===4?Math.max(0,Math.sin(now*3+d.ph))*.08:0);d.H.position.y=.5;
   const opn=({0:.1,1:1,2:1,3:1,4:1,5:.15,6:.6})[n.st];d.eo+=(opn-d.eo)*.15;d.eyes.forEach(e=>e.scale.y=Math.max(.08,d.eo));d.ears.forEach(([e,s])=>{e.rotation.z=-s*(.45+S.tk*.6)});
   d.bd.scale.y=1+Math.sin(now*(i?3.4:2.2)+d.ph)*.025;if(i&&n.st<5&&n.st>=2&&n.st!==4)d.bd.position.x=Math.sin(now*41+d.ph)*.006;else d.bd.position.x=0})};
  return{g,n}};
SET.sala3b=function(){const o=SET.sala3(),n=o.n;n.win.rotation.y=0;n.win2.rotation.y=0;n.wind=0;n.dogs.visible=true;n.ey.visible=false;
  n.dm.position.set(-.4,0,-1.15);n.p1.position.set(.12,0,-1.2);n.p2.position.set(-.2,0,-.8);n.set(6,1);return o};
SET.corr3=function(){const o=SET.corr(),g=o.g,n=o.n,qt=quarto();
  n.sl.forEach(([m,s,z])=>{if(!((s<0&&(z==3||z==-2))||(s>0&&(z==5.5||z==.5))))return;m.visible=false;
    const pl=pn(g,.95,2.1,new THREE.MeshBasicMaterial({map:qt,color:0xcccccc}),s*1.49,1.05,z,-s*Math.PI/2);
    const lf=new THREE.Group();lf.position.set(s*1.46,0,z+.475);lf.rotation.y=s*1.2;g.add(lf);bx(lf,.06,2.1,.95,0x6a5a48,0,1.05,-.475,1.03);if(s>0&&z==.5){n.dr3=lf;n.qp=pl}});
  const gl=mk(new THREE.CircleGeometry(.4,18),new THREE.MeshBasicMaterial({color:0xff3b2e,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}),1.35,1.3,-11.86,g);
  const gl2=mk(new THREE.CircleGeometry(1.6,18),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false}),0,1.5,-11.6,g);
  n.upd=(lt,now)=>{if(n.qp)n.qp.visible=n.dr3.rotation.y>.08;const p=.55+.45*Math.sin(now*3.1);gl.material.opacity=.12+.3*p;gl2.material.opacity=.03+.06*p};
  return o};
