import { describe, expect, it } from "vitest";
import {
  clampRect,
  fitContain,
  isUsableRect,
  mapRect,
  normalizeRect,
} from "./geometry";

describe("normalizeRect", () => {
  it("orders inverted drag points", () => {
    expect(normalizeRect(10, 20, 4, 8)).toEqual({
      x: 4,
      y: 8,
      width: 6,
      height: 12,
    });
  });
});

describe("clampRect", () => {
  it("keeps the rect inside bounds", () => {
    expect(clampRect({ x: -10, y: 90, width: 40, height: 40 }, { width: 100, height: 100 })).toEqual({
      x: 0,
      y: 90,
      width: 40,
      height: 10,
    });
  });
});

describe("fitContain", () => {
  it("letterboxes a wide source", () => {
    const fitted = fitContain({ width: 200, height: 100 }, { width: 100, height: 100 });
    expect(fitted.width).toBe(100);
    expect(fitted.height).toBe(50);
    expect(fitted.y).toBe(25);
    expect(fitted.scale).toBe(0.5);
  });
});

describe("mapRect", () => {
  it("maps overlay pixels into video pixels", () => {
    const mapped = mapRect(
      { x: 10, y: 10, width: 20, height: 10 },
      { width: 100, height: 50 },
      { width: 200, height: 100 },
    );
    expect(mapped).toEqual({ x: 20, y: 20, width: 40, height: 20 });
  });
});

describe("isUsableRect", () => {
  it("rejects tiny drags", () => {
    expect(isUsableRect({ x: 0, y: 0, width: 3, height: 3 })).toBe(false);
    expect(isUsableRect({ x: 0, y: 0, width: 12, height: 12 })).toBe(true);
  });
});
