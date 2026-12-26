// Body-part study sets, in learning order. sys = layers shown while studying.
import {REGIONS} from './data-body.js';
export const DECKS=[
['surface','Body surface: head and trunk','Bề mặt: đầu và thân',['skin'],REGIONS.slice(0,10).concat(REGIONS.slice(12,15),REGIONS.slice(23,28),REGIONS.slice(29,32)).map(r=>r.id)],
['surface2','Body surface: arm and leg','Bề mặt: tay và chân',['skin'],REGIONS.filter(r=>/acromial|scapular|axillary|brachialR|antecubital|olecranal|antebrachial|carpal|palmar|digital|coxal|femoralR|patellarR|popliteal|crural|sural|tarsal|calcaneal|pedal|plantar|hallux/.test(r.id)).map(r=>r.id)],
['skull','Skull','Xương sọ và mặt',['bone'],'frontal parietal temporal occipital sphenoid ethmoid nasalbone zygomatic maxilla mandible teeth hyoid'],
['spine','Spine and rib cage','Cột sống và lồng ngực',['bone'],'atlas axis cervical thoracic lumbar disc sacrum coccyx manubrium sternum xiphoid trueribs falseribs floatribs costal'],
['armbone','Arm and hand bones','Xương tay',['bone'],'clavicle scapula humerus radius ulna scaphoid lunate triquetrum pisiform trapezium trapezoid capitate hamate metacarpals fingers'],
['legbone','Hip, leg and foot bones','Xương hông, chân',['bone'],'hip femur patella tibia fibula talus calcaneus navicular cuneiforms cuboid metatarsals toes'],
['facemus','Face and neck muscles','Cơ mặt và cổ',['muscle','bone'],'frontalis orbicularisoculi orbicularisoris temporalis masseter zygomaticus platysma scm'],
['trunkmus','Chest, belly and back muscles','Cơ ngực, bụng, lưng',['muscle','bone'],'trapezius lats rhomboids levatorscapulae pecmajor pecminor serratus intercostals diaphragm rectusabd extoblique intoblique transversus erector quadlumb pelvicfloor'],
['armmus','Shoulder and arm muscles','Cơ vai và tay',['muscle','bone'],'deltoid supraspinatus infraspinatus teresminor subscapularis teresmajor biceps brachialis brachioradialis triceps pronator wristflex wristext thenar'],
['legmus','Hip and leg muscles','Cơ hông và chân',['muscle','bone'],'iliopsoas glutmax glutmed glutmin piriformis tfl sartorius rectusfem vastuslat vastusmed vastusint adductors gracilis bicepsfem semitend semimemb gastroc soleus tibant fibularis edl tibpost achilles'],
['heart','Heart','Tim',['heart','vessel'],'ra la ventricles mitral tricuspid aorticvalve pulmvalve coronary aorta pulmart pulmvein svc ivc'],
['arteries','Arteries and pulses','Động mạch và mạch đập',['vessel','bone'],'descaorta brachioceph carotid intcarotid vertebralart circlewillis subclavian axillaryart brachialart radialart ulnarart renalart mesenteric iliacart femoralart poplitealart posttibial dorsalis'],
['veins','Veins','Tĩnh mạch',['vessel','bone'],'jugular subclavvein cephalic basilic cubital portal femoralvein saphenous'],
['brain','Brain and nerves','Não và thần kinh',['nerve'],'frontallobe precentral postcentral parietallobe temporallobe occipitallobe cerebellum midbrain pons medulla thalamus hypothalamus hippocampus amygdala callosum basal brainvent spinalcord opticnerve vagus facialnerve'],
['senses','Eye and ear','Mắt và tai',['sense','bone'],'cornea iris lens retina sclera vitreous eyemuscles lacrimal ear'],
['lungs','Breathing','Hô hấp',['resp','bone'],'nose pharynx epiglottis larynx vocal trachea bronchi rlung llung diaphragm'],
['digest','Digestion','Tiêu hóa',['dig','bone'],'tongue parotid salivary esophagus stomach duodenum jejunum ileum appendix asccolon transcolon desccolon sigmoid rectum liver gallbladder pancreas'],
['urine','Kidneys, glands, immune','Thận, tuyến, miễn dịch',['uri','endo','lymph','bone'],'kidney ureter bladder urethra adrenal thyroid parathyroid pituitary pineal spleen thymus tonsil'],
['repro','Reproductive organs','Cơ quan sinh dục',['repro','reprof','bone'],'uterus cervix ovary tubes vagina testis epididymis vas prostate seminal penis'],
].map(([id,en,vi,sys,ids])=>({id,en,vi,sys,ids:typeof ids==='string'?ids.split(' '):ids}));
export const SUPER=['trapezius','lats','deltoid','pecmajor','glutmax','glutmed','extoblique','rectusabd','platysma','gastroc','rectusfem','scm','tfl','biceps','triceps','serratus','sartorius','x'];
export const DEEP=new Set('rhomboids levatorscapulae supraspinatus infraspinatus teresminor subscapularis pecminor intercostals diaphragm intoblique transversus erector quadlumb iliopsoas glutmin piriformis vastusint brachialis soleus tibpost pelvicfloor semimemb teresmajor adductors'.split(' '));
// Measured by rendering each part: these stay clearly visible on a solid body, the rest need everything else faded.
const OUT=new Set('clavicle scapula humerus radius ulna scaphoid lunate triquetrum pisiform trapezium capitate hamate metacarpals fingers deltoid brachioradialis triceps wristflex wristext thenar jugular subclavvein cephalic basilic cubital portal saphenous jejunum ileum asccolon transcolon liver hip femur patella tibia talus calcaneus metatarsals toes glutmax sartorius rectusfem gracilis bicepsfem semitend gastroc tibant achilles facialnerve kidney bladder urethra thyroid spleen frontal parietal temporal occipital nasalbone zygomatic maxilla mandible teeth frontalis orbicularisoculi orbicularisoris temporalis masseter zygomaticus platysma lacrimal uterus tubes testis vas penis cervical thoracic lumbar sacrum coccyx manubrium sternum xiphoid trueribs falseribs floatribs costal trapezius lats pecmajor extoblique radialart renalart mesenteric iliacart femoralart poplitealart nose larynx trachea llung'.split(' '));
export const autoGhost=id=>!OUT.has(id);
// Too hidden to be found by tapping, so quizzes never ask to tap them.
export const NOTAP=new Set('duodenum rectum gallbladder pancreas cuboid glutmed tibpost precentral postcentral parietallobe midbrain thalamus hypothalamus hippocampus amygdala callosum basal brainvent parathyroid pituitary pineal sphenoid ethmoid hyoid la mitral tricuspid aorticvalve pulmvalve iris lens retina vitreous epididymis atlas axis rectusabd transversus quadlumb pelvicfloor vocal bronchi'.split(' '));
