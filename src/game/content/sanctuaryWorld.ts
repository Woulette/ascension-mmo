import { pointKey, type GridPoint } from "@/game/core/grid";

export const TILE_SIZE = 48;
export const CHUNK_SIZE = 32;
export const WORLD_WIDTH = 80;
export const WORLD_HEIGHT = 48;
export const WORLD_PIXEL_WIDTH = WORLD_WIDTH * TILE_SIZE;
export const WORLD_PIXEL_HEIGHT = WORLD_HEIGHT * TILE_SIZE;

export const SANCTUARY_SPAWN: GridPoint = { x: 20, y: 15 };
export const SANCTUARY_EXIT: GridPoint = { x: 64, y: 23 };
export const SANCTUARY_CAMERA_TARGET: GridPoint = { x: 20, y: 14 };

interface TileBand {
  readonly yMin: number;
  readonly yMax: number;
  readonly xMin: number;
  readonly xMax: number;
}

const groundBands: readonly TileBand[] = [
  { yMin: 10, yMax: 13, xMin: 10, xMax: 30 },
  { yMin: 14, yMax: 18, xMin: 7, xMax: 33 },
  { yMin: 19, yMax: 22, xMin: 5, xMax: 33 },
  { yMin: 23, yMax: 26, xMin: 7, xMax: 27 },
  { yMin: 27, yMax: 29, xMin: 10, xMax: 25 },
  { yMin: 16, yMax: 20, xMin: 58, xMax: 75 },
  { yMin: 21, yMax: 34, xMin: 55, xMax: 79 },
  { yMin: 35, yMax: 38, xMin: 59, xMax: 76 },
];

const pathTiles = new Set<string>();

const addRect = (x: number, y: number, width: number, height: number): void => {
  for (let tileY = y; tileY < y + height; tileY += 1) {
    for (let tileX = x; tileX < x + width; tileX += 1) {
      pathTiles.add(pointKey({ x: tileX, y: tileY }));
    }
  }
};

addRect(16, 13, 9, 5);
addRect(18, 18, 5, 7);
addRect(18, 22, 12, 4);
addRect(27, 22, 34, 3);
addRect(58, 20, 11, 7);

const blockedTiles = new Set<string>();

const blockRect = (x: number, y: number, width: number, height: number): void => {
  for (let tileY = y; tileY < y + height; tileY += 1) {
    for (let tileX = x; tileX < x + width; tileX += 1) {
      blockedTiles.add(pointKey({ x: tileX, y: tileY }));
    }
  }
};

blockRect(11, 11, 18, 2);
blockRect(7, 18, 2, 3);
blockRect(29, 19, 3, 4);
blockRect(12, 25, 2, 2);
blockRect(61, 18, 3, 3);
blockRect(70, 27, 3, 3);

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

export const terrainFrameFor = (point: GridPoint): number => {
  if (!isPathTile(point)) {
    return Math.abs((point.x * 31 + point.y * 17) % 4);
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

  return 4 + Math.abs((point.x * 13 + point.y * 7) % 4);
};
