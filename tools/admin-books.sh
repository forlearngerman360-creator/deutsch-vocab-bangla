#!/usr/bin/env bash
# Owner admin book access. Token lives only in your shell env:
#   export ADMIN_TOKEN='...'   # same value as the Worker secret
#   tools/admin-books.sh list
#   tools/admin-books.sh download <hash> <outfile.pdf>
set -euo pipefail
API="${DEUTSCHTIA_API:-https://deutschtia-api.forlearngerman360.workers.dev}/api/books"
: "${ADMIN_TOKEN:?set ADMIN_TOKEN first (Worker secret value)}"
case "${1:-}" in
  list)
    curl -fsS -X POST "$API" -H "x-admin-token: $ADMIN_TOKEN" \
      -H 'content-type: application/json' \
      -d '{"action":"admin-list"}' | python3 -m json.tool
    ;;
  download)
    hash="${2:?usage: download <hash> <outfile>}"
    out="${3:?usage: download <hash> <outfile>}"
    url=$(curl -fsS -X POST "$API" -H "x-admin-token: $ADMIN_TOKEN" \
      -H 'content-type: application/json' \
      -d "{\"action\":\"admin-download\",\"hash\":\"$hash\"}" \
      | python3 -c 'import sys,json;print(json.load(sys.stdin)["url"])')
    curl -fL --progress-bar -o "$out" "$url"
    ls -lh "$out"
    ;;
  *)
    echo "usage: $0 list | download <hash> <outfile>" >&2; exit 2;;
esac
