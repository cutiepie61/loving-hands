// Tissues under the microscope: a 3D block of the tissue beside the flat slide.
import {$,$$,S,t,bi,nm,esc,save,today,shuf,pickN} from './core.js';
import {TIS,GRP,BLOOD,TQ,T3} from './data-tissue.js';
import {slide,cellPic,marksOf} from './slides.js';
import {viewerHTML,watchViewers,openViewer,stopViewer,PAL} from './viewer.js';
import {qLes} from './quiz.js';
const byId=id=>TIS.find(x=>x.id===id);
const gname=g=>GRP.find(x=>x[0]===g);
const prev=src=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
const plist=key=>{const a=T3[key]||[];return a.length?`<ol class="v3list">${a.map((n,i)=>`<li data-p="${i}" style="--c:${PAL[i%12]}"><button data-hi="${i}"><i>${i+1}</i><span>${nm(n.e,n.v)}</span></button></li>`).join('')}</ol>`:''};
const wireList=root=>{$$('.v3list',root).forEach(ol=>{const v3=$('.v3',ol.parentNode);if(!v3)return;
  const mark=i=>$$('li[data-p]',ol).forEach(x=>x.classList.toggle('on',+x.dataset.p===i));
  v3.addEventListener('part',e=>mark(e.detail));
  $$('[data-hi]',ol).forEach(b=>b.onclick=async()=>{const i=+b.dataset.hi;mark(i);try{(await openViewer(v3)).pick(i)}catch{}})})};
export function stopTissue(){stopViewer()}
export function tissuePage(main,ctx){(S.did??={}).slides=today();save();
 let cur=S.tis||'squamous',zoom=1,labels=true,view=S.tisv||'3d',cell=S.tisb||'rbc';
 if(!byId(cur))cur='squamous';
 main.innerHTML=`<div class="wrap tis"><p class="bk"><a href="#lessons">← ${t('Lessons','Bài học')}</a></p>
  <div class="tistop"></div><div class="tisbody"></div></div>`;
 const top=$('.tistop',main),body=$('.tisbody',main);
 const head=()=>{const c=byId(cur),i=TIS.indexOf(c);
  const wide=matchMedia('(min-width:1000px)').matches;
  top.innerHTML=`<div class="tispick">
    <button class="rnd" data-go="-1" aria-label="${t('Previous slide','Tiêu bản trước')}">‹</button>
    <label class="vh" for="tsel">${t('Choose a tissue','Chọn một mô')}</label>
    <select id="tsel" class="srch">${GRP.map(([g,e,v])=>`<optgroup label="${esc(t(e,v))}">${TIS.filter(x=>x.g===g).map(x=>`<option value="${x.id}" ${x.id===cur?'selected':''}>${esc(t(...x.t))}</option>`).join('')}</optgroup>`).join('')}</select>
    <button class="rnd" data-go="1" aria-label="${t('Next slide','Tiêu bản sau')}">›</button></div>
   <div class="tistabs"><button class="tab" data-v="3d" aria-pressed="${view==='3d'}">${t('3D model','Mô hình 3D')}</button><button class="tab" data-v="sl" aria-pressed="${view==='sl'}">${t('Slide','Tiêu bản')}</button></div>
   <div class="tispanes" data-show="${view}">
    <div class="tp3">${wide||view==='3d'?viewerHTML('micro','ts_'+c.id,prev(slide(c.id,{zoom:1,marks:false,size:360})),t(...c.t))+plist('ts_'+c.id):''}</div>
    <div class="tpsl">${wide||view==='sl'?`<div class="slbox"><div class="slfld">${slide(c.id,{zoom,marks:labels,size:340})}</div></div>
     <div class="slbar"><span class="row"><button class="chip" data-z="1" aria-pressed="${zoom===1}">10×</button><button class="chip" data-z="2" aria-pressed="${zoom===2}">40×</button><button class="chip" data-lab aria-pressed="${labels}">${t('Numbers','Số')}</button></span></div>
     <ol class="slk">${marksOf(c.id).map(m=>`<li>${bi(m[2],m[3])}</li>`).join('')}</ol>`:''}</div>
   </div>`;
  wireList(top);
  $('#tsel',top).onchange=e=>{cur=e.target.value;S.tis=cur;save();head();draw();watchViewers(main)};
  $$('[data-go]',top).forEach(b=>b.onclick=()=>{const n=(TIS.length+i+ +b.dataset.go)%TIS.length;cur=TIS[n].id;S.tis=cur;save();head();draw();watchViewers(main)});
  $$('[data-v]',top).forEach(b=>b.onclick=()=>{view=b.dataset.v;S.tisv=view;save();head();draw();watchViewers(main)});
  $$('[data-z]',top).forEach(b=>b.onclick=()=>{zoom=+b.dataset.z;head()});
  const lb=$('[data-lab]',top);if(lb)lb.onclick=()=>{labels=!labels;head()}};
 const draw=()=>{const c=byId(cur);
  body.innerHTML=`<h1 class="ech">${nm(...c.t)}<small class="mute"> ${t(...gname(c.g).slice(1,3))}</small></h1>
  <dl class="nlist">
   <div><dt>${t('How to know it','Nhận ra thế nào')}</dt><dd>${bi(...c.c)}</dd></div>
   <div><dt>${t('Where it is','Ở đâu')}</dt><dd>${bi(...c.w)}</dd></div>
   <div><dt>${t('What it does','Làm gì')}</dt><dd>${bi(...c.j)}</dd></div>
   <div><dt>${t('Easy to mix up','Dễ nhầm')}</dt><dd>${bi(...c.x)}</dd></div></dl>
  <div class="zn warn"><b>${t('At the bedside','Ở giường bệnh')}</b><p>${bi(...c.b)}</p></div>
  <p class="row"><button class="btn" data-game>${t('Name the slide','Đoán tiêu bản')}</button>
   <button class="btn two" data-q>${t('Check yourself','Tự kiểm tra')} (${TQ.length})</button></p>
  <details class="tisall"><summary>${t('All 21 slides','Cả 21 tiêu bản')}</summary>
   ${GRP.map(([g,e,v,de,dv])=>`<section class="nsec"><h2>${nm(e,v)}</h2><p class="small mute">${bi(de,dv)}</p>
    <div class="chips">${TIS.filter(x=>x.g===g).map(x=>`<button class="chip" data-s="${x.id}" aria-pressed="${cur===x.id}">${nm(...x.t)}</button>`).join('')}</div></section>`).join('')}</details>
  <h2 id="smear">${nm('A drop of blood, close up','Một giọt máu nhìn gần')}</h2>
  <p>${bi('These are the cells counted in a CBC. Pick one to turn it in 3D.','Đây là những tế bào được đếm trong công thức máu. Chọn một loại để xoay nó trong không gian 3D.')}</p>
  <div class="bcpick">${BLOOD.map(b=>`<button class="bcb" data-b="${b.id}" aria-pressed="${cell===b.id}">${cellPic(b.id,56)}<span>${nm(...b.t)}</span></button>`).join('')}</div>
  <div class="bcview"></div>
  <p class="small mute">${bi('The 3D blocks and the slides here are both built in code to show the pattern, not photographs of real tissue, and the numbers are usual adult ranges that each laboratory sets for itself.','Khối 3D và các tiêu bản ở đây đều dựng bằng mã để cho thấy kiểu hình, không phải ảnh chụp mô thật, và các con số là khoảng thường gặp ở người lớn mà mỗi phòng xét nghiệm tự quy định.')}</p>`;
  const bv=$('.bcview',body),drawCell=()=>{const b=BLOOD.find(x=>x.id===cell)||BLOOD[0];
   bv.innerHTML=`<div class="bc3">${viewerHTML('micro','bc_'+b.id,prev(cellPic(b.id,240)),t(...b.t))}${plist('bc_'+b.id)}</div>
    <div class="bcx"><h3>${nm(...b.t)}<small class="mute"> ${t(...b.p)}</small></h3>
     <dl class="nlist"><div><dt>${t('Looks like','Trông như')}</dt><dd>${bi(...b.n)}</dd></div>
     <div><dt>${t('Job','Nhiệm vụ')}</dt><dd>${bi(...b.j)}</dd></div>
     <div><dt>${t('In the ward','Trên lâm sàng')}</dt><dd>${bi(...b.b)}</dd></div></dl></div>`;
   wireList(bv);watchViewers(main)};
  $$('[data-b]',body).forEach(b=>b.onclick=()=>{cell=b.dataset.b;S.tisb=cell;save();
   $$('[data-b]',body).forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===cell));drawCell()});
  drawCell();
  $$('[data-s]',body).forEach(b=>b.onclick=()=>{cur=b.dataset.s;S.tis=cur;save();head();draw();watchViewers(main);top.scrollIntoView({block:'start'})});
  $('[data-q]',body).onclick=()=>ctx.quiz(()=>TQ.map(qLes),['Under the microscope','Dưới kính hiển vi'],'slides');
  $('[data-game]',body).onclick=()=>game(main,ctx)};
 head();draw();watchViewers(main)}
// ---- name the slide ---------------------------------------------------------
function game(main,ctx){ctx.begin?.();stopViewer();
 const rounds=pickN(TIS,10);let i=0,right=0,locked=false;
 const w=document.createElement('div');w.className='wrap tisg';w.style.maxWidth='760px';main.replaceChildren(w);main.scrollTop=0;
 const show=()=>{const c=rounds[i];
  const same=TIS.filter(x=>x.g===c.g&&x.id!==c.id),other=TIS.filter(x=>x.g!==c.g&&x.id!==c.id);
  const opts=shuf([c,...pickN(same,Math.min(3,same.length)),...pickN(other,3)].filter((x,k,a)=>a.indexOf(x)===k).slice(0,4));
  w.innerHTML=`<p class="bk"><button class="btn two sm" data-out>← ${t('Back','Quay lại')}</button></p>
  <h1>${nm('Name the slide','Đoán tiêu bản')}<small class="mute"> ${i+1}/${rounds.length}</small></h1>
  <div class="slbox"><div class="slfld">${slide(c.id,{zoom:1,marks:false,size:320})}</div></div>
  <div class="opts">${opts.map(o=>`<button class="opt" data-o="${o.id}"><span>${nm(...o.t)}</span></button>`).join('')}</div>
  <p class="why" hidden></p><p><button class="btn" data-next hidden>${t('Next','Tiếp')}</button></p>`;
  $('[data-out]',w).onclick=()=>{ctx.leave?.()};
  $$('[data-o]',w).forEach(b=>b.onclick=()=>{if(locked)return;locked=true;
   const ok=b.dataset.o===c.id;if(ok)right++;
   $$('[data-o]',w).forEach(x=>{if(x.dataset.o===c.id)x.classList.add('good');else if(x===b)x.classList.add('bad');x.disabled=true});
   const why=$('.why',w);why.hidden=false;why.innerHTML=(ok?'':`<b>${nm(...c.t)}</b><br>`)+bi(...c.c);
   const n=$('[data-next]',w);n.hidden=false;n.focus()});
  $('[data-next]',w).onclick=()=>{locked=false;i++;i<rounds.length?show():end()}};
 const end=()=>{const p=Math.round(right/rounds.length*100);
  S.lessons['slidegame']=Math.max(S.lessons['slidegame']||0,p);save();
  w.innerHTML=`<h1>${nm('Name the slide','Đoán tiêu bản')}</h1><p class="big">${right}/${rounds.length} · ${p}%</p>
  <p>${p>=80?bi('You can tell them apart. Try 40× next time, it is harder.','Bạn phân biệt được rồi. Lần sau thử ở 40×, khó hơn đấy.'):bi('Read the "How to know it" line for the ones you missed, then play again.','Đọc dòng "Nhận ra thế nào" của những tiêu bản bị sai, rồi chơi lại.')}</p>
  <p class="row"><button class="btn" data-again>${t('Play again','Chơi lại')}</button><button class="btn two" data-out>${t('Back to the slides','Về phòng tiêu bản')}</button></p>`;
  $('[data-again]',w).onclick=()=>{i=0;right=0;locked=false;rounds.splice(0,rounds.length,...pickN(TIS,10));show()};
  $('[data-out]',w).onclick=()=>{ctx.leave?.()}};
 show()}
