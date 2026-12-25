const CACHE_NAME = "kh-portfolio-v14";

const CORE_ASSETS = [
    "./",
    "./index.html",
    "./about.html",
    "./story.html",
    "./skills.html",
    "./myworks.html",
    "./media.htm",
    "./settings.html",
    "./style.css",
    "./about.css",
    "./java.js",
    "./i18n.js",
    "./cms-data.js",
    "./cms.js",
    "./hero3d.js",
    "./manifest.json",
    "./cv.pdf",
    "./favicon.svg",
    "./icon-192.png",
    "./icon-512.png",
    "./apple-touch-icon.png",
    "./batman-logo.svg",
    "./profile.jpg",
    "./work-portfolio.jpeg"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET" || !event.request.url.startsWith(self.location.origin)) {
        return;
    }

    event.respondWith(
        caches.match(event.request).then((cached) => {
            const fetchPromise = fetch(event.request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.ok) {
                        const clone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                    }
                    return networkResponse;
                })
                .catch(() => cached);

            return cached || fetchPromise;
        })
    );
});
