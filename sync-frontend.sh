#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$DIR/frontend/"
DST="$DIR/src/main/resources/static/"

mkdir -p "$DST"
if command -v rsync >/dev/null 2>&1; then
  rsync -av --delete --exclude="fonts_list.txt" "$SRC" "$DST"
else
  rm -rf "$DST"/*
  cp -R "$SRC"/* "$DST"/
  rm -f "$DST/fonts_list.txt"
fi

echo "Synced frontend/ -> src/main/resources/static/ successfully."
