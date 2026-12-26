// Rosewood Home: a small open-roof nursing home drawn with three.js.
import * as T from 'three';
import {OrbitControls} from '../lib/OrbitControls.js';
import {RESIDENTS} from './data-home.js';import {esc} from './core.js';
const G={},M={};
const mat=c=>M[c]??=new T.MeshStandardMaterial({color:c,roughness:.8});
const sph=(r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=new T.Mesh(G.s??=new T.SphereGeometry(1,24,18),mat(c));m.position.set(x,y,z);m.scale.set(r*sx,r*sy,r*sz);m.castShadow=true;return m};
function box(w,h,d,c,x,y,z,r=.05){const k=[w,h,d,r].join();if(!G[k]){const s=new T.Shape(),R=Math.min(r,w/2-.001,d/2-.001),a=w/2,b=d/2;s.moveTo(-a+R,-b);s.lineTo(a-R,-b);s.quadraticCurveTo(a,-b,a,-b+R);s.lineTo(a,b-R);s.quadraticCurveTo(a,b,a-R,b);s.lineTo(-a+R,b);s.quadraticCurveTo(-a,b,-a,b-R);s.lineTo(-a,-b+R);s.quadraticCurveTo(-a,-b,-a+R,-b);const e=Math.min(.02,h/4);const g=new T.ExtrudeGeometry(s,{depth:h-2*e,bevelEnabled:true,bevelSize:e,bevelThickness:e,bevelSegments:2,curveSegments:4});g.rotateX(-Math.PI/2);g.translate(0,e,0);G[k]=g}const m=new T.Mesh(G[k],mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
const cyl=(r1,r2,h,c,x,y,z)=>{const m=new T.Mesh(G['c'+[r1,r2,h]]??=new T.CylinderGeometry(r1,r2,h,20),mat(c));m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;return m};
export function critter(a,c,o={}){const g=new T.Group();const sh=a==='sheep'||a==='lamb',dk='#4a3a45',skin=sh?'#ffe3d8':c,add=(...x)=>g.add(...x);
 const b=new T.Mesh(G.body??=new T.CapsuleGeometry(.27,.28,6,18),mat(o.cloth||'#f7b7c6'));b.position.y=.46;b.castShadow=true;add(b);
 add(sph(.1,skin,-.29,.52,.06,.9,1.300,.9),sph(.1,skin,.29,.52,.06,.9,1.300,.9),sph(.1,o.shoe||'#fff',-.13,.08,.06,1,.75,1.300),sph(.1,o.shoe||'#fff',.13,.08,.06,1,.75,1.300));
 const h=new T.Group();h.position.y=1.03;add(h);h.add(sph(.42,skin,0,0,0,1.060,.94,.94));const E=a==='panda'?'#fff':'#41222e';
 if(a==='panda')h.add(sph(.12,dk,-.16,.02,.345,1,1.25,.4),sph(.12,dk,.16,.02,.345,1,1.25,.4));
 h.add(sph(.043,E,-.16,.03,.395,1,1.15,.5),sph(.043,E,.16,.03,.395,1,1.15,.5),sph(.035,'#41222e',0,-.06,.405,1.2,.8,.6),sph(.06,'#f79db3',-.27,-.09,.32,1,.6,.5),sph(.06,'#f79db3',.27,-.09,.32,1,.6,.5));
 if(/bear|dog|fox/.test(a))h.add(sph(.15,'#fff3e6',0,-.11,.31,1.1,.75,.7));
 if(a==='rabbit')for(const s of[-1,1]){const e=sph(.1,c,s*.15,.6,-.02,1,2.900,.6),i=sph(.055,'#f79db3',s*.155,.6,.035,1,3.400,.5);e.rotation.z=i.rotation.z=-s*.14;h.add(e,i)}
 if(/bear|panda|otter/.test(a))for(const s of[-1,1])h.add(sph(.14,a==='panda'?dk:c,s*.31,.32,-.02,1,1,.6));
 if(a==='mouse')for(const s of[-1,1])h.add(sph(.23,c,s*.4,.3,-.05,1,1,.35),sph(.15,'#f7a8bb',s*.4,.3,.02,1,1,.2));
 if(/cat|fox/.test(a))for(const s of[-1,1]){const e=new T.Mesh(G.cone??=new T.ConeGeometry(.15,.3,18),mat(c));e.position.set(s*.25,.4,0);e.rotation.z=-s*.25;e.scale.z=.6;e.castShadow=true;h.add(e)}
 if(a==='dog')for(const s of[-1,1]){const e=sph(.13,'#9b7a5a',s*.41,.02,0,.7,1.900,.9);e.rotation.z=s*.2;h.add(e)}
 if(sh){for(const[x,y,z,r]of[[0,.36,0,.24],[-.22,.29,.06,.2],[.22,.29,.06,.2],[-.36,.12,-.08,.2],[.36,.12,-.08,.2],[0,.16,-.27,.3],[-.1,.3,.22,.15],[.12,.3,.22,.15]])h.add(sph(r,c,x,y,z));for(const s of[-1,1]){const e=sph(.1,skin,s*.47,-.02,.04,1.5,.6,.7);e.rotation.z=-s*.35;h.add(e)}}
 if(o.cap){const k=cyl(.24,.2,.17,'#fff',0,.45,.02);h.add(k,box(.05,.11,.02,'#e2406c',0,.49,.25,.01),box(.11,.05,.02,'#e2406c',0,.52,.25,.01))}
 return g}
export class Ward{
 constructor(host,{onRoom}){this.host=host;this.scene=new T.Scene();this.cam=new T.PerspectiveCamera(32,1,.1,90);const r=this.r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;host.append(r.domElement);r.domElement.style.touchAction='none';r.domElement.setAttribute('aria-hidden','true');
  const dark=getComputedStyle(document.documentElement).colorScheme==='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches);
  this.scene.add(new T.HemisphereLight(0xfff6f8,0xe7b3bf,dark?1.25:1.9));const d=new T.DirectionalLight(0xfff1df,dark?1.3:2);d.position.set(-7,14,9);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:36});d.shadow.bias=-.0006;d.shadow.normalBias=.03;this.scene.add(d);
  this.ctl=new OrbitControls(this.cam,r.domElement);Object.assign(this.ctl,{enableDamping:true,dampingFactor:.12,minDistance:5,maxDistance:34,maxPolarAngle:1.25,minAzimuthAngle:-.8,maxAzimuthAngle:.8});this.ctl.addEventListener('change',()=>this.draw());
  this.build();this.tags={};for(const x of RESIDENTS){const b=document.createElement('button');b.className='tag';b.innerHTML=`<i></i>${x.room}<span>${esc(x.name.split(' ')[0])}</span>`;b.setAttribute('aria-label',`Room ${x.room}, ${x.name}`);b.onclick=()=>onRoom(x.id);host.append(b);this.tags[x.id]={el:b,p:new T.Vector3(this.pos[x.id].x-.5,.7,this.pos[x.id].cz+.75)}}
  let dn=null;r.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);r.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>7)return;const q=r.domElement.getBoundingClientRect(),rc=new T.Raycaster();rc.setFromCamera(new T.Vector2((e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2),this.cam);const h=rc.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.3),new T.Vector3());if(!h)return;for(const x of RESIDENTS){const p=this.pos[x.id];if(Math.abs(h.x-p.x)<1.9&&Math.abs(h.z-p.cz)<1.6)return onRoom(x.id)}});
  this.ro=new ResizeObserver(()=>this.size());this.ro.observe(host);this.size();this.home(true)}
 build(){const s=this.scene,W='#fff4f2',P='#f2a3b5';this.pos={};
  s.add(box(19,.5,13.200,'#b5d9ab',0,-.62,0,1.600),box(16.200,.16,9.900,'#f6d5cf',0,-.14,.2,.3));
  const FL=['#ffdfe4','#dff0ea','#fff0cf','#e6e4f6','#e3f0f7','#ffe4d2','#f3e2f0','#e4f1d9'];
  s.add(box(15.700,.04,2.750,'#fff8ee',0,.02,.2,.02));for(let i=0;i<13;i++)s.add(box(.55,.012,.55,'#fbdcd9',-7.2+i*1.2,.055,.2,.02));
  RESIDENTS.forEach((r,i)=>{const back=i<4,k=i%4,x=-5.850+k*3.9,cz=back?-2.850:3.25;s.add(box(3.8,.05,3.2,FL[i],x,.02,cz,.02));const p=this.pos[r.id]={x,z:cz-.35,cz,sx:x+1.05,sz:cz+.45};
   // walls
   if(back){s.add(box(3.9,2.3,.14,W,x,0,-4.520,.02),box(3.9,.28,.17,P,x,0,-4.500,.02));const w=box(1.15,.95,.05,'#bfe6ee',x-.75,1,-4.430,.02);s.add(box(1.3,1.1,.06,'#fff',x-.75,.93,-4.440,.02),w,box(.05,.95,.07,'#fff',x-.75,1,-4.42,.01));for(const q of[-1,1])s.add(box(.24,1.25,.08,'#ffc2d0',x-.75+q*.68,.86,-4.4,.03));
    s.add(box(1.35,.75,.1,W,x-1.27,0,-1.22,.02),box(1.2,.75,.1,W,x+1.33,0,-1.22,.02))}
   else{s.add(box(1.35,.45,.1,W,x-1.27,0,1.62,.02),box(1.2,.45,.1,W,x+1.33,0,1.62,.02),box(3.9,.3,.14,P,x,0,4.920,.02))}
   for(const q of[-1,1])if(q>0||!k)s.add(box(.1,back?1.35:.6,3.35,W,x+q*1.95,0,cz,.02));
   // bed
   const bx=x-.5;s.add(box(1.15,.28,2.2,'#e9c3a4',bx,.12,cz-.25,.08),box(1.05,.2,2.1,'#fff',bx,.38,cz-.25,.12),box(1.2,.85,.12,'#d99f86',bx,.1,cz-1.36,.05),box(.7,.16,.4,'#fff',bx,.56,cz-1.02,.14),box(1.12,.2,1.2,['#f38ba4','#6fbdb6','#f2c14e','#9a93d6'][i%4],bx,.44,cz+.22,.14));
   const c=critter(r.animal,r.color,{cloth:['#fff','#ffe59b','#d5f1ec','#fbd3de'][i%4]});c.position.set(bx,.3,cz-.6);c.scale.setScalar(.92);s.add(c);(this.crit??={})[r.id]=c;c.userData.home=c.position.clone();
   // nightstand, lamp, plant or helper
   s.add(box(.5,.5,.45,'#e9c3a4',x+.45,.05,cz-1.25,.05),cyl(.04,.05,.22,'#fff',x+.45,.55,cz-1.25),cyl(.11,.18,.2,'#ffd76e',x+.45,.75,cz-1.25));
   if(r.id==='linh'){s.add(cyl(.13,.13,.7,'#7ccf9b',x+1.5,.05,cz-1.2),sph(.08,'#c9ced6',x+1.5,.82,cz-1.2))}
   else if(/rose|james|evelyn/.test(r.id)){for(const a of[-.22,.22])for(const b of[-.18,.18])s.add(cyl(.022,.022,.75,'#aab4c0',x+1.45+a,.05,cz-.9+b));s.add(box(.5,.05,.05,'#e2406c',x+1.45,.78,cz-1.08,.02))}
   else if(/maria|george/.test(r.id)){const w=x+1.42,z=cz-.95;s.add(box(.55,.1,.5,'#5f7fae',w,.42,z,.05),box(.55,.5,.08,'#5f7fae',w,.5,z-.24,.04));for(const q of[-1,1]){const o=new T.Mesh(G.tor??=new T.TorusGeometry(.27,.035,8,28),mat('#66707d'));o.rotation.y=Math.PI/2;o.position.set(w+q*.33,.32,z);o.castShadow=true;s.add(o)}}
   else s.add(cyl(.17,.13,.28,'#f2a3b5',x+1.5,.05,cz-1.15),sph(.27,'#7fbf8e',x+1.5,.55,cz-1.15),sph(.08,'#ff7f9d',x+1.6,.72,cz-1))});
  // nurse station and medicine cart
  s.add(box(2.5,.72,.55,'#fff',0,.05,-.15,.2),box(2.6,.09,.68,'#e2406c',0,.77,-.15,.2),box(.5,.36,.05,'#46333f',-.45,.9,-.15,.03),box(.42,.27,.02,'#a9e2df',-.45,.94,-.115,.01),box(.36,.03,.26,'#ffe59b',.45,.87,-.1,.02),cyl(.07,.06,.14,'#6fbdb6',.95,.87,-.15));
  const cart=this.cart=new T.Group();cart.add(box(.62,.62,.42,'#7ccac3',0,.14,0,.06),box(.66,.05,.46,'#fff',0,.77,0,.06));for(let j=0;j<3;j++)cart.add(box(.5,.14,.02,'#fff',0,.2+j*.18,.215,.01));for(const a of[-.23,.23])cart.add(sph(.06,'#46333f',a,.08,.14),sph(.06,'#46333f',a,.08,-.14));cart.add(cyl(.06,.06,.14,'#ff9db4',-.15,.82,0),cyl(.05,.05,.11,'#ffd76e',.03,.82,.05),cyl(.05,.05,.12,'#fff',.18,.82,-.04));cart.position.set(2.1,0,.6);s.add(cart);
  const mia=this.mia=critter('bear','#b98a6a',{cloth:'#5cb8b2'});mia.position.set(-1.9,.05,.55);mia.rotation.y=.4;s.add(mia);
  const me=this.me=critter('lamb','#ffffff',{cloth:'#e2406c',cap:1});me.position.set(1.1,.05,.75);s.add(me);
  for(const[x,z,k]of[[-8.7,-5,1],[8.7,-5,1.1],[-8.750,5.2,.8],[8.750,5,.9]]){const g=new T.Group();g.add(cyl(.12,.17,1.2,'#8d5f52',0,-.15,0),sph(.75,'#f79ab6',0,1.5,0),sph(.55,'#ffb9cc',-.5,1.2,.2),sph(.55,'#f58fae',.5,1.25,.1),sph(.5,'#ffc9d7',.1,1.95,.1));g.position.set(x,0,z);g.scale.setScalar(k);s.add(g)}}
 size(){const w=this.host.clientWidth||300,h=this.host.clientHeight||300;this.r.setSize(w,h,false);this.r.domElement.style.cssText+=';width:100%;height:100%';this.cam.aspect=w/h;this.cam.updateProjectionMatrix();if(!this.at)this.home(true);this.draw()}
 fly(p,c,now){if(now||matchMedia('(prefers-reduced-motion:reduce)').matches){this.cam.position.copy(p);this.ctl.target.copy(c);this.ctl.update();return this.draw()}this.f={a:this.cam.position.clone(),b:p,c:this.ctl.target.clone(),d:c,t:performance.now()};this.draw()}
 home(now){this.at=null;const a=this.cam.aspect,d=Math.max(21,33/a);const c=new T.Vector3(0,0,.2);this.fly(new T.Vector3(0,.86,.62).normalize().multiplyScalar(Math.min(34,d)).add(c),c,now)}
 go(id){this.at=id;const p=this.pos[id],m=this.me.position,y=.05;this.path=[new T.Vector3(m.x,y,.85),new T.Vector3(p.x+.05,y,.85),new T.Vector3(p.x+.7,y,p.sz),new T.Vector3(p.x+.55,y,p.sz-.1)];if(this.last===id)this.path=[];this.last=id;this.t0=performance.now();
  const c=new T.Vector3(p.x,.5,p.cz-.1),d=Math.max(7.5,7.8/Math.min(1.15,this.cam.aspect));this.fly(new T.Vector3(.12,.72,.75).normalize().multiplyScalar(d).add(c),c);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){if(this.path.length)m.copy(this.path.at(-1));this.path=[]}}
 // a fall: the resident lies on the floor beside the bed until help comes
 fallen(id,on){const c=this.crit[id],h=c.userData.home;if(on){c.position.set(h.x+1.35,.36,h.z+.9);c.rotation.set(-1.45,0,.5)}else{c.position.copy(h);c.rotation.set(0,0,0)}this.draw()}
 station(){this.last=null;this.path=[new T.Vector3(this.me.position.x,.05,.85),new T.Vector3(1.1,.05,.75)];this.t0=performance.now();this.home()}
 tag(id,c,cur){const e=this.tags[id].el;e.className='tag '+c;cur?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current')}
 draw(){if(this.q||this.dead)return;this.q=requestAnimationFrame(t=>{this.q=0;this.frame(t)})}
 frame(t){const dt=Math.min(.05,(t-(this.pt||t))/1000);this.pt=t;let more=false;if(this.f){const u=Math.min(1,Math.max(0,(t-this.f.t)/1000)),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;this.cam.position.lerpVectors(this.f.a,this.f.b,e);this.ctl.target.lerpVectors(this.f.c,this.f.d,e);if(u>=1)this.f=null;more=true}
  if(this.path?.length){const m=this.me,g=this.path[0],v=g.clone().sub(m.position),l=v.length(),st=dt*5.5;if(l<=st||l<.02){m.position.copy(g);this.path.shift()}else{m.position.addScaledVector(v,st/l);m.rotation.y=Math.atan2(v.x,v.z)}m.position.y=.05+Math.abs(Math.sin(t/85))*.08;if(!this.path.length){m.position.y=.05;m.rotation.y=this.last?-1.1:0}more=true}
  if(this.ctl.update())more=true;this.r.render(this.scene,this.cam);const w=this.host.clientWidth,h=this.host.clientHeight,v=new T.Vector3();for(const k in this.tags){const g=this.tags[k];v.copy(g.p).project(this.cam);const x=(v.x+1)/2*w,y=(1-v.y)/2*h;g.el.style.visibility=x<-20||x>w+20||y<0||y>h+30?'hidden':'';g.el.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}
  if(more)this.draw();else this.pt=0}
 dispose(){this.dead=true;cancelAnimationFrame(this.q);this.ro.disconnect();this.ctl.dispose();for(const k in G){G[k].dispose();delete G[k]}for(const k in M){M[k].dispose();delete M[k]}this.r.dispose();this.r.forceContextLoss?.();this.host.replaceChildren()}
}
