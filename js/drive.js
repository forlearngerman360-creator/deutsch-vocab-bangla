// Google Drive storage for the user's OWN private books (আমার বই).
//
// Scope is drive.file ONLY: the app can see and touch just the files
// it created itself (the "Deutsch Wortschatz বই" folder and the PDFs
// uploaded into it) — never the rest of the user's Drive. The OAuth
// access token lives in memory only (see books.js); it is never
// written to Firestore, localStorage or anywhere else. When it
// expires (~1 hour) the user simply taps connect again.
//
// Books downloaded from Drive are read in our own PDF.js flip reader,
// never in Google Drive's reader.

export const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
export const DRIVE_FOLDER_NAME = "Deutsch Wortschatz বই";

const API = "https://www.googleapis.com/drive/v3";
const UPLOAD_API = "https://www.googleapis.com/upload/drive/v3";
// Resumable-upload chunk: multiple of 256KB as Drive requires.
export const DRIVE_CHUNK_BYTES = 8 * 1024 * 1024;

export class DriveError extends Error {
  constructor(code, status) {
    super(code);
    this.code = code; // drive_expired | drive_denied | drive_failed | upload_cancelled
    this.status = status || 0;
  }
}

// fetchImpl is injectable for tests with a mock Drive API.
export function createDriveClient({ token, fetchImpl } = {}) {
  const doFetch = fetchImpl || ((...args) => fetch(...args));
  let folderId = "";

  async function request(url, options = {}) {
    let res;
    try {
      res = await doFetch(url, {
        ...options,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(options.headers || {}),
        },
      });
    } catch (e) {
      throw new DriveError("drive_failed");
    }
    if (res.status === 401) throw new DriveError("drive_expired", 401);
    if (res.status === 403) throw new DriveError("drive_denied", 403);
    return res;
  }

  async function requestJson(url, options = {}) {
    const res = await request(url, options);
    if (!res.ok) throw new DriveError("drive_failed", res.status);
    return res.json();
  }

  // Find the app's folder, creating it on first use. With drive.file
  // scope the search only ever returns files this app created.
  async function ensureFolder() {
    if (folderId) return folderId;
    const q = `name = '${DRIVE_FOLDER_NAME.replace(/'/g, "\\'")}'` +
      " and mimeType = 'application/vnd.google-apps.folder'" +
      " and trashed = false";
    const found = await requestJson(
      `${API}/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=10`);
    if (found.files && found.files.length) {
      folderId = found.files[0].id;
      return folderId;
    }
    const created = await requestJson(`${API}/files`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: DRIVE_FOLDER_NAME,
        mimeType: "application/vnd.google-apps.folder",
      }),
    });
    folderId = created.id;
    return folderId;
  }

  async function listBooks() {
    const folder = await ensureFolder();
    const q = `'${folder}' in parents and trashed = false` +
      " and mimeType = 'application/pdf'";
    const fields = "files(id,name,size,createdTime,appProperties)";
    const data = await requestJson(
      `${API}/files?q=${encodeURIComponent(q)}` +
      `&fields=${encodeURIComponent(fields)}&pageSize=100&orderBy=createdTime desc`);
    return (data.files || []).map((f) => ({
      driveId: f.id,
      name: f.name || "বই.pdf",
      size: Number(f.size) || 0,
      addedAt: f.createdTime ? Date.parse(f.createdTime) || 0 : 0,
      pages: Number(f.appProperties && f.appProperties.dwPages) || 0,
      title: (f.appProperties && f.appProperties.dwTitle) || "",
    }));
  }

  // Resumable upload so a 500MB book uploads in chunks with real
  // progress and can be cancelled. `blob` is a File/Blob (or a
  // Uint8Array in tests). onProgress(doneBytes, totalBytes).
  async function uploadBook(blob, { name, title, pages } = {},
    onProgress, shouldCancel) {
    const folder = await ensureFolder();
    const total = blob.size != null ? blob.size : blob.length;
    const metadata = {
      name: name || "বই.pdf",
      mimeType: "application/pdf",
      parents: [folder],
      appProperties: {
        dwTitle: String(title || "").slice(0, 120),
        dwPages: String(Math.max(0, Math.floor(pages) || 0)),
      },
    };
    const start = await request(
      `${UPLOAD_API}/files?uploadType=resumable`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
          "X-Upload-Content-Type": "application/pdf",
          "X-Upload-Content-Length": String(total),
        },
        body: JSON.stringify(metadata),
      });
    if (!start.ok) throw new DriveError("drive_failed", start.status);
    const session = start.headers.get("location") ||
      start.headers.get("Location");
    if (!session) throw new DriveError("drive_failed");

    const slice = (from, to) => (typeof blob.slice === "function"
      ? blob.slice(from, to)
      : blob.subarray(from, to));
    let sent = 0;
    try {
      while (sent < total) {
        if (shouldCancel && shouldCancel())
          throw new DriveError("upload_cancelled");
        const end = Math.min(total, sent + DRIVE_CHUNK_BYTES);
        const res = await doFetch(session, {
          method: "PUT",
          headers: {
            "Content-Length": String(end - sent),
            "Content-Range": `bytes ${sent}-${end - 1}/${total}`,
          },
          body: slice(sent, end),
        }).catch(() => { throw new DriveError("drive_failed"); });
        if (res.status === 401) throw new DriveError("drive_expired", 401);
        if (res.status === 403) throw new DriveError("drive_denied", 403);
        if (res.status === 308) {
          // Resume incomplete: Drive tells us how much it has.
          const range = res.headers.get("range") || "";
          const m = /bytes=0-(\d+)/.exec(range);
          sent = m ? Number(m[1]) + 1 : end;
        } else if (res.status === 200 || res.status === 201) {
          sent = total;
          if (onProgress) onProgress(sent, total);
          const file = await res.json().catch(() => ({}));
          return {
            driveId: file.id || "",
            name: metadata.name,
            size: total,
            addedAt: file.createdTime
              ? Date.parse(file.createdTime) || Date.now() : Date.now(),
            pages: Math.max(0, Math.floor(pages) || 0),
            title: metadata.appProperties.dwTitle,
          };
        } else {
          throw new DriveError("drive_failed", res.status);
        }
        if (onProgress) onProgress(sent, total);
      }
    } catch (err) {
      if (err && err.code === "upload_cancelled") {
        // Abandon the resumable session so no half file lingers.
        try { await doFetch(session, { method: "DELETE" }); } catch (e) {}
      }
      throw err;
    }
    throw new DriveError("drive_failed");
  }

  // Download the PDF bytes for our own flip reader (alt=media with
  // the Authorization header — the Drive reader is never involved).
  async function downloadBook(driveId, onProgress) {
    const res = await request(
      `${API}/files/${encodeURIComponent(driveId)}?alt=media`);
    if (!res.ok) throw new DriveError("drive_failed", res.status);
    const total = Number(res.headers.get("content-length")) || 0;
    if (!res.body || !res.body.getReader) {
      const buf = new Uint8Array(await res.arrayBuffer());
      if (onProgress) onProgress(100);
      return buf;
    }
    const parts = [];
    let got = 0;
    const stream = res.body.getReader();
    for (;;) {
      const { done, value } = await stream.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      if (onProgress)
        onProgress(total ? Math.round((got / total) * 100) : 50);
    }
    const out = new Uint8Array(got);
    let at = 0;
    for (const p of parts) { out.set(p, at); at += p.length; }
    if (onProgress) onProgress(100);
    return out;
  }

  async function renameBook(driveId, title, pages) {
    const patch = {
      appProperties: { dwTitle: String(title || "").slice(0, 120) },
    };
    if (Number.isFinite(pages) && pages > 0)
      patch.appProperties.dwPages = String(Math.floor(pages));
    const res = await request(
      `${API}/files/${encodeURIComponent(driveId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
    if (!res.ok) throw new DriveError("drive_failed", res.status);
  }

  async function deleteBook(driveId) {
    const res = await request(
      `${API}/files/${encodeURIComponent(driveId)}`, { method: "DELETE" });
    if (!res.ok && res.status !== 404)
      throw new DriveError("drive_failed", res.status);
  }

  return { ensureFolder, listBooks, uploadBook, downloadBook, renameBook, deleteBook };
}
