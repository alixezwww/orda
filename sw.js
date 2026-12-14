// Service Worker: сохраняет файлы приложения в телефоне,
// чтобы при повторном открытии оно работало без интернета.
var CACHE = 'orda-v8';
var FILES = ['./', 'index.html', 'style.css?v=7', 'data.js?v=7', 'quiz.js?v=7', 'ui.js?v=7', 'manifest.json'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
});
self.addEventListener('activate', function (e) {
  // удаляем старые версии кэша
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
});
// Сначала пробуем сеть (свежие данные), если интернета нет — берём из кэша
self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request).then(function (r) {
    var copy = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
