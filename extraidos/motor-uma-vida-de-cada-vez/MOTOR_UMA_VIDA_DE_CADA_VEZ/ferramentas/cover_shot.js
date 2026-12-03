let PW;try{PW=require('playwright')}catch(e){PW=require('/opt/npm-tools/node_modules/playwright')}
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'..');const {chromium}=PW;
// uso: node ferramentas/cover_shot.js ep02   (ou ep01 / perfil) -> saida/capas/capa_<x>.png
(async()=>{const kind=process.argv[2];const page=kind==='perfil'?'capa_ep02.html':'capa_'+kind+'.html';const dir=path.join(ROOT,'saida','capas');fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch({args:['--no-sandbox','--disable-gpu']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+path.join(ROOT,'web',page));await p.waitForTimeout(300);
const d=await p.evaluate(k=>{makeCover(k);return document.getElementById('c').toDataURL('image/png')},kind);fs.writeFileSync(path.join(dir,'capa_'+kind+'.png'),Buffer.from(d.split(',')[1],'base64'));console.log('ok',kind);await b.close()})();
