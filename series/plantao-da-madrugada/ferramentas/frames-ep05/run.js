// Frames do EP5 (1 por cena). Uso: na pasta series/plantao-da-madrugada rode 'python3 -m http.server 8765 &' e depois 'node ferramentas/frames-ep05/run.js 1080 "" ep05' (args: largura, cenas '01,02' ou vazio=todas, prefixo). Saida em out/ (ou OUT=pasta). Cenas em cenas.js.
const {chromium}=require('playwright');
(async()=>{const W=+process.argv[2]||540,sel=process.argv[3]?process.argv[3].split(','):null,pre=process.argv[4]||'f';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:Math.round(W*16/9)}});p.on('pageerror',e=>console.log('E:',e.message));p.on('console',m=>{const t=m.text();if(!/GPU stall|GL Driver/.test(t))console.log('C:',t)});
await p.goto('http://localhost:8765/ferramentas/frames-ep05/frames.html?w='+W);await p.waitForFunction('window.pronto',{timeout:120000});
const names=await p.evaluate(()=>DEF.map(d=>d.n));
for(let i=0;i<names.length;i++){if(sel&&!sel.includes(names[i]))continue;
 await p.evaluate(i=>render(DEF[i]),i);await p.locator('canvas').nth(0).screenshot({path:`${process.env.OUT||'out'}/${pre}_${names[i]}.png`});console.log('ok',names[i])}
await b.close()})();
