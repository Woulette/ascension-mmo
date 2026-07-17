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
  asset("sanctuary-scene-v2", "monuments"),
  asset("east-island-rim", "monuments"),
  asset("sky-bridge-v3", "structures"),
  asset("sky-bridge-v3-front", "structures"),
  asset("floating-rock", "props"),
];

export const SANCTUARY_DECOR: readonly DecorPlacement[] = [
  // The cohesive prefab owns the first island's complete visible language:
  // statue, cliffs, grass, landing, stairs, route and exactly two waterfalls.
  // Collision and pathfinding stay independent from its pixels.
  { key: "sanctuary-scene-v2", tileX: 4, tileY: 5, depth: 12 },
  { key: "east-island-rim", tileX: 46, tileY: 12, depth: 12 },

  // The bridge remains a separate real world object. Its middle row is the
  // walkable deck; the foreground copy masks the player behind the near rail.
  { key: "sky-bridge-v3", tileX: 22, tileY: 21, depth: 28 },
  { key: "sky-bridge-v3-front", tileX: 22, tileY: 21, depth: 70 },
];
