// Service worker mínimo: cachea el "cascarón" de la app para que abra
// más rápido y funcione aunque no haya internet (el mapa y las rutas
// reales sí necesitan conexión, pero la app en sí abrirá igual).
const CACHE_NAME = 'groove-meter-v2';
const SHELL_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Solo maneja peticiones a nuestro propio origen (el cascarón de la app).
  // Todo lo demás (mapas, rutas, fuentes) va directo a la red, normal.
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
