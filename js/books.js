// Books section (Library -> বই): two shelves.
//
// 1. সবার জন্য বই — free/open books only, from the PUBLIC_BOOKS config
//    list below (title/author/url/cover). Loaded with PDF.js from the
//    URL (through /api/book-proxy for allowlisted hosts without CORS).
//    NEVER put a paid book (e.g. Netzwerk neu) here.
// 2. আমার বই — the signed-in user's OWN uploaded PDFs, private per
//    account. Three homes, one shelf: (a) the user's own Google Drive
//    (optional connect, drive.file scope only, token in memory only,
//    read in our flip reader — never Drive's reader), (b) chunked
//    base64 in Firestore users/{uid}/books/{bookId} + chunks
//    subcollection, owner-only rules, as the always-available
//    fallback, (c) Shared (js/shared-books.js): one stored copy per
//    book, keyed by its hash, so re-uploading a known book uploads
//    nothing; friends (added by friend code, never email) can share
//    Shared books with each other. Drive/Firebase books stay visible
//    to the owner only; a Shared book is readable only from the
//    shelf of someone who uploaded it or accepted a share.
//    Assembled PDFs are cached in memory only.
//
// Reader: PDF.js canvas pages, two-page spread on desktop (cover
// single, then pairs), one page on mobile, premium 3D page-flip
// (rotateY leaf with front/back faces, spine shadow + moving shade),
// buttons / tap zones / keyboard / swipe, jump-to-page, fullscreen,
// last page remembered per book in progress.bookPages.

import {
  FIREBASE_MODE, listBooks, uploadBook, downloadBookChunks,
  updateBookMeta, deleteBook, connectGoogleDrive,
  getFirebaseIdToken, getSharedBookMeta, putSharedBookMeta,
  listShelfBooks, putShelfBook, updateShelfBook, deleteShelfBook,
  publishFriendCode, lookupFriendCode, listFriends, putFriend,
  deleteFriend, createFriendRequest, listIncomingFriendRequests,
  updateFriendRequest, createBookShare, listIncomingBookShares,
  updateBookShare,
} from "./auth.js";
import { createDriveClient } from "./drive.js";
import {
  createSharedBooksClient, generateFriendCode, normalizeFriendCode,
} from "./shared-books.js";

// ---------- Public shelf config (free/open books only) ----------
// Goethe-Institut Wortlisten: free official exam word lists published
// by Goethe-Institut for everyone. Add future free/own books here.
export const PUBLIC_BOOKS = [
  {
    id: "goethe-a1-wortliste",
    title: "Goethe-Zertifikat A1 — Wortliste",
    author: "Goethe-Institut",
    cover: "🌱",
    url: "https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf",
  },
  {
    id: "goethe-a2-wortliste",
    title: "Goethe-Zertifikat A2 — Wortliste",
    author: "Goethe-Institut",
    cover: "🌿",
    url: "https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_A2_Wortliste.pdf",
  },
  {
    id: "goethe-b1-wortliste",
    title: "Goethe-Zertifikat B1 — Wortliste",
    author: "Goethe-Institut",
    cover: "🌳",
    url: "https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf",
  },
];

export const MAX_BOOK_BYTES = 500 * 1024 * 1024; // 500MB
// 660000 raw bytes -> exactly 880000 base64 chars per chunk document,
// still safely under Firestore's 1MiB document limit. A full 500MB
// book is ceil(524288000 / 660000) = 795 chunks (rules cap: 800).
export const CHUNK_BYTES = 660000;
export const MAX_BOOK_CHUNKS = 800;

// ---------- Pure helpers (unit-tested) ----------
export function bytesToBase64(bytes) {
  let bin = "";
  const STEP = 0x8000;
  for (let i = 0; i < bytes.length; i += STEP)
    bin += String.fromCharCode(...bytes.subarray(i, i + STEP));
  return btoa(bin);
}
export function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}
export function chunkBytes(bytes, chunkSize = CHUNK_BYTES) {
  const chunks = [];
  for (let i = 0; i < bytes.length; i += chunkSize)
    chunks.push(bytesToBase64(bytes.subarray(i, i + chunkSize)));
  return chunks.length ? chunks : [""];
}
// Async variant for very large books: yields to the browser between
// batches so the waiting text / cancel button stay responsive.
export async function chunkBytesAsync(bytes, chunkSize = CHUNK_BYTES, shouldCancel) {
  const chunks = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    if (shouldCancel && shouldCancel()) throw new Error("upload_cancelled");
    chunks.push(bytesToBase64(bytes.subarray(i, i + chunkSize)));
    if (chunks.length % 20 === 0)
      await new Promise((r) => setTimeout(r, 0));
  }
  return chunks.length ? chunks : [""];
}
export function assembleChunks(chunks) {
  const parts = chunks.map(base64ToBytes);
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

// Spread math: cover (page 1) sits alone, then pairs (2,3), (4,5)…
export function spreadStart(page, total, spread) {
  const p = Math.max(1, Math.min(total || 1, Math.floor(page) || 1));
  if (!spread || p === 1) return p;
  return p % 2 === 0 ? p : p - 1;
}
export function spreadPages(page, total, spread) {
  const start = spreadStart(page, total, spread);
  if (!spread || start === 1 || start >= total) return [start];
  return [start, start + 1];
}
export function nextSpreadPage(page, total, spread) {
  const start = spreadStart(page, total, spread);
  if (!spread) return Math.min(total, start + 1);
  if (start === 1) return Math.min(total, 2);
  return Math.min(spreadStart(total, total, true), start + 2);
}
export function prevSpreadPage(page, total, spread) {
  const start = spreadStart(page, total, spread);
  if (!spread) return Math.max(1, start - 1);
  if (start <= 2) return 1;
  return start - 2;
}
export function bookTitleFromFileName(name) {
  return String(name || "বই").replace(/\.pdf$/i, "")
    .replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "বই";
}
export function formatBookSize(bytes, bn) {
  const mb = bytes / (1024 * 1024);
  const text = mb >= 1 ? `${mb.toFixed(mb >= 10 ? 0 : 1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return bn ? bn(text) : text;
}

// ---------- Module state ----------
let deps = null; // { getUser, getProgress, persist, esc, bn, showToast }
let shelfTab = "mine"; // "public" | "mine"
let myBooks = null; // null = not loaded yet for current account
let myBooksOwner = "";
let shelfError = "";
let uploading = null; // { title, done, total }
let confirmDeleteId = "";
let renameId = "";
let pendingDelete = null; // { uid, book, timer }
const pdfCache = new Map(); // cacheKey -> { bytes, doc } memory only
// Google Drive (optional): token + client live in memory ONLY, never
// persisted. progress.driveConnected/drivePromptDismissed remember
// the user's choice across visits; the token itself does not.
let driveToken = "";
let driveClient = null;
let driveOwner = "";
let driveExpired = false; // token died mid-session: offer reconnect
let driveConnecting = false;
let uploadDest = ""; // "drive" | "firebase" | "shared" ("" = default)
// Shared books + friends: status is fetched once per account and
// cached; resetBooks() clears everything below on account switch.
let sharedClient = null;
let sharedStatus = null; // null = not checked yet | true | false
let sharedStatusOwner = "";
let sharedStatusPromise = null;
let friendsState = null; // { owner, friends, requests, shares }
let friendsLoading = false;
let friendError = "";
let friendBusy = false;
let friendCodeDraft = "";
let friendCodeOwner = ""; // code ensured + published for this account
let sharePickerBookId = "";
let myBooksLoadSeq = 0; // stale shelf loads never overwrite newer ones

const $ = (id) => document.getElementById(id);
const esc = (s) => deps.esc(s);
const bn = (n) => deps.bn(n);
const reducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function lastPageOf(key) {
  const p = deps.getProgress();
  const n = p && p.bookPages ? Number(p.bookPages[key]) : 0;
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
}
let savePageTimer = null;
function rememberPage(key, page) {
  const p = deps.getProgress();
  if (!p) return;
  if (!p.bookPages || typeof p.bookPages !== "object") p.bookPages = {};
  if (p.bookPages[key] === page) return;
  p.bookPages[key] = page;
  clearTimeout(savePageTimer);
  savePageTimer = setTimeout(() => { deps.persist(); }, 600);
}

// ---------- PDF.js (lazy CDN load) ----------
const PDFJS_VERSION = "3.11.174";
let pdfjsPromise = null;
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (!pdfjsPromise) {
    pdfjsPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/pdf.min.js`;
      s.onload = () => {
        if (!window.pdfjsLib) { reject(new Error("pdfjs_missing")); return; }
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/pdf.worker.min.js`;
        resolve(window.pdfjsLib);
      };
      s.onerror = () => { pdfjsPromise = null; reject(new Error("pdfjs_load_failed")); };
      document.head.appendChild(s);
    });
  }
  return pdfjsPromise;
}
async function openPdfDocument(bytes) {
  const pdfjs = await loadPdfJs();
  // Copy: PDF.js may detach the buffer it is given; the cached bytes
  // must stay usable for a reopen.
  return pdfjs.getDocument({ data: bytes.slice() }).promise;
}

// ---------- Shelf UI ----------
export function initBooks(d) {
  deps = d;
  wireReader();
}

export function resetBooks() {
  // Account changed / signed out: nothing of the previous user's
  // books (shelf, cached PDFs, open reader) may stay on screen.
  if (pendingDelete) {
    clearTimeout(pendingDelete.timer);
    const { uid, book } = pendingDelete;
    const client = driveClient;
    pendingDelete = null;
    if (book.source === "drive" && client)
      client.deleteBook(book.driveId).catch(() => {});
    else if (book.source === "shared")
      deleteShelfBook(uid, book.hash).catch(() => {});
    else
      deleteBook(uid, book.id, book.chunkCount).catch(() => {});
  }
  driveToken = "";
  driveClient = null;
  driveOwner = "";
  driveExpired = false;
  driveConnecting = false;
  uploadDest = "";
  closeReader({ instant: true });
  for (const entry of pdfCache.values()) {
    if (entry.doc && entry.doc.destroy) entry.doc.destroy().catch(() => {});
  }
  pdfCache.clear();
  myBooks = null;
  myBooksOwner = "";
  myBooksLoadSeq += 1;
  shelfError = "";
  uploading = null;
  confirmDeleteId = "";
  renameId = "";
  sharedStatus = null;
  sharedStatusOwner = "";
  sharedStatusPromise = null;
  friendsState = null;
  friendsLoading = false;
  friendError = "";
  friendBusy = false;
  friendCodeDraft = "";
  friendCodeOwner = "";
  sharePickerBookId = "";
}

// ---------- Google Drive connect (optional, per account) ----------
export function driveIsConnected(user) {
  return Boolean(driveToken && driveClient && user &&
    driveOwner === user.uid);
}

function driveProgressFlag(key) {
  const p = deps && deps.getProgress();
  return Boolean(p && p[key]);
}
function setDriveProgressFlag(key, value) {
  const p = deps && deps.getProgress();
  if (!p) return;
  p[key] = value;
  deps.persist();
}

// Connect (or reconnect after expiry). Returns true on success.
// The token stays in memory only; progress remembers just that the
// user connected once, so later visits can offer a one-tap reconnect.
export async function connectDrive(user) {
  if (!user || driveConnecting) return false;
  driveConnecting = true;
  shelfError = "";
  if (shelfTab === "mine") renderBooks();
  try {
    const token = await connectGoogleDrive();
    if (!deps.getUser() || deps.getUser().uid !== user.uid) return false;
    driveToken = token;
    driveClient = createDriveClient({ token });
    driveOwner = user.uid;
    driveExpired = false;
    uploadDest = "drive";
    setDriveProgressFlag("driveConnected", true);
    setDriveProgressFlag("drivePromptDismissed", false);
    invalidateMyBooks(); // reload shelf merged with Drive books
    deps.showToast("Google Drive connect হয়েছে ☁️ এখন বই তোমার Drive-এই থাকবে।");
    renderBooks();
    return true;
  } catch (e) {
    if (!deps.getUser() || deps.getUser().uid !== user.uid) return false;
    shelfError = e && e.code === "drive_denied"
      ? "Google Drive connect হয়নি। অনুমতি দিলে তোমার বই তোমার নিজের Drive-এ থাকবে — পরে আবার চেষ্টা করতে পারো।"
      : "Google Drive connect করা গেল না। একটু পরে আবার চেষ্টা করো।";
    renderBooks();
    return false;
  } finally {
    driveConnecting = false;
    if (shelfTab === "mine") renderBooks();
  }
}

// A Drive call failed: expiry/denial clears the in-memory token and
// turns the shelf card into a friendly reconnect offer.
function noteDriveFailure(e) {
  if (e && (e.code === "drive_expired" || e.code === "drive_denied")) {
    driveToken = "";
    driveClient = null;
    driveExpired = true;
    if (uploadDest === "drive") uploadDest = "";
  }
}

function driveBookShape(f) {
  return {
    id: `drive:${f.driveId}`,
    driveId: f.driveId,
    source: "drive",
    title: f.title || bookTitleFromFileName(f.name),
    fileName: f.name,
    size: f.size,
    pages: f.pages || 0,
    addedAt: f.addedAt || 0,
  };
}

export function renderBooks() {
  const box = $("books-content");
  if (!box || !deps) return;
  const user = deps.getUser();
  box.innerHTML = `
    <div class="books-tabs" role="tablist" aria-label="বইয়ের shelf">
      <button class="books-tab${shelfTab === "public" ? " active" : ""}" data-books-tab="public"
        type="button" role="tab" aria-selected="${shelfTab === "public"}">🌍 সবার জন্য বই</button>
      <button class="books-tab${shelfTab === "mine" ? " active" : ""}" data-books-tab="mine"
        type="button" role="tab" aria-selected="${shelfTab === "mine"}">📖 আমার বই</button>
    </div>
    <div id="books-shelf"></div>`;
  box.querySelectorAll("[data-books-tab]").forEach((b) =>
    b.addEventListener("click", () => {
      shelfTab = b.dataset.booksTab;
      confirmDeleteId = ""; renameId = "";
      renderBooks();
    }));
  if (shelfTab === "public") renderPublicShelf();
  else renderMyShelf(user);
}

function bookCardHtml({ cover, title, meta, lastPage, actions }) {
  return `<article class="book-card">
    <div class="book-cover" aria-hidden="true"><span>${esc(cover)}</span></div>
    <div class="book-card-body">
      <h3 class="book-title">${esc(title)}</h3>
      <p class="book-meta muted">${meta}</p>
      ${lastPage > 1 ? `<p class="book-last">শেষ পড়েছো: পৃষ্ঠা ${bn(lastPage)}</p>` : ""}
      <div class="book-actions">${actions}</div>
    </div>
  </article>`;
}

function renderPublicShelf() {
  const shelf = $("books-shelf");
  if (!shelf) return;
  if (!PUBLIC_BOOKS.length) {
    shelf.innerHTML = `<div class="books-empty"><div class="books-empty-icon">📚</div>
      <h3>শীঘ্রই আসছে</h3><p class="muted">সবার জন্য ফ্রি বই এখানে আসবে।</p></div>`;
    return;
  }
  shelf.innerHTML = `<div class="books-grid">${PUBLIC_BOOKS.map((b) =>
    bookCardHtml({
      cover: b.cover || "📕", title: b.title,
      meta: esc(b.author || ""),
      lastPage: lastPageOf(`public:${b.id}`),
      actions: `<button class="btn btn-primary btn-small" type="button"
        data-read-public="${esc(b.id)}">📖 পড়ো</button>`,
    })).join("")}</div>`;
  shelf.querySelectorAll("[data-read-public]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const book = PUBLIC_BOOKS.find((b) => b.id === btn.dataset.readPublic);
      if (book) openPublicBook(book);
    }));
}

function renderMyShelf(user) {
  const shelf = $("books-shelf");
  if (!shelf) return;
  if (!user) {
    shelf.innerHTML = `<div class="books-empty"><div class="books-empty-icon">📖</div>
      <h3>আগে login করো</h3>
      <p class="muted">তোমার নিজের বই শুধু তোমার account-এই থাকবে। Login করে এখানে PDF যোগ করলেই বাইরে গিয়েও পড়তে পারবে।</p></div>`;
    return;
  }
  ensureSharedStatus(user);
  const connected = driveIsConnected(user);
  const shared = sharedReady(user);
  if (shared) { ensureFriendCode(user); loadFriends(user); }
  const dest = uploadDest === "shared" && shared ? "shared"
    : connected && uploadDest !== "firebase" ? "drive" : "firebase";
  const showDriveCard = !connected &&
    (driveExpired || !driveProgressFlag("drivePromptDismissed"));
  const driveCardHtml = showDriveCard ? `
    <div class="books-drive-card">
      <div class="books-drive-icon" aria-hidden="true">☁️</div>
      <div class="books-drive-body">
        <h3>${driveExpired
          ? "Google Drive আবার connect করো"
          : driveProgressFlag("driveConnected")
            ? "তোমার Drive-এর বই দেখতে আবার connect করো"
            : "Google Drive connect করো"}</h3>
        <p class="muted">${driveExpired
          ? "Drive-এর অনুমতির সময় শেষ হয়ে গেছে। আবার connect করলেই তোমার Drive-এর বইগুলো ফিরে আসবে।"
          : "বই তোমার নিজের Google Drive-এ থাকবে, জায়গা নিয়ে চিন্তা নেই। পড়া হবে এখানেই, আগের মতোই। শুধু এই app-এর যোগ করা বইগুলোই app দেখতে পাবে।"}</p>
        <div class="book-actions">
          <button class="btn btn-primary btn-small" id="book-drive-connect" type="button"
            ${driveConnecting ? "disabled" : ""}>${driveConnecting
              ? "Connect হচ্ছে…" : "☁️ Google Drive connect করো"}</button>
          ${driveExpired ? "" : `<button class="btn btn-ghost btn-small"
            id="book-drive-dismiss" type="button">আপাতত থাক, পরে connect করবো</button>`}
        </div>
      </div>
    </div>` : "";
  const destHtml = (connected || shared) ? `
      <div class="books-dest" role="group" aria-label="বই কোথায় থাকবে">
        <span class="books-dest-label">বই থাকবে:</span>
        ${connected ? `<button class="books-dest-btn${dest === "drive" ? " active" : ""}" type="button"
          data-upload-dest="drive" aria-pressed="${dest === "drive"}">☁️ আমার Google Drive</button>` : ""}
        <button class="books-dest-btn${dest === "firebase" ? " active" : ""}" type="button"
          data-upload-dest="firebase" aria-pressed="${dest === "firebase"}">এখানে (account-এ)</button>
        ${shared ? `<button class="books-dest-btn${dest === "shared" ? " active" : ""}" type="button"
          data-upload-dest="shared" aria-pressed="${dest === "shared"}">☁️ Shared</button>` : ""}
      </div>` : (!showDriveCard ? `
      <button class="btn btn-ghost btn-small" id="book-drive-connect" type="button"
        ${driveConnecting ? "disabled" : ""}>${driveConnecting
          ? "Connect হচ্ছে…" : "☁️ Google Drive connect করো"}</button>` : "");
  const uploadHtml = driveCardHtml + `
    <div class="books-upload">
      <input id="book-file-input" type="file" accept="application/pdf,.pdf" class="hidden"
        aria-label="PDF বই বেছে নাও">
      <button class="btn btn-primary" id="book-upload-btn" type="button"
        ${uploading ? "disabled" : ""}>➕ PDF বই যোগ করো</button>
      ${destHtml}
      <p class="muted books-upload-note">${dest === "shared"
        ? "Shared-এ রাখলে বন্ধুদের share করতে পারবে। একই বই আগেই থাকলে আবার উঠবে না, সরাসরি তোমার shelf-এ যোগ হবে।"
        : "তোমার বই শুধু তুমিই দেখতে পাবে।"} ${bn(500)}MB পর্যন্ত PDF যোগ করতে পারবে।</p>
      ${uploading ? `<div class="books-progress" role="status">
          <div class="books-progress-bar"><span style="width:${uploading.total
            ? Math.round((uploading.done / uploading.total) * 100) : 0}%"></span></div>
          <p class="muted">${uploading.total
            ? `“${esc(uploading.title)}” যোগ হচ্ছে… ${bn(Math.round((uploading.done / uploading.total) * 100))}%`
            : `“${esc(uploading.title)}” তৈরি হচ্ছে… বড় বই হলে একটু সময় লাগতে পারে, অপেক্ষা করো।`}</p>
          <button class="btn btn-ghost btn-small" id="book-upload-cancel" type="button"
            ${uploading.cancelled ? "disabled" : ""}>${uploading.cancelled ? "বাতিল হচ্ছে…" : "বাতিল করো"}</button>
        </div>` : ""}
      ${shelfError ? `<p class="msg error books-error">${esc(shelfError)}</p>` : ""}
    </div>`;
  let listHtml = "";
  if (myBooks === null || myBooksOwner !== user.uid) {
    listHtml = `<p class="muted books-loading">তোমার বইগুলো আনা হচ্ছে…</p>`;
    loadMyBooks(user.uid);
  } else if (!myBooks.length) {
    listHtml = `<div class="books-empty"><div class="books-empty-icon">📚</div>
      <h3>এখনো কোনো বই নেই</h3>
      <p class="muted">উপরে “PDF বই যোগ করো” চেপে তোমার বইটা যোগ করো — তারপর যেকোনো জায়গা থেকে পড়তে পারবে।</p></div>`;
  } else {
    listHtml = `<div class="books-grid">${myBooks.map((b) => myBookCard(b)).join("")}</div>`;
  }
  const undoHtml = pendingDelete ? `<div class="books-undo" role="status">
      <span>“${esc(pendingDelete.book.title)}” মুছে ফেলা হচ্ছে…</span>
      <button class="btn btn-ghost btn-small" id="book-delete-undo" type="button">↩ ফিরিয়ে আনো</button>
    </div>` : "";
  const sharedCardHtml = !shared && sharedStatus === false &&
      sharedStatusOwner === user.uid ? `
    <div class="books-shared-card">
      <div class="books-drive-icon" aria-hidden="true">☁️</div>
      <div class="books-drive-body">
        <h3>☁️ Shared বই শীঘ্রই আসছে</h3>
        <p class="muted">বন্ধুদের সঙ্গে বই share করা, আর একই বই দুইবার না উঠিয়ে সরাসরি তোমার shelf-এ যোগ করা — এই সুবিধাটা শীঘ্রই আসছে।</p>
      </div>
    </div>` : "";
  const friendsHtml = shared ? friendsCardHtml(user) : "";
  shelf.innerHTML =
    uploadHtml + sharedCardHtml + undoHtml + listHtml + friendsHtml;
  wireMyShelf(user);
}

function myBookCard(b) {
  const date = b.addedAt ? new Date(b.addedAt).toLocaleDateString("bn-BD",
    { day: "numeric", month: "long", year: "numeric" }) : "";
  const meta = [
    b.source === "drive"
      ? `<span class="book-drive-badge">☁️ Drive</span>`
      : b.source === "shared"
        ? `<span class="book-shared-badge">☁️ Shared</span>` : "",
    b.source === "shared" && b.via === "share" && b.fromName
      ? `🤝 ${esc(b.fromName)} share করেছে` : "",
    b.pages ? `${bn(b.pages)} পৃষ্ঠা` : "",
    b.size ? formatBookSize(b.size, bn) : "",
    date ? `যোগ করেছো ${esc(date)}` : "",
  ].filter(Boolean).join(" · ");
  let actions;
  if (renameId === b.id) {
    actions = `<span class="book-rename">
      <input class="book-rename-input" data-rename-input="${esc(b.id)}" type="text"
        maxlength="120" value="${esc(b.title)}" aria-label="বইয়ের নতুন নাম">
      <button class="btn btn-primary btn-small" type="button" data-rename-save="${esc(b.id)}">রাখো ✓</button>
      <button class="btn btn-ghost btn-small" type="button" data-rename-cancel>বাতিল</button>
    </span>`;
  } else if (confirmDeleteId === b.id) {
    actions = `<span class="book-confirm">
      <span>সত্যিই মুছে ফেলবে?</span>
      <button class="btn btn-small book-delete-yes" type="button" data-delete-yes="${esc(b.id)}">হ্যাঁ, মুছো</button>
      <button class="btn btn-ghost btn-small" type="button" data-delete-no>না</button>
    </span>`;
  } else {
    actions = `
      <button class="btn btn-primary btn-small" type="button" data-read-mine="${esc(b.id)}">📖 পড়ো</button>
      ${b.source === "shared" ? `<button class="btn btn-ghost btn-small" type="button"
        data-share="${esc(b.id)}" aria-label="বন্ধুকে share করো"
        title="বন্ধুকে share করো">🤝</button>` : ""}
      <button class="btn btn-ghost btn-small" type="button" data-rename="${esc(b.id)}"
        aria-label="নাম বদলাও" title="নাম বদলাও">✏️</button>
      <button class="btn btn-ghost btn-small" type="button" data-delete="${esc(b.id)}"
        aria-label="বই মুছে ফেলো" title="বই মুছে ফেলো">🗑️</button>
      ${b.source === "shared" && sharePickerBookId === b.id
        ? sharePickerHtml(b) : ""}`;
  }
  return bookCardHtml({
    cover: "📕", title: b.title, meta,
    lastPage: lastPageOf(b.id), actions,
  });
}

async function loadMyBooks(uid) {
  const seq = ++myBooksLoadSeq;
  const user = deps.getUser();
  const client = driveIsConnected(user) ? driveClient : null;
  const shared = sharedReady(user);
  const [fbResult, driveResult, shelfResult] = await Promise.allSettled([
    listBooks(uid),
    client ? client.listBooks() : Promise.resolve([]),
    shared ? listShelfBooks(uid) : Promise.resolve([]),
  ]);
  if (seq !== myBooksLoadSeq) return; // a newer load superseded this one
  if (!deps.getUser() || deps.getUser().uid !== uid) return;
  const fbBooks = fbResult.status === "fulfilled" ? fbResult.value : [];
  let driveBooks = [];
  if (driveResult.status === "fulfilled") {
    driveBooks = driveResult.value.map(driveBookShape);
  } else {
    noteDriveFailure(driveResult.reason);
  }
  const sharedBooks = shelfResult.status === "fulfilled"
    ? shelfResult.value.map(sharedBookShape) : [];
  myBooks = [...driveBooks, ...sharedBooks, ...fbBooks]
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
  myBooksOwner = uid;
  if (fbResult.status === "rejected" && !driveBooks.length &&
      !sharedBooks.length)
    shelfError = "বইগুলো আনা গেল না। একটু পরে আবার চেষ্টা করো।";
  else if (driveResult.status === "rejected" &&
      driveResult.reason &&
      (driveResult.reason.code === "drive_expired" ||
       driveResult.reason.code === "drive_denied"))
    shelfError = "Drive-এর অনুমতির সময় শেষ। আবার connect করলেই Drive-এর বইগুলো আসবে।";
  else shelfError = "";
  if (shelfTab === "mine") renderBooks();
}

function wireMyShelf(user) {
  const shelf = $("books-shelf");
  const connectBtn = $("book-drive-connect");
  if (connectBtn) connectBtn.addEventListener("click",
    () => connectDrive(user));
  const dismissBtn = $("book-drive-dismiss");
  if (dismissBtn) dismissBtn.addEventListener("click", () => {
    setDriveProgressFlag("drivePromptDismissed", true);
    renderBooks();
  });
  shelf.querySelectorAll("[data-upload-dest]").forEach((btn) =>
    btn.addEventListener("click", () => {
      uploadDest = btn.dataset.uploadDest;
      renderBooks();
    }));
  const input = $("book-file-input");
  const uploadBtn = $("book-upload-btn");
  if (uploadBtn && input) {
    uploadBtn.addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      input.value = "";
      if (file) addMyBook(user, file);
    });
  }
  const cancelBtn = $("book-upload-cancel");
  if (cancelBtn) cancelBtn.addEventListener("click", () => {
    if (!uploading) return;
    uploading.cancelled = true;
    cancelBtn.disabled = true;
    cancelBtn.textContent = "বাতিল হচ্ছে…";
  });
  const undo = $("book-delete-undo");
  if (undo) undo.addEventListener("click", () => {
    if (!pendingDelete) return;
    clearTimeout(pendingDelete.timer);
    if (myBooks && myBooksOwner === pendingDelete.uid)
      myBooks = [pendingDelete.book,
        ...myBooks.filter((b) => b.id !== pendingDelete.book.id)]
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    pendingDelete = null;
    renderBooks();
  });
  shelf.querySelectorAll("[data-read-mine]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const book = (myBooks || []).find((b) => b.id === btn.dataset.readMine);
      if (book) openMyBook(user, book);
    }));
  shelf.querySelectorAll("[data-rename]").forEach((btn) =>
    btn.addEventListener("click", () => {
      renameId = btn.dataset.rename; confirmDeleteId = ""; renderBooks();
      const el = shelf.querySelector("[data-rename-input]");
      if (el) { el.focus(); el.select(); }
    }));
  shelf.querySelectorAll("[data-rename-cancel]").forEach((btn) =>
    btn.addEventListener("click", () => { renameId = ""; renderBooks(); }));
  shelf.querySelectorAll("[data-rename-save]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const el = shelf.querySelector("[data-rename-input]");
      const title = (el && el.value || "").trim().slice(0, 120);
      if (!title) { if (el) el.focus(); return; }
      const book = (myBooks || []).find((b) => b.id === btn.dataset.renameSave);
      renameId = "";
      if (!book) { renderBooks(); return; }
      const old = book.title;
      book.title = title;
      renderBooks();
      try {
        if (book.source === "drive") {
          if (!driveIsConnected(user)) throw new Error("drive_expired");
          await driveClient.renameBook(book.driveId, title, book.pages);
        } else if (book.source === "shared") {
          await updateShelfBook(user.uid, book.hash, { title });
        } else {
          await updateBookMeta(user.uid, book.id, { title });
        }
      } catch (e) {
        noteDriveFailure(e);
        book.title = old;
        shelfError = e && (e.code === "drive_expired" ||
            e.message === "drive_expired")
          ? "Drive-এর অনুমতির সময় শেষ। আবার connect করে নাম বদলাও।"
          : "নামটা বদলানো গেল না। আবার চেষ্টা করো।";
        renderBooks();
      }
    }));
  shelf.querySelectorAll("[data-delete]").forEach((btn) =>
    btn.addEventListener("click", () => {
      confirmDeleteId = btn.dataset.delete; renameId = ""; renderBooks();
    }));
  shelf.querySelectorAll("[data-delete-no]").forEach((btn) =>
    btn.addEventListener("click", () => { confirmDeleteId = ""; renderBooks(); }));
  shelf.querySelectorAll("[data-delete-yes]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const book = (myBooks || []).find((b) => b.id === btn.dataset.deleteYes);
      confirmDeleteId = "";
      if (!book) { renderBooks(); return; }
      myBooks = myBooks.filter((b) => b.id !== book.id);
      pdfCache.delete(`mine:${user.uid}:${book.id}`);
      const client = driveClient;
      const timer = setTimeout(async () => {
        if (pendingDelete && pendingDelete.book.id === book.id)
          pendingDelete = null;
        try {
          if (book.source === "drive") {
            if (client) await client.deleteBook(book.driveId);
          } else if (book.source === "shared") {
            // Only my shelf entry goes; the shared copy stays for
            // everyone else who has the book.
            await deleteShelfBook(user.uid, book.hash);
          } else {
            await deleteBook(user.uid, book.id, book.chunkCount);
          }
        } catch (e) {
          noteDriveFailure(e);
          if (book.source === "drive")
            shelfError = "Drive থেকে বইটা মোছা গেল না। আবার connect করে চেষ্টা করো।";
          else if (book.source === "shared")
            shelfError = "বইটা shelf থেকে সরানো গেল না। আবার চেষ্টা করো।";
        }
        if (shelfTab === "mine") renderBooks();
      }, 5000);
      pendingDelete = { uid: user.uid, book, timer };
      renderBooks();
    }));
  wireSharing(user, shelf);
}

async function addMyBook(user, file) {
  shelfError = "";
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  if (!isPdf) {
    shelfError = "এটা PDF ফাইল না। PDF বই বেছে নাও।";
    renderBooks(); return;
  }
  if (file.size > MAX_BOOK_BYTES) {
    shelfError = `বইটা অনেক বড় (${formatBookSize(file.size, bn)})। ` +
      `${bn(500)}MB পর্যন্ত PDF যোগ করো।`;
    renderBooks(); return;
  }
  if (!FIREBASE_MODE) {
    shelfError = "আগে login করো, তারপর বই যোগ করো।";
    renderBooks(); return;
  }
  const title = bookTitleFromFileName(file.name);
  const state = { title, done: 0, total: 0, cancelled: false };
  uploading = state;
  renderBooks();
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (state.cancelled) throw new Error("upload_cancelled");
    // Parse first: a corrupt/non-PDF file is refused before upload,
    // and we learn the page count for the shelf card.
    let pages = 0;
    try {
      const doc = await openPdfDocument(bytes);
      pages = doc.numPages;
      if (doc.destroy) await doc.destroy();
    } catch (e) {
      if (state.cancelled) throw new Error("upload_cancelled");
      shelfError = "এই PDF-টা পড়া গেল না। ফাইলটা ঠিক আছে কিনা দেখে আবার চেষ্টা করো।";
      uploading = null; renderBooks(); return;
    }
    if (state.cancelled) throw new Error("upload_cancelled");
    if (uploadDest === "shared") {
      if (!sharedReady(user)) {
        shelfError = "Shared বই এখনো চালু হয়নি। একটু পরে আবার চেষ্টা করো।";
        uploading = null; renderBooks(); return;
      }
      state.done = 0; state.total = file.size;
      renderBooks();
      const result = await sharedBooksClient().uploadSharedBook({
        file, bytes, title, pages,
        onProgress: (done, total) => {
          state.done = done; state.total = total;
          const bar = document.querySelector(".books-progress-bar span");
          const label = document.querySelector(".books-progress p");
          const pct = total ? Math.round((done / total) * 100) : 0;
          if (bar) bar.style.width = `${pct}%`;
          if (label)
            label.textContent = `“${title}” Shared-এ যোগ হচ্ছে… ${bn(pct)}%`;
        },
        shouldCancel: () => state.cancelled,
      });
      if (!deps.getUser() || deps.getUser().uid !== user.uid) return;
      const now = Date.now();
      const meta = result.meta || {};
      const shelfTitle = (result.deduped && meta.title) || title;
      const shelfSize = (result.deduped && meta.size) || file.size;
      const shelfPages = (result.deduped && meta.pages) || pages;
      // Record for the one shared copy: create it when the book is
      // new, count this shelf when it was already there. Best
      // effort — the shelf entry below is what makes it readable.
      try {
        if (result.deduped) {
          const existing = await getSharedBookMeta(result.hash);
          if (existing)
            await putSharedBookMeta(result.hash, {
              refCount: (existing.refCount || 1) + 1,
            });
        } else {
          await putSharedBookMeta(result.hash, {
            title, size: file.size, pages, refCount: 1,
            addedBy: user.uid, addedAt: now, public: false,
          });
        }
      } catch (e) { /* best effort */ }
      await putShelfBook(user.uid, result.hash, {
        title: shelfTitle, size: shelfSize, pages: shelfPages,
        via: "upload", addedAt: now,
      });
      if (!deps.getUser() || deps.getUser().uid !== user.uid) return;
      uploading = null;
      const saved = sharedBookShape({
        hash: result.hash, title: shelfTitle, size: shelfSize,
        pages: shelfPages, via: "upload", addedAt: now,
      });
      if (myBooks && myBooksOwner === user.uid)
        myBooks = [saved, ...myBooks.filter((b) => b.id !== saved.id)];
      deps.showToast(result.deduped
        ? "এই বইটা আগেই আছে, তোমার shelf-এ যোগ হলো ☁️"
        : `“${title}” Shared-এ যোগ হয়েছে ☁️ বন্ধুদের share করতে পারবে।`);
      renderBooks();
      return;
    }
    if (driveIsConnected(user) && uploadDest !== "firebase") {
      // Default home when Drive is connected: the user's own Drive.
      state.done = 0; state.total = file.size;
      renderBooks();
      const savedDrive = await driveClient.uploadBook(file, {
        name: String(file.name).slice(0, 160), title, pages,
      }, (done, total) => {
        state.done = done; state.total = total;
        const bar = document.querySelector(".books-progress-bar span");
        const label = document.querySelector(".books-progress p");
        const pct = total ? Math.round((done / total) * 100) : 0;
        if (bar) bar.style.width = `${pct}%`;
        if (label) label.textContent = `“${title}” Drive-এ যোগ হচ্ছে… ${bn(pct)}%`;
      }, () => state.cancelled);
      if (!deps.getUser() || deps.getUser().uid !== user.uid) return;
      uploading = null;
      const saved = driveBookShape(savedDrive);
      if (myBooks && myBooksOwner === user.uid) myBooks = [saved, ...myBooks];
      deps.showToast(`“${title}” তোমার Drive-এ যোগ হয়েছে ☁️`);
      renderBooks();
      return;
    }
    const chunks = await chunkBytesAsync(bytes, CHUNK_BYTES,
      () => state.cancelled);
    state.done = 0; state.total = chunks.length;
    renderBooks();
    const bookId = `book-${Date.now().toString(36)}-${
      Math.random().toString(36).slice(2, 10)}`;
    const meta = {
      title, fileName: String(file.name).slice(0, 160),
      size: file.size, pages, chunkCount: chunks.length,
      addedAt: Date.now(),
    };
    const saved = await uploadBook(user.uid, bookId, meta, chunks,
      (done, total) => {
        state.done = done; state.total = total;
        const bar = document.querySelector(".books-progress-bar span");
        const label = document.querySelector(".books-progress p");
        const pct = Math.round((done / total) * 100);
        if (bar) bar.style.width = `${pct}%`;
        if (label) label.textContent = `“${title}” যোগ হচ্ছে… ${bn(pct)}%`;
      }, undefined, () => state.cancelled);
    if (!deps.getUser() || deps.getUser().uid !== user.uid) return;
    uploading = null;
    if (myBooks && myBooksOwner === user.uid) myBooks = [saved, ...myBooks];
    deps.showToast(`“${title}” তোমার বইয়ে যোগ হয়েছে 📖`);
    renderBooks();
  } catch (e) {
    uploading = null;
    noteDriveFailure(e);
    if (!deps.getUser() || deps.getUser().uid !== user.uid) return;
    shelfError = (e && (e.message === "upload_cancelled" ||
        e.code === "upload_cancelled")) || state.cancelled
      ? "বই যোগ করা বাতিল হয়েছে।"
      : e && (e.code === "drive_expired" || e.code === "drive_denied")
        ? "Drive-এর অনুমতির সময় শেষ হয়ে গেছে। আবার connect করে বইটা যোগ করো, অথবা এখানে (account-এ) যোগ করো।"
        : e && e.code === "not_configured"
          ? "Shared বই এখনো চালু হয়নি। একটু পরে আবার চেষ্টা করো।"
          : e && e.code === "not_allowed"
            ? "এই বইটা যোগ করার অনুমতি পাওয়া গেল না। আবার login করে চেষ্টা করো।"
            : "বইটা যোগ করা গেল না। একটু পরে আবার চেষ্টা করো।";
    renderBooks();
  }
}

// ---------- Shared books + friends ----------
// deps.sharedBooksClient may be injected by tests; production builds
// one client whose token comes from the signed-in Firebase user.
function sharedBooksClient() {
  if (deps && deps.sharedBooksClient) return deps.sharedBooksClient;
  if (!sharedClient)
    sharedClient = createSharedBooksClient({
      getToken: () => getFirebaseIdToken(),
    });
  return sharedClient;
}

function sharedReady(user) {
  return Boolean(user && sharedStatus === true &&
    sharedStatusOwner === user.uid);
}

function displayName() {
  const p = deps && deps.getProgress();
  const name = p && typeof p.name === "string" ? p.name.trim() : "";
  return (name || "বন্ধু").slice(0, 60);
}

function invalidateMyBooks() {
  myBooks = null;
  myBooksOwner = "";
  myBooksLoadSeq += 1;
}

function sharedBookShape(entry) {
  return {
    id: `shared:${entry.hash}`,
    hash: entry.hash,
    source: "shared",
    title: entry.title || "বই",
    size: entry.size || 0,
    pages: entry.pages || 0,
    addedAt: entry.addedAt || 0,
    via: entry.via || "",
    fromName: entry.fromName || "",
  };
}

// Checked once per account, then cached. Any failure (not set up
// yet, no connection) simply means "not ready": the shelf shows the
// শীঘ্রই আসছে card and Drive/Firebase books work as before.
function ensureSharedStatus(user) {
  if (!user) return;
  if (sharedStatusOwner === user.uid &&
      (sharedStatus !== null || sharedStatusPromise)) return;
  sharedStatusOwner = user.uid;
  sharedStatus = null;
  const uid = user.uid;
  sharedStatusPromise = (async () => {
    let configured = false;
    try {
      configured =
        Boolean((await sharedBooksClient().status()).configured);
    } catch (e) {
      configured = false;
    }
    if (sharedStatusOwner !== uid) return;
    sharedStatus = configured;
    sharedStatusPromise = null;
    // Reload the shelf so Shared books merge in (or stay out).
    if (configured) invalidateMyBooks();
    if (shelfTab === "mine" && deps.getUser() &&
        deps.getUser().uid === uid) renderBooks();
  })();
}

function myFriendCode() {
  const p = deps && deps.getProgress();
  return normalizeFriendCode(p && p.friendCode);
}

// Make sure I have a friend code (progress.friendCode) and that it
// is published with my display name so friends can find me by it.
// Runs once per account; the code itself is generated synchronously
// so the card below can show it on first paint.
function ensureFriendCode(user) {
  if (!user || friendCodeOwner === user.uid) return;
  friendCodeOwner = user.uid;
  const uid = user.uid;
  (async () => {
    const p = deps.getProgress();
    if (!p) { friendCodeOwner = ""; return; }
    let code = normalizeFriendCode(p.friendCode);
    if (!code) {
      code = generateFriendCode();
      p.friendCode = code;
      deps.persist();
    } else if (p.friendCode !== code) {
      p.friendCode = code;
      deps.persist();
    }
    try {
      await publishFriendCode(code, uid, displayName());
    } catch (e) {
      // The code still shows; publishing is retried next visit.
    }
    if (shelfTab === "mine" && deps.getUser() &&
        deps.getUser().uid === uid) renderBooks();
  })();
}

function loadFriends(user) {
  if (!user || friendsLoading) return;
  if (friendsState && friendsState.owner === user.uid) return;
  friendsLoading = true;
  const uid = user.uid;
  (async () => {
    const [friendsR, requestsR, sharesR] = await Promise.allSettled([
      listFriends(uid),
      listIncomingFriendRequests(uid),
      listIncomingBookShares(uid),
    ]);
    friendsLoading = false;
    if (!deps.getUser() || deps.getUser().uid !== uid) return;
    friendsState = {
      owner: uid,
      friends: friendsR.status === "fulfilled" ? friendsR.value : [],
      requests: requestsR.status === "fulfilled"
        ? requestsR.value.filter((r) => r.status === "pending") : [],
      shares: sharesR.status === "fulfilled"
        ? sharesR.value.filter((s) => s.status === "pending") : [],
    };
    if ([friendsR, requestsR, sharesR]
        .some((r) => r.status === "rejected") && !friendError)
      friendError = "বন্ধুদের তালিকা আনা গেল না। একটু পরে আবার চেষ্টা করো।";
    if (shelfTab === "mine") renderBooks();
  })();
}

function sharePickerHtml(book) {
  const user = deps.getUser();
  const friends = friendsState && user &&
      friendsState.owner === user.uid ? friendsState.friends : null;
  if (!friends)
    return `<span class="book-share-picker">
      <span class="muted">বন্ধুদের তালিকা আনা হচ্ছে…</span></span>`;
  if (!friends.length)
    return `<span class="book-share-picker">
      <span>আগে নিচে 👥 বন্ধুরা থেকে code দিয়ে বন্ধু যোগ করো, তারপর এই বইটা share করতে পারবে।</span>
      <button class="btn btn-ghost btn-small" type="button"
        data-share-cancel>বন্ধ করো</button></span>`;
  return `<span class="book-share-picker">
    <span class="book-share-picker-label">কাকে share করবে?</span>
    ${friends.map((f) => `<button class="btn btn-ghost btn-small"
      type="button" data-share-to="${esc(f.uid)}"
      data-share-book="${esc(book.id)}" ${friendBusy ? "disabled" : ""}
      >🤝 ${esc(f.name || "বন্ধু")}</button>`).join("")}
    <button class="btn btn-ghost btn-small" type="button"
      data-share-cancel>বাতিল</button>
  </span>`;
}

function friendsCardHtml(user) {
  const code = myFriendCode();
  const state = friendsState && friendsState.owner === user.uid
    ? friendsState : null;
  const requestsHtml = state && state.requests.length ? `
    <div class="friend-list">
      ${state.requests.map((r) => `<div class="friend-row">
        <span>👋 <strong>${esc(r.fromName || "বন্ধু")}</strong> তোমার বন্ধু হতে চায়</span>
        <span class="friend-row-actions">
          <button class="btn btn-primary btn-small" type="button"
            data-request-accept="${esc(r.id)}"
            ${friendBusy ? "disabled" : ""}>Accept করো ✓</button>
          <button class="btn btn-ghost btn-small" type="button"
            data-request-decline="${esc(r.id)}"
            ${friendBusy ? "disabled" : ""}>না</button>
        </span></div>`).join("")}
    </div>` : "";
  const sharesHtml = state && state.shares.length ? `
    <div class="friend-list">
      ${state.shares.map((s) => `<div class="friend-row">
        <span>📖 <strong>${esc(s.fromName || "বন্ধু")}</strong> তোমাকে
          “${esc(s.title || "একটা বই")}” share করেছে</span>
        <span class="friend-row-actions">
          <button class="btn btn-primary btn-small" type="button"
            data-share-accept="${esc(s.id)}"
            ${friendBusy ? "disabled" : ""}>Shelf-এ যোগ করো ✓</button>
          <button class="btn btn-ghost btn-small" type="button"
            data-share-decline="${esc(s.id)}"
            ${friendBusy ? "disabled" : ""}>না</button>
        </span></div>`).join("")}
    </div>` : "";
  const friendsHtml = !state
    ? `<p class="muted books-loading">বন্ধুদের তালিকা আনা হচ্ছে…</p>`
    : state.friends.length ? `
    <div class="friend-list">
      ${state.friends.map((f) => `<div class="friend-row">
        <span>🧑 ${esc(f.name || "বন্ধু")}</span>
        <span class="friend-row-actions">
          <button class="btn btn-ghost btn-small" type="button"
            data-friend-remove="${esc(f.uid)}"
            ${friendBusy ? "disabled" : ""}>সরিয়ে দাও</button>
        </span></div>`).join("")}
    </div>`
    : `<p class="muted">এখনো কোনো বন্ধু নেই। তোমার code টা বন্ধুকে দাও, অথবা বন্ধুর code উপরে লিখে যোগ করো।</p>`;
  return `
  <section class="books-friends-card" aria-label="বন্ধুরা">
    <h3>👥 বন্ধুরা</h3>
    <p class="muted">Code দিয়ে বন্ধু যোগ করো, তারপর তোমার ☁️ Shared বই বন্ধুদের share করতে পারবে। বন্ধুরা শুধু তুমি যেই বই share করবে, সেটাই পাবে।</p>
    <div class="friend-my-code">
      <span class="friend-my-code-label">তোমার code:</span>
      <code class="friend-code-chip">${esc(code || "তৈরি হচ্ছে…")}</code>
      <button class="btn btn-ghost btn-small" type="button" data-friend-copy
        ${code ? "" : "disabled"}>📋 Copy করো</button>
    </div>
    <div class="friend-add">
      <input class="friend-code-input" id="friend-code-input" type="text"
        maxlength="12" autocomplete="off" autocapitalize="characters"
        placeholder="বন্ধুর code লেখো (যেমন ABCD-EFGH)"
        value="${esc(friendCodeDraft)}" aria-label="বন্ধুর code">
      <button class="btn btn-primary btn-small" type="button" data-friend-add
        ${friendBusy ? "disabled" : ""}>বন্ধু যোগ করো</button>
    </div>
    ${friendError ? `<p class="msg error books-error">${esc(friendError)}</p>` : ""}
    ${requestsHtml}
    ${sharesHtml}
    ${friendsHtml}
  </section>`;
}

// One friend-card action at a time; specific problems set friendError
// in Bengali, anything unexpected gets the friendly generic line.
async function friendAction(user, fn) {
  if (friendBusy) return;
  friendBusy = true;
  friendError = "";
  renderBooks();
  try {
    await fn();
  } catch (e) {
    friendError = "কাজটা করা গেল না। একটু পরে আবার চেষ্টা করো।";
  } finally {
    friendBusy = false;
    if (deps.getUser() && deps.getUser().uid === user.uid &&
        shelfTab === "mine") renderBooks();
  }
}

function stillMe(user) {
  return Boolean(deps.getUser() && deps.getUser().uid === user.uid &&
    friendsState && friendsState.owner === user.uid);
}

async function addFriendByCode(user) {
  const code = normalizeFriendCode(friendCodeDraft);
  if (!code) {
    friendError =
      "Code টা ঠিকমতো লেখো — ৮টা অক্ষর/সংখ্যা, যেমন ABCD-EFGH।";
    return;
  }
  if (code === myFriendCode()) {
    friendError = "এটা তো তোমার নিজের code! বন্ধুর code টা লেখো।";
    return;
  }
  const found = await lookupFriendCode(code);
  if (!stillMe(user)) return;
  if (!found) {
    friendError =
      "এই code-এ কাউকে পাওয়া গেল না। Code টা আবার দেখে লেখো।";
    return;
  }
  if (found.uid === user.uid) {
    friendError = "এটা তো তোমার নিজের code! বন্ধুর code টা লেখো।";
    return;
  }
  const name = found.name || "বন্ধু";
  if (friendsState.friends.some((f) => f.uid === found.uid)) {
    friendError = `${name} আগেই তোমার বন্ধু।`;
    return;
  }
  if (friendsState.requests.some((r) => r.fromUid === found.uid)) {
    friendError =
      `${name} আগেই তোমাকে বন্ধু হতে চেয়েছে — নিচে Accept করো।`;
    return;
  }
  await createFriendRequest(`${user.uid}_${found.uid}`, {
    fromUid: user.uid, toUid: found.uid,
    fromName: displayName().slice(0, 40), fromCode: myFriendCode(),
    status: "pending", createdAt: Date.now(),
  });
  friendCodeDraft = "";
  deps.showToast(
    `${name}-কে বন্ধু হওয়ার অনুরোধ পাঠানো হয়েছে 👥 সে accept করলেই তোমরা বন্ধু।`);
}

async function copyFriendCode() {
  const code = myFriendCode();
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = code;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (err) { /* shown anyway */ }
    ta.remove();
  }
  deps.showToast(
    "Code copy হয়েছে 📋 বন্ধুকে পাঠিয়ে দাও, সে এই code দিয়ে তোমাকে যোগ করতে পারবে।");
}

async function shareBookToFriend(user, bookId, friendUid) {
  const book = (myBooks || [])
    .find((b) => b.id === bookId && b.source === "shared");
  const friend = friendsState && friendsState.owner === user.uid
    ? friendsState.friends.find((f) => f.uid === friendUid) : null;
  if (!book || !friend || friendBusy) return;
  friendBusy = true;
  renderBooks();
  try {
    await createBookShare(`${user.uid}_${friendUid}_${book.hash}`, {
      fromUid: user.uid, toUid: friendUid,
      fromName: displayName().slice(0, 40),
      hash: book.hash, title: book.title,
      status: "pending", createdAt: Date.now(),
    });
    sharePickerBookId = "";
    deps.showToast(
      `“${book.title}” ${friend.name || "বন্ধু"}-কে share করা হয়েছে 🤝 সে accept করলেই তার shelf-এ যোগ হবে।`);
  } catch (e) {
    shelfError = "বইটা share করা গেল না। একটু পরে আবার চেষ্টা করো।";
  } finally {
    friendBusy = false;
    if (shelfTab === "mine") renderBooks();
  }
}

function wireSharing(user, shelf) {
  shelf.querySelectorAll("[data-share]").forEach((btn) =>
    btn.addEventListener("click", () => {
      sharePickerBookId =
        sharePickerBookId === btn.dataset.share ? "" : btn.dataset.share;
      confirmDeleteId = ""; renameId = "";
      loadFriends(user);
      renderBooks();
    }));
  shelf.querySelectorAll("[data-share-cancel]").forEach((btn) =>
    btn.addEventListener("click", () => {
      sharePickerBookId = "";
      renderBooks();
    }));
  shelf.querySelectorAll("[data-share-to]").forEach((btn) =>
    btn.addEventListener("click", () =>
      shareBookToFriend(user, btn.dataset.shareBook, btn.dataset.shareTo)));
  const copyBtn = shelf.querySelector("[data-friend-copy]");
  if (copyBtn) copyBtn.addEventListener("click", copyFriendCode);
  const codeInput = $("friend-code-input");
  if (codeInput) {
    codeInput.addEventListener("input", () => {
      friendCodeDraft = codeInput.value;
    });
    codeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        friendCodeDraft = codeInput.value;
        friendAction(user, () => addFriendByCode(user));
      }
    });
  }
  const addBtn = shelf.querySelector("[data-friend-add]");
  if (addBtn) addBtn.addEventListener("click", () => {
    if (codeInput) friendCodeDraft = codeInput.value;
    friendAction(user, () => addFriendByCode(user));
  });
  shelf.querySelectorAll("[data-request-accept]").forEach((btn) =>
    btn.addEventListener("click", () => friendAction(user, async () => {
      const req = friendsState.requests
        .find((r) => r.id === btn.dataset.requestAccept);
      if (!req) return;
      const now = Date.now();
      // Both sides, so the book picker works for each of us.
      await putFriend(user.uid, req.fromUid,
        { name: req.fromName || "বন্ধু", code: req.fromCode || "", addedAt: now });
      await putFriend(req.fromUid, user.uid,
        { name: displayName().slice(0, 40), code: myFriendCode(), addedAt: now });
      await updateFriendRequest(req.id,
        { status: "accepted" });
      if (!stillMe(user)) return;
      friendsState.requests =
        friendsState.requests.filter((r) => r.id !== req.id);
      if (!friendsState.friends.some((f) => f.uid === req.fromUid))
        friendsState.friends.push(
          { uid: req.fromUid, name: req.fromName || "বন্ধু", addedAt: now });
      deps.showToast(
        `${req.fromName || "বন্ধু"} এখন তোমার বন্ধু 👥 Shared বই share করতে পারবে।`);
    })));
  shelf.querySelectorAll("[data-request-decline]").forEach((btn) =>
    btn.addEventListener("click", () => friendAction(user, async () => {
      const req = friendsState.requests
        .find((r) => r.id === btn.dataset.requestDecline);
      if (!req) return;
      await updateFriendRequest(req.id,
        { status: "declined" });
      if (!stillMe(user)) return;
      friendsState.requests =
        friendsState.requests.filter((r) => r.id !== req.id);
    })));
  shelf.querySelectorAll("[data-friend-remove]").forEach((btn) =>
    btn.addEventListener("click", () => friendAction(user, async () => {
      const friendUid = btn.dataset.friendRemove;
      const friend = friendsState.friends
        .find((f) => f.uid === friendUid);
      await deleteFriend(user.uid, friendUid);
      // Best effort: take me off their list too.
      await deleteFriend(friendUid, user.uid).catch(() => {});
      if (!stillMe(user)) return;
      friendsState.friends =
        friendsState.friends.filter((f) => f.uid !== friendUid);
      deps.showToast(
        `${(friend && friend.name) || "বন্ধু"}-কে বন্ধুদের তালিকা থেকে সরিয়ে দেওয়া হয়েছে।`);
    })));
  shelf.querySelectorAll("[data-share-accept]").forEach((btn) =>
    btn.addEventListener("click", () => friendAction(user, async () => {
      const share = friendsState.shares
        .find((s) => s.id === btn.dataset.shareAccept);
      if (!share) return;
      let meta = null;
      try { meta = await getSharedBookMeta(share.hash); }
      catch (e) { /* the share itself carries title/size/pages */ }
      const entry = {
        title: share.title || (meta && meta.title) || "বই",
        size: share.size || (meta && meta.size) || 0,
        pages: share.pages || (meta && meta.pages) || 0,
        via: "share", addedAt: Date.now(),
      };
      await putShelfBook(user.uid, share.hash, entry);
      await updateBookShare(share.id,
        { status: "accepted" });
      if (!stillMe(user)) return;
      friendsState.shares =
        friendsState.shares.filter((s) => s.id !== share.id);
      invalidateMyBooks(); // shelf reloads with the new book
      deps.showToast(`“${entry.title}” তোমার shelf-এ যোগ হলো 📖`);
    })));
  shelf.querySelectorAll("[data-share-decline]").forEach((btn) =>
    btn.addEventListener("click", () => friendAction(user, async () => {
      const share = friendsState.shares
        .find((s) => s.id === btn.dataset.shareDecline);
      if (!share) return;
      await updateBookShare(share.id,
        { status: "declined" });
      if (!stillMe(user)) return;
      friendsState.shares =
        friendsState.shares.filter((s) => s.id !== share.id);
    })));
}

// ---------- Reader ----------
const reader = {
  open: false, key: "", title: "", doc: null, total: 0, page: 1,
  flipping: false, renderSeq: 0, pageCache: new Map(),
  savedScrollY: 0, ownerUid: "",
};
const isSpread = () => window.innerWidth >= 820;

function readerEls() {
  return {
    overlay: $("book-reader"), title: $("book-reader-title"),
    stage: $("book-stage"), book: $("book-spread"),
    status: $("book-reader-status"), bar: $("book-reader-bar"),
    indicator: $("book-page-indicator"), jump: $("book-jump-input"),
    prev: $("book-prev"), next: $("book-next"),
  };
}

function setReaderStatus(text, pct) {
  const { status, bar } = readerEls();
  if (status) status.textContent = text || "";
  if (bar) {
    bar.parentElement.classList.toggle("hidden", pct == null);
    bar.style.width = `${Math.max(0, Math.min(100, pct || 0))}%`;
  }
}

async function openPublicBook(book) {
  const key = `public:${book.id}`;
  await openReader({
    key, title: book.title,
    loadBytes: async (onProgress) => {
      setReaderStatus("বইটা আনা হচ্ছে…", 5);
      // Same-origin proxy for allowlisted free-book hosts (no CORS
      // header on goethe.de, so PDF.js cannot fetch it directly).
      const res = await fetch(
        `/api/book-proxy?url=${encodeURIComponent(book.url)}`);
      if (!res.ok) throw new Error("public_book_fetch_failed");
      const total = Number(res.headers.get("content-length")) || 0;
      if (!res.body || !res.body.getReader) {
        const buf = new Uint8Array(await res.arrayBuffer());
        onProgress(100);
        return buf;
      }
      const chunks = [];
      let got = 0;
      const stream = res.body.getReader();
      for (;;) {
        const { done, value } = await stream.read();
        if (done) break;
        chunks.push(value);
        got += value.length;
        onProgress(total ? Math.round((got / total) * 100) : 50);
      }
      const out = new Uint8Array(got);
      let at = 0;
      for (const c of chunks) { out.set(c, at); at += c.length; }
      return out;
    },
  });
}

async function openMyBook(user, book) {
  const client = driveClient;
  await openReader({
    key: book.id, title: book.title, ownerUid: user.uid,
    cacheKey: `mine:${user.uid}:${book.id}`,
    loadBytes: async (onProgress) => {
      setReaderStatus("তোমার বইটা আনা হচ্ছে…", 2);
      if (book.source === "shared") {
        return sharedBooksClient().downloadSharedBook(book.hash,
          (done, total) =>
            onProgress(total ? Math.round((done / total) * 100) : 50));
      }
      if (book.source === "drive") {
        if (!driveIsConnected(user) || !client) {
          driveExpired = true;
          throw new Error("drive_expired");
        }
        try {
          return await client.downloadBook(book.driveId, onProgress);
        } catch (e) {
          noteDriveFailure(e);
          throw e;
        }
      }
      const chunks = await downloadBookChunks(
        user.uid, book.id, book.chunkCount,
        (done, total) => onProgress(Math.round((done / total) * 100)));
      return assembleChunks(chunks);
    },
    onOpened: async (doc) => {
      if (book.pages !== doc.numPages) {
        book.pages = doc.numPages;
        if (book.source === "drive") {
          if (client && driveIsConnected(user))
            client.renameBook(book.driveId, book.title, doc.numPages)
              .catch(() => {});
        } else if (book.source === "shared") {
          updateShelfBook(user.uid, book.hash, { pages: doc.numPages })
            .catch(() => {});
        } else {
          updateBookMeta(user.uid, book.id, { pages: doc.numPages })
            .catch(() => {});
        }
      }
    },
  });
}

async function openReader({ key, title, loadBytes, onOpened, ownerUid = "", cacheKey }) {
  const { overlay, title: titleEl } = readerEls();
  if (!overlay) return;
  reader.savedScrollY = window.scrollY;
  reader.open = true;
  reader.key = key;
  reader.title = title;
  reader.ownerUid = ownerUid;
  reader.doc = null;
  reader.total = 0;
  reader.page = lastPageOf(key);
  reader.flipping = false;
  reader.pageCache.clear();
  titleEl.textContent = title;
  overlay.classList.remove("hidden");
  document.body.classList.add("book-reader-open");
  setReaderStatus("বইটা খোলা হচ্ছে…", 2);
  updateReaderControls();
  const ck = cacheKey || key;
  try {
    let entry = pdfCache.get(ck);
    if (!entry || !entry.doc) {
      const bytes = entry && entry.bytes
        ? entry.bytes
        : await loadBytes((pct) => {
            if (reader.open && reader.key === key)
              setReaderStatus("বইটা আনা হচ্ছে…", pct);
          });
      if (!reader.open || reader.key !== key) return; // closed/switched
      const doc = await openPdfDocument(bytes);
      entry = { bytes, doc };
      // Memory cache only, keep at most the last two books.
      pdfCache.set(ck, entry);
      while (pdfCache.size > 2) {
        const oldest = pdfCache.keys().next().value;
        if (oldest === ck) break;
        const old = pdfCache.get(oldest);
        pdfCache.delete(oldest);
        if (old && old.doc && old.doc.destroy) old.doc.destroy().catch(() => {});
      }
    }
    if (!reader.open || reader.key !== key) return;
    reader.doc = entry.doc;
    reader.total = entry.doc.numPages;
    reader.page = Math.max(1, Math.min(reader.total, reader.page));
    setReaderStatus("", null);
    if (onOpened) onOpened(entry.doc);
    await renderSpread(reader.page);
    updateReaderControls();
  } catch (e) {
    if (!reader.open || reader.key !== key) return;
    setReaderStatus(
      e && (e.code === "drive_expired" || e.message === "drive_expired" ||
        e.code === "drive_denied")
        ? "Drive-এর অনুমতির সময় শেষ। বইটা বন্ধ করে আবার Google Drive connect করো, তারপর পড়ো।"
        : e && e.code === "not_allowed"
          ? "এই বইটা পড়ার অনুমতি নেই। বন্ধু আবার share করলে পড়তে পারবে।"
          : "এই বইটা খোলা গেল না। একটু পরে আবার চেষ্টা করো।", null);
  }
}

function closeReader({ instant = false } = {}) {
  const { overlay } = readerEls();
  if (!reader.open && (!overlay || overlay.classList.contains("hidden")))
    return;
  if (reader.key && reader.total) rememberPage(reader.key, reader.page);
  reader.open = false;
  reader.doc = null;
  reader.flipping = false;
  reader.renderSeq += 1;
  reader.pageCache.clear();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (overlay) overlay.classList.add("hidden");
  document.body.classList.remove("book-reader-open");
  // Back to the shelf exactly where the user left it.
  window.scrollTo(0, reader.savedScrollY);
  if (!instant && shelfTab) renderBooks();
}

// Render one PDF page to a canvas sized for the current stage.
// Canvases are cached (small LRU) so flips can clone them instantly.
async function renderPageCanvas(pageNum, pageW, pageH) {
  const cacheKey = `${pageNum}@${Math.round(pageW)}x${Math.round(pageH)}`;
  const hit = reader.pageCache.get(cacheKey);
  if (hit) {
    reader.pageCache.delete(cacheKey);
    reader.pageCache.set(cacheKey, hit);
    return hit;
  }
  const page = await reader.doc.getPage(pageNum);
  const base = page.getViewport({ scale: 1 });
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const scale = (pageW / base.width) * dpr;
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  canvas.className = "book-page-canvas";
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  reader.pageCache.set(cacheKey, canvas);
  while (reader.pageCache.size > 10)
    reader.pageCache.delete(reader.pageCache.keys().next().value);
  return canvas;
}

function cloneCanvas(src) {
  const c = document.createElement("canvas");
  c.width = src.width; c.height = src.height;
  c.className = src.className;
  c.getContext("2d").drawImage(src, 0, 0);
  return c;
}

// Page box geometry for the stage: spread = two pages + spine,
// single = one page. Keeps the book's own aspect ratio.
async function pageGeometry() {
  const { stage } = readerEls();
  const first = await reader.doc.getPage(1);
  const vp = first.getViewport({ scale: 1 });
  const ratio = vp.height / vp.width;
  const availW = Math.max(240, stage.clientWidth - 24);
  const availH = Math.max(240, stage.clientHeight - 24);
  const spread = isSpread();
  let pageW = spread ? availW / 2 : availW;
  let pageH = pageW * ratio;
  if (pageH > availH) { pageH = availH; pageW = pageH / ratio; }
  return { spread, pageW: Math.floor(pageW), pageH: Math.floor(pageH) };
}

function pageSlot(side, canvas, pageW, pageH) {
  const slot = document.createElement("div");
  slot.className = `book-page-slot book-page-${side}`;
  slot.style.width = `${pageW}px`;
  slot.style.height = `${pageH}px`;
  if (canvas) slot.appendChild(cloneCanvas(canvas));
  else slot.classList.add("book-page-blank");
  return slot;
}

async function buildSpread(page, geo) {
  const pages = spreadPages(page, reader.total, geo.spread);
  const canvases = await Promise.all(
    pages.map((p) => renderPageCanvas(p, geo.pageW, geo.pageH)));
  const frag = document.createDocumentFragment();
  if (!geo.spread) {
    frag.appendChild(pageSlot("single", canvases[0], geo.pageW, geo.pageH));
  } else if (pages.length === 1) {
    // Cover alone on the right, like a real book opening.
    frag.appendChild(pageSlot("left", null, geo.pageW, geo.pageH));
    frag.appendChild(pageSlot("right", canvases[0], geo.pageW, geo.pageH));
  } else {
    frag.appendChild(pageSlot("left", canvases[0], geo.pageW, geo.pageH));
    frag.appendChild(pageSlot("right", canvases[1], geo.pageW, geo.pageH));
  }
  return { frag, pages, canvases };
}

async function renderSpread(page) {
  if (!reader.doc) return;
  const seq = ++reader.renderSeq;
  const geo = await pageGeometry();
  const { frag } = await buildSpread(page, geo);
  if (seq !== reader.renderSeq || !reader.open) return;
  const { book } = readerEls();
  book.className = `book-spread${geo.spread ? " is-spread" : " is-single"}`;
  book.replaceChildren(frag);
  reader.page = spreadStart(page, reader.total, geo.spread);
  rememberPage(reader.key, reader.page);
  updateReaderControls();
}

function updateReaderControls() {
  const { indicator, prev, next, jump } = readerEls();
  if (!indicator) return;
  if (!reader.total) {
    indicator.textContent = "";
    if (prev) prev.disabled = true;
    if (next) next.disabled = true;
    return;
  }
  const pages = spreadPages(reader.page, reader.total, isSpread());
  indicator.textContent = pages.length === 2
    ? `পৃষ্ঠা ${bn(pages[0])}–${bn(pages[1])} / ${bn(reader.total)}`
    : `পৃষ্ঠা ${bn(pages[0])} / ${bn(reader.total)}`;
  if (prev) prev.disabled = reader.page <= 1 || reader.flipping;
  if (next) next.disabled =
    nextSpreadPage(reader.page, reader.total, isSpread()) === reader.page ||
    reader.flipping;
  if (jump && document.activeElement !== jump) jump.value = "";
}

// Premium flip: a 3D leaf (front = page leaving, back = page
// arriving) rotates around the spine with a moving shade, while the
// target spread is already underneath. Falls back to an instant
// render for reduced motion.
async function flipTo(target, direction) {
  if (!reader.doc || reader.flipping || target === reader.page) return;
  const geo = await pageGeometry();
  const from = reader.page;
  if (reducedMotion()) { await renderSpread(target); return; }
  reader.flipping = true;
  updateReaderControls();
  try {
    const fromPages = spreadPages(from, reader.total, geo.spread);
    const toPages = spreadPages(target, reader.total, geo.spread);
    const needed = [...new Set([...fromPages, ...toPages])];
    const rendered = {};
    await Promise.all(needed.map(async (p) => {
      rendered[p] = await renderPageCanvas(p, geo.pageW, geo.pageH);
    }));
    if (!reader.open) return;
    const { book } = readerEls();
    // Underneath: the target spread, except the side the leaf lands
    // on keeps showing the old page until the leaf covers it.
    const under = document.createDocumentFragment();
    let leafFront, leafBack, leafSide;
    if (!geo.spread) {
      under.appendChild(pageSlot("single", rendered[target], geo.pageW, geo.pageH));
      leafFront = rendered[from];
      leafBack = rendered[target];
      leafSide = "single";
    } else if (direction > 0) {
      // Right page turns left: leaf front = old right (or cover),
      // back = new left; underneath left stays old, right is new.
      const oldRight = fromPages[fromPages.length - 1];
      const newLeft = toPages[0];
      const newRight = toPages[1];
      under.appendChild(pageSlot("left",
        fromPages.length === 2 ? rendered[fromPages[0]] : null,
        geo.pageW, geo.pageH));
      under.appendChild(pageSlot("right",
        newRight ? rendered[newRight] : null, geo.pageW, geo.pageH));
      leafFront = rendered[oldRight];
      leafBack = rendered[newLeft];
      leafSide = "right";
    } else {
      // Left page turns right: leaf front = old left, back = new
      // right (or cover); underneath right stays old, left is new.
      const oldLeft = fromPages[0];
      const newRight = toPages[toPages.length - 1];
      under.appendChild(pageSlot("left",
        toPages.length === 2 ? rendered[toPages[0]] : null,
        geo.pageW, geo.pageH));
      under.appendChild(pageSlot("right",
        fromPages.length === 2 ? rendered[fromPages[1]] : null,
        geo.pageW, geo.pageH));
      leafFront = rendered[oldLeft];
      leafBack = rendered[newRight];
      leafSide = "left";
    }
    book.className = `book-spread${geo.spread ? " is-spread" : " is-single"}`;
    book.replaceChildren(under);
    const leaf = document.createElement("div");
    leaf.className = `book-leaf book-leaf-${leafSide} ${
      direction > 0 ? "flip-next" : "flip-prev"}`;
    leaf.style.width = `${geo.pageW}px`;
    leaf.style.height = `${geo.pageH}px`;
    const front = document.createElement("div");
    front.className = "book-leaf-face book-leaf-front";
    front.appendChild(cloneCanvas(leafFront));
    const back = document.createElement("div");
    back.className = "book-leaf-face book-leaf-back";
    back.appendChild(cloneCanvas(leafBack));
    const shade = document.createElement("div");
    shade.className = "book-leaf-shade";
    leaf.append(front, back, shade);
    book.appendChild(leaf);
    // Force layout, then run the turn.
    void leaf.offsetWidth;
    leaf.classList.add("turning");
    await new Promise((resolve) => {
      const done = () => resolve();
      leaf.addEventListener("animationend", done, { once: true });
      setTimeout(done, 780); // safety if animationend is missed
    });
    reader.page = target;
    await renderSpread(target);
  } finally {
    reader.flipping = false;
    updateReaderControls();
  }
}

function goNext() {
  if (!reader.doc) return;
  flipTo(nextSpreadPage(reader.page, reader.total, isSpread()), 1);
}
function goPrev() {
  if (!reader.doc) return;
  flipTo(prevSpreadPage(reader.page, reader.total, isSpread()), -1);
}

function wireReader() {
  const els = readerEls();
  if (!els.overlay || els.overlay.dataset.wired) return;
  els.overlay.dataset.wired = "1";
  $("book-reader-close").addEventListener("click", () => closeReader());
  els.prev.addEventListener("click", goPrev);
  els.next.addEventListener("click", goNext);
  $("book-tap-prev").addEventListener("click", goPrev);
  $("book-tap-next").addEventListener("click", goNext);
  const jumpGo = () => {
    const n = Math.floor(Number(els.jump.value));
    if (!reader.doc || !Number.isFinite(n)) return;
    const target = spreadStart(
      Math.max(1, Math.min(reader.total, n)), reader.total, isSpread());
    if (target === reader.page) { updateReaderControls(); return; }
    flipTo(target, target > reader.page ? 1 : -1);
  };
  $("book-jump-btn").addEventListener("click", jumpGo);
  els.jump.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); jumpGo(); }
  });
  $("book-fullscreen").addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await els.overlay.requestFullscreen();
    } catch (e) { /* fullscreen is a nicety, never an error */ }
    setTimeout(() => { if (reader.open && reader.doc) renderSpread(reader.page); }, 250);
  });
  document.addEventListener("keydown", (e) => {
    if (!reader.open) return;
    if (e.target === els.jump) return;
    if (e.key === "Escape") closeReader();
    else if (e.key === "ArrowRight") { e.preventDefault(); goNext(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
  });
  let touchX = null;
  els.stage.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  els.stage.addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) goNext(); else goPrev();
  }, { passive: true });
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (!reader.open || !reader.doc || reader.flipping) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderSpread(reader.page), 220);
  });
}
