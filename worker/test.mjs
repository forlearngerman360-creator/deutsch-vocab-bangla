// Node mock tests for the Worker: node worker/test.mjs
import worker, { _test } from "./src/index.js";

let pass = 0, fail = 0;
const ok = (name, cond) => { cond ? pass++ : fail++;
  console.log((cond ? "✓ " : "✗ ") + name); };
const ORIGIN = { Origin: "https://deutschtia.web.app" };
const req = (path, opts = {}) =>
  new Request("https://deutschtia-api.example.workers.dev" + path, opts);

// ---- RSA keypair + JWT for books auth ----
const pair = await crypto.subtle.generateKey(
  { name: "RSASSA-PKCS1-v1_5", modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
  true, ["sign", "verify"]);
const jwk = await crypto.subtle.exportKey("jwk", pair.publicKey);
jwk.kid = "test-kid"; jwk.alg = "RS256"; jwk.use = "sig";
const b64u = (buf) => Buffer.from(buf).toString("base64url");
const now = Math.floor(Date.now() / 1000);
const header = b64u(JSON.stringify({ alg: "RS256", kid: "test-kid", typ: "JWT" }));
const payload = b64u(JSON.stringify({
  sub: "user1", aud: "deutsch-vocab-bangla",
  iss: "https://securetoken.google.com/deutsch-vocab-bangla",
  iat: now - 10, exp: now + 3600 }));
const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", pair.privateKey,
  new TextEncoder().encode(header + "." + payload));
const TOKEN = header + "." + payload + "." + b64u(sig);
async function makeToken(claims) {
  const body = b64u(JSON.stringify({
    aud: "deutsch-vocab-bangla",
    iss: "https://securetoken.google.com/deutsch-vocab-bangla",
    iat: now - 10, exp: now + 3600, ...claims }));
  const s2 = await crypto.subtle.sign("RSASSA-PKCS1-v1_5",
    pair.privateKey, new TextEncoder().encode(header + "." + body));
  return header + "." + body + "." + b64u(s2);
}
const ADMIN_JWT = await makeToken({ sub: "admin1",
  email: "forlearngerman360@gmail.com", email_verified: true,
  auth_time: now - 60 });
const STALE_ADMIN_JWT = await makeToken({ sub: "admin1",
  email: "forlearngerman360@gmail.com", email_verified: true,
  auth_time: now - 7200 });

// ---- mock fetch routing ----
const pdfBytes = new TextEncoder().encode("%PDF-1.4 fake book bytes here");
let s3Calls = [];
let headCalls = 0;
globalThis.fetch = async (url, opts = {}) => {
  const u = String(url);
  if (u.includes("service_accounts/v1/jwk"))
    return Response.json({ keys: [jwk] },
      { headers: { "cache-control": "max-age=3600" } });
  if (u.includes("generativelanguage.googleapis.com"))
    return Response.json({ candidates: [{ content: { parts:
      [{ text: "হ্যালো! Tia বলছি।" }] } }] });
  if (u.includes("commons.wikimedia.org/w/api.php"))
    return Response.json({ query: { pages: {} } });
  if (u.includes("translate.google.com"))
    return new Response(new Uint8Array([0xff, 0xfb, 1, 2, 3]),
      { headers: { "content-type": "audio/mpeg" } });
  if (u.includes("goethe.de"))
    return new Response(pdfBytes,
      { headers: { "content-type": "application/pdf" } });
  if (u.includes("allango.net/eksd/")) {
    const bytes = new TextEncoder().encode("fake-mp4-bytes-0123456789");
    if (opts.headers && opts.headers.Range)
      return new Response(bytes.subarray(0, 4), { status: 206,
        headers: { "content-type": "binary/octet-stream",
          "content-range": `bytes 0-3/${bytes.length}`,
          "content-length": "4" } });
    return new Response(bytes,
      { headers: { "content-type": "binary/octet-stream" } });
  }
  if (u.includes("firestore.googleapis.com")) {
    if (u.includes("/usernames/alamin"))
      return Response.json({ fields: { uid: { stringValue: "admin1" } } });
    if (u.includes("/shelf/"))
      return Response.json({ fields: { title: { stringValue: "Book" } } });
    return new Response("{}", { status: 404 });
  }
  if (u.includes("s3.example.test")) {
    s3Calls.push({ url: u, method: opts.method || "GET",
      auth: opts.headers && (opts.headers.Authorization || "") });
    if (u.includes("uploads="))
      return new Response("<x><UploadId>up-1</UploadId></x>");
    if (u.includes("partNumber="))
      return new Response("", { headers: { etag: '"etag1"' } });
    if (u.includes("list-type=2"))
      return new Response("<ListBucketResult><Contents><Key>books/" +
        "a".repeat(64) + ".pdf</Key><Size>1000</Size>" +
        "<LastModified>2026-12-24T00:00:00Z</LastModified></Contents>" +
        "<Contents><Key>tmp/staging</Key><Size>1</Size></Contents>" +
        "<IsTruncated>false</IsTruncated></ListBucketResult>");
    if ((opts.method || "GET") === "HEAD") {
      headCalls++;
      // 1: upload-init probe, not there yet. 2: admin-download with
      // a B2 key lacking listFiles -> HEAD 403 though the book
      // exists. 3+: normal 200.
      if (headCalls === 1) return new Response(null, { status: 404 });
      if (headCalls === 2) return new Response(null, { status: 403 });
      return new Response(null, { status: 200,
        headers: { "content-length": "1000" } });
    }
    if (opts.headers && opts.headers.range)
      return new Response(pdfBytes.subarray(0, 4), { status: 206,
        headers: { "content-range": "bytes 0-3/1000" } });
    return new Response("<x></x>");
  }
  throw new Error("unexpected fetch " + u);
};

const ENV = {
  GEMINI_API_KEY: "test-key",
  BOOKS_S3_ENDPOINT: "https://s3.example.test",
  BOOKS_S3_REGION: "eu-central-003",
  BOOKS_S3_BUCKET: "books-bucket",
  BOOKS_S3_ACCESS_KEY: "AKID",
  BOOKS_S3_SECRET: "secret",
  ADMIN_TOKEN: "test-admin-token",
};
const HASH = "a".repeat(64);

// CORS preflight + evil origin
let r = await worker.fetch(req("/api/ai",
  { method: "OPTIONS", headers: ORIGIN }), ENV);
ok("preflight 204 + CORS origin", r.status === 204 &&
  r.headers.get("access-control-allow-origin") === "https://deutschtia.web.app");
r = await worker.fetch(req("/api/ai",
  { method: "OPTIONS", headers: { Origin: "https://evil.example" } }), ENV);
ok("evil origin no CORS", !r.headers.get("access-control-allow-origin"));

// AI chat + not configured
r = await worker.fetch(req("/api/ai", { method: "POST", headers: ORIGIN,
  body: JSON.stringify({ action: "chat", message: "Hallo?",
    context: { level: "A1" } }) }), ENV);
let j = await r.json();
ok("ai chat reply", r.status === 200 && j.reply.includes("Tia"));
r = await worker.fetch(req("/api/ai", { method: "POST",
  body: JSON.stringify({ action: "chat", message: "x" }) }), {});
ok("ai not configured 503", r.status === 503);

// Pronounce: missing q, google fallback
r = await worker.fetch(req("/api/pronounce", { headers: ORIGIN }), ENV);
ok("pronounce missing q 400", r.status === 400);
r = await worker.fetch(req("/api/pronounce?q=Beruf",
  { headers: ORIGIN }), ENV);
ok("pronounce audio + source", r.status === 200 &&
  r.headers.get("x-pronounce-source") === "tts" &&
  r.headers.get("access-control-allow-origin") === "https://deutschtia.web.app");

// Book proxy: disallowed + range slice
r = await worker.fetch(req("/api/book-proxy?url=" +
  encodeURIComponent("https://evil.example/x.pdf")), ENV);
ok("proxy disallowed 400", r.status === 400);
r = await worker.fetch(req("/api/book-proxy?url=" +
  encodeURIComponent("https://www.goethe.de/x.pdf"),
  { headers: { ...ORIGIN, Range: "bytes=0-3" } }), ENV);
ok("proxy range 206", r.status === 206 &&
  r.headers.get("content-range") === `bytes 0-3/${pdfBytes.length}` &&
  (await r.text()) === "%PDF");

// Books: unauthorized, status, presign-download (shelf), upload-init
r = await worker.fetch(req("/api/books", { method: "POST",
  body: JSON.stringify({ action: "status" }) }), ENV);
j = await r.json();
ok("books status unauth configured boolean", r.status === 200 &&
  typeof j.configured === "boolean");
r = await worker.fetch(req("/api/books", { method: "POST",
  body: JSON.stringify({ action: "presign-download", hash: HASH }) }), ENV);
ok("books unauthorized 401", r.status === 401);
const auth = { ...ORIGIN, Authorization: "Bearer " + TOKEN };
r = await worker.fetch(req("/api/books", { method: "POST", headers: auth,
  body: JSON.stringify({ action: "status" }) }), ENV);
j = await r.json();
ok("books status configured (JWT RS256 ok)", r.status === 200 && j.configured);
r = await worker.fetch(req("/api/books", { method: "POST", headers: auth,
  body: JSON.stringify({ action: "presign-download", hash: HASH }) }), ENV);
j = await r.json();
ok("presign-download SigV4 url", r.status === 200 &&
  j.url.includes("X-Amz-Signature=") && j.url.includes(HASH + ".pdf"));
r = await worker.fetch(req("/api/books", { method: "POST", headers: auth,
  body: JSON.stringify({ action: "upload-init", hash: HASH, size: 1000 }) }),
  ENV);
j = await r.json();
ok("upload-init multipart", r.status === 200 && j.uploadId === "up-1" &&
  s3Calls.every((c) => !c.auth || c.auth.startsWith("AWS4-HMAC-SHA256")));

// Admin: disabled without env token, 401 wrong, list/download/range
const admin = { "x-admin-token": "test-admin-token" };
r = await worker.fetch(req("/api/books", { method: "POST", headers: admin,
  body: JSON.stringify({ action: "admin-list" }) }),
  { ...ENV, ADMIN_TOKEN: "" });
ok("admin disabled 404 without env token", r.status === 404);
r = await worker.fetch(req("/api/books", { method: "POST",
  headers: { "x-admin-token": "wrong" },
  body: JSON.stringify({ action: "admin-list" }) }), ENV);
ok("admin wrong token 401", r.status === 401);
r = await worker.fetch(req("/api/books", { method: "POST", headers: admin,
  body: JSON.stringify({ action: "admin-list" }) }), ENV);
j = await r.json();
ok("admin-list books only", r.status === 200 && j.books.length === 1 &&
  j.books[0].hash === HASH && j.books[0].size === 1000);
r = await worker.fetch(req("/api/books", { method: "POST", headers: admin,
  body: JSON.stringify({ action: "admin-download",
    key: "books/" + HASH + ".pdf" }) }), ENV);
j = await r.json();
ok("admin-download presigned despite HEAD 403 (no listFiles)",
  r.status === 200 && j.size === null &&
  j.url.includes("X-Amz-Signature="));
r = await worker.fetch(req("/api/books", { method: "POST", headers: admin,
  body: JSON.stringify({ action: "admin-download", hash: HASH }) }), ENV);
j = await r.json();
ok("admin-download presigned HEAD 200 size", r.status === 200 &&
  j.size === 1000 && j.url.includes("X-Amz-Signature="));
r = await worker.fetch(req("/api/books", { method: "POST", headers: admin,
  body: JSON.stringify({ action: "admin-download", hash: HASH,
    offset: 0, length: 4 }) }), ENV);
ok("admin-download range stream", r.status === 206 &&
  r.headers.get("content-range") === "bytes 0-3/1000" &&
  (await r.text()) === "%PDF");
r = await worker.fetch(req("/api/books", { method: "POST", headers: admin,
  body: JSON.stringify({ action: "admin-download",
    key: "tmp/staging" }) }), ENV);
ok("admin-download rejects non-book key", r.status === 400);

// Security: presign-upload must not overwrite an existing book"
r = await worker.fetch(req("/api/books", { method: "POST", headers: auth,
  body: JSON.stringify({ action: "presign-upload", hash: HASH,
    size: 1000 }) }), ENV);
ok("presign-upload existing book 409 (no overwrite)", r.status === 409);

// Admin delete book: only fresh admin JWT deletes the object
r = await worker.fetch(req("/api/books", { method: "POST", headers: auth,
  body: JSON.stringify({ action: "admin-delete-book", hash: HASH }) }),
  ENV);
ok("admin-delete-book non-admin 403", r.status === 403);
r = await worker.fetch(req("/api/books", { method: "POST",
  headers: { ...ORIGIN, Authorization: "Bearer " + STALE_ADMIN_JWT },
  body: JSON.stringify({ action: "admin-delete-book", hash: HASH }) }),
  ENV);
ok("admin-delete-book stale admin 403", r.status === 403);
const deletesBefore = s3Calls.filter((c) => c.method === "DELETE").length;
r = await worker.fetch(req("/api/books", { method: "POST",
  headers: { ...ORIGIN, Authorization: "Bearer " + ADMIN_JWT },
  body: JSON.stringify({ action: "admin-delete-book", hash: HASH }) }),
  ENV);
j = await r.json();
ok("admin-delete-book fresh admin deletes object",
  r.status === 200 && j.ok === true &&
  s3Calls.filter((c) => c.method === "DELETE").length ===
    deletesBefore + 1 &&
  s3Calls.some((c) => c.method === "DELETE" &&
    c.url.includes(HASH + ".pdf")));

// Security: admin token brute-force brake (10 failures -> 429)
let lastStatus = 0;
for (let i = 0; i < 11; i++) {
  r = await worker.fetch(req("/api/books", { method: "POST",
    headers: { "x-admin-token": "wrong-" + i,
      "cf-connecting-ip": "203.0.113.9" },
    body: JSON.stringify({ action: "admin-list" }) }), ENV);
  lastStatus = r.status;
}
ok("admin token brute force 429 after 10 failures", lastStatus === 429);

// Media proxy: allowlist + MIME fix + range passthrough
r = await worker.fetch(req("/api/media-proxy?url=" +
  encodeURIComponent("https://evil.example/eksd/x.mp4")), ENV);
ok("media proxy disallowed host 400", r.status === 400);
r = await worker.fetch(req("/api/media-proxy?url=" +
  encodeURIComponent("https://www.allango.net/other/x.mp4")), ENV);
ok("media proxy disallowed path 400", r.status === 400);
r = await worker.fetch(req("/api/media-proxy?url=" +
  encodeURIComponent("https://www.allango.net/eksd/repo/public/607156/mp4/a.mp4?sig=x"),
  { headers: { ...ORIGIN, Range: "bytes=0-3" } }), ENV);
ok("media proxy 206 video/mp4 + CORS + range",
  r.status === 206 &&
  r.headers.get("content-type") === "video/mp4" &&
  r.headers.get("access-control-allow-origin") ===
    "https://deutschtia.web.app" &&
  (r.headers.get("content-range") || "").startsWith("bytes 0-3/") &&
  (await r.text()) === "fake");

// Buffer shim base64 roundtrip
ok("buffer base64", _test.Buffer.from("aGVsbG8=", "base64")
  .toString("utf8") === "hello");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
