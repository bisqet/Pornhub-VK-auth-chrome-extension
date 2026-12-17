#!/usr/bin/env bash
# Build Chrome Web Store upload ZIP (runtime files only). No npm required.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$ROOT/manifest.json" | head -1)"
OUT_DIR="$ROOT/store/build"
OUT_ZIP="$OUT_DIR/ph-vk-auth-${VERSION}.zip"

mkdir -p "$OUT_DIR"
rm -f "$OUT_ZIP" "$OUT_DIR"/pornhub-vk-auth-*.zip
(
  cd "$ROOT"
  zip -r "$OUT_ZIP" \
    manifest.json \
    _locales \
    content/adBlock.js \
    img/icon-16.png \
    img/icon-48.png \
    img/icon-128.png \
    -x '*.DS_Store'
)

echo "Created $OUT_ZIP"