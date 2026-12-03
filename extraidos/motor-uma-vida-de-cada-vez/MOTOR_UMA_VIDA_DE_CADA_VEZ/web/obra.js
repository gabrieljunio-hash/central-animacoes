// ===== CENA 2: OBRA =====
const OBRA_CAM=[[33.0,1280,1000,.58],[35.3,1150,1090,.85],[36.9,850,1090,2.2],[38.3,850,1092,2.28],[39.0,1130,1085,2.2],[43.9,1135,1085,2.5],[44.3,850,1090,2.3],[46.2,850,1090,2.38],[46.5,1130,1085,2.3],[49.2,1130,1085,2.4],[49.5,860,1090,2.3],[51.3,860,1090,2.38],[51.6,1130,1085,2.3],[55.3,1135,1080,2.6]];
const OBRA_CAM_D=[[59.0,980,1120,1.5],[62.8,1000,1100,1.35],[63.9,880,1090,2.25],[65.5,880,1090,2.5],[67.2,880,1085,2.9],[70.5,880,1085,3.1]];
var SUNP=null;var OB_M0=50.2;
function sunP(t){return SUNP!==null?SUNP:sstep((t-OB_M0)/5.2)}
function skyCols(p){
  const M=['#6fa3cf','#f3c58a','#fbd9a0'],N=['#5fa0d8','#a9d4ea','#dbeef2'],D=['#3f3567','#c4607a','#f39a4f'];
  const a=p<.5?M:N,b=p<.5?N:D,u=p<.5?p*2:(p-.5)*2;return a.map((c,i)=>mix(c,b[i],u))}
function obraSky(t){
  const p=sunP(t),[c1,c2,c3]=skyCols(p);const g=ctx.createLinearGradient(0,-400,0,1500);g.addColorStop(0,c1);g.addColorStop(.6,c2);g.addColorStop(1,c3);ctx.fillStyle=g;ctx.fillRect(-1200,-600,6000,2200);
  const sx=lerp(120,2900,p),sy=1130-Math.sin(clamp(p)*Math.PI)*760+(p<.01?0:0);
  glow(sx,sy,700,p<.5?'#ffe2a8':'#ffb070',.55);ctx.fillStyle=p<.5?'#fff6dc':'#ffe9c0';ctx.beginPath();ctx.arc(sx,sy,58,0,6.28);ctx.fill();
  // nuvens
  [[300,420,260],[1300,300,320],[2300,480,240],[1800,620,200]].forEach(([x,y,w],i)=>{const dx=(t*4*(i%2?1:.6))%3600;const X=((x+dx)%3600)-300;ctx.fillStyle=rgba(p>.7?'#f6a78a':'#ffffff',.55);ctx.beginPath();ctx.ellipse(X,y,w,34,0,0,6.28);ctx.ellipse(X+w*.4,y-22,w*.5,34,0,0,6.28);ctx.ellipse(X-w*.35,y+8,w*.45,26,0,0,6.28);ctx.fill()});
  // skyline distante enevoado
  const hz=1180;ctx.fillStyle=mix(c3,'#6a5a7a',.28);const r=rng(9);let x=-300;while(x<3300){const w=90+r()*120,h=120+r()*320;ctx.fillRect(x,hz-h,w,h+300);x+=w+6}
  ctx.fillStyle=rgba(c3,.55);ctx.fillRect(-600,hz-80,4400,400);return [sx,sy,p]}
function obraStructure(t){
  const C='#a8a49c',C2='#8f8b84';
  // lajes e pilares (cinco andares)
  const floors=[1650,1370,1090,810,530];
  for(let c=0;c<6;c++){const x=1700+c*260;shape(rr(x,520,64,1140,2),C,{size:40})}
  floors.forEach((y,i)=>{if(i>0)shape(rr(1660,y-48,1360,48,2),C,{size:30});});
  // vigas e escada
  floors.slice(1).forEach((y,i)=>{shape(rr(1660,y-96,1360,16,1),C2,{noShade:1,ink:INKW()*.5})});
  // tijolos nos 2 primeiros andares (alvenaria parcial)
  [[1764,1650],[2024,1650],[1764,1370]].forEach(([x,y])=>{shape(rr(x,y-230,196,230,0),'#b25b3c',{noShade:0});for(let k=0;k<9;k++)ink(P2(`M${x} ${y-k*26} L${x+196} ${y-k*26}`),1.4,'#7a3a26');for(let k=0;k<5;k++)ink(P2(`M${x+k*40} ${y-230} L${x+k*40} ${y}`),1,'#7a3a26')});
  // ferros de espera no topo
  for(let c=0;c<6;c++){for(let k=0;k<3;k++)ink(P2(`M${1712+c*260+k*18} 520 L${1712+c*260+k*18} ${440-k*8}`),4,'#6b4a3a')}
  // lona balançando
  const sw=Math.sin(t*1.1)*10;shape(P2(`M2300 810 L2560 810 L${2560+sw} 1010 L${2300+sw*.6} 1000 Z`),'#3f7ab0',{noShade:0});
  // andaime (frente do prédio, parte esquerda)
  for(let c=0;c<3;c++){for(let y=0;y<4;y++){shape(rr(1580+c*140,1650-(y+1)*280,10,290,2),'#6b6f78',{noShade:1,ink:INKW()*.6});shape(rr(1560+c*140,1650-(y+1)*280+2,150,12,2),'#9b7a50',{noShade:1,ink:INKW()*.6})}}
  for(let y=0;y<4;y++)ink(P2(`M1580 ${1650-y*280} L1720 ${1650-(y+1)*280}`),3,'#6b6f78'); 
  // GUINDASTE
  shape(rr(2840,300,40,1360,3),'#e8b53a');for(let k=0;k<22;k++)ink(P2(`M2840 ${340+k*60} L2880 ${400+k*60} M2880 ${340+k*60} L2840 ${400+k*60}`),2.2,'#9a7416');
  shape(rr(1500,300,1560,34,3),'#e8b53a');for(let k=0;k<26;k++)ink(P2(`M${1520+k*60} 334 L${1550+k*60} 300 L${1580+k*60} 334`),2.2,'#9a7416');
  shape(rr(3000,270,140,100,6),'#5a5e66');shape(rr(2780,238,160,64,6),'#e8b53a');
  const tx=2000+Math.sin(t*.25)*60,sway=Math.sin(t*.9)*28;
  shape(rr(tx-26,334,52,26,3),'#3a3d44');ink(P2(`M${tx} 360 L${tx+sway*.4} 760`),3);
  shape(rr(tx+sway*.4-34,760,68,14,4),'#c0392b');ink(P2(`M${tx+sway*.4-30} 774 L${tx+sway} 880 M${tx+sway*.4+30} 774 L${tx+sway} 880`),2.5);
  shape(rr(tx+sway-90,880,180,60,4),'#b25b3c');for(let k=0;k<4;k++)ink(P2(`M${tx+sway-90+k*45} 880 L${tx+sway-90+k*45} 940`),1.6,'#7a3a26');
}
function obraGround(t,p){
  vgrad(-1200,1590,6000,900,[[0,'#b69063'],[1,'#8a6a46']]);
  const r=rng(4);for(let i=0;i<90;i++){const x=-600+r()*4200,y=1610+r()*480,w=30+r()*90;rect(x,y,w,4+r()*5,'#6d5236',.35)}
  // poças refletindo o céu
  [[560,1730,180],[1500,1790,230],[2300,1700,160]].forEach(([x,y,w])=>{const [c1,c2,c3]=skyCols(p);ctx.fillStyle=mix(c2,'#8a6a46',.25);ctx.beginPath();ctx.ellipse(x,y,w,18,0,0,6.28);ctx.fill();ctx.strokeStyle=rgba('#3a2a1a',.6);ctx.lineWidth=3;ctx.stroke()});
  // trilhas de pneu
  ink(P2('M-200 1900 Q900 1780 2200 1860 T4000 1800'),10,'rgba(60,44,28,.35)');ink(P2('M-200 1960 Q900 1840 2200 1920 T4000 1860'),10,'rgba(60,44,28,.3)')}
function obraProps(t,p){
  // TAPUME (compensado) + portão
  shape(rr(-300,1250,1330,400,0),'#8a9099',{noShade:0});
  for(let x=-300;x<1030;x+=130){ink(P2(`M${x} 1250 L${x} 1650`),3,'#5a6068');}
  rect(-300,1250,1330,14,'#d9a23a');for(let x=-300;x<1030;x+=70){shape(poly([[x,1580],[x+35,1580],[x+10,1650],[x-25,1650]]),'#e8b53a',{noShade:1,ink:INKW()*.4})}
  shape(rr(180,1320,230,130,4),'#2f6db3',{noShade:1});text('OBRA',295,1380,50,'#fff','Liberation Sans','900');text('ENTRADA RESTRITA',295,1420,22,'#cfe3f7','sans-serif','700');
  shape(rr(500,1330,140,190,4),'#f2eee0',{noShade:1});ctx.fillStyle='#c0392b';ctx.beginPath();ctx.arc(570,1390,34,0,6.28);ctx.fill();ctx.fillStyle='#f2eee0';ctx.fillRect(540,1385,60,10);text('USE EPI',570,1495,22,'#2a2a2a','sans-serif','900');
  shape(rr(720,1300,170,120,3),'#e9e0c8',{noShade:1});text('ALVARÁ Nº 4471',805,1350,18,'#333');for(let i=0;i<4;i++)rect(738,1368+i*11,134,3,'#999');
  // grafite/cartaz colado
  shape(P2('M130 1500 L215 1496 L220 1580 L125 1584 Z'),'#e8d9b0',{noShade:1,ink:INKW()*.5});
  // lâmpada com fio
  ink(P2('M960 1250 Q990 1200 1000 1160'),4);shape(ell(1002,1160,16,20),'#fff3c4',{noShade:1});glow(1002,1160,200,'#ffe7a0',.32);
  // postes do portão e folhas abertas
  shape(rr(1010,1180,30,470,4),'#4a4f58');shape(rr(1210,1180,30,470,4),'#4a4f58');
  shape(poly([[1040,1230],[1100,1260],[1100,1620],[1040,1650]]),'#6d747d');for(let k=0;k<6;k++)ink(P2(`M1046 ${1250+k*60} L1098 ${1270+k*58}`),2,'#4a4f58');
  shape(poly([[1210,1230],[1160,1260],[1160,1620],[1210,1650]]),'#6d747d');for(let k=0;k<6;k++)ink(P2(`M1204 ${1250+k*60} L1162 ${1270+k*58}`),2,'#4a4f58');
  // BETONEIRA
  const bx=1500,by=1650;if(typeof MIXFLAG!=='undefined'){const sp=screenPt(bx,by-150);if(sp[0]>-260&&sp[0]<W+260&&sp[1]>-200&&sp[1]<H+200)MIXFLAG=1}
  shape(poly([[bx-80,by],[bx-40,by-150],[bx-20,by-150],[bx-50,by]]),'#e8792b',{noShade:1});shape(poly([[bx+40,by],[bx+20,by-150],[bx+40,by-150],[bx+90,by]]),'#e8792b',{noShade:1});
  shape(ell(bx-40,by-8,28,28),'#2a2a30');shape(ell(bx+60,by-8,28,28),'#2a2a30');
  ctx.save();ctx.translate(bx,by-250);ctx.rotate(-.35);shape(P2('M-90 -60 L90 -60 L120 70 Q0 130 -120 70 Z'),'#e8792b');
  ctx.save();ctx.clip(P2('M-90 -60 L90 -60 L120 70 Q0 130 -120 70 Z'));const ph=(t*1.5)%1;for(let i=-2;i<5;i++){const y=(-100+((i+ph)*52));ink(P2(`M-140 ${y} Q0 ${y+60} 140 ${y}`),9,'#c0601c')}ctx.restore();
  shape(P2('M-60 -60 L60 -60 L40 -100 L-40 -100 Z'),'#b24d12');ctx.restore();
  shape(rr(bx+120,by-30,100,30,6),'#6d6a62');
  // sacos de cimento empilhados
  for(let row=0;row<4;row++)for(let c=0;c<4-row;c++){const x=1720+c*130+row*65,y=1650-(row+1)*54;shape(rr(x,y,124,52,14),'#d6cfbe');ctx.fillStyle='#c0392b';ctx.fillRect(x+30,y+14,64,18);text('CIMENTO',x+62,y+28,12,'#fff','sans-serif','900')}
  // carrinho de mão
  shape(poly([[2150,1590],[2290,1580],[2260,1640],[2180,1642]]),'#d0a02c');shape(ell(2300,1640,20,20),'#2a2a30');ink(P2('M2150 1590 L2080 1560 M2190 1642 L2090 1600'),6,'#6d4a28');
  // pilha de tijolos e areia
  for(let r_=0;r_<5;r_++)for(let c=0;c<6-r_;c++)shape(rr(2400+c*38+r_*19,1650-(r_+1)*22,36,20,2),'#b25b3c',{ink:INKW()*.5});
  shape(P2('M2000 1650 Q2080 1540 2200 1650 Z'),'#d9bf88',{noShade:0});
  // cones, tábuas
  [[1330,1650],[1390,1700]].forEach(([x,y])=>{shape(poly([[x-20,y],[x+20,y],[x+9,y-62],[x-9,y-62]]),'#e8792b');rect(x-12,y-38,24,10,'#f2eee0')});
  // container escritório com relógio
  shape(rr(2680,1330,420,320,6),'#3f7ab0');for(let k=0;k<8;k++)ink(P2(`M${2700+k*50} 1336 L${2700+k*50} 1646`),2,'#2f5f8a');
  shape(rr(2820,1460,120,190,3),'#e6d9b8');
  clockFace(2760,1415,40,7+4*clamp((t-OB_M0-1.8)/1.6),(clamp((t-OB_M0-1.8)/1.6)*60*4)%60,0);
}
function obraDraw(t,which){
  const camk=which==='D'?OBRA_CAM_D:OBRA_CAM;
  let [cx,cy,z]=camAt(camk,t);
  const p=sunP(t);
  ctx.setTransform(1,0,0,1,0,0);
  const _p=p;
  LIGHT.dx=lerp(-.85,.85,_p);LIGHT.dy=-.4;LIGHT.rim=_p<.5?'#ffe2a8':'#ffb070';LIGHT.rimA=.85;LIGHT.shade=_p<.5?'#4a4a78':'#4a2f5e';LIGHT.shadeAmt=.4;
  return {cx,cy,z,p}}
function drawObra(t,shot){
  const {cx,cy,z,p}=obraDraw(t,shot==='D'?'D':'A');
  let CX=cx,CY=cy,Z=z;
  if(shot==='C1'){const px=lerp(1250,1640,sstep((t-55.3)/1.8));CX=px+130;CY=1150;Z=1.25}
  if(shot==='C2'){CX=2790+Math.sin(t)*4;CY=1400;Z=lerp(3.1,3.5,(t-56.9)/1.7)}
  if(shot==='C3'){CX=1880;CY=1110;Z=lerp(1.9,2.15,(t-58.4)/2.2)}
  if(CAMO){CX=CAMO[0];CY=CAMO[1];Z=CAMO[2]}
  cam.shx=Math.sin(t*1.7)*1.4;cam.shy=Math.cos(t*1.3)*1.2;
  if(shot==='D'&&t>65.4){const k=clamp((t-65.4)/2)*(1.5+ (t>67?2.5:0));cam.shx+=Math.sin(t*47)*k*1.5;cam.shy+=Math.cos(t*39)*k*1.3}
  setCam(CX,CY,Z);
  const [sx,sy]=obraSky(t);
  obraStructure(t);obraGround(t,p);obraProps(t,p);
  const day=p>.5?'D':'M';
  // PAI
  {let x,P,dir=1;let fk;
   if(shot==='A'){x=t<36.3?lerp(430,840,sstep((t-33.0)/3.3)):840;const wk=t>33&&t<36.3;
     P=wk?walk((t-33)*1.1,1.05,.7):{side:.3,aR1:-5};P.holdL=null;P=Object.assign({},P,{holdR:'pasta'});
     if(!wk){P=gest('pai',t,Object.assign(P,{lean:t>44?-2:2,head:t>44&&t<52?-3:3}),.6)}
     fk=[[33,{look:[1,0],mc:-.1,open:1,tilt:.2,turn:.5}],[36.3,{look:[1,.1],mc:-.5,tilt:.7,browL:-2,browR:-2,turn:.6}],[40,{look:[1,0],mc:-.3,tilt:.5,turn:.6}],[44.4,{look:[1,.2],mc:.1,tilt:.4,browL:2,open:1.05,turn:.6}],[46.3,{look:[1,.2],mc:.2,tilt:.1,turn:.6}],[49.4,{look:[1,0],mc:-.2,tilt:.6,browL:-3,open:1,turn:.6}],[52,{look:[1,0],mc:-.1,tilt:.2,turn:.6}],[55,{look:[1,0],mc:.2,tilt:-.2,turn:.6}]]}
   else if(shot==='C1'){x=lerp(1250,1640,sstep((t-55.3)/1.8));P=Object.assign(walk((t-55.3)*1.3,1.1,.8),{sack:1,aL1:-14,aL2:10,aR1:58,aR2:125,holdR:null,lean:12,head:6});
     fk=[[55,{look:[1,.5],mc:-.4,tilt:.5,open:.8,sweat:1,dirt:.6}]]}
   else if(shot==='C3'){x=1880;const w=Math.sin(t*3.2);P={side:.5,lean:22+w*4,by:12,aL1:62+w*8,aL2:14,aR1:48+w*8,aR2:16,lL1:14,lR1:-14,lL2:-4,lR2:-4,head:12,holdR:null};
     fk=[[58,{look:[0,.8],mc:-.7,tilt:.6,open:.7,sweat:1,dirt:1,mo:.2+.12*Math.sin(t*5)}]];dir=1}
   else {x=840;const hand=t<61?0:1;P=gest('pai',t,{side:.3,lean:t>66?-4:4,head:-4,aL1:t>61?30:5,aL2:t>61?60:8,holdL:t>61.2?'garrafa':null},.5);
     if(t>=61.2&&t<64)P.aL1=lerp(60,25,sstep((t-61.2)/.9));
     fk=[[59,{look:[1,.3],mc:-.4,tilt:.5,open:.65,turn:.6,sweat:1,dirt:1}],[62,{look:[1,0],mc:.15,tilt:.2,open:.7,turn:.6,sweat:1,dirt:1}],[64.2,{look:[1,0],mc:-.3,tilt:.3,open:.9,turn:.6,sweat:1,dirt:1}],[65.8,{look:[1,0],mc:-.4,tilt:-.3,browL:8,browR:8,open:1.35,turn:.4,sweat:1,dirt:1}],[67.3,{look:[0,.6],mc:-.9,tilt:-.8,browL:9,browR:9,open:1.4,turn:.2,sweat:1,dirt:1,mo:.4}],[70,{look:[0,.7],mc:-.9,tilt:-.9,browL:9,browR:9,open:1.4,turn:0,dirt:1,sweat:1}]]}
   if(!(shot==='C2')) drawChar('pai',P,F_('pai',t,fk),{x,y:1650,dir,t,seed:3})}
  // CARLOS
  if(shot==='A'||shot==='D'){const cxp=shot==='A'?1130:1050;let P={side:.35,aL1:8,aR1:-4,aL2:10,aR2:12};
    if(shot==='A'){if(t>=46.4&&t<49.4){const u=sstep((t-46.4)/.5);P.aR1=lerp(-4,75,u);P.aR2=lerp(12,10,u);P.head=-3}
      else if(t>=49.6&&t<51.6){P.aR1=-4}else if(t>51.5){const u=sstep((t-51.5)/.5);P.aR1=lerp(-4,55,u)*1;P.aR2=lerp(12,30,u)}
      P=gest('carlos',t,P,.6)}
    else{P=gest('carlos',t,P,.5);if(t<61.4){const u=sstep((t-59.6)/.7);P.holdR='garrafa';P.aR1=lerp(5,78,u);P.aR2=lerp(10,12,u)}else{P.aR1=-4;P.holdR=null;P.holdL=null}}
    const fk=[[33,{look:[-1,0],mc:.8,browL:3,browR:3,open:1,turn:-.5}],[38.5,{look:[-1,0],mc:.8,browL:3,browR:3,turn:-.5}],[46.4,{look:[-1,0],mc:1,browL:4,browR:4,turn:-.5}],[52,{look:[-1,0],mc:.6,tilt:-.2,turn:-.5}],[60.4,{look:[-1,0],mc:.8,tilt:-.2,open:.8,turn:-.5}],[65.6,{look:[-1,.1],mc:.3,tilt:0,open:.95,turn:-.5}],[70,{look:[-1,0],mc:.5,turn:-.5}]];
    drawChar('carlos',P,F_('carlos',t,fk),{x:cxp,y:1650,dir:-1,t,seed:5})}
  // raios do sol + poeira
  if(p<.5){const q=[200,350,420,350,1700,1700,1100,1700];rays([q],'#ffe0a0',.28*(1-p*1.6),t);dust(q,36,31,t)}
  else{const q=[2700,420,2900,420,1500,1700,1000,1700];rays([q],'#ffb070',.32,t);dust(q,40,32,t,'#ffd7a0')}
  // desfoque: poste de andaime em primeiro plano
  fgBlur(()=>{ctx.globalAlpha=.55;ctx.fillStyle=p>.5?'#2a1f33':'#4a4650';ctx.fillRect(W-86+Math.sin(t*.5)*4,0,56,H)});
  ctx.setTransform(1,0,0,1,0,0);
  const [,c2]=skyCols(p);
  ambient(p>.5?'#c9a6c4':'#e9dcc8',p>.5?.3:.12,[{x:sx,y:sy,r:1500,col:p>.5?'#ff9a58':'#ffd592',a:.2}],t);
}
