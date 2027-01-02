#!/usr/bin/env bash
# Build the static Firebase Hosting copy (devocabbangla.web.app)
# into hosting/. API stays on Vercel; js/api-base.js routes /api/*
# there when the hostname is *.web.app / *.firebaseapp.com.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf hosting
mkdir -p hosting/css hosting/js hosting/icons
cp favicon.ico index.html admin.html ortho.html woerterbuch.html translate.html manifest.webmanifest sw.js firebase-config.js robots.txt sitemap.xml googleff64c6b3f068e879.html hosting/
# Public SEO landing pages (static, readable without JS)
cp -r learn hosting/
cp css/styles.css hosting/css/
# Frontend JS only: no .bak backups, no dead drive.js
for f in js/*.js; do
  [ "$(basename "$f")" = "drive.js" ] && continue
  cp "$f" hosting/js/
done
cp icons/*.png hosting/icons/
cp icons/*.svg hosting/icons/ 2>/dev/null || true
echo "hosting/ ready: $(find hosting -type f | wc -l) files, $(du -sh hosting | cut -f1)"
