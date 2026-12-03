// ===== CENA 3: RUA, NOITE =====
const PX=t=>t<72.6?lerp(700,1250,sstep((t-69.0)/3.6)):1250;
const RUA_CAM=[[68.8,820,1090,1.3],[72.4,1370,1090,1.45],[73.2,1280,1085,2.2],[75.0,1262,1085,2.6],[78.2,1262,1090,2.55],[79.4,1070,1100,1.7],[84.0,1080,1100,1.75],[84.7,1170,1078,2.35],[86.9,1180,1074,2.6]];
function ruaWorld(t){
  vgrad(-1500,-600,6000,2000,[[0,'#0b1030'],[.55,'#1a2150'],[1,'#32305f']]);
  const r=rng(8);for(let i=0;i<70;i++)fillp(ell(-800+r()*4200,r()*700,1.4+r()*1.2,1.4+r()*1.2),'#fff',.4+.5*Math.abs(Math.sin(t*.8+i)));
  fillp(ell(2350,300,48,48),'#f3ecc9');fillp(ell(2370,288,42,42),'#0f1537');glow(2350,300,300,'#a9b8ff',.2);
  // prédios distantes
  let x=-900;const rb=rng(12);while(x<3600){const w=140+rb()*160,h=360+rb()*420;rect(x,1180-h,w,h+500,'#12173a');for(let a=0;a<h/70;a++)for(let b=0;b<w/45;b++){if(rb()<.28)rect(x+12+b*45,1180-h+20+a*70,16,24,'#d6a24a',.7)}x+=w+10}
  rect(-900,1050,5000,700,'#1b2048',.35);
  // fachadas das casas
  const cols=['#7c5e5a','#5f7480','#8a7a5a','#6b5a7a','#6f8670'];
  for(let i=0;i<9;i++){const x0=-300+i*420,c=cols[i%5];shape(rr(x0,980,400,670,0),c,{noShade:0});
    shape(rr(x0-10,950,420,40,0),'#3b3340');rect(x0,1620,400,30,'#2a2430');
    // janelas
    const lit=[1,0,1,1,0,1,0,1,1][i];shape(rr(x0+40,1100,110,150,3),lit?'#ffcf72':'#232a52',{noShade:1,ink:INKW()*.8});if(lit){ctx.fillStyle='rgba(255,236,180,.9)';ctx.fillRect(x0+48,1108,94,134);ink(P2(`M${x0+95} 1100 L${x0+95} 1250 M${x0+40} 1175 L${x0+150} 1175`),3);fillp(poly([[x0+60,1240],[x0+60,1180],[x0+80,1168],[x0+100,1180],[x0+100,1240]]),'#6a4a3a',.7)}
    // portão e garagem
    shape(rr(x0+220,1230,150,390,4),i%2?'#4a4f60':'#5d4a42');for(let k=0;k<12;k++)ink(P2(`M${x0+220} ${1245+k*32} L${x0+370} ${1245+k*32}`),2,'#2a2a34');
    shape(rr(x0+195,1160,30,460,2),'#3b3340',{noShade:1}); 
    // número da casa
    shape(rr(x0+170,1210,28,36,3),'#e9e0c8',{noShade:1,ink:INKW()*.5});text(String(12+i*2),x0+184,1236,18,'#222');
    // planta no muro
    if(i%3===1){shape(P2(`M${x0+60} 1620 Q${x0+30} 1540 ${x0+90} 1520 Q${x0+110} 1580 ${x0+130} 1620 Z`),'#3f7348')}
  }
  // calçada
  shape(rr(-900,1650,5000,80,0),'#6a6670',{noShade:0});for(let x=-900;x<4100;x+=220)ink(P2(`M${x} 1650 L${x-30} 1730`),3,'#3e3a48');
  rect(-900,1730,5000,40,'#2b2833');vgrad(-900,1770,5000,600,[[0,'#2a2730'],[1,'#181620']]);
  ink(P2('M-900 1900 L4100 1900'),6,'rgba(220,210,150,.25)');
  // carro estacionado (silhueta) e lixeira
  shape(P2('M2250 1780 Q2260 1700 2330 1690 L2520 1680 Q2600 1700 2640 1760 L2660 1800 L2240 1800 Z'),'#2b3552',{noShade:0});shape(P2('M2330 1700 L2400 1650 L2530 1650 L2590 1696 Z'),'#1a2038');ctx.fillStyle='rgba(120,160,220,.35)';ctx.fill(P2('M2345 1696 L2405 1660 L2470 1660 L2470 1696 Z'));shape(ell(2330,1800,38,38),'#111');shape(ell(2570,1800,38,38),'#111');
  shape(rr(-120,1560,80,90,6),'#3a6a55');shape(rr(-130,1548,100,18,4),'#2f5a46');
  // fios e poste de fiação
  shape(rr(1840,720,26,960,4),'#4a3f3a');shape(rr(1740,760,230,16,3),'#4a3f3a');
  ink(P2('M-900 780 Q500 880 1850 770 T4000 800'),2.5,'#0a0a14');ink(P2('M-900 820 Q500 920 1850 810 T4000 840'),2.5,'#0a0a14');
  // POSTE DE LUZ
  shape(rr(1232,860,22,800,6),'#2c2a34');shape(P2('M1243 870 Q1243 800 1330 790 L1420 790'),'#2c2a34',{noShade:1});ctx.strokeStyle='#2c2a34';ctx.lineWidth=10;ctx.stroke(P2('M1243 870 Q1243 810 1330 800 L1410 800'));
  shape(P2('M1395 788 L1470 788 L1450 812 L1415 812 Z'),'#3b3846',{noShade:1});
}
var FLK0=76.0;
function ruaLampLevel(t){const fl=(t>FLK0&&t<FLK0+.4)?(Math.sin((t-FLK0)*80)>0?.12:.9):1;return fl}
function ruaFX(t){
  const L=ruaLampLevel(t);
  fillp(ell(1432,814,22,9),'#fff5c8',L);
  glow(1432,830,520,'#ffc86a',.55*L);
  const q=[1410,814,1456,814,1700,1700,1160,1700];rays([q],'#ffd48a',.3*L,t);dust(q,40,40,t,'#ffe2a8');
  // mariposas
  for(let i=0;i<3;i++){const a=t*1.6+i*2.1;ctx.fillStyle='rgba(255,240,200,.9)';ctx.beginPath();ctx.arc(1432+Math.cos(a)*(50+i*14),830+Math.sin(a*1.3)*(34+i*8),2.4,0,6.28);ctx.fill()}
}
function phoneOverlay(t){
  const a=sstep((t-72.9)/.25)*(1-sstep((t-74.9)/.25));if(a<=0)return;
  ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.globalAlpha=a;
  ctx.fillStyle='rgba(8,8,16,.82)';ctx.fillRect(0,0,W,H);
  const vib=t<74?Math.sin(t*90)*5:0;ctx.translate(W/2+vib,720);const pw=620,ph=1060;
  shape(rr(-pw/2,-ph/2,pw,ph,64),'#15151c',{ink:6});
  ctx.save();ctx.clip(rr(-pw/2+16,-ph/2+16,pw-32,ph-32,50));
  ctx.fillStyle='#0f1b1f';ctx.fillRect(-pw/2,-ph/2,pw,ph);
  ctx.fillStyle='#1f2c33';ctx.fillRect(-pw/2,-ph/2,pw,150);
  ctx.fillStyle='#d9694f';ctx.beginPath();ctx.arc(-pw/2+90,-ph/2+85,36,0,6.28);ctx.fill();text('A',-pw/2+90,-ph/2+98,36,'#fff');
  text('Amor ❤',-pw/2+150,-ph/2+82,34,'#f3f3f3','sans-serif','700','left');text('online',-pw/2+150,-ph/2+120,22,'#7fd1a0','sans-serif','400','left');
  // bolha de voz
  const by=-ph/2+240;ctx.fillStyle='#202c33';const bp=rr(-pw/2+36,by,470,120,26);ctx.fill(bp);
  const prog=clamp((t-74.0)/.71);
  ctx.fillStyle='#d9694f';ctx.beginPath();ctx.arc(-pw/2+96,by+60,32,0,6.28);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-pw/2+88,by+44);ctx.lineTo(-pw/2+88,by+76);ctx.lineTo(-pw/2+114,by+60);ctx.closePath();ctx.fill();
  for(let i=0;i<24;i++){const h=10+Math.abs(Math.sin(i*1.7)*34)+Math.abs(Math.sin(i*.6))*16;ctx.fillStyle=i/24<prog?'#f1b9a8':'#6b7a82';ctx.fillRect(-pw/2+148+i*13,by+60-h/2,7,h)}
  text('0:01',-pw/2+60,by+108,19,'#9aa8b0','sans-serif','400','left');
  // notificação / digitando
  text('E aí, amor? Conseguiu?',-pw/2+40,by+190,26,'#9aa8b0','sans-serif','400','left');
  ctx.fillStyle='#1f2c33';ctx.fillRect(-pw/2,ph/2-200,pw,200);
  ctx.fillStyle='#2a3942';ctx.fill(rr(-pw/2+30,ph/2-170,470,70,35));text('Mensagem',-pw/2+70,ph/2-125,26,'#7b8a92','sans-serif','400','left');
  ctx.fillStyle='#d9694f';ctx.beginPath();ctx.arc(pw/2-70,ph/2-135,36,0,6.28);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(pw/2-78,ph/2-157,16,34);
  ctx.restore();ctx.restore()}
function drawRua(t){
  let [cx,cy,z]=camAt(RUA_CAM,t);if(CAMO){[cx,cy,z]=CAMO}cam.shx=Math.sin(t*1.3)*2;cam.shy=Math.cos(t*1.1)*1.6;
  const Pk=t<78.2?0:1;
  ctx.setTransform(1,0,0,1,0,0);
  LIGHT.dx=.55;LIGHT.dy=-.6;LIGHT.rim='#ffd08a';LIGHT.rimA=.9;LIGHT.shade='#161a3c';LIGHT.shadeAmt=.5;
  setCam(cx,cy,z);ruaWorld(t);
  // CARLOS (aparece ao fundo e se aproxima)
  if(t>=78.5){const u=sstep((t-78.6)/5.2);const x=lerp(150,1010,u),sc=lerp(.62,.97,u),y=lerp(1630,1690,u);
    const wk=u<1;const P=wk?walk((t-78.6)*1.0,.9,.8):gest('carlos',t,{side:.3,aL1:6,aR1:-4},.5);
    const fk=[[78,{look:[1,0],mc:.4,open:1,turn:.4,tilt:-.2}],[86,{look:[1,0],mc:.2,turn:.4}]];
    drawChar('carlos',P,F_('carlos',t,fk),{x,y,dir:1,t,scale:sc,seed:5})}
  // PAI
  {const x=PX(t);const walking=t<72.6;
   let P=walking?walk((t-69.0)*1.0,.95,.8):{side:.35};
   const fk=[[69,{look:[1,.3],mc:-.5,open:.65,tilt:.2,turn:.6,sweat:.6,dirt:1}],[72.5,{look:[1,.2],mc:-.5,open:.7,tilt:.3,turn:.6,dirt:1}],[73.2,{look:[0,.9],mc:-.6,tilt:-.5,browL:3,browR:3,open:.9,turn:.2,dirt:1}],[74.9,{look:[0,.9],mc:-.7,tilt:-.6,browL:4,browR:4,open:.95,turn:.1,dirt:1}],[75.4,{look:[0,.4],mc:-.3,tilt:.1,open:1,turn:.2,dirt:1}],[78.2,{look:[0,.2],mc:-.7,tilt:-.7,browL:5,browR:5,open:1,turn:.3,dirt:1}],[79.6,{look:[-1,0],mc:-.5,tilt:-.5,browL:5,turn:-.3,dirt:1}],[83.5,{look:[-1,.2],mc:-.7,tilt:-.8,browL:6,browR:6,turn:-.2,dirt:1}],[84.9,{look:[0,.9],mc:-.8,tilt:-.8,browL:6,browR:6,turn:.2,dirt:1}],[86,{look:[-1,.1],mc:-.8,tilt:-.8,browL:7,browR:7,turn:-.3,dirt:1,open:1.15}]];
   if(t>=72.6){const u=sstep((t-72.7)/.5);P=Object.assign({},P,{holdR:'celular',aR1:lerp(-4,58,u),aR2:lerp(10,100,u),lean:2*u,head:lerp(0,8,u)});
     if(t>=75.1){P.aR1=64;P.aR2=105;P.head=4}if(t>=77)P.head=-2}
   if(t>=75.1&&t<77.9)P=gest('pai',t,P,.3);
   drawChar('pai',P,F_('pai',t,fk),{x,y:1700,dir:1,t,seed:3})}
  ruaFX(t);
  // folhas desfocadas em primeiro plano
  fgBlur(()=>{ctx.globalAlpha=.55;ctx.fillStyle='#0c1220';const sw=Math.sin(t*.6)*14;ctx.beginPath();ctx.ellipse(70+sw,1480,130,230,.4,0,6.28);ctx.ellipse(10,1280,90,160,-.3,0,6.28);ctx.fill()});
  ctx.setTransform(1,0,0,1,0,0);
  const L=ruaLampLevel(t);
  ambient('#6a73b0',.5,[{x:1432,y:850,r:900,col:'#ffc470',a:.55*L},{x:1300,y:1300,r:900,col:'#ffb35c',a:.1*L}],t);
  phoneOverlay(t);
}
