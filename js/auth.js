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
export async function loadProgress(uid) {
  if (FIREBASE_MODE) {
    const { db, fsMod } = await loadFirebase();
    const ref = fsMod.doc(db, "users", uid);
    // Server read, never cache: a stale/empty cache null must not be
    // mistaken for a brand-new account and overwrite real progress.
    const snap = fsMod.getDocFromServer
      ? await fsMod.getDocFromServer(ref) : await fsMod.getDoc(ref);
    return snap.exists() ? snap.data().progress || null : null;
  }
  try { return JSON.parse(localStorage.getItem("dvb_progress_" + uid)); } catch { return null; }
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
      updatedAt: data.updatedAt || 0 };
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
      const backup = snap.exists() ? snap.data().progressBackup : null;
      if (existing && oldScore > 0 &&
          (!backup || Date.now() - (backup.at || 0) > 86400000) &&
          JSON.stringify(existing) !== JSON.stringify(progress)) {
        patch.progressBackup = { at: Date.now(), progress: existing };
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
