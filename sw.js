const CACHE='saarati-shell-22';
const modules=['app','auth','firestore'].map(x=>'https://www.gstatic.com/firebasejs/13.4.0/firebase-'+x+'.js');
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./cloud.js','./icon.png','./manifest.webmanifest',...modules])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===self.location.origin||u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(e.request)|| (e.request.mode==='navigate'?await c.match('./index.html'):Response.error())}));});
