// Cache-first service worker so the games keep working offline after one visit.
const CACHE = 'chaupal-v2';
const FILES = ['./', 'index.html', 'css/style.css', 'js/main.js', 'js/lib.js', 'js/art.js', 'js/fx.js',
  'js/games/chaturanga.js', 'js/games/gyanchaupar.js', 'js/games/chausar.js', 'js/games/ashtachamma.js',
  'js/games/pallanguzhi.js', 'js/games/aadupuli.js', 'icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    if (res.ok && (new URL(e.request.url).origin === location.origin || e.request.url.includes('fonts.g'))) {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match('index.html'))));
});
