// "Study with no internet": keep every page, picture and 3D model on the phone.
import {$,S,t,bi,nm,save,toast} from './core.js';
import {inClaude} from './install.js';

const CACHE='lh-offline',KEY='lh-off';
let REG=null,BUSY=false;
export const canOffline=()=>!inClaude()&&'serviceWorker' in navigator&&'caches' in window&&window.isSecureContext;

// register once, quietly: the shell alone already makes the school open with no network
export function startOffline(){
 if(!canOffline())return;
 navigator.serviceWorker.register('sw.js').then(r=>{REG=r}).catch(()=>{});
}

const held=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return{}}};
const keep=m=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch{}};
const mb=n=>(n/1048576).toFixed(n<10485760?1:0);

async function look(){
 try{
  const list=await fetch('files.json',{cache:'no-store'}).then(r=>r.json());
  const have=held();
  const miss=list.files.filter(([f,,h])=>have[f]!==h);
  const need=miss.reduce((s,[,b])=>s+b,0);
  return {list,miss,need,done:list.files.length-miss.length,all:list.files.length,bytes:list.bytes};
 }catch{return null}
}

const bar=(done,all)=>`<div class="obar"><i style="width:${Math.round(done/all*100)}%"></i></div>
 <p class="small mute" data-n>${done} / ${all} ${t('files','tệp')}</p>`;

export function offlineBox(){
 if(!canOffline())return '';
 return `<section class="card offc" data-off>
  <h3>${nm('Study with no internet','Học khi không có mạng')}</h3>
  <p>${bi('Download the whole school once, on wifi. After that every lesson, picture and 3D model opens with the internet off: on the plane, on the bus, at the nursing home.','Tải cả trường về máy một lần lúc có wifi. Sau đó mọi bài học, hình ảnh và mô hình 3D đều mở được khi tắt mạng: trên máy bay, trên xe buýt, hay ở viện dưỡng lão.')}</p>
  <div data-body><p class="small mute">${t('Checking…','Đang kiểm tra…')}</p></div></section>`;
}

export function wireOffline(root){
 const el=$('[data-off]',root);if(!el)return;
 const body=$('[data-body]',el);
 const draw=async()=>{
  const i=await look();
  if(!i){body.innerHTML=`<p class="small mute">${bi('This browser cannot keep the school on the phone.','Trình duyệt này không lưu trường về máy được.')}</p>`;return}
  if(!i.miss.length){
   body.innerHTML=`<div class="zn"><b>${t('Ready with no internet','Sẵn sàng dùng khi không có mạng')}</b>
    <p>${bi(`All ${i.all} files are on this phone (${mb(i.bytes)} MB). Open the school any time, even in airplane mode.`,`Đã có đủ ${i.all} tệp trên máy (${mb(i.bytes)} MB). Mở trường lúc nào cũng được, kể cả khi bật chế độ máy bay.`)}</p></div>
    <p class="row"><button class="btn two sm" data-check>${t('Check for new lessons','Kiểm tra bài mới')}</button><button class="btn two sm" data-wipe>${t('Remove the download','Xoá bản đã tải')}</button></p>`;
  }else{
   const part=i.done>0;
   body.innerHTML=`${part?bar(i.done,i.all):''}
    <p class="row"><button class="btn" data-get>${part?t('Finish the download','Tải nốt phần còn thiếu'):t('Download it all','Tải cả trường về máy')} (${mb(i.need)} MB)</button></p>
    <p class="small mute">${bi('Keep this page open while it downloads. You can stop and come back: it carries on from where it stopped.','Giữ nguyên trang này trong lúc tải. Có thể dừng rồi quay lại, máy sẽ tải tiếp phần còn thiếu.')}</p>`;
  }
  const g=$('[data-get]',body);if(g)g.onclick=()=>grab(i,body,draw);
  const ck=$('[data-check]',body);
  if(ck)ck.onclick=async()=>{ck.disabled=true;try{await REG?.update?.()}catch{}
   const j=await look();
   if(j&&j.miss.length){toast(t('New lessons found','Có bài mới'));grab(j,body,draw)}
   else{toast(t('Everything is up to date','Đã là bản mới nhất'));ck.disabled=false}};
  const wp=$('[data-wipe]',body);
  if(wp)wp.onclick=async()=>{try{await caches.delete(CACHE)}catch{}keep({});toast(t('Removed','Đã xoá'));draw()};
 };
 draw();
}

async function grab(i,body,draw){
 if(BUSY)return;BUSY=true;
 const base=new URL('.',location.href).pathname;
 body.innerHTML=`${bar(i.done,i.all)}<p class="row"><button class="btn two sm" data-stop>${t('Stop','Dừng lại')}</button></p>`;
 const fill=$('.obar i',body),num=$('[data-n]',body);
 let stop=false;$('[data-stop]',body).onclick=()=>{stop=true};
 const c=await caches.open(CACHE);
 const have=held();
 let done=i.done;
 const queue=[...i.miss];
 const one=async([f,,h])=>{
  try{const res=await fetch(f,{cache:'no-store'});if(res.ok){await c.put(base+f,res);have[f]=h}}catch{}
  done++;if(fill)fill.style.width=Math.round(done/i.all*100)+'%';
  if(num)num.textContent=`${done} / ${i.all} ${t('files','tệp')}`;
 };
 const lane=async()=>{while(queue.length&&!stop)await one(queue.shift())};
 await Promise.all([lane(),lane(),lane(),lane()]);
 keep(have);
 BUSY=false;
 if(!stop)toast(t('Saved on this phone','Đã lưu vào máy'));
 draw();
}
