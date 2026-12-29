// 3D body: loads compressed meshes, draws them, handles picking, layers and highlighting.
import * as T from 'three';
import {OrbitControls} from '../lib/OrbitControls.js';
import {MeshoptDecoder} from '../lib/meshopt_decoder.module.js';
import {tissue,kindOf,light,clock,calm} from './look.js';
export const SYS={
 bone:{c:'#ead9b8',en:'Bones',vi:'Xương'},muscle:{c:'#c2524f',en:'Muscles',vi:'Cơ'},heart:{c:'#b8343f',en:'Heart',vi:'Tim'},vessel:{c:'#d2454a',en:'Vessels',vi:'Mạch máu'},
 nerve:{c:'#e8b48c',en:'Brain and nerves',vi:'Não và thần kinh'},sense:{c:'#8fb9cf',en:'Eye and ear',vi:'Mắt và tai'},resp:{c:'#eba1a8',en:'Breathing',vi:'Hô hấp'},dig:{c:'#d98e62',en:'Digestion',vi:'Tiêu hóa'},
 uri:{c:'#b5654a',en:'Kidneys and bladder',vi:'Tiết niệu'},endo:{c:'#d9a441',en:'Hormone glands',vi:'Nội tiết'},lymph:{c:'#8d6aa3',en:'Immune organs',vi:'Miễn dịch'},repro:{c:'#cf8f9f',en:'Reproductive, male',vi:'Sinh dục nam'},reprof:{c:'#d9779a',en:'Reproductive, female',vi:'Sinh dục nữ'},skin:{c:'#e9b99a',en:'Skin',vi:'Da'}};
const VEIN=/^(pulmart|svc|ivc|jugular|subclavvein|cephalic|basilic|cubital|portal|femoralvein|saphenous)$/;
const TINT={eyemuscles:'#c2524f',ra:'#a93b4c',la:'#cc5a62',coronary:'#e0503f',teeth:'#fffaf0',disc:'#b9d0cf',costal:'#c6d6d2',achilles:'#efe3d3',rlung:'#f0aab0',llung:'#eb9ca6',liver:'#8c3b30',gallbladder:'#5d8f4e',stomach:'#d9836d',pancreas:'#e3b06a',spleen:'#7a3a5c',iris:'#5a86a8',cornea:'#cfe6ee',sclera:'#fbfaf7',cerebellum:'#d99a78',trachea:'#cfdedb',larynx:'#c4d8d6',brainvent:'#8ecae6',spinalcord:'#f0d27a',vagus:'#f0cf5a',facialnerve:'#f0cf5a',opticnerve:'#f0cf5a',thyroid:'#c65b4b',kidney:'#a34a3c',jejunum:'#e6a07c',ileum:'#d98c70',asccolon:'#c77f5b',transcolon:'#cc8763',desccolon:'#c77f5b',sigmoid:'#bd7350',esophagus:'#d08a78'};
const GROUPS={bone:['bone'],muscle:['muscle'],vessel:['vessel'],nerve:['nerve','sense'],organ:['heart','resp','dig','uri','endo','lymph','repro','reprof'],skin:['skin']};
export const groupOf=s=>Object.keys(GROUPS).find(g=>GROUPS[g].includes(s));
let manifest,regions;
export async function getManifest(){if(!manifest){manifest=(await (await fetch('models/manifest.json')).json()).map((a,i)=>({i,id:a[0],sys:a[1],side:a[2],g:a[3],off:a[4],vl:a[5],il:a[6],vc:a[7],ic:a[8],b:a[9],name:a[10]}));regions=await (await fetch('models/regions.json')).json()}return manifest}
const cache={};
// Downloads the mesh groups once, then decodes only the parts asked for.
export async function loadMeshes(groups,want,onProgress){const man=await getManifest();await MeshoptDecoder.ready;let got=0;const need=groups.filter(g=>!cache[g]);const total=need.reduce((n,g)=>n+Math.max(...man.filter(m=>m.g===g).map(m=>m.off+m.vl+m.il)),0);
 await Promise.all(need.map(async g=>{const res=await fetch(`models/${g}.json`);if(!res.ok)throw Error('model '+g);const rd=res.body.getReader(),ch=[];for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;onProgress?.(Math.min(1,got/(total*1.34)))}const bs=atob(JSON.parse(await new Blob(ch).text()).b64),buf=new Uint8Array(bs.length);for(let i=0;i<bs.length;i++)buf[i]=bs.charCodeAt(i);cache[g]=buf}));
 const out=[];for(const m of man)if(groups.includes(m.g)&&(!want||want(m)))out.push({m,ge:decode(m,cache[m.g])});return out}
function decode(m,buf){const vb=new Uint8Array(m.vc*12),ib=new Uint8Array(m.ic*4);MeshoptDecoder.decodeVertexBuffer(vb,m.vc,12,buf.subarray(m.off,m.off+m.vl));MeshoptDecoder.decodeIndexBuffer(ib,m.ic,4,buf.subarray(m.off+m.vl,m.off+m.vl+m.il));
 const i16=new Int16Array(vb.buffer),pos=new Float32Array(m.vc*3),nor=new Int8Array(m.vc*3);for(let i=0;i<m.vc;i++)for(let k=0;k<3;k++){pos[i*3+k]=i16[i*6+k]/16000;nor[i*3+k]=i16[i*6+3+k]>>8}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(pos,3));ge.setAttribute('normal',new T.BufferAttribute(nor,3,true));ge.setIndex(new T.BufferAttribute(m.vc<65536?Uint16Array.from(new Uint32Array(ib.buffer)):new Uint32Array(ib.buffer),1));
 // The source retina mesh also carries the wrist retinacula: keep only what sits in the head.
 if(m.id==='retina'){const ix=[...ge.index.array],k=[];for(let i=0;i<ix.length;i+=3)if(pos[ix[i]*3+1]>1.5)k.push(ix[i],ix[i+1],ix[i+2]);const used=[...new Set(k)],at=new Map(used.map((v,i)=>[v,i])),p2=new Float32Array(used.length*3),n2=new nor.constructor(used.length*3);used.forEach((v,i)=>{for(let c=0;c<3;c++){p2[i*3+c]=pos[v*3+c];n2[i*3+c]=nor[v*3+c]}});ge.setAttribute('position',new T.BufferAttribute(p2,3));ge.setAttribute('normal',new T.BufferAttribute(n2,3,true));ge.setIndex(k.map(v=>at.get(v)))}
 return ge}
export const baseColor=m=>{const v=m.id&&VEIN.test(m.id)||(!m.id&&m.sys==='vessel'&&/vein|vena|venous/i.test(m.name));return TINT[m.id]||(v?'#4f73b8':m.sys==='bone'&&/disk|cartilage/i.test(m.name||'')?'#c6d6d2':SYS[m.sys].c)};
// Heartbeat and breathing for whole-body views: scales each mesh around a fixed point.
const bump=(x,a,w)=>x<a||x>a+w?0:Math.sin((x-a)/w*Math.PI);
export const heartAt=t=>{const c=t/.95%1;return{a:bump(c,0,.2),v:bump(c,.17,.4),s:bump(c,.24,.45),c}};
export const airAt=t=>(1-Math.cos(t/4.2*Math.PI*2))/2;
export function pump(me,sx,sy,sz,c){me.scale.set(sx,sy,sz);me.position.set(c.x*(1-sx),c.y*(1-sy),c.z*(1-sz))}
export function beat(items,t,keep){const h=heartAt(t),b=airAt(t);for(const me of items){const id=me.userData.id;if(!/^(ventricles|coronary|ra|la|rlung|llung|diaphragm|aorta|pulmart)$/.test(id||''))continue;let c=keep.get(me);if(!c){me.geometry.computeBoundingBox();const q=me.geometry.boundingBox;c={o:q.getCenter(new T.Vector3()),top:q.max.y,max:q.max,min:q.min};keep.set(me,c);if(id==='ventricles')keep.set('v',c)}
  const V=keep.get('v')||c,top={x:V.o.x,y:V.top,z:V.o.z};
  if(id==='ventricles'||id==='coronary')pump(me,1-.075*h.v,1-.06*h.v,1-.075*h.v,top);else if(id==='ra'||id==='la'){const k=1-.08*h.a+.03*h.v;pump(me,k,k,k,c.o)}
  else if(id==='aorta'||id==='pulmart'){const k=1+.022*h.s;pump(me,k,1,k,c.o)}
  else if(id==='diaphragm')pump(me,1,1-.22*b,1,{x:0,y:c.min.y,z:0});else pump(me,1+.05*b,1+.05*b,1+.075*b,{x:id==='rlung'?c.max.x:c.min.x,y:c.top,z:c.min.z})}}
export class Atlas{
 constructor(host,{onPick,onRegion,onProgress,lite}={}){
  Object.assign(this,{host,onPick,onRegion,onProgress});
  this.scene=new T.Scene();this.cam=new T.PerspectiveCamera(30,1,.01,30);
  this.r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});this.r.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<760?1.35:lite?1.5:2));this.r.outputColorSpace=T.SRGBColorSpace;
  host.appendChild(this.r.domElement);this.r.domElement.style.touchAction='none';
  light(this.scene,this.r);
  this.ctl=new OrbitControls(this.cam,this.r.domElement);Object.assign(this.ctl,{enableDamping:true,dampingFactor:.12,minDistance:.08,maxDistance:7,rotateSpeed:.8});
  this.root=new T.Group();this.scene.add(this.root);this.items=[];this.on=new Set();this.sel=null;this.ghost=true;this.mode='body';this.hidden=new Set();this.mats={};
  this.label=document.createElement('div');this.label.className='pin';this.label.hidden=true;host.appendChild(this.label);
  this.ctl.addEventListener('change',()=>this.draw());
  let d=null;const el=this.r.domElement;el.addEventListener('pointerdown',e=>{d=[e.clientX,e.clientY,performance.now()]});
  el.addEventListener('pointerup',e=>{if(d&&Math.hypot(e.clientX-d[0],e.clientY-d[1])<7&&performance.now()-d[2]<600)this.tap(e);d=null});
  this.ro=new ResizeObserver(()=>this.size());this.ro.observe(host);this.size();this.view('front',true);
 }
 size(){const w=this.host.clientWidth||300,h=this.host.clientHeight||300;this.r.setSize(w,h,false);this.r.domElement.style.width='100%';this.r.domElement.style.height='100%';this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.draw()}
 draw(){if(this.q||this.dead)return;this.q=requestAnimationFrame(t=>{this.q=0;this.frame(t)})}
 frame(t){if(this.alive){clock.value=t/1000;beat(this.items,t/1000,this._b??=new Map());this.draw()}if(this.fly){const f=this.fly;const u=Math.min(1,(t-f.t)/f.ms),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;this.cam.position.lerpVectors(f.a,f.b,e);this.ctl.target.lerpVectors(f.c,f.d,e);if(u>=1)this.fly=null;this.draw()}
  if(this.ctl.update())this.draw();this.r.render(this.scene,this.cam);this.place()}
 place(){if(!this.pin||this.label.hidden)return;const v=this.pin.clone().project(this.cam),w=this.host.clientWidth,h=this.host.clientHeight;const x=Math.max(70,Math.min(w-70,(v.x+1)/2*w)),y=Math.max(34,Math.min(h-20,(1-v.y)/2*h));this.label.style.transform=`translate(${x}px,${y}px) translate(-50%,-130%)`}
 mat(key,color,o={}){return this.mats[key]??=new T.MeshStandardMaterial({color,roughness:.62,metalness:0,side:T.DoubleSide,...o})}
 base(m){const c=baseColor(m),k='b'+c+m.sys;return this.mats[k]??=tissue(c,kindOf(m.sys))}
 async load(groups){const need=groups.filter(g=>!this['_'+g]);if(!need.length)return;need.forEach(g=>this['_'+g]=true);let L;try{L=await loadMeshes(need,null,p=>this.onProgress?.(p))}catch(e){need.forEach(g=>this['_'+g]=false);throw e}
  if(this.dead)return;for(const{m,ge}of L){const me=new T.Mesh(ge,this.base(m));me.userData=m;m.key=m.id||'x:'+m.sys+':'+m.name;this.root.add(me);this.items.push(me)}
  this.paint()}
 async setLayers(list){this.on=new Set(list);const gs=[...new Set(list.map(groupOf))];await this.load(gs);this.paint()}
 matches(m){return this.sel&&(Array.isArray(this.sel)?this.sel.includes(m.key):m.key===this.sel)}
 paint(){const hi=this.mat('hi','#ff3d7f',{emissive:'#a00f45',emissiveIntensity:.45,roughness:.45}),gh=this.mat('gh','#cdb3ba',{transparent:true,opacity:.1,depthWrite:false}),sk=this.mat('sk',SYS.skin.c,{transparent:true,opacity:.16,depthWrite:false}),surf=this.surf();const R=this.region;this.uP.value.set(...(R?R.p.slice(0,3):[9,9,9]));this.uR.value=R?R.r:.01;this.uB.value=R?.both?1:0;
  for(const me of this.items){const m=me.userData,s=this.matches(m);let v=(this.on.has(m.sys)||s)&&!this.hidden.has(m.key);
   if(this.mode==='surface'){v=m.sys==='skin';if(v)me.material=surf}
   else if(m.sys==='skin'){me.material=sk;me.renderOrder=5}
   else if(s){me.material=hi;me.renderOrder=0}else if(this.sel&&this.ghost){me.material=gh;me.renderOrder=3}else{me.material=this.base(m);me.renderOrder=0}
   me.visible=!!v}
  this.draw()}
 surf(){if(this.mats.surf)return this.mats.surf;this.uP={value:new T.Vector3()};this.uR={value:.01};this.uB={value:0};const m=this.mat('surf',SYS.skin.c,{roughness:.8});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uP:this.uP,uR:this.uR,uB:this.uB});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform vec3 uP;uniform float uR,uB;').replace('#include <color_fragment>','float dd=distance(vW,uP);if(uB>.5)dd=min(dd,distance(vW,uP*vec3(-1.,1.,1.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.09,.3),(1.-smoothstep(uR*.93,uR,dd))*.82);')};return m}
 bounds(key){const b=new T.Box3();const man=manifest||[];let L=man.filter(m=>(m.id||'x:'+m.sys+':'+m.name)===key);if(L.some(m=>m.side==='L')&&L.some(m=>m.side==='R')&&L.reduce((w,m)=>Math.max(w,m.b[3]),-9)-L.reduce((w,m)=>Math.min(w,m.b[0]),9)>.18)L=L.filter(m=>m.side==='L');for(const m of L){b.expandByPoint(new T.Vector3(m.b[0],m.b[1],m.b[2]));b.expandByPoint(new T.Vector3(m.b[3],m.b[4],m.b[5]))}return b}
 async select(key,{focus=true,label=''}={}){this.sel=key||null;if(key){const man=await getManifest();const m=man.find(m=>(m.id||'x:'+m.sys+':'+m.name)===key);if(m){await this.load([m.g]);if(this.sel!==key)return}}
  this.paint();if(!key){this.label.hidden=true;this.pin=null;return}
  const b=this.bounds(key);if(b.isEmpty())return;const c=b.getCenter(new T.Vector3());this.pin=new T.Vector3(c.x,b.max.y,c.z);this.label.textContent=label;this.label.hidden=!label;if(focus){const s=b.getSize(new T.Vector3()).length();const back=BACK.test(key)?-1:1;this.goto(c,Math.max(.07,s)*2.7+.2,back)}this.draw()}
 async setMode(mode){this.mode=mode;this.region=null;this.label.hidden=true;this.pin=null;if(mode==='surface')await this.load(['skin']);this.paint()}
 async selectRegion(r,{label=''}={}){await getManifest();if(this.mode!=='surface')await this.setMode('surface');if(!r){this.region=null;this.label.hidden=true;return this.paint()}const q=regions[r.id];this.region={p:q,r:r.r,both:!!q[3]};this.paint();const back=/occipitalR|scapular|lumbarR|sacral|gluteal|popliteal|sural|calcaneal|olecranal/.test(r.id)?-1:1;const c=new T.Vector3(q[0],q[1],q[2]);this.pin=c.clone();this.pin.y+=r.r*.6;this.label.textContent=label;this.label.hidden=!label;this.goto(c,Math.max(.55,r.r*9),back,r.id==='plantar')}
 goto(c,dist,back=1,under){const a=this.cam.aspect;if(a<.8)dist*=.8/a*.9;const dir=under?new T.Vector3(.2,-.8,.6):new T.Vector3(c.x>.05?.45:c.x<-.05?-.45:.28,.12,back);dir.normalize().multiplyScalar(dist);const to=c.clone().add(dir);if(this.still||matchMedia('(prefers-reduced-motion:reduce)').matches){this.cam.position.copy(to);this.ctl.target.copy(c);this.ctl.update();this.draw();return}
  this.fly={a:this.cam.position.clone(),b:to,c:this.ctl.target.clone(),d:c.clone(),t:performance.now(),ms:650};this.draw()}
 view(v,now){const c=new T.Vector3(0,.86,0),d=this.cam.aspect<.62?3.5*.62/this.cam.aspect:3.5;const p={front:[0,.05,1],back:[0,.05,-1],left:[1,.05,0],right:[-1,.05,0],top:[0,1,.01],head:[.3,.1,1]}[v];if(v==='head')c.y=1.6;const to=new T.Vector3(...p).normalize().multiplyScalar(v==='head'?.8:d).add(c);if(now){this.cam.position.copy(to);this.ctl.target.copy(c);this.ctl.update();this.draw()}else{this.fly={a:this.cam.position.clone(),b:to,c:this.ctl.target.clone(),d:c,t:performance.now(),ms:600};this.draw()}}
 tap(e){const r=this.r.domElement.getBoundingClientRect(),n=new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);const rc=new T.Raycaster();rc.setFromCamera(n,this.cam);
  const vis=this.items.filter(m=>m.visible&&(this.mode==='surface'||m.userData.sys!=='skin'));const h=rc.intersectObjects(vis,false);
  if(this.mode==='surface'){if(!h[0])return;const p=h[0].point;let best=9,bid=null;for(const id in regions){const q=regions[id];for(const s of q[3]?[1,-1]:[1]){const d=Math.hypot(p.x-q[0]*s,p.y-q[1],p.z-q[2]);if(d<best){best=d;bid=id}}}this.onRegion?.(bid);return}
  // a ghosted structure in front should not block the selected one
  let hit=h[0];this.onPick?.(hit?hit.object.userData:null)}
 hide(key){this.hidden.add(key);this.sel=null;this.label.hidden=true;this.paint()}
 showAll(){this.hidden.clear();this.paint()}
 dispose(){this.dead=true;this.ro.disconnect();cancelAnimationFrame(this.q);this.ctl.dispose();for(const m of this.items)m.geometry.dispose();for(const k in this.mats)this.mats[k].dispose();this.r.dispose();this.r.forceContextLoss?.();this.host.replaceChildren()}
}
const BACK=/^(occipital|scapula|thoracic|lumbar|sacrum|coccyx|falseribs|floatribs|trapezius|lats|rhomboids|levatorscapulae|infraspinatus|supraspinatus|teres|erector|quadlumb|triceps|wristext|glut|piriformis|bicepsfem|semi|gastroc|soleus|achilles|calcaneus|tibpost|occipitallobe|cerebellum|kidney|adrenal|spinalcord|poplitealart|ulna|cervical)/;
