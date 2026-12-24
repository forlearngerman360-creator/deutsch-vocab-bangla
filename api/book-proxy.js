// Free-book PDF proxy for the public shelf (সবার জন্য বই).
//
// Public books are free/open PDFs listed in js/books.js PUBLIC_BOOKS.
// Their hosts (goethe.de) send no CORS header, so PDF.js in the
// browser cannot fetch them directly; this endpoint fetches the PDF
// server-side and returns it same-origin. It is an allowlist proxy,
// not an open proxy: only the hosts below, only .pdf paths, size
// capped. Range requests are forwarded so PDF.js can stream the
// first pages (and render a cover) without downloading the whole
// file. Paid books must never be added here or to PUBLIC_BOOKS.

const { applyCors } = require("./_cors");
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
  if (applyCors(req, res)) return;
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
    const range = req.headers && req.headers.range;
    const upstream = await fetch(url.toString(), {
      redirect: "follow",
      headers: range ? { Range: range } : {},
    });
    if (!upstream.ok && upstream.status !== 206) {
      res.status(502).json({ error: "book_fetch_failed" });
      return;
    }
    const buf = Buffer.from(await upstream.arrayBuffer());
    if (buf.length > MAX_BYTES) {
      res.status(502).json({ error: "book_too_large" });
      return;
    }
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Cache-Control",
      "public, s-maxage=86400, stale-while-revalidate=604800");
    const contentRange = upstream.headers.get("content-range");
    if (upstream.status === 206 && contentRange) {
      // Pass the partial response through untouched: PDF.js asked
      // for exactly these bytes.
      res.setHeader("Content-Range", contentRange);
      res.setHeader("Content-Length", String(buf.length));
      res.status(206).send(buf);
      return;
    }
    if (range) {
      // Upstream ignored Range and sent the whole file: slice the
      // requested bytes ourselves so streaming still works.
      const m = /^bytes=(\d+)-(\d*)$/.exec(String(range).trim());
      if (m) {
        const start = Math.min(Number(m[1]), buf.length);
        const end = m[2]
          ? Math.min(Number(m[2]), buf.length - 1) : buf.length - 1;
        if (start <= end) {
          res.setHeader("Content-Range",
            `bytes ${start}-${end}/${buf.length}`);
          res.setHeader("Content-Length", String(end - start + 1));
          res.status(206).send(buf.subarray(start, end + 1));
          return;
        }
      }
    }
    res.setHeader("Content-Length", String(buf.length));
    res.status(200).send(buf);
  } catch (e) {
    res.status(502).json({ error: "book_fetch_failed" });
  }
};
module.exports.isAllowedBookUrl = isAllowedBookUrl;
