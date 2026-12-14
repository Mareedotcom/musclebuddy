// MuscleBuddy: delovanje brez interneta. Najprej poskusi omrežje (da dobiš posodobitve), sicer vzame shranjeno kopijo.
const CACHE = 'musclebuddy-v25';
const FILES = ['./', 'index.html', 'app.js', 'style.css', 'data/exercises.js', 'data/body.js', 'manifest.json', 'icon.png', 'icon-512.png', 'icon.svg', 'cloud.js', 'i18n.js', 'privacy.html', 'tips.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url); if (u.origin !== location.origin && u.hostname !== 'cdn.jsdelivr.net') return; // podatkov iz oblaka ne shranjujemo
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
