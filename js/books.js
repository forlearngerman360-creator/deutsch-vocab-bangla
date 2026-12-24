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
//    (found by @username, never email) can share Shared books with
//    each other. Firebase books stay visible to the owner only; a
//    Shared book is readable only from the shelf of someone who
//    uploaded it or accepted a share. PDFs are cached in memory and
//    in IndexedDB, always keyed by the book's full identity
//    (account + source + id/hash), so one book can never be served
//    for another, and a reopened book needs no network at all.
//
// Reader: FlipHTML5-style flipbook — hard cover board, page-edge
// stacks that thicken/thin with progress, spine shadow, corner
// hover lift, real page curl: grabbing a corner/edge folds the
// page along the perpendicular bisector between the grabbed point
// and the pointer (front clipped, backside flap reflected across
// the fold, shadow along the fold) like FlipHTML5. Pages render
// sharp at display size x DPR x zoom (re-rendered on zoom end, so
// zooming never just stretches a fit-size canvas), two-page spread
// (cover single, then pairs), one book-like page on mobile, pinch /
// double-tap zoom + pan, bottom toolbar (close, prev/next, page
// x/y, jump, zoom, fullscreen), last page remembered per book.

import {
  FIREBASE_MODE, listBooks, uploadBook, downloadBookChunks,
  updateBookMeta, deleteBook,
  getFirebaseIdToken, getSharedBookMeta, putSharedBookMeta,
  listShelfBooks, putShelfBook, updateShelfBook, deleteShelfBook,
  listFriends, putFriend,
  deleteFriend, createFriendRequest, listIncomingFriendRequests,
  updateFriendRequest, createBookShare, listIncomingBookShares,
  updateBookShare, lookupUsername, ensureChat, listChatMessages,
  subscribeChatMessages, sendChatMessage,
} from "./auth.js";
import {
  normalizeUsername, usernameProblem, chatPairId, cleanChatText,
} from "./social.js";
import { createSharedBooksClient } from "./shared-books.js";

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

// ---------- Book identity + PDF cache planning (unit-tested) ----------
// Every cache (memory, IndexedDB, rendered pages) and the reader
// session itself are keyed by this identity. A Firebase book, a
// Shared book and a public book can never collide, and neither can
// two accounts' copies of the "same" shelf entry.
export function bookIdentityKey({ source, uid = "", id = "", hash = "" } = {}) {
  if (source === "public") return `public:${id}`;
  if (source === "shared") return `mine:${uid}:shared:${hash || id}`;
  return `mine:${uid}:firebase:${id}`;
}
export function identityOwnerUid(identity) {
  const m = /^mine:([^:]+):/.exec(String(identity || ""));
  return m ? m[1] : "";
}
// IndexedDB byte cache: LRU by total bytes. planCacheEviction picks
// the oldest entries to drop so existing + incoming fits the cap;
// the incoming book itself is never evicted, and a book bigger than
// the whole cap is simply not cached.
export const BOOK_CACHE_CAP_BYTES = 600 * 1024 * 1024;
export function planCacheEviction(entries, capBytes, incomingKey, incomingSize) {
  const cap = Number(capBytes) || BOOK_CACHE_CAP_BYTES;
  const size = Number(incomingSize) || 0;
  if (size > cap) return { cache: false, evict: [] };
  const others = (entries || [])
    .filter((e) => e && e.key !== incomingKey)
    .sort((a, b) => (a.lastUsed || 0) - (b.lastUsed || 0));
  let total = size + others.reduce((n, e) => n + (Number(e.size) || 0), 0);
  const evict = [];
  for (const e of others) {
    if (total <= cap) break;
    evict.push(e.key);
    total -= Number(e.size) || 0;
  }
  return { cache: total <= cap, evict };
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
// Page-edge stack thickness (px) each side of the open book, like a
// real flipbook: pages already read pile up on the left, the unread
// stack on the right thins toward the end. 2..14px.
export function stackThickness(page, total) {
  const t = Math.max(1, Math.floor(Number(total) || 1));
  const p = Math.max(1, Math.min(t, Math.floor(Number(page) || 1)));
  const read = t <= 1 ? 0 : (p - 1) / (t - 1);
  return {
    left: Math.round(2 + read * 12),
    right: Math.round(2 + (1 - read) * 12),
  };
}
// How much the leaf curls for a grab at vertical position relY
// (0 top .. 1 bottom of the page): corner grabs curl most, a grab
// mid-edge is flatter. 0.35..1.
export function cornerCurlAmount(relY) {
  const y = Math.max(0, Math.min(1, Number.isFinite(Number(relY))
    ? Number(relY) : 0.5));
  return 0.35 + 0.65 * Math.abs(y - 0.5) * 2;
}
// Leaf skew (deg) mid-turn: the free corner lags the spine, so the
// page bends instead of rotating like a rigid board. Peaks halfway,
// zero flat at both ends; sign follows turn direction.
export function curlSkew(progress, direction, amount = 0.5) {
  const p = Math.max(0, Math.min(1, Number(progress) || 0));
  const a = Math.max(0, Math.min(1, Number(amount) || 0));
  return (direction > 0 ? 1 : -1) * Math.sin(Math.PI * p) * 7 * a;
}
// Release: progress is the grabbed corner's travel as a fraction
// of its full 2-page-width journey; complete past 20% (corner well
// past the page's middle), or on a flick toward the turn (velocity
// in px/ms, signed like dx); otherwise spring back.
export function dragReleaseCompletes(progress, velocity, direction) {
  const toward = direction > 0 ? -(Number(velocity) || 0)
    : (Number(velocity) || 0);
  return progress >= 0.20 || (progress > 0.03 && toward > 0.45);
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


// ---------- Sharp rendering scale (unit-tested) ----------
// Canvas pixels per CSS pixel: supersample at least 2x on open (so
// text is crisp even on 1x displays), scale with DPR and current
// zoom, cap at 4x and at 4096px per canvas side. Zooming therefore
// re-renders the PDF sharp instead of stretching a fit-size canvas
// (the reported blurry/compressed zoom).
export const READER_MAX_RENDER_FACTOR = 4;
export const READER_MAX_CANVAS_SIDE = 4096;
export function renderFactorFor(zoom, dpr) {
  const z = clampZoom(zoom);
  const d = Math.max(1, Math.min(3, Number(dpr) || 1));
  return Math.min(READER_MAX_RENDER_FACTOR, Math.max(2, d * z));
}
// Bucket quality to half steps so pinch zoom does not spawn a new
// cached canvas for every tiny scale change.
export function qualityBucketFor(zoom, dpr) {
  return Math.ceil(renderFactorFor(zoom, dpr) * 2) / 2;
}
export function renderScaleFor(pageW, pageH, baseW, baseH, zoom, dpr) {
  const bw = Math.max(1, Number(baseW) || 1);
  const bh = Math.max(1, Number(baseH) || 1);
  let factor = qualityBucketFor(zoom, dpr);
  const w = Math.max(1, Number(pageW) || 1);
  const h = Math.max(1, Number(pageH) || 1);
  factor = Math.min(factor,
    READER_MAX_CANVAS_SIDE / w, READER_MAX_CANVAS_SIDE / h);
  factor = Math.max(0.5, factor);
  return {
    factor,
    scale: (w / bw) * factor,
    canvasW: Math.min(READER_MAX_CANVAS_SIDE, Math.floor(w * factor)),
    canvasH: Math.min(READER_MAX_CANVAS_SIDE,
      Math.floor(bh * (w / bw) * factor)),
  };
}

// ---------- Real page-curl fold geometry (unit-tested) ----------
// Grabbed point G on the page edge, pointer P where the finger has
// dragged it. The fold line is the perpendicular bisector of G->P:
// paper on the spine side of it stays flat (front polygon = page
// rect clipped to that half-plane), paper past it folds over —
// reflected across the fold line, so G lands exactly on P and the
// backside of the sheet shows in the reflected flap polygon, with
// the page underneath revealed where the flap has lifted away.
function clipHalfPlane(poly, mid, nx, ny, keepSign) {
  const out = [];
  const dist = (pt) => ((pt.x - mid.x) * nx + (pt.y - mid.y) * ny)
    * keepSign;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = dist(a);
    const db = dist(b);
    if (da <= 0) out.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const t = da / (da - db);
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  return out;
}
export function foldGeometry(w, h, grab, pointer) {
  const W = Math.max(1, Number(w) || 1);
  const H = Math.max(1, Number(h) || 1);
  const rect = [
    { x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: H }, { x: 0, y: H },
  ];
  const dx = pointer.x - grab.x;
  const dy = pointer.y - grab.y;
  const len = Math.hypot(dx, dy);
  if (len < 0.5) {
    return {
      folded: false, front: rect, flap: [], foldedRegion: [],
      mid: { x: grab.x, y: grab.y }, normal: { x: 0, y: 0 },
      foldDir: { x: 0, y: 1 }, segment: null,
      matrix: [1, 0, 0, 1, 0, 0], progress: 0,
    };
  }
  const nx = dx / len;
  const ny = dy / len;
  const mid = { x: (grab.x + pointer.x) / 2, y: (grab.y + pointer.y) / 2 };
  // Grabbed corner sits at (G-mid).n = -len/2, so the folded
  // region is the (X-mid).n <= 0 side (same side as the corner);
  // the flat front remaining on the spine side is >= 0.
  const front = clipHalfPlane(rect, mid, nx, ny, -1);
  const foldedRegion = clipHalfPlane(rect, mid, nx, ny, 1);
  // Reflection across the fold line (direction u perpendicular n):
  // R = 2uu^T - I, t = mid - R*mid. Maps grab -> pointer exactly.
  const ux = -ny;
  const uy = nx;
  const a = 2 * ux * ux - 1;
  const b = 2 * ux * uy;
  const d = 2 * uy * uy - 1;
  const e = mid.x - (a * mid.x + b * mid.y);
  const f = mid.y - (b * mid.x + d * mid.y);
  const reflect = (pt) => ({
    x: a * pt.x + b * pt.y + e,
    y: b * pt.x + d * pt.y + f,
  });
  const flap = foldedRegion.map(reflect);
  // Fold segment: where the fold line crosses the page rect (the
  // shared edge of front and flap), for the fold highlight/shadow.
  let segment = null;
  const hits = [];
  for (let i = 0; i < rect.length; i++) {
    const p1 = rect[i];
    const p2 = rect[(i + 1) % rect.length];
    const d1 = (p1.x - mid.x) * nx + (p1.y - mid.y) * ny;
    const d2 = (p2.x - mid.x) * nx + (p2.y - mid.y) * ny;
    if (Math.abs(d1) < 0.01) hits.push(p1);
    if ((d1 < 0 && d2 > 0) || (d1 > 0 && d2 < 0)) {
      const t = d1 / (d1 - d2);
      hits.push({ x: p1.x + (p2.x - p1.x) * t,
        y: p1.y + (p2.y - p1.y) * t });
    }
  }
  const uniq = hits.filter((pt, i) =>
    hits.findIndex((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < 0.5) === i);
  if (uniq.length >= 2) segment = [uniq[0], uniq[1]];
  return {
    folded: true, front, flap, foldedRegion, mid,
    normal: { x: nx, y: ny }, foldDir: { x: ux, y: uy },
    segment, matrix: [a, b, b, d, e, f],
    progress: Math.min(1, len / (2 * W)),
  };
}
export function polygonCss(poly, offsetX = 0) {
  if (!poly || !poly.length) return "polygon(0 0, 0 0, 0 0)";
  return "polygon(" + poly.map((pt) =>
    `${(pt.x + offsetX).toFixed(1)}px ${pt.y.toFixed(1)}px`).join(", ")
    + ")";
}
// CSS gradient angle pointing along vector (vx, vy): 0deg = up.
export function gradientAngleDeg(vx, vy) {
  return Math.atan2(vx, -vy) * 180 / Math.PI;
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
const pdfCache = new Map(); // identity -> { identity, bytes, doc }
let lastBooksUid = ""; // account whose private cache is on this device
const coverCache = new Map(); // identity -> { cover, coverRatioMilli }
const coverAttempts = new Set(); // identities already tried this session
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
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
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
// Streaming open for URL books (Shared presigned / public proxy):
// PDF.js fetches byte ranges, so the first pages render after the
// first chunks instead of after the whole file. Auto-fetch keeps
// filling the rest in the background, which is what later lets us
// cache the complete bytes without a second download.
export const PDF_RANGE_CHUNK_BYTES = 256 * 1024;
async function openPdfDocumentUrl(url, onProgress) {
  const pdfjs = await loadPdfJs();
  const task = pdfjs.getDocument({
    url,
    rangeChunkSize: PDF_RANGE_CHUNK_BYTES,
    disableRange: false,
    disableStream: false,
    disableAutoFetch: false,
  });
  if (onProgress && task.onProgress) {
    task.onProgress = ({ loaded, total }) => {
      if (total) onProgress(Math.round((loaded / total) * 100));
    };
  }
  return task.promise;
}

// ---------- IndexedDB byte cache (per account, LRU-capped) ----------
// deps.bookCacheStore may be injected by tests; production uses
// IndexedDB. Every operation is best-effort: no IndexedDB (private
// mode, old browser) just means books download as before.
const BOOK_CACHE_DB = "dw-book-cache";
const BOOK_CACHE_STORE = "pdfs";
let bookCacheDbPromise = null;
function bookCacheDb() {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  if (!bookCacheDbPromise) {
    bookCacheDbPromise = new Promise((resolve) => {
      let req;
      try { req = indexedDB.open(BOOK_CACHE_DB, 1); }
      catch (e) { resolve(null); return; }
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(BOOK_CACHE_STORE))
          db.createObjectStore(BOOK_CACHE_STORE, { keyPath: "key" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { bookCacheDbPromise = null; resolve(null); };
      req.onblocked = () => resolve(null);
    });
  }
  return bookCacheDbPromise;
}
function idbRequest(makeRequest) {
  return bookCacheDb().then((db) => {
    if (!db) return null;
    return new Promise((resolve) => {
      let req;
      try {
        req = makeRequest(db.transaction(BOOK_CACHE_STORE, "readwrite")
          .objectStore(BOOK_CACHE_STORE));
      } catch (e) { resolve(null); return; }
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }).catch(() => null);
}
const idbBookCacheStore = {
  async get(key) {
    const row = await idbRequest((store) => store.get(key));
    if (!row || !row.bytes) return null;
    // Touch for LRU; fire-and-forget.
    idbRequest((store) => store.put({ ...row, lastUsed: Date.now() }));
    return row;
  },
  async put(row) { await idbRequest((store) => store.put(row)); },
  async delete(key) { await idbRequest((store) => store.delete(key)); },
  async list() {
    const rows = await idbRequest((store) => store.getAll());
    return Array.isArray(rows) ? rows : [];
  },
};
function bookCacheStore() {
  return (deps && deps.bookCacheStore) || idbBookCacheStore;
}
async function cachedBookBytes(identity) {
  try {
    const row = await bookCacheStore().get(identity);
    if (!row || row.key !== identity || !row.bytes) return null;
    const bytes = row.bytes instanceof Uint8Array
      ? row.bytes : new Uint8Array(row.bytes);
    return bytes.length ? bytes : null;
  } catch (e) { return null; }
}
async function storeBookBytes(identity, bytes) {
  if (!identity || !bytes || !bytes.length) return false;
  // A private book is only written while its owner is still the
  // signed-in account, so a slow download finishing after an
  // account switch cannot resurrect the previous user's book.
  const owner = identityOwnerUid(identity);
  if (owner) {
    const user = deps && deps.getUser();
    if (!user || user.uid !== owner) return false;
  }
  try {
    const store = bookCacheStore();
    const rows = await store.list();
    const plan = planCacheEviction(
      rows.filter((r) => !String(r.key).startsWith("cover:"))
        .map((r) => ({ key: r.key, size: r.size, lastUsed: r.lastUsed })),
      BOOK_CACHE_CAP_BYTES, identity, bytes.length);
    if (!plan.cache) return false;
    for (const key of plan.evict) await store.delete(key);
    await store.put({
      key: identity,
      bytes: bytes.buffer.slice(
        bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
      size: bytes.length,
      lastUsed: Date.now(),
    });
    return true;
  } catch (e) { return false; }
}
async function evictCachedBook(identity) {
  const entry = pdfCache.get(identity);
  pdfCache.delete(identity);
  if (entry && entry.doc && entry.doc.destroy &&
      !(reader.open && reader.cacheKey === identity))
    entry.doc.destroy().catch(() => {});
  coverCache.delete(identity);
  try {
    await bookCacheStore().delete(identity);
    await bookCacheStore().delete(`cover:${identity}`);
  } catch (e) { /* ok */ }
}
async function clearPrivateBookCache(uid) {
  if (!uid) return;
  const prefix = `mine:${uid}:`;
  for (const key of [...pdfCache.keys()]) {
    if (!key.startsWith(prefix)) continue;
    const entry = pdfCache.get(key);
    pdfCache.delete(key);
    if (entry && entry.doc && entry.doc.destroy)
      entry.doc.destroy().catch(() => {});
  }
  try {
    const store = bookCacheStore();
    const rows = await store.list();
    await Promise.all(rows
      .filter((r) => String(r.key).startsWith(prefix) ||
        String(r.key).startsWith(`cover:${prefix}`))
      .map((r) => store.delete(r.key)));
  } catch (e) { /* best effort */ }
}
// Seed both caches with bytes we already have (just-uploaded book),
// so its first open is instant and unmistakably that book.
function seedBookCache(identity, bytes, doc) {
  if (!identity || !bytes) return;
  rememberPdfInMemory(identity, bytes, doc || null);
  storeBookBytes(identity, bytes);
}
function rememberPdfInMemory(identity, bytes, doc) {
  pdfCache.delete(identity);
  pdfCache.set(identity, { identity, bytes: bytes || null, doc: doc || null });
  while (pdfCache.size > 2) {
    const oldest = pdfCache.keys().next().value;
    if (oldest === identity) break;
    // Never destroy the document currently on screen.
    if (reader.open && reader.cacheKey === oldest) {
      const keep = pdfCache.get(oldest);
      pdfCache.delete(oldest);
      pdfCache.set(oldest, keep);
      break;
    }
    const old = pdfCache.get(oldest);
    pdfCache.delete(oldest);
    if (old && old.doc && old.doc.destroy) old.doc.destroy().catch(() => {});
  }
}

// ---------- Book covers (PDF first page thumbnail) ----------
// Rendered small from page 1, stored with the book meta/shelf entry
// (private/shared) and in IndexedDB (public + lazy copies), shown
// in the list row at the page's exact aspect ratio. The emoji icon
// is only a fallback until a cover is ready.
export function isValidCoverDataUrl(v) {
  return typeof v === "string" && v.length <= 90000 &&
    /^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
}
export function coverRatioMilliOf(book) {
  const n = Number(book && book.coverRatioMilli);
  return Number.isFinite(n) && n >= 200 && n <= 5000 ? Math.round(n) : 1414;
}
async function generateCoverFromDoc(doc) {
  try {
    const page = await doc.getPage(1);
    const base = page.getViewport({ scale: 1 });
    const ratioMilli = Math.round((base.height / base.width) * 1000);
    const width = 240;
    const viewport = page.getViewport({ scale: width / base.width });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    let cover = canvas.toDataURL("image/jpeg", 0.82);
    if (!isValidCoverDataUrl(cover))
      cover = canvas.toDataURL("image/jpeg", 0.6);
    if (!isValidCoverDataUrl(cover)) return null;
    return { cover, coverRatioMilli: ratioMilli };
  } catch (e) { return null; }
}
async function cacheCover(identity, info) {
  if (!identity || !info || !isValidCoverDataUrl(info.cover)) return;
  coverCache.set(identity, info);
  try {
    const bytes = new TextEncoder().encode(
      JSON.stringify(info));
    await bookCacheStore().put({
      key: `cover:${identity}`,
      bytes: bytes.buffer.slice(
        bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
      size: bytes.length, lastUsed: Date.now(),
    });
  } catch (e) { /* best effort */ }
}
async function loadCachedCover(identity) {
  if (coverCache.has(identity)) return coverCache.get(identity);
  try {
    const row = await bookCacheStore().get(`cover:${identity}`);
    if (!row || !row.bytes) return null;
    const text = new TextDecoder().decode(
      row.bytes instanceof Uint8Array ? row.bytes : new Uint8Array(row.bytes));
    const info = JSON.parse(text);
    if (!isValidCoverDataUrl(info.cover)) return null;
    const clean = {
      cover: info.cover,
      coverRatioMilli: coverRatioMilliOf(info),
    };
    coverCache.set(identity, clean);
    return clean;
  } catch (e) { return null; }
}
// Public covers: cached copy first; otherwise stream just enough of
// the PDF (range requests through the proxy) to render page 1,
// cache it in IndexedDB, and swap the fallback icon for the cover.
function ensurePublicCovers() {
  for (const book of PUBLIC_BOOKS) {
    const identity = bookIdentityKey({ source: "public", id: book.id });
    if (coverCache.has(identity) || coverAttempts.has(identity)) continue;
    coverAttempts.add(identity);
    (async () => {
      let info = await loadCachedCover(identity);
      if (!info) {
        let doc = null;
        try {
          doc = await openPdfDocumentUrl(
            `/api/book-proxy?url=${encodeURIComponent(book.url)}`);
          info = await generateCoverFromDoc(doc);
          if (info) await cacheCover(identity, info);
        } catch (e) { info = null; }
        if (doc && doc.destroy) doc.destroy().catch(() => {});
      }
      if (info && shelfTab === "public") renderBooks();
    })();
  }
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
  // Account switch / logout: the previous account's private PDFs
  // leave memory AND IndexedDB. Public books may stay cached.
  // (First auth callback: lastBooksUid is "", nothing is cleared,
  // so a returning user's cache survives a plain reload.)
  const currentUid = (deps && deps.getUser() && deps.getUser().uid) || "";
  if (lastBooksUid && lastBooksUid !== currentUid)
    clearPrivateBookCache(lastBooksUid);
  lastBooksUid = currentUid;
  for (const [key, entry] of [...pdfCache.entries()]) {
    if (!key.startsWith("public:")) {
      pdfCache.delete(key);
      if (entry.doc && entry.doc.destroy) entry.doc.destroy().catch(() => {});
    }
  }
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

function bookCardHtml({ cover, coverThumb = "", coverRatioMilli = 1414,
    title, meta, lastPage, actions, menu = "", extra = "" }) {
  const thumb = isValidCoverDataUrl(coverThumb)
    ? `<div class="book-cover has-thumb" aria-hidden="true"
        style="aspect-ratio: 1000 / ${coverRatioMilliOf({ coverRatioMilli })}">
        <img src="${coverThumb}" alt="" loading="lazy"></div>`
    : `<div class="book-cover" aria-hidden="true"><span>${esc(cover)}</span></div>`;
  return `<article class="book-card book-row">
    ${thumb}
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
  shelf.innerHTML = `<div class="books-list">${PUBLIC_BOOKS.map((b) => {
    const cached = coverCache.get(
      bookIdentityKey({ source: "public", id: b.id }));
    return bookCardHtml({
      cover: b.cover || "📕",
      coverThumb: cached ? cached.cover : "",
      coverRatioMilli: cached ? cached.coverRatioMilli : 1414,
      title: b.title,
      meta: esc(b.author || ""),
      lastPage: lastPageOf(`public:${b.id}`),
      actions: `<button class="btn btn-primary btn-small" type="button"
        data-read-public="${esc(b.id)}">📖 পড়ো</button>`,
    });
  }).join("")}</div>`;
  ensurePublicCovers();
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
  lastBooksUid = user.uid;
  ensureSharedStatus(user);
  const shared = sharedReady(user);
  if (shared) loadFriends(user);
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
  const identity = bookIdentityKey({
    source: b.source === "shared" ? "shared" : "firebase",
    uid: (deps.getUser() || {}).uid || "", id: b.id, hash: b.hash,
  });
  const cachedCover = coverCache.get(identity);
  return bookCardHtml({
    cover: "📕",
    coverThumb: b.cover || (cachedCover ? cachedCover.cover : ""),
    coverRatioMilli: b.coverRatioMilli ||
      (cachedCover ? cachedCover.coverRatioMilli : 1414),
    title: b.title, meta,
    lastPage: lastPageOf(bookIdentityKey({
      source: b.source === "shared" ? "shared" : "firebase",
      uid: (deps.getUser() || {}).uid || "", id: b.id, hash: b.hash,
    })) || lastPageOf(b.id),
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
      evictCachedBook(bookIdentityKey({
        source: book.source === "shared" ? "shared" : "firebase",
        uid: user.uid, id: book.id, hash: book.hash,
      }));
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
  let parsedDoc = null;
  uploading = state;
  renderBooks();
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (state.cancelled) throw new Error("upload_cancelled");
    // Parse first: a corrupt/non-PDF file is refused before upload,
    // and we learn the page count for the shelf card.
    let pages = 0;
    try {
      parsedDoc = await openPdfDocument(bytes);
      pages = parsedDoc.numPages;
    } catch (e) {
      if (state.cancelled) throw new Error("upload_cancelled");
      shelfError = "এই PDF-টা পড়া গেল না। ফাইলটা ঠিক আছে কিনা দেখে আবার চেষ্টা করো।";
      uploading = null; renderBooks(); return;
    }
    if (state.cancelled) throw new Error("upload_cancelled");
    const coverInfo = parsedDoc
      ? await generateCoverFromDoc(parsedDoc) : null;
    if (uploadDest === "shared") {
      if (!sharedReady(user)) {
        shelfError = "Shared বই এখনো চালু হয়নি। একটু পরে আবার চেষ্টা করো।";
        if (parsedDoc && parsedDoc.destroy) parsedDoc.destroy().catch(() => {});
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
            ...(coverInfo || {}),
          });
        }
      } catch (e) { /* best effort */ }
      const shelfCover = (result.deduped && meta.cover)
        ? { cover: meta.cover, coverRatioMilli: coverRatioMilliOf(meta) }
        : coverInfo;
      await putShelfBook(user.uid, result.hash, {
        title: shelfTitle, size: shelfSize, pages: shelfPages,
        via: "upload", addedAt: now, ...(shelfCover || {}),
      });
      if (!deps.getUser() || deps.getUser().uid !== user.uid) return;
      uploading = null;
      const saved = sharedBookShape({
        hash: result.hash, title: shelfTitle, size: shelfSize,
        pages: shelfPages, via: "upload", addedAt: now,
        ...(shelfCover || {}),
      });
      if (shelfCover) cacheCover(bookIdentityKey({
        source: "shared", uid: user.uid, hash: result.hash,
      }), shelfCover);
      if (myBooks && myBooksOwner === user.uid)
        myBooks = [saved, ...myBooks.filter((b) => b.id !== saved.id)];
      // Seed the caches with the bytes already in hand: the first
      // open of this just-uploaded book is instant, no download.
      seedBookCache(bookIdentityKey({
        source: "shared", uid: user.uid, hash: result.hash,
      }), bytes, parsedDoc);
      parsedDoc = null;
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
      addedAt: Date.now(), ...(coverInfo || {}),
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
    seedBookCache(bookIdentityKey({
      source: "firebase", uid: user.uid, id: bookId,
    }), bytes, parsedDoc);
    if (coverInfo) cacheCover(bookIdentityKey({
      source: "firebase", uid: user.uid, id: bookId,
    }), coverInfo);
    parsedDoc = null;
    if (myBooks && myBooksOwner === user.uid) myBooks = [saved, ...myBooks];
    deps.showToast(`“${title}” তোমার বইয়ে যোগ হয়েছে 📖`);
    renderBooks();
  } catch (e) {
    uploading = null;
    if (parsedDoc && parsedDoc.destroy) parsedDoc.destroy().catch(() => {});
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
    cover: isValidCoverDataUrl(entry.cover) ? entry.cover : "",
    coverRatioMilli: coverRatioMilliOf(entry),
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
    ${username ? `<div class="friend-my-username">
      <span class="friend-my-username-label">তোমার username:</span>
      <code class="friend-username-chip">@${esc(username)}</code>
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
    ...(isValidCoverDataUrl(book.cover)
      ? { cover: book.cover, coverRatioMilli: coverRatioMilliOf(book) }
      : {}),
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
    fromName: displayName().slice(0, 40),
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
  shelf.querySelectorAll("[data-request-accept]").forEach((btn) =>
    btn.addEventListener("click", () => friendAction(user, async () => {
      const req = friendsState.requests
        .find((r) => r.id === btn.dataset.requestAccept);
      if (!req) return;
      const now = Date.now();
      // Both sides, so the book picker works for each of us.
      await putFriend(user.uid, req.fromUid,
        { name: req.fromName || "বন্ধু",
          username: req.fromUsername || "", addedAt: now });
      await putFriend(req.fromUid, user.uid,
        { name: displayName().slice(0, 40),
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
        ...(isValidCoverDataUrl(share.cover)
          ? { cover: share.cover,
              coverRatioMilli: coverRatioMilliOf(share) }
          : isValidCoverDataUrl(meta && meta.cover)
            ? { cover: meta.cover,
                coverRatioMilli: coverRatioMilliOf(meta) }
            : {}),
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
  open: false, key: "", cacheKey: "", title: "", doc: null,
  total: 0, page: 1, session: 0,
  flipping: false, renderSeq: 0, pageCache: new Map(),
  savedScrollY: 0, ownerUid: "",
  zoom: { scale: 1, x: 0, y: 0 }, geo: null, renderedQuality: 0,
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

async function fetchBookBytes(url, onProgress) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("book_fetch_failed");
  const total = Number(res.headers.get("content-length")) || 0;
  if (!res.body || !res.body.getReader) {
    const buf = new Uint8Array(await res.arrayBuffer());
    if (onProgress) onProgress(100);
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
    if (onProgress) onProgress(total ? Math.round((got / total) * 100) : 50);
  }
  const out = new Uint8Array(got);
  let at = 0;
  for (const c of chunks) { out.set(c, at); at += c.length; }
  return out;
}

async function openPublicBook(book) {
  const identity = bookIdentityKey({ source: "public", id: book.id });
  // Same-origin proxy for allowlisted free-book hosts (no CORS
  // header on goethe.de, so PDF.js cannot fetch it directly). The
  // proxy forwards Range requests, so PDF.js streams the book.
  const proxyUrl = `/api/book-proxy?url=${encodeURIComponent(book.url)}`;
  await openReader({
    key: identity, title: book.title,
    loadUrl: async () => proxyUrl,
    loadBytes: async (onProgress) => fetchBookBytes(proxyUrl, onProgress),
  });
}

async function openMyBook(user, book) {
  lastBooksUid = user.uid;
  const identity = bookIdentityKey({
    source: book.source === "shared" ? "shared" : "firebase",
    uid: user.uid, id: book.id, hash: book.hash,
  });
  await openReader({
    key: identity, legacyKey: book.id, title: book.title,
    ownerUid: user.uid,
    // Shared books stream by byte range from the presigned URL;
    // Firebase-chunk books assemble from Firestore as before.
    loadUrl: book.source === "shared" ? async () => {
      const presigned = await sharedBooksClient().presignDownload(book.hash);
      if (!presigned || !presigned.url)
        throw new Error("download_failed");
      return presigned.url;
    } : null,
    loadBytes: async (onProgress) => {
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
      const patch = {};
      if (book.pages !== doc.numPages) {
        book.pages = doc.numPages;
        patch.pages = doc.numPages;
      }
      if (!isValidCoverDataUrl(book.cover)) {
        // Existing book without a cover: make one now that the
        // document is open, store it with the meta/shelf entry.
        const info = await generateCoverFromDoc(doc);
        if (info) {
          book.cover = info.cover;
          book.coverRatioMilli = info.coverRatioMilli;
          Object.assign(patch, info);
          cacheCover(identity, info);
        }
      } else {
        cacheCover(identity, {
          cover: book.cover, coverRatioMilli: coverRatioMilliOf(book),
        });
      }
      if (Object.keys(patch).length) {
        if (book.source === "shared") {
          updateShelfBook(user.uid, book.hash, patch).catch(() => {});
        } else {
          updateBookMeta(user.uid, book.id, patch).catch(() => {});
        }
        if (shelfTab === "mine") renderBooks();
      }
    },
  });
}

// Flipbook dressing around the page slots: page-edge stacks (left
// grows / right thins with progress) and bottom corner curl hints
// that lift on desktop hover. Absolute-positioned, pointer-events
// none — gestures stay on the stage. Called after every
// replaceChildren of the spread (skeleton, render, flip scene).
function decorateBook(book, pages) {
  if (!book) return;
  const stack = stackThickness(reader.page, reader.total || 1);
  book.style.setProperty("--stack-left", `${stack.left}px`);
  book.style.setProperty("--stack-right", `${stack.right}px`);
  book.classList.toggle("is-cover",
    book.classList.contains("is-spread") &&
    Array.isArray(pages) && pages.length === 1 && pages[0] === 1);
  for (const cls of ["book-stack book-stack-left",
      "book-stack book-stack-right",
      "book-corner book-corner-prev", "book-corner book-corner-next"]) {
    const el = document.createElement("div");
    el.className = cls;
    el.setAttribute("aria-hidden", "true");
    book.appendChild(el);
  }
}

// Smooth skeleton in place of the previous book's pages, so opening
// a book never flashes the last book (the reported wrong-book bug)
// and never looks like a blank reload.
function showReaderSkeleton() {
  const { book, stage } = readerEls();
  if (!book) return;
  const spread = isSpread();
  const availW = Math.max(240, (stage ? stage.clientWidth : 640) - 44);
  const availH = Math.max(240, (stage ? stage.clientHeight : 800) - 40);
  let pageW = spread ? availW / 2 : availW;
  let pageH = pageW * 1.414;
  if (pageH > availH) { pageH = availH; pageW = pageH / 1.414; }
  book.className = `book-spread${spread ? " is-spread" : " is-single"}`;
  book.style.transform = "";
  book.setAttribute("aria-busy", "true");
  const slot = (side) => {
    const el = document.createElement("div");
    el.className = `book-page-slot book-page-${side} book-page-skeleton`;
    el.style.width = `${Math.floor(pageW)}px`;
    el.style.height = `${Math.floor(pageH)}px`;
    return el;
  };
  book.replaceChildren(...(spread
    ? [slot("left"), slot("right")] : [slot("single")]));
  decorateBook(book, spread ? [1] : [reader.page || 1]);
}

function readerStillCurrent(session, identity) {
  return reader.open && reader.session === session &&
    reader.cacheKey === identity;
}
function staleReaderError() {
  const e = new Error("stale_reader");
  e.code = "stale_reader";
  return e;
}

// After a streamed open, cache the complete bytes in the
// background (PDF.js auto-fetch already pulled them in; getData
// reuses those ranges, no second download) so the next open is
// served from IndexedDB with no network at all.
function scheduleCacheStreamedBook(identity, doc) {
  const run = async () => {
    try {
      if (!doc || typeof doc.getData !== "function") return;
      const data = await doc.getData();
      const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
      const entry = pdfCache.get(identity);
      if (entry && entry.identity === identity && !entry.bytes)
        entry.bytes = bytes;
      await storeBookBytes(identity, bytes);
    } catch (e) { /* cache is best-effort */ }
  };
  if (typeof requestIdleCallback === "function")
    requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 800);
}

async function openReader({ key, legacyKey = "", title, loadBytes,
    loadUrl = null, onOpened, ownerUid = "" }) {
  const { overlay, title: titleEl } = readerEls();
  if (!overlay) return;
  const identity = key; // full identity, see bookIdentityKey
  const session = ++reader.session;
  reader.renderSeq += 1;
  reader.savedScrollY = window.scrollY;
  reader.open = true;
  reader.key = identity;
  reader.cacheKey = identity;
  reader.title = title;
  reader.ownerUid = ownerUid;
  reader.doc = null;
  reader.total = 0;
  reader.page = lastPageOf(identity) || lastPageOf(legacyKey) || 1;
  reader.flipping = false;
  reader.zoom = { scale: 1, x: 0, y: 0 };
  reader.geo = null;
  reader.renderedQuality = 0;
  clearTimeout(sharpTimer);
  reader.pageCache.clear();
  clearTimeout(prefetchTimer);
  titleEl.textContent = title;
  // Clear the previous book BEFORE showing the overlay.
  showReaderSkeleton();
  overlay.classList.remove("hidden");
  document.body.classList.add("book-reader-open");
  setReaderStatus("বইটা খোলা হচ্ছে…", 2);
  updateReaderControls();
  const progress = (pct) => {
    if (readerStillCurrent(session, identity))
      setReaderStatus("বইটা আনা হচ্ছে…", Math.max(2, Math.min(99, pct)));
  };
  try {
    let entry = pdfCache.get(identity);
    if (entry && entry.identity !== identity) entry = null;
    if (entry && entry.doc) {
      rememberPdfInMemory(identity, entry.bytes, entry.doc); // LRU touch
    } else {
      let bytes = entry && entry.bytes ? entry.bytes : null;
      let doc = null;
      let streamed = false;
      if (!bytes) {
        // IndexedDB first: a reopened book needs no network.
        bytes = await cachedBookBytes(identity);
        if (!readerStillCurrent(session, identity)) return;
        if (bytes) setReaderStatus("বইটা খোলা হচ্ছে…", 60);
      }
      if (bytes) {
        try {
          doc = await openPdfDocument(bytes);
        } catch (e) {
          // Corrupt cache entry: drop it and fetch fresh below.
          bytes = null;
          evictCachedBook(identity);
        }
        if (!readerStillCurrent(session, identity)) {
          if (doc && doc.destroy) doc.destroy().catch(() => {});
          return;
        }
      }
      if (!doc && loadUrl) {
        try {
          const url = await loadUrl();
          if (!readerStillCurrent(session, identity)) return;
          doc = await openPdfDocumentUrl(url, progress);
          streamed = true;
        } catch (e) {
          if (!readerStillCurrent(session, identity)) return;
          if (e && e.code === "not_allowed") throw e;
          doc = null; // range/CORS hiccup: fall back to full bytes
        }
        if (!readerStillCurrent(session, identity)) {
          if (doc && doc.destroy) doc.destroy().catch(() => {});
          return;
        }
      }
      if (!doc) {
        bytes = await loadBytes(progress);
        if (!readerStillCurrent(session, identity)) return;
        doc = await openPdfDocument(bytes);
        if (!readerStillCurrent(session, identity)) {
          if (doc && doc.destroy) doc.destroy().catch(() => {});
          return;
        }
        storeBookBytes(identity, bytes); // background, next open instant
      }
      entry = { identity, bytes, doc };
      rememberPdfInMemory(identity, bytes, doc);
      if (streamed) scheduleCacheStreamedBook(identity, doc);
    }
    if (!readerStillCurrent(session, identity)) return;
    reader.doc = entry.doc;
    reader.total = entry.doc.numPages;
    reader.page = Math.max(1, Math.min(reader.total, reader.page));
    setReaderStatus("", null);
    if (onOpened) onOpened(entry.doc);
    await renderSpread(reader.page);
    if (!readerStillCurrent(session, identity)) return;
    updateReaderControls();
  } catch (e) {
    if (!readerStillCurrent(session, identity)) return;
    if (e && e.code === "stale_reader") return;
    setReaderStatus(
      e && e.code === "not_allowed"
          ? "এই বইটা পড়ার অনুমতি নেই। বন্ধু আবার share করলে পড়তে পারবে।"
          : "এই বইটা খোলা গেল না। একটু পরে আবার চেষ্টা করো।", null);
  }
}

function closeReader({ instant = false } = {}) {
  const { overlay, book } = readerEls();
  if (!reader.open && (!overlay || overlay.classList.contains("hidden")))
    return;
  if (reader.key && reader.total) rememberPage(reader.key, reader.page);
  reader.session += 1; // in-flight loads/renders become stale
  reader.open = false;
  reader.key = "";
  reader.cacheKey = "";
  reader.title = "";
  reader.ownerUid = "";
  reader.doc = null;
  reader.total = 0;
  reader.page = 1;
  reader.flipping = false;
  reader.zoom = { scale: 1, x: 0, y: 0 };
  reader.geo = null;
  reader.renderedQuality = 0;
  clearTimeout(sharpTimer);
  reader.renderSeq += 1;
  reader.pageCache.clear();
  clearTimeout(prefetchTimer);
  if (book) { book.replaceChildren(); book.removeAttribute("aria-busy"); }
  setReaderStatus("", null);
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (overlay) overlay.classList.add("hidden");
  document.body.classList.remove("book-reader-open");
  // Back to the shelf exactly where the user left it.
  window.scrollTo(0, reader.savedScrollY);
  if (!instant && shelfTab) renderBooks();
}

// Render one PDF page to a canvas sized for the current stage.
// Canvases are cached (small LRU, keyed by book identity) so flips
// can clone them instantly — and a late render from a previous
// book can never land in this book's cache or on its screen.
async function renderPageCanvas(pageNum, pageW, pageH,
    session = reader.session, doc = reader.doc,
    identity = reader.cacheKey, zoom = reader.zoom.scale) {
  if (!doc || !readerStillCurrent(session, identity))
    throw staleReaderError();
  const quality = qualityBucketFor(zoom, window.devicePixelRatio || 1);
  const cacheKey =
    `${identity}|${pageNum}@${Math.round(pageW)}x${Math.round(pageH)}q${quality}`;
  const hit = reader.pageCache.get(cacheKey);
  if (hit) {
    reader.pageCache.delete(cacheKey);
    reader.pageCache.set(cacheKey, hit);
    return hit;
  }
  const page = await doc.getPage(pageNum);
  if (!readerStillCurrent(session, identity)) throw staleReaderError();
  const base = page.getViewport({ scale: 1 });
  // Sharp: canvas pixels = display size x DPR x zoom (capped), so
  // zooming re-renders the PDF itself — never a stretched bitmap.
  const rs = renderScaleFor(pageW, pageH, base.width, base.height,
    zoom, window.devicePixelRatio || 1);
  const viewport = page.getViewport({ scale: rs.scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  canvas.className = "book-page-canvas";
  canvas.dataset.quality = String(quality);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  if (!readerStillCurrent(session, identity)) throw staleReaderError();
  // Drop lower-quality variants of this page; keep the cache small
  // because sharp canvases are big.
  const prefix = `${identity}|${pageNum}@`;
  for (const k of [...reader.pageCache.keys()])
    if (k.startsWith(prefix) && k !== cacheKey)
      reader.pageCache.delete(k);
  reader.pageCache.set(cacheKey, canvas);
  while (reader.pageCache.size > 7)
    reader.pageCache.delete(reader.pageCache.keys().next().value);
  return canvas;
}

function cloneCanvas(src) {
  const c = document.createElement("canvas");
  c.width = src.width; c.height = src.height;
  c.className = src.className;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, 0, 0);
  return c;
}
// Use the cached canvas itself (no copy, no resample) unless the
// same canvas must appear twice in one scene — then clone once.
function canvasNode(src, used) {
  if (!src) return null;
  if (used && used.has(src)) return cloneCanvas(src);
  if (used) used.add(src);
  return src;
}

// Page box geometry for the stage: spread = two pages + spine,
// single = one page. Keeps the book's own aspect ratio, taken from
// the page being opened (not always page 1, which a streamed book
// may not have fetched yet when resuming mid-book).
async function pageGeometry(pageNum = reader.page,
    session = reader.session, doc = reader.doc,
    identity = reader.cacheKey) {
  const { stage } = readerEls();
  const page = await doc.getPage(
    Math.max(1, Math.min(doc.numPages, pageNum || 1)));
  if (!readerStillCurrent(session, identity)) throw staleReaderError();
  const vp = page.getViewport({ scale: 1 });
  const ratio = vp.height / vp.width;
  const availW = Math.max(240, stage.clientWidth - 44);
  const availH = Math.max(240, stage.clientHeight - 40);
  const spread = isSpread();
  let pageW = spread ? availW / 2 : availW;
  let pageH = pageW * ratio;
  if (pageH > availH) { pageH = availH; pageW = pageH / ratio; }
  return { spread, pageW: Math.floor(pageW), pageH: Math.floor(pageH) };
}

function pageSlot(side, canvas, pageW, pageH, pageNum = 0, used = null) {
  const slot = document.createElement("div");
  slot.className = `book-page-slot book-page-${side}`;
  slot.style.width = `${pageW}px`;
  slot.style.height = `${pageH}px`;
  if (pageNum) slot.dataset.page = String(pageNum);
  if (canvas) slot.appendChild(canvasNode(canvas, used));
  else slot.classList.add("book-page-blank");
  return slot;
}

function spreadFragment(pages, canvases, geo) {
  const frag = document.createDocumentFragment();
  const used = new Set();
  if (!geo.spread) {
    frag.appendChild(pageSlot("single", canvases[0], geo.pageW, geo.pageH,
      pages[0], used));
  } else if (pages.length === 1) {
    // Cover alone on the right, like a real book opening.
    frag.appendChild(pageSlot("left", null, geo.pageW, geo.pageH));
    frag.appendChild(pageSlot("right", canvases[0], geo.pageW, geo.pageH,
      pages[0], used));
  } else {
    frag.appendChild(pageSlot("left", canvases[0], geo.pageW, geo.pageH,
      pages[0], used));
    frag.appendChild(pageSlot("right", canvases[1] || null,
      geo.pageW, geo.pageH, pages[1] || 0, used));
  }
  return frag;
}

async function buildSpread(page, geo, session, doc, identity) {
  const pages = spreadPages(page, doc.numPages, geo.spread);
  const canvases = await Promise.all(pages.map((p) =>
    renderPageCanvas(p, geo.pageW, geo.pageH, session, doc, identity)));
  if (!readerStillCurrent(session, identity)) throw staleReaderError();
  return { frag: spreadFragment(pages, canvases, geo), pages, canvases };
}

async function renderSpread(page) {
  if (!reader.doc) return;
  const session = reader.session;
  const doc = reader.doc;
  const identity = reader.cacheKey;
  const seq = ++reader.renderSeq;
  const current = () => seq === reader.renderSeq &&
    readerStillCurrent(session, identity);
  try {
    const geo = await pageGeometry(page, session, doc, identity);
    if (!current()) return;
    const pages = spreadPages(page, doc.numPages, geo.spread);
    const { book } = readerEls();
    book.className = `book-spread${geo.spread ? " is-spread" : " is-single"}`;
    reader.geo = geo;
    reader.page = spreadStart(page, doc.numPages, geo.spread);
    // Progressive: first page on screen as soon as it renders,
    // the facing page fills in right after (skeleton until then).
    const first = await renderPageCanvas(
      pages[0], geo.pageW, geo.pageH, session, doc, identity);
    if (!current()) return;
    if (pages.length === 2) {
      const frag = spreadFragment(pages, [first, null], geo);
      frag.children[1].classList.add("book-page-skeleton");
      frag.children[1].classList.remove("book-page-blank");
      book.replaceChildren(frag);
      decorateBook(book, pages);
      book.removeAttribute("aria-busy");
      applyZoom();
      updateReaderControls();
    }
    const { frag } = await buildSpread(page, geo, session, doc, identity);
    if (!current()) return;
    book.replaceChildren(frag);
    decorateBook(book, pages);
    book.removeAttribute("aria-busy");
    reader.renderedQuality = qualityBucketFor(reader.zoom.scale,
      window.devicePixelRatio || 1);
    applyZoom();
    rememberPage(reader.key, reader.page);
    updateReaderControls();
    prefetchNeighbors(geo);
  } catch (e) {
    if (e && e.code === "stale_reader") return;
    throw e;
  }
}

// Neighbour pages render in idle time so a drag/flip never waits on
// PDF.js mid-gesture (the old mid-flip stick).
let prefetchTimer = null;
function prefetchNeighbors(geo) {
  clearTimeout(prefetchTimer);
  const session = reader.session;
  const doc = reader.doc;
  const identity = reader.cacheKey;
  const atPage = reader.page;
  prefetchTimer = setTimeout(() => {
    if (!readerStillCurrent(session, identity) || reader.flipping ||
        reader.page !== atPage) return;
    const next = nextSpreadPage(atPage, reader.total, geo.spread);
    const prev = prevSpreadPage(atPage, reader.total, geo.spread);
    const pages = [...new Set([
      ...spreadPages(next, reader.total, geo.spread),
      ...spreadPages(prev, reader.total, geo.spread),
    ])];
    for (const p of pages)
      renderPageCanvas(p, geo.pageW, geo.pageH, session, doc, identity)
        .catch(() => {});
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
  scheduleSharpRerender();
}
function resetZoom() {
  reader.zoom = { scale: 1, x: 0, y: 0 };
  applyZoom();
}
// After zoom settles, re-render the visible pages at the zoomed
// resolution and swap the canvases in place (no skeleton, no jump),
// then prefetch neighbours at the same sharpness. Debounced, so a
// pinch only triggers one re-render when the fingers pause/stop.
let sharpTimer = null;
function scheduleSharpRerender() {
  clearTimeout(sharpTimer);
  sharpTimer = setTimeout(refreshVisibleSharp, 190);
}
async function refreshVisibleSharp() {
  if (!reader.open || !reader.doc || reader.flipping || !reader.geo)
    return;
  const quality = qualityBucketFor(reader.zoom.scale,
    window.devicePixelRatio || 1);
  if (quality <= reader.renderedQuality) return;
  const session = reader.session;
  const doc = reader.doc;
  const identity = reader.cacheKey;
  const geo = reader.geo;
  const atPage = reader.page;
  const zoom = reader.zoom.scale;
  const pages = spreadPages(atPage, reader.total, geo.spread);
  let canvases;
  try {
    canvases = await Promise.all(pages.map((pg) =>
      renderPageCanvas(pg, geo.pageW, geo.pageH, session, doc,
        identity, zoom)));
  } catch (e) { return; }
  if (!readerStillCurrent(session, identity) || reader.page !== atPage ||
      reader.flipping)
    return;
  const { book } = readerEls();
  if (!book) return;
  const used = new Set();
  pages.forEach((pg, i) => {
    const slot = book.querySelector(
      `.book-page-slot[data-page="${pg}"]`);
    if (!slot) return;
    slot.replaceChildren(canvasNode(canvases[i], used));
    slot.classList.remove("book-page-skeleton", "book-page-blank");
  });
  reader.renderedQuality = quality;
  prefetchNeighbors(geo);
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
  const { book } = readerEls();
  if (book) {
    const stack = stackThickness(reader.page, reader.total);
    book.style.setProperty("--stack-left", `${stack.left}px`);
    book.style.setProperty("--stack-right", `${stack.right}px`);
  }
}

// Real page curl (FlipHTML5 feel): the turning sheet is NOT a rigid
// rotateY board. Grabbing a corner/edge point G and dragging it to
// pointer P folds the paper along the perpendicular bisector of
// G->P (foldGeometry): the flat front is clipped to the spine side
// of the fold, the folded part shows the sheet's backside reflected
// across the fold (grabbed corner lands exactly under the finger),
// the page underneath is revealed where paper lifted, and a soft
// shadow + highlight ride the fold line. All pages are rendered
// (sharp, at current zoom) before the gesture, so no PDF work
// happens mid-curl.
async function buildFlipScene(target, direction, grabRelY = 1) {
  const session = reader.session;
  const doc = reader.doc;
  const identity = reader.cacheKey;
  let geo;
  try {
    geo = await pageGeometry(reader.page, session, doc, identity);
  } catch (e) {
    if (e && e.code === "stale_reader") return null;
    throw e;
  }
  const from = reader.page;
  const fromPages = spreadPages(from, reader.total, geo.spread);
  const toPages = spreadPages(target, reader.total, geo.spread);
  const needed = [...new Set([...fromPages, ...toPages])];
  const rendered = {};
  try {
    await Promise.all(needed.map(async (p) => {
      rendered[p] = await renderPageCanvas(
        p, geo.pageW, geo.pageH, session, doc, identity);
    }));
  } catch (e) {
    if (e && e.code === "stale_reader") return null;
    throw e;
  }
  if (!readerStillCurrent(session, identity)) return null;
  const { book } = readerEls();
  const under = document.createDocumentFragment();
  const used = new Set();
  let leafFront, leafBack, leafSide, backIsShowThrough = false;
  if (!geo.spread) {
    // Mobile single page: peel the current page away (either
    // direction) revealing the target underneath; the flap shows
    // the backside of the same sheet (faint show-through).
    under.appendChild(pageSlot("single", rendered[target],
      geo.pageW, geo.pageH, target, used));
    leafFront = rendered[from];
    leafBack = rendered[from];
    backIsShowThrough = true;
    leafSide = "single";
  } else if (direction > 0) {
    const oldRight = fromPages[fromPages.length - 1];
    const newLeft = toPages[0];
    const newRight = toPages[1];
    under.appendChild(pageSlot("left",
      fromPages.length === 2 ? rendered[fromPages[0]] : null,
      geo.pageW, geo.pageH, fromPages.length === 2 ? fromPages[0] : 0,
      used));
    under.appendChild(pageSlot("right",
      newRight ? rendered[newRight] : null, geo.pageW, geo.pageH,
      newRight || 0, used));
    leafFront = rendered[oldRight];
    leafBack = rendered[newLeft];
    leafSide = "right";
  } else {
    const oldLeft = fromPages[0];
    const newRight = toPages[toPages.length - 1];
    under.appendChild(pageSlot("left",
      toPages.length === 2 ? rendered[toPages[0]] : null,
      geo.pageW, geo.pageH, toPages.length === 2 ? toPages[0] : 0,
      used));
    under.appendChild(pageSlot("right",
      fromPages.length === 2 ? rendered[fromPages[1]] : null,
      geo.pageW, geo.pageH, fromPages.length === 2 ? fromPages[1] : 0,
      used));
    leafFront = rendered[oldLeft];
    leafBack = rendered[newRight];
    leafSide = "left";
  }
  book.className = `book-spread${geo.spread ? " is-spread" : " is-single"}`;
  book.replaceChildren(under);
  decorateBook(book, fromPages);
  reader.geo = geo;
  applyZoom();
  const leaf = document.createElement("div");
  leaf.className = `book-leaf book-curl book-leaf-${leafSide} ${
    direction > 0 ? "flip-next" : "flip-prev"}`;
  leaf.style.width = `${geo.pageW}px`;
  leaf.style.height = `${geo.pageH}px`;
  leaf.setAttribute("aria-hidden", "true");
  // Cast shadow on the revealed page, clipped to the flap shape
  // (element is 3 page-widths wide so the shadow can paint over
  // the opposite page too; polygon offset by one page width).
  const shadow = document.createElement("div");
  shadow.className = "book-curl-shadow";
  // Flat front of the sheet, clipped at the fold.
  const front = document.createElement("div");
  front.className = "book-curl-front";
  front.appendChild(canvasNode(leafFront, used));
  const frontShade = document.createElement("div");
  frontShade.className = "book-curl-front-shade";
  front.appendChild(frontShade);
  // Folded flap: backside content pre-mirrored horizontally (back
  // page x runs opposite the sheet), whole flap reflected across
  // the fold line by matrix — un-mirroring it as it lands.
  const flap = document.createElement("div");
  flap.className = "book-curl-flap";
  const backInner = document.createElement("div");
  backInner.className = "book-curl-back-inner" +
    (backIsShowThrough ? " is-show-through" : "");
  backInner.appendChild(canvasNode(leafBack, used));
  const flapShade = document.createElement("div");
  flapShade.className = "book-curl-flap-shade";
  flap.append(backInner, flapShade);
  // Highlight/shadow ridge exactly on the fold line.
  const foldLine = document.createElement("div");
  foldLine.className = "book-curl-foldline";
  leaf.append(shadow, front, flap, foldLine);
  book.appendChild(leaf);
  // Grab point on the fore-edge (snap to corner near top/bottom),
  // and where it lands when the turn completes (mirrored across
  // the spine: 2 page-widths of travel).
  const relY = Math.max(0, Math.min(1,
    Number.isFinite(Number(grabRelY)) ? Number(grabRelY) : 1));
  const grabY = relY < 0.18 ? 0 : relY > 0.82 ? geo.pageH
    : relY * geo.pageH;
  const grab = direction > 0
    ? { x: geo.pageW, y: grabY } : { x: 0, y: grabY };
  const final = direction > 0
    ? { x: -geo.pageW, y: grabY } : { x: geo.pageW * 2, y: grabY };
  const scene = {
    leaf, front, frontShade, flap, flapShade, shadow, foldLine,
    geo, rendered, from, target, direction, session, identity,
    grab, final, pointer: { ...grab }, progress: 0,
  };
  setCurlPointer(scene, grab);
  return scene;
}

// Position the fold for pointer P (leaf-local px). Clip-paths and
// the flap reflection matrix only — no layout, no PDF work.
function setCurlPointer(scene, pointer) {
  const { pageW: W, pageH: H } = scene.geo;
  const P = {
    x: scene.direction > 0
      ? Math.max(scene.final.x, Math.min(scene.grab.x, pointer.x))
      : Math.min(scene.final.x, Math.max(scene.grab.x, pointer.x)),
    y: Math.max(-H * 0.25, Math.min(H * 1.25, pointer.y)),
  };
  scene.pointer = P;
  const travel = Math.abs(scene.final.x - scene.grab.x) || 1;
  scene.progress = Math.max(0, Math.min(1,
    Math.abs(P.x - scene.grab.x) / travel));
  const g = foldGeometry(W, H, scene.grab, P);
  scene.fold = g;
  scene.front.style.clipPath = polygonCss(g.front);
  if (!g.folded || !g.flap.length) {
    scene.flap.style.display = "none";
    scene.shadow.style.opacity = "0";
    scene.foldLine.style.opacity = "0";
    scene.frontShade.style.opacity = "0";
    return;
  }
  scene.flap.style.display = "";
  scene.flap.style.clipPath = polygonCss(g.foldedRegion);
  const m = g.matrix;
  scene.flap.style.transform =
    `matrix(${m[0].toFixed(5)}, ${m[1].toFixed(5)}, ` +
    `${m[2].toFixed(5)}, ${m[3].toFixed(5)}, ` +
    `${m[4].toFixed(2)}, ${m[5].toFixed(2)})`;
  // Shading: flap darkest at the fold, brightening toward the
  // grabbed corner; front darkens as it approaches the fold.
  const toCorner = gradientAngleDeg(-g.normal.x, -g.normal.y);
  const toFold = gradientAngleDeg(g.normal.x, g.normal.y);
  scene.flapShade.style.background =
    `linear-gradient(${toCorner.toFixed(1)}deg, ` +
    "rgba(46,36,12,.42) 0%, rgba(46,36,12,.12) 34%, " +
    "rgba(255,255,255,.16) 72%, rgba(46,36,12,.20) 100%)";
  scene.frontShade.style.background =
    `linear-gradient(${toFold.toFixed(1)}deg, ` +
    "transparent 55%, rgba(46,36,12,.10) 82%, rgba(46,36,12,.34) 100%)";
  scene.frontShade.style.opacity = "1";
  // Shadow cast by the flap onto the page underneath.
  scene.shadow.style.clipPath = polygonCss(g.flap, W);
  scene.shadow.style.background =
    `linear-gradient(${toCorner.toFixed(1)}deg, ` +
    "rgba(24,18,4,.38) 0%, rgba(24,18,4,.14) 55%, transparent 100%)";
  scene.shadow.style.opacity =
    String(Math.min(1, scene.progress * 3) * 0.9);
  // Fold ridge line along the fold segment.
  if (g.segment) {
    const [p1, p2] = g.segment;
    const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180 / Math.PI;
    scene.foldLine.style.width = `${len.toFixed(1)}px`;
    scene.foldLine.style.transform =
      `translate(${p1.x.toFixed(1)}px, ${p1.y.toFixed(1)}px) ` +
      `rotate(${ang.toFixed(2)}deg)`;
    scene.foldLine.style.opacity = "1";
  } else {
    scene.foldLine.style.opacity = "0";
  }
}

// rAF tween of the grabbed point toward `to` (complete = final,
// spring-back = grab), with a slight arc so the corner lifts
// like real paper instead of sliding in a straight line.
function animateCurl(scene, to, duration) {
  return new Promise((resolve) => {
    const fromP = { ...scene.pointer };
    if (duration <= 0 ||
        (fromP.x === to.x && fromP.y === to.y)) {
      setCurlPointer(scene, to);
      resolve();
      return;
    }
    const start = performance.now();
    const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const arc = Math.min(46, scene.geo.pageH * 0.06) *
      (scene.grab.y > scene.geo.pageH / 2 ? -1 : 1);
    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const e = ease(t);
      setCurlPointer(scene, {
        x: fromP.x + (to.x - fromP.x) * e,
        y: fromP.y + (to.y - fromP.y) * e +
          Math.sin(Math.PI * t) * arc * (1 - Math.abs(to.y - fromP.y) /
            (scene.geo.pageH || 1)),
      });
      if (t < 1 && reader.open && reader.session === scene.session)
        requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
}

async function finishFlip(scene, completed) {
  if (!readerStillCurrent(scene.session, scene.identity)) return;
  reader.page = completed ? scene.target : scene.from;
  await renderSpread(reader.page);
}

async function flipTo(target, direction) {
  if (!reader.doc || reader.flipping || target === reader.page) return;
  if (reducedMotion()) { await renderSpread(target); return; }
  reader.flipping = true;
  updateReaderControls();
  try {
    const scene = await buildFlipScene(target, direction, 1);
    if (!scene) return;
    await animateCurl(scene, scene.final, 680);
    if (!reader.open) return;
    await finishFlip(scene, true);
  } catch (e) {
    if (!e || e.code !== "stale_reader") throw e;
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
    await animateCurl(scene, scene.grab, 240);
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
      grabRelY: (() => {
        const r = els.book.getBoundingClientRect();
        return r.height ? (e.clientY - r.top) / r.height : 0.5;
      })(),
      scene: null, direction: 0, target: reader.page,
    };
  });
  els.stage.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId) || !drag) {
      // Desktop hover: bottom corner lifts like a flipbook inviting
      // a drag. Pure class toggle; the curl hint is CSS.
      if (e.pointerType === "mouse" && reader.open && reader.doc &&
          !reader.flipping && reader.zoom.scale <= 1) {
        const r = els.book.getBoundingClientRect();
        const relX = r.width ? (e.clientX - r.left) / r.width : 0.5;
        const relY = r.height ? (e.clientY - r.top) / r.height : 0;
        const nearBottom = relY > 0.72 && relY < 1.04;
        els.book.classList.toggle("corner-lift-next",
          nearBottom && relX > 0.86 && relX < 1.04 &&
          nextSpreadPage(reader.page, reader.total, isSpread()) !==
            reader.page);
        els.book.classList.toggle("corner-lift-prev",
          nearBottom && relX < 0.14 && relX > -0.04 && reader.page > 1);
      }
      return;
    }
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
      buildFlipScene(d.target, d.direction, d.grabRelY).then((scene) => {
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
        // Corner follows the finger exactly from the grab point.
        setCurlPointer(scene, {
          x: scene.grab.x + (d.lastX - d.startX),
          y: scene.grab.y + (d.lastY - d.startY),
        });
      }).catch(() => {
        reader.flipping = false;
        updateReaderControls();
      });
      return;
    }
    if (drag.mode === "flip" && drag.scene) {
      setCurlPointer(drag.scene, {
        x: drag.scene.grab.x + dx,
        y: drag.scene.grab.y + dy,
      });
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
      await animateCurl(scene, complete ? scene.final : scene.grab,
        Math.max(160, Math.min(520, remaining * 640)));
      if (reader.open) await finishFlip(scene, complete);
      reader.flipping = false;
      updateReaderControls();
      return;
    }
    if (wasDrag.mode === "pinch" || wasDrag.mode === "pan") {
      if (reader.zoom.scale <= 1.02) resetZoom();
      else scheduleSharpRerender();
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
  els.stage.addEventListener("pointerleave", () => {
    els.book.classList.remove("corner-lift-next", "corner-lift-prev");
  });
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

// Small test surface (reader/cache regression tests); not used by UI.
export const __booksTest = {
  openReader, closeReader, seedBookCache, storeBookBytes,
  cachedBookBytes, clearPrivateBookCache, generateCoverFromDoc,
  readerState: () => ({
    open: reader.open, key: reader.key, cacheKey: reader.cacheKey,
    session: reader.session, total: reader.total, page: reader.page,
    pageCacheSize: reader.pageCache.size,
  }),
  setLastBooksUid: (uid) => { lastBooksUid = uid || ""; },
};
