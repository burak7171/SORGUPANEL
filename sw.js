const C='tpic-v2',LIB='https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js';
const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',LIB];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tpic-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* kendi dosyalarımız: önce internet, yoksa önbellek. Dış kütüphane: önce önbellek */
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const own=new URL(r.url).origin===location.origin;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(r);
    if(!own&&hit)return hit;
    try{const n=await fetch(r,own?{cache:'no-cache'}:undefined);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}
    catch(x){if(hit)return hit;throw x}
  }));
});
