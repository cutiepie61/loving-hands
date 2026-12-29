// A small stage for real body parts: give it a list, colour any of them, move them with a clock.
import * as T from 'three';
import {OrbitControls} from '../lib/OrbitControls.js';
import {renderer,light,tissue,kindOf,clock,calm} from './look.js';
import {loadMeshes,getManifest,baseColor} from './atlas.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);let one=null;export function stopBody(){one?.dispose();one=null}
export class Body3{
 // spec: {ids, ghost, dir:[x,y,z], box:[ids that set the frame], pad}
 constructor(host,spec){stopBody();one=this;Object.assign(this,{host,spec});this.items=[];this.col={}}
 async load(){const s=this.spec,man=await getManifest(),G=s.ghost||[],want=m=>s.ids.includes(m.id)||G.includes(m.id)||G.includes(m.sys);const r=this.r=renderer();this.sc=new T.Scene();light(this.sc,r);this.cam=new T.PerspectiveCamera(24,1,.01,30);this.g=new T.Group();this.sc.add(this.g);
  const L=await loadMeshes([...new Set(man.filter(want).map(m=>m.g))],want);if(this.dead)return;const fr=new T.Box3();
  for(const{m,ge}of L){const gh=!s.ids.includes(m.id),soft=(s.soft||[]).includes(m.id),c=baseColor(m),mt=tissue(c,kindOf(m.sys));if(gh||soft)Object.assign(mt,{transparent:true,opacity:gh?.14:.4,depthWrite:false,clearcoat:0});const me=new T.Mesh(ge,mt);me.renderOrder=gh?4:soft?3:0;ge.computeBoundingBox();const b=ge.boundingBox;me.userData={id:m.id,side:m.side,c,gh,op:mt.opacity,o:b.getCenter(V(0,0,0)),b};this.g.add(me);this.items.push(me);if((s.box||s.ids).includes(m.id))fr.union(b)}
  this.fr=fr;this.host.append(r.domElement);r.domElement.style.cssText='width:100%;height:100%;display:block';const c=this.ctl=new OrbitControls(this.cam,r.domElement);Object.assign(c,{enableDamping:true,dampingFactor:.12,enableZoom:false,enablePan:false});r.domElement.style.touchAction='pan-y';c.addEventListener('change',()=>this.draw());
  this.ring=new T.Mesh(new T.TorusGeometry(1,.09,10,40),new T.MeshBasicMaterial({color:'#e0244f',depthTest:false,transparent:true}));this.ring.renderOrder=12;this.ring.visible=false;this.g.add(this.ring);
  this.ro=new ResizeObserver(()=>{this.size()});this.ro.observe(this.host);this.vis=()=>this.draw();document.addEventListener('visibilitychange',this.vis);this.size();this.home();this.ok=true;this.apply();this.draw()}
 focus(p,r){if(!this.ok)return;this.fc=[p,r];const c=new T.Vector3(p[0],p[1],p[2]),d=V(...(this.spec.dir||[0,.05,1])).normalize(),D=r/Math.tan(12*Math.PI/180)/Math.min(1,this.cam.aspect)+r;this.ctl.target.copy(c);this.cam.position.copy(c).addScaledVector(d,D);this.ctl.update();this.draw()}
 home(){this.fc=null;const f=this.fr,c=f.getCenter(V(0,0,0)),s=f.getSize(V(0,0,0)),a=this.cam.aspect,d=V(...(this.spec.dir||[0,.05,1])).normalize(),t=Math.tan(12*Math.PI/180),w=Math.abs(d.z)*s.x+Math.abs(d.x)*s.z,D=Math.max(s.y/2/t,w/2/t/a)*(this.spec.pad||1.1)+Math.max(s.z,s.x)*.3;this.ctl.target.copy(c);this.cam.position.copy(c).addScaledVector(d,D);this.ctl.update()}
 size(){if(!this.r||this.dead)return;const w=this.host.clientWidth||300,h=this.host.clientHeight||300;this.r.setPixelRatio(Math.min(innerWidth<760?1.5:2,devicePixelRatio||1));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();if(this.ok){this.fc?this.focus(...this.fc):this.home()}this.draw()}
 // paint: {'kidney.L':'#333', ureter:'#…'}; the rest go back to their own colour
 paint(c,mark){this.col=c||{};this.mk=mark;this.apply();this.draw()}
 apply(){if(!this.ok)return;for(const me of this.items){const u=me.userData,c=this.col[u.id+'.'+u.side]??this.col[u.id];me.material.color.set(c||u.c);me.material.emissive?.set(c?c:'#000');me.material.emissiveIntensity=c?.18:0;if(u.gh||(this.spec.soft||[]).includes(u.id))me.material.opacity=c?.75:u.op}
  if(this.mk){this.ring.visible=true;this.ring.position.set(...this.mk);this.ring.scale.setScalar(this.mk[3]||.014)}else this.ring.visible=false}
 draw(){if(this.q||this.dead||document.hidden)return;this.q=requestAnimationFrame(n=>{this.q=0;if(this.dead||!this.ok)return;const dt=Math.min(.06,(n-(this.pt||n))/1000);this.pt=n;this.t=(this.t||0)+dt;clock.value=this.t;let more=false;if(this.tick&&!calm()){this.tick(this.t,this.items,dt);more=true}if(this.ring.visible){this.ring.quaternion.copy(this.cam.quaternion);if(!calm()){this.ring.scale.setScalar((this.mk[3]||.014)*(1+.14*Math.sin(this.t*5)));more=true}}if(this.ctl.update())more=true;this.r.render(this.sc,this.cam);if(more)this.draw();else this.pt=0})}
 dispose(){this.dead=true;cancelAnimationFrame(this.q);this.ro?.disconnect();document.removeEventListener('visibilitychange',this.vis);this.ctl?.dispose();this.g?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});this.r?.domElement.remove();if(one===this)one=null}
}
