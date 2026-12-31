/* Service worker Pinkan: tampilan dibuka dari perangkat, lalu diperbarui di latar belakang.
   Data (login, foto, simpan) selalu langsung ke Apps Script dan tidak pernah disimpan di sini. */
const CACHE = 'pinkan-v1';
const BERKAS = ['./', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(BERKAS.map(b => new Request(b, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('pinkan-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const kunci = r.mode === 'navigate' ? new URL('./', self.registration.scope).href : u.origin + u.pathname;
  const segar = perbarui(kunci);
  e.waitUntil(segar.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(kunci)).then(ada => ada || segar));
});

async function perbarui(kunci) {
  const c = await caches.open(CACHE), lama = await c.match(kunci);
  const baru = await fetch(kunci, { cache: 'no-cache' });
  if (!baru.ok) return baru;
  const salinan = baru.clone(), teks = lama && /(\/|\.js)$/.test(kunci) ? await baru.clone().text() : null;
  const berubah = teks !== null && teks !== await lama.text();
  await c.put(kunci, salinan);
  if (berubah) (await self.clients.matchAll()).forEach(k => k.postMessage('versi-baru'));
  return baru;
}
