self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(caches.open('money').then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request))))});
self.addEventListener('install',e=>e.waitUntil(caches.open('money').then(c=>c.addAll(['./index.html','./manifest.json']))));
