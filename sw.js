const CACHE="shh-diary-v5";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll([".","index.html","styles.css","app.js","manifest.webmanifest","icon-192.png","mascot.png"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("api.github.com"))return;e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
