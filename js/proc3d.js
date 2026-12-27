// 3D models that act out a process one step at a time: muscle contraction, action potential, synapse, nephron.
// Each builder returns parts (same order as the list in data-process.js) and stage(n), which moves the model to step n.
import * as T from 'three';
import {V,TAU,rr,mat,clear,mesh,ball,tube,rod,inst,reset,part,rbc,B,MICRO} from './micro.js';
import {stream} from './viewer.js';
const {clamp,lerp}=T.MathUtils,ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
// Values that glide toward their target for the current step.
const mover=o=>{const v={...o},to={...o};return{v,to,set:n=>Object.assign(to,n),step:()=>{for(const k in to)v[k]+=(to[k]-v[k])*.07},jump:()=>Object.assign(v,to)}};
const dot=(c,o={})=>mat(c,'flat',{emissive:c,emissiveIntensity:.3,...o});
const SPH=new T.SphereGeometry(1,12,9),sph=()=>SPH.clone();
// A cloud of small balls placed by a function of (index, time).
const cloud=(g,n,m,s,f)=>{const I=inst(sph(),m,Array.from({length:n},()=>({p:[0,0,0],s})));g.add(I);return t=>reset(I,(_,i)=>f(i,t))};
const seq=n=>Array.from({length:n},()=>[Math.random(),Math.random(),Math.random()]);
// Shared driver: ticks run on the viewer clock; when motion is paused a step still jumps to its end picture.
const drive=(m,frame,onStage)=>{let n=0,t0=0,last=0;return{ticks:[t=>{last=t;m.step();frame(t,n,t-t0)}],stage:(k,still)=>{n=k;t0=last;m.set(onStage(k));if(still){m.jump();frame(last,n,1.35)}}}};
const glowOn=(parts,on,t)=>parts.forEach((p,i)=>p.traverse(o=>{const e=o.material?.emissive;if(!e||o.isInstancedMesh)return;o.material.userData.e0??=[e.getHex(),o.material.emissiveIntensity];const[h,k]=o.material.userData.e0;if(on.includes(i)){e.set('#ff9a3a');o.material.emissiveIntensity=.3+.18*Math.sin(t*3.2)}else{e.setHex(h);o.material.emissiveIntensity=k}}));
// a strip of lipid membrane: two rows of heads with tails between, leaving gaps for the channels
const membrane=(g,w,d,y,gaps,head='#e8a75c')=>{const l=[],tl=[];const st=.125;for(let x=-w/2;x<=w/2+.001;x+=st)for(let z=-d/2;z<=d/2+.001;z+=st){if(gaps.some(q=>Math.hypot(x-q[0],z-(q[2]||0))<q[1]))continue;for(const s of[-1,1]){l.push({p:[x,y+s*.13,z],s:.06});tl.push({p:[x,y+s*.055,z],s:[.018,.06,.018]})}}g.add(inst(sph(),mat(head),l),inst(sph(),mat('#f3dcae'),tl))};
// a channel protein: two halves that move apart when it opens
const channel=(g,x,y,z,c,h=.27,r=.17)=>{const m=mat(c),hs=[-1,1].map(s=>{const q=mesh(new T.CapsuleGeometry(r*.62,h*1.1,8,20),m,V(x+s*r*.62,y,z));q.userData.s=s;g.add(q);return q});return k=>hs.forEach(q=>q.position.x=x+q.userData.s*(r*.55+k*.09))};

Object.assign(B,{
// 1. muscle contraction ------------------------------------------------------------------------------
sarco(){const P=[V(-1.2,1.62,.3),V(1.45,.98,.45),V(.2,.35,.32),V(1.2,.28,.05),V(-.75,.15,.12),V(1.55,-.5,.2),V(-.52,-.72,.26),V(1.45,-1.35,.3)].map((a,i)=>part(i,a));
  const [nerve,skin,tt,sr,ca,actin,tropo,myo]=P,m=mover({ca:0,open:0,up:0,bend:0,sl:0,atp:0}),fl=[];
  // nerve ending with vesicles
  nerve.add(mesh(new T.CapsuleGeometry(.2,.7,10,24),mat('#eec28d','nerve'),V(-1.2,2.05,0)),ball(.42,clear('#eec28d',.42),-1.2,1.45,0,[1.25,.62,1]));nerve.add(inst(sph(),mat('#8a4fb0'),Array.from({length:14},()=>({p:[-1.2+rr(-.36,.36),1.42+rr(-.12,.13),rr(-.26,.26)],s:.062}))));
  const A=seq(20),ach=cloud(nerve,20,dot('#8a4fb0'),.032,(i,t)=>{const a=A[i],u=(a[0]+t*.55)%1;return{p:[-1.2+(a[1]-.5)*.8,1.18-u*.2,(a[2]-.5)*.55],s:.032*ON.ach}});const ON={ach:0,ap:0};
  // sarcolemma, T-tubule
  skin.add(mesh(new T.BoxGeometry(3.5,.09,1.05),mat('#d98a7c'),V(0,.9,0)));for(let i=0;i<6;i++)skin.add(ball(.055,mat('#3f7fc4'),-1.5+i*.13,.965,.1+.12*(i%2)));
  tt.add(tube([V(0,.9,.3),V(0,.6,.3),V(0,.1,.28),V(0,-.12,.2)],.075,mat('#d98a7c')),mesh(new T.TorusGeometry(.085,.03,10,24),mat('#b85f52'),V(0,.955,.3)));tt.children[1].rotation.x=Math.PI/2;
  const ap=[stream(skin,[V(-1.2,.99,.32),V(-.6,.99,.34),V(-.05,.99,.33),V(.8,.99,.34),V(1.7,.99,.32)],{c:'#fff06a',n:5,r:.05,speed:.42,glow:1.6}),stream(tt,[V(-.7,.99,.34),V(-.03,.97,.34),V(0,.6,.42),V(0,.1,.4),V(0,-.12,.3)],{c:'#fff06a',n:4,r:.045,speed:.42,glow:1.6})];
  const apO=[skin.children.at(-1),tt.children.at(-1)];
  // sarcoplasmic reticulum: two sacs beside the tubule
  for(const s of[-1,1]){const c=clear('#7fc6b8',.5);sr.add(mesh(new T.CapsuleGeometry(.17,.42,8,20),c,V(s*.32,.28,.06)));for(const y of[.13,.43]){const q=mesh(new T.CapsuleGeometry(.1,.95,8,20),c,V(s*1.0,y,.0));q.rotation.z=Math.PI/2;sr.add(q)}}
  const C=seq(34),sites=[-1.27,-.77,-.27,.23,.73,1.23];
  const caf=cloud(ca,34,dot('#f2c230'),.045,(i,t)=>{const a=C[i],s=i%2?1:-1,k=ease(m.v.ca*1.9-a[0]*.9),hx=s*(.26+a[1]*1.1),hy=.28+(a[2]-.5)*.3,sx=sites[i%6]+m.v.sl+(a[1]-.5)*(i<12?.05:.5),sy=i<12?-.52:-.35+(a[2]-.5)*.55;const w=.02*Math.sin(t*2+i);return{p:[lerp(hx,sx,k)+w,lerp(hy,sy,k)+Math.sin(k*Math.PI)*.05+w,lerp(.02,i<12?.24:.3,k)],s:.045}});
  // thin filament: two strands of beads, with the Z disc at the left
  const am=mat('#4f8fd6'),bl=[],st=[];for(let i=0;i<64;i++){const x=-1.72+i*.055,a=i*.42;for(const s of[0,Math.PI])bl.push({p:[x,-.62+Math.sin(a+s)*.062,Math.cos(a+s)*.062],s:.062})}for(let i=0;i<13;i++)st.push({p:[-1.55+i*.25,-.725,.045],s:.032});
  actin.add(inst(sph(),am,bl),mesh(new T.CylinderGeometry(.42,.42,.07,36),mat('#5a3a86'),V(-1.78,-.62,0)));actin.children[1].rotation.z=Math.PI/2;const sm=dot('#ff5a3c'),site=inst(sph(),sm,st);actin.add(site);
  const rope=new T.Group();for(const z of[.0]){const p=[];for(let i=0;i<=60;i++)p.push(V(-1.7+i*.058,-.73+Math.sin(i*.5)*.012,.085+z));rope.add(tube(p,.026,mat('#e6b23a'),200,8))}tropo.add(rope);const tn=mat('#7a4bb0');for(const x of sites)tropo.add(ball(.062,tn,x,-.66,.13,[1.25,1,1]),ball(.045,tn,x+.09,-.68,.13));
  // thick filament with heads
  const mm=mat('#d9435a');const bar=mesh(new T.CapsuleGeometry(.11,2.7,10,24),mm,V(.55,-1.32,0));bar.rotation.z=Math.PI/2;myo.add(bar);const heads=[-.62,-.12,.38,.88,1.38].map((x,i)=>{const h=new T.Group();h.position.set(x,-1.24,.05);h.add(rod(V(0,0,0),V(0,.3,0),.035,mm),ball(.095,mm,0,.36,.0,[.85,1.15,.85]));const p=ball(.045,dot('#38b26a'),.11,.36,.06);h.add(p);h.userData.p=p;myo.add(h);return h});
  const d=drive(m,(t,n,u)=>{ON.ach=n===0?1:0;ach(t);apO.forEach(o=>o.visible=n===1);ap.forEach(f=>f(t));let{bend,up,sl}=m.v;
    if(n===5){const c=(u%3.4)/3.4,k=c<.5?ease(c/.5):c<.82?1:1-ease((c-.82)/.18);bend=k;up=c<.82?1:1-Math.sin((c-.82)/.18*Math.PI)*.7;sl=.34*k}
    if(n===7)sl*=1;m.v.sl=sl;caf(t);actin.position.x=tropo.position.x=sl;rope.position.set(0,.075*m.v.open,-.02+.06*m.v.open);site.visible=m.v.open>.35;
    heads.forEach((h,i)=>{h.rotation.z=lerp(.5,-.42,bend);h.scale.y=lerp(.82,1.36,up)*(1+.06*Math.abs(lerp(.5,-.42,bend)));h.userData.p.visible=m.v.atp>.4});
    glowOn(P,[[0],[1,2],[3],[6],[7],[7,5],[7],[3]][n],t)},
    k=>[{ca:0,open:0,up:0,bend:0,sl:0,atp:0},{ca:0,open:0,up:0,bend:0,sl:0,atp:0},{ca:1,open:0,up:0,bend:0,sl:0,atp:0},{ca:1,open:1,up:0,bend:0,sl:0,atp:0},{ca:1,open:1,up:1,bend:0,sl:0,atp:0},{ca:1,open:1,up:1,bend:1,sl:.34,atp:0},{ca:1,open:1,up:0,bend:0,sl:.34,atp:1},{ca:0,open:0,up:0,bend:0,sl:0,atp:0}][k]);
  d.stage(0,1);return{parts:P,...d,still:true,dir:[.12,.1,1],say4:['The model repeats this step. Tap Next for the next one.','Mô hình lặp lại bước này. Bấm Tiếp để sang bước sau.']}},

// 2. action potential --------------------------------------------------------------------------------
axonap(){const P=[V(-1.26,1.6,.12),V(0,1.52,.09),V(1.6,.12,.42),V(-.9,.3,.3),V(.15,-.3,.3),V(1.02,.36,.32),V(-1.45,.85,.3),V(-1.4,-.8,.3)].map((a,i)=>part(i,a));
  const [my,node,mem,na,k,pump,nai,ki]=P,m=mover({na:0,k:0,plug:0,mix:0});
  // the whole axon, small, on top
  const ax=mat('#efc08a','nerve'),sh=mat('#f6ead6');node.add(rod(V(-1.75,1.5,0),V(1.75,1.5,0),.075,ax));for(let i=0;i<4;i++){const q=mesh(new T.CapsuleGeometry(.17,.36,10,24),sh,V(-1.26+i*.84,1.5,0));q.rotation.z=Math.PI/2;my.add(q)}
  const nodes=[-1.68,-.84,0,.84,1.68],spark=ball(.13,dot('#ffe23f',{emissiveIntensity:1.3}),0,1.5,0);node.add(spark);
  membrane(mem,3.5,.9,0,[[-.9,.27],[.15,.27],[1.05,.3]]);
  const nG=channel(na,-.9,0,0,'#3f7fc4'),kG=channel(k,.15,0,0,'#d9604a');const plug=ball(.105,mat('#23406b'),-.9,-.36,.02);na.add(plug);
  const pb=mat('#5aa35a'),pu=[-1,1].map(s=>{const q=ball(.2,pb,1.05+s*.11,0,0,[.8,1.55,1]);pump.add(q);return q});
  const N=seq(34),Kk=seq(28);const cl=(g,n,A,c,side)=>cloud(g,n,dot(c),.05,(i,t)=>{const a=A[i],cross=i<n*.3,s=side*(cross?lerp(1,-1,ease(m.v.mix*1.6-(i%5)*.12)):1);return{p:[-1.65+a[0]*3.3+.03*Math.sin(t+i),s*(.32+a[1]*.72)+.03*Math.cos(t*1.2+i),(a[2]-.5)*.8],s:cross&&Math.abs(s)<.6?.0001:.05}});
  const f1=cl(nai,34,N,'#2f86d6',1),f2=cl(ki,28,Kk,'#e0503f',-1);
  const s=[stream(nai,[V(-1.2,.85,.2),V(-.95,.45,.05),V(-.9,0,.02),V(-.85,-.45,.05),V(-.6,-.85,.2)],{c:'#2f86d6',n:9,r:.055,speed:.5,glow:.6}),stream(ki,[V(-.1,-.85,.2),V(.1,-.45,.05),V(.15,0,.02),V(.2,.45,.05),V(.45,.85,.2)],{c:'#e0503f',n:8,r:.055,speed:.42,glow:.6}),stream(nai,[V(.85,-.8,.25),V(.98,-.4,.2),V(1.0,0,.24),V(1.02,.42,.2),V(.95,.8,.25)],{c:'#2f86d6',n:3,r:.055,speed:.22,glow:.6}),stream(ki,[V(1.35,.8,.25),V(1.16,.42,.2),V(1.13,0,.24),V(1.12,-.4,.2),V(1.3,-.8,.25)],{c:'#e0503f',n:2,r:.055,speed:.22,glow:.6})];
  const so=[nai.children[1],ki.children[1],nai.children[2],ki.children[2]];
  const d=drive(m,(t,n,u)=>{f1(t);f2(t);s.forEach(f=>f(t));so[0].visible=n===2||n===1;so[1].visible=n===3||n===4;so[2].visible=so[3].visible=n===0||n===5;nG(n===1?.35+.25*Math.sin(t*4):m.v.na);kG(m.v.k);plug.position.y=lerp(-.42,-.2,m.v.plug);pu.forEach((q,i)=>q.rotation.z=(i?1:-1)*.16*Math.sin(t*2.2)*(n===0||n===5?1:0));
    const j=n===6?Math.floor(t*2.6)%5:n===1||n===2?0:-1;spark.visible=j>=0;if(j>=0){spark.position.x=nodes[j];spark.scale.setScalar(n===6?.7+.6*Math.sin((t*2.6%1)*Math.PI):1)}
    glowOn(P,[[5],[3],[3],[4],[4],[5],[1]][n],t)},
    k=>[{na:0,k:0,plug:0,mix:0},{na:.4,k:0,plug:0,mix:0},{na:1,k:0,plug:0,mix:.6},{na:1,k:1,plug:1,mix:.8},{na:0,k:.7,plug:0,mix:.8},{na:0,k:0,plug:0,mix:0},{na:0,k:0,plug:0,mix:0}][k]);
  d.stage(0,1);return{parts:P,...d,still:true,dir:[.16,.14,1],say4:['Blue balls are sodium, red balls are potassium.','Bi xanh là natri, bi đỏ là kali.']}},

// 3. synapse ------------------------------------------------------------------------------------------
synap(){const P=[V(-.62,1.05,.5),V(.05,.95,.25),V(.95,.42,.3),V(-1.25,-.13,.45),V(-.28,-.38,.45),V(-.98,.2,.42),V(1.25,-.72,.4)].map((a,i)=>part(i,a));
  const [term,ves,cac,cleft,rec,re,next]=P,m=mover({near:0,open:0,rec:0});
  const tm=clear('#eec28d',.4);term.add(mesh(new T.CapsuleGeometry(.3,.8,10,28),tm,V(0,1.75,0)));{const pr=[[0,1.35],[.36,1.28],[.95,1.0],[1.2,.6],[1.12,.28],[.9,.17],[0,.15]].map(q=>new T.Vector2(...q));term.add(mesh(new T.LatheGeometry(new T.SplineCurve(pr).getPoints(40),48),tm))}for(const[x,y]of[[-.6,.95],[.55,1.0]]){const q=mesh(new T.CapsuleGeometry(.08,.22,8,16),mat('#d2523f'),V(x,y,-.25));q.rotation.z=1;term.add(q)}
  membrane(next,2.9,1.2,-.62,[[-.55,.2],[.05,.2],[.6,.2]],'#c98fb4');next.add(mesh(new T.BoxGeometry(3,.5,1.3),clear('#c98fb4',.35),V(0,-1.05,0)));
  const cg=channel(cac,.95,.24,.12,'#d99a12',.16,.12),rg=[-.55,.05,.6].map(x=>channel(rec,x,-.6,0,'#1f9488',.24,.16));
  const rp=mat('#8a4fb0');re.add(mesh(new T.CapsuleGeometry(.09,.16,8,18),rp,V(-.98,.22,.12)),mesh(new T.CapsuleGeometry(.09,.16,8,18),rp,V(-.8,.22,.12)));
  cleft.add(mesh(new T.BoxGeometry(2.9,.42,1.2),clear('#9fd6f2',.22),V(0,-.17,0)));
  const Vv=[[-.45,.75,.2],[.05,.95,.1],[.45,.8,.2],[-.15,.6,.3],[.3,.55,.3],[-.6,.5,.1]].map((p,i)=>{const g=new T.Group();g.add(ball(.13,clear('#8fc7e8',.55)));g.add(inst(sph(),dot('#e2406c'),Array.from({length:7},()=>({p:[rr(-.06,.06),rr(-.06,.06),rr(-.06,.06)],s:.03}))));ves.add(g);g.userData.p=p;return g});
  const A=seq(36),nt=cloud(cleft,36,dot('#e2406c'),.034,(i,t)=>{const a=A[i],x0=[-.45,-.15,.3][i%3],x1=[-.55,.05,.6][i%3];if(!ON.nt)return{p:[0,0,0],s:.0001};if(ON.nt===1){const u=(a[0]+t*.38)%1;return{p:[lerp(x0,x1,u)+(a[1]-.5)*.35,lerp(.12,-.36,u),(a[2]-.5)*.6],s:.034}}if(ON.nt===2)return{p:[x1+(a[1]-.5)*.22+.01*Math.sin(t*5+i),-.33+(a[2]-.5)*.05,(a[0]-.5)*.2+.1],s:i<18?.034:.0001};const u=(a[0]+t*.3)%1;return{p:[lerp(x1,-.89,ease(u)),lerp(-.3,.34,u*u),lerp((a[2]-.5)*.5,.12,u)],s:.034}});const ON={nt:0};
  const ap=stream(term,[V(0,2.4,.32),V(0,1.7,.34),V(.4,1.15,.7),V(.9,.6,.5),V(1,.3,.3)],{c:'#fff06a',n:4,r:.055,speed:.45,glow:1.5}),apo=term.children.at(-1),cs=stream(cac,[V(1.35,-.1,.2),V(1.0,-.02,.14),V(.95,.24,.12),V(.85,.5,.15),V(.4,.62,.3)],{c:'#f2c230',n:7,r:.045,speed:.4,glow:.8}),cso=cac.children.at(-1),ns=[-.55,.05,.6].map(x=>stream(rec,[V(x+.18,-.2,.2),V(x,-.4,.05),V(x,-.62,.02),V(x-.05,-.95,.1),V(x-.2,-1.15,.2)],{c:'#2f86d6',n:5,r:.045,speed:.42,glow:.6})),no=rec.children.slice(-3);
  const d=drive(m,(t,n)=>{ON.nt=n===2?1:n===3?2:n===4?3:0;ap(t);cs(t);ns.forEach(f=>f(t));nt(t);apo.visible=n===0;cso.visible=n===1;no.forEach(o=>o.visible=n===3);cg(m.v.open);rg.forEach(f=>f(m.v.rec));Vv.forEach((g,i)=>{const p=g.userData.p,k=[0,3,4].includes(i)?m.v.near:0,x=[-.45,0,0,-.15,.3][i]??0;g.position.set(lerp(p[0],x,k)+.012*Math.sin(t*1.5+i),lerp(p[1],n===2?.2+.12*Math.abs(Math.sin(t*1.2+i)):.3,k),p[2])});
    glowOn(P,[[0],[2],[1],[4],[5]][n],t)},
    k=>[{near:0,open:0,rec:0},{near:.6,open:1,rec:0},{near:1,open:0,rec:0},{near:.2,open:0,rec:1},{near:0,open:0,rec:0}][k]);
  d.stage(0,1);return{parts:P,...d,still:true,dir:[.14,.12,1],say4:['Pink balls are the transmitter, yellow is calcium, blue is sodium.','Bi hồng là chất dẫn truyền, vàng là canxi, xanh là natri.']}},

// 4. nephron ------------------------------------------------------------------------------------------
nephro(){const P=[V(-1.45,1.62,.12),V(-.92,1.25,.42),V(-.82,.9,.12),V(.05,1.47,.12),V(-.01,-.7,.06),V(.22,-.6,.08),V(.66,1.32,.14),V(1.3,-.4,.12),V(-.47,-.35,-.17)].map((a,i)=>part(i,a));
  const [art,glo,cap,pct,dl,al,dct,cd,vr]=P,m=mover({x:0});
  const red=mat('#d2324a'),y=c=>clear(c,.55,{side:T.DoubleSide});
  art.add(tube([V(-2,1.75,0),V(-1.6,1.65,.02),V(-1.12,1.42,.05)],.085,red),tube([V(-1.12,1.12,-.05),V(-1.55,.95,-.05),V(-1.8,.7,-.08)],.06,red));
  {const p=[];for(let i=0;i<=90;i++){const u=i/90,a=u*TAU*5.3,r=.24*Math.sin(u*Math.PI)**.5*(.72+.28*Math.sin(i*1.1));p.push(V(-.92+Math.cos(a)*r,1.27+(.5-u)*.42,Math.sin(a)*r))}glo.add(tube(p,.045,red,340,9))}
  {const g=new T.SphereGeometry(.4,40,28,0,TAU,.0,Math.PI*.86);const q=mesh(g,clear('#f0cf6e',.38),V(-.92,1.27,0));q.rotation.z=Math.PI/2+.0;cap.add(q)}
  const pp=[V(-.55,1.27,0),V(-.35,1.45,.1),V(-.15,1.22,.16),V(.05,1.45,.05),V(.2,1.2,-.05),V(.02,1.0,-.1),V(-.2,.92,.05),V(-.12,.72,.1),V(0,.5,.05),V(.02,.25,0)];pct.add(tube(pp,.1,y('#f2b84a'),160,16));
  const pd=[V(.02,.25,0),V(.0,-.2,0),V(-.02,-.8,0),V(.0,-1.35,0),V(.09,-1.55,0)],pa=[V(.09,-1.55,0),V(.2,-1.35,0),V(.22,-.8,0),V(.24,-.1,0),V(.3,.45,0),V(.4,.8,.02)];dl.add(tube(pd,.055,y('#f6d47a'),80,14));al.add(tube(pa,.075,y('#e08a4a'),100,14));
  const px=[V(.4,.8,.02),V(.5,1.05,.1),V(.65,1.3,.1),V(.82,1.05,.05),V(.98,1.3,0),V(1.15,1.2,0),V(1.25,1.0,0)],pc=[V(1.25,1.0,0),V(1.3,.6,0),V(1.3,0,0),V(1.28,-.8,0),V(1.24,-1.7,0)];dct.add(tube(px,.085,y('#d9a441'),120,14));cd.add(tube(pc,.12,y('#e8c15a'),100,16),tube([V(1.85,1.35,-.02),V(1.55,1.2,0),V(1.32,.95,0)],.07,y('#d9a441')));
  const pv=[V(-1.8,.7,-.08),V(-1.1,.55,-.3),V(-.5,.75,-.28),V(-.45,.1,-.22),V(-.5,-.8,-.2),V(-.25,-1.72,-.18),V(.5,-1.72,-.18),V(.7,-.8,-.2),V(.72,.2,-.22),V(.9,.72,-.3),V(1.9,.72,-.3)];vr.add(tube(pv,.055,mat('#8a5fb8'),240,12));
  const path=[V(-1.1,1.27,.3),...pp,...pd.slice(1),...pa.slice(1),...px.slice(1),...pc.slice(1)],L=(()=>{const c=new T.CatmullRomCurve3(path,false,'centripetal'),tot=c.getLength(),at=q=>{let b=0,bd=9;for(let i=0;i<=600;i++){const p=c.getPointAt(i/600),d=p.distanceTo(q);if(d<bd){bd=d;b=i/600}}return b};return[at(pp[0]),at(pp.at(-1)),at(pd.at(-1)),at(pa.at(-1)),at(px.at(-1)),1]})();
  const bl=stream(art,[V(-2,1.75,.02),V(-1.6,1.65,.04),V(-1.12,1.42,.08),V(-.8,1.4,.24),V(-1.02,1.24,.26),V(-.8,1.12,.22),V(-1.12,1.12,-.02),V(-1.55,.95,-.02),V(-1.8,.7,-.05)],{c:'#ff5a6e',n:16,r:.045,speed:.16,glow:.5});
  const end=[0,L[0],L[1],L[2],L[3],L[4],1,1],flow=stream(cd,path,{c:'#ffd02e',n:46,r:.036,speed:.05,glow:.7}),fo=cd.children.at(-1);
  const out=(g,a,c,n=6,r=.036)=>{const f=a.map(([p,q],i)=>stream(g,[p,p.clone().lerp(q,.5).add(V(0,.03,.1)),q],{c,n,r,speed:.35,glow:.7}));return{t:t=>f.forEach(x=>x(t)),o:g.children.slice(-a.length)}};
  const X={fil:out(cap,[[V(-1.05,1.35,.22),V(-.72,1.52,.3)],[V(-.9,1.2,.26),V(-.6,1.32,.3)],[V(-1.0,1.12,.22),V(-.68,1.05,.3)]],'#ffd02e'),pNa:out(pct,[[pp[2],V(-.2,.86,-.25)],[pp[4],V(.5,.9,-.2)],[pp[7],V(-.45,.6,-.2)]],'#b06ad9'),pW:out(pct,[[pp[1],V(-.5,1.62,.1)],[pp[3],V(.15,1.68,.1)],[pp[6],V(-.45,.98,.1)]],'#4aa8ff'),dW:out(dl,[-.05,-.55,-1.05].map(q=>[V(0,q,0),V(-.42,q-.05,0)]),'#4aa8ff'),aS:out(al,[-1.05,-.5,.05].map(q=>[V(.22,q,0),V(.62,q+.05,0)]),'#b06ad9'),dS:out(dct,[[px[2],V(.7,1.66,.1)],[px[4],V(1.05,1.66,.1)]],'#b06ad9'),cW:out(cd,[.4,-.2,-.8,-1.3].map(q=>[V(1.3,q,0),V(.86,q+.03,0)]),'#4aa8ff')};
  const show=[[],['fil'],['pNa','pW'],['dW'],['aS'],['dS'],['cW'],[]];
  const d=drive(m,(t,n)=>{bl(t);const e=end[n]||.001;fo.visible=n>0;flow(t,(o,tt)=>((o+tt*.05/Math.max(e,.12))%1)*e);for(const k in X){const on=show[n].includes(k);X[k].o.forEach(o=>o.visible=on);if(on)X[k].t(t)}glowOn(P,[[0],[1],[3],[4],[5],[6],[7],[7]][n],t)},()=>({x:0}));
  d.stage(0,1);return{parts:P,...d,still:true,dir:[.08,.06,1],say4:['Yellow: filtered fluid. Blue: water leaving. Purple: salt and sugar leaving.','Vàng: dịch lọc. Xanh: nước đi ra. Tím: muối và đường đi ra.']}}
});
Object.assign(MICRO,{sarco:0,axonap:0,synap:0,nephro:0});
