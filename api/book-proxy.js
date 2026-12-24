// Free-book PDF proxy for the public shelf (সবার জন্য বই).
//
// Public books are free/open PDFs listed in js/books.js PUBLIC_BOOKS.
// Their hosts (goethe.de) send no CORS header, so PDF.js in the
// browser cannot fetch them directly; this endpoint fetches the PDF
// server-side and returns it same-origin. It is an allowlist proxy,
// not an open proxy: only the hosts below, only .pdf paths, size
// capped. Paid books must never be added here or to PUBLIC_BOOKS.

const ALLOWED_HOSTS = new Set(["www.goethe.de", "goethe.de"]);
const MAX_BYTES = 30 * 1024 * 1024;

function isAllowedBookUrl(raw) {
  let url;
  try { url = new URL(raw); } catch (e) { return null; }
  if (url.protocol !== "https:") return null;
  if (!ALLOWED_HOSTS.has(url.hostname)) return null;
  if (!/\.pdf$/i.test(url.pathname)) return null;
  return url;
}

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }
  const url = isAllowedBookUrl(req.query && req.query.url);
  if (!url) {
    res.status(400).json({ error: "book_url_not_allowed" });
    return;
  }
  try {
    const upstream = await fetch(url.toString(), { redirect: "follow" });
    if (!upstream.ok) {
      res.status(502).json({ error: "book_fetch_failed" });
      return;
    }
    const buf = Buffer.from(await upstream.arrayBuffer());
    if (buf.length > MAX_BYTES) {
      res.status(502).json({ error: "book_too_large" });
      return;
    }
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Length", String(buf.length));
    res.setHeader("Cache-Control",
      "public, s-maxage=86400, stale-while-revalidate=604800");
    res.status(200).send(buf);
  } catch (e) {
    res.status(502).json({ error: "book_fetch_failed" });
  }
};
module.exports.isAllowedBookUrl = isAllowedBookUrl;
