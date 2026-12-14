// MuscleBuddy: delovanje brez interneta. Najprej poskusi omrežje (da dobiš posodobitve), sicer vzame shranjeno kopijo.
// Slike vaj se shranijo v ločen predpomnilnik, da so vidne tudi brez signala.
const CACHE = 'musclebuddy-v26';
const IMGC = 'musclebuddy-img-v1';
const FILES = ['./', 'index.html', 'app.js', 'style.css', 'data/exercises.js', 'data/body.js', 'manifest.json', 'icon.png', 'icon-512.png', 'icon.svg', 'cloud.js', 'i18n.js', 'privacy.html', 'tips.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== IMGC).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.hostname === 'raw.githubusercontent.com') { // slike vaj: najprej shranjena kopija
    e.respondWith(caches.open(IMGC).then(c => c.match(u.href).then(hit => hit || fetch(u.href, { mode: 'cors' })
      .then(r => { if (r.ok) c.put(u.href, r.clone()); return r; }).catch(() => fetch(e.request)))));
    return;
  }
  if (u.origin !== location.origin && u.hostname !== 'cdn.jsdelivr.net') return; // podatkov iz oblaka ne shranjujemo
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
