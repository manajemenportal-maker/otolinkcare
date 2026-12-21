'use strict';

// Deploy di URL persis tempat worker OtoLink Care sebelumnya didaftarkan.
// Worker ini tidak menangani fetch, tidak memuat ulang tab, dan tidak menghapus cache situs lain.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.registration.unregister());
});
