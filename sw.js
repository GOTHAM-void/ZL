// Network first, so a new deploy shows up at once; cache is used only when offline.
const CACHE = "zl-shell-v1";
const HOSTS = [self.location.host, "cdn.jsdelivr.net", "cdn.tailwindcss.com", "cdnjs.cloudflare.com",
  "www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.add("./")));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || !HOSTS.includes(url.host)) return;
  const key = req.mode === "navigate" ? "./" : req;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok || res.type === "opaque") {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(key, copy));
      }
      return res;
    }).catch(() => caches.match(key).then((hit) => hit || Response.error()))
  );
});
