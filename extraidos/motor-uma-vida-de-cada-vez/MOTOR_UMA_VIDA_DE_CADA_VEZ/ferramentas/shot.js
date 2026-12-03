let PW;try{PW=require('playwright')}catch(e){PW=require('/opt/npm-tools/node_modules/playwright')}
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'..');const {chromium}=PW;
// uso: node ferramentas/shot.js ep02 1.5 12 30   -> saida/ep02/teste/f_<t>.jpg
(async()=>{const ep=process.argv[2];const ts=process.argv.slice(3).map(Number);const dir=path.join(ROOT,'saida',ep,'teste');fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch({args:['--no-sandbox','--disable-gpu']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+path.join(ROOT,'web',ep+'.html'));await p.waitForTimeout(300);
for(const t of ts){const d=await p.evaluate(t=>{renderFrame(t);return document.getElementById('c').toDataURL('image/jpeg',.9)},t);fs.writeFileSync(path.join(dir,'f_'+t.toFixed(1)+'.jpg'),Buffer.from(d.split(',')[1],'base64'));console.log('ok',t)}
await b.close()})();
