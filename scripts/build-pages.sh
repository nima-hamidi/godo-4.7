#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="${1:-_site}"
if [[ "$SITE_DIR" != /* ]]; then
  SITE_DIR="$ROOT_DIR/$SITE_DIR"
fi
DOCS_DIR="$SITE_DIR/docs"
WORK_DIR="$(mktemp -d)"
MAX_SITE_BYTES=1000000000
DOWNLOAD_URL_TEMPLATE="${DRIVE_DOWNLOAD_URL_TEMPLATE:-https://drive.google.com/uc?export=download&id=__FILE_ID__}"
trap 'rm -rf "$WORK_DIR"' EXIT

mkdir -p "$DOCS_DIR"
archive_count=0

while IFS=$'\t' read -r archive_name file_id; do
  [[ -z "${archive_name:-}" ]] && continue
  [[ "$archive_name" =~ ^[A-Za-z0-9._-]+\.zip$ ]] || {
    echo "Invalid archive name in manifest: $archive_name" >&2
    exit 1
  }
  [[ "$file_id" =~ ^[A-Za-z0-9_-]+$ ]] || {
    echo "Invalid Google Drive file ID for $archive_name" >&2
    exit 1
  }

  archive_path="$WORK_DIR/$archive_name"
  download_url="${DOWNLOAD_URL_TEMPLATE//__FILE_ID__/$file_id}"
  echo "[$((archive_count + 1))] Downloading $archive_name"
  curl --fail --location --silent --show-error \
    --retry 4 --retry-delay 2 --connect-timeout 30 --max-time 600 \
    "$download_url" --output "$archive_path"

  # Validate the ZIP and its paths before extraction; reject traversal and oversized builds.
  unzip -tq "$archive_path" >/dev/null
  uncompressed_bytes="$(python3 - "$archive_path" <<'PY'
import sys
import zipfile
from pathlib import PurePosixPath

archive = sys.argv[1]
with zipfile.ZipFile(archive) as zf:
    total = 0
    for info in zf.infolist():
        path = PurePosixPath(info.filename)
        if path.is_absolute() or ".." in path.parts:
            raise SystemExit(f"Unsafe path in archive: {info.filename}")
        total += info.file_size
    print(total)
PY
  )"
  current_bytes="$(du -sb "$DOCS_DIR" | cut -f1)"
  if (( current_bytes + uncompressed_bytes > MAX_SITE_BYTES )); then
    echo "The extracted documentation would exceed GitHub Pages' 1 GB published-site limit." >&2
    echo "Current bytes: $current_bytes; next archive expands to: $uncompressed_bytes." >&2
    exit 1
  fi

  unzip -oq "$archive_path" -d "$DOCS_DIR"
  rm -f "$archive_path"
  archive_count=$((archive_count + 1))
done < "$ROOT_DIR/scripts/drive-archives.tsv"

if (( archive_count != 39 )); then
  echo "Expected 39 archives, but processed $archive_count." >&2
  exit 1
fi
if [[ ! -s "$DOCS_DIR/index.html" ]]; then
  echo "The offline bundle did not produce docs/index.html." >&2
  exit 1
fi

cp "$ROOT_DIR/index.html" "$ROOT_DIR/styles.css" "$ROOT_DIR/app.js" "$ROOT_DIR/CREDITS.md" "$ROOT_DIR/.nojekyll" "$SITE_DIR/"
site_bytes="$(du -sb "$SITE_DIR" | cut -f1)"
if (( site_bytes > MAX_SITE_BYTES )); then
  echo "The assembled site exceeds GitHub Pages' 1 GB published-site limit ($site_bytes bytes)." >&2
  exit 1
fi

echo "Assembled $archive_count ZIPs into $SITE_DIR/docs (total site: $site_bytes bytes)."
