import asyncio,json,sys
from playwright.async_api import async_playwright
HTML=sys.argv[1]
MOCK=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/three_mock.js').read()
STUB="""
window.__calls={ve:0,frames:0,vc:0,ac:0};
window.VideoEncoder=class{constructor(o){this.o=o;this.encodeQueueSize=0}configure(c){window.__cfg=c}encode(f,o){window.__calls.ve++;this.o.output({timestamp:f.timestamp,byteLength:10,copyTo(){}},{})}flush(){return Promise.resolve()}close(){}static isConfigSupported(){return Promise.resolve({supported:true})}};
window.VideoFrame=class{constructor(c,i){this.timestamp=i.timestamp;window.__calls.frames++}close(){}};
window.AudioEncoder=class{constructor(o){this.o=o;this.encodeQueueSize=0}configure(){}encode(a){window.__calls.ac++}flush(){return Promise.resolve()}close(){}static isConfigSupported(){return Promise.resolve({supported:true})}};
window.AudioData=class{constructor(i){this.n=i.numberOfFrames}close(){}};
window.Mp4Muxer={Muxer:class{constructor(o){this.o=o;this.target=o.target;this.v=0;this.a=0}addVideoChunk(){this.v++}addAudioChunk(){this.a++}finalize(){window.__mux={v:this.v,a:this.a};this.target.buffer=new Uint8Array(1000).buffer}},ArrayBufferTarget:class{}};
"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page()
        logs=[];pg.on('console',lambda m:logs.append(m.text));pg.on('pageerror',lambda e:logs.append('PAGEERR '+str(e)))
        await pg.route('**/three.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
        await pg.route('**/mp4-muxer*',lambda r:r.fulfill(body='/*mock*/',content_type='application/javascript'))
        await pg.add_init_script(STUB)
        await pg.goto('file://'+HTML)
        await pg.wait_for_function("document.getElementById('gb').textContent.includes('Tocar')",timeout=60000)
        print('audio decodificado; iniciando render simulado')
        await pg.evaluate("loadMuxer=()=>Promise.resolve()")
        await pg.evaluate("xrender()",)  if False else None
        res=await pg.evaluate("""async()=>{const t0=performance.now();await xrender();return {ms:performance.now()-t0,calls:window.__calls,mux:window.__mux,status:document.getElementById('xs').textContent,wav:XR.wav?XR.wav.size:0}}""")
        print(json.dumps(res,ensure_ascii=False))
        st=await pg.evaluate("""async()=>{
          const buf=await XR.wav.arrayBuffer(),ctx=new AudioContext(),ab=await ctx.decodeAudioData(buf),L=ab.getChannelData(0),sr=ab.sampleRate;
          const win=(a,b)=>{a=Math.floor(a*sr);b=Math.floor(b*sr);let e=0,lo=0,pl=0,hf=0,px=0,pk=0;for(let i=a;i<b;i++){const x=L[i];e+=x*x;pl+=.04*(x-pl);lo+=pl*pl;hf+=(x-px)*(x-px);px=x;pk=Math.max(pk,Math.abs(x))}const n=b-a;return {rms:+Math.sqrt(e/n).toFixed(4),lowfrac:+(lo/Math.max(e,1e-12)).toFixed(3),hf:+Math.sqrt(hf/n).toFixed(4),peak:+pk.toFixed(3)}};
          const rows={};for(const [k,a,b] of [['silencio_ini',0,.05],['davi_1_5',1,3.5],['chiado_antes(9.5)',9.0,10.2],['chiado_pausa(13.1-13.4)',13.12,13.4],['davi_L4',10.7,13],['mae_1',75.9,76.4],['mae_2',77.9,80.5],['davi_L27',76.8,77.5],['mae_3',88.4,89.8],['davi_L31',85.8,88],['radio_off_gap(90.9-91.1)',90.93,91.12],['final(93-95)',93,95.3],['fim(95.3-95.4)',95.3,95.4]])rows[k]=win(a,b);
          let pk=0;for(let i=0;i<L.length;i++)pk=Math.max(pk,Math.abs(L[i]));
          return {dur:ab.duration,sr,pk,ch:ab.numberOfChannels,rows}}""")
        print(json.dumps(st,ensure_ascii=False,indent=1))
        print('LOGS',logs[:8])
        await b.close()
asyncio.run(main())
