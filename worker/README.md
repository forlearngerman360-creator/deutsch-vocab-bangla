# deutschtia-api — Cloudflare Worker

Port of Vercel `api/ai.js`, `api/pronounce.js`, `api/books.js`,
`api/book-proxy.js` (+ `_cors.js`) into one Worker.
Routes: `/api/ai` `/api/pronounce` `/api/books` `/api/book-proxy`.
CORS: deutschtia.web.app (+ firebaseapp/vercel origins).
No Node APIs: WebCrypto SigV4 + Firebase RS256 JWKS verify, fetch,
Uint8Array byte helper.

## Deploy (Alamin's Cloudflare account)
```bash
cd worker
npx wrangler login          # Alamin does this step in browser
npx wrangler deploy         # -> https://deutschtia-api.<subdomain>.workers.dev
```
## Secrets (copy values from Vercel env, Alamin enters them)
```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put GEMINI_API_KEY_EXTENSION
npx wrangler secret put BOOKS_S3_ENDPOINT
npx wrangler secret put BOOKS_S3_BUCKET
npx wrangler secret put BOOKS_S3_ACCESS_KEY
npx wrangler secret put BOOKS_S3_SECRET
# GEMINI_MODEL + BOOKS_S3_REGION are vars in wrangler.toml
```
## Test before switching
```bash
node worker/test.mjs        # mock tests, 13/13
curl -X POST https://deutschtia-api.<subdomain>.workers.dev/api/books \
  -H 'content-type: application/json' -d '{"action":"status"}'
# expect {"error":"unauthorized"} (auth first, same as Vercel)
```
## Switch site to Worker (only after above works)
In `js/api-base.js`: set `WORKER_API_BASE` to the real workers.dev
URL and `USE_WORKER = true`, push to GitHub, redeploy Firebase
Hosting (`./build-hosting.sh` + firebase deploy). Test login,
Ask Tia, pronunciation, book open/send on deutschtia.web.app.
Only then delete the Vercel project/domain.

Note: book upload chunks stay 3 MiB (client-compatible); Workers
allow bigger bodies, chunk size can be raised later in both
client and worker if wanted.


## Admin book access (owner processing)
Set a long random secret (never commit it):
```bash
openssl rand -base64 32 | npx wrangler secret put ADMIN_TOKEN
# keep the same value in your shell only:
export ADMIN_TOKEN='...'
tools/admin-books.sh list
tools/admin-books.sh download <hash> /tmp/book.pdf
```
Actions: `admin-list` (storage `books/*.pdf` key/hash/size/date;
needs list permission on the B2/S3 key) and `admin-download`
(`hash` or `key` -> short-lived presigned URL; with `offset`+`length`
<=16MiB streams that byte range as 206). No `ADMIN_TOKEN` secret =
404, wrong token = 401. Firestore titles are not listed; identify
books by size/date or the shelf UI.
