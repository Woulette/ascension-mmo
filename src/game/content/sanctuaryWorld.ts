import { pointKey, type GridPoint } from "@/game/core/grid";

export const TILE_SIZE = 48;
export const CHUNK_SIZE = 32;
export const WORLD_WIDTH = 80;
export const WORLD_HEIGHT = 48;
export const WORLD_PIXEL_WIDTH = WORLD_WIDTH * TILE_SIZE;
export const WORLD_PIXEL_HEIGHT = WORLD_HEIGHT * TILE_SIZE;

export const SANCTUARY_SPAWN: GridPoint = { x: 20, y: 15 };
export const SANCTUARY_EXIT: GridPoint = { x: 61, y: 25 };
export const SANCTUARY_CAMERA_TARGET: GridPoint = { x: 20, y: 16.5 };

interface TileBand {
  readonly yMin: number;
  readonly yMax: number;
  readonly xMin: number;
  readonly xMax: number;
}

const groundBands: readonly TileBand[] = [
  // One compact plateau. Its measured steps correspond directly to the calm
  // cliff kit instead of relying on detached mini-islands to hide sky holes.
  { yMin: 9, yMax: 11, xMin: 9, xMax: 31 },
  { yMin: 12, yMax: 16, xMin: 8, xMax: 33 },
  { yMin: 17, yMax: 22, xMin: 8, xMax: 29 },
  { yMin: 23, yMax: 27, xMin: 7, xMax: 26 },
  { yMin: 28, yMax: 30, xMin: 10, xMax: 26 },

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

// One calm, continuous axis leads from the invocation terrace to the eastern
// exit. The bridge begins close to the central path instead of after a long
// paved strip through the lawn.
addRect(17, 13, 7, 5);
addRect(18, 18, 5, 6);
addRect(20, 21, 43, 3);
addRect(59, 24, 4, 2);

const blockedTiles = new Set<string>();

const blockRect = (x: number, y: number, width: number, height: number): void => {
  for (let tileY = y; tileY < y + height; tileY += 1) {
    for (let tileX = x; tileX < x + width; tileX += 1) {
      blockedTiles.add(pointKey({ x: tileX, y: tileY }));
    }
  }
};

// The statue and the four visible crystal pillars are the only placed objects
// with a collision footprint in this sober composition. Falaises and void are
// already excluded by the ground mask.
blockRect(13, 9, 15, 3);
blockRect(16, 15, 1, 1);
blockRect(24, 15, 1, 1);
blockRect(16, 20, 1, 1);
blockRect(24, 20, 1, 1);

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
    // One restrained grass base prevents generated samples with incompatible
    // edge lighting from revealing the 48 px grid as a checkerboard.
    return 0;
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
