#!/usr/bin/env python3
"""Instala o botão 'Render quadro a quadro + áudio' no motor do Plantão da Madrugada (v2, testada no ep4).
uso: instalar_render.py entrada.html saida.html   (entrada = motor SEM render; rode no FINAL do build do episódio)
Mudanças da v2: aceita qualquer nº de AC.currentTime; converte TODOS os setTimeout dos efeitos (SFX) p/ later(); chiado/vento/chuva/drone
são recriados no contexto offline e restaurados depois; aceita o vozPlay novo (voz da mãe filtrada); WAV sai em .zip (a página publicada só salva mp4/zip, não wav).
"""
import re, sys

src, dst = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf-8').read()

def sub1(old, new, label):
    global h
    n = h.count(old)
    assert n == 1, f'{label}: esperado 1 ocorrência, achei {n}'
    h = h.replace(old, new)

# nome do arquivo / título do episódio (lidos do próprio arquivo)
m = re.search(r"const fn='(plantao-da-madrugada-ep\d+)\.'", h)
assert m, 'nome do arquivo não encontrado'
FN = m.group(1)
t = re.search(r'<title>(.*?)</title>', h).group(1)
TITLE = 'O ' + t if not t.startswith('O ') else t

# ---------- 1) ÁUDIO: reconstruível em OfflineAudioContext ----------
assert h.count('AC.currentTime') >= 5
h = h.replace('AC.currentTime', 'aT()')

OLD147 = "const AC=new (window.AudioContext||window.webkitAudioContext)(),MS=AC.createGain();MS.gain.value=.4;const CP=AC.createDynamicsCompressor();CP.threshold.value=-14;CP.ratio.value=4;MS.connect(CP);CP.connect(AC.destination);const AD=AC.createMediaStreamDestination();CP.connect(AD);const BUF={};"
NEW147 = r"""let AC,MS,CP,AD,NB,IR,RV,RVG,RS,RG=null,DR=null,WG=null,CG=null,CF=null,RND=false,TXE=0,NC=false,OFF=false,TO=0;const BUF={};
// aT(): tempo de agendamento do áudio. Ao vivo = relógio do AudioContext; no render offline = tempo do vídeo (+TO p/ sons atrasados)
const aT=()=>OFF?now+TO:AC.currentTime,later=(f,ms)=>{if(OFF){TO+=ms/1000;f();TO-=ms/1000}else setTimeout(f,ms)};
function setupAudio(ctx,off){AC=ctx;OFF=off;TO=0;RG=null;DR=null;WG=null;CG=null;CF=null;MS=AC.createGain();MS.gain.value=.4;CP=AC.createDynamicsCompressor();CP.threshold.value=-14;CP.ratio.value=4;MS.connect(CP);CP.connect(AC.destination);if(!off){AD=AC.createMediaStreamDestination();CP.connect(AD)}
  NB=(()=>{const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})();
  IR=(()=>{const n=AC.sampleRate*2.2|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5);return b})();
  RV=AC.createConvolver();RV.buffer=IR;RVG=AC.createGain();RVG.gain.value=.5;RV.connect(RVG);RVG.connect(MS);RS=AC.createGain();RS.gain.value=.15;RS.connect(RV)}
setupAudio(new (window.AudioContext||window.webkitAudioContext)(),false);"""
sub1(OLD147, NEW147, 'audio147')

sub1("const NB=(()=>{const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})();\n", "", 'NB')
sub1("const IR=(()=>{const n=AC.sampleRate*2.2|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5);return b})();\n", "", 'IR')
sub1("const RV=AC.createConvolver();RV.buffer=IR;const RVG=AC.createGain();RVG.gain.value=.5;RV.connect(RVG);RVG.connect(MS);const RS=AC.createGain();RS.gain.value=.15;RS.connect(RV);let RG=null,DR=null;\n", "", 'RV')

# WG/CG/CF passam a ser declarados no topo (evita erro de TDZ); some a declaração tardia
for _d in ('let WG=null;function windv','let CG=null,CF=null;function chv'):
    if _d in h: h = h.replace(_d, _d.split(';',1)[1])
# TODOS os setTimeout dentro do bloco de efeitos viram later() (no offline, agendam no tempo do vídeo)
mb = re.search(r"const SFX=\{.*?\};\nconst TX=", h, re.S)
assert mb, 'bloco SFX não encontrado'
blk = mb.group(0); nst = blk.count('setTimeout(')
h = h.replace(blk, blk.replace('setTimeout(', 'later('))
print('SFX: setTimeout->later:', nst)
# ganho da reverb por cenário: agendado no tempo (no offline um .value solto valeria p/ o áudio todo)
sub1("RS.gain.value=cur.set in M_?M_[cur.set]:.15}", "RS.gain.setValueAtTime(cur.set in M_?M_[cur.set]:.15,aT())}", 'RSgain')
sub1("s.start();\n capStart(id)}", "s.start(aT());\n capStart(id)}", 'falar')
if "s.start(0,off||0);VS=s}" in h: sub1("s.start(0,off||0);VS=s}", "s.start(aT(),off||0);VS=s}", 'vozPlay')
else: assert 's.start(c,off);VS=s}' in h and 'const c=aT()+.03' in h, 'vozPlay desconhecido'
# texto central: sem setTimeout no render offline
sub1("fire.h=setTimeout(()=>x.textContent='',e[3]*1000)}", "if(OFF)TXE=now+e[3];else fire.h=setTimeout(()=>x.textContent='',e[3]*1000)}", 'txt')

# ---------- 2) LOOP: separa frame() do relógio ----------
sub1("function loop(){requestAnimationFrame(loop);if(!run)return;", "function loop(){requestAnimationFrame(loop);if(!run||RND)return;", 'loop1')
sub1("ui();\n let i=0;while(i<SCN.length-1&&now>=ST[i+1])i++;",
     "ui();frame()}\nfunction frame(){if(TXE&&now>=TXE){$('txt').textContent='';TXE=0}\n let i=0;while(i<SCN.length-1&&now>=ST[i+1])i++;", 'loop2')
sub1("R.setRenderTarget(RT[ri]);R.render(sc,cam);R.setRenderTarget(null);R.render(qs,oc);if(rec)comp()}",
     "if(!RND||NC){R.setRenderTarget(RT[ri]);R.render(sc,cam);R.setRenderTarget(null);R.render(qs,oc);if(rec||NC)comp()}}", 'render')

# ---------- 3) UI ----------
sub1('<button id="xb" disabled>⬇ Exportar vídeo</button>',
     '<button id="xr" disabled>🎞 Render quadro a quadro + áudio</button><button id="xb" disabled>⬇ Exportar (tempo real)</button>', 'btn xr')
sub1('<button id="sv" style="display:none">💾 Salvar vídeo</button>',
     '<button id="sv" style="display:none">💾 Salvar vídeo</button><button id="xw" style="display:none">🔊 Baixar só o áudio (WAV em .zip)</button>', 'btn xw')
sub1('#xb,#sv{background:#2b4f8f!important}', '#xb,#sv,#xr,#xw{background:#2b4f8f!important}#xr{background:#1f7a4d!important}#xr:disabled{opacity:.5}', 'css')
sub1("$('xs').textContent='';$('sv').style.display='none';", "$('xs').textContent='';$('sv').style.display='none';$('xw').style.display='none';", 'xstart hide')
sub1("$('xb').disabled=false;$('xb').onclick=xstart}", "$('xb').disabled=false;$('xb').onclick=xstart;$('xr').disabled=false;$('xr').onclick=xrender}", 'enable')

# ---------- 4) RENDER QUADRO A QUADRO ----------
BLOCK = r"""// ---- RENDER QUADRO A QUADRO + ÁUDIO (determinístico: não depende do relógio nem da velocidade do aparelho) ----
// simula a 60 Hz (como na tela), grava 30 fps; áudio montado offline no mesmo tempo do vídeo; MP4 via WebCodecs
const XR={FPS:30,SUB:2,SR:48000,wav:null,NAME:'__FN__',TITLE:'__TITLE__'};
const yieldNow=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});
function loadMuxer(){if(window.Mp4Muxer)return Promise.resolve();
  const U=['https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.2/build/mp4-muxer.js','https://unpkg.com/mp4-muxer@5.2.2/build/mp4-muxer.js'];
  return U.reduce((p,u)=>p.catch(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=()=>window.Mp4Muxer?ok():no();s.onerror=no;document.head.appendChild(s)})),Promise.reject())}
async function pickCodecs(W,H,FPS,SR){let v=null,a=null;
  for(const [c,m] of [['avc1.640028','avc'],['avc1.4d0028','avc'],['avc1.42e028','avc'],['vp09.00.40.08','vp9']]){try{const r=await VideoEncoder.isConfigSupported({codec:c,width:W,height:H,bitrate:8e6,framerate:FPS});if(r.supported){v={codec:c,mux:m};break}}catch(e){}}
  if(window.AudioEncoder)for(const [c,m] of [['mp4a.40.2','aac'],['opus','opus']]){try{const r=await AudioEncoder.isConfigSupported({codec:c,sampleRate:SR,numberOfChannels:2,bitrate:192000});if(r.supported){a={codec:c,mux:m};break}}catch(e){}}
  return {v,a}}
function wavBlob(ab){const n=ab.length,sr=ab.sampleRate,o=new DataView(new ArrayBuffer(44+n*4)),w=(p,s)=>{for(let i=0;i<s.length;i++)o.setUint8(p+i,s.charCodeAt(i))};
  w(0,'RIFF');o.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');o.setUint32(16,16,true);o.setUint16(20,1,true);o.setUint16(22,2,true);o.setUint32(24,sr,true);o.setUint32(28,sr*4,true);o.setUint16(32,4,true);o.setUint16(34,16,true);w(36,'data');o.setUint32(40,n*4,true);
  const c0=ab.getChannelData(0),c1=ab.getChannelData(1);let p=44;for(let i=0;i<n;i++){for(const c of [c0,c1]){const s=Math.max(-1,Math.min(1,c[i]));o.setInt16(p,s<0?s*32768:s*32767,true);p+=2}}
  return new Blob([o.buffer],{type:'audio/wav'})}
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
async function zipWav(blob,name){const d=new Uint8Array(await blob.arrayBuffer()),nm=new TextEncoder().encode(name);let c=0xFFFFFFFF;for(let i=0;i<d.length;i++)c=CRCT[(c^d[i])&255]^(c>>>8);c=(c^0xFFFFFFFF)>>>0;
  const lh=new DataView(new ArrayBuffer(30)),ch=new DataView(new ArrayBuffer(46)),en=new DataView(new ArrayBuffer(22));
  lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint32(14,c,true);lh.setUint32(18,d.length,true);lh.setUint32(22,d.length,true);lh.setUint16(26,nm.length,true);
  ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint32(16,c,true);ch.setUint32(20,d.length,true);ch.setUint32(24,d.length,true);ch.setUint16(28,nm.length,true);
  const cdOff=30+nm.length+d.length;en.setUint32(0,0x06054b50,true);en.setUint16(8,1,true);en.setUint16(10,1,true);en.setUint32(12,46+nm.length,true);en.setUint32(16,cdOff,true);
  return new Blob([lh.buffer,nm,d,ch.buffer,nm,en.buffer],{type:'application/zip'})}
async function dl(b,fn){try{const d=window.claude&&claude.use?await claude.use('downloads'):null;if(!d){const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();return}await d.save({filename:fn,data:b})}catch(e){}}
async function saveBlob(b,fn){const st=$('xs'),er=[];
  if(!b||!b.size){st.textContent='Arquivo vazio — renderize de novo.';return}
  try{const d=window.claude&&claude.use?await claude.use('downloads'):null;if(d){await d.save({filename:fn,data:b});st.textContent='Salvo ✔ '+fn;return}}catch(e){if(e&&e.code==='declined'){st.textContent='Cancelado';return}er.push('downloads: '+((e&&(e.code||e.message))||e))}
  try{const f=new File([b],fn,{type:b.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:XR.TITLE});st.textContent='Compartilhado ✔';return}}catch(e){if(e&&e.name==='AbortError'){st.textContent='Cancelado';return}er.push('share: '+((e&&(e.name||e.message))||e))}
  try{const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();st.textContent='Download iniciado. Se nada baixou, segure o dedo no vídeo abaixo e escolha salvar. '+(er.length?'('+er.join('; ')+')':'');return}catch(e){er.push('link: '+e)}
  st.textContent='Não consegui salvar ('+er.join('; ')+'). Segure o dedo no vídeo abaixo.'}
$('sv').onclick=()=>saveBlob(xblob,XR.NAME+'.'+xext);
function xdone(note){$('sv').style.display='';if(XR.wav){$('xw').style.display='';$('xw').onclick=async()=>saveBlob(await zipWav(XR.wav,XR.NAME+'.wav'),XR.NAME+'-audio.zip')}
  $('xs').textContent='Pronto: '+(xblob.size/1e6).toFixed(1)+' MB ('+xext+'). '+(note||'')+'Se o botão não baixar, segure o dedo no vídeo abaixo.';
  const pv=$('pv');pv.src=URL.createObjectURL(xblob);pv.style.display='';const fl=new File([xblob],XR.NAME+'.'+xext,{type:xblob.type});
  if(navigator.canShare&&navigator.canShare({files:[fl]})){$('sh').style.display='';$('sh').onclick=()=>navigator.share({files:[fl],title:XR.TITLE}).catch(()=>{})}}
async function xrender(){
  const st=$('xs'),FPS=XR.FPS,SUB=XR.SUB,W=1080,H=1920,SR=XR.SR,N=Math.round(TOT*FPS);
  if(!window.VideoEncoder||!window.VideoFrame){st.textContent='Este navegador não tem WebCodecs. Use "Exportar (tempo real)".';return}
  st.textContent='Preparando…';
  try{await loadMuxer()}catch(e){st.textContent='Não consegui carregar o muxer MP4 (precisa de internet). Use "Exportar (tempo real)".';return}
  const {v,a}=await pickCodecs(W,H,FPS,SR);
  if(!v){st.textContent='Este navegador não codifica vídeo 1080×1920 (H.264/VP9). Use "Exportar (tempo real)".';return}
  const live={AC,MS,CP,AD,NB,IR,RV,RVG,RS,RG,DR,WG,CG,CF};let wl=null,ok=false,note='';
  try{wl=await navigator.wakeLock.request('screen')}catch(e){}
  RND=true;run=false;PZ=false;XR.wav=null;
  $('go').style.display='none';$('pl').style.display='none';$('rc').style.display='block';$('sv').style.display='none';$('xw').style.display='none';$('sh').style.display='none';$('pv').style.display='none';
  if(VS){try{VS.stop()}catch(e){}VS=null}
  try{
    const oac=new OfflineAudioContext(2,Math.ceil(TOT*SR),SR);setupAudio(oac,true);
    build();SP.intensity=3;$('blk').style.opacity=0;$('sub').innerHTML='';$('txt').textContent='';
    now=0;pn0=0;ph=0;stp=false;PUN=0;CAP=null;TXE=0;ei=0;TW=[];lp.set(1e3,0,0);tr0=-9;
    const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:v.mux,width:W,height:H,frameRate:FPS},audio:a?{codec:a.mux,numberOfChannels:2,sampleRate:SR}:undefined,fastStart:'in-memory',firstTimestampBehavior:'offset'});
    let err=null;const CH_=[];const ve=new VideoEncoder({output:(c,m)=>CH_.push({v:1,t:c.timestamp,c,m}),error:e=>{err=e}});
    ve.configure({codec:v.codec,width:W,height:H,bitrate:8e6,framerate:FPS,latencyMode:'quality'});
    const T=Math.round(1e6/FPS);
    for(let i=0;i<N;i++){
      for(let s=0;s<SUB;s++){now=i/FPS+s/(FPS*SUB);NC=s===0;frame()}
      NC=false;if(err)throw err;
      const fr=new VideoFrame(XC,{timestamp:i*T,duration:T});ve.encode(fr,{keyFrame:i%(FPS*2)===0});fr.close();
      $('rc').textContent='● Renderizando quadro '+(i+1)+' / '+N+' ('+Math.round((i+1)/N*100)+'%) — não saia desta aba';
      while(ve.encodeQueueSize>8)await new Promise(r=>setTimeout(r,4));
      if(i%3===0)await yieldNow();
    }
    await ve.flush();ve.close();if(err)throw err;
    $('rc').textContent='● Renderizando áudio…';await yieldNow();
    const ab=await oac.startRendering();XR.wav=wavBlob(ab);
    if(a){
      const ae=new AudioEncoder({output:(c,m)=>CH_.push({v:0,t:c.timestamp,c,m}),error:e=>{err=e}});
      ae.configure({codec:a.codec,sampleRate:SR,numberOfChannels:2,bitrate:192000});
      const L=ab.getChannelData(0),R2=ab.getChannelData(1),CH=4096;
      for(let o=0,k=0;o<ab.length;o+=CH,k++){const n=Math.min(CH,ab.length-o),d=new Float32Array(n*2);d.set(L.subarray(o,o+n),0);d.set(R2.subarray(o,o+n),n);
        const ad=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(o/SR*1e6),data:d});ae.encode(ad);ad.close();
        if(k%32===0){while(ae.encodeQueueSize>64)await new Promise(r=>setTimeout(r,4));await yieldNow()}}
      await ae.flush();ae.close();if(err)throw err;
    }else note='Este navegador não codifica áudio: baixe o WAV e junte no editor. ';
    CH_.sort((p,q)=>p.t-q.t);for(const x of CH_)x.v?mux.addVideoChunk(x.c,x.m):mux.addAudioChunk(x.c,x.m);  // intercalado por tempo
    mux.finalize();xblob=new Blob([mux.target.buffer],{type:'video/mp4'});xext='mp4';ok=true;
  }catch(e){st.textContent='Erro no render: '+((e&&e.message)||e)}
  finally{
    ({AC,MS,CP,AD,NB,IR,RV,RVG,RS,RG,DR,WG,CG,CF}=live);OFF=false;TO=0;RND=false;NC=false;TXE=0;CAP=null;
    $('sub').innerHTML='';$('txt').textContent='';$('rc').style.display='none';$('blk').style.opacity=1;$('go').style.display='flex';$('pl').style.display='';$('gb').textContent='↻ Repetir';$('pp').textContent='▶';
    if(wl)try{wl.release()}catch(e){}
  }
  if(ok)xdone(note);else if(XR.wav){$('xw').style.display='';$('xw').onclick=async()=>saveBlob(await zipWav(XR.wav,XR.NAME+'.wav'),XR.NAME+'-audio.zip')}
}
"""
BLOCK = BLOCK.replace('__FN__', FN).replace('__TITLE__', TITLE.replace("'", "\\'"))
sub1("const fmt=s=>Math.floor(s/60)", BLOCK + "const fmt=s=>Math.floor(s/60)", 'insert block')

open(dst, 'w', encoding='utf-8').write(h)
print('ok', dst, len(h))
