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
  // Full-body Tia: head matches the selected logo face (green parrot,
  // red/gold crest, pink cheeks); wings act as arms/hands, legs/feet step.
  return `
  <svg class="mascot-svg" viewBox="0 0 140 152" aria-hidden="true">
    <g class="mascot-whole">
      <g class="mascot-tail">
        <path d="M48 112l-16 26 15-4 8-17z" fill="#0e7a4a"/>
        <path d="M60 118l-7 27 14-8 3-17z" fill="#dd0000"/>
      </g>
      <g class="leg leg-left">
        <path d="M59 118v18" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
        <path class="foot" d="M50 140h18M59 136v6" stroke="#d97706" stroke-width="4.4" stroke-linecap="round" fill="none"/>
      </g>
      <g class="leg leg-right">
        <path d="M81 118v18" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
        <path class="foot" d="M72 140h18M81 136v6" stroke="#d97706" stroke-width="4.4" stroke-linecap="round" fill="none"/>
      </g>
      <g class="wing wing-left">
        <path d="M46 74c-14 3-24 17-23 34 3 4 8 5 12 2 8-6 13-18 14-30z" fill="#0e7a4a"/>
        <path d="M31 104l-6 8M38 108l-3 9" stroke="#0e7a4a" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g class="wing wing-right">
        <path d="M94 74c14 3 24 17 23 34-3 4-8 5-12 2-8-6-13-18-14-30z" fill="#0e7a4a"/>
        <path d="M109 104l6 8M102 108l3 9" stroke="#0e7a4a" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g class="mascot-torso">
        <ellipse cx="70" cy="94" rx="31" ry="34" fill="#1e9e57"/>
        <ellipse cx="70" cy="103" rx="19" ry="23" fill="#ffffff"/>
      </g>
      <g class="mascot-head">
        <path class="crest crest-red" d="M56 26c-3-12 2-21 12-25-2 9 0 16 5 21z" fill="#dd0000"/>
        <path class="crest crest-gold" d="M72 22c2-12 10-19 20-19-5 8-6 15-4 21z" fill="#ffcc00"/>
        <ellipse cx="70" cy="50" rx="31" ry="30" fill="#1e9e57"/>
        <ellipse cx="70" cy="61" rx="20" ry="19" fill="#ffffff"/>
        <g class="eyes">
          <circle cx="57" cy="47" r="8.6" fill="#ffffff"/>
          <circle cx="83" cy="47" r="8.6" fill="#ffffff"/>
          <circle class="pupil" cx="57" cy="48.4" r="4.2" fill="#17211b"/>
          <circle class="pupil" cx="83" cy="48.4" r="4.2" fill="#17211b"/>
          <circle cx="58.7" cy="46.6" r="1.5" fill="#ffffff"/>
          <circle cx="84.7" cy="46.6" r="1.5" fill="#ffffff"/>
          <path class="lid lid-left" d="M48.4 47a8.6 8.6 0 0 1 17.2 0z" fill="#1e9e57"/>
          <path class="lid lid-right" d="M74.4 47a8.6 8.6 0 0 1 17.2 0z" fill="#1e9e57"/>
        </g>
        <path class="beak" d="M61 58c3-3.4 15-3.4 18 0-1.8 6.4-5.4 10-9 10s-7.2-3.6-9-10z" fill="#f59e0b"/>
        <path class="beak-low" d="M65 68.5c3.2 2 6.8 2 10 0-1.2 3.6-3 5.4-5 5.4s-3.8-1.8-5-5.4z" fill="#d97706"/>
        <circle class="cheek" cx="45" cy="61" r="5.2" fill="#f6b8c1" opacity=".85"/>
        <circle class="cheek" cx="95" cy="61" r="5.2" fill="#f6b8c1" opacity=".85"/>
      </g>
    </g>
  </svg>`;
}

function mascotHtml(mood = "idle", bubble = "", sizeClass = "") {
  return `<div class="mascot mood-${mood} ${sizeClass}" role="img" aria-label="Tia, তোমার শেখার বন্ধু">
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
  const dayIndex = Math.floor(Date.now() / 86400000);
  setMascot("home-mascot", "idle", HOME_LINES[dayIndex % HOME_LINES.length], "mascot-home");
  $("stat-streak").textContent = bn(progress.streak);
  $("stat-learned").textContent = bn(progress.learned.length);
  $("stat-weak").textContent = bn(Object.keys(progress.weak).length);

  const ids = progress.today.ids;
  const doneCount = ids.filter((id) => progress.learned.includes(id)).length;
  $("today-title").textContent = `আজকের শব্দ (${progress.level})`;
  $("today-note").textContent = ids.length === 0
    ? "এই level-এর সব শব্দ শেখা শেষ! Practice tab-এ revision করো।"
    : `আজ ${bn(ids.length)}টা শব্দের মধ্যে ${bn(doneCount)}টা শেখা হয়েছে। প্রতিটা পড়ে "শিখেছি" চাপ দাও।`;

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
  show("app-view");
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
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
  $("game-area").innerHTML = `<div class="game-box"><h3>${title}</h3>${bodyHtml}</div>`;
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
  return `<div class="mascot-row" id="game-mascot">${mascotHtml(mood, bubble, "mascot-game")}</div>`;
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
  const titles = { article: "Article game — der, die নাকি das?", meaning: "অর্থ game", weak: "Weak শব্দ revision" };

  function next() {
    if (i >= questions.length) {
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
        <p class="game-question">${bn(score)}/${bn(questions.length)} ঠিক!</p>
        <p class="muted">${score === questions.length ? "সব ঠিক! অসাধারণ 🎉" : "ভুলগুলো weak list-এ গেছে, পরে আবার revision হবে।"}</p>
        ${wrong.length ? `<h3 class="result-head bad">✗ যেগুলো ভুল হয়েছে (${bn(wrong.length)}টা)</h3><ul class="result-list">${wrong.map(row).join("")}</ul>` : ""}
        ${right.length ? `<h3 class="result-head ok">✓ যেগুলো ঠিক হয়েছে (${bn(right.length)}টা)</h3><ul class="result-list">${right.map(row).join("")}</ul>` : ""}
        <button class="btn btn-primary" id="game-again">আবার খেলো</button>`);
      if (goodScore) { sfx.fanfare(); setTimeout(() => sfx.hurray(), 650); }
      else sfx.wrong();
      $("game-again").addEventListener("click", () => startQuiz(kind));
      return;
    }
    const w = questions[i];
    const isArticle = kind === "article" || (kind === "weak" && w.type === "noun" && Math.random() < 0.5);
    let optionsHtml, check;

    if (isArticle) {
      optionsHtml = ["der", "die", "das"].map((a) =>
        `<button class="answer-btn ${a}" data-answer="${a}">${a}</button>`).join("");
      check = (a) => a === w.article;
    } else {
      const wrong = shuffle(WORDS.filter((x) => x.id !== w.id)).slice(0, 3);
      const options = shuffle([w, ...wrong]);
      optionsHtml = options.map((o) =>
        `<button class="answer-btn" data-answer="${esc(o.meaning)}">${esc(o.meaning)}</button>`).join("");
      check = (a) => a === w.meaning;
    }

    gameShell(titles[kind], `
      ${gameMascotRow("idle", i === 0 ? "শুরু করো, তুমি পারবে!" : "")}
      <div class="game-progress">প্রশ্ন ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / questions.length) * 100)}" style="width:${Math.round((i / questions.length) * 100)}%"></div></div>
      <div class="game-question">${isArticle ? `___ ${esc(w.word)}` : `${articleChip(w)}${esc(w.word)}`}</div>
      <div class="game-hint">${isArticle ? `অর্থ: ${esc(w.meaning)}` : "এর বাংলা অর্থ কোনটা?"}</div>
      <div class="answer-row">${optionsHtml}</div>
      <div class="game-feedback" id="game-feedback"></div>`);

    document.querySelectorAll(".answer-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const correct = check(btn.dataset.answer);
        document.querySelectorAll(".answer-btn").forEach((b) => {
          b.disabled = true;
          if (check(b.dataset.answer)) b.classList.add("correct");
        });
        if (!correct) btn.classList.add("wrong");
        if (correct) score += 1;
        results.push({
          w, correct,
          given: isArticle ? `${btn.dataset.answer} ${w.word}` : btn.dataset.answer,
          rightAnswer: isArticle ? `${w.article} ${w.word}` : w.meaning,
        });
        $("game-feedback").textContent = correct
          ? "✓ ঠিক!"
          : `✗ ভুল। ঠিক উত্তর: ${isArticle ? `${w.article} ${w.word}` : w.meaning}`;
        if (correct) { sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE)); }
        else { sfx.wrong(); setMascot("game-mascot", "sad", pick(MASCOT_COMFORT)); }
        await recordAnswer(w, correct);
        i += 1;
        setTimeout(next, correct ? 700 : 1600);
      });
    });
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
    gameShell("Flashcard", `
      ${gameMascotRow("idle", i === 0 ? "কার্ডটা উল্টে দেখো!" : "")}
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(cards.length)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / cards.length) * 100)}" style="width:${Math.round((i / cards.length) * 100)}%"></div></div>
      <div class="flashcard" id="flashcard" role="button" tabindex="0" aria-label="কার্ড উল্টে অর্থ দেখো">
        <div class="flash-inner">
          <div class="flash-face flash-front-face">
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
        setMascot("game-mascot", "curious", "বাহ! অর্থটা দেখো 👀");
      } else {
        setMascot("game-mascot", "idle", "");
      }
    };
    $("flashcard").addEventListener("click", flip);
    $("flashcard").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    $("flash-know").addEventListener("click", async () => {
      sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE));
      await recordAnswer(w, true); i += 1; setTimeout(next, 650);
    });
    $("flash-dont").addEventListener("click", async () => {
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
      document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.querySelectorAll(".tab-page").forEach((p) =>
        p.classList.toggle("hidden", p.id !== "tab-" + tab.dataset.tab));
    });
  });
  $("go-practice").addEventListener("click", () => {
    document.querySelector('[data-tab="practice"]').click();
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

// ---------- Boot ----------
$("demo-banner").classList.toggle("hidden", FIREBASE_MODE);
wireTheme();
wireSound();
wireAuth();
wireSetup();
wireApp();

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
