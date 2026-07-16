export interface GridPoint {
  readonly x: number;
  readonly y: number;
}

export interface GridSize {
  readonly width: number;
  readonly height: number;
}

export const pointKey = ({ x, y }: GridPoint): string => `${x}:${y}`;

export const samePoint = (a: GridPoint, b: GridPoint): boolean =>
  a.x === b.x && a.y === b.y;

export const isInsideGrid = (point: GridPoint, size: GridSize): boolean =>
  point.x >= 0 && point.y >= 0 && point.x < size.width && point.y < size.height;

export const cardinalNeighbours = ({ x, y }: GridPoint): readonly GridPoint[] => [
  { x, y: y - 1 },
  { x: x + 1, y },
  { x, y: y + 1 },
  { x: x - 1, y },
];
