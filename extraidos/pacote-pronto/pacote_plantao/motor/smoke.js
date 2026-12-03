const fs=require('fs');
const js=fs.readFileSync('/home/claude/b/ep3_main.js','utf8').replace(/const A=\{"V1":"[A-Za-z0-9+\/=]+"\};/,'const A={"V1":"AAAA"};');
class V3{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}setScalar(s){this.x=this.y=this.z=s;return this}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z)}}
const generic=(name,args)=>{const o={__n:name,position:new V3(),rotation:Object.assign(new V3(),{order:'XYZ'}),scale:new V3(1,1,1),children:[],visible:true,isMaterial:/Material$/.test(name),uniforms:{},
 add(c){this.children.push(c);c.parent=this;return this},remove(c){const i=this.children.indexOf(c);if(i>=0)this.children.splice(i,1)},
 setHex(){},setRenderTarget(){},render(){},setSize(){},updateProjectionMatrix(){},computeVertexNormals(){},clone(){return generic(name,args)},dispose(){},
 color:{setHex(){},set(){}},intensity:1,angle:1,fov:70,opacity:1,needsUpdate:false,texture:{},target:{position:new V3()}};
 if(/Geometry$/.test(name)){const w=(typeof args[2]==='number'&&name==='PlaneGeometry')?args[2]:1,h=(typeof args[3]==='number'&&name==='PlaneGeometry')?args[3]:1;const n=(w+1)*(h+1);const arr=new Float32Array(n*3);
  for(let i=0;i<n;i++){arr[i*3]=((i%(w+1))/w-.5)*(args[0]||1);arr[i*3+1]=(.5-Math.floor(i/(w+1))/h)*(args[1]||1)}
  o.attributes={position:{array:arr,count:n,getX:i=>arr[i*3],getY:i=>arr[i*3+1],setZ:(i,v)=>arr[i*3+2]=v,needsUpdate:false}};o.setAttribute=(k,a)=>{o.attributes[k]=a}}
 if(name==='Points'){o.geometry=args[0];o.material=args[1]||{}}if(name==='Mesh'){o.geometry=args[0];o.material=args[1]||{}}if(name==='ShaderMaterial'){o.uniforms=args[0].uniforms}if(/Texture$/.test(name)){o.repeat={set(){}};o.wrapS=o.wrapT=0}
 return o};
const THREE=new Proxy({Vector3:V3,Float32BufferAttribute:function(a){return{array:a,count:a.length/3}},BufferAttribute:function(a){return{array:a,count:a.length/3}}},{get(t,k){if(k in t)return t[k];return function(...a){return generic(String(k),a)}}});
const ctx=new Proxy({},{get(t,k){if(k==='measureText')return()=>({width:10});if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return(typeof k==='string'&&k in t)?t[k]:(()=>{})},set(t,k,v){t[k]=v;return true}});
const el=()=>({style:{},classList:{add(){},remove(){}},getContext:()=>ctx,width:0,height:0,textContent:'',innerHTML:'',value:0,captureStream:()=>({}),offsetWidth:0,appendChild(){},set onclick(f){},set oninput(f){},set onchange(f){}});
const mockNode=()=>new Proxy(function(){},{get(t,k){if(k==='sampleRate')return 44100;if(k==='currentTime')return 0;if(k==='duration')return 83;if(k==='gain'||k==='frequency'||k==='pan'||k==='Q')return{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){},setTargetAtTime(){}};if(k==='getChannelData')return()=>new Float32Array(8);if(k==='then')return undefined;return mockNode()},apply(){return mockNode()},set(){return true}});
global.THREE=THREE;global.clock=0;Object.defineProperty(global,'performance',{value:{now:()=>global.clock},configurable:true,writable:true});global.document={getElementById:()=>el(),createElement:()=>el(),body:el()};
global.window={AudioContext:function(){return {...{}, sampleRate:44100,currentTime:0,destination:{},createGain:()=>mockNode(),createDynamicsCompressor:()=>mockNode(),createMediaStreamDestination:()=>mockNode(),createBuffer:()=>({getChannelData:()=>new Float32Array(8),duration:83}),createConvolver:()=>mockNode(),createBufferSource:()=>mockNode(),createBiquadFilter:()=>mockNode(),createOscillator:()=>mockNode(),createStereoPanner:()=>mockNode(),resume(){},suspend(){},decodeAudioData:()=>Promise.resolve({duration:83.644})}},MediaRecorder:null};
global.AudioContext=window.AudioContext;global.atob=s=>Buffer.from(s,'base64').toString('binary');global.requestAnimationFrame=()=>{};global.setTimeout=setTimeout;
global.navigator={};
const harness=`
;(async()=>{await new Promise(r=>setTimeout(r,20));
 const errs=new Set();
 start();
 for(let t=0;t<TOT;t+=1/30){clock=t*1000;try{loop()}catch(e){errs.add(e.stack.split('\\n').slice(0,3).join(' | '));if(errs.size>6)break}}
 // seek tests
 for(const t of [0,5,12,20,35,50,70,80,86]){try{seek(t)}catch(e){errs.add('seek '+t+': '+e.stack.split('\\n').slice(0,3).join(' | '))}}
 
 clock=0;start();const rows=[];rows.push('run='+run+' T0='+T0+' TOT='+TOT+' PZ='+PZ);clock=5000;loop();rows.push('after loop now='+now+' run='+run);
 for(let t=0;t<TOT;t+=1/30){clock=t*1000;loop();if(Math.round(t*30)%300===0&&t>1)rows.push('dbg '+t.toFixed(1)+' ci='+ci+' now='+now.toFixed(1)+' dm='+!!(cur&&cur.n&&cur.n.dm));if([12,20,26,34,45,60,80].some(x=>Math.round(t*30)===x*30)&&cur.n.dm){const n=cur.n;rows.push([t.toFixed(1),ci,n.st,n.dm.position.x.toFixed(2),n.dm.position.z.toFixed(2),n.dm.rotation.y.toFixed(2),n.dogs.visible,cam.position.z.toFixed(2),cam.rotation.y.toFixed(2),cam.position.y.toFixed(2)].join(' '))}
  if(isNaN(cam.position.x+cam.position.y+cam.position.z+cam.rotation.x+cam.rotation.y))errs.add('NaN cam '+t)}
 console.log(rows.join('\\n'));
 console.log('TOT',TOT,'scenes',SCN.length,'errors',[...errs]);
})();`;
const vm=require('vm');
try{vm.runInThisContext(js.replace(/const \$=i=>document.getElementById\(i\);/,'const $=i=>document.getElementById(i);')+harness,{filename:'ep3'})}catch(e){console.log('LOAD ERR',e.stack.split('\n').slice(0,6).join('\n'))}
