const CACHE='sppu-study-shell-v1';
const SHELL=['./index.html','./style.css','./app.js','./manifest.webmanifest','./assets/background.webp','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)));});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const name of await caches.keys()){if(name.startsWith('sppu-study-shell-')&&name!==CACHE)await caches.delete(name);}await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
const index=new URL('./index.html',self.location.href).href;
if(req.mode==='navigate'){event.respondWith((async()=>{try{const res=await fetch(req);if(res.ok)return res;}catch{}return (await caches.match(index))||Response.error();})());return;}
const known=SHELL.some(path=>new URL(path,self.location.href).href===req.url);
if(known)event.respondWith((async()=>{const hit=await caches.match(req);return hit||fetch(req);})());});
