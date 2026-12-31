const CACHE = 'albair-v12';
const ASSETS = ['./', './index.html', './icon.svg', './icon-180.png', './icon-512.png', './manifest.webmanifest'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// the page itself is network-first, so a new build reaches a phone that has
// already opened the app; the icons and manifest are cache-first because they
// almost never change. Both fall back to the cache when the network is gone.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // never touch anything that is not this app: the sync server must answer live
  // every time, or a phone would keep reading yesterday's copy of the clinic
  let origin = '';
  try { origin = new URL(e.request.url).origin; } catch (_) { return; }
  if (origin !== self.location.origin) return;
  const isPage = e.request.mode === 'navigate' || e.request.destination === 'document';
  if (isPage) {
    e.respondWith(
      fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
