// Guide blocks, function maps and cheat-sheet pages.
import {$,$$,S,esc,same,t,bi,nm,ico,spk,say,save,card,shuf,pickN,fmt} from './core.js';
import {MAPS} from './maps.js';import {SHEETS,SGROUP,sheetQ} from './data-sheets.js';import {GUIDES,layersOf} from './data-guides.js';import {T3} from './data-tissue.js';import {setNames} from './micro.js';import {PROC} from './data-process.js';import './proc3d.js';
import {padHTML,wirePads} from './draw.js';import {run,qBody} from './quiz.js';import {tile,floor,step,art,shade} from './iso.js';import {viewerHTML,watchViewers,stopViewer,openViewer,OVT,PAL} from './viewer.js';
export {PAL,stopViewer};setNames(k=>PROC.find(p=>p.id===k)?.parts||T3[k]||layersOf(k).a);
const RAMP=['#e2406c','#d04a84','#b65598','#9760a6','#7169ad','#4a6fa8'];
const ramp=(i,n)=>RAMP[n<2?0:Math.round(i*(RAMP.length-1)/(Math.max(n,5)-1))%RAMP.length];
export const MAPT={brain:'Brain lobes|Các thùy não',brainin:'Deep inside the brain|Sâu bên trong não',heart:'Heart from the front|Tim nhìn từ trước',valves:'Four heart valves|Bốn van tim',lungs:'Airway and lungs|Đường thở và phổi',gut:'Digestive tract|Ống tiêu hóa',liver:'Liver and its neighbors|Gan và các cơ quan kế bên',urinary:'Urinary system|Hệ tiết niệu',glands:'Hormone glands|Các tuyến nội tiết',immune:'Immune organs|Cơ quan miễn dịch',eye:'Eye, cut open|Mắt cắt đôi',skull:'Skull bones|Xương sọ',ribs:'Chest bones|Xương lồng ngực',spine:'Spine|Cột sống',armb:'Arm bones|Xương tay',wrist:'Eight wrist bones|Tám xương cổ tay',legb:'Leg bones|Xương chân',foot:'Foot bones|Xương bàn chân',face:'Face muscles|Cơ mặt',musf:'Front muscles|Cơ phía trước',musb:'Back muscles|Cơ phía sau',arteries:'Main arteries|Động mạch chính',veins:'Main veins|Tĩnh mạch chính',female:'Female organs|Cơ quan sinh dục nữ',male:'Male organs|Cơ quan sinh dục nam'};
const MG=[['Brain and senses','Não và giác quan',['brain','brainin','eye']],['Heart, vessels, lungs','Tim, mạch máu, phổi',['heart','valves','arteries','veins','lungs']],['Belly, kidneys, hormones','Bụng, thận, hormone',['gut','liver','urinary','glands','immune','female','male']],['Bones','Xương',['skull','ribs','spine','armb','wrist','legb','foot']],['Muscles','Cơ',['face','musf','musb']]];
// What a nurse sees when the part is hurt.
const HURT=Object.fromEntries(`frontallobe|Poor judgment, change in personality, trouble planning|Phán đoán kém, đổi tính, khó lên kế hoạch
precentral|Weakness on the opposite side|Yếu nửa người bên đối diện
postcentral|Numbness on the opposite side|Tê nửa người bên đối diện
parietallobe|Ignores one side, gets lost, cannot name by touch|Bỏ quên một bên, lạc đường, sờ mà không nhận ra đồ vật
temporallobe|New memories do not stay; speech makes no sense|Không giữ được trí nhớ mới; nói vô nghĩa
occipitallobe|Loses part of vision with healthy eyes|Mất một phần thị lực dù mắt khỏe
cerebellum|Staggers, misses the cup when reaching|Đi loạng choạng, với cốc bị trượt
midbrain|Pupil does not react to light|Đồng tử không phản ứng ánh sáng
pons|Strange breathing pattern, tiny pupils|Kiểu thở lạ, đồng tử nhỏ xíu
medulla|Breathing or heartbeat can stop|Có thể ngừng thở hoặc ngừng tim
thalamus|Loss of feeling on one side|Mất cảm giác một bên
hypothalamus|Temperature, thirst or sleep out of control|Rối loạn nhiệt độ, khát hoặc giấc ngủ
hippocampus|Forgets what you said five minutes ago|Quên điều bạn vừa nói năm phút trước
amygdala|Fear or anger does not fit the situation|Sợ hoặc giận không hợp hoàn cảnh
callosum|The two hands do not work together|Hai tay không phối hợp
basal|Tremor, stiffness, slow start (Parkinson)|Run, cứng, khó bắt đầu cử động (Parkinson)
brainvent|Extra fluid: headache, vomiting, sleepiness|Ứ dịch: đau đầu, nôn, ngủ gà
pituitary|Several hormones fail; vision may narrow|Nhiều hormone bị thiếu; có thể thu hẹp thị trường
pineal|Poor sleep rhythm|Rối loạn nhịp ngủ
ra|Uneven pulse if atrial fibrillation|Mạch không đều nếu rung nhĩ
la|Clots can form here in atrial fibrillation|Dễ tạo cục máu đông khi rung nhĩ
ventricles|Heart failure: breathless, swollen legs|Suy tim: khó thở, phù chân
aorta|Tearing pain in the chest or back|Đau như xé ở ngực hoặc lưng
pulmart|A clot here: sudden breathlessness|Cục máu ở đây: khó thở đột ngột
svc|Swollen face and arms if blocked|Phù mặt và tay nếu bị tắc
coronary|Chest pain, heart attack|Đau ngực, nhồi máu cơ tim
mitral|Murmur, breathless on stairs|Tiếng thổi, khó thở khi leo cầu thang
aorticvalve|Fainting or chest pain on effort|Ngất hoặc đau ngực khi gắng sức
nose|Bleeding, dry with oxygen tubing|Chảy máu, khô khi dùng oxy
pharynx|Sore throat, trouble swallowing|Đau họng, khó nuốt
epiglottis|Swelling closes the airway: drooling, stridor|Sưng làm bít đường thở: chảy dãi, thở rít
larynx|Hoarse voice|Khàn tiếng
trachea|Pushed to one side in tension pneumothorax|Bị đẩy lệch trong tràn khí áp lực
bronchi|Cough with mucus|Ho có đờm
rlung|Aspiration pneumonia is more common here|Viêm phổi hít hay gặp ở đây hơn
llung|Crackles in heart failure or pneumonia|Ran nổ khi suy tim hoặc viêm phổi
diaphragm|Hiccups, weak breathing|Nấc cụt, thở yếu
esophagus|Heartburn, food gets stuck|Ợ nóng, nuốt vướng
stomach|Burning pain, black stool if bleeding|Đau rát, phân đen nếu chảy máu
duodenum|Ulcer pain a few hours after food|Đau loét vài giờ sau ăn
jejunum|Weight loss, poor absorption|Sụt cân, kém hấp thu
ileum|Low vitamin B12|Thiếu vitamin B12
appendix|Pain moves to the lower right|Đau chuyển xuống dưới phải
asccolon|Hidden bleeding, anemia|Chảy máu ẩn, thiếu máu
desccolon|Narrow stool, constipation|Phân nhỏ dẹt, táo bón
sigmoid|Diverticulitis: pain lower left|Viêm túi thừa: đau dưới trái
rectum|Bright red blood, fecal impaction|Máu đỏ tươi, ứ phân
liver|Yellow skin, swollen belly, bruises|Vàng da, bụng báng, dễ bầm
gallbladder|Right upper pain after fatty food|Đau trên phải sau khi ăn mỡ
pancreas|Pain into the back; high sugar|Đau lan ra lưng; đường huyết cao
spleen|Injury bleeds a lot; more infections without it|Vỡ thì chảy máu nhiều; cắt rồi dễ nhiễm trùng
kidney|Little urine, swelling, high potassium|Ít nước tiểu, phù, kali cao
ureter|Stone: waves of terrible side pain|Sỏi: đau hông từng cơn dữ dội
bladder|Burning, urgency, or cannot empty|Rát, buồn tiểu gấp, hoặc bí tiểu
urethra|Burning; catheter infections start here|Rát; nhiễm trùng ống thông bắt đầu ở đây
adrenal|Low pressure and weakness (Addison)|Huyết áp thấp, yếu (Addison)
thyroid|Too slow or too fast body|Cơ thể quá chậm hoặc quá nhanh
parathyroid|Low calcium: tingling, spasm|Canxi thấp: tê, co rút
thymus|Weak T cells in babies born without it|Trẻ sinh ra thiếu tuyến ức thì tế bào T yếu
tonsil|Sore throat, white patches|Đau họng, mảng trắng
ovary|One-sided pain|Đau một bên
testis|Sudden severe pain is an emergency|Đau dữ dội đột ngột là cấp cứu
uterus|Heavy bleeding, cramps|Ra máu nhiều, đau co thắt
cervix|Bleeding after sex; screened with a Pap test|Chảy máu sau quan hệ; tầm soát bằng Pap
tubes|Ectopic pregnancy: pain, dizziness|Thai ngoài tử cung: đau, chóng mặt
prostate|Weak stream, up at night|Tia nước tiểu yếu, tiểu đêm
cornea|Pain, tearing, scratches|Đau, chảy nước mắt, trầy xước
lens|Cataract: cloudy vision|Đục thủy tinh thể: nhìn mờ
retina|Flashes, a curtain over vision|Chớp sáng, như màn che trước mắt
iris|Pupils of different size|Hai đồng tử không đều
opticnerve|Loses vision in glaucoma|Mất thị lực trong glaucoma
eyemuscles|Double vision|Nhìn đôi
femur|Leg shorter and turned outward|Chân ngắn hơn và xoay ngoài
hip|Bleeding inside the pelvis|Chảy máu trong khung chậu
patella|Cannot straighten the knee|Không duỗi được gối
tibia|Swelling, tight calf: check the pulse|Sưng, căng bắp chân: kiểm tra mạch
calcaneus|First place for a heel pressure injury|Nơi dễ loét gót nhất
sacrum|First place for a pressure injury in bed|Nơi dễ loét nhất khi nằm lâu
coccyx|Pain when sitting|Đau khi ngồi
humerus|Wrist may drop if the nerve is hurt|Bàn tay rũ nếu tổn thương dây thần kinh
radius|Wrist fracture after a fall on the hand|Gãy cổ tay sau khi chống tay ngã
clavicle|Shoulder drops|Vai xệ xuống
scaphoid|Pain at the base of the thumb; heals slowly|Đau gốc ngón cái; lâu lành
lunate|Dislocated in heavy falls; numb fingers|Trật khi ngã mạnh; tê ngón
trueribs|Pain with every breath|Đau theo từng nhịp thở
floatribs|May injure the kidney behind|Có thể làm tổn thương thận phía sau
sternum|Pain from CPR or a crash|Đau sau CPR hoặc tai nạn
cervical|Do not move the neck: risk of paralysis|Không cử động cổ: nguy cơ liệt
lumbar|Back pain; numb legs need help now|Đau lưng; tê hai chân phải báo ngay
disc|Pain shoots down one leg|Đau lan xuống một chân
temporal|Hit here can bleed fast inside|Bị đánh vào đây dễ chảy máu trong
mandible|Trouble biting and speaking|Khó cắn, khó nói
masseter|Tight jaw, grinding teeth|Căng hàm, nghiến răng
zygomaticus|One side of the smile falls in stroke|Một bên miệng xệ khi đột quỵ
deltoid|Sore after a vaccine|Đau sau tiêm vắc xin
biceps|Sudden pop and a bulge if torn|Nghe bựt và nổi cục nếu đứt
rectusfem|Hard to stand from a chair|Khó đứng dậy khỏi ghế
tibant|Foot drags (foot drop)|Kéo lê bàn chân (foot drop)
glutmax|Hard to climb stairs|Khó leo cầu thang
gastroc|One warm swollen calf: think DVT|Một bắp chân ấm, sưng: nghĩ đến DVT
achilles|Cannot stand on tiptoe if torn|Không kiễng chân được nếu đứt
trapezius|Tight neck and shoulders|Căng cổ vai
carotid|Never press both sides at once|Không bao giờ ấn cả hai bên cùng lúc
radialart|Hand pale and cold if blocked|Bàn tay tái, lạnh nếu tắc
brachialart|Place for the blood pressure cuff|Nơi đo huyết áp
femoralart|Bleeds after heart catheter: check the groin|Chảy máu sau thông tim: kiểm tra bẹn
dorsalis|No pulse and cold foot: report now|Mất mạch, chân lạnh: báo ngay
jugular|Bulges in right heart failure|Nổi rõ khi suy tim phải
femoralvein|DVT: swollen leg|DVT: chân sưng
saphenous|Varicose veins|Giãn tĩnh mạch
cubital|Bruise after a blood draw|Bầm sau khi lấy máu`.split('\n').map(l=>{const[a,e,v]=l.split('|');return[a,[e,v]]}));
export const hurt=id=>HURT[id];
const M3=['Red marrow in this bone makes blood cells, B cells and T cell parents.','Tủy đỏ trong xương này tạo tế bào máu, tế bào B và tiền thân tế bào T.'];const OVR={immune:{femur:M3,sternum:M3,hip:M3}};Object.assign(OVT,OVR);const defOf=(k,id)=>OVR[k]?.[id]||card(id).def;
const mt=k=>MAPT[k].split('|');
// poster ------------------------------------------------------------
export function poster(k,bare){const m=MAPS[k];const li=(p,i)=>{const id=p[0],c=card(id),h=OVR[k]?.[id]?null:HURT[id];return`<li data-p="${i}" style="--c:${PAL[i%12]}"><button data-hi="${i}"><i>${i+1}</i><span><b>${esc(c.en)}</b>${S.lang==='en'?'':`<small lang="vi">${esc(c.vi)}</small>`}</span></button><p>${bi(...defOf(k,id))}</p>${h?`<p class="hurt"><strong>${t('If hurt','Khi tổn thương')}:</strong> ${bi(...h)}</p>`:''}</li>`};
 return`<div class="poster" data-map="${k}">${viewerHTML('map',k,`maps/${k}.webp`,mt(k)[0])}${k==='glands'?`<p class="small mute">${bi('Seen whole, the small glands are drawn larger than real. Tap one to zoom in at its true size.','Khi xem toàn thân, tuyến nhỏ được vẽ to hơn thật. Chạm vào một tuyến để phóng tới, lúc đó là kích thước thật.')}</p>`:''}<ol class="pl">${m.p.map(li).join('')}</ol></div>${bare?'':`<div class="row" style="margin:14px 0 22px"><button class="btn sm" data-mq="${k}">${t('Quiz this model','Đố vui mô hình này')}</button><button class="btn two sm" data-m3="${m.p[0][0]}">${t('Open in the body lab','Mở trong phòng 3D')}</button></div>`}${padHTML('b-'+k,mt(k),`maps/${k}.webp`,m.p.map(p=>{const c=card(p[0]);return[c.en,c.vi]}))}`}
export function wire(root,{quiz,open3}){watchViewers(root);wirePads(root);
 $$('.poster,.lay3',root).forEach(p=>{const v3=$('.v3',p);if(!v3)return;const mark=i=>$$('li[data-p]',p).forEach(x=>x.classList.toggle('on',+x.dataset.p===i));v3.addEventListener('part',e=>mark(e.detail));$$('[data-hi]',p).forEach(b=>b.onclick=async()=>{const i=+b.dataset.hi;mark(i);v3.scrollIntoView({block:'nearest',behavior:'smooth'});try{(await openViewer(v3)).pick(i)}catch{}})});
 $$('[data-mq]',root).forEach(b=>b.onclick=()=>quiz(mapQuiz(b.dataset.mq),mt(b.dataset.mq),'map-'+b.dataset.mq));$$('[data-m3]',root).forEach(b=>b.onclick=()=>open3(b.dataset.m3));
 $$('.pathb',root).forEach(p=>{const st=$$('.stp',p),bt=$('[data-walk]',p);let tm=0,turn=0;const go=i=>{st.forEach((x,k)=>x.classList.toggle('on',k===i));if(i>=st.length||!p.isConnected){bt.textContent=t('Walk through it','Đi từng bước');clearTimeout(tm);tm=0;return}const me=++turn;tm=1;Promise.all([say(st[i].dataset.say),new Promise(r=>setTimeout(r,1500))]).then(()=>{if(me===turn&&tm)tm=setTimeout(()=>go(i+1),350)})};bt.onclick=()=>{if(tm){turn++;clearTimeout(tm);tm=0;go(st.length)}else{bt.textContent=t('Stop','Dừng');go(0)}};st.forEach((x,k)=>x.onclick=()=>{st.forEach(y=>y.classList.remove('on'));x.classList.add('on');say(x.dataset.say)})})}
export function mapQuiz(k){const m=MAPS[k],ids=m.p.map(p=>p[0]),q=[];const o=(id,ok,h)=>{const c=card(id),w=h&&HURT[id];return{e:c.en,v:c.vi,ok:!!ok,w:ok?null:w?['When this part is hurt: '+w[0],'Khi phần này tổn thương: '+w[1]]:['Its job: '+c.def[0],'Việc của phần này: '+c.def[1]]}};m.p.forEach(([id,x,y],i)=>{const c=card(id),w=pickN(ids.filter(z=>z!==id),3);if(x||y)q.push({key:id,body:id,e:'What is the pink part? Turn the model if you need to.',v:'Phần màu hồng là gì? Xoay mô hình nếu cần.',opts:[o(id,1),...w.map(z=>o(z))],why:defOf(k,id)});const h=HURT[id];if(OVR[k]?.[id])return;if(h)q.push({key:id,e:`Which part is hurt? ${h[0]}`,v:`Phần nào bị tổn thương? ${h[1]}`,opts:[o(id,1),...pickN(ids.filter(z=>z!==id&&HURT[z]),3).map(z=>o(z,0,1))],why:[c.en+': '+c.def[0],c.en+': '+c.def[1]]});else q.push(qBody(id,'func'))});return pickN(q,12)}
// blocks --------------------------------------------------------------
const pair=p=>S.lang==='en'?esc(p[0]):S.lang==='vi'?esc(p[1]):same(p[0],p[1])?esc(p[0]):`${esc(p[0])}<small lang="vi">${esc(p[1])}</small>`;
export function block2(b){
 if(b.k==='steps')return`<ol class="steps">${b.a.map(([e,v],i)=>`<li>${step(ramp(i,b.a.length),i+1)}<div>${bi(e,v)}</div></li>`).join('')}</ol>`;
 if(b.k==='layers')return`<div class="lay3" data-lay="${b.m}">${viewerHTML('micro',b.m,`micro/${b.m}.webp`,b.e)}<ol>${b.a.map((x,i)=>`<li data-p="${i}" style="--c:${PAL[i%12]}"><button class="th" data-hi="${i}" aria-label="${esc(t('Show in 3D: ','Xem trong 3D: ')+x.e)}"><img src="micro/${b.m}-${i}.webp" alt="${esc(x.e)}" loading="lazy" width="320" height="240"><i>${i+1}</i></button><div><b>${nm(x.e,x.v)}</b>${x.ne?`<p>${bi(x.ne,x.nv||x.ne)}</p>`:''}</div>${spk(x.e,'en','xs')}</li>`).join('')}</ol></div>${padHTML('m-'+b.m,[b.e,b.v],`micro/${b.m}.webp`,b.a.map(x=>[x.e,x.v]))}`;
 if(b.k==='path')return`<div class="pathb"><button class="btn two sm" data-walk>${t('Walk through it','Đi từng bước')}</button><ol class="path">${b.a.map((x,i)=>`<li><button class="stp" data-say="${esc(x.e)}">${step(x.t==='b'?'#3f7fc4':x.t==='r'?'#d63a4e':ramp(i,b.a.length),i+1)}<b>${nm(x.e,x.v)}</b>${x.ne?`<span>${bi(x.ne,x.nv||x.ne)}</span>`:''}</button></li>`).join('')}</ol></div>`;
 if(b.k==='t2')return`<div class="scroll"><table class="t2"><thead><tr>${b.head.map(h=>`<th>${pair(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${pair(c)}</td>`:`<th scope="row">${pair(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 if(b.k==='map')return`<h3 style="margin-top:24px">${nm(...mt(b.id))}</h3>${poster(b.id)}`;
 if(b.k==='case')return`<section class="case"><h3>${bi(b.e,b.v)}</h3>${[['Why it happens','Vì sao'],['What it means','Nghĩa là gì'],['What you do','Bạn làm gì']].map((h,i)=>b.a[i]?`<div class="c${i}"><b>${t(...h)}</b>${bi(...b.a[i])}</div>`:'').join('')}</section>`;return''}
// sheets ----------------------------------------------------------------
const GI={med:'<path d="M9 3h6v4H9zM7.500 7h9v14h-9zM7.500 12h9M12 14v4M10 16h4"/>',sugar:'<path d="M12 3s6 7 6 11.500a6 6 0 0 1-12 0C6 10 12 3 12 3zM9.500 15a2.500 2.500 0 0 0 2.500 2.500"/>',gland:'<path d="M12 21v-8M12 13C8 13 4 11 4 7.500S7 4 8.500 5.500 12 13 12 13zM12 13c4 0 8-2 8-5.500S17 4 15.500 5.500 12 13 12 13z"/>',heart:'<path d="M12 20S4 14.500 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 5.500-8 11-8 11z"/>',lung:'<path d="M12 4v8M12 12 8.500 9.500C6 10 4 14 4 19c2 1.500 6 0 6-2.500V12M12 12l3.500-2.500C18 10 20 14 20 19c-2 1.500-6 0-6-2.500V12"/>',fluid:'<path d="M4 9q4-4 8 0t8 0M4 14q4-4 8 0t8 0M4 19q4-4 8 0t8 0"/>',brain:'<path d="M12 5a3.500 3.500 0 0 0-6 1.500A3.500 3.500 0 0 0 5 13a3.500 3.500 0 0 0 4 5.500 2.500 2.500 0 0 0 3-1V5zM12 5a3.500 3.500 0 0 1 6 1.500A3.500 3.500 0 0 1 19 13a3.500 3.500 0 0 1-4 5.500 2.500 2.500 0 0 1-3-1"/>',safe:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>'};
const got=k=>S.lessons[k]!=null?`<span class="ok">${S.lessons[k]>=67?'✓ ':''}${t('Best','Cao nhất')} ${S.lessons[k]}%</span>`:'';
export const passedSheets=()=>SHEETS.filter(s=>(S.lessons['sheet-'+s.id]||0)>=67).length;
let tab='s';
export function sheetsPage(main){const T=[['s','Cheat sheets','Cheat sheet'],['m','Function maps','Bản đồ chức năng']];main.innerHTML=`<div class="wrap"><h1>${t('Cheat sheets','Cheat sheet và bản đồ chức năng')}</h1><div class="tabs" role="tablist">${T.map(([k,e,v])=>`<button role="tab" data-t="${k}" aria-selected="${tab===k}">${t(e,v)}</button>`).join('')}</div>${tab==='s'?Object.entries(SGROUP).map(([g,[e,v,c]])=>`<h2 class="unit">${nm(e,v)}</h2><div class="grid">${SHEETS.filter(s=>s.g===g).map(s=>`<a class="lc flat" href="#sheet-${s.id}" style="--c:${c}"><div class="ph iso">${tile(GI[g],c,{w:124})}</div><div><b>${nm(...s.t)}</b>${got('sheet-'+s.id)}</div></a>`).join('')}</div>`).join(''):MG.map(([e,v,ks])=>`<h2 class="unit">${nm(e,v)}</h2><div class="grid">${ks.map(k=>`<a class="lc" href="#fn-${k}"><div class="ph map"><img src="maps/${k}.webp" alt="" loading="lazy"></div><div><b>${nm(...mt(k))}</b>${got('map-'+k)}</div></a>`).join('')}</div>`).join('')}</div>`;$$('[data-t]',main).forEach(b=>b.onclick=()=>{tab=b.dataset.t;sheetsPage(main)})}
const back=k=>`<p><a href="#sheets" data-tab="${k}">← ${k==='s'?t('All cheat sheets','Tất cả cheat sheet'):t('All function maps','Tất cả bản đồ')}</a></p>`;
const wb=main=>$$('[data-tab]',main).forEach(a=>a.onclick=()=>{tab=a.dataset.tab});
export function mapPage(main,k,ctx){if(!MAPS[k]){location.hash='sheets';return}const ks=MG.flatMap(g=>g[2]),n=ks[(ks.indexOf(k)+1)%ks.length];main.innerHTML=`<div class="wrap">${back('m')}<h1>${nm(...mt(k))}</h1><p class="mute">${bi('Turn it, zoom in, or tap a number to fly to that part and hear its name.','Xoay, phóng to, hoặc chạm vào số để bay tới phần đó và nghe đọc tên.')}</p>${poster(k)}<a class="btn two" href="#fn-${n}">${t('Next map','Bản đồ tiếp theo')}</a></div>`;wb(main);wire(main,ctx)}
const OPIC=['urinary','liver','gut','','heart','brainin','lungs','spine','legb','eye','ribs','musf'];
const harm=x=>`<div class="hm"><b>${nm(...x[0])}</b><p>${bi(...x[1])}</p><p class="sg"><i>${t('First sign','Dấu hiệu đầu tiên')}</i> ${pair(x[2])}</p></div>`;
export function sheetPage(main,id,ctx){const s=SHEETS.find(x=>x.id===id);if(!s){location.hash='sheets';return}const n=SHEETS[(SHEETS.indexOf(s)+1)%SHEETS.length],c=SGROUP[s.g][2];let hide=false;
 const tips=s.tips.map(p=>`<div class="key"><div class="sp">${bi(...p)}</div>${spk(p[0],'en','xs')}</div>`).join('');
 const body=s.kind==='cards'?`<div class="shc">${s.cards.map((k,i)=>`<section style="--c:${PAL[i%PAL.length]}"><h2>${nm(...k.t)}${spk(k.t[0],'en','xs')}</h2><dl>${Object.keys(s.lab).filter(f=>k[f]).map(f=>`<div class="f-${f}"><dt>${t(...s.lab[f])}</dt><dd>${pair(k[f])}</dd></div>`).join('')}${k.x?`<div class="f-x"><dt>${t('Harm and why','Tác hại và vì sao')}</dt><dd>${k.x.map(harm).join('')}</dd></div>`:''}</dl></section>`).join('')}</div>`:s.kind==='versus'?`<div class="vs"><header><h2>${nm(...s.head[0])}${s.art?art(s.art[0]):''}</h2><h2>${nm(...s.head[1])}${s.art?art(s.art[1]):''}</h2></header>${s.rows.map(r=>`<section><h3>${t(...r[0])}</h3><div>${pair(r[1])}</div><div>${pair(r[2])}</div></section>`).join('')}</div>`:s.id==='harm'?`<div class="shc">${s.rows.map((r,i)=>`<section style="--c:${PAL[i%PAL.length]}"><h2>${nm(...r[0])}${spk(r[0][0],'en','xs')}</h2>${OPIC[i]?`<a class="opic" href="#fn-${OPIC[i]}" aria-label="${esc(t('Open the 3D model: ','Mở mô hình 3D: ')+t(...r[0]))}"><img src="maps/${OPIC[i]}.webp" alt="" loading="lazy"></a>`:''}<dl>${r.slice(1).map((c,j)=>`<div class="${j===1?'f-w':j===3?'f-n':''}"><dt>${t(...s.head[j+1])}</dt><dd>${pair(c)}</dd></div>`).join('')}</dl></section>`).join('')}</div>`:block2({k:'t2',head:s.head,rows:s.rows});
 main.innerHTML=`<div class="wrap" style="--c:${c}">${back('s')}<h1>${nm(...s.t)}</h1>${s.kind==='versus'?'':tips.replace(/$/,'')}<div class="row" style="margin:16px 0"><button class="btn" data-q>${t('Quiz this sheet','Kiểm tra sheet này')}</button><button class="btn two" data-cover aria-pressed="false">${t('Cover the answers','Che đáp án để tự nhớ')}</button></div><div class="shbody">${body}</div>${s.harm?`<h2>${bi('Harm and why','Tác hại và vì sao')}</h2><div class="shc hx">${s.harm.map((r,i)=>`<section style="--c:${PAL[i%PAL.length]}"><h2>${nm(...r[0])}</h2><dl><div class="f-x"><dd>${harm(r.slice(1))}</dd></div></dl></section>`).join('')}</div>`:''}${s.kind==='versus'?tips:''}<div class="row" style="margin-top:22px"><a class="btn two" href="#sheet-${n.id}">${t('Next sheet','Sheet tiếp theo')}</a></div></div>`;wb(main);
 const sb=$('.shbody',main);$('[data-cover]',main).onclick=e=>{hide=!hide;sb.classList.toggle('cover',hide);$$('.seen',sb).forEach(x=>x.classList.remove('seen'));e.currentTarget.setAttribute('aria-pressed',hide);e.currentTarget.textContent=hide?t('Show everything','Hiện tất cả'):t('Cover the answers','Che đáp án để tự nhớ')};sb.onclick=e=>{if(hide&&!e.target.closest('.spk'))e.target.closest('dd,td,.vs section>div')?.classList.add('seen')};
 $('[data-q]',main).onclick=()=>ctx.quiz(()=>sheetQ(s,10),s.t,'sheet-'+s.id)}
// study road ---------------------------------------------------------------
const GM={cell:'animalcell',skin:'skin',bone:'longbone',muscle:'musf',nerve:'brain',sense:'eye',endo:'glands',blood:'hemopoiesis',heart:'heart',vessel:'arteries',immune:'immune',lung:'lungs',gut:'gut',kidney:'urinary',fluid:'compartments',repro:'female'};
export const gpic=id=>{const k=GM[id.slice(4)];return MAPS[k]?`<div class="ph map"><img src="maps/${k}.webp" alt="" loading="lazy"></div>`:`<div class="ph" style="background-image:url(img/${k}.jpg)"></div>`};
export function road(){const nx=GUIDES.find(g=>(S.lessons[g.id]||0)<67);return`<section class="road"><h2 class="unit" style="margin-top:12px">${nm('How to study anatomy, in order','Học giải phẫu theo thứ tự nào')}</h2><p class="mute" style="max-width:70ch">${bi('Frame first, then control, then transport, then exchange. Each stop uses words from the one before.','Khung cơ thể trước, rồi hệ điều khiển, rồi hệ vận chuyển, rồi các hệ trao đổi chất. Bài sau dùng lại từ của bài trước.')}</p>${[['Frame','Khung cơ thể',0,4],['Control','Điều khiển',4,7],['Transport and defense','Vận chuyển và bảo vệ',7,11],['Exchange and balance','Trao đổi và cân bằng',11,16]].map(([e,v,a,b])=>`<h3 class="stage-h">${nm(e,v)}</h3><div class="grid">${GUIDES.slice(a,b).map(g=>`<a class="lc guide" href="#lesson-${g.id}" ${g===nx?'data-next="1"':''}>${gpic(g.id)}<span class="no">${step(S.lessons[g.id]>=67?'#1f9488':RAMP[(g.n-1)%RAMP.length],g.n)}</span><div><b>${nm(...g.t)}</b>${got(g.id)||(g===nx?`<span class="ok">${t('Start here','Bắt đầu từ đây')}</span>`:'')}</div></a>`).join('')}</div>`).join('')}</section>`}
