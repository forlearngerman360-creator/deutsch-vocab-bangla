// German pronunciation audio proxy (Vercel serverless function).
//
// Quality order:
//   1. Native-speaker recording from Wikimedia Commons
//      (De-<Word>.ogg, e.g. De-Beruf.ogg) for single words.
//   2. Gemini native TTS (natural German voice) for sentences and
//      words with no Commons recording. Generated once, then CDN-
//      cached immutable, so quota is spent once per word/sentence.
//   3. Google Translate German TTS if Gemini is unavailable/quota.
//
// Why a proxy instead of the device's speechSynthesis: many phones have
// no German voice, and an English voice reading German teaches wrong
// pronunciation. Audio is fetched once and then stored by the CDN +
// browser cache (immutable, 1 year), so repeat plays are instant.
// There is deliberately NO device-voice fallback: total upstream
// failure is a 502 and the client shows a Bengali note instead of
// playing a wrong voice.

const { applyCors } = require("./_cors");
const MAX_CHARS = 200;
const ARTICLES = new Set(["der", "die", "das", "den", "dem", "des",
  "ein", "eine", "einen", "einem", "einer", "eines"]);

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

// "der Beruf" -> "Beruf", "lernen" -> "lernen", sentences -> null.
function singleWord(text) {
  const tokens = text.split(" ")
    .map((t) => t.replace(/^[^\p{L}]+|[^\p{L}-]+$/gu, ""))
    .filter(Boolean);
  let word = null;
  if (tokens.length === 1) word = tokens[0];
  else if (tokens.length === 2 && ARTICLES.has(tokens[0].toLowerCase())) {
    word = tokens[1];
  }
  if (!word || !/^[\p{L}][\p{L}-]*$/u.test(word)) return null;
  return word;
}

// Commons filename candidates: exact form first, then Capitalized
// (nouns), then lowercase (verbs/adjectives). .ogg is the usual
// native-recording format; .mp3 exists for a few entries.
function commonsCandidates(word) {
  const forms = [];
  const add = (w) => { if (w && !forms.includes(w)) forms.push(w); };
  add(word);
  add(word.charAt(0).toUpperCase() + word.slice(1));
  add(word.charAt(0).toLowerCase() + word.slice(1));
  const urls = [];
  for (const ext of ["ogg", "mp3"]) {
    for (const form of forms) {
      urls.push("https://commons.wikimedia.org/wiki/Special:FilePath/" +
        encodeURIComponent("De-" + form + "." + ext));
    }
  }
  return urls;
}

async function fetchAudio(url, accept) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "DeutschWortschatz/1.0 (German vocabulary learning site)",
      "Accept": accept,
    },
    signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined,
  });
  const type = String(res.headers.get("content-type") || "");
  // Wikimedia serves .ogg recordings as application/ogg, not audio/ogg.
  if (!res.ok || !(type.startsWith("audio/") || type.startsWith("application/ogg"))) {
    return null;
  }
  const audio = Buffer.from(await res.arrayBuffer());
  if (!audio.length) return null;
  return { audio, type: type.split(";")[0].trim(), finalUrl: res.url || url };
}

// Commons recordings are usually .ogg, which iOS Safari cannot play.
// Wikimedia keeps an MP3 transcode next to every audio file:
// .../commons/e/e8/De-Beruf.ogg ->
// .../commons/transcoded/e/e8/De-Beruf.ogg/De-Beruf.ogg.mp3
// Prefer that so the same native recording plays everywhere.
async function nativeRecording(word) {
  // One Commons API query checks every filename variant at once and
  // returns the direct upload URL of the ones that exist.
  const titles = [];
  for (const ext of ["ogg", "mp3"]) {
    const forms = [];
    const add = (w) => { if (w && !forms.includes(w)) forms.push(w); };
    add(word);
    add(word.charAt(0).toUpperCase() + word.slice(1));
    add(word.charAt(0).toLowerCase() + word.slice(1));
    for (const form of forms) titles.push("File:De-" + form + "." + ext);
  }
  const api = "https://commons.wikimedia.org/w/api.php?action=query" +
    "&format=json&prop=imageinfo&iiprop=url%7Cmime&titles=" +
    encodeURIComponent(titles.join("|"));
  let pages;
  try {
    const res = await fetch(api, {
      headers: { "User-Agent": "DeutschWortschatz/1.0 (German vocabulary learning site)" },
      signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined,
    });
    if (!res.ok) return null;
    pages = (await res.json()).query.pages;
  } catch (e) { return null; }
  const byTitle = {};
  for (const page of Object.values(pages || {})) {
    const info = page.imageinfo && page.imageinfo[0];
    if (info && info.url) byTitle[page.title] = info.url.split("?")[0];
  }
  for (const title of titles) {
    const fileUrl = byTitle[title];
    if (!fileUrl) continue;
    // Prefer Wikimedia's MP3 transcode (iOS Safari cannot play OGG).
    const m = fileUrl.match(
      /^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/)([0-9a-f]\/[0-9a-f]{2}\/)([^/?#]+\.ogg)$/i);
    if (m) {
      // One retry: the transcode fetch is occasionally slow/flaky, and
      // MP3 matters (OGG does not play on iOS Safari).
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const mp3 = await fetchAudio(
            m[1] + "transcoded/" + m[2] + m[3] + "/" + m[3] + ".mp3",
            "audio/mpeg, audio/*");
          if (mp3) return mp3;
        } catch (e) { /* retry, then fall through to the ogg itself */ }
      }
    }
    try {
      const found = await fetchAudio(fileUrl, "audio/ogg, audio/mpeg, audio/*");
      if (found) return found;
    } catch (e) { /* try next candidate */ }
  }
  return null;
}


// ---- Duration sanity guard ----
// Some Commons recordings contain a spoken intro/other content, and
// Gemini TTS occasionally speaks a preamble before the word. Audio
// far longer than the text can explain is rejected and the caller
// falls through to the next (clean) source.
function wavDuration(buf) {
  if (buf.length < 44 || buf.toString("ascii", 0, 4) !== "RIFF") return null;
  const rate = buf.readUInt32LE(24);
  const dataSize = buf.readUInt32LE(40);
  return rate ? dataSize / (rate * 2) : null;
}
function oggDuration(buf) {
  // Vorbis id header: sample rate; last OggS page granule = total samples.
  const idAt = buf.indexOf(Buffer.from([1]) + "vorbis");
  if (idAt < 0 || idAt + 16 > buf.length) return null;
  const rate = buf.readUInt32LE(idAt + 12);
  const lastPage = buf.lastIndexOf("OggS");
  if (!rate || lastPage < 0 || lastPage + 14 > buf.length) return null;
  const granule = Number(buf.readBigInt64LE(lastPage + 6));
  return granule > 0 ? granule / rate : null;
}
const MP3_BITRATES_V1 = [0,32,40,48,56,64,80,96,112,128,160,192,224,256,320,0];
const MP3_BITRATES_V2 = [0,8,16,24,32,40,48,56,64,80,96,112,128,144,160,0];
const MP3_RATES = { 3: [44100,48000,32000], 2: [22050,24000,16000],
  0: [11025,12000,8000] };
function mp3Duration(buf) {
  let i = 0, seconds = 0, frames = 0;
  if (buf.length > 10 && buf.toString("ascii", 0, 3) === "ID3") {
    i = 10 + ((buf[6] & 0x7f) << 21 | (buf[7] & 0x7f) << 14 |
      (buf[8] & 0x7f) << 7 | (buf[9] & 0x7f));
  }
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff || (buf[i + 1] & 0xe0) !== 0xe0) { i += 1; continue; }
    const version = (buf[i + 1] >> 3) & 3;      // 3=MPEG1, 2=MPEG2, 0=MPEG2.5
    const layer = (buf[i + 1] >> 1) & 3;        // 1 = Layer III
    const brIdx = (buf[i + 2] >> 4) & 15;
    const srIdx = (buf[i + 2] >> 2) & 3;
    const pad = (buf[i + 2] >> 1) & 1;
    const rates = MP3_RATES[version];
    const bitrate = (version === 3 ? MP3_BITRATES_V1 : MP3_BITRATES_V2)[brIdx];
    if (!rates || layer !== 1 || !bitrate || srIdx > 2) { i += 1; continue; }
    const rate = rates[srIdx];
    const frameLen = Math.floor((version === 3 ? 144 : 72) *
      bitrate * 1000 / rate) + pad;
    if (frameLen < 4) { i += 1; continue; }
    seconds += (version === 3 ? 1152 : 576) / rate;
    frames += 1;
    i += frameLen;
  }
  return frames ? seconds : null;
}
function audioDuration(result) {
  if (!result || !result.audio) return null;
  const type = String(result.type || "");
  try {
    if (type.includes("wav")) return wavDuration(result.audio);
    if (type.includes("ogg")) return oggDuration(result.audio);
    if (type.includes("mpeg") || type.includes("mp3")) return mp3Duration(result.audio);
  } catch (e) { return null; }
  return null;
}
// Plausible max: single word ~4s; sentences scale with length
// (slow clear German ~7 chars/sec + slack).
function maxSeconds(text, word) {
  return word ? 4 : 2.5 + text.length / 6;
}
function durationOk(result, text, word) {
  const d = audioDuration(result);
  if (d === null) {
    // Unknown format: coarse size guard for single words only.
    return !(word && result.audio.length > 160000);
  }
  return d <= maxSeconds(text, word);
}
// Trim leading/trailing silence and fade the tail: kills the click
// some Gemini generations leave at the very end.
function trimPcm(pcm, sampleRate) {
  const n = Math.floor(pcm.length / 2);
  const amp = (i) => Math.abs(pcm.readInt16LE(i * 2));
  let first = 0, last = n - 1;
  while (first < n && amp(first) < 300) first += 1;
  while (last > first && amp(last) < 300) last -= 1;
  if (first >= last) return pcm;
  const pad = Math.floor(sampleRate * 0.05);
  first = Math.max(0, first - pad);
  last = Math.min(n - 1, last + pad);
  const out = Buffer.from(pcm.subarray(first * 2, (last + 1) * 2));
  const fade = Math.min(Math.floor(sampleRate * 0.03), Math.floor(out.length / 2));
  for (let i = 0; i < fade; i++) {
    const idx = out.length - (fade - i) * 2;
    out.writeInt16LE(Math.round(out.readInt16LE(idx) * (i / fade)), idx);
  }
  return out;
}

// Gemini TTS returns raw PCM (audio/L16;rate=24000, mono 16-bit).
// Wrap it in a WAV header so browsers can play it directly.
function pcmToWav(pcm, sampleRate) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);          // fmt chunk size
  header.writeUInt16LE(1, 20);           // PCM
  header.writeUInt16LE(1, 22);           // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28); // byte rate
  header.writeUInt16LE(2, 32);           // block align
  header.writeUInt16LE(16, 34);          // bits per sample
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

// Natural German voice via Gemini native TTS. Key lives ONLY in the
// GEMINI_API_KEY env var (Vercel). Returns null on any failure so the
// caller can fall back; never throws.
async function geminiTts(text) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const models = [
    process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts",
    "gemini-3.8-flash-lite-tts",
  ];
  const voice = process.env.GEMINI_TTS_VOICE || "Aoede";
  // Style goes in systemInstruction; the content is ONLY the text.
  // A long spoken-style instruction in the content made the model
  // sometimes speak a German preamble before the actual word.
  const systemInstruction = "You are a German text-to-speech voice. " +
    "Say only the exact German text given, nothing before or after it. " +
    "Natural native pronunciation, clear, normal tempo.";
  for (const model of models) {
    try {
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" +
          encodeURIComponent(model) + ":generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: voice },
                },
              },
            },
          }),
          signal: AbortSignal.timeout ? AbortSignal.timeout(25000) : undefined,
        });
      if (!res.ok) continue;
      const data = await res.json();
      const parts = data && data.candidates && data.candidates[0] &&
        data.candidates[0].content && data.candidates[0].content.parts;
      const inline = (parts || []).map((p) => p.inlineData || p.inline_data)
        .find((d) => d && d.data);
      if (!inline) continue;
      const pcm = Buffer.from(inline.data, "base64");
      if (!pcm.length) continue;
      const mime = String(inline.mimeType || inline.mime_type || "");
      const rateMatch = mime.match(/rate=(\d+)/);
      const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
      return { audio: pcmToWav(trimPcm(pcm, sampleRate), sampleRate),
        type: "audio/wav" };
    } catch (e) { /* try next model, then Google TTS fallback */ }
  }
  return null;
}

async function handler(req, res) {
  if (applyCors(req, res)) return;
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

  // 1) Native-speaker recording for single words.
  let result = null;
  let source = "tts";
  const word = singleWord(text);
  if (word) {
    try { result = await nativeRecording(word); } catch (e) { result = null; }
    if (result && !durationOk(result, text, word)) result = null; // intro junk
    if (result) source = "native";
  }
  // 2) Gemini natural German TTS (sentences + unrecorded words).
  if (!result) {
    try { result = await geminiTts(text); } catch (e) { result = null; }
    if (result && !durationOk(result, text, word)) result = null; // preamble
    if (result) source = "gemini";
  }
  // 3) Google German TTS if Gemini unavailable/quota.
  if (!result) {
    try { result = await fetchAudio(upstreamUrl(text), "audio/mpeg, audio/*"); }
    catch (e) { result = null; }
  }
  if (!result) return sendJson(502, { error: "pronounce_unavailable" });

  res.setHeader("Content-Type", result.type || "audio/mpeg");
  res.setHeader("X-Pronounce-Source", source);
  res.setHeader("Cache-Control",
    "public, s-maxage=31536000, max-age=31536000, immutable");
  res.setHeader("Content-Length", String(result.audio.length));
  return res.status(200).send(result.audio);
}

module.exports = handler;
module.exports._test = {
  cleanText, upstreamUrl, rateLimited, singleWord, commonsCandidates,
  pcmToWav, geminiTts, audioDuration, durationOk, trimPcm,
  resetRateLimit: () => hits.clear(),
};
