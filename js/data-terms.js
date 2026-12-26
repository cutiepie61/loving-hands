// Word parts: part | type (p prefix, r root, s suffix) | EN | VI | example word | word meaning EN | VI | sound
export const PARTS = `
micro-|p|tiny, small|rất nhỏ|microscope|tool to see tiny things|kính hiển vi|MY-kroh
macro-|p|large|to, lớn|macrocyte|large red blood cell|hồng cầu to|MAK-roh
brady-|p|slow|chậm|bradycardia|slow heart rate (<60)|nhịp tim chậm (<60)|BRAD-ee
tachy-|p|fast|nhanh|tachypnea|fast breathing (>20)|thở nhanh (>20)|TAK-ee
hyper-|p|above, too much|trên mức, quá nhiều|hyperglycemia|high blood sugar|đường huyết cao|HY-per
hypo-|p|below, too little|dưới mức, quá ít|hypoglycemia|low blood sugar (<70)|đường huyết thấp (<70)|HY-poh
a-, an-|p|without|không có|apnea|no breathing|ngưng thở|ay / an
dys-|p|painful, difficult|đau, khó|dysphagia|difficulty swallowing|khó nuốt|DIS
eu-|p|normal, good|bình thường, tốt|eupnea|normal breathing|thở bình thường|YOO
poly-|p|many, much|nhiều|polyuria|passing a lot of urine|tiểu nhiều|POL-ee
oligo-|p|few, scanty|ít|oliguria|too little urine|tiểu ít|OL-ih-goh
hemi-|p|half|một nửa|hemiparesis|weakness on one side|yếu nửa người|HEM-ee
semi-|p|half, partly|nửa, một phần|semi-Fowler|half-sitting, 30–45°|nửa nằm nửa ngồi 30–45°|SEM-ee
bi-|p|two|hai|bilateral|on both sides|hai bên|BY
tri-|p|three|ba|triceps|three-headed muscle|cơ ba đầu|TRY
quadri-|p|four|bốn|quadriplegia|paralysis of all four limbs|liệt tứ chi|KWOD-rih
inter-|p|between|giữa các|intercostal|between the ribs|giữa các xương sườn|IN-ter
intra-|p|within|bên trong|intravenous (IV)|within a vein|trong tĩnh mạch|IN-truh
sub-|p|under|dưới|subcutaneous|under the skin|dưới da|SUB
trans-|p|across, through|xuyên qua|transdermal|through the skin (patch)|qua da (miếng dán)|TRANS
peri-|p|around|xung quanh|perioral|around the mouth|quanh miệng|PAIR-ee
epi-|p|upon, above|ở trên|epidermis|top layer of skin|lớp biểu bì|EP-ee
endo-|p|inside|bên trong|endoscope|tube to look inside|ống nội soi|EN-doh
ante-|p|before, in front|trước|antecubital|front of the elbow|trước khuỷu|AN-tee
anti-|p|against|chống|antibiotic|drug against bacteria|kháng sinh|AN-tee
pre-|p|before|trước (thời gian)|preoperative|before surgery|trước mổ|PREE
post-|p|after|sau|postprandial|after a meal|sau ăn|POHST
contra-|p|against, opposite|chống lại, đối bên|contraindication|reason not to use|chống chỉ định|KON-truh
neo-|p|new|mới|neoplasm|new growth (tumour)|khối u mới|NEE-oh
retro-|p|behind, backward|phía sau, ngược|retroperitoneal|behind the peritoneum|sau phúc mạc|RET-roh
cardi/o|r|heart|tim|cardiology|study of the heart|tim mạch học|KAR-dee-oh
angi/o, vas/o|r|vessel|mạch máu|vasodilation|widening of vessels|giãn mạch|AN-jee-oh
arteri/o|r|artery|động mạch|arteriosclerosis|hardening of arteries|xơ cứng động mạch|ar-TEER-ee-oh
phleb/o, ven/o|r|vein|tĩnh mạch|phlebitis|inflamed vein|viêm tĩnh mạch|FLEB-oh
hem/o, hemat/o|r|blood|máu|hematuria|blood in urine|tiểu ra máu|HEE-moh
thromb/o|r|clot|cục máu đông|thrombosis|clot formation|huyết khối|THROM-boh
pneum/o, pulmon/o|r|lung, air|phổi, khí|pneumonia|lung infection|viêm phổi|NOO-moh
bronch/o|r|bronchus|phế quản|bronchitis|inflamed bronchi|viêm phế quản|BRONG-koh
rhin/o, nas/o|r|nose|mũi|rhinorrhea|runny nose|chảy nước mũi|RY-noh
gastr/o|r|stomach|dạ dày|gastritis|inflamed stomach|viêm dạ dày|GAS-troh
enter/o|r|intestine|ruột|gastroenteritis|stomach and bowel inflammation|viêm dạ dày ruột|EN-ter-oh
col/o, colon/o|r|colon|đại tràng|colonoscopy|camera exam of the colon|nội soi đại tràng|KOH-loh
hepat/o|r|liver|gan|hepatitis|inflamed liver|viêm gan|HEP-uh-toh
chol/e|r|bile|mật|cholelithiasis|gallstones|sỏi mật|KOH-lee
or/o, stomat/o|r|mouth|miệng|stomatitis|inflamed mouth|viêm miệng|OR-oh
nephr/o, ren/o|r|kidney|thận|nephropathy|kidney disease|bệnh thận|NEF-roh
cyst/o|r|bladder|bàng quang|cystitis|bladder inflammation|viêm bàng quang|SIS-toh
ur/o|r|urine|nước tiểu|urology|study of the urinary tract|tiết niệu|YOOR-oh
neur/o|r|nerve|thần kinh|neuropathy|nerve damage|bệnh thần kinh|NOOR-oh
encephal/o|r|brain|não|encephalitis|inflamed brain|viêm não|en-SEF-uh-loh
cephal/o|r|head|đầu|cephalgia|headache|đau đầu|SEF-uh-loh
crani/o|r|skull|hộp sọ|craniotomy|cutting into the skull|mở hộp sọ|KRAY-nee-oh
oste/o|r|bone|xương|osteoporosis|porous, weak bone|loãng xương|OS-tee-oh
arthr/o|r|joint|khớp|arthritis|inflamed joint|viêm khớp|AR-throh
my/o|r|muscle|cơ|myalgia|muscle pain|đau cơ|MY-oh
chondr/o|r|cartilage|sụn|chondritis|inflamed cartilage|viêm sụn|KON-droh
cost/o|r|rib|xương sườn|costochondritis|inflamed rib cartilage|viêm sụn sườn|KOS-toh
derm/o, cutane/o|r|skin|da|dermatitis|inflamed skin|viêm da|DUR-moh
cyan/o|r|blue|xanh tím|cyanosis|bluish skin, low oxygen|tím tái, thiếu oxy|SY-uh-noh
erythr/o|r|red|đỏ|erythrocyte|red blood cell|hồng cầu|eh-RITH-roh
leuk/o|r|white|trắng|leukocytosis|high white cell count|tăng bạch cầu|LOO-koh
melan/o|r|black|đen|melena|black tarry stool|phân đen như hắc ín|MEL-uh-noh
glyc/o, gluc/o|r|sugar|đường|glycosuria|sugar in urine|đường trong nước tiểu|GLY-koh
lip/o|r|fat|mỡ|lipoma|benign fat tumour|u mỡ|LIP-oh
hydr/o|r|water|nước|dehydration|lack of water|mất nước|HY-droh
py/o|r|pus|mủ|pyuria|pus in urine|tiểu ra mủ|PY-oh
ophthalm/o, ocul/o|r|eye|mắt|ophthalmic|for the eye|thuộc mắt|of-THAL-moh
ot/o|r|ear|tai|otitis|inflamed ear|viêm tai|OH-toh
gloss/o, lingu/o|r|tongue|lưỡi|sublingual|under the tongue|dưới lưỡi|GLOS-oh
hyster/o|r|uterus|tử cung|hysterectomy|removal of the uterus|cắt tử cung|HIS-ter-oh
psych/o|r|mind|tâm trí|psychosis|loss of contact with reality|loạn thần|SY-koh
onc/o, carcin/o|r|tumour, cancer|khối u, ung thư|oncology|study of cancer|ung bướu|ON-koh
necr/o|r|death|chết, hoại tử|necrosis|tissue death|hoại tử|NEK-roh
-itis|s|inflammation|viêm|appendicitis|inflamed appendix|viêm ruột thừa|EYE-tis
-ectomy|s|surgical removal|cắt bỏ|appendectomy|removal of the appendix|cắt ruột thừa|EK-tuh-mee
-otomy|s|cutting into|rạch, mở vào|tracheotomy|cutting into the trachea|rạch khí quản|OT-uh-mee
-ostomy|s|new opening|mở lỗ thông|colostomy|colon opening on the belly|hậu môn nhân tạo|OS-tuh-mee
-plasty|s|surgical repair|tạo hình, sửa|arthroplasty|joint repair or replacement|thay, tạo hình khớp|PLAS-tee
-scopy|s|looking with a scope|soi|bronchoscopy|camera exam of bronchi|nội soi phế quản|SKUH-pee
-algia, -dynia|s|pain|đau|neuralgia|nerve pain|đau thần kinh|AL-jee-uh
-emia|s|blood condition|tình trạng máu|anemia|low red cells or hemoglobin|thiếu máu|EE-mee-uh
-uria|s|urine condition|tình trạng nước tiểu|dysuria|painful urination|tiểu buốt|YOOR-ee-uh
-pnea|s|breathing|thở|dyspnea|difficult breathing|khó thở|NEE-uh
-phagia|s|swallowing, eating|nuốt, ăn|polyphagia|eating too much|ăn nhiều|FAY-jee-uh
-phasia|s|speech|lời nói|aphasia|loss of speech or understanding|mất ngôn ngữ|FAY-zhuh
-plegia|s|paralysis|liệt|hemiplegia|paralysis of one side|liệt nửa người|PLEE-jee-uh
-paresis|s|weakness|yếu, liệt nhẹ|paraparesis|weak legs|yếu hai chân|puh-REE-sis
-osis|s|abnormal condition|tình trạng bất thường|cirrhosis|scarred liver|xơ gan|OH-sis
-pathy|s|disease|bệnh|cardiomyopathy|heart muscle disease|bệnh cơ tim|puh-thee
-megaly|s|enlargement|to ra|hepatomegaly|enlarged liver|gan to|MEG-uh-lee
-penia|s|deficiency, too few|giảm, thiếu|thrombocytopenia|low platelets, bleeding risk|giảm tiểu cầu, dễ chảy máu|PEE-nee-uh
-cyte|s|cell|tế bào|leukocyte|white blood cell|bạch cầu|SYT
-oma|s|tumour, mass|khối u|hematoma|collection of blood|khối máu tụ|OH-muh
-rrhea|s|flow, discharge|chảy|diarrhea|loose, frequent stool|tiêu chảy|REE-uh
-rrhage|s|bursting flow (blood)|chảy máu ồ ạt|hemorrhage|heavy bleeding|xuất huyết|RIJ
-lysis|s|breakdown|phân hủy|hemolysis|red cells bursting|tan máu|LY-sis
-stasis|s|staying still, stopping|đứng yên, cầm lại|homeostasis|steady internal balance|cân bằng nội môi|STAY-sis
-sclerosis|s|hardening|xơ cứng|atherosclerosis|fatty hard arteries|xơ vữa động mạch|skleh-ROH-sis
-gram|s|record, picture|bản ghi|electrocardiogram|ECG tracing|điện tâm đồ|GRAM
-graphy|s|process of recording|quá trình ghi|mammography|breast X-ray|chụp nhũ ảnh|GRUH-fee
-logy|s|study of|ngành học|dermatology|study of skin|da liễu|LUH-jee
-therapy|s|treatment|điều trị|chemotherapy|drug treatment for cancer|hóa trị|THAIR-uh-pee
-ptosis|s|drooping|sa xuống|nephroptosis|dropped kidney|sa thận|TOH-sis
-emesis|s|vomiting|nôn|hematemesis|vomiting blood|nôn ra máu|EM-uh-sis
`.trim().split('\n').map(l=>{const[p,t,en,vi,ex,exE,exV,say]=l.split('|');return{id:'t_'+p,p,t,en,vi,ex,exE,exV,say}});

// Buildable words for the Term Lab game: word | parts joined by + | EN | VI
export const BUILD = `
tachycardia|tachy|cardia|fast heart rate|nhịp tim nhanh
bradypnea|brady|pnea|slow breathing|thở chậm
hyperglycemia|hyper|glyc|emia|high blood sugar|đường huyết cao
hypoglycemia|hypo|glyc|emia|low blood sugar|đường huyết thấp
gastroenteritis|gastr/o|enter|itis|inflammation of stomach and intestine|viêm dạ dày ruột
hepatomegaly|hepat/o|megaly|enlarged liver|gan to
nephritis|nephr|itis|inflammation of the kidney|viêm thận
arthroplasty|arthr/o|plasty|surgical repair of a joint|tạo hình khớp
hematuria|hemat|uria|blood in the urine|tiểu ra máu
dysphagia|dys|phagia|difficulty swallowing|khó nuốt
aphasia|a|phasia|loss of speech|mất ngôn ngữ
hemiplegia|hemi|plegia|paralysis of half the body|liệt nửa người
thrombocytopenia|thromb/o|cyt/o|penia|too few platelets|giảm tiểu cầu
bronchoscopy|bronch/o|scopy|looking into the bronchi|nội soi phế quản
appendectomy|append|ectomy|removal of the appendix|cắt ruột thừa
colostomy|col|ostomy|opening of the colon on the belly|hậu môn nhân tạo
osteoarthritis|oste/o|arthr|itis|inflammation of bone and joint|viêm xương khớp
cholecystectomy|chol/e|cyst|ectomy|removal of the gallbladder|cắt túi mật
pericarditis|peri|card|itis|inflammation around the heart|viêm màng ngoài tim
oliguria|olig|uria|too little urine|tiểu ít
subcutaneous|sub|cutaneous|under the skin|dưới da
intravenous|intra|venous|within a vein|trong tĩnh mạch
leukocytosis|leuk/o|cyt|osis|too many white cells|tăng bạch cầu
myalgia|my|algia|muscle pain|đau cơ
neuropathy|neur/o|pathy|disease of the nerves|bệnh thần kinh
polyuria|poly|uria|a lot of urine|tiểu nhiều
`.trim().split('\n').map(l=>{const a=l.split('|');return{w:a[0],parts:a.slice(1,-2),en:a.at(-2),vi:a.at(-1)}});

// Chart abbreviations: abbr | EN | VI | group
export const ABBR = `
BP|blood pressure|huyết áp|vitals
HR|heart rate|nhịp tim|vitals
RR|respiratory rate|nhịp thở|vitals
SpO2|oxygen saturation|độ bão hòa oxy|vitals
T|temperature|thân nhiệt|vitals
BG|blood glucose|đường huyết|vitals
I&O|intake and output|lượng nước vào và ra|vitals
PO|by mouth|uống|route
NPO|nothing by mouth|không ăn uống|route
IM|intramuscular|tiêm bắp|route
IV|intravenous|tiêm tĩnh mạch|route
SL|sublingual, under the tongue|dưới lưỡi|route
PR|per rectum|đặt trực tràng|route
subcut|subcutaneous|dưới da|route
BID|twice a day|2 lần mỗi ngày|time
TID|three times a day|3 lần mỗi ngày|time
QID|four times a day|4 lần mỗi ngày|time
q4h|every 4 hours|mỗi 4 giờ|time
PRN|as needed|khi cần|time
ac|before meals|trước bữa ăn|time
pc|after meals|sau bữa ăn|time
STAT|immediately|ngay lập tức|time
Hx|history|tiền sử|chart
Dx|diagnosis|chẩn đoán|chart
Tx|treatment|điều trị|chart
Rx|prescription|đơn thuốc|chart
Sx|symptoms|triệu chứng|chart
c/o|complains of|than phiền về|chart
SOB|shortness of breath|khó thở|chart
N/V|nausea and vomiting|buồn nôn và nôn|chart
A&O x4|alert and oriented to person, place, time, event|tỉnh, định hướng đủ 4: người, nơi, thời gian, sự việc|chart
ADLs|activities of daily living|sinh hoạt hằng ngày|chart
ROM|range of motion|tầm vận động|chart
WBAT|weight bearing as tolerated|chịu lực theo khả năng|chart
HOB|head of bed|đầu giường|chart
NKDA|no known drug allergies|không dị ứng thuốc đã biết|chart
DNR|do not resuscitate|không hồi sức tim phổi|chart
POLST|portable medical orders for life-sustaining treatment|chỉ định mang theo về điều trị duy trì sự sống|chart
HTN|hypertension|tăng huyết áp|disease
HF|heart failure|suy tim|disease
AFib|atrial fibrillation|rung nhĩ|disease
CAD|coronary artery disease|bệnh mạch vành|disease
MI|myocardial infarction, heart attack|nhồi máu cơ tim|disease
CVA|cerebrovascular accident, stroke|đột quỵ|disease
TIA|transient ischemic attack|cơn thiếu máu não thoáng qua|disease
DM2|type 2 diabetes mellitus|đái tháo đường típ 2|disease
COPD|chronic obstructive pulmonary disease|bệnh phổi tắc nghẽn mạn tính|disease
CKD|chronic kidney disease|bệnh thận mạn|disease
UTI|urinary tract infection|nhiễm trùng đường tiểu|disease
DVT|deep vein thrombosis|huyết khối tĩnh mạch sâu|disease
PE|pulmonary embolism|thuyên tắc phổi|disease
BPH|benign prostatic hyperplasia|phì đại tuyến tiền liệt lành tính|disease
GERD|gastroesophageal reflux disease|trào ngược dạ dày thực quản|disease
CBC|complete blood count|công thức máu|test
BMP|basic metabolic panel|xét nghiệm chuyển hóa cơ bản|test
UA|urinalysis|xét nghiệm nước tiểu|test
CXR|chest X-ray|X-quang ngực|test
`.trim().split('\n').map(l=>{const[a,en,vi,g]=l.split('|');return{id:'a_'+a,a,en,vi,g}});

// Labs: name | low | high | unit | low meaning EN | VI | high meaning EN | VI | body link   (typical adult ranges; each lab prints its own)
export const LABS = `
Sodium (Na)|135|145|mEq/L|confusion, seizures|lú lẫn, co giật|thirst, dry mouth, dehydration|khát, khô miệng, mất nước|medulla
Potassium (K)|3.5|5.0|mEq/L|weak muscles, irregular heartbeat; digoxin more toxic|yếu cơ, loạn nhịp; digoxin dễ độc hơn|dangerous heart rhythm, peaked T waves|loạn nhịp nguy hiểm, sóng T nhọn|kidney
Calcium (Ca)|8.5|10.5|mg/dL|tingling, spasms, Chvostek and Trousseau signs|tê, co rút cơ, dấu Chvostek và Trousseau|weakness, constipation, kidney stones|yếu, táo bón, sỏi thận|parathyroid
Magnesium (Mg)|1.5|2.5|mEq/L|tremor, irregular heartbeat|run, loạn nhịp|low reflexes, slow breathing|giảm phản xạ, thở chậm|kidney
Glucose, fasting|70|99|mg/dL|shaky, sweaty, confused: treat now|run, vã mồ hôi, lú lẫn: xử trí ngay|thirst, frequent urine|khát, tiểu nhiều|pancreas
BUN|7|20|mg/dL|liver disease, poor protein intake|bệnh gan, ăn thiếu đạm|dehydration, kidney problem|mất nước, vấn đề thận|kidney
Creatinine|0.6|1.2|mg/dL|low muscle mass|ít khối cơ|kidneys not filtering well|thận lọc kém|kidney
WBC|4500|11000|/mm³|infection risk|dễ nhiễm trùng|infection or inflammation|nhiễm trùng hoặc viêm|spleen
Hemoglobin (female)|12|16|g/dL|anemia: tired, pale|thiếu máu: mệt, xanh xao|dehydration, high red cells|mất nước, tăng hồng cầu|spleen
Platelets|150000|400000|/mm³|bleeding risk|dễ chảy máu|clot risk|dễ đông máu|spleen
INR (not on warfarin)|0.8|1.1||clots more easily|dễ đông máu|bleeds more easily. Goal on warfarin is usually 2–3|dễ chảy máu. Mục tiêu khi dùng warfarin thường là 2–3|liver
Albumin|3.5|5.0|g/dL|poor nutrition, edema, slow healing|thiếu dinh dưỡng, phù, lâu lành|dehydration|mất nước|liver
BNP|0|100|pg/mL|normal is low|thấp là bình thường|heart failure likely|gợi ý suy tim|ventricles
HbA1c (no diabetes)|4|5.6|%|rare; frequent low sugar|hiếm; hay hạ đường|diabetes from 6.5%|đái tháo đường từ 6,5%|pancreas
`.trim().split('\n').map(l=>{const[n,lo,hi,u,le,lv,he,hv,b]=l.split('|');return{id:'l_'+n,n,lo:+lo,hi:+hi,u,low:[le,lv],high:[he,hv],b}});

// Drug name stems: stem | class EN | VI | watch EN | VI | example
export const STEMS = `
-pril|ACE inhibitor|thuốc ức chế men chuyển|dry cough, high potassium, swelling of lips or tongue; check BP|ho khan, tăng kali, phù môi lưỡi; kiểm tra huyết áp|lisinopril
-sartan|ARB (blood pressure)|chẹn thụ thể angiotensin (huyết áp)|BP, potassium, kidney function|huyết áp, kali, chức năng thận|losartan
-olol|beta blocker|chẹn beta|check HR and BP; can hide signs of low sugar|kiểm tra nhịp tim và huyết áp; có thể che dấu hiệu hạ đường|metoprolol
-dipine|calcium channel blocker|chẹn kênh canxi|BP, ankle swelling|huyết áp, phù cổ chân|amlodipine
-statin|cholesterol lowering|hạ cholesterol|muscle pain, dark urine|đau cơ, nước tiểu sẫm|atorvastatin
-semide|loop diuretic|lợi tiểu quai|potassium, BP, weight, dehydration|kali, huyết áp, cân nặng, mất nước|furosemide
-parin|anticoagulant injection|chống đông dạng tiêm|bleeding, platelets|chảy máu, tiểu cầu|enoxaparin
-xaban|oral anticoagulant|chống đông uống|bleeding, falls|chảy máu, té ngã|apixaban
-prazole|proton pump inhibitor|ức chế bơm proton|give before a meal|uống trước bữa ăn|omeprazole
-gliptin|DPP-4 inhibitor (diabetes)|ức chế DPP-4 (tiểu đường)|glucose, abdominal pain|đường huyết, đau bụng|linagliptin
-cillin|penicillin antibiotic|kháng sinh penicillin|ask about allergy first|hỏi dị ứng trước|amoxicillin
-mycin|antibiotic (several classes)|kháng sinh (nhiều nhóm)|look up the class: some affect hearing and kidneys|tra nhóm: một số hại tai và thận|gentamicin is spelled -micin
-terol|bronchodilator|giãn phế quản|fast heartbeat, shakiness|tim nhanh, run tay|albuterol
-sone, -solone|corticosteroid|corticoid|raises sugar, infection risk; never stop suddenly|tăng đường, dễ nhiễm trùng; không ngưng đột ngột|prednisone
-pam, -lam|benzodiazepine|an thần benzodiazepine|falls, sedation, slow breathing|té ngã, buồn ngủ, thở chậm|lorazepam
-codone, -morphone|opioid|giảm đau opioid|count RR first, constipation|đếm nhịp thở trước, táo bón|oxycodone
`.trim().split('\n').map(l=>{const[s,en,vi,we,wv,ex]=l.split('|');return{id:'d_'+s,s,en,vi,w:[we,wv],ex}});

// Joint Commission "Do Not Use" list
export const DNU = [['U, u','unit','Mistaken for 0, 4 or cc','Nhầm thành 0, 4 hoặc cc'],['IU','international unit','Mistaken for IV or 10','Nhầm thành IV hoặc 10'],['Q.D., QD','daily','Mistaken for QOD','Nhầm với QOD (cách ngày)'],['Q.O.D., QOD','every other day','Mistaken for QD','Nhầm với QD (mỗi ngày)'],['1.0 mg','1 mg','Trailing zero: read as 10 mg','Số 0 thừa phía sau: đọc nhầm 10 mg'],['.5 mg','0.5 mg','No leading zero: read as 5 mg','Thiếu số 0 phía trước: đọc nhầm 5 mg'],['MS, MSO4, MgSO4','morphine sulfate / magnesium sulfate','The two are confused with each other','Hai thuốc này bị nhầm lẫn với nhau']];
