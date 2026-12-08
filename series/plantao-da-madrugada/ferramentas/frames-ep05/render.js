// Renderizador do motor (substitui rodar_video.js). Na pasta series/plantao-da-madrugada, com servidor em :8765 (render.sh cuida disso).
// Uso: PAG=5 node ferramentas/frames-ep05/render.js <largura> <ini> <fim> <pasta> [passo=1] [worker=0] [workers=1]
//  - passo>1: só renderiza 1 quadro a cada <passo> (prévia).
//  - motion blur: MB=0 desliga; MBN=4 subquadros; MBVEL=0.6 velocidade mínima da câmera para ligar; obturador de 180° (1/60 s).
//  - paralelo: worker k de n pega os blocos de 60 quadros com (bloco % n == k). Navegador novo a cada 90 quadros (evita falta de memória).
const {chromium}=require('playwright');const fs=require('fs');
const [W,a,b,dir,passo,wk,nw]=[+process.argv[2]||432,+process.argv[3]||0,+process.argv[4]||990,process.argv[5]||'vid',+process.argv[6]||1,+process.argv[7]||0,+process.argv[8]||1];
const MB=process.env.MB!=='0',MBN=+process.env.MBN||4,MBVEL=+process.env.MBVEL||.6,FPS=30;
fs.mkdirSync(dir,{recursive:true});
const nome=f=>`${dir}/f${String(f).padStart(4,'0')}.jpg`;
const meus=[];for(let f=a;f<b;f+=passo){if(Math.floor((f-a)/60)%nw===wk&&!fs.existsSync(nome(f)))meus.push(f)}
(async()=>{let feitos=0,mbq=0;const t0=Date.now();
 for(let i=0;i<meus.length;i+=90){const lote=meus.slice(i,i+90);
  const br=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p=await br.newPage({viewport:{width:W,height:Math.round(W*16/9)}});p.on('pageerror',e=>console.log('E:',e.message));
  await p.goto('http://localhost:8765/ferramentas/frames-ep05/frames.html?w='+W+'&p='+(process.env.PAG||1));
  await p.waitForFunction('window.pronto',{timeout:120000});
  for(const f of lote){
   const r=await p.evaluate(([f,MB,MBN,MBVEL,FPS])=>{
    const cv=document.querySelectorAll('canvas')[0],c=cv.getContext('2d'),T=f/FPS;
    const q0=quadro(T,f);let n=1;
    if(MB&&q0.vel>MBVEL)n=MBN;
    if(n===1){render(q0);return {u:cv.toDataURL('image/jpeg',.92),n}}
    const acc=document.createElement('canvas');acc.width=cv.width;acc.height=cv.height;const ac=acc.getContext('2d');
    for(let k=0;k<n;k++){const off=((k+.5)/n-.5)/(2*FPS);render(quadro(T+off,f));ac.globalAlpha=1/(k+1);ac.drawImage(cv,0,0)}
    c.globalAlpha=1;c.drawImage(acc,0,0);return {u:cv.toDataURL('image/jpeg',.92),n}},[f,MB,MBN,MBVEL,FPS]);
   fs.writeFileSync(nome(f),Buffer.from(r.u.split(',')[1],'base64'));feitos++;if(r.n>1)mbq++}
  await br.close()}
 console.log(`worker ${wk}/${nw}: ${feitos} quadros (${mbq} com motion blur) em ${((Date.now()-t0)/1000).toFixed(1)} s`)})();
