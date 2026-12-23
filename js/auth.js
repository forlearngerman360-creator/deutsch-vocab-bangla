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

const config = window.FIREBASE_CONFIG;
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
      onUser(u ? {
        uid: u.uid, email: u.email, displayName: u.displayName || "",
        providers: (u.providerData || []).map((p) => p.providerId),
      } : null);
    });
  } else {
    const email = localStorage.getItem(LS_SESSION);
    const users = demoUsers();
    onUser(email && users[email] ? { uid: users[email].uid, email, displayName: "" } : null);
  }
}

export async function signUp(email, password) {
  email = email.trim().toLowerCase();
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    await authMod.createUserWithEmailAndPassword(auth, email, password);
    return;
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
    await authMod.signInWithEmailAndPassword(auth, email, password);
    return;
  }
  const users = demoUsers();
  const u = users[email];
  if (!u || u.hash !== (await hashPassword(u.salt, password))) {
    throw new Error("Email বা password ভুল। আবার চেষ্টা করো।");
  }
  localStorage.setItem(LS_SESSION, email);
  location.reload();
}

export async function signInGoogle() {
  if (FIREBASE_MODE) {
    const { auth, authMod } = await loadFirebase();
    const provider = new authMod.GoogleAuthProvider();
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
    const snap = await fsMod.getDoc(fsMod.doc(db, "users", uid));
    return snap.exists() ? snap.data().progress || null : null;
  }
  try { return JSON.parse(localStorage.getItem("dvb_progress_" + uid)); } catch { return null; }
}

export async function saveProgress(uid, progress) {
  if (FIREBASE_MODE) {
    const { db, fsMod } = await loadFirebase();
    await fsMod.setDoc(fsMod.doc(db, "users", uid), { progress, updatedAt: Date.now() }, { merge: true });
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
  // Full replace (no merge) so a removed profile picture really goes away.
  await fsMod.setDoc(fsMod.doc(db, "leaderboard", uid), entry);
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
