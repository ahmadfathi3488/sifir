/* S.I.F.I.R service worker: app boleh dibuka tanpa internet.
 * Setiap kali fail app dikemaskini, tukar nombor VERSI di bawah. */
const VERSI = 'sifir-v1.4.0';
const FAIL = ['./', 'index.html', 'style.css', 'app.js', 'muzik.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'ejen-pasukan.jpg', 'badan-faiqa.webp', 'badan-kuning.webp', 'badan-merah.webp', 'badan-hijau.webp', 'badan-biru.webp', 'badan-oren.webp', 'av-faiqa.webp', 'av-kuning.webp', 'av-merah.webp', 'av-hijau.webp', 'av-biru.webp', 'av-oren.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FAIL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // panggilan API (POST) terus ke internet
  const url = new URL(req.url);
  if (url.hostname.includes('script.google')) return;
  // Font Google: simpan selepas kali pertama
  if (url.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(VERSI).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  // Fail app: guna simpanan dulu, kemaskini di belakang
  e.respondWith(caches.open(VERSI).then(c => c.match(req, { ignoreSearch: true }).then(hit => {
    const baru = fetch(req).then(res => { if (res.ok && url.origin === location.origin) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || baru;
  })));
});
