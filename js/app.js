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
      if (progress.learned.includes(id)) {
        progress.learned = progress.learned.filter((x) => x !== id);
      } else {
        progress.learned.push(id);
        touchStreak();
        progress.history[todayStr()] = (progress.history[todayStr()] || 0) + 1;
      }
      await persist();
      renderHome();
      renderProgress();
    });
  });
}

function renderProgress() {
  const total = WORDS.filter((w) => w.level === progress.level).length;
  const pct = total ? Math.round((progress.learned.length / total) * 100) : 0;
  $("progress-summary").innerHTML = `
    <p>Level <strong>${progress.level}</strong> · প্রতিদিন <strong>${bn(progress.dailyTarget)}টা</strong> শব্দ ·
    মোট শেখা <strong>${bn(progress.learned.length)}/${bn(total)}</strong> (${bn(pct)}%) ·
    Streak <strong>${bn(progress.streak)} দিন</strong> 🔥</p>`;
  $("learned-list").innerHTML = progress.learned.length
    ? progress.learned.map((id) => { const w = wordById(id); return w ? `<span class="chip">${articleChip(w)}${esc(w.word)}</span>` : ""; }).join("")
    : `<span class="muted">এখনো কোনো শব্দ শেখা হয়নি।</span>`;
  const weakIds = Object.keys(progress.weak);
  $("weak-list").innerHTML = weakIds.length
    ? weakIds.map((id) => { const w = wordById(id); return w ? `<span class="chip weak">${articleChip(w)}${esc(w.word)} (${bn(progress.weak[id])} বার ভুল)</span>` : ""; }).join("")
    : `<span class="muted">কোনো weak শব্দ নেই। দারুণ!</span>`;
}

function renderSettings() {
  $("settings-levels").innerHTML = LEVELS.map((l) => `
    <button class="option ${progress.level === l.id ? "selected" : ""}" data-level="${l.id}" ${l.available ? "" : "disabled"}>
      ${l.label}${l.available ? "" : " (শীঘ্রই আসছে)"}
    </button>`).join("");
  document.querySelectorAll("#settings-targets .option").forEach((b) => {
    b.classList.toggle("selected", Number(b.dataset.target) === progress.dailyTarget);
  });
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

function gameShell(title, bodyHtml) {
  $("game-area").innerHTML = `<div class="game-box"><h3>${title}</h3>${bodyHtml}</div>`;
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

  const questions = shuffle(pool).slice(0, 20);
  let i = 0, score = 0;
  const titles = { article: "Article game — der, die নাকি das?", meaning: "অর্থ game", weak: "Weak শব্দ revision" };

  function next() {
    if (i >= questions.length) {
      gameShell(titles[kind], `
        <p class="game-question">${bn(score)}/${bn(questions.length)} ঠিক!</p>
        <p class="muted">${score === questions.length ? "সব ঠিক! অসাধারণ 🎉" : "ভুলগুলো weak list-এ গেছে, পরে আবার revision হবে।"}</p>
        <button class="btn btn-primary" id="game-again">আবার খেলো</button>`);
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
      <div class="game-progress">প্রশ্ন ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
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
        $("game-feedback").textContent = correct
          ? "✓ ঠিক!"
          : `✗ ভুল। ঠিক উত্তর: ${isArticle ? `${w.article} ${w.word}` : w.meaning}`;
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
  const cards = shuffle(pool);
  let i = 0;

  function next() {
    if (i >= cards.length) {
      gameShell("Flashcard", `
        <p class="game-question">শেষ! 🎉</p>
        <button class="btn btn-primary" id="game-again">আবার শুরু করো</button>`);
      $("game-again").addEventListener("click", startFlashcards);
      return;
    }
    const w = cards[i];
    gameShell("Flashcard", `
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(cards.length)}</div>
      <div class="flashcard" id="flashcard">
        <div class="front">${articleChip(w)}${esc(w.word)}</div>
        <div class="back hidden" id="flash-back">
          ${esc(w.meaning)}<br>
          <span class="muted">${esc(w.example)} — ${esc(w.exampleBn)}</span>
        </div>
        <div class="muted" id="flash-hint">অর্থ দেখতে কার্ডে click করো</div>
      </div>
      <div class="answer-row hidden" id="flash-actions">
        <button class="answer-btn correct" id="flash-know">জানি ✓</button>
        <button class="answer-btn wrong" id="flash-dont">জানি না ✗</button>
      </div>`);
    $("flashcard").addEventListener("click", () => {
      $("flash-back").classList.remove("hidden");
      $("flash-hint").classList.add("hidden");
      $("flash-actions").classList.remove("hidden");
    });
    $("flash-know").addEventListener("click", async () => { await recordAnswer(w, true); i += 1; next(); });
    $("flash-dont").addEventListener("click", async () => { await recordAnswer(w, false); i += 1; next(); });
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
}

// ---------- Boot ----------
$("demo-banner").classList.toggle("hidden", FIREBASE_MODE);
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
