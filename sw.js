/* network first, fall back to the saved copy when offline */
const C = "studio-v10";
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/prompter/")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(C).then((k) => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request).then((m) => m || caches.match("./"))));
});
