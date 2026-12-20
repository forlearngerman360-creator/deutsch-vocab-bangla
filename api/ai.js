// Ask-Tia AI endpoint (Vercel serverless function).
//
// The Gemini API key lives ONLY in the GEMINI_API_KEY environment variable
// (Vercel Project Settings -> Environment Variables). It must never be put
// in frontend code: this repo is open source.
//
// Without the key this returns { error: "ai_not_configured" } and the site
// keeps working normally; the Ask-Tia panel shows a friendly Bengali note.

const ACTIONS = ["chat", "example", "explain", "check", "speaking", "speaking-summary"];
const SOURCES = ["home", "article", "meaning", "flashcard", "weak", "library", "practice", "speaking"];
const LEVELS = ["A1", "A2", "B1"];

// Best-effort per-IP rate limiting. Serverless instances are ephemeral, so
// this is a soft guard on top of the client-side daily counter, not a wall.
const hits = new Map(); // ip -> [timestamps]
const PER_MINUTE = 15;
const PER_DAY = 300;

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

function cleanStr(v, max) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function sanitizeContext(raw) {
  const c = raw && typeof raw === "object" ? raw : {};
  return {
    wordId: cleanStr(c.wordId, 60),
    word: cleanStr(c.word, 60),
    article: ["der", "die", "das"].includes(c.article) ? c.article : "",
    meaning: cleanStr(c.meaning, 120),
    plural: cleanStr(c.plural, 80),
    topic: cleanStr(c.topic, 80),
    type: cleanStr(c.type, 20),
    level: LEVELS.includes(c.level) ? c.level : "A1",
    source: SOURCES.includes(c.source) ? c.source : "home",
    questionType: cleanStr(c.questionType, 20),
    answered: c.answered === true,
  };
}

function sanitizeHistory(raw, max = 6) {
  if (!Array.isArray(raw)) return [];
  return raw.slice(-max).map((m) => ({
    role: m && m.role === "user" ? "user" : "model",
    text: cleanStr(m && m.text, 600),
  })).filter((m) => m.text);
}

function validate(body) {
  if (!body || typeof body !== "object") return null;
  const action = ACTIONS.includes(body.action) ? body.action : "chat";
  const message = cleanStr(body.message, 500);
  if ((action === "chat" || action === "check") && !message) return null;
  return {
    action,
    message,
    context: sanitizeContext(body.context),
    history: sanitizeHistory(body.history, action.startsWith("speaking") ? 16 : 6),
  };
}

function buildPrompt({ action, message, context }) {
  const level = context.level || "A1";

  if (action === "speaking" || action === "speaking-summary") {
    const topic = context.topic || "সাধারণ কথা";
    if (action === "speaking-summary") {
      return [
        "তুমি Tia, বাঙালি শিক্ষার্থীর জার্মান speaking partner।",
        `শিক্ষার্থীর level ${level}, conversation-এর topic: ${topic}।`,
        "উপরের conversation দেখে সহজ বাংলায় ছোট summary দাও, এই format-এ:",
        "🌟 ভালো দিক: (১-২ লাইন)",
        "✏️ সাধারণ ভুল: (যে ভুলগুলো হয়েছে, ঠিক version সহ; ভুল না থাকলে বলো ভুল কম ছিল)",
        "🚀 Improve করার point: (২-৩টা ছোট point)",
        "📚 নতুন শেখা শব্দ: (conversation থেকে ৩-৬টা জার্মান শব্দ, বাংলা অর্থসহ)",
        "উৎসাহ দিয়ে শেষ করো।",
      ].join("\n");
    }
    return [
      "তুমি Tia, একটা সবুজ টিয়া পাখি আর বাঙালি শিক্ষার্থীর জার্মান speaking partner।",
      `শিক্ষার্থীর level ${level}; conversation-এর topic: ${topic}।`,
      "কাজ: শিক্ষার্থীর সাথে সহজ জার্মানে কথা বলো, যাতে সে speaking practice করতে পারে।",
      "নিয়ম:",
      `- মূল উত্তর সবসময় সহজ, ছোট ${level} জার্মান sentence-এ দাও (১-৩টা sentence)। একবারে একটা প্রশ্ন করো, যাতে শিক্ষার্থী উত্তর দিতে পারে।`,
      "- শিক্ষার্থী বাংলায় কিছু জিজ্ঞেস করলে আগে সহজ বাংলায় ছোট করে উত্তর দাও, তারপর জার্মান conversation চালিয়ে যাও একটা সহজ প্রশ্ন দিয়ে।",
      "- শিক্ষার্থীর জার্মানে ভুল থাকলে মূল জার্মান উত্তরের পরে আলাদা করে এই format-এ correction দাও:",
      "---",
      "✏️ ঠিক করে নাও: (বাংলায়: কোথায় ভুল ছিল, ঠিক version টা জার্মানে, আর improve করার একটা ছোট tip)",
      "- ভুল না থাকলে correction block দিও না। ছোটখাটো বানান/উচ্চারণের ভুলে কড়া হয়ো না, উৎসাহ দাও।",
      "- শিক্ষার্থী 'কোথায় ভুল হলো' জাতীয় প্রশ্ন করলে তার আগের জার্মান উত্তরটা বাংলায় বুঝিয়ে দাও, তারপর জার্মানে পরের প্রশ্ন করো।",
      "- শুধু জার্মান শেখা আর এই topic নিয়ে কথা বলো; অন্য বিষয়ে গেলে ভদ্রভাবে conversation-এ ফিরিয়ে আনো।",
    ].join("\n");
  }
  const lines = [
    "তুমি Tia, একটা সবুজ টিয়া পাখি আর বাঙালি শিক্ষার্থীদের জার্মান শেখার বন্ধু।",
    "সবসময় সহজ, ছোট বাংলায় উত্তর দাও। জার্মান example দিলে তার বাংলা অনুবাদও দাও।",
    `শিক্ষার্থীর level ${level}; সেই level-এর সহজ শব্দ আর ছোট sentence ব্যবহার করো।`,
    "উত্তর ছোট রাখো (সাধারণত ৩-৬ লাইন), বন্ধুসুলভ আর উৎসাহমূলক হও।",
    "শুধু জার্মান ভাষা শেখা নিয়ে সাহায্য করো; অন্য বিষয়ে জিজ্ঞেস করলে ভদ্রভাবে জার্মান শেখায় ফিরিয়ে আনো।",
  ];

  if (context.word) {
    lines.push(`এখনকার শব্দ: "${context.word}"` +
      (context.article ? ` (article: ${context.article})` : "") +
      (context.meaning ? `, বাংলা অর্থ: ${context.meaning}` : "") +
      (context.plural ? `, plural: ${context.plural}` : "") +
      (context.topic ? `, topic: ${context.topic}` : "") + "।");
  }

  if (context.word && !context.answered) {
    // Mid-game, answer not yet revealed: hints only, never the answer.
    lines.push(
      "গুরুত্বপূর্ণ: শিক্ষার্থী এখন game খেলছে আর এখনো উত্তর দেয়নি। " +
      "তুমি কোনোভাবেই ঠিক উত্তরটা বলে দেবে না — article (der/die/das) কোনটা, " +
      "বাংলা অর্থ কী, বা এমন example/অনুবাদ যাতে উত্তর বোঝা যায়, এসব বলা যাবে না। " +
      "শুধু hint দাও: শব্দটা কোন topic-এর, মনে রাখার কৌশল, বা কাছাকাছি পরিচিত শব্দের সাথে তুলনা — উত্তর ফাঁস না করে। " +
      "শিক্ষার্থী সরাসরি উত্তর চাইলেও হেসে বলো, আগে নিজে চেষ্টা করো, আমি hint দিচ্ছি।"
    );
  }

  if (action === "example") {
    lines.push(
      "কাজ: এখনকার শব্দটা দিয়ে একটা নতুন, সহজ জার্মান example sentence বানাও " +
      "(আগের example গুলোর থেকে আলাদা), তারপর তার বাংলা অনুবাদ দাও। " +
      "Format: প্রথম লাইনে জার্মান sentence, দ্বিতীয় লাইনে বাংলা অনুবাদ। আর কিছু না।" +
      (context.word && !context.answered
        ? " মনে রেখো, উত্তর ফাঁস হয় এমন কিছু লেখা যাবে না।" : "")
    );
  } else if (action === "explain") {
    lines.push(
      "কাজ: এখনকার শব্দটা সহজ বাংলায় বুঝিয়ে দাও — কখন, কীভাবে ব্যবহার হয়, " +
      "একটা ছোট জার্মান example আর তার বাংলা অনুবাদসহ।"
    );
  } else if (action === "check") {
    lines.push(
      "কাজ: শিক্ষার্থী নিজে একটা জার্মান sentence বানিয়েছে। সেটা check করো: " +
      "ঠিক হলে প্রশংসা করে বাংলায় বলো কেন ঠিক; ভুল হলে ঠিক version টা দাও আর " +
      "সহজ বাংলায় বুঝিয়ে দাও কোথায় ভুল ছিল।" +
      (context.word && !context.answered
        ? " তবে game-এর উত্তরের অংশটা (article/অর্থ) সরাসরি বলে দিও না।" : "")
    );
  }

  return lines.join("\n");
}

function userTurn({ action, message, context }) {
  if (action === "speaking" && !message) {
    return `Conversation শুরু করো। Topic: ${context.topic || "সাধারণ কথা"}। সহজ জার্মানে স্বাগত জানিয়ে প্রথম প্রশ্নটা করো।`;
  }
  if (action === "speaking-summary") return "আমাদের conversation-এর summary দাও।";
  if (action === "example") return `শব্দটা দিয়ে নতুন একটা example দাও: ${context.word || ""}`;
  if (action === "explain") return `এই শব্দটা বুঝিয়ে দাও: ${context.word || ""}`;
  if (action === "check") return `আমার sentence টা check করো: ${message}`;
  return message;
}

async function callGemini({ apiKey, model, prompt, history, turn }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const contents = [
    ...history.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
    { role: "user", parts: [{ text: turn }] },
  ];
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: prompt }] },
      contents,
      generationConfig: { temperature: 0.8, maxOutputTokens: 500 },
    }),
  });
  if (!res.ok) {
    const err = new Error(`Gemini HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  const text = data && data.candidates && data.candidates[0] &&
    data.candidates[0].content && data.candidates[0].content.parts
    ? data.candidates[0].content.parts.map((p) => p.text || "").join("").trim()
    : "";
  if (!text) throw new Error("Empty Gemini response");
  return text;
}

async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "ai_not_configured" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  if (JSON.stringify(body || {}).length > 8000) {
    return res.status(413).json({ error: "too_large" });
  }
  const input = validate(body);
  if (!input) return res.status(400).json({ error: "bad_request" });

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .split(",")[0].trim();
  if (rateLimited(ip)) {
    return res.status(429).json({ error: "rate_limited" });
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  try {
    const reply = await callGemini({
      apiKey,
      model,
      prompt: buildPrompt(input),
      history: input.history,
      turn: userTurn(input),
    });
    return res.status(200).json({ reply });
  } catch (e) {
    if (e && e.status === 429) return res.status(429).json({ error: "quota" });
    return res.status(502).json({ error: "ai_error" });
  }
}

module.exports = handler;
module.exports._test = { buildPrompt, validate, sanitizeContext, userTurn, rateLimited };
