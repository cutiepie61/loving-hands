// "What is going on?" for every resident who changed today. Key = resident:sceneIndex.
// sg = signs the 3D patient shows, look = what you notice at the bedside (no answer given away), dx = the choices.
const D=(e,v,ok,we,wv)=>({e,v,ok,we,wv});
export const DX={
'rose:1':{sg:['tired','pale'],look:['Slow, uneven pulse at the wrist. Breakfast untouched. She squints at the lamp.','Mạch cổ tay chậm, không đều. Bữa sáng còn nguyên. Bà nheo mắt nhìn đèn.'],dx:[
 D('Digoxin toxicity','Ngộ độc digoxin',1,'Nausea, yellow halos and a pulse of 52 together point to too much digoxin. Low potassium makes it worse, so check that too.','Buồn nôn, quầng vàng và mạch 52 đi cùng nhau gợi ý dư digoxin. Kali thấp làm nặng thêm nên cần kiểm tra luôn.'),
 D('Stomach flu','Viêm dạ dày ruột do virus',0,'A stomach bug can cause nausea, but it does not slow the pulse to 52 or put yellow rings around lights.','Viêm dạ dày ruột gây buồn nôn, nhưng không làm mạch chậm còn 52 hay tạo quầng vàng quanh đèn.'),
 D('Cataracts','Đục thủy tinh thể',0,'Cataracts blur vision slowly over years. They do not cause nausea and a slow pulse overnight.','Đục thủy tinh thể làm mờ mắt dần qua nhiều năm, không gây buồn nôn và mạch chậm sau một đêm.')]},
'rose:2':{sg:['pillows','ankles','cough','pale'],look:['Three pillows, swollen ankles, wet crackles low in both lungs.','Kê ba gối, mắt cá chân phù, nghe ran ẩm ở đáy hai phổi.'],dx:[
 D('Fluid overload from heart failure','Thừa dịch do suy tim',1,'Four pounds overnight is water, not fat. The weak heart lets it back up into the lungs and ankles.','Tăng 4 lb sau một đêm là nước, không phải mỡ. Tim yếu làm dịch ứ lại ở phổi và mắt cá chân.'),
 D('Anxiety attack','Cơn lo âu',0,'Anxiety can speed breathing, but it does not add 4 lb or make crackles in the lungs.','Lo âu làm thở nhanh, nhưng không làm tăng 4 lb hay gây ran ở phổi.'),
 D('Dehydration','Mất nước',0,'Dehydration lowers weight. She gained weight and has swollen ankles.','Mất nước làm giảm cân. Bà lại tăng cân và phù chân.')]},
'walter:1':{sg:['shake','sweat','pale'],look:['Hands tremble, skin is cool and damp, he answers slowly.','Tay run, da mát và ẩm, trả lời chậm.'],dx:[
 D('Low blood sugar (hypoglycemia)','Hạ đường huyết',1,'Cool, damp and shaky with BG 58. He skipped his snack. The brain runs on sugar, so this comes first.','Da mát, ẩm, run tay và BG 58. Ông đã bỏ bữa nhẹ. Não cần đường nên phải xử trí trước.'),
 D('High blood sugar (hyperglycemia)','Tăng đường huyết',0,'High sugar makes people thirsty with warm, dry skin, usually over hours to days. His number is 58.','Đường cao làm khát, da ấm và khô, thường diễn ra trong nhiều giờ tới nhiều ngày. Số của ông là 58.'),
 D('Parkinson tremor','Run do Parkinson',0,'Parkinson tremor is long-standing and does not come with sweating and a fast pulse.','Run do Parkinson có từ lâu, không kèm vã mồ hôi và mạch nhanh.')]},
'walter:2':{sg:['vomit','tired'],look:['Tray pushed away. A basin sits beside him.','Khay ăn bị đẩy ra xa. Bên cạnh có thau.'],dx:[
 D('Risk of low sugar if he gets mealtime insulin','Nguy cơ hạ đường nếu tiêm insulin bữa ăn',1,'Mealtime insulin is matched to food. No food means the insulin has only his own blood sugar to lower.','Insulin bữa ăn đi cùng thức ăn. Không ăn thì insulin chỉ còn kéo đường trong máu xuống.'),
 D('Nothing to worry about, BG is normal','Không sao, đường huyết bình thường',0,'It is normal now. The danger is what happens an hour after insulin with an empty stomach.','Bây giờ bình thường. Nguy hiểm là một giờ sau khi tiêm insulin mà bụng rỗng.'),
 D('He is just being difficult','Ông chỉ khó tính thôi',0,'He vomited at 5 AM. Refusing food is a symptom here, so look for the reason.','Ông đã nôn lúc 5 giờ. Không ăn ở đây là một triệu chứng, cần tìm lý do.')]},
'maria:1':{sg:['arm'],look:['She holds up the pill card and shakes her head. The label does not look like last week\'s.','Bà giơ vỉ thuốc và lắc đầu. Nhãn không giống tuần trước.'],dx:[
 D('Possible medicine error: wrong form of metoprolol','Có thể sai thuốc: sai dạng metoprolol',1,'Tartrate is short-acting and can be crushed. Succinate ER is long-acting and must stay whole. Same first name, different drug form.','Tartrate tác dụng ngắn, nghiền được. Succinate ER tác dụng dài, phải để nguyên. Cùng tên đầu nhưng khác dạng thuốc.'),
 D('A new stroke','Đột quỵ mới',0,'Her face, arm and speech are the same as her usual. What changed is the pill card.','Mặt, tay và lời nói vẫn như thường ngày. Thứ thay đổi là vỉ thuốc.'),
 D('She does not like the color','Bà không thích màu thuốc',0,'When a resident questions a pill, stop and check. They are often right.','Khi người bệnh thắc mắc về viên thuốc, hãy dừng và kiểm tra. Họ thường đúng.')]},
'maria:2':{sg:['cough','flush','tired'],look:['Wet, gurgling voice. Warm skin. She coughs after swallowing saliva.','Giọng ướt, òng ọc. Da ấm. Ho sau khi nuốt nước bọt.'],dx:[
 D('Aspiration pneumonia','Viêm phổi hít',1,'Swallowing trouble, coughing at dinner, then fever and low oxygen: food or liquid likely went into the lungs.','Khó nuốt, ho lúc ăn tối, rồi sốt và oxy thấp: có thể thức ăn hoặc nước đã vào phổi.'),
 D('Common cold','Cảm thường',0,'A cold does not usually drop SpO2 to 91% or start with choking at dinner.','Cảm thường ít khi làm SpO2 tụt còn 91% hay bắt đầu bằng sặc lúc ăn tối.'),
 D('Thirst only','Chỉ là khát nước',0,'She does ask for water, but the wet voice says it is not safe to swallow now.','Bà có xin nước, nhưng giọng ướt cho thấy lúc này nuốt không an toàn.')]},
'harold:1':{sg:['wide','shake','flush'],look:['He pulls at his gown and points at things that are not there. Urine is dark and strong-smelling.','Ông giật áo và chỉ vào thứ không có thật. Nước tiểu sậm, nặng mùi.'],dx:[
 D('Delirium, likely from an infection or another cause','Sảng, có thể do nhiễm trùng hoặc nguyên nhân khác',1,'It started suddenly at 3 AM and comes with a mild fever. Sudden confusion is delirium until proven otherwise.','Bắt đầu đột ngột lúc 3 giờ sáng, kèm sốt nhẹ. Lú lẫn đột ngột là sảng cho tới khi chứng minh ngược lại.'),
 D('His dementia getting worse','Sa sút trí tuệ nặng thêm',0,'Dementia changes over months. This changed in one night. It is the classic trap.','Sa sút trí tuệ thay đổi qua nhiều tháng. Đây là thay đổi trong một đêm. Bẫy kinh điển đó.'),
 D('A bad dream','Ác mộng',0,'A dream fades when he wakes up. This has lasted hours and his vital signs changed.','Ác mộng hết khi tỉnh dậy. Chuyện này kéo dài nhiều giờ và sinh hiệu đã thay đổi.')]},
'harold:2':{sg:['tired'],look:['He rubs his knee. The MAR shows acetaminophen signed three times since last night.','Ông xoa đầu gối. MAR ghi acetaminophen đã ký ba lần từ tối qua.'],dx:[
 D('Close to the daily acetaminophen limit','Sắp vượt giới hạn acetaminophen trong ngày',1,'Three doses of 1000 mg is 3 g. The routine morning dose on top could harm his liver.','Ba liều 1000 mg là 3 g. Thêm liều sáng nữa có thể hại gan.'),
 D('Joint infection','Nhiễm trùng khớp',0,'An infected joint is hot, swollen and very painful, often with fever. His pain is his usual stiffness.','Khớp nhiễm trùng thì nóng, sưng, rất đau, thường kèm sốt. Đây là cứng khớp như mọi ngày.'),
 D('He needs a stronger dose','Ông cần liều mạnh hơn',0,'Count first. Always add up what was given in the last 24 hours before the next dose.','Đếm trước đã. Luôn cộng liều 24 giờ qua trước khi cho liều tiếp theo.')]},
'linh:1':{sg:['bend','wheeze','blue'],look:['Leaning forward on her hands, lips bluish, a whistle with each breath out.','Chồm người chống tay, môi hơi tím, mỗi lần thở ra có tiếng rít.'],dx:[
 D('COPD flare-up','Đợt cấp COPD',1,'Tripod position, wheezing and SpO2 84% when her own target is 88 to 92%. The airways have tightened.','Ngồi chống tay, khò khè và SpO2 84% trong khi mục tiêu của cô là 88 đến 92%. Đường thở đang co thắt.'),
 D('Normal for someone with COPD','Bình thường với người COPD',0,'Her usual is about 90%, talking in full sentences. 84% and short words is not her usual.','Bình thường cô khoảng 90% và nói trọn câu. 84% và nói từng chữ là không bình thường.'),
 D('Fluid overload','Thừa dịch',0,'Think about it, but fluid gives crackles, swelling and weight gain. She has wheezing and none of those.','Có thể nghĩ tới, nhưng thừa dịch gây ran ẩm, phù, tăng cân. Cô chỉ khò khè, không có các dấu đó.')]},
'linh:2':{sg:['well'],look:['She feels fine. There is one new white pill, and a red allergy band on her wrist.','Cô thấy khỏe. Có một viên thuốc trắng mới và vòng dị ứng màu đỏ ở cổ tay.'],dx:[
 D('An order that clashes with her allergy','Y lệnh trùng với thứ cô dị ứng',1,'Aspirin made her wheeze before. With COPD that could close her airways.','Aspirin từng làm cô khò khè. Kèm COPD thì có thể làm co thắt đường thở.'),
 D('Everything is fine, it is a doctor\'s order','Ổn hết, bác sĩ đã ra y lệnh',0,'Orders can be wrong. You are the last person to check before the pill reaches her.','Y lệnh có thể sai. Bạn là người kiểm tra cuối cùng trước khi thuốc tới tay cô.'),
 D('She is having an allergic reaction now','Cô đang bị phản ứng dị ứng',0,'She has not taken it and she feels well. Your job is to keep it that way.','Cô chưa uống và vẫn khỏe. Việc của bạn là giữ cho như vậy.')]},
'james:1':{sg:['sleep','tired','blue'],look:['Small pupils, slow shallow breaths. He opens his eyes, then drifts off mid-word.','Đồng tử nhỏ, thở chậm và nông. Mở mắt rồi ngủ thiếp giữa câu.'],dx:[
 D('Too much sedation from the opioid','An thần quá mức do opioid',1,'Oxycodone at 6 AM, breathing 9 a minute, hard to wake. Opioids slow the brain\'s breathing center.','Uống oxycodone lúc 6 giờ, thở 9 lần/phút, khó đánh thức. Opioid làm chậm trung tâm hô hấp ở não.'),
 D('Tired after a bad night','Mệt vì mất ngủ',0,'A tired person wakes when you talk to them and breathes 12 to 20 times a minute.','Người chỉ mệt sẽ tỉnh khi mình gọi và thở 12 đến 20 lần/phút.'),
 D('Low mood','Buồn chán',0,'Low mood does not slow breathing to 9 a minute. Always count the breaths.','Buồn chán không làm nhịp thở còn 9 lần/phút. Luôn đếm nhịp thở.')]},
'james:2':{sg:['grip'],look:['Left calf is swollen, warm and 3 cm bigger than the right.','Bắp chân trái sưng, ấm, to hơn bên phải 3 cm.'],dx:[
 D('Possible blood clot in the leg (DVT)','Có thể có cục máu đông ở chân (DVT)',1,'One leg only, swollen and warm, after hip surgery. Surgery and less walking let blood clot.','Chỉ một chân, sưng và ấm, sau mổ háng. Phẫu thuật và ít đi lại làm máu dễ đông.'),
 D('Muscle cramp from therapy','Chuột rút do tập',0,'A cramp comes and goes quickly. It does not leave one calf warm and 3 cm bigger.','Chuột rút đến rồi hết nhanh, không làm một bên bắp chân ấm và to hơn 3 cm.'),
 D('Swelling from heart failure','Phù do suy tim',0,'Heart failure usually swells both legs. This is one side only.','Suy tim thường làm phù cả hai chân. Đây chỉ một bên.')]},
'evelyn:1':{sg:['spots','pale'],look:['New bruises on both arms, a little blood on the toothbrush.','Vết bầm mới ở hai tay, bàn chải có chút máu.'],dx:[
 D('Warfarin level too high, bleeding risk','Warfarin quá mức, nguy cơ chảy máu',1,'INR 4.6 when the goal is 2 to 3. Her blood takes too long to clot, so gums and skin bleed first.','INR 4,6 trong khi mục tiêu là 2 đến 3. Máu quá lâu đông nên nướu và da chảy máu trước.'),
 D('Brushing too hard','Đánh răng quá mạnh',0,'That could explain the gums, but not new bruises on both arms.','Có thể giải thích chảy máu nướu, nhưng không giải thích vết bầm mới ở cả hai tay.'),
 D('Normal thin skin of old age','Da mỏng do tuổi già',0,'Thin skin is real, but new bruises, bleeding gums and warfarin together mean check the INR.','Da mỏng là có thật, nhưng bầm mới, chảy máu nướu và đang uống warfarin thì phải xem INR.')]},
'evelyn:2':{sg:['grip','tired'],look:['Dressing is off. Wound edges are red and warm, yellow drainage on the sheet.','Băng đã bong. Mép vết thương đỏ, ấm, dịch vàng dính ra giường.'],dx:[
 D('Pressure injury that may be infected','Loét tì đè có thể đang nhiễm trùng',1,'Spreading redness, warmth, more pain and yellow drainage are the signs to report.','Đỏ lan, ấm, đau hơn và dịch vàng là những dấu cần báo.'),
 D('Allergic rash from the soap','Dị ứng xà phòng',0,'A rash is itchy and has no open wound with drainage.','Dị ứng thì ngứa và không có vết hở chảy dịch.'),
 D('Healing nicely','Đang lành tốt',0,'Healing tissue is pink and moist with less pain each day. Hers burns more.','Mô đang lành thì hồng, ẩm và bớt đau dần. Bà lại rát hơn.')]},
'george:1':{sg:['pale','tired'],look:['Fine while lying down. He grips the rail as soon as he sits up.','Nằm thì ổn. Vừa ngồi dậy ông đã nắm chặt thanh giường.'],dx:[
 D('Blood pressure drops when he stands','Tụt huyết áp khi đứng',1,'126 lying, 92 standing. A drop of 20 or more is orthostatic hypotension, common in Parkinson disease and with its medicine.','Nằm 126, đứng 92. Tụt từ 20 trở lên là hạ huyết áp tư thế, hay gặp ở Parkinson và do thuốc Parkinson.'),
 D('Ear infection','Viêm tai',0,'No ear pain or fever, and it happens only when he stands.','Không đau tai, không sốt, và chỉ xảy ra khi đứng lên.'),
 D('He needs glasses','Ông cần đeo kính',0,'Poor eyesight does not change his blood pressure by 34 points.','Mắt kém không làm huyết áp thay đổi 34 điểm.')]},
'george:2':{sg:['tired','pale'],look:['He looks at the wall. The chess set he loves is gone from the table.','Ông nhìn vào tường. Bộ cờ ông yêu quý không còn trên bàn.'],dx:[
 D('Warning signs of suicide','Dấu hiệu cảnh báo tự sát',1,'Grief, giving away a treasured thing and "won\'t need it" together are a warning. Ask directly and stay.','Mất người thân, cho đi món đồ quý và nói "không cần nữa" là dấu cảnh báo. Hỏi thẳng và ở lại cạnh ông.'),
 D('He is bored with chess','Ông chán cờ vua',0,'He plays every day. Suddenly giving it away means something changed inside.','Ngày nào ông cũng chơi. Đột nhiên cho đi nghĩa là trong lòng có gì đó thay đổi.'),
 D('Normal Parkinson slowness','Chậm chạp do Parkinson',0,'Slow speech is his usual. These words and the gift are new.','Nói chậm là bình thường của ông. Câu nói này và việc cho đồ là mới.')]},
};
// Signs for the surprise events, so the big patient matches the story.
export const ESG={fall:['grip','wide'],stroke:['droop','arm'],choke:['wide','grip'],chest:['chest','sweat','pale'],refuse:['tired'],tear:['pale'],cdiff:['tired','pale'],language:['well'],family:['well']};
// Grace, the charge nurse. She scolds the choice, never the student, and always before anyone is hurt.
export const SCOLD=[
['Hold on, dear! I caught your sleeve just in time.','Khoan đã em ơi! Cô kéo tay áo em lại kịp rồi.'],
['Ah ah ah. Nobody is hurt, but let\'s look again together.','Ấy ấy. Chưa ai bị gì đâu, mình cùng xem lại nha.'],
['My trunk says no to that one. Breathe, then think it through.','Cái vòi của cô bảo là chưa đúng. Hít thở rồi nghĩ lại nhé.'],
['I made this same mistake in my first year. Here is what I learned.','Năm đầu đi làm cô cũng sai y chang. Cô học được điều này nè.'],
['Tsk, tsk! That one gets a little frown from me. Only a little.','Chậc chậc! Câu này cô nhăn mặt một xíu. Một xíu thôi.'],
['Stop right there, my dear. Good thing this is practice.','Dừng lại đó em. May là mình đang tập.'],
['Not quite. An elephant never forgets, and after this you won\'t either.','Chưa đúng rồi. Voi không bao giờ quên, và sau lần này em cũng vậy.']];
export const PRAISE=[
['There it is! I knew you would find it.','Đó, đúng rồi! Cô biết em sẽ tìm ra mà.'],
['Yes. That second look is what keeps people safe.','Đúng rồi. Chịu nhìn lại lần nữa mới giữ người bệnh an toàn.'],
['Good. Fixing it yourself is how it sticks.','Tốt. Tự sửa được thì mới nhớ lâu.']];
export const REST=[
['You are learning a lot at once. One calm breath, then the next room.','Em đang học rất nhiều thứ cùng lúc. Thở một hơi, rồi mình qua phòng tiếp theo.'],
['Resting is part of the job. Tired nurses miss things.','Nghỉ ngơi cũng là một phần của nghề. Y tá mệt thì dễ bỏ sót.'],
['You do not have to know everything today.','Hôm nay em không cần phải biết hết mọi thứ đâu.'],
['Slow is smooth, and smooth is safe.','Chậm thì chắc, chắc thì an toàn.']];
export const THANKS=[['Thank you, dear. You have kind hands.','Cảm ơn nha. Tay cháu nhẹ nhàng ghê.'],['I feel safe when you are here.','Có cháu ở đây tôi thấy yên tâm.'],['Come back and see me later!','Lát nữa ghé thăm tôi nữa nha!'],['You really listened to me.','Cháu thật sự lắng nghe tôi.']];
