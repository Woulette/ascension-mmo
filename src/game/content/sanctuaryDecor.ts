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
  asset("angel-statue", "monuments"),
  asset("stairs", "structures"),
  asset("landing-north", "structures"),
  asset("landing-south", "structures"),
  asset("bridge-middle", "structures"),
  asset("bridge-west", "structures"),
  asset("bridge-east", "structures"),
  asset("crystal-pillar", "structures"),
  asset("cliff-platform-a", "structures"),
  asset("cliff-platform-b", "structures"),
  asset("cliff-platform-c", "structures"),
  asset("cliff-platform-d", "structures"),
  asset("rock-small", "props"),
  asset("rocks-medium", "props"),
  asset("rocks-large", "props"),
  asset("flowers-white", "props"),
  asset("flowers-blue", "props"),
  asset("flowers-mixed", "props"),
  asset("grass-tuft", "props"),
  asset("shrub", "props"),
  asset("ivy", "props"),
  asset("sky-tree", "props"),
  asset("stone-block", "props"),
  asset("carved-stone", "props"),
  asset("blue-crystal", "props"),
  asset("crystal-pedestal", "props"),
  asset("floating-rock", "props"),
];

export const SANCTUARY_DECOR: readonly DecorPlacement[] = [
  { key: "cliff-platform-a", tileX: 4, tileY: 12, depth: 12 },
  { key: "cliff-platform-b", tileX: 4, tileY: 17, depth: 12 },
  { key: "cliff-platform-d", tileX: 5, tileY: 22, depth: 12 },
  { key: "cliff-platform-a", tileX: 8, tileY: 24, depth: 12 },
  { key: "cliff-platform-b", tileX: 13, tileY: 27, depth: 12 },
  { key: "cliff-platform-c", tileX: 18, tileY: 27, depth: 12 },
  { key: "cliff-platform-d", tileX: 23, tileY: 23, depth: 12 },
  { key: "cliff-platform-d", tileX: 29, tileY: 12, depth: 12 },
  { key: "cliff-platform-a", tileX: 29, tileY: 17, depth: 12 },
  { key: "cliff-platform-b", tileX: 28, tileY: 22, depth: 12 },

  { key: "angel-statue", tileX: 20.5, tileY: 14, originX: 0.5, originY: 1, depth: 18 },
  { key: "landing-north", tileX: 18, tileY: 13, depth: 22 },
  { key: "stairs", tileX: 18, tileY: 16, depth: 24 },
  { key: "landing-south", tileX: 18, tileY: 19, depth: 22 },

  { key: "bridge-west", tileX: 23, tileY: 22, depth: 28 },
  { key: "bridge-middle", tileX: 28, tileY: 22, depth: 28 },
  { key: "bridge-middle", tileX: 33, tileY: 22, depth: 28 },
  { key: "bridge-middle", tileX: 38, tileY: 22, depth: 28 },
  { key: "bridge-middle", tileX: 43, tileY: 22, depth: 28 },
  { key: "bridge-middle", tileX: 48, tileY: 22, depth: 28 },
  { key: "bridge-east", tileX: 53, tileY: 22, depth: 28 },

  { key: "crystal-pillar", tileX: 16, tileY: 13, depth: 36 },
  { key: "crystal-pillar", tileX: 24, tileY: 13, depth: 36 },
  { key: "crystal-pillar", tileX: 16, tileY: 18, depth: 36 },
  { key: "crystal-pillar", tileX: 24, tileY: 18, depth: 36 },
  { key: "crystal-pedestal", tileX: 17, tileY: 20, depth: 36 },
  { key: "crystal-pedestal", tileX: 23, tileY: 20, depth: 36 },

  { key: "flowers-white", tileX: 9, tileY: 17, depth: 32 },
  { key: "flowers-blue", tileX: 12, tileY: 20, depth: 32 },
  { key: "flowers-mixed", tileX: 25, tileY: 20, depth: 32 },
  { key: "flowers-blue", tileX: 9, tileY: 23, depth: 32 },
  { key: "flowers-white", tileX: 26, tileY: 23, depth: 32 },
  { key: "grass-tuft", tileX: 14, tileY: 24, depth: 32 },
  { key: "shrub", tileX: 8, tileY: 21, depth: 33 },
  { key: "shrub", tileX: 29, tileY: 17, depth: 33 },
  { key: "rocks-medium", tileX: 12, tileY: 15, depth: 34 },
  { key: "rocks-large", tileX: 28, tileY: 21, depth: 34 },
  { key: "rock-small", tileX: 15, tileY: 26, depth: 34 },
  { key: "carved-stone", tileX: 25, tileY: 15, depth: 34 },
  { key: "ivy", tileX: 6, tileY: 22, depth: 35 },

  { key: "flowers-mixed", tileX: 60, tileY: 21, depth: 32 },
  { key: "flowers-blue", tileX: 67, tileY: 18, depth: 32 },
  { key: "flowers-white", tileX: 73, tileY: 24, depth: 32 },
  { key: "rocks-large", tileX: 62, tileY: 28, depth: 34 },
  { key: "stone-block", tileX: 70, tileY: 20, depth: 34 },
  { key: "blue-crystal", tileX: 74, tileY: 31, depth: 34 },
  { key: "sky-tree", tileX: 58, tileY: 33, depth: 34 },
];
