// Small worlds in 3D: tissues, skin, bone, vessel walls, the air barrier, a cell. Everything here is modelled in code.
// Each builder returns parts in the same order as the list in the lesson, so number 1 in the model is number 1 in the text.
import * as T from 'three';
import {tissue} from './look.js';
import {stream,useMicro} from './viewer.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),TAU=Math.PI*2;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+rnd()*(b-a);
let bag=null;const mat=(c,k='wet',o={})=>{const m=tissue(c,k,{size:.075,...o});bag.push(m);return m};
const clear=(c,op=.35,o={})=>mat(c,'glass',{transparent:true,opacity:op,depthWrite:false,roughness:.15,...o});
const mesh=(g,m,p)=>{const x=new T.Mesh(g,m);if(p)x.position.copy(p);return x};
const ball=(r,m,x=0,y=0,z=0,s=[1,1,1])=>{const b=mesh(new T.SphereGeometry(r,28,20),m,V(x,y,z));b.scale.set(...s);return b};
const tube=(pts,r,m,seg=64,rad=10)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),seg,r,rad,false),m);
const rod=(a,b,r,m,r2=r)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r,d.length(),14),x=mesh(g,m,a.clone().add(b).multiplyScalar(.5));x.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return x};
const inst=(geo,m,list)=>{const I=new T.InstancedMesh(geo,m,list.length),o=new T.Object3D();list.forEach((l,i)=>{o.position.set(...l.p);const s=l.s??1;Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.rotation.set(...(l.r||[0,0,0]));o.updateMatrix();I.setMatrixAt(i,o.matrix)});I.userData.list=list;return I};
const reset=(I,f)=>{const o=new T.Object3D();I.userData.list.forEach((l,i)=>{const n=f(l,i)||l;o.position.set(...n.p);const s=n.s??1;Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.rotation.set(...(n.r||[0,0,0]));o.updateMatrix();I.setMatrixAt(i,o.matrix)});I.instanceMatrix.needsUpdate=true};
const rbc=(()=>{let g;return()=>{if(g)return g.clone();const p=[];for(let i=0;i<=16;i++){const x=i/16,h=.17+.33*Math.sin(Math.min(1,x*1.15)*Math.PI*.72)*Math.sqrt(Math.max(0,1-x**6));p.push(new T.Vector2(x,h*.62))}for(let i=16;i>=0;i--)p.push(new T.Vector2(p[i].x,-p[i].y));g=new T.LatheGeometry(p,24);return g.clone()}})();
const part=(i,a)=>{const g=new T.Group();g.userData.part=i;g.userData.a=a;return g};
const round=(w,h,d,r)=>{const s=new T.Shape(),x=w/2-r,y=h/2-r;s.moveTo(-x,-h/2);s.lineTo(x,-h/2);s.absarc(x,-y,r,-Math.PI/2,0);s.lineTo(w/2,y);s.absarc(x,y,r,0,Math.PI/2);s.lineTo(-x,h/2);s.absarc(-x,y,r,Math.PI/2,Math.PI);s.lineTo(-w/2,-y);s.absarc(-x,-y,r,Math.PI,Math.PI*1.5);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:r*.4,bevelThickness:r*.4,bevelSegments:3,curveSegments:6});g.translate(0,0,-d/2);return g};

// ---- a block cut out of a wall, layer on layer --------------------------------------------------
const W=2.6,D=1.7;
function slab(top,bot,w=W,d=D){const g=new T.BoxGeometry(w,1,d,56,1,36),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)>0?top(p.getX(i),p.getZ(i)):bot(p.getX(i),p.getZ(i)));g.computeVertexNormals();return g}
function block(defs){const total=defs.reduce((n,d)=>n+d.h,0);let y=total/2;const parts=[],ticks=[];const lv=[y];defs.forEach(d=>lv.push(y-=d.h));const surf=(i)=>(x,z)=>lv[i]+(defs[i]?.wave?.(x,z)||0);
  defs.forEach((d,i)=>{const top=surf(i),bot=i+1<defs.length?surf(i+1):()=>lv[i+1];const g=part(i,V(-W*.28,(lv[i]+lv[i+1])/2,D/2+.02));if(d.c)g.add(mesh(slab(top,bot),d.op?clear(d.c,d.op):mat(d.c,d.k||'wet')));d.deco?.({g,top,bot,y1:lv[i],y0:lv[i+1],m:(lv[i]+lv[i+1])/2,h:d.h,tick:f=>ticks.push(f)});parts.push(g)});
  return{parts,ticks,apart:k=>parts.forEach((g,i)=>g.position.y=((defs.length-1)/2-i)*.34*k),dir:[.62,.5,1]}}
// things pressed into the two visible cut faces (front and right side)
const faces=(ctx,fn,w=W,d=D)=>{const out=[];for(let u=-w/2;u<w/2;u+=1e9)out.push();fn((x,y,s,r)=>out.push({p:[x,y,d/2],s,r}),w);fn((x,y,s,r)=>out.push({p:[w/2,y,-x],s:Array.isArray(s)?[s[0],s[1],s[2]]:s,r:[r?.[0]||0,Math.PI/2,r?.[2]||0]}),d);return out};
const row=(ctx,m,{n,y,sz,jit=0,rot=0,geo})=>{const l=faces(ctx,(put,w)=>{const c=Math.round(n*w/W);for(let i=0;i<c;i++)put(-w/2+(i+.5)*w/c+rr(-jit,jit),typeof y==='function'?y(i):y+rr(-jit,jit),sz,[0,0,rot?rr(-rot,rot):0])});const I=inst(geo||new T.SphereGeometry(1,16,12),m,l);ctx.g.add(I);return I};
const fibres=(ctx,m,n,r,amp=.05,along='x')=>{for(let i=0;i<n;i++){const y=rr(ctx.y0+r*1.5,ctx.y1-r*2),ph=rnd()*9,pts=[];for(let k=0;k<=10;k++){const u=k/10-.5;pts.push(along==='x'?V(u*W*.99,y+Math.sin(u*7+ph)*amp,D/2+r*.25):V(W/2+r*.25,y+Math.sin(u*7+ph)*amp,u*D*.99))}ctx.g.add(tube(pts,r,m,40,8))}};
const both=(ctx,m,n,r,amp)=>{fibres(ctx,m,n,r,amp,'x');fibres(ctx,m,Math.round(n*.8),r,amp,'z')};

// ---- a tube cut open (vessel, bone, muscle, gut) ------------------------------------------------
const OPEN=TAU*.3; // the missing slice, turned to the viewer
function ring(r0,r1,y0,y1,m,open=OPEN){const g=new T.Group(),a0=open/2+.12,len=TAU-open;const pr=[[r0,y0],[r1,y0],[r1,y1],[r0,y1],[r0,y0]].map(p=>new T.Vector2(...p));const seg=(a,b)=>new T.LatheGeometry([pr[a],pr[b]],64,a0,len);for(let k=0;k<4;k++)if(!(r0<=0&&k===3))g.add(mesh(seg(k,k+1),m));for(const a of[a0,a0+len]){const c=mesh(new T.PlaneGeometry(r1-r0,y1-y0),m);const h=new T.Group();c.position.set((r0+r1)/2,(y0+y1)/2,0);h.add(c);h.rotation.y=a-Math.PI/2;g.add(h)}return g}
const pol=(a,r,y)=>V(Math.sin(a)*r,y,Math.cos(a)*r); // angle 0 looks at the viewer
// ---- a round organ cut open (kidney, adrenal, node, eye) ----------------------------------------
function shell(r0,r1,m,sc,open=TAU*.33){const g=new T.Group(),p0=Math.PI/2+open/2,len=TAU-open;g.add(mesh(new T.SphereGeometry(r1,72,48,p0,len),m));if(r0>0)g.add(mesh(new T.SphereGeometry(r0,60,40,p0,len),m));for(const ph of[p0,p0+len]){const s=new T.Shape();s.absarc(0,0,r1,-Math.PI/2,Math.PI/2,false);if(r0>0)s.absarc(0,0,r0,Math.PI/2,-Math.PI/2,true);const c=mesh(new T.ShapeGeometry(s,40),m);c.rotation.y=Math.atan2(-Math.sin(ph),-Math.cos(ph));g.add(c)}g.scale.set(...sc);return g}
const capAt=(side,r,th,sc,open=TAU*.33,lift=.012)=>{const ph=Math.PI/2+(side>0?-1:1)*open/2,d=V(-Math.cos(ph),0,Math.sin(ph)),n=V(Math.sin(ph),0,Math.cos(ph)).multiplyScalar(side>0?-1:1);if(n.z<0)n.negate();const q=d.multiplyScalar(r*Math.cos(th)).add(V(0,r*Math.sin(th),0)).addScaledVector(n,lift);return q.multiply(V(...sc))};
const wedge=(names,near)=>({dir:[0,.16,1],near});

const B={
// 1. four tissues ---------------------------------------------------------------------------------
tissues(){const ps=[],ticks=[];
  {const g=part(0,V(-.1,.55,.5));const body=clear('#f0a3b4',.62,{roughness:.35}),nuc=mat('#6b3a8f'),bm=mat('#e6c9a0'),cil=mat('#ffd9e2');const geo=round(.27,.86,.24,.07),cells=[],nu=[],ci=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++){const x=(i-2.5)*.3+(j%2)*.08,z=(j-1.5)*.29,h=rr(-.03,.03);cells.push({p:[x,h,z]});nu.push({p:[x,-.2+rr(-.06,.06),z],s:[.075,.11,.075]});if(j>1||i>2)for(let k=0;k<7;k++)ci.push({p:[x+rr(-.1,.1),.52+h,z+rr(-.09,.09)],s:[1,1,1]})}g.add(mesh(new T.BoxGeometry(2,.06,1.35),bm,V(0,-.5,0)),inst(new T.SphereGeometry(1,16,12),nuc,nu),inst(geo,body,cells));const cg=new T.CylinderGeometry(.006,.012,.2,6);cg.translate(0,.1,0);const C=inst(cg,cil,ci);C.userData.list.forEach(l=>l.p[1]-=.02);g.add(C);ticks.push(t=>reset(C,l=>({p:l.p,r:[0,0,.45*Math.sin(t*4-l.p[0]*4)]})));const gob=ball(.17,mat('#a9dcc6'),.62,.33,.44,[.8,1.2,.8]);g.add(gob);g.position.set(-1.35,1,0);ps.push(g)}
  {const g=part(1,V(-.35,.25,.45)),col=mat('#f3dfc6','muscle'),el=mat('#c98a2c'),fib=mat('#8a62b8'),fat=mat('#ffd873','wet',{clearcoat:.9}),red=mat('#d2324a'),ves=clear('#e8788a',.45);g.add(mesh(new T.BoxGeometry(2,1.15,1.3),clear('#ffe6ea',.16)));for(let i=0;i<15;i++){const y=rr(-.5,.5),z=rr(-.6,.6),ph=rnd()*9,sl=rr(-.35,.35);g.add(tube([-1,-.5,0,.5,1].map((x,k)=>V(x,T.MathUtils.clamp(y+sl*x*.6+Math.sin(ph+k)*.09,-.54,.54),z)),rr(.022,.045),col))}for(let i=0;i<7;i++){const y=rr(-.5,.5),z=rr(-.6,.6);g.add(tube([V(-1,y,z),V(0,-y*.6,-z*.4),V(1,y*.4,z)],.011,el))}for(const[x,y,z]of[[-.45,.3,.3],[.2,-.28,.45],[.55,.35,-.1],[-.5,-.35,-.2]]){const s=ball(.12,fib,x,y,z,[2,.55,.6]);s.rotation.z=rr(-.5,.5);g.add(s)}for(const[x,y,z,r]of[[.72,-.3,.25,.22],[.45,-.42,-.05,.18],[.85,.02,-.05,.19],[.95,-.42,-.15,.15]])g.add(ball(r,fat,x,y,z),ball(r*.25,fib,x+r*.72,y+r*.45,z+r*.45,[1,1,.5]));const path=[V(-1,-.05,.1),V(-.4,.08,.2),V(.2,.18,.05),V(1,.45,.2)];g.add(tube(path,.1,ves));const I=inst(rbc(),red,Array.from({length:12},(_,i)=>({p:[0,0,0],s:.06}))),cu=new T.CatmullRomCurve3(path);g.add(I);ticks.push(t=>reset(I,(l,i)=>{const q=cu.getPointAt((i/12+t*.07)%1);return{p:q.toArray(),s:.06,r:[t+i,i,1]}}));g.position.set(1.35,1,0);ps.push(g)}
  {const g=part(2,V(-.2,.45,.35));const stripe=(c1,c2,n)=>{const cv=document.createElement('canvas');cv.width=n*16;cv.height=4;const x=cv.getContext('2d');for(let i=0;i<n;i++){x.fillStyle=c1;x.fillRect(i*16,0,9,4);x.fillStyle=c2;x.fillRect(i*16+9,0,5,4);x.fillStyle='#8c2a35';x.fillRect(i*16+14,0,2,4)}const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.rotation=Math.PI/2;tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx};const nuc=mat('#5d3387'),sk=mat('#ffffff','flat',{map:stripe('#c4454f','#ef9a96',20),clearcoat:.4}),ca=mat('#ffffff','flat',{map:stripe('#a83240','#dd7f80',9),clearcoat:.4}),sm=mat('#dc8a86','muscle');const mv=new T.Group();g.add(mv);for(const[y,z]of[[.44,0],[.32,.22],[.32,-.22],[.56,.21]]){const c=mesh(new T.CylinderGeometry(.115,.115,2,24,1),sk,V(0,y,z));c.rotation.z=Math.PI/2;mv.add(c);for(let k=0;k<4;k++)mv.add(ball(.04,nuc,rr(-.9,.9),y+.075,z+.085,[2,.8,.7]))}const hb=new T.Group();g.add(hb);for(const[a,b]of[[[-1,-.02,.05],[-.35,.02,.05]],[[-.35,.02,.05],[.3,-.05,.14]],[[-.35,.02,.05],[.3,.04,-.18]],[[.3,-.05,.14],[1,-.02,.08]],[[.3,.04,-.18],[1,.03,-.2]]]){const r=rod(V(...a),V(...b),.1,ca);hb.add(r)}for(const x of[-.65,0,.65])hb.add(ball(.06,nuc,x,.06,.12,[1.5,.9,.8]));for(const x of[-.35,.3])hb.add(ball(.11,ca,x,0,.05));const sp=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)sp.push({p:[(i-1.5)*.52+(j%2)*.26,-.42-(j>1?.13:0),(j%2)*.2-.05+(j>1?.12:0)],s:[.36,.075,.075]});g.add(inst(new T.SphereGeometry(1,20,14),sm,sp),inst(new T.SphereGeometry(1,12,10),nuc,sp.map(l=>({p:[l.p[0],l.p[1]+.03,l.p[2]+.05],s:[.07,.035,.035]}))));ticks.push(t=>{const k=1-.13*Math.max(0,Math.sin(t*1.6));mv.scale.set(k,1/Math.sqrt(k),1/Math.sqrt(k));mv.position.y=.44*(1-1/Math.sqrt(k));const h=1-.1*Math.max(0,Math.sin(t*6.5))**2;hb.scale.set(h,1/Math.sqrt(h),1)});g.position.set(-1.35,-1.02,0);ps.push(g)}
  {const g=part(3,V(-.55,.2,.2));const s=mat('#e9b25e','nerve'),my=mat('#f7efdc','nerve'),nu=mat('#7a4a9e'),as=mat('#7fb7c9','nerve');neuron(g,s,my,nu,ticks,1);for(const[x,y]of[[.2,.42],[.75,-.42]]){g.add(ball(.08,as,x,y,-.25));for(let k=0;k<7;k++){const a=k/7*TAU;g.add(rod(V(x,y,-.25),V(x+Math.cos(a)*.27,y+Math.sin(a)*.24,-.25+rr(-.15,.15)),.018,as,.006))}}g.position.set(1.35,-1.02,0);ps.push(g)}
  return{parts:ps,ticks,dir:[.14,.12,1],near:.4,say4:['Cilia sweep, blood flows, muscle pulls, a nerve signal runs','Lông chuyển quét, máu chảy, cơ co, tín hiệu thần kinh chạy']}},
// 2. skin with three needles ------------------------------------------------------------------------
needle(){const b=block([
  {h:.2,c:'#e8b48f',k:'skin',wave:(x,z)=>.012*Math.sin(x*16)+.012*Math.sin(z*17),deco:c=>{row(c,mat('#b9775f'),{n:34,y:c.y0+.05,sz:[.03,.036,.014],jit:.006});row(c,mat('#f3cfae'),{n:22,y:c.y1-.05,sz:[.06,.016,.012],jit:.006})}},
  {h:.55,c:'#eaa29b',wave:(x)=>.035*Math.sin(x*15),deco:c=>{both(c,mat('#f7d3c6','muscle'),9,.014,.03);const hair=mat('#5a3a2c','flat'),sw=mat('#7fb0d9');for(const[x,z]of[[-.75,.3],[.72,-.25]]){c.g.add(rod(V(x,c.y0+.05,z),V(x+.16,c.y1+.75,z),.026,hair,.012),ball(.075,mat('#8a5a48'),x,c.y0+.05,z))}const w=[];for(let i=0;i<60;i++){const a=i*.55;w.push(V(.25+Math.cos(a)*.1,c.y0+.1+i*.0022,D/2+.02+Math.sin(a)*.045))}w.push(V(.27,c.y1-.05,D/2+.02),V(.25,c.y1+.18,D/2+.01));c.g.add(tube(w,.018,sw,220,8));c.g.add(tube([V(-1.3,c.y0+.12,D/2+.01),V(-.6,c.y0+.2,D/2+.02),V(-.35,c.y1-.12,D/2+.02),V(-.1,c.y0+.22,D/2+.02),V(.05,c.y0+.1,D/2+.01)],.024,mat('#cf3346')),tube([V(-1.3,c.y0+.06,D/2+.01),V(-.5,c.y0+.1,D/2+.02),V(-.02,c.y0+.05,D/2+.02)],.026,mat('#4a68b8')),tube([V(1.3,c.y0+.1,D/2+.01),V(.8,c.y0+.2,D/2+.02),V(.6,c.y1-.1,D/2+.02)],.016,mat('#f2cf4a')))}},
  {h:.62,c:'#f3cd6a',wave:(x,z)=>.03*Math.sin(x*6+z*4),deco:c=>{const l=faces(c,(put,w)=>{for(let x=-w/2+.1;x<w/2-.05;x+=.185)for(let k=0;k<3;k++)put(x+(k%2)*.09,c.y0+.12+k*.185,[.1,.095,.045])});c.g.add(inst(new T.SphereGeometry(1,18,14),mat('#ffe08a','wet',{clearcoat:.9}),l))}},
  {h:.6,c:'#b8434a',k:'muscle',deco:c=>{both(c,mat('#d9676a','muscle'),12,.032,.008)}}]);
  const st=mat('#c9d2da','flat',{metalness:.7,roughness:.25}),sy=clear('#ffffff',.5),liq=clear('#6cc3e8',.7);const N=[[-.98,0,15,1,'#1f9488'],[.0,0,50,2,'#d99a12'],[.98,0,90,3,'#4f7fd0']];const y0=b.parts[0].userData.a.y+.1,tip=[y0-.22,y0-.85,y0-1.5];const ext=new T.Group();ext.userData.part=-1;N.forEach(([x,z,deg,k,c],i)=>{const g=new T.Group(),len=[.95,1.25,1.85][i];g.userData.len=len;const n=rod(V(0,0,0),V(0,len,0),.016,st);const s=mesh(new T.CylinderGeometry(.085,.085,.62,24),sy,V(0,len+.31,0)),q=mesh(new T.CylinderGeometry(.07,.07,.4,20),liq,V(0,len+.24,0)),h=mesh(new T.CylinderGeometry(.05,.03,.12,18),mat(c,'flat'),V(0,len-.03,0));g.add(n,s,q,h);const a=T.MathUtils.degToRad(90-deg);g.rotation.z=-a;g.position.set(x,tip[i],D/2+.05);g.userData.q=q;ext.add(g)});
  b.ticks.push(t=>ext.children.forEach((g,i)=>{const a=T.MathUtils.degToRad(90-N[i][2]),u=(t*.28+i*.0)%1,k=u<.25?1-u*4:u<.8?0:(u-.8)*5,q=g.userData.q;g.position.set(N[i][0]+Math.sin(a)*k*.75,tip[i]+Math.cos(a)*k*.75,D/2+.05);const e=u<.3?1:u<.7?1-(u-.3)*2.3:.1;q.scale.y=Math.max(.08,e);q.position.y=g.userData.len+.24-(1-q.scale.y)*.2}));
  return{...b,extra:[ext],dir:[.35,.24,1],say4:['Intradermal 15°, subcutaneous 45 to 90°, muscle 90°','Trong da 15°, dưới da 45 đến 90°, bắp 90°']}},
// 3. five thin layers -------------------------------------------------------------------------------
epidermis(){const nuc=()=>mat('#5a2f86');const cellRow=(c,col,n,rows,sz,nu,j=.01)=>{const l=[],k=[];for(let r=0;r<rows;r++){const y=c.y0+(r+.5)*c.h/rows;l.push(...faces(c,(put,w)=>{const N=Math.round(n*w/W);for(let i=0;i<N;i++)put(-w/2+(i+.5+(r%2)*.35)*w/(N+.3),y+rr(-j,j),sz)}))}for(const q of l)k.push({p:[q.p[0]+(q.r?.[1]?.02:0),q.p[1],q.p[2]+(q.r?.[1]?0:.02)],s:nu,r:q.r||[0,0,0]});c.g.add(inst(new T.SphereGeometry(1,18,14),mat(col,'wet'),l));if(nu)c.g.add(inst(new T.SphereGeometry(1,14,10),nuc(),k))};
  let flakes;const b=block([
  {h:.42,c:'#e9c79f',k:'skin',wave:(x,z)=>.03*Math.sin(x*5+z*3),deco:c=>{const l=[];for(let r=0;r<6;r++)l.push(...faces(c,(put,w)=>{for(let x=-w/2+.1;x<w/2-.1;x+=.3)put(x+(r%2)*.13,c.y0+.04+r*.066,[.16,.018,.03])}));c.g.add(inst(new T.SphereGeometry(1,18,10),mat('#f6e0c0','skin'),l));flakes=inst(new T.SphereGeometry(1,16,8),mat('#f3dcbb','skin'),Array.from({length:12},()=>({p:[rr(-1.1,1.1),c.y1+.03,rr(-.7,.7)],s:[.17,.016,.12],r:[rr(-.2,.2),rnd()*6,rr(-.3,.3)]})));c.g.add(flakes);c.tick(t=>reset(flakes,(l,i)=>{const u=(t*.16+i/12)%1;return{p:[l.p[0]+u*.4,l.p[1]+u*u*.8,l.p[2]],s:l.s.map(q=>q*Math.min(1,(1-u)*4)),r:[l.r[0]+u*2,l.r[1],l.r[2]+u]}}))}},
  {h:.12,c:'#fff1d9',op:.72,deco:c=>row(c,mat('#fff8ea','glass'),{n:12,y:c.m,sz:[.12,.03,.02]})},
  {h:.34,c:'#d99aa6',deco:c=>{cellRow(c,'#e6aeb8',15,2,[.088,.062,.035],[.03,.03,.02]);const l=[];l.push(...faces(c,(put,w)=>{for(let i=0;i<110*w/W;i++)put(rr(-w/2,w/2),rr(c.y0+.03,c.y1-.03),[.011,.011,.05])}));c.g.add(inst(new T.SphereGeometry(1,8,6),mat('#4b2b73'),l))}},
  {h:.72,c:'#d3859c',deco:c=>{cellRow(c,'#e3a0b4',13,4,[.092,.08,.04],[.038,.038,.024],.014);const sp=[];sp.push(...faces(c,(put,w)=>{for(let i=0;i<90*w/W;i++)put(rr(-w/2,w/2),rr(c.y0,c.y1),[.05,.007,.03],[0,0,rnd()*3])}));c.g.add(inst(new T.SphereGeometry(1,8,6),mat('#b0607c'),sp));const im=mat('#3f8f86');c.g.add(ball(.075,im,.35,c.m+.1,D/2+.04));for(let k=0;k<7;k++){const a=k/7*TAU;c.g.add(rod(V(.35,c.m+.1,D/2+.05),V(.35+Math.cos(a)*.24,c.m+.1+Math.sin(a)*.2,D/2+.05),.016,im,.005))}}},
  {h:.4,c:'#a9668f',wave:(x,z)=>.0,deco:c=>{cellRow(c,'#bd7aa4',24,1,[.05,.16,.036],[.03,.05,.024],.006);const me=mat('#6e3f22');for(const x of[-.7,.55]){c.g.add(ball(.075,me,x,c.y0+.07,D/2+.04));for(let k=0;k<5;k++)c.g.add(rod(V(x,c.y0+.08,D/2+.05),V(x+(k-2)*.11,c.y1+.12,D/2+.06),.017,me,.007))}const bm=mesh(new T.BoxGeometry(W+.02,.03,D+.02),mat('#f1d9a6'),V(0,c.y0,0));c.g.add(bm)}}]);return{...b,say4:['Cells are born at the bottom and flake off the top in about a month','Tế bào sinh ở đáy, khoảng một tháng thì bong ra ở trên']}},
// 4. long bone ----------------------------------------------------------------------------------------
bone(){const ps=[],ti=[];{const g=part(0,pol(-1.05,1.06,-.2));g.add(ring(.98,1.05,-1.35,.72,mat('#e7a98f','wet')));for(let i=0;i<5;i++){const a=-1.2-i*.22;g.add(tube([pol(a,1.07,-1.3),pol(a+.1,1.075,-.5),pol(a-.05,1.07,.2),pol(a+.05,1.07,.68)],.014,mat(i%2?'#cf3346':'#f0c840')))}ps.push(g)}
  {const g=part(1,pol(-.98,.88,.82));const m=mat('#efe3c8','bone');g.add(ring(.66,.97,-1.35,1.02,m));const l=[],h=[];for(let i=0;i<34;i++){const a=.62+OPEN*.35+i/34*(TAU-OPEN-.35),r=i%2?.88:.755;l.push({p:pol(a,r,1.022).toArray(),r:[Math.PI/2,0,0]});h.push({p:pol(a,r,1.026).toArray(),s:[1,.02,1]})}const rg=mat('#c9ad7c','flat');for(const s of[.062,.042,.024])g.add(inst(new T.TorusGeometry(s,.006,6,24),rg,l));g.add(inst(new T.CylinderGeometry(.013,.013,1,10),mat('#c92f43'),h));ps.push(g)}
  {const g=part(2,pol(-.7,.56,1.2));const m=mat('#e8d3a6','bone'),pts=[];for(let i=0;i<300;i++){const a=1.06+rnd()*(TAU-2.12),r=rr(.43,.645),y=rr(-1.3,1.28);const p=pol(a,r,y);if(pts.every(q=>q.distanceTo(p)>.1))pts.push(p)}const bars=[],o=new T.Object3D();pts.forEach((p,i)=>pts.map((q,k)=>[p.distanceTo(q),k]).sort((x,y)=>x[0]-y[0]).slice(1,5).forEach(([d,k])=>{if(k>i||d<.16){const q=pts[k];o.position.copy(p).lerp(q,.5);o.quaternion.setFromUnitVectors(V(0,1,0),q.clone().sub(p).normalize());bars.push({p:o.position.toArray(),s:[1,d,1],r:[o.rotation.x,o.rotation.y,o.rotation.z]})}}));g.add(inst(new T.CylinderGeometry(.024,.024,1,8),m,bars));const j=inst(new T.SphereGeometry(.032,8,6),m,pts.map(p=>({p:p.toArray()})));g.add(j);ps.push(g)}
  {const g=part(3,pol(-.1,.4,.2));const red=mat('#b3283a'),yl=mat('#f4c95a');g.add(mesh(new T.CylinderGeometry(.4,.4,1.5,40),red,V(0,.68,0)),mesh(new T.CylinderGeometry(.4,.4,1.25,40),yl,V(0,-.72,0)));const l=[],f=[];for(let i=0;i<120;i++){const a=rnd()*TAU,y=rr(-.05,1.4);l.push({p:pol(a,.4,y).toArray(),s:rr(.03,.06)})}for(let i=0;i<70;i++)f.push({p:pol(rnd()*TAU,.38,rr(-1.3,-.12)).toArray(),s:rr(.07,.11)});g.add(inst(new T.SphereGeometry(1,12,10),mat('#d64557'),l),inst(new T.SphereGeometry(1,14,12),mat('#ffdc7d','wet',{clearcoat:.9}),f));const C=inst(rbc(),mat('#d2324a'),Array.from({length:16},(_,i)=>({p:[0,0,0],s:.05,a:rr(-.7,.7),o:i/16})));g.add(C);ti.push(t=>reset(C,l=>{const u=(l.o+t*.09)%1;return{p:pol(l.a*(1-u*.5),.42+u*.75,.5+u*1.2).toArray(),s:.06*Math.min(1,u*6,(1-u)*5),r:[t+l.o*9,t,0]}}));ps.push(g)}
  return{parts:ps,ticks:ti,apart:k=>ps.forEach((g,i)=>g.position.y=i*.62*k),dir:[0,.55,1],say4:['Red marrow keeps sending new blood cells out','Tủy đỏ liên tục đưa tế bào máu mới ra ngoài']}},
// 5. muscle, unwrapped -----------------------------------------------------------------------------------
muscle(){const ps=[],ti=[],flesh=mat('#b83c45','muscle'),R=[];const X=new T.Group();
  const bundle=(r,n,len,rad,m)=>{const l=[[0,0]];for(let k=1;l.length<n;k++)for(let i=0;i<k*6&&l.length<n;i++){const a=i/(k*6)*TAU;l.push([Math.cos(a)*k*rad*2.03,Math.sin(a)*k*rad*2.03])}return l.filter(p=>Math.hypot(...p)<r-rad*.8)};
  {const g=part(0,V(-1.65,.62,.5));const o=ring(.8,.86,-1,.0,mat('#e9d2c6','wet'),TAU*.22);o.rotation.z=Math.PI/2;o.position.x=-1.15;g.add(o);const te=mesh(new T.ConeGeometry(.84,.9,40,1,true),mat('#f0e4d2','muscle'),V(-2.6,0,0));te.rotation.z=Math.PI/2;g.add(te);ps.push(g)}
  {const g=part(1,V(-.75,.5,.42));const L=bundle(.8,19,1.7,.17);L.forEach(([y,z],i)=>{const c=mesh(new T.CylinderGeometry(.165,.165,i?1.5:2.3,26),mat(i?'#c1484e':'#c1484e','muscle'),V(i?-1.35:-.95,y,z));c.rotation.z=Math.PI/2;g.add(c);const s=mesh(new T.CylinderGeometry(.172,.172,i?1.3:1.9,26,1,true),clear('#ffe6d8',.5),V(i?-1.35:-1.1,y,z));s.rotation.z=Math.PI/2;g.add(s)});ps.push(g)}
  {const g=part(2,V(.45,.13,.1));bundle(.165,13,1,.04).forEach(([y,z],i)=>{const c=mesh(new T.CylinderGeometry(.039,.039,i?.75:1.3,14),mat('#d8666a','muscle'),V(i?.5:.75,y,z));c.rotation.z=Math.PI/2;g.add(c);if(!i){const s=mesh(new T.CylinderGeometry(.048,.048,1.05,16,1,true),clear('#fff3dd',.55),V(.68,y,z));s.rotation.z=Math.PI/2;g.add(s)}});g.add(ball(.02,mat('#5a2f86'),.5,.15,.08,[2,.8,.8]));ps.push(g)}
  {const g=part(3,V(2.35,.42,.1));const ac=mat('#4f8fd6','flat'),my=mat('#d9435a','flat'),z0=mat('#5a3a86','flat'),L=mesh(new T.CylinderGeometry(.5,.5,.045,40),z0),Rr=L.clone();L.rotation.z=Rr.rotation.z=Math.PI/2;const al=new T.Group(),ar=new T.Group(),m=new T.Group();for(let i=0;i<7;i++){const a=i/6*TAU,q=i?[Math.cos(a)*.3,Math.sin(a)*.3]:[0,0];const c=mesh(new T.CylinderGeometry(.045,.045,1.05,14),my,V(0,...q));c.rotation.z=Math.PI/2;m.add(c);const hd=[];for(let k=0;k<20;k++){const s=k<10?-1:1,u=s*(.14+(k%10)*.04),b=k*1.9;hd.push({p:[u,q[0]+Math.cos(b)*.066,q[1]+Math.sin(b)*.066],s:[.018,.024,.024]})}m.add(inst(new T.SphereGeometry(1,8,6),my,hd))}for(let i=0;i<12;i++){const a=i/12*TAU+.26,r=i%2?.17:.4;for(const[s,gr]of[[-1,al],[1,ar]]){const c=mesh(new T.CylinderGeometry(.022,.022,.75,10),ac,V(-s*.375,Math.cos(a)*r,Math.sin(a)*r));c.rotation.z=Math.PI/2;gr.add(c)}}al.add(L);ar.add(Rr);g.add(m,al,ar);m.position.x=2.35;const set=k=>{al.position.x=2.35-.92+k;ar.position.x=2.35+.92-k};set(0);ti.push(t=>set(.26*(.5-.5*Math.cos(t*1.8))));const cone=clear('#fff3dd',.3);g.add(rod(V(1.32,0,0),V(1.42,0,0),.05,cone,.5));ps.push(g)}
  return{parts:ps,ticks:ti,dir:[.25,.35,1],say4:['Actin (blue) slides over myosin (red): the muscle shortens','Actin (xanh) trượt trên myosin (đỏ): cơ ngắn lại']}},
// 6. scalp to brain ------------------------------------------------------------------------------------------
head(){const gy=(x,z)=>.09*Math.sin(x*5.2+Math.sin(z*3)*1.1)+.05*Math.sin(z*6+x*2);const b=block([
  {h:.4,c:'#eadfc3',k:'bone',deco:c=>{const l=faces(c,(put,w)=>{for(let i=0;i<60*w/W;i++)put(rr(-w/2+.05,w/2-.05),rr(c.y0+.12,c.y1-.12),[rr(.02,.05),rr(.018,.035),.012])});c.g.add(inst(new T.SphereGeometry(1,10,8),mat('#b8605a'),l))}},
  {h:.13,c:'#c9977c',k:'muscle',deco:c=>{c.g.add(tube([V(-1.3,c.m,D/2+.02),V(-.5,c.m+.01,D/2+.03),V(.3,c.m-.01,D/2+.03),V(1.3,c.m,D/2+.02)],.03,mat('#cf3346')))}},
  {h:.36,c:'#a9dcf5',op:.38,deco:c=>{const m=mat('#e9e3f2','flat');c.g.add(mesh(new T.BoxGeometry(W,.03,D),mat('#d9cfe6'),V(0,c.y1-.016,0)));for(let i=0;i<34;i++){const x=rr(-1.25,1.25),z=i%2?D/2-rr(0,.1):rr(-.8,.8);c.g.add(rod(V(x,c.y1,z),V(x+rr(-.14,.14),c.y0+gy(x,z)*.8,z),.01,m))}const f=stream(c.g,[V(-1.3,c.m,D/2+.02),V(-.4,c.m+.03,D/2+.02),V(.5,c.m,D/2+.02),V(1.3,c.m+.02,D/2+.02)],{c:'#6cc3ee',n:14,r:.022,speed:.07});c.tick(f);c.g.add(tube([V(-1.3,c.m-.06,D/2),V(-.2,c.m-.1,D/2+.02),V(1.3,c.m-.04,D/2)],.045,mat('#4a68b8')))}},
  {h:.055,c:'#f08ba0',wave:gy,deco:c=>{for(let i=0;i<5;i++){const z=-.7+i*.33,p=[];for(let k=0;k<=12;k++){const x=-1.3+k/12*2.6;p.push(V(x,c.y1+gy(x,z)+.012,z+Math.sin(k+i)*.07))}c.g.add(tube(p,.013,mat('#c92f43')))}}},
  {h:.5,c:'#c8a6a4',k:'nerve',wave:gy,deco:c=>{const m=mat('#7a4b8c'),l=faces(c,(put,w)=>{for(let i=0;i<46*w/W;i++){const x=rr(-w/2+.05,w/2-.05);put(x,rr(c.y0+.06,c.y1-.12),[.03,.042,.02])}});c.g.add(inst(new T.SphereGeometry(1,12,10),m,l))}},
  {h:.6,c:'#f5ecdc',k:'nerve',wave:(x,z)=>gy(x,z)*.7,deco:c=>{const y=mat('#fffaf0','nerve');for(let i=0;i<14;i++){const x=-1.2+i*.185;c.g.add(tube([V(x,c.y0+.02,D/2+.012),V(x+.05,c.m,D/2+.02),V(x-.02,c.y1-.03,D/2+.012)],.022,y))}for(let i=0;i<9;i++){const z=-.75+i*.185;c.g.add(tube([V(W/2+.012,c.y0+.02,z),V(W/2+.02,c.m,z+.05),V(W/2+.012,c.y1-.03,z)],.022,y))}const f=[-.83,.1,.65].map(x=>stream(c.g,[V(x,c.y1+.3,D/2+.04),V(x+.05,c.m,D/2+.05),V(x,c.y0,D/2+.04)],{c:'#ffb52e',n:3,r:.03,speed:.35,glow:1}));c.tick(t=>f.forEach(q=>q(t)))}}]);return{...b,say4:['Fluid (CSF) runs under the web, signals run down the white cables','Dịch não tủy chảy dưới màng nhện, tín hiệu chạy trong chất trắng']}},
// 7. coats of the eye ------------------------------------------------------------------------------------------
eyecoats(){const ps=[],ti=[],op=TAU*.34,sc=[1,1,1];const mk=(i,r0,r1,m,a)=>{const g=part(i,a);const s=shell(r0,r1,m,sc,op);g.add(s);ps.push(g);return g};
  const a=mk(0,.94,1,mat('#f6f3ec','skin'),V(-.93,.32,.3)),b=mk(1,.89,.94,mat('#8c3a3a'),capAt(-1,.91,-.45,sc,op)),c=mk(2,.84,.89,mat('#f0b56a','nerve'),capAt(-1,.86,.35,sc,op));
  const G=new T.Group();[a,b,c].forEach(g=>{});for(let i=0;i<4;i++){const an=i*1.5+.4;a.add(tube([V(-.99,.05,.05),V(-1.005,.05+Math.cos(an)*.2,.05+Math.sin(an)*.2),V(-.92,.05+Math.cos(an)*.42,.05+Math.sin(an)*.42)],.008,mat('#d2566a')))}
  // cornea, iris and lens sit at the left end; light comes from the left
  const co=mesh(new T.SphereGeometry(.56,40,24,0,TAU,0,.82),clear('#cfe9f7',.42));co.rotation.z=Math.PI/2;co.position.x=-.62;a.add(co);
  const ir=mesh(new T.RingGeometry(.13,.42,48),mat('#4a86b8','muscle'));ir.rotation.y=Math.PI/2;ir.position.x=-.84;b.add(ir);const cb=mesh(new T.TorusGeometry(.46,.055,12,40),mat('#7a3030'));cb.rotation.y=Math.PI/2;cb.position.x=-.78;b.add(cb);
  const ext=new T.Group();ext.userData.part=-1;ext.add(ball(.3,clear('#e9f6ff',.6),-.63,0,0,[.42,1,1]));const on=rod(V(.98,-.12,0),V(1.6,-.3,0),.13,mat('#f0cf8a','nerve'));c.add(on);
  const rods=[],cones=[];for(let i=0;i<46;i++){const th=-1.15+i*.05,p=capAt(-1,.81,th,sc,op,.02),q=capAt(1,.81,th,sc,op,.02);(i%4?rods:cones).push({p:p.toArray(),r:[0,0,0]},{p:q.toArray()})}c.add(inst(new T.SphereGeometry(.02,8,6),mat('#fff0c8'),rods),inst(new T.SphereGeometry(.026,8,6),mat('#e24a5a'),cones));
  const f=[-.1,0,.1].map(y=>stream(ext,[V(-1.9,y,.02),V(-1.15,y,.02),V(-.62,y*.8,.02),V(.84,-y*.4,.02)],{c:'#ffe45c',n:16,r:.018,speed:.25,glow:1.1}));ti.push(t=>{f.forEach(q=>q(t));const k=1+.18*Math.sin(t*1.2);ir.scale.set(1,1,1);ir.geometry.dispose();ir.geometry=new T.RingGeometry(.13*k,.42,48)});
  return{parts:ps,ticks:ti,extra:[ext],dir:[-.12,.2,1],say4:['The iris opens and closes, light lands on the retina','Mống mắt mở và khép, ánh sáng rơi lên võng mạc']}},
// 8. adrenal gland ------------------------------------------------------------------------------------------------
adrenal(){const sc=[1.35,.85,.62],ps=[],ti=[],op=TAU*.4;const cols=['#f0c04a','#eea23a','#c4682f','#8e2f45'],R=[1,.84,.52,.36,0];
  cols.forEach((c,i)=>{const g=part(i,capAt(i%2?1:-1,(R[i]+Math.max(R[i+1],.0))/2+(i===3?.02:0),i===3?.5:.25,sc,op,.03));g.add(shell(R[i+1],R[i],mat(c),sc,op));const l=[];for(const s of[-1,1])for(let th=-1.35;th<1.36;th+=i===1?.075:.12){const n=i===1?4:i===0?1:2;for(let k=0;k<n;k++){const r=R[i+1]+(k+.5)*(R[i]-R[i+1])/n;if(r<.06)continue;l.push({p:capAt(s,r,th+(i===2?rr(-.05,.05):0),sc,op,.012).toArray(),s:i===0?.062:i===1?.034:rr(.03,.05)})}}g.add(inst(new T.SphereGeometry(1,12,10),mat(['#ffdb78','#ffc266','#e08a4a','#c2556b'][i]),l));const q=g.userData.a,out=q.clone().add(V((i%2?1:-1)*.55,.65,.7)),f=stream(g,[q.clone(),q.clone().lerp(out,.5).add(V(0,.12,.1)),out],{c:['#5bb0ff','#ffe25c','#ff9ad0','#ff5b5b'][i],n:9,r:.03,speed:.2,glow:.6});ti.push(f);ps.push(g)});
  return{parts:ps,ticks:ti,apart:k=>ps.forEach((g,i)=>g.position.x=(i-1.5)*1.25*k),dir:[0,.25,1],say4:['Blue salt, yellow sugar, pink sex, red stress hormones leave the gland','Hormone muối, đường, giới tính và stress rời tuyến']}},
// 9. spun blood -----------------------------------------------------------------------------------------------------
blood(){const ps=[],ti=[],r=.5;const lev=[1.25,-.03,-.09,-1.35];const cyl=(a,b,m)=>mesh(new T.CylinderGeometry(r,r,a-b,48),m,V(0,(a+b)/2,0));
  {const g=part(0,V(-.3,.6,.42));g.add(cyl(lev[0],lev[1],clear('#f6d364',.55)));const l=[];for(let i=0;i<60;i++)l.push({p:[rr(-.3,.3),rr(.05,1.2),rr(-.3,.3)],s:rr(.012,.028)});const I=inst(new T.SphereGeometry(1,10,8),mat('#ffffff'),l);g.add(I);ti.push(t=>reset(I,(q,i)=>({p:[q.p[0]+Math.sin(t*.7+i)*.05,q.p[1]+Math.cos(t*.5+i*2)*.04,q.p[2]],s:q.s})));ps.push(g)}
  {const g=part(1,V(.38,-.06,.32));g.add(cyl(lev[1],lev[2],mat('#fbf4e4')));const w=mat('#efe6ff','wet'),n=mat('#7a4bb0');for(const[x,y,z]of[[1.25,.35,.1],[1.7,.05,0]]){g.add(ball(.2,clear('#f3ecff',.7),x,y,z));for(let k=0;k<3;k++)g.add(ball(.075,n,x+(k-1)*.09,y+(k%2)*.06-.02,z+.09))}const pl=[];for(let i=0;i<9;i++)pl.push({p:[rr(1.1,1.9),rr(-.15,.6),rr(-.1,.2)],s:[.045,.03,.045]});g.add(inst(new T.SphereGeometry(1,10,8),mat('#e0a8d8'),pl));ps.push(g)}
  {const g=part(2,V(-.3,-.8,.42));g.add(cyl(lev[2],lev[3]+r*.0,mat('#a3182c','wet',{clearcoat:1})));const bt=mesh(new T.SphereGeometry(r,40,20,0,TAU,Math.PI/2,Math.PI/2),mat('#a3182c'),V(0,lev[3],0));g.add(bt);const I=inst(rbc(),mat('#d2324a'),Array.from({length:14},(_,i)=>({p:[1.15+(i%4)*.24,-.75-(i>>2)*.24,rr(-.1,.1)],s:.12,r:[rnd()*3,rnd()*3,0]})));g.add(I);ti.push(t=>reset(I,(q,i)=>({p:[q.p[0],q.p[1]+Math.sin(t+i)*.025,q.p[2]],s:.12,r:[q.r[0]+t*.5,q.r[1]+t*.3,0]})));ps.push(g)}
  const ext=new T.Group();ext.userData.part=-1;const pr=[];for(let i=0;i<=14;i++){const a=i/14*Math.PI/2;pr.push(new T.Vector2(Math.sin(a)*.55,lev[3]-Math.cos(a)*.55))}pr.push(new T.Vector2(.55,1.65),new T.Vector2(.6,1.7));ext.add(mesh(new T.LatheGeometry(pr,56),clear('#dff1ff',.2)),mesh(new T.CylinderGeometry(.6,.58,.32,40),mat('#6a4fb0','flat'),V(0,1.82,0)));
  return{parts:ps,ticks:ti,extra:[ext],dir:[.08,.14,1],say4:['Spinning drops the heavy red cells to the bottom','Quay ly tâm làm hồng cầu nặng chìm xuống đáy']}},
// 10. wall of the heart ------------------------------------------------------------------------------------------------
heartwall(){const b=block([
  {h:.16,c:'#d8c3a5',k:'muscle',deco:c=>both(c,mat('#efe0c8','muscle'),5,.014,.01)},
  {h:.16,c:'#9fd6f2',op:.45,deco:c=>{const l=[];for(let i=0;i<40;i++)l.push({p:[rr(-1.2,1.2),rr(c.y0+.03,c.y1-.03),rr(-.8,.84)],s:rr(.01,.022)});const I=inst(new T.SphereGeometry(1,8,6),clear('#e9f8ff',.8),l);c.g.add(I);c.tick(t=>reset(I,(q,i)=>({p:[q.p[0]+Math.sin(t*2+i)*.05,q.p[1],q.p[2]],s:q.s})))}},
  {h:.26,c:'#f0c45e',wave:(x,z)=>.025*Math.sin(x*5+z*3),deco:c=>{const l=faces(c,(put,w)=>{for(let x=-w/2+.08;x<w/2-.04;x+=.15)for(let k=0;k<2;k++)put(x+(k%2)*.07,c.y0+.07+k*.12,[.075,.062,.03])});c.g.add(inst(new T.SphereGeometry(1,14,10),mat('#ffdf8c','wet',{clearcoat:.9}),l));const a=mat('#cf2f44'),y=c.y1+.02;c.g.add(tube([V(-1.3,y,.3),V(-.6,y+.03,.1),V(0,y+.02,.35),V(.6,y+.03,.2),V(1.3,y,.4)],.07,a),tube([V(-.6,y+.03,.1),V(-.3,y+.02,-.3),V(.1,y,-.8)],.045,a),tube([V(.6,y+.02,.2),V(.75,y+.02,-.2),V(1,y,-.8)],.04,a),tube([V(-1.3,y,.52),V(-.3,y+.02,.62),V(.6,y+.01,.55),V(1.3,y,.68)],.05,mat('#4a68b8')));for(const x of[-.9,.1,.9])c.g.add(tube([V(x,y,D/2-.05),V(x+.05,c.m,D/2+.02),V(x-.05,c.y0-.4,D/2+.02)],.022,a))}},
  {h:.95,c:'#a5303c',k:'muscle',deco:c=>{for(let r=0;r<6;r++){const y=c.y0+.09+r*.155,m=mat(['#c9525a','#b8434d'][r%2],'muscle');for(const s of[0,1]){const w=s?D:W,n=Math.round(w/.3);for(let i=0;i<n;i++){const u=-w/2+(i+.5)*w/n+(r%2)*.05,tilt=(r-2.5)*.2;const q=ball(.17,m,s?W/2:u,y,s?-u:D/2,[1,.42,.25]);q.rotation.y=s?Math.PI/2:0;q.rotation.z=tilt*.4;c.g.add(q)}}}const nu=faces(c,(put,w)=>{for(let i=0;i<26*w/W;i++)put(rr(-w/2+.1,w/2-.1),rr(c.y0+.08,c.y1-.08),[.035,.017,.05])});c.g.add(inst(new T.SphereGeometry(1,10,8),mat('#5a2f86'),nu))}},
  {h:.1,c:'#f7c9cd',k:'wet',wave:(x,z)=>.02*Math.sin(x*4),deco:c=>{row(c,mat('#fbe3e6'),{n:18,y:c.m,sz:[.07,.028,.02]});const I=inst(rbc(),mat('#d2324a'),Array.from({length:18},(_,i)=>({p:[rr(-1.3,1.3),c.y0-.2-rr(0,.2),rr(-.7,.7)],s:.07,r:[rnd()*3,0,rnd()*3]})));c.g.add(I);c.tick(t=>reset(I,q=>{const x=((q.p[0]+1.4+t*.5)%2.8)-1.4;return{p:[x,q.p[1],q.p[2]],s:.07*Math.min(1,(1.4-Math.abs(x))*5),r:[q.r[0]+t,0,q.r[2]]}}))}}]);const root=b.parts[3];b.ticks.push(t=>{const u=t/.95%1,k=u<.35?Math.sin(u/.35*Math.PI):0;root.scale.set(1-.03*k,1+.05*k,1-.03*k)});return{...b,say4:['The muscle layer thickens with each beat','Lớp cơ dày lên theo mỗi nhịp đập']}},
// 11. three coats of an artery ---------------------------------------------------------------------------------------------
vessel(){const ps=[],ti=[];const all=new T.Group();
  {const g=part(0,pol(-.45,.6,1.32));g.add(ring(.56,.64,-1.4,1.5,mat('#f7d5cf','wet')));const l=[];for(let i=0;i<9;i++)for(let k=0;k<14;k++){const a=.98+i*.47;l.push({p:pol(a,.556,-1.3+k*.2+(i%2)*.1).toArray(),s:[.05,.09,.012],r:[0,a,0]})}g.add(inst(new T.SphereGeometry(1,12,8),mat('#e8a9a6'),l));const I=inst(rbc(),mat('#d2324a'),Array.from({length:34},(_,i)=>({p:[rr(-.3,.3),rr(-1.5,1.7),rr(-.3,.3)],s:.115,r:[rnd()*3,0,rnd()*3]})));g.add(I);ti.push(t=>reset(I,q=>{const y=((q.p[1]+1.6+t*.55+.12*Math.sin(t*6.6))%3.4+3.4)%3.4-1.6;return{p:[q.p[0],y,q.p[2]],s:.115*Math.min(1,(1.8-Math.abs(y-.1))*4),r:[q.r[0]+t*.8,0,q.r[2]]}}));ps.push(g)}
  {const g=part(1,pol(-.8,.82,.95));g.add(ring(.65,.98,-1.4,1.12,mat('#bf4650','muscle')));const m=mat('#d9666c','muscle');for(let k=0;k<13;k++){for(const r of[.74,.88]){const t0=mesh(new T.TorusGeometry(r,.06,10,60,TAU-OPEN),m,V(0,-1.32+k*.19,0));t0.rotation.x=Math.PI/2;t0.rotation.z=OPEN/2-Math.PI/2+.12+.0;t0.scale.z=1;t0.scale.y=-1;t0.rotation.z=Math.PI/2-(OPEN/2+.12);g.add(t0)}}ps.push(g)}
  {const g=part(2,pol(-1.05,1.12,.3));g.add(ring(.99,1.16,-1.4,.72,mat('#e6c9a2','muscle')));const f=mat('#f7e6c8','muscle');for(let i=0;i<13;i++){const a=.95+i*.36;g.add(tube([pol(a,1.165,-1.38),pol(a+.12,1.175,-.6),pol(a-.05,1.17,.1),pol(a+.06,1.165,.7)],.024,f))}for(let i=0;i<4;i++){const a=1.6+i*.9;g.add(tube([pol(a,1.18,-1.3),pol(a+.2,1.19,-.4),pol(a+.05,1.18,.6)],.02,mat(i%2?'#d2324a':'#f0c840')))}ps.push(g)}
  ti.push(t=>{const u=t/.95%1,k=1+.035*(u<.4?Math.sin(u/.4*Math.PI):0);ps.forEach(g=>g.scale.set(k,1,k))});
  return{parts:ps,ticks:ti,apart:k=>ps.forEach((g,i)=>g.position.y=(1-i)*1*k),dir:[0,.6,1],say4:['The wall stretches with each pulse','Thành mạch giãn ra theo mỗi nhịp mạch']}},
// 12. lymph node --------------------------------------------------------------------------------------------------------------
node(){const sc=[1.35,1,.7],ps=[],ti=[],op=TAU*.4,R=[1,.93,.68,.42,0],cols=['#d9b98c','#e7b0c6','#c792c9','#9b5f9e'];cols.forEach((c,i)=>{const g=part(i,capAt(i%2?1:-1,i===3?.24:(R[i]+R[i+1])/2,i===3?.4:[.75,.35,.1][i],sc,op,.04));g.add(shell(R[i+1],R[i],mat(c),sc,op));
    if(i===1){const o=mat('#8a4b9c'),n=mat('#f3d3e6');for(const s of[-1,1])for(let th=-1.1;th<1.2;th+=.37){const p=capAt(s,.8,th,sc,op,.02);g.add(ball(.13,o,...p.toArray(),[1,1,.5]),ball(.075,n,p.x,p.y,p.z+.045,[1,1,.5]))}}
    if(i===2){const l=[],d=mat('#ffd37a');for(const s of[-1,1])for(let k=0;k<46;k++)l.push({p:capAt(s,rr(.46,.65),rr(-1.35,1.35),sc,op,.02).toArray(),s:rr(.025,.036)});g.add(inst(new T.SphereGeometry(1,10,8),mat('#5b4fb5'),l));for(const s of[-1,1])for(const th of[-.7,.45]){const p=capAt(s,.56,th,sc,op,.05);g.add(ball(.05,d,...p.toArray()));for(let k=0;k<6;k++){const a=k/6*TAU;g.add(rod(p,p.clone().add(V(Math.cos(a)*.13,Math.sin(a)*.13,.01)),.014,d,.005))}}}
    if(i===3){for(let k=0;k<7;k++){const a=rr(-1.2,1.2);const s=k%2?1:-1;g.add(tube([capAt(s,.08,a,sc,op,.03),capAt(s,.22,a+.2,sc,op,.04),capAt(s,.39,a,sc,op,.03)],.035,mat('#c98bc4')))}const l=[];for(const s of[-1,1])for(let k=0;k<12;k++)l.push({p:capAt(s,rr(.1,.38),rr(-1.3,1.3),sc,op,.05).toArray(),s:rr(.04,.055)});g.add(inst(new T.SphereGeometry(1,12,10),mat('#6fb6d8'),l))}
    ps.push(g)});
  const v=mat('#8fc36a');for(const[x,y]of[[-1.15,.95],[-.1,1.35],[1.05,1]]){const e=V(x*.8,y*.72,0);ps[0].add(rod(V(x*1.25,y*1.25,0),e,.085,v,.07))}ps[3].add(tube([V(0,-.6,-.1),V(0,-1.05,0),V(.1,-1.6,0)],.12,v));
  const f=[[-1.15,.95],[1.05,1]].map(([x,y],i)=>stream(ps[0],[V(x*1.3,y*1.3,.1),V(x*.85,y*.8,.2),capAt(i?1:-1,.6,.4,sc,op,.12),capAt(i?1:-1,.25,-.1,sc,op,.12),V(0,-.8,.2),V(.1,-1.6,.14)],{c:'#c8f08a',n:16,r:.028,speed:.1,glow:.5}));ti.push(t=>f.forEach(q=>q(t)));
  return{parts:ps,ticks:ti,apart:k=>ps.forEach((g,i)=>g.position.x=(i-1.5)*1.6*k),dir:[0,.2,1],say4:['Lymph enters through the capsule, is checked, and leaves clean','Bạch huyết vào qua vỏ, được kiểm tra, rồi ra sạch']}},
// 13. three lines of defense ------------------------------------------------------------------------------------------------------
defense(){const ps=[],ti=[];const germ=(g,x,y,z,s=.1,c='#6fa83a')=>{const G=new T.Group();G.add(ball(s,mat(c),0,0,0));for(let i=0;i<16;i++){const a=Math.acos(1-2*(i+.5)/16),b=i*2.4,d=V(Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b));G.add(rod(d.clone().multiplyScalar(s*.9),d.multiplyScalar(s*1.45),s*.09,mat(c),s*.13))}G.position.set(x,y,z);g.add(G);return G};
  {const g=part(0,V(-.2,.05,.62));const l=[],n=[];for(let r=0;r<4;r++)for(let i=0;i<6;i++)for(let j=0;j<4;j++){const p=[(i-2.5)*.32+(r%2)*.1,-.62+r*.17,(j-1.5)*.32];l.push({p,s:[.155,.078,.155]});n.push({p:[p[0],p[1],p[2]+(j===3?.13:0)],s:[.045,.035,.045]})}g.add(inst(new T.SphereGeometry(1,16,12),mat('#eab192','skin'),l),inst(new T.SphereGeometry(1,10,8),mat('#6b3a8f'),n));const mu=mesh(new T.BoxGeometry(2.05,.13,1.35),clear('#b9ecd6',.5),V(.03,.06,0));g.add(mu);const G=[0,1,2,3].map(i=>germ(g,-.75+i*.5,.6,i%2*.4-.1,.09));ti.push(t=>G.forEach((q,i)=>{q.position.y=.27+Math.abs(Math.sin(t*1.4+i*.9))*.55;q.rotation.z=t+i}));g.position.set(-1.2,.85,0);ps.push(g)}
  {const g=part(1,V(-.35,.35,.4));const m=clear('#ffe3a8',.75,{roughness:.4}),mc=new T.Group();mc.add(ball(.42,m,0,0,0,[1.1,.95,.8]),ball(.17,mat('#7a4bb0'),-.14,.03,.16,[1.3,.9,.7]));const arms=[];for(let i=0;i<6;i++){const a=i/6*TAU,q=ball(.17,m,Math.cos(a)*.42,Math.sin(a)*.36,0,[1.3,.7,.7]);q.rotation.z=a;arms.push(q);mc.add(q)}mc.position.set(-.25,.15,0);g.add(mc);const ne=new T.Group();ne.add(ball(.25,clear('#e4dcff',.75),0,0,0));for(let k=0;k<3;k++)ne.add(ball(.09,mat('#6b3fa8'),(k-1)*.1,(k%2)*.08-.03,.08));ne.position.set(.55,-.38,.1);g.add(ne);const G=germ(g,.7,.35,.1,.1),G2=germ(g,0,-.6,.1,.08);ti.push(t=>{const u=t*.3%1;G.position.set(.75-u*.95,.4-u*.22,.12);G.scale.setScalar(u>.75?Math.max(.01,(1-u)*4):1);arms.forEach((q,i)=>q.scale.x=1.3+.35*Math.sin(t*1.7+i));mc.scale.setScalar(1+.05*Math.sin(t*2));G2.position.set(.25+Math.sin(t)*.12,-.62,.15);ne.position.x=.55-.12*Math.sin(t)});g.position.set(1.3,.95,0);ps.push(g)}
  {const g=part(2,V(-.55,.35,.3));const bc=mat('#5f8fe0','wet'),ab=mat('#f2b632','flat'),tc=mat('#3fa59a','wet');g.add(ball(.34,bc,-.55,.05,0));const Y=()=>{const q=new T.Group();q.add(rod(V(0,-.1,0),V(0,0,0),.018,ab),rod(V(0,0,0),V(-.075,.09,0),.018,ab),rod(V(0,0,0),V(.075,.09,0),.018,ab));return q};for(let i=0;i<12;i++){const a=i/12*TAU,q=Y();q.position.set(-.55+Math.cos(a)*.42,.05+Math.sin(a)*.42,.05);q.rotation.z=a-Math.PI/2;g.add(q)}g.add(ball(.3,tc,.62,-.35,0));for(let i=0;i<9;i++){const a=i/9*TAU;g.add(rod(V(.62+Math.cos(a)*.28,-.35+Math.sin(a)*.28,.05),V(.62+Math.cos(a)*.4,-.35+Math.sin(a)*.4,.05),.022,mat('#2a7a71'),.035))}const G=germ(g,.45,.45,0,.12),fly=Array.from({length:6},()=>{const q=Y();g.add(q);return q});ti.push(t=>{G.position.y=.45+Math.sin(t)*.04;G.rotation.z=t*.2;fly.forEach((q,i)=>{const u=Math.min(1,((t*.35+i*.13)%1.4)),a=Math.PI+(i-2.5)*.42,e=V(.45+Math.cos(a)*.24,G.position.y+Math.sin(a)*.24,.06);q.position.lerpVectors(V(-.18,.2,.06),e,u);q.rotation.z=a+Math.PI/2*(1)})});g.position.set(0,-.85,0);ps.push(g)}
  return{parts:ps,ticks:ti,dir:[.06,.2,1],near:.3,say4:['The wall blocks, eaters swallow, antibodies lock on','Tường chặn, thực bào nuốt, kháng thể khóa vi trùng']}},
// 14. chest wall to air ---------------------------------------------------------------------------------------------------------------
pleura(){let al;const b=block([
  {h:.55,c:'#b8434a',k:'muscle',deco:c=>{const bo=mat('#efe3c8','bone');for(const x of[-.85,.05,.92]){const r=ball(.24,bo,x,c.m,0,[1.15,.8,1]);r.geometry.dispose();r.geometry=new T.CapsuleGeometry(.2,D-.3,10,24);r.rotation.x=Math.PI/2;r.scale.set(1.2,1,.85);c.g.add(r);const cut=mesh(new T.CircleGeometry(.17,28),mat('#c9736a'),V(x,c.m,D/2+.052));cut.scale.set(1.2,.8,1);c.g.add(cut);c.g.add(ball(.035,mat('#cf3346'),x+.05,c.y0+.05,D/2+.02),ball(.035,mat('#4a68b8'),x-.05,c.y0+.05,D/2+.02),ball(.028,mat('#f0c840'),x+.14,c.y0+.05,D/2+.02))}both(c,mat('#d9676a','muscle'),7,.02,.02)}},
  {h:.09,c:'#f3b9b0',k:'wet',deco:c=>row(c,mat('#ffe0d8'),{n:26,y:c.m,sz:[.048,.03,.02]})},
  {h:.17,c:'#8fd0f2',op:.5,deco:c=>{const f=stream(c.g,[V(-1.25,c.m,D/2),V(0,c.m,D/2),V(1.25,c.m,D/2)],{c:'#dff4ff',n:16,r:.016,speed:.05});c.tick(f)}},
  {h:.09,c:'#f0a3a8',k:'wet',deco:c=>row(c,mat('#ffd6d6'),{n:26,y:c.m,sz:[.048,.03,.02]})},
  {h:.95,deco:c=>{const m=mat('#f2a7ad','wet',{transparent:true,opacity:.86}),v=mat('#cf3346'),w=mat('#4a68b8');al=[];for(let i=0;i<7;i++)for(let j=0;j<3;j++)for(let k=0;k<4;k++){const r=.2;const q=ball(r,m,-1.1+i*.365+(j%2)*.12,c.y1-.2-j*.29,-.63+k*.42+(j%2)*.05);al.push(q);c.g.add(q)}for(let i=0;i<7;i++){const x=-1.15+i*.38;c.g.add(tube([V(x,c.y1-.05,D/2-.08),V(x+.16,c.m+.1,D/2+.05),V(x-.05,c.m-.15,D/2+.06),V(x+.1,c.y0+.05,D/2)],.022,i%2?v:w))}c.tick(t=>{const s=.9+.13*(1-Math.cos(t*1.5));al.forEach(q=>q.scale.setScalar(s))})}}]);b.ticks.push(t=>{const s=.03*(1-Math.cos(t*1.5));b.parts[0].position.y=s;b.parts[1].position.y=s});return{...b,apart:null,say4:['The cage lifts, the two sheets slide, the air sacs fill','Lồng ngực nâng lên, hai lá trượt, phế nang nở ra']}},
// 15. the wall oxygen must cross -----------------------------------------------------------------------------------------------------------
barrier(){const nuc=()=>mat('#6b3a8f');const b=block([
  {h:.14,c:'#a6e0f5',op:.6,deco:c=>{const l=[],s=[];for(let i=0;i<26;i++)for(let j=0;j<2;j++){const x=-1.25+i*.1,z=j?D/2:-.2;l.push({p:[x,c.y1+.04,z],s:.035});}c.g.add(inst(new T.SphereGeometry(1,10,8),mat('#ffcf5c'),l),inst(new T.CylinderGeometry(.008,.008,.12,6),mat('#f0a23a'),l.map(q=>({p:[q.p[0],q.p[1]+.08,q.p[2]]}))))}},
  {h:.24,c:'#f2a7ad',k:'wet',wave:(x)=>.05*Math.exp(-((x+.5)**2)*9),deco:c=>c.g.add(ball(.13,nuc(),-.5,c.m+.03,D/2,[1.7,.8,.4]))},
  {h:.12,c:'#e8c88a',k:'muscle',deco:c=>both(c,mat('#fbe7bd','muscle'),4,.01,.01)},
  {h:.22,c:'#e07a86',k:'wet',deco:c=>c.g.add(ball(.12,nuc(),.55,c.m,D/2,[1.8,.75,.4]))},
  {h:.75,c:'#f7c4b4',op:.22,deco:c=>{const I=inst(rbc(),mat('#d2324a'),Array.from({length:7},(_,i)=>({p:[i*.62,c.m+rr(-.1,.1),rr(-.3,.5)],s:.27,r:[.5+rnd()*.5,0,rr(-.3,.3)]})));c.g.add(I);c.tick(t=>reset(I,q=>{const x=(q.p[0]+t*.22)%4.3-2.15;return{p:[x,q.p[1],q.p[2]],s:.27*T.MathUtils.clamp((1.5-Math.abs(x))*3,0,1),r:q.r}}))}}]);const g=new T.Group();g.userData.part=-1;const f=[[-.9,.3],[0,.6],[.85,.2]].map(([x,z])=>stream(g,[V(x,1.35,z),V(x,.5,z+.12),V(x+.05,0,z+.12),V(x,-.55,z)],{c:'#38a6ff',n:5,r:.045,speed:.2,glow:.7})),h=[[-.45,.5],[.45,.35]].map(([x,z])=>stream(g,[V(x,-.55,z),V(x,.1,z+.12),V(x+.04,.6,z+.12),V(x,1.35,z)],{c:'#9aa3ad',n:4,r:.045,speed:.2,glow:.3}));b.ticks.push(t=>{f.forEach(q=>q(t));h.forEach(q=>q(t))});return{...b,extra:[g],say4:['Blue oxygen goes in, gray carbon dioxide comes out','Oxy (xanh) đi vào, CO2 (xám) đi ra']}},
// 16. gut wall ------------------------------------------------------------------------------------------------------------------------------------
gut(){const ps=[],ti=[];{const g=part(0,pol(-.5,.62,1.2));const m=mat('#ec8f86');g.add(ring(.6,.72,-1.35,1.35,m));const l=[],dots=[];for(let k=0;k<15;k++)for(let i=0;i<21;i++){const a=.98+i*.216+(k%2)*.1;if(a>5.35)continue;l.push({p:pol(a,.5,-1.27+k*.18).toArray(),r:[0,a,0],s:[1,1,1],a,y:-1.27+k*.18})}const ge=new T.CapsuleGeometry(.045,.17,6,12);ge.rotateX(Math.PI/2);const I=inst(ge,mat('#f7aaa0'),l);g.add(I);ti.push(t=>reset(I,q=>({p:q.p,r:[.18*Math.sin(t*2+q.y*4),q.a+.18*Math.sin(t*2.4+q.y*3),0]})));const f=stream(g,[V(0,1.7,.1),V(0,.6,.12),V(0,-.5,.1),V(0,-1.6,.1)],{c:'#e0a64a',n:7,r:.11,speed:.09,glow:.1});ti.push(f);ps.push(g)}
  {const g=part(1,pol(-.7,.8,1));g.add(ring(.73,.86,-1.35,1.12,mat('#f3cf9e')));for(let i=0;i<7;i++){const a=1.02+i*.64;g.add(tube([pol(a,.8,1.14),pol(a+.08,.8,1.13),pol(a+.3,.8,1.14)],.026,mat(i%2?'#cf3346':'#4a68b8')))}for(const s of[1,-1])for(let k=0;k<5;k++){const a=s*(OPEN/2+.12)+(s<0?.24-.0:0);const p=pol(a,.8,-1.1+k*.5);g.add(ball(.035,mat(k%2?'#cf3346':'#4a68b8'),p.x,p.y,p.z+.01))}ps.push(g)}
  {const g=part(2,pol(-.86,1,.6));g.add(ring(.87,1.13,-1.35,.86,mat('#b8434a','muscle')));const m=mat('#d9676a','muscle'),n=mat('#c9525a','muscle');for(let k=0;k<11;k++){const q=mesh(new T.TorusGeometry(.94,.05,10,60,TAU-OPEN),m,V(0,-1.28+k*.2,0));q.rotation.x=Math.PI/2;q.scale.y=-1;q.rotation.z=Math.PI/2-(OPEN/2+.12);g.add(q)}for(let i=0;i<24;i++){const a=OPEN/2+.2+i*(TAU-OPEN-.12)/24;g.add(rod(pol(a,1.1,-1.34),pol(a,1.1,.84),.055,n))}ps.push(g)}
  {const g=part(3,pol(-1.05,1.2,.05));g.add(ring(1.15,1.21,-1.35,.45,mat('#f7d9cf','wet',{clearcoat:1,clearcoatRoughness:.08})));for(let i=0;i<4;i++){const a=1.5+i;g.add(tube([pol(a,1.22,-1.3),pol(a+.12,1.225,-.4),pol(a,1.22,.4)],.018,mat(i%2?'#4a68b8':'#cf3346')))}ps.push(g)}
  ti.push(t=>{const k=1-.035*(1+Math.sin(t*1.6));ps[2].scale.set(k,1,k)});return{parts:ps,ticks:ti,apart:k=>ps.forEach((g,i)=>g.position.y=(1.5-i)*.85*k),dir:[0,.6,1],say4:['Villi wave, the ring muscle squeezes, food moves on','Nhung mao đung đưa, cơ vòng bóp, thức ăn đi tới']}},
// 17. kidney ----------------------------------------------------------------------------------------------------------------------------------------
kidney(){const sc=[.95,1.35,.68],ps=[],ti=[],op=TAU*.44,R=[1,.965,.7,.3,0];
  {const g=part(0,V(-.9,.75,.05));g.add(shell(R[1],1,mat('#8c3a34'),sc,op));ps.push(g)}
  {const g=part(1,capAt(-1,.84,.75,sc,op,.05));g.add(shell(R[2],R[1],mat('#b8574a'),sc,op));const l=[];for(const s of[-1,1])for(let th=-1.35;th<1.36;th+=.13)for(const r of[.77,.89])l.push({p:capAt(s,r+rr(-.02,.02),th+rr(-.03,.03),sc,op,.02).toArray(),s:.04});g.add(inst(new T.SphereGeometry(1,12,10),mat('#e2394e'),l));ps.push(g)}
  {const g=part(2,capAt(1,.52,.55,sc,op,.06));g.add(shell(R[3],R[2],mat('#cf8a6e'),sc,op));for(const s of[-1,1])for(let k=0;k<4;k++){const th=-1.05+k*.7,a=capAt(s,.7,th,sc,op,.02),b=capAt(s,.32,th*.8,sc,op,.05);const c=rod(a,b,.24,mat('#8c3040','muscle'),.05);g.add(c);for(let q=-2;q<3;q++)g.add(rod(a.clone().add(V(0,q*.075,.12)),b.clone().add(V(0,q*.012,.06)),.012,mat('#d88a7c')))}ps.push(g)}
  {const g=part(3,V(.02,-.05,.42));const y=mat('#f2d272','wet',{clearcoat:.8});g.add(shell(0,R[3],y,sc,op));g.add(ball(.2,y,0,-.02,.12,[1,1.4,1]));for(const s of[-1,1])for(let k=0;k<4;k++){const b=capAt(s,.32,(-1.05+k*.7)*.8,sc,op,.07);g.add(rod(V(0,0,.12),b,.055,y,.085))}g.add(tube([V(0,-.1,.18),V(.12,-.5,.42),V(.16,-1.1,.4),V(.05,-1.9,.2)],.085,y));const f=[[-1,.6],[1,.6],[1,-.6]].map(([s,th])=>stream(g,[capAt(s,.86,th,sc,op,.14),capAt(s,.5,th,sc,op,.18),V(0,0,.38),V(.12,-.5,.54),V(.16,-1.1,.52),V(.05,-1.9,.32)],{c:'#ffe25c',n:9,r:.032,speed:.11,glow:.6}));ti.push(t=>f.forEach(q=>q(t)));ps.push(g)}
  const ext=new T.Group();ext.userData.part=-1;ext.add(tube([V(.1,.25,-.1),V(.3,.4,.4),V(.9,.45,.75)],.075,mat('#cf3346')),tube([V(.1,.02,-.1),V(.35,.1,.45),V(1,.12,.8)],.09,mat('#4a68b8')));
  return{parts:ps,ticks:ti,extra:[ext],apart:k=>{ps.forEach((g,i)=>g.position.x=(i-1.5)*1.55*k);ext.visible=k<.05},dir:[0,.1,1],say4:['Filtered in the cortex, drained through the pyramids to the pelvis','Lọc ở vùng vỏ, chảy qua các tháp xuống bể thận']}},
// 18. where water is -------------------------------------------------------------------------------------------------------------------------------------
water(){const ps=[],ti=[];const jig=(I,a=.03)=>ti.push(t=>reset(I,(q,i)=>({p:[q.p[0]+Math.sin(t*1.3+i)*a,q.p[1]+Math.cos(t+i*2)*a,q.p[2]],s:q.s})));
  const C=[[-1,.55,.1,.52],[-.05,.62,-.15,.48],[-.62,-.35,.2,.5],[.28,-.3,.15,.46],[-1.45,-.2,-.25,.42],[-.35,.1,-.55,.45]];
  {const g=part(0,V(-1,.75,.5));const m=clear('#ffb3c1',.55),n=mat('#7a4bb0'),k=[];for(const[x,y,z,r]of C){g.add(ball(r,m,x,y,z),ball(r*.3,n,x,y,z));for(let i=0;i<9;i++){const a=rnd()*TAU,b=rr(-1,1);k.push({p:[x+Math.cos(a)*r*.65,y+b*r*.6,z+Math.sin(a)*r*.65],s:.045})}}const I=inst(new T.SphereGeometry(1,10,8),mat('#8a4fb0','flat'),k);g.add(I);jig(I);ps.push(g)}
  {const g=part(1,V(.72,.75,.45));g.add(mesh(new T.BoxGeometry(2.95,2.1,1.7),clear('#9fd6f2',.2),V(-.45,.1,0)));const k=[];for(let i=0;i<70;i++){const p=[rr(-1.85,.95),rr(-.9,1.1),rr(-.8,.8)];if(C.every(c=>Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])>c[3]+.05))k.push({p,s:.04})}const I=inst(new T.SphereGeometry(1,10,8),mat('#2f86d6','flat'),k);g.add(I);jig(I,.05);ps.push(g)}
  {const g=part(2,V(1.62,.6,.4));const o=ring(.38,.46,-1.15,1.3,mat('#e07a86'),TAU*.25);o.position.x=1.6;g.add(o);const I=inst(rbc(),mat('#d2324a'),Array.from({length:14},(_,i)=>({p:[1.6+rr(-.15,.15),i*.18,rr(-.12,.15)],s:.13,r:[rnd()*3,0,rnd()*2]})));g.add(I);ti.push(t=>reset(I,q=>{const y=(q.p[1]+t*.4)%2.5-1.2;return{p:[q.p[0],y,q.p[2]],s:.13*T.MathUtils.clamp((1.3-Math.abs(y-.05))*5,0,1),r:[q.r[0]+t,0,q.r[2]]}}));const k=[];for(let i=0;i<34;i++){const a=rnd()*TAU,r=rr(.1,.33);k.push({p:[1.6+Math.cos(a)*r,rr(-1.1,1.25),Math.sin(a)*r],s:.036})}const N=inst(new T.SphereGeometry(1,10,8),mat('#2f86d6','flat'),k);g.add(N);jig(N);ps.push(g)}
  return{parts:ps,ticks:ti,dir:[.2,.25,1],say4:['Purple dots: potassium. Blue dots: sodium','Chấm tím: kali. Chấm xanh: natri']}},
// 19. wall of the uterus -------------------------------------------------------------------------------------------------------------------------------------
uterus(){let e0;const b=block([
  {h:.62,c:'#e88a95',wave:(x,z)=>.03*Math.sin(x*7)+.02*Math.sin(z*8),deco:c=>{e0=c.g;const gl=mat('#f7c1c6'),ar=mat('#c92f43');for(let i=0;i<9;i++){const x=-1.15+i*.29,p=[];for(let k=0;k<=8;k++)p.push(V(x+Math.sin(k*1.4)*.03,c.y1-.0-k*.068,D/2+.015));c.g.add(tube(p,.034,gl))}for(let i=0;i<4;i++){const p=[];for(let k=0;k<=40;k++)p.push(V(-.98+i*.58+Math.cos(k*.9)*.045,c.y0+k*.0135,D/2+.04+Math.sin(k*.9)*.035));c.g.add(tube(p,.016,ar,160,8))}}},
  {h:1.1,c:'#b0404c',k:'muscle',deco:c=>{const m=mat('#cf6068','muscle');for(let r=0;r<4;r++){const y=c.y0+.14+r*.27;for(let i=0;i<9;i++){const x=-1.15+i*.29;if(r%2){const q=ball(.11,m,x,y,D/2,[1,1,.3]);c.g.add(q)}else c.g.add(ball(.16,m,x,y,D/2,[1.1,.6,.25]))}for(let i=0;i<6;i++)c.g.add(ball(.13,m,W/2,y,-.7+i*.28,[.3,r%2?.6:1,1.1]))}for(const x of[-.7,.2,.95])c.g.add(ball(.075,mat('#cf3346'),x,c.m+.14,D/2+.02,[1,1,.4]),ball(.085,mat('#4a68b8'),x+.18,c.m+.13,D/2+.02,[1,1,.4]))}},
  {h:.1,c:'#f7d9cf',k:'wet',deco:c=>row(c,mat('#fff0ea'),{n:24,y:c.m,sz:[.052,.03,.02]})}]);b.ticks.push(t=>{const u=t*.12%1,k=u<.7?.45+.55*Math.min(1,u/.6):u<.85?1-(u-.7)/.15*.55:.45;const y0=.91-.62;e0.scale.y=k;e0.userData.sy=(1-k)*y0});const ap=b.apart;return{...b,apart:k=>{ap(k);e0.position.y+=(1-e0.scale.y)*(.91-.62)},say4:['The lining grows, then sheds, every month','Nội mạc dày lên rồi bong ra mỗi tháng']}},
// the animal cell --------------------------------------------------------------------------------------------------------------------------------------------------
cell(){const ps=[],ti=[],op=TAU*.42;
  {const g=part(0,V(-.95,.35,.35));const m=clear('#f4a9bb',.42,{roughness:.2,clearcoat:1});g.add(shell(1.24,1.3,m,[1.1,.92,1],op));const rim=mat('#e8839c');for(const s of[-1,1]){const l=[];for(let th=-1.5;th<1.51;th+=.052)for(const r of[1.245,1.3])l.push({p:capAt(s,r,th,[1.1,.92,1],op,0).toArray(),s:.026});g.add(inst(new T.SphereGeometry(1,8,6),rim,l))}ps.push(g)}
  {const g=part(1,V(-.05,.35,.44));g.add(shell(.4,.44,mat('#8a5fc0'),[1,1,1],TAU*.3));g.add(ball(.39,mat('#b592dd'),0,0,0,[1,1,.9]),ball(.15,mat('#5a2f86'),.06,.05,.29));const po=[];for(let i=0;i<40;i++){const a=Math.acos(1-2*(i+.5)/40),b=i*2.4;po.push({p:[Math.sin(a)*Math.cos(b)*.445,Math.cos(a)*.445,Math.sin(a)*Math.sin(b)*.445],s:.02})}g.add(inst(new T.SphereGeometry(1,8,6),mat('#5a2f86'),po));for(let k=0;k<3;k++){const p=[];for(let i=0;i<=14;i++){const a=-2.2+i*.24;p.push(V(Math.cos(a)*(.55+k*.1)+Math.sin(i*1.7)*.02,Math.sin(a)*(.52+k*.09),-.05+k*.02))}const e=tube(p,.045,mat('#7fb0e6'),80,8);e.scale.z=3.4;g.add(e)}g.position.set(.05,.05,-.05);ps.push(g)}
  {const g=part(2,V(-.72,-.3,.42));const o=mat('#e8824a'),c=mat('#ffd08a');for(const[x,y,z,a]of[[-.72,-.3,.3,.5],[.8,-.42,.25,-.5],[-.55,.62,.1,-.4]]){const q=new T.Group();const s=mesh(new T.CapsuleGeometry(.12,.24,10,24,),clear('#e8824a',.72,{roughness:.4}));s.rotation.z=Math.PI/2;q.add(s);const p=[];for(let i=0;i<=18;i++)p.push(V(-.19+i*.021,(i%2?.075:-.075),0));q.add(tube(p,.022,c,140,8));q.position.set(x,y,z);q.rotation.z=a;g.add(q);ti.push(t=>q.scale.setScalar(1+.05*Math.sin(t*4+x*9)))}ps.push(g)}
  {const g=part(3,V(.55,.62,.3));const l=[];for(let i=0;i<70;i++){const a=rnd()*TAU,r=rr(.62,.8);l.push({p:[.05+Math.cos(a)*r,.05+Math.sin(a)*r*.9,rr(-.05,.3)],s:rr(.022,.032)})}g.add(inst(new T.SphereGeometry(1,8,6),mat('#2f6fb5','flat'),l),ball(.055,mat('#2f6fb5','flat'),.55,.62,.28));const go=new T.Group();for(let k=0;k<5;k++){const p=[];for(let i=0;i<=8;i++)p.push(V(-.22+i*.055,-.05*Math.sin(i/8*Math.PI)+k*.055,0));const q=tube(p,.024,mat('#f0b43c'),40,8);q.scale.z=4;go.add(q)}go.position.set(.05,-.78,.25);g.add(go);ps.push(g)}
  {const g=part(4,V(.95,.18,.35));const m=mat('#4fae6a'),e=mat('#2c7a45');for(const[x,y,z,r]of[[.95,.18,.25,.11],[-.95,.12,.3,.09],[.42,-.72,.38,.085]]){g.add(ball(r,m,x,y,z));for(let k=0;k<5;k++)g.add(ball(r*.2,e,x+Math.cos(k*1.3)*r*.62,y+Math.sin(k*1.3)*r*.62,z+r*.62))}ps.push(g)}
  const ext=new T.Group();ext.userData.part=-1;const f=[stream(ext,[V(-2,.1,.4),V(-1.35,.05,.35),V(-.7,-.05,.5)],{c:'#2f86d6',n:6,r:.04,speed:.14,glow:.4}),stream(ext,[V(.7,.2,.5),V(1.35,.35,.4),V(2,.5,.4)],{c:'#8a4fb0',n:6,r:.04,speed:.14,glow:.4})];ti.push(t=>f.forEach(q=>q(t)));
  return{parts:ps,ticks:ti,extra:[ext],dir:[0,.1,1],say4:['Sodium (blue) and potassium (purple) pass the gate','Natri (xanh) và kali (tím) qua cổng màng']}}
};
function neuron(g,s,my,nu,ticks){const so=V(-.62,.05,0);g.add(ball(.2,s,so.x,so.y,so.z,[1.1,1,.9]),ball(.085,nu,so.x+.03,so.y+.02,.14));const br=(p,d,r,n)=>{const e=p.clone().addScaledVector(d,rr(.2,.28));g.add(rod(p,e,r,s,r*.62));if(n)for(const k of[-1,1])br(e,d.clone().applyAxisAngle(V(0,0,1),k*rr(.35,.6)).applyAxisAngle(V(0,1,0),rr(-.5,.5)).normalize(),r*.6,n-1)};for(const a of[1.7,2.35,3,3.7,4.4])br(so.clone().add(V(Math.cos(a)*.15,Math.sin(a)*.15,0)),V(Math.cos(a),Math.sin(a),rr(-.25,.25)).normalize(),.055,2);const ax=[V(-.45,.05,0),V(-.1,.0,.03),V(.3,.06,0),V(.68,0,.02),V(.92,.02,0)],cu=new T.CatmullRomCurve3(ax);g.add(tube(ax,.032,s));for(let i=0;i<5;i++){const a=cu.getPointAt(.1+i*.17),b=cu.getPointAt(.1+i*.17+.135);const q=mesh(new T.CapsuleGeometry(.066,a.distanceTo(b)-.09,8,20),my,a.clone().lerp(b,.5));q.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());g.add(q)}for(const d of[-.3,-.1,.12,.3]){const e=V(1.16,d*.95+.02,rr(-.12,.12));g.add(rod(V(.9,.02,0),e,.024,s,.014),ball(.04,s,...e.toArray()))}const f=stream(g,[V(-1.1,.25,.05),so.clone().setZ(.22),...ax.map(p=>p.clone().setZ(p.z+.085)),V(1.16,.12,.08)],{c:'#fff06a',n:3,r:.045,speed:.42,glow:1.4});ticks.push(f)}

export const MICRO={tissues:4,needle:4,epidermis:5,bone:4,muscle:4,head:6,eyecoats:3,adrenal:4,blood:3,heartwall:5,vessel:3,node:4,defense:3,pleura:5,barrier:5,gut:4,kidney:4,water:3,uterus:3,cell:5};
let NAMES=null;export const setNames=f=>NAMES=f;
export function microModel(key){seed=7+key.length*31;bag=[];const b=B[key](),mats=bag,g=new T.Group();b.parts.forEach(p=>g.add(p));(b.extra||[]).forEach(p=>g.add(p));const names=NAMES(key);
  g.traverse(o=>{if(o.isInstancedMesh)o.frustumCulled=false});for(const m of mats)m.userData.k={tr:m.transparent,op:m.opacity,dw:m.depthWrite};
  const pts=L=>{g.updateMatrixWorld(true);const o=[];for(const p of L){const x=new T.Box3().setFromObject(p),a=x.min,c=x.max;for(const i of[a.x,c.x])for(const j of[a.y,c.y])for(const k of[a.z,c.z])o.push(V(i,j,k))}return o};
  let on=null;const owner=new Map();b.parts.forEach((p,i)=>p.traverse(o=>{if(o.material){const s=owner.get(o.material)||new Set();s.add(i);owner.set(o.material,s)}}));(b.extra||[]).forEach(p=>p.traverse(o=>{if(o.material)owner.set(o.material,new Set([-1]))}));
  const P=new T.Plane(V(0,0,-1),9);
  return{g,parts:b.parts.map((_,i)=>({i})),dir:b.dir,names:names.map(n=>[n.e,n.v]),say:i=>names[i].e,text:i=>names[i].ne?[names[i].ne,names[i].nv||names[i].ne]:null,near:b.near||.3,coded:false,say4:b.say4,move:'spin',points:()=>pts([...b.parts,...(b.extra||[])]),partPoints:i=>pts([b.parts[i]]),anchor:(i,q)=>b.parts[i].localToWorld(q.copy(b.parts[i].userData.a)),apart:b.apart,stage:b.stage,
    cut:b.stage?null:k=>{const x=new T.Box3().setFromObject(g);P.constant=x.max.z-(x.max.z-x.min.z)*k*.98;mats.forEach(m=>{m.clippingPlanes=k?[P]:null;m.needsUpdate=true})},
    paint:({sel})=>{for(const[m,s]of owner){const k=m.userData.k||(m.userData.k={tr:m.transparent,op:m.opacity,dw:m.depthWrite});const fade=sel>=0&&!s.has(sel);Object.assign(m,fade?{transparent:true,opacity:Math.min(k.op,.13),depthWrite:false}:{transparent:k.tr,opacity:k.op,depthWrite:k.dw});m.needsUpdate=true}},
    only:i=>{b.parts.forEach((p,k)=>p.visible=k===i);(b.extra||[]).forEach(p=>p.visible=false)},
    tick:t=>{b.ticks.forEach(f=>f(t));return !!b.still},dispose:()=>{g.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});mats.length=0}}}
useMicro(microModel);
export{V,TAU,rr,mat,clear,mesh,ball,tube,rod,inst,reset,part,rbc,B};

// ================================================================================================
// Tissue slides in 3D. One builder per family; the key is "ts_" plus the slide id.
// Same block of tissue as the flat slide, so the pattern on the slide and the shape here match.
const stripeTex=(c1,c2,dark,n=26)=>{const cv=document.createElement('canvas');cv.width=4;cv.height=n*12;const x=cv.getContext('2d');
 for(let i=0;i<n;i++){x.fillStyle=c1;x.fillRect(0,i*12,4,7);x.fillStyle=c2;x.fillRect(0,i*12+7,4,3);x.fillStyle=dark;x.fillRect(0,i*12+10,4,2)}
 const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(1,3);return tx};
const boxGeo=(w,h,d,r=.03)=>{r=Math.min(r,Math.min(w,h,d)/2.2);const sh=new T.Shape(),x=w/2-r,y=h/2-r;sh.moveTo(-x,-h/2);sh.lineTo(x,-h/2);sh.absarc(x,-y,r,-Math.PI/2,0);sh.lineTo(w/2,y);sh.absarc(x,y,r,0,Math.PI/2);sh.lineTo(-x,h/2);sh.absarc(-x,y,r,Math.PI/2,Math.PI);sh.lineTo(-w/2,-y);sh.absarc(-x,-y,r,Math.PI,Math.PI*1.5);const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:r*.4,bevelThickness:r*.4,bevelSegments:1,curveSegments:2});g.translate(0,0,-d/2);return g};
const gridList=(nx,nz,w,d,f)=>{const l=[];for(let i=0;i<nx;i++)for(let k=0;k<nz;k++){const x=(i-(nx-1)/2)*w,z=(k-(nz-1)/2)*d;const o=f(x,z,i,k);if(o)l.push(o)}return l};
const baseSlab=(y,h,c='#f6c9d2')=>mesh(new T.BoxGeometry(W,h,D),mat(c,'wet'),V(0,y-h/2,0));
// ---- epithelium: one builder for all seven --------------------------------------------------
function epi3(o){const ps=[],ticks=[];
 const cw=o.cw,ch=o.ch,y0=-.35;                       // cell width, cell height, floor of the sheet
 const nx=Math.round(W/cw)-1,nz=Math.round(D/cw)-1;
 const cellM=mat(o.col||'#f0a9b7','wet',{roughness:.34}),nucM=mat('#6b3a8f');
 const rows=o.rows||[[0,ch,1]];                        // [index, height, nucleus scale] bottom to top
 const cg=part(0,V(-W*.3,y0+ch*rows.length*.6,D/2)),ng=part(1,V(W*.22,y0+ch*.6,D/2));
 let yy=y0;const cells=[],nus=[];
 rows.forEach(([ri,h,ns],r)=>{const ww=cw*(o.spread?1+r*o.spread:1);
  const list=gridList(Math.max(2,Math.round(W/ww)-1),Math.max(2,Math.round(D/ww)-1),ww,ww,(x,z)=>({p:[x+rr(-.01,.01),yy+h/2,z+rr(-.01,.01)],s:[ww*.46,h*.46,ww*.46]}));
  cells.push(...list);
  for(const c of list)if(ns>0)nus.push({p:[c.p[0],yy+h*(o.nlow&&r===0?.3:.5),c.p[2]],s:[ww*.2,h*.3*ns,ww*.2]});
  yy+=h});
 cg.add(inst(boxGeo(1,1,1,.26),cellM,cells));ng.add(inst(new T.SphereGeometry(1,11,8),nucM,nus));ps.push(cg,ng);
 if(o.dome){const g=part(ps.length,V(0,yy+.16,D/2)),dm=mat('#e58ba0','wet');
  g.add(inst(new T.SphereGeometry(1,12,9),dm,gridList(5,3,.52,.52,(x,z)=>({p:[x,yy+.02,z],s:[.26,.2,.26]}))));ps.push(g)}
 if(o.cilia){const g=part(ps.length,V(-W*.2,yy+.3,D/2)),cm=mat('#ffd9e2','wet');const l=[];
  for(let i=0;i<70;i++)l.push({p:[rr(-W/2+.1,W/2-.1),yy+.11,rr(-D/2+.1,D/2-.1)],s:[.012,.1,.012],r:[rr(-.3,.3),0,rr(-.3,.3)]});
  const I=inst(new T.CylinderGeometry(1,.7,2,6),cm,l);g.add(I);ticks.push(t=>reset(I,(q,i)=>({...q,r:[Math.sin(t*3+i)*.34,0,Math.cos(t*2.3+i)*.2]})));ps.push(g)}
 if(o.brush){const g=part(ps.length,V(-W*.2,yy+.2,D/2)),bm=mat('#e07d93','wet');
  g.add(inst(new T.CylinderGeometry(1,1,2,6),bm,gridList(26,18,.1,.095,(x,z)=>({p:[x,yy+.05,z],s:[.016,.05,.016]}))));ps.push(g)}
 if(o.keratin){const g=part(ps.length,V(W*.18,yy+.14,D/2));
  for(let k=0;k<3;k++)g.add(mesh(new T.BoxGeometry(W*.99,.05,D*.99),mat('#f0d2b4','flat'),V(0,yy-.035+k*.055,0)));ps.push(g)}
 if(o.goblet){const g=part(ps.length,V(W*.3,y0+ch*.7,D/2)),gm=mat('#dceefb','wet',{clearcoat:.8});
  g.add(inst(new T.SphereGeometry(1,12,9),gm,[[-.8,.2],[.1,-.4],[.75,.35]].map(([x,z])=>({p:[x,y0+ch*.62,z],s:[cw*.42,ch*.34,cw*.42]}))));ps.push(g)}
 const bm=part(ps.length,V(0,y0-.03,D/2));bm.add(mesh(new T.BoxGeometry(W,.06,D),mat('#e6c9a0','flat'),V(0,y0-.03,0)));ps.push(bm);
 const ct=part(ps.length,V(W*.3,y0-.3,D/2));ct.add(baseSlab(y0-.06,.5));
 {const l=[];for(let i=0;i<9;i++)l.push({p:[rr(-1.1,1.1),rr(y0-.5,y0-.12),rr(-.7,.7)],s:[.09,.03,.09],r:[0,rr(0,3),rr(-.4,.4)]});
  ct.add(inst(new T.SphereGeometry(1,9,7),mat('#6b3a8f'),l))}
 ps.push(ct);
 return{parts:ps,ticks,dir:[.5,.42,1],near:.42}}
// ---- connective tissue ------------------------------------------------------------------------
function fibreBlock({col='#f3b9c6',n=26,r=.035,parallel=true,second=null,cells='#6b3a8f',cellS=[.1,.028,.045],nc=22}){
 const ps=[];const g0=part(0,V(-W*.28,.28,D/2)),m=mat(col,'wet');
 for(let i=0;i<n;i++){const y=rr(-.55,.55),z=rr(-D/2+.12,D/2-.12),a=parallel?rr(-.1,.1):rr(-1.4,1.4),pts=[];
  for(let k=0;k<=8;k++){const u=k/8-.5;pts.push(V(u*W*.98*Math.cos(a)+rr(-.02,.02),y+Math.sin(u*6+i)*.05,z+u*W*.8*Math.sin(a)))}
  g0.add(tube(pts,r*(.7+rnd()*.7),m,30,8))}
 ps.push(g0);
 if(second){const g=part(1,V(W*.26,-.3,D/2)),m2=mat(second.col,'nerve');
  for(let i=0;i<second.n;i++){const y=rr(-.6,.6),z=rr(-D/2+.1,D/2-.1),pts=[];
   for(let k=0;k<=10;k++){const u=k/10-.5;pts.push(V(u*W*.98,y+Math.sin(u*11+i*2)*.13,z+Math.cos(u*7+i)*.1))}
   g.add(tube(pts,second.r||.012,m2,36,6))}
  ps.push(g)}
 const gc=part(ps.length,V(0,.1,D/2)),mc=mat(cells);
 gc.add(inst(new T.SphereGeometry(1,11,8),mc,Array.from({length:nc},()=>({p:[rr(-1.15,1.15),rr(-.6,.6),rr(-.7,.7)],s:cellS,r:[0,rr(-.4,.4),rr(-.3,.3)]}))));
 ps.push(gc);
 return{parts:ps,ticks:[],dir:[.45,.35,1],near:.4}}
function fat3(){const ps=[],g=part(0,V(-W*.26,.3,D/2)),m=clear('#ffe9a8',.55,{roughness:.2,clearcoat:.9}),nm=mat('#6b3a8f'),wm=mat('#f0b6c4','wet');
 const cells=gridList(5,3,.56,.56,(x,z)=>({p:[x+rr(-.05,.05),rr(-.3,.3),z+rr(-.05,.05)],s:.26+rnd()*.05}));
 g.add(inst(new T.SphereGeometry(1,16,11),m,cells));ps.push(g);
 const gn=part(1,V(W*.24,-.2,D/2));
 gn.add(inst(new T.SphereGeometry(1,10,8),nm,cells.map(c=>{const a=rnd()*TAU,r=(c.s||.26)*.93;return{p:[c.p[0]+Math.cos(a)*r,c.p[1]+Math.sin(a)*r*.6,c.p[2]+.04],s:[.06,.035,.06]}})));ps.push(gn);
 const gw=part(2,V(0,.55,D/2));
 for(let i=0;i<14;i++){const y=rr(-.5,.5),z=rr(-.7,.7),pts=[];for(let k=0;k<=8;k++){const u=k/8-.5;pts.push(V(u*W*.95,y+Math.sin(u*9+i)*.12,z+Math.cos(u*6+i)*.12))}gw.add(tube(pts,.014,wm,28,6))}
 ps.push(gw);
 return{parts:ps,ticks:[],dir:[.4,.3,1],near:.42}}
function cart3(kind){const ps=[],mx=clear(kind==='fib'?'#f0b9c4':'#c6cbe8',kind==='fib'?.4:.34,{roughness:.12,clearcoat:1});
 const g=part(0,V(-W*.3,.42,D/2));g.add(mesh(new T.BoxGeometry(W,1.2,D),mx));ps.push(g);
 const lac=gridList(5,3,.52,.5,(x,z)=>({p:[x+rr(-.05,.05),rr(-.42,.42),z+rr(-.05,.05)]}));
 const gl=part(1,V(W*.26,-.1,D/2)),lm=clear('#ffffff',.5);
 gl.add(inst(new T.SphereGeometry(1,12,9),lm,lac.map(c=>({p:c.p,s:[.16,.12,.14]}))));ps.push(gl);
 const gc=part(2,V(0,.1,D/2)),cm=mat('#8a4fb0','wet');
 gc.add(inst(new T.SphereGeometry(1,12,9),cm,lac.flatMap(c=>rnd()>.5?[{p:[c.p[0]-.06,c.p[1],c.p[2]],s:.085}, {p:[c.p[0]+.06,c.p[1],c.p[2]],s:.085}]:[{p:c.p,s:.105}])));ps.push(gc);
 if(kind==='ela'){const ge=part(3,V(-W*.2,-.45,D/2)),em=mat('#6b4a90','nerve');
  for(let i=0;i<26;i++){const pts=[];const x0=rr(-1.1,1.1),y0=rr(-.5,.5),z0=rr(-.6,.6);
   for(let k=0;k<=6;k++){const u=k/6;pts.push(V(x0+Math.sin(u*7+i)*.22,y0+u*.3-.15,z0+Math.cos(u*6+i)*.14))}
   ge.add(tube(pts,.012,em,22,6))}
  ps.push(ge)}
 if(kind==='fib'){const gf=part(3,V(-W*.2,-.5,D/2)),fm=mat('#eb9fae','wet');
  for(let i=0;i<16;i++){const y=rr(-.55,.55),z=rr(-.7,.7),pts=[];for(let k=0;k<=8;k++){const u=k/8-.5;pts.push(V(u*W*.97,y+Math.sin(u*5+i)*.04,z))}gf.add(tube(pts,.042,fm,26,8))}
  ps.push(gf)}
 return{parts:ps,ticks:[],dir:[.42,.34,1],near:.42}}
function bone3(){const ps=[],ticks=[];
 const ringM=mat('#e8d3ae','flat'),ringM2=mat('#d8bd8e','flat'),canM=mat('#8a5a44','wet'),lacM=mat('#5a4024'),vesM=mat('#c0392b','wet');
 const g=part(0,V(-W*.3,.5,D/2));
 for(let k=1;k<=4;k++){const r=.17+k*.17;
  g.add(mesh(new T.CylinderGeometry(r,r,D*1.05,24,1,true),k%2?ringM:ringM2))}
 g.children.forEach(c=>c.rotation.x=Math.PI/2);ps.push(g);
 const gc=part(1,V(W*.08,0,D/2));const can=mesh(new T.CylinderGeometry(.13,.13,D*1.06,14),canM);can.rotation.x=Math.PI/2;gc.add(can);
 const ves=mesh(new T.CylinderGeometry(.06,.06,D*1.04,10),vesM);ves.rotation.x=Math.PI/2;gc.add(ves);ps.push(gc);
 const gl=part(2,V(-W*.1,-.55,D/2)),l=[];
 for(let k=1;k<=4;k++){const r=.17+k*.17,n=5+k*2;for(let i=0;i<n;i++){const a=i/n*TAU+k;for(const z of[-.42,0,.42])l.push({p:[Math.cos(a)*r,Math.sin(a)*r,z+rr(-.08,.08)],s:[.055,.022,.03],r:[0,0,a]})}}
 gl.add(inst(new T.SphereGeometry(1,10,8),lacM,l));ps.push(gl);
 const go=part(3,V(W*.34,.3,D/2));
 for(const[cx,cy] of [[.96,.42],[-.95,-.5]]){for(let k=1;k<=3;k++){const r=.13+k*.14,c=mesh(new T.CylinderGeometry(r,r,D*1.02,20,1,true),k%2?ringM:ringM2);c.rotation.x=Math.PI/2;c.position.set(cx,cy,0);go.add(c)}
  const c2=mesh(new T.CylinderGeometry(.1,.1,D*1.03,18),canM);c2.rotation.x=Math.PI/2;c2.position.set(cx,cy,0);go.add(c2)}
 ps.push(go);
 return{parts:ps,ticks,dir:[.18,.14,1],near:.5}}
function blood3(){const ps=[],ticks=[];
 const pl=part(0,V(-W*.3,.52,D/2));pl.add(mesh(new T.BoxGeometry(W,1.2,D),clear('#ffe2e8',.17)));ps.push(pl);
 const rm=mat('#cf4a5f','wet',{clearcoat:.5});
 const list=Array.from({length:34},()=>({p:[rr(-1.1,1.1),rr(-.5,.5),rr(-.65,.65)],s:.19+rnd()*.03,r:[rr(0,3),rr(0,3),rr(0,3)]}));
 const big=list.reduce((a,b)=>b.p[2]>a.p[2]?b:a);
 const gr=part(1,V(big.p[0],big.p[1],big.p[2]+.1));
 const I=inst(rbc(),rm,list);gr.add(I);ps.push(gr);
 ticks.push(t=>reset(I,(q,i)=>({...q,p:[q.p[0]+Math.sin(t*.6+i)*.02,q.p[1]+Math.cos(t*.5+i)*.02,q.p[2]],r:[q.r[0]+t*.1,q.r[1],q.r[2]]})));
 const gw=part(2,V(-.62,.26,.48)),wm=clear('#efe3f5',.78),nm=mat('#5e3287');
 for(const[x,y,z,kind] of [[-.62,.26,.2,'neut'],[.5,-.3,-.1,'lymph'],[.05,.45,-.4,'mono']]){
  gw.add(ball(.26,wm,x,y,z));
  if(kind==='neut')for(let k=0;k<4;k++){const a=k/4*TAU;gw.add(ball(.085,nm,x+Math.cos(a)*.1,y+Math.sin(a)*.1,z))}
  else if(kind==='lymph')gw.add(ball(.19,nm,x,y,z));
  else{gw.add(ball(.17,nm,x,y,z));gw.add(ball(.1,wm,x+.12,y+.1,z+.08))}}
 ps.push(gw);
 const pls=Array.from({length:16},()=>({p:[rr(-1.1,1.1),rr(-.5,.5),rr(-.6,.6)],s:[.05,.028,.045],r:[rr(0,3),rr(0,3),0]}));
 const pb=pls.reduce((a,b)=>b.p[2]>a.p[2]?b:a),gp=part(3,V(pb.p[0],pb.p[1],pb.p[2]+.06)),pm=mat('#9a68ad');
 gp.add(inst(new T.SphereGeometry(1,8,6),pm,pls));ps.push(gp);
 return{parts:ps,ticks,dir:[.3,.25,1],near:.42}}
function muscle3(kind){const ps=[],ticks=[];
 const tx=stripeTex(kind==='smooth'?'#eda7b4':'#e98ea2','#f6ced6','#a83a52');
 const mm=kind==='smooth'?mat('#eda7b4','muscle'):new T.MeshStandardMaterial({map:tx,roughness:.5});
 if(kind!=='smooth')bag.push(mm);
 const g=part(0,V(-W*.3,.42,D/2)),nucM=mat('#5e3287');
 const nus=[];
 if(kind==='skeletal'){const rows=[[-.42,-.4],[-.1,.1],[.3,-.3],[.52,.42],[-.46,.5],[.14,-.62]];
  for(const[y,z] of rows){const c=mesh(new T.CylinderGeometry(.17,.17,W*.98,16),mm,V(0,y,z));c.rotation.z=Math.PI/2;g.add(c);
   for(let k=0;k<4;k++)nus.push({p:[-1+k*.62+rr(-.1,.1),y+.16,z+.04],s:[.1,.03,.055]})}}
 else if(kind==='cardiac'){const rows=[[-.4,-.4],[-.05,.15],[.35,-.2],[.52,.45],[-.5,.5]];
  for(const[y,z] of rows){const c=mesh(new T.CylinderGeometry(.16,.16,W*.98,14),mm,V(0,y,z));c.rotation.z=Math.PI/2;g.add(c);
   const b=mesh(new T.CylinderGeometry(.1,.12,.5,14),mm,V(rr(-.7,.7),y+.2,z));b.rotation.z=Math.PI/3.2;g.add(b);
   nus.push({p:[rr(-.9,-.2),y,z+.05],s:[.1,.07,.07]},{p:[rr(.2,.9),y,z+.05],s:[.1,.07,.07]})}}
 else{const sp=new T.SphereGeometry(1,13,9);
  g.add(inst(sp,mm,gridList(7,5,.38,.36,(x,z)=>({p:[x+rr(-.03,.03),rr(-.45,.45),z],s:[.22,.1,.1],r:[0,0,rr(-.14,.14)]}))));
  for(let i=0;i<22;i++)nus.push({p:[rr(-1,1),rr(-.5,.5),rr(-.6,.6)],s:[.07,.03,.03]})}
 ps.push(g);
 const gn=part(1,V(W*.26,-.3,D/2));gn.add(inst(new T.SphereGeometry(1,10,8),nucM,nus));ps.push(gn);
 if(kind==='cardiac'){const gd=part(2,V(0,.62,D/2)),dm=mat('#8a2b46','flat');
  const l=[];for(const x of[-.75,-.1,.6])for(const[y,z] of [[-.4,-.4],[-.05,.15],[.35,-.2],[.52,.45],[-.5,.5]])l.push({p:[x+rr(-.1,.1),y,z],s:[.02,.19,.19]});
  gd.add(inst(new T.BoxGeometry(1,1,1),dm,l));ps.push(gd)}
 return{parts:ps,ticks,dir:kind==='smooth'?[.4,.3,1]:[.3,.28,1],near:.42}}
function nerve3(){const ps=[],ticks=[];
 const s=mat('#d4aee0','nerve'),my=mat('#f7efdc','nerve'),nu=mat('#4a2c6b'),as=mat('#8fc3d2','nerve');
 const g=part(0,V(-W*.3,.5,D/2));neuron(g,s,my,nu,ticks,1);ps.push(g);
 const gn=part(1,V(-.3,-.1,D/2));gn.add(ball(.085,nu,-.59,.07,.14));ps.push(gn);
 const gg=part(2,V(W*.3,-.45,D/2));
 for(const[x,y] of [[.3,.45],[.8,-.4],[-.2,-.55],[1,.3]]){gg.add(ball(.085,as,x,y,-.2));
  for(let k=0;k<7;k++){const a=k/7*TAU;gg.add(rod(V(x,y,-.2),V(x+Math.cos(a)*.24,y+Math.sin(a)*.24,-.2+rr(-.1,.1)),.012,as))}}
 ps.push(gg);
 return{parts:ps,ticks,dir:[.2,.2,1],near:.45}}
Object.assign(B,{
 ts_squamous:()=>epi3({cw:.42,ch:.1,col:'#f3b9c6'}),
 ts_cuboid:()=>epi3({cw:.3,ch:.28}),
 ts_column:()=>epi3({cw:.26,ch:.6,nlow:1,brush:1,goblet:1}),
 ts_pseudo:()=>epi3({cw:.24,ch:.62,nlow:1,cilia:1,goblet:1}),
 ts_stratsq:()=>epi3({cw:.26,ch:.2,rows:[[0,.24,1],[1,.2,1],[2,.16,.8],[3,.12,.6],[4,.09,.5]],spread:.12}),
 ts_keratin:()=>epi3({cw:.26,ch:.2,rows:[[0,.24,1],[1,.2,1],[2,.16,.8],[3,.12,.5],[4,.09,0]],spread:.12,keratin:1}),
 ts_transit:()=>epi3({cw:.28,ch:.24,rows:[[0,.26,1],[1,.22,1]],dome:1}),
 ts_areolar:()=>fibreBlock({n:22,r:.03,parallel:false,second:{col:'#6b4a90',n:16,r:.011},nc:20}),
 ts_adipose:fat3,
 ts_densereg:()=>fibreBlock({n:30,r:.05,parallel:true,nc:26,cellS:[.11,.02,.035]}),
 ts_denseirr:()=>fibreBlock({n:34,r:.045,parallel:false,nc:22}),
 ts_reticular:()=>fibreBlock({col:'#8a6a9a',n:40,r:.013,parallel:false,cells:'#5e3287',cellS:[.07,.07,.07],nc:34}),
 ts_hyaline:()=>cart3('hya'),ts_elastic:()=>cart3('ela'),ts_fibrocart:()=>cart3('fib'),
 ts_bone:bone3,ts_blood:blood3,
 ts_skeletal:()=>muscle3('skeletal'),ts_cardiac:()=>muscle3('cardiac'),ts_smooth:()=>muscle3('smooth'),
 ts_nervous:nerve3});
Object.assign(MICRO,{ts_squamous:4,ts_cuboid:4,ts_column:6,ts_pseudo:6,ts_stratsq:4,ts_keratin:5,ts_transit:5,
 ts_areolar:3,ts_adipose:3,ts_densereg:2,ts_denseirr:2,ts_reticular:2,
 ts_hyaline:3,ts_elastic:4,ts_fibrocart:4,ts_bone:4,ts_blood:4,
 ts_skeletal:2,ts_cardiac:3,ts_smooth:2,ts_nervous:3});

// ---- the cells of a blood smear, one cell each, big ------------------------------------------
const bcGrains=(g,n,r,col,sz)=>{const l=[];for(let i=0;i<n;i++){const a=rnd()*TAU,b=Math.acos(rr(-1,1)),d=Math.cbrt(rnd())*r;
 l.push({p:[Math.sin(b)*Math.cos(a)*d,Math.cos(b)*d,Math.sin(b)*Math.sin(a)*d],s:sz*(.7+rnd()*.6)})}
 g.add(inst(new T.SphereGeometry(1,10,8),mat(col,'wet'),l))};
const lobe=(g,m,pts,r)=>{pts.forEach((p,i)=>{g.add(ball(r,m,...p));if(i)g.add(rod(V(...pts[i-1]),V(...p),r*.3,m))})};
function bcell(kind){const ps=[],ticks=[];
 const cyM=clear(kind==='rbc'?'#d2485d':kind==='lymph'?'#cfe2f6':kind==='mono'?'#dde3f0':'#f3e6f6',kind==='rbc'?.95:.42,{roughness:.25,clearcoat:.8});
 const nuM=mat('#5e3287'),nu2=mat('#3b2152');
 if(kind==='rbc'){const g=part(0,V(0,.9,.6));const geo=rbc();const m=mesh(geo,mat('#d2485d','wet',{clearcoat:.6}));m.scale.setScalar(1.5);g.add(m);ps.push(g);
  const g2=part(1,V(.1,-.75,.7));const dip=mesh(new T.CircleGeometry(.42,30),mat('#f0a8b2','wet'));dip.position.set(0,.001,0);dip.rotation.x=-Math.PI/2;g2.add(dip);
  const dip2=dip.clone();dip2.position.y=-.001;dip2.rotation.x=Math.PI/2;g2.add(dip2);ps.push(g2);
  return{parts:ps,ticks,dir:[.3,.7,1],near:.5}}
 if(kind==='plate'){const g=part(0,V(0,.7,.6)),m=mat('#9a68ad','wet');
  for(let i=0;i<6;i++){const a=i/6*TAU,d=.34;const b=ball(.2+rnd()*.08,m,Math.cos(a)*d+rr(-.1,.1),rr(-.12,.12),Math.sin(a)*d+rr(-.1,.1));b.scale.set(1,.5,1);g.add(b)}
  ps.push(g);const g2=part(1,V(.6,-.55,.5));bcGrains(g2,16,.5,'#5e3287',.055);ps.push(g2);
  return{parts:ps,ticks,dir:[.25,.6,1],near:.55}}
 const g=part(0,V(-.95,.75,.5));g.add(ball(1,cyM,0,0,0));ps.push(g);
 const gn=part(1,V(.95,.55,.5));
 if(kind==='neut')lobe(gn,nuM,[[-.42,.3,.1],[.05,.52,-.2],[.46,.05,.15],[.12,-.45,-.1]],.3);
 else if(kind==='eos')lobe(gn,nuM,[[-.45,.25,.05],[.45,-.25,-.05]],.42);
 else if(kind==='baso')lobe(gn,nuM,[[-.4,.2,.1],[.4,-.2,-.1]],.4);
 else if(kind==='lymph')gn.add(ball(.78,nuM,0,0,0));
 else{const arc=[];for(let i=0;i<9;i++){const a=(-.72+i*.18)*Math.PI;arc.push([Math.cos(a)*.46+.18,Math.sin(a)*.5,rr(-.04,.04)])}
  arc.forEach((p,i)=>{gn.add(ball(.3,nuM,...p));if(i)gn.add(rod(V(...arc[i-1]),V(...p),.29,nuM))})}
 ps.push(gn);
 const gg=part(2,V(.2,-.95,.6));
 if(kind==='neut')bcGrains(gg,120,.92,'#c9a0c4',.045);
 else if(kind==='eos')bcGrains(gg,70,.92,'#e8743f',.1);
 else if(kind==='baso')bcGrains(gg,80,.95,'#3b2152',.12);
 else if(kind==='lymph')bcGrains(gg,18,.94,'#8fb8de',.04);
 else bcGrains(gg,34,.95,'#b9c4da',.045);
 ps.push(gg);
 return{parts:ps,ticks,dir:[.35,.4,1],near:.5}}
Object.assign(B,{bc_rbc:()=>bcell('rbc'),bc_neut:()=>bcell('neut'),bc_lymph:()=>bcell('lymph'),
 bc_mono:()=>bcell('mono'),bc_eos:()=>bcell('eos'),bc_baso:()=>bcell('baso'),bc_plate:()=>bcell('plate')});
Object.assign(MICRO,{bc_rbc:2,bc_neut:3,bc_lymph:3,bc_mono:3,bc_eos:3,bc_baso:3,bc_plate:2});
