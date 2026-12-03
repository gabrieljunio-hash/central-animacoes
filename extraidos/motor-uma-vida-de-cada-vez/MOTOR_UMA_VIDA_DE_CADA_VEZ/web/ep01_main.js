CV=document.getElementById('c');const CTX=CV.getContext('2d');ctx=CTX;initFX();
const BV=document.createElement('canvas');BV.width=W;BV.height=H;const BCTX=BV.getContext('2d');
OB_M0=TLA.mont0;FLK0=TLA.flick;const M0=TLA.mont0;
const SHOTS=[{t0:0,t1:TLA.s1_end+.1,fade:0,fn:t=>salaN(t)},{t0:TLA.s2_0,t1:M0+.1,fade:.9,fn:t=>obraN(t,'A')},{t0:M0-.25,t1:M0+1.9,fade:.3,fn:t=>obraN(t,'C1')},{t0:M0+1.6,t1:M0+3.7,fade:.3,fn:t=>obraN(t,'C2')},{t0:M0+3.4,t1:M0+5.3,fade:.3,fn:t=>obraN(t,'C3')},{t0:M0+5.0,t1:M0+6.5,fade:.3,fn:t=>obraN(t,'C4')},{t0:M0+6.2,t1:TLA.s2_end+.1,fade:.35,fn:t=>obraN(t,'D')},{t0:TLA.s3_0,t1:TLA.end,fade:.9,fn:t=>ruaN(t)}];
const END=TLA.end;
function endCard(t){ctx=CTX;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#050408';ctx.fillRect(0,0,W,H);
  const a=sstep((t-END)/.1);ctx.globalAlpha=a;ctx.font='900 118px "Liberation Sans",Arial';ctx.textAlign='center';ctx.fillStyle='#e8d5b5';ctx.fillText('CONTINUA...',W/2,860);
  ctx.fillStyle='#d5a34c';ctx.fillRect(W/2-300,900,600,8);ctx.globalAlpha=a*.8;ctx.font='700 36px "Liberation Sans",Arial';ctx.fillText('UMA VIDA DE CADA VEZ  ·  EP. 1',W/2,990);ctx.globalAlpha=1}
function hookText(t){
  if(t<.2||t>3.4)return;const o=sstep((t-.2)/.2)*(1-sstep((t-3.0)/.4));const pop=1+.12*(1-sstep((t-.2)/.25));
  ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.globalAlpha=o;ctx.translate(W/2,1085);ctx.scale(pop,pop);
  ctx.fillStyle='rgba(192,40,36,.95)';ctx.beginPath();ctx.roundRect(-400,-70,800,150,22);ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();
  ctx.font='900 80px "Liberation Sans",Arial';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('ALUGUEL VENCE',0,-2);ctx.font='900 66px "Liberation Sans",Arial';ctx.fillStyle='#ffd34d';ctx.fillText('SEXTA',0,62);ctx.restore()}
window.renderFrame=function(t){MIXFLAG=0;
  if(t>=END){endCard(t);return}
  const act=SHOTS.filter(s=>t>=s.t0&&t<=s.t1);const top=act[act.length-1];const a=top.fade?sstep((t-top.t0)/top.fade):1;
  if(act.length>1&&a<1){ctx=CTX;act[act.length-2].fn(t);ctx=BCTX;top.fn(t);ctx=CTX;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=a;ctx.drawImage(BV,0,0);ctx.globalAlpha=1}
  else{ctx=CTX;top.fn(t)}
  ctx=CTX;finish(Math.floor(t*30));hookText(t);drawSubs(t)};
window.TOTAL=END+2.2;
