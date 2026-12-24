// API base. Site: deutschtia.web.app (Firebase Hosting static) +
// Vercel copy. API currently runs on Vercel; the Cloudflare Worker
// port lives in worker/ (deutschtia-api).
//
// SWITCH TO WORKER (after deploy + test):
//   1. Set WORKER_API_BASE to the real workers.dev URL below
//      (replace <subdomain> with the Cloudflare account subdomain).
//   2. Set USE_WORKER = true.
//   3. Push + redeploy Firebase Hosting. Vercel can then be deleted.
(function () {
  "use strict";
  var WORKER_API_BASE = "https://deutschtia-api.forlearngerman360.workers.dev";
  var USE_WORKER = true; // <-- flip only after worker is live+tested
  var host = (typeof location !== "undefined" && location.hostname) || "";
  var onVercel = host === "deutsch-vocab-bangla.vercel.app";
  var base = onVercel ? "" : (USE_WORKER ? WORKER_API_BASE : "");
  window.DW_API_BASE = base;
  window.dwApi = function (path) { return base + path; };
})();
