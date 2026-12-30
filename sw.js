// Cache only a public, contact-free app shell. User form values and arbitrary requests never enter Cache Storage.
const VERSION='first-canopy-shell-v3';
const SHELL=['./','./index.html','./styles.css','./app.js','./mobile.js','./plan-store.js','./model.js','./config.js','./manifest.webmanifest','./assets/logo-green-gold.webp','./assets/logo-mark.webp','./assets/hero-gathering.webp','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable-512.png','./assets/apple-touch-icon.png'];
const shellPaths=new Set(SHELL.map(path=>new URL(path,self.registration.scope).pathname));
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(SHELL))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('first-canopy-shell-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(request.mode==='navigate'){if(url.pathname!==scope.pathname&&url.pathname!==new URL('./index.html',scope).pathname)return;event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(VERSION).then(cache=>cache.put(new URL('./index.html',scope).href,copy));}return response;}).catch(()=>caches.match(new URL('./index.html',scope).href)));return;}
 if(!shellPaths.has(url.pathname)||url.search)return;event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
});
