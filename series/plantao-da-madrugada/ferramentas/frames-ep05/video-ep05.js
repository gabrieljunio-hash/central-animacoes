// EP5 · planos mesclados com movimentos e transições de câmera. Página 1 = cenas 1–15, página 2 = cenas 16–30, folha 5 = cenas 49–60 (escolhida por ?p=).
// Curvas = presets do "Editor de Curvas": cubic-bezier(x1,y1,x2,y2) da curva de valor.
import { criarPlanos5 } from './planos-p5.js';
import { criarPlanosEp } from './planos-ep.js';
import { DEF } from './cenas.js';
export const CURVAS={pico:[.825,0,.15,1],pico_suave:[.695,0,.29,1],arranque:[1,0,.75,1],freio:[.35,0,0,1],geo:[.37,0,.33,.98],easy:[1/3,0,2/3,1],suave:[.4,0,.2,1],in:[.42,0,1,1],out:[0,0,.58,1],estalo:[.16,1,.3,1],passa:[.34,1.56,.64,1],linear:[1/3,1/3,2/3,2/3],
 // presets de varias chaves do editor: D = duracao do editor (s); chaves [t,v,velEntrada,influEntrada,velSaida,influSaida], v de 0 a 100
 tres:{D:6,K:[[0,0,0,0,0,.4],[3,55,12.5,.4,12.5,.4],[6,100,0,.6,0,0]]},
 p2:{D:7,K:[[0,0,0,0,0,.825],[3.5,50,0,.85,0,.825],[7,100,0,.85,0,0]]},
 p3:{D:10,K:[[0,0,0,0,0,.825],[10/3,100/3,0,.85,0,.825],[20/3,200/3,0,.85,0,.825],[10,100,0,.85,0,0]]},
 segura:{D:6,K:[[0,0,0,0,0,.825],[2.5,50,0,.85,0,.4],[3.5,50,0,.4,0,.825],[6,100,0,.85,0,0]]},
 deriva:{D:5,K:[[0,0,0,0,0,.7],[2.2,80,8,.5,8,.5],[5,100,0,.45,0,0]]}};
export function ease(nome,u){const c=CURVAS[nome]||CURVAS.easy;if(u<=0)return 0;if(u>=1)return 1;
  if(!Array.isArray(c)){const t=u*c.D,K=c.K;let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],w=b[0]-a[0];
    const P=[[a[0],a[1]],[a[0]+a[5]*w,a[1]+a[4]*a[5]*w],[b[0]-b[3]*w,b[1]-b[2]*b[3]*w],[b[0],b[1]]];const bz=(s,k)=>{const v=1-s;return v*v*v*P[0][k]+3*v*v*s*P[1][k]+3*v*s*s*P[2][k]+s*s*s*P[3][k]};
    let lo=0,hi=1;for(let j=0;j<40;j++){const m=(lo+hi)/2;if(bz(m,0)<t)lo=m;else hi=m}return bz((lo+hi)/2,1)/100}
  const [x1,y1,x2,y2]=c;let lo=0,hi=1;const X=s=>3*(1-s)*(1-s)*s*x1+3*(1-s)*s*s*x2+s*s*s;for(let i=0;i<40;i++){const m=(lo+hi)/2;if(X(m)<u)lo=m;else hi=m}const s=(lo+hi)/2;return 3*(1-s)*(1-s)*s*y1+3*(1-s)*s*s*y2+s*s*s}
const R=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
const lerp=(a,b,t)=>a+(b-a)*t, lv=(A,B,t)=>A.map((x,i)=>lerp(x,B[i],t));
const quad=(A,C,B,e)=>A.map((x,i)=>(1-e)*(1-e)*x+2*(1-e)*e*C[i]+e*e*B[i]);
const CUR='pico_suave';
// s = escala da mão (padrão 1); folha 5 usa 1.1 na mão que abre a porta do carro e na chave
const HD=(H,x,y,z,rx=0,s=1)=>{H.mD.visible=true;H.mD.position.set(x,y,z);H.mD.rotation.set(rx,0,0);H.mD.scale.setScalar(s)};
const HE=(H,x,y,z,rx=0)=>{H.mE.visible=true;H.mE.position.set(x,y,z);H.mE.rotation.set(rx,0,0)};
const DOGS=(M,t,mae='sentado')=>{M.dogs.visible=true;M.dogs.position.set(-3.0,0,-3.0);M.mae.g.position.set(0,0,0);M.f1.g.position.set(-.5,0,.2);M.f2.g.position.set(.1,0,.78);M.f2.g.rotation.y=Math.PI;
  M.mae.n.pose(mae,t);M.f1.n.pose('sentado',t);M.f2.n.pose('comendo',t);M.tig.position.set(.1,.025,.5);M.rac.position.set(.1,0,.5)};
const fachada=(M,x)=>{M.car.g.visible=false;M.n.janela.visible=true;if(x)x(M)};
const A=(p,l,fov)=>({p,l,fov});
const push=(a,k=.04)=>({p:a.p.map((x,i)=>lerp(x,a.l[i],k)),l:a.l,fov:a.fov*(1-k)});
const K=(t,a,o={})=>({t,A:a,...o});
// poses de chegada (as mesmas dos frames aprovados)
const P={q1:A([-.5,.95,1.4],[0,1.55,-3.2],50),q1f:A([-.1,1.25,.3],[0,1.55,-3.2],42),
 c2:A([0,1.4,-6.5],[0,1.4,-12],42),c2f:A([0,1.4,-5.8],[0,1.4,-12],40),
 f3:A([0,1.6,-4],[0,5.5,-25],62),f3d:A([0,1.65,-5.4],[0,6.4,-25],58),f4:A([0,2.0,-12],[-2.6,9.2,-25],34),
 f5:A([0,1.7,-8],[3.2,4.6,-12],50),f6:A([0,1.5,-15.2],[0,1.5,-18],60),f7:A([0,1.6,-20.5],[0,1.9,-25],55),
 f8:A([.2,1.55,-23.3],[0,1.4,-25],55),f9:A([0,1.6,-21.8],[0,1.5,-26],60),f9f:A([0,1.6,-24.4],[0,1.5,-27.5],52),
 r10:A([.95,1.45,-4.6],[1.02,.85,-5.7],62),r11:A([0,1.6,3],[-.3,1.2,-4],70),r12:A([-1.2,1.5,.2],[-3,.4,-3],72),
 r13:A([-1.9,.45,-2.5],[-2.9,.05,-2.5],40),r14:A([-2.4,.9,-.7],[-3,.35,-3],62),r15:A([-3.0,.55,-1.7],[-3,.38,-3],44)};
const P2={r16:A([-2.3,.55,-2.0],[-2.9,.17,-2.5],44),r17:A([-1.0,.8,-3.0],[-3,.55,-3.0],46),r17f:A([-1.2,.82,-3.0],[-3,.58,-3.0],38),
 r18:A([.4,1.3,-3.1],[1.9,.35,-5.2],64),r19:A([-.4,1.6,-2.6],[.15,.5,-4.1],62),
 k20:A([.4,1.3,-3.6],[0,2.0,-7.9],46),k21:A([.2,1.65,-1.2],[-4,1.5,-3],68),k22:A([-1.8,1.8,-4.4],[0,2.15,-7.95],34),
 k23:A([0,1.45,-4.6],[-.35,1.06,-6.05],48),k24:A([.15,1.15,-4.1],[0,1.95,-7.9],52),k25:A([-.9,1.3,-1.4],[-1.0,0,.4],55),k26:A([.15,1.2,-4.1],[0,2.15,-7.95],22),
 r29:A([0,1.6,-3],[0,1.5,8],70),c27:A([0,1.6,6],[0,1.4,-12],55),c28:A([0,1.5,1.5],[0,1.2,-12],40),c28f:A([0,1.5,1.0],[0,1.2,-12],38),c30:A([0,1.5,11],[0,1.4,-8],68),c30f:A([0,1.5,8.5],[0,1.4,-8],66)};
const Wrel=A([0,1.9,-1],[0,1.8,-8],70);
const W45=A([0,2.6,-4],[0,5.2,-25],74), W67=A([0,3.2,-9],[0,3.5,-25],75), W1011=A([.4,2.4,-.5],[.1,1.2,-5],85);
// ---- PLANOS (duração em s; 2–4 s ação rápida, 5–8 s suspense/emoção)
const PLANOS1=[
 {id:'quarto',cenas:'1',dur:5,w:'qua',exp:1.0,keys:[K(0,P.q1),K(5,P.q1f,{curva:'easy'})]},
 {id:'porta',cenas:'2',dur:2,w:'cor',exp:.55,keys:[K(0,P.c2),K(2,P.c2f,{curva:'easy'})],fadeOut:[1.7,2.0],
   setup:(M,H,lt)=>{M.n.bater(lt-.8)},shake:lt=>{const d=lt-1.02;return d>0?.035*Math.exp(-d*9)*Math.sin(d*55):0}},
 {id:'fachada',cenas:'3+4',dur:4,w:'fac',exp:1.15,semPo:1,fadeIn:.25,keys:[K(0,P.f3),K(1.4,P.f3d,{curva:'easy'}),K(4,P.f4,{curva:CUR})],
   setup:(M)=>{fachada(M,M=>M.car.n.farois(false))}},
 {id:'portao-portas',cenas:'6+7',dur:4,w:'fac',exp:1.15,semPo:1,desde:true,
   keys:[K(1.0,P.f6,{curva:CUR,W:W45}),K(1.6,push(P.f6),{curva:'easy'}),K(4,P.f7,{curva:CUR,W:W67,ex:1.6})],
   setup:(M,H,lt)=>{fachada(M);M.n.portao(ease('easy',R(1.6,3.0,lt)))}},
 {id:'mao-porta-escuridao',cenas:'8+9',dur:5,w:'fac',exp:1.5,semPo:1,desde:true,fadeOut:[4.5,5.0],
   keys:[K(.7,P.f8,{curva:CUR,ex:1.5,li:9}),K(1.6,push(P.f8),{curva:'easy'}),K(3.2,P.f9,{curva:CUR,ex:1.3,li:12}),K(5,P.f9f,{curva:'easy'})],
   setup:(M,H,lt)=>{fachada(M);M.n.portao(1);M.n.portas(.04+.71*ease('easy',R(.9,3.6,lt)));
     let y=-.2-(1-ease('out',R(0,.6,lt)))*.5;if(lt>2.2)y=-.2-ease('in',R(2.2,2.9,lt))*.5;if(y>-.68)HD(H,.05,y,-.5,.1)}},
 {id:'gaveta-lanterna',cenas:'10+11',dur:4,w:'rec',exp:1.3,fadeIn:.3,
   keys:[K(0,P.r10,{ex:1.3}),K(1.1,push(P.r10),{curva:'easy'}),K(3.3,P.r11,{curva:CUR,W:W1011,ex:1.15}),K(4,push(P.r11),{curva:'easy'})],
   lant:lt=>38*(lt<2.9?0:lt<2.95?1:lt<3.0?.2:lt<3.1?1:lt<3.15?.4:1),
   setup:(M,H,lt)=>{M.n.d3.position.z=-5.7+.3*ease('easy',R(.2,1.0,lt));
     if(lt<1.9){M.n.lt.visible=true;M.n.lt.position.y=.0+.12*ease('easy',R(1.2,1.8,lt))}else M.n.lt.visible=false;
     if(lt<1.9){HD(H,.1,-.28-(1-ease('out',R(0,.35,lt)))*.35-ease('in',R(1.5,1.9,lt))*.4,-.5,.3)}
     if(lt>2.0)HE(H,-.1,-.2-(1-ease('out',R(2.0,2.9,lt)))*.5,-.38,.15)}},
 {id:'cachorros',cenas:'12',dur:3,w:'rec',exp:1.15,desde:true,keys:[K(.8,P.r12,{curva:CUR,li:14}),K(3,push(P.r12),{curva:'easy'})],lant:1,
   setup:(M,H,lt,T)=>{M.n.d3.position.z=-5.4;M.n.lt.visible=false;DOGS(M,T)}},
 {id:'familia',cenas:'13+14+15',dur:6,w:'rec',exp:1.15,desde:true,lant:1,
   keys:[K(.8,P.r13,{curva:CUR,li:8}),K(2.0,push(P.r13),{curva:'easy'}),K(3.6,P.r14,{curva:CUR,li:9}),K(4.2,push(P.r14),{curva:'easy'}),K(6,P.r15,{curva:'easy',li:7})],
   setup:(M,H,lt,T)=>{M.n.d3.position.z=-5.4;M.n.lt.visible=false;DOGS(M,T)}},
];

const rec2=(M,T,mae='pe',pux=0)=>{M.n.d3.position.z=-5.4;M.n.lt.visible=false;M.n.puxar(pux);DOGS(M,T,mae)};
const PLANOS2=[
 {id:'cachorros-alerta',cenas:'16+17',dur:5,w:'rec',exp:1.15,lant:lt=>7+2*R(2.6,3.4,lt),
   keys:[K(0,push(P.r15)),K(.8,P2.r16,{curva:CUR}),K(2.0,push(P2.r16),{curva:'easy'}),K(3.2,P2.r17,{curva:CUR}),K(5,P2.r17f,{curva:'easy'})],
   setup:(M,H,lt,T)=>rec2(M,T,lt<2.7?'sentado':'pe')},
 {id:'banco',cenas:'18+19',dur:3,w:'rec',exp:1.15,desde:true,lant:lt=>9*(1-R(0,.9,lt)),
   keys:[K(1.0,P2.r18,{curva:CUR,ex:1.3}),K(1.5,push(P2.r18),{curva:'easy'}),K(3,P2.r19,{curva:CUR,ex:1.15})],
   setup:(M,H,lt,T)=>{rec2(M,T,'pe',ease('easy',R(1.7,2.7,lt)));if(lt>1.9)HD(H,.12,-.22-(1-ease('out',R(1.9,2.4,lt)))*.4,-.45,.2)}},
 {id:'espera-1',cenas:'20+21+22',dur:5,w:'rec',exp:1.15,desde:true,
   keys:[K(.9,P2.k20,{curva:CUR,ex:1.5}),K(1.5,push(P2.k20),{curva:'easy'}),K(2.7,P2.k21,{curva:CUR,ex:1.15}),K(3.2,push(P2.k21),{curva:'easy'}),K(5,P2.k22,{curva:CUR,ex:1.8})],
   chuva:lt=>R(2.0,2.7,lt)*(1-R(3.2,3.9,lt)),
   setup:(M,H,lt,T)=>{rec2(M,T,'pe',1);M.n.hora(20+ease('easy',R(3.4,4.7,lt)))}},
 {id:'zoom-meia-noite',cenas:'26',dur:5,w:'rec',exp:1.15,desde:true,
   keys:[K(4.0,P2.k26,{curva:CUR,W:Wrel,ex:1.9}),K(5,push(P2.k26),{curva:'easy'})],
   setup:(M,H,lt,T)=>{rec2(M,T,'pe',1);M.n.hora(21+3*ease('easy',R(.4,3.8,lt)))}},
 {id:'batida',cenas:'27+28',dur:4,w:'cor',exp:1.15,fadeIn:.3,fadeOut:[3.7,4.0],
   keys:[K(0,P2.c27),K(1.6,push(P2.c27,.06),{curva:'easy'}),K(2.4,P2.c28,{curva:CUR}),K(4,P2.c28f,{curva:'easy'})],
   setup:(M,H,lt)=>{M.n.bater(lt<2.4?-1:lt-2.4)},shake:lt=>{const d=lt-2.62;return d>0?.035*Math.exp(-d*9)*Math.sin(d*55):0}},
 {id:'vira-recepcao',cenas:'29',dur:2.5,w:'rec',exp:1.15,desde:true,fadeOut:[2.2,2.5],
   keys:[K(.9,P2.r29,{curva:CUR}),K(2.5,push(P2.r29,.05),{curva:'easy'})],
   lant:lt=>38*(lt<.3?0:lt<.34?1:lt<.4?.2:1),
   setup:(M,H,lt,T)=>{rec2(M,T,'pe',1);HE(H,-.17,-.25-(1-ease('out',R(0,.7,lt)))*.5,-.42)}},
 {id:'corredor-lanterna',cenas:'30',dur:3,w:'cor',exp:1.15,fadeIn:.3,lant:()=>38,
   keys:[K(0,P2.c30),K(3,P2.c30f,{curva:'easy'})],
   setup:(M,H,lt)=>{M.n.bater(-1);HE(H,-.12,-.18,-.4,.35)}},
];
const PGS=new URLSearchParams(location.search).get('p');const PG=+PGS||1;
// folha 5 (cenas 49–60) vem de planos-p5.js
export const PLANOS=PGS==='ep'?criarPlanosEp({K,A,push,ease,R,CUR,HD,HE,DOGS,DEF,criarPlanos5}):PG===5?criarPlanos5({K,A,push,ease,R,CUR,HD}):PG===2?PLANOS2:PLANOS1;
// monta chaves absolutas: quando o plano continua no mesmo cenário (desde:true) a câmera sai da pose final do plano anterior
let t0=0;PLANOS.forEach((p,i)=>{p.t0=t0;t0+=p.dur;const prev=i?PLANOS[i-1]:null;p.mesmo=!!(p.desde&&prev&&prev.w===p.w);
  p.K=p.keys.map(k=>({...k}));
  if(p.mesmo){const f=prev.K[prev.K.length-1];p.K.unshift({t:0,A:f.A,ex:f.ex,li:prev.lantFim??f.li})}
  let ex=p.exp,li=0;p.K.forEach((k,j)=>{if(k.ex==null)k.ex=ex;ex=k.ex;if(k.li==null)k.li=li;li=k.li});
  p.lantFim=p.lant&&typeof p.lant==='function'?p.lant(p.dur):null});
export const TOTAL=t0;
function pose(p,lt){const K=p.K;if(lt<=K[0].t)return {...K[0].A,e:0,ex:K[0].ex,li:K[0].li};
  for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(lt<=b.t){const u=(lt-a.t)/(b.t-a.t),e=ease(b.curva||'easy',u);let o;
    if(b.W){const ctl=(k)=>Array.isArray(a.A[k])?a.A[k].map((x,j)=>2*b.W[k][j]-.5*(x+b.A[k][j])):2*b.W[k]-.5*(a.A[k]+b.A[k]);const q=k=>Array.isArray(a.A[k])?quad(a.A[k],ctl(k),b.A[k],e):(1-e)*(1-e)*a.A[k]+2*(1-e)*e*ctl(k)+e*e*b.A[k];o={p:q('p'),l:q('l'),fov:q('fov')}}
    else o={p:lv(a.A.p,b.A.p,e),l:lv(a.A.l,b.A.l,e),fov:lerp(a.A.fov,b.A.fov,e)};
    return {...o,e,ex:lerp(a.ex,b.ex,e),li:lerp(a.li,b.li,e)}}}
  const z=K[K.length-1];return {...z.A,e:1,ex:z.ex,li:z.li}}
// ruído suave 1D em [-1,1] (soma de senos com frequências irracionais)
const nz=(t,s)=>Math.sin(t*1.7+s)*.5+Math.sin(t*2.9+s*2.3)*.3+Math.sin(t*5.3+s*.7)*.2;
export function quadro(T,f){
  let i=PLANOS.length-1;for(let j=0;j<PLANOS.length;j++)if(T<PLANOS[j].t0+PLANOS[j].dur){i=j;break}
  const p=PLANOS[i],lt=Math.min(p.dur,T-p.t0),ps=pose(p,lt),sh=p.shake?p.shake(lt):0;
  // handheld por ruído suave (p.mao = amplitude em m, padrão .004; 0 = tripé) e respiração; p.roll = inclinação máx. (rad)
  const hm=p.mao??.004,hr=p.roll??.0025,hx=nz(T*1.1,1),hy=nz(T*1.3,7)+Math.sin(T*1.15)*.5,hz=nz(T*.9,13);
  const pp=[ps.p[0]+hx*hm,ps.p[1]+hy*hm+sh,ps.p[2]],ll=[ps.l[0]+nz(T*1.6,3)*hm*2.5,ps.l[1]+nz(T*1.4,5)*hm*2.5+sh*.6,ps.l[2]];
  let lantI=0;if(p.lant){lantI=typeof p.lant==='function'?p.lant(lt):ps.li}
  // flicker da lanterna por ruído (p.flick 0–1): oscila e cai de vez em quando
  if(p.flick&&lantI>.01){const f=nz(T*9,3)*.5+.5,q=Math.sin(T*37)*Math.sin(T*11.3)>.82?.85:0;lantI*=Math.max(.05,1-p.flick*(.35*f+q))}
  // velocidade da câmera (para motion blur só quando o movimento é rápido)
  const dt=.0167,pa=pose(p,Math.max(0,lt-dt)),pb=pose(p,Math.min(p.dur,lt+dt));
  const vel=(Math.hypot(...pb.p.map((x,j)=>x-pa.p[j]))+.5*Math.hypot(...pb.l.map((x,j)=>x-pa.l[j]))+.02*Math.abs(pb.fov-pa.fov))/(2*dt);
  let fade=0;if(p.fadeOut)fade=R(p.fadeOut[0],p.fadeOut[1],lt);if(p.fadeIn)fade=Math.max(fade,1-R(0,p.fadeIn,lt));
  // sil: silhueta na janela (folha 5); chuvaJanela: chuva no vidro do carro (folha 5); chaveV é escondida fora do plano da chave
  return {w:p.w,n:String(i+1),gr:f,poSeed:(i+1)*13,poT:T,semPo:!!p.semPo,p:pp,l:ll,fov:ps.fov,roll:nz(T*.8,9)*hr,vel,t:T+.001,exp:ps.ex*(p.expF?p.expF(lt,T):1),flash:p.flash?p.flash(lt):0,lant:lantI>.01,lantI,fade,chuvaJan:p.chuva?p.chuva(lt):0,sil:!!p.sil,chuvaJanela:p.cj?1:0,setup:(M,H)=>{if(M.chaveV)M.chaveV.visible=false;if(p.setup)p.setup(M,H,lt,T)}};
}
// segmentos de movimento de câmera (para o som de "whoosh" sincronizado)
export function segmentos(){const o=[];PLANOS.forEach(p=>{for(let i=0;i<p.K.length-1;i++){const a=p.K[i],b=p.K[i+1];const d=Math.hypot(...b.A.p.map((x,j)=>x-a.A.p[j]))+Math.abs(b.A.fov-a.A.fov)*.05;if(d>.3&&b.curva&&b.curva!=='easy')o.push({t0:p.t0+a.t,t1:p.t0+b.t,curva:b.curva,d,zoom:!!b.W})}});return o}
export const PLANOS_INFO=()=>PLANOS.map(p=>({id:p.id,cenas:p.cenas,t0:p.t0,dur:p.dur}));
