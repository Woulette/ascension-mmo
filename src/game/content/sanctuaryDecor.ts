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
  asset("stairs-short", "structures"),
  asset("landing-north", "structures"),
  asset("landing-south", "structures"),
  asset("landing-compact", "structures"),
  asset("bridge-middle", "structures"),
  asset("bridge-west", "structures"),
  asset("bridge-east", "structures"),
  asset("bridge-transition-west", "structures"),
  asset("bridge-transition-east", "structures"),
  asset("crystal-pillar", "structures"),
  asset("cliff-platform-a", "structures"),
  asset("cliff-platform-b", "structures"),
  asset("cliff-platform-c", "structures"),
  asset("cliff-platform-d", "structures"),
  asset("cliff-edge-south-a", "structures"),
  asset("cliff-edge-south-b", "structures"),
  asset("cliff-edge-west-a", "structures"),
  asset("cliff-edge-east-a", "structures"),
  asset("cliff-corner-nw", "structures"),
  asset("cliff-corner-ne", "structures"),
  asset("cliff-corner-sw", "structures"),
  asset("cliff-corner-se", "structures"),
  asset("cliff-inner-nw", "structures"),
  asset("cliff-inner-ne", "structures"),
  asset("cliff-inner-sw", "structures"),
  asset("cliff-inner-se", "structures"),
  asset("cliff-ivy", "structures"),
  asset("cliff-rubble", "structures"),
  asset("cliff-ruin", "structures"),
  asset("cliff-waterfall", "structures"),
  asset("ruin-column-tall", "structures"),
  asset("ruin-column-short", "structures"),
  asset("ruin-wall-star", "structures"),
  asset("ruin-wall-arches", "structures"),
  asset("ruin-corner", "structures"),
  asset("ruin-arch", "structures"),
  asset("ruin-wing", "structures"),
  asset("ruin-shrine", "structures"),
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
  asset("vegetation-flower-rock", "props"),
  asset("vegetation-shrub-flower", "props"),
  asset("vegetation-rock-ivy", "props"),
  asset("vegetation-rubble", "props"),
  asset("paving-grass-overlay", "terrain"),
  asset("paving-moss-overlay", "terrain"),
  asset("waterfall-lip", "fx"),
  asset("waterfall-splash", "fx"),
];

const MAIN_ISLAND_CLIFFS: readonly DecorPlacement[] = [
  // Modules overlap by about one tile so the edge reads as one continuous
  // cliff, not a ring of detached square platforms.
  { key: "cliff-corner-nw", tileX: 7, tileY: 10, depth: 12 },
  { key: "cliff-edge-west-a", tileX: 5, tileY: 12, depth: 12 },
  // x=4..8/y=16..21 is intentionally open for the composed left waterfall.
  { key: "cliff-inner-sw", tileX: 6, tileY: 21, depth: 12 },
  { key: "cliff-edge-west-a", tileX: 7, tileY: 23, depth: 12 },
  { key: "cliff-corner-sw", tileX: 9, tileY: 26, depth: 12 },
  { key: "cliff-edge-south-a", tileX: 12, tileY: 28, depth: 12 },
  { key: "cliff-edge-south-b", tileX: 16, tileY: 28, depth: 12 },
  { key: "cliff-ivy", tileX: 20, tileY: 28, depth: 12 },
  { key: "cliff-edge-south-a", tileX: 24, tileY: 28, depth: 12 },
  { key: "cliff-corner-se", tileX: 28, tileY: 27, depth: 12 },
  { key: "cliff-inner-ne", tileX: 29, tileY: 23, depth: 12 },
  // The upper-right gap is filled by the second composed waterfall.
  { key: "cliff-edge-east-a", tileX: 31, tileY: 21, depth: 12 },
  { key: "cliff-corner-ne", tileX: 28, tileY: 10, depth: 12 },
  { key: "cliff-rubble", tileX: 25, tileY: 27, depth: 13 },
  { key: "cliff-ruin", tileX: 10, tileY: 27, depth: 13 },
];

const EAST_ISLAND_CLIFFS: readonly DecorPlacement[] = [
  { key: "cliff-corner-nw", tileX: 44, tileY: 17, depth: 12 },
  { key: "cliff-inner-nw", tileX: 42, tileY: 27, depth: 12 },
  { key: "cliff-edge-west-a", tileX: 44, tileY: 29, depth: 12 },
  { key: "cliff-corner-sw", tileX: 47, tileY: 32, depth: 12 },
  { key: "cliff-edge-south-b", tileX: 51, tileY: 33, depth: 12 },
  { key: "cliff-edge-south-a", tileX: 54.5, tileY: 33, depth: 12 },
  // x=58..62 is reserved for the waterfall below the eastern landmass.
  { key: "cliff-edge-south-b", tileX: 63, tileY: 33, depth: 12 },
  { key: "cliff-corner-se", tileX: 65.5, tileY: 31, depth: 12 },
  { key: "cliff-edge-east-a", tileX: 67, tileY: 27, depth: 12 },
  { key: "cliff-edge-east-a", tileX: 68, tileY: 23, depth: 12 },
  { key: "cliff-edge-east-a", tileX: 66, tileY: 19, depth: 12 },
  { key: "cliff-corner-ne", tileX: 62, tileY: 17, depth: 12 },
  { key: "cliff-ivy", tileX: 48, tileY: 31, depth: 13 },
  { key: "cliff-rubble", tileX: 65, tileY: 29, depth: 13 },
];

const SANCTUARY_RUINS: readonly DecorPlacement[] = [
  { key: "ruin-column-tall", tileX: 8.5, tileY: 13, depth: 30 },
  { key: "ruin-column-short", tileX: 11, tileY: 20, depth: 30 },
  { key: "ruin-arch", tileX: 12, tileY: 21.5, depth: 30 },
  { key: "ruin-wall-star", tileX: 29, tileY: 13, depth: 30 },
  { key: "ruin-corner", tileX: 28, tileY: 19.5, depth: 30 },
  { key: "ruin-wing", tileX: 26, tileY: 21, depth: 30 },
  { key: "ruin-shrine", tileX: 25, tileY: 10.5, depth: 20 },

  { key: "ruin-column-tall", tileX: 47.5, tileY: 18, depth: 30 },
  { key: "ruin-wall-arches", tileX: 53, tileY: 18.5, depth: 30 },
  { key: "ruin-wall-star", tileX: 64.5, tileY: 19.5, depth: 30 },
  { key: "ruin-arch", tileX: 66, tileY: 25, depth: 30 },
  { key: "ruin-shrine", tileX: 51, tileY: 29, depth: 30 },
  { key: "ruin-wing", tileX: 63, tileY: 29.5, depth: 30 },
];

const SANCTUARY_VEGETATION: readonly DecorPlacement[] = [
  { key: "vegetation-flower-rock", tileX: 11, tileY: 14.5, depth: 32 },
  { key: "vegetation-shrub-flower", tileX: 7.5, tileY: 20, depth: 32 },
  { key: "vegetation-rock-ivy", tileX: 13, tileY: 26, depth: 32 },
  { key: "vegetation-rubble", tileX: 24.5, tileY: 27, depth: 32 },
  { key: "vegetation-shrub-flower", tileX: 27, tileY: 16, depth: 32 },
  { key: "vegetation-flower-rock", tileX: 29, tileY: 24, depth: 32 },
  { key: "flowers-white", tileX: 12.5, tileY: 18.5, depth: 33 },
  { key: "flowers-blue", tileX: 14.5, tileY: 20.5, depth: 33 },
  { key: "flowers-mixed", tileX: 9.5, tileY: 23.5, depth: 33 },
  { key: "flowers-blue", tileX: 15, tileY: 27, depth: 33 },
  { key: "flowers-white", tileX: 26, tileY: 15, depth: 33 },
  { key: "flowers-mixed", tileX: 25, tileY: 19, depth: 33 },
  { key: "flowers-blue", tileX: 29, tileY: 23, depth: 33 },
  { key: "grass-tuft", tileX: 15.5, tileY: 23, depth: 33 },
  { key: "grass-tuft", tileX: 25, tileY: 26.5, depth: 33 },
  { key: "rocks-medium", tileX: 12, tileY: 16, depth: 34 },
  { key: "rocks-large", tileX: 31, tileY: 17.5, depth: 34 },
  { key: "rock-small", tileX: 14, tileY: 25, depth: 34 },
  { key: "ivy", tileX: 7, tileY: 22, depth: 35 },

  { key: "vegetation-flower-rock", tileX: 50, tileY: 22, depth: 32 },
  { key: "vegetation-shrub-flower", tileX: 61, tileY: 20, depth: 32 },
  { key: "vegetation-rock-ivy", tileX: 66, tileY: 27, depth: 32 },
  { key: "vegetation-rubble", tileX: 55, tileY: 31, depth: 32 },
  { key: "flowers-mixed", tileX: 47, tileY: 27, depth: 33 },
  { key: "flowers-blue", tileX: 58, tileY: 21, depth: 33 },
  { key: "flowers-white", tileX: 64, tileY: 25, depth: 33 },
  { key: "rocks-large", tileX: 67, tileY: 29, depth: 34 },
  { key: "blue-crystal", tileX: 60, tileY: 30, depth: 34 },
  { key: "sky-tree", tileX: 48, tileY: 30, depth: 34 },
];

export const SANCTUARY_DECOR: readonly DecorPlacement[] = [
  ...MAIN_ISLAND_CLIFFS,
  ...EAST_ISLAND_CLIFFS,

  { key: "angel-statue", tileX: 20.5, tileY: 14, originX: 0.5, originY: 1, depth: 18 },
  { key: "landing-north", tileX: 18, tileY: 13, depth: 22 },
  { key: "stairs-short", tileX: 18, tileY: 16.5, depth: 24 },
  { key: "paving-grass-overlay", tileX: 17, tileY: 20.5, depth: 16 },
  { key: "paving-moss-overlay", tileX: 21, tileY: 23.5, depth: 16 },

  // A three-piece bridge replaces the old seven-piece runway. It meets the
  // eastern landmass while remaining perfectly horizontal for grid movement.
  { key: "bridge-west", tileX: 30, tileY: 24, depth: 28 },
  { key: "bridge-middle", tileX: 35, tileY: 24, depth: 28 },
  { key: "bridge-east", tileX: 40, tileY: 24, depth: 28 },
  { key: "paving-grass-overlay", tileX: 44, tileY: 23, depth: 16 },

  { key: "crystal-pillar", tileX: 16.5, tileY: 14, depth: 36 },
  { key: "crystal-pillar", tileX: 23.5, tileY: 14, depth: 36 },
  { key: "crystal-pillar", tileX: 16.5, tileY: 19, depth: 36 },
  { key: "crystal-pillar", tileX: 23.5, tileY: 19, depth: 36 },

  ...SANCTUARY_RUINS,
  ...SANCTUARY_VEGETATION,
];
