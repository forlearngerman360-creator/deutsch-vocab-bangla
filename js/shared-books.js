// Shared books client (আমার বই -> ☁️ Shared).
//
// One copy of a book is stored for everyone, keyed by the SHA-256 of
// its bytes: uploading a book that is already there uploads nothing,
// the book is simply added to your shelf. Friends can share a book
// with each other by @username (see books.js); reading a shared
// book needs it on your shelf (uploaded by you or shared with you).
//
// Server contract: POST /api/books with a JSON body {action, ...} and
// the signed-in user's Firebase ID token as a Bearer token.
//   status            -> {configured}
//   check-hash {hash} -> {exists, meta|null}
//   upload-init {hash,size}      -> {exists} or {uploadId,...}
//   upload-chunk {hash,size,uploadId,partNumber,subIndex,data}
//                                -> {stored} or {partNumber,etag}
//   upload-complete {hash,size,uploadId,parts} -> {ok,size}
//   upload-abort {hash,uploadId} -> {ok}
//   presign-download {hash}      -> {url,expiresIn} or 403
//   download-range {hash,offset,length} -> PDF bytes (fallback)
// Uploads NEVER go browser -> bucket directly (bucket CORS blocked
// that in practice): ~3 MiB base64 chunks go to our own /api/books,
// which pairs them into >=5 MiB S3 multipart parts server-side.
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

// ---------- Client ----------
// getToken: () -> Promise<Firebase ID token>. fetchFn is injectable
// for tests. Progress callbacks get (doneBytes, totalBytes), updated
// as each chunk is acknowledged by the server.
export function createSharedBooksClient({ getToken, fetchFn, xhrFactory,
    endpoint = (typeof window !== "undefined" && window.dwApi)
      ? window.dwApi("/api/books") : "/api/books" } = {}) {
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

  // POST action returning raw bytes (download-range fallback).
  async function apiBytes(action, payload = {}) {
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
    if (!res.ok) {
      let body = null;
      try { body = await res.json(); } catch (e) { /* empty */ }
      throw errorFor(res.status, body);
    }
    const total = Number(res.headers && res.headers.get &&
      res.headers.get("x-book-total")) || 0;
    return { bytes: new Uint8Array(await res.arrayBuffer()), total };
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

  const CHUNK_BYTES = 3 * 1024 * 1024;
  const PART_BYTES = 6 * 1024 * 1024;

  function bytesToBase64(bytes) {
    let binary = "";
    const step = 0x8000;
    for (let i = 0; i < bytes.length; i += step) {
      binary += String.fromCharCode.apply(
        null, bytes.subarray(i, i + step));
    }
    return btoa(binary);
  }

  // Hash -> check -> (already there: done, nothing uploaded) ->
  // upload-init -> 3 MiB chunks to OUR server (never browser ->
  // bucket, so bucket CORS cannot block a send) -> upload-complete.
  // Each chunk is retried twice; cancel aborts the multipart
  // upload server-side. Returns {hash, size, deduped, meta}.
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
    const init = await api("upload-init", { hash, size });
    if (init && init.exists)
      return { hash, size, deduped: true, meta: found.meta, title, pages };
    const uploadId = init && init.uploadId;
    if (!uploadId) throw new SharedBooksError("upload_failed");
    const partCount = Math.ceil(size / PART_BYTES);
    const parts = new Array(partCount);
    let done = 0;
    try {
      // 3 parts in parallel (sub-chunks of a part stay sequential:
      // the server pairs them). ~3x upload throughput on BD links.
      let nextPart = 1;
      const uploadPart = async () => {
        while (nextPart <= partCount) {
          const partNumber = nextPart++;
          const partStart = (partNumber - 1) * PART_BYTES;
          const partBytes = Math.min(PART_BYTES, size - partStart);
          const subCount = Math.ceil(partBytes / CHUNK_BYTES);
          let etag = null;
          for (let subIndex = 0; subIndex < subCount; subIndex++) {
            throwIfCancelled(shouldCancel);
            const from = partStart + subIndex * CHUNK_BYTES;
            const chunk = data.subarray(
              from, Math.min(from + CHUNK_BYTES, partStart + partBytes));
            const payload = {
              hash, size, uploadId, partNumber, subIndex,
              data: bytesToBase64(chunk),
            };
            let ack = null;
            let lastError = null;
            for (let attempt = 0; attempt < 3 && !ack; attempt++) {
              try {
                ack = await api("upload-chunk", payload);
              } catch (e) {
                lastError = e;
                if (e && (e.code === "not_allowed" ||
                          e.code === "not_configured")) throw e;
                throwIfCancelled(shouldCancel);
                if (attempt < 2)
                  await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
              }
            }
            if (!ack) throw lastError || new SharedBooksError("upload_failed");
            if (ack.etag) etag = ack.etag;
            done += chunk.byteLength;
            if (onProgress) onProgress(done, size);
          }
          if (!etag) throw new SharedBooksError("upload_failed");
          parts[partNumber - 1] = { partNumber, etag };
        }
      };
      await Promise.all(Array.from(
        { length: Math.min(3, partCount) }, uploadPart));
      throwIfCancelled(shouldCancel);
      const confirmed = await api("upload-complete",
        { hash, size, uploadId, parts });
      return {
        hash, deduped: false, meta: null, title, pages,
        size: (confirmed && confirmed.size) || size,
      };
    } catch (e) {
      // Best-effort cleanup of the half-finished multipart upload.
      try { await api("upload-abort", { hash, uploadId }); } catch (err) {}
      throw e;
    }
  }

  // Presign -> GET the bytes directly; if the bucket fetch itself
  // fails (CORS/network), fall back to server range chunks through
  // /api/books so reading works regardless of bucket CORS. A 403
  // from presign-download means no access: never fall back then.
  async function downloadSharedBook(hash, onProgress) {
    const presigned = await presignDownload(hash);
    if (!presigned || !presigned.url)
      throw new SharedBooksError("download_failed");
    try {
      const res = await doFetch(presigned.url);
      if (!res.ok) throw new SharedBooksError("download_failed", res.status);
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
    } catch (e) {
      console.error("[shared-books] direct download failed, " +
        "using server range fallback:", e && e.code || e);
    }
    // Parallel range fallback: first chunk learns total, rest fly
    // 4-at-a-time with per-chunk retry (server-connect hiccups no
    // longer kill the whole open).
    const RANGE = 3 * 1024 * 1024;
    const fetchRange = async (offset) => {
      let last = null;
      for (let a = 0; a < 3; a++) {
        try {
          return await apiBytes("download-range",
            { hash, offset, length: RANGE });
        } catch (e) {
          last = e;
          if (e && e.code === "not_allowed") throw e;
          if (a < 2) await new Promise((r) =>
            setTimeout(r, 700 * (a + 1)));
        }
      }
      throw last || new SharedBooksError("download_failed");
    };
    const first = await fetchRange(0);
    const total = first.total || first.bytes.byteLength;
    if (!first.bytes.byteLength)
      throw new SharedBooksError("download_failed");
    const out = new Uint8Array(total);
    out.set(first.bytes.subarray(0, total), 0);
    let got = Math.min(first.bytes.byteLength, total);
    if (onProgress) onProgress(got, total);
    const offsets = [];
    for (let o = RANGE; o < total; o += RANGE) offsets.push(o);
    let next = 0;
    const worker = async () => {
      while (next < offsets.length) {
        const offset = offsets[next++];
        const { bytes } = await fetchRange(offset);
        out.set(bytes.subarray(0, total - offset), offset);
        got += Math.min(bytes.byteLength, total - offset);
        if (onProgress) onProgress(got, total);
      }
    };
    await Promise.all(Array.from(
      { length: Math.min(4, offsets.length) }, worker));
    return out;
  }

  return {
    status, checkHash, presignUpload, confirmUpload, presignDownload,
    uploadSharedBook, downloadSharedBook,
  };
}
