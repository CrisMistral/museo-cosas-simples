/* Hace que la app funcione sin conexión.
   - Lo esencial (página, preguntas, iconos) se guarda al instalar.
   - Las imágenes de las obras y las letras se guardan según se ven.
   - La página y las preguntas se piden primero a internet, para que los cambios se vean pronto; si no hay conexión, se usa la copia.
   Si cambias algo de la app, sube el número de VERSION. */
const VERSION = 'v4';
const NUCLEO = 'nucleo-' + VERSION;
const IMAGENES = 'imagenes';
const FUENTES = 'fuentes';
const BASICOS = ['./', 'index.html', 'manifest.webmanifest', 'datos/preguntas.json', 'iconos/icono-16.png', 'iconos/icono-32.png', 'iconos/icono-48.png', 'iconos/icono-180.png', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/pantufla.png', 'favicon.ico'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NUCLEO).then(function (c) { return c.addAll(BASICOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('nucleo-') === 0 && k !== NUCLEO; }).map(function (k) { return caches.delete(k); }));
  }).then(function () {
    // los iconos y el logo se piden primero a la copia guardada: se tiran las viejas para que se vea el cambio
    return caches.open(IMAGENES).then(function (c) { return c.keys().then(function (rs) {
      return Promise.all(rs.filter(function (r) { return /\/(iconos\/icono|iconos\/pantufla|favicon)/.test(new URL(r.url).pathname); }).map(function (r) { return c.delete(r); }));
    }); });
  }).then(function () { return self.clients.claim(); }));
});
function guardarYDevolver(nombre, req, res) {
  if (res && (res.ok || res.type === 'opaque')) { var copia = res.clone(); caches.open(nombre).then(function (c) { c.put(req, copia); }); }
  return res;
}
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var url = new URL(req.url), propio = url.origin === self.location.origin;
  var esFuente = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!propio && !esFuente) return;   // los visores de Instagram y TikTok no se tocan
  if (esFuente || /\.(jpe?g|png|webp|svg|gif)$/i.test(url.pathname)) {
    var nombre = esFuente ? FUENTES : IMAGENES;
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) { return guardarYDevolver(nombre, req, res); });
    }));
    return;
  }
  e.respondWith(fetch(req).then(function (res) { return guardarYDevolver(NUCLEO, req, res); }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()); });
  }));
});
