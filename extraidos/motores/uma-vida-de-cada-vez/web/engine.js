// ===== ENGINE: utilidades, câmera, formas com contorno + cel shading + luz de recorte =====
const W=1080,H=1920,SCREEN_FY=700,D2R=Math.PI/180;
let ctx,CV;
const cam={x:0,y:0,z:1,shx:0,shy:0};
const LIGHT={dx:-0.7,dy:-0.5,rim:'#ffd8a0',rimA:0.8,shade:'#231d3a',shadeAmt:0.45};
const INKC='#14101a';
let INKMUL=1;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const sstep=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10)};
const ease=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const fr=x=>x-Math.floor(x);
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function parse(c){if(c[0]==='#'){const n=parseInt(c.slice(1),16);return [n>>16&255,n>>8&255,n&255]}const m=c.match(/[\d.]+/g);return [+m[0],+m[1],+m[2]]}
const mc=new Map();
function mix(a,b,t){const k=a+'|'+b+'|'+t.toFixed(3);let v=mc.get(k);if(v)return v;const A=parse(a),B=parse(b);v='rgb('+A.map((x,i)=>Math.round(lerp(x,B[i],t))).join(',')+')';mc.set(k,v);return v}
function rgba(c,a){const A=parse(c);return `rgba(${A[0]},${A[1]},${A[2]},${a})`}
const shadeCol=b=>mix(b,LIGHT.shade,LIGHT.shadeAmt);
// caminhos
function rr(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function ell(cx,cy,rx,ry,rot=0){const p=new Path2D();p.ellipse(cx,cy,rx,ry,rot,0,Math.PI*2);return p}
function poly(pts){const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p}
function cap(x1,y1,x2,y2,r1,r2){
  const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1e-6,a=Math.atan2(dy,dx);
  const ph=Math.acos(clamp((r1-r2)/L,-1,1));const p=new Path2D();
  p.moveTo(x1+r1*Math.cos(a+ph),y1+r1*Math.sin(a+ph));
  p.lineTo(x2+r2*Math.cos(a+ph),y2+r2*Math.sin(a+ph));
  p.arc(x2,y2,r2,a+ph,a-ph,true);
  p.lineTo(x1+r1*Math.cos(a-ph),y1+r1*Math.sin(a-ph));
  p.arc(x1,y1,r1,a-ph,a+ph-Math.PI*2,true);p.closePath();return p}
const limb=(len,r1,r2)=>cap(0,0,0,len,r1,r2);
const INKW=()=>clamp(7.5/cam.z,3.2,9)*INKMUL;
// forma: contorno + base + sombra em dois tons + luz de recorte
function shape(path,base,o={}){
  const iw=o.ink!==undefined?o.ink:INKW();
  ctx.lineJoin='round';ctx.lineCap='round';
  if(iw>0){ctx.strokeStyle=INKC;ctx.lineWidth=iw*2;ctx.stroke(path)}
  ctx.fillStyle=base;ctx.fill(path);
  if(o.flat)return;
  const m=ctx.getTransform().inverse();
  let lx=m.a*LIGHT.dx+m.c*LIGHT.dy,ly=m.b*LIGHT.dx+m.d*LIGHT.dy;const n=Math.hypot(lx,ly)||1;lx/=n;ly/=n;
  const sz=o.size||28;
  ctx.save();ctx.clip(path);
  if(!o.noShade){ctx.fillStyle=o.shade||shadeCol(base);ctx.fill(path);ctx.save();ctx.translate(lx*sz*.4,ly*sz*.4);ctx.fillStyle=base;ctx.fill(path);ctx.restore()}
  if(!o.noRim&&LIGHT.rimA>0){const rw=Math.max(2.2*INKMUL/Math.max(cam.z,.6),1.6);const rp=new Path2D();rp.rect(-1e5,-1e5,2e5,2e5);rp.addPath(path,new DOMMatrix().translate(-lx*rw,-ly*rw));
    ctx.globalAlpha=LIGHT.rimA;ctx.fillStyle=o.rim||LIGHT.rim;ctx.fill(rp,'evenodd')}
  ctx.restore();
}
// linha de tinta (detalhes)
function ink(path,w=3,col=INKC){ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=col;ctx.lineWidth=w*INKMUL;ctx.stroke(path)}
function line(pts,w=3,col=INKC){const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));ink(p,w,col)}
// câmera
function setCam(cx,cy,z){cam.x=cx;cam.y=cy;cam.z=z;ctx.setTransform(1,0,0,1,0,0);ctx.translate(W/2+cam.shx,SCREEN_FY+cam.shy);ctx.scale(z,z);ctx.translate(-cx,-cy)}
function camAt(keys,t){
  if(t<=keys[0][0])return keys[0].slice(1);
  for(let i=0;i<keys.length-1;i++){const a=keys[i],b=keys[i+1];
    if(t<=b[0]){const dt=b[0]-a[0];const u=dt<1e-4?1:sstep((t-a[0])/dt);return [lerp(a[1],b[1],u),lerp(a[2],b[2],u),lerp(a[3],b[3],u)]}}
  return keys[keys.length-1].slice(1)}
// efeitos
function rays(quads,color,alpha,t,sway=1){
  ctx.save();ctx.globalCompositeOperation='screen';
  quads.forEach((q,i)=>{const a=alpha*(0.8+0.2*Math.sin(t*.7+i*1.9)*sway);
    const g=ctx.createLinearGradient((q[0]+q[2])/2,(q[1]+q[3])/2,(q[4]+q[6])/2,(q[5]+q[7])/2);
    g.addColorStop(0,rgba(color,a));g.addColorStop(1,rgba(color,0));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(q[2],q[3]);ctx.lineTo(q[4],q[5]);ctx.lineTo(q[6],q[7]);ctx.closePath();ctx.fill()});
  ctx.restore()}
function dust(q,n,seed,t,col='#fff3d0',size=2.6){
  const r=rng(seed);ctx.save();ctx.globalCompositeOperation='screen';
  for(let i=0;i<n;i++){const u0=r(),v0=r(),sp=.01+r()*.025,ph=r()*6.28;
    const v=fr(v0+t*sp),u=fr(u0+Math.sin(t*.3+ph)*.03+t*sp*.4);
    const tx=lerp(q[0],q[2],u),ty=lerp(q[1],q[3],u),bx=lerp(q[6],q[4],u),by=lerp(q[7],q[5],u);
    const x=lerp(tx,bx,v)+Math.sin(t*.8+ph)*6,y=lerp(ty,by,v)+Math.cos(t*.6+ph)*5;
    const a=(0.25+0.45*Math.abs(Math.sin(t*1.3+ph)))*Math.sin(v*Math.PI);
    ctx.fillStyle=rgba(col,a);ctx.beginPath();ctx.arc(x,y,size*(0.5+r()),0,6.283);ctx.fill()}
  ctx.restore()}
function glow(x,y,r,col,a,mode='screen'){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.45,rgba(col,a*.35));g.addColorStop(1,rgba(col,0));
  ctx.save();ctx.globalCompositeOperation=mode;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
// pós (em tela): luz ambiente multiplicada + vinheta + grão
let grainCV,vigCV,fgCV;
function initFX(){
  grainCV=document.createElement('canvas');grainCV.width=grainCV.height=384;const g=grainCV.getContext('2d');const id=g.createImageData(384,384);const r=rng(7);
  for(let i=0;i<id.data.length;i+=4){const v=r()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}g.putImageData(id,0,0);
  vigCV=document.createElement('canvas');vigCV.width=W;vigCV.height=H;const v=vigCV.getContext('2d');
  const gr=v.createRadialGradient(W/2,H*.42,H*.22,W/2,H*.45,H*.78);gr.addColorStop(0,'rgba(8,6,16,0)');gr.addColorStop(.6,'rgba(8,6,16,.22)');gr.addColorStop(1,'rgba(8,6,16,.62)');v.fillStyle=gr;v.fillRect(0,0,W,H);
  fgCV=document.createElement('canvas');fgCV.width=W/8;fgCV.height=H/8}
function screenPt(x,y){return [W/2+cam.shx+(x-cam.x)*cam.z,SCREEN_FY+cam.shy+(y-cam.y)*cam.z]}
// ambiente: multiply com cor e luzes [{x,y,r,col,a}] em mundo
function ambient(col,amt,lights,t){
  ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle=mix('#ffffff',col,amt);ctx.fillRect(0,0,W,H);ctx.restore();
  ctx.save();ctx.globalCompositeOperation='screen';
  lights.forEach(L=>{const [sx,sy]=screenPt(L.x,L.y);const fl=L.flick?(1-L.flick*(0.5+0.5*Math.sin(t*37)*Math.sin(t*11))):1;glow(sx,sy,L.r*cam.z,L.col,L.a*fl,'screen')});ctx.restore()}
function finish(frame,grainA=.05){
  ctx.setTransform(1,0,0,1,0,0);
  ctx.drawImage(vigCV,0,0);
  const r=rng((frame>>1)*977+13),ox=Math.floor(r()*384),oy=Math.floor(r()*384);
  ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=grainA*2.0;
  for(let x=-ox;x<W;x+=384)for(let y=-oy;y<H;y+=384)ctx.drawImage(grainCV,x,y);ctx.restore()}
// primeiro plano desfocado: desenha em 1/8 e amplia (suaviza)
function fgBlur(fn,par=1.4){
  const f=fgCV.getContext('2d');f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,fgCV.width,fgCV.height);
  const save=ctx;ctx=f;INKMUL=0;
  ctx.setTransform(1/8,0,0,1/8,0,0);fn();
  ctx=save;INKMUL=1;ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(fgCV,0,0,W,H);ctx.restore()}

var MIXFLAG=0;
