// CORS for the dual-domain setup: the static copy on Firebase
// Hosting (de-vocabbangla.web.app) calls these Vercel functions
// cross-origin. Only our own origins are allowed; credentials are
// never used (auth is a Bearer token header), so no
// Allow-Credentials. Returns true when the request was an OPTIONS
// preflight and has been answered (204).
const ALLOWED_ORIGINS = new Set([
  "https://de-vocabbangla.web.app",
  "https://de-vocabbangla.firebaseapp.com",
  "https://deutsch-vocab-bangla.vercel.app",
]);

function applyCors(req, res) {
  const origin = req.headers && req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin) && res.setHeader) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers",
      "Authorization, Content-Type, Range");
    res.setHeader("Access-Control-Expose-Headers",
      "Content-Range, Accept-Ranges, Content-Length, X-Pronounce-Source");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
  if (req.method === "OPTIONS") {
    if (res.status) res.status(204);
    if (res.end) res.end();
    return true;
  }
  return false;
}

module.exports = { applyCors, ALLOWED_ORIGINS };
