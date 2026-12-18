/* Bin – service worker: works offline, updates quietly in the background.
   Bump CACHE when you change any file so phones pick up the new version. */
var CACHE = 'bin-v5';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
             'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

/* Stale-while-revalidate: show the cached copy instantly, refresh it for next time */
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET') return;
  /* Version checks and Refresh must always go to the network */
  if (e.request.cache === 'no-store' || /sw\.js$/.test(new URL(e.request.url).pathname)) return;
  e.respondWith(caches.open(CACHE).then(function(cache){
    return cache.match(e.request, {ignoreSearch: true}).then(function(hit){
      var net = fetch(e.request).then(function(res){
        if (res && res.ok) cache.put(e.request, res.clone());
        return res;
      }).catch(function(){ return hit || cache.match('index.html'); });
      return hit || net;
    });
  }));
});
