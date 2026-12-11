/* ميزان | Mizan service worker: network first, cache fallback for offline use */
const C='mizan-2.5.3-b11';
const CORE=['./','index.html','privacy.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(fetch(q).then(r=>{if(r.ok&&r.type==='basic'){const cp=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,cp)))}return r})
 .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('./',{ignoreSearch:true}):Response.error()))))});
