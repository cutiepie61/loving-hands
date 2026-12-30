// Keeps the school on the phone. Built by tools/mksw.mjs, do not edit by hand.
const C='lh-offline',V="lh-202612300943";
const CORE=["apple-touch-icon.png","css/app.css","css/f/XRXK3I6Li01BKofIMPyPbj8d7IEAGXNic3cHg6baf2r4e_T5.woff2","css/f/XRXK3I6Li01BKofIMPyPbj8d7IEAGXNic3cHgqbaf2r4e_T5.woff2","css/f/XRXK3I6Li01BKofIMPyPbj8d7IEAGXNic3cHjabaf2r4ew.woff2","css/f/XRXV3I6Li01BKofINeaBTMnFcQ.woff2","css/f/XRXV3I6Li01BKofIO-aBTMnFcQIG.woff2","css/f/XRXV3I6Li01BKofIOuaBTMnFcQIG.woff2","css/f/wXKrE3kTposypRyd51bcAM4olXcLtA.woff2","css/f/wXKrE3kTposypRyd51fcAM4olXcLtA.woff2","css/f/wXKrE3kTposypRyd51jcAM4olXc.woff2","css/fonts.css","css/imgsize.css","css/iso.css","icon-192.png","index.html","js/app.js","js/atlas.js","js/body3.js","js/core.js","js/data-body.js","js/data-cases.js","js/data-course1.js","js/data-course2.js","js/data-dx.js","js/data-ecg.js","js/data-ecg2.js","js/data-guides.js","js/data-harm.js","js/data-home.js","js/data-jokes.js","js/data-lessons.js","js/data-nerve.js","js/data-process.js","js/data-report.js","js/data-sheets.js","js/data-sim.js","js/data-terms.js","js/data-tissue.js","js/data-vitals.js","js/data-why1.js","js/data-why2.js","js/data-why3.js","js/decks.js","js/draw.js","js/ecg.js","js/ecglearn.js","js/ecgpage.js","js/faces.js","js/games2.js","js/heart3.js","js/install.js","js/iso.js","js/lab.js","js/look.js","js/maps.js","js/micro.js","js/nervepage.js","js/offline.js","js/patient.js","js/proc3d.js","js/quiz.js","js/school.js","js/shift.js","js/sim.js","js/slides.js","js/study.js","js/tissuepage.js","js/tree.js","js/viewer.js","js/views.js","js/ward.js","lib/OrbitControls.js","lib/meshopt_decoder.module.js","lib/three.module.min.js","manifest.webmanifest"];
const same=u=>new URL(u).origin===location.origin;
const font=u=>/fonts\.(googleapis|gstatic)\.com/.test(u);
const fresh=(c,r)=>{fetch(r,{cache:'no-store'}).then(res=>{if(res&&res.ok)c.put(r,res)}).catch(()=>{})};
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(C);
  await Promise.all(CORE.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(f,r)).catch(()=>{})));
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==C)await caches.delete(k);
  await self.clients.claim()})())});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method!=='GET'||!(same(r.url)||font(r.url)))return;
  const p=same(r.url)?new URL(r.url).pathname:'';
  if(/files\.json$/.test(p))return; // always the live list, so new lessons are noticed
  e.respondWith((async()=>{
    const c=await caches.open(C);
    const hit=await c.match(r,{ignoreSearch:true});
    if(hit){if(/\.(html|js|css)$/.test(p)||p.endsWith('/'))fresh(c,r);return hit}
    try{const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}
    catch(err){
      if(r.mode==='navigate'){const home=await c.match('index.html')||await c.match('./');if(home)return home}
      throw err}})())});
