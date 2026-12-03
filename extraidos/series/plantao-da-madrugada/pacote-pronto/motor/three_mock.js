class V3{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}setScalar(s){this.x=this.y=this.z=s;return this}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z)}}
const generic=(name,args)=>{const o={__n:name,position:new V3(),rotation:Object.assign(new V3(),{order:'XYZ'}),scale:new V3(1,1,1),children:[],visible:true,isMaterial:/Material$/.test(name),uniforms:{},
 add(c){this.children.push(c);c.parent=this;return this},remove(c){const i=this.children.indexOf(c);if(i>=0)this.children.splice(i,1)},
 setHex(){},setRenderTarget(){},render(){},setSize(){},updateProjectionMatrix(){},computeVertexNormals(){},clone(){return generic(name,args)},dispose(){},
 color:{setHex(){},set(){}},intensity:1,angle:1,fov:70,opacity:1,needsUpdate:false,texture:{},target:{position:new V3()}};
 if(/Geometry$/.test(name)){const w=(typeof args[2]==='number'&&name==='PlaneGeometry')?args[2]:1,h=(typeof args[3]==='number'&&name==='PlaneGeometry')?args[3]:1;const n=(w+1)*(h+1);const arr=new Float32Array(n*3);
  for(let i=0;i<n;i++){arr[i*3]=((i%(w+1))/w-.5)*(args[0]||1);arr[i*3+1]=(.5-Math.floor(i/(w+1))/h)*(args[1]||1)}
  o.attributes={position:{array:arr,count:n,getX:i=>arr[i*3],getY:i=>arr[i*3+1],setZ:(i,v)=>arr[i*3+2]=v,needsUpdate:false}};o.setAttribute=(k,a)=>{o.attributes[k]=a}}
 if(name==='Points'||name==='Mesh'){o.geometry=args[0];o.material=args[1]||{}}if(name==='ShaderMaterial'){o.uniforms=args[0].uniforms}if(/Texture$/.test(name)){o.repeat={set(){}};o.wrapS=o.wrapT=0}
 if(name==='WebGLRenderer'){o.domElement=args[0]&&args[0].canvas}
 return o};
window.THREE=new Proxy({Vector3:V3,Float32BufferAttribute:function(a){return{array:a,count:a.length/3}},BufferAttribute:function(a){return{array:a,count:a.length/3}}},{get(t,k){if(k in t)return t[k];return function(...a){return generic(String(k),a)}}});
