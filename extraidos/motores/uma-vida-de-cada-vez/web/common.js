function cueAt(who,t){for(const c of CUES){if(c.who!==who)continue;if(t>=c.t0&&t<=c.t0+c.dur)return c}return null}
function mouthOpen(who,t){const c=cueAt(who,t);if(!c)return 0;const i=(t-c.t0)*50;const e=c.env;const k=Math.floor(i);const v=(e[k]||0)*(1-fr(i))+(e[k+1]||0)*fr(i);return clamp(Math.pow(clamp(v*1.05),.8))}
function speaking(who,t){return !!cueAt(who,t)}
function F_(who,t,keys,extra){const f=faceAt(keys,t);f.mo=Math.max(f.mo,mouthOpen(who,t));f.blink=blinkF(who.length*7+who.charCodeAt(0),t);if(speaking(who,t)){f.hr=(f.hr||0)+Math.sin(t*5.3)*1.3;}return Object.assign(f,extra||{})}
const P2=d=>new Path2D(d);
function fillp(p,col,a=1){ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fill(p);ctx.restore()}
function rect(x,y,w,h,col,a=1){ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillRect(x,y,w,h);ctx.restore()}
function vgrad(x,y,w,h,stops){const g=ctx.createLinearGradient(0,y,0,y+h);stops.forEach(([o,c])=>g.addColorStop(o,c));ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}
function text(s,x,y,size,col,font='sans-serif',w='bold',al='center'){ctx.fillStyle=col;ctx.font=`${w} ${size}px ${font}`;ctx.textAlign=al;ctx.fillText(s,x,y)}
function clockFace(cx,cy,r,hh,mm,ss){
  shape(ell(cx,cy,r+10,r+10),'#5a3d2b');shape(ell(cx,cy,r,r),'#f3ecd8',{noShade:1,ink:INKW()*.6});
  ctx.save();ctx.translate(cx,cy);ctx.strokeStyle='#2a2022';for(let i=0;i<12;i++){ctx.lineWidth=i%3===0?5:2.5;ctx.beginPath();ctx.moveTo(0,-r*.84);ctx.lineTo(0,-r*.7);ctx.stroke();ctx.rotate(Math.PI/6)}
  const hand=(ang,len,w,col)=>{ctx.save();ctx.rotate(ang*D2R);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,len*.14);ctx.lineTo(0,-len);ctx.stroke();ctx.restore()};
  hand(((hh%12)+mm/60)*30,r*.5,7,'#1e1a1e');hand((mm+ss/60)*6,r*.75,5,'#1e1a1e');hand(ss*6,r*.8,2.2,'#b8332a');
  ctx.fillStyle='#1e1a1e';ctx.beginPath();ctx.arc(0,0,5,0,6.28);ctx.fill();ctx.restore()}
// legenda: 2-3 palavras por vez
const KEYW=['aluguel','prédio','emprego','trabalho','prometo','dia','cinco','vinte','dias','dinheiro','pessoa','consegui','casa','embora','favor','pagamento','dono','serviço','antes','sete'];
const SUBS=[];
(function(){CUES.forEach(c=>{const words=c.text.split(/\s+/);const d=c.dur;const syl=w=>Math.max(1,(w.toLowerCase().match(/[aeiouáéíóúâêôãõà]+/g)||[]).length)+ (/[.?!,]$/.test(w)?.5:0);
  const tot=words.reduce((a,w)=>a+syl(w),0);let acc=0;const tw=words.map(w=>{const a=acc;acc+=syl(w);return {w,t0:c.t0+d*a/tot,t1:c.t0+d*acc/tot}});
  // agrupa 2-3 palavras
  let i=0;while(i<tw.length){let n=(tw.length-i===4)?2:(tw.length-i>=3?(tw[i].w.length+tw[i+1].w.length<8?3:2):tw.length-i);if(tw.length-i===3)n=3;const g=tw.slice(i,i+n);
    SUBS.push({words:g.map(x=>x.w),t0:g[0].t0,t1:(i+n>=tw.length?c.t0+d:tw[i+n].t0)});i+=n}})})();
function drawSubs(t){
  const s=SUBS.find(s=>t>=s.t0&&t<s.t1+0.02);if(!s)return;
  const k=clamp((t-s.t0)/.09);const sc=1+.12*(1-sstep(k));
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.translate(W/2,1265);ctx.scale(sc,sc);
  ctx.font='900 84px "Liberation Sans","DejaVu Sans",Arial';ctx.textAlign='left';ctx.lineJoin='round';
  const ws=s.words.map(w=>w.toUpperCase().replace(/[.,]/g,m=>m));const widths=ws.map(w=>ctx.measureText(w+' ').width);let tot=widths.reduce((a,b)=>a+b,0)-ctx.measureText(' ').width;
  let scale=1;if(tot>980){scale=980/tot}ctx.scale(scale,scale);let x=-tot/2;
  ws.forEach((w,i)=>{const key=KEYW.includes(s.words[i].toLowerCase().replace(/[^a-zçãáéíóúâêô]/g,''));
    ctx.lineWidth=17;ctx.strokeStyle='#000';ctx.strokeText(w,x,0);ctx.fillStyle=key?'#ff9a2e':'#fff';ctx.fillText(w,x,0);x+=widths[i]});
  ctx.restore()}

// gesticulação natural: braço da frente (L, com a inversão) dobrado à altura do peito
function gest(who,t,P,amt=1){
  if(!speaking(who,t))return P;P=Object.assign({},P);const s=Math.sin(t*3.1+who.length),q=Math.sin(t*2.3+1),r=Math.sin(t*1.7+2);
  if(!P.holdL){P.aL1=30*amt+10*s*amt;P.aL2=46*amt+16*q*amt}
  if(!P.holdR){P.aR1=-12+3*r;P.aR2=8+3*r}
  P.head=(P.head||0)+2*s;P.lean=(P.lean||0)+1.2*q;return P}
// movimento sem escorregar: fase do passo proporcional à distância percorrida
const lin=(a,b,t0,t1,t)=>a+(b-a)*clamp((t-t0)/(t1-t0));
function strideFor(name,amp=1,scale=1){const c=CHARS[name];return 2*(c.th+c.sh)*Math.sin(30*amp*D2R)*c.s*scale}
function wk(name,dist,amp=1,side=.75,scale=1){return walk(Math.abs(dist)/strideFor(name,amp,scale),amp,side)}
