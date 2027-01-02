// Cache seluruh berkas game supaya bisa dibuka tanpa jaringan.
// Naikkan CACHE setiap deploy, kalau tidak pemain akan terus memakai versi lama.
const CACHE = 'hirup-v67';
const ASSETS = [
  '/', '/main', '/manifest.json',
  '/assets/three.min.js', '/assets/bangunan.js', '/assets/GLTFLoader.js', '/assets/sampah-berserakan.glb', '/assets/peta-edit.js', '/assets/site.css',
  '/assets/icon-192.png', '/assets/icon-512.png', '/assets/apple-touch-icon.png', '/assets/keyart-judul.png', '/assets/logo-hirup.png',
  '/kredit.html', '/devlog/', '/devlog/2026-12-kenapa-cuma-satu-file.html'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  // satu berkas hilang tidak boleh membatalkan seluruh instalasi
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(a => c.add(a)))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const sameOrigin = new URL(e.request.url).origin === location.origin;
  if (!sameOrigin) return;
  // sinkron: /api/ tidak boleh diambil dari cache
  if (new URL(e.request.url).pathname.split('/')[1] === 'api') return;
  // peta hasil editor: ambil dari jaringan dulu supaya perubahan langsung terlihat
  if (e.request.url.endsWith('/assets/peta-edit.js')) {
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit =>
      hit || fetch(e.request).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      }).catch(() =>
        e.request.mode === 'navigate' ? caches.match('/main') : Response.error()
      )
    )
  );
});
