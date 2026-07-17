import { describe, expect, it } from "vitest";

import {
  SANCTUARY_EXIT,
  SANCTUARY_SPAWN,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  isGroundTile,
  isPathTile,
  isRuntimeTerrainTile,
  isWorldTileWalkable,
  terrainFrameFor,
} from "../../src/game/content/sanctuaryWorld";
import { samePoint } from "../../src/game/core/grid";
import { findPath } from "../../src/game/core/pathfinding";

const sanctuaryMap = {
  width: WORLD_WIDTH,
  height: WORLD_HEIGHT,
  isWalkable: isWorldTileWalkable,
};

describe("sanctuary pathfinding", () => {
  it("connecte le point d’apparition à la sortie unique", () => {
    const path = findPath(sanctuaryMap, SANCTUARY_SPAWN, SANCTUARY_EXIT);

    expect(path.length).toBeGreaterThan(0);
    expect(samePoint(path.at(-1) ?? SANCTUARY_SPAWN, SANCTUARY_EXIT)).toBe(true);
  });

  it("n’utilise que des pas cardinaux et des cases praticables", () => {
    const path = findPath(sanctuaryMap, SANCTUARY_SPAWN, SANCTUARY_EXIT);
    let previous = SANCTUARY_SPAWN;

    for (const step of path) {
      const distance = Math.abs(step.x - previous.x) + Math.abs(step.y - previous.y);
      expect(distance).toBe(1);
      expect(isWorldTileWalkable(step)).toBe(true);
      previous = step;
    }
  });

  it("traverse le vide uniquement par le tablier central du pont", () => {
    const path = findPath(sanctuaryMap, SANCTUARY_SPAWN, SANCTUARY_EXIT);
    const stepsOverVoid = path.filter((step) => isPathTile(step) && !isGroundTile(step));

    expect(stepsOverVoid.length).toBeGreaterThan(0);
    expect(stepsOverVoid.every((step) => step.y === 22)).toBe(true);
  });

  it("rend les trois rangées du pont mais bloque ses rambardes dans le vide", () => {
    for (let y = 21; y <= 23; y += 1) {
      for (let x = 20; x <= 62; x += 1) {
        const point = { x, y };
        if (isGroundTile(point)) continue;

        expect(isPathTile(point)).toBe(true);
        expect(isWorldTileWalkable(point)).toBe(y === 22);
      }
    }
  });

  it("bloque aussi les rambardes sur les deux ancrages terrestres", () => {
    for (let x = 22; x <= 49; x += 1) {
      expect(isWorldTileWalkable({ x, y: 21 })).toBe(false);
      expect(isWorldTileWalkable({ x, y: 22 })).toBe(true);
      expect(isWorldTileWalkable({ x, y: 23 })).toBe(false);
    }
  });

  it("conserve le masque logique du prefab sans ouvrir ses falaises", () => {
    expect(isGroundTile({ x: 11, y: 12 })).toBe(true);
    expect(isGroundTile({ x: 29, y: 22 })).toBe(true);
    expect(isGroundTile({ x: 14, y: 12 })).toBe(true);
    expect(isGroundTile({ x: 26, y: 28 })).toBe(true);
    expect(isGroundTile({ x: 10, y: 12 })).toBe(false);
    expect(isGroundTile({ x: 30, y: 22 })).toBe(false);
    expect(isGroundTile({ x: 27, y: 28 })).toBe(false);
    expect(isGroundTile({ x: 20, y: 11 })).toBe(false);
    expect(isGroundTile({ x: 20, y: 29 })).toBe(false);

    expect(isWorldTileWalkable({ x: 13, y: 16 })).toBe(false);
    expect(isWorldTileWalkable({ x: 14, y: 16 })).toBe(true);
    expect(isWorldTileWalkable({ x: 26, y: 16 })).toBe(true);
    expect(isWorldTileWalkable({ x: 27, y: 16 })).toBe(false);
  });

  it("ne rend plus de tuiles rectangulaires sous le prefab cohérent", () => {
    expect(isRuntimeTerrainTile({ x: 20, y: 16 })).toBe(false);
    expect(isRuntimeTerrainTile({ x: 20, y: 22 })).toBe(false);
    expect(isRuntimeTerrainTile({ x: 34, y: 22 })).toBe(false);
    expect(isRuntimeTerrainTile({ x: 61, y: 25 })).toBe(true);
  });

  it("masque la rive est sous son contour sans bloquer l’arrivée du pont", () => {
    expect(isGroundTile({ x: 51, y: 16 })).toBe(true);
    expect(isGroundTile({ x: 50, y: 18 })).toBe(true);
    expect(isGroundTile({ x: 72, y: 28 })).toBe(true);
    expect(isGroundTile({ x: 57, y: 29 })).toBe(true);
    expect(isGroundTile({ x: 66, y: 29 })).toBe(true);
    expect(isGroundTile({ x: 56, y: 29 })).toBe(false);
    expect(isGroundTile({ x: 67, y: 29 })).toBe(false);
    expect(isGroundTile({ x: 46, y: 19 })).toBe(false);
    expect(isGroundTile({ x: 75, y: 27 })).toBe(false);
    expect(isWorldTileWalkable({ x: 46, y: 19 })).toBe(false);
    expect(isWorldTileWalkable({ x: 75, y: 27 })).toBe(false);
    expect(isWorldTileWalkable({ x: 49, y: 22 })).toBe(true);
    expect(isWorldTileWalkable({ x: 50, y: 22 })).toBe(true);
    expect(isWorldTileWalkable(SANCTUARY_EXIT)).toBe(true);
  });

  it("utilise uniquement les quatre variantes cohérentes pour l’herbe", () => {
    const frames = new Set<number>();

    for (let y = 12; y <= 28; y += 1) {
      for (let x = 14; x <= 26; x += 1) {
        const point = { x, y };
        if (!isPathTile(point)) frames.add(terrainFrameFor(point));
      }
    }

    expect([...frames].sort()).toEqual([0, 1, 2, 3]);
  });

  it("refuse une destination dans la falaise", () => {
    const path = findPath(sanctuaryMap, SANCTUARY_SPAWN, { x: 2, y: 2 });
    expect(path).toEqual([]);
  });

  it("refuse une destination hors de la carte", () => {
    const path = findPath(sanctuaryMap, SANCTUARY_SPAWN, { x: 99, y: 99 });
    expect(path).toEqual([]);
  });
});
