// ===== PERSONAGENS EM PEÇAS (rig) =====
const CHARS={
 pai:{s:1,th:165,sh:155,ft:30,to:215,sw:138,ww:112,nk:20,hw:58,hh:68,ua:130,fa:120,hipw:20,
  r:{th:[34,25],sh:[25,17],ua:[23,18],fa:[18,12]},skin:'#b8805a',hair:'#2a1b16',shirt:'#4f6e8a',pants:'#4a3f3a',shoes:'#2c2a33',sleeveU:.5,sleeveF:0,style:'pai'},
 mae:{s:.94,th:160,sh:150,ft:28,to:205,sw:118,ww:94,nk:20,hw:54,hh:64,ua:124,fa:112,hipw:18,
  r:{th:[32,23],sh:[23,16],ua:[19,15],fa:[15,11]},skin:'#c58c68',hair:'#2b1812',shirt:'#a94f3d',pants:'#34415c',shoes:'#5a4638',sleeveU:1,sleeveF:.35,style:'mae'},
 filho:{s:.5,th:150,sh:140,ft:34,to:200,sw:130,ww:118,nk:14,hw:78,hh:84,ua:120,fa:105,hipw:22,
  r:{th:[36,29],sh:[28,22],ua:[25,20],fa:[20,14]},skin:'#c48a66',hair:'#3a2418',shirt:'#86a8cc',pants:'#86a8cc',shoes:'#d8c9a8',sleeveU:1,sleeveF:1,style:'filho'},
 carlos:{s:1.03,th:168,sh:158,ft:30,to:222,sw:154,ww:130,nk:22,hw:62,hh:72,ua:132,fa:122,hipw:22,
  r:{th:[36,27],sh:[27,19],ua:[25,20],fa:[20,13]},skin:'#d9a883',hair:'#4a3a30',shirt:'#8f98a2',pants:'#b49a6e',shoes:'#5a4630',sleeveU:1,sleeveF:1,style:'carlos'}
};
CHARS.lucia=Object.assign({},CHARS.mae,{style:'mae',hair:'#bdb9b6',skin:'#d0a688',shirt:'#6b4f7a',pants:'#4a3f46',s:.88,glasses:1,sleeveU:1,sleeveF:1});
CHARS.op1=Object.assign({},CHARS.carlos,{style:'op',skin:'#a9724f',shirt:'#c9b46a',pants:'#3f4a5c',helmet:'#e8c53a',sleeveU:.5,sleeveF:0,s:.97,hair:'#2a1b16'});
CHARS.op2=Object.assign({},CHARS.pai,{style:'op',skin:'#d3a07c',shirt:'#6f8f6a',pants:'#5a4a3a',helmet:'#e8792b',s:1.0});
CHARS.op3=Object.assign({},CHARS.pai,{style:'op',skin:'#8a5a3c',shirt:'#a64a3a',pants:'#2f3a4a',helmet:'#f4f2ec',s:.95});
const P0={bx:0,by:0,lean:0,head:0,side:0,aL1:2,aL2:5,aR1:-12,aR2:6,lL1:0,lL2:0,lR1:0,lR2:0,fL:0,fR:0,holdL:null,holdR:null,noLegs:0,sack:0,seed:0};
const F0={look:[0,0],blink:0,browL:0,browR:0,tilt:0,open:1,mo:0,mw:1,mc:0,turn:0,hr:0,tear:0,blush:0,sweat:0,dirt:0};
var HANDS={};var DEFER=[];
function recHand(n,sd){const m=ctx.getTransform();HANDS[n+sd]={x:(m.e-W/2-cam.shx)/cam.z+cam.x,y:(m.f-SCREEN_FY-cam.shy)/cam.z+cam.y}}
const rot=a=>ctx.rotate(-a*D2R);
function blinkAt(seed,t){const r=rng(seed*31+5);let tt=r()*2;while(tt<t-.2){const b=tt;tt+=2+r()*3;if(t>=b&&t<b+.14)return Math.sin((t-b)/.14*Math.PI)}
  // varre
  let x=r()*2,rr2=rng(seed*31+5);rr2();x=rr2()*2; return 0}
function blinkF(seed,t){const r=rng(seed*131+9);let tt=1+r()*2;for(let i=0;i<60&&tt<t+.5;i++){if(t>=tt&&t<tt+.13)return Math.sin((t-tt)/.13*Math.PI);tt+=2+r()*3}return 0}
function lerpObj(a,b,u){const o={};for(const k in b){if(typeof b[k]==='number'&&typeof a[k]==='number')o[k]=lerp(a[k],b[k],u);else if(Array.isArray(b[k]))o[k]=b[k].map((v,i)=>lerp(a[k][i],v,u));else o[k]=u<.5?a[k]:b[k]}return o}
function mixPose(a,b,u){a=Object.assign({},P0,a);b=Object.assign({},P0,b);return lerpObj(a,b,sstep(u))}
function mixFace(a,b,u){a=Object.assign({},F0,a);b=Object.assign({},F0,b);return lerpObj(a,b,sstep(u))}
// timeline de poses: keys [[t,pose],...]
function poseAt(keys,t){if(t<=keys[0][0])return Object.assign({},P0,keys[0][1]);for(let i=0;i<keys.length-1;i++){if(t<=keys[i+1][0])return mixPose(keys[i][1],keys[i+1][1],(t-keys[i][0])/(keys[i+1][0]-keys[i][0]))}return Object.assign({},P0,keys[keys.length-1][1])}
function faceAt(keys,t){if(t<=keys[0][0])return Object.assign({},F0,keys[0][1]);for(let i=0;i<keys.length-1;i++){if(t<=keys[i+1][0])return mixFace(keys[i][1],keys[i+1][1],(t-keys[i][0])/(keys[i+1][0]-keys[i][0]))}return Object.assign({},F0,keys[keys.length-1][1])}
// caminhada: fase em ciclos
function walk(ph,amp=1,side=.7){const s=Math.sin(ph*6.283),c=Math.cos(ph*6.283);
  return {side,by:0,lean:3*amp,lL1:s*30*amp,lL2:-(Math.max(0,-c)*0+Math.max(0,s)*0)-22*Math.max(0,-s)*amp-6,lR1:-s*30*amp,lR2:-22*Math.max(0,s)*amp-6,fL:0,fR:0,aL1:-s*26*amp,aL2:10+8*Math.max(0,-s)*amp,aR1:s*26*amp,aR2:10+8*Math.max(0,s)*amp}}
// ---- desenho da criança
var DESENHO_V=1;
function drawDesenho(w,h,bright=1){
  shape(rr(-w/2,-h/2,w,h,4),'#f4ecd6',{noShade:1,ink:INKW()*.6});
  ctx.save();ctx.clip(rr(-w/2,-h/2,w,h,4));
  // sol
  ctx.fillStyle='#f2b631';ctx.beginPath();ctx.arc(w*.32,-h*.28,h*.11,0,6.283);ctx.fill();
  ctx.strokeStyle='#f2b631';ctx.lineWidth=2.2;for(let i=0;i<8;i++){const a=i*.785;ctx.beginPath();ctx.moveTo(w*.32+Math.cos(a)*h*.14,-h*.28+Math.sin(a)*h*.14);ctx.lineTo(w*.32+Math.cos(a)*h*.2,-h*.28+Math.sin(a)*h*.2);ctx.stroke()}
  // grama
  ctx.fillStyle='#7fb069';ctx.fillRect(-w/2,h*.28,w,h*.22);
  // casa
  ctx.fillStyle='#d9694f';ctx.fillRect(-w*.22,-h*.02,w*.44,h*.3);
  ctx.fillStyle='#8a3b2d';ctx.beginPath();ctx.moveTo(-w*.27,-h*.02);ctx.lineTo(0,-h*.3);ctx.lineTo(w*.27,-h*.02);ctx.closePath();ctx.fill();
  ctx.fillStyle='#5b8ec9';ctx.fillRect(-w*.16,h*.06,w*.12,w*.12);ctx.fillRect(w*.05,h*.06,w*.12,w*.12);
  ctx.fillStyle='#6b4a2b';ctx.fillRect(-w*.04,h*.14,w*.09,h*.14);
  // família (palitos)
  ctx.strokeStyle='#2b2b2b';ctx.lineWidth=2;(DESENHO_V===2?[[-.42,1],[-.3,1],[-.2,.6]]:[[-.4,1],[-.33,1],[-.27,.6]]).forEach(([x,s])=>{const X=w*x,Y=h*.2;ctx.beginPath();ctx.arc(X,Y-h*.1*s,h*.035*s,0,6.283);ctx.moveTo(X,Y-h*.065*s);ctx.lineTo(X,Y+h*.03);ctx.moveTo(X-h*.04*s,Y-h*.01);ctx.lineTo(X+h*.04*s,Y-h*.01);ctx.stroke()});
  if(DESENHO_V===2){ctx.strokeStyle='#2b2b2b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(w*-.42-h*.04,h*.19);ctx.lineTo(w*-.2+h*.03,h*.19);ctx.stroke()}
  // coração
  ctx.fillStyle='#e0334a';ctx.beginPath();ctx.arc(w*.38,h*.0,h*.04,0,6.283);ctx.arc(w*.38+h*.05,h*0,h*.04,0,6.283);ctx.fill();
  ctx.restore()}
function drawHeld(name,hand){
  if(!name)return;ctx.save();
  {const m=ctx.getTransform();const sc=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c));const iv=new DOMMatrix([m.a,m.b,m.c,m.d,0,0]).inverse();ctx.transform(iv.a*sc,iv.b*sc,iv.c*sc,iv.d*sc,0,0)}
  if(name==='pasta'){ctx.translate(-6,6);ctx.rotate(.08);
    shape(poly([[-8,-6],[-10,-20],[2,-34],[14,-18],[10,-4]]),'#f1ead2',{noShade:1,ink:INKW()*.6}); // papéis saindo
    shape(rr(-48,0,92,128,6),'#b08a52');ink(poly([[-48,34],[-30,38],[-12,33],[8,40],[30,36],[44,41]]),2.2,'#6b5330');ink(poly([[-40,90],[-10,96],[24,88],[40,96]]),2.2,'#6b5330');
    shape(poly([[-48,0],[-30,-6],[-4,-2],[22,-7],[44,0],[44,12],[-48,12]]),'#c29a5c',{noShade:1,ink:INKW()*.5})}
  if(name==='aviso'){ctx.translate(0,-114);ctx.rotate(.03);shape(rr(-44,-4,88,118,3),'#f7f0dc',{noShade:1});
    ctx.fillStyle='#c9302c';ctx.fillRect(-44,-4,88,20);ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('AVISO',0,11);
    ctx.fillStyle='#555';for(let i=0;i<7;i++)ctx.fillRect(-34,28+i*12,i%3===2?40:68,3);ctx.fillStyle='#c9302c';ctx.fillRect(-34,104,30,4)}
  if(name==='desenho'){ctx.translate(4,-52);ctx.rotate(-.06);drawDesenho(118,92)}
  if(name==='celular'){ctx.translate(-2,-46);shape(rr(-20,-10,42,84,8),'#1c1c24');ctx.fillStyle='#5ea0ff';ctx.fillRect(-16,-4,34,70);ctx.fillStyle='#fff';ctx.fillRect(-12,4,26,7);ctx.fillRect(-12,16,18,5)}
  if(name==='travessa'){ctx.translate(0,-6);shape(P2('M-74 -6 Q-70 36 0 40 Q70 36 74 -6 Z'),'#e9e0c8');shape(ell(0,-6,74,13),'#f4efe0');
    ctx.fillStyle='#d9a35c';ctx.beginPath();ctx.ellipse(-22,-12,30,11,0,0,6.28);ctx.fill();ctx.fillStyle='#8a3b2d';ctx.beginPath();ctx.ellipse(26,-11,26,10,0,0,6.28);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=5;ctx.lineCap='round';for(let k=0;k<3;k++){ctx.beginPath();const x=-30+k*30,ph=(performance.now?0:0)+k;ctx.moveTo(x,-26);ctx.bezierCurveTo(x-10,-44,x+10,-58,x,-76);ctx.stroke()}}
  if(name==='concha'){ctx.translate(0,-30);shape(rr(-4,-80,8,96),'#9aa0a8',{noShade:1,ink:INKW()*.5});shape(P2('M-26 16 Q0 44 26 16 Z'),'#6a707a');ctx.fillStyle='#8a3b2d';ctx.beginPath();ctx.ellipse(0,16,24,7,0,0,6.28);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=4;ctx.lineCap='round';for(let k=0;k<2;k++){ctx.beginPath();const x=-10+k*20;ctx.moveTo(x,6);ctx.bezierCurveTo(x-8,-8,x+8,-20,x,-34);ctx.stroke()}}
  if(name==='caixa'){ctx.translate(0,14);ink(P2('M-22 6 Q0 -16 22 6'),6,'#3a3a40');shape(rr(-52,6,104,62,6),'#c0392b');shape(rr(-52,6,104,16,4),'#8f2a20',{noShade:1,ink:INKW()*.5});shape(rr(-9,22,18,14,3),'#c9c9c9',{noShade:1,ink:INKW()*.4})}
  if(name==='giz'){ctx.translate(6,6);ctx.rotate(.5);shape(rr(-4,-4,9,40,2),'#d9694f',{noShade:1,ink:INKW()*.5})}
  if(name==='garrafa'){ctx.translate(2,-30);shape(rr(-13,-14,26,90,10),'#a6d4ee',{noShade:0});shape(rr(-8,-26,16,14,3),'#2a6fb8');ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(-8,-2,5,60)}
  ctx.restore()}
var HAND_DIRT=0;
function drawHand(c){const r=c.r.fa[1]*1.3;
  ctx.save();ctx.translate(r*.5,r*.1);ctx.rotate(-.55);shape(cap(0,0,0,r*1.5,r*.5,r*.4),c.skin);ctx.restore();
  shape(new Path2D(`M${-r*1.1} ${r*.2} Q${-r*1.25} ${r*1.9} ${-r*.5} ${r*2.3} Q0 ${r*2.5} ${r*.7} ${r*2.2} Q${r*1.3} ${r*1.7} ${r*1.1} ${r*.2} Z`),c.skin);
  line([[-r*.35,r*2.15],[-r*.3,r*1.5]],2,'rgba(60,30,20,.5)');line([[r*.2,r*2.3],[r*.2,r*1.55]],2,'rgba(60,30,20,.5)');
  if(HAND_DIRT>0){ctx.fillStyle=`rgba(150,146,134,${.7*HAND_DIRT})`;ctx.beginPath();ctx.ellipse(-r*.2,r*1.2,r*.8,r*.55,.3,0,6.28);ctx.ellipse(r*.3,r*2,r*.6,r*.4,-.4,0,6.28);ctx.fill();ctx.strokeStyle=`rgba(170,50,40,${.8*HAND_DIRT})`;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-r*.6,r*1.5);ctx.lineTo(-r*.1,r*1.9);ctx.moveTo(r*.1,r*1.0);ctx.lineTo(r*.5,r*1.5);ctx.stroke()}}
function drawSack(){ // saco de cimento no ombro
  shape(rr(-70,-52,140,104,16),'#cfc8b8');ink(poly([[-70,-20],[70,-14]]),2.5,'#8a8272');
  ctx.fillStyle='#c0392b';ctx.fillRect(-40,-8,80,22);ctx.fillStyle='#fff';ctx.font='bold 17px sans-serif';ctx.textAlign='center';ctx.fillText('CIMENTO',0,9);
  ctx.fillStyle='rgba(120,114,100,.35)';ctx.beginPath();ctx.arc(-28,30,18,0,6.28);ctx.arc(34,-30,14,0,6.28);ctx.fill()}
// ---- cabeça e rosto
function drawHead(c,F,P,t,seed){ctx.save();const tn_=clamp(F.turn,-1,1);ctx.translate(tn_*c.hw*.1,0);ctx.scale(1-.15*Math.abs(tn_),1);drawHead0(c,F,P,t,seed);ctx.restore()}
function drawHead0(c,F,P,t,seed){
  const hw=c.hw,hh=c.hh,tn=clamp(F.turn,-1,1),sh=tn*hw*.55;
  const hair=c.hair,skin=c.skin;
  // cabelo de trás
  if(c.style==='mae'){shape(ell(-hw*.62,hh*.1,hw*.36,hh*.7),hair)}
  if(c.style==='mae'){shape(ell(-hw*.55,-hh*1.0,hw*.42,hw*.42),hair)} // coque
  // orelha
  const ex=-hw*.98+Math.max(0,-tn)*0;const e2=hw*.98;
  if(tn<.28)shape(ell(-hw*.98+sh*.2,hh*.12,hw*.14,hh*.2),skin);if(tn>-.28)shape(ell(hw*.98+sh*.2,hh*.12,hw*.14,hh*.2),skin);
  // rosto
  const p=new Path2D();p.moveTo(-hw,-hh*.1);p.bezierCurveTo(-hw,-hh*1.08,hw,-hh*1.08,hw,-hh*.1);p.bezierCurveTo(hw,hh*.55,hw*.55,hh,0,hh);p.bezierCurveTo(-hw*.55,hh,-hw,hh*.55,-hw,-hh*.1);
  shape(p,skin,{size:hw*.5});ctx.save();ctx.clip(p);
  if(F.blush>0){ctx.fillStyle=`rgba(224,100,100,${.35*F.blush})`;ctx.beginPath();ctx.ellipse(-hw*.5+sh,hh*.32,hw*.16,hh*.09,0,0,6.28);ctx.ellipse(hw*.5+sh,hh*.32,hw*.16,hh*.09,0,0,6.28);ctx.fill()}
  if(c.style==='carlos'){ctx.fillStyle='rgba(50,36,30,.28)';const r=rng(5);for(let i=0;i<70;i++){const a=r()*3.14,rd=r();const x=Math.cos(a)*hw*.78*rd+sh,y=hh*.35+Math.sin(a)*hh*.5*rd;if(y>hh*.3)ctx.fillRect(x,y,2,2)}}
  // olhos
  const ey=-hh*.02,eg=hw*.43;
  const bl=Math.max(F.blink,0);
  [-1,1].forEach(sd=>{
    const ex2=sd*eg+sh,far=(tn*sd>0.3)?1-(Math.abs(tn)-.3)*.7:1;const rx=hw*.19*far,ry=hh*.15;
    const op=clamp(F.open*(1-bl),0,1.4);
    const ep=ell(ex2,ey,rx,ry*Math.min(op,1.15)+.5);
    ctx.save();ctx.fillStyle='#f7f3ec';ctx.fill(ep);ctx.clip(ep);
    const lx=F.look[0]*rx*.55,ly=F.look[1]*ry*.5;
    ctx.fillStyle=c.style==='carlos'?'#4a3322':'#3a261b';ctx.beginPath();ctx.arc(ex2+lx,ey+ly,ry*.78,0,6.28);ctx.fill();
    ctx.fillStyle='#0d0a0c';ctx.beginPath();ctx.arc(ex2+lx,ey+ly,ry*.4,0,6.28);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(ex2+lx-ry*.25,ey+ly-ry*.28,ry*.2,0,6.28);ctx.fill();
    if(F.tear>0){ctx.fillStyle=`rgba(190,225,255,${.55*F.tear})`;ctx.fillRect(ex2-rx,ey+ry*.35,rx*2,ry)}
    // pálpebra pesada
    const lid=clamp(1-op,0,1)*ry*2;ctx.fillStyle=skin;ctx.fillRect(ex2-rx-2,ey-ry-3,rx*2+4,lid*.9+3);
    ctx.restore();
    ink(ep,2.6);
    if(F.tear>0){ctx.fillStyle=`rgba(200,230,255,${.8*F.tear})`;ctx.beginPath();ctx.ellipse(ex2,ey+ry*.9,rx*.9,ry*.22,0,0,6.28);ctx.fill()}
    // sobrancelha
    const bk=sd<0?F.browL:F.browR;const inner=sd*(-1);const by=ey-ry*2.0-bk*5;const til=F.tilt*10;
    const bp=new Path2D();const bx0=ex2-sd*rx*1.25,bx1=ex2+sd*rx*1.1;
    bp.moveTo(ex2-rx*1.25,by+(sd<0?-til:til)*.0+ (sd<0?til:-til)*.0);
    // ponta interna (mais perto do centro) sobe/desce com tilt
    const innerX=ex2-sd*rx*1.15,outerX=ex2+sd*rx*1.25;
    const innerY=by+til*1.0 -(F.tilt<0?-F.tilt*0:0),outerY=by-til*.6;
    const bp2=new Path2D();bp2.moveTo(innerX,innerY);bp2.quadraticCurveTo(ex2,by-5-Math.abs(F.tilt)*2,outerX,outerY);
    ctx.lineCap='round';ctx.strokeStyle=hair;ctx.lineWidth=c.style==='mae'?7:10;ctx.stroke(bp2)});
  if(c.glasses){ctx.strokeStyle='#2a2430';ctx.lineWidth=4.2;[-1,1].forEach(sd=>{ctx.beginPath();ctx.ellipse(sd*hw*.43+sh,hh*-.02,hw*.27,hh*.2,0,0,6.28);ctx.stroke()});ctx.beginPath();ctx.moveTo(sh-hw*.16,-hh*.04);ctx.lineTo(sh+hw*.16,-hh*.04);ctx.stroke();ctx.strokeStyle='rgba(90,50,40,.35)';ctx.lineWidth=2.4;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(sh-hw*.5,-hh*.52+k*10);ctx.quadraticCurveTo(sh,-hh*.58+k*10,sh+hw*.5,-hh*.52+k*10);ctx.stroke()}}
  // nariz
  ctx.strokeStyle='rgba(60,30,20,.55)';ctx.lineWidth=3.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sh-3,hh*.16);ctx.quadraticCurveTo(sh+hw*.1,hh*.36,sh-hw*.06,hh*.38);ctx.stroke();
  // boca
  const my=hh*.58,mw=hw*.34*F.mw,open=clamp(F.mo,0,1)*hh*.3,mc=F.mc*hw*.14;
  const mp=new Path2D();
  if(open<2.5){mp.moveTo(sh-mw,my-mc*.3);mp.quadraticCurveTo(sh,my+mc*1.1+2,sh+mw,my-mc*.3);ctx.strokeStyle='#4b1d1d';ctx.lineWidth=4.2;ctx.lineCap='round';ctx.stroke(mp)}
  else{mp.moveTo(sh-mw,my-mc*.5);mp.quadraticCurveTo(sh,my-open*.35-mc*.4,sh+mw,my-mc*.5);mp.quadraticCurveTo(sh+mw*.8,my+open*1.15,sh,my+open*1.2);mp.quadraticCurveTo(sh-mw*.8,my+open*1.15,sh-mw,my-mc*.5);mp.closePath();
    ctx.fillStyle='#5a1f26';ctx.fill(mp);ctx.save();ctx.clip(mp);ctx.fillStyle='#f4efe6';ctx.fillRect(sh-mw,my-open*.4,mw*2,open*.38);ctx.fillStyle='#c25a63';ctx.beginPath();ctx.ellipse(sh,my+open*1.1,mw*.6,open*.45,0,0,6.28);ctx.fill();ctx.restore();ink(mp,3)}
  if(c.style==='carlos'){shape(poly([[sh-mw*1.1,my-hh*.1],[sh,my-hh*.17],[sh+mw*1.1,my-hh*.1],[sh+mw*.9,my-hh*.03],[sh,my-hh*.09],[sh-mw*.9,my-hh*.03]]),'#3b2c24',{noShade:1,ink:INKW()*.4})}
  if(F.sweat>0){ctx.fillStyle=`rgba(190,225,255,${.85*F.sweat})`;ctx.beginPath();ctx.moveTo(hw*.78,-hh*.55);ctx.quadraticCurveTo(hw*.92,-hh*.3,hw*.78,-hh*.22);ctx.quadraticCurveTo(hw*.64,-hh*.3,hw*.78,-hh*.55);ctx.fill();ink(new Path2D(),1)}
  if(F.dirt>0){ctx.fillStyle=`rgba(120,110,95,${.4*F.dirt})`;ctx.beginPath();ctx.ellipse(-hw*.35,hh*.15,hw*.2,hh*.1,.4,0,6.28);ctx.ellipse(hw*.3,hh*.45,hw*.17,hh*.08,-.3,0,6.28);ctx.fill()}
  ctx.restore();
  ctx.save();ctx.translate(sh*.22,0);
  // cabelo da frente
  if(c.style==='pai'){shape(new Path2D('M'+(-hw*1.02)+' '+(-hh*.12)+' C '+(-hw*1.1)+' '+(-hh*1.15)+' '+(hw*1.1)+' '+(-hh*1.2)+' '+(hw*1.03)+' '+(-hh*.12)+' C '+(hw*.8)+' '+(-hh*.45)+' '+(hw*.3)+' '+(-hh*.62)+' '+(-hw*.1)+' '+(-hh*.58)+' C '+(-hw*.55)+' '+(-hh*.55)+' '+(-hw*.88)+' '+(-hh*.4)+' '+(-hw*1.02)+' '+(-hh*.12)+' Z'),hair)}
  if(c.style==='mae'){shape(new Path2D('M'+(-hw*1.04)+' '+(-hh*.05)+' C '+(-hw*1.15)+' '+(-hh*1.15)+' '+(hw*1.1)+' '+(-hh*1.2)+' '+(hw*1.04)+' '+(-hh*.05)+' C '+(hw*.9)+' '+(-hh*.5)+' '+(hw*.2)+' '+(-hh*.68)+' '+(-hw*.25)+' '+(-hh*.6)+' C '+(-hw*.7)+' '+(-hh*.45)+' '+(-hw*.95)+' '+(-hh*.3)+' '+(-hw*1.04)+' '+(-hh*.05)+' Z'),hair);
    shape(ell(hw*.9+sh*.2,hh*.4,6,10),'#d5a34c',{noShade:1,ink:INKW()*.5})}
  if(c.style==='filho'){shape(new Path2D('M'+(-hw*1.03)+' '+(-hh*.1)+' C '+(-hw*1.12)+' '+(-hh*1.12)+' '+(hw*1.12)+' '+(-hh*1.12)+' '+(hw*1.03)+' '+(-hh*.1)+' C '+(hw*.8)+' '+(-hh*.5)+' '+(hw*.1)+' '+(-hh*.5)+' '+(-hw*.3)+' '+(-hh*.46)+' C '+(-hw*.7)+' '+(-hh*.44)+' '+(-hw*.95)+' '+(-hh*.3)+' '+(-hw*1.03)+' '+(-hh*.1)+' Z'),hair);
    shape(poly([[-hw*.05,-hh*1.02],[hw*.1,-hh*1.34],[hw*.3,-hh*1.0]]),hair)}
  if(c.style==='carlos'||c.style==='op'){ // capacete
    shape(new Path2D('M'+(-hw*1.08)+' '+(-hh*.18)+' C '+(-hw*1.12)+' '+(-hh*1.45)+' '+(hw*1.12)+' '+(-hh*1.45)+' '+(hw*1.08)+' '+(-hh*.18)+' Z'),c.helmet||'#f4f2ec',{size:hw*.5});
    shape(rr(-hw*1.25,-hh*.28,hw*2.5,hh*.16,hh*.08),mix(c.helmet||'#f4f2ec','#000000',.08));
    ink(poly([[-hw*.12,-hh*1.3],[-hw*.12,-hh*.3]]),3);ink(poly([[hw*.12,-hh*1.3],[hw*.12,-hh*.3]]),3);
    shape(rr(-hw*.34,-hh*.85,hw*.68,hh*.2,6),'#e07b2d',{noShade:1,ink:INKW()*.5})}
  ctx.restore()}
// ---- personagem completo
function drawChar(name,P,F,o){
  const c=CHARS[name];P=Object.assign({},P0,P);F=Object.assign({},F0,F);
  const SW=o.swapArms===undefined?1:o.swapArms;const S=c.s*(o.scale||1),dir=o.dir||1;F=Object.assign({},F,{turn:F.turn*dir,look:[F.look[0]*dir,F.look[1]]});const t=o.t||0;
  if(!P.noLegs&&o.shadow!==false){ctx.save();const sw=(72+26*Math.abs(P.lean||0)/20)*S;const ox=-LIGHT.dx*16*S;[[1.0,.16],[.62,.22],[.34,.26]].forEach(([k,a])=>{ctx.fillStyle='rgba(8,6,16,'+a+')';ctx.beginPath();ctx.ellipse(o.x+ox,o.y+3*S,sw*k,15*S*k+2,0,0,6.283);ctx.fill()});ctx.restore()}
  ctx.save();ctx.translate(o.x,o.y);ctx.scale(dir*S,S);const oldI=INKMUL;INKMUL=oldI/S;const M0=ctx.getTransform(),I0=INKMUL,LATER=[];
  const br=Math.sin(t*1.9+P.seed)*1.0;
  const ah=a=>c.th*Math.cos(P['l'+a+'1']*D2R)+c.sh*Math.cos((P['l'+a+'1']+P['l'+a+'2'])*D2R);
  const legH=P.noLegs?(c.th+c.sh):Math.min(ah('L'),ah('R'));
  const hipY=-(legH+c.ft)+P.by,hipX=P.bx;
  const sd=P.side;const hw0=c.ww/2*(1-.28*sd),hw1=c.sw/2*(1-.28*sd);
  const sx=hw1*.62;const sY=-c.to+24;
  // braço de trás
  function arm(sdn,foreOnly){
    const sgn=sdn==='L'?-1:1;
    ctx.save();ctx.translate(hipX,hipY);ctx.rotate(P.lean*D2R);ctx.translate(sgn*sx*(1-.3*sd),sY);
    rot(P['a'+sdn+'1']+Math.sin(t*1.15+P.seed*1.7+(sdn==='L'?1.3:0))*1.6);
    if(!foreOnly){shape(ell(0,0,c.r.ua[0]+2,c.r.ua[0]+2),c.sleeveU>0?c.shirt:c.skin);
    shape(limb(c.ua,c.r.ua[0],c.r.ua[1]),c.skin);
    if(c.sleeveU>0){const u=Math.min(c.sleeveU,1);shape(limb(c.ua*u,c.r.ua[0]+3,lerp(c.r.ua[0],c.r.ua[1],u)+3),c.shirt)}}
    ctx.translate(0,c.ua);rot(P['a'+sdn+'2']+Math.sin(t*1.4+P.seed+(sdn==='L'?2:0))*1.8);
    shape(limb(c.fa,c.r.fa[0],c.r.fa[1]),c.skin);
    if(c.sleeveF>0){shape(limb(c.fa*c.sleeveF,c.r.fa[0]+3,lerp(c.r.fa[0],c.r.fa[1],c.sleeveF)+3),c.shirt)}
    ctx.translate(0,c.fa);
    recHand(name,sdn);
    if(P.itemFront&&P['hold'+sdn]){DEFER.push({m:ctx.getTransform(),n:P['hold'+sdn],c:c});}else drawHeld(P['hold'+sdn]);
    drawHand(c);
    ctx.restore()}
  arm(SW?'R':'L');if(o.deferArms)LATER.push(()=>{ctx.save();ctx.setTransform(M0);const sv=INKMUL;INKMUL=I0;arm(SW?'R':'L',true);INKMUL=sv;ctx.restore()});
  // pernas
  if(!P.noLegs){['L','R'].forEach(sdn=>{
    ctx.save();ctx.translate(hipX+(sdn==='L'?-1:1)*c.hipw*(1-.6*sd),hipY);rot(P['l'+sdn+'1']);
    shape(limb(c.th,c.r.th[0],c.r.th[1]),c.pants);ctx.translate(0,c.th);rot(P['l'+sdn+'2']);shape(limb(c.sh,c.r.sh[0],c.r.sh[1]),c.pants);
    ctx.translate(0,c.sh);rot(-(P['l'+sdn+'1']+P['l'+sdn+'2'])+P['f'+sdn]);
    shape(new Path2D('M-18 -10 L22 -10 Q46 -2 58 14 Q62 24 52 26 L-18 26 Z'),c.shoes);ctx.fillStyle='#e8e2d4';ctx.fillRect(-18,20,70,6);ctx.restore()})}
  ctx.save();ctx.translate(0,0);
  // tronco (+ respiração)
  ctx.save();ctx.translate(hipX,hipY);
  // caixa do quadril (calça)
  const hb=rr(-hw0-2,-18,hw0*2+4,52,10);
  ctx.save();ctx.rotate(P.lean*D2R*.3);shape(hb,c.pants);ctx.restore();
  ctx.restore();
  ctx.save();ctx.translate(hipX,hipY);ctx.rotate(P.lean*D2R);
  const to=c.to+br*1.2;
  const tp=new Path2D();tp.moveTo(-hw0,4);tp.lineTo(hw0,4);tp.quadraticCurveTo(hw0+8,-to*.45,hw1,-to*.86);tp.quadraticCurveTo(hw1+3,-to,hw1-26,-to-3);tp.quadraticCurveTo(0,-to-20,-hw1+26,-to-3);tp.quadraticCurveTo(-hw1-3,-to,-hw1,-to*.86);tp.quadraticCurveTo(-hw0-8,-to*.45,-hw0,4);tp.closePath();
  shape(tp,c.shirt,{size:hw1*.6});
  // detalhes da roupa
  if(c.style==='pai'){ink(new Path2D('M'+(-hw1*.3)+' '+(-to)+' Q 0 '+(-to+34)+' '+(hw1*.3)+' '+(-to)),4)}
  if(c.style==='mae'){ink(new Path2D('M'+(-hw1*.34)+' '+(-to)+' Q 0 '+(-to+44)+' '+(hw1*.34)+' '+(-to)),4);ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(-hw0,-14,hw0*2,10)}
  if(c.style==='filho'){ctx.fillStyle='#f2d36b';[[-30,-150],[24,-110],[-8,-62],[40,-168],[-44,-90]].forEach(([x,y])=>{ctx.beginPath();for(let k=0;k<5;k++){const a=k*1.2566-1.57;ctx.lineTo(x+Math.cos(a)*10,y+Math.sin(a)*10);ctx.lineTo(x+Math.cos(a+.628)*4.5,y+Math.sin(a+.628)*4.5)}ctx.fill()});ink(new Path2D('M'+(-hw1*.34)+' '+(-to)+' Q 0 '+(-to+30)+' '+(hw1*.34)+' '+(-to)),3.5)}
  if(c.style==='carlos'){ // colete refletivo
    shape(poly([[-hw1*.62,-to],[-hw1*.34,-to],[-hw1*.3,6],[-hw0*.7,6],[-hw1*.7,-to*.85]]),'#e8792b',{ink:INKW()*.6});
    shape(poly([[hw1*.62,-to],[hw1*.34,-to],[hw1*.3,6],[hw0*.7,6],[hw1*.7,-to*.85]]),'#e8792b',{ink:INKW()*.6});
    ctx.fillStyle='#e9e6c8';ctx.fillRect(-hw1*.62,-to*.42,hw1*1.24,12);ctx.fillRect(-hw1*.62,-to*.14,hw1*1.24,12);
    ctx.save();ctx.globalAlpha=.9;ctx.fillStyle='#8f98a2';ctx.restore()}
  if(P.tuck){ctx.save();ctx.translate(hw0*.5,-to*.5);ctx.rotate(.08);shape(rr(-30,-64,60,150,5),'#b08a52');ink(poly([[-30,-6],[-14,-2],[6,-8],[30,-3]]),2.2,'#6b5330');shape(poly([[-24,-64],[-18,-82],[0,-90],[16,-80],[24,-64]]),'#f1ead2',{noShade:1,ink:INKW()*.6});ctx.restore()}
  if(P.sack){ctx.save();ctx.translate(hw1*.1,-to-4);ctx.rotate(.18);drawSack();ctx.restore()}
  // pescoço e cabeça
  ctx.save();const neckTopY=-to-c.nk;
  ctx.save();shape(cap(0,-to+10,0,neckTopY-4,c.hw*.33,c.hw*.3),c.skin,{noRim:0});ctx.restore();
  ctx.translate(0,neckTopY-c.hh*.74);ctx.rotate(P.head*D2R+F.hr*D2R);
  if(o.back){ // visto de costas
    const hw=c.hw,hh=c.hh;
    shape(ell(-hw*.98,hh*.12,hw*.14,hh*.2),c.skin);shape(ell(hw*.98,hh*.12,hw*.14,hh*.2),c.skin);
    shape(new Path2D(`M${-hw*1.02} ${hh*.1} C ${-hw*1.1} ${-hh*1.15} ${hw*1.1} ${-hh*1.15} ${hw*1.02} ${hh*.1} C ${hw*.9} ${hh*.62} ${hw*.4} ${hh*.88} 0 ${hh*.9} C ${-hw*.4} ${hh*.88} ${-hw*.9} ${hh*.62} ${-hw*1.02} ${hh*.1} Z`),mix(c.hair,'#6a5a52',.35),{size:hw*.6});
    ctx.strokeStyle='rgba(255,235,210,.22)';ctx.lineWidth=3;ctx.lineCap='round';for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(k*hw*.28,-hh*.8+Math.abs(k)*8);ctx.quadraticCurveTo(k*hw*.34,-hh*.2,k*hw*.3,hh*.5);ctx.stroke()}
    shape(poly([[-hw*.5,hh*.86],[hw*.5,hh*.86],[hw*.36,hh*1.12],[-hw*.36,hh*1.12]]),c.skin,{noRim:1});
  } else {ctx.rotate(0);drawHead(c,F,P,t,o.seed||1)}
  ctx.restore();
  ctx.restore();
  arm(SW?'L':'R');if(o.deferArms)LATER.push(()=>{ctx.save();ctx.setTransform(M0);const sv=INKMUL;INKMUL=I0;arm(SW?'L':'R',true);INKMUL=sv;ctx.restore()});
  while(DEFER.length){const d=DEFER.pop();ctx.save();ctx.setTransform(d.m);drawHeld(d.n);drawHand(d.c);ctx.restore()}
  ctx.restore();INKMUL=oldI;ctx.restore();
  return ()=>{LATER.forEach(f=>f());while(DEFER.length){const d=DEFER.pop();ctx.save();ctx.setTransform(d.m);const sv=INKMUL;INKMUL=I0;drawHeld(d.n);drawHand(d.c);INKMUL=sv;ctx.restore()}}}
