// PhotoFlow celular - cache só do "casco" do app (HTML, ícones). Os dados NUNCA passam por aqui.
const V = 'pf-mobile-v12';   // PF-MOBILE-V5   // PF-MOBILE-MENU-V2: sem cache HTTP do GitHub Pages
//    // PF-MOBILE-MENU-V1:   // PF-MOBILE-V2   // PF-MOBILE-V6 (cache v8)
const CASCO = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CASCO.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // Google (dados) e outros: direto na rede
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});


// PF-MOBILE-V9: avisos (push). O iPhone exige mostrar uma notificacao a cada push recebido.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { corpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || 'PhotoFlow', { body: d.corpo || '', icon: './icon-192.png', badge: './icon-192.png', tag: d.tag || undefined }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { for (const c of l) { if ('focus' in c) return c.focus(); } return self.clients.openWindow('./'); }));
});
