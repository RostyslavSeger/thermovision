const CACHE_NAME = 'thermovision-v1';
const urlsToCache = [
  '/thermovision/',
  '/thermovision/index.html',
  '/thermovision/manifest.json',
  '/thermovision/app.js',
  '/thermovision/pro-suite.js',
  '/thermovision/pro-lang.js',
  '/thermovision/pro-lang-ext.js',
  '/thermovision/icon-192.png',
  '/thermovision/icon-512.png'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(urlsToCache);
    }).catch(function(e) { console.log('SW cache error:', e); })
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.filter(function(cn) { return cn !== CACHE_NAME; })
                  .map(function(cn) { return caches.delete(cn); })
      );
    })
  );
});
