const CACHE = 'urbanson-v1';
const ARCHIVOS = [
  '/inicio.html', '/rutas.html', '/horarios.html',
  '/analisis.html', '/reportes.html',
  '/css/bootstrap.min.css', '/js/bootstrap.bundle.min.js',
  '/js/rutas_data.js', '/datos/horarios_reales.js', '/datos/resultados.js',
  '/img/logo.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
