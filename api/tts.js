// Ask-Tia / AI Speaking voice endpoint (Vercel serverless function).
//
// Native-quality German speech via Gemini TTS, so Tia sounds like a real
// German speaker instead of the browser's awkward built-in voice.
// The Gemini API key lives ONLY in the GEMINI_API_KEY environment variable
// (Vercel Project Settings -> Environment Variables). It must never be put
// in frontend code: this repo is open source.
//
// POST { text: "Guten Tag! Wie heißt du?" }  ->  audio/wav bytes
// Errors are JSON: { error: "tts_not_configured" | "bad_request" |
//                           "rate_limited" | "quota" | "tts_error" }
//
// Optional env vars:
//   GEMINI_TTS_MODEL  (default "gemini-3.8-flash-tts"; falls back to
//                      "gemini-3.8-flash-lite-tts" on 404/quota)
//   GEMINI_TTS_VOICE  (default "Aoede", a warm friendly female voice)

const DEFAULT_MODEL = "gemini-3.8-flash-tts";
const FALLBACK_MODEL = "gemini-3.8-flash-lite-tts";
const DEFAULT_VOICE = "Aoede";
const MAX_CHARS = 300;

// Style direction for the TTS model: native Hochdeutsch, teacher pace.
const STYLE =
  "Native German speaker from Germany. Warm, friendly female teacher voice. " +
  "Clear, slightly slow A1 pace with precise standard German (Hochdeutsch) " +
  "pronunciation and natural intonation. Speak only the German text exactly " +
  "as written, nothing else.";

// Best-effort per-IP rate limiting (serverless instances are ephemeral, so
// this is a soft guard on top of the client-side daily counter + cache).
// TTS free-tier quota is small, so keep these tight.
const hits = new Map(); // ip -> [timestamps]
const PER_MINUTE = 8;
const PER_DAY = 60;

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 86400000);
  const lastMinute = list.filter((t) => now - t < 60000).length;
  if (lastMinute >= PER_MINUTE || list.length >= PER_DAY) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

function validate(body) {
  if (!body || typeof body !== "object") return null;
  if (typeof body.text !== "string") return null;
  // German lines only: strip markdown/emoji-ish decoration, collapse space.
  const text = body.text
    .replace(/[*_#`>~]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_CHARS);
  if (!text) return null;
  // Bengali script means a correction/explanation slipped in — never speak it.
  if (/[\u0980-\u09FF]/.test(text)) return null;
  return { text };
}

// Gemini 3.8 TTS request shape (generateContent, AUDIO modality).
// `legacy` = pre-3.8 shape (prebuiltVoiceConfig + style in the prompt),
// retried only if the new shape is rejected with 400.
function buildRequest(text, voice, legacy) {
  if (legacy) {
    return {
      contents: [{
        role: "user",
        parts: [{ text: `Say this in German like a native German teacher, warm and clear, slightly slow: ${text}` }],
      }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          languageCode: "de-DE",
          voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } },
        },
      },
    };
  }
  return {
    contents: [{
      role: "user",
      parts: [{ text, speechMetadata: { style: STYLE } }],
    }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        languageCode: "de-DE",
        voiceConfig: { voice },
      },
    },
  };
}

function extractAudio(data) {
  const parts =
    (data && data.candidates && data.candidates[0] &&
      data.candidates[0].content && data.candidates[0].content.parts) || [];
  for (const part of parts) {
    const inline = part && (part.inlineData || part.inline_data);
    if (inline && inline.data) {
      return { base64: inline.data, mimeType: inline.mimeType || inline.mime_type || "" };
    }
  }
  return null;
}

// Wrap raw 16-bit PCM (older models / L16 mime) in a WAV header so the
// browser can play it directly. Gemini 3.8 already returns complete WAV.
function pcmToWav(pcm, sampleRate, channels) {
  const header = Buffer.alloc(44);
  const byteRate = sampleRate * channels * 2;
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); // fmt chunk size
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(channels * 2, 32); // block align
  header.writeUInt16LE(16, 34); // bits per sample
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function toWav({ base64, mimeType }) {
  const buf = Buffer.from(base64, "base64");
  const isWav = /wav/i.test(mimeType) ||
    (buf.length > 12 && buf.toString("ascii", 0, 4) === "RIFF");
  if (isWav) return buf;
  // Raw PCM: parse rate/channels from e.g. "audio/L16;codec=pcm;rate=24000".
  const rateMatch = /rate=(\d+)/i.exec(mimeType || "");
  const chanMatch = /channels=(\d+)/i.exec(mimeType || "");
  return pcmToWav(buf, rateMatch ? Number(rateMatch[1]) : 24000,
    chanMatch ? Number(chanMatch[1]) : 1);
}

async function callTts({ apiKey, model, text, voice, legacy }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify(buildRequest(text, voice, legacy)),
  });
  if (!res.ok) {
    const err = new Error(`Gemini TTS HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  const audio = extractAudio(await res.json());
  if (!audio) throw new Error("Empty Gemini TTS response");
  return toWav(audio);
}

async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "tts_not_configured" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  const input = validate(body);
  if (!input) return res.status(400).json({ error: "bad_request" });

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .split(",")[0].trim();
  if (rateLimited(ip)) {
    return res.status(429).json({ error: "rate_limited" });
  }

  const primary = process.env.GEMINI_TTS_MODEL || DEFAULT_MODEL;
  const voice = process.env.GEMINI_TTS_VOICE || DEFAULT_VOICE;
  // Attempt plan: primary (new shape) -> primary (legacy shape, only on 400)
  // -> flash-lite fallback (on 404/quota). Quota is precious: no blind retries.
  const attempts = [{ model: primary, legacy: false }];
  if (primary !== FALLBACK_MODEL) attempts.push({ model: FALLBACK_MODEL, legacy: false });

  let lastError = null;
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i];
    try {
      const wav = await callTts({ apiKey, model: attempt.model, text: input.text, voice, legacy: attempt.legacy });
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Content-Length", wav.length);
      res.setHeader("Cache-Control", "private, max-age=86400");
      res.setHeader("X-TTS-Model", attempt.model);
      return res.status(200).send(wav);
    } catch (e) {
      lastError = e;
      if (e && e.status === 400 && !attempt.legacy) {
        // New request shape rejected: retry same model with legacy shape.
        attempts.splice(i + 1, 0, { model: attempt.model, legacy: true });
        continue;
      }
      if (e && (e.status === 404 || e.status === 429)) continue; // try fallback model
      break;
    }
  }
  if (lastError && lastError.status === 429) {
    return res.status(429).json({ error: "quota" });
  }
  return res.status(502).json({ error: "tts_error" });
}

module.exports = handler;
module.exports._test = { buildRequest, validate, extractAudio, pcmToWav, toWav, rateLimited };
