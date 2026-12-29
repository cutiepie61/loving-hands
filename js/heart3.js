// The beating heart with its wiring. Every point of the muscle knows when the signal reaches it, so the picture and the ECG share one clock.
import * as T from 'three';
import {OrbitControls} from '../lib/OrbitControls.js';
import {renderer,light,tissue,clock,calm} from './look.js';
import {loadMeshes,pump} from './atlas.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
// Wiring, in metres of the same body: x to the patient's left, y up, z to the front.
export const P={sa:[-.021,1.343,.046],bach:[.012,1.338,.026],laE:[.043,1.322,.02],av:[.004,1.3,.04],his:[.012,1.294,.047],split:[.018,1.287,.052],rb1:[.02,1.276,.062],rb2:[.024,1.264,.074],rb3:[.002,1.277,.076],lb1:[.026,1.284,.047],la1:[.043,1.288,.063],la2:[.056,1.274,.072],la3:[.062,1.294,.05],lp1:[.036,1.272,.036],lp2:[.052,1.262,.05],lp3:[.05,1.283,.018],kent:[.061,1.309,.03],kentA:[.048,1.32,.026],rvot:[.018,1.312,.074],rvapex:[.03,1.262,.078],lvlat:[.07,1.285,.05]};
const W={ // wire: path, start and end in ms. Atrial wires count from the P wave, ventricular ones from the QRS.
 ino:{a:1,p:[P.sa,[-.024,1.325,.052],[-.014,1.307,.05],P.av],t:[0,46]},ino2:{a:1,p:[P.sa,[-.006,1.33,.036],[-.002,1.312,.034],P.av],t:[0,42]},bach:{a:1,p:[P.sa,P.bach,P.laE],t:[4,52]},
 his:{p:[P.av,P.his,P.split],t:[-44,-14]},
 rb:{p:[P.split,P.rb1,P.rb2,P.rb3],t:[-14,22]},rbx:{of:'rb',p:[P.rb2,[.036,1.262,.082]],t:[10,24],thin:1},rby:{of:'rb',p:[P.rb3,[-.006,1.292,.073]],t:[22,34],thin:1},
 lb:{p:[P.split,P.lb1],t:[-14,-6]},
 laf:{p:[P.lb1,P.la1,P.la2],t:[-6,16]},lafx:{of:'laf',p:[P.la1,[.056,1.298,.06],P.la3],t:[6,26],thin:1},lafy:{of:'laf',p:[P.la2,[.064,1.268,.066]],t:[16,24],thin:1},
 lpf:{p:[P.lb1,P.lp1,P.lp2],t:[-6,18]},lpfx:{of:'lpf',p:[P.lp1,P.lp3],t:[7,24],thin:1},lpfy:{of:'lpf',p:[P.lp2,[.066,1.272,.046]],t:[18,28],thin:1},
 kent:{p:[P.kentA,P.kent],t:[-40,-24],extra:1}};
export const CUT={sa:P.sa,bach:P.bach,av:P.av,his:P.his,rb:P.rb1,lb:[.022,1.2855,.0495],laf:P.la1,lpf:P.lp1};
const LIVE={normal:'rb laf lpf lb his',rbbb:'laf lpf lb his',lbbb:'rb his',lafb:'rb lpf lb his',lpfb:'rb laf lb his',bif:'lpf lb his',bip:'laf lb his',wpw:'rb laf lpf lb his kent',pvc:'',pvcl:'',vt:'',vesc:'',pace:''};
const FOCUS={pvc:P.rvot,pvcl:P.lvlat,vt:P.lp2,vesc:P.lp1,pace:P.rvapex};
const live=k=>(LIVE[k]??LIVE.normal).split(' ');
const WALL={ant:[[.05,1.28,.083],.036],inf:[[.035,1.254,.045],.032],lat:[[.077,1.285,.045],.03],post:[[.05,1.29,.008],.032]};
const PATCH=`
uniform float uNow,uApd,uCh,uTm;uniform vec3 uFront,uHold,uIC;uniform float uIR,uCut;varying float vA;`;
function live3(m,u){const old=m.onBeforeCompile;m.onBeforeCompile=s=>{old(s);Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('varying vec3 vP;','varying vec3 vP;attribute float aT;varying float vA;').replace('vP=position;','vP=position;vA=aT;');
  s.fragmentShader=s.fragmentShader.replace('varying vec3 vP;','varying vec3 vP;'+PATCH)
   .replace('#include <normal_fragment_maps>',`float dep=0.,fr=0.;float x_=uNow-vA;
if(uCh>0.){float n1=vn(vP*70.+vec3(uTm*3.1,uTm*2.3,-uTm*2.7)),n2=vn(vP*120.-vec3(uTm*4.,-uTm*3.,uTm*2.));float q=n1*.6+n2*.4;fr=smoothstep(.5,.56,q)*(1.-smoothstep(.56,.64,q));dep=smoothstep(.56,.7,q)*.8;}
else{fr=smoothstep(0.,7.,x_)*(1.-smoothstep(10.,34.,x_));dep=smoothstep(8.,30.,x_)*(1.-smoothstep(uApd-70.,uApd,x_));}
if(uIR>0.){float d=distance(vP,uIC);float k=1.-smoothstep(uIR*.55,uIR,d);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.13,.2),k*.86);fr*=1.-k;dep*=1.-k*.8;}
diffuseColor.rgb=mix(diffuseColor.rgb,uHold,dep*.62);
#include <normal_fragment_maps>`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uFront*fr*.95+uHold*dep*.08;')};
 m.customProgramCacheKey=()=>'heart1';return m}
let one=null;export function stopHeart(){one?.dispose();one=null}
export class Heart{
 constructor(host,{onTap,labels=true,cut=true}={}){stopHeart();one=this;Object.assign(this,{host,onTap,cutOpen:cut,names:labels});this.off=new Set();this.ex=new Set()}
 async load(){const r=this.r=renderer();this.sc=new T.Scene();light(this.sc,r);this.cam=new T.PerspectiveCamera(24,1,.01,10);this.g=new T.Group();this.sc.add(this.g);
  const L=await loadMeshes(['organ','vessel'],m=>/^(ra|la|ventricles|coronary|aorta|pulmart|pulmvein|svc|ivc)$/.test(m.id||''));if(this.dead)return;
  this.plane=new T.Plane(V(-.34,-.12,-1).normalize(),0);this.plane.setFromNormalAndCoplanarPoint(this.plane.normal,V(.03,1.29,.0585));
  this.mats=[];this.it=[];const C={ra:'#a9404f',la:'#c65661',ventricles:'#b8404a',coronary:'#e0503f',aorta:'#d2454a',pulmart:'#4f73b8',pulmvein:'#d2454a',svc:'#4f73b8',ivc:'#4f73b8'};
  for(const{m,ge}of L){const mus=/^(ra|la|ventricles)$/.test(m.id),mt=tissue(C[m.id],mus?'wet':'vessel');if(mus){const u=mt.userData.h={uNow:{value:-999},uApd:{value:300},uCh:{value:0},uTm:{value:0},uFront:{value:new T.Color('#ffd23e')},uHold:{value:new T.Color('#3f9fe0')},uIC:{value:V(0,0,0)},uIR:{value:0}};live3(mt,u);ge.setAttribute('aT',new T.BufferAttribute(new Float32Array(ge.attributes.position.count).fill(9999),1))}
   mt.clippingPlanes=[];this.mats.push(mt);const me=new T.Mesh(ge,mt);me.userData={id:m.id};ge.computeBoundingBox();if(/^(aorta|svc|ivc)$/.test(m.id))me.renderOrder=0;this.g.add(me);this.it.push(me);this[m.id]??=me}
  // vessels are trimmed to the part near the heart
  this.trim=[new T.Plane(V(0,1,0),-1.222),new T.Plane(V(0,-1,0),1.405)];
  const B=this.ventricles.geometry.boundingBox;this.top=V((B.min.x+B.max.x)/2,B.max.y,(B.min.z+B.max.z)/2);
  // wires
  this.w={};for(const k in W){const w=W[k],cv=new T.CatmullRomCurve3(w.p.map(p=>V(...p)),false,'centripetal'),ge=new T.TubeGeometry(cv,40,w.thin?.0007:k==='his'||k==='lb'?.0014:.0011,8,false),mt=new T.MeshStandardMaterial({color:'#f7c843',emissive:'#8a6206',emissiveIntensity:.6,roughness:.4,depthTest:false,transparent:true,opacity:1});const me=new T.Mesh(ge,mt);me.renderOrder=6;this.g.add(me);this.w[k]={...w,cv,me,mt,pts:cv.getSpacedPoints(18)};if(w.extra)me.visible=false}
  const ball=(p,r,c)=>{const m=new T.Mesh(new T.SphereGeometry(r,22,16),new T.MeshStandardMaterial({color:c,emissive:'#8a6206',emissiveIntensity:.6,roughness:.35,depthTest:false,transparent:true}));m.position.set(...p);m.renderOrder=7;this.g.add(m);return m};
  this.sa=ball(P.sa,.0034,'#ffd94f');this.av=ball(P.av,.0029,'#ffd94f');this.focus=ball(P.rvot,.0036,'#ff8f3a');this.focus.visible=false;
  this.sp=[];for(let i=0;i<10;i++){const s=new T.Mesh(new T.SphereGeometry(.0021,14,10),new T.MeshBasicMaterial({color:'#fffbe0',depthTest:false,transparent:true}));s.renderOrder=9;s.visible=false;this.g.add(s);this.sp.push(s)}
  this.lead=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-.012,1.4,.03],[-.014,1.35,.045],[-.008,1.31,.055],[.004,1.29,.062],P.rvapex].map(p=>V(...p))),50,.0011,8),new T.MeshStandardMaterial({color:'#5a5f78',roughness:.4,depthTest:false,transparent:true}));this.lead.renderOrder=6;this.lead.visible=false;this.g.add(this.lead);
  this.x={};for(const k in CUT){const g=new T.Group();for(const a of[.785,-.785]){const b=new T.Mesh(new T.BoxGeometry(.011,.0022,.0022),new T.MeshBasicMaterial({color:'#d81b3f',depthTest:false,transparent:true}));b.rotation.z=a;b.renderOrder=10;g.add(b)}g.position.set(...CUT[k]);g.visible=false;this.g.add(g);this.x[k]=g}
  this.arrow=new T.Group();const am=new T.MeshStandardMaterial({color:'#7a3fd0',emissive:'#3a1470',roughness:.4,depthTest:false,transparent:true});this.shaft=new T.Mesh(new T.CylinderGeometry(.0014,.0014,1,12).translate(0,.5,0),am);this.tip=new T.Mesh(new T.ConeGeometry(.0042,.01,18),am);for(const m of[this.shaft,this.tip]){m.renderOrder=8;this.arrow.add(m)}this.arrow.position.set(.028,1.287,.052);this.arrow.visible=false;this.g.add(this.arrow);
  this.host.append(r.domElement);r.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:pan-y';
  const c=this.ctl=new OrbitControls(this.cam,r.domElement);Object.assign(c,{enableDamping:true,dampingFactor:.12,enableZoom:false,enablePan:false});r.domElement.style.touchAction='pan-y';
  this.ac=new AbortController();let d=null;r.domElement.addEventListener('pointerdown',e=>{d=[e.clientX,e.clientY]},{signal:this.ac.signal});r.domElement.addEventListener('pointerup',e=>{if(d&&Math.hypot(e.clientX-d[0],e.clientY-d[1])<8)this.tap(e);d=null},{signal:this.ac.signal});
  this.ro=new ResizeObserver(()=>this.size());this.ro.observe(this.host);this.open(this.cutOpen);this.size();this.home();this.cache={}}
 home(){const w=this.host.clientWidth||300,h=this.host.clientHeight||300,k=Math.max(1,(this.names?1.5:1.12)*h/w);this.ctl.target.set(.021,1.31,.045);this.cam.position.set(.021+.10*k,1.31+.035*k,.045+.36*k*1.0);this.ctl.update()}
 size(){if(this.dead||!this.r)return;const w=this.host.clientWidth||300,h=this.host.clientHeight||300;this.r.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<760?1.5:2));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
 open(on){this.cutOpen=on;for(const me of this.it){const id=me.userData.id;me.material.clippingPlanes=/^(aorta|svc|ivc|pulmvein|pulmart)$/.test(id)?[...this.trim,...(on&&id==='pulmart'?[this.plane]:[])]:on?[this.plane]:[];if(id==='coronary')me.visible=!on;if(id==='pulmart')me.visible=!on;me.material.needsUpdate=true}for(const k in this.w)this.w[k].mt.opacity=1}
 tap(e){if(!this.onTap)return;const b=this.r.domElement.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;let best=null,bd=30;for(const k in CUT){const q=V(...CUT[k]).project(this.cam),d=Math.hypot((q.x+1)/2*b.width-px,(1-q.y)/2*b.height-py);if(d<bd){bd=d;best=k}}if(best)this.onTap(best)}
 at(k){const q=V(...CUT[k]||P[k]).project(this.cam);return[(q.x+1)/2*this.host.clientWidth,(1-q.y)/2*this.host.clientHeight]}
 setCuts(off,ex){this.off=new Set(off);this.ex=new Set(ex);for(const k in this.x)this.x[k].visible=this.off.has(k);this.w.kent.me.visible=this.ex.has('kent')}
 wall(k){const u=this.ventricles.material.userData.h;if(!k){u.uIR.value=0;return}u.uIC.value.set(...WALL[k][0]);u.uIR.value=WALL[k][1]}
 // activation times: start from every live wire end, then spread through muscle
 act(kind,atr){const key=kind+atr;let a=this.cache[key];if(a)return a;const src=[];let v=.62;
  if(atr){if(kind==='low')src.push([V(...P.av),8]);else if(kind==='ect'||kind==='ect2')src.push([V(...(kind==='ect'?P.laE:[.002,1.33,.03])),0]);else{src.push([V(...P.sa),0]);for(const w of['ino','ino2','bach']){if(w==='bach'&&kind==='wide')continue;const o=this.w[w];o.pts.forEach((p,i)=>src.push([p,o.t[0]+(o.t[1]-o.t[0])*i/18]))}}v=.85}
  else{if(FOCUS[kind])src.push([V(...FOCUS[kind]),0]);const on=live(kind);for(const k in this.w){const o=this.w[k];if(o.a||k==='his'||k==='lb'||!on.includes(o.of||k))continue;o.pts.forEach((p,i)=>src.push([p,Math.max(0,o.t[0]+(o.t[1]-o.t[0])*i/18)]))}if(kind==='hyper')v=.4}
  const f=g=>{const p=g.attributes.position,o=new Float32Array(p.count),q=V(0,0,0);for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);let m=1e9;for(const[s,t]of src)m=Math.min(m,t+q.distanceTo(s)*1000/v);o[i]=m}return o};
  return this.cache[key]=atr?{ra:f(this.ra.geometry),la:f(this.la.geometry)}:{ventricles:f(this.ventricles.geometry)}}
 put(id,a){const me=this[id];if(me.userData.a===a)return;me.userData.a=a;const at=me.geometry.attributes.aT;at.array.set(a);at.needsUpdate=true}
 // draw the moment t (seconds) of a rhythm source
 frame(t,src,{vec}={}){if(this.dead||!this.it)return;const c=src.cfg,a=src.beatA(t),v=src.beatV(t+.045)?.t>t?src.beatV(t+.045):src.beatV(t),ta=a?(t-a.t)*1000:9999,tv=v?(t-v.t)*1000:9999,vf=c.chaos==='vf',tor=c.chaos==='torsades',sine=c.chaos==='sine',af=!!c.fib,fl=!!c.flut;
  const set=(id,now,apd,ch)=>{const u=this[id].material.userData.h;u.uNow.value=now;u.uApd.value=apd;u.uCh.value=ch;u.uTm.value=t};
  const ak=a?.k==='rae'?'sinus':a?.k||'sinus',vk=v?.k||'normal';
  if(fl){const ph=(t*1000)%200;if(!this.cache.fl){const f=(g)=>{const p=g.attributes.position,o=new Float32Array(p.count);for(let i=0;i<p.count;i++){const an=Math.atan2(p.getY(i)-1.31,p.getX(i)+.012);o[i]=(an+Math.PI)/6.283*200-30}return o};this.cache.fl={ra:f(this.ra.geometry),la:f(this.la.geometry)}}this.put('ra',this.cache.fl.ra);this.put('la',this.cache.fl.la);set('ra',ph,110,0);set('la',ph,110,0)}
  else{const m=this.act(ak,1);this.put('ra',m.ra);this.put('la',m.la);set('ra',ta,230,af?1:0);set('la',ta,230,af?1:0)}
  if(tor){this.put('ventricles',this.act('vt',0).ventricles);set('ventricles',(t*1000)%263,170,0)}else if(sine){this.put('ventricles',this.act('hyper',0).ventricles);set('ventricles',(t*1000)%667,330,0)}else{this.put('ventricles',this.act(vk,0).ventricles);set('ventricles',c.flat?9999:tv,(v?src.qt(v,src.B.indexOf(v)):380)-60,vf?1:0)}
  // squeeze follows the signal
  const bump=(x,s,w)=>x<s||x>s+w?0:Math.sin((x-s)/w*Math.PI),pea=c.pea,A=af||fl?0:bump(ta,40,170),S=vf||sine?0:tor?.25*bump((t*1000)%263,0,263):bump(tv,50,Math.min(330,300))*(vk==='normal'?1:.8);const j=vf?.012*Math.sin(t*41):0;
  pump(this.ventricles,1-.075*S+j,1-.06*S-j,1-.075*S+j,this.top);pump(this.coronary,1-.075*S+j,1-.06*S-j,1-.075*S+j,this.top);for(const id of['ra','la']){const k=1-.07*A+(af?.008*Math.sin(t*37+(id==='la'?2:0)):0),q=this[id].geometry.boundingBox;pump(this[id],k,k,k,{x:(q.min.x+q.max.x)/2,y:(q.min.y+q.max.y)/2,z:(q.min.z+q.max.z)/2})}
  // sparks in the wires, and wires lit while the signal is in them
  let n=0;const lit=(o,on)=>{o.emissive.set(on?'#ffe26a':'#8a6206');o.emissiveIntensity=on?1.5:.6},onV=live(vk),dead=k=>this.off.has(k)||(k!=='sa'&&this.off.has('his')&&!/ino|bach/.test(k));
  for(const k in this.w){const o=this.w[k],root=o.of||k,x=o.a?ta:tv;let run=o.a?!!a&&!af&&!fl&&ak!=='low'&&!(k==='bach'&&(ak==='wide'||this.off.has('bach'))):!!v&&!c.chaos&&!c.flat&&onV.includes(root);if(k==='his'&&v&&!onV.includes('his'))run=false;const u=(x-o.t[0])/(o.t[1]-o.t[0]);const on=run&&u>=0&&u<=1;lit(o.mt,on);const gone=this.off.has(root)||(/^(rb|lb|laf|lpf)$/.test(root)&&!onV.includes(root)&&v&&LIVE[vk]!==''&&!c.chaos)||(k==='bach'&&ak==='wide');o.mt.color.set(gone?'#8c8088':'#f7c843');if(gone)o.mt.emissiveIntensity=.05;
   if(on&&n<10){const s=this.sp[n++];s.position.copy(o.cv.getPointAt(Math.min(1,Math.max(0,u))));s.visible=true;s.scale.setScalar(o.thin?.7:1.15)}}
  while(n<10)this.sp[n++].visible=false;
  const sav=!!a&&/sinus|wide|rae/.test(a.k)&&ta<90,pr=a&&v&&v.t>a.t?(v.t-a.t)*1000:ta<320&&!c.fib?320:0,avon=a&&ta>40&&ta<Math.max(60,pr-40);lit(this.sa.material,sav);this.sa.scale.setScalar(sav?1.35:1);this.sa.material.color.set(this.off.has('sa')||(!c.sa&&!c.fib)||c.fib||c.flut?'#8c8088':'#ffd94f');lit(this.av.material,avon);this.av.scale.setScalar(avon?1.3:1);this.av.material.color.set(this.off.has('av')?'#8c8088':'#ffd94f');
  const f=FOCUS[vk]||(!live(vk).includes('x')&&ak.startsWith('ect')&&ta<200?(ak==='ect'?P.laE:[.002,1.33,.03]):null);this.focus.visible=!!f&&(FOCUS[vk]?tv<260:true);if(f)this.focus.position.set(...f);this.lead.visible=vk==='pace'||!!c.spk;
  this.arrow.visible=!!vec;if(vec){const d=V(vec[0],-vec[1],-vec[2]),l=d.length()*.03;if(l<.0016)this.arrow.visible=false;else{this.arrow.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());this.shaft.scale.set(1,l,1);this.tip.position.y=l+.003;const s=Math.min(1,l/.012+.3);this.tip.scale.setScalar(s)}}
  clock.value=t;this.ctl.update();this.r.render(this.sc,this.cam)}
 dispose(){this.dead=true;this.ro?.disconnect();this.ac?.abort();this.ctl?.dispose();this.g?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});this.r?.domElement.remove();if(one===this)one=null}
}
