// Harm of each medicine: what it hurts ;; why ;; the first sign to look for. "@sheet n" is card n of that sheet (cards) or a free row (tables).
const pr=s=>{const a=s.split('|').map(x=>x.trim());return[a[0],a[1]??a[0]]};
const RAW=`
@abx1 0
Whole body: allergy|Toàn thân: dị ứng ;; The immune system takes the drug for an enemy and releases histamine. Vessels open wide and the airway swells.|Hệ miễn dịch tưởng thuốc là kẻ thù nên thả histamine. Mạch giãn rộng và đường thở phù nề. ;; Hives, itching, tight throat|Mề đay, ngứa, nghẹn cổ
Gut|Ruột ;; Good bacteria die too. C. diff then has room to grow and its toxin burns the colon.|Vi khuẩn có lợi cũng chết. C. diff có chỗ mọc lên và độc tố của nó làm hỏng đại tràng. ;; Watery stool 3 or more times a day|Tiêu lỏng từ 3 lần mỗi ngày
@abx1 1
Whole body: allergy|Toàn thân: dị ứng ;; Its shape is close to penicillin, so a few people allergic to penicillin react to it as well.|Hình dạng gần giống penicillin nên một số ít người dị ứng penicillin cũng phản ứng. ;; Rash, swelling, wheeze|Phát ban, sưng, khò khè
Lungs and kidneys of newborns (ceftriaxone)|Phổi và thận trẻ sơ sinh (ceftriaxone) ;; It joins with calcium and forms crystals that block small vessels.|Thuốc kết với canxi thành tinh thể làm tắc mạch nhỏ. ;; Cloudy line, breathing trouble|Dây truyền bị đục, khó thở
@abx1 2
Heart rhythm|Nhịp tim ;; It blocks potassium from leaving heart cells, so the recharge takes longer (long QT) and a dangerous rhythm can start.|Thuốc chặn kali ra khỏi tế bào tim nên thời gian nạp lại kéo dài (QT dài), dễ khởi phát loạn nhịp nguy hiểm. ;; Fluttering, fainting|Hồi hộp, ngất
Stomach|Dạ dày ;; Erythromycin acts like motilin, the hormone that makes the gut squeeze.|Erythromycin giống motilin, hormone làm ruột co bóp. ;; Cramps, nausea|Đau quặn, buồn nôn
@abx1 3
Teeth and bones of children|Răng và xương trẻ em ;; The drug binds calcium, so it is built into growing teeth and bones for life.|Thuốc gắn với canxi nên bị xây luôn vào răng và xương đang lớn. ;; Yellow or gray teeth|Răng vàng hoặc xám
Esophagus|Thực quản ;; The capsule is acid. If it sticks, it burns a hole in the lining.|Viên thuốc có tính axit. Nếu mắc lại sẽ đốt lớp lót. ;; Pain on swallowing|Đau khi nuốt
Skin|Da ;; Drug in the skin absorbs sunlight and passes the energy to the cells.|Thuốc trong da hấp thu nắng rồi truyền năng lượng cho tế bào. ;; Fast, strong sunburn|Cháy nắng nhanh và nặng
@abx1 4
Kidneys|Thận ;; Tubule cells swallow the drug and cannot clear it, so it builds up and kills them.|Tế bào ống thận hút thuốc vào mà không thải ra được nên thuốc tích lại và giết chúng. ;; Less urine, creatinine rising|Ít nước tiểu, creatinine tăng
Ears|Tai ;; It destroys hair cells in the inner ear. They never grow back.|Thuốc phá tế bào lông ở tai trong. Chúng không mọc lại. ;; Ringing, dizziness|Ù tai, chóng mặt
@abx1 5
Tendons, mostly Achilles|Gân, hay nhất là gân gót ;; It weakens collagen, the rope inside a tendon. Risk is higher over 60 and with steroids.|Thuốc làm yếu collagen, sợi dây trong gân. Nguy cơ cao hơn khi trên 60 tuổi và dùng steroid. ;; Heel pain, a pop|Đau gót, nghe tiếng "bựt"
Nerves and brain|Thần kinh và não ;; It blocks GABA, the calming signal.|Thuốc chặn GABA, tín hiệu làm dịu. ;; Tingling, confusion|Tê rần, lú lẫn
Aorta|Động mạch chủ ;; Its wall also needs collagen.|Thành động mạch cũng cần collagen. ;; Sudden tearing chest or back pain|Đau ngực hoặc lưng như xé, đột ngột
@abx2 0
Kidneys|Thận ;; High levels stress the tubule cells, more so together with aminoglycosides or piperacillin-tazobactam.|Nồng độ cao làm tổn thương tế bào ống thận, nặng hơn khi dùng chung aminoglycoside hoặc piperacillin-tazobactam. ;; Creatinine rising|Creatinine tăng
Skin and pressure|Da và huyết áp ;; When it runs too fast, it makes mast cells spill histamine. This is not a true allergy.|Truyền quá nhanh làm dưỡng bào thả histamine. Đây không phải dị ứng thật. ;; Red face and neck, itching|Đỏ mặt cổ, ngứa
@abx2 1
Skin (Stevens-Johnson)|Da (Stevens-Johnson) ;; Killer T cells attack the person's own skin, and the top layer comes off.|Tế bào T diệt tấn công chính da của người bệnh, lớp trên bong ra. ;; Fever, then painful rash and mouth sores|Sốt rồi phát ban đau, loét miệng
Heart, by potassium|Tim, do kali ;; Trimethoprim makes the kidney keep potassium.|Trimethoprim làm thận giữ kali lại. ;; Weakness, slow uneven pulse|Yếu cơ, mạch chậm không đều
Kidneys|Thận ;; Sulfa can form crystals when urine is too little.|Sulfa có thể kết tinh khi ít nước tiểu. ;; Side pain, blood in urine|Đau hông lưng, tiểu ra máu
@abx2 2
Nerves|Dây thần kinh ;; Weeks of use harm the longest nerve fibers first.|Dùng nhiều tuần làm hại các sợi thần kinh dài nhất trước. ;; Numb feet, then hands|Tê bàn chân, rồi bàn tay
With alcohol|Khi uống rượu ;; Labels warn that alcohol can cause a strong reaction, so it is avoided until 3 days after the last dose.|Nhãn thuốc cảnh báo rượu có thể gây phản ứng mạnh nên tránh tới 3 ngày sau liều cuối. ;; Flushing, vomiting, fast heart|Đỏ mặt, nôn, tim nhanh
@abx2 3
Colon|Đại tràng ;; It kills the oxygen-hating good bacteria that normally hold C. diff down.|Thuốc giết vi khuẩn kỵ khí có lợi vốn kìm C. diff. ;; Watery, bad-smelling stool, belly cramps|Phân lỏng, mùi nặng, đau quặn bụng
@abx2 4
Brain|Não ;; It blocks GABA, the brake of the brain. Risk is higher when weak kidneys let it build up.|Thuốc chặn GABA, cái phanh của não. Nguy cơ cao hơn khi thận yếu làm thuốc tích lại. ;; Twitching, then seizure|Giật cơ, rồi co giật
@abx2 5
Lungs|Phổi ;; The drug and an immune reaction inflame the walls of the air sacs. Long use can scar them.|Thuốc và phản ứng miễn dịch làm viêm thành phế nang. Dùng lâu có thể để lại sẹo. ;; New dry cough, short of breath|Ho khan mới, hụt hơi
Nerves|Dây thần kinh ;; Weak kidneys cannot send it into the urine, so it stays in the blood.|Thận yếu không đưa thuốc ra nước tiểu được nên thuốc ở lại trong máu. ;; Numb feet|Tê bàn chân
@cardiac 0
Airway|Đường thở ;; The same enzyme clears bradykinin. When blocked, bradykinin builds up: dry cough, and in a few people dangerous swelling.|Enzyme này cũng dọn bradykinin. Khi bị chặn, bradykinin tích lại: ho khan, và ở một số ít người phù nguy hiểm. ;; Swollen lips or tongue: emergency|Sưng môi hoặc lưỡi: cấp cứu
Heart, by potassium|Tim, do kali ;; Less aldosterone means the kidney keeps potassium.|Ít aldosterone thì thận giữ kali. ;; Weakness, slow pulse|Yếu cơ, mạch chậm
Kidneys|Thận ;; The drug opens the vessel that leaves the filter, so filter pressure falls. Danger is highest with an NSAID and a diuretic.|Thuốc làm giãn mạch đi ra của cầu thận nên áp lực lọc giảm. Nguy hiểm nhất khi dùng cùng NSAID và lợi tiểu. ;; Creatinine rising|Creatinine tăng
Unborn baby|Thai nhi ;; The baby's kidneys need angiotensin II to grow.|Thận thai nhi cần angiotensin II để phát triển. ;; Tell the provider at once if pregnant|Có thai thì báo bác sĩ ngay
@cardiac 1
Heart, by potassium|Tim, do kali ;; Less aldosterone means the kidney keeps potassium.|Ít aldosterone thì thận giữ kali. ;; Weakness, slow pulse|Yếu cơ, mạch chậm
Kidneys and unborn baby|Thận và thai nhi ;; It lowers filter pressure as ACE inhibitors do. Cough is rare because bradykinin is still cleared.|Thuốc hạ áp lực lọc giống nhóm ACE. Hiếm ho vì bradykinin vẫn được dọn. ;; Creatinine rising|Creatinine tăng
@cardiac 2
Lungs|Phổi ;; Airway muscle needs adrenaline to stay open. Propranolol blocks it there too.|Cơ đường thở cần adrenaline để mở. Propranolol chặn luôn ở đó. ;; Wheeze|Khò khè
Heart|Tim ;; Stopping suddenly leaves many open receptors, and adrenaline hits all of them: chest pain or heart attack.|Ngừng đột ngột để lại nhiều thụ thể trống, adrenaline đánh vào tất cả: đau ngực hoặc nhồi máu. ;; Never stop at once|Không tự ngừng đột ngột
Hidden low sugar|Che dấu hạ đường ;; It blocks the fast heart that warns of a low. Sweating still shows.|Thuốc chặn tim nhanh, vốn là dấu báo hạ đường. Mồ hôi thì vẫn còn. ;; Sweating without a fast pulse|Đổ mồ hôi mà mạch không nhanh
@cardiac 3
Legs|Chân ;; Small arteries open but veins do not, so fluid is pushed out into the ankles.|Động mạch nhỏ giãn mà tĩnh mạch không giãn nên dịch bị đẩy ra mắt cá. ;; Swollen ankles|Phù mắt cá
Heart (diltiazem, verapamil)|Tim (diltiazem, verapamil) ;; Calcium also starts the heartbeat. Blocking it slows the signal and weakens the squeeze.|Canxi cũng khởi động nhịp tim. Chặn nó làm chậm tín hiệu và bóp yếu đi. ;; Pulse under 60, dizziness|Mạch dưới 60, chóng mặt
Gut (verapamil)|Ruột (verapamil) ;; Gut muscle also needs calcium to squeeze.|Cơ ruột cũng cần canxi để co bóp. ;; Constipation|Táo bón
@cardiac 4
Heart, by potassium|Tim, do kali ;; Salt is pushed down the tubule and is traded for potassium, which leaves in the urine.|Muối bị đẩy xuống ống thận và đổi lấy kali, kali theo nước tiểu ra ngoài. ;; Leg cramps, weak, uneven pulse|Chuột rút, yếu, mạch không đều
Ears|Tai ;; The inner ear uses the same salt pump. A fast IV push shuts it off.|Tai trong dùng cùng loại bơm muối. Tiêm tĩnh mạch nhanh làm bơm ngừng. ;; Ringing, hearing loss|Ù tai, nghe kém
Kidneys|Thận ;; Too much water lost means less blood for the kidney.|Mất quá nhiều nước thì máu tới thận ít đi. ;; Dizzy on standing, little urine|Chóng mặt khi đứng, ít nước tiểu
@cardiac 5
Brain and heart, by low pressure|Não và tim, do tụt áp ;; Veins open and hold the blood, so less returns to the heart. Sildenafil does the same, and together the pressure crashes.|Tĩnh mạch giãn giữ máu lại nên ít máu về tim. Sildenafil cũng vậy, dùng chung thì huyết áp tụt mạnh. ;; Dizzy, faint, throbbing headache|Choáng, ngất, đau đầu theo nhịp mạch
@cardiac 6
Heart rhythm|Nhịp tim ;; It slows the signal through the AV node and loads the cells with calcium, so extra beats start. Low potassium lets more drug stick.|Thuốc làm chậm tín hiệu qua nút nhĩ thất và làm tế bào dư canxi nên sinh nhịp lạ. Kali thấp làm thuốc bám nhiều hơn. ;; Pulse under 60|Mạch dưới 60
Eyes and stomach|Mắt và dạ dày ;; It blocks the same pump in the retina and wakes the vomiting center.|Thuốc chặn cùng loại bơm ở võng mạc và kích thích trung tâm nôn. ;; Nausea, yellow halos|Buồn nôn, quầng vàng
@cardiac 7
Muscle, then kidneys|Cơ, rồi tới thận ;; Damaged muscle leaks myoglobin, and myoglobin blocks the kidney tubules (rhabdomyolysis). Rare but serious.|Cơ hỏng làm rò myoglobin, chất này làm tắc ống thận (tiêu cơ vân). Hiếm nhưng nặng. ;; Muscle pain with cola-colored urine|Đau cơ kèm nước tiểu màu cola
Liver|Gan ;; The drug works inside liver cells and can irritate them.|Thuốc làm việc ngay trong tế bào gan nên có thể kích thích gan. ;; Tired, yellow eyes, dark urine|Mệt, vàng mắt, nước tiểu sẫm
@pain 0
Liver|Gan ;; The liver turns part of it into NAPQI, a poison. Glutathione cleans it up. With too much drug the glutathione runs out and liver cells die. Limit: 4 g a day, often 3 g or less for older adults and drinkers.|Gan biến một phần thuốc thành chất độc NAPQI. Glutathione dọn chất này. Quá liều thì glutathione hết và tế bào gan chết. Giới hạn 4 g mỗi ngày, thường 3 g hoặc ít hơn với người già và người uống rượu. ;; Nausea first, yellow eyes 2 to 3 days later|Đầu tiên buồn nôn, 2 đến 3 ngày sau vàng mắt
@pain 1
Kidneys|Thận ;; Prostaglandins keep the kidney's entry vessel open. Ibuprofen removes them, the vessel narrows, and the filter gets less blood. Worst with dehydration, heart failure, ACE inhibitors or diuretics.|Prostaglandin giữ mạch vào thận luôn mở. Ibuprofen làm mất prostaglandin nên mạch hẹp lại, máu tới bộ lọc ít đi. Nặng nhất khi mất nước, suy tim, dùng thuốc ACE hoặc lợi tiểu. ;; Less urine, swelling, creatinine rising|Ít nước tiểu, phù, creatinine tăng
Stomach|Dạ dày ;; Prostaglandins also build the mucus coat. Without it, acid burns the wall.|Prostaglandin cũng tạo lớp nhầy bảo vệ. Thiếu nó, axit đốt thành dạ dày. ;; Stomach pain, black stool|Đau dạ dày, phân đen
Heart and pressure|Tim và huyết áp ;; The kidney holds salt and water, and clots form more easily.|Thận giữ muối nước, và máu dễ đông hơn. ;; Weight gain, higher pressure|Tăng cân, huyết áp tăng
@pain 2
Breathing|Hô hấp ;; It makes the brainstem deaf to CO2, so the wish to breathe fades. Benzodiazepines or alcohol add to it.|Thuốc làm thân não không nhận ra CO2 nên mất thôi thúc thở. Thuốc benzodiazepine hoặc rượu làm nặng thêm. ;; Hard to wake, under 12 breaths a minute|Khó gọi dậy, thở dưới 12 lần một phút
Gut|Ruột ;; The gut has opioid receptors too. They stop the waves, and water is taken out of the stool. The body does not get used to this one.|Ruột cũng có thụ thể opioid. Chúng làm ngừng nhu động, nước bị rút khỏi phân. Cơ thể không quen được với tác dụng này. ;; No stool for 2 to 3 days|2 đến 3 ngày không đi tiêu
@resp 0
Heart|Tim ;; Part of the drug reaches the heart and acts like adrenaline.|Một phần thuốc tới tim và tác dụng như adrenaline. ;; Fast pulse, shaking hands|Mạch nhanh, run tay
Potassium|Kali ;; Many doses push potassium into the cells.|Dùng nhiều liều đẩy kali vào tế bào. ;; Cramps, uneven pulse|Chuột rút, mạch không đều
@resp 1
Lungs in asthma|Phổi ở người hen ;; It opens the airway but does not treat the swelling. The person feels fine while the inflammation gets worse.|Thuốc mở đường thở nhưng không chữa viêm. Người bệnh thấy ổn trong khi viêm nặng dần. ;; Needing the rescue inhaler more often|Phải dùng ống hít cắt cơn nhiều hơn
@resp 2
Mouth|Miệng ;; Steroid left on the tongue lowers local defense, and yeast grows. Rinse and spit.|Steroid dính trên lưỡi làm giảm bảo vệ tại chỗ nên nấm mọc. Súc miệng rồi nhổ. ;; White patches, hoarse voice|Mảng trắng, khàn tiếng
@resp 3
Bladder and eyes|Bàng quang và mắt ;; It blocks acetylcholine, which squeezes the bladder and keeps eye fluid draining.|Thuốc chặn acetylcholine, chất giúp bàng quang co và dịch mắt thoát ra. ;; Cannot pass urine, painful red eye|Bí tiểu, mắt đỏ đau
`;
// Tables and comparisons: [medicine, organ, why, first sign]
const ROWS=`
@tb
Isoniazid ;; Nerves|Dây thần kinh ;; It uses up vitamin B6, which nerves need.|Thuốc làm cạn vitamin B6 mà thần kinh cần. ;; Tingling in hands and feet|Tê rần tay chân
Isoniazid ;; Liver|Gan ;; The liver breaks it into products that poison its own cells. Alcohol adds to it.|Gan phân giải thuốc thành chất độc cho chính tế bào gan. Rượu làm nặng thêm. ;; Tired, no appetite, dark urine|Mệt, chán ăn, nước tiểu sẫm
Rifampin ;; Liver|Gan ;; It pushes liver enzymes to work faster, so warfarin, birth control and HIV medicines leave the body too soon.|Thuốc bắt men gan chạy nhanh nên warfarin, thuốc tránh thai, thuốc HIV bị thải quá sớm. ;; Yellow eyes. Orange color alone is harmless|Vàng mắt. Chỉ có màu cam thì vô hại
Pyrazinamide ;; Joints|Khớp ;; It stops the kidney from throwing out uric acid, so crystals form.|Thuốc làm thận không thải axit uric nên kết tinh thể. ;; Hot, painful big toe|Ngón cái nóng, đau
Ethambutol ;; Eyes|Mắt ;; It harms the optic nerve. If found early and stopped, sight often returns.|Thuốc hại dây thần kinh thị giác. Phát hiện sớm và ngừng thì thường hồi phục. ;; Red and green look alike|Khó phân biệt đỏ và xanh
@clot
Heparin ;; Platelets (HIT)|Tiểu cầu (HIT) ;; Antibodies stick to heparin and platelets. Platelets are used up in new clots, so the person clots although the count is low.|Kháng thể bám vào heparin và tiểu cầu. Tiểu cầu bị dùng hết vào cục máu mới nên vẫn tắc mạch dù số lượng thấp. ;; Platelets fall by half on days 5 to 10|Tiểu cầu giảm một nửa vào ngày 5 đến 10
Heparin ;; Bones|Xương ;; Months of use slow bone building.|Dùng nhiều tháng làm chậm tạo xương. ;; Often no sign until a fracture|Thường không có dấu hiệu tới khi gãy
Warfarin ;; Brain and gut, by bleeding|Não và ruột, do chảy máu ;; Without vitamin K the liver cannot finish clotting factors. Many antibiotics raise the level.|Thiếu vitamin K, gan không hoàn thiện được yếu tố đông máu. Nhiều kháng sinh làm tăng nồng độ. ;; Gum bleeding, bruises, black stool, headache|Chảy máu nướu, bầm, phân đen, đau đầu
Warfarin ;; Unborn baby|Thai nhi ;; It crosses the placenta and harms bones and brain.|Thuốc qua nhau thai, hại xương và não. ;; Tell the provider if pregnancy is possible|Báo bác sĩ nếu có thể mang thai
@insulin
Any insulin|Mọi loại insulin ;; Brain|Não ;; It moves sugar out of the blood. The brain cannot store sugar, so it fails first.|Insulin đưa đường ra khỏi máu. Não không trữ được đường nên hỏng trước. ;; Sweat, shaking, odd behavior|Mồ hôi, run, cư xử lạ
IV regular insulin|Insulin regular tĩnh mạch ;; Heart|Tim ;; It carries potassium into cells along with sugar.|Insulin kéo kali vào tế bào cùng với đường. ;; Weakness, uneven pulse|Yếu cơ, mạch không đều
Same spot every day|Tiêm mãi một chỗ ;; Skin|Da ;; Fat grows into a lump there, and insulin enters unevenly.|Mỡ dày lên thành cục, insulin vào máu không đều. ;; Soft lump. Move 1 inch (2.5 cm) each time|Cục mềm. Mỗi lần dời 2,5 cm
@antidote
Naloxone ;; Whole body|Toàn thân ;; It throws the opioid off its receptor at once: pain and withdrawal return. It lasts only 30 to 90 minutes, so the opioid can win again.|Thuốc hất opioid khỏi thụ thể ngay lập tức nên đau và hội chứng cai trở lại. Chỉ kéo dài 30 đến 90 phút nên opioid có thể tác dụng lại. ;; Sleepy again after an hour|Một giờ sau lại lơ mơ
Flumazenil ;; Brain|Não ;; It removes the calming drug suddenly.|Thuốc lấy mất tác dụng làm dịu một cách đột ngột. ;; Seizure in long-term users|Co giật ở người dùng lâu dài
Protamine ;; Heart and pressure|Tim và huyết áp ;; Given too fast it releases histamine.|Tiêm quá nhanh làm thả histamine. ;; Pressure falls, slow pulse|Huyết áp tụt, mạch chậm
`;
export const HARM={},HROW={};
let cur=null;for(const ln of RAW.trim().split('\n')){if(ln[0]==='@'){const[a,b]=ln.slice(1).split(' ');cur=((HARM[a]??={})[b]=[])}else cur.push(ln.split(' ;; ').map(pr))}
for(const ln of ROWS.trim().split('\n')){if(ln[0]==='@')cur=HROW[ln.slice(1)]=[];else cur.push(ln.split(' ;; ').map(pr))}
// One extra sheet, sorted by organ.
export const ORGANS=['harm','Which medicine hurts which organ|Thuốc nào hại cơ quan nào','table','med',`
> Ask two questions before every new medicine: which organ can it hurt, and how will I see it early?|Trước mỗi thuốc mới, hỏi hai câu: thuốc có thể hại cơ quan nào, và dấu hiệu sớm là gì?
T Organ|Cơ quan ;; Medicines|Thuốc ;; Why|Vì sao ;; First sign|Dấu hiệu đầu tiên ;; Nurse checks|Y tá kiểm tra
- Kidneys|Thận ;; NSAIDs (ibuprofen), gentamicin, vancomycin, contrast dye|NSAID (ibuprofen), gentamicin, vancomycin, thuốc cản quang ;; Less blood reaches the filter, or tubule cells are poisoned|Máu tới bộ lọc ít đi, hoặc tế bào ống thận bị nhiễm độc ;; Under 30 mL of urine an hour|Dưới 30 mL nước tiểu mỗi giờ ;; Creatinine, urine output, daily weight|Creatinine, lượng nước tiểu, cân mỗi ngày
- Liver|Gan ;; Acetaminophen, isoniazid, rifampin, statins, alcohol|Acetaminophen, isoniazid, rifampin, statin, rượu ;; The liver breaks drugs down and some leftovers are toxic|Gan phân giải thuốc và một số chất còn lại rất độc ;; Tired, no appetite, then yellow eyes|Mệt, chán ăn, rồi vàng mắt ;; ALT, AST, bilirubin|ALT, AST, bilirubin
- Stomach|Dạ dày ;; NSAIDs, aspirin, steroids|NSAID, aspirin, steroid ;; The protective mucus coat gets thin|Lớp nhầy bảo vệ mỏng đi ;; Black stool|Phân đen ;; Give with food, watch hemoglobin|Cho cùng thức ăn, theo dõi hemoglobin
- Ears|Tai ;; Gentamicin, IV furosemide, high-dose aspirin|Gentamicin, furosemide tĩnh mạch, aspirin liều cao ;; Hair cells of the inner ear die or lose their salt balance|Tế bào lông tai trong chết hoặc mất cân bằng muối ;; Ringing in the ears|Ù tai ;; Ask about hearing, push furosemide slowly|Hỏi về thính lực, tiêm furosemide chậm
- Heart rhythm|Nhịp tim ;; Digoxin, azithromycin, haloperidol, methadone|Digoxin, azithromycin, haloperidol, methadone ;; Electrical signals are slowed or the recharge takes too long|Tín hiệu điện bị chậm hoặc nạp lại quá lâu ;; Fainting or a skipping pulse|Ngất hoặc mạch bỏ nhịp ;; Apical pulse, ECG, potassium|Mạch mỏm, ECG, kali
- Breathing|Hô hấp ;; Opioids, benzodiazepines|Opioid, benzodiazepine ;; The brainstem stops noticing CO2|Thân não không còn nhận ra CO2 ;; Hard to wake|Khó gọi dậy ;; Count breaths before each dose|Đếm nhịp thở trước mỗi liều
- Lungs|Phổi ;; Amiodarone, nitrofurantoin, methotrexate|Amiodarone, nitrofurantoin, methotrexate ;; Air sac walls get inflamed and then scarred|Thành phế nang viêm rồi thành sẹo ;; New dry cough|Ho khan mới xuất hiện ;; Lung sounds, SpO2|Nghe phổi, SpO2
- Bones|Xương ;; Long-term steroids (prednisone), long-term heparin|Steroid dài ngày (prednisone), heparin dài ngày ;; Bone is removed faster than it is built|Xương bị lấy đi nhanh hơn được xây ;; Loss of height, a fracture after a small fall|Lùn đi, gãy xương sau cú ngã nhẹ ;; Calcium, vitamin D, walking|Canxi, vitamin D, đi bộ
- Tendons|Gân ;; Ciprofloxacin, levofloxacin|Ciprofloxacin, levofloxacin ;; Collagen fibers get weak|Sợi collagen yếu đi ;; Heel pain|Đau gót chân ;; Stop exercise and call|Ngừng vận động và gọi báo
- Eyes|Mắt ;; Ethambutol, hydroxychloroquine, long-term steroids|Ethambutol, hydroxychloroquine, steroid dài ngày ;; The optic nerve, retina or lens is damaged|Thần kinh thị giác, võng mạc hoặc thủy tinh thể bị hỏng ;; Blurry vision, colors look wrong|Nhìn mờ, màu bị lệch ;; Regular eye exams|Khám mắt định kỳ
- Bone marrow|Tủy xương ;; Chemotherapy, clozapine, methotrexate|Hóa trị, clozapine, methotrexate ;; Fast-dividing blood cells are stopped|Tế bào máu phân chia nhanh bị chặn lại ;; Fever or sore throat|Sốt hoặc đau họng ;; White cells, platelets|Bạch cầu, tiểu cầu
- Muscles|Cơ ;; Statins|Statin ;; Muscle fibers break and leak into the blood|Sợi cơ vỡ và rò vào máu ;; Muscle pain with dark urine|Đau cơ kèm nước tiểu sẫm ;; CK level|Chỉ số CK
`];
