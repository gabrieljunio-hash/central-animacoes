CV=document.getElementById('c');const CTX=CV.getContext('2d');ctx=CTX;initFX();
const BV=document.createElement('canvas');BV.width=W;BV.height=H;const BCTX=BV.getContext('2d');
const SHOTS=[{t0:0,t1:TLA.s1_end+.1,fade:0,fn:t=>salaN(t)},{t0:TLA.s2_0,t1:TLA.s2_end+.1,fade:.7,fn:t=>obra2(t,2)},{t0:TLA.s3_0,t1:TLA.end,fade:.7,fn:t=>obra2(t,3)}];
const END=TLA.end;
function endCard(t){ctx=CTX;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#050408';ctx.fillRect(0,0,W,H);
  const a=sstep((t-END)/.1);ctx.globalAlpha=a;ctx.font='900 118px "Liberation Sans",Arial';ctx.textAlign='center';ctx.fillStyle='#e8d5b5';ctx.fillText('CONTINUA...',W/2,860);
  ctx.fillStyle='#d5a34c';ctx.fillRect(W/2-300,900,600,8);ctx.globalAlpha=a*.8;ctx.font='700 36px "Liberation Sans",Arial';ctx.fillText('UMA VIDA DE CADA VEZ  ·  EP. 2',W/2,990);ctx.globalAlpha=1}
function cartela(t,t0,txt){const d=t-t0;if(d<0||d>1.6)return;const o=sstep(d/.2)*(1-sstep((d-1.3)/.3));ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.globalAlpha=o;ctx.translate(W/2,400-8*(1-sstep(d/.3)));
  ctx.fillStyle='rgba(12,9,20,.72)';ctx.beginPath();ctx.roundRect(-230,-62,460,124,26);ctx.fill();ctx.strokeStyle='#d5a34c';ctx.lineWidth=4;ctx.stroke();
  ctx.font='900 78px "Liberation Sans",Arial';ctx.textAlign='center';ctx.fillStyle='#e8d5b5';ctx.fillText(txt,0,26);ctx.restore()}
window.renderFrame=function(t){MIXFLAG=0;
  if(t>=END){endCard(t);return}
  const act=SHOTS.filter(s=>t>=s.t0&&t<=s.t1);const top=act[act.length-1];const a=top.fade?sstep((t-top.t0)/top.fade):1;
  if(act.length>1&&a<1){ctx=CTX;act[act.length-2].fn(t);ctx=BCTX;top.fn(t);ctx=CTX;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=a;ctx.drawImage(BV,0,0);ctx.globalAlpha=1}
  else{ctx=CTX;top.fn(t)}
  ctx=CTX;finish(Math.floor(t*30));cartela(t,.2,'TERÇA');cartela(t,TLA.s2_0+.3,'QUARTA');cartela(t,TLA.s3_0+.3,'QUINTA');drawSubs(t)};
window.TOTAL=END+2.2;
