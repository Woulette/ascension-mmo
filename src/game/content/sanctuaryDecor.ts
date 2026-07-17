export interface DecorTexture {
  readonly key: string;
  readonly url: string;
}

export interface DecorPlacement {
  readonly key: string;
  readonly tileX: number;
  readonly tileY: number;
  readonly originX?: number;
  readonly originY?: number;
  readonly depth: number;
  readonly flipX?: boolean;
}

const asset = (key: string, folder: string, filename = `${key}.png`): DecorTexture => ({
  key,
  url: `/game/decor/${folder}/${filename}`,
});

export const DECOR_TEXTURES: readonly DecorTexture[] = [
  asset("sanctuary-massif", "monuments"),
  asset("east-island-rim", "monuments"),
  asset("stairs-v3", "structures"),
  asset("landing-v3", "structures"),
  asset("bridge-v2-middle", "structures"),
  asset("bridge-v2-east", "structures"),
  asset("bridge-v2-middle-front", "structures"),
  asset("bridge-v2-east-front", "structures"),
  asset("crystal-pillar", "structures"),
  asset("rock-small", "props"),
  asset("rocks-medium", "props"),
  asset("rocks-large", "props"),
  asset("flowers-white", "props"),
  asset("flowers-blue", "props"),
  asset("flowers-mixed", "props"),
  asset("grass-tuft", "props"),
  asset("stone-block", "props"),
  asset("floating-rock", "props"),
];

const SANCTUARY_VEGETATION: readonly DecorPlacement[] = [
  // The massif already carries most of the visual richness. These restrained
  // accents soften the inner joins while the five-tile walking axis stays clear.
  { key: "flowers-mixed", tileX: 14.25, tileY: 13.5, depth: 32 },
  { key: "rocks-medium", tileX: 14.2, tileY: 16.4, depth: 32 },
  { key: "flowers-blue", tileX: 14.45, tileY: 20.2, depth: 32 },
  { key: "grass-tuft", tileX: 15.1, tileY: 23.3, depth: 32 },
  { key: "rock-small", tileX: 14.6, tileY: 25.5, depth: 32 },
  { key: "flowers-white", tileX: 15.4, tileY: 27, depth: 32 },
  { key: "stone-block", tileX: 15.6, tileY: 18.2, depth: 31 },
  { key: "flowers-white", tileX: 24.9, tileY: 13.6, depth: 32 },
  { key: "rocks-medium", tileX: 24.8, tileY: 16.1, depth: 32 },
  { key: "flowers-blue", tileX: 25.2, tileY: 19.4, depth: 32 },
  { key: "rocks-large", tileX: 23.7, tileY: 25.7, depth: 32 },
  { key: "flowers-mixed", tileX: 24.3, tileY: 27.2, depth: 32 },
];

export const SANCTUARY_DECOR: readonly DecorPlacement[] = [
  // One original non-walkable macro-prefab unifies the statue, temple wall,
  // organic cliffs and two waterfalls. The floor and route remain real tiles.
  { key: "sanctuary-massif", tileX: 4, tileY: 5, depth: 12 },
  { key: "east-island-rim", tileX: 46, tileY: 12, depth: 12 },
  { key: "landing-v3", tileX: 17.5, tileY: 13, depth: 22 },
  { key: "stairs-v3", tileX: 18, tileY: 15.75, depth: 24 },

  // Every five-tile source contains both end columns. Advancing by four tiles
  // overlaps one column at each join, producing a single support instead of
  // the former doubled pairs. The foreground crops mask actors at the low rail.
  { key: "bridge-v2-middle", tileX: 22, tileY: 21, depth: 28 },
  { key: "bridge-v2-middle", tileX: 26, tileY: 21, depth: 28 },
  { key: "bridge-v2-middle", tileX: 30, tileY: 21, depth: 28 },
  { key: "bridge-v2-middle", tileX: 34, tileY: 21, depth: 28 },
  { key: "bridge-v2-middle", tileX: 38, tileY: 21, depth: 28 },
  { key: "bridge-v2-east", tileX: 42, tileY: 21, depth: 28 },

  { key: "bridge-v2-middle-front", tileX: 22, tileY: 21, depth: 70 },
  { key: "bridge-v2-middle-front", tileX: 26, tileY: 21, depth: 70 },
  { key: "bridge-v2-middle-front", tileX: 30, tileY: 21, depth: 70 },
  { key: "bridge-v2-middle-front", tileX: 34, tileY: 21, depth: 70 },
  { key: "bridge-v2-middle-front", tileX: 38, tileY: 21, depth: 70 },
  { key: "bridge-v2-east-front", tileX: 42, tileY: 21, depth: 70 },

  { key: "crystal-pillar", tileX: 16, tileY: 14, depth: 36 },
  { key: "crystal-pillar", tileX: 24, tileY: 14, depth: 36 },
  { key: "crystal-pillar", tileX: 16, tileY: 19, depth: 36 },
  { key: "crystal-pillar", tileX: 24, tileY: 19, depth: 36 },

  ...SANCTUARY_VEGETATION,
];
