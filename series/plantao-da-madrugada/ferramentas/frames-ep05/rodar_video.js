// Gera os quadros do video (30 fps). Uso (na pasta series/plantao-da-madrugada, com 'python3 -m http.server 8765' rodando): PAG=1 node ferramentas/frames-ep05/rodar_video.js 432 0 990 vid  (PAG=pagina de planos; largura, quadro inicial, final, pasta). Pula quadros ja prontos.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const W=+process.argv[2]||540,a=+process.argv[3]||0,b=+process.argv[4]||675,dir=process.argv[5]||'vid';fs.mkdirSync(dir,{recursive:true});
const br=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await br.newPage({viewport:{width:W,height:Math.round(W*16/9)}});p.on('pageerror',e=>console.log('E:',e.message));
await p.goto('http://localhost:8765/ferramentas/frames-ep05/frames.html?w='+W+'&p='+(process.env.PAG||1));await p.waitForFunction('window.pronto',{timeout:120000});
const t0=Date.now();
for(let f=a;f<b;f++){if(fs.existsSync(`${dir}/f${String(f).padStart(4,'0')}.jpg`))continue;const url=await p.evaluate(f=>{render(quadro(f/30,f));return document.querySelectorAll('canvas')[0].toDataURL('image/jpeg',.92)},f);
 fs.writeFileSync(`${dir}/f${String(f).padStart(4,'0')}.jpg`,Buffer.from(url.split(',')[1],'base64'));}
console.log('por quadro',((Date.now()-t0)/1000/(b-a)).toFixed(2));console.log('quadros',a,b,'em',((Date.now()-t0)/1000).toFixed(1),'s');await br.close()})();
