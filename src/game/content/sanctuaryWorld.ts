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

const sanctuaryGroundBands: readonly TileBand[] = [
  // Logical land mask for the cohesive spawn prefab. It is no longer rendered
  // as tiles: the single art pass owns the visible grass and paving.
  { yMin: 12, yMax: 22, xMin: 11, xMax: 29 },
  { yMin: 23, yMax: 25, xMin: 12, xMax: 28 },
  { yMin: 26, yMax: 28, xMin: 14, xMax: 26 },
];

const easternGroundBands: readonly TileBand[] = [
  // The eastern macro-rim masks this deliberately generous tiled interior.
  // Progressive bands avoid leaking through its transparent outer corners.
  { yMin: 16, yMax: 17, xMin: 51, xMax: 72 },
  { yMin: 18, yMax: 28, xMin: 50, xMax: 73 },
  { yMin: 29, yMax: 29, xMin: 57, xMax: 66 },
];

const walkableGroundBands: readonly TileBand[] = [
  // Collision stays conservative even though extra grass is rendered under
  // the prefab. The actor can never disappear beneath an opaque cliff arm.
  { yMin: 12, yMax: 28, xMin: 14, xMax: 26 },
  { yMin: 18, yMax: 28, xMin: 50, xMax: 72 },
];

const isInBands = ({ x, y }: GridPoint, bands: readonly TileBand[]): boolean =>
  bands.some(
    (band) =>
      y >= band.yMin &&
      y <= band.yMax &&
      x >= band.xMin &&
      x <= band.xMax,
  );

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

export const isGroundTile = (point: GridPoint): boolean =>
  isInBands(point, sanctuaryGroundBands) || isInBands(point, easternGroundBands);

// Only the second island still needs runtime terrain tiles. Rendering the
// first island's old grass/path grid beneath its new alpha would recreate the
// rectangular slab and mixed pixel scales that the cohesive prefab removes.
export const isRuntimeTerrainTile = (point: GridPoint): boolean =>
  isInBands(point, easternGroundBands);

const isWalkableGroundTile = (point: GridPoint): boolean =>
  isInBands(point, walkableGroundBands);

export const isPathTile = (point: GridPoint): boolean => pathTiles.has(pointKey(point));

const isBridgeFootprint = (point: GridPoint): boolean =>
  point.x >= 22 && point.x <= 49 && point.y >= 21 && point.y <= 23;

export const isWorldTileWalkable = (point: GridPoint): boolean => {
  if (!isWorldTileInside(point) || blockedTiles.has(pointKey(point))) {
    return false;
  }

  // The bridge overlaps the two landmasses at its anchors. Its rail rows stay
  // blocked there as well; otherwise an actor could step onto a railing as soon
  // as the prefab reaches grass even though the same row is blocked over void.
  if (isBridgeFootprint(point)) {
    return point.y === 22;
  }

  return isWalkableGroundTile(point);
};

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
    // All four samples come from the same grass panel. A stable coordinate
    // hash avoids both a checkerboard pattern and visual changes between runs.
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
