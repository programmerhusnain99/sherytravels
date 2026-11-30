#!/usr/bin/env bash
# Sync owner-provided Hajj images into clean, web-safe, LOOPABLE folders under
# public/images/hajj/pages/hajj/. Re-run after adding source images.
#   hero.jpg / everyone.jpg / transparent.jpg   the 3 single-image sections
#   cards/card-NN.<ext>      "Our USA Hajj Packages" grid   (site loops over ALL)
#   explore/explore-NN.<ext> "Explore more packages"        (site loops over ALL)
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="public/sherry travels/Hajj"
DST="public/images/hajj/pages/hajj"
rm -rf "$DST"; mkdir -p "$DST/cards" "$DST/explore"

# the 3 section images (keep source extension -> .jpg here)
cp "$SRC/hero 1.jpg"    "$DST/hero.jpg"
cp "$SRC/hero 1-01.jpg" "$DST/everyone.jpg"
cp "$SRC/hero 5-01.jpg" "$DST/transparent.jpg"

# copy every *.ext of a folder into <dst> as <prefix>-NN.<ext> (numeric sort)
copy_all () { # $1=srcdir $2=dstdir $3=prefix [exclude basenames...]
  local srcdir="$1" dstdir="$2" prefix="$3"; shift 3
  local n=0
  while IFS= read -r f; do
    local base; base="$(basename "$f")" ext="${f##*.}"
    for ex in "$@"; do [[ "$base" == "$ex" ]] && continue 2; done
    n=$((n+1)); printf -v num "%02d" "$n"
    cp "$f" "$dstdir/$prefix-$num.$ext"
  done < <(find "$srcdir" -maxdepth 1 -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' \) | sort -V)
}

# cards = hero 2-* in the main folder (exclude the 3 section images)
copy_all "$SRC" "$DST/cards" card "hero 1.jpg" "hero 1-01.jpg" "hero 5-01.jpg"
# explore = everything in the Explore more packages subfolder
copy_all "$SRC/Explore more packages" "$DST/explore" explore

echo "=== hajj synced ==="
echo "sections: $(ls "$DST"/*.jpg 2>/dev/null | sed 's#.*/##' | tr '\n' ' ')"
echo "cards ($(ls "$DST/cards" | wc -l)):   $(ls "$DST/cards" | tr '\n' ' ')"
echo "explore ($(ls "$DST/explore" | wc -l)): $(ls "$DST/explore" | tr '\n' ' ')"
