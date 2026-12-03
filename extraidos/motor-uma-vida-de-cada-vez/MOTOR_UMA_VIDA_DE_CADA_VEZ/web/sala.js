// ===== CENA 1: SALA, NOITE =====
var DOOR_OVR=null;var SALA_CLOCK=[11,40];var CAMO=null;
const SALA_CAM=[[0,1010,1300,2.55],[2.6,965,1195,2.7],[4.4,985,1190,2.65],[5.7,1330,1250,1.12],[7.4,1260,1250,1.12],[8.5,945,1195,2.45],[10.3,960,1190,2.55],[11.6,1385,1150,2.35],[15.6,1390,1140,2.7],[16.4,950,1190,2.45],[19.0,935,1195,2.4],[19.6,900,1470,1.45],[21.6,1150,1470,1.5],[23.8,1300,1400,1.6],[25.9,1320,1330,2.0],[26.6,1255,1460,2.45],[28.5,1255,1450,2.55],[29.5,1000,1190,2.3],[30.1,1395,1130,2.45],[32.2,1395,1130,2.7],[32.7,945,1190,2.75],[34.5,950,1190,3.0]];
function salaWorld(t){
  // paredes e piso
  vgrad(-200,-400,3000,1960,[[0,'#6b4a44'],[1,'#7e5b50']]);
  // papel de parede listrado sutil
  for(let x=-200;x<2800;x+=90){rect(x,-400,44,1960,'#000',.055)}
  // rodapé e piso
  rect(-200,1480,3000,26,'#3f2f2a');rect(-200,1506,3000,10,'#2b201d');
  vgrad(-200,1516,3000,900,[[0,'#5d4333'],[1,'#3a2a23']]);
  for(let y=1540;y<2400;y+=Math.max(26,(y-1500)*.12)){rect(-200,y,3000,3,'#24191a',.5)}
  const rr_=rng(11);for(let i=0;i<70;i++){const y=1530+rr_()*800,x=-200+rr_()*3000;rect(x,y,50+rr_()*120,2,'#24191a',.35)}
  // tapete
  shape(P2('M560 1830 L1800 1830 L1900 2060 L470 2060 Z'),'#8d4f3e',{noRim:1});
  ink(P2('M600 1850 L1760 1850 L1850 2040 L520 2040 Z'),4,'#d9b98a');
  for(let i=0;i<9;i++){fillp(poly([[650+i*130,1880],[700+i*130,1960],[650+i*130,2020],[610+i*130,1960]]),'#d9b98a',.35)}
  // JANELA
  const wx=690,wy=560,ww=300,wh=640;
  shape(rr(wx-16,wy-16,ww+32,wh+32,8),'#e9dcc2',{noShade:0});
  ctx.save();ctx.clip(rr(wx,wy,ww,wh,2));
  vgrad(wx,wy,ww,wh,[[0,'#0f1735'],[.6,'#1d2a55'],[1,'#34375e']]);
  const rs=rng(3);for(let i=0;i<22;i++){fillp(ell(wx+rs()*ww,wy+rs()*200,1.6,1.6),'#fff',.7)}
  fillp(ell(wx+210,wy+110,34,34),'#f7efc9');fillp(ell(wx+224,wy+102,30,30),'#1a2550');
  // prédios distantes com janelas acesas
  [[0,330,110,310],[100,260,95,380],[190,360,120,280],[300,300,60,340]].forEach(([x,y,w,h],i)=>{rect(wx+x,wy+y+120,w,h,'#161c3a');for(let a=0;a<6;a++)for(let b=0;b<5;b++){if(rs()<.45)rect(wx+x+8+b*(w/5.4),wy+y+140+a*38,10,15,rs()<.5?'#f5c969':'#e4a64b',.9)}});
  rect(wx,wy+wh-90,ww,90,'#0d1129');
  ctx.restore();
  rect(wx+ww/2-4,wy,8,wh,'#e9dcc2');rect(wx,wy+wh*.42,ww,8,'#e9dcc2');ink(rr(wx,wy,ww,wh,2),3);
  shape(rr(wx-40,wy+wh+16,ww+80,22,5),'#d9c9a8'); // peitoril
  // cortinas
  [[wx-70,-1],[wx+ww+10,1]].forEach(([x,s])=>{shape(rr(x,wy-60,64,wh+120,10),'#c68b3f');for(let i=1;i<4;i++)ink(P2(`M${x+i*16} ${wy-50} L${x+i*16+s*4} ${wy+wh+50}`),2.2,'#7a4f1f')});
  rect(wx-100,wy-76,ww+200,14,'#4a3524');
  // RELÓGIO DE PAREDE 23:40
  clockFace(1130,985,72,SALA_CLOCK[0],SALA_CLOCK[1],Math.floor(t)%60+0);
  // CALENDÁRIO
  shape(rr(1255,730,170,230,6),'#f4efe0',{noShade:1});rect(1255,730,170,44,'#b8453a');text('NOVEMBRO',1340,762,20,'#fff');
  for(let r_=0;r_<5;r_++)for(let c_=0;c_<7;c_++){const d=r_*7+c_-1;if(d>=1&&d<=30)text(String(d),1270+c_*22.5,806+r_*32,15,'#3a3030','sans-serif','600')}
  ctx.strokeStyle='#d02020';ctx.lineWidth=4.5;ctx.beginPath();ctx.ellipse(1270+((15+1)%7)*22.5-1,806+Math.floor((15+1)/7)*32-5,16,15,.2,0,6.28);ctx.stroke();ctx.beginPath();ctx.ellipse(1270+((15+1)%7)*22.5+1,806+Math.floor((15+1)/7)*32-6,15,17,-.2,.3,5.8);ctx.stroke();
  ink(P2('M1340 722 L1340 735'),3);
  // prateleira com porta-retratos
  shape(rr(1480,945,200,16,3),'#4a3524');
  [[1500,860,50,70,'#d9a35c'],[1560,880,44,52,'#8aa6c9'],[1630,850,36,80,'#c7745c']].forEach(([x,y,w,h,c])=>{shape(rr(x,y,w,h+40,4),'#3a2a20',{noShade:0});fillp(rr(x+5,y+5,w-10,h+30,2),c);fillp(ell(x+w/2,y+28,9,9),'#e6c9a3');fillp(rr(x+w/2-12,y+40,24,40,8),'#6a4a3a')});
  // PORTA DE ENTRADA (abre)
  const dop=(DOOR_OVR!==null)?DOOR_OVR:sstep((t-3.5)/.9)*(1-sstep((t-7.0)/1.2)*0);
  shape(rr(1730,740,240,830,6),'#2a3150',{noShade:0});fillp(rr(1746,756,208,812),'#141a30');
  const dw=208*(1-.72*dop);
  shape(poly([[1746,756],[1746+dw,756+(dop*34)],[1746+dw,1568-(dop*10)],[1746,1568]]),'#8a5a3a');
  if(dop>0.05){ctx.save();ctx.globalAlpha=.55*dop;vgrad(1746,756,208,812,[[0,'#2c3d7a'],[1,'#111a40']]);ctx.restore()}
  shape(ell(1746+dw-18,1180,9,9),'#d8b45a',{noShade:1,ink:INKW()*.5});
  rect(1946,1230,6,14,'#2a2a2a');
  // cabideiro à direita com casaco e sapatos
  shape(rr(2030,940,16,620,6),'#4a3524');shape(rr(2000,940,76,12,5),'#4a3524');
  shape(P2('M2040 980 Q2100 990 2110 1090 L2112 1330 Q2070 1350 2030 1330 Z'),'#2f4f4a');
  shape(rr(1990,1520,150,26,6),'#4a3524');shape(P2('M2010 1520 Q2030 1480 2060 1500 L2070 1520 Z'),'#3a3a4a');shape(P2('M2080 1520 Q2100 1480 2128 1500 L2138 1520 Z'),'#3a3a4a');
  // interruptor e tomada
  shape(rr(1690,1190,26,42,4),'#efe6d2',{noShade:1,ink:INKW()*.5});
  // PORTA DO QUARTO (entreaberta, luz de abajur)
  shape(rr(440,780,190,790,6),'#e9dcc2');fillp(rr(456,796,158,774),'#2b2150');
  glow(535,1300,260,'#ffbe6a',.5);rect(456,1560,158,10,'#ffcf8a',.8);
  shape(poly([[456,796],[520,810],[520,1574],[456,1568]]),'#a8774a');
  // SOFÁ
  shape(rr(70,1210,420,300,34),'#556a78');shape(rr(40,1330,60,250,24),'#4b5f6d');shape(rr(450,1330,60,250,24),'#4b5f6d');shape(rr(90,1400,370,150,22),'#627a89');
  shape(rr(140,1290,100,100,16),'#d9a35c');ink(P2('M150 1300 L230 1380 M230 1300 L150 1380'),2.2,'#a8742f');
  shape(P2('M300 1380 Q380 1350 460 1400 L470 1520 L290 1530 Z'),'#a94f3d');ink(P2('M320 1400 Q380 1380 440 1420'),2,'#6b2a20');
  rect(70,1550,40,28,'#3a2a20');rect(430,1550,40,28,'#3a2a20');
  // caixa de brinquedos + brinquedos no chão
  shape(rr(540,1560,150,95,8),'#c7745c');fillp(rr(540,1580,150,12),'#fff',.15);
  shape(rr(556,1535,40,30,5),'#6aa0d8');shape(ell(640,1545,18,18),'#f2b631');
  shape(rr(1480,1700,60,40,6),'#6aa0d8');shape(ell(1560,1722,18,18),'#d9694f');
  // vaso de planta
  shape(rr(2180,1450,90,90,8),'#a94f3d');for(let i=0;i<7;i++){shape(P2(`M2225 1450 Q${2160+i*20} ${1300-i*10} ${2140+i*28} ${1200+i*12} Q${2230+i*8} ${1330} 2225 1450`),i%2?'#4f8a58':'#3f7348')}
  // ---- cadeira (atrás da mãe)
  shape(rr(800,1130,170,360,14),'#6b4a30');shape(rr(820,1150,130,150,10),'#7a5638');
  shape(rr(790,1440,200,30,8),'#5a3d28');
  ink(P2('M810 1470 L800 1640 M980 1470 L990 1640'),0.1);shape(rr(800,1470,18,170,5),'#5a3d28');shape(rr(965,1470,18,170,5),'#5a3d28');
}
function salaMae(t){
  // expressão/pose da mãe
  const faceK=[[0,{look:[.1,.75],mc:-.5,open:.82,tilt:-.5,browL:2,browR:2}],[4.5,{look:[.1,.7],mc:-.6,open:.8,tilt:-.5}],[5.8,{look:[.9,.05],mc:-.6,open:.85,tilt:-.4,turn:.5}],[8.0,{look:[.7,.15],mc:-.9,open:1,tilt:-.9,browL:5,browR:5,tear:.5,turn:.2}],[12.0,{look:[.2,.6],mc:-.8,tilt:-.7,tear:.5,turn:0}],[16.0,{look:[.5,0],mc:-.5,tilt:.5,browL:-3,open:.9,turn:.5}],[18.5,{look:[.5,.3],mc:-.7,tilt:-.6,tear:.7,turn:.4}],[21.5,{look:[1,.1],mc:-.6,tilt:-.7,tear:.9,turn:.5}],[26.5,{look:[1,.2],mc:-.8,tilt:-.8,tear:1,turn:.4}],[28.6,{look:[-.9,.4],mc:-.7,tilt:-.7,tear:1,turn:-.7,open:.85}],[31.0,{look:[-.5,.4],mc:-.6,tilt:-.6,tear:1,turn:-.4}],[32.6,{look:[1,0],mc:-.2,tilt:-.5,tear:1,turn:.5,open:.9}],[34.5,{look:[1,0],mc:-.1,tilt:-.4,tear:1,turn:.5,open:.9}]];
  const poseK=[[0,{noLegs:1,by:153,lean:2,aR1:48,aR2:105,holdR:'aviso',aL1:30,aL2:80,seed:1,head:2}],[4.5,{noLegs:1,by:153,lean:2,aR1:44,aR2:100,holdR:'aviso',aL1:30,aL2:80,seed:1}],[6.5,{noLegs:1,by:153,lean:0,aR1:28,aR2:70,holdR:'aviso',aL1:32,aL2:82,head:-2}],[8.0,{noLegs:1,by:153,lean:4,aR1:30,aR2:76,holdR:'aviso',aL1:30,aL2:70,head:3}],[28.4,{noLegs:1,by:153,lean:0,aR1:34,aR2:80,holdR:'aviso',aL1:30,aL2:80,head:-3}],[29.2,{noLegs:1,by:153,lean:-3,aR1:60,aR2:120,holdR:'aviso',aL1:40,aL2:110,head:-6}],[32.0,{noLegs:1,by:153,lean:-3,aR1:60,aR2:120,holdR:'aviso',aL1:40,aL2:110,head:-6}]];
  const P=poseAt(poseK,t);
  drawChar('mae',P,F_('mae',t,faceK),{x:895,y:1640,dir:1,t,seed:2});
}
function salaMesa(t){
  // tampo
  shape(P2('M740 1330 L1290 1330 L1330 1392 L700 1392 Z'),'#a9764a',{noShade:0});
  shape(rr(700,1392,630,46,6),'#8a5d38');
  shape(rr(712,1438,606,120,4),'#6e4a2c');ink(P2('M1010 1450 L1010 1550'),3);shape(rr(960,1480,40,10,3),'#c9a45c',{noShade:1,ink:INKW()*.4});shape(rr(1022,1480,40,10,3),'#c9a45c',{noShade:1,ink:INKW()*.4});shape(rr(724,1438,34,202,6),'#7a5230');shape(rr(1272,1438,34,202,6),'#7a5230');
  // contas, envelopes e calculadora
  shape(P2('M790 1352 L890 1346 L900 1380 L795 1384 Z'),'#f2ead6',{noShade:1,ink:INKW()*.5});shape(P2('M860 1360 L955 1352 L965 1388 L868 1390 Z'),'#f7f0dc',{noShade:1,ink:INKW()*.5});
  ctx.strokeStyle='#8a8070';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(870,1366+i*7);ctx.lineTo(940,1362+i*7);ctx.stroke()}
  shape(P2('M1030 1354 L1100 1352 L1108 1384 L1034 1386 Z'),'#2b2f3a',{noShade:1});rect(1040,1360,56,8,'#9fd6a5');for(let i=0;i<3;i++)for(let j=0;j<4;j++)rect(1040+j*14,1372+i*4,10,3,'#8a8f9a');
  shape(P2('M1110 1360 L1170 1358 L1172 1380 L1112 1382 Z'),'#e9e0c8',{noShade:1,ink:INKW()*.5});ink(P2('M1112 1360 L1141 1372 L1170 1358'),2);
  shape(rr(965,1362,50,10,4),'#c7745c');// caneta
  // xícara fria
  shape(rr(1215,1338,36,34,6),'#efe6d2');
  // luminária de mesa
  shape(rr(1186,1346,52,10,4),'#3a2a22');shape(rr(1208,1250,8,100,3),'#3a2a22');shape(P2('M1160 1255 L1264 1255 L1238 1190 L1186 1190 Z'),'#f4c97a',{noShade:1});
  fillp(poly([[1160,1255],[1264,1255],[1246,1262],[1178,1262]]),'#fff0c0',.9);
}
function salaFX(t){
  // raios do abajur + poeira
  const q1=[1180,1262,1244,1262,1480,1640,950,1640];
  rays([q1],'#ffc46a',.34,t);dust(q1,34,21,t);
  // luz da lua pela janela
  const q2=[700,1130,980,1130,1130,1580,520,1700];rays([q2],'#9db8ff',.16,t);dust(q2,26,5,t,'#cfe0ff');
  // luz pela fresta do quarto
  rays([[520,1500,615,1500,760,1720,470,1720]],'#ffbe6a',.14,t,0);
}
function salaLights(t){return [{x:1213,y:1230,r:760,col:'#ffb35c',a:.62},{x:840,y:900,r:520,col:'#6f8cff',a:.12},{x:535,y:1360,r:330,col:'#ffbe6a',a:.22}]}
function drawSala(t){
  let [cx,cy,z]=camAt(SALA_CAM,t);if(CAMO){[cx,cy,z]=CAMO}cam.shx=Math.sin(t*.9)*2.2;cam.shy=Math.cos(t*.7)*1.8;
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#1a1226';ctx.fillRect(0,0,W,H);
  LIGHT.dx=.75;LIGHT.dy=-.35;LIGHT.rim='#ffc27a';LIGHT.rimA=.8;LIGHT.shade='#2a2144';LIGHT.shadeAmt=.5;
  setCam(cx,cy,z);
  salaWorld(t);
  salaMae(t);
  salaMesa(t);
  // PAI
  {const wt=clamp((t-4.1)/1.7);const px=lerp(1760,1440,sstep(wt));const walking=t>4.1&&t<5.9;
   const ph=(t-4.1)*1.15;
   let P=walking?walk(ph,1,.75):{side:.6};
   const crouch=sstep((t-24.0)/.7)*(1-sstep((t-27.6)/.9));
   let poseK=[[0,{side:.5,holdR:'pasta',aR1:-4,aR2:6,aL1:4,aL2:8}],[6,{side:.5,holdR:'pasta'}],[9.5,{side:.3,holdR:'pasta',aR1:-8,aR2:12,lean:3,head:5}],[11.8,{side:.3,holdR:'pasta',aR1:5,aR2:25,lean:4,head:10}],[17,{side:.3,holdR:'pasta',aR1:-4,aR2:14,lean:2,head:2}],[21,{side:.3,holdR:'pasta',aR1:-5,aR2:10,lean:6,head:8}]];
   if(!walking)P=Object.assign({},poseAt(poseK,t));
   else P=Object.assign({holdR:'pasta'},P);
   const mixc=crouch;
   if(crouch>0){const cr={side:.4,by:0,lean:14,head:-10,lL1:100,lL2:-112,lR1:108,lR2:-114,aL1:45,aL2:30,aR1:22,aR2:30,holdR:'pasta',fL:10,fR:10};P=mixPose(P,cr,mixc)}
   if(t>=29.4){const u=sstep((t-29.4)/.7);P=mixPose(P,{side:.2,holdR:'pasta',aR1:-4,aR2:10,lean:0,head:-4},u)}
   const fk=[[0,{look:[-1,.1],mc:-.4,open:.8,tilt:.2}],[5.4,{look:[-1,.2],mc:-.4,open:.8,tilt:.3,turn:-.7}],[7.6,{look:[-1,.3],mc:-.5,open:.85,tilt:.4,turn:-.7}],[10.4,{look:[-.4,.7],mc:-.5,open:.8,tilt:.2,turn:-.3,blush:0}],[12.2,{look:[0,.8],mc:-.4,open:.75,tilt:.3,turn:-.2}],[12.5,{look:[-1,.1],mc:-.8,browL:-3,browR:-3,tilt:.9,open:1,turn:-.7}],[16,{look:[-1,.1],mc:-.4,tilt:.4,turn:-.7}],[20.4,{look:[0,.3],mc:-.3,tilt:-.3,open:.9,turn:-.5}],[22.8,{look:[0,.8],mc:.7,tilt:-.6,browL:4,browR:4,turn:-.6,open:1}],[24.3,{look:[0,.6],mc:.9,tilt:-.7,browL:4,turn:-.4,blush:0}],[27,{look:[0,.3],mc:.2,tilt:-.6,turn:-.5,tear:.4}],[28.8,{look:[-.6,.3],mc:-.4,tilt:-.5,turn:-.5,tear:.4}],[29.8,{look:[-1,0],mc:-.2,tilt:.6,browL:-2,browR:-2,open:1.05,turn:-.7,tear:0}],[34.5,{look:[-1,0],mc:-.1,tilt:.5,open:1.05,turn:-.7}]];
   const crY=crouch;const y=1700;
   drawChar('pai',Object.assign({},P,{by:(P.by||0)+Math.round(crY*(-0))}),F_('pai',t,fk),{x:px,y:y+crouchDrop(crouch),dir:-1,t,seed:3});
  }
  // FILHO
  if(t>18.6){const wt=clamp((t-18.9)/2.2);const fx=lerp(640,1210,sstep(wt));const walking=t<21.3;
   let P=walking?walk((t-18.9)*1.6,.9,.5):{side:.3};P.holdR='desenho';P.aR1=walking?40:70;P.aR2=walking?70:80;
   if(t>=24.0){P.aR1=70;P.aR2=85}
   const fk=[[0,{mc:.9,blush:1,look:[1,0],open:1.1,browL:3,browR:3,tilt:-.2}],[20.2,{mc:1,blush:1,look:[1,.1],open:1.1,browL:3,browR:3}],[26,{mc:.5,look:[0,.1],open:1.1,tilt:-.4,browL:4,browR:4}],[29,{mc:.3,look:[-.5,.5],open:1.05,tilt:-.5}]];
   drawChar('filho',P,F_('filho',t,fk),{x:fx,y:1745,dir:1,t,seed:4})}
  salaFX(t);
}
function crouchDrop(c){return 0}
