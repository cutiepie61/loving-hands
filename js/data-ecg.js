// Rhythms and tracings. Each entry carries its own settings for the ECG engine, so the picture is always drawn, never copied.
// [id, group, name, tên, engine settings, how to spot it, why it happens, what the nurse does, leads to look at]
export const EG=[['sinus','From the SA node','Từ nút xoang'],['atr','From the atria','Từ tâm nhĩ'],['junc','From the junction','Từ bộ nối'],['ven','From the ventricles','Từ tâm thất'],['block','Blocks in the wire','Nghẽn đường dẫn'],['mi','Blocked coronary artery','Tắc mạch vành'],['chem','Potassium, calcium, drugs, cold','Kali, canxi, thuốc, lạnh'],['size','Shape and strain','Hình dạng và quá tải'],['pace','Pacemakers and false alarms','Máy tạo nhịp và báo động giả']];
const INF=[-.1,.28,.05],ANT=[.05,-.03,-.28],LAT=[.3,-.1,.08];
const X={
nsr:{sa:75},brady:{sa:46},tachy:{sa:122},arrh:{sa:74,resp:.17},pause:{sa:72,gap:i=>i%8===4||i%8===5||i%8===6,gapk:.93},saexit:{sa:76,gap:i=>i%5===3},
pac:{sa:72,pac:5},pat:{sa:158,pk:'ect',pr:130},wander:{sa:72,pk:['sinus','sinus','ect','ect2','low','ect'],prs:[160,160,140,130,120,140],resp:.05},mat:{sa:118,pk:['ect','sinus','ect2','low','sinus','ect2'],prs:[130,170,150,120,160,180],resp:.24},afib:{sa:84,fib:1},afrvr:{sa:148,fib:1},afslow:{sa:46,fib:1},flut2:{sa:150,flut:2},flut4:{sa:75,flut:4},flutv:{sa:90,flut:[4,2,4,3,2]},svt:{sa:186,nop:1,pr:1,st:[-.08,-.09,.04]},wpw:{sa:74,pr:92,vk:'wpw'},
junc:{own:{r:48,k:'normal'}},juncr:{own:{r:50,k:'normal',retro:90}},juncacc:{own:{r:78,k:'normal',retro:-105}},junctach:{own:{r:122,k:'normal'}},pjc:{sa:70,pvc:{n:4,k:'normal',at:.5}},
pvc:{sa:74,pvc:{n:5}},pvcm:{sa:74,pvc:{n:3,k:['pvc','pvcl']}},bigem:{sa:72,pvc:{n:1}},trigem:{sa:74,pvc:{n:2}},couplet:{sa:76,pvc:{n:5,run:2,at:.44}},nsvt:{mid:.45,sa:78,pvc:{n:5,run:5,gap:.36,k:'vt'}},ront:{sa:74,pvc:{n:3,at:.3}},vt:{mid:.42,own:{r:172,k:'vt'}},torsades:{chaos:'torsades'},vf:{chaos:'vf'},vff:{chaos:'vf',amp:.28},idio:{own:{r:34,k:'vesc'}},aivr:{own:{r:74,k:'vesc'}},asys:{flat:1},pea:{sa:62},
av1:{sa:70,pr:300},wenck:{sa:78,wenck:4},mob2:{sa:80,drop:i=>i%3!==2,vk:'rbbb'},av21:{sa:82,drop:i=>i%2===0},highav:{sa:88,drop:i=>i%4===0,vk:'rbbb'},chbj:{sa:84,own:{r:44,k:'normal'}},chbv:{sa:88,own:{r:33,k:'vesc'}},rbbb:{sa:74,vk:'rbbb'},lbbb:{sa:74,vk:'lbbb'},lafb:{sa:72,vk:'lafb'},lpfb:{sa:72,vk:'lpfb'},bif:{sa:72,vk:'bif'},trif:{sa:70,vk:'bif',pr:270},ivcd:{sa:72,pk:'wide',pr:190},
isch:{sa:92,st:[-.12,-.13,.07],t:[.16,.12,-.03]},wellens:{sa:70,t:[-.12,.06,.32]},mi0:{sa:88,t:[.55,.2,-.62],tw:1.25,st:[.08,0,-.1]},anteri:{sa:96,st:ANT,t:[.3,.1,-.42],tw:1.15},infer:{sa:58,st:INF,t:[.02,.52,.02],tw:1.15,pr:200},later:{sa:88,st:LAT,t:[.48,-.02,.05],tw:1.1},poster:{sa:84,vk:'rvpost',st:[.04,.06,.24],t:[.22,.2,-.42]},qold:{sa:72,vk:'qinf',t:[.2,-.16,-.06]},peri:{sa:102,st:[.17,.17,-.04],t:[.3,.28,-.1],prd:[-.05,-.07,.01]},
hk1:{sa:78,t:[.72,.66,-.55],tw:.62,qt:340},hk2:{sa:64,vk:'hyper',pa:.18,pr:250,tw:.95,qt:400},hk3:{chaos:'sine'},lowk:{sa:84,t:[.05,.05,-.01],u:[.17,.15,-.1],st:[-.07,-.07,.04]},lowca:{sa:74,qt:500,tw:.75},hica:{sa:76,qt:275,tw:.72},longqt:{sa:68,qt:530,tw:1.35},dig:{sa:58,qt:340,st:[-.13,-.12,.05],t:[.07,.06,-.02],pr:210},tca:{sa:124,vk:'rbbb',pr:190,qt:380},cold:{sa:44,vk:'osb',qt:520,noise:.018},
lvh:{sa:74,vk:'lvh',tall:1},rvh:{sa:88,vk:'rvh',pk:'rae'},pe:{sa:116,vk:'pe',t:[.18,-.02,.2]},brug:{sa:72,vk:'brug'},early:{sa:62,st:[.09,.07,-.06],t:[.45,.42,-.25]},rae:{sa:82,pk:'rae'},lae:{sa:74,pk:'wide',pr:180},
vpace:{sa:0,own:{r:70,k:'pace'}},avpace:{sa:70,pr:160,vk:'pace',aspk:1},nocap:{sa:0,own:{r:36,k:'vesc'},spk:(a,b)=>{const o=[];for(let t=Math.ceil(a/.857)*.857;t<=b;t+=.857)o.push(t);return o}},nosense:{sa:74,spk:(a,b)=>{const o=[];for(let t=Math.ceil(a/1.13)*1.13;t<=b;t+=1.13)o.push(t);return o}},shake:{sa:78,noise:.13},swap:{sa:76,swap:1}};
import {KINDS} from './ecg.js';
const kn=KINDS.normal.w;KINDS.rvpost={d:94,w:[kn[0],{...kn[1],v:[1,.8,-.42]},{...kn[2],v:[-.1,-.1,.15]}],t:[.28,.26,-.1]};
KINDS.pe={d:104,w:[{...kn[0],v:[-.05,-.52,-.1]},{...kn[1],v:[.75,.75,.35]},{c:74,a:11,b:12,v:[-.62,.02,-.22]}],t:[.18,-.02,.2]};
export const CFG=X;
// name|tên ;; how to spot it ;; why ;; what the nurse does ;; leads
const T=`
@nsr|sinus|Normal sinus rhythm|Nhịp xoang bình thường
Rate 60 to 100, regular. One upright P before every QRS in lead II, PR 0.12 to 0.20 s, QRS under 0.12 s.|Tần số 60 đến 100, đều. Trước mỗi QRS có một sóng P dương ở II, PR 0,12 đến 0,20 giây, QRS dưới 0,12 giây.
The SA node leads and every part of the wire works in order.|Nút xoang dẫn đầu, mọi đoạn dây đều chạy đúng thứ tự.
Write it down. Always feel the pulse too: a normal strip does not prove the heart is pumping.|Ghi lại. Luôn bắt mạch nữa: dải ECG đẹp chưa chứng minh là tim có bơm.
@brady|sinus|Sinus bradycardia|Nhịp xoang chậm
Everything looks normal, but the rate is under 60.|Mọi thứ đều bình thường, chỉ có tần số dưới 60.
Sleep, a fit heart, beta blockers, digoxin, opioids, a low thyroid, or pressure on the vagus nerve.|Ngủ, tim khỏe do tập luyện, thuốc chẹn beta, digoxin, opioid, suy giáp, hoặc dây X bị kích thích.
Ask how the person feels and take a blood pressure. No symptoms: watch. Dizzy, confused, low pressure or chest pain: call for help now.|Hỏi người bệnh thấy sao và đo huyết áp. Không triệu chứng: theo dõi. Chóng mặt, lú lẫn, tụt huyết áp, đau ngực: gọi hỗ trợ ngay.
@tachy|sinus|Sinus tachycardia|Nhịp xoang nhanh
Rate over 100 with a clear P before each QRS. It speeds up and slows down gradually.|Tần số trên 100, vẫn thấy rõ P trước mỗi QRS. Nhanh lên và chậm lại từ từ.
The heart is answering something: fever, pain, bleeding, low oxygen, dehydration, fear.|Tim đang phản ứng với điều gì đó: sốt, đau, mất máu, thiếu oxy, mất nước, sợ hãi.
Look for the cause and treat that. Do not slow the heart first: it may be the only thing keeping the pressure up.|Tìm nguyên nhân và xử trí nguyên nhân. Đừng vội làm chậm tim: có thể nhờ nó mà huyết áp còn giữ được.
@arrh|sinus|Sinus arrhythmia|Loạn nhịp xoang theo hô hấp
Normal P waves, but the gaps get shorter breathing in and longer breathing out.|Sóng P bình thường, nhưng khoảng cách ngắn lại khi hít vào và dài ra khi thở ra.
Breathing changes the pull of the vagus nerve. Common in children and young adults.|Nhịp thở làm thay đổi tác động của dây X. Hay gặp ở trẻ em và người trẻ.
Normal finding. Count the rate for a full minute.|Đây là bình thường. Đếm mạch đủ một phút.
@pause|sinus|Sinus arrest|Ngưng xoang
Steady beats, then a long flat gap with no P wave. The gap does not fit an exact number of beats.|Đang đều thì có một khoảng phẳng dài không có P. Khoảng này không bằng đúng số nhịp chẵn.
The SA node stops firing for a while. Older node, heart attack, digoxin, beta blockers.|Nút xoang ngừng phát một lúc. Do nút bị lão hóa, nhồi máu cơ tim, digoxin, chẹn beta.
Time the pause and check for fainting. Pauses over 3 seconds, or any with symptoms, go to the provider now.|Đo độ dài khoảng ngưng và hỏi về ngất. Ngưng trên 3 giây, hoặc có triệu chứng, báo bác sĩ ngay.
@saexit|sinus|SA exit block|Nghẽn xoang nhĩ
A whole beat is missing, P and all, and the gap equals exactly two normal beats.|Mất hẳn một nhịp, cả P, và khoảng trống bằng đúng hai nhịp thường.
The SA node fires on time, but the signal cannot leave the node.|Nút xoang vẫn phát đúng giờ nhưng tín hiệu không thoát ra được.
Save the strip, review medicines that slow the heart, report symptoms.|Lưu lại dải ECG, xem các thuốc làm chậm tim, báo nếu có triệu chứng.
@pac|atr|Premature atrial beat (PAC)|Ngoại tâm thu nhĩ (PAC)
One early beat with a P wave of a different shape, then a short pause. The QRS is narrow.|Một nhịp đến sớm, sóng P có hình khác, sau đó nghỉ một chút. QRS hẹp.
A spot in the atrium fires before the SA node. Coffee, stress, low potassium, stretched atrium.|Một điểm trong tâm nhĩ phát trước nút xoang. Do cà phê, căng thẳng, kali thấp, nhĩ giãn.
Usually harmless. Note how often. Many PACs can come before atrial fibrillation.|Thường vô hại. Ghi lại tần suất. PAC nhiều có thể báo trước rung nhĩ.
@pat|atr|Atrial tachycardia|Nhịp nhanh nhĩ
Fast and regular, rate about 150 to 250, with P waves that look unlike the usual ones.|Nhanh và đều, khoảng 150 đến 250, sóng P trông khác sóng P thường.
One irritated spot in the atrium takes over. Digoxin toxicity can do this.|Một điểm bị kích thích trong nhĩ giành quyền. Ngộ độc digoxin có thể gây ra.
Check blood pressure and symptoms, get a 12-lead, check the digoxin and potassium levels.|Đo huyết áp, hỏi triệu chứng, làm ECG 12 chuyển đạo, xem nồng độ digoxin và kali.
@wander|atr|Wandering atrial pacemaker|Chủ nhịp nhĩ lang thang
Rate under 100. The P wave changes shape: at least three shapes in one lead.|Tần số dưới 100. Sóng P đổi hình: ít nhất ba hình trong cùng một chuyển đạo.
The leader moves around between the SA node, the atrium and the junction.|Người dẫn đầu cứ đổi chỗ giữa nút xoang, nhĩ và bộ nối.
Usually no treatment. Watch and record.|Thường không cần điều trị. Theo dõi và ghi lại.
@mat|atr|Multifocal atrial tachycardia (MAT)|Nhịp nhanh nhĩ đa ổ (MAT)
Rate over 100, irregular, at least three P shapes. Easy to mistake for atrial fibrillation: look for the P waves.|Tần số trên 100, không đều, ít nhất ba hình P. Dễ nhầm với rung nhĩ: hãy tìm sóng P.
Many spots fire at once, most often in bad COPD or low oxygen.|Nhiều điểm cùng phát, hay gặp nhất khi COPD nặng hoặc thiếu oxy.
Treat the lungs: position, oxygen as ordered. Check potassium and magnesium.|Lo cho phổi trước: tư thế, oxy theo y lệnh. Kiểm tra kali và magiê.
@afib|atr|Atrial fibrillation, controlled|Rung nhĩ, đáp ứng thất kiểm soát
Irregularly irregular: no pattern to the gaps. No P waves, only a shaky baseline. Rate 60 to 100.|Không đều một cách lộn xộn: các khoảng cách không theo quy luật. Không có P, đường nền run. Tần số 60 đến 100.
Hundreds of small signals run around the atria. They shake and do not squeeze, so blood can sit and clot.|Hàng trăm tín hiệu nhỏ chạy vòng trong nhĩ. Nhĩ chỉ run chứ không bóp, máu đọng lại dễ thành cục.
Count the apical pulse for one minute. Ask about blood thinners. Look for stroke signs (BE-FAST).|Nghe mỏm tim đủ một phút. Hỏi về thuốc chống đông. Tìm dấu đột quỵ (BE-FAST).
@afrvr|atr|Atrial fibrillation, fast response|Rung nhĩ đáp ứng thất nhanh
Same shaky line and no P, now with a rate well over 100.|Vẫn đường nền run và không có P, nhưng tần số vượt xa 100.
The AV node lets too many signals through, and the ventricles have no time to fill.|Nút nhĩ thất cho lọt quá nhiều tín hiệu, tâm thất không kịp đầy máu.
Blood pressure and mental state first. Stable: rate medicines as ordered. Unstable: prepare for a synchronized shock.|Xem huyết áp và tri giác trước. Ổn định: thuốc kiểm soát tần số theo y lệnh. Không ổn: chuẩn bị sốc điện đồng bộ.
@afslow|atr|Atrial fibrillation, slow response|Rung nhĩ đáp ứng thất chậm
Irregular, no P waves, rate under 60.|Không đều, không có P, tần số dưới 60.
Too much medicine that slows the AV node, digoxin toxicity, or a sick AV node.|Quá liều thuốc làm chậm nút nhĩ thất, ngộ độc digoxin, hoặc nút nhĩ thất bị bệnh.
Hold the next dose of digoxin or beta blocker and call. Ask about nausea and yellow vision.|Giữ liều digoxin hoặc chẹn beta kế tiếp và gọi bác sĩ. Hỏi về buồn nôn và nhìn thấy vàng.
@flut2|atr|Atrial flutter 2 to 1|Cuồng nhĩ 2:1
Regular at about 150. Sawtooth waves hide in the T wave. A rate stuck at exactly 150 should make you suspicious.|Đều, khoảng 150. Sóng răng cưa giấu trong sóng T. Mạch đứng yên đúng 150 là phải nghi ngờ.
One big circle runs around the right atrium about 300 times a minute. Every second one gets through.|Một vòng lớn chạy quanh nhĩ phải khoảng 300 lần mỗi phút. Cứ hai sóng thì một sóng lọt qua.
Vital signs, 12-lead, call. Clot risk is like atrial fibrillation.|Sinh hiệu, ECG 12 chuyển đạo, gọi bác sĩ. Nguy cơ cục máu đông tương tự rung nhĩ.
@flut4|atr|Atrial flutter 4 to 1|Cuồng nhĩ 4:1
Clear sawtooth waves in II, III and aVF. Four teeth for each QRS, so the rate is about 75.|Răng cưa thấy rõ ở II, III, aVF. Bốn răng cho một QRS nên tần số khoảng 75.
The same circle in the atrium, with the AV node blocking three out of four.|Vẫn vòng chạy đó trong nhĩ, nhưng nút nhĩ thất chặn ba trên bốn.
The rate looks fine, the risk of clots does not go away. Ask about blood thinners.|Tần số nhìn ổn nhưng nguy cơ cục máu đông vẫn còn. Hỏi về thuốc chống đông.
@flutv|atr|Atrial flutter, changing block|Cuồng nhĩ, dẫn truyền thay đổi
Sawtooth waves stay even, but the QRS gaps change: 2, 3 or 4 teeth between beats.|Răng cưa vẫn đều nhưng khoảng QRS thay đổi: 2, 3 hoặc 4 răng giữa các nhịp.
The AV node lets through a different number each time.|Nút nhĩ thất mỗi lần cho qua một số khác nhau.
Irregular pulse, so count a full minute. March out the teeth to tell it from atrial fibrillation.|Mạch không đều nên đếm đủ một phút. Đo các răng cưa để phân biệt với rung nhĩ.
@svt|atr|Supraventricular tachycardia (SVT)|Nhịp nhanh trên thất (SVT)
Very fast, usually 150 to 220, regular and narrow. P waves are hidden. It starts and stops suddenly.|Rất nhanh, thường 150 đến 220, đều và hẹp. Không thấy P. Bắt đầu và dừng đột ngột.
A signal loops around in or near the AV node.|Một tín hiệu chạy vòng trong hoặc gần nút nhĩ thất.
Stable: vagal maneuver, then adenosine as ordered by fast push with a flush. Warn about a few seconds of chest pressure. Unstable: synchronized shock.|Ổn định: nghiệm pháp phế vị, rồi adenosine theo y lệnh, bơm thật nhanh kèm nước muối. Báo trước là sẽ tức ngực vài giây. Không ổn: sốc điện đồng bộ.
@wpw|atr|Extra pathway (WPW)|Đường dẫn truyền phụ (WPW)
Short PR, a slurred start of the QRS called a delta wave, and a wider QRS.|PR ngắn, đầu QRS bị dốc thoải gọi là sóng delta, QRS rộng hơn.
An extra wire skips the AV node, so part of the ventricle starts early.|Một sợi dây phụ đi tắt qua nút nhĩ thất nên một phần tâm thất bắt đầu sớm.
Report it before any AV node drug is given. With atrial fibrillation, those drugs can lead to ventricular fibrillation.|Báo trước khi cho bất kỳ thuốc nào làm chậm nút nhĩ thất. Nếu kèm rung nhĩ, các thuốc đó có thể dẫn tới rung thất.
@junc|junc|Junctional escape rhythm|Nhịp thoát bộ nối
Rate 40 to 60, regular, narrow QRS, no P wave to be seen.|Tần số 40 đến 60, đều, QRS hẹp, không thấy P.
The SA node went silent, so the junction takes over as the backup.|Nút xoang im lặng nên bộ nối thay thế làm nguồn dự phòng.
It is protecting the person. Do not try to stop it. Look for the cause: digoxin, heart attack, low oxygen.|Nhịp này đang bảo vệ người bệnh, đừng tìm cách dập nó. Tìm nguyên nhân: digoxin, nhồi máu, thiếu oxy.
@juncr|junc|Junctional rhythm with late P|Nhịp bộ nối có P đi sau
Narrow and slow, with a small upside-down P just after the QRS in lead II.|Hẹp và chậm, có P nhỏ lộn ngược ngay sau QRS ở II.
The signal starts at the junction and climbs back up into the atria.|Tín hiệu bắt đầu ở bộ nối rồi đi ngược lên nhĩ.
Same care: symptoms, blood pressure, medicine review.|Chăm sóc như trên: triệu chứng, huyết áp, xem lại thuốc.
@juncacc|junc|Accelerated junctional rhythm|Nhịp bộ nối tăng tốc
Rate 60 to 100, narrow, with an upside-down P just before the QRS or none at all.|Tần số 60 đến 100, hẹp, P lộn ngược ngay trước QRS hoặc không có P.
The junction is irritated and outruns the SA node. Think digoxin toxicity.|Bộ nối bị kích thích, chạy nhanh hơn nút xoang. Nghĩ tới ngộ độc digoxin.
Check digoxin and potassium levels, tell the provider.|Kiểm tra nồng độ digoxin và kali, báo bác sĩ.
@junctach|junc|Junctional tachycardia|Nhịp nhanh bộ nối
Rate over 100, narrow, regular, no clear P.|Tần số trên 100, hẹp, đều, không thấy rõ P.
The junction fires fast after heart surgery, a heart attack or too much digoxin.|Bộ nối phát nhanh sau mổ tim, nhồi máu cơ tim hoặc quá nhiều digoxin.
Vital signs, 12-lead, review medicines and electrolytes.|Sinh hiệu, ECG 12 chuyển đạo, xem thuốc và điện giải.
@pjc|junc|Premature junctional beat (PJC)|Ngoại tâm thu bộ nối (PJC)
One early narrow beat with no P in front of it.|Một nhịp hẹp đến sớm, phía trước không có P.
The junction fires once before its turn.|Bộ nối phát một lần trước lượt.
Usually watched. Note how many each minute.|Thường chỉ theo dõi. Ghi số nhịp mỗi phút.
@pvc|ven|Premature ventricular beat (PVC)|Ngoại tâm thu thất (PVC)
One early beat that is wide and odd, with no P before it and its T pointing the other way. A pause follows.|Một nhịp đến sớm, rộng và lạ, không có P phía trước, sóng T quay ngược hướng. Sau đó là khoảng nghỉ.
A spot in the ventricle fires on its own. The signal crawls through muscle and skips the fast wires.|Một điểm trong thất tự phát. Tín hiệu bò qua cơ tim, không đi theo dây dẫn nhanh.
Feel the pulse: some PVCs make no pulse. Check potassium, magnesium and oxygen. Report if they are new or more frequent.|Bắt mạch: có PVC không tạo ra mạch. Kiểm tra kali, magiê và oxy. Báo nếu mới xuất hiện hoặc nhiều hơn.
@pvcm|ven|PVCs of different shapes|Ngoại tâm thu thất đa dạng
Early wide beats with two or more shapes.|Các nhịp rộng đến sớm có từ hai hình trở lên.
More than one irritated spot, or one spot whose signal leaves by different paths.|Có hơn một điểm bị kích thích, hoặc một điểm phát theo nhiều đường khác nhau.
More worrying than one shape. Stay with the person, get labs, call the provider.|Đáng lo hơn loại một hình. Ở lại với người bệnh, lấy xét nghiệm, gọi bác sĩ.
@bigem|ven|Ventricular bigeminy|Nhịp đôi thất
Normal, PVC, normal, PVC. Every second beat is a PVC.|Thường, PVC, thường, PVC. Cứ hai nhịp có một PVC.
Low potassium or magnesium, digoxin, low oxygen.|Kali hoặc magiê thấp, digoxin, thiếu oxy.
The pulse at the wrist may be half of what the monitor says. Count the pulse yourself.|Mạch cổ tay có thể chỉ bằng nửa số trên monitor. Hãy tự đếm mạch.
@trigem|ven|Ventricular trigeminy|Nhịp ba thất
Two normal beats, then a PVC, again and again.|Hai nhịp thường rồi một PVC, lặp lại mãi.
The same causes as other PVCs.|Nguyên nhân giống các PVC khác.
Labs, symptoms, report a change in the pattern.|Xét nghiệm, triệu chứng, báo khi kiểu nhịp thay đổi.
@couplet|ven|PVC couplet|Cặp ngoại tâm thu thất
Two PVCs side by side.|Hai PVC đứng cạnh nhau.
The ventricle is irritated enough to fire twice.|Tâm thất bị kích thích đủ để phát hai lần liền.
Warning sign: three or more in a row is ventricular tachycardia. Keep the defibrillator near.|Dấu cảnh báo: từ ba nhịp liền là nhịp nhanh thất. Để máy khử rung gần đó.
@nsvt|ven|Short run of ventricular tachycardia|Cơn ngắn nhịp nhanh thất
Three or more wide beats in a row, over in less than 30 seconds.|Từ ba nhịp rộng liền nhau, tự hết trong dưới 30 giây.
An irritated ventricle takes over for a moment.|Tâm thất bị kích thích giành quyền trong chốc lát.
Go to the room. Check pulse and pressure, print the strip, labs for potassium and magnesium, call.|Tới phòng ngay. Xem mạch và huyết áp, in dải ECG, xét nghiệm kali và magiê, gọi bác sĩ.
@ront|ven|PVC on the T wave (R on T)|Ngoại tâm thu rơi trên sóng T (R on T)
A PVC that lands on the T wave of the beat before it.|Một PVC rơi trúng sóng T của nhịp trước.
At that moment some cells are ready and some are not, so a signal can start to circle.|Lúc đó tế bào này đã sẵn sàng, tế bào kia thì chưa, nên tín hiệu có thể chạy vòng.
It can start ventricular fibrillation. Defibrillator at the bedside, call now, check potassium, magnesium and QT.|Có thể khởi phát rung thất. Mang máy khử rung tới giường, gọi ngay, kiểm tra kali, magiê và QT.
@vt|ven|Ventricular tachycardia (VT)|Nhịp nhanh thất (VT)
Three or more wide beats in a row, fast and regular, rate usually 120 to 250.|Từ ba nhịp rộng liền nhau, nhanh và đều, thường 120 đến 250.
A signal circles inside the ventricle, often around an old scar.|Tín hiệu chạy vòng trong tâm thất, hay quanh một vết sẹo cũ.
Check the pulse first. No pulse: CPR and shock. Pulse but unstable: synchronized shock. Stable: medicine as ordered.|Bắt mạch trước. Không mạch: ép tim và sốc điện. Có mạch nhưng không ổn: sốc đồng bộ. Ổn định: thuốc theo y lệnh.
@torsades|ven|Torsades de pointes|Xoắn đỉnh (torsades)
Wide and fast, and the points seem to twist around the line, growing and shrinking.|Rộng và nhanh, các đỉnh như xoắn quanh đường nền, to dần rồi nhỏ dần.
It grows out of a long QT: some drugs, low magnesium, low potassium.|Sinh ra từ QT dài: một số thuốc, magiê thấp, kali thấp.
No pulse: CPR and shock. Magnesium IV as ordered. Stop every drug that lengthens the QT.|Không mạch: ép tim và sốc điện. Magiê đường tĩnh mạch theo y lệnh. Ngừng mọi thuốc kéo dài QT.
@vf|ven|Ventricular fibrillation, coarse|Rung thất sóng lớn
Chaos. No P, no QRS, no T, waves of all sizes.|Hỗn loạn. Không P, không QRS, không T, sóng đủ cỡ.
The ventricle only shakes. No blood moves, no pulse.|Tâm thất chỉ run. Máu không đi, không có mạch.
Call the code, start CPR, shock as soon as the defibrillator is ready.|Gọi báo động ngừng tim, ép tim ngay, sốc điện ngay khi có máy.
@vff|ven|Ventricular fibrillation, fine|Rung thất sóng nhỏ
Small shaky line that can look almost flat.|Đường run nhỏ, trông gần như phẳng.
The muscle is running out of energy.|Cơ tim đang cạn năng lượng.
Check a second lead and the gain. Still VF: CPR and shock.|Xem thêm một chuyển đạo khác và độ khuếch đại. Vẫn là rung thất: ép tim và sốc điện.
@idio|ven|Idioventricular rhythm|Nhịp tự thất
Rate 20 to 40, wide QRS, no P waves.|Tần số 20 đến 40, QRS rộng, không có P.
Both the SA node and the junction failed. The last backup is working.|Cả nút xoang lẫn bộ nối đều hỏng. Nguồn dự phòng cuối cùng đang chạy.
Call for help. Never give medicine that suppresses it, such as lidocaine or amiodarone. Prepare for pacing.|Gọi hỗ trợ. Tuyệt đối không cho thuốc dập nhịp này như lidocaine hay amiodarone. Chuẩn bị tạo nhịp.
@aivr|ven|Accelerated idioventricular rhythm|Nhịp tự thất tăng tốc
Wide QRS, no linked P, rate about 40 to 100.|QRS rộng, không có P đi kèm, tần số khoảng 40 đến 100.
Common just after a blocked coronary artery opens again.|Hay gặp ngay sau khi mạch vành bị tắc được mở lại.
Often good news and passes by itself. Watch the pressure, tell the team.|Thường là tin tốt và tự hết. Theo dõi huyết áp, báo ê-kíp.
@asys|ven|Asystole|Vô tâm thu
An almost flat line.|Đường gần như phẳng.
No electrical activity at all.|Không còn hoạt động điện nào.
Check the person, the leads and a second lead. No pulse: CPR and epinephrine. Do not shock a flat line.|Xem người bệnh, dây dẫn và một chuyển đạo khác. Không mạch: ép tim và epinephrine. Không sốc điện đường phẳng.
@pea|ven|PEA: rhythm without a pulse|PEA: có nhịp điện nhưng không có mạch
The monitor can look normal. The person has no pulse. You cannot see PEA on the screen.|Monitor có thể trông bình thường. Người bệnh không có mạch. Nhìn màn hình không biết được PEA.
The wire works, the pump does not: severe bleeding, clot in the lung, fluid around the heart, low oxygen.|Dây điện chạy nhưng bơm không chạy: mất máu nặng, thuyên tắc phổi, tràn dịch màng tim, thiếu oxy.
CPR, epinephrine as soon as possible, and hunt for the cause (the H's and T's). No shock.|Ép tim, epinephrine càng sớm càng tốt, và tìm nguyên nhân (nhóm H và T). Không sốc điện.
@av1|block|First-degree AV block|Block nhĩ thất độ 1
Every P gets a QRS, but the PR is longer than 0.20 s, one big box, and stays the same.|P nào cũng có QRS, nhưng PR dài hơn 0,20 giây (một ô lớn) và không đổi.
The AV node is slow, not broken.|Nút nhĩ thất chậm chứ chưa hỏng.
Usually watched. Review beta blockers, digoxin, calcium channel blockers.|Thường chỉ theo dõi. Xem lại chẹn beta, digoxin, chẹn kênh canxi.
@wenck|block|Second-degree block, type 1 (Wenckebach)|Block độ 2, type 1 (Wenckebach)
PR gets longer, longer, longer, then a QRS drops.|PR dài dần, dài dần, rồi rớt một QRS.
The AV node gets more tired with each beat, then rests.|Nút nhĩ thất mỗi nhịp một mệt hơn, rồi nghỉ một nhịp.
Often harmless and passes. Check symptoms and medicines.|Thường lành và tự hết. Xem triệu chứng và thuốc.
@mob2|block|Second-degree block, type 2|Block độ 2, type 2
PR stays the same, then a QRS suddenly drops. The QRS is often wide.|PR không đổi, rồi bất ngờ rớt một QRS. QRS thường rộng.
The damage is below the AV node, in the His bundle or its branches.|Hỏng ở dưới nút nhĩ thất, trong bó His hoặc các nhánh.
Dangerous: it can turn into a complete block without warning. Pacing pads on, call now.|Nguy hiểm: có thể thành block hoàn toàn mà không báo trước. Dán sẵn miếng tạo nhịp, gọi ngay.
@av21|block|2 to 1 AV block|Block nhĩ thất 2:1
Two P waves for every QRS, exactly.|Đúng hai P cho một QRS.
Every second signal is blocked. From this strip alone you cannot tell type 1 from type 2.|Cứ hai tín hiệu thì một bị chặn. Chỉ nhìn dải này không phân biệt được type 1 hay type 2.
Treat it as the dangerous one until someone proves otherwise.|Cứ xem như loại nguy hiểm cho tới khi có người chứng minh ngược lại.
@highav|block|High-grade AV block|Block nhĩ thất cao độ
Several P waves in a row without a QRS.|Nhiều P liên tiếp không có QRS.
Very few signals get through.|Rất ít tín hiệu lọt qua.
Blood pressure, pads on, emergency call.|Đo huyết áp, dán miếng tạo nhịp, gọi cấp cứu.
@chbj|block|Third-degree block, junction takes over|Block độ 3, bộ nối thay thế
P waves march at their rate, QRS at another, and they ignore each other. Narrow QRS, rate 40 to 60.|P đi theo nhịp của P, QRS theo nhịp của QRS, không ai để ý ai. QRS hẹp, tần số 40 đến 60.
Nothing passes the AV node. The junction below it keeps the ventricles going.|Không gì đi qua nút nhĩ thất. Bộ nối bên dưới giữ cho thất tiếp tục đập.
Call now, pads on, prepare for pacing. Common after an inferior heart attack.|Gọi ngay, dán miếng tạo nhịp, chuẩn bị tạo nhịp. Hay gặp sau nhồi máu thành dưới.
@chbv|block|Third-degree block, ventricle takes over|Block độ 3, tâm thất thay thế
P and QRS ignore each other, the QRS is wide, the rate is 20 to 40.|P và QRS không liên quan nhau, QRS rộng, tần số 20 đến 40.
The break is lower down, so the backup is slower and less reliable.|Chỗ đứt nằm thấp hơn nên nguồn dự phòng chậm hơn và kém chắc chắn.
Emergency. Pacing is the real treatment, atropine often does not help here.|Cấp cứu. Tạo nhịp mới là điều trị chính, atropine ở đây thường không giúp được.
@rbbb|block|Right bundle branch block|Block nhánh phải
QRS 0.12 s or more. V1 has rabbit ears (rSR'), V6 and lead I have a wide S.|QRS từ 0,12 giây. V1 có hình tai thỏ (rSR'), V6 và I có sóng S rộng.
The right side waits for the signal to cross from the left.|Bên phải phải đợi tín hiệu bò từ bên trái sang.
Can be harmless. New with sudden breathlessness: think of a clot in the lung.|Có thể lành. Nếu mới xuất hiện kèm khó thở đột ngột: nghĩ tới thuyên tắc phổi.
V1 V6 I
@lbbb|block|Left bundle branch block|Block nhánh trái
QRS 0.12 s or more. V1 is deep and down, V6 and lead I are wide and notched, with no small q.|QRS từ 0,12 giây. V1 âm sâu, V6 và I rộng, có khấc, không có q nhỏ.
The big left ventricle waits for the signal from the right.|Tâm thất trái to lớn phải đợi tín hiệu từ bên phải.
It hides the ST changes of a heart attack. New LBBB with chest pain is an emergency.|Nó che mất thay đổi ST của nhồi máu cơ tim. LBBB mới kèm đau ngực là cấp cứu.
V1 V6 I
@lafb|block|Left anterior fascicular block|Block phân nhánh trái trước
The axis swings left: lead I points up, II, III and aVF point down.|Trục lệch trái: I hướng lên, II, III, aVF hướng xuống.
The thin front branch of the left bundle stopped working.|Nhánh trước, mảnh, của bó trái ngừng hoạt động.
Alone it needs no care. Compare with the old ECG.|Nếu chỉ có một mình thì không cần xử trí. So với ECG cũ.
I II III aVF
@lpfb|block|Left posterior fascicular block|Block phân nhánh trái sau
The axis swings right: lead I points down, III and aVF point up. Rare.|Trục lệch phải: I hướng xuống, III và aVF hướng lên. Hiếm.
The thick back branch has two blood supplies, so it takes a lot to break it.|Nhánh sau dày và có hai nguồn máu nuôi nên khó hỏng.
Look for other reasons first: right heart strain, a lung clot.|Tìm lý do khác trước: quá tải tim phải, thuyên tắc phổi.
I III aVF
@bif|block|Bifascicular block|Block hai phân nhánh
Right bundle branch block in V1 plus an axis that swings left.|Block nhánh phải ở V1 cộng với trục lệch trái.
Two of the three wires are out. The heart hangs on the last one.|Hai trong ba sợi dây đã hỏng. Tim chỉ còn dựa vào sợi cuối.
Ask about fainting. A person who faints needs monitoring.|Hỏi về ngất. Người từng ngất cần được theo dõi.
V1 I II
@trif|block|Two branches out, and a long PR|Hỏng hai nhánh, kèm PR dài
Bifascicular block with a PR over 0.20 s.|Block hai phân nhánh kèm PR trên 0,20 giây.
The last wire, or the AV node, is slow as well.|Sợi dây còn lại, hoặc nút nhĩ thất, cũng chậm.
Report dizziness or fainting right away.|Báo ngay nếu chóng mặt hoặc ngất.
V1 I II
@ivcd|block|Block between the atria|Nghẽn dẫn truyền giữa hai nhĩ
P wave wider than 0.12 s with two humps.|Sóng P rộng hơn 0,12 giây, có hai bướu.
The bridge to the left atrium is slow (Bachmann bundle).|Cầu nối sang nhĩ trái bị chậm (bó Bachmann).
A clue for future atrial fibrillation. Record it.|Gợi ý có thể bị rung nhĩ sau này. Ghi lại.
II V1
@isch|mi|Ischemia: ST goes down|Thiếu máu cơ tim: ST chênh xuống
ST sinks 0.5 mm or more in two neighboring leads.|ST chênh xuống từ 0,5 mm ở hai chuyển đạo cạnh nhau.
The inner layer of the muscle is short of oxygen: angina or NSTEMI.|Lớp trong của cơ tim thiếu oxy: đau thắt ngực hoặc NSTEMI.
Stop activity, sit up, vital signs, 12-lead within 10 minutes, troponin, aspirin as ordered.|Dừng hoạt động, cho ngồi, sinh hiệu, ECG 12 chuyển đạo trong 10 phút, troponin, aspirin theo y lệnh.
II V4 V5 V6
@wellens|mi|Wellens pattern|Dạng sóng Wellens
Deep upside-down T in V2 and V3, often when the pain is already gone.|T âm sâu ở V2 và V3, thường khi cơn đau đã hết.
The big front artery (LAD) is almost closed.|Động mạch lớn phía trước (LAD) gần như bị bít.
No pain does not mean safe. No stress test. Call the provider now.|Hết đau không có nghĩa là an toàn. Không làm nghiệm pháp gắng sức. Gọi bác sĩ ngay.
V2 V3
@mi0|mi|First minutes: huge T waves|Những phút đầu: T khổng lồ
Wide, tall T waves in the leads of one wall. ST is only starting to rise.|T rộng và cao ở các chuyển đạo của một thành tim. ST mới bắt đầu chênh lên.
The artery has just closed.|Động mạch vừa tắc xong.
Repeat the ECG every few minutes. Time is muscle.|Làm lại ECG mỗi vài phút. Mỗi phút trôi qua là mất thêm cơ tim.
V2 V3 V4
@anteri|mi|Front wall heart attack (LAD)|Nhồi máu thành trước (LAD)
ST rises in V1 to V4.|ST chênh lên ở V1 đến V4.
The LAD artery is blocked. It feeds the front of the left ventricle and the septum.|Tắc động mạch LAD, nơi nuôi mặt trước thất trái và vách liên thất.
STEMI alert, two IV lines, aspirin, pads near. Watch for shock and VF.|Báo động STEMI, hai đường truyền, aspirin, để sẵn miếng dán khử rung. Coi chừng sốc và rung thất.
V1 V2 V3 V4
@infer|mi|Lower wall heart attack (RCA)|Nhồi máu thành dưới (RCA)
ST rises in II, III and aVF, and sinks in aVL.|ST chênh lên ở II, III, aVF, chênh xuống ở aVL.
Usually the right coronary artery. It also feeds the AV node, so slow rhythms are common.|Thường là động mạch vành phải. Nó cũng nuôi nút nhĩ thất nên hay bị nhịp chậm.
Ask for right-sided leads before nitroglycerin: if the right ventricle is hit, nitroglycerin can crash the pressure.|Xin làm chuyển đạo bên phải trước khi cho nitroglycerin: nếu thất phải bị ảnh hưởng, nitroglycerin có thể làm tụt huyết áp mạnh.
II III aVF aVL
@later|mi|Side wall heart attack (LCx)|Nhồi máu thành bên (LCx)
ST rises in I, aVL, V5 and V6.|ST chênh lên ở I, aVL, V5, V6.
The circumflex artery is blocked.|Tắc động mạch mũ (circumflex).
STEMI alert. These changes can be small, so compare with an old ECG.|Báo động STEMI. Thay đổi có thể rất nhỏ nên so với ECG cũ.
I aVL V5 V6
@poster|mi|Back wall heart attack|Nhồi máu thành sau
No lead looks at the back. You see a mirror picture in V1 to V3: ST down, tall R, upright T.|Không chuyển đạo nào nhìn ra phía sau. Bạn thấy hình soi gương ở V1 đến V3: ST xuống, R cao, T dương.
The circumflex or the right coronary artery is blocked.|Tắc động mạch mũ hoặc động mạch vành phải.
Ask for leads V7 to V9 on the back.|Xin làm thêm V7 đến V9 ở lưng.
V1 V2 V3
@qold|mi|Old heart attack|Nhồi máu cơ tim cũ
Deep wide Q waves in II, III and aVF, ST back on the line.|Q sâu và rộng ở II, III, aVF, ST đã về đường nền.
That wall is scar now and makes no electricity.|Thành tim đó đã thành sẹo, không còn phát điện.
Ask when it happened. Scar can start VT later.|Hỏi xảy ra khi nào. Sẹo có thể gây nhịp nhanh thất về sau.
II III aVF
@peri|mi|Pericarditis|Viêm màng ngoài tim
ST rises a little in almost every lead, curved like a smile, and PR dips.|ST chênh lên nhẹ ở gần như mọi chuyển đạo, cong như nụ cười, PR hơi chênh xuống.
The sac around the whole heart is inflamed, so it follows no single artery.|Màng bọc quanh cả quả tim bị viêm nên không theo một động mạch nào.
Pain eases sitting forward. Listen for a rub. Watch for tamponade: low pressure, muffled sounds, full neck veins.|Đau giảm khi ngồi cúi ra trước. Nghe tiếng cọ. Coi chừng chèn ép tim: tụt huyết áp, tiếng tim mờ, tĩnh mạch cổ nổi.
II V5 aVR
@hk1|chem|High potassium, early|Kali cao, giai đoạn đầu
T waves become tall, thin and pointed like a tent.|Sóng T cao, hẹp và nhọn như cái lều.
Too much potassium makes the cells recharge fast.|Kali quá nhiều làm tế bào nạp điện lại quá nhanh.
Monitor on, repeat the lab, stop potassium pills and potassium in IV fluids, call.|Gắn monitor, xét nghiệm lại, ngừng viên kali và kali trong dịch truyền, gọi bác sĩ.
V2 V3 V4
@hk2|chem|High potassium, worse|Kali cao, nặng hơn
P waves flatten, PR gets long, the QRS spreads.|P dẹt đi, PR dài ra, QRS giãn rộng.
Cells cannot get back to rest, so signals crawl.|Tế bào không về được trạng thái nghỉ nên tín hiệu bò chậm.
Calcium IV as ordered to protect the heart, then insulin with glucose. This is an emergency.|Canxi đường tĩnh mạch theo y lệnh để bảo vệ tim, sau đó insulin kèm glucose. Đây là cấp cứu.
II V2
@hk3|chem|High potassium, sine wave|Kali cao, dạng sóng hình sin
The QRS and T melt into one smooth wave.|QRS và T hòa thành một sóng trơn.
The heart is about to stop.|Tim sắp ngừng.
Call the code. Calcium now, pads on.|Gọi báo động. Cho canxi ngay, dán miếng khử rung.
@lowk|chem|Low potassium|Kali thấp
Flat T, ST a little down, and an extra U wave after the T.|T dẹt, ST hơi chênh xuống, có thêm sóng U sau sóng T.
Loop diuretics, vomiting, diarrhea.|Thuốc lợi tiểu quai, nôn, tiêu chảy.
Replace as ordered. Never push potassium IV. Check magnesium too, and digoxin.|Bù theo y lệnh. Tuyệt đối không bơm thẳng kali vào tĩnh mạch. Kiểm tra cả magiê và digoxin.
V2 V3 II
@lowca|chem|Low calcium|Canxi thấp
Long flat ST, so the QT is long, while the T looks normal.|ST dài và phẳng nên QT dài, còn T trông bình thường.
After thyroid surgery, kidney disease.|Sau mổ tuyến giáp, bệnh thận.
Look for tingling lips, Chvostek and Trousseau signs. Airway watch.|Hỏi tê môi, tìm dấu Chvostek và Trousseau. Theo dõi đường thở.
II V5
@hica|chem|High calcium|Canxi cao
Very short ST, so the QT is short.|ST rất ngắn nên QT ngắn.
Cancer in bone, overactive parathyroid glands.|Ung thư ở xương, cường tuyến cận giáp.
Fluids as ordered. Watch for confusion, constipation, kidney stones.|Truyền dịch theo y lệnh. Theo dõi lú lẫn, táo bón, sỏi thận.
II V5
@longqt|chem|Long QT from medicine|QT dài do thuốc
QTc over 500 ms is danger. Quick check: the T ends past the middle of the gap between two beats.|QTc trên 500 ms là nguy hiểm. Xem nhanh: T kết thúc quá nửa khoảng giữa hai nhịp.
Some antibiotics, antipsychotics, methadone, ondansetron, amiodarone.|Một số kháng sinh, thuốc loạn thần, methadone, ondansetron, amiodarone.
Hold the drug and call. Potassium and magnesium labs. It can turn into torsades.|Giữ thuốc và gọi. Xét nghiệm kali, magiê. Có thể thành xoắn đỉnh.
II V5
@dig|chem|Digoxin effect|Tác dụng của digoxin
ST sags like a scoop, short QT, sometimes a long PR.|ST võng xuống như cái muỗng, QT ngắn, đôi khi PR dài.
This scoop shows the drug is there. It does not prove toxicity.|Hình muỗng cho biết có thuốc trong người, chưa chứng minh ngộ độc.
Apical pulse for one minute before each dose: hold under 60 and call. Ask about nausea and vision.|Nghe mỏm tim một phút trước mỗi liều: dưới 60 thì giữ thuốc và gọi. Hỏi buồn nôn và thị lực.
V5 V6 II
@tca|chem|Tricyclic antidepressant overdose|Quá liều thuốc chống trầm cảm ba vòng
Fast rate, wide QRS, a tall late R in aVR.|Nhanh, QRS rộng, R cao ở cuối trong aVR.
The drug blocks sodium channels, so signals slow down.|Thuốc chặn kênh natri nên tín hiệu chậm lại.
Airway, seizure safety, sodium bicarbonate as ordered, poison center.|Đường thở, phòng co giật, sodium bicarbonate theo y lệnh, gọi trung tâm chống độc.
aVR II
@cold|chem|Hypothermia|Hạ thân nhiệt
Slow, long QT, a small extra hump right after the QRS (Osborn wave), shaky baseline from shivering.|Chậm, QT dài, một bướu nhỏ ngay sau QRS (sóng Osborn), đường nền run vì rét.
A cold heart works slowly and is easily irritated.|Tim lạnh hoạt động chậm và dễ bị kích thích.
Move gently, warm slowly, monitor. Rough handling can start VF.|Di chuyển nhẹ nhàng, làm ấm từ từ, theo dõi monitor. Xốc mạnh có thể gây rung thất.
II V4 V5
@lvh|size|Thick left ventricle (LVH)|Dày thất trái (LVH)
Very tall R in V5 and V6, very deep S in V1. Together over 35 mm.|R rất cao ở V5, V6, S rất sâu ở V1. Cộng lại trên 35 mm.
Years of high blood pressure or a tight aortic valve.|Do huyết áp cao nhiều năm hoặc hẹp van động mạch chủ.
Blood pressure control and teaching.|Kiểm soát huyết áp và hướng dẫn người bệnh.
V1 V5 V6
@rvh|size|Thick right ventricle (RVH)|Dày thất phải (RVH)
Tall R in V1, axis to the right, tall pointed P.|R cao ở V1, trục lệch phải, P cao nhọn.
The lungs push back: COPD, lung hypertension.|Áp lực từ phổi dội lại: COPD, tăng áp phổi.
Watch oxygen, leg swelling and neck veins.|Theo dõi oxy, phù chân, tĩnh mạch cổ.
V1 I II
@pe|size|Clot in the lung (S1Q3T3)|Thuyên tắc phổi (S1Q3T3)
S in lead I, Q in III, upside-down T in III. Fast rate is the most common sign, and this pattern is often absent.|S ở I, Q ở III, T âm ở III. Dấu hay gặp nhất là mạch nhanh, còn dạng này thường không có.
The right heart suddenly pushes against a blocked artery.|Tim phải đột ngột phải đẩy vào động mạch bị tắc.
Sudden breathlessness: sit up, oxygen, rapid response.|Khó thở đột ngột: cho ngồi, thở oxy, gọi đội phản ứng nhanh.
I III V1
@brug|size|Brugada pattern|Dạng Brugada
V1 and V2 look like a shark fin: ST starts high and slopes down into an upside-down T.|V1 và V2 như vây cá mập: ST bắt đầu cao, dốc xuống và nối với T âm.
An inherited channel problem. Fever can bring it out.|Bệnh kênh ion di truyền. Sốt có thể làm lộ ra.
Ask about fainting and sudden death in the family. Treat fever quickly.|Hỏi về ngất và đột tử trong gia đình. Hạ sốt nhanh.
V1 V2
@early|size|Early repolarization|Tái cực sớm
ST a little up with a smile shape and tall T, in a healthy young person.|ST hơi chênh lên, hình nụ cười, T cao, ở người trẻ khỏe.
A normal variation.|Một biến thể bình thường.
Compare with an old ECG. With chest pain, let the provider decide.|So với ECG cũ. Nếu đau ngực, để bác sĩ quyết định.
V3 V4 V5
@rae|size|Big right atrium|Nhĩ phải to
P taller than 2.5 mm in lead II, pointed.|P cao hơn 2,5 mm ở II, nhọn.
Lung disease loads the right heart.|Bệnh phổi làm tim phải quá tải.
Look at breathing and oxygen.|Xem nhịp thở và oxy.
II V1
@lae|size|Big left atrium|Nhĩ trái to
P wide with two humps in II, and a deep second half in V1.|P rộng có hai bướu ở II, nửa sau âm sâu ở V1.
High pressure on the left: mitral valve disease, high blood pressure.|Áp lực bên trái cao: bệnh van hai lá, tăng huyết áp.
Atrial fibrillation may follow.|Có thể dẫn tới rung nhĩ.
II V1
@vpace|pace|Ventricular pacemaker|Máy tạo nhịp thất
A thin line (spike), then a wide QRS, every time.|Một vạch mảnh (spike) rồi tới QRS rộng, lần nào cũng vậy.
The wire in the right ventricle starts the beat, so the signal walks through muscle.|Dây trong thất phải khởi động nhịp nên tín hiệu đi qua cơ tim.
Check that each spike has a pulse. Know the set rate.|Kiểm tra mỗi spike đều có mạch. Biết tần số đã cài.
@avpace|pace|Two-chamber pacemaker|Máy tạo nhịp hai buồng
Two spikes: one before the P, one before the QRS.|Hai spike: một trước P, một trước QRS.
One wire in the right atrium, one in the right ventricle, so the chambers work in order.|Một dây ở nhĩ phải, một dây ở thất phải, để các buồng co đúng thứ tự.
Pacemaker card, site check, arm limits after a new implant.|Thẻ máy tạo nhịp, xem vết mổ, hạn chế nâng tay sau khi mới đặt.
@nocap|pace|Pacemaker does not capture|Máy tạo nhịp không dẫn được
Spikes with no QRS after them.|Có spike nhưng phía sau không có QRS.
The wire moved, the battery is low, or the output is too weak.|Dây lệch chỗ, pin yếu hoặc cường độ quá thấp.
Treat the person first: pulse, pressure. Turn onto the left side, call now, external pacing ready.|Lo cho người bệnh trước: mạch, huyết áp. Cho nằm nghiêng trái, gọi ngay, chuẩn bị tạo nhịp ngoài.
@nosense|pace|Pacemaker does not sense|Máy tạo nhịp không nhận biết
Spikes fall anywhere, even on top of the person's own beats.|Spike rơi lung tung, có khi rơi lên cả nhịp tự nhiên.
The pacemaker cannot see the heart's own rhythm.|Máy không thấy được nhịp của chính quả tim.
Danger: a spike on the T wave. Call now.|Nguy hiểm: spike rơi vào sóng T. Gọi ngay.
@shake|pace|Movement artifact|Nhiễu do cử động
Messy fast line, but the QRS still march through on time.|Đường rối và nhanh, nhưng QRS vẫn đi đều đúng giờ.
Tremor, brushing teeth, a loose sticker.|Run tay, đánh răng, miếng dán bị lỏng.
Look at the person first. Talking and pink? Fix the stickers.|Nhìn người bệnh trước. Đang nói chuyện, hồng hào? Dán lại điện cực.
@swap|pace|Arm wires switched|Mắc nhầm dây hai tay
Lead I is upside down and aVR no longer points down, while V1 to V6 look normal.|I lộn ngược, aVR không còn hướng xuống, còn V1 đến V6 vẫn bình thường.
The right and left arm wires traded places.|Dây tay phải và tay trái bị đổi chỗ.
Check the colors, move the wires, record again.|Xem lại màu dây, đổi lại, đo lần nữa.
I aVR`;
export const ECG=T.trim().split('\n@').map(s=>{const L=s.replace(/^@/,'').split('\n'),[id,g,e,v]=L[0].split('|'),p=x=>x.split('|');return{id,g,t:[e,v],see:p(L[1]),why:p(L[2]),do:p(L[3]),hot:(L[4]||'').split(' ').filter(Boolean),c:X[id]}});
