// Cheat sheets. Kinds: cards (one block per drug class), versus (two columns), table.
// Labels in cards: d drugs, h how it works, u used for, w watch for, n what the nurse does, e name clue.
import {HARM,HROW,ORGANS} from './data-harm.js';
const RAW=[
['abx1','Antibiotics 1: the big six|Kháng sinh 1: sáu nhóm chính','cards','med',`
> Before the first dose of any antibiotic: ask about allergies, take cultures if ordered, then give it on time. Finish the course as ordered.|Trước liều kháng sinh đầu tiên: hỏi dị ứng, lấy mẫu cấy nếu có y lệnh, rồi cho đúng giờ. Uống đủ liệu trình theo y lệnh.
# Penicillins|Nhóm penicillin
d Amoxicillin, ampicillin, piperacillin-tazobactam
h Break the cell wall of bacteria|Phá thành tế bào vi khuẩn
u Strep throat, ear infection, many common infections|Viêm họng do strep, viêm tai, nhiều nhiễm trùng thường gặp
w Allergy: rash to anaphylaxis. Diarrhea|Dị ứng: từ phát ban đến sốc phản vệ. Tiêu chảy
n Ask "What happened when you took it?" Watch closely after a first IV dose|Hỏi "Lần trước uống thì bị gì?" Theo dõi sát sau liều tĩnh mạch đầu tiên
e -cillin
# Cephalosporins|Nhóm cephalosporin
d Cephalexin, cefazolin, ceftriaxone, cefepime
h Break the cell wall, cousins of penicillin|Phá thành tế bào, họ hàng của penicillin
u Skin, urine, lungs; cefazolin before surgery|Da, tiết niệu, phổi; cefazolin trước mổ
w Severe penicillin allergy: check first. C. diff diarrhea|Dị ứng penicillin nặng: hỏi lại trước. Tiêu chảy do C. diff
n Never mix ceftriaxone with calcium IV fluids. No alcohol with cefotetan|Không trộn ceftriaxone với dịch có canxi. Không uống rượu khi dùng cefotetan
e cef-, ceph-
# Macrolides|Nhóm macrolide
d Azithromycin, clarithromycin, erythromycin
h Stop bacteria from making protein (50S)|Chặn vi khuẩn tạo protein (50S)
u Pneumonia, chlamydia, when penicillin is not possible|Viêm phổi, chlamydia, khi không dùng được penicillin
w Long QT on ECG, upset stomach, liver, hearing|QT dài trên ECG, đau bụng, gan, thính lực
n Check the ECG and other QT medicines. Clarithromycin and erythromycin raise warfarin and statin levels|Xem ECG và thuốc kéo dài QT khác. Clarithromycin, erythromycin làm tăng nồng độ warfarin, statin
e -thromycin
# Tetracyclines|Nhóm tetracycline
d Doxycycline, minocycline, tetracycline
h Stop bacteria from making protein (30S)|Chặn vi khuẩn tạo protein (30S)
u Acne, Lyme disease, chlamydia|Mụn, bệnh Lyme, chlamydia
w Sunburn, burned esophagus, stained teeth in young children, harm in pregnancy|Dễ cháy nắng, loét thực quản, ố răng trẻ nhỏ, hại thai kỳ
n Full glass of water, sit up 30 minutes, sunscreen. Keep away from milk, antacids and iron|Uống cả ly nước, ngồi thẳng 30 phút, bôi chống nắng. Tránh uống cùng sữa, thuốc kháng axit, sắt
e -cycline
# Aminoglycosides|Nhóm aminoglycoside
d Gentamicin, tobramycin, amikacin
h Stop bacteria from making protein (30S)|Chặn vi khuẩn tạo protein (30S)
u Serious gram-negative infections, in the hospital|Nhiễm gram âm nặng, dùng trong bệnh viện
w Kidneys and ears: rising creatinine, ringing, dizziness|Thận và tai: creatinine tăng, ù tai, chóng mặt
n Peak and trough levels, urine output, creatinine, hearing|Đo nồng độ đỉnh và đáy, lượng nước tiểu, creatinine, thính lực
e -micin, -mycin, -kacin. Do not confuse with -thromycin|-micin, -mycin, -kacin. Đừng nhầm với -thromycin
# Fluoroquinolones|Nhóm fluoroquinolone
d Ciprofloxacin, levofloxacin, moxifloxacin
h Stop bacteria from copying DNA|Chặn vi khuẩn chép DNA
u Complicated urine infection, some lung infections, anthrax|Nhiễm tiết niệu phức tạp, một số nhiễm phổi, bệnh than
w Tendon pain or tear, nerve pain, confusion, long QT, blood sugar swings, aortic tear. Worse in myasthenia gravis|Đau hoặc đứt gân, đau dây thần kinh, lú lẫn, QT dài, đường huyết dao động, rách động mạch chủ. Làm nặng bệnh nhược cơ
n Stop and call for tendon pain. Separate from milk, antacids, iron|Đau gân thì ngừng và gọi báo. Uống cách xa sữa, thuốc kháng axit, sắt
e -floxacin
`],
['abx2','Antibiotics 2: the special ones|Kháng sinh 2: nhóm đặc biệt','cards','med',`
> These come up when the first six cannot do the job, or for one special germ.|Dùng khi sáu nhóm đầu không xử lý được, hoặc cho một loại vi trùng riêng.
# Glycopeptides|Nhóm glycopeptide
d Vancomycin
h Break the cell wall of gram-positive bacteria|Phá thành tế bào vi khuẩn gram dương
u MRSA by IV, C. diff by mouth|MRSA qua tĩnh mạch, C. diff qua đường uống
w Kidneys, ears. Too fast: flushing and itching (infusion reaction)|Thận, tai. Truyền nhanh quá: đỏ bừng, ngứa (infusion reaction)
n Give over at least 60 minutes, check levels and creatinine. If flushing: stop or slow, and call|Truyền ít nhất 60 phút, xem nồng độ thuốc và creatinine. Đỏ bừng thì ngừng hoặc chậm lại và báo
e vanco-
# Sulfonamides|Nhóm sulfa
d Trimethoprim-sulfamethoxazole
h Block folate, which bacteria need|Chặn folate mà vi khuẩn cần
u Urine infection, some skin infections, Pneumocystis|Nhiễm tiết niệu, một số nhiễm da, Pneumocystis
w Severe rash with blisters (SJS), high potassium, crystals in urine, sunburn|Phát ban nặng phồng rộp (SJS), kali cao, sỏi trong nước tiểu, cháy nắng
n Ask about sulfa allergy. Drink plenty of water. Raises warfarin effect|Hỏi dị ứng sulfa. Uống nhiều nước. Làm tăng tác dụng warfarin
e sulfa-
# Nitroimidazoles|Nhóm nitroimidazole
d Metronidazole
h Damage DNA of germs that live without oxygen|Phá DNA của vi trùng kỵ khí
u Belly infections, trichomonas, dental infections|Nhiễm trùng ổ bụng, trichomonas, răng miệng
w Metal taste, dark urine, numb hands and feet|Vị kim loại, nước tiểu sẫm, tê tay chân
n No alcohol during and 3 days after, as labeled. Raises warfarin effect|Không rượu trong khi uống và 3 ngày sau, theo nhãn thuốc. Tăng tác dụng warfarin
e -nidazole
# Lincosamides|Nhóm lincosamide
d Clindamycin
h Stop bacteria from making protein (50S)|Chặn vi khuẩn tạo protein (50S)
u Skin, bone, dental infections|Nhiễm da, xương, răng
w High risk of C. diff|Nguy cơ C. diff cao
n Report three or more watery stools in a day|Báo khi đi phân lỏng từ ba lần một ngày
e clinda-
# Carbapenems|Nhóm carbapenem
d Meropenem, imipenem-cilastatin, ertapenem
h Break the cell wall, very broad|Phá thành tế bào, phổ rất rộng
u Severe or resistant infections|Nhiễm nặng hoặc kháng thuốc
w Seizures, allergy|Co giật, dị ứng
n Ask about seizures and valproate, whose level drops|Hỏi tiền sử co giật và thuốc valproate vì nồng độ sẽ giảm
e -penem
# Urinary antiseptic|Thuốc sát khuẩn tiết niệu
d Nitrofurantoin
h Damages bacteria inside the bladder|Diệt vi khuẩn trong bàng quang
u Simple bladder infection only|Chỉ viêm bàng quang đơn giản
w Brown urine is harmless. Cough and breathlessness are not|Nước tiểu nâu thì vô hại. Ho và khó thở thì không
n Give with food. Check kidney function|Uống cùng thức ăn. Xem chức năng thận
e nitrofur-
`],
['tb','TB medicines|Thuốc lao','table','med',`
> The usual start is four drugs together for months. Stopping early makes resistant TB.|Thường bắt đầu bằng bốn thuốc cùng lúc, kéo dài nhiều tháng. Bỏ sớm sẽ sinh lao kháng thuốc.
T Medicine|Thuốc ;; Remember|Cần nhớ ;; Teach|Dặn người bệnh
- Rifampin|Rifampin ;; Orange tears, sweat and urine|Nước mắt, mồ hôi, nước tiểu màu cam ;; Harmless. Stains contacts. Birth control pills work less|Vô hại. Làm ố kính áp tròng. Thuốc tránh thai giảm tác dụng
- Isoniazid|Isoniazid ;; Numb hands and feet, liver|Tê tay chân, hại gan ;; Vitamin B6, no alcohol|Uống vitamin B6, không rượu
- Pyrazinamide|Pyrazinamide ;; High uric acid, liver|Axit uric cao, hại gan ;; Report joint pain, drink water|Báo đau khớp, uống nước
- Ethambutol|Ethambutol ;; Eyes: red and green look alike|Mắt: khó phân biệt đỏ và xanh ;; Vision checks; report blurry vision|Khám mắt; báo khi nhìn mờ
`],
['antidote','Antidotes|Thuốc giải','table','med',`
> Know where the antidote is before you give a high-risk medicine.|Biết thuốc giải để ở đâu trước khi cho thuốc nguy cơ cao.
T Too much of this|Quá liều ;; Antidote|Thuốc giải ;; First clue|Dấu hiệu đầu tiên
- Opioids (morphine)|Opioid (morphine) ;; Naloxone|Naloxone ;; Slow breathing, tiny pupils|Thở chậm, đồng tử nhỏ xíu
- Benzodiazepines (lorazepam)|Benzodiazepine (lorazepam) ;; Flumazenil|Flumazenil ;; Very sleepy|Ngủ lịm
- Heparin|Heparin ;; Protamine sulfate|Protamine sulfate ;; Bleeding, high aPTT|Chảy máu, aPTT cao
- Warfarin|Warfarin ;; Vitamin K|Vitamin K ;; Bleeding, high INR|Chảy máu, INR cao
- Dabigatran|Dabigatran ;; Idarucizumab|Idarucizumab ;; Bleeding|Chảy máu
- Acetaminophen|Acetaminophen ;; Acetylcysteine|Acetylcysteine ;; Nausea, then liver failure days later|Buồn nôn, vài ngày sau suy gan
- Digoxin|Digoxin ;; Digoxin immune fab|Digoxin immune fab ;; Slow pulse, yellow halos, vomiting|Mạch chậm, thấy quầng vàng, nôn
- Magnesium sulfate|Magnesium sulfate ;; Calcium gluconate|Calcium gluconate ;; Lost knee reflex, slow breathing|Mất phản xạ gối, thở chậm
- Insulin|Insulin ;; Glucose or glucagon|Glucose hoặc glucagon ;; Sweat, shaking, confusion|Mồ hôi, run, lú lẫn
- Beta-blockers|Thuốc chẹn beta ;; Glucagon|Glucagon ;; Very slow pulse, low pressure|Mạch rất chậm, huyết áp thấp
`],
['cardiac','Heart medicines|Thuốc tim mạch','cards','med',`
> Two numbers before any heart medicine: blood pressure and pulse. Then potassium.|Hai con số trước mọi thuốc tim: huyết áp và mạch. Sau đó là kali.
# ACE inhibitors|Thuốc ức chế ACE
d Lisinopril, enalapril, captopril
h Stop angiotensin II, so vessels relax|Chặn tạo angiotensin II, mạch giãn
u High blood pressure, heart failure|Tăng huyết áp, suy tim
w Dry cough, high potassium, swelling of lips (angioedema)|Ho khan, kali cao, phù môi (angioedema)
n Lip or tongue swelling is an emergency. Never in pregnancy|Phù môi, lưỡi là cấp cứu. Không dùng khi mang thai
e -pril
# ARBs|Thuốc ARB
d Losartan, valsartan
h Block the angiotensin II receptor|Chặn thụ thể angiotensin II
u Same as ACE inhibitors, without the cough|Giống ức chế ACE, không gây ho
w High potassium, dizziness|Kali cao, chóng mặt
n Avoid salt substitutes, they are potassium|Tránh muối thay thế vì là kali
e -sartan
# Beta-blockers|Thuốc chẹn beta
d Metoprolol, atenolol, carvedilol, propranolol
h Block adrenaline, so the heart slows|Chặn adrenaline, tim chậm lại
u Blood pressure, after a heart attack, angina|Huyết áp, sau nhồi máu cơ tim, angina
w Slow pulse, hides the fast heart of low sugar, can close airways in asthma|Mạch chậm, che dấu hiệu tim nhanh khi hạ đường, co thắt đường thở ở người hen
n Usually hold and call if pulse is under 60 or the order's limit. Never stop suddenly|Thường tạm giữ và báo nếu mạch dưới 60 hoặc theo giới hạn y lệnh. Không ngừng đột ngột
e -olol, -alol, -ilol
# Calcium channel blockers|Thuốc chẹn kênh canxi
d Amlodipine, diltiazem, verapamil
h Relax vessel muscle; diltiazem and verapamil also slow the heart|Giãn cơ mạch; diltiazem, verapamil còn làm chậm tim
u Blood pressure, angina, fast rhythms|Huyết áp, angina, loạn nhịp nhanh
w Swollen ankles, dizziness, constipation (verapamil)|Phù mắt cá, chóng mặt, táo bón (verapamil)
n No grapefruit juice with most of them. Rise slowly|Không uống nước bưởi chùm với phần lớn thuốc này. Đứng dậy từ từ
e -dipine
# Loop diuretics|Lợi tiểu quai
d Furosemide, bumetanide
h Kidney throws out salt, water and potassium|Thận thải muối, nước và kali
u Edema, heart failure|Phù, suy tim
w Low potassium, dehydration, hearing if IV is fast|Kali thấp, mất nước, hại tai nếu tiêm tĩnh mạch nhanh
n Weigh every morning, give early in the day, check potassium|Cân mỗi sáng, cho uống sớm trong ngày, xem kali
e -semide, -tanide
# Nitrates|Nhóm nitrate
d Nitroglycerin, isosorbide
h Open veins and coronary arteries|Giãn tĩnh mạch và động mạch vành
u Chest pain (angina)|Đau ngực (angina)
w Headache, low blood pressure|Đau đầu, tụt huyết áp
n Sit down, one under the tongue, call 911 if not better in 5 minutes. Never with sildenafil|Ngồi xuống, ngậm một viên dưới lưỡi, 5 phút không đỡ thì gọi 911. Không dùng cùng sildenafil
e nitr-
# Digoxin|Digoxin
d Digoxin
h Stronger, slower beats|Tim bóp mạnh và chậm hơn
u Heart failure, atrial fibrillation|Suy tim, rung nhĩ
w Nausea, yellow vision, slow pulse. Worse with low potassium|Buồn nôn, nhìn vàng, mạch chậm. Nặng hơn khi kali thấp
n Listen to the apical pulse for one full minute; hold under 60 in adults and call|Nghe mạch mỏm tim đủ một phút; dưới 60 ở người lớn thì tạm giữ và gọi
e dig-
# Statins|Nhóm statin
d Atorvastatin, rosuvastatin, simvastatin
h Liver makes less cholesterol|Gan tạo ít cholesterol hơn
u High cholesterol, prevent heart attack and stroke|Cholesterol cao, ngừa nhồi máu và đột quỵ
w Muscle pain with dark urine, liver|Đau cơ kèm nước tiểu sẫm, hại gan
n Report muscle pain. Simvastatin in the evening|Báo đau cơ. Simvastatin uống buổi tối
e -statin
`],
['clot','Blood thinners compared|So sánh thuốc chống đông','versus','med',`
A Heparin|Heparin ;; Warfarin|Warfarin
- How it is given|Đường dùng ;; IV or under the skin|Tĩnh mạch hoặc dưới da ;; By mouth|Uống
- How fast|Nhanh hay chậm ;; Minutes to hours|Vài phút đến vài giờ ;; Several days|Vài ngày
- Lab to watch|Xét nghiệm theo dõi ;; aPTT or anti-Xa, platelets|aPTT hoặc anti-Xa, tiểu cầu ;; PT/INR, often goal 2 to 3|PT/INR, thường mục tiêu 2 đến 3
- Antidote|Thuốc giải ;; Protamine sulfate|Protamine sulfate ;; Vitamin K|Vitamin K
- Special danger|Nguy hiểm riêng ;; Platelets drop by half (HIT)|Tiểu cầu giảm một nửa (HIT) ;; Many food and drug interactions|Tương tác nhiều thức ăn và thuốc
- Pregnancy|Thai kỳ ;; Does not cross the placenta|Không qua nhau thai ;; Usually avoided, harms the baby|Thường tránh, hại thai
- Teach|Dặn ;; Do not rub the injection site|Không xoa chỗ tiêm ;; Keep green vegetables steady, not zero|Ăn rau xanh đều đặn, không phải bỏ hẳn
> Both: soft toothbrush, electric razor, report black stool, head injury or a nosebleed that will not stop.|Cả hai: bàn chải mềm, dao cạo điện, báo khi phân đen, va đầu hoặc chảy máu mũi không cầm.
`],
['pain','Pain medicines|Thuốc giảm đau','cards','med',`
> Ask for a pain number, give the medicine, then ask again. The second question is part of the job.|Hỏi điểm đau, cho thuốc, rồi hỏi lại. Lần hỏi thứ hai cũng là việc phải làm.
# Acetaminophen|Acetaminophen
d Acetaminophen (Tylenol, paracetamol)
h Lowers pain and fever, not swelling|Giảm đau và sốt, không giảm sưng
u Mild pain, fever|Đau nhẹ, sốt
w Liver. Hidden in many cold medicines|Gan. Có ẩn trong nhiều thuốc cảm
n Add up all sources: never above 4 g a day, often 3 g in older adults|Cộng mọi nguồn: không quá 4 g mỗi ngày, người già thường 3 g
e Acetaminophen = paracetamol
# NSAIDs|Nhóm NSAID
d Ibuprofen, naproxen, ketorolac
h Block prostaglandins: less pain, fever and swelling|Chặn prostaglandin: giảm đau, sốt, sưng
u Joint pain, sprain, cramps|Đau khớp, bong gân, đau bụng kinh
w Stomach bleeding, kidneys, blood pressure, heart risk|Chảy máu dạ dày, thận, huyết áp, nguy cơ tim
n Give with food. Avoid with warfarin, kidney disease, late pregnancy|Uống cùng thức ăn. Tránh khi dùng warfarin, bệnh thận, cuối thai kỳ
e -profen, -olac
# Opioids|Nhóm opioid
d Morphine, oxycodone, hydromorphone, fentanyl
h Block pain signals in brain and cord|Chặn tín hiệu đau ở não và tủy sống
u Strong pain|Đau nặng
w Slow breathing, very sleepy, constipation|Thở chậm, ngủ lịm, táo bón
n Count breaths first: under 12, hold and check with the nurse in charge or provider. Keep naloxone near. Start a bowel plan|Đếm nhịp thở trước: dưới 12 thì tạm giữ và hỏi y tá phụ trách hoặc bác sĩ. Để sẵn naloxone. Lên kế hoạch chống táo bón
e -codone, -morphone, morph-
`],
['insulin','Insulin types and timing|Các loại insulin và thời gian','table','sugar',`
> Hypoglycemia is most likely at the peak. Ask "is there food on the way?" before rapid insulin.|Dễ hạ đường huyết nhất lúc đỉnh. Trước khi tiêm insulin nhanh hãy hỏi "sắp có đồ ăn chưa?"
T Type|Loại ;; Starts|Bắt đầu ;; Peak|Đỉnh ;; Lasts|Kéo dài ;; At the bedside|Tại giường
- Rapid: lispro, aspart, glulisine|Nhanh: lispro, aspart, glulisine ;; 5 to 15 min|5 đến 15 phút ;; 45 to 75 min|45 đến 75 phút ;; 3 to 5 h|3 đến 5 giờ ;; Tray must be in front of the person|Khay ăn phải ở trước mặt
- Short: regular|Ngắn: regular ;; 30 to 60 min|30 đến 60 phút ;; 2 to 4 h|2 đến 4 giờ ;; 6 to 8 h|6 đến 8 giờ ;; Give 30 min before a meal. The usual IV insulin|Tiêm 30 phút trước ăn. Loại thường dùng tĩnh mạch
- Intermediate: NPH|Trung gian: NPH ;; About 2 h|Khoảng 2 giờ ;; 4 to 12 h|4 đến 12 giờ ;; 18 to 26 h|18 đến 26 giờ ;; Cloudy. Roll it gently. Snack for the peak|Đục. Lăn nhẹ. Ăn nhẹ lúc đỉnh
- Long: glargine|Dài: glargine ;; 3 to 4 h|3 đến 4 giờ ;; No real peak|Gần như không có đỉnh ;; About 24 h|Khoảng 24 giờ ;; Never mix in one syringe. Give even if not eating, unless ordered otherwise|Không trộn chung bơm tiêm. Vẫn tiêm dù không ăn, trừ khi có y lệnh khác
- Ultra-long: degludec|Siêu dài: degludec ;; 1 to 2 h|1 đến 2 giờ ;; No peak|Không có đỉnh ;; Over 40 h|Trên 40 giờ ;; Once a day|Mỗi ngày một lần
> Mixing regular and NPH: air in cloudy, air in clear, draw clear, draw cloudy. Clear before cloudy.|Trộn regular và NPH: bơm khí vào lọ đục, bơm khí vào lọ trong, rút lọ trong, rút lọ đục. Trong trước, đục sau.
`],
['sugar','Low sugar and high sugar|Hạ đường và tăng đường huyết','versus','sugar',`
@ low high
A Low sugar (hypoglycemia)|Hạ đường (hypoglycemia) ;; High sugar (hyperglycemia)|Tăng đường (hyperglycemia)
- Number|Con số ;; Under 70 mg/dL; under 54 is severe|Dưới 70 mg/dL; dưới 54 là nặng ;; Often over 180 after meals|Thường trên 180 sau ăn
- How fast|Nhanh hay chậm ;; Minutes|Vài phút ;; Hours to days|Vài giờ đến vài ngày
- Skin|Da ;; Cold and sweaty|Lạnh, đổ mồ hôi ;; Warm and dry|Ấm, khô
- Person feels|Người bệnh thấy ;; Shaky, hungry, angry, confused|Run, đói, cáu, lú lẫn ;; Very thirsty, tired, blurry eyes|Rất khát, mệt, mắt mờ
- Urine|Nước tiểu ;; No change|Không đổi ;; A lot|Rất nhiều
- Common cause|Nguyên nhân hay gặp ;; Insulin without food, extra exercise|Tiêm insulin mà không ăn, vận động nhiều ;; Missed insulin, infection, steroids|Quên insulin, nhiễm trùng, steroid
- Do|Xử trí ;; 15 g fast sugar, check in 15 minutes. Cannot swallow: glucagon|15 g đường nhanh, 15 phút đo lại. Không nuốt được: glucagon ;; Water, check ketones, insulin as ordered|Uống nước, kiểm tra ketone, insulin theo y lệnh
> If you cannot test and the person is sweaty and confused, treat it as low.|Không đo được mà người bệnh đổ mồ hôi, lú lẫn thì xử trí như hạ đường.
`],
['dka','DKA and HHS|DKA và HHS','versus','sugar',`
A DKA|DKA ;; HHS|HHS
- Who|Ai hay bị ;; More often type 1|Thường là type 1 ;; More often type 2, older adults|Thường là type 2, người già
- How fast|Nhanh hay chậm ;; Hours to a day|Vài giờ đến một ngày ;; Days to weeks|Vài ngày đến vài tuần
- Glucose|Đường huyết ;; 200 or more, or known diabetes|Từ 200, hoặc đã có tiểu đường ;; 600 or more|Từ 600
- Ketones|Ketone ;; High (3.0 mmol/L or more)|Cao (từ 3,0 mmol/L) ;; Low or none|Ít hoặc không có
- Acid|Axit ;; pH under 7.3 or bicarbonate under 18|pH dưới 7,3 hoặc bicarbonate dưới 18 ;; pH 7.3 or more|pH từ 7,3
- Breath|Hơi thở ;; Fast, deep (Kussmaul), fruity|Nhanh, sâu (Kussmaul), mùi trái cây ;; Usually normal|Thường bình thường
- Main danger|Nguy hiểm chính ;; Acid blood|Máu axit ;; Extreme dehydration, confusion|Mất nước cực nặng, lú lẫn
> Treatment order for both: IV fluids, then check potassium, then insulin. If potassium is under 3.5, replace it before insulin.|Thứ tự xử trí cả hai: truyền dịch, xem kali, rồi insulin. Kali dưới 3,5 thì bù kali trước insulin.
`],
['disiadh','Diabetes insipidus and SIADH|Đái tháo nhạt (DI) và SIADH','versus','gland',`
@ low high
A DI: too little ADH|DI: thiếu ADH ;; SIADH: too much ADH|SIADH: thừa ADH
- Water in the body|Nước trong người ;; Runs out|Chảy hết ra ngoài ;; Trapped inside|Bị giữ lại
- Urine amount|Lượng nước tiểu ;; Very large, more than 3 L a day|Rất nhiều, trên 3 L mỗi ngày ;; Very small|Rất ít
- Urine look|Nước tiểu trông ;; Like water, low specific gravity (under 1.005)|Như nước lã, tỷ trọng thấp (dưới 1,005) ;; Dark, high specific gravity|Sẫm, tỷ trọng cao
- Blood sodium|Natri máu ;; High|Cao ;; Low, diluted|Thấp, bị pha loãng
- Signs|Dấu hiệu ;; Great thirst, dry mouth, fast pulse, low pressure|Rất khát, khô miệng, mạch nhanh, huyết áp thấp ;; Weight gain, headache, confusion, seizure|Tăng cân, đau đầu, lú lẫn, co giật
- Common cause|Nguyên nhân ;; Head injury, pituitary surgery, lithium|Chấn thương đầu, mổ tuyến yên, lithium ;; Small cell lung cancer, brain injury, some antidepressants|Ung thư phổi tế bào nhỏ, tổn thương não, một số thuốc chống trầm cảm
- Treatment|Điều trị ;; Fluids, desmopressin|Bù dịch, desmopressin ;; Fluid restriction; hypertonic saline if severe|Hạn chế nước; muối ưu trương nếu nặng
- Nurse does|Y tá làm ;; Weigh daily, measure every urine, offer water|Cân mỗi ngày, đo từng lần tiểu, cho uống nước ;; Weigh daily, seizure precautions, limit drinks|Cân mỗi ngày, phòng co giật, hạn chế uống
> Think of ADH as the hand that closes the tap. Little ADH: the tap runs. Much ADH: the tap is shut and water stays.|Coi ADH là bàn tay khóa vòi nước. Ít ADH: vòi chảy mãi. Nhiều ADH: vòi khóa chặt, nước ở lại.
`],
['thyroid','Slow and fast thyroid|Suy giáp và cường giáp','versus','gland',`
@ slow fast
A Hypothyroid: slow|Suy giáp: chậm ;; Hyperthyroid: fast|Cường giáp: nhanh
- Labs|Xét nghiệm ;; TSH high, T4 low|TSH cao, T4 thấp ;; TSH low, T4 high|TSH thấp, T4 cao
- Common cause|Nguyên nhân ;; Hashimoto|Hashimoto ;; Graves|Graves
- Temperature|Nhiệt ;; Always cold|Luôn thấy lạnh ;; Always hot, sweaty|Luôn nóng, đổ mồ hôi
- Weight|Cân nặng ;; Goes up|Tăng ;; Goes down, hungry|Giảm, đói nhiều
- Heart|Tim ;; Slow|Chậm ;; Fast, atrial fibrillation|Nhanh, rung nhĩ
- Gut|Ruột ;; Constipation|Táo bón ;; Diarrhea|Tiêu chảy
- Mood|Tinh thần ;; Tired, sad, forgetful|Mệt, buồn, hay quên ;; Nervous, cannot sleep|Bồn chồn, mất ngủ
- Look|Bề ngoài ;; Dry skin, puffy face|Da khô, mặt phù ;; Bulging eyes in Graves|Mắt lồi trong Graves
- Medicine|Thuốc ;; Levothyroxine, empty stomach, same time each morning|Levothyroxine, bụng đói, cùng giờ mỗi sáng ;; Methimazole, propylthiouracil, beta-blocker|Methimazole, propylthiouracil, thuốc chẹn beta
- Emergency|Cấp cứu ;; Myxedema coma: cold, slow, barely awake|Hôn mê phù niêm: lạnh, chậm, lơ mơ ;; Thyroid storm: high fever, racing heart|Cơn bão giáp: sốt cao, tim rất nhanh
> Fever or sore throat on methimazole: stop and call. White cells may be very low.|Sốt hoặc đau họng khi dùng methimazole: ngừng và gọi. Bạch cầu có thể rất thấp.
`],
['adrenal','Addison and Cushing|Addison và Cushing','versus','gland',`
@ low high
A Addison: too little cortisol|Addison: thiếu cortisol ;; Cushing: too much cortisol|Cushing: thừa cortisol
- Weight|Cân nặng ;; Loss|Giảm ;; Belly and face gain, thin arms|Béo bụng và mặt, tay chân gầy
- Skin|Da ;; Bronze, darker|Sạm như đồng ;; Thin, purple stretch marks, bruises|Mỏng, rạn tím, dễ bầm
- Blood pressure|Huyết áp ;; Low|Thấp ;; High|Cao
- Sugar|Đường ;; Low|Thấp ;; High|Cao
- Sodium|Natri ;; Low|Thấp ;; Normal or high|Bình thường hoặc cao
- Potassium|Kali ;; High|Cao ;; Low|Thấp
- Treatment|Điều trị ;; Hydrocortisone for life, more on sick days|Hydrocortisone suốt đời, tăng liều khi ốm ;; Remove the cause, lower steroid slowly|Bỏ nguyên nhân, giảm steroid từ từ
- Danger|Nguy hiểm ;; Addisonian crisis: shock|Cơn suy thượng thận cấp: sốc ;; Infection, broken bones|Nhiễm trùng, gãy xương
> Never stop long-term steroids suddenly. The adrenals are asleep and need time to wake up.|Không ngừng steroid dài ngày đột ngột. Tuyến thượng thận đang ngủ và cần thời gian thức dậy.
`],
['hormones','Gland, hormone, job|Tuyến, hormone, vai trò','table','gland',`
T Hormone|Hormone ;; Gland|Tuyến ;; Job in five words|Vai trò ngắn gọn
- ADH|ADH ;; Posterior pituitary|Tuyến yên sau ;; Keeps water|Giữ nước
- Oxytocin|Oxytocin ;; Posterior pituitary|Tuyến yên sau ;; Contracts uterus, releases milk|Co tử cung, tiết sữa
- TSH|TSH ;; Anterior pituitary|Tuyến yên trước ;; Orders the thyroid to work|Ra lệnh tuyến giáp làm việc
- ACTH|ACTH ;; Anterior pituitary|Tuyến yên trước ;; Orders cortisol|Ra lệnh tạo cortisol
- Growth hormone|Hormone tăng trưởng ;; Anterior pituitary|Tuyến yên trước ;; Grows bone and muscle|Phát triển xương và cơ
- T3 and T4|T3 và T4 ;; Thyroid|Tuyến giáp ;; Sets the body speed|Chỉnh tốc độ cơ thể
- Calcitonin|Calcitonin ;; Thyroid|Tuyến giáp ;; Puts calcium into bone|Đưa canxi vào xương
- PTH|PTH ;; Parathyroid|Tuyến cận giáp ;; Raises blood calcium|Tăng canxi máu
- Aldosterone|Aldosterone ;; Adrenal cortex|Vỏ thượng thận ;; Keeps sodium, loses potassium|Giữ natri, thải kali
- Cortisol|Cortisol ;; Adrenal cortex|Vỏ thượng thận ;; Long stress, calms immunity|Stress kéo dài, dịu miễn dịch
- Epinephrine|Epinephrine ;; Adrenal medulla|Tủy thượng thận ;; Fight or flight in seconds|Chiến đấu hay bỏ chạy trong vài giây
- Insulin|Insulin ;; Pancreas, beta cells|Tụy, tế bào beta ;; Lowers blood sugar|Giảm đường huyết
- Glucagon|Glucagon ;; Pancreas, alpha cells|Tụy, tế bào alpha ;; Raises blood sugar|Tăng đường huyết
- Erythropoietin|Erythropoietin ;; Kidney|Thận ;; Makes red cells|Tạo hồng cầu
- Melatonin|Melatonin ;; Pineal|Tuyến tùng ;; Sleep clock|Đồng hồ giấc ngủ
> To test yourself, cover the middle column and say the gland aloud.|Muốn tự kiểm tra, che cột giữa và đọc to tên tuyến.
`],
['hf','Left and right heart failure|Suy tim trái và phải','versus','heart',`
A Left: lungs|Trái: phổi ;; Right: rest of the body|Phải: phần còn lại của cơ thể
- Where blood waits|Máu ứ ở đâu ;; In the lungs|Trong phổi ;; In the veins of the body|Trong tĩnh mạch toàn thân
- You hear or see|Bạn nghe hoặc thấy ;; Crackles, cough, pink foam if severe|Ran nổ, ho, bọt hồng nếu nặng ;; Swollen legs, big neck veins|Chân phù, tĩnh mạch cổ nổi
- Person says|Người bệnh nói ;; "I cannot breathe lying down"|"Tôi nằm xuống là khó thở" ;; "My shoes do not fit"|"Tôi đi giày không vừa"
- Belly|Bụng ;; Usually fine|Thường bình thường ;; Big liver, fluid, poor appetite|Gan to, có dịch, chán ăn
- Common cause|Nguyên nhân ;; High blood pressure, heart attack|Tăng huyết áp, nhồi máu ;; Left failure, lung disease|Suy tim trái, bệnh phổi
> Report a gain of 2 to 3 lb (about 1 kg) in a day or 5 lb (about 2.3 kg) in a week.|Báo khi tăng 2 đến 3 lb (khoảng 1 kg) trong một ngày hoặc 5 lb (khoảng 2,3 kg) trong một tuần.
`],
['chest','Angina and heart attack|Angina và nhồi máu cơ tim','versus','heart',`
A Stable angina|Angina ổn định ;; Heart attack (MI)|Nhồi máu cơ tim (MI)
- Blood flow|Dòng máu ;; Too little during effort|Thiếu khi gắng sức ;; Blocked, muscle is dying|Bị tắc, cơ đang chết
- Starts|Bắt đầu ;; With effort, cold or stress|Khi gắng sức, lạnh, stress ;; Any time, even at rest|Bất kỳ lúc nào, cả khi nghỉ
- Lasts|Kéo dài ;; A few minutes|Vài phút ;; Longer than 20 minutes|Trên 20 phút
- Rest or nitroglycerin|Nghỉ hoặc nitroglycerin ;; Helps|Đỡ ;; Does not fully help|Không hết hẳn
- Troponin|Troponin ;; Normal|Bình thường ;; Goes up|Tăng
- Do|Xử trí ;; Stop, sit, nitroglycerin as ordered|Dừng lại, ngồi, nitroglycerin theo y lệnh ;; Call 911 or the emergency team, ECG within 10 minutes, aspirin to chew if ordered|Gọi 911 hoặc đội cấp cứu, ECG trong 10 phút, nhai aspirin nếu có y lệnh
> Women, older adults and people with diabetes may only have nausea, tiredness, jaw or back pain.|Phụ nữ, người già, người tiểu đường có thể chỉ buồn nôn, mệt, đau hàm hoặc đau lưng.
`],
['lungs','Lung sounds|Âm phổi','table','lung',`
> Sit the person up, listen on skin, compare left with right at each level.|Cho ngồi thẳng, đặt ống nghe trên da, so trái với phải ở từng mức.
T Sound|Âm ;; Like|Giống như ;; Think of|Nghĩ đến
- Fine crackles|Ran nổ nhỏ hạt ;; Hair rubbed near your ear|Tóc xoa cạnh tai ;; Fluid: heart failure, pneumonia|Dịch: suy tim, viêm phổi
- Coarse crackles, rhonchi|Ran ẩm to, ran ngáy ;; Bubbles or snoring|Sủi bọt hoặc ngáy ;; Mucus; may change after a cough|Đờm; có thể đổi sau khi ho
- Wheeze|Khò khè ;; Whistle, mostly breathing out|Tiếng huýt, chủ yếu lúc thở ra ;; Asthma, COPD|Hen, COPD
- Stridor|Thở rít ;; High crowing breathing in|Tiếng rít cao lúc hít vào ;; Upper airway closing: emergency|Đường thở trên đang bít: cấp cứu
- Pleural rub|Tiếng cọ màng phổi ;; Leather creaking|Da thuộc cọ kèn kẹt ;; Inflamed pleura|Viêm màng phổi
- No sound|Không nghe thấy ;; Silence on one side|Im lặng một bên ;; Pneumothorax, big effusion; in asthma, a dying airway|Tràn khí, tràn dịch nhiều; ở người hen là rất nguy kịch
`],
['resp','Inhalers and lung medicines|Ống hít và thuốc phổi','cards','lung',`
> Bronchodilator first, wait, then the steroid. Rinse the mouth after the steroid.|Xịt thuốc giãn phế quản trước, chờ, rồi xịt steroid. Súc miệng sau khi xịt steroid.
# Rescue inhaler (SABA)|Ống hít cắt cơn (SABA)
d Albuterol, levalbuterol
h Opens airway muscle in minutes|Giãn cơ đường thở trong vài phút
u Attack now, or before exercise|Khi đang lên cơn, hoặc trước khi tập
w Fast heart, shaking|Tim nhanh, run tay
n Using it more than twice a week means asthma is not controlled|Dùng hơn hai lần mỗi tuần nghĩa là hen chưa được kiểm soát
e -terol
# Long-acting (LABA)|Tác dụng dài (LABA)
d Salmeterol, formoterol
h Keeps airways open for about 12 hours|Giữ đường thở mở khoảng 12 giờ
u Daily control, together with a steroid in asthma|Kiểm soát hằng ngày, đi cùng steroid ở người hen
w Never alone in asthma|Không dùng một mình khi bị hen
n Salmeterol is not for an attack|Salmeterol không dùng để cắt cơn
e -terol
# Inhaled steroid|Steroid hít
d Fluticasone, budesonide
h Calms swelling in the airway|Giảm viêm đường thở
u Daily prevention|Phòng ngừa hằng ngày
w Mouth thrush, hoarse voice|Nấm miệng, khàn tiếng
n Rinse and spit. Works over days, not minutes|Súc miệng rồi nhổ. Tác dụng sau vài ngày, không phải vài phút
e -sone, -onide
# Anticholinergic|Kháng cholinergic
d Ipratropium, tiotropium
h Stops the nerve that narrows airways|Chặn dây thần kinh làm hẹp đường thở
u COPD|COPD
w Dry mouth, trouble passing urine|Khô miệng, khó tiểu
n Careful with glaucoma and a big prostate|Cẩn thận với glaucoma và phì đại tiền liệt tuyến
e -tropium
`],
['lytes','Electrolytes|Điện giải','table','fluid',`
> Sodium: watch the brain. Potassium: watch the heart. Calcium and magnesium: watch muscles and reflexes.|Natri: xem não. Kali: xem tim. Canxi và magie: xem cơ và phản xạ.
T Mineral|Chất ;; Usual range|Bình thường ;; Too low|Thấp ;; Too high|Cao ;; Do|Xử trí
- Sodium|Natri ;; 135 to 145 mEq/L|135 đến 145 mEq/L ;; Headache, confusion, seizure|Đau đầu, lú lẫn, co giật ;; Thirst, dry, restless|Khát, khô, bứt rứt ;; Correct slowly, seizure precautions|Chỉnh từ từ, phòng co giật
- Potassium|Kali ;; 3.5 to 5.0 mEq/L|3,5 đến 5,0 mEq/L ;; Weak legs, cramps, U wave|Yếu chân, chuột rút, sóng U ;; Tall T wave, then cardiac arrest|Sóng T nhọn, rồi ngừng tim ;; Monitor. Never IV push potassium|Gắn monitor. Không bơm nhanh kali
- Calcium|Canxi ;; 8.5 to 10.5 mg/dL|8,5 đến 10,5 mg/dL ;; Tingling, twitching, spasm (Chvostek, Trousseau)|Tê, giật, co rút (Chvostek, Trousseau) ;; Slow reflexes, stones, constipation|Phản xạ chậm, sỏi, táo bón ;; Low: airway watch. High: fluids|Thấp: canh đường thở. Cao: bù dịch
- Magnesium|Magie ;; 1.5 to 2.5 mEq/L|1,5 đến 2,5 mEq/L ;; Jumpy reflexes, torsades|Phản xạ tăng, xoắn đỉnh ;; Lost reflexes, slow breathing|Mất phản xạ, thở chậm ;; Check knee reflex and breathing|Kiểm tra phản xạ gối và nhịp thở
- Phosphate|Phosphat ;; 2.5 to 4.5 mg/dL|2,5 đến 4,5 mg/dL ;; Weak muscles, weak breathing|Yếu cơ, thở yếu ;; Moves opposite to calcium|Đi ngược với canxi ;; Common in kidney failure: binders with meals|Hay gặp ở suy thận: thuốc gắn phosphat khi ăn
`],
['iv','IV fluids|Dịch truyền','table','fluid',`
> Tonic is about salt around the cell. Ask: will this fluid stay in the vessel, or move into cells?|Trương lực là độ mặn quanh tế bào. Hãy hỏi: dịch này ở lại trong mạch hay đi vào tế bào?
T Group|Nhóm ;; Examples|Ví dụ ;; The cell|Tế bào ;; Used for|Dùng khi ;; Watch|Theo dõi
- Isotonic|Đẳng trương ;; 0.9% saline, lactated Ringer|NaCl 0,9%, Ringer lactate ;; Stays the same|Giữ nguyên ;; Blood loss, dehydration, sepsis|Mất máu, mất nước, sepsis ;; Fluid overload in heart failure|Quá tải dịch ở người suy tim
- Hypotonic|Nhược trương ;; 0.45% saline|NaCl 0,45% ;; Swells|Phồng lên ;; Cells are dry, high sodium|Tế bào khô, natri cao ;; Never with high brain pressure|Không dùng khi tăng áp lực nội sọ
- Hypertonic|Ưu trương ;; 3% saline, D10W|NaCl 3%, D10W ;; Shrinks|Co lại ;; Severe low sodium, brain swelling|Natri rất thấp, phù não ;; ICU, slow, sodium checks|Ở ICU, truyền chậm, đo natri
> D5W is isotonic in the bag but acts hypotonic in the body, because the sugar is used up.|D5W đẳng trương trong túi nhưng vào người thành nhược trương vì đường bị dùng hết.
`],
['abg','Acid and base|Axit và bazơ','table','fluid',`
> Normal: pH 7.35 to 7.45, PaCO2 35 to 45, HCO3 22 to 26. CO2 goes opposite to pH. HCO3 goes the same way as pH.|Bình thường: pH 7,35 đến 7,45, PaCO2 35 đến 45, HCO3 22 đến 26. CO2 đi ngược pH. HCO3 đi cùng chiều pH.
T Name|Tên ;; pH|pH ;; What is off|Cái gì lệch ;; Common cause|Nguyên nhân ;; Help|Xử trí
- Respiratory acidosis|Toan hô hấp ;; Low|Thấp ;; PaCO2 high|PaCO2 cao ;; Opioids, COPD, tired breathing|Opioid, COPD, thở yếu ;; Open the airway, help breathing|Mở đường thở, hỗ trợ thở
- Respiratory alkalosis|Kiềm hô hấp ;; High|Cao ;; PaCO2 low|PaCO2 thấp ;; Panic, pain, fever|Hoảng sợ, đau, sốt ;; Calm, slow breathing, treat cause|Trấn an, thở chậm, trị nguyên nhân
- Metabolic acidosis|Toan chuyển hóa ;; Low|Thấp ;; HCO3 low|HCO3 thấp ;; DKA, kidney failure, diarrhea, shock|DKA, suy thận, tiêu chảy, sốc ;; Treat cause, watch potassium|Trị nguyên nhân, theo dõi kali
- Metabolic alkalosis|Kiềm chuyển hóa ;; High|Cao ;; HCO3 high|HCO3 cao ;; Vomiting, suction, diuretics|Nôn, hút dạ dày, lợi tiểu ;; Stop the loss, fluids, potassium|Chặn mất axit, bù dịch, kali
`],
['cranial','Twelve cranial nerves|Mười hai dây thần kinh sọ','table','brain',`
T Nerve|Dây ;; Job|Việc ;; Test at the bedside|Thử tại giường
- I Olfactory|I Khứu giác ;; Smell|Ngửi ;; Smell coffee with eyes closed|Nhắm mắt ngửi cà phê
- II Optic|II Thị giác ;; Sight|Nhìn ;; Read a card|Đọc một tấm thẻ
- III Oculomotor|III Vận nhãn ;; Most eye moves, small pupil, lifts lid|Phần lớn cử động mắt, co đồng tử, nâng mi ;; Light in the pupil|Chiếu đèn vào đồng tử
- IV Trochlear|IV Ròng rọc ;; Eye down and in|Mắt nhìn xuống và vào trong ;; Follow the finger|Nhìn theo ngón tay
- V Trigeminal|V Sinh ba ;; Feels the face, chews|Cảm giác mặt, nhai ;; Touch the face, clench teeth|Chạm mặt, cắn chặt răng
- VI Abducens|VI Vận nhãn ngoài ;; Eye outward|Mắt nhìn ra ngoài ;; Look to the side|Liếc ra bên
- VII Facial|VII Mặt ;; Moves the face, front taste|Cử động mặt, vị giác phía trước ;; Smile, raise eyebrows|Cười, nhướng mày
- VIII Vestibulocochlear|VIII Tiền đình ốc tai ;; Hearing and balance|Nghe và thăng bằng ;; Whisper, watch the walk|Nói thầm, xem dáng đi
- IX Glossopharyngeal|IX Lưỡi hầu ;; Swallow, back taste|Nuốt, vị giác phía sau ;; Gag, swallow|Phản xạ nôn, nuốt
- X Vagus|X Phế vị ;; Throat, heart, gut|Họng, tim, ruột ;; Say "ah", hear the voice|Nói "a", nghe giọng
- XI Accessory|XI Phụ ;; Shrugs, turns the head|Nhún vai, quay đầu ;; Shrug against your hands|Nhún vai chống tay bạn
- XII Hypoglossal|XII Hạ thiệt ;; Moves the tongue|Cử động lưỡi ;; Stick out the tongue|Thè lưỡi
> Before the first meal after a stroke, IX, X and XII matter most: can the person swallow safely?|Trước bữa ăn đầu tiên sau đột quỵ, IX, X, XII quan trọng nhất: người bệnh nuốt có an toàn không?
`],
['delirium','Delirium and dementia|Sảng và sa sút trí tuệ','versus','brain',`
A Delirium|Delirium (sảng) ;; Dementia|Dementia (sa sút trí tuệ)
- Starts|Bắt đầu ;; Hours to days|Vài giờ đến vài ngày ;; Months to years|Vài tháng đến vài năm
- During the day|Trong ngày ;; Comes and goes, worse at night|Lúc có lúc không, nặng về đêm ;; Fairly steady|Khá đều
- Attention|Chú ý ;; Cannot focus|Không tập trung được ;; Good until late|Còn tốt đến giai đoạn muộn
- Cause|Nguyên nhân ;; Infection, medicine, dehydration, pain|Nhiễm trùng, thuốc, mất nước, đau ;; Brain disease such as Alzheimer|Bệnh não như Alzheimer
- Can it be fixed?|Chữa được không? ;; Often yes|Thường được ;; No, but care helps|Không, nhưng chăm sóc giúp nhiều
- Do|Xử trí ;; Report now, find the cause, glasses, light, calm voice|Báo ngay, tìm nguyên nhân, đeo kính, đủ sáng, giọng nhẹ ;; Same routine, simple steps, do not argue|Lịch đều đặn, từng bước đơn giản, không tranh cãi
> A person with dementia can also have delirium. "More confused than yesterday" is always worth reporting.|Người bị dementia vẫn có thể bị delirium. "Lú lẫn hơn hôm qua" luôn đáng báo cáo.
`],
['strokes','Two kinds of stroke|Hai loại đột quỵ','versus','brain',`
A Ischemic: blocked|Nhồi máu não: bị tắc ;; Hemorrhagic: bleeding|Xuất huyết não: chảy máu
- How common|Mức hay gặp ;; Most strokes, about 87%|Phần lớn, khoảng 87% ;; About 13%|Khoảng 13%
- Start|Khởi phát ;; Often painless weakness|Thường yếu mà không đau ;; Often sudden terrible headache, vomiting|Thường đau đầu dữ dội đột ngột, nôn
- First picture|Hình đầu tiên ;; CT to rule out bleeding|CT để loại trừ chảy máu ;; CT shows blood|CT thấy máu
- Treatment|Điều trị ;; Clot-dissolving drug within 4.5 hours for some; clot removal|Thuốc tan máu đông trong 4,5 giờ cho một số người; lấy cục máu ;; Lower pressure, reverse blood thinners, surgery for some|Hạ huyết áp, giải thuốc chống đông, mổ cho một số người
- Never|Không được ;; Give food or pills before a swallow test|Cho ăn hoặc uống thuốc trước khi thử nuốt ;; Give blood thinners or clot-dissolving drugs|Cho thuốc chống đông hoặc tan máu đông
> BE FAST: Balance, Eyes, Face, Arm, Speech, Time to call 911.|BE FAST: thăng bằng (Balance), mắt (Eyes), mặt (Face), tay (Arm), nói (Speech), gọi 911 ngay (Time).
`],
['isolation','Isolation precautions|Phòng ngừa cách ly','cards','safe',`
> Standard precautions are for everyone, every time: clean hands, gloves for body fluids. The cards below are added on top.|Phòng ngừa chuẩn áp dụng cho mọi người, mọi lúc: rửa tay, găng khi chạm dịch cơ thể. Các thẻ dưới đây cộng thêm vào.
# Contact|Tiếp xúc
d MRSA, C. diff, norovirus, scabies|MRSA, C. diff, norovirus, ghẻ
h Germs on skin, sheets and rails|Vi trùng trên da, ga giường, thanh giường
u Gown and gloves, own equipment|Áo choàng và găng, dụng cụ riêng
w C. diff and norovirus: wash with soap and water. Clean with a sporicidal agent for C. diff|C. diff và norovirus: rửa bằng xà phòng và nước. C. diff cần chất diệt bào tử
n Put them on before you enter, take them off before you leave|Mặc trước khi vào, cởi trước khi ra
# Droplet|Giọt bắn
d Flu, whooping cough, mumps, meningococcal meningitis|Cúm, ho gà, quai bị, viêm màng não do não mô cầu
h Big drops, usually fall nearby|Giọt lớn, thường rơi gần
u Surgical mask, single room if possible|Khẩu trang y tế, phòng riêng nếu được
w Patient wears a mask outside the room|Người bệnh đeo khẩu trang khi ra khỏi phòng
n Door may stay open|Cửa có thể để mở
# Airborne|Không khí
d TB, measles, chickenpox|Lao, sởi, thủy đậu
h Tiny particles float across the room|Hạt rất nhỏ bay khắp phòng
u N95 that has been fit-tested, negative pressure room|N95 đã thử vừa mặt, phòng áp lực âm
w Door closed at all times. Chickenpox also needs contact precautions|Luôn đóng cửa. Thủy đậu cần thêm phòng ngừa tiếp xúc
n Only immune staff for measles and chickenpox if possible|Sởi và thủy đậu: ưu tiên nhân viên đã có miễn dịch
# Enhanced barrier|Tăng cường (nhà dưỡng lão)
d Residents with wounds, tubes or resistant germs|Cư dân có vết thương, ống thông hoặc vi trùng kháng thuốc
h Germs travel on clothes during close care|Vi trùng theo quần áo khi chăm sóc gần
u Gown and gloves for bathing, dressing, lifting, tube and wound care|Áo choàng và găng khi tắm, thay đồ, nâng đỡ, chăm ống và vết thương
w The resident may leave the room and join activities|Cư dân vẫn ra khỏi phòng và sinh hoạt chung
n Used in nursing homes|Dùng trong nhà dưỡng lão
`],
['ibd','Crohn and ulcerative colitis|Crohn và viêm loét đại tràng','versus','safe',`
A Crohn disease|Bệnh Crohn ;; Ulcerative colitis|Viêm loét đại tràng
- Where|Ở đâu ;; Mouth to anus, often the end of the small intestine|Từ miệng đến hậu môn, hay ở cuối ruột non ;; Large intestine and rectum only|Chỉ ruột già và trực tràng
- Pattern|Kiểu ;; Skips: sick, healthy, sick|Ngắt quãng: bệnh, lành, bệnh ;; One continuous area|Một vùng liên tục
- Depth|Độ sâu ;; Whole wall|Cả thành ruột ;; Inner lining|Lớp trong
- Stool|Phân ;; Loose, usually no blood|Lỏng, thường không máu ;; Bloody, many times a day|Có máu, nhiều lần mỗi ngày
- Trouble|Biến chứng ;; Fistula, narrowing, poor absorption|Lỗ rò, hẹp ruột, kém hấp thu ;; Bleeding, toxic megacolon, colon cancer|Chảy máu, phình đại tràng nhiễm độc, ung thư đại tràng
- Surgery|Phẫu thuật ;; Does not cure|Không chữa khỏi ;; Removing the colon cures the bowel disease|Cắt đại tràng thì hết bệnh ở ruột
> In a flare: weigh, count stools, watch for dehydration and low potassium.|Khi bùng phát: cân, đếm số lần đi tiêu, canh mất nước và kali thấp.
`]];
const pr=s=>{const a=s.split('|').map(x=>x.trim());return[a[0],a[1]??a[0]]};
export const SGROUP={med:['Medicines','Thuốc','#e2406c'],sugar:['Blood sugar','Đường huyết','#d98a1f'],gland:['Hormones','Hormone','#8a4fb0'],heart:['Heart','Tim','#d2523f'],lung:['Lungs','Phổi','#2f8f8a'],fluid:['Fluids and balance','Dịch và cân bằng','#3f7fc4'],brain:['Brain','Não','#5b6fbe'],safe:['Infection and gut','Nhiễm trùng và ruột','#4d8f4a']};
export const LAB={d:['Examples','Ví dụ'],h:['How it works','Cơ chế'],u:['Used for','Dùng cho'],w:['Watch for','Theo dõi'],n:['Nurse does','Y tá làm'],e:['Name clue','Mẹo tên']};
const LABI={d:['Germs','Bệnh'],h:['How it spreads','Lây thế nào'],u:['Wear','Mang'],w:['Careful','Chú ý'],n:['Also','Thêm']};
RAW.splice(RAW.findIndex(r=>r[0]==='pain')+1,0,ORGANS);
export const SHEETS=RAW.map(([id,t,kind,g,raw])=>{const s={id,t:pr(t),kind,g,tips:[],cards:[],rows:[],head:null,lab:id==='isolation'?LABI:LAB};
 for(const ln of raw.trim().split('\n')){const c=ln[0],r=ln.slice(2).trim();if(c==='>')s.tips.push(pr(r));else if(c==='@')s.art=r.split(' ');else if(c==='#')s.cards.push({t:pr(r)});else if(c==='A'||c==='T')s.head=r.split(' ;; ').map(pr);else if(c==='-')s.rows.push(r.split(' ;; ').map(pr));else s.cards.at(-1)[c]=pr(r)}s.cards.forEach((c,i)=>c.x=HARM[id]?.[i]);s.harm=HROW[id];return s});
// Questions are made from the sheet itself, so a sheet and its quiz can never disagree.
const pickN=(a,n)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
const lap=(a,b)=>{a=a.toLowerCase();b=b.toLowerCase();return a.includes(b)||b.includes(a)};
const o=(p,ok)=>({e:p[0],v:p[1],ok:!!ok}),others=(all,me,n=3)=>{const seen=new Set([me[0]]);return pickN(all,99).filter(x=>!seen.has(x[0])&&!lap(x[0],me[0])&&seen.add(x[0])).slice(0,n)};
export function sheetQ(s,n=10){const q=[];const add=(id,e,v,right,wrong,why)=>{if(wrong.length)q.push({key:`sh-${s.id}-${id}`,e,v,opts:[o(right,1),...wrong.map(x=>o(x))],why})};
 if(s.kind==='cards')s.cards.forEach((c,i)=>{const T=s.cards.map(x=>x.t);for(const k of['d','w','u','h','n','e'])if(c[k]&&!(s.id==='cardiac'&&k==='u')&&!s.cards.some(x=>x!==c&&x[k]?.[0]===c[k][0])){const L=s.lab[k];add(i+k,`Which one is it? ${L[0]}: ${c[k][0]}`,`Đây là nhóm nào? ${L[1]}: ${c[k][1]}`,c.t,others(T,c.t),[`${c.t[0]}. ${s.lab.w[0]}: ${c.w[0]}`,`${c.t[1]}. ${s.lab.w[1]}: ${c.w[1]}`])}});
 const NOT=(p,x)=>[`${p[0]}: ${x[1][0]}`,`${p[1]}: ${x[1][1]}`];
 s.cards.forEach((c,i)=>c.x?.forEach((x,j)=>add(i+'x'+j,`Which medicine can harm this: ${x[0][0]}? ${x[1][0]}`,`Thuốc nào có thể gây hại: ${x[0][1]}? ${x[1][1]}`,c.t,s.cards.filter(y=>y!==c&&!y.x?.some(z=>z[0][0]===x[0][0])).sort(()=>Math.random()-.5).slice(0,3).map(y=>y.t),[`First sign: ${x[2][0]}. ${c.t[0]}: ${c.d[0]}.`,`Dấu hiệu đầu tiên: ${x[2][1]}. ${c.t[1]}: ${c.d[1]}.`])));
 (s.harm||[]).forEach((r,i)=>{const w=[...new Map(s.harm.filter(y=>y[0][0]!==r[0][0]&&y[1][0]!==r[1][0]).map(y=>[y[0][0],y[0]])).values()];add('y'+i,`Which one? ${r[2][0]}`,`Là thuốc nào? ${r[2][1]}`,r[0],w.slice(0,3),[`Harms: ${r[1][0]}. First sign: ${r[3][0]}.`,`Gây hại: ${r[1][1]}. Dấu hiệu đầu tiên: ${r[3][1]}.`])});
 if(s.kind==='versus')s.rows.forEach((r,i)=>[1,2].forEach(k=>{if(r[1][0]!==r[2][0])add(i+'v'+k,`${r[0][0]}: ${r[k][0]}. Which one?`,`${r[0][1]}: ${r[k][1]}. Đây là bên nào?`,s.head[k-1],[s.head[2-k]],[`${s.head[k-1][0]}. ${r[0][0]}: ${r[k][0]}`,`${s.head[k-1][1]}. ${r[0][1]}: ${r[k][1]}`]);if(q.length&&r[1][0]!==r[2][0])q.at(-1).opts[1].w=[`${r[0][0]}: ${r[3-k][0]}`,`${r[0][1]}: ${r[3-k][1]}`]}));
 if(s.kind==='table')s.rows.forEach((r,i)=>{for(let k=1;k<r.length;k++){const same=s.rows.filter(x=>x[k][0]===r[k][0]).length>1;const why=[r.map((c,j)=>j?`${s.head[j][0]}: ${c[0]}`:c[0]).join('. '),r.map((c,j)=>j?`${s.head[j][1]}: ${c[1]}`:c[1]).join('. ')];
  if(!same&&s.id!=='antidote')add(i+'t'+k,`${s.head[k][0]}: ${r[k][0]}. Which one is it?`,`${s.head[k][1]}: ${r[k][1]}. Đây là gì?`,r[0],others(s.rows.map(x=>x[0]),r[0]),why);
  else if(!(s.id==='antidote'&&k===2))add(i+'r'+k,`${r[0][0]}: ${s.head[k][0].toLowerCase()}?`,`${r[0][1]}: ${s.head[k][1].toLowerCase()}?`,r[k],others(s.rows.map(x=>x[k]),r[k]),why)}});
 for(const x of q)for(const p of x.opts)if(!p.ok&&!p.w)p.w=say(s,p,x);return n?pickN(q,n):q}
// What a wrong choice really stands for, read from the same sheet.
function say(s,p,q){const c=s.cards.find(c=>c.t[0]===p.e);if(c){const k=(q.key.match(/\d([dwuhne])$/)||[])[1]||'h',L=s.lab[k];return[`${L[0]}: ${(c[k]||c.h)[0]}`,`${L[1]}: ${(c[k]||c.h)[1]}`]}
 const h=(s.harm||[]).find(r=>r[0][0]===p.e);if(h&&/-y\d+$/.test(q.key))return[`Harms: ${h[1][0]}. ${h[2][0]}`,`Gây hại: ${h[1][1]}. ${h[2][1]}`];
 if(s.kind==='table'){const m=q.key.match(/(\d+)([tr])(\d+)$/);if(!m)return;const k=+m[3];if(m[2]==='t'){const r=s.rows.find(r=>r[0][0]===p.e);return r&&[`${s.head[k][0]}: ${r[k][0]}`,`${s.head[k][1]}: ${r[k][1]}`]}const r=s.rows.filter(r=>r[k][0]===p.e).slice(0,2);return r.length?['This belongs to '+r.map(x=>x[0][0]).join(', ')+'.','Cái này thuộc về '+r.map(x=>x[0][1]).join(', ')+'.']:null}}
