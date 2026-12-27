// The big nerves of the arm and leg, drawn through the skeleton, with a root-to-nerve diagram.
import * as T from 'three';
import {$,$$,S,t,bi,nm,esc,save,today,toast} from './core.js';
import {Body3,stopBody} from './body3.js';
import {NERVE,PLEX,NQ} from './data-nerve.js';
import {qLes} from './quiz.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const ROOTS=['C3','C4','C5','C6','C7','C8','T1','L2','L3','L4','L5','S1','S2','S3'];
const rootsOf=n=>{const s=n.roots[0];const m=s.match(/^([CTLS]\d)\s*to\s*([CTLS]\d)$/i);
 if(m){const a=ROOTS.indexOf(m[1]),b=ROOTS.indexOf(m[2]);return a<0||b<0?[]:ROOTS.slice(a,b+1)}
 return s.split(/,\s*/).filter(x=>ROOTS.includes(x))};
let B=null,tubes={},marks=null;
export function stopNerve(){stopBody();B=null;tubes={}}
function addTubes(){
 for(const n of NERVE)for(const side of [1,-1]){
  const pts=n.p.map(p=>V(p[0]*side,p[1],p[2]));
  const cv=new T.CatmullRomCurve3(pts,false,'centripetal');
  const ge=new T.TubeGeometry(cv,70,.0032,7,false);
  const mt=new T.MeshStandardMaterial({color:n.col,emissive:n.col,emissiveIntensity:.18,roughness:.45,transparent:true,opacity:.5});
  const me=new T.Mesh(ge,mt);me.renderOrder=8;me.userData={nid:n.id,col:n.col};B.g.add(me);(tubes[n.id]??=[]).push(me)}}
function hi(id){for(const k in tubes)for(const m of tubes[k]){const on=!id||k===id;m.material.opacity=on?(id?.95:.5):.08;m.material.emissiveIntensity=on&&id?.5:.18;m.visible=true}}
// root to nerve diagram, with the chosen nerve's lines drawn in its colour
function tree(group,cur){
 const L=NERVE.filter(n=>(n.plex||'')===group),rts=[...new Set(L.flatMap(rootsOf))];
 const W=320,rowH=30,H=Math.max(rts.length,L.length)*rowH+26,x1=46,x2=W-150;
 const ry=i=>18+i*((H-30)/Math.max(1,rts.length-1||1)),ny=i=>18+i*((H-30)/Math.max(1,L.length-1||1));
 const lines=[];L.forEach((n,j)=>{const on=cur===n.id;for(const r of rootsOf(n)){const i=rts.indexOf(r);if(i<0)continue;
  lines.push(`<path d="M${x1+8} ${ry(i)} C${(x1+x2)/2} ${ry(i)}, ${(x1+x2)/2} ${ny(j)}, ${x2-6} ${ny(j)}" fill="none" stroke="${on?n.col:'var(--line)'}" stroke-width="${on?2.6:1.2}" opacity="${on?1:.55}"/>`)}});
 return `<svg class="ntree" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('Which roots make which nerve','Rễ nào tạo ra dây nào')}">
 ${lines.join('')}
 ${rts.map((r,i)=>`<g><circle cx="${x1}" cy="${ry(i)}" r="12" fill="var(--soft)" stroke="var(--line)"/><text x="${x1}" y="${ry(i)+4}" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">${r}</text></g>`).join('')}
 ${L.map((n,j)=>`<g><rect x="${x2-4}" y="${ny(j)-11}" width="${W-x2+2}" height="22" rx="4" fill="${cur===n.id?n.col:'var(--card)'}" stroke="${n.col}" stroke-width="1.5"/><text x="${x2+4}" y="${ny(j)+4}" font-size="12" font-weight="800" fill="${cur===n.id?'#fff':'currentColor'}">${esc(n.t[0].replace(/ nerve.*/i,'').replace('Common peroneal','Peroneal'))}</text></g>`).join('')}</svg>`}
export function nervePage(main,ctx){stopNerve();(S.did??={}).nerve=today();save();
 let cur=null;
 main.innerHTML=`<div class="wrap ecg two"><div class="ec1"><p><a href="#lessons">← ${t('Lessons','Bài học')}</a></p><div class="es0"><div class="es3"><div class="gl"></div><p class="v3m">${t('Loading the body…','Đang tải cơ thể…')}</p></div></div></div><div class="ec2"></div></div>`;
 const box=$('.ec2',main);
 B=new Body3($('.gl',main),{ids:[],ghost:['bone'],box:['cervical','femur','humerus','metatarsals'],dir:[.25,.04,1],pad:1.06});
 B.load().then(()=>{$('.v3m',main)?.remove();addTubes();hi(null);look()}).catch(e=>{console.error(e);const p=$('.v3m',main);if(p)p.textContent=t('The 3D body could not load. The text still works.','Không tải được cơ thể 3D. Phần chữ vẫn đọc được.');B=null});
 const look=()=>{if(!B?.ok)return;hi(cur);
  if(cur){const n=NERVE.find(x=>x.id===cur),xs=n.p.map(p=>p[0]),ys=n.p.map(p=>p[1]),zs=n.p.map(p=>p[2]);
   const c=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,(Math.min(...zs)+Math.max(...zs))/2];
   const r=Math.max(.12,Math.max(Math.max(...ys)-Math.min(...ys),Math.max(...xs)-Math.min(...xs))*.62);B.focus(c,r)}
  else B.home();B.draw()};
 const draw=()=>{const y=main.scrollTop,n=cur?NERVE.find(x=>x.id===cur):null;
  box.innerHTML=`<h1 class="ech">${nm('Nerves of the arm and leg','Dây thần kinh tay và chân')}</h1>
  <p>${bi('The spinal cord sends out roots, the roots join into a plexus, and from the plexus come the big nerves. Pick one to light it up on the body.','Tủy sống cho ra các rễ, các rễ hợp lại thành đám rối, rồi từ đám rối đi ra những dây lớn. Chọn một dây để nó sáng lên trên cơ thể.')}</p>
  ${PLEX.map(([g,e,v,re,rv,])=>`<section class="nsec"><h2>${nm(e,v)}<small class="mute"> ${t(re,rv)}</small></h2>${tree(g,cur)}
   <div class="chips">${NERVE.filter(x=>(x.plex||'')===g).map(x=>`<button class="chip" data-n="${x.id}" aria-pressed="${cur===x.id}" style="--nc:${x.col}">${nm(...x.t)}</button>`).join('')}</div></section>`).join('')}
  <section class="nsec"><h2>${nm('Breathing nerve','Dây của hơi thở')}</h2><div class="chips">${NERVE.filter(x=>!x.plex).map(x=>`<button class="chip" data-n="${x.id}" aria-pressed="${cur===x.id}" style="--nc:${x.col}">${nm(...x.t)}</button>`).join('')}</div></section>
  ${n?`<h2 style="border-left:8px solid ${n.col};padding-left:10px">${nm(...n.t)}<small class="mute"> ${t(...n.roots)}</small></h2>
   <dl class="nlist">
   <div><dt>${t('It moves','Nó điều khiển')}</dt><dd>${bi(...n.move)}</dd></div>
   <div><dt>${t('It feels','Nó cảm giác')}</dt><dd>${bi(...n.feel)}</dd></div>
   <div><dt>${t('When it is hurt','Khi bị tổn thương')}</dt><dd>${bi(...n.hurt)}</dd></div>
   <div><dt>${t('How to check it','Cách kiểm tra')}</dt><dd>${bi(...n.test)}</dd></div></dl>
   <div class="zn warn"><b>${t('At the bedside','Ở giường bệnh')}</b><p>${bi(...n.care)}</p></div>`
   :`<p class="small mute">${bi('Nothing chosen yet. The nerves are drawn on both sides; choosing one brings the camera to it.','Chưa chọn dây nào. Các dây được vẽ ở cả hai bên; chọn một dây thì khung hình sẽ đưa tới đó.')}</p>`}
  <p><button class="btn two" data-q>${t('Check yourself','Tự kiểm tra')} (${NQ.length})</button></p>
  <p class="small mute">${bi('The nerve paths are drawn by hand as simple lines in the right places, not scanned from a body, so use them for the route and the idea, not for measuring.','Đường đi của dây được vẽ tay thành những nét đơn giản đặt đúng chỗ, không phải quét từ cơ thể thật, nên hãy dùng để nhớ đường đi và ý chính, không dùng để đo đạc.')}</p>`;
  $$('[data-n]',box).forEach(b=>b.onclick=()=>{cur=cur===b.dataset.n?null:b.dataset.n;draw();look()});
  $('[data-q]',box).onclick=()=>ctx.quiz(()=>NQ.map(qLes),['Nerves of the arm and leg','Dây thần kinh tay và chân'],'nerves');
  main.scrollTop=y};
 draw()}
