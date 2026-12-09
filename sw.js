// הדרך שלי — Service Worker
// קבצי האפליקציה: קודם רשת (כדי שעדכונים יגיעו), ובלי רשת — מהמטמון.
// שירותים חיצוניים (מזג אוויר, מפות): לא נשמרים במטמון בכלל, כדי שהמידע תמיד יהיה עדכני.
const CACHE='derech-sheli-v10';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return; // לא נוגעים בבקשות חיצוניות

  e.respondWith(
    fetch(req,{cache:'no-cache'}).then(res=>{
      if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
      return res;
    }).catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||caches.match('./index.html')))
  );
});
