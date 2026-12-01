#!/usr/bin/env bash
# Kompres aset public/ TANPA lowering kualitas (lossless).
#
#   JPEG : jpegtran -optimize -progressive   (Huffman optimal + progressive)
#   PNG  : oxipng -o max --strip safe         (pixel identik)
#   SVG  : svgo                              (semantik identik)
#   CSS  : esbuild --minify                  (fungsional identik)
#   MP4  : ffmpeg -c copy +faststart         (stream tidak di-re-encode)
#   MP3  : ffmpeg -c:a copy                  (audio identik, metadata dibuang)
#
# Pakai:
#   bash scripts/compress-assets.sh
#
# Butuh: jpegtran, oxipng, svgo, esbuild, ffmpeg
#   npm i -D jpegtran-bin svgo esbuild && cargo install oxipng
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PUB="$ROOT/public"

command -v ffmpeg >/dev/null || { echo "ffmpeg belum ada"; exit 1; }

have() { command -v "$1" >/dev/null 2>&1; }

JPEG_BEFORE=0; JPEG_AFTER=0; JPEG_N=0
PNG_BEFORE=0; PNG_AFTER=0; PNG_N=0
SVG_BEFORE=0; SVG_AFTER=0; SVG_N=0
TEXT_BEFORE=0; TEXT_AFTER=0; TEXT_N=0
MEDIA_BEFORE=0; MEDIA_AFTER=0; MEDIA_N=0

echo "== JPEG (lossless: jpegtran) =="
if have jpegtran; then
  while IFS= read -r -d '' f; do
    before=$(stat -c %s "$f"); tmp="$f.opt"
    if jpegtran -optimize -progressive -copy all "$f" > "$tmp" 2>/dev/null && [ -s "$tmp" ]; then
      after=$(stat -c %s "$tmp")
      if [ "$after" -lt "$before" ]; then mv "$tmp" "$f"; else rm -f "$tmp"; after=$before; fi
      JPEG_BEFORE=$((JPEG_BEFORE+before)); JPEG_AFTER=$((JPEG_AFTER+after)); JPEG_N=$((JPEG_N+1))
    else rm -f "$tmp"; fi
  done < <(find "$PUB" -type f \( -iname '*.jpg' -o -iname '*.jpeg' \) -print0)
else echo "  (jpegtran belum ada, dilewati)"; fi

echo "== PNG (lossless: oxipng) =="
if have oxipng; then
  while IFS= read -r -d '' f; do
    before=$(stat -c %s "$f"); tmp="$f.opt.png"
    if oxipng -o max --strip safe -q --out "$tmp" "$f" 2>/dev/null && [ -s "$tmp" ]; then
      after=$(stat -c %s "$tmp")
      if [ "$after" -lt "$before" ]; then mv "$tmp" "$f"; else rm -f "$tmp"; after=$before; fi
      PNG_BEFORE=$((PNG_BEFORE+before)); PNG_AFTER=$((PNG_AFTER+after)); PNG_N=$((PNG_N+1))
    else rm -f "$tmp"; fi
  done < <(find "$PUB" -type f -iname '*.png' -print0)
else echo "  (oxipng belum ada, dilewati)"; fi

echo "== SVG (lossless: svgo) =="
if have svgo; then
  while IFS= read -r -d '' f; do
    before=$(stat -c %s "$f"); tmp="$f.opt.svg"
    if svgo -i "$f" -o "$tmp" --quiet 2>/dev/null && [ -s "$tmp" ]; then
      after=$(stat -c %s "$tmp")
      if [ "$after" -lt "$before" ]; then mv "$tmp" "$f"; else rm -f "$tmp"; after=$before; fi
      SVG_BEFORE=$((SVG_BEFORE+before)); SVG_AFTER=$((SVG_AFTER+after)); SVG_N=$((SVG_N+1))
    else rm -f "$tmp"; fi
  done < <(find "$PUB" -type f -iname '*.svg' -print0)
else echo "  (svgo belum ada, dilewati)"; fi

echo "== CSS vendor (lossless: esbuild --minify) =="
if have esbuild; then
  while IFS= read -r -d '' f; do
    before=$(stat -c %s "$f"); tmp="$f.min"
    if esbuild "$f" --minify --loader:.css=css --loader:.js=js --outfile="$tmp" >/dev/null 2>&1 && [ -s "$tmp" ]; then
      after=$(stat -c %s "$tmp")
      if [ "$after" -lt "$before" ]; then mv "$tmp" "$f"; else rm -f "$tmp"; after=$before; fi
      TEXT_BEFORE=$((TEXT_BEFORE+before)); TEXT_AFTER=$((TEXT_AFTER+after)); TEXT_N=$((TEXT_N+1))
    else rm -f "$tmp"; fi
  done < <(find "$PUB" -type f \( -iname '*.css' -o -iname '*.js' \) ! -iname '*.min.js' -print0)
else echo "  (esbuild belum ada, dilewati)"; fi

echo "== MP4/MP3 (buang metadata, stream tidak di-re-encode) =="
while IFS= read -r -d '' f; do
  before=$(stat -c %s "$f"); tmp="$f.opt"; ext="${f##*.}"
  if [ "$ext" = "mp4" ]; then
    ffmpeg -loglevel error -y -i "$f" -c copy -map_metadata -1 -movflags +faststart "$tmp" 2>/dev/null || true
  else
    ffmpeg -loglevel error -y -i "$f" -c:a copy -map_metadata -1 -id3v2_version 3 "$tmp" 2>/dev/null || true
  fi
  if [ -s "$tmp" ]; then
    after=$(stat -c %s "$tmp")
    if [ "$after" -le "$before" ]; then mv "$tmp" "$f"; else rm -f "$tmp"; after=$before; fi
    MEDIA_BEFORE=$((MEDIA_BEFORE+before)); MEDIA_AFTER=$((MEDIA_AFTER+after)); MEDIA_N=$((MEDIA_N+1))
  else rm -f "$tmp"; fi
done < <(find "$PUB" -type f \( -iname '*.mp4' -o -iname '*.mp3' \) -print0)

fmt() { awk -v l="$1" -v a="$2" -v b="$3" -v n="$4" 'BEGIN{ if(b>0) printf "%-6s (%3d file): %8.2f MB -> %8.2f MB (hemat %6.2f MB / %5.1f%%)\n", l, n, b/1048576, a/1048576, (b-a)/1048576, (b-a)/b*100 }'; }
echo
fmt JPEG  "$JPEG_AFTER" "$JPEG_BEFORE" "$JPEG_N"
fmt PNG   "$PNG_AFTER" "$PNG_BEFORE" "$PNG_N"
fmt SVG   "$SVG_AFTER" "$SVG_BEFORE" "$SVG_N"
fmt CSSJS "$TEXT_AFTER" "$TEXT_BEFORE" "$TEXT_N"
fmt MEDIA "$MEDIA_AFTER" "$MEDIA_BEFORE" "$MEDIA_N"
