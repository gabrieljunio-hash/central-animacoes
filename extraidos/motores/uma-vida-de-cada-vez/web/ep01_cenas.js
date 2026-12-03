// ===== EPISÓDIO 1 — ÚLTIMA CHANCE (roteiro v2) — tudo ancorado em TLA (prep.py) =====
const C_=n=>TLA[n],W_=TLA.walks;
function wkPose(name,t,side,sc=1){const w=W_[name];const x=lin(w.x0,w.x1,w.t0,w.t1,t);return wk(w.who,x-w.x0,w.amp,side,sc)}
function wkX(name,t){const w=W_[name];return lin(w.x0,w.x1,w.t0,w.t1,t)}
function seqKeys(items){const K=[];items.forEach((it,i)=>{const c=C_(it.c);const start=i===0?(it.start!==undefined?it.start:c.t0-.15):(C_(items[i-1].c).t1+c.t0)/2+.025;
  const end=i===items.length-1?(c.t1+.4):((c.t1+C_(items[i+1].c).t0)/2-.025);K.push([start,it.x,it.y,it.z0]);K.push([end,it.x,it.y,it.z1])});return K}
// ---------- CENA 1: SALA ----------
const SAL_CAM=(()=>{const M1=C_('M1'),P1=C_('P1'),M2=C_('M2'),P2=C_('P2'),F1=C_('F1'),P3=C_('P3'),F2=C_('F2'),P4=C_('P4'),M3=C_('M3');
 return [[0,1010,1300,2.55],[2.6,965,1195,2.7],[M1.t1,985,1190,2.65],[P1.t0+.9,1330,1250,1.12],[P1.t1,1290,1250,1.12],[M2.t0+.4,945,1195,2.45],[M2.t1,960,1190,2.55],[M2.t1+.5,1385,1150,2.35],[P2.t0-.1,1390,1145,2.45],[P2.t1+.1,1392,1140,2.7],
 [F1.t0-.2,1100,1440,1.5],[F1.t1-.4,1250,1440,1.6],[P3.t0-.1,1320,1340,2.0],[F2.t0-.05,1255,1460,2.45],[F2.t1,1255,1450,2.55],[F2.t1+.35,985,1190,2.3],[P4.t0-.3,985,1190,2.45],[P4.t0-.12,1395,1130,2.45],[P4.t1,1395,1130,2.7],[M3.t0-.05,945,1190,2.75],[TLA.s1_end,950,1190,3.0]]})();
function maeN(t){
  const M1=C_('M1'),P1=C_('P1'),M2=C_('M2'),P2=C_('P2'),F1=C_('F1'),F2=C_('F2'),P4=C_('P4'),M3=C_('M3');
  const fk=[[0,{look:[.1,.75],mc:-.5,open:.82,tilt:-.5,browL:2,browR:2}],[M1.t1,{look:[.1,.7],mc:-.6,open:.8,tilt:-.5}],[P1.t0,{look:[.9,.05],mc:-.6,open:.85,tilt:-.4,turn:.5}],[M2.t0,{look:[.7,.15],mc:-.9,open:1,tilt:-.9,browL:5,browR:5,tear:.4,turn:.5}],[M2.t1+.3,{look:[.2,.6],mc:-.8,tilt:-.7,tear:.5,turn:0}],[F1.t0,{look:[.5,.2],mc:-.6,tilt:-.5,tear:.5,turn:.4}],[F2.t0-.5,{look:[1,.3],mc:-.7,tilt:-.7,tear:.8,turn:.5}],[F2.t0+.8,{look:[1,.2],mc:-.8,tilt:-.8,tear:1,turn:.5}],[F2.t1+.2,{look:[-.9,.4],mc:-.7,tilt:-.7,tear:1,turn:-.7}],[P4.t0,{look:[-.6,.5],mc:-.6,tilt:-.6,tear:1,turn:-.5}],[M3.t0,{look:[1,0],mc:-.2,tilt:-.5,tear:1,turn:.5,open:.9}],[TLA.s1_end,{look:[1,0],mc:-.1,tilt:-.4,tear:1,turn:.5,open:.9}]];
  const L={noLegs:1,by:153,holdR:'aviso'};
  const pk=[[0,{...L,lean:2,aR1:48,aR2:105,aL1:30,aL2:80,seed:1,head:2}],[M1.t1+.5,{...L,lean:2,aR1:44,aR2:100,aL1:30,aL2:80,seed:1}],[P1.t1,{...L,lean:0,aR1:28,aR2:70,aL1:32,aL2:82,head:-2}],[M2.t0+.3,{...L,lean:4,aR1:30,aR2:76,aL1:30,aL2:70,head:3}],[F2.t1,{...L,lean:0,aR1:34,aR2:80,aL1:30,aL2:80,head:-3}],[F2.t1+.8,{...L,lean:-3,aR1:60,aR2:120,aL1:40,aL2:110,head:-6}],[M3.t1,{...L,lean:-3,aR1:60,aR2:120,aL1:40,aL2:110,head:-6}]];
  drawChar('mae',poseAt(pk,t),F_('mae',t,fk),{x:895,y:1640,dir:1,t,seed:2})}
function salaN(t){
  let [X,Y,z]=camAt(SAL_CAM,t);if(CAMO){[X,Y,z]=CAMO}
  cam.shx=Math.sin(t*.9)*2.2;cam.shy=Math.cos(t*.7)*1.8;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#1a1226';ctx.fillRect(0,0,W,H);
  LIGHT.dx=.75;LIGHT.dy=-.35;LIGHT.rim='#ffc27a';LIGHT.rimA=.8;LIGHT.shade='#2a2144';LIGHT.shadeAmt=.5;
  setCam(X,Y,z);SALA_CLOCK=[11,40];salaWorld(t+(3.5-TLA.door));maeN(t);salaMesa(t);
  const P1=C_('P1'),P2=C_('P2'),F1=C_('F1'),P3=C_('P3'),F2=C_('F2'),P4=C_('P4'),M2=C_('M2');const pw=W_.pai_sala,fw=W_.filho_sala;
  // PAI
  if(t>=pw.t0){const px=wkX('pai_sala',t);const walking=t<pw.t1;
    let P=walking?Object.assign(wkPose('pai_sala',t,.75),{aL1:5,aL2:16,aR1:-8}):{side:.4,aL1:5,aL2:16};P.holdL='pasta';
    if(!walking){const u=sstep((t-TLA.look0)/.7)*(1-sstep((t-(P2.t0+.1))/.5));if(u>0){P.aL1=lerp(5,34,u);P.aL2=lerp(16,56,u);P.head=10*u;P.lean=4*u}else P=gest('pai',t,P,.6)}
    const cr=sstep((t-(P3.t0-.7))/.6)*(1-sstep((t-(F2.t1+.5))/.9));
    if(cr>0){P=mixPose(P,{side:.4,by:0,lean:14,head:-8,lL1:100,lL2:-112,lR1:108,lR2:-114,aL1:22,aL2:26,aR1:58,aR2:36,holdL:'pasta'},cr)}
    const fk=[[0,{look:[-1,.1],mc:-.4,open:.8,tilt:.2}],[P1.t0,{look:[-1,.2],mc:-.4,open:.8,tilt:.3,turn:-.7}],[M2.t0,{look:[-1,.3],mc:-.5,open:.85,tilt:.4,turn:-.7}],[M2.t1+.1,{look:[-.4,.8],mc:-.5,open:.75,tilt:.2,turn:-.3}],[P2.t0-.2,{look:[-.3,.85],mc:-.6,open:.7,tilt:.3,turn:-.2}],[P2.t0,{look:[-1,.1],mc:-.8,browL:-3,browR:-3,tilt:.9,open:1,turn:-.7}],[F1.t0,{look:[-1,.1],mc:-.4,tilt:.4,turn:-.7}],[F1.t1,{look:[-.2,.4],mc:-.3,tilt:-.3,open:.9,turn:-.5}],[P3.t0,{look:[-.2,.8],mc:.7,tilt:-.6,browL:4,browR:4,turn:-.6,open:1}],[F2.t0,{look:[-.2,.6],mc:.9,tilt:-.7,browL:4,turn:-.4}],[F2.t1,{look:[-.7,.3],mc:-.4,tilt:-.5,turn:-.5,tear:.4}],[P4.t0,{look:[-1,0],mc:-.2,tilt:.6,browL:-2,browR:-2,open:1.05,turn:-.7}],[TLA.s1_end,{look:[-1,0],mc:-.1,tilt:.5,open:1.05,turn:-.7}]];
    drawChar('pai',P,F_('pai',t,fk),{x:px,y:1700,dir:-1,t,seed:3})}
  // FILHO
  if(t>=fw.t0){const fx=wkX('filho_sala',t);const walking=t<fw.t1;
    let P=walking?Object.assign(wkPose('filho_sala',t,.5),{aL1:44,aL2:70,aR1:-6}):{side:.3,aL1:62,aL2:85};P.holdL='desenho';
    const fk=[[0,{mc:.9,blush:1,look:[1,0],open:1.1,browL:3,browR:3,tilt:-.2}],[F2.t0,{mc:.5,look:[0,.1],open:1.1,tilt:-.4,browL:4,browR:4}],[F2.t1,{mc:.3,look:[-.5,.5],open:1.05,tilt:-.5}]];
    drawChar('filho',P,F_('filho',t,fk),{x:fx,y:1745,dir:1,t,seed:4})}
  salaFX(t);ctx.setTransform(1,0,0,1,0,0);ambient('#6d6190',.55,salaLights(t),t)}
// ---------- CENA 2: OBRA ----------
const OBA_CAM=(()=>{const a=TLA.s2_0;return [[a,1280,1000,.58],[a+2.0,1150,1090,.85],[TLA.arr-.4,1000,1100,1.2]].concat(seqKeys([{c:'C1',x:1130,y:1085,z0:2.2,z1:2.3,start:C_('C1').t0-.2},{c:'P5',x:850,y:1090,z0:2.2,z1:2.3},{c:'C2',x:1130,y:1085,z0:2.25,z1:2.5},{c:'P6',x:850,y:1090,z0:2.3,z1:2.38},{c:'C3',x:1130,y:1085,z0:2.3,z1:2.4},{c:'P7',x:860,y:1090,z0:2.3,z1:2.38},{c:'C4',x:1130,y:1085,z0:2.3,z1:2.6}]))})();
const OBD_CAM=(()=>{const M0=TLA.mont0+6,P8=C_('P8'),C5=C_('C5'),P9=C_('P9');return [[M0,980,1120,1.5],[TLA.bottle+1.2,1000,1100,1.35],[P8.t0-.1,880,1090,2.25],[P8.t1+.1,880,1090,2.4],[C5.t0,880,1090,2.5],[P9.t0,880,1085,2.9],[TLA.s2_end+.2,880,1085,3.25]]})();
function obraN(t,shot){
  const M0=TLA.mont0,p=sunP(t);let cx,cy,z;
  if(shot==='D')[cx,cy,z]=camAt(OBD_CAM,t);else[cx,cy,z]=camAt(OBA_CAM,t);
  const w1=W_.pai_c1,w4=W_.pai_c4;
  if(shot==='C1'){cx=wkX('pai_c1',t)+130;cy=1150;z=1.25}
  if(shot==='C2'){cx=2790+Math.sin(t)*4;cy=1400;z=lerp(3.0,3.4,(t-(M0+1.8))/1.7)}
  if(shot==='C3'){cx=1880;cy=1120;z=lerp(2.0,2.3,(t-(M0+3.4))/1.7)}
  if(shot==='C4'){cx=lerp(1500,1700,(t-(M0+5))/1.4);cy=900;z=.72}
  if(CAMO){[cx,cy,z]=CAMO}cy+=50;
  ctx.setTransform(1,0,0,1,0,0);
  LIGHT.dx=lerp(-.85,.85,p);LIGHT.dy=-.4;LIGHT.rim=p<.5?'#ffe2a8':'#ffb070';LIGHT.rimA=.85;LIGHT.shade=p<.5?'#4a4a78':'#4a2f5e';LIGHT.shadeAmt=.4;
  cam.shx=Math.sin(t*1.7)*1.4;cam.shy=Math.cos(t*1.3)*1.2;
  const C5=C_('C5');if(shot==='D'&&t>C5.t0){const k=clamp((t-C5.t0)/2)*(1.5+(t>C5.t1+.4?2.5:0));cam.shx+=Math.sin(t*47)*k*1.5;cam.shy+=Math.cos(t*39)*k*1.3}
  setCam(cx,cy,z);
  const [sx,sy]=obraSky(t);obraStructure(t);obraGround(t,p);obraProps(t,p);
  HAND_DIRT=shot==='C3'?1:(shot==='D'?.8:0);
  const aw=W_.pai_obra;
  {let x,P,dir=1,fk;
   if(shot==='A'){x=wkX('pai_obra',t);const wk_=t<aw.t1;
     P=wk_?Object.assign(wkPose('pai_obra',t,.7),{aL1:5,aL2:16}):{side:.3,aL1:5,aL2:16,aR1:-5};P.holdL='pasta';
     if(!wk_)P=gest('pai',t,Object.assign(P,{lean:2,head:3}),.6);
     fk=[[aw.t0,{look:[1,0],mc:-.1,open:1,tilt:.2,turn:.5}],[aw.t1,{look:[1,.1],mc:-.2,tilt:.5,browL:2,browR:2,open:1.05,turn:.6}],[C_('P5').t0,{look:[1,.1],mc:-.5,tilt:.7,browL:-2,browR:-2,turn:.6}],[C_('C2').t0,{look:[1,0],mc:-.3,tilt:.5,turn:.6}],[C_('P6').t0,{look:[1,.2],mc:.1,tilt:.4,browL:2,open:1.05,turn:.6}],[C_('C3').t0,{look:[1,.2],mc:.2,tilt:.1,turn:.6}],[C_('P7').t0,{look:[1,0],mc:-.2,tilt:.6,browL:-3,open:1,turn:.6}],[C_('C4').t0,{look:[1,0],mc:-.1,tilt:.2,turn:.6}],[M0,{look:[1,0],mc:.2,tilt:-.2,turn:.6}]]}
   else if(shot==='C1'){x=wkX('pai_c1',t);P=Object.assign(wkPose('pai_c1',t,.8),{sack:1,aR1:-12,aR2:12,aL1:58,aL2:125,lean:12,head:6});fk=[[M0,{look:[1,.5],mc:-.4,tilt:.5,open:.8,sweat:1,dirt:.6}]]}
   else if(shot==='C2'){x=1500;P={side:.3};fk=[[M0,{}]]}
   else if(shot==='C3'){x=1880;const w=Math.sin(t*3.2);P={side:.5,lean:20+w*4,aR1:62+w*8,aR2:14,aL1:50+w*8,aL2:16,lL1:14,lR1:-14,lL2:-4,lR2:-4,head:12};fk=[[M0,{look:[0,.8],mc:-.7,tilt:.6,open:.7,sweat:1,dirt:1,mo:.2+.12*Math.sin(t*5)}]]}
   else if(shot==='C4'){x=wkX('pai_c4',t);P=Object.assign(wkPose('pai_c4',t,.8),{sack:1,aR1:-12,aR2:12,aL1:58,aL2:125,lean:12,head:6,holdL:null});fk=[[M0,{look:[1,.3],mc:-.5,tilt:.4,open:.7,sweat:1,dirt:1}]]}
   else{x=840;const P8=C_('P8'),P9=C_('P9'),bt=TLA.bottle;const holding=t>bt+.9;
     P=gest('pai',t,{side:.3,lean:t>C5.t0?-4:4,head:-4,aL1:5,aL2:12,holdL:holding?'garrafa':null},.5);
     if(holding){const u=sstep((t-(bt+.9))/1.0);P.aL1=lerp(60,12,u);P.aL2=lerp(40,22,u)}
     fk=[[M0+5,{look:[1,.3],mc:-.4,tilt:.5,open:.65,turn:.6,sweat:1,dirt:1}],[P8.t0,{look:[1,0],mc:-.3,tilt:.3,open:.9,turn:.6,sweat:1,dirt:1}],[C5.t0,{look:[1,0],mc:-.4,tilt:-.3,browL:8,browR:8,open:1.35,turn:.4,sweat:1,dirt:1}],[P9.t0,{look:[0,.6],mc:-.9,tilt:-.8,browL:9,browR:9,open:1.4,turn:.2,sweat:1,dirt:1,mo:.4}],[TLA.s2_end,{look:[0,.7],mc:-.9,tilt:-.9,browL:9,browR:9,open:1.4,turn:0,dirt:1,sweat:1}]]}
   if(shot!=='C2')drawChar('pai',P,F_('pai',t,fk),{x,y:1700,dir,t,seed:3})}
  if(shot==='A'||shot==='D'){const cxp=shot==='A'?1130:1050;let P={side:.35,aL1:8,aR1:-4,aL2:10,aR2:12};const C3=C_('C3'),C4=C_('C4'),bt=TLA.bottle;
    if(shot==='A'){if(t>=C3.t0+1.0&&t<C3.t1){const u=sstep((t-(C3.t0+1.0))/.4)*(1-sstep((t-(C3.t1-.5))/.4));P.aL1=lerp(8,75,u);P.aL2=lerp(10,10,u);P.head=-3*u}
      P=gest('carlos',t,P,.6)}
    else{P=gest('carlos',t,P,.3);if(t<bt+.8){const u=sstep((t-(bt-1.0))/.7);P.holdL='garrafa';P.aL1=lerp(5,78,u);P.aL2=lerp(10,12,u)}else{P.aL1=8;P.holdL=null}}
    const fk=[[M0-10,{look:[-1,0],mc:.8,browL:3,browR:3,open:1,turn:-.5}],[C3.t0,{look:[-1,0],mc:1,browL:4,browR:4,turn:-.5}],[C4.t0,{look:[-1,0],mc:.6,tilt:-.2,turn:-.5}],[M0+6,{look:[-1,0],mc:.8,tilt:-.2,open:.8,turn:-.5}],[C5.t0,{look:[-1,.1],mc:.3,tilt:0,open:.95,turn:-.5}],[TLA.s2_end,{look:[-1,0],mc:.5,turn:-.5}]];
    drawChar('carlos',P,F_('carlos',t,fk),{x:cxp,y:1700,dir:-1,t,seed:5})}
  HAND_DIRT=0;
  if(p<.5){const q=[200,350,420,350,1700,1700,1100,1700];rays([q],'#ffe0a0',.28*(1-p*1.6),t);dust(q,36,31,t)}
  else{const q=[2700,420,2900,420,1500,1700,1000,1700];rays([q],'#ffb070',.32,t);dust(q,40,32,t,'#ffd7a0')}
  fgBlur(()=>{ctx.globalAlpha=.5;ctx.fillStyle=p>.5?'#2a1f33':'#4a4650';ctx.fillRect(W-86+Math.sin(t*.5)*4,0,56,H)});
  ctx.setTransform(1,0,0,1,0,0);
  ambient(p>.5?'#c9a6c4':'#e9dcc8',p>.5?.3:.12,[{x:sx,y:sy,r:1500,col:p>.5?'#ff9a58':'#ffd592',a:.2}],t)}
// ---------- CENA 3: RUA ----------
const RUA_CAMN=(()=>{const M4=C_('M4'),C6=C_('C6');return [[TLA.s3_0,800,1090,1.3],[TLA.vib0-.2,1420,1090,1.45],[TLA.vib0+.4,1330,1090,2.0],[M4.t1+.3,1262,1085,2.6],[TLA.ca0,1262,1090,2.5],[TLA.ca0+.9,1070,1100,1.7],[C6.t0+1.2,1080,1100,1.75],[C6.t1+.2,1250,1078,2.3],[TLA.end,1255,1074,2.55]]})();
function phoneN(t){
  const M4=C_('M4'),vb=TLA.vib0,tp=TLA.tap,sn=TLA.sent;
  const a1=sstep((t-(vb+.1))/.25)*(1-sstep((t-(M4.t1+.35))/.25)),a2=sstep((t-(sn-.1))/.2)*(1-sstep((t-(sn+1.0))/.2));const a=Math.max(a1,a2);if(a<=0)return;
  ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(8,8,16,.84)';ctx.fillRect(0,0,W,H);
  const vib=(t>vb+.1&&t<tp-.3)?Math.sin(t*90)*5:0;ctx.translate(W/2+vib,700);const pw=620,ph=1060;
  shape(rr(-pw/2,-ph/2,pw,ph,64),'#15151c',{ink:6});ctx.save();ctx.clip(rr(-pw/2+16,-ph/2+16,pw-32,ph-32,50));
  ctx.fillStyle='#0f1b1f';ctx.fillRect(-pw/2,-ph/2,pw,ph);ctx.fillStyle='#1f2c33';ctx.fillRect(-pw/2,-ph/2,pw,150);
  ctx.fillStyle='#d9694f';ctx.beginPath();ctx.arc(-pw/2+90,-ph/2+85,36,0,6.28);ctx.fill();text('A',-pw/2+90,-ph/2+98,36,'#fff');
  text('Amor ❤',-pw/2+150,-ph/2+82,34,'#f3f3f3','sans-serif','700','left');text('online',-pw/2+150,-ph/2+120,22,'#7fd1a0','sans-serif','400','left');
  const by=-ph/2+240;ctx.fillStyle='#202c33';ctx.fill(rr(-pw/2+36,by,470,120,26));
  const prog=t<M4.t0?0:clamp((t-M4.t0)/M4.dur);
  ctx.fillStyle='#d9694f';ctx.beginPath();ctx.arc(-pw/2+96,by+60,32,0,6.28);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-pw/2+88,by+44);ctx.lineTo(-pw/2+88,by+76);ctx.lineTo(-pw/2+114,by+60);ctx.closePath();ctx.fill();
  for(let i=0;i<24;i++){const h=10+Math.abs(Math.sin(i*1.7)*34)+Math.abs(Math.sin(i*.6))*16;ctx.fillStyle=i/24<prog?'#f1b9a8':'#6b7a82';ctx.fillRect(-pw/2+148+i*13,by+60-h/2,7,h)}
  text('0:01',-pw/2+60,by+108,19,'#9aa8b0','sans-serif','400','left');
  if(t>=tp&&t<tp+.5){ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(-pw/2+96,by+60,46*(1+.25*Math.sin((t-tp)*12)),0,6.28);ctx.fill()}
  if(t<sn-.2){text('Mensagem de voz',-pw/2+40,by+190,26,'#9aa8b0','sans-serif','400','left');
    ctx.fillStyle='#1f2c33';ctx.fillRect(-pw/2,ph/2-200,pw,200);ctx.fillStyle='#2a3942';ctx.fill(rr(-pw/2+30,ph/2-170,470,70,35));text('Mensagem',-pw/2+70,ph/2-125,26,'#7b8a92','sans-serif','400','left');ctx.fillStyle='#d9694f';ctx.beginPath();ctx.arc(pw/2-70,ph/2-135,36,0,6.28);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(pw/2-78,ph/2-157,16,34)}
  else{const y2=by+170;ctx.fillStyle='#005c4b';ctx.fill(rr(pw/2-36-470,y2,470,120,26));ctx.fillStyle='#d9e8e0';ctx.beginPath();ctx.arc(pw/2-36-470+60,y2+60,30,0,6.28);ctx.fill();
    for(let i=0;i<24;i++){const h=10+Math.abs(Math.sin(i*1.3+1)*34)+Math.abs(Math.sin(i*.8))*14;ctx.fillStyle='#8fd0b8';ctx.fillRect(pw/2-36-470+110+i*13,y2+60-h/2,7,h)}
    text('0:03  ✓✓',pw/2-60,y2+108,19,'#7fc8f0','sans-serif','400','right')}
  ctx.restore();ctx.restore()}
function ruaN(t){
  let [cx,cy,z]=camAt(RUA_CAMN,t);if(CAMO){[cx,cy,z]=CAMO}cam.shx=Math.sin(t*1.3)*2;cam.shy=Math.cos(t*1.1)*1.6;
  ctx.setTransform(1,0,0,1,0,0);LIGHT.dx=.55;LIGHT.dy=-.6;LIGHT.rim='#ffd08a';LIGHT.rimA=.9;LIGHT.shade='#161a3c';LIGHT.shadeAmt=.5;
  setCam(cx,cy,z);ruaWorld(t);
  const cw=W_.carlos_rua,M4=C_('M4'),P10=C_('P10'),C6=C_('C6');
  if(t>=cw.t0){const u=clamp((t-cw.t0)/(cw.t1-cw.t0));const x=lerp(cw.x0,cw.x1,u),sc=lerp(cw.sc0,cw.sc1,u),y=lerp(1630,1690,u);
    const P=u<1?wk('carlos',x-cw.x0,cw.amp,.8,sc):gest('carlos',t,{side:.3,aL1:6,aR1:-4},.5);
    const fk=[[cw.t0,{look:[1,0],mc:.4,open:1,turn:.4,tilt:-.2}],[TLA.end,{look:[1,0],mc:.2,turn:.4}]];
    drawChar('carlos',P,F_('carlos',t,fk),{x,y,dir:1,t,scale:sc,seed:5})}
  {const pw=W_.pai_rua,x=wkX('pai_rua',t);const walking=t<pw.t1;
   let P=walking?Object.assign(wkPose('pai_rua',t,.8),{aL1:5,aL2:14}):{side:.35};
   const vb=TLA.vib0,tp=TLA.tap,sn=TLA.sent,fz=TLA.freeze;
   const fk=[[pw.t0,{look:[1,.3],mc:-.5,open:.65,tilt:.2,turn:.6,sweat:.6,dirt:1}],[vb,{look:[1,.2],mc:-.5,open:.7,tilt:.3,turn:.6,dirt:1}],[vb+.6,{look:[0,.9],mc:-.6,tilt:-.5,browL:3,browR:3,open:.9,turn:.2,dirt:1}],[M4.t1+.3,{look:[0,.9],mc:-.7,tilt:-.6,browL:4,browR:4,open:.95,turn:.1,dirt:1}],[P10.t0,{look:[0,.95],mc:-.8,tilt:-.7,browL:5,browR:5,open:.85,turn:0,dirt:1}],[P10.t1,{look:[0,.95],mc:-.8,tilt:-.7,browL:5,browR:5,turn:0,dirt:1}],[fz,{look:[0,.3],mc:-.4,tilt:-.8,browL:8,browR:8,open:1.3,turn:.1,dirt:1}],[fz+.9,{look:[-1,.1],mc:-.7,tilt:-.8,browL:6,browR:6,turn:-.3,dirt:1,open:1.15}],[C6.t0+.6,{look:[-1,.2],mc:-.8,tilt:-.8,browL:6,browR:6,turn:-.25,dirt:1}],[C6.t1,{look:[0,.9],mc:-.8,tilt:-.8,browL:6,browR:6,turn:.2,dirt:1}],[C6.t1+1.0,{look:[-1,.1],mc:-.8,tilt:-.8,browL:7,browR:7,turn:-.3,dirt:1,open:1.15}]];
   if(t>=vb){const u=sstep((t-vb-.1)/.5);P=Object.assign({},P,{holdR:'celular',itemFront:1,aR1:lerp(-6,54,u),aR2:lerp(10,104,u),aL1:8,aL2:12,lean:2*u,head:lerp(0,8,u)});
     if(t>=M4.t1+.3){P.aR1=66;P.aR2=116;P.head=12}if(t>=sn){const u2=sstep((t-sn)/.5);P.aR1=lerp(66,16,u2);P.aR2=lerp(116,108,u2);P.head=3}}
   if(t>=fz&&t<fz+.8)P.lean=-3;
   drawChar('pai',P,F_('pai',t,fk),{x,y:1700,dir:1,t,seed:3,back:t<pw.t1})}
  ruaFX(t);
  fgBlur(()=>{ctx.globalAlpha=.55;ctx.fillStyle='#0c1220';const sw=Math.sin(t*.6)*14;ctx.beginPath();ctx.ellipse(70+sw,1480,130,230,.4,0,6.28);ctx.ellipse(10,1280,90,160,-.3,0,6.28);ctx.fill()});
  ctx.setTransform(1,0,0,1,0,0);const L=ruaLampLevel(t);
  ambient('#6a73b0',.5,[{x:1432,y:850,r:900,col:'#ffc470',a:.55*L},{x:1300,y:1300,r:900,col:'#ffb35c',a:.1*L}],t);
  phoneN(t)}
