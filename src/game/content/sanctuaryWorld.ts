import { pointKey, type GridPoint } from "@/game/core/grid";

export const TILE_SIZE = 48;
export const CHUNK_SIZE = 32;
export const WORLD_WIDTH = 80;
export const WORLD_HEIGHT = 48;
export const WORLD_PIXEL_WIDTH = WORLD_WIDTH * TILE_SIZE;
export const WORLD_PIXEL_HEIGHT = WORLD_HEIGHT * TILE_SIZE;

export const SANCTUARY_SPAWN: GridPoint = { x: 20, y: 15 };
export const SANCTUARY_EXIT: GridPoint = { x: 61, y: 25 };
export const SANCTUARY_CAMERA_TARGET: GridPoint = { x: 21, y: 18 };

interface TileBand {
  readonly yMin: number;
  readonly yMax: number;
  readonly xMin: number;
  readonly xMax: number;
}

const groundBands: readonly TileBand[] = [
  // The sanctuary is deliberately stepped instead of rectangular. Large cliff
  // modules cover these one-to-three tile changes and give the island its
  // irregular silhouette without baking the map into a background image.
  { yMin: 9, yMax: 10, xMin: 14, xMax: 27 },
  { yMin: 11, yMax: 12, xMin: 10, xMax: 30 },
  { yMin: 13, yMax: 15, xMin: 8, xMax: 33 },
  { yMin: 16, yMax: 20, xMin: 6, xMax: 35 },
  { yMin: 21, yMax: 24, xMin: 7, xMax: 35 },
  { yMin: 25, yMax: 27, xMin: 9, xMax: 34 },
  { yMin: 28, yMax: 30, xMin: 12, xMax: 31 },

  // The first open-world continuation is close enough to be visible beyond a
  // short bridge, while still reading as a separate floating landmass.
  { yMin: 18, yMax: 19, xMin: 49, xMax: 64 },
  { yMin: 20, yMax: 22, xMin: 46, xMax: 68 },
  { yMin: 23, yMax: 29, xMin: 43, xMax: 71 },
  { yMin: 30, yMax: 33, xMin: 47, xMax: 69 },
  { yMin: 34, yMax: 36, xMin: 51, xMax: 66 },
];

const pathTiles = new Set<string>();

const addRect = (x: number, y: number, width: number, height: number): void => {
  for (let tileY = y; tileY < y + height; tileY += 1) {
    for (let tileX = x; tileX < x + width; tileX += 1) {
      pathTiles.add(pointKey({ x: tileX, y: tileY }));
    }
  }
};

// A compact invocation terrace feeds one clear route: south from the statue,
// then east across the bridge. It is wide enough for future grid-based combat
// without turning the whole island into paving.
addRect(17, 13, 7, 5);
addRect(18, 18, 5, 9);
addRect(20, 24, 13, 3);
addRect(30, 24, 17, 3);
addRect(43, 23, 20, 5);

const blockedTiles = new Set<string>();

const blockRect = (x: number, y: number, width: number, height: number): void => {
  for (let tileY = y; tileY < y + height; tileY += 1) {
    for (let tileX = x; tileX < x + width; tileX += 1) {
      blockedTiles.add(pointKey({ x: tileX, y: tileY }));
    }
  }
};

// Only the grounded footprint of tall decor is blocked. Their transparent
// upper portions may overlap tiles visually without creating invisible walls.
blockRect(13, 9, 15, 3);
blockRect(9, 17, 3, 2);
blockRect(12, 22, 3, 2);
blockRect(29, 17, 3, 2);
blockRect(28, 21, 3, 2);
blockRect(48, 20, 3, 2);
blockRect(65, 21, 3, 2);
blockRect(67, 29, 3, 2);

export const isWorldTileInside = ({ x, y }: GridPoint): boolean =>
  x >= 0 && y >= 0 && x < WORLD_WIDTH && y < WORLD_HEIGHT;

export const isGroundTile = ({ x, y }: GridPoint): boolean =>
  groundBands.some(
    (band) =>
      y >= band.yMin &&
      y <= band.yMax &&
      x >= band.xMin &&
      x <= band.xMax,
  );

export const isPathTile = (point: GridPoint): boolean => pathTiles.has(pointKey(point));

export const isWorldTileWalkable = (point: GridPoint): boolean =>
  isWorldTileInside(point) &&
  (isGroundTile(point) || isPathTile(point)) &&
  !blockedTiles.has(pointKey(point));

export const tileToWorldTopLeft = ({ x, y }: GridPoint): GridPoint => ({
  x: x * TILE_SIZE,
  y: y * TILE_SIZE,
});

export const tileToWorldCenter = ({ x, y }: GridPoint): GridPoint => ({
  x: x * TILE_SIZE + TILE_SIZE / 2,
  y: y * TILE_SIZE + TILE_SIZE / 2,
});

export const worldToTile = (x: number, y: number): GridPoint => ({
  x: Math.floor(x / TILE_SIZE),
  y: Math.floor(y / TILE_SIZE),
});

const tileHash = ({ x, y }: GridPoint): number => {
  let value = Math.imul(x + 1, 0x45d9f3b) ^ Math.imul(y + 1, 0x27d4eb2d);
  value ^= value >>> 16;
  value = Math.imul(value, 0x45d9f3b);
  value ^= value >>> 16;
  return value >>> 0;
};

export const terrainFrameFor = (point: GridPoint): number => {
  if (!isPathTile(point)) {
    return tileHash(point) % 4;
  }

  const north = isPathTile({ x: point.x, y: point.y - 1 });
  const south = isPathTile({ x: point.x, y: point.y + 1 });
  const west = isPathTile({ x: point.x - 1, y: point.y });
  const east = isPathTile({ x: point.x + 1, y: point.y });

  if (!north && !west) return 12;
  if (!north && !east) return 13;
  if (!south && !west) return 14;
  if (!south && !east) return 15;
  if (!north) return 8;
  if (!south) return 9;
  if (!west) return 10;
  if (!east) return 11;

  const variation = tileHash(point);

  // Keep the route visually calm and readable. Heavy moss/cracks are rare
  // accents; the old 50% frequency made every paving tile look unrelated.
  if (variation % 29 === 0) return 7;
  if (variation % 11 === 0) return 6;
  return 4 + (variation % 2);
};
