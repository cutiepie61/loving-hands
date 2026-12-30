// "Keep it on the phone": add the school to the home screen, and carry saved progress across.
import {$,$$,S,t,bi,nm,save,toast,esc} from './core.js';
let prompt=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e});
export const standalone=()=>matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:fullscreen)').matches||navigator.standalone===true;
export const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform));
const KEY='rosewood1';
export const code=()=>{try{return btoa(unescape(encodeURIComponent(localStorage.getItem(KEY)||'{}')))}catch{return''}};
export function restore(txt){try{const j=decodeURIComponent(escape(atob(txt.replace(/\s+/g,''))));const o=JSON.parse(j);if(!o||typeof o!=='object')throw 0;localStorage.setItem(KEY,JSON.stringify(o));return true}catch{return false}}
// the box. compact=true is the small card on the home page
export const inClaude=()=>{try{return !!window.claude?.use||top!==self}catch{return true}};
export function installBox(compact){
 if(inClaude())return '';
 if(standalone())return compact?'':`<div class="zn"><b>${t('It is already on your home screen','Đã nằm trên màn hình chính rồi')}</b><p>${bi('You opened the school from its own icon. Everything works the same as in the browser.','Bạn đang mở trường từ biểu tượng riêng của nó. Mọi thứ hoạt động y như trong trình duyệt.')}</p></div>`;
 if(compact)return `<section class="card addc"><h3>${nm('Put it on your phone','Để trường lên màn hình điện thoại')}</h3>
  <p>${bi('Open it from its own icon, full screen, like an app. It takes three taps.','Mở lên từ biểu tượng riêng, toàn màn hình, như một app. Chỉ ba bước.')}</p>
  <div class="row"><button class="btn sm" data-how>${t('Show me how','Chỉ mình cách làm')}</button><button class="btn two sm" data-later>${t('Later','Để sau')}</button></div></section>`;
 const ios=isIOS();
 const steps=ios?[['Open this page in Safari or Chrome, then tap the Share button at the bottom: a square with an arrow going up out of it.','Mở trang này trong Safari hoặc Chrome, rồi bấm nút Chia sẻ ở thanh dưới: hình vuông có mũi tên đi lên.'],
   ['Scroll down the list and tap "Add to Home Screen".','Kéo danh sách xuống và chọn "Add to Home Screen" (Thêm vào MH chính).'],
   ['Tap "Add" at the top right. The icon appears with your apps.','Bấm "Add" ở góc trên bên phải. Biểu tượng sẽ nằm cùng với các app khác.']]
  :[['Tap the three dots at the top right of the browser.','Bấm dấu ba chấm ở góc trên bên phải trình duyệt.'],
   ['Choose "Add to Home screen" or "Install app".','Chọn "Add to Home screen" hoặc "Install app".'],
   ['Confirm. The icon appears with your apps.','Xác nhận. Biểu tượng sẽ nằm cùng với các app khác.']];
 return `<section class="card addc"><h3>${nm('Put it on your phone','Để trường lên màn hình điện thoại')}</h3>
 <p>${bi('It opens from its own icon, full screen, with no address bar. Download the school below and it works with no internet too.','Mở lên từ biểu tượng riêng, toàn màn hình, không có thanh địa chỉ. Tải trường về máy ở ô bên dưới thì dùng được cả khi không có mạng.')}</p>
 ${prompt&&!ios?`<p><button class="btn" data-install>${t('Add it now','Thêm ngay')}</button></p>`:''}
 <ol class="adds">${steps.map(s=>`<li>${bi(...s)}</li>`).join('')}</ol>
 <div class="zn warn"><b>${t('About your saved progress','Về phần đã học của bạn')}</b><p>${bi('A home screen app keeps its own memory, separate from the browser. Your streak, scores and settings do not come along by themselves. Copy the code below, open the app from the icon, open this box there and paste it in.','App trên màn hình chính có bộ nhớ riêng, tách khỏi trình duyệt. Chuỗi ngày học, điểm và cài đặt sẽ không tự đi theo. Hãy chép mã bên dưới, mở app từ biểu tượng, vào lại ô này rồi dán mã vào.')}</p></div>
 <p><button class="btn two sm" data-copy>${t('Copy my progress code','Chép mã tiến trình của tôi')}</button></p>
 <textarea class="pcode" data-out rows="2" readonly aria-label="${t('Your progress code','Mã tiến trình của bạn')}"></textarea>
 <label class="small" style="display:block;margin-top:14px;font-weight:700" for="pin">${t('Paste a code here to bring your progress in','Dán mã vào đây để lấy lại phần đã học')}</label>
 <textarea class="pcode" id="pin" rows="2" placeholder="${t('Paste here','Dán vào đây')}"></textarea>
 <p><button class="btn two sm" data-in>${t('Bring it in','Lấy lại')}</button></p>
 <p class="small mute">${bi('Bringing a code in replaces what is saved on this device.','Lấy mã vào sẽ thay thế phần đang lưu trên máy này.')}</p></section>`}
export function wireInstall(root){
 const b=$('[data-install]',root);if(b)b.onclick=async()=>{if(!prompt)return;b.disabled=true;prompt.prompt();const r=await prompt.userChoice.catch(()=>null);prompt=null;if(r?.outcome!=='accepted')b.disabled=false};
 const c=$('[data-copy]',root),out=$('[data-out]',root);
 if(c)c.onclick=async()=>{const v=code();out.value=v;out.focus();out.select();let ok=false;try{await navigator.clipboard.writeText(v);ok=true}catch{}
  toast(ok?t('Code copied. Paste it inside the app.','Đã chép mã. Dán vào trong app nhé.'):t('Hold on the code and choose Copy.','Nhấn giữ lên mã rồi chọn Copy.'))};
 const i=$('[data-in]',root);if(i)i.onclick=()=>{const v=$('#pin',root).value.trim();if(!v)return toast(t('Paste a code first.','Dán mã vào trước đã.'));
  if(!restore(v))return toast(t('That code could not be read.','Không đọc được mã này.'));location.reload()}}
