export const DEF=[];
const add=(n,d)=>DEF.push({n:String(n).padStart(2,'0'),...d});
const HE=(H,x=-.17,y=-.25,z=-.42,rx=0)=>{H.mE.visible=true;H.mE.position.set(x,y,z);H.mE.rotation.set(rx,0,0)};
const HD=(H,x=.15,y=-.24,z=-.45,rx=0)=>{H.mD.visible=true;H.mD.position.set(x,y,z);H.mD.rotation.set(rx,0,0)};
const DOGS=(M,t,o={})=>{M.dogs.visible=true;M.dogs.position.set(-3.0,0,-3.0);
  M.mae.g.position.set(0,0,0);M.f1.g.position.set(-.5,0,.2);M.f2.g.position.set(.1,0,.78);M.f2.g.rotation.y=Math.PI;
  M.mae.n.pose(o.mae||'sentado',t);M.f1.n.pose(o.f1||'sentado',t);M.f2.n.pose(o.f2||'comendo',t);
  M.tig.position.set(.1,.025,.5);M.rac.position.set(.1,0,.5)};
// ---------- GANCHO
add(1,{w:'qua',p:[-.5,.95,1.4],l:[0,1.55,-3.2],fov:50,t:1.1,exp:1.0});
add(2,{w:'cor',p:[0,1.4,-6.5],l:[0,1.4,-12],fov:42,t:.5,exp:.55,setup:(M)=>{M.n.bater(.34)}});
// ---------- CHEGADA
add(3,{w:'fac',semPo:true,p:[0,1.6,-4],l:[0,5.5,-25],fov:62,t:2,setup:(M)=>{M.n.janela.visible=true;M.car.g.visible=false;M.car.n.farois(false)}});
add(4,{w:'fac',semPo:true,p:[0,2.0,-12],l:[-2.6,9.2,-25],fov:34,t:2.4,setup:(M)=>{M.n.janela.visible=true;M.n.janela.material.color.setHex(0x7fa6ff);M.car.g.visible=false}});
add(5,{w:'fac',semPo:true,p:[0,1.7,-8],l:[3.2,4.6,-12],fov:50,t:3.1,setup:(M)=>{M.n.janela.visible=true;M.car.g.visible=false}});
add(6,{w:'fac',semPo:true,p:[0,1.5,-15.2],l:[0,1.5,-18],fov:60,t:1.2,setup:(M)=>{M.car.g.visible=false}});
add(7,{w:'fac',semPo:true,p:[0,1.6,-20.5],l:[0,1.9,-25],fov:55,t:1.9,exp:1.6,setup:(M)=>{M.car.g.visible=false}});
add(8,{w:'fac',semPo:true,p:[.2,1.55,-23.3],l:[0,1.4,-25],fov:55,t:1.5,exp:1.5,lant:true,lantI:9,setup:(M,H)=>{M.car.g.visible=false;M.n.portas(.12);HD(H,.05,-.2,-.5,.1)}});
add(9,{w:'fac',semPo:true,p:[0,1.6,-21.8],l:[0,1.5,-26],fov:60,t:1.5,exp:1.3,lant:true,lantI:12,setup:(M)=>{M.car.g.visible=false;M.n.portas(.7)}});
// ---------- LANTERNA E CACHORROS
add(10,{w:'rec',p:[.95,1.45,-4.6],l:[1.02,.85,-5.7],fov:62,t:1.1,exp:1.3,setup:(M,H)=>{M.n.d3.position.z=-5.4;HD(H,.1,-.28,-.5,.3)}});
add(11,{w:'rec',p:[0,1.6,3],l:[-.3,1.2,-4],fov:70,lant:true,t:1.1,setup:(M,H)=>{M.n.d3.position.z=-5.7;HE(H,-.1,-.2,-.38,.15)}});
add(12,{w:'rec',p:[-1.2,1.5,.2],l:[-3,.4,-3],fov:72,lant:true,lantI:14,t:1.6,setup:(M,H)=>{DOGS(M,1.6)}});
add(13,{w:'rec',p:[-1.9,.45,-2.5],l:[-2.9,.05,-2.5],fov:40,lant:true,lantI:8,t:1.6,setup:(M)=>{DOGS(M,1.6)}});
add(14,{w:'rec',p:[-2.4,.9,-.7],l:[-3,.35,-3],fov:62,lant:true,lantI:9,t:1.8,setup:(M)=>{DOGS(M,1.8)}});
add(15,{w:'rec',p:[-3.0,.55,-1.7],l:[-3,.38,-3],fov:44,lant:true,lantI:7,t:1.8,setup:(M)=>{DOGS(M,1.8)}});
add(16,{w:'rec',p:[-2.3,.55,-2.0],l:[-2.9,.17,-2.5],fov:44,lant:true,lantI:7,t:2.1,setup:(M)=>{DOGS(M,2.1,{f2:'comendo'})}});
add(17,{w:'rec',p:[-1.0,.8,-3.0],l:[-3,.55,-3.0],fov:46,lant:true,lantI:9,t:2.3,setup:(M)=>{DOGS(M,2.3,{mae:'pe'})}});
// ---------- ESPERA
add(18,{w:'rec',p:[.4,1.3,-3.1],l:[1.9,.35,-5.2],fov:64,t:1.2,exp:1.3,setup:(M)=>{M.n.puxar(0)}});
add(19,{w:'rec',p:[-.4,1.6,-2.6],l:[.15,.5,-4.1],fov:62,t:1.2,setup:(M,H)=>{M.n.puxar(1);HD(H,.12,-.22,-.45,.2)}});
add(20,{w:'rec',p:[.4,1.3,-3.6],l:[0,2.0,-7.9],fov:46,t:1.4,exp:1.5,setup:(M)=>{M.n.hora(20);M.n.puxar(1)}});
add(21,{w:'rec',p:[.2,1.65,-1.2],l:[-4,1.5,-3],fov:68,t:1.1,chuvaJanela:true,setup:(M)=>{M.n.puxar(1)}});
add(22,{w:'rec',p:[-1.8,1.8,-4.4],l:[0,2.15,-7.95],fov:34,t:1.4,exp:1.8,setup:(M)=>{M.n.hora(21);M.n.puxar(1)}});
add(23,{w:'rec',p:[0,1.45,-4.6],l:[-.35,1.06,-6.05],fov:48,t:1.3,setup:(M)=>{M.n.puxar(1)}});
add(24,{w:'rec',p:[.15,1.15,-4.1],l:[0,1.95,-7.9],fov:52,t:1.4,exp:1.5,setup:(M)=>{M.n.hora(22.5);M.n.puxar(1)}});
add(25,{w:'rec',p:[-.9,1.3,-1.4],l:[-1.0,0,.4],fov:55,t:1.5});
add(26,{w:'rec',p:[.15,1.2,-4.1],l:[0,2.15,-7.95],fov:22,t:1.6,exp:1.9,setup:(M)=>{M.n.hora(24);M.n.puxar(1)}});
// ---------- A BATIDA
add(27,{w:'cor',p:[0,1.6,6],l:[0,1.4,-12],fov:55,t:1.0,setup:(M)=>{M.n.bater(-1)}});
add(28,{w:'cor',p:[0,1.5,1.5],l:[0,1.2,-12],fov:40,t:1.0,setup:(M)=>{M.n.bater(.32)}});
add(29,{w:'rec',p:[0,1.6,-3],l:[0,1.5,8],fov:70,lant:true,t:1.0,setup:(M,H)=>{M.n.puxar(1);HE(H)}});
add(30,{w:'cor',p:[0,1.5,11],l:[0,1.4,-8],fov:68,lant:true,t:1.3,setup:(M,H)=>{M.n.bater(-1);HE(H,-.12,-.18,-.4,.35)}});
add(31,{w:'cor',p:[0,1.5,-2.5],l:[.85,.55,-7],fov:60,lant:true,t:1.3,setup:(M)=>{M.n.bater(-1)}});
add(32,{w:'cor',p:[-.25,1.4,-8.8],l:[0,1.25,-12],fov:42,lant:true,t:1.3,setup:(M)=>{M.n.bater(-1)}});
add(33,{w:'cor',p:[.32,1.25,-11.5],l:[.41,1.05,-12],fov:50,lant:true,lantI:14,t:1.3,setup:(M,H)=>{M.n.fim(0);HD(H,.0,-.13,-.42,.08)}});
add(34,{w:'cor',p:[.5,1.4,-9.5],l:[0,1.2,-12.8],fov:55,lant:true,lantI:25,t:1.3,setup:(M)=>{M.n.fim(.25)}});
// ---------- A APARIÇÃO
add(35,{w:'qua',p:[0,1.5,2.4],l:[0,1.9,-3.5],fov:50,t:1.2});
add(36,{w:'qua',p:[0,1.5,1.5],l:[-1.4,.6,-1.0],fov:70,t:1.2,setup:(M)=>{M.ap.g.visible=false}});
add(37,{w:'qua',p:[0,1.55,1.5],l:[0,1.5,-3],fov:50,t:1.2});
add(38,{w:'qua',p:[0,1.55,.9],l:[0,1.4,-2.7],fov:40,lant:true,t:1.2,setup:(M,H)=>{HE(H,-.1,-.2,-.4,.2)}});
add(39,{w:'qua',p:[0,1.55,.5],l:[0,1.5,-2.7],fov:48,lant:true,t:1.2,setup:(M)=>{M.ap.n.cabeca.rotation.y=-.9}});
add(40,{w:'qua',p:[0,1.62,-1.1],l:[0,1.6,-2.7],fov:36,lant:true,t:1.2,setup:(M)=>{M.ap.n.cabeca.rotation.y=-1.9}});
add(41,{w:'qua',p:[0,1.5,.3],l:[0,.55,-2.7],fov:50,lant:true,t:1.2});
add(42,{w:'qua',p:[0,.7,-1.2],l:[0,.05,-2.7],fov:46,lant:true,t:1.2});
add(43,{w:'qua',p:[0,1.4,.3],l:[0,.3,-2.5],fov:62,lant:true,t:1.2,setup:(M,H)=>{HE(H,-.03,-.12,-.32,.35)}});
add(44,{w:'qua',p:[0,.5,-1.3],l:[0,.08,-2.5],fov:50,lant:true,t:1.2,setup:(M)=>{M.ap.g.rotation.y=0}});
add(45,{w:'qua',p:[0,1.0,-.7],l:[0,0,-1.6],fov:55,lant:true,t:1.2,setup:(M,H)=>{M.ap.g.rotation.y=0}});
add(46,{w:'qua',p:[0,1.7,-.5],l:[0,0,-1.3],fov:60,lant:true,t:1.2,setup:(M,H)=>{M.ap.g.rotation.y=0;M.ap.g.position.z=-2.7;
  const T=H.THREE;const tx=H.textura(256,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,.92)');gr.addColorStop(1,'rgba(0,0,0,0)');g.filter='blur(14px)';g.fillStyle=gr;g.beginPath();g.moveTo(w*.36,0);g.lineTo(w*.64,0);g.lineTo(w*.9,h);g.lineTo(w*.1,h);g.fill()});
  if(!M.sombra){M.sombra=new T.Mesh(new T.PlaneGeometry(1.4,3.4),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));M.sombra.rotation.x=-Math.PI/2;M.sombra.position.set(0,.014,-.6);M.s.add(M.sombra)}M.sombra.visible=true}});
add(47,{w:'qua',p:[-.4,1.5,-.8],l:[.5,1.2,3],fov:70,lant:true,t:1.2,setup:(M)=>{M.ap.g.visible=false;M.n.porta(1)}});
add(48,{w:'qua',p:[0,1.5,.2],l:[0,1.3,3.3],fov:64,lant:true,lantI:60,exp:1.4,t:1.2,setup:(M)=>{M.ap.g.visible=false;M.n.porta(1)}});
add(49,{w:'qua',p:[0,1.58,-.4],l:[0,1.6,1.9],fov:50,lant:true,t:1.2,setup:(M)=>{M.n.porta(1);M.ap.g.position.set(0,0,1.9);M.ap.g.rotation.y=Math.PI}});
add(50,{w:'qua',p:[0,1.6,1.2],l:[0,1.58,1.9],fov:34,lant:true,t:1.2,setup:(M)=>{M.n.porta(1);M.ap.g.position.set(0,0,1.9);M.ap.g.rotation.y=Math.PI;M.ap.n.rosto({boca:1,sorriso:0})}});
add(51,{w:'qua',p:[0,1.5,1.35],l:[0,1.5,1.9],fov:30,lant:true,t:1.2,setup:(M)=>{M.n.porta(1);M.ap.g.position.set(0,0,1.9);M.ap.g.rotation.y=Math.PI;M.ap.n.rosto({boca:.3,sorriso:1})}});
add(52,{w:'qua',p:[0,1.5,-.2],l:[0,1.5,1.9],fov:50,lant:true,lantI:6,exp:.5,t:1.2,setup:(M)=>{M.n.apagao(true);M.n.porta(1);M.ap.g.visible=false}});
add(53,{w:'qua',p:[0,1.5,1.2],l:[1.0,.8,-2.4],fov:62,lant:true,t:1.3,setup:(M)=>{M.n.apagao(false);M.ap.g.visible=false}});
// ---------- FIM
add(54,{w:'fac',sil:true,semPo:true,p:[0,1.6,-16.5],l:[0,5,-25],fov:62,t:2.6,setup:(M)=>{M.n.janela.visible=true;M.car.g.visible=false}});
add(55,{w:'fac',sil:true,semPo:true,p:[0,1.7,-11],l:[-2.6,9.2,-25],fov:26,t:2.8,setup:(M)=>{M.n.janela.visible=true;M.car.g.visible=false}});
add(56,{w:'fac',chuvaJanela:true,p:[0,1.4,0],l:[-.9,1.0,-.35],fov:68,t:1.2,exp:1.6,setup:(M,H)=>{M.car.n.porta(.12);M.car.g.visible=true;HD(H,-.05,-.22,-.5,.1)}});
add(57,{w:'fac',chuvaJanela:true,p:[.1,1.35,.2],l:[.3,1.45,-.6],fov:34,t:1.2,setup:(M)=>{M.car.g.visible=true}});
add(58,{w:'fac',p:[.4,1.05,.1],l:[.14,.8,-.55],fov:46,t:1.2,exp:1.6,setup:(M,H)=>{M.car.g.visible=true;HD(H,.12,-.26,-.5,.15);
  if(!M.chave){const T=H.THREE,g=new T.Group(),m=new T.MeshStandardMaterial({color:0xb7b9bd,metalness:.9,roughness:.3});
    const a=new T.Mesh(new T.TorusGeometry(.012,.002,8,16),m);a.position.y=-.02;g.add(a);const b=new T.Mesh(new T.BoxGeometry(.012,.04,.002),m);b.position.y=.02;g.add(b);g.position.set(.15,.8,-.53);M.s.add(g);M.chave=g}
  M.chave.visible=true;M.chave.rotation.z=.3}});
add(59,{w:'fac',sil:true,p:[0,1.4,0],l:[-2.6,8,-25],fov:34,t:1.2,chuvaJanela:true,setup:(M)=>{M.car.g.visible=true;M.n.janela.visible=true;M.n.janela.material.color.setHex(0x7fa6ff)}});
add(60,{w:'fac',sil:true,chuvaJanela:true,p:[0,1.4,0],l:[0,1.3,-3],fov:62,t:1.2,setup:(M,H)=>{M.car.g.visible=true;M.n.janela.visible=true;
  H.mTel.visible=true;H.mTel.position.set(.02,-.12,-.3);H.mTel.rotation.set(1.05,0,0);  if(!M.telaOK){H.mTel.traverse(o=>{if(o.isMesh&&o.material.emissive&&o.material.emissive.getHex()===0x1b2a4a){o.material=new H.THREE.MeshStandardMaterial({color:0x040508,roughness:.12,metalness:.6});}});M.telaOK=true}}});
