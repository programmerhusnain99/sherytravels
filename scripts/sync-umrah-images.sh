#!/usr/bin/env bash
# Sync owner-provided Umrah images from the "sherry travels" source folders into
# clean, web-safe, LOOPABLE folders under public/images/umrah/pages/<page>/.
#   <page>/hero.jpg          section image 1 (hero arch)
#   <page>/highlight.jpg     section image 2 (Spiritual Highlights arch; not seasonal)
#   <page>/cards/card-NN.jpg    package-card grid  (the site loops over ALL of these)
#   <page>/explore/explore-NN.jpg  "Explore more packages"  (the site loops over ALL)
# Re-run this whenever new source images are added; the site picks them up on build.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="public/sherry travels/Umerah"
DST="public/images/umrah/pages"
rm -rf "$DST"

# copy a whole folder's *.jpg into <dst> as <prefix>-NN.jpg (sorted, zero-padded)
copy_all () { # $1=srcdir $2=dstdir $3=prefix [exclude-glob...]
  local srcdir="$1" dstdir="$2" prefix="$3"; shift 3
  mkdir -p "$dstdir"; local n=0
  while IFS= read -r f; do
    local skip=""
    for ex in "$@"; do [[ "$(basename "$f")" == $ex ]] && skip=1; done
    [[ -n "$skip" ]] && continue
    n=$((n+1)); printf -v num "%02d" "$n"
    cp "$f" "$dstdir/$prefix-$num.jpg"
  done < <(find "$srcdir" -maxdepth 1 -name '*.jpg' | sort -V)
}

# page | source-subfolder | hero file | highlight file(or -) | card-exclude-list
sync_page () { # $1=page $2=srcsub $3=hero $4=highlight $5...=card-excludes
  local page="$1" sub="$2" hero="$3" hi="$4"; shift 4
  cp "$SRC/$sub/$hero" "$DST/$page/hero.jpg" 2>/dev/null || mkdir -p "$DST/$page" && cp "$SRC/$sub/$hero" "$DST/$page/hero.jpg"
  [[ "$hi" != "-" ]] && cp "$SRC/$sub/$hi" "$DST/$page/highlight.jpg"
  copy_all "$SRC/$sub" "$DST/$page/cards" card "$hero" "$hi" "$@"
  copy_all "$SRC/$sub/Explore more packages" "$DST/$page/explore" explore
}

sync_page index   "umera packge" "hero 3-01.jpg" "hero 6-02.jpg"
sync_page 3-star  "3 star"       "hero 1-01.jpg" "hero 1-02.jpg"
sync_page 4-star  "4 star"       "hero 1-01.jpg" "hero 1-02.jpg"
sync_page 5-star  "5 star"       "hero 1-01.jpg" "hero 1-02.jpg"
sync_page december "decembr"     "hero 1-01.jpg" "-"
sync_page ramadan  "ramdan"      "hero 1-01.jpg" "-"

echo "=== synced ==="
for p in index 3-star 4-star 5-star december ramadan; do
  printf "%-9s hero:%s highlight:%s cards:%s explore:%s\n" "$p" \
    "$([ -f "$DST/$p/hero.jpg" ] && echo y || echo n)" \
    "$([ -f "$DST/$p/highlight.jpg" ] && echo y || echo n)" \
    "$(ls "$DST/$p/cards" 2>/dev/null | wc -l)" \
    "$(ls "$DST/$p/explore" 2>/dev/null | wc -l)"
done
