// Gera info (duracao, planos, segmentos de camera) para o som. Uso: PAG=2 node ferramentas/frames-ep05/info.js  (pagina 1 -> info.json, pagina 2 -> info2.json)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const br=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await br.newPage({viewport:{width:200,height:356}});p.on('pageerror',e=>console.log('E:',e.message));
await p.goto('http://localhost:8765/ferramentas/frames-ep05/frames.html?w=200&p='+(process.env.PAG||1));await p.waitForFunction('window.pronto',{timeout:120000});
const o=await p.evaluate(()=>({total:TOTAL,planos:PLANOS_INFO(),seg:segmentos()}));fs.writeFileSync('ferramentas/frames-ep05/info'+((process.env.PAG||1)>1?process.env.PAG:'')+'.json',JSON.stringify(o,null,1));console.log(JSON.stringify(o));await br.close()})();
