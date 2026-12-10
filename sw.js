/* Study Master 6.1.0 — increment VERSION on every release. */
const VERSION='study-master-6.1.0';
const SCOPE=new URL(self.registration.scope);
const ASSETS=['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
const URLS=ASSETS.map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(VERSION);await cache.addAll(URLS.map(url=>new Request(url,{cache:'reload'})));})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('study-master-')&&k!==VERSION)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data?.type==='APPLY_UPDATE')e.waitUntil(self.skipWaiting())});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==SCOPE.origin)return;
 if(r.mode==='navigate'&&(u.pathname===SCOPE.pathname||u.pathname===new URL('index.html',SCOPE).pathname)){e.respondWith((async()=>{const c=await caches.open(VERSION);return await c.match(URLS[0])||fetch(r)})());return;}
 if(URLS.includes(u.href))e.respondWith((async()=>{const c=await caches.open(VERSION);return await c.match(u.href)||fetch(r)})());
});
