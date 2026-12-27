// Lab practical: a pin on a 3D model, the student types the name. Also the name checker.
import {$,$$,S,esc,shuf,pickN,t,bi,ico,spk,save,xp,mark,card,strip,toast} from './core.js';
import {DECKS,autoGhost} from './decks.js';import {Atlas,getManifest} from './atlas.js';import {layersOf} from './data-guides.js';import {PROC} from './data-process.js';
import {viewerHTML,openViewer,stopViewer} from './viewer.js';import {BODY,REGIONS} from './data-body.js';
// ---------------------------------------------------------------- what can be asked in each chapter
const deck=id=>DECKS.find(d=>d.id===id).ids;
const NOLAB=new Set('ear fingers toes'.split(' '));
export const LAB={orient:[...deck('surface'),...deck('surface2')],'how-cell':[['cell'],['tissues']],'how-skin':[['needle'],['epidermis']],'how-bone':[...deck('skull'),...deck('spine'),...deck('armbone'),...deck('legbone'),['bone']],'how-muscle':[...deck('facemus'),...deck('trunkmus'),...deck('armmus'),...deck('legmus'),['muscle'],['sarco',[1,2,3,5,7]]],'how-nerve':[...deck('brain'),['head'],['axonap',[0,1]]],'how-sense':[...deck('senses')],'how-endo':['adrenal','thyroid','parathyroid','pituitary','pineal','thymus','pancreas','hypothalamus','ovary','testis',['adrenal']],'how-blood':[['blood']],'how-heart':[...deck('heart'),['heartwall']],'how-vessel':[...deck('arteries'),...deck('veins'),['vessel']],'how-immune':['spleen','thymus','tonsil','appendix',['node']],'how-lung':[...deck('lungs'),['barrier',[1,3,4]],['pleura',[1,2,3,4]]],'how-gut':[...deck('digest'),['gut']],'how-kidney':['kidney','ureter','bladder','urethra','adrenal',['kidney'],['nephro',[0,1,2,3,4,5,6,7]]],'how-repro':[...deck('repro'),['uterus']]};
const partsOf=k=>PROC.find(p=>p.id===k)?.parts||layersOf(k).a;
export const stations=chs=>{const seen=new Set(),o=[];for(const c of chs)for(const x of LAB[c]||[]){if(typeof x==='string'){if(NOLAB.has(x)||seen.has(x)||!card(x))continue;seen.add(x);o.push({id:x})}else{const P=partsOf(x[0]);(x[1]||P.map((_,i)=>i)).forEach(i=>{const k=x[0]+':'+i;if(!seen.has(k)){seen.add(k);o.push({m:x[0],i,p:P[i]})}})}}return o};
// ---------------------------------------------------------------- is the typed name right?
const ALIAS=Object.fromEntries(`fingers|phalanges|phalanx|finger phalanges
toes|phalanges|phalanx
hip|os coxae|coxal bone|pelvic bone|innominate bone|ilium
sternum|body of sternum|sternum body|breastbone
manubrium|manubrium of sternum
atlas|c1|first cervical vertebra
axis|c2|second cervical vertebra
disc|disc|disk|intervertebral disk
trueribs|rib|ribs|vertebrosternal ribs
falseribs|rib|vertebrochondral ribs
floatribs|floating rib
cuneiforms|cuneiform
scm|scm
lats|lats
quadlumb|ql
tfl|tensor fasciae latae|tensor fascia latae|tfl|it band|iliotibial band|iliotibial tract
adductors|adductor|adductor magnus|adductor longus|adductors
wristflex|wrist flexors|flexors|forearm flexors|flexor carpi radialis|flexor carpi ulnaris
wristext|wrist extensors|extensors|forearm extensors|extensor digitorum
fibularis|fibularis longus|peroneus longus|fibularis|peroneus|fibularis brevis
edl|edl
pelvicfloor|levator ani|pelvic floor|pelvic diaphragm
achilles|achilles tendon|calcaneal tendon|achilles
ventricles|ventricle|left ventricle|right ventricle
mitral|mitral valve|bicuspid valve|left atrioventricular valve|left av valve
tricuspid|tricuspid valve|right atrioventricular valve|right av valve
aorticvalve|aortic semilunar valve
pulmvalve|pulmonic valve|pulmonary semilunar valve
coronary|coronary artery
aorta|aorta|aortic arch|ascending aorta|arch of aorta
descaorta|thoracic aorta|abdominal aorta
brachioceph|brachiocephalic trunk|innominate artery
carotid|carotid artery|common carotid
intcarotid|internal carotid
mesenteric|superior mesenteric artery|inferior mesenteric artery|mesenteric artery
iliacart|common iliac artery|external iliac artery|iliac artery
dorsalis|dorsalis pedis artery|anterior tibial artery|dorsalis pedis|dorsal pedis artery
pulmart|pulmonary artery|pulmonary trunk
svc|svc
ivc|ivc
subclavvein|subclavian vein|brachiocephalic vein
portal|portal vein|hepatic portal vein
femoralvein|femoral vein|popliteal vein
saphenous|saphenous vein|long saphenous vein
cubital|median cubital|antecubital vein
precentral|motor cortex|primary motor cortex|precentral gyrus
postcentral|sensory cortex|somatosensory cortex|postcentral gyrus
medulla|medulla
basal|basal ganglia|basal nuclei|basal nucleus
brainvent|ventricles|ventricle|lateral ventricle|brain ventricles
opticnerve|cranial nerve 2|cn 2
vagus|vagus|cranial nerve 10|cn 10
facialnerve|cranial nerve 7|cn 7
vitreous|vitreous humor|vitreous
eyemuscles|extrinsic eye muscles|eye muscles|extraocular muscle|rectus muscles
lacrimal|tear gland
nose|nasal cavity|nose|nasal cartilage|nasal conchae|nasal concha
vocal|vocal cord|vocal fold|true vocal cords
bronchi|bronchus|bronchial tree|primary bronchus|main bronchus
rlung|lung|right lung
llung|lung|left lung
salivary|submandibular gland|sublingual gland|salivary gland
esophagus|oesophagus
asccolon|ascending colon|cecum|large intestine|colon
transcolon|transverse colon
gallbladder|gall bladder
bladder|bladder
adrenal|suprarenal gland
pituitary|hypophysis
testis|testis|testicle
vas|vas deferens|ductus deferens
ovary|ovary
tubes|fallopian tube|uterine tube|oviduct
cephalicR|head
costal|rib cartilage
cervical|cervical spine|cervical vertebra
thoracic|thoracic spine|thoracic vertebra
lumbar|lumbar spine|lumbar vertebra
tonsil|tonsil
cell:0|cell membrane|plasma membrane
cell:2|mitochondrion
tissues:0|epithelium|epithelial tissue
tissues:1|connective tissue
tissues:2|muscle tissue
tissues:3|nervous tissue|nerve tissue
needle:2|hypodermis|subcutaneous|subcutaneous tissue|subcutaneous layer|fat|adipose tissue
epidermis:0|stratum corneum
epidermis:1|stratum lucidum
epidermis:2|stratum granulosum
epidermis:3|stratum spinosum
epidermis:4|stratum basale|stratum germinativum
bone:1|cortical bone
bone:2|cancellous bone|trabecular bone
bone:3|bone marrow|medullary cavity|yellow marrow
muscle:3|myofibril
sarco:3|sr
sarco:5|actin|thin filament
sarco:7|myosin|thick filament
axonap:0|myelin sheath
axonap:1|node of ranvier
head:0|cranium
head:2|arachnoid mater
head:4|grey matter|cerebral cortex|cortex
adrenal:0|zona glomerulosa
adrenal:1|zona fasciculata
adrenal:2|zona reticularis
adrenal:3|adrenal medulla
blood:0|plasma
blood:1|buffy coat|white cells and platelets
blood:2|red cells|erythrocytes|red blood cells|rbc|hematocrit
heartwall:1|pericardial cavity
heartwall:2|visceral pericardium
vessel:0|tunica interna|intima
vessel:1|media
vessel:2|adventitia|tunica adventitia
node:0|lymph node capsule
barrier:1|alveolar wall|alveolar epithelium|type i alveolar cell|pneumocyte
barrier:3|capillary wall|capillary endothelium|endothelium
barrier:4|red blood cell|erythrocyte|rbc
pleura:2|pleural cavity
pleura:4|alveolus|air sacs
gut:2|muscularis externa
gut:3|adventitia|visceral peritoneum
kidney:0|renal capsule|fibrous capsule
kidney:1|renal cortex
kidney:2|renal medulla|renal pyramids|renal pyramid
kidney:3|pelvis
nephro:0|afferent arteriole
nephro:2|bowmans capsule|bowman s capsule|glomerular capsule
nephro:3|proximal convoluted tubule|pct
nephro:4|descending loop of henle|descending limb|descending limb of loop of henle|loop of henle|nephron loop
nephro:5|ascending loop of henle|ascending limb|ascending limb of loop of henle|loop of henle|nephron loop
nephro:6|distal convoluted tubule|dct
eyecoats:0|fibrous tunic|sclera|sclera and cornea
eyecoats:1|vascular tunic|uvea|choroid`.split('\n').map(l=>{const[k,...a]=l.split('|');return[k,a]}));
const one=w=>w.length<4||/(ss|us|is|as)$/.test(w)?w:/ies$/.test(w)?w.slice(0,-3)+'y':w.endsWith('s')?w.slice(0,-1):w;
const norm=s=>strip(s).trim().replace(/ a\.?$/,' artery').replace(/ v\.?$/,' vein').replace(/ n\.?$/,' nerve').replace(/ m\.?$/,' muscle').replace(/['’]s\b/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(w=>!/^(the|of|a|an|region|area)$/.test(w)).map(one).join(' ').replace(/^r /,'right ').replace(/^l /,'left ');
const GEN=/ (bone|gland|muscle|lobe|valve|region|stratum)$/;
const keyOf=s=>s.id||s.m+':'+s.i,enOf=s=>s.id?card(s.id).en:s.p.e,viOf=s=>s.id?card(s.id).vi:s.p.v;
const variants=(k,en)=>{const base=en.replace(/\(.*?\)/g,' '),ins=[...en.matchAll(/\((.*?)\)/g)].flatMap(m=>m[1].split(/,| and /)).filter(x=>!/\d/.test(x)&&x.trim().length>3);const v=new Set([en,base,...ins,...(ALIAS[k]||[])].map(norm).filter(Boolean));if(ins.length===1&&/^\w+ \(\w+\) \w+/.test(en))v.add(norm(en.replace(/^\w+ \((\w+)\)/,'$1')));return v};
let ALLN=null;const allNames=()=>ALLN??=[...BODY.filter(b=>card(b.id)).map(b=>[b.id,variants(b.id,b.en)]),['x-ilium',new Set(['ilium'])]];
const dist=(a,b)=>{if(Math.abs(a.length-b.length)>3)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]};
// ok: right. how: '' exact, 'spell' small slip, 'full' right but short, 'vi' typed in Vietnamese
export function judgeName(st,typed){const k=keyOf(st),q=norm(typed);if(!q)return{ok:false,empty:true};const V=variants(k,enOf(st));if(k==='perineal'&&q==='peroneal')return{ok:false};if(V.has(q))return{ok:true,how:''};
  const short=[...V].filter(v=>GEN.test(v)).map(v=>v.replace(GEN,''));if(short.includes(q))return{ok:true,how:'full'};if(V.has(q.replace(GEN,'')))return{ok:true,how:''};
  const region=st.id&&card(st.id).type==='region';if(!region&&!st.m){const o=allNames().find(([id,v])=>id!==st.id&&v.has(q));if(o)return{ok:false,other:o[0]}}
  const lim=n=>n<5?0:n<8?1:2,d=Math.min(...[...V,...short].map(v=>dist(q,v)<=lim(v.length)?dist(q,v):9));
  if(d<9){const near=st.m||region?9:Math.min(9,...allNames().filter(([id])=>id!==st.id).flatMap(([,v])=>[...v].map(x=>dist(q,x))));if(d<near)return{ok:true,how:'spell'}}
  const vi=viOf(st).split(/[,(;]/)[0];if(strip(typed).trim().length>2&&strip(vi).trim()===strip(typed).trim())return{ok:false,vi:true};return{ok:false}}
// ---------------------------------------------------------------- running it
let live=null,tm=0;export function stopLab(){clearInterval(tm);live?.dispose();live=null}
let sysOf=null;
export async function runLab(host,list,{title,exam,exit,again,done}){stopLab();let i=0,right=0;const log=[];sysOf??=Object.fromEntries((await getManifest()).filter(m=>m.id).map(m=>[m.id,m.sys]));
 host.innerHTML=`<div class="qz labq"><div class="qh"><button class="ic" data-exit aria-label="${t('Leave','Thoát')}">${ico.no}</button><div class="bar"><i></i></div><b data-n></b></div><div class="stage q3 labs"><div class="gl"></div><div class="mi" hidden></div><p class="labm"></p></div><h2 class="q">${t('What is the pink part?','Phần màu hồng là gì?')}</h2><p class="small mute" data-sub></p><form class="labf"><input class="srch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" lang="en" aria-label="${t('Type the English name','Gõ tên tiếng Anh')}" placeholder="${t('Type the English name','Gõ tên tiếng Anh')}"><button class="btn">${t('Check','Kiểm tra')}</button></form><div class="row labh"></div><div class="fb" aria-live="polite"></div></div>`;
 const inp=$('input',host),fb=$('.fb',host),help=$('.labh',host),msg=$('.labm',host),q2=$('h2.q',host),sub=$('[data-sub]',host);$('[data-exit]',host).onclick=()=>{stopLab();stopViewer();exit()};
 const gl=$('.gl',host),mi=$('.mi',host);
 const show=async st=>{msg.textContent=t('Loading the model…','Đang tải mô hình…');msg.hidden=false;try{
   if(st.m){gl.hidden=true;mi.hidden=false;mi.innerHTML=viewerHTML('micro',st.m,'','');const v=await openViewer($('.v3',mi));if(!v||list[i]!==st)return;v.tap=()=>{};v.names=false;v.pick(st.i,true);v.play=false;v.draw()}
   else{stopViewer();mi.hidden=true;mi.innerHTML='';gl.hidden=false;const a=live??=new Atlas(gl,{lite:true});a.size();const c=card(st.id);if(c.type==='region'){await a.setMode('surface');await a.selectRegion(c.o)}else{a.mode='body';a.region=null;const s=sysOf[st.id]||'bone';await a.setLayers([...new Set([s,'bone'])]);if(list[i]!==st||a.dead)return;a.ghost=s!=='bone'||autoGhost(st.id);await a.select(st.id)}}
   msg.hidden=true}catch(e){console.error(e);msg.textContent=t('This model could not load. Tap Skip.','Không tải được mô hình này. Bấm Bỏ qua.')}};
 let tries=0,left=0;const next=()=>{clearInterval(tm);if(i>=list.length)return finish();const st=list[i];tries=0;fb.innerHTML='';inp.value='';inp.disabled=false;$('.labf',host).hidden=false;$('.bar i',host).style.width=i/list.length*100+'%';$('[data-n]',host).textContent=`${i+1}/${list.length}`;
   q2.textContent=st.m?t('Name the solid part. The rest is faded.','Phần đậm là gì? Phần còn lại đã làm mờ.'):card(st.id).type==='region'?t('What is the medical name of this region?','Vùng này tên y khoa là gì?'):t('What is the pink part?','Phần màu hồng là gì?');sub.textContent=t('Turn and zoom the model. Drag with one finger.','Xoay và phóng to mô hình. Kéo bằng một ngón.');
   help.innerHTML=exam?`<span class="mute" data-t></span><button class="btn two sm" data-skip>${t('Skip','Bỏ qua')}</button>`:`<button class="btn two sm" data-hint>${t('Hint','Gợi ý')}</button><button class="btn two sm" data-skip>${t('Show me','Chỉ cho tôi')}</button>`;
   $('[data-skip]',host).onclick=()=>settle(false,'');const h=$('[data-hint]',host);if(h){let n=0;h.onclick=()=>{n++;const w=enOf(st).replace(/ *\(.*?\)/g,'');sub.textContent=w.split(' ').map(x=>x.slice(0,n)+' _'.repeat(Math.max(0,x.length-n))).join('   ')}}
   show(st);if(exam){left=60;const T=$('[data-t]',host),tick=()=>{T.textContent=t(`${left} seconds`,`Còn ${left} giây`);if(left--<=0){clearInterval(tm);settle(judgeName(st,inp.value).ok,inp.value)}};tick();tm=setInterval(()=>host.isConnected&&inp.isConnected?tick():clearInterval(tm),1000)}};
 const settle=(ok,typed,how)=>{clearInterval(tm);const st=list[i];log.push({st,ok,typed});if(ok){right++;xp(5)}if(st.id)mark(st.id,ok);if(exam){i++;return next()}
   inp.disabled=true;inp.blur();$('.labf',host).hidden=true;help.innerHTML='';const c=st.id&&card(st.id),en=enOf(st),d=c?c.def:st.p.ne?[st.p.ne,st.p.nv||st.p.ne]:null,mix=c?.o?.mix;
   fb.innerHTML=`<div class="why ${ok?'':'no'}"><h4>${ok?t('Correct','Chính xác'):t('This is the one to remember','Phần này cần nhớ')}</h4><div class="row" style="flex-wrap:nowrap"><p class="ra sp" style="font-size:1.25em"><b>${esc(en)}</b>${S.lang==='en'?'':`<br><span lang="vi">${esc(viOf(st))}</span>`}</p>${spk(c?c.say:en)}</div>${how==='spell'?`<p>${bi('Your spelling is a little off. In class, spelling can cost points.','Bạn viết sai chính tả một chút. Ở lớp, sai chính tả có thể bị trừ điểm.')}</p>`:how==='full'?`<p>${bi('Right. On the test, write the full name.','Đúng rồi. Khi thi hãy viết đủ tên.')}</p>`:''}${d?`<p>${bi(...d)}</p>`:''}${c?.o?.tip?`<h5>${t('Memory tip','Mẹo nhớ')}</h5><p>${bi(...c.o.tip)}</p>`:''}${mix?.en?`<h5>${t('Do not mix up','Đừng nhầm')}</h5><p>${bi(mix.en,mix.vi)}</p>`:''}</div><button class="btn" data-next>${i+1<list.length?t('Next station','Trạm tiếp theo'):t('See my score','Xem điểm')}</button>`;const b=$('[data-next]',host);b.onclick=()=>{i++;next();main_top(host)};b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})};
 const main_top=h=>{const m=h.closest('main');if(m)m.scrollTop=0};
 $('.labf',host).onsubmit=e=>{e.preventDefault();const st=list[i],v=inp.value;if(!v.trim())return inp.focus();if(exam)return settle(judgeName(st,v).ok,v);const r=judgeName(st,v);if(r.ok)return settle(true,v,r.how);
   if(r.vi){fb.innerHTML=`<div class="why"><p>${bi('Right part. Now type its English name.','Đúng phần rồi. Giờ gõ tên tiếng Anh nhé.')}</p></div>`;return inp.select()}
   if(!tries++){const o=r.other&&card(r.other);fb.innerHTML=`<div class="why no"><p>${o?bi(`${o.en} is a different part. Look again, you have one more try.`,`${o.en} là phần khác. Nhìn lại nhé, bạn còn một lần nữa.`):bi('Not yet. Look again or tap Hint. You have one more try.','Chưa đúng. Nhìn lại hoặc bấm Gợi ý. Bạn còn một lần nữa.')}</p></div>`;return inp.select()}settle(false,v)};
 const finish=()=>{stopLab();stopViewer();const pct=Math.round(right/list.length*100),miss=log.filter(x=>!x.ok);done?.(pct);save();host.innerHTML=`<div class="qz res"><p>${esc(title)}</p><div class="big">${pct}%</div><h2>${pct>=90?t('Excellent work','Xuất sắc'):pct>=70?t('Passed. Keep going','Đạt rồi, tiếp tục nhé'):t('Good practice. Names stick after a few rounds','Luyện tốt lắm. Vài vòng nữa là nhớ')}</h2><p>${t(`${right} of ${list.length} stations`,`Đúng ${right} trên ${list.length} trạm`)}</p>${miss.length?`<h3 class="unit" style="text-align:left">${t('Look at these again','Xem lại những phần này')}</h3><div class="scroll"><table><thead><tr><th>${t('Name','Tên')}</th><th>${t('You wrote','Bạn viết')}</th></tr></thead><tbody>${miss.map(x=>`<tr><td><b>${esc(enOf(x.st))}</b>${S.lang==='en'?'':`<br><span lang="vi">${esc(viOf(x.st))}</span>`}</td><td>${esc(x.typed||'')||t('nothing','bỏ trống')}</td></tr>`).join('')}</tbody></table></div>`:''}<div class="row" style="justify-content:center;margin-top:18px">${miss.length?`<button class="btn" data-m>${t('Practice the missed ones','Luyện lại phần sai')}</button>`:''}<button class="btn ${miss.length?'two':''}" data-a>${t('New round','Vòng mới')}</button><button class="btn two" data-exit>${t('Back','Quay lại')}</button></div></div>`;main_top(host);$('[data-exit]',host).onclick=exit;$('[data-a]',host).onclick=again;const m=$('[data-m]',host);if(m)m.onclick=()=>runLab(host,shuf(miss.map(x=>x.st)),{title,exam:false,exit,again})};
 next()}
