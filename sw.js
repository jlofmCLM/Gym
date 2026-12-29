// Con conexión usa la versión nueva; sin ella, la guardada.
const CACHE='bulking-v4',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','fondo.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),mine=url.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(!mine&&!font)return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r});
  const saved=()=>caches.match(e.request,{ignoreSearch:mine});
  e.respondWith(font?saved().then(r=>r||net()):net().catch(saved));
});
