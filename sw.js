/* Service worker — Life Organizer 2027 (Sherly Labs)
   Membuat aplikasi tetap bisa dibuka tanpa internet setelah kunjungan pertama. */
const VERSI = "lo2027-v4-en";
const INTI = ["./", "./index.html", "./en.js", "./manifest.json", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-192-maskable.png", "./icons/icon-512-maskable.png",
  "./icons/icon-maskable-192.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-64.png", "./icons/logo-header.png", "./icons/logo-flat-diamond.png", "./audio/daftar.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Halaman: coba internet dulu (supaya update terbaru masuk), kalau offline pakai cache
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSI).then(x => x.put("./index.html", c)); return r; }).catch(() => caches.match("./index.html")));
    return;
  }
  // Audio panduan: simpan setelah diputar sekali (file utuh, tanpa permintaan Range)
  if (url.pathname.includes("/audio/")) {
    e.respondWith(caches.match(req.url).then(hit => hit || fetch(req.url).then(r => { if (r.ok && r.status === 200) { const c = r.clone(); caches.open(VERSI).then(x => x.put(req.url, c)); } return r; })));
    return;
  }
  // Font Google & file lain: cache dulu, lalu perbarui di belakang
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(VERSI).then(x => x.put(req, c)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});

// Klik notifikasi: buka aplikasi
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(list => list.length ? list[0].focus() : self.clients.openWindow("./")));
});
