import { access, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const png = (assetPath, width, height, alpha = true, gridAligned = true) => ({
  path: assetPath,
  width,
  height,
  alpha,
  gridAligned,
});

const assets = [
  png("public/game/decor/terrain/sanctuary-terrain.png", 192, 192),
  png("public/game/decor/monuments/angel-statue.png", 864, 672),
  png("public/game/decor/monuments/sanctuary-massif.png", 1536, 1056),
  png("public/game/decor/monuments/sanctuary-scene-v2.png", 1536, 1024, true, false),
  png("public/game/decor/monuments/east-island-rim.png", 1536, 1056),
  png("public/game/decor/fx/waterfall.png", 768, 384),
  png("public/game/decor/fx/cloud-mist.png", 1152, 144),

  png("public/game/decor/structures/stairs.png", 240, 192),
  png("public/game/decor/structures/stairs-short.png", 240, 144),
  png("public/game/decor/structures/stairs-v3.png", 240, 96),
  png("public/game/decor/structures/landing-north.png", 240, 192),
  png("public/game/decor/structures/landing-south.png", 240, 192),
  png("public/game/decor/structures/landing-compact.png", 240, 192),
  png("public/game/decor/structures/landing-v2.png", 288, 192),
  png("public/game/decor/structures/landing-v3.png", 288, 144),
  png("public/game/decor/structures/bridge-middle.png", 240, 144),
  png("public/game/decor/structures/bridge-west.png", 240, 144),
  png("public/game/decor/structures/bridge-east.png", 240, 144),
  png("public/game/decor/structures/bridge-v2-west.png", 240, 144),
  png("public/game/decor/structures/bridge-v2-middle.png", 240, 144),
  png("public/game/decor/structures/bridge-v2-east.png", 240, 144),
  png("public/game/decor/structures/bridge-v2-middle-front.png", 240, 144),
  png("public/game/decor/structures/bridge-v2-east-front.png", 240, 144),
  png("public/game/decor/structures/sky-bridge-v3.png", 1200, 384),
  png("public/game/decor/structures/sky-bridge-v3-front.png", 1200, 384),
  png("public/game/decor/structures/bridge-transition-west.png", 240, 192),
  png("public/game/decor/structures/bridge-transition-east.png", 240, 192),
  png("public/game/decor/structures/railing-north.png", 192, 96),
  png("public/game/decor/structures/railing-south.png", 192, 96),
  png("public/game/decor/structures/railing-west-cap.png", 96, 96),
  png("public/game/decor/structures/railing-east-cap.png", 96, 96),
  png("public/game/decor/structures/pillar.png", 48, 96),
  png("public/game/decor/structures/crystal-pillar.png", 48, 96),
  ...["a", "b", "c", "d"].map((variant) =>
    png(`public/game/decor/structures/cliff-platform-${variant}.png`, 240, 240),
  ),
  png("public/game/decor/structures/cliff-edge-south-a.png", 240, 240),
  png("public/game/decor/structures/cliff-edge-south-b.png", 240, 240),
  png("public/game/decor/structures/cliff-edge-west-a.png", 240, 240),
  png("public/game/decor/structures/cliff-edge-east-a.png", 240, 240),
  png("public/game/decor/structures/cliff-corner-nw.png", 240, 240),
  png("public/game/decor/structures/cliff-corner-ne.png", 240, 240),
  png("public/game/decor/structures/cliff-corner-sw.png", 240, 240),
  png("public/game/decor/structures/cliff-corner-se.png", 240, 240),
  png("public/game/decor/structures/cliff-inner-nw.png", 240, 240),
  png("public/game/decor/structures/cliff-inner-ne.png", 240, 240),
  png("public/game/decor/structures/cliff-inner-sw.png", 240, 240),
  png("public/game/decor/structures/cliff-inner-se.png", 240, 240),
  png("public/game/decor/structures/cliff-waterfall.png", 240, 288),
  png("public/game/decor/structures/cliff-ivy.png", 240, 240),
  png("public/game/decor/structures/cliff-rubble.png", 240, 240),
  png("public/game/decor/structures/cliff-ruin.png", 240, 240),
  png("public/game/decor/structures/cliff-v2-south-a.png", 240, 144),
  png("public/game/decor/structures/cliff-v2-south-b.png", 240, 144),
  png("public/game/decor/structures/cliff-v2-west.png", 144, 240),
  png("public/game/decor/structures/cliff-v2-east.png", 144, 240),
  png("public/game/decor/structures/cliff-v2-corner-nw.png", 240, 240),
  png("public/game/decor/structures/cliff-v2-corner-ne.png", 240, 240),
  png("public/game/decor/structures/cliff-v2-corner-sw.png", 240, 240),
  png("public/game/decor/structures/cliff-v2-waterfall.png", 336, 288),
  png("public/game/decor/structures/cliff-side-left-v2.png", 288, 576),
  png("public/game/decor/structures/cliff-side-right-v2.png", 288, 576),

  png("public/game/decor/structures/ruin-column-tall.png", 144, 240),
  png("public/game/decor/structures/ruin-column-short.png", 144, 144),
  png("public/game/decor/structures/ruin-wall-star.png", 192, 240),
  png("public/game/decor/structures/ruin-wall-arches.png", 240, 144),
  png("public/game/decor/structures/ruin-corner.png", 240, 192),
  png("public/game/decor/structures/ruin-arch.png", 192, 192),
  png("public/game/decor/structures/ruin-wing.png", 192, 192),
  png("public/game/decor/structures/ruin-shrine.png", 192, 192),

  png("public/game/decor/props/rock-small.png", 48, 48),
  png("public/game/decor/props/rocks-medium.png", 96, 96),
  png("public/game/decor/props/rocks-large.png", 144, 144),
  png("public/game/decor/props/flowers-white.png", 48, 48),
  png("public/game/decor/props/flowers-blue.png", 48, 48),
  png("public/game/decor/props/flowers-mixed.png", 96, 48),
  png("public/game/decor/props/grass-tuft.png", 48, 48),
  png("public/game/decor/props/shrub.png", 96, 96),
  png("public/game/decor/props/ivy.png", 96, 96),
  png("public/game/decor/props/sky-tree.png", 144, 192),
  png("public/game/decor/props/stone-block.png", 96, 96),
  png("public/game/decor/props/carved-stone.png", 96, 96),
  png("public/game/decor/props/blue-crystal.png", 96, 96),
  png("public/game/decor/props/crystal-pedestal.png", 48, 96),
  png("public/game/decor/props/cloud-puff.png", 144, 96),
  png("public/game/decor/props/floating-rock.png", 96, 144),
  png("public/game/decor/props/vegetation-flower-rock.png", 144, 96),
  png("public/game/decor/props/vegetation-shrub-flower.png", 144, 96),
  png("public/game/decor/props/vegetation-rock-ivy.png", 144, 144),
  png("public/game/decor/props/vegetation-rubble.png", 96, 96),

  png("public/game/decor/terrain/paving-grass-overlay.png", 144, 144),
  png("public/game/decor/terrain/paving-moss-overlay.png", 144, 144),
  png("public/game/decor/fx/waterfall-lip.png", 192, 192),
  png("public/game/decor/fx/waterfall-splash.png", 192, 144),
  png("public/game/characters/hero/idle.png", 96, 96),
];

const forbiddenRuntimeFiles = [
  "public/game/maps/celestial-sanctuary/sanctuary-map.png",
  "public/game/characters/hero/walk-down.png",
  "public/game/characters/hero/walk-left.png",
  "public/game/characters/hero/walk-right.png",
  "public/game/characters/hero/walk-up.png",
];

const readPngHeader = async (filePath) => {
  const file = await readFile(filePath);
  const header = file.subarray(0, 26);
  const iend = Buffer.from("0000000049454e44ae426082", "hex");

  const signature = header.subarray(0, 8).toString("hex");
  if (signature !== "89504e470d0a1a0a") {
    throw new Error(`${filePath} n’est pas un PNG valide.`);
  }

  if (file.length < iend.length || !file.subarray(-iend.length).equals(iend)) {
    throw new Error(`${filePath} est tronqué ou ne se termine pas par un chunk IEND valide.`);
  }

  return {
    width: header.readUInt32BE(16),
    height: header.readUInt32BE(20),
    colorType: header.readUInt8(25),
    hasTransparencyChunk: file.includes(Buffer.from("tRNS")),
  };
};

for (const asset of assets) {
  if (asset.gridAligned && (asset.width % 48 !== 0 || asset.height % 48 !== 0)) {
    throw new Error(`${asset.path}: dimensions hors grille de 48 px.`);
  }

  const absolutePath = path.resolve(process.cwd(), asset.path);
  const header = await readPngHeader(absolutePath);

  if (header.width !== asset.width || header.height !== asset.height) {
    throw new Error(
      `${asset.path}: ${header.width}×${header.height}, attendu ${asset.width}×${asset.height}.`,
    );
  }

  const hasAlpha =
    header.colorType === 4 || header.colorType === 6 || header.hasTransparencyChunk;
  if (asset.alpha && !hasAlpha) {
    throw new Error(`${asset.path}: canal alpha requis.`);
  }
}

for (const forbiddenPath of forbiddenRuntimeFiles) {
  try {
    await access(path.resolve(process.cwd(), forbiddenPath));
    throw new Error(`${forbiddenPath}: ce fond aplati ou ancien asset temporaire ne doit pas être chargé.`);
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}

console.log(`Assets modulaires validés : ${assets.length}`);
