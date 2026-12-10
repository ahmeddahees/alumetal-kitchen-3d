// Service worker v48.2.3 - auto-update: network-first for the page so a new GitHub Pages deploy shows up as soon as the phone is online.
// Cache Storage is cleared on update; localStorage (projects, draft, price list) is NOT touched by this worker, so entered data is preserved.
const CACHE='alumetal-kitchen-v48.2.3';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING'){self.skipWaiting();}});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  // Page navigations: try the network first (fresh deploy), fall back to cache offline.
  if(e.request.mode==='navigate'||e.request.destination==='document'){
    e.respondWith(fetch(e.request).then(res=>{const c=res.clone();caches.open(CACHE).then(cc=>cc.put('./index.html',c));return res;}).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(CACHE).then(cc=>cc.put(e.request,c));return res;}).catch(()=>caches.match('./index.html'))));
});
