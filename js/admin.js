// Hidden admin panel (admin.html) — NOT linked from the main site.
//
// Security, in order:
// 1. Must be signed in as @alamin: uid must equal the uid that owns
//    usernames/alamin AND the account email must be the admin Gmail.
// 2. Every panel entry needs fresh Gmail verification: a one-time
//    Firebase email sign-in link is sent to the admin Gmail; opening
//    it (inbox control) unlocks the panel for 15 minutes
//    (sessionStorage). No other login/connect exists on this page:
//    guest or any other account sees only a denied mark.
// 3. Firestore rules (isAdmin) are the real enforcement for every
//    privileged write — this page alone grants nothing.
//
// Why a link, not a 6-digit code: this project has no mail sender
// (no server key for sending email), so a code cannot be generated
// or delivered by us. Firebase Auth can email a one-time sign-in
// link itself, which proves the same thing — control of the Gmail
// inbox. Requires "Email link (passwordless sign-in)" enabled in
// Firebase Console > Authentication > Sign-in method > Email/Password.

import {
  FIREBASE_MODE, initAuth,
  sendEmailSignInLink, isEmailSignInLink, completeEmailSignInLink,
  lookupUsername,
  listPublicRequests, updatePublicRequest, setSharedBookPublic,
  listAllSharedBooks, listAnnouncements, putAnnouncement,
  deleteAnnouncement, fetchLeaderboard,
} from "./auth.js";

export const ADMIN_USERNAME = "alamin";
export const ADMIN_EMAIL = "forlearngerman360@gmail.com";
export const ADMIN_UNLOCK_MS = 15 * 60 * 1000;
const UNLOCK_KEY = "dw-admin-unlock";

export function adminUnlockValid(unlock, uid, now = Date.now()) {
  return Boolean(unlock && uid && unlock.uid === uid &&
    Number(unlock.until) > now);
}
export function isAdminIdentity(user, adminUid) {
  return Boolean(user && adminUid && user.uid === adminUid &&
    String(user.email || "").trim().toLowerCase() === ADMIN_EMAIL);
}
export function pendingRequestCount(requests) {
  return (requests || []).filter((r) => r.status === "pending").length;
}
export function weekKeyOf(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // Monday
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// ---------- DOM panel (browser only) ----------
const app = typeof document !== "undefined"
  ? document.getElementById("admin-app") : null;

if (app) {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
  const bn = (n) => Number(n || 0).toLocaleString("bn-BD");
  const size = (bytes) => {
    const b = Number(bytes) || 0;
    if (b >= 1024 * 1024) return `${(b / 1048576).toFixed(1)} MB`;
    if (b >= 1024) return `${Math.round(b / 1024)} KB`;
    return `${b} B`;
  };
  const validCover = (v) => typeof v === "string" &&
    /^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v) &&
    v.length <= 90000;

  const state = {
    user: null, adminUid: "", identityChecked: false,
    section: "approvals", requests: null, allBooks: null,
    users: null, announcements: null, busy: "", error: "",
    notice: "", verifySent: false, sending: false,
    announcementDraft: "", justVerifiedUid: "",
  };

  function readUnlock() {
    try {
      return JSON.parse(sessionStorage.getItem(UNLOCK_KEY) || "null");
    } catch (e) { return null; }
  }
  function unlocked() {
    return state.user &&
      adminUnlockValid(readUnlock(), state.user.uid);
  }
  function setUnlock(uid) {
    try {
      sessionStorage.setItem(UNLOCK_KEY, JSON.stringify(
        { uid, until: Date.now() + ADMIN_UNLOCK_MS }));
    } catch (e) { /* private mode: render gate re-checks anyway */ }
  }
  function lock() {
    try { sessionStorage.removeItem(UNLOCK_KEY); } catch (e) {}
    state.verifySent = false;
    render();
  }
  // Re-lock automatically when the 15 minutes run out.
  setInterval(() => {
    if (state.user && isAdminIdentity(state.user, state.adminUid) &&
        !unlocked() && state.section !== "locked") render();
  }, 20000);

  function topActions() {
    const el = document.getElementById("admin-top-actions");
    const head = document.getElementById("admin-head");
    const isAdmin = state.identityChecked &&
      isAdminIdentity(state.user, state.adminUid);
    if (head) head.style.display = isAdmin ? "" : "none";
    if (!el) return;
    el.innerHTML = isAdmin && unlocked()
      ? `<button class="btn btn-small" type="button" id="top-lock">🔒 Lock</button>`
      : "";
    const l = document.getElementById("top-lock");
    if (l) l.addEventListener("click", lock);
  }
  // Guest / any other account: nothing but a denied mark. No
  // login, no signup, no controls, no data, no names or emails.
  function renderDenied() {
    app.innerHTML = `<div class="card center" aria-label="Denied">
      <div class="big-icon">🚫</div></div>`;
  }

  function render() {
    topActions();
    if (!FIREBASE_MODE || !state.user || !state.identityChecked)
      return renderDenied();
    if (!isAdminIdentity(state.user, state.adminUid))
      return renderDenied();
    if (!unlocked()) { state.section = "locked"; return renderVerify(); }
    if (state.section === "locked") state.section = "approvals";
    renderPanel();
  }

  function renderVerify() {
    app.innerHTML = `<div class="card center">
      <div class="big-icon">📧</div>
      <h2>Gmail verification</h2>
      <p class="muted">Panel-এ ঢুকতে প্রতিবার Gmail verification লাগবে।
      নিচের button-এ চাপ দিলে তোমার admin Gmail-এ একটা one-time
      link যাবে — link-টা খুললেই panel ১৫ মিনিটের জন্য unlock হবে।</p>
      ${state.error ? `<p class="msg-error">${esc(state.error)}</p>` : ""}
      ${state.verifySent ? `<p class="msg-ok">✅ Link পাঠানো হয়েছে।
        Gmail inbox (আর spam) check করে link-টা খোলো।</p>` : ""}
      <div class="row" style="justify-content:center">
        <button class="btn btn-primary" type="button" id="verify-send"
          ${state.sending ? "disabled" : ""}>
          ${state.sending ? "পাঠানো হচ্ছে…" : "📧 Gmail-এ verification link পাঠাও"}</button>
      </div></div>`;
    document.getElementById("verify-send")
      .addEventListener("click", async () => {
        state.error = ""; state.sending = true; render();
        try {
          await sendEmailSignInLink(ADMIN_EMAIL,
            `${location.origin}/admin.html`);
          state.verifySent = true;
        } catch (e) {
          state.error = e && e.code === "auth/operation-not-allowed"
            ? "Email link এখনো চালু হয়নি। Firebase Console > " +
              "Authentication > Sign-in method > Email/Password-এ " +
              "\"Email link (passwordless sign-in)\" চালু করতে হবে।"
            : "Link পাঠানো গেল না। একটু পরে আবার চেষ্টা করো।";
        }
        state.sending = false;
        render();
      });
  }

  // ---------- Panel ----------
  async function loadAll() {
    try {
      state.requests = await listPublicRequests();
    } catch (e) {
      state.error = "আবেদনগুলো আনা গেল না। Rules publish করা আছে কিনা check করো।";
    }
    render();
  }
  function itemCard({ cover, thumb, title, meta, actions }) {
    return `<article class="item">
      <div class="cover">${validCover(thumb)
        ? `<img src="${thumb}" alt="">` : esc(cover || "📕")}</div>
      <div class="body"><h3>${esc(title)}</h3>
        <div class="meta">${meta}</div>
        ${actions ? `<div class="actions">${actions}</div>` : ""}
      </div></article>`;
  }
  function actionBtn(action, id, label, primary = false) {
    return `<button class="btn btn-small${primary ? " btn-primary" : ""}"
      type="button" data-action="${action}" data-id="${esc(id)}"
      ${state.busy === id ? "disabled" : ""}>${label}</button>`;
  }
  function approvalsHtml() {
    if (state.requests === null)
      return `<p class="muted">আবেদনগুলো আনা হচ্ছে…</p>`;
    const pending = state.requests.filter((r) => r.status === "pending");
    const approved = state.requests.filter((r) => r.status === "approved");
    const rest = state.requests.filter((r) =>
      r.status !== "pending" && r.status !== "approved");
    const card = (r, actions) => itemCard({
      cover: "📕", thumb: r.cover, title: r.title || "বই",
      meta: [r.username ? `@${esc(r.username)}` : "",
        r.pages ? `${bn(r.pages)} পৃষ্ঠা` : "",
        r.size ? size(r.size) : "", `status: ${esc(r.status || "")}`]
        .filter(Boolean).join(" · "),
      actions,
    });
    return `
      <h2 class="sec">⏳ Pending আবেদন (${bn(pending.length)})</h2>
      ${pending.length ? `<div class="list">${pending.map((r) => card(r,
        actionBtn("approve", r.hash, "✅ Approve", true) +
        actionBtn("reject", r.hash, "❌ Reject"))).join("")}</div>`
        : `<p class="muted">কোনো pending আবেদন নেই।</p>`}
      <h2 class="sec">🌍 প্রকাশিত (${bn(approved.length)})</h2>
      ${approved.length ? `<div class="list">${approved.map((r) => card(r,
        actionBtn("unpublish", r.hash, "🚫 Unpublish"))).join("")}</div>`
        : `<p class="muted">এখনো কোনো বই প্রকাশিত হয়নি।</p>`}
      ${rest.length ? `<h2 class="sec">আগের সিদ্ধান্ত</h2>
        <div class="list">${rest.map((r) => card(r, "")).join("")}</div>` : ""}`;
  }
  function booksHtml() {
    if (state.allBooks === null) {
      state.allBooks = [];
      listAllSharedBooks().then((rows) => {
        state.allBooks = rows; render();
      }).catch(() => {
        state.error = "বইয়ের list আনা গেল না।"; render();
      });
      return `<p class="muted">সব বই আনা হচ্ছে…</p>`;
    }
    if (!state.allBooks.length)
      return `<p class="muted">কোনো shared বই নেই।</p>`;
    return `<div class="list">${state.allBooks.map((b) => itemCard({
      cover: "📕", thumb: b.cover, title: b.title || "বই",
      meta: [b.public ? "🌍 সবার জন্য" : "🔒 private",
        b.pages ? `${bn(b.pages)} পৃষ্ঠা` : "",
        b.size ? size(b.size) : "", `ref ${bn(b.refCount || 0)}`]
        .join(" · "),
      actions: b.public
        ? actionBtn("unpublish-book", b.hash, "🚫 Unpublish") : "",
    })).join("")}</div>`;
  }
  function usersHtml() {
    if (state.users === null) {
      state.users = [];
      fetchLeaderboard(weekKeyOf(), 500).then((rows) => {
        state.users = rows; render();
      }).catch(() => {
        state.error = "Users আনা গেল না।"; render();
      });
      return `<p class="muted">Users আনা হচ্ছে…</p>`;
    }
    if (!state.users.length)
      return `<p class="muted">এই সপ্তাহে leaderboard-এ কেউ নেই।</p>`;
    return `<div class="list">${state.users.map((u, i) => itemCard({
      cover: "👤", title: `${bn(i + 1)}. ${u.name || "Student"}`,
      meta: `${esc(u.level || "")} · এই সপ্তাহে ${bn(u.weeklyXp || 0)} XP` +
        ` · মোট ${bn(u.totalXp || 0)} XP`,
      actions: "",
    })).join("")}</div>
    <p class="muted">শুধু leaderboard-এ থাকা user-রা (নাম/XP); email এখানে থাকে না।</p>`;
  }
  function statsHtml() {
    if (state.allBooks === null) return booksHtml();
    const books = state.allBooks;
    const reqs = state.requests || [];
    const rows = [
      ["মোট shared বই", bn(books.length)],
      ["সবার জন্য প্রকাশিত", bn(books.filter((b) => b.public).length)],
      ["Pending আবেদন", bn(pendingRequestCount(reqs))],
      ["মোট আবেদন", bn(reqs.length)],
      ["Storage (shared বই)",
        size(books.reduce((n, b) => n + (b.size || 0), 0))],
      ["Leaderboard users (এই সপ্তাহ)", state.users
        ? bn(state.users.length) : "Users tab-এ দেখো"],
    ];
    return `<div class="stat-grid">${rows.map(([k, v]) =>
      `<div class="stat"><div class="v">${esc(v)}</div>
       <div class="k">${esc(k)}</div></div>`).join("")}</div>`;
  }
  function announceHtml() {
    if (state.announcements === null) {
      state.announcements = [];
      listAnnouncements().then((rows) => {
        state.announcements = rows; render();
      }).catch(() => {});
      return `<p class="muted">Announcement আনা হচ্ছে…</p>`;
    }
    return `
      <div class="row" style="margin-bottom:14px">
        <input type="text" id="announce-input" maxlength="300"
          placeholder="সবার জন্য announcement লেখো…"
          value="${esc(state.announcementDraft)}" aria-label="Announcement">
        <button class="btn btn-primary" type="button" id="announce-add">
          📣 Publish করো</button>
      </div>
      <div class="list">${state.announcements.map((a) => itemCard({
        cover: "📣", title: a.text || "",
        meta: a.active ? "✅ active" : "বন্ধ",
        actions: actionBtn("announce-toggle", a.id,
            a.active ? "বন্ধ করো" : "চালু করো") +
          actionBtn("announce-delete", a.id, "🗑️ মুছো"),
      })).join("") || `<p class="muted">কোনো announcement নেই।</p>`}</div>`;
  }

  function renderPanel() {
    const sections = [
      ["approvals", "🌍 প্রকাশের আবেদন"],
      ["books", "📚 সব বই"],
      ["users", "👥 Users"],
      ["stats", "📊 Stats"],
      ["announce", "📣 Announcement"],
    ];
    let body = "";
    if (state.section === "approvals") body = approvalsHtml();
    else if (state.section === "books") body = booksHtml();
    else if (state.section === "users") body = usersHtml();
    else if (state.section === "stats") body = statsHtml();
    else body = announceHtml();
    app.innerHTML = `<div class="card">
      <div class="tabs" role="tablist" aria-label="Admin sections">
        ${sections.map(([key, label]) =>
          `<button class="tab${state.section === key ? " active" : ""}"
            type="button" data-section="${key}">${label}${
            key === "approvals" && pendingRequestCount(state.requests)
              ? ` (${bn(pendingRequestCount(state.requests))})` : ""
            }</button>`).join("")}
      </div>
      ${state.error ? `<p class="msg-error">${esc(state.error)}</p>` : ""}
      ${state.notice ? `<p class="msg-ok">${esc(state.notice)}</p>` : ""}
      ${body}
    </div>`;
    app.querySelectorAll("[data-section]").forEach((b) =>
      b.addEventListener("click", () => {
        state.section = b.dataset.section;
        state.error = ""; state.notice = "";
        render();
      }));
    app.querySelectorAll("[data-action]").forEach((b) =>
      b.addEventListener("click", () =>
        doAction(b.dataset.action, b.dataset.id)));
    const input = document.getElementById("announce-input");
    if (input) input.addEventListener("input", () => {
      state.announcementDraft = input.value;
    });
    const add = document.getElementById("announce-add");
    if (add) add.addEventListener("click", addAnnouncement);
  }

  async function doAction(action, id) {
    if (!unlocked()) { render(); return; }
    state.busy = id; state.error = ""; state.notice = "";
    render();
    try {
      if (action === "approve") {
        await setSharedBookPublic(id, true);
        await updatePublicRequest(id, { status: "approved",
          reviewedAt: Date.now(), reviewedBy: state.user.uid });
        state.notice = "✅ বইটা সবার জন্য প্রকাশিত হয়েছে।";
      } else if (action === "reject") {
        await updatePublicRequest(id, { status: "rejected",
          reviewedAt: Date.now(), reviewedBy: state.user.uid });
        state.notice = "আবেদনটা reject করা হয়েছে।";
      } else if (action === "unpublish" || action === "unpublish-book") {
        await setSharedBookPublic(id, false);
        const req = (state.requests || [])
          .find((r) => r.hash === id && r.status === "approved");
        if (req) await updatePublicRequest(id, { status: "unpublished",
          reviewedAt: Date.now(), reviewedBy: state.user.uid });
        state.allBooks = null;
        state.notice = "বইটা সবার জন্য shelf থেকে সরানো হয়েছে।";
      } else if (action === "announce-toggle" ||
          action === "announce-delete") {
        const a = (state.announcements || []).find((x) => x.id === id);
        if (a && action === "announce-toggle")
          await putAnnouncement(id, { ...a, active: !a.active });
        if (action === "announce-delete") await deleteAnnouncement(id);
        state.announcements = null;
      }
      state.requests = await listPublicRequests().catch(
        () => state.requests);
    } catch (e) {
      state.error = "কাজটা করা গেল না। Rules publish করা আছে কিনা check করো।";
    }
    state.busy = "";
    render();
  }
  async function addAnnouncement() {
    const text = state.announcementDraft.trim().slice(0, 300);
    if (!text || !unlocked()) return;
    try {
      await putAnnouncement(`a-${Date.now().toString(36)}`,
        { text, active: true, createdAt: Date.now(),
          createdBy: state.user.uid });
      state.announcementDraft = "";
      state.announcements = null;
      state.notice = "📣 Announcement publish হয়েছে।";
    } catch (e) {
      state.error = "Announcement publish করা গেল না।";
    }
    render();
  }

  // ---------- Boot ----------
  (async () => {
    // Returning from the emailed verification link?
    try {
      if (await isEmailSignInLink(location.href)) {
        const u = await completeEmailSignInLink(ADMIN_EMAIL, location.href);
        state.justVerifiedUid = u.uid;
        history.replaceState(null, "", location.pathname);
      }
    } catch (e) {
      state.error = "Verification link-টা কাজ করলো না (মেয়াদ শেষ বা " +
        "আগেই ব্যবহার হয়েছে)। নতুন link পাঠাও।";
      history.replaceState(null, "", location.pathname);
    }
    initAuth(async (user) => {
      state.user = user;
      state.identityChecked = false;
      state.adminUid = "";
      if (!user) { render(); return; }
      try {
        const found = await lookupUsername(ADMIN_USERNAME);
        state.adminUid = (found && found.uid) || "";
      } catch (e) { state.adminUid = ""; }
      if (!state.user || state.user.uid !== user.uid) return;
      state.identityChecked = true;
      if (state.justVerifiedUid &&
          state.justVerifiedUid === user.uid &&
          isAdminIdentity(user, state.adminUid)) {
        setUnlock(user.uid);
        state.justVerifiedUid = "";
        state.verifySent = false;
        loadAll();
      } else if (unlocked() &&
          isAdminIdentity(user, state.adminUid) &&
          state.requests === null) {
        loadAll();
      }
      render();
    }, () => {});
    render();
  })();
}
