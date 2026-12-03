// ===== EPISÓDIO 2 — O PREÇO DA AJUDA — ancorado em TLA (prep4.py) =====
const C_=n=>TLA[n],W_=TLA.walks;
function wkPose(name,t,side,sc=1){const w=W_[name];const x=lin(w.x0,w.x1,w.t0,w.t1,t);return wk(w.who,x-w.x0,w.amp,side,sc)}
function wkX(name,t){const w=W_[name];return lin(w.x0,w.x1,w.t0,w.t1,t)}
function seqKeys(items){const K=[];items.forEach((it,i)=>{const c=C_(it.c);const start=i===0?(it.start!==undefined?it.start:c.t0-.15):(C_(items[i-1].c).t1+c.t0)/2+.025;
  const end=i===items.length-1?(it.end!==undefined?it.end:c.t1+.4):((c.t1+C_(items[i+1].c).t0)/2-.025);K.push([start,it.x,it.y,it.z0]);K.push([end,it.x,it.y,it.z1])});return K}
// ---------- extras de cenário ----------
function toolRack(){
  [[560,-.1,'pa'],[600,-.04,'pica'],[646,.05,'pa'],[690,.1,'pica']].forEach(([x,a,k])=>{ctx.save();ctx.translate(x,1648);ctx.rotate(a);ink(P2('M0 0 L0 -300'),9,'#6d4a28');
    if(k==='pa')shape(P2('M-26 -296 Q0 -376 26 -296 Q0 -280 -26 -296 Z'),'#9aa0a8');else shape(P2('M-60 -304 Q0 -330 60 -304 Q0 -318 -60 -304 Z'),'#6a707a');ctx.restore()});
  shape(rr(420,1590,60,60,6),'#c0392b');ink(P2('M426 1590 Q450 1550 474 1590'),4);
  shape(poly([[300,1600],[430,1590],[410,1650],[320,1652]]),'#d0a02c');shape(ell(450,1648,18,18),'#2a2a30');shape(ell(840,1640,34,10),'#3a3f48');ink(P2('M810 1640 Q840 1600 870 1640'),5,'#3a3f48')}
function escavadeira(t,x,y,sc=1.2){
  ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);
  shape(rr(-150,-52,300,52,26),'#2d2f36');for(let k=0;k<7;k++)shape(ell(-110+k*37,-26,11,11),'#4a4d55',{ink:INKW()*.4});
  shape(rr(-120,-140,230,92,8),'#e8b53a');shape(rr(-40,-226,110,92,8),'#e8b53a');shape(rr(-26,-212,78,62,4),'#9fc7e8',{noShade:1});shape(rr(-132,-118,40,70,6),'#6d6f76');
  ctx.translate(86,-150);ctx.rotate((-38+Math.sin(t*.55)*9)*D2R);shape(cap(0,0,230,0,18,14),'#e8b53a');
  ctx.translate(230,0);ctx.rotate((78+Math.sin(t*.55+1.2)*16)*D2R);shape(cap(0,0,150,0,13,11),'#e8b53a');
  ctx.translate(150,0);ctx.rotate((10+Math.sin(t*.55+2.4)*25)*D2R);shape(P2('M0 -26 L66 -10 L56 30 L0 36 Z'),'#6a707a');ctx.restore()}
function workersLeaving(t){TLA.leave.forEach(([ty,x0,v],i)=>{const x=x0-v*(t-TLA.s2_0);if(x<-250||x>3200)return;
  drawChar(ty,wk(ty,x-x0,.85,.8,.68),{mc:.1,look:[-1,.2],turn:-.5,open:.85},{x,y:1584+i*3,dir:-1,t,scale:.68,seed:6+i})})}
function workersArriving(t){TLA.arrive.forEach(([ty,x0,v],i)=>{const x=x0+v*(t-TLA.s3_0+14);if(x<-250||x>3000)return;
  drawChar(ty,wk(ty,x-x0,.85,.8,.68),{mc:.1,look:[1,.2],turn:.5,open:.9},{x,y:1584+i*3,dir:1,t,scale:.68,seed:9+i})})}
// ---------- CENA 1: SALA (terça, noite) ----------
const SL_CAM=(()=>{const M1=C_('M1'),M2=C_('M2'),P1=C_('P1'),F1=C_('F1'),P3=C_('P3'),S0=C_('S0');
 return [[0,1190,1340,3.1],[1.3,1190,1340,3.2],[M1.t0+1.0,1050,1250,1.15],[M1.t1+.1,1050,1250,1.2]].concat(seqKeys([
  {c:'P1',x:1290,y:1200,z0:2.3,z1:2.45},{c:'M2',x:905,y:1100,z0:2.35,z1:2.5,end:M2.t1+.05}]),
  [[M2.t1+.5,1450,1250,1.0],[F1.t0-.5,1450,1250,1.0]],
  seqKeys([{c:'F1',x:1150,y:1480,z0:1.5,z1:1.6,start:F1.t0-.3},{c:'P2',x:1290,y:1330,z0:2.2,z1:2.35},{c:'F2',x:1290,y:1470,z0:2.4,z1:2.55},{c:'P3',x:1290,y:1200,z0:2.4,z1:2.6,end:P3.t1+.1}]),
  [[S0.t0+.4,1180,1230,1.5],[TLA.s1_end+.2,1180,1230,1.55]])})();
function salaMesa2(t){
  shape(P2('M740 1330 L1290 1330 L1330 1392 L700 1392 Z'),'#a9764a');shape(rr(712,1438,606,120,4),'#6e4a2c');ink(P2('M1010 1450 L1010 1550'),3);
  shape(rr(960,1480,40,10,3),'#c9a45c',{noShade:1,ink:INKW()*.4});shape(rr(1022,1480,40,10,3),'#c9a45c',{noShade:1,ink:INKW()*.4});shape(rr(724,1438,34,202,6),'#7a5230');shape(rr(1272,1438,34,202,6),'#7a5230');
  fillp(P2('M770 1334 L1270 1334 L1300 1380 L740 1380 Z'),'#e8d5b5',.9);
  [[860,1360],[1000,1356],[1100,1360]].forEach(([x,y])=>{shape(ell(x,y,46,12),'#f4efe0');shape(ell(x,y,28,8),'#e0d8c4',{noShade:1,ink:INKW()*.3})});
  shape(rr(930,1340,44,18,6),'#c8924e');shape(rr(1215,1318,30,52,6),'#a6d4ee');
  shape(P2('M1030 1346 Q1030 1388 1080 1390 Q1130 1388 1130 1346 Z'),'#e9e0c8');shape(ell(1080,1346,50,9),'#d9a35c');
  for(let k=0;k<3;k++){ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=4;ctx.lineCap='round';const x=1050+k*28,s=t*1.2+k;ctx.beginPath();ctx.moveTo(x,1334);ctx.bezierCurveTo(x-8+Math.sin(s)*6,1312,x+8,1296,x+Math.sin(s)*8,1270);ctx.stroke()}
  // pasta de currículos amassada sobre a mesa
  ctx.save();ctx.translate(1185,1364);ctx.rotate(.08);shape(rr(-46,-12,92,24,3),'#b08a52');ink(poly([[-30,-12],[-14,-2],[10,-10],[34,-4]]),2,'#6b5330');shape(poly([[-40,-12],[-30,-26],[-6,-30],[14,-22],[34,-12]]),'#f1ead2',{noShade:1,ink:INKW()*.5});ctx.restore();
  ctx.save();ctx.translate(-425,0);shape(rr(1186,1338,52,10,4),'#3a2a22');shape(rr(1208,1250,8,92,3),'#3a2a22');shape(P2('M1160 1255 L1264 1255 L1238 1190 L1186 1190 Z'),'#f4c97a',{noShade:1});ctx.restore()}
function salaExtras(){
  shape(rr(1480,1440,230,120,6),'#6b4a30');shape(rr(1482,1560,26,90,4),'#4a3524');shape(rr(1682,1560,26,90,4),'#4a3524');
  shape(rr(1500,1290,190,150,12),'#3a3a40');fillp(rr(1514,1304,120,122,8),'#15181f');ink(P2('M1560 1290 L1530 1230 M1620 1290 L1650 1230'),4,'#2a2a2a');
  ctx.save();ctx.translate(1570,1130);ctx.rotate(-.04);DESENHO_V=1;drawDesenho(150,116);ctx.restore();rect(1555,1066,32,12,'#e8d9b0',.8);
  fillp(poly([[860,1812],[960,1806],[980,1856],[870,1864]]),'#f4ecd6');ink(P2('M876 1830 L930 1826 M882 1844 L950 1838'),3,'#d9694f');ink(P2('M900 1850 Q920 1830 940 1850'),3,'#5b8ec9');
  [['#d9694f',1010],['#5b8ec9',1025],['#f2b631',1040],['#7fb069',1055]].forEach(([c,x],i)=>shape(rr(x,1826+i*3,36,8,3),c,{noShade:1,ink:INKW()*.4}));
}
function chairPai(){shape(rr(1215,1130,170,360,14),'#6b4a30');shape(rr(1235,1150,130,150,10),'#7a5638');shape(rr(1205,1440,200,30,8),'#5a3d28');shape(rr(1215,1470,18,170,5),'#5a3d28');shape(rr(1370,1470,18,170,5),'#5a3d28')}
function luciaPeek(t){
  const M2=C_('M2');const u=sstep((t-TLA.luc0)/.4),v=1-sstep((t-(TLA.luc1-.4))/.4);const dop=.62*u*v;DOOR_OVR=dop;return dop}
function salaN(t){
  let [X,Y,z]=camAt(SL_CAM,t);if(CAMO){[X,Y,z]=CAMO}
  cam.shx=Math.sin(t*.9)*2;cam.shy=Math.cos(t*.7)*1.6;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#1a1226';ctx.fillRect(0,0,W,H);
  LIGHT.dx=.75;LIGHT.dy=-.35;LIGHT.rim='#ffc27a';LIGHT.rimA=.8;LIGHT.shade='#2a2144';LIGHT.shadeAmt=.5;
  setCam(X,Y,z);SALA_CLOCK=[8,40];DESENHO_V=2;const dop=luciaPeek(t);salaWorld(t);
  if(dop>.2){const dw=208*(1-.72*dop);ctx.save();ctx.beginPath();ctx.rect(1746+dw,760,208-dw,808);ctx.clip();
    const k=sstep((t-TLA.luc0)/.5);drawChar('lucia',{side:.3,aL1:6,aL2:20,aR1:-4,aR2:14},F_('lucia',t,[[0,{look:[-1,.1],mc:-.3,open:.9,turn:-.7,tilt:.2}],[TLA.luc1,{look:[-1,.2],mc:-.5,turn:-.7,tilt:.3}]]),{x:lerp(1960,1915,k),y:1625,dir:-1,t,seed:7});ctx.restore()}
  salaExtras();
  const M1=C_('M1'),M2=C_('M2'),P1=C_('P1'),F1=C_('F1'),P2=C_('P2'),F2=C_('F2'),P3=C_('P3'),S0=C_('S0');
  // MÃE: em pé atrás da mesa, servindo (desfocada no gancho e ganha foco)
  const maeDraw=()=>{const fk=[[0,{look:[1,.1],mc:.8,open:.9,turn:.5,tilt:-.2}],[M2.t0,{look:[1,.1],mc:.8,open:.95,turn:.5}],[M2.t1,{look:[1,.1],mc:.6,turn:.5}],[F1.t0,{look:[.6,.5],mc:.8,turn:.3}],[P2.t0,{look:[.2,.7],mc:.9,turn:0}],[P3.t0,{look:[1,.1],mc:.8,turn:.5}],[S0.t1,{look:[1,.1],mc:.7,turn:.5}]];
    let P={side:.2,aL1:8,aL2:12,holdR:'concha',itemFront:1,aR1:42+Math.sin(t*1.2)*3,aR2:54};P=gest('mae',t,P,.5);drawChar('mae',P,F_('mae',t,fk),{x:880,y:1640,dir:1,t,seed:2})};
  if(t<M1.t0+.9){const kf=sstep((t-(M1.t0-.2))/.8);
    ctx.save();ctx.globalAlpha=1;const bl=()=>{ctx.translate(W/2+cam.shx,SCREEN_FY+cam.shy);ctx.scale(cam.z,cam.z);ctx.translate(-cam.x,-cam.y);maeDraw()};
    if(kf<1)fgBlur(bl);ctx.restore();if(kf>0){const sv=ctx;ctx=BCTX;BCTX.setTransform(1,0,0,1,0,0);BCTX.clearRect(0,0,W,H);setCam(X,Y,z);maeDraw();ctx=sv;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=kf;ctx.drawImage(BV,0,0);ctx.restore();setCam(X,Y,z)}}
  else maeDraw();
  chairPai();
  const paiBlk=(()=>{const fk=[[0,{look:[-1,.6],mc:.1,open:.8,turn:-.3,tilt:.2}],[M1.t0+1,{look:[-1,.2],mc:.3,open:.85,turn:-.6,tilt:.2}],[P1.t0,{look:[-1,.2],mc:.2,open:.9,turn:-.7,tilt:.4,sweat:.4}],[M2.t0,{look:[-.6,.7],mc:-.3,tilt:.5,open:.8,turn:-.5}],[M2.t1,{look:[0,.9],mc:-.6,tilt:.6,open:.7,turn:-.2}],[F1.t0,{look:[-1,.4],mc:.5,tilt:-.2,open:.9,turn:-.6}],[P2.t0,{look:[-1,.6],mc:.6,tilt:-.3,browL:2,browR:2,turn:-.6}],[F2.t1,{look:[-1,.3],mc:.2,tilt:.2,turn:-.6}],[P3.t0,{look:[-1,.3],mc:.2,tilt:.3,turn:-.7}],[S0.t0+.3,{look:[-1,.1],mc:-.2,tilt:.6,browL:3,browR:3,open:1,turn:-.8}],[S0.t1,{look:[-1,0],mc:-.1,tilt:.5,turn:-.8}]];
   const lean=sstep((t-(F1.t0+1.2))/.5)*(1-sstep((t-(F2.t1+.2))/.6))*8;
   let P={side:.55,noLegs:1,by:165,aR1:4,aR2:92,aL1:-25,aL2:30,lean,head:t>M2.t0&&t<F1.t0?8:0};
   if(speaking('pai',t))P.head+=2*Math.sin(t*3);
   return drawChar('pai',P,F_('pai',t,fk),{x:1290,y:1640,dir:-1,t,seed:3,deferArms:true})})();
  salaMesa2(t);paiBlk();
  // FILHO: desenha no chão, levanta e mostra o desenho
  {const fw=W_.filho_s1;let x,y=1800,P;const rise=sstep((t-(fw.t0-.9))/.8);
   const sit={side:.4,lean:26+Math.sin(t*1.6)*4,lL1:88,lL2:2,lR1:88,lR2:2,fL:55,fR:55,aL1:34,aL2:30,aR1:70+Math.sin(t*3.4)*8,aR2:28,holdR:'giz',itemFront:1,head:20,seed:4};
   if(t<fw.t0){x=700;P=t<fw.t0-.9?sit:mixPose(sit,{side:.3,aR1:62,aR2:85,holdR:'desenho',itemFront:1},rise)}
   else{x=wkX('filho_s1',t);const walking=t<fw.t1;y=lerp(1800,1765,sstep((t-fw.t0)/1.2));P=walking?Object.assign(wkPose('filho_s1',t,.5),{holdR:'desenho',itemFront:1,aR1:52,aR2:78}):{side:.3,holdR:'desenho',itemFront:1,aR1:64,aR2:88}}
   const fk=[[0,{mc:.8,look:[1,.9],open:1,blush:.6,turn:0}],[fw.t0-.9,{mc:.9,look:[1,.3],blush:.8,turn:.5}],[F1.t0,{mc:1,look:[1,.1],open:1.1,browL:3,browR:3,blush:1,turn:.7}],[P2.t0,{mc:.7,look:[1,.2],blush:1,turn:.6}],[F2.t0,{mc:.6,look:[1,.1],open:1.1,blush:1,turn:.6}],[P3.t0,{mc:.5,look:[1,0],turn:.6}]];
   drawChar('filho',P,F_('filho',t,fk),{x,y,dir:1,t,seed:4})}
  const q1=[735,1262,800,1262,1100,1640,500,1640];rays([q1],'#ffc46a',.34,t);dust(q1,34,21,t);
  const q2=[700,1130,980,1130,1130,1580,520,1700];rays([q2],'#9db8ff',.16,t);dust(q2,26,5,t,'#cfe0ff');
  ctx.setTransform(1,0,0,1,0,0);ambient('#6d6190',.55,[{x:790,y:1230,r:760,col:'#ffb35c',a:.62},{x:840,y:900,r:520,col:'#6f8cff',a:.12},{x:1250,y:1200,r:500,col:'#ffbe6a',a:.18}],t);DOOR_OVR=null}
// ---------- CENA 2 e 3: OBRA ----------
const OB2_CAM=(()=>{const s=TLA.s2_0,S1=C_('S1'),S2=C_('S2'),S3=C_('S3'),C1=C_('C1');
 return [[s,1050,1000,.7],[s+.9,980,1080,1.1],[C1.t0-.2,980,1085,1.4]].concat(seqKeys([
  {c:'C1',x:1060,y:1085,z0:1.7,z1:1.95,start:C1.t0-.1},{c:'P4',x:800,y:1090,z0:2.2,z1:2.3},{c:'C2',x:1090,y:1085,z0:2.25,z1:2.45},{c:'P5',x:800,y:1090,z0:2.3,z1:2.4},{c:'C3',x:1090,y:1085,z0:2.3,z1:2.5},
  {c:'S1',x:800,y:1110,z0:2.4,z1:2.15},{c:'C4',x:1090,y:1085,z0:2.3,z1:2.45},{c:'P6',x:800,y:1085,z0:2.8,z1:3.1},{c:'C5',x:1090,y:1085,z0:2.3,z1:2.5},
  {c:'S2',x:800,y:1085,z0:3.0,z1:3.2},{c:'P7',x:800,y:1090,z0:2.4,z1:2.5},{c:'C6',x:1090,y:1085,z0:2.4,z1:2.55},{c:'S3',x:800,y:1130,z0:2.2,z1:1.95,end:TLA.s2_end+.3}]))})();
const OB3_CAM=(()=>{const s=TLA.s3_0,W1=C_('W1'),W2=C_('W2'),W3=C_('W3'),W4=C_('W4');
 return [[s,1100,1050,1.0],[C_('C7').t0-.15,980,1090,1.5]].concat(seqKeys([
  {c:'C7',x:1100,y:1085,z0:1.9,z1:2.1,start:C_('C7').t0-.1},{c:'P8',x:840,y:1085,z0:2.5,z1:2.9},{c:'C8',x:1100,y:1085,z0:2.3,z1:2.45},{c:'P9',x:840,y:1085,z0:2.4,z1:2.55},{c:'C9',x:1100,y:1085,z0:2.3,z1:2.45},
  {c:'W1',x:1200,y:1080,z0:1.4,z1:1.1},{c:'W2',x:790,y:1420,z0:3.2,z1:3.4},{c:'W3',x:1400,y:1050,z0:.62,z1:.62},{c:'W4',x:1470,y:1075,z0:3.0,z1:3.4,end:TLA.end+.3}]))})();
function obra2(t,scene){
  SUNP=scene===2?1:0;const p=SUNP;
  let [cx,cy,z]=camAt(scene===2?OB2_CAM:OB3_CAM,t);if(CAMO){[cx,cy,z]=CAMO}cy+=50;
  ctx.setTransform(1,0,0,1,0,0);LIGHT.dx=lerp(-.85,.85,p);LIGHT.dy=-.4;LIGHT.rim=p<.5?'#ffe2a8':'#ffb070';LIGHT.rimA=.85;LIGHT.shade=p<.5?'#4a4a78':'#4a2f5e';LIGHT.shadeAmt=.4;
  cam.shx=Math.sin(t*1.7)*1.2;cam.shy=Math.cos(t*1.3)*1.0;setCam(cx,cy,z);
  const [sx,sy]=obraSky(t);obraStructure(t);obraGround(t,p);obraProps(t,p);toolRack();escavadeira(t,scene===3?2480:2640,1650,scene===3?1.25:1.1);HAND_DIRT=.8;
  const C1=C_('C1'),P4=C_('P4'),C2=C_('C2'),P5=C_('P5'),C3=C_('C3'),C4=C_('C4'),P6=C_('P6'),C5=C_('C5'),P7=C_('P7'),C6=C_('C6'),S1=C_('S1'),S2=C_('S2'),S3=C_('S3');
  if(scene===2){workersLeaving(t);
    const pw=W_.pai_s2,s0=TLA.s2_0;const arrived=t>=pw.t1;
    // pai guarda a caixa de ferramentas, limpa o suor e vira para Carlos
    const rel=pw.t1+.9;let P,dir=-1,x=wkX('pai_s2',t);
    if(!arrived){P=Object.assign(wkPose('pai_s2',t,.7),{aL1:5,aL2:14,holdL:'caixa'})}
    else{const cr=Math.sin(clamp((t-pw.t1)/1.2)*Math.PI);const hold=t<rel;
      P={side:.4,holdL:hold?'caixa':null,aL1:hold?lerp(5,24,cr):10,aL2:hold?lerp(14,30,cr):14,lL1:50*cr,lR1:50*cr,lL2:-80*cr,lR2:-80*cr,lean:14*cr,head:-6*cr};
      if(t>rel+.3&&t<rel+1.5){const u=Math.sin(clamp((t-rel-.3)/1.2)*Math.PI);P.aL1=lerp(10,44,u);P.aL2=lerp(14,128,u);P.head=-8*u}
      if(t>=rel+.3)dir=1}
    if(t>=rel){shape(rr(x-130,1668,104,50,6),'#c0392b');shape(rr(x-130,1668,104,14,4),'#8f2a20',{noShade:1,ink:INKW()*.5});ink(P2('M'+(x-110)+' 1668 Q'+(x-78)+' 1640 '+(x-46)+' 1668'),5,'#3a3a40')}
    P=gest('pai',t,P,.4);if(dir===1&&t>=rel+1.5)P.lean=(P.lean||0)+(sstep((t-P6.t0)/.4)*-4)+(t>S3.t0?10:0),P.head=(P.head||0)+(t>S3.t0?14:0);
    const fk=[[s0,{look:[-1,.6],mc:-.6,tilt:.2,open:.55,turn:-.3,sweat:1,dirt:1}],[rel+.3,{look:[1,.1],mc:-.5,tilt:.3,open:.65,turn:.5,sweat:1,dirt:1}],[C1.t0,{look:[1,.1],mc:-.4,tilt:.5,open:.8,turn:.6,sweat:1,dirt:1}],[P4.t0,{look:[1,0],mc:-.4,tilt:.6,browL:-2,browR:-2,open:.9,turn:.7,sweat:1,dirt:1}],[C2.t0,{look:[1,0],mc:-.3,tilt:.5,turn:.6,sweat:1,dirt:1}],[P5.t0,{look:[1,.1],mc:-.3,tilt:.4,open:.9,turn:.7,sweat:1,dirt:1}],[C3.t1,{look:[.2,.95],mc:-.7,tilt:-.4,open:.65,turn:.1,sweat:1,dirt:1}],[S1.t1-.1,{look:[.2,.95],mc:-.7,tilt:-.4,turn:.1,sweat:1,dirt:1}],[C4.t0+.4,{look:[1,0],mc:-.4,tilt:.2,open:1,turn:.6,sweat:1,dirt:1}],[P6.t0,{look:[1,0],mc:-.5,tilt:.9,browL:-4,browR:-4,open:1.05,turn:.8,sweat:1,dirt:1}],[C5.t0,{look:[1,0],mc:-.4,tilt:.8,browL:-3,open:1,turn:.7,sweat:1,dirt:1}],[S2.t0,{look:[1,0],mc:-.5,tilt:.9,browL:-4,browR:-4,open:1.1,turn:.8,sweat:1,dirt:1}],[P7.t0,{look:[.8,.2],mc:-.7,tilt:.3,open:.85,turn:.5,sweat:1,dirt:1}],[S3.t0,{look:[.1,.95],mc:-.8,tilt:-.5,open:.65,turn:.1,sweat:1,dirt:1}],[TLA.s2_end,{look:[0,.95],mc:-.9,tilt:-.6,open:.6,turn:0,sweat:1,dirt:1}]];
    drawChar('pai',P,F_('pai',t,fk),{x:arrived?790:x,y:1700,dir,t,seed:3});
    // Carlos chega falando, tranquilo
    const cw=W_.carlos_s2;const cx=wkX('carlos_s2',t);const walking=t<cw.t1;
    let CP=walking?Object.assign(wkPose('carlos_s2',t,.7),{aL1:6,aL2:12}):gest('carlos',t,{side:.35,aL1:8,aR1:-4},.5);
    const ck=[[s0,{look:[-1,.1],mc:.8,open:1,turn:-.4}],[C1.t0,{look:[-1,0],mc:.8,browL:3,browR:3,turn:-.5}],[S1.t0,{look:[-1,.3],mc:.5,tilt:-.2,turn:-.5}],[C4.t0,{look:[-1,0],mc:.7,browL:2,browR:2,turn:-.5}],[C5.t0,{look:[-1,0],mc:.9,browL:3,turn:-.5}],[S2.t0,{look:[-1,0],mc:.5,tilt:-.1,turn:-.5}],[C6.t0,{look:[-1,0],mc:.8,turn:-.5}]];
    drawChar('carlos',CP,F_('carlos',t,ck),{x:walking?cx:1090,y:1700,dir:-1,t,seed:5})}
  else{workersArriving(t);
    const C7=C_('C7'),P8=C_('P8'),C8=C_('C8'),P9=C_('P9'),C9=C_('C9'),W1=C_('W1'),W2=C_('W2'),W3=C_('W3'),W4=C_('W4');
    const pw=W_.pai_s3,pb=W_.pai_s3b;let px,P;
    if(t<pb.t0){px=wkX('pai_s3',t);const walking=t<pw.t1;P=walking?Object.assign(wkPose('pai_s3',t,.75),{aL1:5,aL2:14}):{side:.3,aL1:5,aL2:14,aR1:-5};P.holdL='pasta';
      if(!walking){P=gest('pai',t,P,.5);if(t>W2.t0){const u=sstep((t-W2.t0)/.5);P.head=14*u;P.lean=4*u;const br=sstep((t-(W2.t1-1.0))/.5)*(1-sstep((t-(W2.t1-.3))/.4));P.head-=22*br;P.lean-=5*br}}}
    else{px=wkX('pai_s3b',t);const walking=t<pb.t1;P=walking?Object.assign(wkPose('pai_s3b',t,.75),{aL1:5,aL2:14,holdL:'pasta'}):{side:.3,aL1:5,aL2:14,holdL:'pasta',head:6}}
    const fk=[[TLA.s3_0,{look:[1,.3],mc:-.4,tilt:.3,open:.8,turn:.5,sweat:.6,dirt:1}],[C7.t0,{look:[1,0],mc:-.3,tilt:.5,open:.9,turn:.6,sweat:.6,dirt:1}],[P8.t0,{look:[1,0],mc:-.2,tilt:.6,open:.95,turn:.7,dirt:1}],[C8.t0,{look:[1,0],mc:-.3,tilt:.4,turn:.6,dirt:1}],[P9.t0,{look:[1,0],mc:-.3,tilt:.5,browL:-2,open:1,turn:.7,dirt:1}],[C9.t0,{look:[1,0],mc:-.4,tilt:.3,turn:.6,dirt:1}],[W1.t0,{look:[1,.1],mc:-.6,tilt:-.2,open:.9,turn:.5,dirt:1}],[W2.t0+.3,{look:[0,.95],mc:-.8,tilt:-.6,open:.65,turn:0,dirt:1}],[W2.t1-.9,{look:[0,.95],mc:-.8,tilt:-.6,open:.7,turn:0,dirt:1}],[W2.t1,{look:[1,.2],mc:-.7,tilt:-.4,open:.9,turn:.5,dirt:1}],[W3.t0+.5,{look:[1,.2],mc:-.8,tilt:-.5,turn:.5,dirt:1}],[W4.t0,{look:[.6,.3],mc:-.9,tilt:-.8,browL:6,browR:6,open:1,turn:.3,dirt:1}],[TLA.end,{look:[1,.2],mc:-1,tilt:-.9,browL:7,browR:7,open:1.05,turn:.2,dirt:1}]];
    drawChar('pai',P,F_('pai',t,fk),{x:px,y:1700,dir:1,t,seed:3});
    // Carlos espera no portão e depois entra na obra
    const cw=W_.carlos_s3;let cxp=1100,cdir=-1,CP;
    if(t>=cw.t0){cxp=wkX('carlos_s3',t);cdir=1;CP=t<cw.t1?Object.assign(wkPose('carlos_s3',t,.8),{aL1:6,aL2:12}):{side:.3}}
    else CP=gest('carlos',t,{side:.35,aL1:8,aR1:-4},.5);
    const ck=[[TLA.s3_0,{look:[-1,.1],mc:.7,turn:-.5}],[C7.t0,{look:[-1,0],mc:.8,browL:2,browR:2,turn:-.5}],[C9.t0,{look:[-1,0],mc:.7,turn:-.5}],[W1.t0,{look:[1,0],mc:.6,turn:.5}]];
    drawChar('carlos',CP,F_('carlos',t,ck),{x:cxp,y:1700,dir:cdir,t,scale:cdir===1?lerp(1,.82,clamp((t-cw.t0)/(cw.t1-cw.t0))):1,seed:5})}
  HAND_DIRT=0;
  if(p<.5){const q=[200,350,420,350,1700,1700,1100,1700];rays([q],'#ffe0a0',.3,t);dust(q,36,31,t)}else{const q=[2700,420,2900,420,1500,1700,1000,1700];rays([q],'#ffb070',.32,t);dust(q,40,32,t,'#ffd7a0')}
  fgBlur(()=>{ctx.globalAlpha=.5;ctx.fillStyle=p>.5?'#2a1f33':'#4a4650';ctx.fillRect(W-86+Math.sin(t*.5)*4,0,56,H)});
  ctx.setTransform(1,0,0,1,0,0);ambient(p>.5?'#c9a6c4':'#e9dcc8',p>.5?.3:.12,[{x:sx,y:sy,r:1500,col:p>.5?'#ff9a58':'#ffd592',a:.2}],t)}
