// Shared books client (আমার বই -> ☁️ Shared).
//
// One copy of a book is stored for everyone, keyed by the SHA-256 of
// its bytes: uploading a book that is already there uploads nothing,
// the book is simply added to your shelf. Friends can share a book
// with each other by friend code (see books.js); reading a shared
// book needs it on your shelf (uploaded by you or shared with you).
//
// Server contract: POST /api/books with a JSON body {action, ...} and
// the signed-in user's Firebase ID token as a Bearer token.
//   status            -> {configured}
//   check-hash {hash} -> {exists, meta|null}
//   presign-upload {hash,size}   -> {url,key,expiresIn} (client PUTs
//                                   the file bytes to url)
//   confirm-upload {hash,size}   -> {ok,size} or 409
//   presign-download {hash}      -> {url,expiresIn} or 403
// When the server side is not set up yet, status answers
// {configured:false} and every other action answers 503; the UI then
// shows a friendly "শীঘ্রই আসছে" card and nothing else changes.
//
// Errors are SharedBooksError with a .code the UI can turn into a
// friendly Bengali line: not_configured | not_allowed | conflict |
// invalid_hash | upload_failed | download_failed | upload_cancelled |
// network_failed | request_failed.

export class SharedBooksError extends Error {
  constructor(code, status) {
    super(code);
    this.code = code;
    this.status = status || 0;
  }
}

// ---------- Hash ----------
export function isValidHash(hash) {
  return typeof hash === "string" && /^[0-9a-f]{64}$/.test(hash);
}

export async function sha256Hex(bytes) {
  const data = bytes instanceof ArrayBuffer
    ? new Uint8Array(bytes)
    : bytes;
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ---------- Friend codes ----------
// 8 characters, grouped XXXX-XXXX, from an alphabet with no lookalikes
// (no 0/O, 1/I/L) so a code read aloud or copied from a screenshot
// still works.
const FRIEND_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function generateFriendCode() {
  const n = FRIEND_CODE_ALPHABET.length; // 31
  const limit = Math.floor(256 / n) * n; // rejection sampling, no bias
  let out = "";
  while (out.length < 8) {
    const buf = new Uint8Array(16);
    crypto.getRandomValues(buf);
    for (const b of buf) {
      if (b >= limit) continue;
      out += FRIEND_CODE_ALPHABET[b % n];
      if (out.length === 8) break;
    }
  }
  return `${out.slice(0, 4)}-${out.slice(4)}`;
}

// Accept however the user typed it ("abcd efgh", "abcdefgh",
// "ABCD-EFGH") and return the grouped form, or "" when it cannot be
// a friend code at all.
export function normalizeFriendCode(input) {
  const raw = String(input || "").toUpperCase().replace(/[\s-]+/g, "");
  if (raw.length !== 8) return "";
  for (const ch of raw)
    if (!FRIEND_CODE_ALPHABET.includes(ch)) return "";
  return `${raw.slice(0, 4)}-${raw.slice(4)}`;
}

// ---------- Client ----------
// getToken: () -> Promise<Firebase ID token>. fetchFn / xhrFactory
// are injectable for tests; production uses fetch + XMLHttpRequest
// (XHR only for the upload PUT, because fetch cannot report upload
// progress). Progress callbacks get (doneBytes, totalBytes).
export function createSharedBooksClient({ getToken, fetchFn, xhrFactory,
    endpoint = "/api/books" } = {}) {
  const doFetch = fetchFn || ((...args) => fetch(...args));

  function errorFor(status, body) {
    const serverCode = body && typeof body === "object" &&
      typeof (body.error || body.code) === "string"
      ? (body.error || body.code) : "";
    if (status === 503) return new SharedBooksError("not_configured", status);
    if (status === 401 || status === 403)
      return new SharedBooksError("not_allowed", status);
    if (status === 409) return new SharedBooksError("conflict", status);
    if (serverCode) return new SharedBooksError(serverCode, status);
    return new SharedBooksError("request_failed", status);
  }

  async function api(action, payload = {}) {
    let token;
    try {
      token = await getToken();
    } catch (e) {
      throw new SharedBooksError("not_allowed");
    }
    let res;
    try {
      res = await doFetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action, ...payload }),
      });
    } catch (e) {
      throw new SharedBooksError("network_failed");
    }
    let body = null;
    try { body = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) throw errorFor(res.status, body);
    return body || {};
  }

  function requireHash(hash) {
    if (!isValidHash(hash)) throw new SharedBooksError("invalid_hash");
  }
  function throwIfCancelled(shouldCancel) {
    if (shouldCancel && shouldCancel())
      throw new SharedBooksError("upload_cancelled");
  }

  async function status() {
    try {
      const data = await api("status");
      return { configured: Boolean(data && data.configured) };
    } catch (e) {
      if (e && e.code === "not_configured") return { configured: false };
      throw e;
    }
  }

  async function checkHash(hash) {
    requireHash(hash);
    const data = await api("check-hash", { hash });
    return { exists: Boolean(data.exists), meta: data.meta || null };
  }

  async function presignUpload(hash, size) {
    requireHash(hash);
    return api("presign-upload", { hash, size });
  }

  async function confirmUpload(hash, size) {
    requireHash(hash);
    return api("confirm-upload", { hash, size });
  }

  async function presignDownload(hash) {
    requireHash(hash);
    return api("presign-download", { hash });
  }

  // PUT the bytes to the presigned URL. No Authorization header: the
  // URL itself is the permission, and it points at storage, not us.
  function putBytes(url, bytes, onProgress, shouldCancel) {
    const total = bytes.byteLength;
    const Xhr = xhrFactory ||
      (typeof XMLHttpRequest !== "undefined" ? XMLHttpRequest : null);
    if (Xhr) {
      return new Promise((resolve, reject) => {
        const xhr = new Xhr();
        let timer = null;
        const settle = (fn, value) => {
          if (timer) clearInterval(timer);
          fn(value);
        };
        xhr.open("PUT", url);
        xhr.setRequestHeader("Content-Type", "application/pdf");
        if (xhr.upload) {
          xhr.upload.onprogress = (e) => {
            if (onProgress && e.lengthComputable)
              onProgress(e.loaded, e.total || total);
          };
        }
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            if (onProgress) onProgress(total, total);
            settle(resolve);
          } else {
            settle(reject, new SharedBooksError(
              xhr.status === 403 ? "not_allowed" : "upload_failed",
              xhr.status));
          }
        };
        xhr.onerror = () =>
          settle(reject, new SharedBooksError("upload_failed"));
        xhr.onabort = () =>
          settle(reject, new SharedBooksError("upload_cancelled"));
        if (shouldCancel) {
          timer = setInterval(() => {
            if (shouldCancel()) xhr.abort();
          }, 250);
        }
        throwIfCancelled(shouldCancel);
        xhr.send(bytes);
      });
    }
    // Fetch fallback (no upload progress events): report start/end,
    // and honour cancel through an AbortController when available.
    return (async () => {
      throwIfCancelled(shouldCancel);
      if (onProgress) onProgress(0, total);
      const controller = typeof AbortController !== "undefined"
        ? new AbortController() : null;
      const timer = controller && shouldCancel
        ? setInterval(() => {
            if (shouldCancel()) controller.abort();
          }, 250)
        : null;
      let res;
      try {
        res = await doFetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/pdf" },
          body: bytes,
          ...(controller ? { signal: controller.signal } : {}),
        });
      } catch (e) {
        if (shouldCancel && shouldCancel())
          throw new SharedBooksError("upload_cancelled");
        throw new SharedBooksError("upload_failed");
      } finally {
        if (timer) clearInterval(timer);
      }
      if (!res.ok)
        throw new SharedBooksError(
          res.status === 403 ? "not_allowed" : "upload_failed", res.status);
      if (onProgress) onProgress(total, total);
    })();
  }

  // Hash -> check -> (already there: done, nothing uploaded) ->
  // presign -> PUT -> confirm. Returns {hash, size, deduped, meta}
  // where meta is the existing book's meta when deduped.
  async function uploadSharedBook({ file, bytes, title, pages,
      onProgress, shouldCancel } = {}) {
    const data = bytes
      ? (bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : bytes)
      : new Uint8Array(await file.arrayBuffer());
    const size = data.byteLength;
    throwIfCancelled(shouldCancel);
    const hash = await sha256Hex(data);
    throwIfCancelled(shouldCancel);
    const found = await checkHash(hash);
    throwIfCancelled(shouldCancel);
    if (found.exists)
      return { hash, size, deduped: true, meta: found.meta, title, pages };
    const presigned = await presignUpload(hash, size);
    if (!presigned || !presigned.url)
      throw new SharedBooksError("upload_failed");
    await putBytes(presigned.url, data, onProgress, shouldCancel);
    throwIfCancelled(shouldCancel);
    const confirmed = await confirmUpload(hash, size);
    return {
      hash, deduped: false, meta: null, title, pages,
      size: (confirmed && confirmed.size) || size,
      key: presigned.key || "",
    };
  }

  // Presign -> GET the bytes (streamed, with progress when the
  // browser exposes a readable body). Returns a Uint8Array.
  async function downloadSharedBook(hash, onProgress) {
    const presigned = await presignDownload(hash);
    if (!presigned || !presigned.url)
      throw new SharedBooksError("download_failed");
    let res;
    try {
      res = await doFetch(presigned.url);
    } catch (e) {
      throw new SharedBooksError("download_failed");
    }
    if (!res.ok)
      throw new SharedBooksError(
        res.status === 403 ? "not_allowed" : "download_failed", res.status);
    const total = Number(
      res.headers && res.headers.get &&
      res.headers.get("content-length")) || 0;
    if (!res.body || !res.body.getReader) {
      const buf = new Uint8Array(await res.arrayBuffer());
      if (onProgress) onProgress(buf.byteLength, buf.byteLength);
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
      if (onProgress) onProgress(got, total);
    }
    const out = new Uint8Array(got);
    let at = 0;
    for (const c of chunks) { out.set(c, at); at += c.length; }
    return out;
  }

  return {
    status, checkHash, presignUpload, confirmUpload, presignDownload,
    uploadSharedBook, downloadSharedBook,
  };
}
