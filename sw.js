// Offline cache so the learning content works without internet.
const CACHE = 'immy-v14';
const ASSETS = [
  './', './index.html', './css/fonts.css', './css/styles.css',
  './assets/fonts/lexend-normal-latin.woff2', './assets/fonts/lexend-normal-latin-ext.woff2',
  './assets/fonts/fraunces-normal-latin.woff2', './assets/fonts/fraunces-normal-latin-ext.woff2',
  './assets/fonts/fraunces-italic-latin.woff2', './assets/fonts/fraunces-italic-latin-ext.woff2', './manifest.webmanifest', './assets/icon.svg', './assets/logo-wordmark.svg',
  './js/config.js', './js/icons.js', './js/app.js', './js/community.js', './js/safety.js', './js/tracker.js',
  './js/data/content.js', './js/data/states.js', './js/data/money.js',
  './js/data/schools.js', './js/data/doctors.js', './js/data/letters.js',
  './js/views/schools.js', './js/views/doctors.js', './js/views/letters.js',
  './js/views/tracker.js', './js/views/partners.js', './js/views/moderation.js', './js/views/story-editor.js', './js/views/legal.js',
  './js/i18n/i18n.js', './js/i18n/es-data.js', './js/i18n/es-data-help.js', './js/i18n/es-ui.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
