// Guarda o app e as vozes no aparelho. O modelo de fala é guardado pela própria página (ouvido.js).
const V = 'prosa-app-1', VOZ = 'prosa-vozes-1';
const APP = ['./', 'index.html', 'fontes.css', 'estilo.css', 'app.js', 'online.js', 'cerebro.js', 'gente.js', 'ouvido.js', 'ouvido-worker.js', 'mic.js', 'fala-es.js', 'fala-en.js', 'lib/sherpa.js', 'lib/sherpa-asr.js', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(APP.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('prosa-app-') && k !== V) || (k.startsWith('prosa-vozes-') && k !== VOZ)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/modelo/')) return;
  if (u.pathname.includes('/audio/')) return e.respondWith(caches.open(VOZ).then(async c => (await c.match(u.pathname)) || fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(u.pathname, r.clone())); return r; })));
  // com internet, a versão nova; sem internet ou rede lenta, a guardada
  e.respondWith(caches.open(V).then(async c => { const g = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('index.html')); const rede = fetch(u.href, { cache: 'no-cache' }).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; }); if (!g) return rede; rede.catch(() => {}); return Promise.race([rede.catch(() => g), new Promise(r => setTimeout(() => r(g), 2500))]); }));
});
