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
  asset("stairs-v3", "structures"),
  asset("landing-v3", "structures"),
  asset("bridge-v2-middle", "structures"),
  asset("bridge-v2-east", "structures"),
  asset("crystal-pillar", "structures"),
  asset("cliff-v2-south-a", "structures"),
  asset("cliff-v2-south-b", "structures"),
  asset("cliff-side-left-v2", "structures"),
  asset("cliff-side-right-v2", "structures"),
  asset("cliff-waterfall", "structures"),
  asset("rock-small", "props"),
  asset("rocks-medium", "props"),
  asset("flowers-white", "props"),
  asset("flowers-blue", "props"),
  asset("flowers-mixed", "props"),
  asset("floating-rock", "props"),
];

const MAIN_ISLAND_CLIFFS: readonly DecorPlacement[] = [
  // One restrained continuous perimeter. Every module comes from the same
  // undecorated atlas and shares one rock scale and one grass thickness.
  { key: "cliff-side-left-v2", tileX: 4, tileY: 9, depth: 12 },
  { key: "cliff-waterfall", tileX: 4.5, tileY: 14.5, depth: 13 },

  { key: "cliff-v2-south-a", tileX: 7, tileY: 28, depth: 12 },
  { key: "cliff-v2-south-b", tileX: 12, tileY: 28, depth: 12 },
  { key: "cliff-v2-south-a", tileX: 17, tileY: 28, depth: 12 },
  { key: "cliff-v2-south-b", tileX: 22, tileY: 28, depth: 12 },

  { key: "cliff-side-right-v2", tileX: 27.5, tileY: 9, depth: 12 },
  { key: "cliff-waterfall", tileX: 28, tileY: 11.5, depth: 13, flipX: true },
];

const SANCTUARY_VEGETATION: readonly DecorPlacement[] = [
  // Ten small, peripheral accents. The central route and statue silhouette stay
  // deliberately empty so the eye always reads the intended direction first.
  { key: "rocks-medium", tileX: 10.5, tileY: 15.5, depth: 32 },
  { key: "flowers-mixed", tileX: 9.5, tileY: 18.5, depth: 32 },
  { key: "flowers-blue", tileX: 12.5, tileY: 22.5, depth: 32 },
  { key: "rock-small", tileX: 13, tileY: 26, depth: 32 },
  { key: "flowers-white", tileX: 11, tileY: 25.5, depth: 32 },
  { key: "flowers-white", tileX: 24.8, tileY: 13.5, depth: 32 },
  { key: "rocks-medium", tileX: 25.5, tileY: 16, depth: 32 },
  { key: "flowers-blue", tileX: 26, tileY: 19, depth: 32 },
];

export const SANCTUARY_DECOR: readonly DecorPlacement[] = [
  ...MAIN_ISLAND_CLIFFS,

  { key: "angel-statue", tileX: 20.5, tileY: 14, originX: 0.5, originY: 1, depth: 18 },
  { key: "landing-v3", tileX: 17.5, tileY: 13, depth: 22 },
  { key: "stairs-v3", tileX: 18, tileY: 15.75, depth: 24 },

  // A square-ended module forms a readable grid-aligned junction with the
  // vertical path; every following module touches on a five-tile boundary.
  { key: "bridge-v2-middle", tileX: 22, tileY: 21, depth: 28 },
  { key: "bridge-v2-middle", tileX: 27, tileY: 21, depth: 28 },
  { key: "bridge-v2-middle", tileX: 32, tileY: 21, depth: 28 },
  { key: "bridge-v2-middle", tileX: 37, tileY: 21, depth: 28 },
  { key: "bridge-v2-east", tileX: 42, tileY: 21, depth: 28 },

  { key: "crystal-pillar", tileX: 16.5, tileY: 14, depth: 36 },
  { key: "crystal-pillar", tileX: 23.5, tileY: 14, depth: 36 },
  { key: "crystal-pillar", tileX: 16.5, tileY: 19, depth: 36 },
  { key: "crystal-pillar", tileX: 23.5, tileY: 19, depth: 36 },

  ...SANCTUARY_VEGETATION,
];
