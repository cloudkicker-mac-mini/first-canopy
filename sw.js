// Public app files only. No form values or request packets enter Cache Storage.
const VERSION='first-canopy-shell-dev-v4';
const SHELL=['./','./index.html','./styles.css','./app.js','./mobile.js','./plan-store.js','./model.js','./layout.js','./config.js','./inquiry.js','./manifest.webmanifest','./assets/logo-green-gold.webp','./assets/logo-mark.webp','./assets/hero-gathering.webp','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable-512.png','./assets/apple-touch-icon.png'];
const shellPaths=new Set(SHELL.map(path=>new URL(path,self.registration.scope).pathname));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 // Bypass HTTP caches: an atomic shell must contain this release, not stale bytes.
 await cache.addAll(SHELL.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Retain recent shells so already-open tabs can still load their own modules.
 const own=(await caches.keys()).filter(k=>k.startsWith('first-canopy-shell-'));
 await Promise.all(own.filter(k=>k!==VERSION).slice(0,-2).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
 if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(request.mode==='navigate'){
  if(url.pathname!==scope.pathname&&url.pathname!==new URL('./index.html',scope).pathname)return;
  // Each release's cached HTML stays paired with its complete precached graph.
  event.respondWith(fetch(new Request(request,{cache:'no-store'})).catch(()=>caches.open(VERSION).then(c=>c.match(new URL('./index.html',scope).href))));return;
 }
 const isOldImmutable=/\.[a-f0-9]{12}\.(?:js|css|png|webp|jpg|jpeg|svg|woff2?)$/.test(url.pathname);
 const isManifest=url.pathname===new URL('./manifest.webmanifest',scope).pathname;
 if((!shellPaths.has(url.pathname)&&!isOldImmutable)||(url.search&&!isManifest))return;
 event.respondWith(caches.match(request,{ignoreSearch:isManifest}).then(cached=>cached||fetch(request)));
});
