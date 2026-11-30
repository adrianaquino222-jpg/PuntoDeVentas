/* Service worker mínimo: hace que el navegador permita instalar la página como app.
   No guarda nada en caché: siempre carga la versión más reciente de GitHub. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => { /* sin caché */ });
