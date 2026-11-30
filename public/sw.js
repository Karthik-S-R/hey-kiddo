'use strict';

const CACHE_NAME = 'hey-kiddo-shell-v2';
const AUDIO_CACHE_NAME = 'hey-kiddo-audio-v1';

const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/manifest.json',
  '/icons/icon-192.svg',
  '/icons/icon-512.svg'
];

const AUDIO_LANGUAGES = ['en-IN', 'hi-IN', 'kn-IN', 'ta-IN', 'te-IN', 'ml-IN'];
const AUDIO_IDS = [
  'digital_arrest',
  'delivery_otp',
  'bank_kyc',
  'electricity_anydesk',
  'upi_qr',
  'ai_relative',
  'medicine_pin',
  'phishing_link',
  'fallback_scam',
  'fallback_safe'
];

const AUDIO_ASSETS = AUDIO_LANGUAGES.flatMap((lang) =>
  AUDIO_IDS.map((id) => `/audio/${lang}/${id}.mp3`)
);

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_ASSETS)),
      caches
        .open(AUDIO_CACHE_NAME)
        .then((cache) => Promise.allSettled(AUDIO_ASSETS.map((url) => cache.add(url))))
    ])
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const validCaches = new Set([CACHE_NAME, AUDIO_CACHE_NAME]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !validCaches.has(key))
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) {
    return;
  }

  if (url.pathname.startsWith('/audio/')) {
    event.respondWith(
      caches.match(request).then((cachedAudio) => {
        if (cachedAudio) {
          return cachedAudio;
        }
        return fetch(request)
          .then((networkResponse) => {
            if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
              return networkResponse;
            }
            const copy = networkResponse.clone();
            caches.open(AUDIO_CACHE_NAME).then((cache) => cache.put(request, copy));
            return networkResponse;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline audio unavailable' }));
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(request)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return networkResponse;
        })
        .catch(() => caches.match('/index.html'));
    })
  );
});
