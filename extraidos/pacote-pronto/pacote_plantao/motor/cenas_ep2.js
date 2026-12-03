// ---- EP2: cenários novos (recep2 = recepção às escuras; corr2 = corredor com portas abertas) ----
function pich(g,txt,x,y,z,ry,w,h,sz,rot){const t=cv(512,256,c=>{c.save();c.translate(256,128);c.rotate(rot||0);c.fillStyle='#7e1218';c.strokeStyle='#7e1218';
  if(!txt){c.lineWidth=14;c.lineCap='round';for(let i=0;i<7;i++){c.beginPath();c.moveTo(-200,-80+i*26);for(let k=1;k<=6;k++)c.lineTo(-200+k*66,-80+i*26+(k%2?-28:28));c.stroke()}}
  else{c.font='italic 900 '+sz+'px Impact,"Arial Black",sans-serif';c.textAlign='center';c.textBaseline='middle';const L=txt.split('\n');
   L.forEach((l,i)=>{const yy=(i-(L.length-1)/2)*sz*1.05;c.fillText(l,0,yy);const tw=c.measureText(l).width||200;for(let k=0;k<9;k++){const dx=(rn()-.5)*tw*.9,y0=yy+sz*.35,len=14+rn()*60;c.fillRect(dx-2,y0,4,len);c.beginPath();c.arc(dx,y0+len,3.2,0,7);c.fill()}})}
  c.restore()});t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,color:0x707070,opacity:.6,depthWrite:false}));m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m}
function mural(g,x,y,z,ry){const t=cv(256,256,c=>{c.fillStyle='#6e5238';c.fillRect(0,0,256,256);c.strokeStyle='#3a2a1a';c.lineWidth=8;c.strokeRect(4,4,248,248);
  for(let i=0;i<9;i++){c.save();c.translate(30+(i%3)*80+rn()*10,34+((i/3)|0)*78+rn()*8);c.rotate((rn()-.5)*.3);c.fillStyle=i%2?'#d9d2bb':'#c9c2a8';c.fillRect(0,0,58,64);c.fillStyle='rgba(60,50,40,.55)';for(let k=0;k<5;k++)c.fillRect(6,10+k*10,40+rn()*8,2);c.fillStyle='#a33';c.beginPath();c.arc(29,3,4,0,7);c.fill();c.restore()}});
  return pn(g,1.2,1.2,tm(0xffffff,t),x,y,z,ry)}
function quarto(){return cv(128,256,c=>{const gr=c.createLinearGradient(0,0,128,0);gr.addColorStop(0,'#101820');gr.addColorStop(1,'#07090c');c.fillStyle=gr;c.fillRect(0,0,128,256);
  c.fillStyle='rgba(90,120,170,.25)';c.fillRect(70,40,40,70);c.fillStyle='#1b2026';c.fillRect(0,196,128,60);c.fillStyle='#4a525a';c.fillRect(14,150,86,8);c.fillRect(14,150,5,52);c.fillRect(95,150,5,52);
  c.fillStyle='#8d8f84';c.fillRect(16,140,60,12);c.fillStyle='#a8a79a';c.fillRect(16,134,18,8);c.fillStyle='#3b4148';c.fillRect(104,70,4,130);c.fillRect(98,70,16,4);c.fillStyle='#1d4a3a';c.fillRect(100,110,12,9)})}
SET.recep2=function(){const o=SET.recep(),g=o.g,n=o.n;
  pich(g,'SAIA\nAGORA',-3.96,1.7,-5.3,Math.PI/2,2,1,120,-.05);
  pich(g,'NÃO DURMA\nAQUI',-2.6,1.55,-7.95,0,1.8,.9,90,.04);
  pich(g,'',2.8,1.6,-7.95,0,1.6,.8,0,-.08);
  mural(g,3.96,1.6,-3.5,-Math.PI/2);
  const wt=cv(256,256,c=>{const gr=c.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#27386b');gr.addColorStop(1,'#101a38');c.fillStyle=gr;c.fillRect(0,0,256,256);
    const mg=c.createRadialGradient(176,70,4,176,70,70);mg.addColorStop(0,'rgba(235,242,255,.95)');mg.addColorStop(.25,'rgba(170,195,255,.35)');mg.addColorStop(1,'rgba(120,150,255,0)');c.fillStyle=mg;c.fillRect(0,0,256,256);
    c.fillStyle='#e8eeff';c.beginPath();c.arc(176,70,15,0,7);c.fill();c.fillStyle='rgba(20,30,60,.55)';[[70,60,60,14],[200,120,70,12],[110,150,80,10]].forEach(([x,y,w,h])=>{c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()});
    c.strokeStyle='#070a12';c.lineWidth=5;c.lineCap='round';[[0,250,40,200,70,190],[40,200,30,160,50,140],[40,200,90,180,120,185],[256,256,230,210,200,200]].forEach(([a,b,x1,y1,x2,y2])=>{c.beginPath();c.moveTo(a,b);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke()});
    c.strokeStyle='rgba(190,210,255,.28)';c.lineWidth=1.5;for(let i=0;i<40;i++){const x=rn()*256,y=rn()*256;c.beginPath();c.moveTo(x,y);c.lineTo(x-6,y+22);c.stroke()}
    c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.5;c.beginPath();c.moveTo(210,256);c.lineTo(188,190);c.lineTo(214,160);c.moveTo(188,190);c.lineTo(150,176);c.stroke()});
  [2,-3].forEach(z=>{pn(g,1.6,1.2,new THREE.MeshBasicMaterial({map:wt}),-3.97,1.8,z,Math.PI/2);const fr=0x2a2118;
    bx(g,.1,.1,1.82,fr,-3.94,2.43,z,1.04);bx(g,.1,.1,1.82,fr,-3.94,1.17,z,1.04);[-.86,.86].forEach(a=>bx(g,.1,1.36,.1,fr,-3.94,1.8,z+a,1.04));
    bx(g,.06,1.2,.05,fr,-3.945,1.8,z);bx(g,.06,.05,1.6,fr,-3.945,1.8,z);bx(g,.22,.06,1.95,0x3a3026,-3.9,1.1,z,1.04);
    bx(g,.03,1.3,.3,0x2c3a3a,-3.92,1.75,z-.7).rotation.x=.05;bx(g,.03,.8,.22,0x263232,-3.92,1.95,z-.52)});

  n.wc2=wch(g,.85,-4.15);n.wc2.rotation.z=1.4;n.wc2.position.y=.35;n.wc2.rotation.y=.4;
  for(let i=0;i<9;i++){const p=bx(g,.3,.005,.21,0xe9e5d6,rn()*2.6-1.3,.012+i*.0004,-3.2-rn()*2.4);p.rotation.y=rn()*3}
  const dw=(x,k)=>{const d=new THREE.Group();d.position.set(x,.9,-5.69);g.add(d);n[k]=d;bx(d,.9,.2,.04,0x4a3c2c,0,0,0,1.03);bx(d,.14,.03,.05,0x9a9a90,0,.02,.04);
    bx(d,.84,.02,.5,0x2a2a28,0,-.08,-.27);[-.42,.42].forEach(a=>bx(d,.02,.14,.5,0x2a2a28,a,-.02,-.27));bx(d,.84,.14,.02,0x2a2a28,0,-.02,-.52);return d};
  const d1=dw(-1,'d1'),d2=dw(0,'d2'),d3=dw(1,'d3');
  for(let i=0;i<4;i++){const p=bx(d1,.3,.008,.21,0xe9e5d6,-.2+i*.05,-.06+i*.008,-.15-i*.03);p.rotation.y=(i-1.5)*.35}
  bx(d1,.16,.014,.014,0x2a3a6a,.27,-.062,-.2).rotation.y=.5;
  for(let i=0;i<6;i++){const p=bx(d2,.3,.008,.21,0xe0dccb,(rn()-.5)*.3,-.06+i*.009,-.2+(rn()-.5)*.1);p.rotation.y=(rn()-.5)*.5}
  bx(d3,.3,.008,.21,0xe0dccb,-.2,-.065,-.18).rotation.y=.2;
  n.lt=new THREE.Group();n.lt.position.set(.1,-.045,-.3);d3.add(n.lt);
  mk(new THREE.CylinderGeometry(.035,.04,.22,10),0x1b1b22,0,0,0,n.lt,1.1).rotation.x=Math.PI/2;mk(new THREE.CylinderGeometry(.05,.035,.05,10),0x777770,0,0,.135,n.lt,1.1).rotation.x=Math.PI/2;
  bx(g,.5,.012,.36,0xdad3b0,-.45,1.06,-5.92).rotation.y=.15;bx(g,.5,.012,.36,0xcfc8a4,-.43,1.07,-5.9).rotation.y=-.1;
  const fic=cv(256,256,c=>{c.fillStyle='#d8cf9f';c.fillRect(0,0,256,256);c.fillStyle='rgba(120,90,40,.25)';for(let i=0;i<30;i++){c.beginPath();c.ellipse(rn()*256,rn()*256,6+rn()*26,4+rn()*18,rn()*3,0,7);c.fill()}
    c.fillStyle='#3b342a';c.font='bold 17px "Courier New",monospace';c.fillText('FICHA DE ADMISSÃO',14,30);c.font='15px "Courier New",monospace';c.fillText('DATA: 03/2014',14,56);for(let k=0;k<7;k++)c.fillRect(14,80+k*18,150+rn()*70,2);
    c.strokeStyle='rgba(150,40,40,.4)';c.lineWidth=4;c.beginPath();c.arc(190,200,34,0,7);c.stroke()});
  const fi=pn(g,.34,.34,tm(0xffffff,fic),.3,1.082,-5.88,0);fi.rotation.x=-Math.PI/2;fi.rotation.z=.2;
  bx(g,.24,.07,.22,0x2b2b2b,1.15,1.085,-5.9,1.05);bx(g,.22,.04,.06,0x222222,1.15,1.14,-5.9,1.05);
  return o};
SET.corr2=function(){const o=SET.corr(),g=o.g,n=o.n,qt=quarto();
  n.sl.forEach(([m,s,z])=>{if(!((s<0&&(z==3||z==-2))||(s>0&&(z==5.5||z==.5))))return;m.visible=false;
    pn(g,.95,2.1,new THREE.MeshBasicMaterial({map:qt,color:0xcccccc}),s*1.49,1.05,z,-s*Math.PI/2);
    const lf=new THREE.Group();lf.position.set(s*1.46,0,z+.475);lf.rotation.y=s*1.2;g.add(lf);bx(lf,.06,2.1,.9,0x6a5a48,0,1.05,-.45,1.03)});
  return o};
