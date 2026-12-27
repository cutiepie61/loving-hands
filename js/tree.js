// Word tree: a long medical word drawn as the small pieces it is clicked together from.
import {$,$$,S,t,bi,esc,spk} from './core.js';
const P=(p,k,e,v)=>({p,k,e,v}); // k: pre, root, suf
export const WORDS=[
 {w:'bradycardia',vi:'nhịp tim chậm',m:['a slow heart rate','nhịp tim chậm'],
  x:[P('brady','pre','slow','chậm'),P('card','root','heart','tim'),P('ia','suf','a condition','tình trạng')]},
 {w:'tachypnea',vi:'thở nhanh',m:['breathing too fast','thở quá nhanh'],
  x:[P('tachy','pre','fast','nhanh'),P('pnea','suf','breathing','sự thở')]},
 {w:'pericarditis',vi:'viêm màng ngoài tim',m:['the sac around the heart is inflamed','màng bao quanh tim bị viêm'],
  x:[P('peri','pre','around','quanh'),P('card','root','heart','tim'),P('itis','suf','inflammation','viêm')]},
 {w:'hyperglycemia',vi:'tăng đường huyết',m:['too much sugar in the blood','quá nhiều đường trong máu'],
  x:[P('hyper','pre','too much','quá nhiều'),P('glyc','root','sugar','đường'),P('emia','suf','in the blood','trong máu')]},
 {w:'hypovolemia',vi:'giảm thể tích máu',m:['too little fluid in the vessels','quá ít dịch trong lòng mạch'],
  x:[P('hypo','pre','too little','quá ít'),P('vol','root','volume','thể tích'),P('emia','suf','in the blood','trong máu')]},
 {w:'nephrectomy',vi:'cắt bỏ thận',m:['surgery to take out a kidney','mổ cắt bỏ một quả thận'],
  x:[P('nephr','root','kidney','thận'),P('ectomy','suf','cutting out','cắt bỏ')]},
 {w:'dysphagia',vi:'khó nuốt',m:['trouble swallowing','nuốt khó'],
  x:[P('dys','pre','difficult','khó'),P('phagia','suf','swallowing','sự nuốt')]},
 {w:'osteoporosis',vi:'loãng xương',m:['bone full of holes, so it breaks easily','xương đầy lỗ rỗng nên dễ gãy'],
  x:[P('oste','root','bone','xương'),P('por','root','passage, hole','lỗ'),P('osis','suf','a condition','tình trạng')]},
 {w:'hemiplegia',vi:'liệt nửa người',m:['one side of the body is paralysed','liệt một nửa người'],
  x:[P('hemi','pre','half','một nửa'),P('plegia','suf','paralysis','liệt')]},
 {w:'intramuscular',vi:'trong cơ',m:['inside the muscle, where an IM shot goes','bên trong cơ, chỗ tiêm bắp'],
  x:[P('intra','pre','inside','bên trong'),P('muscul','root','muscle','cơ'),P('ar','suf','relating to','thuộc về')]}];
const KN={pre:['Beginning','Đứng đầu'],root:['Body part or idea','Bộ phận hoặc ý chính'],suf:['Ending','Đứng cuối']};
const KC={pre:'#8a4fb0',root:'#1f9488',suf:'#d98a1f'};
function svg(word){
 const n=word.x.length,W=320,bw=Math.min(94,(W-20-(n-1)*10)/n),gap=10,x0=(W-(bw*n+gap*(n-1)))/2,top=16,bh=40,my=86,wy=120;
 const bx=i=>x0+i*(bw+gap),cx=i=>bx(i)+bw/2;
 return `<svg class="wtree" viewBox="0 0 ${W} 150" role="img" aria-label="${esc(word.w)}">
 ${word.x.map((p,i)=>`<path d="M${cx(i)} ${top+bh} V${my-14} Q${cx(i)} ${my} ${cx(i)>W/2?cx(i)-12:cx(i)+12} ${my} H${W/2}" fill="none" stroke="${KC[p.k]}" stroke-width="2"/>`).join('')}
 <path d="M${W/2} ${my} V${wy-18}" stroke="var(--ink)" stroke-width="2"/>
 ${word.x.map((p,i)=>`<g><rect x="${bx(i)}" y="${top}" width="${bw}" height="${bh}" rx="8" fill="var(--card)" stroke="${KC[p.k]}" stroke-width="2.5"/>
  <text x="${cx(i)}" y="${top+18}" text-anchor="middle" font-size="14" font-weight="800" fill="${KC[p.k]}">${esc(p.p)}</text>
  <text x="${cx(i)}" y="${top+33}" text-anchor="middle" font-size="11" fill="currentColor">${esc(S.lang==='vi'?p.v:p.e)}</text></g>`).join('')}
 <rect x="${W/2-92}" y="${wy-16}" width="184" height="34" rx="8" fill="var(--ink)"/>
 <text x="${W/2}" y="${wy+7}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--bg)">${esc(word.w)}</text></svg>`}
export function wordTree(){
 const i=(S.wt|0)%WORDS.length,w=WORDS[i];
 return `<section class="card wtc"><h2>${t('One word, piece by piece','Một từ, ghép từng mảnh')}</h2>
 ${svg(w)}
 <p class="wtm"><b>${esc(w.w)}</b> ${spk(w.w)}<br>${bi(...w.m)}</p>
 <div class="chips">${WORDS.map((x,j)=>`<button class="chip" data-w="${j}" aria-pressed="${j===i}">${esc(x.w)}</button>`).join('')}</div>
 <p class="small mute">${bi('Beginning, body part, ending. Read a new word the same way and most of it comes apart on its own.','Đứng đầu, bộ phận, đứng cuối. Gặp từ mới cứ đọc theo thứ tự đó thì phần lớn từ sẽ tự rã ra.')}</p></section>`}
export function wireTree(root,redraw){$$('[data-w]',root).forEach(b=>b.onclick=()=>{S.wt=+b.dataset.w;redraw()})}
