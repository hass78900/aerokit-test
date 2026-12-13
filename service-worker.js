// Retirement-only replacement for the old cache-first worker.
// Intentionally no fetch handler: normal requests go to the network/browser.
self.addEventListener('install', function (event) {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try { await self.clients.claim(); } catch (_) {}
    try {
      const names = await caches.keys();
      await Promise.all(names.map(function (name) { return caches.delete(name); }));
    } catch (_) {}
    await self.registration.unregister();
  })());
});
