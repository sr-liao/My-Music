const cacheName = 'my-music-pc-shell-v1';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(['/', '/manifest.webmanifest', '/media/icon-192.png', '/media/icon-512.png'])));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key.startsWith('my-music-pc-shell-') && key !== cacheName)
      .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== 'GET') return;
  const navigation = event.request.mode === 'navigate';
  if (!navigation && !/^\/(assets|media)\//.test(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const response = await fetch(event.request);
      if (response.ok) await cache.put(navigation ? '/' : event.request, response.clone());
      return response;
    } catch {
      return (await cache.match(navigation ? '/' : event.request)) || Response.error();
    }
  })());
});
