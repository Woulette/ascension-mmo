#!/usr/bin/env bash

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="$ROOT/art/source/decor"
OUT="$ROOT/public/game/decor"
HERO_OUT="$ROOT/public/game/characters/hero"
TMP="${TMPDIR:-/tmp}/ascension-decor-build"

rm -rf "$TMP"
mkdir -p "$TMP/terrain" "$TMP/fit" "$OUT/terrain" "$OUT/structures" "$OUT/props" "$OUT/monuments" "$OUT/fx" "$HERO_OUT"

terrain="$SOURCE/terrain-atlas-alpha.png"
architecture="$SOURCE/architecture-atlas-alpha.png"
props="$SOURCE/props-atlas-alpha.png"
statue="$SOURCE/angel-statue-alpha.png"
massif="$SOURCE/sanctuary-massif-alpha.png"
sanctuary_scene_v2="$SOURCE/sanctuary-scene-v2-alpha.png"
east_island_rim="$SOURCE/east-island-rim-alpha.png"
sky_bridge_v3="$SOURCE/sky-bridge-v3-alpha.png"
hero_idle="$SOURCE/hero-idle-alpha.png"
effects="$SOURCE/environment-fx-alpha.png"
cliffs="$SOURCE/cliff-edge-atlas-alpha.png"
cliffs_v2="$SOURCE/cliff-edge-atlas-v2-alpha.png"
side_cliffs_v2="$SOURCE/side-cliffs-v2-alpha.png"
details="$SOURCE/sanctuary-detail-atlas-alpha.png"
compact="$SOURCE/compact-architecture-atlas-alpha.png"

crop_tile() {
  local name="$1"
  local geometry="$2"
  convert "$terrain" -crop "$geometry" +repage -filter point -resize 48x48! "$TMP/terrain/$name.png"
}

# Four nearby patches from the same grass panel keep one ground tone while
# retaining enough texture variation to avoid an obvious repeated stamp.
crop_tile 00-grass-a 48x48+110+105
crop_tile 01-grass-b 48x48+158+105
crop_tile 02-grass-c 48x48+110+153
crop_tile 03-grass-d 48x48+158+153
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

montage "$TMP"/terrain/*.png -tile 4x4 -geometry 48x48+0+0 -background none "$TMP/sanctuary-terrain-base.png"
# Bring the generated yellow-green board back to the calmer olive palette of
# the approved reference while keeping the path stone warm and readable.
convert "$TMP/sanctuary-terrain-base.png" -modulate 90,78,104 \
  "PNG32:$OUT/terrain/sanctuary-terrain.png"

fit_asset() {
  local input="$1"
  local geometry="$2"
  local size="$3"
  local output="$4"
  local cell="$TMP/fit/$(basename "$output").cell.png"
  local width height x y cell_width cell_height padding left top right bottom

  convert "$input" -crop "$geometry" +repage "PNG32:$cell"

  # The generated alpha boards can contain faint pixels along a cell boundary.
  # Determine the content box from a solid-alpha mask, then crop the untouched
  # RGBA cell so translucent antialiasing around the actual artwork is retained.
  read -r width height x y < <(
    convert "$cell" -alpha extract -threshold 35% -trim \
      -format '%w %h %X %Y\n' info:
  )

  if [[ -z "${width:-}" || "$width" -le 1 || "$height" -le 1 ]]; then
    echo "Impossible de détourer $output depuis $geometry" >&2
    exit 1
  fi

  x="${x#+}"
  y="${y#+}"
  cell_width="$(identify -format '%w' "$cell")"
  cell_height="$(identify -format '%h' "$cell")"
  padding=6
  left=$((x > padding ? x - padding : 0))
  top=$((y > padding ? y - padding : 0))
  right=$((x + width + padding < cell_width ? x + width + padding : cell_width))
  bottom=$((y + height + padding < cell_height ? y + height + padding : cell_height))

  convert "$cell" \
    -crop "$((right - left))x$((bottom - top))+${left}+${top}" +repage \
    -channel A -level 5%,100% +channel \
    -filter point -resize "$size" \
    -gravity south -background none -extent "$size" \
    "PNG32:$output"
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

# Complete floating-island boundary kit. The source is a 4 × 4 atlas and the
# row-major mapping below is intentionally stable for map data and previews.
fit_asset "$cliffs" 313x313+0+0 240x240 "$OUT/structures/cliff-edge-south-a.png"
fit_asset "$cliffs" 314x313+313+0 240x240 "$OUT/structures/cliff-edge-south-b.png"
fit_asset "$cliffs" 313x313+627+0 240x240 "$OUT/structures/cliff-edge-west-a.png"
fit_asset "$cliffs" 314x313+940+0 240x240 "$OUT/structures/cliff-edge-east-a.png"
fit_asset "$cliffs" 313x314+0+313 240x240 "$OUT/structures/cliff-corner-nw.png"
fit_asset "$cliffs" 314x314+313+313 240x240 "$OUT/structures/cliff-corner-ne.png"
fit_asset "$cliffs" 313x314+627+313 240x240 "$OUT/structures/cliff-corner-sw.png"
fit_asset "$cliffs" 314x314+940+313 240x240 "$OUT/structures/cliff-corner-se.png"
fit_asset "$cliffs" 313x290+0+627 240x240 "$OUT/structures/cliff-inner-nw.png"
fit_asset "$cliffs" 314x290+313+627 240x240 "$OUT/structures/cliff-inner-ne.png"
fit_asset "$cliffs" 313x290+627+627 240x240 "$OUT/structures/cliff-inner-sw.png"
fit_asset "$cliffs" 314x290+940+627 240x240 "$OUT/structures/cliff-inner-se.png"
fit_asset "$cliffs" 313x354+0+900 240x288 "$OUT/structures/cliff-waterfall.png"
fit_asset "$cliffs" 314x354+313+900 240x240 "$OUT/structures/cliff-ivy.png"
fit_asset "$cliffs" 313x354+627+900 240x240 "$OUT/structures/cliff-rubble.png"
fit_asset "$cliffs" 314x354+940+900 240x240 "$OUT/structures/cliff-ruin.png"

# Calm, tileable sanctuary border kit. Unlike the legacy pieces above, these
# modules contain no flowers, boulders or complete mini-island silhouettes.
# Their content reaches the intended join edges so the first area can read as
# one continuous plateau instead of a pile of decorated blocks.
fit_asset "$cliffs_v2" 418x418+0+0 240x144 "$OUT/structures/cliff-v2-south-a.png"
fit_asset "$cliffs_v2" 418x418+836+836 240x144 "$OUT/structures/cliff-v2-south-b.png"
fit_asset "$cliffs_v2" 418x418+418+0 144x240 "$OUT/structures/cliff-v2-west.png"
fit_asset "$cliffs_v2" 418x418+836+0 144x240 "$OUT/structures/cliff-v2-east.png"
fit_asset "$cliffs_v2" 418x418+0+418 240x240 "$OUT/structures/cliff-v2-corner-nw.png"
fit_asset "$cliffs_v2" 418x418+836+418 240x240 "$OUT/structures/cliff-v2-corner-ne.png"
fit_asset "$cliffs_v2" 418x418+0+836 240x240 "$OUT/structures/cliff-v2-corner-sw.png"
fit_asset "$cliffs_v2" 418x418+418+836 336x288 "$OUT/structures/cliff-v2-waterfall.png"

# Map-scale side boundaries: one coherent face per side, kept as reusable
# prefabs rather than a flattened scene. Their inner grass strip joins the
# separately tiled walkable plateau.
fit_asset "$side_cliffs_v2" 836x941+0+0 288x576 "$OUT/structures/cliff-side-left-v2.png"
fit_asset "$side_cliffs_v2" 836x941+836+0 288x576 "$OUT/structures/cliff-side-right-v2.png"
convert "$OUT/structures/cliff-side-left-v2.png" -modulate 90,78,104 \
  "$TMP/cliff-side-left-v2.png"
convert "$OUT/structures/cliff-side-right-v2.png" -modulate 90,78,104 \
  "$TMP/cliff-side-right-v2.png"
mv "$TMP/cliff-side-left-v2.png" "$OUT/structures/cliff-side-left-v2.png"
mv "$TMP/cliff-side-right-v2.png" "$OUT/structures/cliff-side-right-v2.png"

# Sanctuary details: reusable ruins, vegetation clusters, terrain overlays and
# waterfall caps. These stay separate instead of being baked into a map image.
fit_asset "$details" 313x313+0+0 144x240 "$OUT/structures/ruin-column-tall.png"
fit_asset "$details" 314x313+313+0 144x144 "$OUT/structures/ruin-column-short.png"
fit_asset "$details" 313x313+627+0 192x240 "$OUT/structures/ruin-wall-star.png"
fit_asset "$details" 314x313+940+0 240x144 "$OUT/structures/ruin-wall-arches.png"
fit_asset "$details" 313x297+0+330 240x192 "$OUT/structures/ruin-corner.png"
fit_asset "$details" 314x297+313+330 192x192 "$OUT/structures/ruin-arch.png"
fit_asset "$details" 313x297+627+330 192x192 "$OUT/structures/ruin-wing.png"
fit_asset "$details" 314x297+940+330 192x192 "$OUT/structures/ruin-shrine.png"
fit_asset "$details" 313x313+0+627 144x96 "$OUT/props/vegetation-flower-rock.png"
fit_asset "$details" 314x313+313+627 144x96 "$OUT/props/vegetation-shrub-flower.png"
fit_asset "$details" 313x313+627+627 144x144 "$OUT/props/vegetation-rock-ivy.png"
fit_asset "$details" 314x313+940+627 96x96 "$OUT/props/vegetation-rubble.png"
fit_asset "$details" 313x314+0+940 144x144 "$OUT/terrain/paving-grass-overlay.png"
fit_asset "$details" 314x314+313+940 144x144 "$OUT/terrain/paving-moss-overlay.png"
fit_asset "$details" 313x314+627+940 192x192 "$OUT/fx/waterfall-lip.png"
fit_asset "$details" 314x314+940+940 192x144 "$OUT/fx/waterfall-splash.png"

# Compact route modules produced after the first in-game composition revealed
# that the original staircase dominated the whole sanctuary.
fit_asset "$compact" 627x627+0+0 240x144 "$OUT/structures/stairs-short.png"
fit_asset "$compact" 627x627+627+0 240x192 "$OUT/structures/landing-compact.png"
fit_asset "$compact" 627x627+0+627 240x192 "$OUT/structures/bridge-transition-west.png"
fit_asset "$compact" 627x627+627+627 240x192 "$OUT/structures/bridge-transition-east.png"

# Recalibrated route prefabs. The original bridge drawings occupied only about
# 163 px inside 240 px canvases, which created visible gaps when snapped to the
# grid. These production variants deliberately fill their full logical span.
convert "$OUT/structures/landing-north.png" -trim +repage -filter point \
  -resize 288x192! "PNG32:$OUT/structures/landing-v2.png"
convert "$OUT/structures/landing-north.png" -trim +repage -filter point \
  -resize 288x144! "PNG32:$OUT/structures/landing-v3.png"
convert "$OUT/structures/stairs-short.png" -trim +repage -filter point \
  -resize 240x96! "PNG32:$OUT/structures/stairs-v3.png"
convert "$OUT/structures/bridge-west.png" -trim +repage -filter point \
  -resize 240x144! "PNG32:$OUT/structures/bridge-v2-west.png"
convert "$OUT/structures/bridge-middle.png" -trim +repage -filter point \
  -resize 240x144! "PNG32:$OUT/structures/bridge-v2-middle.png"
convert "$OUT/structures/bridge-east.png" -trim +repage -filter point \
  -resize 240x144! "PNG32:$OUT/structures/bridge-v2-east.png"

# The bridge body stays below actors while this exact lower-rail crop is drawn
# above them. Keeping the overlay on a full 240 x 144 transparent canvas means
# every module still snaps to the same three-row footprint.
for section in middle east; do
  convert "$OUT/structures/bridge-v2-${section}.png" \
    -crop 240x48+0+96 +repage \
    -gravity south -background none -extent 240x144 \
    "PNG32:$OUT/structures/bridge-v2-${section}-front.png"
done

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

# Original macro-prefab generated for the non-walkable sanctuary boundary.
# It deliberately excludes the tiled floor, stairs and bridge. Its 32 x 22
# logical footprint is padded (never stretched) so the pixel density remains
# consistent with the 48 px world grid.
convert "$massif" -gravity north -background none -extent 1536x1056 \
  "PNG32:$OUT/monuments/sanctuary-massif.png"

# Cohesive world-space spawn prefab. Navigation remains a separate logical
# grid, but every visible element in the first sanctuary now shares one art
# pass and one pixel scale.
convert "$sanctuary_scene_v2" \
  "PNG32:$OUT/monuments/sanctuary-scene-v2.png"

# One continuous bridge avoids the visible repetition and scale mismatch of
# the old five-tile modules. The lower crop is redrawn above the actor so the
# near railing and deep arches retain correct occlusion.
convert "$sky_bridge_v3" -trim +repage -filter point -resize 1200x \
  -gravity north -background none -extent 1200x384 \
  "PNG32:$OUT/structures/sky-bridge-v3.png"
convert "$OUT/structures/sky-bridge-v3.png" \
  -crop 1200x240+0+144 +repage \
  -gravity south -background none -extent 1200x384 \
  "PNG32:$TMP/sky-bridge-v3-front.png"
mv "$TMP/sky-bridge-v3-front.png" "$OUT/structures/sky-bridge-v3-front.png"

# A real original hero replaces the temporary navigation orb. The transparent
# 96 px canvas keeps feet placement stable while preserving the source ratio.
convert "$hero_idle" -trim +repage -filter point -resize x96 \
  -gravity south -background none -extent 96x96 \
  "PNG32:$HERO_OUT/idle.png"

# Secondary open-world island: only its non-walkable rim is baked. The tiled
# playable interior and the bridge entrance remain runtime terrain.
convert "$east_island_rim" -gravity north -background none -extent 1536x1056 \
  "PNG32:$OUT/monuments/east-island-rim.png"

mkdir -p "$TMP/waterfall" "$TMP/cloud"
for index in 0 1 2 3; do
  x=$((index * 429))
  fit_asset "$effects" "429x620+${x}+0" 192x384 "$TMP/waterfall/$index.png"
  fit_asset "$effects" "429x296+${x}+620" 288x144 "$TMP/cloud/$index.png"
done

montage "$TMP"/waterfall/*.png -tile 4x1 -geometry 192x384+0+0 -background none "$OUT/fx/waterfall.png"
montage "$TMP"/cloud/*.png -tile 4x1 -geometry 288x144+0+0 -background none "$OUT/fx/cloud-mist.png"

echo "Décor modulaire construit dans public/game/decor"
