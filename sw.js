// Deutsch Wortschatz service worker.
// Strategy: stale-while-revalidate for the app shell (HTML/JS/CSS):
// a new tab (Ctrl+click) opens instantly from cache instead of
// re-downloading ~3MB of JS/CSS every time (Alamin, 2026-12-27 --
// network-first made every new tab reload slowly). The fresh copy is
// fetched in the background and used from the next tab/launch, and
// each deploy bumps VERSION so install precaches the new shell.
// Images/fonts/Firebase CDN modules: stale-while-revalidate too.
// API calls, Firebase and auth are never cached.
const VERSION = "dw-v107";
const SHELL_CACHE = VERSION + "-shell";
const RUNTIME_CACHE = VERSION + "-runtime";

const PRECACHE = [
  "/",
  "/index.html",
  "/js/woerterbuch.js",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/css/styles.css",
  "/firebase-config.js",
  "/js/pwa.js",
  "/js/api-base.js",
  "/js/assets.js",
  "/js/auth.js",
  "/js/books.js",
  "/js/allango-media.js",
  "/js/allango-hotspots.js",
  "/js/bildwoerterbuch-hotspots.js",
  "/js/shared-books.js",
  "/js/social.js",
  "/js/app.js",
  "/js/data.js",
  "/js/course.js",
  "/js/course-a2.js",
  "/js/course-b1.js",
  "/js/pronounce.js",
  "/js/icons.js",
  "/js/grammar.js",
  "/js/tia-model.js",
  "/js/netzwerk-course.js",
  "/js/nw-a1-k2-k4.js",
  "/js/nw-a1-k5-k7.js",
  "/js/nw-a1-k8-k10.js",
  "/js/nw-a1-k11-k12.js",
  "/js/nw-a2-k1-k3.js",
  "/js/nw-a2-k4-k6.js",
  "/js/nw-a2-k7-k9.js",
  "/js/nw-a2-k10-k12.js"
  // js/tia-glb.js (~4.7MB) is runtime-cached on first load, not precached.
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => !key.startsWith(VERSION)).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isNeverCache(url) {
  return url.pathname === "/ortho" ||
    url.pathname === "/ortho.html" ||
    url.pathname === "/woerterbuch" ||
    url.pathname === "/woerterbuch.html" ||
    url.pathname === "/translate" ||
    url.pathname === "/translate.html" ||
    url.pathname === "/admin.html" ||
    url.pathname === "/js/admin.js" ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/__/") ||
    url.hostname.includes("firebase") ||
    url.hostname.includes("googleapis.com/identitytoolkit") ||
    url.hostname.includes("securetoken");
}

// Cache-first for the shell, revalidate in background. Navigation to
// "/" or "/index.html" (any #tab hash) is served the cached shell
// immediately; the network copy refreshes the cache for next time.
async function shellSWR(event) {
  const { request } = event;
  const cache = await caches.open(SHELL_CACHE);
  const url = new URL(request.url);
  const isNav = request.mode === "navigate";
  const cached = await cache.match(request, { ignoreSearch: true }) ||
    (isNav ? await cache.match("/index.html") : null);
  const network = fetch(request).then((response) => {
    if (response && response.ok) {
      cache.put(isNav ? "/index.html" : request, response.clone());
    }
    return response;
  }).catch(() => cached);
  if (cached) {
    event.waitUntil(network.catch(() => {}));
    return cached;
  }
  return network;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  const network = fetch(request).then((response) => {
    if (response && (response.ok || response.type === "opaque")) {
      cache.put(request, response.clone());
    }
    return response;
  }).catch(() => cached);
  return cached || network;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (isNeverCache(url)) return; // straight to network

  const sameOrigin = url.origin === self.location.origin;
  const dest = request.destination;
  if (request.mode === "navigate" ||
      (sameOrigin && ["document", "script", "style", "manifest", "worker"].includes(dest)) ||
      (sameOrigin && /\.(?:html|js|css|webmanifest|json)$/.test(url.pathname))) {
    event.respondWith(shellSWR(event));
  } else if (["image", "font"].includes(dest) ||
             url.hostname === "fonts.googleapis.com" ||
             url.hostname === "fonts.gstatic.com" ||
             url.hostname === "cdn.jsdelivr.net" ||
             url.hostname === "www.gstatic.com") {
    event.respondWith(staleWhileRevalidate(request));
  }
});
