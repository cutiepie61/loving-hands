// Tissues under the microscope: slides drawn in code, with what to look for.
import {$,$$,S,t,bi,nm,esc,save,today,shuf,pickN,toast} from './core.js';
import {TIS,GRP,BLOOD,TQ} from './data-tissue.js';
import {slide,cellPic,marksOf} from './slides.js';
import {qLes} from './quiz.js';
const byId=id=>TIS.find(x=>x.id===id);
const gname=g=>GRP.find(x=>x[0]===g);
export function tissuePage(main,ctx){(S.did??={}).slides=today();save();
 let cur='squamous',zoom=1,labels=true;
 main.innerHTML=`<div class="wrap ecg two tis"><div class="ec1"></div><div class="ec2"></div></div>`;
 const top=$('.ec1',main),box=$('.ec2',main);
 const head=()=>{const c=byId(cur);
  top.innerHTML=`<p><a href="#lessons">← ${t('Lessons','Bài học')}</a></p>
  <div class="slbox"><div class="slfld">${slide(cur,{zoom,marks:labels,size:330})}</div></div>
  <div class="slbar"><b class="slnm">${nm(...c.t)}</b>
   <span class="row">
    <button class="chip" data-z="1" aria-pressed="${zoom===1}">10×</button>
    <button class="chip" data-z="2" aria-pressed="${zoom===2}">40×</button>
    <button class="chip" data-lab aria-pressed="${labels}">${t('Numbers','Số')}</button>
   </span></div>`;
  $$('[data-z]',top).forEach(b=>b.onclick=()=>{zoom=+b.dataset.z;head()});
  $('[data-lab]',top).onclick=()=>{labels=!labels;head()}};
 const draw=()=>{const y=main.scrollTop,c=byId(cur),mk=marksOf(cur);
  box.innerHTML=`<h1 class="ech">${nm('Under the microscope','Dưới kính hiển vi')}</h1>
  <p>${bi('Four tissues build every organ. Pick one to put it under the lens, then read what tells it apart from the others. Every slide here is drawn by hand, the way a teacher draws on a board.','Bốn loại mô dựng nên mọi cơ quan. Chọn một loại để đưa lên kính, rồi đọc xem nhờ đâu phân biệt nó với các loại khác. Mọi tiêu bản ở đây đều vẽ tay, như thầy cô vẽ trên bảng.')}</p>
  ${GRP.map(([g,e,v,de,dv])=>`<section class="nsec"><h2>${nm(e,v)}</h2><p class="small mute">${bi(de,dv)}</p>
   <div class="chips">${TIS.filter(x=>x.g===g).map(x=>`<button class="chip" data-s="${x.id}" aria-pressed="${cur===x.id}">${nm(...x.t)}</button>`).join('')}</div></section>`).join('')}
  <h2 class="slh">${nm(...c.t)}<small class="mute"> ${t(...gname(c.g).slice(1,3))}</small></h2>
  <ol class="slk">${mk.map(m=>`<li>${bi(m[2],m[3])}</li>`).join('')}</ol>
  <dl class="nlist">
   <div><dt>${t('Where it is','Ở đâu')}</dt><dd>${bi(...c.w)}</dd></div>
   <div><dt>${t('What it does','Làm gì')}</dt><dd>${bi(...c.j)}</dd></div>
   <div><dt>${t('How to know it','Nhận ra thế nào')}</dt><dd>${bi(...c.c)}</dd></div>
   <div><dt>${t('Easy to mix up','Dễ nhầm')}</dt><dd>${bi(...c.x)}</dd></div></dl>
  <div class="zn warn"><b>${t('At the bedside','Ở giường bệnh')}</b><p>${bi(...c.b)}</p></div>
  <p class="row"><button class="btn" data-game>${t('Name the slide','Đoán tiêu bản')}</button>
   <button class="btn two" data-q>${t('Check yourself','Tự kiểm tra')} (${TQ.length})</button></p>
  <h2 id="smear">${nm('A drop of blood, close up','Một giọt máu nhìn gần')}</h2>
  <p>${bi('These are the cells counted in a CBC. A smear is one drop spread thin on a glass slide and stained.','Đây là những tế bào được đếm trong công thức máu. Lam máu là một giọt trải mỏng trên lam kính rồi nhuộm.')}</p>
  <div class="bcg">${BLOOD.map(b=>`<article class="bcc"><div>${cellPic(b.id,104)}</div><div><b>${nm(...b.t)}</b>
   <span class="small mute">${bi(...b.p)}</span>
   <dl><div><dt>${t('Looks like','Trông như')}</dt><dd>${bi(...b.n)}</dd></div>
   <div><dt>${t('Job','Nhiệm vụ')}</dt><dd>${bi(...b.j)}</dd></div>
   <div><dt>${t('In the ward','Trên lâm sàng')}</dt><dd>${bi(...b.b)}</dd></div></dl></div></article>`).join('')}</div>
  <p class="small mute">${bi('These drawings are made in code to show the pattern, not photographs of real slides, and the numbers here are usual adult ranges that each laboratory sets for itself. Learn the pattern here, then look at your own course slides.','Các hình này được vẽ bằng mã để cho thấy kiểu hình, không phải ảnh chụp tiêu bản thật, và các con số là khoảng thường gặp ở người lớn mà mỗi phòng xét nghiệm tự quy định. Hãy học kiểu hình ở đây rồi xem tiêu bản của lớp bạn.')}</p>`;
  $$('[data-s]',box).forEach(b=>b.onclick=()=>{cur=b.dataset.s;head();draw();top.scrollIntoView?.({block:'nearest'})});
  $('[data-q]',box).onclick=()=>ctx.quiz(()=>TQ.map(qLes),['Under the microscope','Dưới kính hiển vi'],'slides');
  $('[data-game]',box).onclick=()=>game(main,ctx);
  main.scrollTop=y};
 head();draw()}
// ---- name the slide ---------------------------------------------------------
function game(main,ctx){ctx.begin?.();
 const rounds=pickN(TIS,10);let i=0,right=0,locked=false;
 const w=document.createElement('div');w.className='wrap tisg';w.style.maxWidth='760px';main.replaceChildren(w);main.scrollTop=0;
 const show=()=>{const c=rounds[i];
  const same=TIS.filter(x=>x.g===c.g&&x.id!==c.id),other=TIS.filter(x=>x.g!==c.g&&x.id!==c.id);
  const opts=shuf([c,...pickN(same,Math.min(3,same.length)),...pickN(other,3)].filter((x,k,a)=>a.indexOf(x)===k).slice(0,4));
  w.innerHTML=`<p><button class="lnk" data-out>← ${t('Back','Quay lại')}</button></p>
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
