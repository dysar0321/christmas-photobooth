const C='xmas-booth-v2-simbang-gabi';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','frames/cranberry.png','frames/evergreen.png','frames/noche-buena.png','frames/starry-night.png','frames/simbang-gabi-1.png','frames/simbang-gabi-2.png','frames/simbang-gabi-3.png','frames/simbang-gabi-4.png','frames/simbang-gabi-5.png','frames/simbang-gabi-6.png','frames/simbang-gabi-7.png','frames/simbang-gabi-8.png','frames/simbang-gabi-9.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
