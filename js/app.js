import { WORDS, LEVELS } from "./data.js";
import {
  FIREBASE_MODE, initAuth, signUp, signIn, signInGoogle,
  resetPassword, signOutUser, loadProgress, saveProgress,
} from "./auth.js";

const $ = (id) => document.getElementById(id);
const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const wordById = (id) => WORDS.find((w) => w.id === id);

// ---------- Sound effects (WebAudio synthesis, no audio files) ----------
let soundOn = true;
try { soundOn = localStorage.getItem("dw-sound") !== "off"; } catch (e) {}
let audioCtx = null;

function ensureAudio() {
  if (!soundOn) return null;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}

function tone(freq, { at = 0, dur = 0.18, type = "sine", vol = 0.16, slideTo = null } = {}) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  } catch (e) { /* fail silently */ }
}

function noiseWhoosh() {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const dur = 0.22;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let k = 0; k < data.length; k++) data[k] = (Math.random() * 2 - 1) * (1 - k / data.length);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.2;
    const t0 = ctx.currentTime;
    filter.frequency.setValueAtTime(500, t0);
    filter.frequency.exponentialRampToValueAtTime(2400, t0 + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.12, t0 + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t0);
  } catch (e) { /* fail silently */ }
}

const sfx = {
  correct() { // pleasant two-note chime (E6 -> A6 sparkle)
    tone(1318.5, { dur: 0.16, type: "triangle", vol: 0.18 });
    tone(1760, { at: 0.09, dur: 0.24, type: "triangle", vol: 0.16 });
    tone(2637, { at: 0.09, dur: 0.18, vol: 0.05 });
  },
  wrong() { // gentle low tone, never harsh
    tone(233.1, { dur: 0.28, type: "sine", vol: 0.14, slideTo: 174.6 });
  },
  flip() { noiseWhoosh(); tone(660, { dur: 0.1, type: "triangle", vol: 0.05, slideTo: 990 }); },
  click() { tone(880, { dur: 0.045, type: "triangle", vol: 0.045 }); },
  fanfare() { // game complete: C E G C
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
      tone(f, { at: idx * 0.13, dur: 0.34, type: "triangle", vol: 0.17 }));
    tone(1318.5, { at: 0.52, dur: 0.45, type: "triangle", vol: 0.13 });
  },
  hurray() { // happy fast arpeggio + sparkle
    [659.25, 783.99, 987.77, 1318.5, 1567.98].forEach((f, idx) =>
      tone(f, { at: idx * 0.09, dur: 0.3, type: "triangle", vol: 0.16 }));
    tone(2093, { at: 0.45, dur: 0.4, vol: 0.07 });
    tone(2637, { at: 0.55, dur: 0.45, vol: 0.06 });
  },
};

function wireSound() {
  const sync = () => {
    $("sound-icon").textContent = soundOn ? "🔊" : "🔇";
    $("sound-toggle").setAttribute("aria-label", soundOn ? "Sound বন্ধ করো" : "Sound চালু করো");
  };
  sync();
  $("sound-toggle").addEventListener("click", () => {
    soundOn = !soundOn;
    try { localStorage.setItem("dw-sound", soundOn ? "on" : "off"); } catch (e) {}
    sync();
    if (soundOn) sfx.correct(); // little confirmation chirp
  });
  // Very subtle click on navigation-ish buttons (answers have their own sounds)
  document.addEventListener("click", (e) => {
    const el = e.target.closest(".tab, .practice-card, .option, #library-btn, #brand-home, .library-level-card");
    if (el) sfx.click();
  });
}

// ---------- Mascot: "Tia" the green parrot (original character) ----------
const MASCOT_PRAISE = ["দারুণ! 🎉", "বাহ, ঠিক হয়েছে!", "খুব ভালো!", "এই তো হচ্ছে!", "সাবাশ!"];
const MASCOT_COMFORT = ["কোনো ব্যাপার না, আবার হবে!", "ভুল থেকেই শেখা হয়!", "পরেরটা ঠিক হবে!", "চেষ্টা চালিয়ে যাও!"];
const HOME_LINES = [
  "আজকের শব্দগুলো পড়ে ফেলো, তারপর practice!",
  "der, die, das — রঙ দেখে মনে রাখো!",
  "প্রতিদিন একটু একটু, তাহলেই হবে!",
  "ভুল হলে ভয় নেই, আমি আছি!",
  "Streak টা ধরে রাখো, হুররে!",
  "একটা শব্দ আজ ভালো করে শিখলেই জিত!",
];

function mascotSvg() {
  // Tia redrawn cute/premium: soft round head, big glossy eyes with double
  // highlights, small rounded beak, rosy cheeks, tidy crest. Full body:
  // wings act as arms/hands, legs/feet step, kick and dance.
  return `
  <svg class="mascot-svg" viewBox="0 0 140 152" aria-hidden="true">
    <defs>
      <linearGradient id="tia-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2fbf71"/><stop offset="1" stop-color="#159a52"/>
      </linearGradient>
      <linearGradient id="tia-wing" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1fae62"/><stop offset="1" stop-color="#0e7a4a"/>
      </linearGradient>
      <linearGradient id="tia-beak" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffb340"/><stop offset="1" stop-color="#f58a1f"/>
      </linearGradient>
    </defs>
    <g class="mascot-whole">
      <g class="mascot-tail">
        <path d="M50 110c-9 8-15 18-18 30 8-1 15-5 20-12z" fill="#0e7a4a"/>
        <path d="M62 116c-4 10-6 20-5 30 7-3 12-9 14-17z" fill="#ef5d4f"/>
      </g>
      <g class="leg leg-left">
        <path d="M59 116v18" stroke="#e8830c" stroke-width="5.5" stroke-linecap="round"/>
        <path class="foot" d="M50 140h18M53 136l-3 4M59 136v5M65 136l3 4" stroke="#e8830c" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      </g>
      <g class="leg leg-right">
        <path d="M81 116v18" stroke="#e8830c" stroke-width="5.5" stroke-linecap="round"/>
        <path class="foot" d="M72 140h18M75 136l-3 4M81 136v5M87 136l3 4" stroke="#e8830c" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      </g>
      <g class="wing wing-left">
        <path d="M47 72c-15 2-26 16-26 34 4 5 10 6 15 2 8-6 13-19 14-31z" fill="url(#tia-wing)"/>
        <path d="M30 96c4 3 8 4 12 3M33 106c4 2 7 2 11 0" stroke="#0b6b40" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>
      </g>
      <g class="wing wing-right">
        <path d="M93 72c15 2 26 16 26 34-4 5-10 6-15 2-8-6-13-19-14-31z" fill="url(#tia-wing)"/>
        <path d="M110 96c-4 3-8 4-12 3M107 106c-4 2-7 2-11 0" stroke="#0b6b40" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>
      </g>
      <g class="mascot-torso">
        <ellipse cx="70" cy="93" rx="32" ry="35" fill="url(#tia-body)"/>
        <ellipse cx="70" cy="102" rx="20" ry="24" fill="#fff7ec"/>
        <ellipse cx="58" cy="76" rx="10" ry="6" fill="#ffffff" opacity=".18"/>
      </g>
      <g class="mascot-head">
        <path class="crest" d="M57 27c-4-11-1-20 8-25 0 9 3 15 8 19z" fill="#ef5d4f"/>
        <path class="crest" d="M71 22c1-11 8-18 18-19-4 8-5 15-3 21z" fill="#ffc53d"/>
        <path class="crest" d="M84 26c5-9 13-13 21-11-6 6-9 12-9 18z" fill="#2fbf71"/>
        <circle cx="70" cy="53" r="32" fill="url(#tia-body)"/>
        <ellipse cx="70" cy="64" rx="21" ry="19" fill="#fff7ec"/>
        <ellipse cx="56" cy="36" rx="12" ry="7" fill="#ffffff" opacity=".22"/>
        <g class="eyes">
          <circle cx="57" cy="50" r="9.5" fill="#ffffff"/>
          <circle cx="83" cy="50" r="9.5" fill="#ffffff"/>
          <circle class="pupil" cx="57" cy="51" r="5.6" fill="#241612"/>
          <circle class="pupil" cx="83" cy="51" r="5.6" fill="#241612"/>
          <circle cx="59" cy="48.6" r="2" fill="#ffffff"/>
          <circle cx="85" cy="48.6" r="2" fill="#ffffff"/>
          <circle cx="54.8" cy="53.6" r=".9" fill="#ffffff" opacity=".9"/>
          <circle cx="80.8" cy="53.6" r=".9" fill="#ffffff" opacity=".9"/>
          <path class="lid lid-left" d="M47.5 50a9.5 9.5 0 0 1 19 0z" fill="#1fae62"/>
          <path class="lid lid-right" d="M73.5 50a9.5 9.5 0 0 1 19 0z" fill="#1fae62"/>
        </g>
        <path class="beak" d="M62 60c2.4-3 13.6-3 16 0-1.4 5.6-4.4 8.8-8 8.8s-6.6-3.2-8-8.8z" fill="url(#tia-beak)"/>
        <path class="beak-low" d="M65.5 69.5c2.8 1.7 6.2 1.7 9 0-1 3.2-2.6 4.8-4.5 4.8s-3.5-1.6-4.5-4.8z" fill="#e8830c"/>
        <ellipse class="cheek" cx="44" cy="63" rx="6" ry="4.4" fill="#ff9d9d" opacity=".8"/>
        <ellipse class="cheek" cx="96" cy="63" rx="6" ry="4.4" fill="#ff9d9d" opacity=".8"/>
      </g>
    </g>
  </svg>`;
}

function mascotHtml(mood = "idle", bubble = "", sizeClass = "") {
  return `<div class="mascot mood-${mood} ${sizeClass}" role="button" tabindex="0" title="Tia-কে জিজ্ঞেস করো (Ask me)" aria-label="Tia-কে জিজ্ঞেস করো">
    ${bubble ? `<div class="mascot-bubble">${esc(bubble)}</div>` : ""}
    <div class="mascot-stage">${mascotSvg()}</div>
  </div>`;
}

function setMascot(containerId, mood, bubble, sizeClass = "") {
  const box = $(containerId);
  if (!box) return;
  box.innerHTML = mascotHtml(mood, bubble, sizeClass);
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];


// ---------- Ask Tia: AI inside the mascot ----------
// Clicking Tia (any mascot) or an "Ask me 💬" badge opens a chat panel.
// currentContext tracks what the user is looking at right now, so Tia
// knows which word a question is about. During an unanswered quiz/card
// question the secret part (article and/or meaning) is never sent to the
// server, and the server prompt also forbids revealing it: hints only.
let currentContext = { source: "home", answered: true, word: null };

function setContext(word, source, answered = true, questionType = "") {
  currentContext = { word: word || null, source, answered, questionType };
  updateAskChip();
}

function contextPayload() {
  const c = currentContext;
  const w = c.word;
  const payload = {
    source: c.source,
    answered: c.answered,
    questionType: c.questionType || "",
    level: (progress && progress.level) || (w && w.level) || "A1",
  };
  if (w) {
    payload.wordId = w.id;
    payload.word = w.word;
    payload.topic = w.topic;
    payload.type = w.type;
    payload.level = w.level || payload.level;
    // Strip the secret part while a question is unanswered.
    const hideArticle = !c.answered && (c.questionType === "article" || c.questionType === "combined");
    const hideMeaning = !c.answered && (c.questionType === "meaning" || c.questionType === "combined" || c.questionType === "flashcard");
    if (!hideArticle && w.article) payload.article = w.article;
    if (!hideArticle && w.plural) payload.plural = w.plural;
    if (!hideMeaning) payload.meaning = w.meaning;
  }
  return payload;
}

function contextChipText() {
  const c = currentContext;
  if (!c.word) return "সাধারণ প্রশ্ন";
  const w = c.word;
  const showArticle = c.answered || c.questionType === "meaning";
  const showMeaning = c.answered || c.questionType === "article";
  return "এখন: " + (showArticle && w.article ? `${w.article} ` : "") + w.word +
    (showMeaning ? ` — ${w.meaning}` : "");
}

function updateAskChip() {
  const chip = $("ask-context-chip");
  if (!chip) return;
  chip.textContent = contextChipText();
  $("ask-hint").classList.toggle("hidden", !(currentContext.word && !currentContext.answered));
  const hasWord = !!currentContext.word;
  $("ask-example").disabled = !hasWord;
  $("ask-explain").disabled = !hasWord;
}

const askHistory = []; // {role: "user"|"model", text} for this panel session
let askPendingAction = "chat";
let askBusy = false;
const exampleCycle = {}; // wordId -> next cached example index to serve

function askBubble(role, text) {
  const box = $("ask-messages");
  const div = document.createElement("div");
  div.className = "ask-msg " + (role === "user" ? "ask-user" : "ask-tia");
  div.innerHTML = esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function openAskTia() {
  $("ask-overlay").classList.remove("hidden");
  document.body.classList.add("ask-open");
  updateAskChip();
  if (askHistory.length === 0) {
    const c = currentContext;
    askBubble("model", c.word
      ? `হ্যালো! আমি Tia 🦜 "${c.word.word}" নিয়ে কিছু জানতে চাইলে জিজ্ঞেস করো।`
      : "হ্যালো! আমি Tia 🦜 জার্মান শেখা নিয়ে যেকোনো প্রশ্ন করো।");
  }
  sfx.click();
  setTimeout(() => $("ask-input").focus(), 60);
}

function closeAskTia() {
  $("ask-overlay").classList.add("hidden");
  document.body.classList.remove("ask-open");
}

const AI_DAILY_LIMIT = 30;
function aiCountToday() {
  try {
    const saved = JSON.parse(localStorage.getItem("dw-ai-count") || "null");
    return saved && saved.date === todayStr() ? saved.count : 0;
  } catch (e) { return 0; }
}
function bumpAiCount() {
  try {
    localStorage.setItem("dw-ai-count",
      JSON.stringify({ date: todayStr(), count: aiCountToday() + 1 }));
  } catch (e) {}
}

function cachedExamples(wordId) {
  try {
    const all = JSON.parse(localStorage.getItem("dw-ai-examples") || "{}");
    return Array.isArray(all[wordId]) ? all[wordId] : [];
  } catch (e) { return []; }
}
function cacheExample(wordId, text) {
  try {
    const all = JSON.parse(localStorage.getItem("dw-ai-examples") || "{}");
    all[wordId] = [...(all[wordId] || []), text].slice(-10);
    localStorage.setItem("dw-ai-examples", JSON.stringify(all));
  } catch (e) {}
}

async function askAi(action, message, displayText) {
  if (askBusy) return;
  const w = currentContext.word;

  // Serve cached examples first (cycles through them) to save free quota;
  // only call the API once the cache is exhausted for this round.
  if (action === "example" && w && currentContext.answered) {
    const cache = cachedExamples(w.id);
    const idx = exampleCycle[w.id] || 0;
    if (idx < cache.length) {
      exampleCycle[w.id] = idx + 1;
      askBubble("user", displayText);
      askBubble("model", cache[idx]);
      askHistory.push({ role: "user", text: displayText }, { role: "model", text: cache[idx] });
      sfx.correct();
      return;
    }
  }

  if (aiCountToday() >= AI_DAILY_LIMIT) {
    askBubble("user", displayText);
    askBubble("model", `আজকের মতো আমার AI প্রশ্নের limit শেষ (${bn(AI_DAILY_LIMIT)}টা)। কাল আবার জিজ্ঞেস করো, কেমন? 🦜`);
    return;
  }

  askBusy = true;
  askBubble("user", displayText);
  const typing = askBubble("model", "Tia ভাবছে");
  typing.classList.add("ask-typing");
  $("ask-avatar").classList.add("thinking");
  if ($("game-mascot")) setMascot("game-mascot", "curious", "ভাবছি… 🤔");
  $("ask-send").disabled = true;

  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action, message,
        context: contextPayload(),
        history: askHistory.slice(-6),
      }),
    });
    const data = await res.json().catch(() => ({}));
    typing.remove();
    if (res.ok && data.reply) {
      bumpAiCount();
      askBubble("model", data.reply);
      askHistory.push({ role: "user", text: displayText }, { role: "model", text: data.reply });
      if (action === "example" && w && currentContext.answered) {
        cacheExample(w.id, data.reply);
        exampleCycle[w.id] = cachedExamples(w.id).length; // next click: fresh one
      }
      sfx.correct();
      if ($("game-mascot")) setMascot("game-mascot", "happy", "এই নাও! 🦜");
    } else if (data.error === "ai_not_configured") {
      askBubble("model", "আমার AI এখনো চালু হয়নি 🦜 একটু পরেই আসছি — ততক্ষণ game খেলতে থাকো!");
    } else if (data.error === "quota" || data.error === "rate_limited") {
      askBubble("model", "আজ অনেক প্রশ্ন হয়ে গেছে, আমার একটু বিশ্রাম দরকার 😴 একটু পরে আবার জিজ্ঞেস করো।");
    } else {
      askBubble("model", "উফ, কিছু একটা গণ্ডগোল হলো। আবার চেষ্টা করো তো!");
    }
  } catch (e) {
    typing.remove();
    askBubble("model", "Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!");
  } finally {
    askBusy = false;
    $("ask-avatar").classList.remove("thinking");
    $("ask-send").disabled = false;
  }
}

function wireAskTia() {
  // Clicking any mascot opens Ask-Tia; badges too (event delegation,
  // mascots are re-rendered often).
  document.addEventListener("click", (e) => {
    if (e.target.closest(".mascot") || e.target.closest(".ask-badge")) openAskTia();
    const askWord = e.target.closest("[data-ask-word]");
    if (askWord) {
      const w = wordById(askWord.dataset.askWord);
      if (w) {
        setContext(w, askWord.dataset.askSource || "library", true);
        openAskTia();
      }
    }
  });
  $("ask-close").addEventListener("click", closeAskTia);
  $("ask-overlay").addEventListener("click", (e) => {
    if (e.target === $("ask-overlay")) closeAskTia();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList &&
        e.target.classList.contains("mascot")) { e.preventDefault(); openAskTia(); }
    if (e.key === "Escape" && !$("ask-overlay").classList.contains("hidden")) closeAskTia();
  });
  $("ask-example").addEventListener("click", () =>
    askAi("example", "", "নতুন example দাও ✨"));
  $("ask-explain").addEventListener("click", () =>
    askAi("explain", "", "এই শব্দটা বুঝিয়ে দাও 📖"));
  $("ask-check").addEventListener("click", () => {
    askPendingAction = "check";
    $("ask-input").placeholder = currentContext.word
      ? `"${currentContext.word.word}" দিয়ে তোমার German sentence টা লেখো…`
      : "তোমার German sentence টা লেখো…";
    $("ask-input").focus();
  });
  $("ask-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("ask-input").value.trim();
    if (!text) return;
    $("ask-input").value = "";
    const action = askPendingAction;
    askPendingAction = "chat";
    $("ask-input").placeholder = "Tia-কে কিছু জিজ্ঞেস করো…";
    askAi(action, text, text);
  });
}


let user = null;
let progress = null;
let setupChoice = { level: "A1", dailyTarget: 10 };

function defaultProgress() {
  return {
    setupDone: false, level: "A1", dailyTarget: 10,
    learned: [], weak: {}, today: null,
    streak: 0, lastActive: null, history: {},
  };
}

async function persist() {
  if (user && progress) await saveProgress(user.uid, progress);
}

function touchStreak() {
  const today = todayStr();
  if (progress.lastActive === today) return;
  const yesterday = new Date(Date.now() - 86400000);
  const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
  progress.streak = progress.lastActive === yStr ? progress.streak + 1 : 1;
  progress.lastActive = today;
}

// ---------- Today's set ----------
function ensureTodaySet() {
  const today = todayStr();
  if (progress.today && progress.today.date === today) return;
  const pool = WORDS.filter((w) => w.level === progress.level && !progress.learned.includes(w.id));
  progress.today = { date: today, ids: pool.slice(0, progress.dailyTarget).map((w) => w.id) };
  persist();
}

// ---------- Views ----------
function show(viewId) {
  for (const id of ["auth-view", "setup-view", "app-view"]) {
    $(id).classList.toggle("hidden", id !== viewId);
  }
}

function articleChip(w) {
  return w.article ? `<span class="art ${w.article}">${w.article}</span> ` : "";
}

function renderHome() {
  ensureTodaySet();
  if (!$("tab-home").classList.contains("hidden")) setContext(null, "home", true);
  const dayIndex = Math.floor(Date.now() / 86400000);
  setMascot("home-mascot", "idle", HOME_LINES[dayIndex % HOME_LINES.length], "mascot-home");
  $("stat-streak").textContent = bn(progress.streak);
  $("stat-learned").textContent = bn(progress.learned.length);
  $("stat-weak").textContent = bn(Object.keys(progress.weak).length);

  // Premium home: greeting, streak pill, week circles, XP bars, featured.
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Guten Morgen! ☀️" : hour < 18 ? "Hallo! 👋" : "Guten Abend! 🌙";
  if ($("home-greeting")) $("home-greeting").textContent = greet;
  if ($("hero-streak")) $("hero-streak").textContent = bn(progress.streak);
  const dayNames = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
  const last7 = [...Array(7)].map((_, k) => {
    const d = new Date(Date.now() - (6 - k) * 86400000);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { d, key, count: (progress.history && progress.history[key]) || 0, isToday: k === 6 };
  });
  if ($("week-row")) $("week-row").innerHTML = last7.map((x) => `
    <span class="week-day ${x.count > 0 ? "done" : ""} ${x.isToday ? "today" : ""}">
      <small>${dayNames[x.d.getDay()]}</small>
      <span class="week-circle">${x.count > 0 ? "✓" : bn(x.d.getDate())}</span>
    </span>`).join("");
  const xp = progress.learned.length * 10;
  if ($("xp-total")) $("xp-total").textContent = `${bn(xp)} XP`;
  const maxCount = Math.max(1, ...last7.map((x) => x.count));
  if ($("xp-bars")) $("xp-bars").innerHTML = last7.map((x) => `
    <span class="xp-bar-wrap"><span class="xp-bar" style="height:${Math.max(12, Math.round((x.count / maxCount) * 100))}%"></span>
    <small>${dayNames[x.d.getDay()]}</small></span>`).join("");

  const ids = progress.today.ids;
  const doneCount = ids.filter((id) => progress.learned.includes(id)).length;
  $("today-title").textContent = `আজকের শব্দ (${progress.level})`;
  $("today-note").textContent = ids.length === 0
    ? "এই level-এর সব শব্দ শেখা শেষ! Practice tab-এ revision করো।"
    : `আজ ${bn(ids.length)}টা শব্দের মধ্যে ${bn(doneCount)}টা শেখা হয়েছে। প্রতিটা পড়ে "শিখেছি" চাপ দাও।`;
  if ($("featured-note")) $("featured-note").textContent = ids.length === 0
    ? "সব শেখা শেষ — revision practice করো"
    : `আজ ${bn(ids.length)}টা শব্দ · ${bn(doneCount)}টা শেখা হয়েছে · article + অর্থ card খেলো`;

  $("word-list").innerHTML = ids.map((id) => {
    const w = wordById(id);
    const done = progress.learned.includes(id);
    return `
    <article class="word-card">
      <div class="word-main">
        <div class="word-title">${articleChip(w)}${esc(w.word)}</div>
        <div class="word-meta">${esc(w.topic)}${w.plural ? ` · Plural: ${esc(w.plural)}` : ""}</div>
        <div class="word-meaning">${esc(w.meaning)}</div>
        <div class="word-example">
          <span class="de">${esc(w.example)}</span><br>
          <span class="bn">${esc(w.exampleBn)}</span>
        </div>
      </div>
      <button class="word-ask-btn" data-ask-word="${w.id}" data-ask-source="home" type="button">🦜 Tia-কে জিজ্ঞেস করো</button>
      <button class="learned-btn ${done ? "done" : ""}" data-learn="${w.id}">
        ${done ? "✓ শিখেছি" : "শিখেছি"}
      </button>
    </article>`;
  }).join("");

  document.querySelectorAll("[data-learn]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.learn;
      let justLearned = false;
      if (progress.learned.includes(id)) {
        progress.learned = progress.learned.filter((x) => x !== id);
      } else {
        progress.learned.push(id);
        touchStreak();
        progress.history[todayStr()] = (progress.history[todayStr()] || 0) + 1;
        justLearned = true;
      }
      await persist();
      renderHome();
      renderProgress();
      if (justLearned) {
        sfx.correct();
        setMascot("home-mascot", "happy", pick(MASCOT_PRAISE), "mascot-home");
      }
    });
  });
}

function renderProgress() {
  const total = WORDS.filter((w) => w.level === progress.level).length;
  const pct = total ? Math.round((progress.learned.length / total) * 100) : 0;
  $("progress-summary").innerHTML = `
    <p class="progress-summary-line">Level <strong>${progress.level}</strong> · প্রতিদিন <strong>${bn(progress.dailyTarget)}টা</strong> শব্দ ·
    মোট শেখা <strong>${bn(progress.learned.length)}/${bn(total)}</strong> (${bn(pct)}%) ·
    Streak <strong>${bn(progress.streak)} দিন</strong> 🔥</p>
    <div class="progress-track progress-track-wide"><div class="progress-fill" style="width:${pct}%"></div></div>`;
  $("learned-list").innerHTML = progress.learned.length
    ? progress.learned.map((id) => { const w = wordById(id); return w ? `<span class="chip">${articleChip(w)}${esc(w.word)}</span>` : ""; }).join("")
    : `<span class="muted">এখনো কোনো শব্দ শেখা হয়নি।</span>`;
  const weakIds = Object.keys(progress.weak);
  $("weak-list").innerHTML = weakIds.length
    ? weakIds.map((id) => { const w = wordById(id); return w ? `<span class="chip weak">${articleChip(w)}${esc(w.word)} (${bn(progress.weak[id])} বার ভুল)</span>` : ""; }).join("")
    : `<span class="muted">কোনো weak শব্দ নেই। দারুণ!</span>`;
}

function validCustomTarget(value) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n >= 1 && n <= 100 ? n : null;
}

function renderSettings() {
  $("settings-levels").innerHTML = LEVELS.map((l) => `
    <button class="option ${progress.level === l.id ? "selected" : ""}" data-level="${l.id}" ${l.available ? "" : "disabled"}>
      ${l.label}${l.available ? "" : " (শীঘ্রই আসছে)"}
    </button>`).join("");
  document.querySelectorAll("#settings-targets .option").forEach((b) => {
    b.classList.toggle("selected", Number(b.dataset.target) === progress.dailyTarget);
  });
  const customInput = $("settings-custom-target");
  if (customInput && document.activeElement !== customInput) {
    customInput.value = [5, 10, 15, 20].includes(progress.dailyTarget) ? "" : progress.dailyTarget;
  }
  document.querySelectorAll("#settings-levels .option").forEach((b) => {
    b.addEventListener("click", async () => {
      progress.level = b.dataset.level;
      progress.today = null;
      await persist();
      renderAll();
    });
  });
}

function renderAll() {
  renderHome();
  renderProgress();
  renderSettings();
  renderLibrary();
}

// ---------- Library ----------
let libraryLevel = null; // null = level list, otherwise a level id like "A1"

function renderLibrary() {
  const box = $("library-content");
  if (!box) return;
  if (!libraryLevel) {
    box.innerHTML = `<div class="library-levels">${LEVELS.map((l) => {
      const count = WORDS.filter((w) => w.level === l.id).length;
      return `
      <button class="library-level-card ${count ? "" : "soon"}" data-library-level="${l.id}">
        <span class="level-name">${l.label}</span>
        <span class="level-count">${count ? `মোট ${bn(count)}টা শব্দ` : "শীঘ্রই আসছে"}</span>
        <span class="level-open">${count ? "Word list দেখো →" : "এখনো শব্দ যোগ হয়নি"}</span>
      </button>`;
    }).join("")}</div>`;
    box.querySelectorAll("[data-library-level]").forEach((b) =>
      b.addEventListener("click", () => { libraryLevel = b.dataset.libraryLevel; renderLibrary(); }));
    return;
  }

  const words = WORDS.filter((w) => w.level === libraryLevel);
  const topics = [...new Set(words.map((w) => w.topic))];
  const wordCard = (w) => `
    <article class="word-card">
      <div class="word-main">
        <div class="word-title">${articleChip(w)}${esc(w.word)}</div>
        <div class="word-meta">${esc(w.topic)}${w.plural ? ` · Plural: ${esc(w.plural)}` : ""}${
          progress && progress.learned.includes(w.id) ? ` · <span class="learned-badge">✓ শেখা হয়েছে</span>` : ""}</div>
        <div class="word-meaning">${esc(w.meaning)}</div>
        <div class="word-example">
          <span class="de">${esc(w.example)}</span><br>
          <span class="bn">${esc(w.exampleBn)}</span>
        </div>
        <button class="word-ask-btn" data-ask-word="${w.id}" data-ask-source="library" type="button">🦜 Tia-কে জিজ্ঞেস করো</button>
      </div>
    </article>`;
  box.innerHTML = `
    <button class="btn btn-ghost library-back" id="library-back">← সব level</button>
    <div class="section-head">
      <h2>${esc(libraryLevel)} — মোট ${bn(words.length)}টা শব্দ</h2>
    </div>
    ${words.length === 0
      ? `<p class="muted">এই level-এর শব্দ শীঘ্রই আসছে।</p>`
      : topics.map((t) => {
          const inTopic = words.filter((w) => w.topic === t);
          return `<h3 class="library-topic">${esc(t)} <span class="muted">(${bn(inTopic.length)}টা)</span></h3>
                  <div class="word-list">${inTopic.map(wordCard).join("")}</div>`;
        }).join("")}`;
  $("library-back").addEventListener("click", () => { libraryLevel = null; renderLibrary(); });
}

function openLibrary() {
  if (!user || !progress) return;
  setContext(null, "library", true);
  show("app-view");
  document.querySelectorAll(".tab").forEach((t) =>
    t.classList.toggle("active", t.dataset.tab === "library"));
  document.querySelectorAll(".tab-page").forEach((pg) =>
    pg.classList.toggle("hidden", pg.id !== "tab-library"));
  renderLibrary();
}

// ---------- Practice games ----------
function practicePool() {
  ensureTodaySet();
  const ids = [...new Set([...progress.today.ids, ...progress.learned])];
  return ids.map(wordById).filter(Boolean);
}

async function recordAnswer(word, correct) {
  if (correct) {
    if (progress.weak[word.id]) {
      progress.weak[word.id] -= 1;
      if (progress.weak[word.id] <= 0) delete progress.weak[word.id];
    }
  } else {
    progress.weak[word.id] = (progress.weak[word.id] || 0) + 1;
  }
  touchStreak();
  await persist();
  $("stat-weak").textContent = bn(Object.keys(progress.weak).length);
  renderProgress();
}

let lastGameProgress = 0;

function gameShell(title, bodyHtml) {
  $("game-area").innerHTML = `<div class="game-box"><span class="game-label">${title}</span>${bodyHtml}</div>`;
  // Animate the progress bar from where the last question left it,
  // instead of snapping (the element is re-created each question).
  const fill = $("game-area").querySelector(".progress-fill[data-progress]");
  if (fill) {
    const target = Number(fill.dataset.progress) || 0;
    fill.style.width = `${lastGameProgress}%`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.width = `${target}%`;
    }));
    lastGameProgress = target;
  }
}

function gameMascotRow(mood = "idle", bubble = "") {
  return `<div class="mascot-row-wrap">
    <div class="mascot-row" id="game-mascot">${mascotHtml(mood, bubble, "mascot-game")}</div>
    <button class="ask-badge" type="button">Ask me 💬</button>
  </div>`;
}

function startQuiz(kind) {
  let pool;
  if (kind === "article") pool = practicePool().filter((w) => w.type === "noun");
  else if (kind === "weak") pool = Object.keys(progress.weak).map(wordById).filter(Boolean);
  else pool = practicePool();

  if (pool.length === 0) {
    gameShell("Practice", `<p class="muted">${kind === "weak"
      ? "কোনো weak শব্দ নেই। আগে অন্য game খেলো, ভুল হলে এখানে জমা হবে।"
      : "আগে আজকের শব্দগুলো পড়ো, তারপর practice করো।"}</p>`);
    return;
  }

  lastGameProgress = 0;
  const questions = shuffle(pool).slice(0, 20);
  let i = 0, score = 0;
  const results = [];
  const titles = {
    article: "Article card — article আর অর্থ বেছে নাও",
    meaning: "অর্থ game",
    weak: "Weak শব্দ revision",
  };

  function resultScreen() {
    setContext(null, kind, true);
    const wrong = results.filter((r) => !r.correct);
    const right = results.filter((r) => r.correct);
    const row = (r) => `
      <li class="result-row ${r.correct ? "ok" : "bad"}">
        <span class="result-mark">${r.correct ? "✓" : "✗"}</span>
        <span class="result-word">${articleChip(r.w)}${esc(r.w.word)} <small>(${esc(r.w.meaning)})</small></span>
        <span class="result-detail">${r.correct
          ? `ঠিক উত্তর: ${esc(r.rightAnswer)}`
          : `তুমি দিয়েছিলে: ${esc(r.given)} · ঠিক উত্তর: ${esc(r.rightAnswer)}`}</span>
      </li>`;
    const goodScore = questions.length > 0 && score / questions.length >= 0.6;
    gameShell(titles[kind], `
      ${gameMascotRow(goodScore ? "celebrate" : "sad",
        goodScore ? "হুররে! 🎉" : "কোনো ব্যাপার না, আবার চেষ্টা করো!")}
      <div class="progress-track"><div class="progress-fill" data-progress="100" style="width:100%"></div></div>
      <p class="game-question">Lesson complete! 🎉</p>
      <div class="result-tiles">
        <div class="result-tile"><span class="tile-icon">⭐</span><strong>${bn(score * 10)} XP</strong><small>XP পেয়েছো</small></div>
        <div class="result-tile"><span class="tile-icon">🎯</span><strong>${bn(questions.length ? Math.round((score / questions.length) * 100) : 0)}%</strong><small>ঠিক উত্তর (${bn(score)}/${bn(questions.length)})</small></div>
        <div class="result-tile"><span class="tile-icon">🔥</span><strong>${bn(progress.streak)}</strong><small>দিনের streak</small></div>
      </div>
      <p class="muted">${score === questions.length ? "সব ঠিক! অসাধারণ 🎉" : "ভুলগুলো weak list-এ গেছে, পরে আবার revision হবে।"}</p>
      ${wrong.length ? `<h3 class="result-head bad">✗ যেগুলো ভুল হয়েছে (${bn(wrong.length)}টা)</h3><ul class="result-list">${wrong.map(row).join("")}</ul>` : ""}
      ${right.length ? `<h3 class="result-head ok">✓ যেগুলো ঠিক হয়েছে (${bn(right.length)}টা)</h3><ul class="result-list">${right.map(row).join("")}</ul>` : ""}
      <button class="btn btn-primary" id="game-again">আবার খেলো</button>`);
    if (goodScore) { sfx.fanfare(); setTimeout(() => sfx.hurray(), 650); }
    else sfx.wrong();
    $("game-again").addEventListener("click", () => startQuiz(kind));
  }

  // Combined card (article game + weak nouns): word only on the card,
  // pick article AND meaning below, check, then flip the card for details.
  function combinedCard(w) {
    setContext(w, kind, false, "combined");
    const wrongMeanings = shuffle(
      [...new Map(WORDS.filter((x) => x.id !== w.id && x.meaning !== w.meaning)
        .map((x) => [x.meaning, x])).values()]
    ).slice(0, 3);
    const meaningOptions = shuffle([w, ...wrongMeanings]);
    let selArticle = null, selMeaning = null, answered = false;

    gameShell(titles[kind], `
      ${gameMascotRow("idle", i === 0 ? "article আর অর্থ — দুইটাই বেছে নাও!" : "")}
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / questions.length) * 100)}" style="width:${Math.round((i / questions.length) * 100)}%"></div></div>
      <div class="flashcard combined-card" id="combined-card" role="button" tabindex="0"
           aria-label="উত্তর দেওয়ার পর কার্ড উল্টে details দেখো">
        <div class="flash-inner">
          <div class="flash-face flash-front-face">
            <span class="question-label">Article + অর্থ</span>
            <div class="flash-word">${esc(w.word)}</div>
            <div class="flash-hint" id="combined-hint">নিচে article আর অর্থ বেছে নাও</div>
          </div>
          <div class="flash-face flash-back-face">
            <div class="flash-word">${articleChip(w)}${esc(w.word)}</div>
            <div class="flash-meaning">${esc(w.meaning)}</div>
            ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
            <div class="flash-example">
              <span class="de">${esc(w.example)}</span><br>
              <span class="bn">${esc(w.exampleBn)}</span>
            </div>
            <div class="flash-hint">আবার click করলে কার্ড উল্টে যাবে ↻</div>
          </div>
        </div>
      </div>
      <div class="pick-label">১. Article কোনটা?</div>
      <div class="answer-row" id="article-row">
        ${["der", "die", "das"].map((a) =>
          `<button class="answer-btn pick-btn ${a}" data-article="${a}">${a}</button>`).join("")}
      </div>
      <div class="pick-label">২. বাংলা অর্থ কোনটা?</div>
      <div class="answer-list" id="meaning-row">
        ${meaningOptions.map((o, idx) =>
          `<button class="answer-btn pick-btn answer-option" data-meaning="${esc(o.meaning)}"><span class="option-num">${bn(idx + 1)}</span><span>${esc(o.meaning)}</span></button>`).join("")}
      </div>
      <div class="game-feedback" id="game-feedback"></div>
      <div class="combined-actions">
        <button class="btn btn-primary btn-large" id="combined-check" disabled>Check করো ✓</button>
        <button class="btn btn-primary btn-large hidden" id="combined-next">পরের কার্ড →</button>
      </div>`);

    const syncCheck = () => {
      $("combined-check").disabled = !(selArticle && selMeaning);
    };
    document.querySelectorAll("[data-article]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (answered) return;
        selArticle = btn.dataset.article;
        document.querySelectorAll("[data-article]").forEach((b) =>
          b.classList.toggle("selected", b === btn));
        sfx.click(); syncCheck();
      }));
    document.querySelectorAll("[data-meaning]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (answered) return;
        selMeaning = btn.dataset.meaning;
        document.querySelectorAll("[data-meaning]").forEach((b) =>
          b.classList.toggle("selected", b === btn));
        sfx.click(); syncCheck();
      }));

    const flipCard = () => {
      if (!answered) {
        setMascot("game-mascot", "curious", "আগে উত্তর দাও, তারপর কার্ড উল্টাবে! 🦜");
        return;
      }
      sfx.flip();
      $("combined-card").classList.toggle("flipped");
    };
    $("combined-card").addEventListener("click", flipCard);
    $("combined-card").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipCard(); }
    });

    $("combined-check").addEventListener("click", async () => {
      if (answered || !selArticle || !selMeaning) return;
      answered = true;
      setContext(w, kind, true, "combined");
      const articleOk = selArticle === w.article;
      const meaningOk = selMeaning === w.meaning;
      const correct = articleOk && meaningOk;
      if (correct) score += 1;
      results.push({
        w, correct,
        given: `${selArticle} ${w.word} · ${selMeaning}`,
        rightAnswer: `${w.article} ${w.word} · ${w.meaning}`,
      });
      document.querySelectorAll("[data-article]").forEach((b) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (b.dataset.article === w.article) b.classList.add("correct");
        else if (b.dataset.article === selArticle) b.classList.add("wrong");
      });
      document.querySelectorAll("[data-meaning]").forEach((b) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (b.dataset.meaning === w.meaning) b.classList.add("correct");
        else if (b.dataset.meaning === selMeaning) b.classList.add("wrong");
      });
      $("game-feedback").innerHTML = correct
        ? "✓ Correct! +১০ XP — কার্ডে click করে details দেখো ↻"
        : `✗ ${!articleOk && !meaningOk ? "article আর অর্থ দুইটাই ভুল।"
            : !articleOk ? "article টা ভুল হয়েছে।" : "অর্থটা ভুল হয়েছে।"}
           ঠিক উত্তর: ${articleChip(w)}${esc(w.word)} — ${esc(w.meaning)}।
           কার্ডে click করে details দেখো ↻`;
      $("combined-hint").textContent = "কার্ডে click করে details দেখো ↻";
      if (correct) { sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE)); }
      else { sfx.wrong(); setMascot("game-mascot", "sad", pick(MASCOT_COMFORT)); }
      await recordAnswer(w, correct);
      $("combined-check").classList.add("hidden");
      $("combined-next").classList.remove("hidden");
      $("combined-next").focus();
    });

    $("combined-next").addEventListener("click", () => { i += 1; next(); });
  }

  // Single-question card (meaning game + weak non-nouns), as before.
  function meaningCard(w) {
    setContext(w, kind, false, "meaning");
    const wrong = shuffle(WORDS.filter((x) => x.id !== w.id && x.meaning !== w.meaning)).slice(0, 3);
    const options = shuffle([w, ...wrong]);
    gameShell(titles[kind], `
      ${gameMascotRow("idle", i === 0 ? "শুরু করো, তুমি পারবে!" : "")}
      <div class="game-progress">প্রশ্ন ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / questions.length) * 100)}" style="width:${Math.round((i / questions.length) * 100)}%"></div></div>
      <span class="question-label">Translate the word</span>
      <div class="game-question">${articleChip(w)}${esc(w.word)}</div>
      <div class="game-hint">এর বাংলা অর্থ কোনটা?</div>
      <div class="answer-list">${options.map((o, idx) =>
        `<button class="answer-btn answer-option" data-answer="${esc(o.meaning)}"><span class="option-num">${bn(idx + 1)}</span><span>${esc(o.meaning)}</span></button>`).join("")}</div>
      <div class="game-feedback" id="game-feedback"></div>`);

    document.querySelectorAll(".answer-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const correct = btn.dataset.answer === w.meaning;
        setContext(w, kind, true, "meaning");
        document.querySelectorAll(".answer-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.answer === w.meaning) b.classList.add("correct");
        });
        if (!correct) btn.classList.add("wrong");
        if (correct) score += 1;
        results.push({
          w, correct,
          given: btn.dataset.answer,
          rightAnswer: w.meaning,
        });
        $("game-feedback").textContent = correct
          ? "✓ Correct! +১০ XP"
          : `✗ ভুল। ঠিক উত্তর: ${w.meaning}`;
        if (correct) { sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE)); }
        else { sfx.wrong(); setMascot("game-mascot", "sad", pick(MASCOT_COMFORT)); }
        await recordAnswer(w, correct);
        i += 1;
        setTimeout(next, correct ? 700 : 1600);
      });
    });
  }

  function next() {
    if (i >= questions.length) { resultScreen(); return; }
    const w = questions[i];
    if (kind === "article" || (kind === "weak" && w.type === "noun")) combinedCard(w);
    else meaningCard(w);
  }
  next();
}


function startFlashcards() {
  const pool = practicePool();
  if (pool.length === 0) {
    gameShell("Flashcard", `<p class="muted">আগে আজকের শব্দগুলো পড়ো, তারপর flashcard খেলো।</p>`);
    return;
  }
  lastGameProgress = 0;
  const cards = shuffle(pool);
  let i = 0;

  function next() {
    if (i >= cards.length) {
      setContext(null, "flashcard", true);
      gameShell("Flashcard", `
        ${gameMascotRow("celebrate", "হুররে! 🎉")}
        <div class="progress-track"><div class="progress-fill" data-progress="100" style="width:100%"></div></div>
        <p class="game-question">শেষ! 🎉</p>
        <button class="btn btn-primary" id="game-again">আবার শুরু করো</button>`);
      sfx.fanfare(); setTimeout(() => sfx.hurray(), 650);
      $("game-again").addEventListener("click", startFlashcards);
      return;
    }
    const w = cards[i];
    setContext(w, "flashcard", false, "flashcard");
    gameShell("Flashcard", `
      ${gameMascotRow("idle", i === 0 ? "কার্ডটা উল্টে দেখো!" : "")}
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(cards.length)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / cards.length) * 100)}" style="width:${Math.round((i / cards.length) * 100)}%"></div></div>
      <div class="flashcard" id="flashcard" role="button" tabindex="0" aria-label="কার্ড উল্টে অর্থ দেখো">
        <div class="flash-inner">
          <div class="flash-face flash-front-face">
            <span class="question-label">Flashcard</span>
            <div class="flash-word">${articleChip(w)}${esc(w.word)}</div>
            <div class="flash-hint">অর্থ দেখতে কার্ডে click করো ↻</div>
          </div>
          <div class="flash-face flash-back-face">
            <div class="flash-meaning">${esc(w.meaning)}</div>
            ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
            <div class="flash-example">
              <span class="de">${esc(w.example)}</span><br>
              <span class="bn">${esc(w.exampleBn)}</span>
            </div>
            <div class="flash-hint">আবার click করলে কার্ড উল্টে যাবে ↻</div>
          </div>
        </div>
      </div>
      <div class="answer-row hidden" id="flash-actions">
        <button class="answer-btn correct" id="flash-know">জানি ✓</button>
        <button class="answer-btn wrong" id="flash-dont">জানি না ✗</button>
      </div>`);
    const flip = () => {
      sfx.flip();
      const card = $("flashcard");
      card.classList.toggle("flipped");
      $("flash-actions").classList.remove("hidden");
      if (card.classList.contains("flipped")) {
        setContext(w, "flashcard", true, "flashcard");
        setMascot("game-mascot", "curious", "বাহ! অর্থটা দেখো 👀");
      } else {
        setContext(w, "flashcard", false, "flashcard");
        setMascot("game-mascot", "idle", "");
      }
    };
    $("flashcard").addEventListener("click", flip);
    $("flashcard").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    $("flash-know").addEventListener("click", async () => {
      setContext(w, "flashcard", true, "flashcard");
      sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE));
      await recordAnswer(w, true); i += 1; setTimeout(next, 650);
    });
    $("flash-dont").addEventListener("click", async () => {
      setContext(w, "flashcard", true, "flashcard");
      sfx.wrong(); setMascot("game-mascot", "sad", pick(MASCOT_COMFORT));
      await recordAnswer(w, false); i += 1; setTimeout(next, 900);
    });
  }
  next();
}

// ---------- Auth UI ----------
function authMsg(text, ok = false) {
  const el = $("auth-msg");
  el.textContent = text;
  el.className = "msg " + (ok ? "ok" : "error");
}

function friendlyError(err) {
  const code = err && err.code ? err.code : "";
  const map = {
    "auth/email-already-in-use": "এই email দিয়ে আগেই account আছে। Login করো।",
    "auth/invalid-email": "Email টা ঠিকমতো লেখো।",
    "auth/weak-password": "Password কমপক্ষে ৬ অক্ষরের হতে হবে।",
    "auth/user-not-found": "এই email-এ কোনো account নেই। আগে account খোলো।",
    "auth/wrong-password": "Password ভুল। আবার চেষ্টা করো, বা reset করো।",
    "auth/invalid-credential": "Email বা password ভুল। আবার চেষ্টা করো।",
    "auth/too-many-requests": "অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করো।",
    "auth/popup-closed-by-user": "Google login-এর window বন্ধ হয়ে গেছে। আবার চেষ্টা করো।",
  };
  return map[code] || (err && err.message) || "কিছু একটা ভুল হয়েছে। আবার চেষ্টা করো।";
}

function wireAuth() {
  const email = () => $("auth-email").value;
  const password = () => $("auth-password").value;
  $("login-btn").addEventListener("click", async () => {
    try { await signIn(email(), password()); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("signup-btn").addEventListener("click", async () => {
    try { await signUp(email(), password()); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("google-btn").addEventListener("click", async () => {
    try { await signInGoogle(); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("forgot-btn").addEventListener("click", async () => {
    try { authMsg(await resetPassword(email()), true); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("logout-btn").addEventListener("click", () => signOutUser());
}

// ---------- Setup UI ----------
function wireSetup() {
  $("level-options").innerHTML = LEVELS.map((l) => `
    <button class="option ${l.id === setupChoice.level ? "selected" : ""}" data-level="${l.id}" ${l.available ? "" : "disabled"}>
      ${l.label}${l.available ? "" : " (শীঘ্রই আসছে)"}
    </button>`).join("");
  document.querySelectorAll("#level-options .option").forEach((b) => {
    b.addEventListener("click", () => {
      setupChoice.level = b.dataset.level;
      document.querySelectorAll("#level-options .option").forEach((x) =>
        x.classList.toggle("selected", x === b));
    });
  });
  document.querySelectorAll("#target-options .option").forEach((b) => {
    b.classList.toggle("selected", Number(b.dataset.target) === setupChoice.dailyTarget);
    b.addEventListener("click", () => {
      setupChoice.dailyTarget = Number(b.dataset.target);
      document.querySelectorAll("#target-options .option").forEach((x) =>
        x.classList.toggle("selected", x === b));
    });
  });
  $("custom-target-btn").addEventListener("click", () => {
    const n = validCustomTarget($("custom-target").value);
    if (!n) { $("custom-target").focus(); return; }
    setupChoice.dailyTarget = n;
    document.querySelectorAll("#target-options .option").forEach((x) =>
      x.classList.toggle("selected", Number(x.dataset.target) === n));
  });
  $("setup-done").addEventListener("click", async () => {
    progress.level = setupChoice.level;
    progress.dailyTarget = setupChoice.dailyTarget;
    progress.setupDone = true;
    progress.today = null;
    await persist();
    show("app-view");
    renderAll();
  });
}

// ---------- Tabs & settings ----------
function wireApp() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (progress && !progress.setupDone) { show("setup-view"); return; }
      if (tab.dataset.tab === "library") { openLibrary(); return; }
      document.querySelectorAll(".tab").forEach((t) =>
        t.classList.toggle("active", t.dataset.tab === tab.dataset.tab));
      document.querySelectorAll(".tab-page").forEach((p) =>
        p.classList.toggle("hidden", p.id !== "tab-" + tab.dataset.tab));
      setContext(null, tab.dataset.tab === "home" ? "home" : "practice", true);
    });
  });
  $("go-practice").addEventListener("click", () => {
    document.querySelector('[data-tab="practice"]').click();
  });
  const featured = $("featured-lesson");
  if (featured) featured.addEventListener("click", () => {
    document.querySelector('[data-tab="practice"]').click();
    startQuiz("article");
  });
  document.querySelectorAll(".practice-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.dataset.game === "flashcard") startFlashcards();
      else startQuiz(card.dataset.game);
    });
  });
  document.querySelectorAll("#settings-targets .option").forEach((b) => {
    b.addEventListener("click", async () => {
      progress.dailyTarget = Number(b.dataset.target);
      await persist();
      renderSettings();
      renderProgress();
    });
  });
  $("settings-custom-target-btn").addEventListener("click", async () => {
    const n = validCustomTarget($("settings-custom-target").value);
    if (!n) { $("settings-custom-target").focus(); return; }
    progress.dailyTarget = n;
    await persist();
    renderSettings();
    renderProgress();
  });
  $("library-btn").addEventListener("click", openLibrary);
}

// ---------- Theme (dark / light) ----------
function applyTheme(theme, save) {
  document.documentElement.dataset.theme = theme;
  $("theme-icon").textContent = theme === "dark" ? "☀️" : "🌙";
  $("theme-toggle").setAttribute("aria-label",
    theme === "dark" ? "Light mode চালু করো" : "Dark mode চালু করো");
  if (save) {
    try { localStorage.setItem("dw-theme", theme); } catch (e) {}
  }
}

function wireTheme() {
  // Initial theme was set by the inline script in index.html <head>
  // (saved choice, else prefers-color-scheme) — just sync the icon.
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
  $("theme-toggle").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
  });
  // Follow device changes only while the user has not chosen manually.
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      let saved = null;
      try { saved = localStorage.getItem("dw-theme"); } catch (err) {}
      if (saved !== "dark" && saved !== "light") applyTheme(e.matches ? "dark" : "light", false);
    });
  }
}

// Logo / brand click -> home (আজকের শব্দ)
$("brand-home").addEventListener("click", () => {
  if (user && progress && progress.setupDone) {
    document.querySelector('[data-tab="home"]').click();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- AI Speaking: talk with Tia in German ----------
// Strict pronunciation rule: German text is ONLY ever spoken with a real
// German (de-*) voice. If the device has none, we show a Bengali notice
// and stay silent — never an English voice reading German.
let speakTopic = "";
let speakHistory = [];
let speakBusy = false;
let speakLang = "de-DE";
let lastTiaGerman = "";
let recognition = null;
let listening = false;

function germanVoices() {
  if (!("speechSynthesis" in window)) return [];
  return speechSynthesis.getVoices().filter((v) => /^de([-_]|$)/i.test(v.lang || ""));
}
function pickGermanVoice() {
  const voices = germanVoices();
  if (!voices.length) return null;
  let saved = null;
  try { saved = localStorage.getItem("dw-de-voice"); } catch (e) {}
  if (saved) {
    const match = voices.find((v) => v.voiceURI === saved || v.name === saved);
    if (match) return match;
  }
  const prefer = [/google deutsch/i, /katja/i, /conrad/i, /stefan/i, /hedda/i, /de[-_]DE/i];
  for (const re of prefer) {
    const v = voices.find((x) => re.test(x.name) || re.test(x.lang));
    if (v) return v;
  }
  return voices[0];
}
function refreshVoiceUi() {
  const voices = germanVoices();
  const notes = [];
  if (!("speechSynthesis" in window) || voices.length === 0) {
    notes.push("🔇 এই device/browser-এ German voice পাওয়া যাচ্ছে না, তাই Tia-র জার্মান উচ্চারণ শোনা যাবে না (ভুল English উচ্চারণে বলা হবে না)। Chrome browser ব্যবহার করলে Google Deutsch voice থাকে। লিখে conversation ঠিকই চলবে।");
  }
  if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) {
    notes.push("🎙️ এই browser-এ microphone দিয়ে বলার সুবিধা নেই (Firefox-এ সাধারণত থাকে না)। Chrome/Edge-এ মুখে বলতে পারবে; এখানে লিখে পাঠাও।");
  }
  const note = $("speak-voice-note");
  if (note) {
    note.innerHTML = notes.map(esc).join("<br>");
    note.classList.toggle("hidden", notes.length === 0);
  }
  const row = $("speak-voice-row");
  const picker = $("speak-voice-picker");
  if (row && picker) {
    row.classList.toggle("hidden", voices.length <= 1);
    if (voices.length > 1) {
      const current = pickGermanVoice();
      picker.innerHTML = voices.map((v) =>
        `<option value="${esc(v.voiceURI)}" ${current && v.voiceURI === current.voiceURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("");
    }
  }
  const mic = $("speak-mic");
  if (mic && !(window.SpeechRecognition || window.webkitSpeechRecognition)) mic.disabled = true;
}
function speakGerman(text, rate = 0.9) {
  // Only the German lines are spoken (Bengali explanations stay text).
  const germanOnly = String(text || "").split("\n")
    .filter((line) => !/[\u0980-\u09FF]/.test(line)).join(" ").trim();
  if (!germanOnly) return false;
  const voice = pickGermanVoice();
  if (!voice || !("speechSynthesis" in window)) { refreshVoiceUi(); return false; }
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(germanOnly);
  utter.voice = voice;
  utter.lang = "de-DE";
  utter.rate = rate;
  utter.pitch = 1;
  speechSynthesis.speak(utter);
  return true;
}

function speakBubble(role, text) {
  const box = $("speak-messages");
  const div = document.createElement("div");
  div.className = "speak-msg " + (role === "user" ? "speak-user" : "speak-tia");
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}
function speakStatus(text) { $("speak-status").textContent = text || ""; }

async function speakApi(action, message) {
  if (speakBusy) return null;
  if (aiCountToday() >= AI_DAILY_LIMIT) {
    speakBubble("model", `আজকের মতো আমার AI limit শেষ (${bn(AI_DAILY_LIMIT)}টা)। কাল আবার কথা বলবো, কেমন? 🦜`);
    return null;
  }
  speakBusy = true;
  speakStatus("Tia ভাবছে… 🤔");
  setMascot("speaking-mascot", "curious", "ভাবছি… 🤔");
  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action, message,
        context: {
          source: "speaking", topic: speakTopic,
          level: (progress && progress.level) || "A1", answered: true,
        },
        history: speakHistory.slice(-16),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.reply) {
      bumpAiCount();
      return data.reply;
    }
    if (data.error === "ai_not_configured") {
      speakBubble("model", "আমার AI এখনো চালু হয়নি 🦜 একটু পরেই আসছি!");
    } else if (data.error === "quota" || data.error === "rate_limited") {
      speakBubble("model", "আজ অনেক কথা হয়ে গেছে, আমার একটু বিশ্রাম দরকার 😴 একটু পরে আবার বলো।");
    } else {
      speakBubble("model", "উফ, কিছু একটা গণ্ডগোল হলো। আবার চেষ্টা করো তো!");
    }
    return null;
  } catch (e) {
    speakBubble("model", "Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!");
    return null;
  } finally {
    speakBusy = false;
    speakStatus("");
  }
}

function showTiaReply(reply) {
  const parts = String(reply).split(/\n---\n/);
  const main = parts[0].trim();
  const correction = parts.slice(1).join("\n").trim();
  const bubble = speakBubble("model", main);
  lastTiaGerman = main;
  const replay = document.createElement("button");
  replay.type = "button";
  replay.className = "speak-replay";
  replay.textContent = "🔊 আবার শোনো";
  replay.addEventListener("click", () => speakGerman(main));
  bubble.appendChild(document.createElement("br"));
  bubble.appendChild(replay);
  if (correction) {
    const div = document.createElement("div");
    div.className = "speak-correction";
    div.textContent = correction;
    $("speak-messages").appendChild(div);
    $("speak-messages").scrollTop = $("speak-messages").scrollHeight;
  }
  setMascot("speaking-mascot", "happy", "এবার তুমি বলো! 🎙️");
  speakGerman(main);
}

async function speakSend(text) {
  const clean = String(text || "").trim();
  if (!clean || speakBusy) return;
  speakBubble("user", clean);
  $("speak-input").value = "";
  const reply = await speakApi("speaking", clean);
  speakHistory.push({ role: "user", text: clean });
  if (reply) {
    speakHistory.push({ role: "model", text: reply });
    showTiaReply(reply);
  }
}

async function speakStart() {
  const typed = $("speak-topic-input").value.trim();
  const chip = document.querySelector("#speak-topics .topic-chip.selected");
  speakTopic = typed || (chip ? chip.dataset.topic : "নিজের পরিচয় (sich vorstellen)");
  speakHistory = [];
  $("speak-messages").innerHTML = "";
  $("speak-input-area").classList.remove("hidden");
  $("speak-end").classList.remove("hidden");
  $("speak-start").textContent = "↻ নতুন করে শুরু করো";
  speakBubble("model", `Topic: ${speakTopic} — Tia জার্মানে শুরু করছে…`);
  const reply = await speakApi("speaking", "");
  if (reply) {
    speakHistory.push({ role: "model", text: reply });
    showTiaReply(reply);
  }
}

async function speakEnd() {
  if (speakBusy || speakHistory.length === 0) return;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const reply = await speakApi("speaking-summary", "");
  if (reply) {
    const div = document.createElement("div");
    div.className = "speak-summary";
    div.textContent = reply;
    $("speak-messages").appendChild(div);
    $("speak-messages").scrollTop = $("speak-messages").scrollHeight;
    setMascot("speaking-mascot", "celebrate", "দারুণ practice হলো! 🎉");
    sfx.fanfare();
  }
  $("speak-input-area").classList.add("hidden");
  $("speak-end").classList.add("hidden");
  $("speak-start").textContent = "🎙️ আবার কথা শুরু করো";
}

function toggleMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { refreshVoiceUi(); return; }
  if (listening && recognition) { recognition.stop(); return; }
  recognition = new SR();
  recognition.lang = speakLang;
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.onresult = (e) => {
    let transcript = "";
    for (const result of e.results) transcript += result[0].transcript;
    $("speak-input").value = transcript;
  };
  recognition.onerror = (e) => {
    const messages = {
      "not-allowed": "Microphone-এর অনুমতি দেওয়া হয়নি। Browser-এর address bar থেকে mic allow করো, তারপর আবার চেষ্টা করো।",
      "service-not-allowed": "Microphone-এর অনুমতি দেওয়া হয়নি। Browser settings থেকে mic allow করো।",
      "no-speech": "কিছু শোনা যায়নি। আবার mic চেপে একটু জোরে বলো।",
      "audio-capture": "Microphone পাওয়া যাচ্ছে না। Mic ঠিকমতো লাগানো আছে কিনা দেখো।",
      "network": "Internet-এ সমস্যা হচ্ছে, voice চেনা যাচ্ছে না। লিখে পাঠাতে পারো।",
    };
    speakStatus(messages[e.error] || "Voice চেনা যায়নি। আবার চেষ্টা করো, অথবা লিখে পাঠাও।");
  };
  recognition.onend = () => {
    listening = false;
    $("speak-mic").classList.remove("listening");
    $("speak-mic").textContent = "🎙️";
    if ($("speak-input").value.trim()) speakStatus("শুনেছি! ঠিক থাকলে পাঠাও চাপ দাও, চাইলে বদলেও নিতে পারো।");
  };
  try {
    recognition.start();
    listening = true;
    $("speak-mic").classList.add("listening");
    $("speak-mic").textContent = "⏹️";
    speakStatus(speakLang === "de-DE" ? "শুনছি… জার্মানে বলো 🇩🇪" : "শুনছি… বাংলায় বলো 🇧🇩");
  } catch (e) {
    speakStatus("Microphone শুরু করা যায়নি। আবার চেষ্টা করো, অথবা লিখে পাঠাও।");
  }
}

function wireSpeaking() {
  setMascot("speaking-mascot", "idle", "Hallo! কথা বলবে? 🎙️");
  refreshVoiceUi();
  if ("speechSynthesis" in window) {
    speechSynthesis.onvoiceschanged = refreshVoiceUi;
    speechSynthesis.getVoices();
  }
  document.querySelectorAll("#speak-topics .topic-chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      document.querySelectorAll("#speak-topics .topic-chip").forEach((c) =>
        c.classList.toggle("selected", c === chip));
      $("speak-topic-input").value = "";
      sfx.click();
    }));
  $("speak-voice-picker").addEventListener("change", (e) => {
    try { localStorage.setItem("dw-de-voice", e.target.value); } catch (err) {}
    speakGerman("Hallo! Ich bin Tia. Sprich mit mir Deutsch!");
  });
  $("speak-start").addEventListener("click", speakStart);
  $("speak-end").addEventListener("click", speakEnd);
  $("speak-send").addEventListener("click", () => speakSend($("speak-input").value));
  $("speak-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); speakSend($("speak-input").value); }
  });
  $("speak-mic").addEventListener("click", toggleMic);
  const setLang = (lang) => {
    speakLang = lang;
    $("speak-lang-de").classList.toggle("active", lang === "de-DE");
    $("speak-lang-bn").classList.toggle("active", lang === "bn-BD");
    $("speak-input").placeholder = lang === "de-DE"
      ? "মুখে জার্মানে বলো, অথবা এখানে লিখে পাঠাও…"
      : "বাংলায় জিজ্ঞেস করো — মুখে বলো বা লেখো…";
  };
  $("speak-lang-de").addEventListener("click", () => setLang("de-DE"));
  $("speak-lang-bn").addEventListener("click", () => setLang("bn-BD"));
  $("speak-where-wrong").addEventListener("click", () =>
    speakSend("আমার আগের জার্মান উত্তরটায় কোথায় ভুল হলো? বাংলায় বুঝিয়ে দাও, আর improve করবো কীভাবে বলো।"));
  $("speak-slower").addEventListener("click", () => {
    if (lastTiaGerman) speakGerman(lastTiaGerman, 0.72);
  });
}

// ---------- Boot ----------
$("demo-banner").classList.toggle("hidden", FIREBASE_MODE);
wireTheme();
wireSound();
wireAuth();
wireSetup();
wireApp();
wireAskTia();
wireSpeaking();
setMascot("auth-mascot", "idle", "Hallo! আমি Tia 🦜");

initAuth(async (u) => {
  user = u;
  $("user-box").classList.toggle("hidden", !u);
  if (!u) {
    progress = null;
    show("auth-view");
    return;
  }
  $("user-email").textContent = u.email;
  progress = (await loadProgress(u.uid)) || defaultProgress();
  if (!progress.setupDone) {
    show("setup-view");
  } else {
    show("app-view");
    renderAll();
  }
});
