// İnternet yokken de açılsın. Önce ağ denenir ki güncelleme beklemesin; ağ yoksa son kopya.
const DEPO = 'fisler-sayfa';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(DEPO).then(c => c.addAll(['./', 'uygulama.js', 'manifest.webmanifest', 'simge-180.png'])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const kopya = r.clone(); e.waitUntil(caches.open(DEPO).then(c => c.put(e.request, kopya))); }
    return r;
  }).catch(async () => await caches.match(e.request) ?? Response.error()));
});
