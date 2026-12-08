// מפתח — © 2026 Guy Huri (גיא חורי). All rights reserved. Proprietary — see LICENSE.
const C='mafteach-v3';
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method==='POST'&&u.pathname.endsWith('/share-target')){e.respondWith((async()=>{
 const fd=await e.request.formData();const rec={files:fd.getAll('files').filter(f=>f&&typeof f!=='string'),text:fd.get('text')||'',url:fd.get('url')||'',title:fd.get('title')||''};
 const db=await new Promise((ok,no)=>{const r=indexedDB.open('mafteach-share',1);r.onupgradeneeded=()=>r.result.createObjectStore('x');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 await new Promise((ok,no)=>{const t=db.transaction('x','readwrite');t.objectStore('x').put(rec,'last');t.oncomplete=ok;t.onerror=()=>no(t.error)});
 return Response.redirect(u.pathname.replace(/share-target$/,'')+'?shared=1',303)})())}});
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'||new URL(r.url).origin===location.origin){e.respondWith(fetch(r,{cache:'no-store'}).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r)));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x})))});
