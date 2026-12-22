/* AI 管理中心：只快取畫面程式，不快取專案資料 */
const C='aihub-v0.12.0',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('aihub-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});const hit=await c.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'?await c.match('./'):null);if(!hit)return net;return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))])})())});
