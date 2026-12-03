import asyncio,json,sys
from playwright.async_api import async_playwright
exec(open('teste_render.py').read().split('async def main')[0])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.route('**/three.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
        await pg.add_init_script(STUB);await pg.goto('file://'+HTML)
        await pg.wait_for_function("document.getElementById('gb').textContent.includes('Tocar')",timeout=60000)
        r=await pg.evaluate("""async()=>{
          const sr=44100,oac=new OfflineAudioContext(2,Math.ceil(93*sr),sr);setupAudio(oac,true);now=0;vozPlay(0);const out=(await oac.startRendering()).getChannelData(0);
          const raw=BUF.V1.getChannelData(0),rsr=BUF.V1.sampleRate;
          const st=(x,s,a,b)=>{a=Math.floor(a*s);b=Math.floor(b*s);let e=0,lo=0,pl=0,pk=0;for(let i=a;i<b;i++){const v=x[i];e+=v*v;pl+=(2*Math.PI*300/s)*(v-pl);lo+=pl*pl;pk=Math.max(pk,Math.abs(v))}return {rms:+Math.sqrt(e/(b-a)).toFixed(4),abaixo300:+(lo/e).toFixed(3),pico:+pk.toFixed(3)}};
          const o={};for(const [k,a,b] of [['mae1',75.9,76.4],['mae2',77.9,80.6],['mae3',88.4,89.8],['davi_L27',76.8,77.5],['davi_L31',85.8,88],['davi_L8',22.1,23.9]]){o[k]={bruto:st(raw,rsr,a,b),saida:st(out,sr,a,b)}}
          // Davi calado durante a mãe? compara saída com Davi puro: janela de transição
          return o}""")
        print(json.dumps(r,indent=1));await b.close()
asyncio.run(main())
