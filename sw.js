// Conserva el regalo en el teléfono para abrirlo sin internet. Solo guarda archivos cifrados y la página vacía.
const CAJA = 'regalo-69878dc254', BASE = ['./', 'd/indice.bin'];
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('regalo-') && n !== CAJA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (Array.isArray(e.data)) e.waitUntil(caches.open(CAJA).then(async c => { for (const u of e.data) if (!await c.match(u)) await c.add(u).catch(() => {}); })); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fijo = u.pathname.includes('/d/') && !u.pathname.endsWith('indice.bin');
  const red = () => fetch(fijo ? e.request : new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })).then(r => { if (r.ok) { const k = r.clone(); caches.open(CAJA).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(fijo ? caches.match(e.request).then(r => r || red()) : red().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
