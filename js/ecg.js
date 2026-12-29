// The ECG engine. One moving electrical arrow (x to the patient's left, y down to the feet, z to the back) draws all 12 leads,
// so every lead of a tracing agrees with every other lead, and the 3D heart can follow the same clock.
const V0=[0,0,0];
// How each lead sees the arrow (Dower's transform). The limb leads follow from I and II.
const D={I:[.632,-.235,.059],II:[.235,1.066,-.132],V1:[-.515,.157,-.917],V2:[.044,.164,-1.387],V3:[.882,.098,-1.277],V4:[1.213,.127,-.601],V5:[1.125,.127,-.086],V6:[.831,.076,.23]};
const mixv=(a,b,p,q)=>a.map((x,i)=>x*p+b[i]*q);
D.III=mixv(D.II,D.I,1,-1);D.aVR=mixv(D.I,D.II,-.5,-.5);D.aVL=mixv(D.I,D.II,1,-.5);D.aVF=mixv(D.II,D.I,1,-.5);
export const LEADS=['I','aVR','V1','V4','II','aVL','V2','V5','III','aVF','V3','V6'];
const SW={II:'III',III:'II',aVR:'aVL',aVL:'aVR'};
export const lead=(k,v)=>{const d=D[k];return d[0]*v[0]+d[1]*v[1]+d[2]*v[2]};
// Waves: [centre ms, width before, width after, arrow in mV] measured from the start of the wave.
const g=(c,a,b,x,y,z)=>({c,a,b,v:[x,y,z]});
const ATR={
 sinus:[g(36,15,17,.05,.1,-.05),g(66,17,17,.07,.045,.055)],
 wide:[g(36,15,17,.05,.1,-.05),g(104,19,19,.09,.07,.09)],            // the left atrium fires late
 rae:[g(42,16,18,.05,.24,-.08),g(66,17,17,.05,.04,.03)],
 low:[g(36,14,16,-.02,-.12,.02),g(62,15,15,.03,-.07,-.03)],            // from below: upside down in II
 ect:[g(34,14,14,-.05,.07,-.09),g(60,14,14,.02,.05,-.03)],
 ect2:[g(34,16,14,.09,-.03,.05),g(60,14,14,.03,-.05,.02)]};
const N=[g(14,6,6,-.18,-.03,-.3),g(40,11,10,1.05,.85,.35),g(63,8,8,-.12,-.22,.42)];
const VEN={
 normal:{d:90,w:N,t:[.28,.26,-.1]},
 rbbb:{d:142,w:[...N.slice(0,2),g(62,8,9,-.05,-.12,.2),g(104,17,17,-.6,-.06,-.62)],t:[.26,.22,.14]},
 lbbb:{d:148,w:[g(34,14,14,.45,.3,.62),g(68,17,18,.62,.34,.75),g(106,16,16,.6,.22,.55)],t:[-.27,-.12,-.3],st:[-.1,-.04,-.16]},
 lafb:{d:104,w:[g(14,6,6,-.2,.26,-.22),g(46,13,13,.8,-.72,.35),g(74,9,9,.1,-.35,.3)],t:[.25,.27,-.08]},
 lpfb:{d:104,w:[g(14,6,6,.26,-.3,-.18),g(46,13,13,-.2,1.05,.3),g(74,9,9,-.3,.2,.3)],t:[.28,.2,-.1]},
 pvc:{d:160,w:[g(40,18,20,.35,.75,.65),g(84,24,24,.95,1.1,1),g(128,16,16,.2,.1,.25)],t:[-.5,-.62,-.5],st:[-.12,-.16,-.12],qt:430},
 pvcl:{d:160,w:[g(40,18,20,-.4,-.4,-.7),g(88,26,24,-1,-.75,-.95),g(128,14,16,-.2,.1,-.1)],t:[.5,.45,.45],st:[.12,.1,.1],qt:430},
 vt:{d:160,w:[g(44,20,22,.55,-.75,.5),g(96,24,24,.85,-1.2,.85)],t:[-.45,.6,-.42],st:[-.1,.12,-.1],qt:350},
 vesc:{d:170,w:[g(46,20,22,.4,-.6,.6),g(100,26,26,.7,-.9,.7)],t:[-.38,.45,-.35],st:[-.08,.1,-.1],qt:470},
 pace:{d:160,w:[g(40,18,18,.45,-.55,.55),g(88,24,26,.8,-.95,.85)],t:[-.4,.42,-.36],st:[-.12,.12,-.12],spike:1,qt:430},
 wpw:{d:130,w:[g(28,16,14,.3,.22,-.2),g(66,13,12,1.05,.75,.2),g(94,9,9,-.1,-.15,.3)],t:[-.12,.05,-.1],st:[-.06,-.03,-.02]},
 lvh:{d:100,w:[g(14,6,6,-.22,-.03,-.42),g(44,12,12,2.1,.9,1.35),g(72,9,9,.1,-.2,.5)],t:[-.24,-.08,-.22],st:[-.07,-.02,-.1]},
 rvh:{d:100,w:[g(14,6,6,.1,-.05,-.1),g(44,12,12,-.35,.75,-.75),g(72,10,10,-.55,-.1,.12)],t:[.24,-.05,.22],st:[.02,-.03,.08]},
 qinf:{d:100,w:[g(17,9,9,.12,-.5,-.18),g(48,11,11,1,.62,.35),g(72,8,8,-.05,-.1,.3)],t:[.2,-.2,-.06]},
 brug:{d:106,w:[...N.slice(0,2),g(62,8,9,-.05,-.1,.05),g(92,11,13,-.1,-.03,-.22)],t:[.24,.22,.18],st:[-.05,0,-.17]},
 hyper:{d:150,w:[g(26,12,12,-.1,.1,-.2),g(72,24,24,.8,.65,.35),g(118,18,18,-.3,-.35,.2)],t:[.7,.62,-.4]},
 osb:{d:96,w:[...N,g(98,9,11,.22,.26,-.12)],t:[.24,.2,-.08]}};
VEN.bif={d:150,w:[...VEN.lafb.w,g(110,17,17,-.6,-.05,-.62)],t:[.26,.24,.14]};
VEN.bip={d:150,w:[...VEN.lpfb.w,g(110,17,17,-.6,-.05,-.62)],t:[.26,.2,.14]};
export const KINDS=VEN;
const bell=(x,w)=>{const u=(x-w.c)/(x<w.c?w.a:w.b);return u>4||u<-4?0:Math.exp(-.5*u*u)};
const add=(o,v,k)=>{o[0]+=v[0]*k;o[1]+=v[1]*k;o[2]+=v[2]*k};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// cfg: see data-ecg.js. The same source feeds the monitor, the paper and the heart.
export class Source{
 constructor(cfg){this.cfg=cfg;this.reset(0)}
 reset(t0){this.A=[];this.B=[];this.nA=t0+.35;this.k=0;this.nV=null;this.lastV=-9;this.gen=t0;this.cyc=0;this.nr=0;this.vn=0}
 // Change the wiring while it runs: the beats already drawn stay on the paper.
 change(cfg,now){this.cfg=cfg;this.A=this.A.filter(b=>b.t<=now);this.B=this.B.filter(b=>b.t<=now);const a=this.A.at(-1),v=this.B.at(-1);this.lastV=v?v.t:now-1;const p=60/(cfg.sa||60);this.nA=Math.max(now+.05,(a?a.t:now-p)+p);this.nV=null;this.k=0;this.cyc=0;this.gen=now;this.from=now}
 V(t,k,o){if(t-this.lastV<(o?.min??.26))return false;this.B.push({t,k,...o});this.lastV=t;this.vn++;return true}
 upto(T){const c=this.cfg;let guard=0;
  while(this.gen<T&&guard++<4000){
   if(c.chaos||c.flat){this.gen=T;return}
   if(c.own){ // the ventricles, or the junction, set their own pace
    const r=60/c.own.r;if(this.nV==null)this.nV=Math.max(this.gen+.3,this.lastV+r*.8);const t=this.nV,j=c.own.jit?1+(rnd(this.vn+3)-.5)*c.own.jit:1;this.V(t,c.own.k,{min:.1,f:c.own.f?.(this.vn)});if(c.own.retro)this.A.push({t:t+(c.own.retro/1000),k:'low'});this.nV=t+r*j;}
   if(!c.sa){if(!c.own){this.gen=T;return}this.gen=this.nV;continue}
   const p=60/c.sa,i=this.k++,resp=c.resp?1+c.resp*Math.sin(i*.85):1,t=this.nA;
   if(c.fib||c.flut){ // the AV node lets through what it can
    const n=c.flut?(Array.isArray(c.flut)?c.flut[i%c.flut.length]:c.flut):0,step=c.fib?60/c.sa*(.62+.8*rnd(i*1.7+2)):.2*n;this.V(t,c.vk||'normal',c.vo);this.nA=t+step;this.gen=this.nA;continue}
   if(c.gap&&c.gap(i)){this.nA=t+p*(c.gapk||1);this.gen=Math.min(this.nA,this.nV??1e9);continue}
   const early=c.pac&&i%c.pac===c.pac-1,at=early?t-p*.36:t,pk=early?'ect':Array.isArray(c.pk)?c.pk[i%c.pk.length]:c.pk||'sinus';if(!c.nop)this.A.push({t:at,k:pk});
   let pr=(c.prs?c.prs[i%c.prs.length]:c.pr||158)/1000,go=pr>0&&!(c.own&&c.own.block!==0);
   if(c.wenck){const n=c.wenck,q=i%n;pr=.18+[0,.09,.14,.17,.19][q];go=q<n-1}
   if(c.drop)go=go&&c.drop(i);
   if(go){const o={...c.vo};if(early)o.early=1;const vk=Array.isArray(c.vk)?c.vk[this.vn%c.vk.length]:c.vk||'normal';this.V(at+pr,vk,o)}
   if(c.pvc&&go){const q=c.pvc;if(this.nr++%q.n===q.n-1){const kinds=[].concat(q.k||'pvc');let u=this.lastV+(q.at||.44);for(let m=0;m<(q.run||1);m++){this.V(u,kinds[(this.pi=(this.pi||0)+1)%kinds.length],{min:.2});u+=q.gap||.4}this.lastV=u-(q.gap||.4)+.12}}
   this.nA=t+p*resp;this.gen=c.own?Math.min(this.nA,this.nV):this.nA}
  if(this.A.length>400)this.A.splice(0,200);if(this.B.length>400)this.B.splice(0,200)}
 qt(b,i){const c=this.cfg,k=VEN[b.k];if(c.qt)return c.qt;const prev=this.B[i-1],rr=prev?Math.min(1.3,Math.max(.35,b.t-prev.t)):.8;return(k.qt||(385*Math.cbrt(rr/.8)+(k.d-90)*.7))*(k.qt?Math.min(1,Math.cbrt(rr/.7)):1)}
 vec(t){const c=this.cfg,o=[0,0,0];if(c.noise)add(o,[Math.sin(t*61+Math.sin(t*13)*2),Math.sin(t*47),Math.cos(t*53)],c.noise*(.6+.4*Math.sin(t*3.1)));
  if(c.flat){add(o,[.02,.03,.01],Math.sin(t*1.3));return o}
  if(c.chaos==='vf'){const k=c.amp||1,q=1+.35*Math.sin(t*1.9);for(const[f,x,y,z,p]of[[4.6,.35,.42,.3,0],[5.9,.3,-.32,.42,1.2],[3.4,.22,.3,-.32,2.6],[7.3,.12,.16,.2,.7]])add(o,[x,y,z],k*q*Math.sin(t*f*6.283+p+Math.sin(t*1.3+p)*1.7));return o}
  if(c.chaos==='torsades'){const a=t*.62*6.283;add(o,[.85*Math.cos(a/2),1.15*Math.sin(a/2),.7*Math.cos(a/2+.6)],Math.sin(t*3.8*6.283)*(.35+.75*Math.abs(Math.sin(a/2+.5))));return o}
  if(c.chaos==='sine'){const s=Math.sin(t*1.5*6.283);add(o,[.75,.65,.55],s+.22*Math.sin(t*3*6.283+.7));return o}
  if(c.fib){for(const[f,x,y,z,p]of[[5.7,.028,.034,-.045,0],[7.1,-.02,.03,-.035,1.7],[4.3,.02,.02,-.03,.4]])add(o,[x,y,z],Math.sin(t*f*6.283+p+Math.sin(t*2.1+p)))}
  if(c.flut){const u=(t*5)%1,s=u<.72?.5-u/.72:-.5+(u-.72)/.28;add(o,[.02,.25,-.1],s*(c.fa||1))}
  const mul=c.gain||1;
  for(let i=this.A.length-1;i>=0;i--){const b=this.A[i],x=(t-b.t)*1000;if(x<-60)continue;if(x>320)break;for(const w of ATR[b.k])add(o,w.v,bell(x,w)*(c.pa??1));if(c.prd)add(o,c.prd,x>100?Math.max(0,1-(x-100)/90)*.8:Math.max(0,x-60)/40*.8)}
  for(let i=this.B.length-1;i>=0;i--){const b=this.B[i],x=(t-b.t)*1000;if(x<-60)continue;if(x>900)break;const k=VEN[b.k],qt=this.qt(b,i),own=!/^(pvc|pvcl|vt|vesc|pace)$/.test(b.k),f=(b.f??1)*mul*(b.early?1:1);
   for(const w of k.w)add(o,w.v,bell(x,w)*f);
   const m=own&&c.t||k.t,tw=(own&&c.tw)||1,pc=qt-72*tw;if(!c.not)add(o,m,bell(x,{c:pc,a:46*tw,b:30*tw})*f);
   const st=own&&c.st||k.st;if(st){const a=k.d-12,e=pc-26;add(o,st,.5*(Math.tanh((x-a)/11)-Math.tanh((x-e)/38))*f)}
   if(own&&c.u)add(o,c.u,bell(x,{c:qt+72,a:34,b:34}))}
  return o}
 // Pacing spikes, drawn as thin lines.
 spikes(a,b){const o=[];if(this.cfg.spk)for(const x of this.cfg.spk(a,b,this))o.push(x);for(const v of this.B)if(VEN[v.k].spike&&v.t>=a&&v.t<=b)o.push(v.t-.012);if(this.cfg.aspk)for(const v of this.A)if(v.t>=a&&v.t<=b)o.push(v.t-.012);return o}
 beatA(t){for(let i=this.A.length-1;i>=0;i--)if(this.A[i].t<=t)return this.A[i];return null}
 beatV(t){for(let i=this.B.length-1;i>=0;i--)if(this.B[i].t<=t)return this.B[i];return null}
}
// ---------------------------------------------------------------- paper
const css=(n,el)=>getComputedStyle(el||document.documentElement).getPropertyValue(n).trim();
export function sheet(cv,w,h){const r=Math.min(innerWidth<760?2:3,devicePixelRatio||1);if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r);cv.style.width=w+'px';cv.style.height=h+'px'}const c=cv.getContext('2d');c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);return c}
const night=()=>{const d=document.documentElement.dataset.theme;return d?d==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
export const ink=()=>night()?{bg:'#1a1216',s:'#43262f',b:'#6d3a48',l:'#ffeef2',m:'#ff8aa6',x:'#ffd98a'}:{bg:'#fffaf8',s:'#f8dcdc',b:'#eeb1b4',l:'#2a1420',m:'#c9274f',x:'#8a4fb0'};
const GCACHE=new Map();
export function grid(c,x,y,w,h,mm){const k=ink(),id=[Math.round(w),Math.round(h),mm.toFixed(2),k.bg].join('|');let g=GCACHE.get(id);
 if(!g){const r=Math.min(2,devicePixelRatio||1);g=document.createElement('canvas');g.width=Math.max(1,Math.round(w*r));g.height=Math.max(1,Math.round(h*r));const q=g.getContext('2d');q.setTransform(r,0,0,r,0,0);
  q.fillStyle=k.bg;q.fillRect(0,0,w,h);const L=(st,col,lw)=>{q.strokeStyle=col;q.lineWidth=lw;q.beginPath();for(let a=0;a<=w+.1;a+=st){q.moveTo(a,0);q.lineTo(a,h)}for(let a=0;a<=h+.1;a+=st){q.moveTo(0,a);q.lineTo(w,a)}q.stroke()};
  if(mm>=2.4)L(mm,k.s,.6);L(mm*5,k.b,.8);if(GCACHE.size>14)GCACHE.clear();GCACHE.set(id,g)}
 c.drawImage(g,x,y,w,h)}
// one lead between two times; mm is the size of a small box in pixels: 25 mm a second, 10 mm a millivolt
export function trace(c,src,key,t0,t1,x,y,mm,{lw=1.7,col,skip=.002}={}){const k=ink();src.upto(t1+.6);const px=mm*25;c.strokeStyle=col||k.l;c.lineWidth=lw;c.lineJoin='round';c.beginPath();const dt=Math.max(skip,.5/px);for(let t=t0,f=1;t<=t1;t+=dt){const v=lead(src.cfg.swap&&SW[key]||key,src.vec(t))*(src.cfg.swap&&key==='I'?-1:1);const X=x+(t-t0)*px,Y=y-v*10*mm;f?(c.moveTo(X,Y),f=0):c.lineTo(X,Y)}c.stroke();
  c.lineWidth=1.6;c.strokeStyle=k.x;c.beginPath();for(const s of src.spikes(t0,t1)){const X=x+(s-t0)*px;c.moveTo(X,y+3*mm);c.lineTo(X,y-9*mm)}c.stroke()}
const tag=(c,k,x,y)=>{c.font='800 13px Nunito,sans-serif';c.fillStyle=ink().bg;c.globalAlpha=.86;c.fillRect(x+2,y+2,c.measureText(k).width+7,16);c.globalAlpha=1;c.fillStyle=ink().l;c.fillText(k,x+5,y+14)};
// a strip at true scale, as wide as its box
export function strip(cv,cfg,{key='II',secs=6,h=40,t0=2,mm,label=true}={}){const w=cv.parentElement.clientWidth||320;mm??=Math.max(2,w/(secs*25));const H=Math.round(h*mm*10)/10,c=sheet(cv,w,H);grid(c,0,0,w,H,mm);const s=new Source(cfg);trace(c,s,key,t0,t0+w/(mm*25),0,H*(cfg.mid||.62),mm);if(label)tag(c,key,0,0);return s}
// the full page: 12 leads in 4 columns of 2.5 seconds, and a long lead II under them
export function twelve(cv,cfg,{w,t0=2,hot}={}){const cols=w>=620?4:2,sec=2.5,mm=w/(cols*sec*25),row=(cfg.tall?30:24)*mm,rows=12/cols,rh=22*mm,H=row*rows+rh,c=sheet(cv,w,H);grid(c,0,0,w,H,mm);const s=new Source(cfg);const order=cols===4?LEADS:['I','V1','II','V2','III','V3','aVR','V4','aVL','V5','aVF','V6'];const cells=[];
  order.forEach((k,i)=>{const cx=i%cols,ry=i/cols|0,x=cx*w/cols,y=ry*row,a=t0+cx*sec;if(hot?.includes(k)){c.fillStyle=night()?'#6b501655':'#ffe59b88';c.fillRect(x,y,w/cols,row)}trace(c,s,k,a,a+sec-.02,x,y+row*.56,mm,{lw:1.5});tag(c,k,x,y);if(cx){c.strokeStyle=ink().l;c.lineWidth=1;c.beginPath();c.moveTo(x,y+row*.5);c.lineTo(x,y+row*.62);c.stroke()}cells.push([k,x,y,w/cols,row])});
  const y=row*rows;trace(c,s,'II',t0,t0+cols*sec,0,y+rh*.6,mm,{lw:1.5});tag(c,'II',0,y);return cells}
