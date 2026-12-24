// Shared-books storage endpoint (Vercel serverless function).
//
// One copy of each PDF lives in an S3-compatible bucket (Cloudflare R2 or
// Backblaze B2) under books/<sha256>.pdf, so the same book uploaded by
// another user is never stored twice (check-hash dedupe). The browser
// uploads/downloads the PDF directly to/from the bucket with short-lived
// presigned URLs minted here; the PDF bytes never pass through Vercel.
//
// Configuration lives ONLY in Vercel environment variables (Project
// Settings -> Environment Variables) and must never be put in frontend
// code or this repo, which is open source:
//   BOOKS_S3_ENDPOINT    e.g. https://<account>.r2.cloudflarestorage.com
//   BOOKS_S3_REGION      "auto" for R2; the B2 region for Backblaze
//                        (optional, defaults to "auto")
//   BOOKS_S3_BUCKET      bucket name
//   BOOKS_S3_ACCESS_KEY  access key id
//   BOOKS_S3_SECRET      secret access key
//   FIREBASE_PROJECT_ID  optional, defaults to deutsch-vocab-bangla
//
// Without the S3 variables, status answers { configured: false } and every
// other action answers 503 { error: "books_storage_not_configured" }, so
// the site keeps working exactly as before.
//
// Every action needs Authorization: Bearer <Firebase ID token>. The token
// is verified here (RS256 against Google's securetoken JWKS) with node
// crypto only — no external dependencies. Download authorisation is read
// from Firestore REST with the caller's own token, so firestore.rules
// stay the single source of truth for who may read what: a user may
// download a shared book if it is on their shelf
// (users/{uid}/shelf/{hash}; accepting a share adds a shelf entry
// client-side) or if sharedBooks/{hash} is marked public.

const crypto = require("crypto");

const ACTIONS = [
  "status", "check-hash", "presign-upload", "confirm-upload",
  "presign-download",
];
const HASH_RE = /^[a-f0-9]{64}$/;
const MAX_SIZE = 524288000; // 500 MB, same cap as the private books rules
const UPLOAD_EXPIRES = 3600;
const DOWNLOAD_EXPIRES = 900;
const JWKS_URL =
  "https://www.googleapis.com/service_accounts/v1/jwk/" +
  "securetoken@system.gserviceaccount.com";
const EMPTY_SHA256 =
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

// ---------------------------------------------------------------- config

function getConfig(env) {
  const e = env || process.env;
  const endpoint = String(e.BOOKS_S3_ENDPOINT || "").trim()
    .replace(/\/+$/, "");
  return {
    endpoint,
    region: String(e.BOOKS_S3_REGION || "").trim() || "auto",
    bucket: String(e.BOOKS_S3_BUCKET || "").trim(),
    accessKey: String(e.BOOKS_S3_ACCESS_KEY || "").trim(),
    secret: String(e.BOOKS_S3_SECRET || "").trim(),
    projectId: String(e.FIREBASE_PROJECT_ID || "").trim() ||
      "deutsch-vocab-bangla",
  };
}

function isConfigured(envOrConfig) {
  let c = envOrConfig;
  if (!c || c.BOOKS_S3_ENDPOINT !== undefined ||
      c.BOOKS_S3_BUCKET !== undefined) {
    c = getConfig(c);
  }
  if (!c.endpoint || !c.bucket || !c.accessKey || !c.secret) return false;
  try {
    const u = new URL(c.endpoint);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch (err) {
    return false;
  }
}

// ------------------------------------------------- Firebase ID token check

let jwksCache = { keys: null, expiresAt: 0 };

async function fetchJwksDefault(forceRefresh) {
  const now = Date.now();
  if (!forceRefresh && jwksCache.keys && jwksCache.expiresAt > now) {
    return jwksCache.keys;
  }
  const res = await fetch(JWKS_URL);
  if (!res.ok) throw new Error("jwks_fetch_failed");
  const data = await res.json();
  const keys = data && Array.isArray(data.keys) ? data.keys : [];
  let maxAge = 3600;
  const cc = res.headers && res.headers.get
    ? res.headers.get("cache-control") : null;
  const m = cc && /max-age=(\d+)/.exec(cc);
  if (m) maxAge = Number(m[1]);
  jwksCache = { keys, expiresAt: now + maxAge * 1000 };
  return keys;
}

function b64urlJson(part) {
  return JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
}

// verifyIdToken(token, opts?) -> payload (with .uid === sub).
// opts: { projectId, fetchJwks (injectable, for tests), nowSeconds }.
// Throws on any failure; the handler maps that to 401.
async function verifyIdToken(token, opts) {
  const o = opts || {};
  const projectId = o.projectId || getConfig().projectId;
  const nowSec = o.nowSeconds !== undefined
    ? o.nowSeconds : Math.floor(Date.now() / 1000);
  if (typeof token !== "string") throw new Error("bad_token");
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("bad_token");
  let header, payload;
  try {
    header = b64urlJson(parts[0]);
    payload = b64urlJson(parts[1]);
  } catch (err) {
    throw new Error("bad_token");
  }
  if (!header || header.alg !== "RS256" ||
      typeof header.kid !== "string" || !header.kid ||
      (header.typ !== undefined && header.typ !== "JWT")) {
    throw new Error("bad_token");
  }
  if (!payload || typeof payload !== "object") throw new Error("bad_token");

  const fetchJwks = o.fetchJwks || o.jwksFetcher || o.getJwks || null;
  const loadKeys = async (force) => {
    if (!fetchJwks) return fetchJwksDefault(force);
    const got = await fetchJwks(force);
    if (Array.isArray(got)) return got;
    if (got && Array.isArray(got.keys)) return got.keys;
    if (got && typeof got.json === "function") {
      const data = await got.json();
      return data && Array.isArray(data.keys) ? data.keys : [];
    }
    return [];
  };
  let keys = await loadKeys(false);
  let jwk = keys.find((k) => k && k.kid === header.kid && k.kty === "RSA");
  if (!jwk && !fetchJwks) {
    // Key rotation: the cached JWKS may predate this kid. Refetch once.
    keys = await loadKeys(true);
    jwk = keys.find((k) => k && k.kid === header.kid && k.kty === "RSA");
  }
  if (!jwk) throw new Error("unknown_kid");

  let ok = false;
  try {
    const key = crypto.createPublicKey({ key: jwk, format: "jwk" });
    ok = crypto.verify(
      "RSA-SHA256",
      Buffer.from(parts[0] + "." + parts[1], "utf8"),
      { key, padding: crypto.constants.RSA_PKCS1_PADDING },
      Buffer.from(parts[2], "base64url"));
  } catch (err) {
    ok = false;
  }
  if (!ok) throw new Error("bad_signature");

  // 60s leeway for clock skew between Google and this function.
  if (typeof payload.exp !== "number" || payload.exp + 60 <= nowSec) {
    throw new Error("token_expired");
  }
  if (typeof payload.iat !== "number" || payload.iat > nowSec + 60) {
    throw new Error("token_not_yet_valid");
  }
  if (payload.aud !== projectId) throw new Error("wrong_audience");
  if (payload.iss !== "https://securetoken.google.com/" + projectId) {
    throw new Error("wrong_issuer");
  }
  if (typeof payload.sub !== "string" || !payload.sub ||
      payload.sub.length > 128) {
    throw new Error("bad_subject");
  }
  return Object.assign({}, payload, { uid: payload.sub });
}

// ------------------------------------------------------------- SigV4 (S3)

function sha256Hex(data) {
  return crypto.createHash("sha256").update(data, "utf8").digest("hex");
}

function hmac(key, data) {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest();
}

// AWS URI encoding: unreserved A-Za-z0-9-._~ stay, everything else %XX.
function awsEncode(str) {
  return encodeURIComponent(String(str))
    .replace(/[!*'()]/g, (ch) =>
      "%" + ch.charCodeAt(0).toString(16).toUpperCase());
}

function canonicalUri(path) {
  const p = path.startsWith("/") ? path : "/" + path;
  return p.split("/").map(awsEncode).join("/");
}

function canonicalQuery(params) {
  return params
    .map(([k, v]) => [awsEncode(k), awsEncode(v)])
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1
      : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0))
    .map(([k, v]) => k + "=" + v)
    .join("&");
}

function canonicalHeaders(headers) {
  const entries = Object.keys(headers)
    .map((name) => [name.toLowerCase(),
      String(headers[name]).trim().replace(/\s+/g, " ")])
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return {
    text: entries.map(([n, v]) => n + ":" + v + "\n").join(""),
    signed: entries.map(([n]) => n).join(";"),
  };
}

function canonicalRequest({ method, uri, query, headers, payloadHash }) {
  const ch = canonicalHeaders(headers);
  return {
    text: [
      method.toUpperCase(),
      canonicalUri(uri),
      typeof query === "string" ? query : canonicalQuery(query || []),
      ch.text,
      ch.signed,
      payloadHash,
    ].join("\n"),
    signedHeaders: ch.signed,
  };
}

function amzDates(now) {
  const d = now instanceof Date ? now
    : new Date(now !== undefined ? now : Date.now());
  const amzDate = d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return { amzDate, dateStamp: amzDate.slice(0, 8) };
}

function signingKey(secret, dateStamp, region, service) {
  let k = hmac("AWS4" + secret, dateStamp);
  k = hmac(k, region);
  k = hmac(k, service);
  k = hmac(k, "aws4_request");
  return k;
}

function computeSignature({ secret, region, service, amzDate, dateStamp,
                            canonicalRequestText }) {
  const scope = dateStamp + "/" + region + "/" + service + "/aws4_request";
  const stringToSign = [
    "AWS4-HMAC-SHA256", amzDate, scope, sha256Hex(canonicalRequestText),
  ].join("\n");
  const signature = crypto.createHmac(
    "sha256", signingKey(secret, dateStamp, region, service))
    .update(stringToSign, "utf8").digest("hex");
  return { signature, stringToSign, scope };
}

function resolveConfig(opts) {
  if (opts && opts.config) return opts.config;
  return getConfig(opts && opts.env);
}

// Path-style object location: <endpoint>/<bucket>/<key>. opts.host +
// opts.path override exists so tests can reproduce the AWS documentation
// presign vector (virtual-hosted style) against the same code path.
function objectLocation(opts, config) {
  if (opts.host && opts.path) {
    return { host: opts.host, path: opts.path,
             base: "https://" + opts.host + opts.path };
  }
  const url = new URL(config.endpoint);
  const prefix = url.pathname.replace(/\/+$/, "");
  const path = prefix + "/" + config.bucket + "/" + opts.key;
  return { host: url.host, path, base: config.endpoint + "/" +
           awsEncode(config.bucket) + "/" +
           String(opts.key).split("/").map(awsEncode).join("/") };
}

// presignUrl({ method, key, expiresIn, config|env, now }) -> URL string
// the browser can PUT/GET directly. Payload is UNSIGNED-PAYLOAD, the
// usual choice for browser presigns (the content hash is the key name).
function presignUrl(opts) {
  const o = opts || {};
  const config = resolveConfig(o);
  const region = o.region || config.region || "auto";
  const service = o.service || "s3";
  const expiresIn = o.expiresIn || DOWNLOAD_EXPIRES;
  const { amzDate, dateStamp } = amzDates(o.now);
  const loc = objectLocation(o, config);
  const credential = config.accessKey + "/" + dateStamp + "/" + region +
    "/" + service + "/aws4_request";
  const params = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", credential],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(expiresIn)],
    ["X-Amz-SignedHeaders", "host"],
  ];
  const cr = canonicalRequest({
    method: o.method || "GET",
    uri: loc.path,
    query: params,
    headers: { host: loc.host },
    payloadHash: "UNSIGNED-PAYLOAD",
  });
  const { signature } = computeSignature({
    secret: config.secret, region, service, amzDate, dateStamp,
    canonicalRequestText: cr.text,
  });
  return loc.base + "?" + canonicalQuery(params) +
    "&X-Amz-Signature=" + signature;
}

// Header-signed request for server-side calls (HEAD). Returns the headers
// to send (Host is left to fetch, which derives the same value from the
// URL; it is still part of the signed canonical request).
function signRequest(opts) {
  const o = opts || {};
  const config = resolveConfig(o);
  const region = o.region || config.region || "auto";
  const service = o.service || "s3";
  const { amzDate, dateStamp } = amzDates(o.now);
  const url = new URL(o.url);
  const payloadHash = o.payloadHash ||
    (o.body !== undefined ? sha256Hex(o.body) : EMPTY_SHA256);
  const headers = Object.assign({}, o.headers, {
    host: url.host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
  });
  const query = [];
  url.searchParams.forEach((v, k) => query.push([k, v]));
  const cr = canonicalRequest({
    method: o.method || "GET",
    uri: decodeURIComponent(url.pathname),
    query,
    headers,
    payloadHash,
  });
  const { signature, stringToSign, scope } = computeSignature({
    secret: config.secret, region, service, amzDate, dateStamp,
    canonicalRequestText: cr.text,
  });
  const authorization = "AWS4-HMAC-SHA256 Credential=" + config.accessKey +
    "/" + scope + ", SignedHeaders=" + cr.signedHeaders +
    ", Signature=" + signature;
  const sendHeaders = Object.assign({}, o.headers, {
    Authorization: authorization,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
  });
  return { headers: sendHeaders, authorization, signature, amzDate,
           signedHeaders: cr.signedHeaders,
           canonicalRequest: cr.text, stringToSign };
}

function objectUrl(config, key) {
  return config.endpoint + "/" + awsEncode(config.bucket) + "/" +
    String(key).split("/").map(awsEncode).join("/");
}

async function headObject(config, key) {
  const url = objectUrl(config, key);
  const signed = signRequest({ method: "HEAD", url, config });
  const res = await fetch(url, { method: "HEAD", headers: signed.headers });
  const len = res.headers && res.headers.get
    ? res.headers.get("content-length") : null;
  return { status: res.status,
           size: len === null || len === undefined ? null : Number(len) };
}

// ---------------------------------------------------------- Firestore REST

function parseFirestoreValue(v) {
  if (!v || typeof v !== "object") return null;
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return Number(v.doubleValue);
  if ("booleanValue" in v) return v.booleanValue === true;
  if ("timestampValue" in v) return v.timestampValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) {
    const values = (v.arrayValue && v.arrayValue.values) || [];
    return values.map(parseFirestoreValue);
  }
  if ("mapValue" in v) {
    return parseFirestoreFields((v.mapValue && v.mapValue.fields) || {});
  }
  return null;
}

function parseFirestoreFields(fields) {
  const out = {};
  if (!fields || typeof fields !== "object") return out;
  for (const name of Object.keys(fields)) {
    out[name] = parseFirestoreValue(fields[name]);
  }
  return out;
}

// GET one document with the caller's token. Returns { status, fields }
// where fields is the parsed field map on 200, else null.
async function firestoreGet(config, idToken, docPath) {
  const url = "https://firestore.googleapis.com/v1/projects/" +
    encodeURIComponent(config.projectId) +
    "/databases/(default)/documents/" + docPath;
  const res = await fetch(url, {
    headers: { Authorization: "Bearer " + idToken },
  });
  if (res.status !== 200) return { status: res.status, fields: null };
  const data = await res.json();
  return { status: 200, fields: parseFirestoreFields(data && data.fields) };
}

// ---------------------------------------------------------------- handler

function validHash(v) {
  return typeof v === "string" && HASH_RE.test(v);
}

function validSize(v) {
  return Number.isInteger(v) && v >= 1 && v <= MAX_SIZE;
}

async function handler(req, res) {
  // Replies carry presigned URLs / per-user authorisation: never cache.
  if (res.setHeader) res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ error: "bad_request" });
  }
  const action = body.action;
  if (!ACTIONS.includes(action)) {
    return res.status(400).json({ error: "unknown_action" });
  }

  const config = getConfig();
  const authHeader = String(
    (req.headers && (req.headers.authorization ||
                     req.headers.Authorization)) || "");
  const m = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  let user = null;
  if (m) {
    try {
      user = await verifyIdToken(m[1].trim(),
                                 { projectId: config.projectId });
    } catch (e) {
      user = null;
    }
  }
  if (!user) return res.status(401).json({ error: "unauthorized" });
  const idToken = m[1].trim();

  const configured = isConfigured(config);
  if (action === "status") {
    return res.status(200).json({ configured });
  }
  if (!configured) {
    return res.status(503).json({ error: "books_storage_not_configured" });
  }

  const hash = body.hash;
  if (!validHash(hash)) {
    return res.status(400).json({ error: "invalid_hash" });
  }
  const key = "books/" + hash + ".pdf";

  try {
    if (action === "check-hash") {
      const [head, meta] = await Promise.all([
        headObject(config, key),
        firestoreGet(config, idToken, "sharedBooks/" + hash),
      ]);
      if (head.status !== 200 && head.status !== 404) {
        return res.status(502).json({ error: "storage_error" });
      }
      if (meta.status !== 200 && meta.status !== 404) {
        return res.status(502).json({ error: "firestore_error" });
      }
      return res.status(200).json({
        exists: head.status === 200,
        meta: meta.status === 200 ? meta.fields : null,
      });
    }

    if (action === "presign-upload") {
      if (!validSize(body.size)) {
        return res.status(400).json({ error: "invalid_size" });
      }
      const url = presignUrl({ method: "PUT", key,
                               expiresIn: UPLOAD_EXPIRES, config });
      return res.status(200).json(
        { url, key, expiresIn: UPLOAD_EXPIRES });
    }

    if (action === "confirm-upload") {
      if (!validSize(body.size)) {
        return res.status(400).json({ error: "invalid_size" });
      }
      const head = await headObject(config, key);
      if (head.status === 404 ||
          (head.status === 200 && head.size !== body.size)) {
        return res.status(409).json({ error: "upload_not_confirmed" });
      }
      if (head.status !== 200) {
        return res.status(502).json({ error: "storage_error" });
      }
      return res.status(200).json({ ok: true, size: head.size });
    }

    if (action === "presign-download") {
      const shelf = await firestoreGet(
        config, idToken,
        "users/" + encodeURIComponent(user.uid) + "/shelf/" + hash);
      let allowed = shelf.status === 200;
      let upstreamError =
        shelf.status !== 200 && shelf.status !== 404 &&
        shelf.status !== 403;
      if (!allowed) {
        const shared = await firestoreGet(
          config, idToken, "sharedBooks/" + hash);
        allowed = shared.status === 200 &&
          shared.fields && shared.fields.public === true;
        if (shared.status !== 200 && shared.status !== 404 &&
            shared.status !== 403) {
          upstreamError = true;
        }
      }
      if (!allowed && upstreamError) {
        return res.status(502).json({ error: "firestore_error" });
      }
      if (!allowed) {
        return res.status(403).json({ error: "not_allowed" });
      }
      const url = presignUrl({ method: "GET", key,
                               expiresIn: DOWNLOAD_EXPIRES, config });
      return res.status(200).json({ url, expiresIn: DOWNLOAD_EXPIRES });
    }
  } catch (e) {
    // Never leak internals (or anything derived from the secret) here.
    return res.status(502).json({ error: "upstream_error" });
  }
  return res.status(400).json({ error: "unknown_action" });
}

module.exports = handler;
module.exports._test = {
  presignUrl,
  signRequest,
  canonicalRequest,
  canonicalQuery,
  canonicalUri,
  computeSignature,
  signingKey,
  verifyIdToken,
  parseFirestoreFields,
  parseFirestoreValue,
  isConfigured,
  getConfig,
  clearJwksCache: () => { jwksCache = { keys: null, expiresAt: 0 }; },
};
