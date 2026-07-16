import { describe, expect, it } from "vitest";

import {
  SANCTUARY_EXIT,
  SANCTUARY_SPAWN,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  isWorldTileWalkable,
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

  it("refuse une destination dans la falaise", () => {
    const path = findPath(sanctuaryMap, SANCTUARY_SPAWN, { x: 2, y: 2 });
    expect(path).toEqual([]);
  });

  it("refuse une destination hors de la carte", () => {
    const path = findPath(sanctuaryMap, SANCTUARY_SPAWN, { x: 99, y: 99 });
    expect(path).toEqual([]);
  });
});
