export type Segment = [number, number, number, number];
export type ContactMode = "envelope" | "check";

export interface ShapePoint {
  x: number;
  y: number;
  pink: boolean;
}

const envelopeSegments: Segment[] = [
  [54, 27, 186, 27],
  [186, 27, 186, 96],
  [186, 96, 54, 96],
  [54, 96, 54, 27],
  [55, 28, 120, 70],
  [120, 70, 185, 28],
  [55, 95, 101, 58],
  [139, 58, 185, 95],
];

const checkSegments: Segment[] = [
  [78, 63, 110, 93],
  [110, 93, 170, 28],
];

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function segmentDistance(
  x: number,
  y: number,
  [ax, ay, bx, by]: Segment,
) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = clamp(
    ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy),
    0,
    1,
  );

  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}

export function createContactShape(mode: ContactMode) {
  const points: ShapePoint[] = [];
  const segments = mode === "check" ? checkSegments : envelopeSegments;
  const threshold = mode === "check" ? 8.1 : 5.7;

  for (let y = 10; y <= 110; y += 5.2) {
    for (let x = 36; x <= 204; x += 5.2) {
      if (
        segments.some((segment) => segmentDistance(x, y, segment) < threshold)
      ) {
        points.push({
          x,
          y,
          pink: mode === "check" ? x > 145 : x > 159 && y < 40,
        });
      }
    }
  }

  if (mode === "envelope") {
    for (let y = 10; y < 25; y += 5.2) {
      for (let x = 190; x < 205; x += 5.2) {
        if (Math.hypot(x - 197, y - 17) < 7.8) {
          points.push({ x, y, pink: true });
        }
      }
    }
  }

  return points;
}
