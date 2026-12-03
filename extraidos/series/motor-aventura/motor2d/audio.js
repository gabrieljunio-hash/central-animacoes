(()=>{try{
const $=id=>document.getElementById(id),gt=()=>t;
let AC,out,bus={},on=false,nb_,mb,mt,step=0,nxt=0,amb,fl,fc='',pt=-1,pc='';
const vol={m:.6,s:.8,a:.6},OB={},acc={},nx_={},pr0={...PR},mf=m=>440*2**((m-69)/12),rn=s=>{s=Math.sin(s*12.9898)*43758.5453;return s-Math.floor(s)},rd=Math.random;
function init(){AC=new(window.AudioContext||window.webkitAudioContext)();const c=AC.createDynamicsCompressor();c.connect(AC.destination);out=AC.createGain();out.connect(c);['m','s','a'].forEach(k=>{bus[k]=AC.createGain();bus[k].gain.value=vol[k];bus[k].connect(out)});const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=rd()*2-1;nb_=b}
function env(g,t,a,d,pk){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(1e-4,t+a+d)}
function osc(ty,f,t,d,pk,a,dst=bus.s){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;env(g,t,a,d,pk);o.connect(g);g.connect(dst);o.start(t);o.stop(t+a+d+.05);return[o,g]}
function nz(t,a,d,ty,f,q,pk,f2,dst){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb_;s.loop=true;fl.type=ty;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+a+d);fl.Q.value=q;env(g,t,a,d,pk);s.connect(fl);fl.connect(g);g.connect(dst||bus.s);s.start(t,rd());s.stop(t+a+d+.05)}
function thump(t,f0,f1,d,v,dst=bus.s){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,.003,d,v);o.connect(g);g.connect(dst);o.start(t);o.stop(t+d+.05)}
function voice(t,f,d,v){const o=AC.createOscillator(),b=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.7,t+d);b.type='bandpass';b.frequency.value=750;b.Q.value=2;env(g,t,.02,d,v);o.connect(b);b.connect(g);g.connect(bus.s);o.start(t);o.stop(t+d+.1)}
const nsrc=(ty,f,q,pk)=>{const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb_;s.loop=true;fl.type=ty;fl.frequency.value=f;fl.Q.value=q;g.gain.value=pk;s.connect(fl);fl.connect(g);s.start();return{o:s,f:fl,g,out:g}};
const lfo=(r,d,p)=>{const l=AC.createOscillator(),g=AC.createGain();l.frequency.value=r;g.gain.value=d;l.connect(g);g.connect(p);l.start();return{o:l}};
const tone=(f,v,ty='sine')=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.value=v;o.connect(g);o.start();return{o,g,out:g}};
function mkLoop(fn,dst){const g=AC.createGain();g.gain.value=0;const ps=fn();ps.forEach(p=>p.out&&p.out.connect(g));g.connect(dst);return{g,stop(){g.gain.setTargetAtTime(0,AC.currentTime,.3);setTimeout(()=>{ps.forEach(p=>{try{p.o.stop()}catch(e){}});g.disconnect()},2500)}}}
/* ---- instrumentos (trilha) ---- */
const I={
pluck:(f,t,v=.16,d=mb)=>{osc('triangle',f,t,.5,v,.005,d);osc('sine',f*2,t,.25,v*.4,.005,d)},
bell:(f,t,v=.1,d=mb)=>{osc('sine',f,t,1.6,v,.003,d);osc('sine',f*2.76,t,.8,v*.4,.003,d);osc('sine',f*5.4,t,.3,v*.2,.003,d)},
flute:(f,t,v,d=mb,dur=.5)=>{const[o]=osc('sine',f,t,dur,v*.8,.07,d),l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5;lg.gain.value=f*.006;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.2);nz(t,.07,dur,'bandpass',f*2,2,v*.2,0,d)},
pad:(f,t,v,d=mb,dur=2)=>{[-8,8].forEach(c=>{const o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;o.detune.value=c;fl.type='lowpass';fl.frequency.value=f*3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.4);g.gain.linearRampToValueAtTime(0,t+dur+.6);o.connect(fl);fl.connect(g);g.connect(d);o.start(t);o.stop(t+dur+.7)})},
choir:(f,t,v,d=mb,dur=2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.4);g.gain.linearRampToValueAtTime(0,t+dur+.5);[700,1100].forEach(ff=>{const b=AC.createBiquadFilter();b.type='bandpass';b.frequency.value=ff;b.Q.value=4;o.connect(b);b.connect(g)});g.connect(d);o.start(t);o.stop(t+dur+.6)},
bass:(f,t,v,d=mb,dur=.8)=>osc('triangle',f,t,dur,v,.01,d)};
const J=[0,4,7],N=[0,3,7],MU={
oceano:{n:'Oceano — Ré mixolídio, 100 bpm',a:'ondas, vento, gaivotas, rangido do convés',bpm:100,r:50,pr:[[0,J],[-2,J],[-5,J],[0,J]],sc:[0,2,4,5,7,9,10],mel:'flute',arp:'pluck',pad:'pad',dr:'hand',pm:.6},
ilha:{n:'Ilha flutuante — Dó lídio, 72 bpm',a:'vento nas alturas, cachoeiras, pássaros distantes',bpm:72,r:48,pr:[[0,J],[2,J],[4,N],[7,J]],sc:[0,2,4,6,7,9,11],mel:'bell',arp:'bell',pad:'pad',dr:0,pm:.5},
floresta:{n:'Floresta — Lá menor pentatônica, 82 bpm',a:'pássaros, folhas, vento nas copas',bpm:82,r:45,pr:[[0,N],[8,J],[3,J],[10,J]],sc:[0,3,5,7,10],mel:'flute',arp:'pluck',pad:'pad',dr:'hand',pm:.5},
templo:{n:'Templo — Ré frígio, 66 bpm',a:'zumbido das runas, gotas, vento na selva',bpm:66,r:38,pr:[[0,N],[-2,J],[-7,N],[-5,J]],sc:[0,1,3,5,7,8,10],mel:'bell',arp:'pluck',pad:'choir',dr:'taiko',pm:.35},
portal:{n:'Portal — Mi menor épico, 60 bpm',a:'energia do portal, fogo dos braseiros, coro grave',bpm:60,r:40,pr:[[0,N],[-4,J],[-2,J],[-5,N]],sc:[0,2,3,5,7,8,11],mel:'choir',arp:0,pad:'choir',dr:'taiko',pm:.3},
vila:{n:'Vila — Sol maior, 112 bpm',a:'cachoeira, pássaros, sino da torre',bpm:112,r:55,pr:[[0,J],[5,J],[7,J],[-3,N]],sc:[0,2,4,7,9],mel:'flute',arp:'pluck',pad:'pad',dr:'hand',pm:.65}};
function play(i,t){const m=MU[scene],b=i>>3,p=i&7,[ro,iv]=m.pr[b%4],rt=m.r+ro,sp=60/m.bpm/2,h=scene.length*3.7,R=n=>rn(b*7+p*13+n+h);
if(p==0&&m.pad)iv.forEach(s=>I[m.pad](mf(rt+12+s),t,m.pad=='choir'?.05:.035,mb,sp*8));
if(p==0||p==4)I.bass(mf(rt),t,.2,mb,sp*3);
if(m.arp&&R(1)<.85)I[m.arp](mf(rt+24+iv[(p*5)%3]),t,.12);
if([0,2,3,4,6].includes(p)&&R(2)<m.pm){const n=R(3)<.5?iv[R(4)*3|0]:m.sc[R(5)*m.sc.length|0],f=mf(rt+24+n+(R(6)<.25?12:0));if(m.mel=='bell')I.bell(f,t,.1);else if(m.mel=='choir')I.choir(f,t,.04,mb,sp*3);else I.flute(f,t,.11,mb,sp*(1+(R(7)*2|0)))}
if(m.dr=='hand'){if(p==0||p==4)thump(t,120,50,.18,p?.25:.4,mb);nz(t,.002,.05,'highpass',7000,1,p%2?.03:.05,0,mb);if(p==6&&R(8)<.3)thump(t,200,110,.12,.2,mb)}
if(m.dr=='taiko'){if(p==0&&b%2==0){thump(t,110,42,.7,.65,mb);nz(t,.005,.4,'lowpass',300,1,.25,0,mb)}if(p==4&&b%2)thump(t,150,60,.4,.4,mb);if(p==7&&b%4==3)thump(t,130,55,.3,.3,mb)}}
function music(){clearInterval(mt);const n=AC.createGain();n.gain.value=0;n.connect(bus.m);n.gain.setTargetAtTime(1,AC.currentTime,.6);if(mb){const o=mb;o.gain.setTargetAtTime(0,AC.currentTime,.5);setTimeout(()=>o.disconnect(),3500)}mb=n;step=0;nxt=AC.currentTime+.2;mt=setInterval(()=>{while(nxt<AC.currentTime+.3){play(step++,nxt);nxt+=60/MU[scene].bpm/2}},40)}
/* ---- ambiente por cenário (ligado às camadas) ---- */
const AP={wave:()=>{const n=nsrc('lowpass',600,.7,.35);return[n,lfo(.11,.3,n.g.gain),lfo(.07,200,n.f.frequency)]},
wind:a=>{const n=nsrc('bandpass',500*(a||1),.8,.16);return[n,lfo(.08,.12,n.g.gain),lfo(.05,180,n.f.frequency)]},
fall:()=>{const n=nsrc('bandpass',2800,.4,.22),m=nsrc('lowpass',250,1,.25);return[n,m,lfo(.3,.04,n.g.gain)]},
leaf:()=>{const n=nsrc('highpass',4500,.5,.04);return[n,lfo(.25,.025,n.g.gain)]},
fire:()=>{const n=nsrc('lowpass',220,1,.14);return[n,lfo(.9,.05,n.g.gain)]},
hum:()=>{const a=tone(55,.1,'triangle'),b=tone(82.5,.05),c=tone(110.4,.03);return[a,b,c,lfo(.12,.04,b.g.gain)]}};
const AMB={oceano:[['wave','Ondas'],['wind','Nuvens']],ilha:[['wind','Nuvens altas',1.6],['fall','Ilha principal']],floresta:[['wind','Árvores gigantes'],['leaf','Frente (folhagem)']],templo:[['wind','Selva distante',.6],['hum','Templo']],portal:[['hum','Portal'],['fire','Colunas e braseiros']],vila:[['wind','Nuvens',.7],['fall','Colina da vila']]};
function ambience(){if(amb){const o=amb;o.ab.gain.setTargetAtTime(0,AC.currentTime,.5);setTimeout(()=>{o.items.forEach(i=>i.mk.stop());o.ab.disconnect()},3500)}const ab=AC.createGain();ab.gain.value=0;ab.connect(bus.a);ab.gain.setTargetAtTime(1,AC.currentTime,.6);amb={ab,items:AMB[scene].map(([k,l,a])=>{const mk=mkLoop(()=>AP[k](a),ab);return{mk,g:mk.g,l}})}}
/* ---- efeitos sonoros ---- */
const GR={floresta:'g',ilha:'g',oceano:'w',templo:'s',portal:'s',vila:'s'},A_=bus_=>bus.a;
function creak(t,d=.5,v=.07){const[o]=osc('sawtooth',150,t,d,v,.1);o.frequency.linearRampToValueAtTime(230,t+d);const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=38;lg.gain.value=30;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.2)}
function hit(t,k){const gm=skin=='golem';nz(t,.002,.08,'highpass',3500,1,.35);[1700,2650,4100].forEach((f,i)=>osc('sine',f*(gm?.5:1)*(k?.9:1),t,.35-i*.08,.12/(i+1),.002));thump(t,gm?100:200,gm?40:80,gm?.3:.12,gm?.8:.4);if(k)thump(t,70,35,.35,.5)}
const SFX={
step(t){const g=GR[scene];if(skin=='golem'){thump(t,90,35,.4,.9);nz(t,.01,.25,'lowpass',300,1,.5);nz(t,.002,.05,'bandpass',2000,2,.3);return}
if(g=='w'){thump(t,170,80,.09,.5);nz(t,.003,.07,'bandpass',900,1.5,.3);if(rd()<.4)creak(t+.03,.15,.04)}
else if(g=='g'){nz(t,.01,.09,'bandpass',1600,.8,.3,900);thump(t,110,60,.07,.3)}
else{nz(t,.002,.04,'bandpass',2800,1.5,.35);thump(t,130,70,.08,.4)}
if(skin=='knight'){nz(t+.01,.002,.06,'highpass',5500,1,.12);osc('triangle',3200,t+.01,.05,.04,.002)}},
whoosh(t,k){const d=k?.25:.11;nz(t,d,d,'bandpass',k?400:600,1.5,k?.3:.28,k?2400:3200)},
hit:(t)=>hit(t,0),hit2:(t)=>hit(t,1),
grunt(t){if(skin=='golem'){nz(t,.05,.35,'lowpass',250,1,.6);thump(t,60,40,.3,.4)}else voice(t,skin=='aldea'?230:skin=='menino'?260:140,.14,.14)},
thunk(t){thump(t,90,40,.3,.9);nz(t,.001,.12,'bandpass',1200,1,.4);[900,1500,2300].forEach(f=>osc('square',f,t,.25,.05,.002));nz(t+.02,.01,.3,'lowpass',500,1,.3)},
creak:t=>creak(t,.55,.08),
pop(t){const[o]=osc('sine',1800,t,.5,.2,.002);o.frequency.exponentialRampToValueAtTime(3600,t+.1);nz(t,.001,.1,'highpass',4000,1,.4);thump(t,140,60,.15,.5)},
fall(t){thump(t,90,38,.35,1);nz(t,.01,.4,'lowpass',500,1,.7);nz(t+.05,.02,.3,'bandpass',1200,1,.15)},
cloth:t=>nz(t,.04,.15,'bandpass',1400,.8,.12,2200),
sitd(t){thump(t,100,55,.15,.3);nz(t,.02,.2,'lowpass',700,1,.2)},
breath(t){skin=='golem'?osc('sine',55,t,.8,.05,.2):nz(t,.35,.5,'bandpass',500,.6,.025,800)},
magic(t){[0,4,7,12,16].forEach((s,i)=>I.bell(mf(81+s),t+i*.09,.14,bus.s))},
appear(t){I.bell(mf(84),t,.12,bus.s);I.bell(mf(91),t+.1,.1,bus.s)}};
const AS={run:[[.02,'step'],[.34,'step']],
slash:[[.28,'whoosh'],[.28,'grunt'],[.42,'hit'],[.42,'step'],[.74,'whoosh'],[.88,'hit'],[.88,'step'],[1.08,'whoosh'],[1.08,'grunt'],[1.28,'hit2'],[1.28,'step']],
spin:[[.2,'cloth'],[.3,'grunt'],[.3,'whoosh',1],[.55,'whoosh',1],[.8,'whoosh',1],[1.4,'step']],
thrust:[[.3,'cloth'],[.38,'grunt'],[.4,'whoosh'],[.5,'hit'],[.5,'step'],[.8,'cloth'],[.9,'grunt'],[.92,'whoosh'],[1.02,'hit2'],[1.02,'step']],
stuck:[[.4,'whoosh'],[.74,'thunk'],[1.5,'creak'],[1.5,'grunt'],[2.1,'creak'],[2.1,'grunt'],[2.9,'creak'],[2.9,'grunt'],[3.02,'pop'],[3.25,'whoosh',1],[3.85,'fall'],[4.4,'cloth']],
sit:[[.4,'cloth'],[.85,'sitd'],[.95,'magic'],[2.8,'cloth']],idle:[[0,'breath'],[.9,'breath']]};
/* ---- objetos (loops espaciais: pan e volume seguem a posição na tela) ---- */
const LP={amuleto:()=>{const a=tone(523,.05),b=tone(526,.05),c=tone(1047,.02);return[a,b,c,lfo(.64,.03,a.g.gain)]},
cristal:()=>{const a=tone(880,.03),b=tone(1320,.02),c=tone(1760,.012);return[a,b,c,lfo(.5,.015,b.g.gain),lfo(.8,.01,c.g.gain)]},
barco:()=>{const a=nsrc('lowpass',400,1,.25);return[a,lfo(.2,.15,a.g.gain)]},
plataforma:()=>{const a=tone(82,.08),n=nsrc('bandpass',350,1,.12);return[a,n,lfo(.22,.06,a.g.gain),lfo(.2,150,n.f.frequency)]},
portal:()=>{const a=tone(110,.08,'triangle'),b=tone(165,.05),n=nsrc('bandpass',1800,3,.06);return[a,b,n,lfo(.35,.04,b.g.gain),lfo(.35,.03,n.g.gain)]},
ruinas:()=>{const n=nsrc('lowpass',140,1,.5),a=tone(55,.08);return[n,a,lfo(.15,.2,n.g.gain)]}};
const ONE={mochila:t=>{thump(t,120,70,.12,.4);nz(t,.01,.2,'bandpass',900,1,.25);osc('triangle',3300,t+.08,.12,.05,.002);osc('triangle',4100,t+.1,.1,.04,.002)},
corda:t=>[0,.08,.16,.26].forEach(d=>nz(t+d,.01,.1,'bandpass',2200,2,.18,1200)),
rocha:t=>{thump(t,100,45,.3,.9);[0,.1,.17,.25].forEach(d=>nz(t+d,.001,.03,'bandpass',2500,2,.2))}};
/* ---- efeitos visuais (botões "Efeitos") ---- */
const FL={fumaca:()=>{const a=nsrc('bandpass',900,.5,.12),b=nsrc('lowpass',200,1,.15);return[a,b,lfo(.4,.05,a.g.gain)]},
vortice:()=>{const n=nsrc('bandpass',500,5,.3),a=tone(140,.1,'triangle');return[n,a,lfo(.7,400,n.f.frequency),lfo(.5,60,a.o.frequency)]},
raio:()=>{const a=tone(100,.04,'sawtooth'),n=nsrc('highpass',3000,1,.05);return[a,n,lfo(12,.04,a.g.gain),lfo(12,.05,n.g.gain)]},
fagulhas:()=>{const n=nsrc('highpass',6000,1,.015);return[n]}};
const rate=(k,r,fn)=>{acc[k]=(acc[k]||0)+r*.1;while(acc[k]>=1){acc[k]--;fn(AC.currentTime+rd()*.1)}},every=(k,s,fn)=>{const n=AC.currentTime;if((nx_[k]||0)<=n){fn(n+.05);nx_[k]=n+s}};
const PE=[0,2,4,7,9],bird=t=>{const f=2200+rd()*1800,n=2+rd()*3|0;for(let i=0;i<n;i++){const[o]=osc('sine',f,t+i*.09,.07,.05,.005,bus.a);o.frequency.setValueAtTime(f*(1+i*.05),t+i*.09);o.frequency.exponentialRampToValueAtTime(f*1.35,t+i*.09+.06)}};
function tick(){if(!on)return;const n=AC.currentTime,sc=scene,L=SC[sc].ly,lo=nm=>{const l=L.find(x=>x.n==nm);return!l||l.on};
if(amb)amb.items.forEach(it=>it.g.gain.setTargetAtTime(lo(it.l)?1:0,n,.3));
if(sc=='oceano'){rate('g',.1,t=>{const[o]=osc('sawtooth',1300,t,.6,.03,.05,bus.a);o.frequency.exponentialRampToValueAtTime(700,t+.6)});if(lo('Chão (convés)'))rate('c',.12,t=>creak(t,.5,.04))}
if(sc=='ilha')rate('b',.12,t=>bird(t));
if(sc=='floresta'&&lo('Mata média'))rate('b',.9,t=>bird(t));
if(sc=='vila'){rate('b',.5,t=>bird(t));every('bell',24,t=>[0,1.1,2.2].forEach(d=>I.bell(mf(67),t+d,.14,bus.a)))}
if(sc=='templo'){rate('d',.25,t=>{const[o]=osc('sine',1400+rd()*600,t,.25,.07,.002,bus.a);o.frequency.exponentialRampToValueAtTime(900,t+.1)});if(lo('Templo'))every('rune',2.5,t=>I.bell(mf(93+PE[rd()*5|0]),t,.05,bus.a))}
if(sc=='portal'){if(lo('Colunas e braseiros'))rate('f',14,t=>nz(t,.001,.02+rd()*.04,'bandpass',1500+rd()*3000,2,.1+rd()*.15,0,bus.a));if(lo('Portal')){every('pl',2.86,t=>I.bell(mf(64),t,.1,bus.a));rate('s',.3,t=>I.bell(mf(96+PE[rd()*5|0]),t,.04,bus.a))}}
for(const k in PD){const w=PR[k]&&on;if(LP[k]&&w&&!OB[k]){const p=AC.createStereoPanner();OB[k]={l:mkLoop(LP[k],p),p};p.connect(bus.s)}
if(PR[k]!==pr0[k]){pr0[k]=PR[k];if(PR[k])ONE[k]?ONE[k](n+.02):SFX.appear(n+.02)}
if(OB[k]){let s=((PD[k][1]-cam)%TW+TW)%TW;if(s>TW-300)s-=TW;OB[k].l.g.gain.setTargetAtTime(w?Math.max(0,1-Math.max(0,Math.abs(s-360)-360)/250):0,n,.15);OB[k].p.pan.setTargetAtTime(Math.max(-1,Math.min(1,(s-360)/400)),n,.1)}}
if(fxs!==fc){if(fl)fl.stop();fl=FL[fxs]?mkLoop(FL[fxs],bus.s):null;if(fl)fl.g.gain.setTargetAtTime(1,n,.2);fc=fxs}
if(fxs=='fumaca')rate('x',6,t=>nz(t,.001,.04,'bandpass',600+rd()*600,2,.1));
if(fxs=='raio'){every('boom',3.1,t=>{thump(t,60,30,.7,.9);nz(t,.02,.8,'lowpass',250,1,.5)});rate('cr',3,t=>nz(t,.001,.05,'highpass',3000,1,.3))}
if(fxs=='fagulhas')rate('sp',8,t=>I.bell(mf(96+PE[rd()*5|0]),t,.04,bus.s));
if(fxs=='detritos')rate('de',3.5,t=>{nz(t,.001,.04,'bandpass',1800+rd()*800,2,.25);thump(t,200,90,.06,.2)});
if(fxs=='respingo')every('sp',.9,t=>{nz(t,.01,.3,'bandpass',2500,1,.3,800);nz(t,.02,.2,'lowpass',1200,3,.15)});}
setInterval(tick,100);
setInterval(()=>{if(!on)return;const c=cur,now=gt();if(c!=pc){pc=c;pt=-1}const a=pt,w=now<a;(AS[c]||[]).forEach(([e,f,k])=>{if(w?(e>a||e<=now):(e>a&&e<=now))SFX[f](AC.currentTime+.02,k)});pt=now},20);
const show=()=>{$('nfo').textContent='♪ '+MU[scene].n+' · ambiente: '+MU[scene].a};
const _ss=window.setScene;window.setScene=id=>{_ss(id);if(on){music();ambience()}show()};
const btn=$('snd');btn.onclick=()=>{if(!AC)init();on=!on;btn.className=on?'on':'';btn.textContent=on?'🔊 Som ligado':'🔇 Ativar som';if(on){AC.resume();pt=-1;music();ambience()}else{clearInterval(mt);AC.suspend()}};
[['vm','m'],['vs','s'],['va','a']].forEach(([i,k])=>$(i).oninput=e=>{vol[k]=+e.target.value;if(bus[k])bus[k].gain.value=vol[k]});
show()}catch(e){console.error('audio',e)}})();
