// Auth + progress storage.
//
// Two modes:
// 1. Firebase mode — when firebase-config.js contains a real config.
//    Email/password accounts, Google sign-in, password-reset email,
//    and per-user progress in Cloud Firestore (users/{uid}).
// 2. Demo mode — no config yet. Accounts and progress live in this
//    browser's localStorage so the prototype can be tried immediately.
//    Demo mode is only for trying the site on one device; real users
//    need Firebase mode (see README).

const config = typeof window !== "undefined" ? window.FIREBASE_CONFIG : null;
export const FIREBASE_MODE = Boolean(config && config.apiKey && !config.apiKey.includes("YOUR_"));

let fb = null; // firebase handles, loaded lazily

async function loadFirebase() {
  if (fb) return fb;
  const [{ initializeApp }, authMod, fsMod] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
  ]);
  const app = initializeApp(config);
  fb = { auth: authMod.getAuth(app), db: fsMod.getFirestore(app), authMod, fsMod };
  return fb;
}

// ---------- Demo-mode helpers ----------
const LS_USERS = "dvb_demo_users";
const LS_SESSION = "dvb_demo_session";

function demoUsers() {
  try { return JSON.parse(localStorage.getItem(LS_USERS)) || {}; } catch { return {}; }
}
function saveDemoUsers(u) { localStorage.setItem(LS_USERS, JSON.stringify(u)); }

async function hashPassword(salt, password) {
  const data = new TextEncoder().encode(salt + ":" + password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ---------- Public API ----------
// onUser(user|null) is called whenever login state changes.
// user = { uid, email, displayName }
// onError(err) (optional) receives redirect sign-in errors so the UI can
// show a friendly message instead of failing silently.
export async function initAuth(onUser, onError) {
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    // Complete a Google sign-in that fell back to redirect (popup blocked).
    // onAuthStateChanged below then fires with the signed-in user, which
    // loads their progress as usual.
    try {
      await authMod.getRedirectResult(auth);
    } catch (err) {
      if (onError) onError(err);
    }
    authMod.onAuthStateChanged(auth, (u) => {
      if (u && u.email && u.emailVerified)
        recordUserContact(u).catch(() => {});
      onUser(u ? {
        uid: u.uid, email: u.email, displayName: u.displayName || "",
        providers: (u.providerData || []).map((p) => p.providerId),
        emailVerified: Boolean(u.emailVerified),
      } : null);
    });
  } else {
    const email = localStorage.getItem(LS_SESSION);
    const users = demoUsers();
    onUser(email && users[email] ? { uid: users[email].uid, email, displayName: "", providers: ["password"], emailVerified: true } : null);
  }
}

export async function signUp(email, password) {
  email = email.trim().toLowerCase();
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    const cred = await authMod.createUserWithEmailAndPassword(auth, email, password);
    // Firebase sends a verification LINK (no 6-digit code without a mail
    // sender): clicking it proves inbox control. Account stays gated
    // in the UI until emailVerified is true.
    await authMod.sendEmailVerification(cred.user, {
      url: location.origin + location.pathname + "?verified=1",
      handleCodeInApp: false,
    });
    return { needsVerification: true, email };
  }
  const users = demoUsers();
  if (users[email]) throw new Error("এই email দিয়ে আগেই account আছে। Login করো।");
  const salt = Math.random().toString(36).slice(2);
  users[email] = { uid: "demo-" + email, salt, hash: await hashPassword(salt, password) };
  saveDemoUsers(users);
  localStorage.setItem(LS_SESSION, email);
  location.reload();
}

export async function signIn(email, password) {
  email = email.trim().toLowerCase();
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    const cred = await authMod.signInWithEmailAndPassword(auth, email, password);
    const providers = (cred.user.providerData || []).map((x) => x.providerId);
    if (!cred.user.emailVerified && providers.includes("password") &&
        !providers.includes("google.com"))
      return { needsVerification: true, email };
    return { needsVerification: false, email };
  }
  const users = demoUsers();
  const u = users[email];
  if (!u || u.hash !== (await hashPassword(u.salt, password))) {
    throw new Error("Email বা password ভুল। আবার চেষ্টা করো।");
  }
  localStorage.setItem(LS_SESSION, email);
  location.reload();
}

export async function resendVerification() {
  if (!FIREBASE_MODE) throw new Error("Demo mode-এ verification email যায় না।");
  const { auth, authMod } = await loadFirebase();
  const u = auth.currentUser;
  if (!u) throw new Error("আগে login করো, তারপর verification link আবার পাঠাও।");
  if (u.emailVerified) return "তোমার email আগেই verify করা আছে।";
  await authMod.sendEmailVerification(u, {
    url: location.origin + location.pathname + "?verified=1",
    handleCodeInApp: false,
  });
  return "Verification link আবার তোমার email-এ পাঠানো হয়েছে। Inbox (আর spam folder) দেখো।";
}
export async function checkEmailVerified() {
  if (!FIREBASE_MODE) return true;
  const { auth } = await loadFirebase();
  const u = auth.currentUser;
  if (!u) return false;
  await u.reload();
  if (u.emailVerified) { try { await u.getIdToken(true); } catch {} }
  return Boolean(u.emailVerified);
}
// Password account not yet verified = account not usable yet.
export function needsEmailVerification(u) {
  if (!u || u.emailVerified) return false;
  const providers = u.providers || [];
  return providers.includes("password") && !providers.includes("google.com");
}
export async function signInGoogle() {
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    const provider = new authMod.GoogleAuthProvider();
    // Always show account chooser: silently picking another signed-in
    // Gmail creates a different uid with empty progress (2026-12-26
    // incident: AL AMIN German account instead of @alamin account).
    provider.setCustomParameters({ prompt: "select_account" });
    const startedAt = Date.now();
    try {
      await authMod.signInWithPopup(auth, provider);
    } catch (err) {
      const code = err && err.code ? err.code : "";
      // Some browsers block the popup outright; others close it instantly,
      // which surfaces as popup-closed-by-user. Either way, fall back to a
      // full-page redirect — initAuth() completes it via getRedirectResult.
      // A popup the user deliberately closed after a moment is not retried.
      const blocked = code === "auth/popup-blocked";
      const closedInstantly =
        code === "auth/popup-closed-by-user" && Date.now() - startedAt < 1500;
      if (blocked || closedInstantly) {
        await authMod.signInWithRedirect(auth, provider);
        return;
      }
      throw err;
    }
    return;
  }
  throw new Error("Demo mode-এ Google login নেই। Firebase connect করলে চালু হবে। আপাতত email দিয়ে account খোলো।");
}

// Link an email/password credential to the currently signed-in user
// (e.g. after Google sign-in), so they can also log in with
// email + password from then on.
export async function linkPassword(password) {
  if (!FIREBASE_MODE) throw new Error("Demo mode-এ password সেট করা যায় না।");
  const { auth, authMod } = await loadFirebase();
  const u = auth.currentUser;
  if (!u || !u.email) throw new Error("আগে login করো, তারপর password সেট করো।");
  const credential = authMod.EmailAuthProvider.credential(u.email, password);
  await authMod.linkWithCredential(u, credential);
}

export async function resetPassword(email) {
  email = email.trim().toLowerCase();
  if (!email) throw new Error("আগে তোমার email টা লেখো।");
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    await authMod.sendPasswordResetEmail(auth, email);
    return "Password reset link তোমার email-এ পাঠানো হয়েছে। Inbox (আর spam folder) দেখো।";
  }
  return "Demo mode-এ reset email যায় না। Firebase connect করলে email-এ reset link যাবে।";
}

// ---------- Admin email verification (hidden admin page) ----------
// Firebase email-link (passwordless) sign-in: a one-time link is
// emailed to the admin Gmail; opening it proves control of that
// inbox. Requires "Email link (passwordless sign-in)" enabled under
// Firebase Console > Authentication > Sign-in method > Email/Password.
// There is no mail sender in this project for a 6-digit code, so the
// emailed link is the verification (same proof: inbox control).
export async function sendEmailSignInLink(email, url) {
  if (!FIREBASE_MODE) throw new Error("Demo mode-এ email verification নেই।");
  const { auth, authMod } = await loadFirebase();
  await authMod.sendSignInLinkToEmail(auth, email.trim().toLowerCase(), {
    url, handleCodeInApp: true,
  });
}
export async function isEmailSignInLink(url) {
  if (!FIREBASE_MODE) return false;
  const { auth, authMod } = await loadFirebase();
  return authMod.isSignInWithEmailLink(auth, url);
}
export async function completeEmailSignInLink(email, url) {
  if (!FIREBASE_MODE) throw new Error("Demo mode-এ email verification নেই।");
  const { auth, authMod } = await loadFirebase();
  const cred = await authMod.signInWithEmailLink(
    auth, email.trim().toLowerCase(), url);
  const u = cred.user;
  return { uid: u.uid, email: u.email || "" };
}
export async function signOutUser() {
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    await authMod.signOut(auth);
    return;
  }
  localStorage.removeItem(LS_SESSION);
  location.reload();
}

// ---------- Progress ----------
// Local recovery backup (2026-12-26 incident): Firebase progress had
// NO local copy, so a server-side reset / wrong-account login left
// nothing to restore from. Every save now also writes a same-uid
// local backup, and login restores+merges it when the server copy is
// empty or drastically poorer. Keys audited: the only pre-existing
// progress key was demo-mode "dvb_progress_<uid>"; there was no
// "dw-progress" key. Canonical keys are uid-scoped so one account's
// backup can never be restored into another account on a shared
// device; a generic legacy "dw-progress" is accepted only when the
// stored value itself carries this uid.
const localProgressKey = (uid) => "dw-progress:" + uid;
const localProgressRichKey = (uid) => "dw-progress-backup:" + uid;
function cloneJson(x) {
  try { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  catch { return null; }
}
function unwrapLocalProgress(raw, uid, uidScopedKey) {
  if (!raw || typeof raw !== "object") return null;
  // Wrapper written by backupLocalProgress: {uid, at, progress}.
  if (raw.progress && typeof raw.progress === "object") {
    return raw.uid === uid ? raw.progress : null;
  }
  const owner = raw.uid || raw.ownerUid || raw.progressOwner || "";
  if (owner) return owner === uid ? raw : null;
  // Bare progress with no owner proof: trust only uid-scoped keys.
  return uidScopedKey ? raw : null;
}
export function readLocalProgressBackup(uid) {
  if (!uid || typeof localStorage === "undefined") return null;
  const specific = [localProgressRichKey(uid), localProgressKey(uid),
    "dvb_progress_" + uid, "dw-progress-" + uid, "dw_progress_" + uid];
  const keys = [...specific];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && /progress/i.test(k) && (k.includes(uid) || k === "dw-progress") &&
          !keys.includes(k)) keys.push(k);
    }
  } catch { /* storage unavailable: specific keys still tried */ }
  let best = null;
  for (const key of keys) {
    let parsed = null;
    try { parsed = JSON.parse(localStorage.getItem(key)); } catch { continue; }
    const candidate = unwrapLocalProgress(parsed, uid, key !== "dw-progress");
    if (candidate && progressScore(candidate) > progressScore(best))
      best = candidate;
  }
  return best ? cloneJson(best) : null;
}
function writeLocalProgress(key, uid, progress) {
  const value = JSON.stringify({ uid, at: Date.now(), progress });
  try { localStorage.setItem(key, value); return true; } catch { /* quota */ }
  // Quota (chats/photo are the big fields): keep a core backup so
  // learned/XP/identity still recover even if the full copy cannot fit.
  try {
    const core = { ...progress, tiaChats: { activeId: "", chats: [] },
      tiaTrash: [], profilePic: progress.profilePic || "" };
    localStorage.setItem(key, JSON.stringify(
      { uid, at: Date.now(), core: true, progress: core }));
    return true;
  } catch { return false; }
}
export function backupLocalProgress(uid, progress) {
  if (!uid || !progress || typeof progress !== "object" ||
      typeof localStorage === "undefined") return false;
  const existing = readLocalProgressBackup(uid);
  // Never let an empty/reset save erase a richer local backup: that
  // backup is exactly what recovery needs after such an incident.
  if (isResetAttempt(existing, progress)) return false;
  let ok = writeLocalProgress(localProgressKey(uid), uid, progress);
  // Richest-ever copy: only replaced by an equally rich or richer save,
  // so normal unmarking cannot shrink the recovery snapshot.
  if (progressScore(progress) >= progressScore(existing))
    ok = writeLocalProgress(localProgressRichKey(uid), uid, progress) || ok;
  return ok;
}
// Merge two progress copies without losing anything either side has:
// union of learned/path/grammar/chests/chats, max of stars/weak/XP,
// identity fields from whichever side has them. Base = richer copy.
export function mergeProgress(a, b) {
  if (!a || typeof a !== "object") return cloneJson(b) || null;
  if (!b || typeof b !== "object") return cloneJson(a);
  const [rich, other] = progressScore(a) >= progressScore(b) ? [a, b] : [b, a];
  const out = cloneJson(rich);
  const arr = (x) => Array.isArray(x) ? x : [];
  const obj = (x) => x && typeof x === "object" && !Array.isArray(x) ? x : {};
  const union = (x, y) => [...new Set([...arr(x), ...arr(y)])];
  const maxObj = (x, y) => {
    const r = { ...obj(x) };
    for (const [k, v] of Object.entries(obj(y)))
      r[k] = Math.max(Number(r[k]) || 0, Number(v) || 0);
    return r;
  };
  out.setupDone = Boolean(a.setupDone || b.setupDone);
  for (const f of ["name", "username", "profilePic"])
    if (!out[f]) out[f] = other[f] || "";
  const rank = { A1: 0, A2: 1, B1: 2 };
  for (const f of ["level", "highestLevel"])
    if ((rank[other[f]] || 0) > (rank[out[f]] || 0)) out[f] = other[f];
  out.dailyTargets = { ...obj(other.dailyTargets), ...obj(rich.dailyTargets) };
  out.learned = union(a.learned, b.learned);
  out.learnedAt = { ...obj(other.learnedAt) };
  for (const [k, v] of Object.entries(obj(rich.learnedAt)))
    if (!out.learnedAt[k] || String(v) < String(out.learnedAt[k]))
      out.learnedAt[k] = v;
  out.weak = maxObj(a.weak, b.weak);
  out.stars = maxObj(a.stars, b.stars);
  out.bookPages = maxObj(a.bookPages, b.bookPages);
  out.history = maxObj(a.history, b.history);
  out.chests = union(a.chests, b.chests);
  out.path = { done: { ...obj(other.path && other.path.done),
      ...obj(rich.path && rich.path.done) },
    scores: maxObj(a.path && a.path.scores, b.path && b.path.scores) };
  out.grammar = { done: union(a.grammar && a.grammar.done,
    b.grammar && b.grammar.done) };
  out.dailyStars = {};
  for (const d of new Set([...Object.keys(obj(a.dailyStars)),
      ...Object.keys(obj(b.dailyStars))]))
    out.dailyStars[d] = maxObj(a.dailyStars && a.dailyStars[d],
      b.dailyStars && b.dailyStars[d]);
  const savedById = new Map();
  for (const w of [...arr(other.savedAiWords), ...arr(rich.savedAiWords)])
    if (w && typeof w === "object") savedById.set(w.id || w.word, w);
  out.savedAiWords = [...savedById.values()].slice(-300);
  out.dismissedAnnouncements = union(a.dismissedAnnouncements,
    b.dismissedAnnouncements).slice(-100);
  const chatById = new Map();
  for (const c of [...arr(other.tiaChats && other.tiaChats.chats),
      ...arr(rich.tiaChats && rich.tiaChats.chats)]) {
    if (!c || !c.id) continue;
    const prev = chatById.get(c.id);
    const richerChat = !prev ||
      arr(c.messages).length > arr(prev.messages).length ||
      (arr(c.messages).length === arr(prev.messages).length &&
        (c.updatedAt || 0) > (prev.updatedAt || 0));
    if (richerChat) chatById.set(c.id, c);
  }
  out.tiaChats = { activeId: (rich.tiaChats && rich.tiaChats.activeId) ||
      (other.tiaChats && other.tiaChats.activeId) || "",
    chats: [...chatById.values()] };
  const trashById = new Map();
  for (const e of [...arr(other.tiaTrash), ...arr(rich.tiaTrash)])
    if (e && e.chat && e.chat.id) trashById.set(e.chat.id, e);
  out.tiaTrash = [...trashById.values()]
    .filter((e) => !chatById.has(e.chat.id));
  out.streak = Math.max(Number(a.streak) || 0, Number(b.streak) || 0);
  out.lastActive = [a.lastActive, b.lastActive].filter(Boolean).sort().pop() || null;
  const wxA = obj(a.weeklyXp), wxB = obj(b.weeklyXp);
  out.weeklyXp = wxA.weekKey === wxB.weekKey
    ? { weekKey: wxA.weekKey || "",
        xp: Math.max(Number(wxA.xp) || 0, Number(wxB.xp) || 0),
        lastTotal: Math.max(Number(wxA.lastTotal) || 0,
          Number(wxB.lastTotal) || 0) }
    : cloneJson(String(wxA.weekKey || "") > String(wxB.weekKey || "")
        ? wxA : wxB);
  out.todayByLevel = {};
  for (const lvl of new Set([...Object.keys(obj(a.todayByLevel)),
      ...Object.keys(obj(b.todayByLevel))])) {
    const x = obj(a.todayByLevel)[lvl], y = obj(b.todayByLevel)[lvl];
    if (!x || !y) { out.todayByLevel[lvl] = cloneJson(x || y); continue; }
    if (x.date !== y.date) {
      out.todayByLevel[lvl] = cloneJson(String(x.date) > String(y.date) ? x : y);
      continue;
    }
    const ids = union(x.ids, y.ids);
    out.todayByLevel[lvl] = { date: x.date, ids,
      batches: [...arr(x.batches), ...arr(y.batches)
        .filter((bt) => arr(bt && bt.ids).some((id) => !arr(x.ids).includes(id)))] };
  }
  return out;
}
// Recovery is warranted only when the server copy looks reset/empty
// next to a richer same-uid copy — never merge a stale backup over a
// healthy server progress (that would resurrect unmarked words).
function needsRecovery(server, candidate) {
  if (!candidate || progressScore(candidate) <= progressScore(server))
    return false;
  return !isEstablishedProgress(server) || isResetAttempt(candidate, server);
}
export async function loadProgress(uid) {
  if (FIREBASE_MODE) {
    const { db, fsMod } = await loadFirebase();
    const ref = fsMod.doc(db, "users", uid);
    // Server read, never cache: a stale/empty cache null must not be
    // mistaken for a brand-new account and overwrite real progress.
    const snap = fsMod.getDocFromServer
      ? await fsMod.getDocFromServer(ref) : await fsMod.getDoc(ref);
    const data = snap.exists() ? snap.data() : null;
    const server = data ? data.progress || null : null;
    // Candidates: this device's same-uid backup, and the rolling
    // server-side progressBackup saveProgress keeps in the user doc.
    const local = readLocalProgressBackup(uid);
    const snapshots = Array.isArray(data && data.progressBackups)
      ? data.progressBackups : [];
    const docBackups = [...snapshots,
      ...(data && data.progressBackup ? [data.progressBackup] : [])]
      .map((b) => b && b.progress).filter(Boolean)
      .sort((a,b)=>progressScore(b)-progressScore(a));
    let recovered = server;
    for (const candidate of [...docBackups, local])
      if (needsRecovery(recovered, candidate))
        recovered = mergeProgress(recovered, candidate);
    if (recovered && recovered !== server) {
      // Restore the merged progress as the main server copy so the
      // next login (any device) goes straight to the old data.
      backupLocalProgress(uid, recovered);
      try { await saveProgress(uid, recovered); } catch { /* returned anyway */ }
      return recovered;
    }
    // Healthy server copy: seed/refresh the local backup on login too,
    // so recovery exists even before the next save.
    if (server) backupLocalProgress(uid, server);
    return server;
  }
  return readLocalProgressBackup(uid);
}

// Store the verified email on the owner's own user doc so the
// admin panel (fresh-admin rules only) can list user emails for
// announcements/marketing. Never published to leaderboard.
let contactRecordedFor = "";
export async function recordUserContact(u) {
  if (!FIREBASE_MODE || !u || !u.uid || !u.email) return;
  const key = u.uid + ":" + u.email;
  if (contactRecordedFor === key) return;
  contactRecordedFor = key;
  const { db, fsMod } = await loadFirebase();
  await fsMod.setDoc(fsMod.doc(db, "users", u.uid), {
    email: String(u.email).trim().toLowerCase(),
    displayName: String(u.displayName || "").slice(0, 80),
    emailVerified: true, lastSeenAt: Date.now(),
  }, { merge: true });
}
// Admin only (rules: fresh admin): every user doc, for the Users tab.
export async function listAllUsers(max = 1000) {
  if (!FIREBASE_MODE) return [];
  const { db, fsMod } = await loadFirebase();
  const snap = await fsMod.getDocs(
    fsMod.query(fsMod.collection(db, "users"), fsMod.limit(max)));
  return snap.docs.map((d) => {
    const data = d.data() || {};
    const prog = data.progress || {};
    return { uid: d.id, email: data.email || "",
      displayName: data.displayName || prog.name || "",
      username: prog.username || "", lastSeenAt: data.lastSeenAt || 0,
      updatedAt: data.updatedAt || 0,
      learned: Array.isArray(prog.learned) ? prog.learned.length : 0,
      backups: (Array.isArray(data.progressBackups)
        ? data.progressBackups : []).map((b) => ({ at: b.at || 0,
          learned: Array.isArray(b.progress && b.progress.learned)
            ? b.progress.learned.length : 0,
          score: progressScore(b.progress) })) };
  });
}

export function progressScore(p) {
  if (!p || typeof p !== "object") return 0;
  const n = (x) => Array.isArray(x) ? x.length : 0;
  const keys = (x) => x && typeof x === "object" ? Object.keys(x).length : 0;
  return n(p.learned) * 10 + keys(p.path && p.path.done) * 15 +
    n(p.chests) * 50 + n(p.grammar && p.grammar.done) * 5 +
    keys(p.stars) * 3 + keys(p.weak) + n(p.savedAiWords) * 5 +
    n(p.tiaChats && p.tiaChats.chats) * 5 + keys(p.bookPages) +
    (Number(p.streak) || 0) + (p.setupDone ? 5 : 0) +
    (p.username ? 5 : 0) + (p.name ? 3 : 0) + (p.profilePic ? 3 : 0);
}
// An account that already finished setup / learned anything is
// established: pre-verification-era password accounts are
// grandfathered, and their progress can never be reset to default.
export function isEstablishedProgress(p) {
  return Boolean(p && typeof p === "object" &&
    (p.setupDone || p.username || progressScore(p) > 5));
}
export function isResetAttempt(existing, next) {
  if (!isEstablishedProgress(existing)) return false;
  if (!next || typeof next !== "object") return true;
  if (existing.setupDone && !next.setupDone) return true;
  if (existing.username && !next.username) return true;
  const oldScore = progressScore(existing), newScore = progressScore(next);
  return newScore < oldScore * 0.5;
}
export async function saveProgress(uid, progress) {
  // Local backup on EVERY save, before the server write, so an
  // offline/failed save still leaves a recoverable same-uid copy.
  // backupLocalProgress itself refuses reset-shaped overwrites.
  backupLocalProgress(uid, progress);
  if (FIREBASE_MODE) {
    const { db, fsMod } = await loadFirebase();
    const ref = fsMod.doc(db, "users", uid);
    // Anti-reset guard: a failed/empty load must never overwrite a
    // real account with default progress. Read-then-write in a
    // transaction; refuse a drastic score drop (learned/path/XP
    // vanishing) and keep a rolling backup of the previous progress.
    await fsMod.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      const existing = snap.exists() ? snap.data().progress : null;
      const oldScore = progressScore(existing);
      if (isResetAttempt(existing, progress)) {
        throw new Error("progress-reset-guard: refusing to overwrite " +
          oldScore + " with " + progressScore(progress));
      }
      const patch = { progress, updatedAt: Date.now() };
      const data = snap.exists() ? snap.data() : {};
      const snaps = Array.isArray(data.progressBackups)
        ? data.progressBackups.filter((b)=>b&&b.progress) : [];
      if (data.progressBackup && data.progressBackup.progress &&
          !snaps.some((b)=>b.at===data.progressBackup.at))
        snaps.push(data.progressBackup);
      const newest = snaps.reduce((m,b)=>Math.max(m,b.at||0),0);
      const candidate = oldScore >= progressScore(progress) ? existing : progress;
      if (candidate && progressScore(candidate) > 0 &&
          Date.now() - newest > 86400000) {
        const slim = cloneJson(candidate);
        if (slim.tiaChats) slim.tiaChats = { chats: [] };
        snaps.push({ at: Date.now(), progress: slim });
        patch.progressBackups = snaps
          .sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,7);
        patch.progressBackup = patch.progressBackups[0];
      }
      tx.set(ref, patch, { merge: true });
    });
    return;
  }
  localStorage.setItem("dvb_progress_" + uid, JSON.stringify(progress));
}

// ---------- Public weekly leaderboard (leaderboard/{uid}) ----------
// Only display name + XP + level + optional profile picture are ever
// published here — never email or any progress detail. Firestore rules
// (firestore.rules) allow signed-in users to read the board and each
// user to write only their own document, with field validation.
// Until those rules are published in the Firebase console these calls
// fail with permission-denied; callers catch that and fall back to the
// local practice league, so the site keeps working either way.
let leaderboardIndexMissing = false;
export async function publishLeaderboard(uid, entry) {
  if (!FIREBASE_MODE) return false;
  const { db, fsMod } = await loadFirebase();
  const ref = fsMod.doc(db, "leaderboard", uid);
  // Anti-reset: never overwrite a real totalXp/photo with 0/empty
  // from a default-progress load; that entry is recovery evidence.
  await fsMod.runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const old = snap.exists() ? snap.data() : null;
    if (old && Number(old.totalXp) > 20 &&
        Number(entry.totalXp || 0) < Number(old.totalXp) * 0.5) {
      throw new Error("leaderboard-reset-guard");
    }
    tx.set(ref, entry);
  });
  return true;
}
export async function fetchLeaderboard(weekKey, max = 50) {
  if (!FIREBASE_MODE) return [];
  const { db, fsMod } = await loadFirebase();
  const col = fsMod.collection(db, "leaderboard");
  const rowsOf = (snap) => snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
  if (!leaderboardIndexMissing) {
    try {
      // Top `max` of this week, sorted server-side (needs the composite
      // index Firestore offers to create on first failure).
      const q = fsMod.query(col,
        fsMod.where("weekKey", "==", weekKey),
        fsMod.orderBy("weeklyXp", "desc"),
        fsMod.limit(max));
      return rowsOf(await fsMod.getDocs(q));
    } catch (err) {
      if (!err || err.code !== "failed-precondition") throw err;
      leaderboardIndexMissing = true; // fall through to the no-index read
    }
  }
  // No composite index yet: read this week's entries (capped) and let
  // the caller sort + slice. Fine while the user base is small.
  const q = fsMod.query(col,
    fsMod.where("weekKey", "==", weekKey), fsMod.limit(500));
  return rowsOf(await fsMod.getDocs(q))
    .sort((a, b) => (b.weeklyXp || 0) - (a.weeklyXp || 0)).slice(0, max);
}

// ---------- Private books (users/{uid}/books/{bookId} + chunks) ----------
// A user's own PDF books, NEVER public: metadata in
// users/{uid}/books/{bookId}, the PDF itself as base64 chunk documents
// in its chunks subcollection (each chunk string ~880KB, safely under
// Firestore's 1MiB document limit). Firestore rules allow ONLY the
// owner to read/write these paths. `deps` ({db, fsMod}) is injectable
// for tests with a mock Firestore; production loads the real one.
async function bookDb(deps) {
  if (deps && deps.db && deps.fsMod) return deps;
  if (!FIREBASE_MODE) throw new Error("books_unavailable");
  return loadFirebase();
}
const bookDoc = (fsMod, db, uid, bookId) =>
  fsMod.doc(db, "users", uid, "books", bookId);
const chunkDoc = (fsMod, db, uid, bookId, index) =>
  fsMod.doc(db, "users", uid, "books", bookId, "chunks",
    String(index).padStart(5, "0"));

export async function listBooks(uid, deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(
    fsMod.collection(db, "users", uid, "books"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
}

// Chunks first, metadata last: a half-finished upload never shows on
// the shelf. On failure the written chunks are cleaned up best-effort.
export async function uploadBook(uid, bookId, meta, chunks, onProgress, deps, shouldCancel) {
  const { db, fsMod } = await bookDb(deps);
  let written = 0;
  try {
    for (let i = 0; i < chunks.length; i += 1) {
      if (shouldCancel && shouldCancel()) throw new Error("upload_cancelled");
      await fsMod.setDoc(chunkDoc(fsMod, db, uid, bookId, i),
        { index: i, data: chunks[i] });
      written = i + 1;
      if (onProgress) onProgress(written, chunks.length);
    }
    if (shouldCancel && shouldCancel()) throw new Error("upload_cancelled");
    await fsMod.setDoc(bookDoc(fsMod, db, uid, bookId), meta);
  } catch (err) {
    for (let i = 0; i < written; i += 1) {
      try { await fsMod.deleteDoc(chunkDoc(fsMod, db, uid, bookId, i)); }
      catch (e) { /* best-effort cleanup */ }
    }
    throw err;
  }
  return { id: bookId, ...meta };
}

// Fetch chunk documents a few at a time so the reader can show real
// loading progress while the PDF is assembled in memory.
export async function downloadBookChunks(uid, bookId, chunkCount, onProgress, deps) {
  const { db, fsMod } = await bookDb(deps);
  const chunks = new Array(chunkCount);
  let done = 0;
  let next = 0;
  const worker = async () => {
    while (next < chunkCount) {
      const i = next;
      next += 1;
      const snap = await fsMod.getDoc(chunkDoc(fsMod, db, uid, bookId, i));
      if (!snap.exists()) throw new Error("book_chunk_missing");
      chunks[i] = snap.data().data;
      done += 1;
      if (onProgress) onProgress(done, chunkCount);
    }
  };
  await Promise.all(Array.from(
    { length: Math.min(4, Math.max(1, chunkCount)) }, worker));
  return chunks;
}

export async function updateBookMeta(uid, bookId, patch, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.updateDoc(bookDoc(fsMod, db, uid, bookId), patch);
}

export async function deleteBook(uid, bookId, chunkCount, deps) {
  const { db, fsMod } = await bookDb(deps);
  let count = chunkCount;
  if (!Number.isFinite(count) || count < 0) {
    const snap = await fsMod.getDocs(fsMod.collection(
      db, "users", uid, "books", bookId, "chunks"));
    count = snap.docs.length;
  }
  for (let i = 0; i < count; i += 1)
    await fsMod.deleteDoc(chunkDoc(fsMod, db, uid, bookId, i));
  await fsMod.deleteDoc(bookDoc(fsMod, db, uid, bookId));
}

// ---------- Shared books + friends (Firestore side) ----------
// The shared book files themselves live behind /api/books (see
// js/shared-books.js), one copy per book keyed by its SHA-256 hash.
// Firestore holds only small records around them:
//   sharedBooks/{hash}              title/size/pages/refCount of the
//                                   one shared copy
//   users/{uid}/shelf/{hash}        "this book is on my shelf"
//                                   {title,size,pages,via,addedAt}
//   users/{uid}/friends/{friendUid} {name,username,addedAt}
//   friendRequests/{id}             {fromUid,toUid,fromName,
//                                   fromUsername,toUsername,status,
//                                   createdAt} — found by @username,
//                                   never email
//   shares/{id}                     {fromUid,toUid,fromName,hash,
//                                   title,status,createdAt}
// Request/share ids are deterministic (from_to, from_to_hash) so
// sending the same request twice updates one document instead of
// piling up duplicates. Queries use a single where() only — no
// composite index — and callers filter/sort client-side. `deps`
// ({db, fsMod} or {auth}) is injectable for tests, like bookDb above.

// Firebase ID token for the /api/books Authorization header.
export async function getFirebaseIdToken(deps) {
  let auth = deps && deps.auth;
  if (!auth) {
    if (!FIREBASE_MODE) {
      const err = new Error("not_signed_in");
      err.code = "not_signed_in";
      throw err;
    }
    ({ auth } = await loadFirebase());
  }
  const user = auth.currentUser;
  if (!user || typeof user.getIdToken !== "function") {
    const err = new Error("not_signed_in");
    err.code = "not_signed_in";
    throw err;
  }
  return user.getIdToken();
}

const sharedBookDoc = (fsMod, db, hash) =>
  fsMod.doc(db, "sharedBooks", hash);
const shelfDoc = (fsMod, db, uid, hash) =>
  fsMod.doc(db, "users", uid, "shelf", hash);
const friendDoc = (fsMod, db, uid, friendUid) =>
  fsMod.doc(db, "users", uid, "friends", friendUid);

export async function getSharedBookMeta(hash, deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDoc(sharedBookDoc(fsMod, db, hash));
  return snap.exists() ? { hash, ...snap.data() } : null;
}

export async function putSharedBookMeta(hash, meta, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.setDoc(sharedBookDoc(fsMod, db, hash), meta, { merge: true });
}

export async function listShelfBooks(uid, deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(
    fsMod.collection(db, "users", uid, "shelf"));
  return snap.docs.map((d) => ({ hash: d.id, ...d.data() }))
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
}

export async function putShelfBook(uid, hash, entry, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.setDoc(shelfDoc(fsMod, db, uid, hash), entry, { merge: true });
}

export async function updateShelfBook(uid, hash, patch, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.updateDoc(shelfDoc(fsMod, db, uid, hash), patch);
}

export async function deleteShelfBook(uid, hash, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.deleteDoc(shelfDoc(fsMod, db, uid, hash));
}

// ---------- Admin book access (hidden admin panel) ----------
// The admin (@alamin, rules isAdmin) can grant any shared book to
// any user directly: a shelf entry with via "admin" appears on the
// recipient's shelf, no accept step. Revoke deletes that entry.
// Rules allow only the admin to create/delete another user's shelf
// entry and to read the shelf collectionGroup.
export async function createShelfBook(uid, hash, entry, deps) {
  const { db, fsMod } = await bookDb(deps);
  // No merge: if the entry already exists this is an update, which
  // rules deny for the admin — an existing entry is never clobbered.
  await fsMod.setDoc(shelfDoc(fsMod, db, uid, hash), entry);
}
// Every shelf entry of every user (admin only in rules), so the
// panel can show who has access to a book. uid/hash come from the
// document path users/{uid}/shelf/{hash}.
export async function listAllShelfEntries(deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(fsMod.collectionGroup(db, "shelf"));
  return snap.docs.map((d) => {
    const parts = String((d.ref && d.ref.path) || "").split("/");
    return { uid: parts[1] || "", hash: d.id, ...d.data() };
  });
}
// uid -> @username directory (signed-in read), for access lists.
export async function listUsernames(deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(fsMod.collection(db, "usernames"));
  return snap.docs.map((d) => ({ username: d.id, ...d.data() }))
    .filter((u) => u.uid);
}

// ---------- Public-book approval (admin panel) ----------
// publicRequests/{hash} {title,cover,coverRatioMilli,size,pages,
// requestedBy,username,status,createdAt,reviewedAt,reviewedBy}.
// Only the uploader may request; only the admin (@alamin, resolved
// through usernames/alamin in the rules) may approve/reject, which
// flips sharedBooks/{hash}.public. Approved books appear on the
// সবার জন্য বই shelf for every signed-in user.
const publicRequestDoc = (fsMod, db, hash) =>
  fsMod.doc(db, "publicRequests", hash);

export async function getPublicRequest(hash, deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDoc(publicRequestDoc(fsMod, db, hash));
  return snap.exists() ? { hash, ...snap.data() } : null;
}
export async function putPublicRequest(hash, data, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.setDoc(publicRequestDoc(fsMod, db, hash), data);
}
export async function updatePublicRequest(hash, patch, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.updateDoc(publicRequestDoc(fsMod, db, hash), patch);
}
export async function listMyPublicRequests(uid, deps) {
  const { db, fsMod } = await bookDb(deps);
  const q = fsMod.query(fsMod.collection(db, "publicRequests"),
    fsMod.where("requestedBy", "==", uid));
  const snap = await fsMod.getDocs(q);
  return snap.docs.map((d) => ({ hash: d.id, ...d.data() }));
}
// Admin only (rules): every request, newest first, split client-side.
export async function listPublicRequests(deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(
    fsMod.collection(db, "publicRequests"));
  return snap.docs.map((d) => ({ hash: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}
// Server title is the one name everywhere: rename writes
// sharedBooks/{hash}.title (rules: uploader or fresh admin only);
// shelf rows resolve their displayed title from this meta on load.
export async function renameSharedBook(hash, title, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.updateDoc(sharedBookDoc(fsMod, db, hash),
    { title: String(title || "").trim().slice(0, 120) });
}
// Admin delete: meta doc itself (rules: fresh admin, any refCount).
export async function deleteSharedBookMeta(hash, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.deleteDoc(sharedBookDoc(fsMod, db, hash));
}
export async function deletePublicRequest(hash, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.deleteDoc(publicRequestDoc(fsMod, db, hash));
}
export async function setSharedBookPublic(hash, isPublic, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.updateDoc(sharedBookDoc(fsMod, db, hash),
    { public: Boolean(isPublic) });
}
// Approved shared books for the public shelf (signed-in read).
export async function listAllSharedBooks(deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(fsMod.collection(db, "sharedBooks"));
  return snap.docs.map((d) => ({ hash: d.id, ...d.data() }))
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
}
// Announcements: admin writes, signed-in users read active ones.
export async function listAnnouncements(deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(
    fsMod.collection(db, "announcements"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}
export async function putAnnouncement(id, data, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.setDoc(fsMod.doc(db, "announcements", id), data);
}
export async function deleteAnnouncement(id, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.deleteDoc(fsMod.doc(db, "announcements", id));
}
export async function listPublicSharedBooks(deps) {
  const { db, fsMod } = await bookDb(deps);
  const q = fsMod.query(fsMod.collection(db, "sharedBooks"),
    fsMod.where("public", "==", true));
  const snap = await fsMod.getDocs(q);
  return snap.docs.map((d) => ({ hash: d.id, ...d.data() }))
    .sort((a, b) => String(a.title || "").localeCompare(
      String(b.title || "")));
}

export async function listFriends(uid, deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(
    fsMod.collection(db, "users", uid, "friends"));
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }))
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
}

export async function putFriend(uid, friendUid, entry, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.setDoc(friendDoc(fsMod, db, uid, friendUid), entry,
    { merge: true });
}

export async function deleteFriend(uid, friendUid, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.deleteDoc(friendDoc(fsMod, db, uid, friendUid));
}

async function listIncoming(collectionName, uid, deps) {
  const { db, fsMod } = await bookDb(deps);
  const q = fsMod.query(fsMod.collection(db, collectionName),
    fsMod.where("toUid", "==", uid));
  const snap = await fsMod.getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

export async function createFriendRequest(id, data, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.setDoc(fsMod.doc(db, "friendRequests", id), data);
}

export async function listIncomingFriendRequests(uid, deps) {
  return listIncoming("friendRequests", uid, deps);
}

export async function updateFriendRequest(id, patch, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.updateDoc(fsMod.doc(db, "friendRequests", id), patch);
}

export async function deleteFriendRequest(id, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.deleteDoc(fsMod.doc(db, "friendRequests", id));
}

export async function createBookShare(id, data, deps) {
  const { db, fsMod } = await bookDb(deps);
  const ref = fsMod.doc(db, "shares", id);
  try {
    await fsMod.setDoc(ref, data);
  } catch (e) {
    // Deterministic id: re-sending the same book to the same user
    // hits an existing doc, which rules treat as an update only the
    // recipient may make. The sender may delete it, so clear the
    // old request and create a fresh pending one.
    if (!e || e.code !== "permission-denied") throw e;
    await fsMod.deleteDoc(ref);
    await fsMod.setDoc(ref, data);
  }
}

export async function listIncomingBookShares(uid, deps) {
  return listIncoming("shares", uid, deps);
}

export async function updateBookShare(id, patch, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.updateDoc(fsMod.doc(db, "shares", id), patch);
}

export async function deleteBookShare(id, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.deleteDoc(fsMod.doc(db, "shares", id));
}

// ---------- Usernames + friend chat (Firestore side) ----------
// usernames/{username} {uid,name,updatedAt} — unique claim, signed-in
// read so friends can find each other by @username (never email).
// chats/{pairId} {participants:[uidA,uidB],updatedAt} +
// chats/{pairId}/messages/{id} {fromUid,fromName,fromUsername,type,
//   text,shareId,hash,title,size,pages,createdAt}
// type "text" is a plain message; type "book" is a share card whose
// accept/decline lives on the shares/{shareId} doc. Rules allow only
// the two participants to read/write a chat.
export async function lookupUsername(username, deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDoc(fsMod.doc(db, "usernames", username));
  if (!snap.exists()) return null;
  const data = snap.data();
  return data && data.uid
    ? { uid: data.uid, name: data.name || "", username } : null;
}

// Claim (or refresh) a username. A transaction makes the claim
// atomic: if someone else already owns it, throws code
// "username_taken" and nothing is written.
export async function claimUsername(username, uid, name, deps) {
  const { db, fsMod } = await bookDb(deps);
  const ref = fsMod.doc(db, "usernames", username);
  const entry = { uid, name: name || "", updatedAt: Date.now() };
  if (typeof fsMod.runTransaction === "function") {
    await fsMod.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (snap.exists() && snap.data().uid !== uid) {
        const err = new Error("username_taken");
        err.code = "username_taken";
        throw err;
      }
      tx.set(ref, entry);
    });
  } else {
    const snap = await fsMod.getDoc(ref);
    if (snap.exists() && snap.data().uid !== uid) {
      const err = new Error("username_taken");
      err.code = "username_taken";
      throw err;
    }
    await fsMod.setDoc(ref, entry);
  }
  return { username, ...entry };
}

export async function releaseUsername(username, uid, deps) {
  const { db, fsMod } = await bookDb(deps);
  const ref = fsMod.doc(db, "usernames", username);
  const snap = await fsMod.getDoc(ref);
  if (snap.exists() && snap.data().uid === uid)
    await fsMod.deleteDoc(ref);
}

const chatDoc = (fsMod, db, pairId) => fsMod.doc(db, "chats", pairId);
const chatMessagesCol = (fsMod, db, pairId) =>
  fsMod.collection(db, "chats", pairId, "messages");

export async function ensureChat(pairId, participants, deps) {
  const { db, fsMod } = await bookDb(deps);
  await fsMod.setDoc(chatDoc(fsMod, db, pairId), {
    participants: [...participants].sort(),
    updatedAt: Date.now(),
  }, { merge: true });
}

export async function listChatMessages(pairId, deps) {
  const { db, fsMod } = await bookDb(deps);
  const snap = await fsMod.getDocs(chatMessagesCol(fsMod, db, pairId));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
    .slice(-200);
}

// Live updates when the SDK offers onSnapshot; returns unsubscribe.
// Falls back to a single fetch (tests / older SDK shape).
export async function subscribeChatMessages(pairId, onMessages, deps) {
  const { db, fsMod } = await bookDb(deps);
  if (typeof fsMod.onSnapshot === "function") {
    return fsMod.onSnapshot(chatMessagesCol(fsMod, db, pairId), (snap) => {
      onMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
        .slice(-200));
    }, () => {});
  }
  onMessages(await listChatMessages(pairId, deps));
  return () => {};
}

export async function sendChatMessage(pairId, message, deps) {
  const { db, fsMod } = await bookDb(deps);
  const id = `m-${Date.now().toString(36)}-${
    Math.random().toString(36).slice(2, 10)}`;
  await fsMod.setDoc(
    fsMod.doc(db, "chats", pairId, "messages", id), message);
  // Touch the chat doc so it sorts as recently active (best effort).
  try {
    await fsMod.setDoc(chatDoc(fsMod, db, pairId),
      { updatedAt: Date.now() }, { merge: true });
  } catch (e) { /* message itself already landed */ }
  return { id, ...message };
}

// Admin restore (fresh-admin rules): merge richest snapshot into progress.
export async function restoreUserProgress(uid) {
  const { db, fsMod } = await loadFirebase();
  const ref = fsMod.doc(db, "users", uid);
  let restored = null;
  await fsMod.runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error("user-not-found");
    const data = snap.data();
    const candidates = [...(Array.isArray(data.progressBackups)
      ? data.progressBackups : []),
      ...(data.progressBackup ? [data.progressBackup] : [])]
      .map((b) => b && b.progress).filter(Boolean);
    if (!candidates.length) throw new Error("no-backup");
    restored = data.progress || null;
    for (const c of candidates) restored = mergeProgress(restored, c);
    tx.set(ref, { progress: restored, updatedAt: Date.now() },
      { merge: true });
  });
  return restored;
}

// ---------- Private course access (admin-granted, per user) ----------
// courseAccess/{uid} = { netzwerk: true, grantedAt }. Read: owner or
// admin. Write: fresh admin only (rules) — users cannot self-grant.
export async function getCourseAccess(uid) {
  if (!FIREBASE_MODE || !uid) return {};
  const { db, fsMod } = await loadFirebase();
  const snap = await fsMod.getDoc(fsMod.doc(db, "courseAccess", uid));
  return snap.exists() ? (snap.data() || {}) : {};
}
export async function setCourseAccess(uid, netzwerk) {
  const { db, fsMod } = await loadFirebase();
  await fsMod.setDoc(fsMod.doc(db, "courseAccess", uid),
    { netzwerk: Boolean(netzwerk),
      status: netzwerk ? "approved" : "rejected",
      grantedAt: Date.now() }, { merge: true });
}
export async function requestCourseAccess(uid) {
  const { db, fsMod } = await loadFirebase();
  await fsMod.setDoc(fsMod.doc(db, "courseAccess", uid),
    { netzwerk: false, status: "pending", requestedAt: Date.now() },
    { merge: true });
}
export async function getCoursePublished() {
  if (!FIREBASE_MODE) return false;
  const { db, fsMod } = await loadFirebase();
  const snap = await fsMod.getDoc(fsMod.doc(db, "courseSettings", "netzwerk"));
  return snap.exists() && snap.data()?.published === true;
}
export async function setCoursePublished(published) {
  const { db, fsMod } = await loadFirebase();
  await fsMod.setDoc(fsMod.doc(db, "courseSettings", "netzwerk"),
    { published: Boolean(published), updatedAt: Date.now() }, { merge: true });
}
export async function listCourseAccess() {
  if (!FIREBASE_MODE) return {};
  const { db, fsMod } = await loadFirebase();
  const snap = await fsMod.getDocs(fsMod.collection(db, "courseAccess"));
  const out = {};
  snap.docs.forEach((d) => { out[d.id] = d.data() || {}; });
  return out;
}
