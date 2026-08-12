export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Size = {
  width: number;
  height: number;
};

export type Point = {
  x: number;
  y: number;
};

export function normalizeRect(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): Rect {
  const x = Math.min(x0, x1);
  const y = Math.min(y0, y1);
  return {
    x,
    y,
    width: Math.abs(x1 - x0),
    height: Math.abs(y1 - y0),
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function clampRect(rect: Rect, bounds: Size): Rect {
  const x = clamp(rect.x, 0, Math.max(0, bounds.width));
  const y = clamp(rect.y, 0, Math.max(0, bounds.height));
  const width = clamp(rect.width, 0, Math.max(0, bounds.width - x));
  const height = clamp(rect.height, 0, Math.max(0, bounds.height - y));
  return { x, y, width, height };
}

export function rectArea(rect: Rect): number {
  return Math.max(0, rect.width) * Math.max(0, rect.height);
}

export function isUsableRect(rect: Rect, minSize = 8): boolean {
  return rect.width >= minSize && rect.height >= minSize;
}

/** Scale a rect from one coordinate space into another. */
export function mapRect(rect: Rect, from: Size, to: Size): Rect {
  const sx = from.width === 0 ? 0 : to.width / from.width;
  const sy = from.height === 0 ? 0 : to.height / from.height;
  return {
    x: rect.x * sx,
    y: rect.y * sy,
    width: rect.width * sx,
    height: rect.height * sy,
  };
}

/** Fit a source size inside a box (object-fit: contain). */
export function fitContain(source: Size, box: Size): Rect & { scale: number } {
  if (source.width <= 0 || source.height <= 0 || box.width <= 0 || box.height <= 0) {
    return { x: 0, y: 0, width: 0, height: 0, scale: 1 };
  }
  const scale = Math.min(box.width / source.width, box.height / source.height);
  const width = source.width * scale;
  const height = source.height * scale;
  return {
    x: (box.width - width) / 2,
    y: (box.height - height) / 2,
    width,
    height,
    scale,
  };
}

export function clientToLocal(
  clientX: number,
  clientY: number,
  origin: Point,
): Point {
  return { x: clientX - origin.x, y: clientY - origin.y };
}

export function localToImage(point: Point, fitted: Rect & { scale: number }): Point {
  const scale = fitted.scale === 0 ? 1 : fitted.scale;
  return {
    x: (point.x - fitted.x) / scale,
    y: (point.y - fitted.y) / scale,
  };
}

export function imageToLocal(point: Point, fitted: Rect & { scale: number }): Point {
  return {
    x: fitted.x + point.x * fitted.scale,
    y: fitted.y + point.y * fitted.scale,
  };
}
