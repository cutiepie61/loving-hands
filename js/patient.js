// One large patient in bed, the same animals as on the ward, with signs you can see: breathing speed, sweat, chills, a drooping face.
import * as T from 'three';
import {critter,box,cyl,sph,mat,blink,stride} from './ward.js';
import {renderer,light} from './look.js';
import {OrbitControls} from '../lib/OrbitControls.js';
import {S,bi} from './core.js';
let live=null;export function stopPatient(){live?.dispose();live=null}
// signs: rr breaths a minute, plus words: sweat shake chill flush pale blue droop arm tired spots ankles pillows bend grip dark thirst tubes window sweater wheeze halo vomit gown
export function showPatient(host,o){stopPatient();try{live=new Patient(host,o)}catch(e){host.innerHTML='';console.error(e)}return live}
class Patient{
  constructor(host,o){this.host=host;this.o={rr:16,signs:[],...o};const r=this.r=renderer(),s=this.scene=new T.Scene();light(s,r);s.environmentIntensity=.55;this.cam=new T.PerspectiveCamera(30,1,.1,40);
    host.append(r.domElement);r.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:pan-y';this.own=[];
    const add=(...x)=>s.add(...x),d=new T.DirectionalLight(0xfff1df,1.1);d.position.set(-3,5,4);s.add(d);
    // room
    add(box(6.4,.1,4.6,'#f6e3d6',0,-.1,0,.05),box(6.4,3.6,.12,o.wall||'#dff0ea',0,0,-1.75,.03),box(6.4,.3,.16,'#fff',0,0,-1.68,.03));
    this.sky=mat('#bfe6ee').clone();this.own.push(this.sky);const w=box(1.35,1.2,.05,'#bfe6ee',-2,1.55,-1.66,.02);w.material=this.sky;add(box(1.55,1.4,.06,'#fff',-2,1.45,-1.69,.03),w,box(.05,1.2,.07,'#fff',-2,1.55,-1.64,.01),box(1.35,.05,.07,'#fff',-2,2.1,-1.64,.01));
    // bed, seen from the foot and a little from the side
    add(box(2.1,.35,3.1,'#e9c3a4',0,.18,-.05,.1),box(1.95,.28,2.95,'#fff',0,.52,-.05,.14),box(2.2,1.5,.14,'#d99f86',0,.2,-1.55,.08));for(const x of[-.92,.92])for(const z of[-1.3,1.25])add(cyl(.07,.07,.22,'#aab4c0',x,-.02,z));
    const n=this.has('pillows')?3:1;for(let i=0;i<n;i++){const p=box(1.25,.3,.62,'#fff',0,0,0,.2);p.position.set(0,.86+i*.22,-1.16+i*.04);p.rotation.x=.75;add(p)}
    const c=this.c=critter(o.animal,o.color,{cloth:this.has('sweater')?'#c2543f':'#cfe6f3'});this.up=this.has('bend')?-.02:n>1?-.2:-.36;c.scale.setScalar(1.28);c.position.set(0,.62,-.62);c.rotation.x=this.up;add(c);this.j=c.userData.j;this.j.body.scale.set(1.22,1,1.05);this.j.al.position.x=-.3;this.j.ar.position.x=.3;this.j.ll.visible=this.j.lr.visible=false;
    const bl=this.bl=new T.Group();bl.add(box(1.75,.3,1.75,o.blanket||'#f38ba4',0,0,0,.2),box(1.77,.1,.34,'#fff',0,.23,-.76,.08));bl.position.set(0,.72,.5);add(bl);
    const feet=this.has('ankles');for(const x of[-.3,.3]){add(sph(.19,o.blanket||'#f38ba4',x,.98,1.12,1,1,1.1));if(feet){add(sph(.25,o.animal==='sheep'?'#ffe3d8':o.color,x*1.5,.88,1.6,1,.85,1.1),sph(.17,'#f7a8a0',x*1.5,.98,1.66,1,.7,1))}}
    // bedside
    add(box(.85,.85,.75,'#e9c3a4',1.72,0,-1.15,.07),cyl(.07,.09,.4,'#fff',1.85,.85,-1.25),cyl(.2,.32,.34,'#ffd76e',1.85,1.22,-1.25));
    const cup=(x,z)=>add(cyl(.09,.07,.2,'#8fd0f2',x,.86,z));cup(1.5,-.95);if(this.has('thirst'))for(const[x,z]of[[1.68,-.88],[1.45,-1.2],[1.62,-1.35]])cup(x,z);
    if(this.has('vomit')){const b=cyl(.36,.24,.2,'#9fb4c8',.75,.95,.45);add(b)}if(this.has('tubes')){add(box(.38,.5,.12,'#f2d272',-1.25,.2,.9,.05));const g=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.3,.8,.9),new T.Vector3(-1,.85,1),new T.Vector3(-1.25,.7,.95)]),30,.025,8),mat('#f5e3a0'));add(g);this.own.push(g.geometry)}
    if(this.has('dark')){this.sky.color.set('#46506e');s.environmentIntensity=.3;d.intensity=.45}if(this.has('window')){w.position.x=-1.25;add(box(.5,1.1,.03,'#eaf6ff',-2.35,1.6,-1.5,.02))}
    const pole=()=>{add(cyl(.03,.03,2.5,'#c9ced6',-1.45,0,-1.1),box(.4,.5,.12,'#dff3ff',-1.45,2.25,-1.1,.06),box(.5,.03,.03,'#c9ced6',-1.45,2.75,-1.1,.01))};pole();
    // things that move
    const drops=this.drops=[];const h=this.j.head;const dm=new T.MeshStandardMaterial({color:'#7cc8f0',roughness:.15,transparent:true,opacity:.85});this.own.push(dm);this.geoD=new T.SphereGeometry(.036,12,10);this.own.push(this.geoD);for(let i=0;i<6;i++){const m=new T.Mesh(this.geoD,dm);m.scale.set(.8,1.3,.8);m.visible=false;h.add(m);drops.push(m)}
    this.cheek=new T.MeshStandardMaterial({color:'#e8455a',transparent:true,opacity:0,roughness:1});this.own.push(this.cheek);for(const x of[-.26,.26]){const m=sph(.12,'#fff',x,-.08,.3,1,.8,.4);m.material=this.cheek;h.add(m)}
    this.lip=new T.Mesh(new T.TorusGeometry(.062,.013,8,20,Math.PI),new T.MeshStandardMaterial({color:'#41222e'}));this.own.push(this.lip.geometry,this.lip.material);this.lip.position.set(0,-.17,.41);h.add(this.lip);
    const pm=new T.MeshStandardMaterial({color:'#8a3a8f'});this.own.push(pm);this.spots=[];for(const[x,y,z]of[[-.12,.42,.24],[.1,.5,.23],[.02,.3,.27],[-.16,.62,.2],[.17,.64,.2]]){const m=new T.Mesh(this.geoD,pm);m.position.set(x,y,z+.02);m.scale.set(1,1,.4);m.visible=false;c.add(m);this.spots.push(m)}
    const wm=new T.MeshBasicMaterial({color:'#8fc6e8',transparent:true,opacity:.75});this.own.push(wm);this.waves=[0,1,2].map(i=>{const g=new T.TorusGeometry(.13+i*.085,.013,8,24,1.3);this.own.push(g);const m=new T.Mesh(g,wm);m.position.set(.34,-.15,.36);m.rotation.z=-.65;m.visible=false;h.add(m);return m});
    const c2=this.ctl=new OrbitControls(this.cam,r.domElement);Object.assign(c2,{enableDamping:true,enablePan:false,enableZoom:false,minAzimuthAngle:-.9,maxAzimuthAngle:.9,minPolarAngle:.7,maxPolarAngle:1.45});r.domElement.style.touchAction='pan-y';c2.addEventListener('change',()=>this.draw());
    this.show(o.signs||[]);this.still=S.still||matchMedia('(prefers-reduced-motion:reduce)').matches;this.ro=new ResizeObserver(()=>this.size());this.ro.observe(host);this.vis=()=>this.draw();document.addEventListener('visibilitychange',this.vis);this.size()}
  // the charge nurse leans in when a choice is not safe, then steps out again
  visit(on){if(on&&!this.gr){const g=this.gr=critter('elephant','#b9c3d6',{cloth:'#7a5bb5'});g.scale.setScalar(1.15);g.position.set(-4,0,-.45);g.rotation.y=.45;this.scene.add(g)}this.gx=on?-1.5:-4.4;if(this.gr&&this.still)this.gr.position.x=this.gx;this.draw()}
  has(k){return(this.o.all||this.o.signs||[]).includes(k)}
  show(list,rr){this.on=new Set(list);if(rr)this.o.rr=rr;const f=this.on;this.cheek.opacity=f.has('flush')?.62:0;this.cheek.color.set('#e8455a');if(f.has('pale')||f.has('blue')){this.cheek.opacity=.5;this.cheek.color.set(f.has('blue')?'#8aa0cf':'#fff6ee')}this.spots.forEach(m=>m.visible=f.has('spots'));this.waves.forEach(m=>m.visible=f.has('wheeze'));this.lip.rotation.z=f.has('droop')?-.55:0;this.lip.position.x=f.has('droop')?-.02:0;this.lip.scale.y=f.has('well')?-1:1;if(f.has('well'))this.lip.position.y=-.14;this.draw()}
  size(){const w=this.host.clientWidth||300,h=this.host.clientHeight||300;this.r.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<760?1.5:2));this.r.setSize(w,h,false);this.cam.aspect=w/h;const top=this.o.top||0,k=Math.max(1,1.12/(w/h))*(top?1.2:1);if(top)this.cam.setViewOffset(w,h,0,-top*.55,w,h);this.cam.position.set(1.15*k,1.45+1.25*k,-.5+4.5*k);this.ctl.target.set(0,1.45,-.55);this.cam.updateProjectionMatrix();this.ctl.update();this.draw()}
  draw(){if(this.q||this.dead||document.hidden)return;this.q=requestAnimationFrame(t=>{this.q=0;this.frame(t/1000)})}
  frame(t){if(this.dead||!this.host.isConnected)return;const f=this.on,j=this.j,c=this.c;if(!this.still){const b=Math.sin(t*this.o.rr/60*Math.PI*2),deep=f.has('deep')?1.7:1;j.body.scale.set(1.22+.035*b*deep,1,1.05+.07*b*deep);this.bl.scale.y=1+.03*b*deep;j.head.position.y=1.03+.012*b*deep;
      const sh=f.has('shake')||f.has('chill')?Math.sin(t*38)*.012:0;c.position.x=sh;j.al.rotation.x=-.9+(f.has('shake')?Math.sin(t*31)*.09:0);j.ar.rotation.x=-.9+(f.has('shake')?Math.sin(t*33+1)*.09:0);
      j.head.rotation.y=f.has('tired')?.1:.28*Math.sin(t*.55);j.head.rotation.x=f.has('tired')?.24+.03*b:f.has('bend')?.2:.04*Math.sin(t*.9);j.head.rotation.z=f.has('droop')?-.12:f.has('tired')?.14:.04*Math.sin(t*.7);
      if(f.has('arm')){const u=t%4;j.al.rotation.x=-1.75;j.ar.rotation.x=-1.75+Math.min(1,u/2)*1.05}if(f.has('grip')){j.al.rotation.set(-1.25,0,.95);j.ar.rotation.set(-1.25,0,-.95)}else{j.al.rotation.z=j.ar.rotation.z=0}if(f.has('chest')){j.ar.rotation.set(-1.7,0,-.85)}
      if(f.has('tired')||f.has('sleep')){for(const e of j.eyes)e.scale.y=.013;j.shine.forEach(e=>e.visible=false)}else if(f.has('wide')){for(const e of j.eyes)e.scale.y=.064}else blink(c,t);
      this.drops.forEach((m,i)=>{m.visible=f.has('sweat');const u=(t*.45+i/6)%1,s=i%2?1:-1;m.position.set(s*(.17+i*.02),.26-u*.42,.36-i*.012+Math.sin(u*3)*.05)});this.waves.forEach((m,i)=>m.material.opacity=.35+.4*Math.max(0,Math.sin(t*4-i)));
      if(f.has('cough')){const u=t%3;if(u<.5){j.head.rotation.x=.3*Math.sin(u*25)}}}
    if(this.gr){const g=this.gr,d=this.gx-g.position.x,go=Math.abs(d)>.05;g.position.x+=Math.sign(d)*Math.min(Math.abs(d),.075);if(!this.still){g.position.y=go?Math.abs(Math.sin(t*9))*.06:0;stride(g,t,go);if(!go&&this.gx>-3){g.userData.j.ar.rotation.x=-2+.3*Math.sin(t*9);g.userData.j.head.rotation.z=.07*Math.sin(t*4.5)}blink(g,t,2)}}
    if(this.ctl.update()||!this.still)this.draw();this.r.render(this.scene,this.cam)}
  dispose(){this.dead=true;cancelAnimationFrame(this.q);this.ro.disconnect();document.removeEventListener('visibilitychange',this.vis);this.ctl.dispose();this.own.forEach(x=>x.dispose());this.r.domElement.remove()}
}
