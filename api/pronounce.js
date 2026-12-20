// German pronunciation audio proxy (Vercel serverless function).
//
// Why a proxy instead of the device's speechSynthesis: many phones have
// no German voice, and an English voice reading German teaches wrong
// pronunciation. Here every word/sentence is real German TTS audio,
// fetched once from Google Translate's TTS endpoint and then stored by
// the CDN + browser cache (immutable, 1 year), so repeat plays are
// instant and cost no upstream request. There is deliberately NO
// device-voice fallback: upstream failure is a 502 and the client
// shows a Bengali note instead of playing a wrong voice.

const MAX_CHARS = 200;

// Best-effort per-IP rate limiting (serverless instances are ephemeral,
// so this is a soft guard). Cache hits never reach this function, so
// 60 fresh words/minute per IP is generous for real studying.
const hits = new Map(); // ip -> [timestamps within the last minute]
const PER_MINUTE = 60;

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  if (list.length >= PER_MINUTE) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

// Strip control characters, collapse whitespace. Returns "" for
// missing/empty/punctuation-only input and null when over the limit.
function cleanText(raw) {
  if (typeof raw !== "string") return "";
  const text = raw
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text || !/[\p{L}\p{N}]/u.test(text)) return "";
  if (text.length > MAX_CHARS) return null;
  return text;
}

function upstreamUrl(text) {
  return "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=de&q=" +
    encodeURIComponent(text);
}

async function handler(req, res) {
  const sendJson = (status, obj) => {
    res.setHeader("Cache-Control", "no-store");
    return res.status(status).json(obj);
  };
  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(405, { error: "method_not_allowed" });
  }
  let raw = req.query && req.query.q;
  if (raw === undefined && req.url) {
    try { raw = new URL(req.url, "http://localhost").searchParams.get("q"); }
    catch (e) { raw = null; }
  }
  if (Array.isArray(raw)) raw = raw[0];
  const text = cleanText(raw);
  if (text === null) return sendJson(400, { error: "too_long" });
  if (!text) return sendJson(400, { error: "missing_q" });

  const ip = String((req.headers && req.headers["x-forwarded-for"]) ||
    (req.socket && req.socket.remoteAddress) || "unknown")
    .split(",")[0].trim();
  if (rateLimited(ip)) return sendJson(429, { error: "rate_limited" });

  let upstream;
  try {
    upstream = await fetch(upstreamUrl(text), {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; DeutschWortschatz/1.0)",
        "Accept": "audio/mpeg, audio/*",
      },
    });
  } catch (e) {
    return sendJson(502, { error: "pronounce_unavailable" });
  }
  const type = String(upstream.headers.get("content-type") || "");
  if (!upstream.ok || !type.startsWith("audio/")) {
    return sendJson(502, { error: "pronounce_unavailable" });
  }
  let audio;
  try {
    audio = Buffer.from(await upstream.arrayBuffer());
  } catch (e) {
    return sendJson(502, { error: "pronounce_unavailable" });
  }
  if (!audio.length) return sendJson(502, { error: "pronounce_unavailable" });

  res.setHeader("Content-Type", "audio/mpeg");
  res.setHeader("Cache-Control",
    "public, s-maxage=31536000, max-age=31536000, immutable");
  res.setHeader("Content-Length", String(audio.length));
  return res.status(200).send(audio);
}

module.exports = handler;
module.exports._test = {
  cleanText, upstreamUrl, rateLimited,
  resetRateLimit: () => hits.clear(),
};
