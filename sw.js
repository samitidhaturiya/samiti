// समिति ऐप: होम स्क्रीन के लिए। हमेशा नया वर्ज़न पहले, इंटरनेट न हो तो पिछला।
const CACHE = "samiti-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const c = r.clone();
      caches.open(CACHE).then(x => x.put(e.request, c));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
