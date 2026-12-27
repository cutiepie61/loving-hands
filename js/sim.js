// "Change one thing, watch the body change": faults you place on a real 3D part, and dials you slide.
import {$,$$,S,esc,t,bi,nm,ico,save,today,toast,dialog} from './core.js';
import {Body3,stopBody} from './body3.js';
import {FAULT,SQ} from './data-sim.js';
import {qLes} from './quiz.js';
import {tile} from './iso.js';
import {ink,sheet} from './ecg.js';
const h1=(e,v)=>`<h1>${nm(e,v)}</h1>`;
const did=()=>{(S.did??={}).sim=today();save()};
const T=(x)=>t(x[0],x[1]);
// ---------------------------------------------------------------- the dial models
const chip=(k,v,on,e,v2)=>`<button class="chip" data-c="${k}:${v}" aria-pressed="${on}">${t(e,v2)}</button>`;
const sld=(k,e,v,min,max,st,val,out)=>`<div class="ecc"><b>${t(e,v)}: <output>${out(val)}</output></b><input type="range" data-r="${k}" min="${min}" max="${max}" step="${st}" value="${val}" aria-label="${t(e,v)}"></div>`;
const sp02=p=>100/(1+23400/(Math.pow(p,3)+150*p));
const rd=(n,d=0)=>n.toFixed(d);
const zone=(a,cls)=>({cls,txt:a});
export const MODEL={
lung:{t:['Lungs and oxygen','Phổi và oxy'],s:['Block, narrow, flood, then watch SpO2 and CO2','Bít, hẹp, ngập nước, rồi xem SpO2 và CO2'],col:'#3f7fc4',
 ico:'<path d="M12 3v9M12 12c-1-4-4-4-5-2s-1 7 0 8 3 1 4-1zM12 12c1-4 4-4 5-2s1 7 0 8-3 1-4-1z"/>',
 view:{ids:['rlung','llung','trachea','bronchi'],soft:['rlung','llung'],dir:[.1,.02,1],pad:1.1},
 st:{blk:'',nar:0,fl:0,rr:14,o2:21},
 ctl:s=>[`<div class="ecc"><b>${t('Block one main bronchus','Bít một phế quản gốc')}</b><div class="chips">${chip('blk','',s.blk==='','None','Không')}${chip('blk','R',s.blk==='R','Right','Bên phải')}${chip('blk','L',s.blk==='L','Left','Bên trái')}</div></div>`,
  sld('nar','Narrow the small airways (asthma)','Hẹp đường thở nhỏ (hen)',0,90,10,s.nar,v=>v+'%'),
  sld('fl','Fluid in the air sacs (pneumonia, heart failure)','Dịch trong phế nang (viêm phổi, suy tim)',0,90,10,s.fl,v=>v+'%'),
  sld('rr','Breaths a minute','Nhịp thở mỗi phút',5,36,1,s.rr,v=>v),
  sld('o2','Oxygen given','Oxy cho thở',21,100,1,s.o2,v=>v+'%')].join(''),
 calc(s){const tid=Math.max(.2,.5-s.nar/100*.16-s.fl/100*.1)*(s.blk?.8:1),alv=Math.max(.05,tid-.15),ve=s.rr*alv;
  const co2=Math.max(18,Math.min(95,40*4.9/Math.max(.5,ve))),shunt=(s.blk?.2:0)+s.fl/100*.4;
  const pA=s.o2/100*713-co2/.8,po2=Math.max(26,pA*(1-shunt)-6),sat=Math.min(100,sp02(po2)),ph=7.4-(co2-40)*.0075;
  const vals=[['SpO2',rd(sat)+'%',sat<90?2:sat<94?1:0],['PaO2',rd(po2)+' mmHg',po2<60?2:po2<80?1:0],['CO2',rd(co2)+' mmHg',co2>55||co2<28?2:co2>48||co2<34?1:0],['pH',ph.toFixed(2),ph<7.25||ph>7.55?2:ph<7.35||ph>7.45?1:0]];
  const why=co2>50&&sat>92?['Oxygen is fine but CO2 is piling up. This is the quiet danger after opioids or in tired lungs: the number on the finger stays pretty.','Oxy vẫn tốt nhưng CO2 đang ứ lại. Đây là nguy hiểm thầm lặng sau opioid hoặc khi phổi mệt: con số trên đầu ngón tay vẫn đẹp.']
   :sat<90&&s.fl>50?['Blood passes air sacs full of fluid and comes back without oxygen. Extra oxygen helps less and less, because the blood never meets air.','Máu đi qua phế nang đầy dịch rồi trở về mà không có oxy. Cho thêm oxy càng lúc càng ít tác dụng vì máu không gặp khí.']
   :s.blk?['One lung gets no air. Blood still flows there and comes back unchanged. Listen: no sounds on that side.','Một phổi không có khí. Máu vẫn chảy qua rồi trở về y như cũ. Nghe phổi: bên đó mất tiếng.']
   :s.nar>50?['Air goes in but cannot get out, so the chest stays full and CO2 rises. Wheezing that disappears is worse, not better.','Khí vào được mà không ra được nên lồng ngực căng và CO2 tăng. Tiếng khò khè biến mất là nặng hơn, không phải đỡ hơn.']
   :s.rr<9?['Too few breaths. Everything slows: CO2 climbs first, oxygen falls later.','Thở quá ít. Mọi thứ chậm lại: CO2 tăng trước, oxy tụt sau.']
   :['Air in, air out, and the blood meets it. Normal values.','Khí vào, khí ra, máu gặp được khí. Các giá trị bình thường.'];
  const act=sat<90||co2>55?['Sit upright, oxygen, call. Count the breaths yourself, do not trust the monitor alone.','Cho ngồi thẳng, thở oxy, gọi bác sĩ. Tự đếm nhịp thở, đừng chỉ tin máy.']:['Keep watching the rate and the effort, not only SpO2.','Tiếp tục theo dõi nhịp thở và công thở, không chỉ nhìn SpO2.'];
  const paint=s.blk==='R'?{rlung:'#6a4a56',bronchi:'#e0244f'}:s.blk==='L'?{llung:'#6a4a56',bronchi:'#e0244f'}:s.fl>30?{rlung:'#8d9ab8',llung:'#8d9ab8'}:s.nar>30?{bronchi:'#e8b400'}:{};
  return{vals,why,act,paint,bar:[['Air reaching the sacs','Khí tới phế nang',Math.min(1,ve/4.2)],['Blood that misses air','Máu không gặp khí',shunt]]}}},
bp:{t:['Blood pressure','Huyết áp'],s:['Volume, pump, vessels, rate: four things make a pressure','Dịch, bơm, mạch máu, nhịp tim: bốn thứ tạo ra huyết áp'],col:'#e2406c',
 ico:'<path d="M3 16h4l2-6 3 10 2-8 2 4h5"/>',view:{ids:['heart','aorta','carotid'],dir:[.2,.05,1],pad:1.2},nov:1,
 st:{vol:100,pmp:100,ton:100,hr:75},
 pre:[['none','Normal','Bình thường',{vol:100,pmp:100,ton:100,hr:75}],['bleed','Bleeding','Mất máu',{vol:62,pmp:100,ton:150,hr:125}],['sep','Sepsis','Nhiễm trùng huyết',{vol:85,pmp:105,ton:52,hr:120}],['hf','Heart failure','Suy tim',{vol:118,pmp:42,ton:120,hr:105}],['ana','Anaphylaxis','Phản vệ',{vol:78,pmp:100,ton:44,hr:132}],['bb','Too much beta blocker','Quá liều chẹn beta',{vol:100,pmp:62,ton:95,hr:44}]],
 ctl:s=>[`<div class="ecc"><b>${t('Try a situation','Thử một tình huống')}</b><div class="chips">${MODEL.bp.pre.map(([k,e,v])=>chip('pre',k,false,e,v)).join('')}</div></div>`,
  sld('vol','Blood volume','Thể tích máu',40,125,5,s.vol,v=>v+'%'),
  sld('pmp','Pump strength','Sức bơm của tim',20,130,5,s.pmp,v=>v+'%'),
  sld('ton','Vessel tightness','Độ co của mạch máu',40,180,5,s.ton,v=>v+'%'),
  sld('hr','Heart rate','Nhịp tim',35,175,5,s.hr,v=>v)].join(''),
 calc(s){const fill=s.hr>130?1-(s.hr-130)/260:1,sv=70*(s.pmp/100)*Math.min(1.12,Math.pow(s.vol/100,1.5))*fill,co=sv*s.hr/1000,
  map=co*(s.ton/100)*17.8,pp=Math.max(12,sv*.62*Math.pow(s.ton/100,.35)),sys=map+pp*.62,dia=map-pp*.38;
  const vals=[['BP',rd(sys)+'/'+rd(dia),sys<90||sys>180?2:sys<100||sys>160?1:0],['MAP',rd(map)+' mmHg',map<65?2:map<70?1:0],['Pulse',rd(s.hr)+'/'+t('min','phút'),s.hr>120||s.hr<50?2:s.hr>100||s.hr<60?1:0],['Output',co.toFixed(1)+' L/'+t('min','phút'),co<3?2:co<4?1:0]];
  const why=s.ton<70&&map<70?['The vessels are open wide, so the same blood fills a bigger space. Skin stays warm and red while the pressure falls. Fluids first, then a medicine that tightens the vessels.','Mạch máu giãn rộng nên cùng lượng máu phải lấp một khoảng lớn hơn. Da vẫn ấm và đỏ trong khi huyết áp tụt. Bù dịch trước, rồi thuốc co mạch.']
   :s.vol<75?['Less blood to pump. The body hides it: faster beats and tight vessels keep the pressure almost normal until about a third is gone. Cold pale skin and a fast pulse come first.','Ít máu để bơm. Cơ thể che giấu: tim đập nhanh và mạch co giữ huyết áp gần như bình thường cho tới khi mất khoảng một phần ba. Da lạnh tái và mạch nhanh xuất hiện trước.']
   :s.pmp<60?['The pump is weak, so blood backs up behind it: wet lungs, swollen legs, cold hands. Giving more fluid makes it worse.','Bơm yếu nên máu ứ lại phía sau: phổi ẩm, chân phù, tay lạnh. Truyền thêm dịch sẽ nặng hơn.']
   :s.hr>140?['So fast that the heart has no time to fill. More beats, less output.','Nhanh tới mức tim không kịp đầy máu. Nhịp nhiều hơn mà lượng máu bơm ra lại ít hơn.']
   :s.hr<50&&co<3.5?['Each beat may be big, but too few beats still give too little flow.','Mỗi nhịp có thể mạnh, nhưng quá ít nhịp thì dòng máu vẫn không đủ.']
   :['Pressure is the flow times the tightness of the pipes. Both are in range here.','Huyết áp bằng lưu lượng nhân với độ co của ống dẫn. Ở đây cả hai đều trong khoảng bình thường.'];
  const act=map<65?['MAP under 65 means organs are not being washed. Lie flat, raise the legs, fluids and call. Check the urine: under 0.5 mL per kg each hour is a warning.','MAP dưới 65 nghĩa là các cơ quan không được tưới máu. Cho nằm, kê chân cao, bù dịch và gọi bác sĩ. Xem nước tiểu: dưới 0,5 mL mỗi kg mỗi giờ là dấu hiệu nguy.']:sys>180?['Ask about a headache, chest pain and vision. A pressure this high with symptoms is an emergency.','Hỏi về đau đầu, đau ngực và mắt mờ. Huyết áp cao như vậy kèm triệu chứng là cấp cứu.']:['Check the pressure lying and standing, and compare with the person\'s usual numbers.','Đo huyết áp lúc nằm và lúc đứng, so với con số thường ngày của người bệnh.'];
  return{vals,why,act,wave:{sys,dia,hr:s.hr},bar:[['Each beat (stroke volume)','Mỗi nhịp bơm ra',Math.min(1,sv/90)],['Vessel tightness','Độ co mạch',Math.min(1,s.ton/180)]]}}},
kidney:{t:['Kidneys and urine','Thận và nước tiểu'],s:['Squeeze the filter from both ends','Bóp bộ lọc từ hai đầu'],col:'#1f9488',
 ico:'<path d="M9 4c-4 0-5 4-5 8s1 8 5 8 4-4 4-8-0-8-4-8z"/>',view:{ids:['kidney','ureter','bladder','renalart'],soft:['bladder'],dir:[-.2,.05,1],pad:1.15},
 st:{vol:100,ace:0,nsaid:0,diu:0,adh:'',blk:''},
 ctl:s=>[sld('vol','Fluid in the body','Lượng dịch trong người',40,130,5,s.vol,v=>v+'%'),
  `<div class="ecc"><b>${t('Medicines','Thuốc')}</b><div class="chips">${chip('ace',1,!!s.ace,'ACE inhibitor (lisinopril)','Ức chế men chuyển (lisinopril)')}${chip('nsaid',1,!!s.nsaid,'NSAID (ibuprofen)','NSAID (ibuprofen)')}${chip('diu',1,!!s.diu,'Loop diuretic (furosemide)','Lợi tiểu quai (furosemide)')}</div></div>`,
  `<div class="ecc"><b>${t('Water hormone (ADH)','Hormone giữ nước (ADH)')}</b><div class="chips">${chip('adh','low',s.adh==='low','Low','Thấp')}${chip('adh','',s.adh==='','Normal','Bình thường')}${chip('adh','high',s.adh==='high','High','Cao')}</div></div>`,
  `<div class="ecc"><b>${t('Block the way out','Bít đường ra')}</b><div class="chips">${chip('blk','',s.blk==='','None','Không')}${chip('blk','one',s.blk==='one','One ureter','Một niệu quản')}${chip('blk','both',s.blk==='both','Bladder outlet','Cổ bàng quang')}</div></div>`].join(''),
 calc(s){const low=s.vol<85;let g=100*Math.min(1.08,Math.pow(s.vol/100,1.3));
  if(s.ace)g*=low?.62:.93;if(s.nsaid)g*=low?.6:.94;if(s.blk==='both')g*=.3;if(s.blk==='one')g*=.72;if(s.diu)g*=low?.9:1;
  g=Math.max(4,g);let u=58*(g/100)*(s.diu?2.3:1)*(s.adh==='high'?.22:s.adh==='low'?3.4:1);if(s.blk==='both')u*=.03;
  const cr=Math.max(.6,1.0*100/g),k=Math.max(2.8,4.1+(100-g)/100*2.4+(s.ace?.6:0)-(s.diu?.8:0)),na=138+(s.adh==='high'?-11:s.adh==='low'?+7:0)-(s.diu?2:0);
  const vals=[['Urine',rd(u)+' mL/'+t('h','giờ'),u<30?2:u<45?1:u>250?1:0],['GFR',rd(g),g<30?2:g<60?1:0],['Creatinine',cr.toFixed(1)+' mg/dL',cr>2?2:cr>1.3?1:0],['Potassium',k.toFixed(1),k>5.5||k<3.2?2:k>5||k<3.5?1:0],['Sodium',rd(na),na<130||na>148?2:na<135||na>145?1:0]];
  const why=s.blk==='both'?['Urine is made but cannot leave. The bladder swells above the pubic bone and the pressure climbs back to the kidneys. A bladder scan answers it in a minute.','Nước tiểu vẫn được tạo ra nhưng không ra được. Bàng quang căng trên xương mu và áp lực dội ngược lên thận. Siêu âm bàng quang trả lời trong một phút.']
   :s.ace&&s.nsaid&&low?['The triple hit: little fluid, the entrance narrowed by the NSAID and the exit opened by the ACE inhibitor. The filter loses its pressure and creatinine jumps in a day or two.','Bộ ba nguy hiểm: ít dịch, NSAID làm hẹp lối vào, ức chế men chuyển mở rộng lối ra. Cầu thận mất áp lực lọc, creatinine vọt lên sau một hai ngày.']
   :s.adh==='high'?['The kidneys hold water back. Little dark urine, weight up, and sodium looks low only because it is watered down.','Thận giữ nước lại. Nước tiểu ít và sậm, cân nặng tăng, natri thấp chỉ vì bị pha loãng.']
   :s.adh==='low'?['Without the water hormone, water runs straight through: liters of pale urine and rising sodium.','Thiếu hormone giữ nước, nước chảy thẳng qua: hàng lít nước tiểu nhạt màu và natri tăng.']
   :low?['Less blood arriving means less filtering. This stage is still reversible with fluid: that is why it matters to catch it early.','Ít máu tới thì lọc ít. Giai đoạn này còn hồi phục được nếu bù dịch: vì vậy phát hiện sớm rất quan trọng.']
   :s.diu?['The medicine pushes salt and water out. Watch potassium and the standing blood pressure.','Thuốc đẩy muối và nước ra ngoài. Theo dõi kali và huyết áp khi đứng.']
   :['Blood arrives, the filter works, urine leaves. Normal values.','Máu tới, bộ lọc làm việc, nước tiểu ra. Các giá trị bình thường.'];
  const act=u<30?['Under 0.5 mL per kg each hour for two hours: tell the provider. Check for a blocked catheter and scan the bladder before blaming the kidneys.','Dưới 0,5 mL mỗi kg mỗi giờ trong hai giờ: báo bác sĩ. Kiểm tra ống thông có tắc không và siêu âm bàng quang trước khi đổ lỗi cho thận.']:k>5.5?['High potassium: get an ECG, hold potassium in food and fluids, follow the orders for calcium and insulin.','Kali cao: làm ECG, ngưng kali trong ăn uống và dịch truyền, làm theo y lệnh canxi và insulin.']:['Weigh daily and write every mL in and out. One kilogram is about one liter.','Cân mỗi ngày và ghi từng mL vào ra. Một kilogram xấp xỉ một lít.'];
  const paint=s.blk==='both'?{bladder:'#e0244f',ureter:'#e8b400'}:s.blk==='one'?{'ureter.R':'#e0244f','kidney.R':'#c8587a'}:g<60?{kidney:'#8a6b78'}:{};
  return{vals,why,act,paint,bar:[['Filtering','Khả năng lọc',g/110],['Urine leaving','Nước tiểu ra',Math.min(1,u/120)]]}}},
sugar:{t:['Blood sugar in a day','Đường huyết trong một ngày'],s:['Meals, insulin, exercise and a sick day over 24 hours','Bữa ăn, insulin, vận động và ngày ốm trong 24 giờ'],col:'#d98a1f',
 ico:'<path d="M4 18c3 0 3-9 6-9s3 6 6 6 4-6 4-6"/>',nov:1,
 st:{typ:1,meal:'med',ins:'rapid',ex:0,sick:0},
 ctl:s=>[`<div class="ecc"><b>${t('Type of diabetes','Loại tiểu đường')}</b><div class="chips">${chip('typ',1,s.typ===1,'Type 1','Type 1')}${chip('typ',2,s.typ===2,'Type 2','Type 2')}</div></div>`,
  `<div class="ecc"><b>${t('Meals','Bữa ăn')}</b><div class="chips">${chip('meal','small',s.meal==='small','Small','Ít')}${chip('meal','med',s.meal==='med','Usual','Vừa')}${chip('meal','big',s.meal==='big','Large, lots of carbs','Nhiều tinh bột')}${chip('meal','none',s.meal==='none','Skipped breakfast','Bỏ bữa sáng')}</div></div>`,
  `<div class="ecc"><b>${t('Insulin','Insulin')}</b><div class="chips">${chip('ins','none',s.ins==='none','None','Không')}${chip('ins','rapid',s.ins==='rapid','Rapid (lispro) with meals','Nhanh (lispro) theo bữa')}${chip('ins','nph',s.ins==='nph','NPH morning and evening','NPH sáng và tối')}${chip('ins','glar',s.ins==='glar','Long acting (glargine)','Tác dụng dài (glargine)')}</div></div>`,
  `<div class="ecc"><b>${t('That day','Hôm đó')}</b><div class="chips">${chip('ex',1,!!s.ex,'Walked an hour at 16:00','Đi bộ một tiếng lúc 16:00')}${chip('sick',1,!!s.sick,'Sick with a fever','Bị bệnh, sốt')}</div></div>`].join(''),
 calc(s){const M={small:28,med:52,big:95,none:0},mg=M[s.meal];
  const meals=[[7,s.meal==='none'?0:mg],[12,mg],[18,mg]];
  const bump=(h,at,amt,w=2.2)=>amt*Math.exp(-Math.pow((h-at)/w,2));
  const prof=(h,at,on,pk,dur)=>{const x=h-at;if(x<0||x>dur)return 0;return Math.exp(-Math.pow((x-pk)/(dur*.26),2))};
  let act=[];if(s.ins==='rapid')act=meals.filter(m=>m[1]>0).map(m=>[m[0]+.1,m[1]*.11,.25,1.2,5]);
  else if(s.ins==='nph')act=[[7,s.typ===1?5.4:4.2,1.5,7,16],[20,s.typ===1?4.6:3.6,1.5,7,16]];
  else if(s.ins==='glar')act=[[21,s.typ===1?5.2:4.4,2,12,24]];
  const base=s.typ===1?(s.ins==='none'?330:150):(s.ins==='none'?185:130);
  const g=h=>{let v=base*(s.sick?1.22:1)+(s.sick?22:0);
   for(const[at,amt]of meals)if(amt)v+=bump(h,at+.7,amt*(s.typ===1?1.5:1.1),2.3);
   for(const[at,amt,on,pk,dur]of act)v-=amt*prof(h,at,on,pk,dur)*10*(s.typ===1?1:.85);
   if(s.ex)v-=bump(h,17,s.ins==='none'?16:38,2.8);
   return Math.max(28,v)};
  const pts=[];for(let h=0;h<=24;h+=.25)pts.push([h,g(h)]);
  const lo=pts.reduce((a,b)=>b[1]<a[1]?b:a),hi=pts.reduce((a,b)=>b[1]>a[1]?b:a);
  const vals=[[t('Lowest','Thấp nhất'),rd(lo[1])+' mg/dL',lo[1]<54?2:lo[1]<70?1:0],[t('at','lúc'),rd(lo[0])+':00',0],[t('Highest','Cao nhất'),rd(hi[1])+' mg/dL',hi[1]>250?2:hi[1]>180?1:0],[t('at','lúc'),rd(hi[0])+':00',0]];
  const why=lo[1]<70?[`Low sugar at about ${rd(lo[0])}:00. Shaky, sweaty, hungry, cross, then confused. Follow the 15/15 rule: 15 g of fast sugar, check again in 15 minutes.`,`Hạ đường huyết khoảng ${rd(lo[0])}:00. Run tay, vã mồ hôi, đói, cáu gắt, rồi lú lẫn. Theo quy tắc 15/15: 15 g đường nhanh, 15 phút sau đo lại.`]
   :s.ins==='none'&&s.typ===1?['Type 1 makes no insulin at all. Sugar stays high, the body burns fat and makes ketones. Thirst, lots of urine, deep breathing, fruity breath: this is DKA.','Type 1 không tự tạo được insulin. Đường luôn cao, cơ thể đốt mỡ và sinh ceton. Khát, tiểu nhiều, thở sâu, hơi thở mùi trái cây: đó là DKA.']
   :s.sick?['Fever and infection raise sugar even without eating. Never skip the insulin on a sick day: check more often and drink.','Sốt và nhiễm trùng làm đường tăng dù không ăn. Ngày ốm không được bỏ insulin: đo thường xuyên hơn và uống nước.']
   :hi[1]>250?['The peaks are too high. Count the carbs against the dose and the time: rapid insulin needs the food within 15 minutes.','Các đỉnh còn quá cao. Đối chiếu lượng tinh bột với liều và giờ tiêm: insulin nhanh cần thức ăn trong vòng 15 phút.']
   :['The line stays near the target band most of the day. That is what the dose and timing are for.','Đường biểu diễn nằm gần vùng mục tiêu gần như cả ngày. Liều và giờ tiêm là để làm việc đó.'];
  const act2=lo[1]<70?['Awake and swallowing: juice or glucose tablets. Not awake: nothing by mouth, glucagon or IV dextrose, and call.','Còn tỉnh và nuốt được: nước trái cây hoặc viên glucose. Không tỉnh: không cho ăn uống, dùng glucagon hoặc dextrose tĩnh mạch, và gọi bác sĩ.']:['Know when each insulin peaks, because that is when sugar falls. Write the time with every number.','Nhớ giờ đỉnh của từng loại insulin, vì đó là lúc đường tụt. Ghi giờ kèm theo mỗi con số.'];
  return{vals,why,act:act2,curve:pts,bar:[]}}}};
// ---------------------------------------------------------------- list
export const SIMS=[{id:'lung',kind:'dial'},{id:'bp',kind:'dial'},{id:'kidney',kind:'dial'},{id:'sugar',kind:'dial'},
 {id:'stroke',kind:'fault'},{id:'cord',kind:'fault'},{id:'pipes',kind:'fault'},{id:'glands',kind:'fault'}]
 .map(x=>{const d=x.kind==='dial'?MODEL[x.id]:FAULT[x.id];return{...x,t:d.t,s:d.s,col:MODEL[x.id]?.col||{stroke:'#8a4fb0',cord:'#5b6fbe',pipes:'#c0392b',glands:'#4d8f4a'}[x.id]}});
export function stopSim(){stopBody()}
export function simsHub(main){
 main.innerHTML=`<div class="wrap"><p><a href="#lessons">← ${t('Lessons','Bài học')}</a></p>${h1('Change one thing','Đổi một chỗ')}
 <p>${bi('Each model shows one cause and its effect. Move a dial or break one part, and the numbers, the picture and the explanation change with it. Nothing here is a real patient and no number is a diagnosis.','Mỗi mô hình cho thấy một nguyên nhân và hậu quả của nó. Kéo một nút hoặc làm hỏng một chỗ, rồi các con số, hình vẽ và lời giải thích sẽ đổi theo. Đây không phải người bệnh thật và không con số nào là chẩn đoán.')}</p>
 <div class="grid three ecgn">${SIMS.map(s=>{const m=MODEL[s.id];return`<a class="lc" href="#sim-${s.id}"><div class="ph iso">${tile(m?.ico||'<circle cx="12" cy="12" r="7"/>',s.col,{w:124})}</div><div><b>${nm(...s.t)}</b><span class="small mute">${t(...s.s)}</span></div></a>`}).join('')}</div>
 <p class="small mute">${bi('The ECG room works the same way, with the heart.','Phòng ECG cũng hoạt động như vậy, với trái tim.')} <a href="#ecg">${t('ECG room','Phòng ECG')} →</a></p></div>`}
// ---------------------------------------------------------------- shared bits
const valRow=v=>`<div class="esv2">${v.map(x=>`<div class="z${x[2]||0}"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`;
const expl=(r,e1,v1)=>`<div class="zn ${r.vals.some(v=>v[2]===2)?'bad':r.vals.some(v=>v[2]===1)?'warn':''}"><b>${t('What is happening','Chuyện gì đang xảy ra')}</b><p>${bi(...r.why)}</p></div>
 <div class="fnd"><h4>${t('At the bedside','Ở giường bệnh')}</h4><p>${bi(...r.act)}</p></div>`;
const bars=r=>r.bar?.length?`<div class="bar2">${r.bar.map(b=>`<div><span>${t(b[0],b[1])}</span><i style="width:${Math.round(Math.max(0,Math.min(1,b[2]))*100)}%"></i></div>`).join('')}</div>`:'';
// a curve or a pressure wave on a small grid
function drawCurve(cv,r,col){const w=cv.parentElement.clientWidth||320,h=Math.round(Math.min(230,w*.52)),c=sheet(cv,w,h),k=ink();
 c.clearRect(0,0,w,h);c.fillStyle=k.bg;c.fillRect(0,0,w,h);const L=38,R=6,TP=10,B=22,gw=w-L-R,gh=h-TP-B;
 c.strokeStyle=k.s;c.lineWidth=1;c.font='700 12px system-ui';c.fillStyle=k.m;
 if(r.curve){const ys=[40,70,140,180,250,350],Y=v=>TP+gh*(1-(v-20)/360),X=hh=>L+gw*hh/24;
  c.fillStyle='rgba(31,148,136,.16)';c.fillRect(L,Y(180),gw,Y(70)-Y(180));
  c.beginPath();for(const v of ys){c.moveTo(L,Y(v));c.lineTo(w-R,Y(v))}c.stroke();
  c.fillStyle=k.m;for(const v of ys)c.fillText(String(v),4,Y(v)+4);
  c.beginPath();for(let hh=0;hh<=24;hh+=6){c.moveTo(X(hh),TP);c.lineTo(X(hh),TP+gh)}c.stroke();
  for(let hh=0;hh<=24;hh+=6)c.fillText(hh+':00',X(hh)-(hh?16:2),h-6);
  c.strokeStyle=col;c.lineWidth=2.6;c.lineJoin='round';c.beginPath();r.curve.forEach(([hh,v],i)=>{const x=X(hh),y=Y(v);i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
 else if(r.wave){const{sys,dia,hr}=r.wave,Y=v=>TP+gh*(1-(v-20)/190),secs=6,X=s=>L+gw*s/secs;
  c.beginPath();for(const v of[40,80,120,160]){c.moveTo(L,Y(v));c.lineTo(w-R,Y(v))}c.stroke();
  c.fillStyle=k.m;for(const v of[40,80,120,160])c.fillText(String(v),6,Y(v)+4);
  c.fillText(t('mmHg over 6 seconds','mmHg trong 6 giây'),L,h-6);
  c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();const per=60/hr;
  for(let x=0;x<=gw;x++){const s=x/gw*secs,p=(s%per)/per;const v=dia+(sys-dia)*(p<.12?Math.sin(p/.12*Math.PI/2):p<.3?1-.42*Math.sin((p-.12)/.18*Math.PI/2):p<.38?.58+.12*Math.sin((p-.3)/.08*Math.PI):Math.max(0,.7*Math.exp(-(p-.38)*3.4)));
   const y=Y(v);x?c.lineTo(L+x,y):c.moveTo(L+x,y)}c.stroke()}}
// a little body figure for stroke and cord
function figure(f){const x=f.x||{},side=s=>s==='B'?2:s==='L'||s==='l'?-1:s==='R'||s==='r'?1:0,wk=(p,mild)=>p?(mild?'#e8b400':'#e0244f'):'#b9775a';
 const lim=(key)=>{const v=x[key];return{l:v==='B'||v==='L'||v==='b'||v==='l',r:v==='B'||v==='R'||v==='b'||v==='r',mild:/[a-z]/.test(v||'')&&v!==v?.toUpperCase()}};
 const A=lim('arm'),Lg=lim('leg'),F=lim('face');
 const c=(on,mild)=>on?(mild?'#e8b400':'#e0244f'):'#c9a08c';
 return`<svg viewBox="0 0 120 190" class="fig2" aria-label="${t('What is weak','Chỗ bị yếu')}"><circle cx="60" cy="22" r="16" fill="#c9a08c"/>
 ${F.l?`<path d="M60 8a16 16 0 0 1 0 28z" fill="${c(1,F.mild)}"/>`:''}${F.r?`<path d="M60 8a16 16 0 0 0 0 28z" fill="${c(1,F.mild)}"/>`:''}
 <rect x="44" y="40" width="32" height="56" rx="10" fill="${x.tr?'#e0244f':'#c9a08c'}"/>
 <rect x="26" y="44" width="15" height="54" rx="7" fill="${c(A.l,A.mild)}"/><rect x="79" y="44" width="15" height="54" rx="7" fill="${c(A.r,A.mild)}"/>
 <rect x="45" y="98" width="14" height="72" rx="7" fill="${c(Lg.l,Lg.mild)}"/><rect x="61" y="98" width="14" height="72" rx="7" fill="${c(Lg.r,Lg.mild)}"/>
 ${x.br?`<text x="60" y="76" font-size="11" font-weight="800" text-anchor="middle" fill="#fff">${x.br>1?t('no breath','không thở'):t('weak breath','thở yếu')}</text>`:''}
 ${x.bl?`<circle cx="60" cy="104" r="8" fill="#e8b400"/><text x="60" y="108" font-size="9" text-anchor="middle" font-weight="800">BL</text>`:''}
 ${x.eye?`<text x="60" y="186" font-size="11" font-weight="800" text-anchor="middle" fill="#7a4a5a">${t('vision lost on one side','mất nửa thị trường')}</text>`:''}
 ${x.ba?`<text x="60" y="186" font-size="11" font-weight="800" text-anchor="middle" fill="#7a4a5a">${t('balance gone','mất thăng bằng')}</text>`:''}
 <text x="4" y="186" font-size="10" fill="#7a4a5a">${t("left of the picture = person's right",'bên trái hình = bên phải người bệnh')}</text></svg>`}
// ---------------------------------------------------------------- pages
export function simPage(main,id,ctx){const s=SIMS.find(x=>x.id===id);if(!s)return simsHub(main);stopSim();did();
 return s.kind==='dial'?dialPage(main,id,ctx):faultPage(main,id,ctx)}
const QB=(id,ctx)=>SQ[id]?`<p><button class="btn two" data-q>${t('Check yourself','Tự kiểm tra')} (${SQ[id].length})</button></p>`:'';
function wireQ(main,id,ctx,title){const b=$('[data-q]',main);if(b)b.onclick=()=>ctx.quiz(()=>SQ[id].map(qLes),title,'sim-'+id)}
function dialPage(main,id,ctx){const m=MODEL[id],st={...m.st};
 main.innerHTML=`<div class="wrap ecg two"><div class="ec1"><p><a href="#sims">← ${t('Change one thing','Đổi một chỗ')}</a></p><div class="es0">${m.nov?'<div class="simc"><canvas></canvas></div>':'<div class="es3"><div class="gl"></div><p class="v3m">'+t('Loading the 3D part…','Đang tải mô hình 3D…')+'</p></div>'}<div class="vbox"></div></div></div><div class="ec2"></div></div>`;
 const box=$('.ec2',main),vb=$('.vbox',main);let B=null,cv=$('.simc canvas',main);
 if(!m.nov){B=new Body3($('.gl',main),m.view);B.load().then(()=>{$('.v3m',main)?.remove();paint()}).catch(e=>{console.error(e);const p=$('.v3m',main);if(p)p.textContent=t('The 3D part could not load. The numbers still work.','Không tải được mô hình 3D. Các con số vẫn chạy.');B=null})}
 let R=m.calc(st);
 const paint=()=>{if(B?.ok)B.paint(R.paint||{},null)};
 const curve=()=>{if(cv&&(R.curve||R.wave))drawCurve(cv,R,m.col)};
 const draw=()=>{R=m.calc(st);const y=main.scrollTop;
  const needC=!!(R.curve||R.wave);
  vb.innerHTML=valRow(R.vals)+(!m.nov&&needC?`<div class="simc"><canvas></canvas></div>`:'');
  if(!m.nov)cv=needC?$('.vbox canvas',main):null;
  box.innerHTML=`<h1 class="ech">${nm(...m.t)}</h1><p class="small mute">${bi(...m.s)}</p>
   ${expl(R)}${bars(R)}<h2>${nm('Change something','Đổi một thứ')}</h2>${m.ctl(st)}
   <p><button class="btn two sm" data-reset>${t('Back to normal','Về bình thường')}</button></p>${QB(id,ctx)}
   <p class="small mute">${bi('The numbers come from a simple teaching model, not from a real body. Use them to see which way a thing moves, never as a diagnosis.','Các con số đến từ một mô hình dạy học đơn giản, không phải cơ thể thật. Dùng để thấy chiều thay đổi, không dùng để chẩn đoán.')}</p>`;
  $$('[data-c]',box).forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.c.split(':');
   if(k==='pre'){Object.assign(st,m.pre.find(p=>p[0]===v)[3])}
   else if(k==='ace'||k==='nsaid'||k==='diu'||k==='ex'||k==='sick')st[k]=st[k]?0:1;
   else st[k]=/^\d+$/.test(v)?+v:v;draw()});
  $$('[data-r]',box).forEach(r=>{r.oninput=()=>{$('output',r.closest('.ecc')).textContent=r.dataset.r==='o2'||r.dataset.r==='nar'||r.dataset.r==='fl'||r.dataset.r==='vol'||r.dataset.r==='pmp'||r.dataset.r==='ton'?r.value+'%':r.value};
   r.onchange=()=>{st[r.dataset.r]=+r.value;draw()}});
  $('[data-reset]',box).onclick=()=>{Object.assign(st,m.st);draw()};
  wireQ(box,id,ctx,m.t);main.scrollTop=y;paint();curve()};
 draw();
 const ro=new ResizeObserver(()=>curve());ro.observe(main)}
function faultPage(main,id,ctx){const F=FAULT[id];let cur=null;
 main.innerHTML=`<div class="wrap ecg two"><div class="ec1"><p><a href="#sims">← ${t('Change one thing','Đổi một chỗ')}</a></p><div class="es0"><div class="es3"><div class="gl"></div><p class="v3m">${t('Loading the 3D part…','Đang tải mô hình 3D…')}</p></div></div></div><div class="ec2"></div></div>`;
 const box=$('.ec2',main);let B=new Body3($('.gl',main),F.view);
 B.load().then(()=>{$('.v3m',main)?.remove();paint()}).catch(e=>{console.error(e);const p=$('.v3m',main);if(p)p.textContent=t('The 3D part could not load. The text still works.','Không tải được mô hình 3D. Phần chữ vẫn đọc được.');B=null});
 const paint=()=>{if(!B?.ok)return;B.paint(cur?.p||{},cur?.m||null);cur?.m?B.focus(cur.m,Math.max(.085,cur.m[3]*6)):B.home(),B.draw()};
 const draw=()=>{const y=main.scrollTop;
  box.innerHTML=`<h1 class="ech">${nm(...F.t)}</h1><p>${bi(...F.intro)}</p>
  <div class="ecc"><b>${t('Pick a place','Chọn một chỗ')}</b><div class="chips">${F.L.map(f=>`<button class="chip" data-f="${f.id}" aria-pressed="${cur?.id===f.id}">${t(...f.t)}</button>`).join('')}</div></div>
  ${cur?`<h2>${nm(...cur.t)}</h2>${cur.x&&!Array.isArray(cur.x)?figure(cur):''}
   ${Array.isArray(cur.x)?`<div class="esv2">${cur.x.map(v=>`<div class="z${v[3]?2:0}"><span>${v[0]}</span><b>${t(v[1],v[2])}</b></div>`).join('')}</div>`:''}
   <div class="zn bad"><b>${t('What you see','Bạn sẽ thấy')}</b><p>${bi(...cur.see)}</p></div>
   <div class="fnd"><h4>${t('Why','Vì sao')}</h4><p>${bi(...cur.why)}</p><h4>${t('What the nurse does','Điều dưỡng làm gì')}</h4><p>${bi(...cur.do)}</p></div>`
   :`<p class="small mute">${bi('Choose one and the picture, the signs and the reason appear together.','Chọn một chỗ thì hình vẽ, dấu hiệu và lý do hiện ra cùng lúc.')}</p>`}
  <div class="zn warn"><b>${t('Remember this','Nhớ điều này')}</b><p>${bi(...F.key)}</p></div>${QB(id,ctx)}
  <p class="small mute">${bi('A real injury is often partial, so a real person may keep more than this model shows.','Tổn thương thật thường chỉ một phần, nên người bệnh thật có thể còn giữ được nhiều hơn mô hình này.')}</p>`;
  $$('[data-f]',box).forEach(b=>b.onclick=()=>{cur=cur?.id===b.dataset.f?null:F.L.find(f=>f.id===b.dataset.f);draw()});
  wireQ(box,id,ctx,F.t);main.scrollTop=y;paint()};
 draw()}
