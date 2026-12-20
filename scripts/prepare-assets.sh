#!/usr/bin/env bash
# Prepare binary assets before building.
# - Most images/fonts already exist in this repo from the Gatsby era at
#   legacy paths; copy them to the Astro locations.
# - New binaries (PLC hero graphics, resume PDF) are stored base64-encoded
#   under assets-b64/ because the push tooling for this repo is text-only.
# - Remove leftover Gatsby page files that conflict with Astro routes.
set -euo pipefail
cd "$(dirname "$0")/.."

# Featured project images
for d in 11KVMotor FCUAutomation OilMill ParticleMill RoboticArm WashingMachine; do
  mkdir -p "src/content/featured/$d"
  cp content/featured/"$d"/*.{png,jpg,jpeg} "src/content/featured/$d/" 2>/dev/null || true
done

# Fonts
mkdir -p public/fonts
cp src/fonts/Calibre/*.woff2 public/fonts/
cp src/fonts/SFMono/*.woff2 public/fonts/

# Favicons + logo
mkdir -p public/favicons
cp src/images/favicons/apple-icon-180x180.png public/favicons/
cp src/images/favicons/favicon-16x16.png public/favicons/
cp src/images/favicons/favicon-32x32.png public/favicons/
cp src/images/favicons/favicon.ico public/favicons/
cp src/images/logo.png public/favicons/

# Open Graph images + portrait
cp static/og.png static/og@2x.png public/
mkdir -p src/assets
cp src/images/me.jpg src/assets/

# New binaries stored as base64
find assets-b64 -name '*.b64' -print0 | while IFS= read -r -d '' f; do
  rel="${f#assets-b64/}"
  out="${rel%.b64}"
  mkdir -p "$(dirname "$out")"
  base64 -d "$f" > "$out"
done

# Leftover Gatsby files that conflict with Astro routing/imports
rm -f src/pages/404.js src/pages/archive.js src/pages/index.js src/config.js
rm -rf src/pages/pensieve

echo "Assets prepared."
