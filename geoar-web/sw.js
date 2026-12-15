// Caches the app shell so it opens offline (map tiles still need a connection).
const C='geoar-v1',F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&/cdnjs|fonts\.(googleapis|gstatic)/.test(e.request.url)){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res})))});
