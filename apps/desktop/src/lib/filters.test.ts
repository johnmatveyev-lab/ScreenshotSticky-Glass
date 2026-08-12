import { describe, expect, it } from "vitest";
import { autoEnhance, defaultFilters, filterCss, suggestCaption } from "./filters";

describe("filters", () => {
  it("emits a css filter string", () => {
    expect(filterCss(defaultFilters())).toBe(
      "brightness(100%) contrast(100%) saturate(100%) blur(0px)",
    );
  });

  it("boosts contrast on auto enhance", () => {
    const next = autoEnhance(defaultFilters());
    expect(next.contrast).toBeGreaterThan(100);
    expect(next.brightness).toBeGreaterThan(100);
  });
});

describe("suggestCaption", () => {
  it("labels morning captures", () => {
    const createdAt = Date.parse("2026-08-12T10:00:00Z");
    expect(suggestCaption({ width: 1280, height: 720, createdAt })).toContain("1280×720");
  });
});
