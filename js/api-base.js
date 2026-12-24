// Dual-domain API base. The site lives on Vercel
// (deutsch-vocab-bangla.vercel.app, API same-origin) and also as a
// static Firebase Hosting copy (devocabbangla.web.app). Firebase
// Hosting has no serverless functions here, so on *.web.app /
// *.firebaseapp.com every /api/* call goes to the Vercel deployment
// (which sends CORS headers for these origins, see api/_cors.js).
(function () {
  "use strict";
  var host = (typeof location !== "undefined" && location.hostname) || "";
  var onFirebase = /\.(web\.app|firebaseapp\.com)$/.test(host);
  var base = onFirebase ? "https://deutsch-vocab-bangla.vercel.app" : "";
  window.DW_API_BASE = base;
  window.dwApi = function (path) { return base + path; };
})();
