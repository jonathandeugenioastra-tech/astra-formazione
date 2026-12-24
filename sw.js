/* Astra Academy si è trasferita: questo file chiude la vecchia copia offline di Academy e non tocca quelle degli altri siti. © 2026 dr. Jonathan D'Eugenio */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const k = await caches.keys();
  await Promise.all(k.filter(n => n.startsWith('astra-v')).map(n => caches.delete(n)));
  const finestre = (await self.clients.matchAll({ type: 'window' })).filter(c => new URL(c.url).pathname.startsWith('/astra-formazione/'));
  await self.registration.unregister();
  await Promise.all(finestre.map(c => c.navigate(c.url).catch(() => {})));
})()));
