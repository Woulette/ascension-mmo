import {
  cardinalNeighbours,
  isInsideGrid,
  pointKey,
  samePoint,
  type GridPoint,
  type GridSize,
} from "./grid";

export interface PathfindingMap extends GridSize {
  readonly isWalkable: (point: GridPoint) => boolean;
}

export const findPath = (
  map: PathfindingMap,
  start: GridPoint,
  destination: GridPoint,
): readonly GridPoint[] => {
  if (
    !isInsideGrid(start, map) ||
    !isInsideGrid(destination, map) ||
    !map.isWalkable(start) ||
    !map.isWalkable(destination)
  ) {
    return [];
  }

  if (samePoint(start, destination)) {
    return [];
  }

  const queue: GridPoint[] = [start];
  const visited = new Set<string>([pointKey(start)]);
  const previous = new Map<string, GridPoint>();

  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const current = queue[cursor];

    for (const neighbour of cardinalNeighbours(current)) {
      const key = pointKey(neighbour);

      if (
        visited.has(key) ||
        !isInsideGrid(neighbour, map) ||
        !map.isWalkable(neighbour)
      ) {
        continue;
      }

      visited.add(key);
      previous.set(key, current);

      if (samePoint(neighbour, destination)) {
        const path: GridPoint[] = [destination];
        let step = current;

        while (!samePoint(step, start)) {
          path.push(step);
          step = previous.get(pointKey(step)) ?? start;
        }

        return path.reverse();
      }

      queue.push(neighbour);
    }
  }

  return [];
};
