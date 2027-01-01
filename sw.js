const K='kutun-54-mydi52c0',L=['./','p/','index.html','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(L)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(new Promise(son=>{let bitti=0;const ver=x=>{if(!bitti&&x){bitti=1;son(x)}},eski=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'));
const t=setTimeout(()=>eski().then(ver),4000);fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(K).then(c=>c.put(r,k))}clearTimeout(t);ver(x)}).catch(()=>{clearTimeout(t);eski().then(x=>ver(x||Response.error()))})}))});
