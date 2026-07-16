#!/usr/bin/env bash

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="$ROOT/art/source/decor"
OUT="$ROOT/public/game/decor"
TMP="${TMPDIR:-/tmp}/ascension-decor-build"

rm -rf "$TMP"
mkdir -p "$TMP/terrain" "$OUT/terrain" "$OUT/structures" "$OUT/props" "$OUT/monuments" "$OUT/fx"

terrain="$SOURCE/terrain-atlas-alpha.png"
architecture="$SOURCE/architecture-atlas-alpha.png"
props="$SOURCE/props-atlas-alpha.png"
statue="$SOURCE/angel-statue-alpha.png"
effects="$SOURCE/environment-fx-alpha.png"

crop_tile() {
  local name="$1"
  local geometry="$2"
  convert "$terrain" -crop "$geometry" +repage -filter point -resize 48x48! "$TMP/terrain/$name.png"
}

# Four deterministic grass variants, four paving variants, four edges, four corners.
crop_tile 00-grass-a 48x48+150+142
crop_tile 01-grass-b 48x48+450+142
crop_tile 02-grass-c 48x48+751+142
crop_tile 03-grass-d 48x48+1052+142
crop_tile 04-paving-a 48x48+451+445
crop_tile 05-paving-b 48x48+751+445
crop_tile 06-paving-moss 48x48+751+1046
crop_tile 07-paving-old 48x48+1052+1046
crop_tile 08-edge-n 48x48+151+706
crop_tile 09-edge-s 48x48+451+754
crop_tile 10-edge-w 48x48+754+754
crop_tile 11-edge-e 48x48+1054+754
crop_tile 12-corner-nw 48x48+151+998
crop_tile 13-corner-ne 48x48+1054+998
crop_tile 14-corner-sw 48x48+451+1094
crop_tile 15-corner-se 48x48+754+1094

montage "$TMP"/terrain/*.png -tile 4x4 -geometry 48x48+0+0 -background none "$OUT/terrain/sanctuary-terrain.png"

fit_asset() {
  local input="$1"
  local geometry="$2"
  local size="$3"
  local output="$4"
  convert "$input" -crop "$geometry" +repage -trim +repage -filter point -resize "$size" -gravity south -background none -extent "$size" "$output"
}

# Structure prefabs: each file is placed on the 48 px grid, never baked into a map image.
fit_asset "$architecture" 313x313+0+0 240x192 "$OUT/structures/stairs.png"
fit_asset "$architecture" 313x313+313+0 240x192 "$OUT/structures/landing-north.png"
fit_asset "$architecture" 313x313+627+0 240x192 "$OUT/structures/landing-south.png"
fit_asset "$architecture" 314x313+940+0 240x144 "$OUT/structures/bridge-middle.png"
fit_asset "$architecture" 313x313+0+313 240x144 "$OUT/structures/bridge-west.png"
fit_asset "$architecture" 313x313+313+313 240x144 "$OUT/structures/bridge-east.png"
fit_asset "$architecture" 313x313+627+313 192x96 "$OUT/structures/railing-north.png"
fit_asset "$architecture" 314x313+940+313 192x96 "$OUT/structures/railing-south.png"
fit_asset "$architecture" 313x313+0+627 96x96 "$OUT/structures/railing-west-cap.png"
fit_asset "$architecture" 313x313+313+627 96x96 "$OUT/structures/railing-east-cap.png"
fit_asset "$architecture" 313x313+627+627 48x96 "$OUT/structures/pillar.png"
fit_asset "$architecture" 314x313+940+627 48x96 "$OUT/structures/crystal-pillar.png"
fit_asset "$architecture" 313x314+0+940 240x240 "$OUT/structures/cliff-platform-a.png"
fit_asset "$architecture" 313x314+313+940 240x240 "$OUT/structures/cliff-platform-b.png"
fit_asset "$architecture" 313x314+627+940 240x240 "$OUT/structures/cliff-platform-c.png"
fit_asset "$architecture" 314x314+940+940 240x240 "$OUT/structures/cliff-platform-d.png"

# Natural props. Their collision footprints are declared separately in TypeScript.
fit_asset "$props" 312x312+1+1 48x48 "$OUT/props/rock-small.png"
fit_asset "$props" 312x312+314+1 96x96 "$OUT/props/rocks-medium.png"
fit_asset "$props" 312x312+627+1 144x144 "$OUT/props/rocks-large.png"
fit_asset "$props" 312x312+941+1 48x48 "$OUT/props/flowers-white.png"
fit_asset "$props" 312x312+1+314 48x48 "$OUT/props/flowers-blue.png"
fit_asset "$props" 312x312+314+314 96x48 "$OUT/props/flowers-mixed.png"
fit_asset "$props" 312x312+627+314 48x48 "$OUT/props/grass-tuft.png"
fit_asset "$props" 312x312+941+314 96x96 "$OUT/props/shrub.png"
fit_asset "$props" 312x312+1+627 96x96 "$OUT/props/ivy.png"
fit_asset "$props" 312x312+314+627 144x192 "$OUT/props/sky-tree.png"
fit_asset "$props" 312x312+627+627 96x96 "$OUT/props/stone-block.png"
fit_asset "$props" 312x312+941+627 96x96 "$OUT/props/carved-stone.png"
fit_asset "$props" 312x313+1+940 96x96 "$OUT/props/blue-crystal.png"
fit_asset "$props" 312x313+314+940 48x96 "$OUT/props/crystal-pedestal.png"
fit_asset "$props" 312x313+627+940 144x96 "$OUT/props/cloud-puff.png"
fit_asset "$props" 312x313+941+940 96x144 "$OUT/props/floating-rock.png"

convert "$statue" -trim +repage -filter point -resize 864x672 -gravity south -background none -extent 864x672 "$OUT/monuments/angel-statue.png"

mkdir -p "$TMP/waterfall" "$TMP/cloud"
for index in 0 1 2 3; do
  x=$((index * 429))
  fit_asset "$effects" "429x620+${x}+0" 192x384 "$TMP/waterfall/$index.png"
  fit_asset "$effects" "429x296+${x}+620" 288x144 "$TMP/cloud/$index.png"
done

montage "$TMP"/waterfall/*.png -tile 4x1 -geometry 192x384+0+0 -background none "$OUT/fx/waterfall.png"
montage "$TMP"/cloud/*.png -tile 4x1 -geometry 288x144+0+0 -background none "$OUT/fx/cloud-mist.png"

echo "Décor modulaire construit dans public/game/decor"
