// Books section (Library -> বই): two shelves.
//
// 1. সবার জন্য বই — free/open books only, from the PUBLIC_BOOKS config
//    list below (title/author/url/cover). Loaded with PDF.js from the
//    URL (through /api/book-proxy for allowlisted hosts without CORS).
//    NEVER put a paid book (e.g. Netzwerk neu) here.
// 2. আমার বই — the signed-in user's OWN uploaded PDFs, private per
//    account. Two homes, one shelf: (a) chunked base64 in Firestore
//    users/{uid}/books/{bookId} + chunks subcollection, owner-only
//    rules, as the always-available fallback, (b) Shared
//    (js/shared-books.js): one stored copy per book, keyed by its
//    hash, so re-uploading a known book uploads nothing; friends
//    (added by friend code, never email) can share Shared books with
//    each other. Firebase books stay visible to the owner only; a
//    Shared book is readable only from the shelf of someone who
//    uploaded it or accepted a share. Assembled PDFs are cached in
//    memory only.
//
// Reader: PDF.js canvas pages, two-page spread on desktop (cover
// single, then pairs), one page on mobile, premium 3D page-flip
// (rotateY leaf with front/back faces, spine shadow + moving shade),
// buttons / tap zones / keyboard / swipe, jump-to-page, fullscreen,
// last page remembered per book in progress.bookPages.

import {
  FIREBASE_MODE, listBooks, uploadBook, downloadBookChunks,
  updateBookMeta, deleteBook,
  getFirebaseIdToken, getSharedBookMeta, putSharedBookMeta,
  listShelfBooks, putShelfBook, updateShelfBook, deleteShelfBook,
  publishFriendCode, lookupFriendCode, listFriends, putFriend,
  deleteFriend, createFriendRequest, listIncomingFriendRequests,
  updateFriendRequest, createBookShare, listIncomingBookShares,
  updateBookShare, lookupUsername, ensureChat, listChatMessages,
  subscribeChatMessages, sendChatMessage,
} from "./auth.js";
import {
  normalizeUsername, usernameProblem, chatPairId, cleanChatText,
} from "./social.js";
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

// ---------- Reader drag / zoom math (unit-tested) ----------
export const READER_MIN_ZOOM = 1;
export const READER_MAX_ZOOM = 4;
export function clampZoom(scale) {
  const n = Number(scale);
  if (!Number.isFinite(n)) return 1;
  return Math.max(READER_MIN_ZOOM, Math.min(READER_MAX_ZOOM, n));
}
// Dragging left (dx<0) turns to next page, right (dx>0) to previous.
// Progress 0..1 across ~90% of a page width, so the leaf edge tracks
// the finger instead of lagging behind it.
export function dragFlipProgress(dx, pageW) {
  const w = Math.max(1, Number(pageW) || 1);
  return Math.max(0, Math.min(1, Math.abs(Number(dx) || 0) / (w * 0.9)));
}
export function flipAngle(progress, direction) {
  const p = Math.max(0, Math.min(1, Number(progress) || 0));
  return (direction > 0 ? -180 : 180) * p;
}
// Release: complete the turn past 35%, or on a flick toward the turn
// (velocity in px/ms, signed like dx); otherwise spring back.
export function dragReleaseCompletes(progress, velocity, direction) {
  const toward = direction > 0 ? -(Number(velocity) || 0)
    : (Number(velocity) || 0);
  return progress >= 0.35 || (progress > 0.04 && toward > 0.45);
}
// Keep the zoomed book covering the stage: pan is clamped so an edge
// never drifts inside the stage. At zoom 1 pan is always 0.
export function clampPan(x, y, scale, bookW, bookH, stageW, stageH) {
  const s = clampZoom(scale);
  if (s <= 1) return { x: 0, y: 0 };
  const maxX = Math.max(0, (bookW * s - stageW) / 2);
  const maxY = Math.max(0, (bookH * s - stageH) / 2);
  return {
    x: Math.max(-maxX, Math.min(maxX, Number(x) || 0)),
    y: Math.max(-maxY, Math.min(maxY, Number(y) || 0)),
  };
}
// Zoom keeping the point under the fingers/cursor in place.
// Point is relative to stage centre; pan is the current translate.
export function zoomAtPoint(state, nextScale, pointX, pointY) {
  const scale = clampZoom(nextScale);
  const prev = clampZoom(state && state.scale);
  if (scale <= 1) return { scale: 1, x: 0, y: 0 };
  const ratio = scale / prev;
  return {
    scale,
    x: pointX - (pointX - (Number(state.x) || 0)) * ratio,
    y: pointY - (pointY - (Number(state.y) || 0)) * ratio,
  };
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
let uploadDest = ""; // "firebase" | "shared" ("" = default)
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
let openMenuBookId = ""; // book row whose ⋯ menu (right side) is open
let shareUsernameDraft = "";
let friendUsernameDraft = "";
let chatState = null; // { owner, friendUid, messages }
let chatUnsubscribe = null;
let chatDraft = "";
let chatBusy = false;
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
    pendingDelete = null;
    if (book.source === "shared")
      deleteShelfBook(uid, book.hash).catch(() => {});
    else
      deleteBook(uid, book.id, book.chunkCount).catch(() => {});
  }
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
  openMenuBookId = "";
  shareUsernameDraft = "";
  friendUsernameDraft = "";
  closeChat();
  chatDraft = "";
  chatBusy = false;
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

function bookCardHtml({ cover, title, meta, lastPage, actions, menu = "", extra = "" }) {
  return `<article class="book-card book-row">
    <div class="book-cover" aria-hidden="true"><span>${esc(cover)}</span></div>
    <div class="book-card-body">
      <h3 class="book-title">${esc(title)}</h3>
      <p class="book-meta muted">${meta}</p>
      ${lastPage > 1 ? `<p class="book-last">শেষ পড়েছো: পৃষ্ঠা ${bn(lastPage)}</p>` : ""}
      ${actions ? `<div class="book-actions">${actions}</div>` : ""}
      ${extra}
    </div>
    ${menu}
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
  shelf.innerHTML = `<div class="books-list">${PUBLIC_BOOKS.map((b) =>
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
  const shared = sharedReady(user);
  if (shared) { ensureFriendCode(user); loadFriends(user); }
  const dest = uploadDest === "shared" && shared ? "shared" : "firebase";
  const destHtml = shared ? `
      <div class="books-dest" role="group" aria-label="বই কোথায় থাকবে">
        <span class="books-dest-label">বই থাকবে:</span>
        <button class="books-dest-btn${dest === "firebase" ? " active" : ""}" type="button"
          data-upload-dest="firebase" aria-pressed="${dest === "firebase"}">এখানে (account-এ)</button>
        <button class="books-dest-btn${dest === "shared" ? " active" : ""}" type="button"
          data-upload-dest="shared" aria-pressed="${dest === "shared"}">☁️ Shared</button>
      </div>` : "";
  const uploadHtml = `
    <div class="books-upload">
      <input id="book-file-input" type="file" accept="application/pdf,.pdf" class="hidden"
        aria-label="PDF বই বেছে নাও">
      <button class="btn btn-primary" id="book-upload-btn" type="button"
        ${uploading ? "disabled" : ""}>➕ PDF বই যোগ করো</button>
      ${destHtml}
      <p class="muted books-upload-note">${dest === "shared"
        ? "Shared-এ রাখলে বন্ধুদের share করতে পারবে। একই বই আগেই থাকলে আবার উঠবে না, সরাসরি তোমার shelf-এ যোগ হবে।"
        : "তোমার বই শুধু তুমিই দেখতে পাবে।"}</p>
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
    listHtml = `<div class="books-list">${myBooks.map((b) => myBookCard(b)).join("")}</div>`;
  }
  const undoHtml = pendingDelete ? `<div class="books-undo" role="status">
      <span>“${esc(pendingDelete.book.title)}” মুছে ফেলা হচ্ছে…</span>
      <button class="btn btn-ghost btn-small" id="book-delete-undo" type="button">↩ ফিরিয়ে আনো</button>
    </div>` : "";
  const sharedCardHtml = !shared && sharedStatus === false &&
      sharedStatusOwner === user.uid ? `
    <div class="books-shared-card">
      <div class="books-shared-icon" aria-hidden="true">☁️</div>
      <div class="books-shared-body">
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
    b.source === "shared"
        ? `<span class="book-shared-badge">☁️ Shared</span>` : "",
    b.source === "shared" && b.via === "share" && b.fromName
      ? `🤝 ${esc(b.fromName)} share করেছে` : "",
    b.pages ? `${bn(b.pages)} পৃষ্ঠা` : "",
    b.size ? formatBookSize(b.size, bn) : "",
    date ? `যোগ করেছো ${esc(date)}` : "",
  ].filter(Boolean).join(" · ");
  let extra = "";
  if (renameId === b.id) {
    extra = `<span class="book-rename">
      <input class="book-rename-input" data-rename-input="${esc(b.id)}" type="text"
        maxlength="120" value="${esc(b.title)}" aria-label="বইয়ের নতুন নাম">
      <button class="btn btn-primary btn-small" type="button" data-rename-save="${esc(b.id)}">রাখো ✓</button>
      <button class="btn btn-ghost btn-small" type="button" data-rename-cancel>বাতিল</button>
    </span>`;
  } else if (confirmDeleteId === b.id) {
    extra = `<span class="book-confirm">
      <span>সত্যিই মুছে ফেলবে?</span>
      <button class="btn btn-small book-delete-yes" type="button" data-delete-yes="${esc(b.id)}">হ্যাঁ, মুছো</button>
      <button class="btn btn-ghost btn-small" type="button" data-delete-no>না</button>
    </span>`;
  } else if (b.source === "shared" && sharePickerBookId === b.id) {
    extra = sharePickerHtml(b);
  }
  const menuOpen = openMenuBookId === b.id;
  const menu = `<div class="book-menu-wrap">
      <button class="book-menu-btn" type="button" data-book-menu="${esc(b.id)}"
        aria-haspopup="menu" aria-expanded="${menuOpen}"
        aria-label="বইয়ের option" title="Option">⋯</button>
      ${menuOpen ? `<div class="book-menu" role="menu">
        <button type="button" role="menuitem" data-read-mine="${esc(b.id)}">📖 পড়ো</button>
        ${b.source === "shared" ? `<button type="button" role="menuitem"
          data-share="${esc(b.id)}">🤝 Share করো</button>` : ""}
        <button type="button" role="menuitem" data-rename="${esc(b.id)}">✏️ নাম বদলাও</button>
        <button type="button" role="menuitem" class="book-menu-danger"
          data-delete="${esc(b.id)}">🗑️ মুছে ফেলো</button>
      </div>` : ""}
    </div>`;
  return bookCardHtml({
    cover: "📕", title: b.title, meta,
    lastPage: lastPageOf(b.id),
    actions: `<button class="btn btn-primary btn-small" type="button"
      data-read-mine="${esc(b.id)}">📖 পড়ো</button>`,
    menu, extra,
  });
}

async function loadMyBooks(uid) {
  const seq = ++myBooksLoadSeq;
  const user = deps.getUser();
  const shared = sharedReady(user);
  const [fbResult, shelfResult] = await Promise.allSettled([
    listBooks(uid),
    shared ? listShelfBooks(uid) : Promise.resolve([]),
  ]);
  if (seq !== myBooksLoadSeq) return; // a newer load superseded this one
  if (!deps.getUser() || deps.getUser().uid !== uid) return;
  const fbBooks = fbResult.status === "fulfilled" ? fbResult.value : [];
  const sharedBooks = shelfResult.status === "fulfilled"
    ? shelfResult.value.map(sharedBookShape) : [];
  myBooks = [...sharedBooks, ...fbBooks]
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
  myBooksOwner = uid;
  shelfError = fbResult.status === "rejected" && !sharedBooks.length
    ? "বইগুলো আনা গেল না। একটু পরে আবার চেষ্টা করো।" : "";
  if (shelfTab === "mine") renderBooks();
}

function wireMyShelf(user) {
  const shelf = $("books-shelf");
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
  shelf.querySelectorAll("[data-book-menu]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openMenuBookId =
        openMenuBookId === btn.dataset.bookMenu ? "" : btn.dataset.bookMenu;
      renderBooks();
    }));
  shelf.querySelectorAll("[data-read-mine]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const book = (myBooks || []).find((b) => b.id === btn.dataset.readMine);
      if (book) openMyBook(user, book);
    }));
  shelf.querySelectorAll("[data-rename]").forEach((btn) =>
    btn.addEventListener("click", () => {
      renameId = btn.dataset.rename; confirmDeleteId = ""; openMenuBookId = ""; renderBooks();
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
        if (book.source === "shared") {
          await updateShelfBook(user.uid, book.hash, { title });
        } else {
          await updateBookMeta(user.uid, book.id, { title });
        }
      } catch (e) {
        book.title = old;
        shelfError = "নামটা বদলানো গেল না। আবার চেষ্টা করো।";
        renderBooks();
      }
    }));
  shelf.querySelectorAll("[data-delete]").forEach((btn) =>
    btn.addEventListener("click", () => {
      confirmDeleteId = btn.dataset.delete; renameId = ""; openMenuBookId = ""; renderBooks();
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
      const timer = setTimeout(async () => {
        if (pendingDelete && pendingDelete.book.id === book.id)
          pendingDelete = null;
        try {
          if (book.source === "shared") {
            // Only my shelf entry goes; the shared copy stays for
            // everyone else who has the book.
            await deleteShelfBook(user.uid, book.hash);
          } else {
            await deleteBook(user.uid, book.id, book.chunkCount);
          }
        } catch (e) {
          if (book.source === "shared")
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
    if (!deps.getUser() || deps.getUser().uid !== user.uid) return;
    shelfError = (e && (e.message === "upload_cancelled" ||
        e.code === "upload_cancelled")) || state.cancelled
      ? "বই যোগ করা বাতিল হয়েছে।"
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
// শীঘ্রই আসছে card and Firebase books work as before.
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

function myUsername() {
  const p = deps && deps.getProgress();
  return normalizeUsername(p && p.username);
}

function sharePickerHtml(book) {
  const user = deps.getUser();
  const friends = friendsState && user &&
      friendsState.owner === user.uid ? friendsState.friends : null;
  const friendBtns = friends && friends.length
    ? `<span class="book-share-picker-label">বন্ধু বেছে নাও:</span>
      ${friends.map((f) => `<button class="btn btn-ghost btn-small"
        type="button" data-share-to="${esc(f.uid)}"
        data-share-book="${esc(book.id)}" ${friendBusy ? "disabled" : ""}
        >🤝 ${esc(f.name || "বন্ধু")}${f.username ? ` <span class="friend-username">@${esc(f.username)}</span>` : ""}</button>`).join("")}`
    : friends
      ? `<span class="muted">বন্ধুদের তালিকায় এখনো কেউ নেই — username লিখেই পাঠাতে পারো।</span>`
      : `<span class="muted">বন্ধুদের তালিকা আনা হচ্ছে…</span>`;
  return `<span class="book-share-picker">
    <span class="book-share-picker-label">কাকে share করবে?</span>
    <span class="book-share-username">
      <input class="friend-username-input" id="share-username-input" type="text"
        maxlength="21" autocomplete="off" autocapitalize="none" spellcheck="false"
        placeholder="@username লেখো" value="${esc(shareUsernameDraft)}"
        aria-label="যাকে share করবে তার username">
      <button class="btn btn-primary btn-small" type="button"
        data-share-username data-share-book="${esc(book.id)}"
        ${friendBusy ? "disabled" : ""}>পাঠাও 🤝</button>
    </span>
    ${friendBtns}
    <button class="btn btn-ghost btn-small" type="button"
      data-share-cancel>বাতিল</button>
  </span>`;
}

function friendLabel(f) {
  return `${esc(f.name || "বন্ধু")}${f.username
    ? ` <span class="friend-username">@${esc(f.username)}</span>` : ""}`;
}

function chatHtml(user) {
  if (!chatState || chatState.owner !== user.uid) return "";
  const friend = friendsState && friendsState.owner === user.uid
    ? friendsState.friends.find((f) => f.uid === chatState.friendUid)
    : null;
  const name = (friend && friend.name) || chatState.friendName || "বন্ধু";
  const pendingShares = friendsState && friendsState.owner === user.uid
    ? friendsState.shares : [];
  const msgs = chatState.messages || [];
  const body = msgs.length ? msgs.map((m) => {
    const mine = m.fromUid === user.uid;
    if (m.type === "book") {
      const pending = !mine &&
        pendingShares.some((sh) => sh.id === m.shareId);
      return `<div class="chat-msg ${mine ? "mine" : "theirs"}">
        <div class="chat-book-card">
          <span class="chat-book-icon" aria-hidden="true">📖</span>
          <span class="chat-book-body">
            <strong>${esc(m.title || "একটা বই")}</strong>
            <span class="muted">${mine
              ? "তুমি এই বইটা share করেছো"
              : `${esc(m.fromName || name)} তোমাকে এই বইটা share করেছে`}${m.pages ? ` · ${bn(m.pages)} পৃষ্ঠা` : ""}</span>
            ${pending ? `<span class="friend-row-actions">
              <button class="btn btn-primary btn-small" type="button"
                data-share-accept="${esc(m.shareId)}"
                ${friendBusy ? "disabled" : ""}>Shelf-এ যোগ করো ✓</button>
              <button class="btn btn-ghost btn-small" type="button"
                data-share-decline="${esc(m.shareId)}"
                ${friendBusy ? "disabled" : ""}>না</button>
            </span>` : ""}
          </span>
        </div>
      </div>`;
    }
    return `<div class="chat-msg ${mine ? "mine" : "theirs"}">
      <div class="chat-bubble">${esc(m.text || "")}</div>
    </div>`;
  }).join("") : `<p class="muted chat-empty">এখনো কোনো message নেই। প্রথম message টা পাঠাও 💬</p>`;
  return `<section class="books-chat-card" aria-label="বন্ধুর সঙ্গে chat">
    <div class="chat-head">
      <strong>💬 ${esc(name)}${friend && friend.username
        ? ` <span class="friend-username">@${esc(friend.username)}</span>` : ""}</strong>
      <button class="btn btn-ghost btn-small" type="button"
        data-chat-close>বন্ধ করো ✕</button>
    </div>
    <div class="chat-messages" id="chat-messages">${body}</div>
    <div class="chat-compose">
      <input class="chat-input" id="chat-input" type="text" maxlength="2000"
        autocomplete="off" placeholder="Message লেখো…"
        value="${esc(chatDraft)}" aria-label="Message লেখো">
      <button class="btn btn-primary btn-small" type="button"
        data-chat-send ${chatBusy ? "disabled" : ""}>পাঠাও</button>
    </div>
  </section>`;
}

function friendsCardHtml(user) {
  const code = myFriendCode();
  const username = myUsername();
  const state = friendsState && friendsState.owner === user.uid
    ? friendsState : null;
  const requestsHtml = state && state.requests.length ? `
    <div class="friend-list">
      ${state.requests.map((r) => `<div class="friend-row">
        <span>👋 <strong>${esc(r.fromName || "বন্ধু")}</strong>${r.fromUsername
          ? ` <span class="friend-username">@${esc(r.fromUsername)}</span>` : ""} তোমার বন্ধু হতে চায়</span>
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
      ${state.shares.map((sh) => `<div class="friend-row">
        <span>📖 <strong>${esc(sh.fromName || "বন্ধু")}</strong>${sh.fromUsername
          ? ` <span class="friend-username">@${esc(sh.fromUsername)}</span>` : ""} তোমাকে
          “${esc(sh.title || "একটা বই")}” share করেছে</span>
        <span class="friend-row-actions">
          <button class="btn btn-primary btn-small" type="button"
            data-share-accept="${esc(sh.id)}"
            ${friendBusy ? "disabled" : ""}>Shelf-এ যোগ করো ✓</button>
          <button class="btn btn-ghost btn-small" type="button"
            data-share-decline="${esc(sh.id)}"
            ${friendBusy ? "disabled" : ""}>না</button>
        </span></div>`).join("")}
    </div>` : "";
  const friendsHtml = !state
    ? `<p class="muted books-loading">বন্ধুদের তালিকা আনা হচ্ছে…</p>`
    : state.friends.length ? `
    <div class="friend-list">
      ${state.friends.map((f) => `<div class="friend-row">
        <span>🧑 ${friendLabel(f)}</span>
        <span class="friend-row-actions">
          <button class="btn btn-ghost btn-small" type="button"
            data-chat-open="${esc(f.uid)}"
            ${friendBusy ? "disabled" : ""}>💬 Chat</button>
          <button class="btn btn-ghost btn-small" type="button"
            data-friend-remove="${esc(f.uid)}"
            ${friendBusy ? "disabled" : ""}>সরিয়ে দাও</button>
        </span></div>`).join("")}
    </div>`
    : `<p class="muted">এখনো কোনো বন্ধু নেই। বন্ধুর @username উপরে লিখে যোগ করো।</p>`;
  return `
  <section class="books-friends-card" aria-label="বন্ধুরা">
    <h3>👥 বন্ধুরা</h3>
    <p class="muted">@username দিয়ে বন্ধু যোগ করো, chat করো, আর তোমার ☁️ Shared বই বন্ধুদের share করো। বন্ধুরা শুধু তুমি যেই বই share করবে, সেটাই পাবে।</p>
    ${username ? `<div class="friend-my-code">
      <span class="friend-my-code-label">তোমার username:</span>
      <code class="friend-code-chip">@${esc(username)}</code>
      <button class="btn btn-ghost btn-small" type="button" data-username-copy>📋 Copy করো</button>
    </div>` : `<p class="friend-username-missing">বন্ধু যোগ আর বই share করতে আগে একটা <strong>@username</strong> নাও — Settings → Profile থেকে নিতে পারবে।</p>`}
    <div class="friend-add">
      <input class="friend-username-input" id="friend-username-input" type="text"
        maxlength="21" autocomplete="off" autocapitalize="none" spellcheck="false"
        placeholder="বন্ধুর @username লেখো"
        value="${esc(friendUsernameDraft)}" aria-label="বন্ধুর username">
      <button class="btn btn-primary btn-small" type="button" data-friend-add-username
        ${friendBusy ? "disabled" : ""}>বন্ধু যোগ করো</button>
    </div>
    <details class="friend-code-details">
      <summary>Code দিয়েও যোগ করা যায়</summary>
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
        <button class="btn btn-ghost btn-small" type="button" data-friend-add
          ${friendBusy ? "disabled" : ""}>Code দিয়ে যোগ করো</button>
      </div>
    </details>
    ${friendError ? `<p class="msg error books-error">${esc(friendError)}</p>` : ""}
    ${requestsHtml}
    ${sharesHtml}
    ${friendsHtml}
  </section>
  ${chatHtml(user)}`;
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
    fromUsername: myUsername(),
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

async function shareBookToRecipient(user, book, recipient) {
  // recipient: { uid, name, username }
  const shareId = `${user.uid}_${recipient.uid}_${book.hash}`;
  await createBookShare(shareId, {
    fromUid: user.uid, toUid: recipient.uid,
    fromName: displayName().slice(0, 40),
    fromUsername: myUsername(),
    toUsername: recipient.username || "",
    hash: book.hash, title: book.title,
    size: book.size || 0, pages: book.pages || 0,
    status: "pending", createdAt: Date.now(),
  });
  // The same share lands in our 1:1 chat as a book card, so the
  // recipient can accept it right there too. Best effort: the share
  // request above already works on its own.
  try {
    const pairId = chatPairId(user.uid, recipient.uid);
    await ensureChat(pairId, [user.uid, recipient.uid]);
    await sendChatMessage(pairId, {
      fromUid: user.uid,
      fromName: displayName().slice(0, 40),
      fromUsername: myUsername(),
      type: "book", text: "",
      shareId, hash: book.hash, title: book.title,
      size: book.size || 0, pages: book.pages || 0,
      createdAt: Date.now(),
    });
  } catch (e) { /* share request still stands */ }
  return shareId;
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
    await shareBookToRecipient(user, book, {
      uid: friendUid, name: friend.name || "বন্ধু",
      username: friend.username || "",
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

async function shareBookByUsername(user, bookId) {
  const book = (myBooks || [])
    .find((b) => b.id === bookId && b.source === "shared");
  if (!book || friendBusy) return;
  const problem = usernameProblem(shareUsernameDraft);
  if (problem) { shelfError = problem; renderBooks(); return; }
  const username = normalizeUsername(shareUsernameDraft);
  if (username && username === myUsername()) {
    shelfError = "এটা তো তোমার নিজের username! যাকে পাঠাবে তার username লেখো।";
    renderBooks(); return;
  }
  friendBusy = true;
  shelfError = "";
  renderBooks();
  try {
    const found = await lookupUsername(username);
    if (!found) {
      shelfError = `@${username} নামে কাউকে পাওয়া গেল না। Username টা আবার দেখে লেখো।`;
      return;
    }
    if (found.uid === user.uid) {
      shelfError = "এটা তো তোমার নিজের username!";
      return;
    }
    await shareBookToRecipient(user, book, {
      uid: found.uid, name: found.name || "বন্ধু", username,
    });
    sharePickerBookId = "";
    shareUsernameDraft = "";
    deps.showToast(
      `“${book.title}” @${username}-কে পাঠানো হয়েছে 🤝 সে accept করলেই তার shelf-এ যোগ হবে।`);
  } catch (e) {
    shelfError = "বইটা share করা গেল না। একটু পরে আবার চেষ্টা করো।";
  } finally {
    friendBusy = false;
    if (shelfTab === "mine") renderBooks();
  }
}

async function addFriendByUsername(user) {
  if (!myUsername()) {
    friendError =
      "আগে নিজের @username নাও — Settings → Profile থেকে নিতে পারবে।";
    return;
  }
  const problem = usernameProblem(friendUsernameDraft);
  if (problem) { friendError = problem; return; }
  const username = normalizeUsername(friendUsernameDraft);
  if (username === myUsername()) {
    friendError = "এটা তো তোমার নিজের username! বন্ধুর username টা লেখো।";
    return;
  }
  const found = await lookupUsername(username);
  if (!stillMe(user)) return;
  if (!found) {
    friendError =
      `@${username} নামে কাউকে পাওয়া গেল না। Username টা আবার দেখে লেখো।`;
    return;
  }
  if (found.uid === user.uid) {
    friendError = "এটা তো তোমার নিজের username!";
    return;
  }
  const name = found.name || "বন্ধু";
  if (friendsState.friends.some((f) => f.uid === found.uid)) {
    friendError = `${name} (@${username}) আগেই তোমার বন্ধু।`;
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
    fromUsername: myUsername(), toUsername: username,
    status: "pending", createdAt: Date.now(),
  });
  friendUsernameDraft = "";
  deps.showToast(
    `${name} (@${username})-কে বন্ধু হওয়ার অনুরোধ পাঠানো হয়েছে 👥 সে accept করলেই তোমরা বন্ধু।`);
}

// ---------- Friend chat (1:1) ----------
function closeChat() {
  if (chatUnsubscribe) {
    try { chatUnsubscribe(); } catch (e) { /* already gone */ }
    chatUnsubscribe = null;
  }
  chatState = null;
}

async function openChat(user, friendUid) {
  const friend = friendsState && friendsState.owner === user.uid
    ? friendsState.friends.find((f) => f.uid === friendUid) : null;
  if (!friend) return;
  closeChat();
  chatState = {
    owner: user.uid, friendUid,
    friendName: friend.name || "বন্ধু", messages: [],
  };
  chatDraft = "";
  renderBooks();
  const pairId = chatPairId(user.uid, friendUid);
  try {
    await ensureChat(pairId, [user.uid, friendUid]);
    if (!chatState || chatState.owner !== user.uid ||
        chatState.friendUid !== friendUid) return;
    chatUnsubscribe = await subscribeChatMessages(pairId, (messages) => {
      if (!chatState || chatState.owner !== user.uid ||
          chatState.friendUid !== friendUid) return;
      chatState.messages = messages;
      if (shelfTab === "mine") {
        const draft = chatDraft;
        renderBooks();
        chatDraft = draft;
        const box = $("chat-messages");
        if (box) box.scrollTop = box.scrollHeight;
        const input = $("chat-input");
        if (input && document.activeElement !== input &&
            draft) input.value = draft;
      }
    });
  } catch (e) {
    friendError = "Chat খোলা গেল না। একটু পরে আবার চেষ্টা করো।";
    if (shelfTab === "mine") renderBooks();
  }
  const box = $("chat-messages");
  if (box) box.scrollTop = box.scrollHeight;
}

async function sendChatText(user) {
  if (!chatState || chatState.owner !== user.uid || chatBusy) return;
  const text = cleanChatText(chatDraft);
  if (!text) return;
  const friendUid = chatState.friendUid;
  chatBusy = true;
  renderBooks();
  try {
    const pairId = chatPairId(user.uid, friendUid);
    await ensureChat(pairId, [user.uid, friendUid]);
    const sent = await sendChatMessage(pairId, {
      fromUid: user.uid,
      fromName: displayName().slice(0, 40),
      fromUsername: myUsername(),
      type: "text", text,
      shareId: "", hash: "", title: "", size: 0, pages: 0,
      createdAt: Date.now(),
    });
    if (chatState && chatState.owner === user.uid &&
        chatState.friendUid === friendUid &&
        !chatState.messages.some((m) => m.id === sent.id))
      chatState.messages = [...chatState.messages, sent];
    chatDraft = "";
  } catch (e) {
    friendError = "Message পাঠানো গেল না। একটু পরে আবার চেষ্টা করো।";
  } finally {
    chatBusy = false;
    if (shelfTab === "mine" && deps.getUser() &&
        deps.getUser().uid === user.uid) {
      renderBooks();
      const box = $("chat-messages");
      if (box) box.scrollTop = box.scrollHeight;
      const input = $("chat-input");
      if (input) input.focus();
    }
  }
}


function wireSharing(user, shelf) {
  shelf.querySelectorAll("[data-share]").forEach((btn) =>
    btn.addEventListener("click", () => {
      sharePickerBookId =
        sharePickerBookId === btn.dataset.share ? "" : btn.dataset.share;
      confirmDeleteId = ""; renameId = ""; openMenuBookId = "";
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
        { name: req.fromName || "বন্ধু", code: req.fromCode || "",
          username: req.fromUsername || "", addedAt: now });
      await putFriend(req.fromUid, user.uid,
        { name: displayName().slice(0, 40), code: myFriendCode(),
          username: myUsername(), addedAt: now });
      await updateFriendRequest(req.id,
        { status: "accepted" });
      if (!stillMe(user)) return;
      friendsState.requests =
        friendsState.requests.filter((r) => r.id !== req.id);
      if (!friendsState.friends.some((f) => f.uid === req.fromUid))
        friendsState.friends.push(
          { uid: req.fromUid, name: req.fromName || "বন্ধু",
            username: req.fromUsername || "", addedAt: now });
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
  // Share by username (from the book ⋯ menu picker)
  const shareUserInput = $("share-username-input");
  if (shareUserInput) {
    shareUserInput.addEventListener("input", () => {
      shareUsernameDraft = shareUserInput.value;
    });
    shareUserInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        shareUsernameDraft = shareUserInput.value;
        const btn = shelf.querySelector("[data-share-username]");
        if (btn) shareBookByUsername(user, btn.dataset.shareBook);
      }
    });
  }
  shelf.querySelectorAll("[data-share-username]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (shareUserInput) shareUsernameDraft = shareUserInput.value;
      shareBookByUsername(user, btn.dataset.shareBook);
    }));
  // Friend by username + copy my username
  const usernameCopy = shelf.querySelector("[data-username-copy]");
  if (usernameCopy) usernameCopy.addEventListener("click", async () => {
    const username = myUsername();
    if (!username) return;
    try { await navigator.clipboard.writeText("@" + username); }
    catch (e) { /* shown on screen anyway */ }
    deps.showToast("Username copy হয়েছে 📋 বন্ধুকে পাঠিয়ে দাও।");
  });
  const friendUserInput = $("friend-username-input");
  if (friendUserInput) {
    friendUserInput.addEventListener("input", () => {
      friendUsernameDraft = friendUserInput.value;
    });
    friendUserInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        friendUsernameDraft = friendUserInput.value;
        friendAction(user, () => addFriendByUsername(user));
      }
    });
  }
  const addByUsername = shelf.querySelector("[data-friend-add-username]");
  if (addByUsername) addByUsername.addEventListener("click", () => {
    if (friendUserInput) friendUsernameDraft = friendUserInput.value;
    friendAction(user, () => addFriendByUsername(user));
  });
  // Friend chat
  shelf.querySelectorAll("[data-chat-open]").forEach((btn) =>
    btn.addEventListener("click", () => openChat(user, btn.dataset.chatOpen)));
  const chatClose = shelf.querySelector("[data-chat-close]");
  if (chatClose) chatClose.addEventListener("click", () => {
    closeChat();
    chatDraft = "";
    renderBooks();
  });
  const chatInput = $("chat-input");
  if (chatInput) {
    chatInput.addEventListener("input", () => {
      chatDraft = chatInput.value;
    });
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        chatDraft = chatInput.value;
        sendChatText(user);
      }
    });
  }
  const chatSend = shelf.querySelector("[data-chat-send]");
  if (chatSend) chatSend.addEventListener("click", () => {
    if (chatInput) chatDraft = chatInput.value;
    sendChatText(user);
  });
}

// ---------- Reader ----------
const reader = {
  open: false, key: "", title: "", doc: null, total: 0, page: 1,
  flipping: false, renderSeq: 0, pageCache: new Map(),
  savedScrollY: 0, ownerUid: "",
  zoom: { scale: 1, x: 0, y: 0 }, geo: null,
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
      const chunks = await downloadBookChunks(
        user.uid, book.id, book.chunkCount,
        (done, total) => onProgress(Math.round((done / total) * 100)));
      return assembleChunks(chunks);
    },
    onOpened: async (doc) => {
      if (book.pages !== doc.numPages) {
        book.pages = doc.numPages;
        if (book.source === "shared") {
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
  reader.zoom = { scale: 1, x: 0, y: 0 };
  reader.geo = null;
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
      e && e.code === "not_allowed"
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
  reader.zoom = { scale: 1, x: 0, y: 0 };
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
  reader.geo = geo;
  reader.page = spreadStart(page, reader.total, geo.spread);
  applyZoom();
  rememberPage(reader.key, reader.page);
  updateReaderControls();
  prefetchNeighbors(geo);
}

// Neighbour pages render in idle time so a drag/flip never waits on
// PDF.js mid-gesture (the old mid-flip stick).
let prefetchTimer = null;
function prefetchNeighbors(geo) {
  clearTimeout(prefetchTimer);
  prefetchTimer = setTimeout(() => {
    if (!reader.open || !reader.doc || reader.flipping) return;
    const next = nextSpreadPage(reader.page, reader.total, geo.spread);
    const prev = prevSpreadPage(reader.page, reader.total, geo.spread);
    const pages = [...new Set([
      ...spreadPages(next, reader.total, geo.spread),
      ...spreadPages(prev, reader.total, geo.spread),
    ])];
    for (const p of pages)
      renderPageCanvas(p, geo.pageW, geo.pageH).catch(() => {});
  }, 60);
}

// ---------- Zoom / pan ----------
function applyZoom() {
  const { book, stage } = readerEls();
  if (!book) return;
  const geo = reader.geo;
  if (geo && stage) {
    const bookW = geo.spread ? geo.pageW * 2 : geo.pageW;
    const clamped = clampPan(reader.zoom.x, reader.zoom.y,
      reader.zoom.scale, bookW, geo.pageH,
      stage.clientWidth, stage.clientHeight);
    reader.zoom.x = clamped.x;
    reader.zoom.y = clamped.y;
  }
  const { scale, x, y } = reader.zoom;
  book.style.transform = scale > 1
    ? `translate3d(${x}px, ${y}px, 0) scale(${scale})` : "";
  book.classList.toggle("is-zoomed", scale > 1);
  const level = $("book-zoom-reset");
  if (level) level.textContent = bn(Math.round(scale * 100)) + "%";
  const out = $("book-zoom-out");
  if (out) out.disabled = scale <= 1;
  const inn = $("book-zoom-in");
  if (inn) inn.disabled = scale >= READER_MAX_ZOOM;
}
function setZoom(nextScale, pointX = 0, pointY = 0) {
  reader.zoom = zoomAtPoint(reader.zoom, nextScale, pointX, pointY);
  applyZoom();
}
function resetZoom() {
  reader.zoom = { scale: 1, x: 0, y: 0 };
  applyZoom();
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
// target spread is already underneath. Animation is rAF +
// transform/opacity only (compositor work, 60fps), and the final
// spread is built from already-rendered canvases — no PDF render or
// layout work happens mid-flip, which is what used to stick halfway.
async function buildFlipScene(target, direction) {
  const geo = await pageGeometry();
  const from = reader.page;
  const fromPages = spreadPages(from, reader.total, geo.spread);
  const toPages = spreadPages(target, reader.total, geo.spread);
  const needed = [...new Set([...fromPages, ...toPages])];
  const rendered = {};
  await Promise.all(needed.map(async (p) => {
    rendered[p] = await renderPageCanvas(p, geo.pageW, geo.pageH);
  }));
  if (!reader.open) return null;
  const { book } = readerEls();
  const under = document.createDocumentFragment();
  let leafFront, leafBack, leafSide;
  if (!geo.spread) {
    under.appendChild(pageSlot("single", rendered[target], geo.pageW, geo.pageH));
    leafFront = rendered[from];
    leafBack = rendered[target];
    leafSide = "single";
  } else if (direction > 0) {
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
  reader.geo = geo;
  applyZoom();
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
  return { leaf, shade, geo, rendered, from, target, direction };
}

function setLeafProgress(scene, progress) {
  const p = Math.max(0, Math.min(1, progress));
  const angle = flipAngle(p, scene.direction);
  const lift = 1 + 0.012 * Math.sin(Math.PI * p);
  scene.leaf.style.transform = `rotateY(${angle}deg) scale(${lift})`;
  scene.shade.style.opacity = String(Math.sin(Math.PI * p) * 0.95);
  scene.progress = p;
}

// rAF tween of leaf progress; transform/opacity only.
function animateLeaf(scene, toProgress, duration) {
  return new Promise((resolve) => {
    const fromProgress = scene.progress || 0;
    if (duration <= 0 || fromProgress === toProgress) {
      setLeafProgress(scene, toProgress);
      resolve();
      return;
    }
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3); // easeOutCubic
    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setLeafProgress(scene,
        fromProgress + (toProgress - fromProgress) * ease(t));
      if (t < 1 && reader.open) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
}

async function finishFlip(scene, completed) {
  reader.page = completed ? scene.target : scene.from;
  await renderSpread(reader.page);
}

async function flipTo(target, direction) {
  if (!reader.doc || reader.flipping || target === reader.page) return;
  if (reducedMotion()) { await renderSpread(target); return; }
  reader.flipping = true;
  updateReaderControls();
  try {
    const scene = await buildFlipScene(target, direction);
    if (!scene) return;
    setLeafProgress(scene, 0);
    await animateLeaf(scene, 1, 560);
    if (!reader.open) return;
    await finishFlip(scene, true);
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
  // Zoom buttons (flip buttons still work while zoomed; drag/tap
  // flip is disabled then, drag pans instead).
  const zoomIn = $("book-zoom-in");
  const zoomOut = $("book-zoom-out");
  const zoomReset = $("book-zoom-reset");
  if (zoomIn) zoomIn.addEventListener("click", () =>
    setZoom(reader.zoom.scale * 1.35));
  if (zoomOut) zoomOut.addEventListener("click", () =>
    setZoom(reader.zoom.scale / 1.35));
  if (zoomReset) zoomReset.addEventListener("click", resetZoom);

  // ---- Hand gestures: drag page edge to flip, pinch / double-tap
  // to zoom, drag to pan while zoomed. Pointer Events cover touch
  // and mouse with one path.
  const pointers = new Map();
  let drag = null;
  let lastTap = { time: 0, x: 0, y: 0 };
  let tapTimer = null;
  const stagePoint = (e) => {
    const rect = els.stage.getBoundingClientRect();
    return {
      x: e.clientX - rect.left - rect.width / 2,
      y: e.clientY - rect.top - rect.height / 2,
      relX: rect.width ? (e.clientX - rect.left) / rect.width : 0.5,
    };
  };
  const cancelFlipDrag = async () => {
    if (!drag || drag.mode !== "flip" || !drag.scene) return;
    const scene = drag.scene;
    drag.scene = null;
    await animateLeaf(scene, 0, 220);
    if (reader.open) await finishFlip(scene, false);
    reader.flipping = false;
    updateReaderControls();
  };
  els.stage.addEventListener("pointerdown", (e) => {
    if (!reader.open || !reader.doc) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    els.stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const wasFlip = drag && drag.mode === "flip";
      drag = {
        mode: "pinch",
        startDist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        startScale: reader.zoom.scale,
        lastMid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
      };
      if (wasFlip) cancelFlipDrag();
      return;
    }
    if (pointers.size > 2) return;
    drag = {
      mode: reader.zoom.scale > 1 ? "pan" : "undecided",
      startX: e.clientX, startY: e.clientY,
      lastX: e.clientX, lastY: e.clientY,
      lastT: performance.now(), velocity: 0,
      startTime: performance.now(), moved: 0,
      panLastX: e.clientX, panLastY: e.clientY,
      scene: null, direction: 0, target: reader.page,
    };
  });
  els.stage.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId) || !drag) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (drag.mode === "pinch" && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const pt = stagePoint({ clientX: mid.x, clientY: mid.y });
      setZoom(drag.startScale * (dist / drag.startDist), pt.x, pt.y);
      reader.zoom.x += mid.x - drag.lastMid.x;
      reader.zoom.y += mid.y - drag.lastMid.y;
      drag.lastMid = mid;
      applyZoom();
      return;
    }
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    const now = performance.now();
    if (now > drag.lastT)
      drag.velocity = (e.clientX - drag.lastX) / (now - drag.lastT);
    drag.lastX = e.clientX; drag.lastY = e.clientY; drag.lastT = now;
    if (drag.mode === "pan") {
      reader.zoom.x += e.clientX - (drag.panLastX ?? e.clientX);
      reader.zoom.y += e.clientY - (drag.panLastY ?? e.clientY);
      drag.panLastX = e.clientX;
      drag.panLastY = e.clientY;
      applyZoom();
      return;
    }
    if (drag.mode === "undecided") {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
      if (reader.flipping) { drag.mode = "none"; return; }
      drag.direction = dx < 0 ? 1 : -1;
      drag.target = drag.direction > 0
        ? nextSpreadPage(reader.page, reader.total, isSpread())
        : prevSpreadPage(reader.page, reader.total, isSpread());
      if (drag.target === reader.page) { drag.mode = "none"; return; }
      drag.mode = "flip";
      reader.flipping = true;
      updateReaderControls();
      const d = drag;
      buildFlipScene(d.target, d.direction).then((scene) => {
        if (!scene) return;
        if (drag !== d || d.mode !== "flip") {
          // Gesture already ended / turned into pinch before the
          // scene was ready: settle back to the current page.
          reader.flipping = false;
          if (reader.open) renderSpread(reader.page);
          updateReaderControls();
          return;
        }
        d.scene = scene;
        setLeafProgress(scene,
          dragFlipProgress(d.lastX - d.startX, scene.geo.pageW));
      }).catch(() => {
        reader.flipping = false;
        updateReaderControls();
      });
      return;
    }
    if (drag.mode === "flip" && drag.scene) {
      setLeafProgress(drag.scene,
        dragFlipProgress(dx, drag.scene.geo.pageW));
    }
  });
  const endPointer = async (e, cancelled) => {
    const wasDrag = drag;
    pointers.delete(e.pointerId);
    if (pointers.size) return;
    drag = null;
    if (!wasDrag || cancelled) {
      if (wasDrag && wasDrag.mode === "flip") {
        drag = wasDrag;
        await cancelFlipDrag();
        drag = null;
      }
      return;
    }
    if (wasDrag.mode === "flip") {
      const scene = wasDrag.scene;
      if (!scene) {
        // Released before the scene rendered: treat as a flick.
        reader.flipping = false;
        const dx = wasDrag.lastX - wasDrag.startX;
        if (Math.abs(dx) > 48) {
          if (wasDrag.direction > 0) goNext(); else goPrev();
        } else updateReaderControls();
        return;
      }
      const progress = scene.progress || 0;
      const complete = dragReleaseCompletes(
        progress, wasDrag.velocity, wasDrag.direction);
      const remaining = complete ? 1 - progress : progress;
      await animateLeaf(scene, complete ? 1 : 0,
        Math.max(140, Math.min(420, remaining * 520)));
      if (reader.open) await finishFlip(scene, complete);
      reader.flipping = false;
      updateReaderControls();
      return;
    }
    if (wasDrag.mode === "pinch" || wasDrag.mode === "pan") {
      if (reader.zoom.scale <= 1.02) resetZoom();
      return;
    }
    // Tap: double-tap toggles zoom at the tap point; single tap on
    // the left/right edge turns the page (not while zoomed).
    if (wasDrag.moved < 8 &&
        performance.now() - wasDrag.startTime < 350) {
      const now = performance.now();
      const pt = stagePoint(e);
      const isDouble = now - lastTap.time < 330 &&
        Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 44;
      if (isDouble) {
        clearTimeout(tapTimer);
        lastTap = { time: 0, x: 0, y: 0 };
        if (reader.zoom.scale > 1) resetZoom();
        else setZoom(2.25, pt.x, pt.y);
        return;
      }
      lastTap = { time: now, x: e.clientX, y: e.clientY };
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => {
        if (!reader.open || reader.zoom.scale > 1 || reader.flipping)
          return;
        if (pt.relX < 0.35) goPrev();
        else if (pt.relX > 0.65) goNext();
      }, 280);
    }
  };
  els.stage.addEventListener("pointerup", (e) => endPointer(e, false));
  els.stage.addEventListener("pointercancel", (e) => endPointer(e, true));
  els.stage.addEventListener("wheel", (e) => {
    if (!reader.open || !reader.doc) return;
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const pt = stagePoint(e);
    setZoom(reader.zoom.scale * (e.deltaY < 0 ? 1.12 : 1 / 1.12),
      pt.x, pt.y);
  }, { passive: false });
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (!reader.open || !reader.doc || reader.flipping) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderSpread(reader.page), 220);
  });
}
