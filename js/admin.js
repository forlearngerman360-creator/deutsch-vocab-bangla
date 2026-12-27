// Hidden admin panel (admin.html) — NOT linked from the main site.
//
// Security, in order:
// 1. Must be signed in with the verified admin Gmail. Username and
//    progress play no part, so a progress reset can never lock the
//    admin out of his own panel.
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
  createShelfBook, deleteShelfBook, listAllShelfEntries,
  listUsernames, putSharedBookMeta, renameSharedBook,
  deleteSharedBookMeta, deletePublicRequest, getFirebaseIdToken,
  listAllUsers, restoreUserProgress, listCourseAccess, setCourseAccess, getCoursePublished, setCoursePublished,
} from "./auth.js";

export const ADMIN_EMAIL = "forlearngerman360@gmail.com";
export const ADMIN_UNLOCK_MS = 15 * 60 * 1000;
const UNLOCK_KEY = "dw-admin-unlock";

export function adminUnlockValid(unlock, uid, now = Date.now()) {
  return Boolean(unlock && uid && unlock.uid === uid &&
    Number(unlock.until) > now);
}
export function isAdminIdentity(user) {
  return Boolean(user && user.emailVerified === true &&
    String(user.email || "").trim().toLowerCase() === ADMIN_EMAIL);
}
export function pendingRequestCount(requests) {
  return (requests || []).filter((r) => r.status === "pending").length;
}
// Bulk approve/reject: selection holds pending hashes only; a hash
// that is no longer pending (already decided) drops out.
export function toggleRequestSelection(selected, hash) {
  const next = new Set(selected || []);
  if (next.has(hash)) next.delete(hash); else next.add(hash);
  return next;
}
export function pendingSelectedHashes(requests, selected) {
  const pending = new Set((requests || [])
    .filter((r) => r.status === "pending").map((r) => r.hash));
  return [...(selected || [])].filter((h) => pending.has(h));
}
// "@Rafik " -> "rafik"; "" when it cannot be a username.
export function normalizeUsernameInput(raw) {
  const name = String(raw || "").trim().replace(/^@+/, "").toLowerCase();
  return /^[a-z][a-z0-9_]{2,19}$/.test(name) ? name : "";
}
// Who has this book: shelf entries for the hash, labelled with
// @username when known. Uploader first, then oldest access first.
export function accessListForBook(entries, usernames, hash) {
  const byUid = new Map((usernames || []).map((u) => [u.uid, u]));
  return (entries || [])
    .filter((e) => e.hash === hash && e.uid)
    .map((e) => ({ ...e,
      username: (byUid.get(e.uid) || {}).username || "",
      name: (byUid.get(e.uid) || {}).name || "" }))
    .sort((a, b) =>
      ((b.via === "upload") - (a.via === "upload")) ||
      ((a.addedAt || 0) - (b.addedAt || 0)));
}
// Shelf entry an admin grant writes: direct access, no accept step,
// recipient permissions (via "admin" is not "upload").
export function buildAdminShelfEntry(book, now = Date.now()) {
  const entry = {
    title: String(book.title || "বই").slice(0, 120),
    size: Math.max(1, Math.round(book.size || 1)),
    pages: Math.max(0, Math.round(book.pages || 0)),
    via: "admin",
    ownerUid: String(book.addedBy || ""),
    fromName: "Admin",
    addedAt: now,
  };
  if (typeof book.cover === "string" &&
      /^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(book.cover) &&
      book.cover.length <= 90000) {
    entry.cover = book.cover;
    const ratio = Math.round(book.coverRatioMilli || 0);
    if (ratio >= 200 && ratio <= 5000) entry.coverRatioMilli = ratio;
  }
  return entry;
}
export function weekKeyOf(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // Monday
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// Merge user docs (email) + usernames + leaderboard by uid.
export function mergeAdminUsers(users, usernames, board) {
  const byUid = new Map();
  const row = (uid) => {
    if (!byUid.has(uid)) byUid.set(uid, { uid, name: "", username: "",
      email: "", level: "", weeklyXp: 0, totalXp: 0, lastSeenAt: 0, learned: 0, backups: [] });
    return byUid.get(uid);
  };
  for (const u of users || []) if (u.uid) Object.assign(row(u.uid), {
    email: u.email || "", name: u.displayName || u.name || "",
    username: u.username || "", lastSeenAt: u.lastSeenAt || u.updatedAt || 0, learned: u.learned || 0, backups: u.backups || [] });
  for (const u of usernames || []) if (u.uid) {
    const r = row(u.uid);
    r.username = u.username || r.username;
    r.name = r.name || u.name || "";
  }
  for (const u of board || []) if (u.uid) {
    const r = row(u.uid);
    r.name = r.name || u.name || "";
    r.level = u.level || ""; r.weeklyXp = u.weeklyXp || 0;
    r.totalXp = u.totalXp || 0;
  }
  return [...byUid.values()].sort((a, b) =>
    (b.lastSeenAt - a.lastSeenAt) || (b.totalXp - a.totalXp));
}
export function usersCsv(rows) {
  const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  return ["name,username,email,level,weeklyXp,totalXp",
    ...(rows || []).map((r) => [r.name, r.username ? "@" + r.username : "",
      r.email, r.level, r.weeklyXp, r.totalXp].map(q).join(","))].join("\n");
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
    user: null, identityChecked: false,
    section: "approvals", requests: null, allBooks: null,
    users: null, announcements: null, coursePublished: null, busy: "", error: "",
    notice: "", verifySent: false, sending: false,
    announcementDraft: "", justVerifiedUid: "",
    accessHash: "", accessDraft: "", shelfEntries: null,
    usernames: null, revokeConfirm: "", publishConfirm: "",
    selectedRequests: new Set(), bulkBusy: false, bulkConfirm: "", userQuery: "",
    renameHash: "", renameDraft: "", deleteConfirm: "",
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
    if (state.user && isAdminIdentity(state.user) &&
        !unlocked() && state.section !== "locked") render();
  }, 20000);

  function topActions() {
    const el = document.getElementById("admin-top-actions");
    const head = document.getElementById("admin-head");
    const isAdmin = state.identityChecked &&
      isAdminIdentity(state.user);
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
    if (!isAdminIdentity(state.user))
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
  function itemCard({ cover, thumb, title, meta, actions, select = "" }) {
    return `<article class="item">
      ${select}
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
    const selected = pendingSelectedHashes(state.requests, state.selectedRequests);
    const bulkBar = pending.length ? `<div class="bulk-bar" role="region"
        aria-label="একসাথে সিদ্ধান্ত">
      <strong>বেছে নেওয়া: ${bn(selected.length)}/${bn(pending.length)}টা</strong>
      <button class="btn btn-small" type="button" id="bulk-req-all"
        ${state.bulkBusy ? "disabled" : ""}>সব pending বেছে নাও</button>
      <button class="btn btn-small" type="button" id="bulk-req-clear"
        ${state.bulkBusy || !selected.length ? "disabled" : ""}>Clear</button>
      ${state.bulkConfirm === "approve"
        ? `<button class="btn btn-small btn-primary" type="button"
             id="bulk-req-approve-yes" ${state.bulkBusy ? "disabled" : ""}>
             সত্যি ${bn(selected.length)}টা approve করবে?</button>
           <button class="btn btn-small" type="button" id="bulk-req-confirm-no">না</button>`
        : state.bulkConfirm === "reject"
        ? `<button class="btn btn-small" type="button"
             id="bulk-req-reject-yes" ${state.bulkBusy ? "disabled" : ""}>
             সত্যি ${bn(selected.length)}টা reject করবে?</button>
           <button class="btn btn-small" type="button" id="bulk-req-confirm-no">না</button>`
        : `<button class="btn btn-small btn-primary" type="button"
             id="bulk-req-approve" ${state.bulkBusy || !selected.length ? "disabled" : ""}>
             ✅ বেছে নেওয়া approve</button>
           <button class="btn btn-small" type="button"
             id="bulk-req-reject" ${state.bulkBusy || !selected.length ? "disabled" : ""}>
             ❌ বেছে নেওয়া reject</button>`}
      ${state.bulkBusy ? `<span class="muted">কাজ চলছে…</span>` : ""}
    </div>` : "";
    const card = (r, actions, select = "") => itemCard({
      select,
      cover: "📕", thumb: r.cover, title: r.title || "বই",
      meta: [r.username ? `@${esc(r.username)}` : "",
        r.pages ? `${bn(r.pages)} পৃষ্ঠা` : "",
        r.size ? size(r.size) : "", `status: ${esc(r.status || "")}`]
        .filter(Boolean).join(" · "),
      actions,
    });
    return `
      <h2 class="sec">⏳ Pending আবেদন (${bn(pending.length)})</h2>
      ${bulkBar}
      ${pending.length ? `<div class="list">${pending.map((r) => card(r,
        actionBtn("approve", r.hash, "✅ Approve", true) +
        actionBtn("reject", r.hash, "❌ Reject"),
        `<label class="item-select" title="একসাথে সিদ্ধান্তের জন্য বেছে নাও">
          <input type="checkbox" data-req-select="${esc(r.hash)}"
            ${state.selectedRequests.has(r.hash) ? "checked" : ""}
            ${state.bulkBusy ? "disabled" : ""}
            aria-label="${esc(r.title || "বই")} বেছে নাও"></label>`)).join("")}</div>`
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
      meta: [b.public ? "🌍 সবার জন্য প্রকাশিত" : "🔒 private (প্রকাশিত না)",
        b.pages ? `${bn(b.pages)} পৃষ্ঠা` : "",
        b.size ? size(b.size) : "", `ref ${bn(b.refCount || 0)}`]
        .join(" · "),
      actions: actionBtn("access-toggle", b.hash,
          state.accessHash === b.hash ? "🔑 Access বন্ধ করো"
            : "🔑 Access দাও / দেখো", true) +
        (b.public
          ? actionBtn("unpublish-book", b.hash, "🚫 Unpublish")
          : state.publishConfirm === b.hash
            ? actionBtn("publish-book", b.hash,
                "সত্যি সবার জন্য প্রকাশ করবে?", true) +
              actionBtn("publish-cancel", b.hash, "না")
            : actionBtn("publish-ask", b.hash,
                "🌍 সবার জন্য প্রকাশ করো")) +
        actionBtn("rename-ask", b.hash, "✏️ নাম বদলাও") +
        (state.deleteConfirm === b.hash
          ? actionBtn("delete-book", b.hash,
              "🗑️ সত্যি server থেকে মুছবে?", true) +
            actionBtn("delete-cancel", b.hash, "না")
          : actionBtn("delete-ask", b.hash, "🗑️ Server থেকে মুছো")) +
        (state.renameHash === b.hash ? renameHtml(b) : "") +
        (state.accessHash === b.hash ? accessHtml(b) : ""),
    })).join("")}</div>`;
  }
  function renameHtml(book) {
    return `<div class="access-box"><div class="row">
      <input type="text" id="rename-input" maxlength="120"
        value="${esc(state.renameDraft)}" aria-label="বইয়ের নতুন নাম">
      <button class="btn btn-primary btn-small" type="button"
        id="rename-save" ${state.busy === book.hash ? "disabled" : ""}>
        রাখো ✓</button>
      <button class="btn btn-small" type="button" id="rename-cancel">বাতিল</button>
    </div><p class="muted">নামটা server-এ বদলাবে — সবার shelf-এ
      এই নতুন নামটাই দেখাবে।</p></div>`;
  }
  // Grant/revoke direct access to one book. Grant = shelf entry on
  // the recipient (via "admin"), no accept step on their side.
  function accessHtml(book) {
    if (state.shelfEntries === null || state.usernames === null) {
      if (state.shelfEntries === null) {
        state.shelfEntries = [];
        Promise.all([listAllShelfEntries(), listUsernames()])
          .then(([entries, names]) => {
            state.shelfEntries = entries;
            state.usernames = names;
            render();
          }).catch(() => {
            state.error = "কার কাছে access আছে আনা গেল না। " +
              "নতুন rules publish করা আছে কিনা check করো।";
            render();
          });
      }
      return `<p class="muted">Access list আনা হচ্ছে…</p>`;
    }
    const holders = accessListForBook(
      state.shelfEntries, state.usernames, book.hash);
    const viaLabel = (via) => via === "upload" ? "uploader"
      : via === "admin" ? "admin দিয়েছে"
      : via === "share" ? "share পেয়েছে" : esc(via || "");
    return `<div class="access-box">
      <div class="row">
        <input type="text" id="access-username" maxlength="24"
          placeholder="@username লেখো…"
          value="${esc(state.accessDraft)}"
          aria-label="কার কাছে access দেবে তার username">
        <button class="btn btn-primary btn-small" type="button"
          id="access-grant" ${state.busy === book.hash ? "disabled" : ""}>
          🔑 Access দাও</button>
      </div>
      <p class="muted">Username দিলেই বইটা সরাসরি তার “আমার বই”-এ
        চলে যাবে — তাকে accept করতে হবে না।</p>
      <h3 class="access-head">কার কাছে access আছে (${bn(holders.length)})</h3>
      ${holders.length ? `<div class="access-list">${holders.map((h) => `
        <div class="access-row">
          <span>${h.username ? `@${esc(h.username)}`
            : esc(h.name || "user")} <span class="muted">·
            ${viaLabel(h.via)}</span></span>
          ${state.revokeConfirm === `${h.uid}:${book.hash}`
            ? `<button class="btn btn-small" type="button"
                data-revoke="${esc(h.uid)}">সত্যি সরাবে?</button>
               <button class="btn btn-small" type="button"
                data-revoke-cancel="1">না</button>`
            : `<button class="btn btn-small" type="button"
                data-revoke-ask="${esc(h.uid)}"
                ${state.busy === book.hash ? "disabled" : ""}>
                🚫 Access সরাও</button>`}
        </div>`).join("")}</div>`
        : `<p class="muted">কারো কাছে access নেই।</p>`}
    </div>`;
  }
  function usersHtml() {
    if (state.users === null) {
      state.users = [];
      Promise.all([listAllUsers().catch(() => []),
        listUsernames().catch(() => []),
        fetchLeaderboard(weekKeyOf(), 500).catch(() => []),
        listCourseAccess().catch(() => ({})),
        getCoursePublished().catch(() => false)])
        .then(([users, names, board, access, published]) => {
          state.coursePublished = published;
          state.users = mergeAdminUsers(users, names, board)
            .map((u) => ({ ...u, course: access[u.uid] || {} }));
          if (!users.length) state.error =
            "User email আনা গেল না — নতুন firestore.rules publish " +
            "করা আছে কিনা check করো।";
          render();
        });
      return `<p class="muted">Users আনা হচ্ছে…</p>`;
    }
    const q = state.userQuery.trim().toLowerCase();
    const rows = state.users.filter((u) => !q ||
      [u.name, u.username, u.email].join(" ").toLowerCase().includes(q));
    const emails = rows.map((u) => u.email).filter(Boolean);
    const when = (t) => t ? new Date(t).toLocaleDateString("bn-BD") : "—";
    return `<div class="card" style="margin-bottom:12px">
        <strong>Netzwerk neu course</strong>
        <span class="pill">${state.coursePublished ? "সবার জন্য প্রকাশিত ✓" : "Private (শুধু access পাওয়া user)"}</span>
        <button class="btn btn-small" type="button" id="course-publish-toggle">
          ${state.coursePublished ? "Unpublish করো" : "সবার জন্য publish করো"}</button>
        <p class="muted">Publish করলে সব user lesson খুলতে পারবে; unpublish করলে আবার শুধু আলাদা access পাওয়া user-রা পারবে।</p>
      </div>
      <div class="toolbar">
        <input type="text" id="user-search" placeholder="নাম, @username বা email খুঁজো…"
          value="${esc(state.userQuery)}" aria-label="User খুঁজো">
        <button class="btn btn-small" type="button" id="copy-emails"
          ${emails.length ? "" : "disabled"}>📋 সব email copy (${bn(emails.length)})</button>
        <button class="btn btn-small" type="button" id="export-csv"
          ${rows.length ? "" : "disabled"}>⬇️ CSV export</button>
      </div>
      <p class="muted">মোট ${bn(state.users.length)} জন user · email আছে
        ${bn(state.users.filter((u) => u.email).length)} জনের।
        যাদের email নেই, তারা পরেরবার login করলেই email যোগ হবে।</p>
      <div class="user-table">${rows.map((u) => `
        <div class="user-row">
          <div class="avatar">${esc((u.name || u.username || "?").slice(0, 1).toUpperCase())}</div>
          <div class="user-main">
            <strong>${esc(u.name || "Student")}</strong>
            ${u.username ? `<span class="pill">@${esc(u.username)}</span>` : ""}
            ${u.level ? `<span class="pill pill-level">${esc(u.level)}</span>` : ""}
            <div class="meta">${u.email
              ? `<a href="mailto:${esc(u.email)}">${esc(u.email)}</a>`
              : "email এখনো নেই"} · ${bn(u.totalXp)} XP · শেষ login ${when(u.lastSeenAt)}</div>
          </div>
          <div class="meta">${bn(u.learned)} শব্দ · backup ${bn((u.backups||[]).length)}টা</div>
          ${(u.backups||[]).length ? `<button class="btn btn-small" type="button"
            data-restore-user="${esc(u.uid)}">♻️ Restore</button>` : ""}
          ${u.course && u.course.netzwerk
            ? `<span class="pill">Netzwerk ✓</span>
               <button class="btn btn-small" type="button" data-course-reject="${esc(u.uid)}">Access সরাও</button>`
            : u.course && u.course.status === "pending"
              ? `<span class="pill">Netzwerk আবেদন ⏳</span>
                 <button class="btn btn-small" type="button" data-course-approve="${esc(u.uid)}">✅ Approve</button>
                 <button class="btn btn-small" type="button" data-course-reject="${esc(u.uid)}">❌ Reject</button>`
              : `<button class="btn btn-small" type="button" data-course-approve="${esc(u.uid)}">Netzwerk access দাও</button>`}
          ${u.email ? `<button class="btn btn-small" type="button"
            data-copy-email="${esc(u.email)}">Copy</button>` : ""}
        </div>`).join("") || `<p class="muted">কোনো user পাওয়া গেল না।</p>`}</div>`;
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
          placeholder="সবার জন্য announcement লেখো… (link দিতে চাইলে URL-টা লেখার ভেতরেই দাও)"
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
    app.querySelectorAll("[data-req-select]").forEach((box) =>
      box.addEventListener("change", () => {
        state.selectedRequests = toggleRequestSelection(
          state.selectedRequests, box.dataset.reqSelect);
        state.bulkConfirm = "";
        render();
      }));
    const wireBulk = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", fn);
    };
    wireBulk("bulk-req-all", () => {
      state.selectedRequests = new Set((state.requests || [])
        .filter((r) => r.status === "pending").map((r) => r.hash));
      state.bulkConfirm = "";
      render();
    });
    wireBulk("bulk-req-clear", () => {
      state.selectedRequests = new Set();
      state.bulkConfirm = "";
      render();
    });
    wireBulk("bulk-req-approve", () => {
      state.bulkConfirm = "approve"; render();
    });
    wireBulk("bulk-req-reject", () => {
      state.bulkConfirm = "reject"; render();
    });
    wireBulk("bulk-req-confirm-no", () => {
      state.bulkConfirm = ""; render();
    });
    wireBulk("bulk-req-approve-yes", () => bulkDecide("approve"));
    wireBulk("bulk-req-reject-yes", () => bulkDecide("reject"));
    const input = document.getElementById("announce-input");
    if (input) input.addEventListener("input", () => {
      state.announcementDraft = input.value;
    });
    const userSearch = document.getElementById("user-search");
    if (userSearch) userSearch.addEventListener("input", () => {
      state.userQuery = userSearch.value;
      const pos = userSearch.selectionStart;
      render();
      const again = document.getElementById("user-search");
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
    const copyEmails = document.getElementById("copy-emails");
    if (copyEmails) copyEmails.addEventListener("click", async () => {
      const list = (state.users || []).map((u) => u.email).filter(Boolean);
      try { await navigator.clipboard.writeText(list.join(", ")); 
        state.notice = `📋 ${bn(list.length)}টা email copy হয়েছে।`;
      } catch (e) { state.error = "Copy করা গেল না।"; }
      render();
    });
    const exportCsv = document.getElementById("export-csv");
    if (exportCsv) exportCsv.addEventListener("click", () => {
      const blob = new Blob(["\ufeff" + usersCsv(state.users)],
        { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "deutsch-tia-users.csv";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    app.querySelectorAll("[data-restore-user]").forEach((b) =>
      b.addEventListener("click", async () => {
        b.disabled = true;
        try { await restoreUserProgress(b.dataset.restoreUser);
          state.notice = "Backup থেকে restore হয়েছে।"; state.users = null;
        } catch (e) { state.error = "Restore হয়নি: " + (e.message || e); }
        render();
      }));
    document.getElementById("course-publish-toggle")?.addEventListener("click", async (e) => {
      e.target.disabled = true;
      try { await setCoursePublished(!state.coursePublished);
        state.coursePublished = !state.coursePublished;
        state.notice = state.coursePublished
          ? "Netzwerk course সবার জন্য publish হয়েছে।"
          : "Netzwerk course unpublish হয়েছে — এখন private।";
      } catch (err) { state.error = "হয়নি: " + (err.message || err); }
      render();
    });
    app.querySelectorAll("[data-course-approve],[data-course-reject]").forEach((b) =>
      b.addEventListener("click", async () => {
        b.disabled = true;
        const uid = b.dataset.courseApprove || b.dataset.courseReject;
        try { await setCourseAccess(uid, Boolean(b.dataset.courseApprove));
          state.notice = b.dataset.courseApprove
            ? "Netzwerk access দেওয়া হয়েছে।" : "Netzwerk access সরানো হয়েছে।";
          state.users = null;
        } catch (e) { state.error = "হয়নি: " + (e.message || e); }
        render();
      }));
    app.querySelectorAll("[data-copy-email]").forEach((b) =>
      b.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(b.dataset.copyEmail);
          b.textContent = "✓ Copied";
        } catch (e) { state.error = "Copy করা গেল না।"; render(); }
      }));
    const add = document.getElementById("announce-add");
    if (add) add.addEventListener("click", addAnnouncement);
    const accessInput = document.getElementById("access-username");
    if (accessInput) {
      accessInput.addEventListener("input", () => {
        state.accessDraft = accessInput.value;
      });
      accessInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          state.accessDraft = accessInput.value;
          grantAccess();
        }
      });
    }
    const grant = document.getElementById("access-grant");
    if (grant) grant.addEventListener("click", grantAccess);
    const renameInput = document.getElementById("rename-input");
    if (renameInput) {
      renameInput.addEventListener("input", () => {
        state.renameDraft = renameInput.value;
      });
      renameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          state.renameDraft = renameInput.value;
          renameBook();
        }
      });
    }
    const renameSave = document.getElementById("rename-save");
    if (renameSave) renameSave.addEventListener("click", renameBook);
    const renameCancel = document.getElementById("rename-cancel");
    if (renameCancel) renameCancel.addEventListener("click", () => {
      state.renameHash = ""; state.renameDraft = ""; render();
    });
    app.querySelectorAll("[data-revoke-ask]").forEach((b) =>
      b.addEventListener("click", () => {
        state.revokeConfirm = `${b.dataset.revokeAsk}:${state.accessHash}`;
        render();
      }));
    app.querySelectorAll("[data-revoke-cancel]").forEach((b) =>
      b.addEventListener("click", () => {
        state.revokeConfirm = "";
        render();
      }));
    app.querySelectorAll("[data-revoke]").forEach((b) =>
      b.addEventListener("click", () => revokeAccess(b.dataset.revoke)));
  }

  async function bumpRefCount(book, delta) {
    // Best effort, like upload/share: the shelf entry is the access.
    try {
      await putSharedBookMeta(book.hash,
        { refCount: Math.max(0, (book.refCount || 0) + delta) });
      book.refCount = Math.max(0, (book.refCount || 0) + delta);
    } catch (e) { /* count only */ }
  }
  async function grantAccess() {
    const book = (state.allBooks || [])
      .find((b) => b.hash === state.accessHash);
    if (!book || !unlocked() || state.busy) return;
    const username = normalizeUsernameInput(state.accessDraft);
    state.error = ""; state.notice = "";
    if (!username) {
      state.error = "ঠিক @username লেখো (যেমন @rafik)।";
      render(); return;
    }
    state.busy = book.hash;
    render();
    try {
      const found = await lookupUsername(username);
      if (!found) {
        state.error = `@${username} নামে কোনো user নেই।`;
      } else if ((state.shelfEntries || []).some((e) =>
          e.hash === book.hash && e.uid === found.uid)) {
        state.notice = `@${username}-এর কাছে এই বইয়ের access আগেই আছে।`;
      } else {
        const entry = buildAdminShelfEntry(book);
        await createShelfBook(found.uid, book.hash, entry);
        state.shelfEntries = [...(state.shelfEntries || []),
          { uid: found.uid, hash: book.hash, ...entry }];
        if (!(state.usernames || []).some((u) => u.uid === found.uid))
          state.usernames = [...(state.usernames || []),
            { uid: found.uid, username, name: found.name || "" }];
        await bumpRefCount(book, 1);
        state.accessDraft = "";
        state.notice = `🔑 @${username}-কে “${book.title || "বই"}” ` +
          "বইয়ের access দেওয়া হয়েছে — তার “আমার বই”-এ চলে গেছে।";
      }
    } catch (e) {
      state.error = "Access দেওয়া গেল না। নতুন rules publish করা " +
        "আছে কিনা check করো।";
    }
    state.busy = "";
    render();
  }
  async function revokeAccess(uid) {
    const book = (state.allBooks || [])
      .find((b) => b.hash === state.accessHash);
    if (!book || !uid || !unlocked() || state.busy) return;
    state.busy = book.hash;
    state.error = ""; state.notice = "";
    render();
    try {
      await deleteShelfBook(uid, book.hash);
      state.shelfEntries = (state.shelfEntries || [])
        .filter((e) => !(e.hash === book.hash && e.uid === uid));
      await bumpRefCount(book, -1);
      state.notice = "🚫 Access সরিয়ে দেওয়া হয়েছে — বইটা তার " +
        "“আমার বই” থেকে চলে গেছে।";
    } catch (e) {
      state.error = "Access সরানো গেল না। নতুন rules publish করা " +
        "আছে কিনা check করো।";
    }
    state.revokeConfirm = "";
    state.busy = "";
    render();
  }

  async function renameBook() {
    const book = (state.allBooks || [])
      .find((b) => b.hash === state.renameHash);
    const title = state.renameDraft.trim().slice(0, 120);
    if (!book || !title || !unlocked() || state.busy) return;
    state.busy = book.hash; state.error = ""; state.notice = "";
    render();
    try {
      await renameSharedBook(book.hash, title);
      book.title = title;
      // Keep a public request's title in sync (best effort).
      if ((state.requests || []).some((r) => r.hash === book.hash)) {
        await updatePublicRequest(book.hash, { title })
          .catch(() => {});
        state.requests = state.requests.map((r) =>
          r.hash === book.hash ? { ...r, title } : r);
      }
      state.renameHash = ""; state.renameDraft = "";
      state.notice = `✏️ নাম বদলে “${title}” হয়েছে — সবার ` +
        "shelf-এ এখন এই নামটাই দেখাবে।";
    } catch (e) {
      state.error = "নামটা বদলানো গেল না। Gmail verification-এর " +
        "পর আবার চেষ্টা করো, rules publish আছে কিনা check করো।";
    }
    state.busy = "";
    render();
  }
  // Delete a book from the server entirely: PDF object (worker,
  // fresh-admin JWT), every shelf entry, public request, meta.
  async function deleteBookEverywhere(book) {
    const token = await getFirebaseIdToken();
    const endpoint = (typeof window !== "undefined" && window.dwApi)
      ? window.dwApi("/api/books") : "/api/books";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json",
        Authorization: "Bearer " + token },
      body: JSON.stringify({ action: "admin-delete-book",
        hash: book.hash }),
    });
    if (!res.ok) throw new Error("object_delete_failed");
    if (state.shelfEntries === null)
      state.shelfEntries = await listAllShelfEntries().catch(() => []);
    const holders = (state.shelfEntries || [])
      .filter((e) => e.hash === book.hash && e.uid);
    for (const h of holders) await deleteShelfBook(h.uid, book.hash);
    state.shelfEntries = (state.shelfEntries || [])
      .filter((e) => e.hash !== book.hash);
    await deletePublicRequest(book.hash).catch(() => {});
    await deleteSharedBookMeta(book.hash);
  }

  // Bulk approve/reject selected pending requests, one doc at a
  // time (rules unchanged). Partial failures stay selected.
  async function bulkDecide(kind) {
    if (!unlocked() || state.bulkBusy) return;
    const hashes = pendingSelectedHashes(
      state.requests, state.selectedRequests);
    if (!hashes.length) { state.bulkConfirm = ""; render(); return; }
    state.bulkBusy = true;
    state.bulkConfirm = "";
    state.error = ""; state.notice = "";
    render();
    let done = 0, failed = 0;
    for (const hash of hashes) {
      try {
        if (kind === "approve") {
          await setSharedBookPublic(hash, true);
          await updatePublicRequest(hash, { status: "approved",
            reviewedAt: Date.now(), reviewedBy: state.user.uid });
        } else {
          await updatePublicRequest(hash, { status: "rejected",
            reviewedAt: Date.now(), reviewedBy: state.user.uid });
        }
        done += 1;
        state.selectedRequests.delete(hash);
      } catch (e) { failed += 1; }
    }
    state.bulkBusy = false;
    if (kind === "approve" && done) state.allBooks = null;
    state.requests = await listPublicRequests().catch(
      () => state.requests);
    // Drop selections that are no longer pending after refresh.
    state.selectedRequests = new Set(pendingSelectedHashes(
      state.requests, state.selectedRequests));
    state.notice = kind === "approve"
      ? `✅ ${bn(done)}টা বই সবার জন্য প্রকাশিত হয়েছে।`
      : `${bn(done)}টা আবেদন reject করা হয়েছে।`;
    if (failed) state.error =
      `${bn(failed)}টা করা গেল না — আবার চেষ্টা করো।`;
    render();
  }

  async function doAction(action, id) {
    if (!unlocked()) { render(); return; }
    if (action === "access-toggle") {
      state.accessHash = state.accessHash === id ? "" : id;
      state.accessDraft = "";
      state.revokeConfirm = "";
      state.error = ""; state.notice = "";
      render();
      const input = document.getElementById("access-username");
      if (input) input.focus();
      return;
    }
    if (action === "rename-ask") {
      const book = (state.allBooks || []).find((b) => b.hash === id);
      state.renameHash = state.renameHash === id ? "" : id;
      state.renameDraft = book ? (book.title || "") : "";
      state.deleteConfirm = "";
      state.error = ""; state.notice = "";
      render();
      const input = document.getElementById("rename-input");
      if (input) { input.focus(); input.select(); }
      return;
    }
    if (action === "delete-ask") {
      state.deleteConfirm = id;
      state.renameHash = "";
      state.error = ""; state.notice = "";
      render();
      return;
    }
    if (action === "delete-cancel") {
      state.deleteConfirm = "";
      render();
      return;
    }
    if (action === "publish-ask") {
      state.publishConfirm = id;
      state.error = ""; state.notice = "";
      render();
      return;
    }
    if (action === "publish-cancel") {
      state.publishConfirm = "";
      render();
      return;
    }
    state.busy = id; state.error = ""; state.notice = "";
    render();
    try {
      if (action === "delete-book") {
        const book = (state.allBooks || []).find((b) => b.hash === id);
        if (!book) throw new Error("book_not_found");
        await deleteBookEverywhere(book);
        state.deleteConfirm = "";
        state.accessHash = "";
        state.allBooks = (state.allBooks || [])
          .filter((b) => b.hash !== id);
        state.requests = (state.requests || [])
          .filter((r) => r.hash !== id);
        state.notice = `🗑️ “${book.title || "বই"}” server থেকে ` +
          "মুছে ফেলা হয়েছে — কারো shelf-এ আর নেই।";
      } else if (action === "publish-book") {
        // Direct publish by admin — no uploader request needed.
        // Rules: sharedBooks public flip is isFreshAdmin only.
        await setSharedBookPublic(id, true);
        const req = (state.requests || [])
          .find((r) => r.hash === id && r.status === "pending");
        if (req) await updatePublicRequest(id, { status: "approved",
          reviewedAt: Date.now(), reviewedBy: state.user.uid });
        state.publishConfirm = "";
        state.allBooks = null;
        state.notice = "🌍 বইটা সবার জন্য প্রকাশিত হয়েছে — " +
          "“সবার জন্য বই” shelf-এ সবাই দেখতে পাবে।";
      } else if (action === "approve") {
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
      state.error = action === "delete-book"
        ? "বইটা মুছা গেল না। Gmail verification fresh আছে কিনা " +
          "আর rules publish করা আছে কিনা check করো।"
        : "কাজটা করা গেল না। Rules publish করা আছে কিনা check করো।";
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
      state.notice = "📣 Announcement publish হয়েছে — Home page-এর উপরে Deutsch Tia-র announcement হিসেবে দেখাবে।";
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
      state.identityChecked = true;
      if (!user) { render(); return; }
      if (state.justVerifiedUid &&
          state.justVerifiedUid === user.uid &&
          isAdminIdentity(user)) {
        setUnlock(user.uid);
        state.justVerifiedUid = "";
        state.verifySent = false;
        loadAll();
      } else if (unlocked() &&
          isAdminIdentity(user) &&
          state.requests === null) {
        loadAll();
      }
      render();
    }, () => {});
    render();
  })();
}
