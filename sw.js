const V='ehliyet-c9d57445d0',v='?v=c9d57445d0',L=['./','style.css'+v,'kilit.js'+v,'app.js'+v,'paket.bin'+v,'manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('ehliyet-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return; // filmler doğrudan yayınevinden gelir
if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')));else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
