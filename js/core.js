// Shared state, language, speech, spaced repetition, small helpers.
import {BODY,REGIONS} from './data-body.js';import {PARTS,ABBR,LABS,STEMS} from './data-terms.js';import {NCLEX,LESSONS} from './data-lessons.js';import {CNAQ,PAT} from './data-vitals.js';import {GQ} from './data-guides.js';import {SHEETS,sheetQ} from './data-sheets.js';import {ECG} from './data-ecg.js';import {EQ} from './data-ecg2.js';
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const pickN=(a,n)=>shuf(a).slice(0,n);
export const today=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};const dayNo=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const KEY='rosewood1';
export const S={v:1,lang:'both',theme:'',voice:'claude',rate:.9,name:'',xp:0,streak:0,last:0,cards:{},decks:{},lessons:{},shifts:[],best:{},skip:false,at:0,bg:'pink',size:1,home:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
let doc=null,timer=0,busy=false,again=false,cloudReady=false;export let cloud='local';
export function save(){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}if(cloudReady){clearTimeout(timer);timer=setTimeout(push,1500)}}
async function push(){if(busy){again=true;return}busy=true;try{await doc.set(JSON.parse(JSON.stringify(S)));cloud='saved'}catch{cloud='local'}busy=false;if(again){again=false;push()}}
function merge(o){const newer=(o.at||0)>(S.at||0)?o:S,older=newer===o?{...S}:o;const cards={...older.cards};for(const k in newer.cards||{})if(!cards[k]||(newer.cards[k].n>=cards[k].n))cards[k]=newer.cards[k];const mx=(a={},b={})=>{const r={...a};for(const k in b)r[k]=Math.max(r[k]||0,b[k]);return r};
 const sh=new Map([...(S.shifts||[]),...(o.shifts||[])].map(s=>[s.t,s]));const out={...older,...newer,cards,decks:mx(S.decks,o.decks),lessons:mx(S.lessons,o.lessons),best:mx(S.best,o.best),shifts:[...sh.values()].sort((a,b)=>a.t-b.t),xp:Math.max(S.xp,o.xp||0),name:newer.name||older.name||''};Object.assign(S,out)}
export async function connect(done){if(!window.claude?.use)return;try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;doc=db.doc('data/users/'+id+'/progress');const s=await doc.get();if(s.exists)merge(s.data());else if(s.metadata?.fromCache)return;cloudReady=true;cloud='saved';try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}done?.()}catch{}}
export function touchDay(){const d=dayNo();if(S.last===d)return;S.streak=S.last===d-1?S.streak+1:1;S.last=d;save()}
export function xp(n){S.xp+=n;touchDay();save()}
// language
export const t=(e,v)=>S.lang==='en'?e:v;                                   // interface words
// Skip the Vietnamese line when it only repeats the English one (numbers, units, names).
const flat=s=>String(s).replace(/đến/g,'to').replace(/(\d)[.,](?=\d)/g,'$1.').trim();export const same=(e,v)=>e===v||flat(e)===flat(v);
export const bi=(e,v)=>S.lang==='en'?`<span class="en" lang="en">${esc(e)}</span>`:S.lang==='vi'?`<span class="vi" lang="vi">${esc(v)}</span>`:same(e,v)?esc(e):`<span class="en" lang="en">${esc(e)}</span><span class="vi" lang="vi">${esc(v)}</span>`;
export const nm=(e,v)=>S.lang==='en'||e===v?esc(e):`${esc(e)}<small lang="vi">${esc(v)}</small>`; // term names always keep English
// The nursing home's name: one of these, or the student's own words.
export const HOMES=[['Loving Hands Home','Mái Ấm Yêu Thương'],['Kindheart House','Nhà Nhân Ái'],['Open Arms Home','Vòng Tay Rộng Mở'],['Compassion Garden','Vườn Thấu Cảm'],['Gentle Care Home','Nhà Dịu Dàng'],['Warm Heart Haven','Mái Nhà Ấm Lòng']];
export const home=()=>S.home&&typeof S.home==='string'?[S.home,S.home]:HOMES[S.home?.i]||HOMES[0];
// icons
const I=(p,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${p}</svg>`;
export const ico={spk:I('<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),sheet:I('<rect x="4" y="3" width="16" height="18" rx="1.500"/><path d="M8 8h8M8 12h8M8 16h5"/>'),campus:I('<path d="M3 11 12 4l9 7v9H3z"/><path d="M9.500 20v-6h5v6"/>'),body:I('<circle cx="12" cy="4.500" r="2.500"/><path d="M12 8v7M5 10.500 12 9l7 1.500M12 15l-3.500 6.500M12 15l3.500 6.500"/>'),book:I('<path d="M12 6C9 4 5.500 4 3 5v14c2.500-1 6-1 9 1 3-2 6.500-2 9-1V5c-2.500-1-6-1-9 1zM12 6v14"/>'),term:I('<path d="M4 18 8.500 6h1L14 18M5.500 14h7M16 12h5M18.500 9.500v5"/>'),game:I('<rect x="2.500" y="7" width="19" height="11" rx="5.500"/><path d="M7.500 10.500v4M5.500 12.500h4M15.500 11.500h.01M18 14h.01"/>'),ward:I('<path d="M3 20V8M3 15h18v5M21 15v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.500" cy="11.500" r="1.500"/>'),rev:I('<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>'),find:I('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20.500 20.500-5-5"/>'),gear:I('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),moon:I('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z" fill="currentColor"/>'),sun:I('<circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.500 1.500M17.500 17.500 19 19M5 19l1.500-1.500M17.500 6.500 19 5"/>'),ok:I('<path d="m5 12.500 5 5L19.500 7"/>'),no:I('<path d="m6 6 12 12M18 6 6 18"/>'),star:I('<path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.500l6.300-.8z" fill="currentColor"/>')};
// speech
let tts=null,ttsTried=false;export async function initTTS(){if(window.claude?.use){try{tts=await claude.use('tts')}catch{}}ttsTried=true}
let btnOn=null,noVoice=0;const clean=s=>s.replace(/[→•]/g,', ').replace(/\s*\/\s*/g,', ').replace(/(^|\s)-(?=\w)/g,'$1');
function device(text,lang,rate){return new Promise(res=>{const sy=window.speechSynthesis;if(!sy)return res(false);sy.cancel();const u=new SpeechSynthesisUtterance(text),L=lang==='vi'?'vi-VN':'en-US';u.lang=L;u.rate=rate;const vs=sy.getVoices();const v=vs.find(v=>v.lang.replace('_','-')===L&&/natural|premium|enhanced|samantha|google/i.test(v.name))||vs.find(v=>v.lang.slice(0,2)===L.slice(0,2));if(v)u.voice=v;u.onend=()=>res(true);u.onerror=()=>res(false);sy.speak(u)})}
export async function say(text,lang='en',btn,rate=S.rate){if(!text)return;btnOn?.classList.remove('on');btnOn=btn;btn?.classList.add('on');text=clean(text).slice(0,1900);let ok=false;
 if(S.voice==='claude'&&tts){try{await tts.speak(text,{language:lang,rate:Math.max(.7,Math.min(1.5,rate))});ok=true}catch(e){if(['interrupted','replaced','stopped','cancelled','aborted'].includes(e?.code))ok=true;if(e?.code==='not_granted')tts=null}}
 if(!ok)ok=await device(text,lang,rate);if(!ok&&btnOn===btn&&(btn||!noVoice++))toast(window.claude?.use?t('No voice on this device. Try Claude voice in settings.','Thiết bị chưa có giọng đọc. Thử giọng Claude trong Cài đặt.'):t('This device has no voice for this language. Add one in its speech settings.','Máy chưa có giọng đọc cho tiếng này. Thêm trong cài đặt giọng nói của máy.'));if(btnOn===btn)btn?.classList.remove('on')}
export function hush(){try{tts?.stop();speechSynthesis?.cancel()}catch{}}
export const spk=(s,l='en',c='')=>`<button class="spk ${c}" data-say="${esc(s)}" data-l="${l}" aria-label="${esc(t('Listen: ','Nghe: ')+s.slice(0,60))}">${ico.spk}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){e.preventDefault();e.stopPropagation();say(b.dataset.say,b.dataset.l||'en',b)}},true);
let tt;export const untoast=()=>{clearTimeout(tt);$('#toast')?.classList.remove('on')};export function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2800)}
export function dialog(html,cls=''){const d=$('#dlg');d.className=cls;d.innerHTML=`<div class="dl"><button class="ic x" data-x aria-label="${t('Close','Đóng')}">${ico.no}</button>${html}</div>`;$('[data-x]',d).onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};if(!d.open)d.showModal();return d}
let smp=null;export async function initAI(){if(window.claude?.use){try{smp=await claude.use('sample')}catch{}}}export const ai=()=>smp;
// spaced repetition: box 0..6
const GAP=[0,1,2,4,8,16,32];
export function mark(id,ok){if(!id)return;const c=S.cards[id]||{b:0,n:0,k:0,d:0};c.n++;if(ok){c.k++;c.b=Math.min(6,c.b+1)}else c.b=0;c.d=dayNo()+(ok?GAP[c.b]:0);c.l=dayNo();if(!ok)c.w=dayNo();S.cards[id]=c;save()}
export const due=()=>Object.keys(S.cards).filter(k=>S.cards[k].d<=dayNo()&&card(k));
export const wrongToday=()=>Object.keys(S.cards).filter(k=>S.cards[k].w===dayNo()&&card(k));
export const mastered=()=>Object.values(S.cards).filter(c=>c.b>=3).length;
const idx=new Map();
for(const b of BODY)idx.set(b.id,{type:'body',o:b,en:b.en,vi:b.vi,say:b.en,hint:b.say,def:b.f});
for(const r of REGIONS)idx.set(r.id,{type:'region',o:r,en:r.en,vi:r.vi,say:r.en.replace(/\(.*?\)/,''),hint:r.say,def:[r.plain,r.note[1]]});
for(const p of PARTS)idx.set(p.id,{type:'part',o:p,en:p.p,vi:p.vi,say:p.ex,hint:p.say,def:[`${p.en}. ${p.ex}: ${p.exE}`,`${p.vi}. ${p.ex}: ${p.exV}`]});
for(const a of ABBR)idx.set(a.id,{type:'abbr',o:a,en:a.a,vi:a.vi,say:a.en,hint:a.en,def:[a.en,a.vi]});
for(const l of LABS)idx.set(l.id,{type:'lab',o:l,en:l.n,vi:'',say:l.n,hint:`${fmt(l.lo)}–${fmt(l.hi)} ${l.u}`,def:[`Low: ${l.low[0]}. High: ${l.high[0]}.`,`Thấp: ${l.low[1]}. Cao: ${l.high[1]}.`]});
for(const s of STEMS)idx.set(s.id,{type:'stem',o:s,en:s.s,vi:s.vi,say:s.ex,hint:s.ex,def:[`${s.en}: ${s.w[0]}`,`${s.vi}: ${s.w[1]}`]});
const PATQ=PAT.map(([id,,e,v,a,we,wv])=>({id,e,v,opts:[{e:a.split('|')[0],v:a.split('|')[1],c:true}],we,wv}));
for(const n of[...NCLEX,...CNAQ,...PATQ])idx.set(n.id,{type:'nclex',o:n,en:n.e,vi:n.v,say:n.e,hint:'',def:[n.opts.filter(o=>o.c).map(o=>o.e).join('; ')+'. '+n.we,n.opts.filter(o=>o.c).map(o=>o.v).join('; ')+'. '+n.wv]});
// Guide and cheat-sheet questions, so a wrong answer returns in the daily review.
for(const e of ECG)idx.set('ecg_'+e.id,{type:'ecg',o:{},en:e.t[0],vi:e.t[1],say:e.t[0],hint:'',def:[e.see[0]+' '+e.do[0],e.see[1]+' '+e.do[1]]});
for(const g of [...GQ,...EQ,...LESSONS.filter(l=>l.course).flatMap(l=>l.q.map(q=>({id:q.key,q})))]){const[e,v,op,k,we,wv]=g.q,[a,b]=op[k].split('|');idx.set(g.id,{type:'gq',o:g.q,en:e,vi:v,say:e,hint:'',def:[a+'. '+we,(b??a)+'. '+wv]})}
for(const s of SHEETS)for(const q of sheetQ(s,0)){const a=q.opts.find(x=>x.ok);idx.set(q.key,{type:'sq',o:q,en:q.e,vi:q.v,say:q.e,hint:'',def:[a.e+'. '+q.why[0],a.v+'. '+q.why[1]]})}
const QTYPE=new Set(['nclex','gq','sq']);export const isQ=c=>QTYPE.has(c.type);
export const card=id=>idx.get(id),allCards=()=>idx;
export function fmt(n){return n>=1000?n.toLocaleString('en-US'):String(n)}
export const strip=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
// With accents typed, words that match them exactly come first: thận before thần.
export const accent=q=>{q=q.trim().normalize('NFC').toLowerCase();return strip(q)===q?null:s=>String(s||'').normalize('NFC').toLowerCase().includes(q)};
export function search(q,n=30){const ex=accent(q);q=strip(q.trim());if(!q)return[];const r=[];for(const[id,c]of idx){if(isQ(c))continue;const e=strip(c.en),v=strip(c.vi||''),x=strip((c.o.plain||'')+' '+(c.o.en||'')+' '+(c.o.ex||''));let s=e.startsWith(q)||v.startsWith(q)?0:e.includes(q)||v.includes(q)?1:x.includes(q)?2:-1;if(s>=0)r.push([ex&&!ex(c.vi)&&!ex(c.en)?s+5:s,e.length,id])}return r.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,n).map(x=>x[2])}
