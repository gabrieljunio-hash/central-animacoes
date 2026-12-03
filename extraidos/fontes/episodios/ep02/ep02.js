// EP 2 · THREE DAYS MISSING (Lucas 2:41–50). Tempos em segundos DO ÁUDIO (T converte).
Object.assign(LUZES,{
 dia:   {dir:1,rim:'#fff0c4',tint:'#d9a45f',a:.22,glow:'255,225,160'},
 templo:{dir:1,rim:'#ffe6a8',tint:'#d59a4f',a:.30,glow:'255,215,140'},
});
// fichas novas (mesmo boneco, outra roupa)
Object.assign(FICHAS,{
 jesus:  {pele:['#d9a47a','#b07a54'],tunica:['#eee4cd','#bfb298'],manto:['#a97b43','#74522a'],faixa:'#6b5238',cabelo:['#4a2c1c','#2c1a10'],larg:.88},
 mestreA:{pele:['#c9996f','#9a6c48'],tunica:['#e7e0cf','#b4ad99'],manto:['#e0dbcf','#a8a293'],faixa:'#3d4a73',cabelo:['#c9c5bd','#8f8b84'],barba:true,larg:1.05},
 mestreB:{pele:['#b57d55','#86593a'],tunica:['#cdc4ae','#9b927d'],manto:['#3b4a70','#263250'],faixa:'#d6a62e',cabelo:['#9a9895','#63615f'],barba:true,larg:1},
 mestreC:{pele:['#cf9e76','#a0714f'],tunica:['#e3d8c0','#b0a58b'],manto:['#6b3c3a','#472727'],faixa:'#3d2a1c',cabelo:['#dcd9d3','#a4a19a'],barba:true,larg:1.1},
 povoA:  {pele:['#c18a60','#936043'],tunica:['#a3523f','#6f3326'],manto:['#4d6a4f','#324634'],faixa:'#3d2a1c',cabelo:['#2c1b12','#170e09'],barba:true,larg:1},
 povoB:  {pele:['#a9744f','#7c5136'],tunica:['#caa86a','#8f7440'],manto:['#5e4a74','#3e2f4f'],faixa:'#3d2a1c',cabelo:['#241610','#140d09'],barba:'curta',larg:1.08},
 povoC:  {pele:['#d4a077','#a8744f'],tunica:['#8a9bb5','#5d6c86'],manto:['#b9553c','#7d3624'],faixa:'#6b5238',cabelo:['#2c1a12','#1a0f0a'],veu:true,fem:true,larg:.92},
 povoD:  {pele:['#c58e66','#97663f'],tunica:['#b8a98c','#8a7b62'],manto:['#d8cfb8','#a39a85'],faixa:'#6b5238',cabelo:['#2c1a12','#1a0f0a'],veu:true,fem:true,larg:.95},
});
const POVO=['povoA','povoB','povoC','povoD','viajante','povoB','povoC'];
const olheiras=(c,a=.38)=>{c.save();c.globalAlpha=a;c.fillStyle='#3b1f2e';for(const s of[-1,1]){c.beginPath();c.ellipse(s*43,30,30,11,0,0,7);c.fill()}c.restore()};

function episodio(D){
const{T,words,caps,dur}=preparar(D);
const noite=(c,t)=>ceu(c,'#070b1e','#26355c',150,t);
// multidão que sai pelo portão (da direita para a esquerda), com jumentos
function multidao(c,t,o){const{yf=1540,s=.34,n=12,vel=140,dir=-1,seed=0}=o,it=[];
 for(let i=0;i<n;i++){const x=(((i*(1500/n)+rnd(i+3+seed)*90+dir*t*vel*(.85+.3*rnd(i+1)))%1500)+1500)%1500-210;it.push({i,x,yf:yf+rnd(i+5)*70-25,s:0,donk:i%6===3})}
 it.forEach(p=>p.s=s*(1+(p.yf-yf)/600)*(.94+.12*rnd(p.i+8)));it.sort((a,b)=>a.yf-b.yf);
 for(const p of it){if(p.donk)jumento(c,t+p.i,p.x,p.yf-335*p.s*.85,p.s*.85,1);
  else personagem(c,POVO[p.i%POVO.length],p.x,p.yf-900*p.s,p.s,Object.assign({},POSES.andando,{perna:1}),{},t+p.i*.43)}}
// portão de dia, visto de dentro
function vistaDia(c,t,C,aberto){cam(c,C,.2,()=>{ceu(c,'#7fa9cf','#f6dcaa');colinas(c,1010,'#c9ae7c',7,130);colinas(c,1090,'#b0946a',2,60);chao(c,1130,'#d4ba8a','#b19a70');
  c.fillStyle='#e2cb9f';c.fill(poly([[505,1100],[570,1100],[830,1800],[230,1800]]));nevoa(c,t,1120,.22,'255,225,170')});
 cam(c,C,1,()=>{portao(c,{aberto})})}
const ruaDia=c=>chao(c,1500,'#d2b886','#a98f66');
// parede de pedra desfocada (fundo de closes)
function paredeDia(c,t,C){cam(c,C,.4,()=>{ceu(c,'#86aed0','#f2d8a8');pedras(c,-400,500,1500,2200,'#c6ad82','#9c8560');glow(c,900,400,700,'255,225,160',.25)})}
// ---------- Templo ----------
function fachada(c,t,C,dentro,z=1){
 cam(c,C,.3,()=>{ceu(c,'#8fb2d2','#f3dcae');glow(c,820,-100,800,'255,225,160',.35)});
 cam(c,C,1,()=>{
  pedras(c,-400,-700,1500,1010,'#cdb88f','#a68f68');
  S(c,poly([[-400,150],[1500,150],[1500,290],[-400,290]]),'#d9b05a','#9a742a',{off:22});
  for(let i=0;i<10;i++)S(c,poly([[-300+i*180,90],[-300+i*180,150],[-230+i*180,150],[-230+i*180,90]]),'#d9b05a','#9a742a',{off:10,lw:5});
  const door=poly([[400,1010],[400,620],[450,540],[630,540],[680,620],[680,1010]]);
  S(c,door,'#2a1710',null,{rim:false,lw:12});
  c.save();c.clip(door);const g=c.createLinearGradient(0,540,0,1010);g.addColorStop(0,'#f6cf86');g.addColorStop(1,'#a8642c');c.fillStyle=g;c.fillRect(380,520,320,500);
  if(dentro){raios(c,t,540,540,1.57,520,'255,225,160',.14,3);
   for(const[x,y,s,n]of[[440,740,.22,'mestreA'],[640,740,.22,'mestreB'],[500,720,.2,'mestreC'],[590,722,.2,'mestreA']])personagem(c,n,x,y,s,POSES.empe,{},t+x);
   c.fillStyle='rgba(30,12,4,.5)';c.fillRect(380,520,320,500);
   glow(c,540,790,150,'255,235,180',.5);personagem(c,'jesus',540,780,.2,POSES.empe,{},t);
   c.fillStyle='rgba(30,12,4,.55)';c.fillRect(380,905,320,120)}
  c.restore();
  for(const x of[90,290,790,990]){S(c,poly([[x-70,290],[x+70,290],[x+62,1010],[x-62,1010]]),'#e6d5ae','#b3a07a',{off:34});S(c,poly([[x-92,270],[x+92,270],[x+92,330],[x-92,330]]),'#d9b05a','#9a742a',{off:14,lw:6});S(c,poly([[x-86,975],[x+86,975],[x+86,1030],[x-86,1030]]),'#cdbb92','#a38f68',{off:14,lw:6});for(const k of[-30,0,30])line(c,[[x+k,340],[x+k*.9,970]],4,'#a38f68')}
  chao(c,1950,'#cdb78e','#a68f68');
  for(let i=0;i<8;i++){const y=1030+i*118,w=380+i*62;S(c,poly([[540-w,y+66],[540+w,y+66],[540+w+30,y+118],[540-w-30,y+118]]),'#b9a37b','#8f7a56',{off:10,lw:6});S(c,poly([[540-w,y],[540+w,y],[540+w+8,y+68],[540-w-8,y+68]]),'#e0cba0','#bfa97e',{off:16,lw:5})}
  const gente=[[250,1330,0],[760,1250,1],[420,1560,2],[870,1700,3],[170,1790,4],[640,1880,5]];
  for(const[x,y,i]of gente){const gs=.2+(y-1030)*.00032;personagem(c,POVO[i%POVO.length],x+Math.sin(t*.4+i)*10,y-900*gs,gs,Object.assign({},POSES.andando,{perna:.7}),{},t+i)}
  raios(c,t,1180,-80,1.95,1900,'255,225,160',.05,4)})}
// ---------- Salão ----------
function salao(c,t,C,cena){
 cam(c,C,.35,()=>{ceu(c,'#4a2e1c','#c58c4a');pedras(c,-400,-300,1500,1300,'#a98a60','#73593a');for(let i=0;i<3;i++){const x=150+i*390;S(c,poly([[x-120,-200],[x-120,520],[x-60,640],[x+60,640],[x+120,520],[x+120,-200]]),'#33200f',null,{rim:false,lw:8});glow(c,x,160,210,'255,215,140',.18)}});
 cam(c,C,.7,()=>{for(const x of[30,1050])S(c,poly([[x-85,-300],[x+85,-300],[x+72,1500],[x-72,1500]]),'#d6bf94','#a68e66',{off:36})});
 cam(c,C,1,()=>{
  raios(c,t,-160,0,.72,1900,'255,215,140',.10,4);
  const f=cena.face||{};
  personagem(c,'mestreC',350,610,.74,Object.assign({},POSES.empe,{cab:-5}),{medo:.5,olhar:.8,boca:.15},t+1);
  personagem(c,'mestreB',730,610,.74,Object.assign({},POSES.empe,{cab:5}),{medo:.45,olhar:-.8,boca:.1},t+2);
  personagem(c,'mestreA',165,690,.98,Object.assign({},POSES.empe,{cab:-6,bR:30,aR:-60}),{medo:.55,olhar:.9,boca:.22},t+3);
  personagem(c,'mestreB',915,690,.98,Object.assign({},POSES.empe,{cab:6}),{medo:.5,olhar:-.9,boca:.12,desconf:.2},t+4);
  glow(c,cena.jx,cena.jy-20,420,'255,225,150',.32);
  personagem(c,'jesus',cena.jx,cena.jy,.88,POSES.empe,Object.assign({olhar:0},f),t);
  S(c,poly([[-300,1180],[1400,1180],[1400,2300],[-300,2300]]),'#82664a','#55402b',{off:30});S(c,poly([[-300,1180],[1400,1180],[1400,1214],[-300,1214]]),'#c9aa7c','#9c8159',{off:8,lw:6});
  if(cena.extra)cena.extra(c)})}
// ---------- cenas ----------
const planos=[
// 1 você fica calado, a tocha cai, a poeira cobre o rastro, os soldados vão embora
{a:0,luz:'tocha',fade:0,draw(c,t,u,k,l){const C=camLerp([540,990,1.12],[540,1010,1.0],l),td=T(2.0),dt=Math.max(0,t-td),y=Math.min(1620,900+3000*dt*dt),cai=t>=td,pouso=cai&&y>=1620;
 const poeira=prog(t,T(3.0),T(5.0));
 cam(c,C,.2,()=>{noite(c,t);lua(c,760,640,52);colinas(c,1010,'#222f52',7,130);colinas(c,1090,'#18213d',2,60);chao(c,1130,'#2c3050','#1d2038');
   c.fillStyle='#46496a';c.fill(poly([[505,1100],[570,1100],[830,1800],[230,1800]]));nevoa(c,t,1120,.26);c.save();c.globalAlpha=1-.97*poeira;pegadas(c,13,505,1710,540,1130);c.restore();
   const m=clamp(t/T(8.3));for(let i=0;i<4;i++){const s=lerp(.2,.075,m)*(1-i*.05),yf=lerp(1290,1140,m)-i*lerp(46,10,m),x=540+(i%2?-1:1)*lerp(40,14,m)*(1+i*.4);personagem(c,'soldado',x,yf-900*s,s,Object.assign({},POSES.lanca,{perna:1}),{bravo:1},t+i*.5);tocha(c,t+i,x+60*s*4,yf-80*s*3,.4*s*4)}
   for(let i=0;i<14;i++){const q=rnd(i),x=300+q*480,yy=1280+rnd(i+3)*500,r=140+rnd(i+5)*190,a=poeira*(.55+.3*rnd(i+7)),g=c.createRadialGradient(x,yy,0,x,yy,r);g.addColorStop(0,`rgba(150,128,112,${a*.7})`);g.addColorStop(1,'rgba(150,128,112,0)');c.fillStyle=g;c.fillRect(x-r,yy-r,2*r,2*r)}
   if(poeira>.05)nevoa(c,t,1500,.35*poeira,'120,104,98')});
 cam(c,C,1,()=>{pedras(c,-400,-300,120,2100,'#3c3038','#251d25');pedras(c,960,-300,1500,2100,'#3c3038','#251d25');
   const hy=1160+(cai?Math.min(60,dt*160):0)+Math.sin(t*3)*(cai?0:2);
   if(!cai)tocha(c,t,985,900,1.15);else if(!pouso){c.save();c.translate(985-dt*120,y);c.rotate(dt*7);tocha(c,t,0,0,1.15);c.restore()}else{const sm=Math.max(.35,1-(t-td-.5)*.12);c.save();c.translate(850,1640);c.rotate(1.1);tocha(c,t,0,0,1.15*sm);c.restore();glow(c,850,1620,380,'255,150,60',.25*sm)}
   maoGuarda(c,925,hy,1.3,-1)})}},
// 2 dissolve sépia: doze anos depois, a criança sumiu de novo (título)
{a:8.35,luz:'sepia',fade:.7,draw(c,t,u,k,l){const C=camLerp([540,980,1.12],[540,1010,1.0],l),v=1-prog(t,T(9.9),T(11.2));
 cam(c,C,.25,()=>{ceu(c,'#6a4630','#e8b878',40,t);glow(c,540,980,600,'255,225,160',.35);colinas(c,1050,'#b57c48',21,150)});
 cam(c,C,.7,()=>{colinas(c,1190,'#8a5a34',31,90);c.fillStyle='#d9ae72';c.fill(poly([[505,1170],[575,1170],[900,1900],[190,1900]]));nevoa(c,t,1200,.2,'255,215,150')});
 cam(c,C,1,()=>{if(v>0){c.save();c.globalAlpha=v;personagem(c,'jesus',540,1010,.26,POSES.empe,{olhar:0},t);c.restore()}glow(c,540,1030,260*(1-v)+60,'255,235,180',.5*(1-v)*v*3+.1*v)});
 const a=prog(u,.8,1.15)*(1-prog(u,2.9,3.25));if(a>0){texto(c,D.titulo[0],560,92,'#fff',a);texto(c,D.titulo[1],680,104,'#ff9a1f',a);texto(c,'12 YEARS LATER',790,44,'#f3e2c2',a,600)}}},
// 3 portão cheio: a multidão sai
{a:11.55,luz:'dia',fade:.7,draw(c,t,u,k,l){const C=camLerp([540,1000,1.0],[540,1050,1.1],l);vistaDia(c,t,C,.93);
 cam(c,C,1,()=>{ruaDia(c);multidao(c,t,{yf:1545,s:.42,n:12,vel:150});lanca(c,[965,1280]);maoGuarda(c,940,1340,1.25,-1)})}},
// 4 dois vultos contra a corrente
{a:19.0,luz:'dia',fade:.5,draw(c,t,u,k,l){const C=camLerp([540,1050,1.1],[540,1020,1.04],l),q=prog(u,0,2.7),yf=lerp(1545,1760,q),s=.38*(1+(yf-1520)/600);vistaDia(c,t,C,.93);
 cam(c,C,1,()=>{ruaDia(c);multidao(c,t,{yf:1520,s:.38,n:11,vel:150});
  personagem(c,'jose',lerp(760,720,q),yf-900*s,s,Object.assign({},POSES.andando,{perna:.8}),{medo:.3},t+.5);
  personagem(c,'maria',lerp(420,370,q),yf+20-900*s*1.02,s*1.02,Object.assign({},POSES.andando,{perna:1,bL:40,aL:-70}),{medo:.7,olhar:.4},t)})}},
// 5 uma mulher agarra seu braço
{a:21.65,luz:'dia',fade:.35,draw(c,t,u,k,l){const C=camLerp([540,900,1],[540,880,1.12],l);paredeDia(c,t,C);
 cam(c,C,1,()=>{raios(c,t,1150,0,2.3,1700,'255,225,160',.07);
  personagem(c,'maria',540,690,1.7,Object.assign({},POSES.pedindo,{bR:42,aR:-50}),{medo:.65,olhar:0,olhoY:.2,boca:boca(t,words,23.6,26),yaw:0},t,
   {atras:(c,m)=>{const[hx,hy]=m[0];S(c,limb(hx-360,hy+420,hx+10,hy+40,130,90),'#3f4a3a','#283026',{off:30});S(c,limb(hx-330,hy+400,hx-60,hy+110,90,70),'#a8704c','#754a31',{off:14})},extra:c=>olheiras(c,.45)})});frente(c,'jarro')}},
// 6 o marido nada diz (José exausto)
{a:26.4,luz:'dia',draw(c,t,u,k,l){const C=camLerp([540,900,1],[540,860,1.12],l);paredeDia(c,t,C);
 cam(c,C,1,()=>{raios(c,t,1150,0,2.3,1700,'255,225,160',.07);personagem(c,'jose',540,680,1.75,Object.assign({},POSES.empe,{cab:-7,inc:4}),{medo:.3,olhar:.2,olhoY:.9},t,{extra:c=>olheiras(c,.5)})})}},
// 7 você olha o homem, depois ela
{a:30.9,luz:'dia',fade:.5,draw(c,t,u,k,l){const pan=prog(t,T(32.2),T(33.1)),C={x:lerp(380,720,pan),y:880,z:lerp(1,1.1,l)};paredeDia(c,t,C);
 cam(c,C,1,()=>{personagem(c,'jose',330,640,1.12,Object.assign({},POSES.empe,{cab:-5}),{medo:.25,olhar:0,olhoY:.5},t,{extra:c=>olheiras(c,.45)});
  personagem(c,'maria',780,640,1.12,POSES.pedindo,{medo:.55,olhar:-.2},t+1,{extra:c=>olheiras(c,.45)})})}},
// 8 flash: a manta e a mãozinha (lembrança)
{a:33.8,luz:'sepia',fade:.2,draw(c,t,u,k,l){const hd=prog(t,T(36.8),T(38.9)-.4),z=lerp(1,1.1,l);cam(c,{x:540,y:900,z},.3,()=>{ceu(c,'#4a2f2a','#e0a560',60,t)});
 cam(c,{x:540,y:900,z},1,()=>{glow(c,540,900,760,'255,190,100',.3);c.save();c.translate(540,930);c.scale(2.55,2.55);bebe(c,t,0,0,.5*(1-hd*.5),hd);c.restore()});
 if(u<.3){c.fillStyle=`rgba(255,246,225,${.85*(1-u/.3)})`;c.fillRect(0,0,W,H)}}},
// 9 é eles
{a:39.2,luz:'dia',fade:.15,draw(c,t,u,k,l){const C=camLerp([540,900,1],[540,860,1.16],l);paredeDia(c,t,C);
 cam(c,C,1,()=>{personagem(c,'jose',340,650,1.3,Object.assign({},POSES.empe,{cab:-3}),{medo:.35,olhar:0},t,{extra:c=>olheiras(c,.45)});
  personagem(c,'maria',790,650,1.3,POSES.pedindo,{medo:.8,olhar:-.1},t+1,{extra:c=>olheiras(c,.45)})})}},
// 10 escadaria do Templo: um som, a câmera sobe
{a:40.8,luz:'dia',fade:.7,draw(c,t,u,k,l){const C=camLerp([540,1640,1.0],[540,800,1.14],ease(l));fachada(c,t,C,false)}},
// 11 a porta, a voz jovem
{a:44.7,luz:'templo',fade:.8,draw(c,t,u,k,l){const C=camLerp([540,780,1.4],[540,790,2.2],ease(l));fachada(c,t,C,true)}},
// 12 você entra: ele está entre os mestres
{a:50.1,luz:'templo',fade:.9,draw(c,t,u,k,l){const C=camLerp([540,930,1.0],[540,860,1.12],l);salao(c,t,C,{jx:540,jy:800})}},
// 13 a mãe corre
{a:56.0,luz:'templo',fade:.5,draw(c,t,u,k,l){const C=camLerp([560,900,1.04],[560,880,1.12],l),r=prog(t,T(56.2),T(57.6)),v=Math.min(r*1.0,1);
 salao(c,t,C,{jx:420,jy:800,face:{olhar:.7,yaw:.3},extra:c=>{
  const mx=lerp(1280,770,ease(v)),ms=lerp(.92,1.12,v),pose=poseLerp(Object.assign({},POSES.andando,{perna:1.5}),POSES.pedindo,prog(v,.8,1));
  personagem(c,'jose',lerp(1500,980,prog(t,T(56.6),T(60))),640,.9,Object.assign({},POSES.andando,{perna:t<T(60)?.7:0}),{medo:.3,olhar:-.5},t+.3,{extra:c=>olheiras(c,.5)});
  personagem(c,'maria',mx,lerp(760,640,v),ms,pose,{medo:.6,olhar:-.8,boca:boca(t,words,57.7,61.5)},t,{extra:c=>olheiras(c,.45)})}})}},
// 14 ele responde calmo (luz quente, close)
{a:61.8,luz:'templo',fade:.6,draw(c,t,u,k,l){const C=camLerp([540,900,1],[540,880,1.08],l),olha=1-prog(t,T(63.2),T(64.1));
 cam(c,C,.4,()=>{ceu(c,'#4a2e1c','#c58c4a');pedras(c,-400,200,1500,2200,'#a98a60','#73593a');glow(c,540,700,900,'255,225,150',.3)});
 cam(c,C,1,()=>{raios(c,t,-160,0,.72,1900,'255,215,140',.12,4);glow(c,540,640,520,'255,230,160',.4);personagem(c,'jesus',540,760,2.0,Object.assign({},POSES.empe,{cab:2*olha}),{olhoY:-.9*olha,boca:boca(t,words,64.1,68.7),olhar:0},t)})}},
// 15 você nunca esqueceu o olhar
{a:68.7,luz:'templo',fade:.8,draw(c,t,u,k,l){const C=camLerp([540,900,1.0],[540,840,1.14],l);
 cam(c,C,.4,()=>{ceu(c,'#4a2e1c','#c58c4a');pedras(c,-400,200,1500,2200,'#a98a60','#73593a');glow(c,540,700,900,'255,225,150',.3)});
 cam(c,C,1,()=>{raios(c,t,-160,0,.72,1900,'255,215,140',.12,4);glow(c,540,640,560,'255,230,160',.45);personagem(c,'jesus',540,740,2.4,POSES.empe,{olhar:0},t)})}},
// 16 o deserto vazio, vento
{a:74.5,luz:'madrugada',fade:.9,draw(c,t,u,k,l){const C=camLerp([540,980,1.0],[540,960,1.12],l);
 cam(c,C,.25,()=>{ceu(c,'#1c2140','#e0a574',90,t);glow(c,540,1020,520,'255,200,130',.45);colinas(c,1060,'#b5875a',61,120)});
 cam(c,C,.6,()=>{colinas(c,1250,'#8c6340',71,130);nevoa(c,t,1230,.18,'230,190,140')});
 cam(c,C,1,()=>{colinas(c,1560,'#5f412b',81,110);pegadas(c,9,540,1860,560,1480);nevoa(c,t,1520,.2,'220,180,130');
  c.save();c.strokeStyle='rgba(235,200,150,.28)';c.lineWidth=4;c.lineCap='round';for(let i=0;i<36;i++){const x=((rnd(i)*1500+t*(520+300*rnd(i+1)))%1700)-300,y=420+rnd(i+2)*1300,len=70+rnd(i+3)*120;c.beginPath();c.moveTo(x,y);c.lineTo(x-len,y+8);c.stroke()}c.restore()});
 const a=prog(t,T(79.2),T(79.7)),b=prog(t,T(79.85),T(80.3));
 texto(c,'WHAT DID HE HEAR?',560,76,'#fff',a);texto(c,'FOLLOW FOR',840,88,'#fff',b);texto(c,'PART THREE',950,112,'#ff9a1f',b);
 const d=prog(t,T(77.9),T(78.5));texto(c,'Inspired by the Gospels (Luke 2:41–50).',1390,34,'#e8d9bf',d,600);texto(c,'Some characters and dialogue are dramatized.',1445,34,'#e8d9bf',d,600)}},
];
const FOCO=[[900,1150],[540,1000],[540,1250],[540,1100],[540,690],[540,680],[540,700],[540,930],[540,700],[540,620],[540,780],[540,800],[600,760],[540,760],[540,740],[540,1100]];
planos.forEach((p,i)=>{const o=p.draw,[fx,fy]=FOCO[i];p.draw=(c,t,u,k,l)=>{const z=1+.08*l;c.save();c.translate(fx,fy);c.scale(z,z);c.translate(-fx,-fy);o(c,t,u,k,l);c.restore()}});
planos.forEach(p=>p.t0=p.a===0?0:T(p.a));planos.forEach((p,i)=>p.t1=i+1<planos.length?planos[i+1].t0:dur);
const capsV=caps.filter(q=>q.a<T(79.8));
const cv=document.getElementById('c').getContext('2d');
return{dur,planos,words,T,render(t){montar(cv,t,planos);legenda(cv,t,capsV,D.chaves)}};
}
function lanca(c,m){const[x,y]=m;S(c,limb(x+10,y-560,x-6,y+380,24,24),'#6b4526','#432a16',{off:8,lw:6});S(c,poly([[x+11,y-680],[x+44,y-585],[x+12,y-540],[x-22,y-585]]),'#b9bec9','#737887',{off:12,lw:6})}
// CAPA
function capa(D){const E=episodio(D),c=document.getElementById('c').getContext('2d');montar(c,E.T(71.6),E.planos);texto(c,'THREE DAYS',1290,100);texto(c,'MISSING',1420,124,'#ff9a1f');texto(c,'EPISODE 2',190,52)}
