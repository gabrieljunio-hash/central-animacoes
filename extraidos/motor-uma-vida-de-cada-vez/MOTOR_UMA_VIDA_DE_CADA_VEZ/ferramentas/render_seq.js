let PW;try{PW=require('playwright')}catch(e){PW=require('/opt/npm-tools/node_modules/playwright')}
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'..');const {chromium}=PW;
// uso: node ferramentas/render_seq.js ep02   -> saida/ep02/seq/f00000.jpg ... + mixflags.json (retoma de onde parou)
(async()=>{const ep=process.argv[2];const dir=path.join(ROOT,'saida',ep,'seq');fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch({args:['--no-sandbox','--disable-gpu']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+path.join(ROOT,'web',ep+'.html'));await p.waitForTimeout(300);
const total=await p.evaluate(()=>TOTAL);const N=Math.ceil(total*30);console.log('quadros',N);
const ff=path.join(dir,'mixflags.json');const flags=fs.existsSync(ff)?JSON.parse(fs.readFileSync(ff)):{};
for(let f=0;f<N;f++){const fn=path.join(dir,'f'+String(f).padStart(5,'0')+'.jpg');if(fs.existsSync(fn))continue;
 const [d,mf]=await p.evaluate(t=>{renderFrame(t);return [document.getElementById('c').toDataURL('image/jpeg',.94),MIXFLAG]},f/30);flags[f]=mf;fs.writeFileSync(fn,Buffer.from(d.split(',')[1],'base64'));
 if(f%150===0){console.log('quadro',f,'/',N);fs.writeFileSync(ff,JSON.stringify(flags))}}
fs.writeFileSync(ff,JSON.stringify(flags));console.log('RENDER_OK');await b.close()})();
