// Deutsch Wortschatz service worker.
// Strategy: network-first for the app shell (HTML/JS/CSS/manifest) so a
// website update reaches the installed app on next launch; cache is only
// an offline fallback. Images/fonts: stale-while-revalidate.
// API calls, Firebase and auth are never cached.
const VERSION = "dw-v63";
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
  "/js/tia-model.js"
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

async function networkFirst(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true }) ||
      (request.mode === "navigate" &&
       ["/", "/index.html"].includes(new URL(request.url).pathname)
        ? await cache.match("/index.html") : null);
    if (cached) return cached;
    throw err;
  }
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
    event.respondWith(networkFirst(request));
  } else if (["image", "font"].includes(dest) ||
             url.hostname === "fonts.googleapis.com" ||
             url.hostname === "fonts.gstatic.com" ||
             url.hostname === "cdn.jsdelivr.net") {
    event.respondWith(staleWhileRevalidate(request));
  }
});
