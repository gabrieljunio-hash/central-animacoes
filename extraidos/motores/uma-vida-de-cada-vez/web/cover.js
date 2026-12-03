CV=document.getElementById('c');ctx=CV.getContext('2d');initFX();
function outlined(txt,x,y,size,fill,stroke=18,al='center'){ctx.font=`900 ${size}px "Liberation Sans",Arial`;ctx.textAlign=al;ctx.lineJoin='round';ctx.lineWidth=stroke;ctx.strokeStyle='#0b0812';ctx.strokeText(txt,x,y);ctx.fillStyle=fill;ctx.fillText(txt,x,y)}
function overlayCover(ep,l1,l2,accent2=true){
  ctx.setTransform(1,0,0,1,0,0);
  let g=ctx.createLinearGradient(0,0,0,520);g.addColorStop(0,'rgba(8,6,16,.78)');g.addColorStop(1,'rgba(8,6,16,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,520);
  g=ctx.createLinearGradient(0,1020,0,1760);g.addColorStop(0,'rgba(8,6,16,0)');g.addColorStop(.55,'rgba(8,6,16,.78)');g.addColorStop(1,'rgba(8,6,16,.9)');ctx.fillStyle=g;ctx.fillRect(0,1020,W,740);
  // logo
  ctx.font='900 62px "Liberation Sans",Arial';ctx.textAlign='center';ctx.fillStyle='#e8d5b5';ctx.strokeStyle='#0b0812';ctx.lineWidth=12;ctx.lineJoin='round';
  ctx.strokeText('UMA VIDA DE CADA VEZ',W/2,372);ctx.fillText('UMA VIDA DE CADA VEZ',W/2,372);
  ctx.fillStyle='#d5a34c';ctx.fillRect(W/2-250,394,500,7);
  ctx.font='700 30px "Liberation Sans",Arial';ctx.fillStyle='#e8d5b5';ctx.globalAlpha=.85;ctx.fillText('ARCO 1  ·  O RECOMEÇO',W/2,446);ctx.globalAlpha=1;
  // etiqueta do episódio
  const lab='EPISÓDIO '+ep;ctx.font='900 44px "Liberation Sans",Arial';const tw=ctx.measureText(lab).width+70;
  ctx.fillStyle='#d5a34c';ctx.beginPath();ctx.roundRect(W/2-tw/2,1196,tw,74,37);ctx.fill();ctx.fillStyle='#1b1422';ctx.textAlign='center';ctx.fillText(lab,W/2,1248);
  outlined(l1,W/2,1400,142,'#ffffff');outlined(l2,W/2,1545,142,accent2?'#ff9a2e':'#ffffff')}
function profileBG(){
  vgrad(0,0,W,1920,[[0,'#6b4a44'],[.7,'#4d352f'],[1,'#2e211f']]);
  for(let x=0;x<W;x+=90)rect(x,0,44,1920,'#000',.05);
  // janela com cidade à noite (esquerda)
  shape(rr(60,300,330,620,8),'#e9dcc2',{noShade:1,ink:5});ctx.save();ctx.clip(rr(76,316,298,588,2));vgrad(76,316,298,588,[[0,'#0f1735'],[.6,'#1d2a55'],[1,'#34375e']]);
  const rs=rng(3);for(let i=0;i<20;i++)fillp(ell(76+rs()*298,316+rs()*180,1.6,1.6),'#fff',.7);fillp(ell(290,400,30,30),'#f7efc9');fillp(ell(302,393,27,27),'#1a2550');
  [[0,500,110,400],[100,440,95,460],[190,520,120,380]].forEach(([x,y,w,h])=>{rect(76+x,y,w,h,'#161c3a');for(let a=0;a<7;a++)for(let b=0;b<4;b++)if(rs()<.5)rect(76+x+8+b*(w/4.4),y+14+a*40,10,16,'#f5c969',.9)});ctx.restore();
  rect(225,316,6,588,'#e9dcc2');rect(76,590,298,6,'#e9dcc2');
  shape(rr(20,290,60,660,10),'#c68b3f',{noShade:1,ink:4});shape(rr(380,290,60,660,10),'#c68b3f',{noShade:1,ink:4});
  // chão e rodapé
  rect(0,1330,W,22,'#3f2f2a');vgrad(0,1352,W,600,[[0,'#5d4333'],[1,'#2e2019']]);for(let y=1370;y<1920;y+=44)rect(0,y,W,3,'#24191a',.5);
  // porta-retratos e luminária ao fundo
  shape(rr(760,520,200,16,3),'#4a3524');[[780,440,46,70,'#d9a35c'],[836,458,40,52,'#8aa6c9'],[890,430,34,80,'#c7745c']].forEach(([x,y,w,h,c])=>{shape(rr(x,y,w,h+30,4),'#3a2a20',{ink:4});fillp(rr(x+5,y+5,w-10,h+20,2),c)});
  glow(930,820,420,'#ffbe6a',.5);glow(180,1000,380,'#7fa0ff',.14)}
window.makeCover=function(kind){
  ctx=CV.getContext('2d');ctx.setTransform(1,0,0,1,0,0);
  if(kind==='ep01'){CAMO=[1215,1045,1.5];ruaN(TLA.end-1.2);CAMO=null;ctx.setTransform(1,0,0,1,0,0);finish(5,.06);overlayCover(1,'ÚLTIMA','CHANCE')}
  if(kind==='ep02'){CAMO=[945,1030,1.5];obra2(TLA.C5.t0+1.5,2);CAMO=null;ctx.setTransform(1,0,0,1,0,0);finish(5,.04);overlayCover(2,'O PREÇO','DA AJUDA')}
  // PARA UM NOVO EPISÓDIO: adicione aqui  if(kind==='ep03'){ CAMO=[x,y,zoom]; funcaoDaCena(t); CAMO=null; ctx.setTransform(1,0,0,1,0,0); finish(5,.04); overlayCover(3,'LINHA 1','LINHA 2'); }
  if(kind==='perfil'){
    LIGHT.dx=.55;LIGHT.dy=-.4;LIGHT.rim='#ffc27a';LIGHT.rimA=.85;LIGHT.shade='#2a2144';LIGHT.shadeAmt=.5;
    ctx.setTransform(1,0,0,1,0,0);profileBG();setCam(990,1235,1.2);
    const f={mc:.9,open:.9,look:[0,.05],turn:0,blush:.2};
    drawChar('pai',{side:0,aL1:5,aL2:14,aR1:16,aR2:14},Object.assign({},f,{hr:4,blush:0}),{x:905,y:1660,dir:1,t:1,seed:3,swapArms:1});
    drawChar('mae',{side:0,aL1:5,aL2:14,aR1:16,aR2:14},Object.assign({},f,{hr:-4}),{x:1075,y:1660,dir:-1,t:1,seed:2,swapArms:1});
    DESENHO_V=2;drawChar('filho',{side:0,aL1:10,aL2:14,aR1:36,aR2:78,holdR:'desenho'},Object.assign({},f,{mc:1,blush:1,open:1}),{x:990,y:1722,dir:1,t:1,seed:4,swapArms:1});
    ctx.setTransform(1,0,0,1,0,0);ambient('#8a7aa8',.28,[{x:1600,y:1000,r:900,col:'#ffb35c',a:.4}],1);finish(7,.05)}
};
