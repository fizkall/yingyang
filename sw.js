/* Yin ve Yang Çalıştayı — service worker
   Strateji: aynı alan adındaki her şey için önce ağ, ağ yoksa önbellek.
   Firebase / Google istekleri hiç önbelleğe alınmaz. */
const CACHE = "yvycal27-v1";
const CORE = ["/", "/index.html", "/moderator.html", "/akas.html", "/404.html",
  "/assets/css/style.css", "/assets/js/config.js", "/assets/js/main.js",
  "/assets/img/logo-400.webp", "/assets/img/hero-swirl.webp", "/assets/img/hero-swirl-sm.webp", "/favicon-32.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; // Firebase, fontlar vb. tarayıcıya kalsın
  if (url.pathname.startsWith("/admin")) return; // admin her zaman canlı
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(r => r || (req.mode === "navigate" ? caches.match("/index.html") : undefined)))
  );
});
