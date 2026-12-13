// Seon Study Room - PWA Service Worker (Offline Cache + OS Notifications + Push)
const CACHE_NAME = 'seon-study-v18';
const STATIC_ASSETS = [
  './',
  './index.html',
  './quotes-500.js',
  './app.js',
  './firebase-sync.js',
  './styles.css',
  './audio.js',
  './manifest.json',
  './assets/jinx.jpg',
  './assets/max.jpg',
  './assets/spidey.png'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // Never intercept non-GET, API calls, or cross-origin Firebase / CDN traffic
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // Network-first with cache fallback so deployments update immediately while working offline
  e.respondWith(
    fetch(e.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(e.request, { ignoreSearch: true }).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (e.request.mode === 'navigate') return caches.match('./index.html');
        });
      })
  );
});

// Handle Web Push payloads when delivered in background
self.addEventListener('push', (e) => {
  let payload = {
    title: 'Seon Study Room',
    body: 'Time to check in on your study sanctuary!',
    icon: './assets/jinx.jpg',
    badge: './assets/jinx.jpg',
    data: { view: 'schedule' }
  };

  if (e.data) {
    try {
      const json = e.data.json();
      payload = Object.assign(payload, json);
    } catch (_) {
      const txt = e.data.text();
      if (txt) payload.body = txt;
    }
  }

  e.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: payload.icon || './assets/jinx.jpg',
      badge: payload.badge || './assets/jinx.jpg',
      tag: payload.tag || 'seon-study-alert',
      renotify: true,
      vibrate: [180, 80, 180],
      data: payload.data || { view: 'schedule' }
    })
  );
});

// Handle OS notification click on Windows & Android
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const targetView = e.notification?.data?.view || 'schedule';
  const targetUrl = new URL('./#' + targetView, self.location.origin).href;

  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.startsWith(self.location.origin) && 'focus' in client) {
          client.postMessage({ type: 'NAVIGATE_VIEW', view: targetView });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
