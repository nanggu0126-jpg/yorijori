// 인터넷이 되면 최신 파일을, 안 되면 저장해 둔 파일을 보여 준다
const C='yorijori-v2',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yorijori-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,b)))}return a})
    .catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?caches.match('./'):Response.error())));
});
