// Which 3D parts each function map shows, from which side, and how it moves.
// d view direction, i numbered parts, g see-through parts, soft half see-through, base bones behind, one left side only,
// big parts drawn larger until you zoom in, clip cut through this part, fitx parts that may leave the frame, mv motion.
const D={side:[1,.12,.12],front:[.12,.06,1],back:[-.12,.06,-1],fl:[.55,.12,1]};
export const VIEWS={
brain:{mv:'glow',d:[1,-.12,-.05],i:'frontallobe precentral postcentral parietallobe temporallobe occipitallobe cerebellum midbrain pons medulla'},
brainin:{mv:'glow',d:'fl',i:'thalamus hypothalamus hippocampus amygdala callosum basal brainvent pituitary pineal',g:'frontallobe parietallobe temporallobe occipitallobe cerebellum precentral postcentral pons medulla'},
heart:{mv:'heart',d:'front',fitx:'ivc aorta',padk:.1,i:'ra la ventricles aorta pulmart pulmvein svc ivc coronary'},
valves:{mv:'heart',d:'fl',i:'tricuspid pulmvalve mitral aorticvalve',g:'ra la ventricles'},
lungs:{mv:'breath',d:'front',i:'nose pharynx epiglottis larynx trachea bronchi rlung llung diaphragm',soft:'rlung llung'},
gut:{mv:'gut',d:'front',i:'tongue parotid esophagus stomach jejunum ileum appendix asccolon transcolon desccolon sigmoid rectum'},
liver:{mv:'bile',d:'front',i:'liver gallbladder pancreas duodenum stomach spleen',soft:'liver stomach'},
urinary:{mv:'urine',d:'front',i:'adrenal kidney ureter bladder urethra',g:'hip sacrum lumbar'},
glands:{mv:'glands',d:'front',big:{pineal:3,hypothalamus:1.8,pituitary:3,thyroid:1.3,parathyroid:3.5,ovary:1.5},padk:.07,i:'pineal hypothalamus pituitary thyroid parathyroid thymus adrenal pancreas ovary testis',g:'skin'},
immune:{mv:'turns',d:'front',fitx:'femur',padk:.05,i:'tonsil thymus spleen appendix femur sternum hip',g:'skin'},
eye:{mv:'eye',d:'side',i:'cornea iris lens retina sclera opticnerve eyemuscles',one:1,clip:'lens',fitx:'opticnerve',padk:.12},
skull:{mv:'jaw',d:[.75,.12,1],i:'frontal parietal temporal sphenoid zygomatic nasalbone maxilla mandible teeth'},
ribs:{mv:'breath',d:'front',i:'clavicle manubrium sternum xiphoid costal trueribs falseribs floatribs'},
spine:{d:'side',i:'cervical thoracic lumbar disc sacrum coccyx atlas axis'},
armb:{mv:'elbow',d:'front',i:'clavicle scapula humerus ulna radius metacarpals fingers',one:1,base:'scaphoid lunate triquetrum pisiform trapezium trapezoid capitate hamate'},
wrist:{d:'front',i:'scaphoid lunate triquetrum pisiform trapezium trapezoid capitate hamate',one:1,g:'radius ulna metacarpals',fit:.02},
legb:{mv:'knee',d:'front',i:'hip femur patella tibia fibula talus metatarsals toes',one:1},
foot:{d:[.9,.45,.4],i:'talus calcaneus navicular cuneiforms cuboid metatarsals toes',one:1},
face:{mv:'turns',d:'fl',i:'frontalis temporalis orbicularisoculi zygomaticus masseter orbicularisoris scm',fitx:'scm',padk:.12,base:'frontal parietal temporal occipital zygomatic maxilla mandible nasalbone sphenoid teeth ethmoid'},
musf:{mv:'turns',d:'front',i:'deltoid pecmajor biceps serratus extoblique sartorius rectusfem vastuslat vastusmed tibant',base:'BONE'},
musb:{mv:'turns',d:'back',i:'trapezius infraspinatus lats triceps glutmed glutmax bicepsfem semitend gastroc achilles',base:'BONE'},
arteries:{mv:'out',d:'front',i:'carotid subclavian axillaryart brachialart radialart ulnarart descaorta iliacart femoralart dorsalis',base2:'BONE'},
veins:{mv:'back',d:'front',i:'jugular subclavvein cephalic basilic cubital svc ivc femoralvein saphenous',base2:'BONE'},
female:{mv:'egg',d:'fl',i:'ovary tubes uterus cervix vagina',g:'hip sacrum'},
male:{mv:'sperm',d:'side',i:'testis epididymis vas prostate seminal penis urethra bladder',g:'hip sacrum',half:1},
};
for(const k in VIEWS){const m=VIEWS[k];m.dir=Array.isArray(m.d)?m.d:D[m.d];for(const f of['i','g','soft','base','base2'])m[f]=(m[f]||'').split(' ').filter(Boolean);m.fitx=(m.fitx||'').split(' ')}
// What moves, in words, for the caption next to the play button.
export const MOVES={glow:['Signals run through the brain','Tín hiệu chạy trong não'],heart:['One heartbeat, blue blood to the lungs, red blood to the body','Một nhịp tim: máu xanh lên phổi, máu đỏ đi khắp người'],breath:['Breathing in and out','Hít vào, thở ra'],gut:['Follow the food','Theo miếng thức ăn'],bile:['Bile and enzymes flow to the gut','Mật và men tụy chảy vào ruột'],urine:['Urine drops travel down','Nước tiểu chảy xuống'],glands:['Each gland releases its hormone','Từng tuyến tiết hormone'],turns:['Each part in turn','Lần lượt từng phần'],eye:['Light enters and lands on the retina','Ánh sáng đi vào, rơi lên võng mạc'],jaw:['The only skull joint that moves','Khớp duy nhất cử động ở sọ'],elbow:['Bending the elbow','Gập khuỷu tay'],knee:['Bending the knee','Gập gối'],out:['Pulse wave away from the heart','Sóng mạch đi xa khỏi tim'],back:['Blood returns to the heart','Máu trở về tim'],egg:['The path of the egg','Đường đi của trứng'],sperm:['The path of sperm','Đường đi của tinh trùng'],spin:['Turning slowly','Xoay chậm']};
